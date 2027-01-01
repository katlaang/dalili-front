export type SessionActor = "STAFF" | "PATIENT" | "KIOSK";

export interface ApiContext {
  baseUrl: string;
  token: string;
}

export interface ApiErrorShape {
  status: number;
  message: string;
  details?: unknown;
}

export interface LoginResponse {
  token: string | null;
  message: string;
  role?: string | null;
}

export interface HealthResponse {
  status?: string;
  message?: string;
  timestamp?: string;
  [key: string]: unknown;
}

export type PregnancyStatus =
  | "UNKNOWN"
  | "NOT_APPLICABLE"
  | "NOT_PREGNANT"
  | "PREGNANT"
  | "POSTPARTUM";

export type PregnancyTestStatus =
  | "UNKNOWN"
  | "NOT_APPLICABLE"
  | "NOT_ORDERED"
  | "ORDERED"
  | "PENDING"
  | "NEGATIVE"
  | "POSITIVE"
  | "DECLINED";

export type VulnerabilityIndicator =
  | "ELDERLY"
  | "NEWBORN"
  | "EXPECTANT"
  | "POSTPARTUM_RECOVERY"
  | "POSTPARTUM_DEPRESSION_RISK"
  | "DISABILITY_SUPPORT"
  | "FALL_RISK"
  | "MENTAL_HEALTH_RISK"
  | "DOMESTIC_VIOLENCE_RISK"
  | "CHRONIC_COMPLEXITY";

export interface DashboardComplaint {
  key: string;
  label: string;
  count: number;
}

export interface DashboardBreakdownItem {
  key: string;
  label: string;
  count: number;
}

export interface DashboardDurationMetric {
  label: string;
  averageMinutes?: number | null;
  minMinutes?: number | null;
  maxMinutes?: number | null;
  sampleSize?: number | null;
}

export interface DashboardAgeBucket {
  key: string;
  label: string;
  count: number;
}

export interface ClinicalDashboard {
  dashboardType: string;
  viewerRole: string;
  subjectLabel: string;
  activityLabel: string;
  patientsSeenToday: number;
  patientsSeenWeek: number;
  patientsSeenMonth: number;
  mostCommonComplaintWeek?: DashboardComplaint | null;
  mostCommonComplaintMonth?: DashboardComplaint | null;
  recurringIssueFlagged: boolean;
  recurringIssueMessage?: string | null;
  todayCategoryBreakdown: DashboardBreakdownItem[];
  todayUrgencyBreakdown: DashboardBreakdownItem[];
  processingTimeToday?: DashboardDurationMetric | null;
  ageDistributionMonth: DashboardAgeBucket[];
  aiTranscriptionCorrectnessWeekPercent?: number | null;
  aiTranscriptionCorrectnessMonthPercent?: number | null;
  weekStartDate?: string | null;
  monthStartDate?: string | null;
  generatedAt?: string | null;
}

