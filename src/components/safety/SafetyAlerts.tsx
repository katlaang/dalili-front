import React, { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { safetyAlertApi } from "../../api/services";
import type { News2, SafetyAlert, TicketSafetyView } from "../../api/types";
import { useSession } from "../../state/session";
import { toErrorMessage } from "../../utils/format";
import { ActionButton, Card, InlineActions, InputField, MessageBanner, useTheme } from "../ui";

const REFRESH_MS = 30_000;

function formatWhen(iso?: string | null) {
  if (!iso) return "-";
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? iso : date.toLocaleString();
}

function isUrgent(alert: SafetyAlert) {
  // Front desk staff receive only emergency alerts, without a type.
  return !alert.type || alert.type === "EMERGENCY_SIGN";
}

function AlertBox({ alert, children }: { alert: SafetyAlert; children?: React.ReactNode }) {
  const { theme: T } = useTheme();
  const open = alert.status === "OPEN";
  const accent = !open ? T.border : isUrgent(alert) ? T.danger : T.warning;
  return (
    <View
      accessibilityRole={open ? "alert" : undefined}
      style={[styles.box, { borderColor: accent, backgroundColor: T.surfaceAlt }]}
    >
      <Text style={[styles.title, { color: open ? accent : T.textMid }]}>{alert.message}</Text>
      {alert.patientName ? <Text style={[styles.name, { color: T.text }]}>{alert.patientName}</Text> : null}
      <Text style={[styles.small, { color: T.textMid }]}>
        {formatWhen(alert.createdAt)}
        {alert.appointmentId && !alert.queueTicketId ? " | From an appointment booking" : ""}
      </Text>
      {alert.reportedText ? <Text style={{ color: T.text }}>Reported: {alert.reportedText}</Text> : null}
      {alert.finding ? <Text style={{ color: T.text }}>Why: {alert.finding}</Text> : null}
      {!open ? (
        <Text style={[styles.small, { color: T.textMid }]}>
          Closed by {alert.acknowledgedBy || "staff"}: {alert.acknowledgementNote}
        </Text>
      ) : null}
      {children}
    </View>
  );
}

const NEWS2_BANDS = {
  LOW: "low score. This does not rule out an emergency",
  SINGLE_RED: "one measurement is in the red range. Urgent review needed",
  MEDIUM: "medium. Urgent review needed",
  HIGH: "high. Emergency review needed",
} as const;

function EarlyWarningScore({ news2 }: { news2: News2 }) {
  const { theme: T } = useTheme();
  const needsReview = !!news2.band && news2.band !== "LOW";
  return (
    <View style={{ gap: 4 }}>
      <Text style={[styles.name, { color: needsReview ? T.danger : T.text }]}>
        {news2.score == null || !news2.band
          ? "NEWS2 not used"
          : `NEWS2 ${news2.missing.length ? "at least " : ""}${news2.score}: ${NEWS2_BANDS[news2.band]}`}
      </Text>
      {news2.notUsed ? <Text style={{ color: T.textMid }}>{news2.notUsed}</Text> : null}
      {news2.points.length ? <Text style={{ color: T.text }}>{news2.points.join(", ")}</Text> : null}
      {news2.missing.length ? (
        <Text style={{ color: T.warning }}>Not recorded: {news2.missing.join(", ")}</Text>
      ) : null}
      <Text style={[styles.small, { color: T.textMid }]}>
        NEWS2: Royal College of Physicians, 2017. Oxygen Scale 1 only.
      </Text>
    </View>
  );
}

function CloseAlert({ alert, onClosed }: { alert: SafetyAlert; onClosed: () => void }) {
  const { apiContext } = useSession();
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  const close = async () => {
    if (!apiContext) return;
    if (!note.trim()) {
      setError("Write what was done before closing the alert.");
      return;
    }
    try {
      await safetyAlertApi.acknowledge(apiContext, alert.id, note.trim());
      onClosed();
    } catch (e) {
      setError(toErrorMessage(e));
    }
  };

  return (
    <View style={{ gap: 8 }}>
      <InputField label="What was done" value={note} onChangeText={setNote} placeholder="For example: taken to room 2" />
      <MessageBanner message={error} tone="error" />
      <InlineActions>
        <ActionButton label="Close Alert" onPress={() => void close()} variant="secondary" />
      </InlineActions>
    </View>
  );
}

/** Open alerts for every patient. Refreshes on its own and stays on screen in every tab. */
export function OpenSafetyAlerts({ onOpenTicket }: { onOpenTicket?: (queueTicketId: string) => void }) {
  const { apiContext, role } = useSession();
  const [alerts, setAlerts] = useState<SafetyAlert[]>([]);
  const [failed, setFailed] = useState(false);
  const clinical = (role || "").toUpperCase() !== "RECEPTIONIST";

  const refresh = useCallback(async () => {
    if (!apiContext) return;
    try {
      setAlerts(await safetyAlertApi.getOpen(apiContext));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }, [apiContext]);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), REFRESH_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  if (!failed && alerts.length === 0) return null;

  const ordered = [...alerts].sort((a, b) => Number(isUrgent(b)) - Number(isUrgent(a)));
  return (
    <Card title={`Safety Alerts${alerts.length ? ` (${alerts.length})` : ""}`}>
      {failed ? (
        <MessageBanner message="Safety alerts could not be refreshed. Do not rely on this list." tone="error" />
      ) : null}
      {ordered.map((alert) => (
        <AlertBox key={alert.id} alert={alert}>
          {alert.queueTicketId && onOpenTicket ? (
            <InlineActions>
              <ActionButton label="Open Patient" onPress={() => onOpenTicket(alert.queueTicketId!)} />
            </InlineActions>
          ) : null}
          {clinical && !alert.queueTicketId ? <CloseAlert alert={alert} onClosed={() => void refresh()} /> : null}
        </AlertBox>
      ))}
    </Card>
  );
}

/** Alerts and earlier visits for the patient being triaged. */
export function TicketSafetyPanel({ queueTicketId, refreshKey }: { queueTicketId: string; refreshKey?: unknown }) {
  const { apiContext } = useSession();
  const { theme: T } = useTheme();
  const [view, setView] = useState<TicketSafetyView | null>(null);
  const [failed, setFailed] = useState(false);
  const latest = useRef("");

  const refresh = useCallback(async () => {
    if (!apiContext || !queueTicketId) return;
    latest.current = queueTicketId;
    try {
      const next = await safetyAlertApi.getForTicket(apiContext, queueTicketId);
      // Ignore a slow answer for a patient who is no longer open.
      if (latest.current !== queueTicketId) return;
      setView(next);
      setFailed(false);
    } catch {
      if (latest.current === queueTicketId) setFailed(true);
    }
  }, [apiContext, queueTicketId]);

  useEffect(() => {
    setView(null);
    setFailed(false);
  }, [queueTicketId]);

  useEffect(() => {
    void refresh();
  }, [refresh, refreshKey]);

  if (failed) {
    return (
      <Card title="Safety Check">
        <MessageBanner message="The safety check could not be loaded for this patient." tone="error" />
      </Card>
    );
  }
  if (!view) return null;

  return (
    <Card title="Safety Check">
      {!view.emergencyCheckActive ? (
        <MessageBanner
          message="The emergency word check is off because the triage policy is out of date. Assess the patient without it."
          tone="error"
        />
      ) : null}
      {view.news2 ? <EarlyWarningScore news2={view.news2} /> : null}
      {view.alerts.length === 0 ? (
        <Text style={{ color: T.textMid }}>No alert found. This does not mean the patient is well.</Text>
      ) : null}
      {view.alerts.map((alert) => (
        <AlertBox key={alert.id} alert={{ ...alert, patientName: null }}>
          {alert.status === "OPEN" ? <CloseAlert alert={alert} onClosed={() => void refresh()} /> : null}
        </AlertBox>
      ))}
      {view.earlierVisits.length > 0 ? (
        <View style={{ gap: 6 }}>
          <Text style={[styles.name, { color: T.text }]}>Visits in the last 30 days</Text>
          {view.earlierVisits.map((visit, index) => (
            <Text key={`${visit.at}-${index}`} style={{ color: T.textMid }}>
              {formatWhen(visit.at)}: {visit.complaint || "No complaint recorded"} | {visit.level || "No level"}
              {visit.heartRateBpm != null ? ` | HR ${visit.heartRateBpm}` : ""}
              {visit.bloodPressureSystolic != null
                ? ` | BP ${visit.bloodPressureSystolic}/${visit.bloodPressureDiastolic ?? "-"}` : ""}
              {visit.respiratoryRate != null ? ` | RR ${visit.respiratoryRate}` : ""}
              {visit.oxygenSaturation != null ? ` | SpO2 ${visit.oxygenSaturation}%` : ""}
              {visit.temperatureCelsius != null ? ` | ${visit.temperatureCelsius} C` : ""}
            </Text>
          ))}
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 2, borderRadius: 10, padding: 12, gap: 6 },
  title: { fontSize: 15, fontWeight: "800" },
  name: { fontSize: 14, fontWeight: "700" },
  small: { fontSize: 12 },
});
