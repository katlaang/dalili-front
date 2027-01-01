import type { QueueTicket } from "../api/types";

/**
 * Every ticket starts as GREEN before anyone has seen the patient. Showing that default would
 * look like a real "non-urgent" decision, so it returns "" until the patient has been triaged.
 * A more urgent level, such as an ambulance arrival or an escalation, is always shown.
 */
export function getShownTriageLevel(ticket?: QueueTicket | null): string {
  if (!ticket) return "";
  const level = (ticket.triageLevel || "").toUpperCase();
  return ticket.triaged || (level && level !== "GREEN") ? level : "";
}