export interface QueueTicket {
  id: string;
  patientId: string;
  patientMrn?: string;
  patientNumber?: string;
  patientName?: string;
  patientDateOfBirth?: string | null;
  patientAgeYears?: number | null;
  patientAgeInDays?: number | null;
  pregnancyStatus?: PregnancyStatus | null;
  pregnancyTestStatus?: PregnancyTestStatus | null;
  lastMenstrualPeriodDate?: string | null;
  remembersLastMenstrualPeriod?: boolean | null;
  isPregnant?: boolean | null;
  newborn?: boolean | null;
  elderly?: boolean | null;
  fetalHealthCheckRequired?: boolean | null;
  fetalHealthNotes?: string | null;
  bmi?: number | null;
  manualRedFlag?: boolean | null;
  manualRedFlagReason?: string | null;
  vulnerabilityIndicators?: VulnerabilityIndicator[] | null;
  vulnerabilityNotes?: string | null;
  ancillaryHold?: boolean | null;
  ancillaryHoldStatus?: string | null;
  ancillaryHoldReason?: string | null;
  ancillaryStepCode?: string | null;
  ancillaryStepLabel?: string | null;
  ancillaryHoldStartedAt?: string | null;
  ancillaryHoldResumedAt?: string | null;
  waitingForPregnancyTest?: boolean | null;
  queueDate: string;
  ticketNumber: string;
  trackingNumber?: string;
  workflowNumber?: string;
  category: string;
  triageLevel: string;
  status: string;
  triaged: boolean;
  triageAssessmentId?: string;
  effectivePriority?: number;
  initialComplaint?: string;
  triageSummary?: string;
  suggestedPrimaryDiagnosis?: string;
  suggestedDiagnoses?: string;
  targetWaitMinutes: number;
  overdue: boolean;
  waitTimeMinutes: number;
  missedCallCount: number;
  ambulanceArrival: boolean;
  createdAt: string;
  triagedAt?: string;
  calledAt?: string;
  calledByStaffName?: string;
  counterNumber?: string;
  startedAt?: string;
  completedAt?: string;
  escalationReason?: string;
  admissionReason?: string;
  appointmentId?: string;
  appointmentScheduledAt?: string;
  appointmentWindowOpensAt?: string;
  appointmentWindowClosesAt?: string;
  appointmentPriorityBoostApplied?: boolean;
  appointmentPriorityBoostAppliedAt?: string;
  assignedClinicianUserId?: string;
  assignedClinicianName?: string;
  assignedClinicianEmployeeId?: string;
  clinicianAssignmentSource?: string;
  clinicianHandoffNotes?: string;
  clinicianAssignedAt?: string;
  clinicianAssignedByStaffId?: string;
  clinicianAssignedByStaffName?: string;
  clinicianHandoffAcceptedAt?: string;
  clinicianHandoffAcceptedByStaffId?: string;
  clinicianHandoffAcceptedByStaffName?: string;
}

export interface QueueStats {
  [key: string]: unknown;
}

export interface KioskCheckInResponse {
  patientId: string;
  patientMrn: string;
  patientName: string;
  ticketId: string;
  ticketNumber: string;
  trackingNumber?: string;
  category: string;
  triageLevel: string;
  estimatedWaitMinutes: number;
  consentRecorded?: boolean;
  message: string;
}

export interface PatientResponse {
  id: string;
  mrn: string;
  nationalId?: string;
  fullName: string;
  givenName: string;
  familyName: string;
  dateOfBirth: string;
  sex: string;
  phoneNumber?: string;
  email?: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  ageYears?: number | null;
  ageInDays?: number | null;
  pregnancyStatus?: PregnancyStatus | null;
  pregnancyTestStatus?: PregnancyTestStatus | null;
  isPregnant?: boolean | null;
  manualRedFlag?: boolean | null;
  manualRedFlagReason?: string | null;
  vulnerabilityIndicators?: VulnerabilityIndicator[] | null;
  vulnerabilityNotes?: string | null;
  consentGiven: boolean;
  consentAt?: string;
  active: boolean;
  registeredAt: string;
  lastVisitAt?: string;
}

export interface TriageAssessment {
  id: string;
  patientId: string;
  queueTicketId: string;
  chiefComplaint: string;
  patientAgeYears?: number | null;
  patientAgeInDays?: number | null;
  patientSex?: string | null;
  temperatureCelsius?: number | string | null;
  heartRateBpm?: number | null;
  bloodPressureSystolic?: number | null;
  bloodPressureDiastolic?: number | null;
  respiratoryRate?: number | null;
  oxygenSaturation?: number | null;
  weightKg?: number | string | null;
  heightCm?: number | string | null;
  bmi?: number | null;
  painScore?: number | null;
  bloodGlucoseMmol?: number | string | null;
  consciousnessLevel?: string | null;
  supplementalOxygen?: boolean | null;
  newConfusion?: boolean | null;
  hasRedFlags?: boolean;
  chestPain?: boolean;
  difficultyBreathing?: boolean;
  strokeSymptoms?: boolean;
  severebleeding?: boolean;
  allergicReaction?: boolean;
  alteredMentalStatus?: boolean;
  pregnancyConcern?: boolean;
  severeAbdominalPain?: boolean;
  manualRedFlag?: boolean | null;
  manualRedFlagReason?: string | null;
  pregnancyStatus?: PregnancyStatus | null;
  pregnancyTestStatus?: PregnancyTestStatus | null;
  lastMenstrualPeriodDate?: string | null;
  remembersLastMenstrualPeriod?: boolean | null;
  pregnant?: boolean | null;
  newborn?: boolean | null;
  elderly?: boolean | null;
  fetalHealthCheckRequired?: boolean | null;
  fetalHealthNotes?: string | null;
  vulnerabilityIndicators?: VulnerabilityIndicator[] | null;
  vulnerabilityNotes?: string | null;
  historyOfPresentIllness?: string | null;
  allergies?: string | null;
  currentMedications?: string | null;
  pastMedicalHistory?: string | null;
  nursingNotes?: string | null;
  /** Both levels are null while automated triage is off and a nurse still has to choose. */
  systemTriageLevel?: string | null;
  finalTriageLevel?: string | null;
  manualTriageRequired?: boolean;
  triageOverridden?: boolean;
  overrideReason?: string;
  assessedAt?: string;
  [key: string]: unknown;
}

export interface EncounterSummary {
  id: string;
  encounterType: string;
  status: string;
  chiefComplaint: string;
  clinicianName: string;
  startedAt: string;
  completedAt?: string;
  diagnosisCount: number;
  medicationCount: number;
  addendumCount: number;
}

export interface EncounterPreviewPatientSummary {
  patientId?: string;
  mrn?: string;
  fullName?: string;
  givenName?: string;
  familyName?: string;
  dateOfBirth?: string;
  ageYears?: number | null;
  sex?: string;
  phoneNumber?: string;
  email?: string;
}

export interface EncounterPreviewQueueSummary {
  id?: string;
  ticketNumber?: string;
  workflowNumber?: string;
  patientId?: string;
  patientName?: string;
  triageLevel?: string;
  appointmentId?: string;
  appointmentScheduledAt?: string;
  assignedClinicianName?: string;
  category?: string;
  status?: string;
  patientDateOfBirth?: string | null;
  patientAgeYears?: number | null;
  patientAgeInDays?: number | null;
  pregnancyStatus?: PregnancyStatus | null;
  pregnancyTestStatus?: PregnancyTestStatus | null;
  isPregnant?: boolean | null;
  manualRedFlag?: boolean | null;
  manualRedFlagReason?: string | null;
  vulnerabilityIndicators?: VulnerabilityIndicator[] | null;
  vulnerabilityNotes?: string | null;
}

export interface EncounterPreviewTriageSummary {
  chiefComplaint?: string;
  temperatureCelsius?: number | null;
  heartRateBpm?: number | null;
  bloodPressureSystolic?: number | null;
  bloodPressureDiastolic?: number | null;
  respiratoryRate?: number | null;
  oxygenSaturation?: number | null;
  weightKg?: number | null;
  heightCm?: number | null;
  bmi?: number | null;
  painScore?: number | null;
  allergies?: string | null;
  currentMedications?: string | null;
  pastMedicalHistory?: string | null;
  historyOfPresentIllness?: string | null;
  nursingNotes?: string | null;
  finalTriageLevel?: string | null;
  pregnancyStatus?: PregnancyStatus | null;
  pregnancyTestStatus?: PregnancyTestStatus | null;
  lastMenstrualPeriodDate?: string | null;
  remembersLastMenstrualPeriod?: boolean | null;
  pregnant?: boolean | null;
  newborn?: boolean | null;
  elderly?: boolean | null;
  fetalHealthCheckRequired?: boolean | null;
  fetalHealthNotes?: string | null;
  manualRedFlag?: boolean | null;
  manualRedFlagReason?: string | null;
  vulnerabilityIndicators?: VulnerabilityIndicator[] | null;
  vulnerabilityNotes?: string | null;
}

export interface EncounterPreview {
  patient?: EncounterPreviewPatientSummary;
  queue?: EncounterPreviewQueueSummary;
  triage?: EncounterPreviewTriageSummary;
  activeMedications?: unknown[];
  alerts?: unknown[];
  recentEncounters?: unknown[];
  repeatCareSummary?: {
    repeatPatientWithCurrentClinician?: boolean;
    currentClinicianId?: string;
    currentClinicianName?: string;
    visitsWithCurrentClinician?: number;
    totalCompletedVisits?: number;
    lastVisitWithCurrentClinicianAt?: string;
  };
  diagnosisHistory?: Array<{
    encounterId?: string;
    date?: string;
    icdCode?: string;
    description?: string;
    primary?: boolean;
    clinicianName?: string;
    fromCurrentClinician?: boolean;
  }>;
  vitalTrends?: Array<{
    assessmentId?: string;
    date?: string;
    bloodPressureSystolic?: number;
    bloodPressureDiastolic?: number;
    heartRateBpm?: number;
    oxygenSaturation?: number;
    temperatureCelsius?: number;
    painScore?: number;
  }>;
  carePlanHistory?: Array<{
    encounterId?: string;
    date?: string;
    clinicianName?: string;
    suggestionSummary?: string;
  }>;
  [key: string]: unknown;
}

export interface EncounterResponse {
  id: string;
  patientId: string;
  queueTicketId?: string;
  triageAssessmentId?: string;
  clinicianId: string;
  clinicianName: string;
  clinicianRole: string;
  encounterType: string;
  status: string;
  chiefComplaint: string;
  hasTranscript: boolean;
  hasAiDraft: boolean;
  hasPhysicianNote: boolean;
  noteConfirmed: boolean;
  aiAccuracyRating?: string;
  transcriptAccuracyScore?: number;
  transcriptDiscrepancySummary?: string;
  diagnosisCount: number;
  medicationCount: number;
  startedAt: string;
  completedAt?: string;
  carePlanAgreementRequired?: boolean;
  carePlanAgreed?: boolean;
  carePlanAgreedAt?: string;
  carePlanAgreedBy?: string;
  diagnosisAgreementRequired?: boolean;
  diagnosisAgreed?: boolean;
  diagnosisAgreedAt?: string;
  diagnosisAgreedBy?: string;
  canModify: boolean;
  canHaveAddendum: boolean;
}

export interface EncounterAccessLogEntry {
  id: string;
  encounterId: string;
  accessedByUserId: string;
  accessedByName: string;
  accessReason: string;
  accessedAt: string;
  addendumCreated?: boolean;
  addendumId?: string;
}

export interface EncounterAccessLogResponse {
  entries: EncounterAccessLogEntry[];
  total: number;
}

export interface SuggestedMedication {
  name: string;
  dose: string;
  frequency: string;
  route: string;
  reason: string;
  interactionWarnings: string[];
  allergyWarnings: string[];
}

export interface CarePlanSuggestionResult {
  encounterId: string;
  advisoryOnly: boolean;
  warning: string;
  requiresPhysicianAgreement: boolean;
  carePlanAgreed: boolean;
  suggestedAt?: string;
  agreedAt?: string;
  agreedBy?: string;
  diagnosisBasis: string[];
  suggestedLabs: string[];
  suggestedTreatmentPlan: string[];
  suggestedMedications: SuggestedMedication[];
  interactionAlerts: string[];
}

export interface CarePlanAgreementResult {
  encounterId: string;
  carePlanAgreed: boolean;
  agreedAt?: string;
  agreedBy?: string;
}

export interface PrescriptionContent {
  encounterId: string;
  patientName: string;
  mrn: string;
  clinicName: string;
  orderedBy: string;
  orderDate: string;
  prescriptionText: string;
  medicationCount: number;
}

export interface AmbientTranscriptionResult {
  available: boolean;
  transcript?: string;
  provider?: string;
  model?: string;
  latencyMs: number;
  generatedAt?: string;
  errorMessage?: string;
}

export interface AiDraftGenerationResult {
  encounterId: string;
  available: boolean;
  draftNote?: string;
  extractedSymptoms: string[];
  flaggedItems: string[];
  confidence?: string;
  provider?: string;
  model?: string;
  latencyMs: number;
  generatedAt?: string;
  persisted: boolean;
  errorMessage?: string;
}

export interface TriageOutcomeResult {
  assessmentId: string;
  queueTicketId: string;
  ticketNumber: string;
  queueStatus: string;
  queuePosition: number;
  effectivePriority: number;
  waitTimeMinutes: number;
  targetWaitMinutes: number;
  systemTriageLevel: string;
  finalTriageLevel: string;
  triageOverridden: boolean;
  overrideReason?: string;
  triageSummary?: string;
  queueUpdated: boolean;
  returnedToWaitingQueue: boolean;
  suggestedPrimaryDiagnosis?: string;
  suggestedDiagnoses?: string[];
  differential: unknown;
}

export interface PatientPortalProfile {
  id: string;
  mrn: string;
  fullName: string;
  dateOfBirth: string;
  sex: string;
  ageYears?: number;
  phoneNumber?: string;
  email?: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
}

export interface PatientPortalQueueTicket {
  id: string;
  ticketNumber: string;
  trackingNumber?: string;
  category: string;
  triageLevel: string;
  status: string;
  initialComplaint?: string;
  counterNumber?: string;
  active: boolean;
  waitTimeMinutes: number;
  targetWaitMinutes: number;
  queueDate: string;
  createdAt?: string;
  calledAt?: string;
  startedAt?: string;
  completedAt?: string;
  triageSummary?: string;
  suggestedPrimaryDiagnosis?: string;
  admissionReason?: string;
  appointmentId?: string;
  appointmentScheduledAt?: string;
  appointmentWindowOpensAt?: string;
  appointmentWindowClosesAt?: string;
  appointmentPriorityBoostApplied?: boolean;
}

export interface PatientPortalEncounter {
  id: string;
  encounterType: string;
  status: string;
  chiefComplaint?: string;
  clinicianName: string;
  diagnosisCount: number;
  medicationCount: number;
  noteConfirmed: boolean;
  startedAt?: string;
  completedAt?: string;
}

export interface PatientPortalMedication {
  id: string;
  medicationName: string;
  brandName?: string;
  dosage: string;
  dosageForm?: string;
  frequency: string;
  route?: string;
  durationDays: number;
  quantity: number;
  instructions?: string;
  indication?: string;
  status: string;
  orderedByName: string;
  orderedAt?: string;
  printedAt?: string;
  dispensedAt?: string;
}

export interface PatientPortalSnapshot {
  profile: PatientPortalProfile;
  queue: PatientPortalQueueTicket[];
  activeQueueTicket?: PatientPortalQueueTicket;
  recentEncounters: PatientPortalEncounter[];
  recentMedications: PatientPortalMedication[];
  recentLabs?: LabResultView[];
  recentReferrals?: ReferralView[];
  recentNotes?: EncounterNoteView[];
  recentMessages?: PortalMessageView[];
  renewalRequests?: RenewalRequestView[];
  transferRequests?: TransferRequestView[];
  accessScope?: string;
  unreadMessageCount?: number;
}

export interface MedicationWithWarningsView {
  id: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  status?: string;
  contraindicationWarnings: string[];
}

export interface ContraindicationResponse {
  knownAllergies?: string;
  medications: MedicationWithWarningsView[];
}

export interface LabResultView {
  id: string;
  encounterId?: string;
  testName: string;
  resultValue?: string;
  unit?: string;
  referenceRange?: string;
  interpretation?: string;
  criticalResult: boolean;
  recordedAt?: string;
  recordedByName?: string;
}

export interface ReferralView {
  id: string;
  encounterId?: string;
  referredToFacility: string;
  specialty: string;
  reason: string;
  status?: string;
  referredAt?: string;
  referredByName?: string;
  notes?: string;
  outputFormat?: string;
  destinationUsesDalili?: boolean;
  printedAt?: string;
}

export interface EncounterNoteView {
  encounterId: string;
  encounterType?: string;
  status?: string;
  clinicianName?: string;
  physicianAuthoredNote?: string;
  finalNote?: string;
  aiDiscrepancySummary?: string;
  transcriptAccuracyScore?: number;
  noteConfirmed: boolean;
  startedAt?: string;
  completedAt?: string;
}

export interface PortalMessageView {
  id: string;
  threadId?: string | null;
  parentMessageId?: string | null;
  patientId?: string | null;
  patientMrn?: string | null;
  patientName?: string | null;
  senderId?: string | null;
  senderRole?: string | null;
  direction?: string;
  category?: string;
  senderName?: string;
  recipientId?: string | null;
  recipientRole?: string | null;
  recipientName?: string;
  readById?: string[] | null;
  linkedEncounterId?: string | null;
  linkedMedicationOrderId?: string | null;
  linkedLabResultId?: string | null;
  linkedReferralId?: string | null;
  subject?: string;
  body: string;
  createdAt?: string;
  readAt?: string;
}

export interface MessageThreadSummary {
  threadId?: string | null;
  patientId?: string | null;
  patientMrn?: string | null;
  patientName?: string | null;
  subject?: string | null;
  category?: string | null;
  latestPreview?: string | null;
  latestMessageId?: string | null;
  latestTimestamp?: string | null;
  latestSenderName?: string | null;
  latestSenderRole?: string | null;
  latestFromPatient?: boolean;
  unreadCount: number;
  messageCount: number;
}

export interface MessageThreadDetail {
  threadId?: string | null;
  patientId?: string | null;
  patientMrn?: string | null;
  patientName?: string | null;
  subject?: string | null;
  category?: string | null;
  latestTimestamp?: string | null;
  unreadCount: number;
  messages: PortalMessageView[];
}

export interface ChartAccessLogEntry {
  id: string;
  viewerId?: string | null;
  viewerFullName?: string | null;
  viewerRole?: string | null;
  patientId?: string | null;
  patientMrn?: string | null;
  patientName?: string | null;
  viewedArea?: string | null;
  viewedResource?: string | null;
  accessScope?: string | null;
  reason?: string | null;
  detail?: string | null;
  accessedAt?: string | null;
}

export interface ChartAccessLogResponse {
  entries: ChartAccessLogEntry[];
  total?: number | null;
}

export type DelegatedInstructionType =
  | "PREPARE_REFERRAL"
  | "ARRANGE_LAB"
  | "ARRANGE_IMAGING"
  | "FOLLOW_UP_CALL"
  | "PATIENT_EDUCATION"
  | "MEDICATION_COUNSELING"
  | "OBSERVE_AND_REPORT"
  | "OTHER";

export interface StaffRecipientView {
  id: string;
  username?: string | null;
  employeeId?: string | null;
  fullName?: string | null;
  role?: string | null;
}

export interface DelegatedInstructionView {
  id: string;
  encounterId?: string | null;
  patientId?: string | null;
  patientMrn?: string | null;
  patientName?: string | null;
  recipientUserId?: string | null;
  recipientName?: string | null;
  recipientRole?: string | null;
  instructionType: DelegatedInstructionType | string;
  priority?: string | null;
  subject: string;
  body: string;
  status?: string | null;
  createdAt?: string | null;
  createdByName?: string | null;
  linkedReferralId?: string | null;
  linkedLabResultId?: string | null;
  linkedImagingOrderId?: string | null;
}

export interface RenewalRequestView {
  id: string;
  medicationOrderId: string;
  medicationName: string;
  dosage: string;
  frequency: string;
  status?: string;
  requestNote?: string;
  requestedAt?: string;
  reviewedAt?: string;
  reviewComments?: string;
}

export interface TransferRequestView {
  id: string;
  sourceFacilityCode: string;
  targetFacilityCode: string;
  reason?: string;
  status?: string;
  emergencyBlocked: boolean;
  destinationUsesDalili?: boolean;
  linkedReferralId?: string;
  requestedAt?: string;
  reviewedAt?: string;
  reviewNotes?: string;
}

export interface AuthorizationView {
  id: string;
  authorizationType?: string;
  dataAccessScope?: string;
  authorizerRole?: string;
  authorizerName?: string;
  grantedAt?: string;
  expiresAt?: string;
  revoked: boolean;
}

export interface AccessResolution {
  scope: string;
  reason: string;
  admittedOverride: boolean;
}

export interface AppointmentView {
  id: string;
  appointmentNumber?: string;
  patientId?: string;
  patientName?: string;
  status: string;
  scheduledAt?: string;
  checkInWindowOpensAt?: string;
  checkInWindowClosesAt?: string;
  checkInEligibleNow?: boolean;
  kioskAccessCode?: string;
  kioskQrToken?: string;
  clinicianName?: string;
  clinicianEmployeeId?: string;
  departmentName?: string;
  facilityCode?: string;
  facilityName?: string;
  reason?: string;
  checkedInAt?: string;
  queueTicketId?: string;
  deactivationReason?: string;
  visitType?: VisitType | null;
  needsNurseNow?: boolean;
}

export type VisitType = "NEW_PROBLEM" | "FOLLOW_UP";

/** Clinical fields are missing for front desk staff. */
export interface SafetyAlert {
  id: string;
  patientId: string;
  patientName?: string | null;
  queueTicketId?: string | null;
  appointmentId?: string | null;
  message: string;
  createdAt: string;
  type?: "EMERGENCY_SIGN" | "REPEAT_COMPLAINT" | "WORSE_THAN_LAST_VISIT" | "EARLY_WARNING_SCORE" | null;
  finding?: string | null;
  reportedText?: string | null;
  status: "OPEN" | "ACKNOWLEDGED";
  acknowledgedBy?: string | null;
  acknowledgementNote?: string | null;
}

export interface EarlierVisit {
  at: string;
  complaint?: string | null;
  level?: string | null;
  temperatureCelsius?: number | null;
  heartRateBpm?: number | null;
  bloodPressureSystolic?: number | null;
  bloodPressureDiastolic?: number | null;
  respiratoryRate?: number | null;
  oxygenSaturation?: number | null;
}

export interface TicketSafetyView {
  alerts: SafetyAlert[];
  earlierVisits: EarlierVisit[];
  emergencyCheckActive: boolean;
  /** Missing before triage starts, and on servers without NEWS2. */
  news2?: News2 | null;
}

export interface News2 {
  /** Null when the score must not be used, for example in pregnancy. */
  score?: number | null;
  band?: "LOW" | "SINGLE_RED" | "MEDIUM" | "HIGH" | null;
  points: string[];
  missing: string[];
  notUsed?: string | null;
}

export interface TriagePolicyStatus {
  policyVersion: string;
  expiresDate?: string | null;
  daysUntilExpiry?: number | null;
  automatedTriageActive: boolean;
  message: string;
}

export interface AppointmentCheckInResponse {
  appointment: AppointmentView;
  queueTicket: QueueTicket;
}

export interface FacilityWorkflowConfig {
  facilityCode: string;
  facilityName: string;
  emergencyFlowEnabled: boolean;
  appointmentFlowEnabled: boolean;
  kioskEnabled: boolean;
  qrCheckInEnabled: boolean;
  patientPortalEnabled: boolean;
  prescriptionRenewalEnabled: boolean;
  aiTranscriptionEnabled: boolean;
  aiDifferentialEnabled: boolean;
  crossFacilityDataEnabled: boolean;
  referralPrintingEnabled: boolean;
  appointmentCheckInWindowMinutes: number;
  appointmentPriorityBoostEnabled: boolean;
  appointmentPriorityBoostMinutesBefore: number;
  appointmentPriorityBoostMinutesAfter: number;
  consentValidityHours: number;
  requireTriageForAppointments: boolean;
  updatedAt?: string;
  updatedBy?: string;
}

export interface AdminStaffAccount {
  userId: string;
  username: string;
  email?: string | null;
  fullName: string;
  role: string;
  actorType: string;
  active: boolean;
}

export interface AdminUserAccount {
  userId: string;
  username: string;
  email?: string | null;
  fullName: string;
  role: string;
  actorType: string;
  active: boolean;
}

export interface AdminActiveSession {
  sessionId: string;
  userId: string;
  username?: string | null;
  fullName?: string | null;
  role?: string | null;
  actorType: string;
  createdAt: string;
  lastActivity: string;
}

export interface AdminAuditEvent {
  eventId: string;
  timestamp: string;
  eventType: string;
  sessionId: string;
  actorId: string;
  deviceId: string;
  patientContextRedacted: boolean;
}

export interface FrontDeskPatientLookup {
  patientId: string;
  patientUuid: string;
  fullName: string;
  dateOfBirth: string;
  hasPendingAppointment: boolean;
}

export interface CurrentUserProfile {
  userId: string;
  username: string;
  fullName: string;
  role: string;
}
