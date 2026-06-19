// API DTOs for the Praxis Dental web console.
// Money is always represented in cents (integer ZAR) per the stack conventions.
// These shapes mirror the REAL backend at /api/v1 (verified against the live server).

export interface LoginRequest {
  email: string;
  password: string;
}

/** The API returns a flat auth payload (token + user fields), not a nested user object. */
export interface LoginResponse {
  token: string;
  userId: string;
  email: string;
  role: string;
  displayName: string | null;
}

/** RBAC roles surfaced in the console (PRD §10). */
export type Role =
  | 'owner'
  | 'principal'
  | 'associate'
  | 'hygienist'
  | 'assistant'
  | 'receptionist'
  | 'billing'
  | 'manager'
  | 'information_officer'
  | 'patient';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type Language = 'EN' | 'AF' | 'ZU';

// ---------------------------------------------------------------------------
// Patients
// ---------------------------------------------------------------------------

export interface MedicalAid {
  scheme: string; // e.g. "Discovery"
  plan: string; // e.g. "Classic Smart"
  memberNumber: string;
  dependantCode: string;
  /** Eligibility tier discovered for this membership (PRD §11). */
  eligibilityTier: EligibilityTier;
}

/**
 * Tiered eligibility (PRD §11). Drives how honestly a quote can be presented:
 *  T1 = membership only        -> estimate only, no balance
 *  T2 = eligibility + status   -> co-pay shown as a range
 *  T3 = benefit-balance known  -> exact figure with "as at <timestamp>"
 */
export type EligibilityTier = 'T1' | 'T2' | 'T3';

export interface PatientSummary {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  language: Language;
  scheme: string | null;
}

export interface PatientDetail extends PatientSummary {
  /** SA ID number — the real API field is `saIdNumber`, not `idNumber`. */
  saIdNumber: string;
  email: string | null;
  dateOfBirth: string | null; // ISO date/datetime
  /** Single medical-aid object (or null for private/cash patients). */
  medicalAid: MedicalAid | null;
  /** Free-text medical alerts (allergies, conditions). */
  medicalAlerts: string[];
}

export interface CreatePatientRequest {
  firstName: string;
  lastName: string;
  phone: string;
  language: Language;
  saIdNumber?: string;
  email?: string | null;
}

// ---------------------------------------------------------------------------
// Quoting (honest-quoting rule, PRD §11)
// ---------------------------------------------------------------------------

export interface QuoteLine {
  code: string; // SADA / tariff code
  description: string;
  feeCents: number; // gross fee in cents
}

export interface Quote {
  patientId: string;
  lines: QuoteLine[];
  grossCents: number;
  /** Tier governs confidence labelling. */
  tier: EligibilityTier;
  /** Estimated patient liability (co-pay). For T3 a point value; for T1/T2 the range bounds are populated instead. */
  estimateCents: number;
  /** Lower/upper bound of patient liability when the benefit is unknown (T1/T2). Null for T3 (exact figure). */
  rangeLowCents: number | null;
  rangeHighCents: number | null;
  /** ISO timestamp the benefit balance was read (T3 only). */
  balanceAsAt: string | null;
}

// ---------------------------------------------------------------------------
// Diary / appointments
// ---------------------------------------------------------------------------

export interface Provider {
  id: string;
  name: string;
  discipline: 'dentist' | 'hygienist';
}

export interface Chair {
  id: string;
  name: string;
}

export interface AppointmentType {
  id: string;
  name: string;
  durationMinutes: number;
}

/**
 * Appointment status as returned by the API. The server emits PascalCase
 * (e.g. "Booked", "Confirmed"); we normalise on display.
 */
export type AppointmentStatus = string;

export interface Appointment {
  id: string;
  patientId: string | null;
  patientName: string;
  providerId: string;
  chairId: string;
  start: string; // ISO datetime (local, no offset)
  end: string; // ISO datetime
  status: AppointmentStatus;
  appointmentType: string;
  appointmentTypeId?: string;
  notes?: string | null;
}

/** Exact POST body the real /appointments endpoint expects. */
export interface CreateAppointmentRequest {
  patientId: string;
  providerId: string;
  chairId: string;
  appointmentTypeId: string;
  start: string;
  end: string;
}

// ---------------------------------------------------------------------------
// Invoicing & payments
// ---------------------------------------------------------------------------

export interface InvoiceLineInput {
  description: string;
  code?: string;
  amountCents: number;
}

export interface CreateInvoiceRequest {
  patientId: string;
  appointmentId?: string;
  lines: InvoiceLineInput[];
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  patientId: string;
  totalCents: number;
  status: string;
}

// ---------------------------------------------------------------------------
// Dashboard (GET /api/v1/dashboard?date=YYYY-MM-DD)
// ---------------------------------------------------------------------------

export interface LoadSheddingInfo {
  active: boolean;
  stage: number;
  window: string; // e.g. "18:00–20:30"
  message: string;
}

export interface TodaysAppointmentsKpi {
  count: number;
  deltaVsYesterday: number;
  walkIns: number;
}

export interface RevenueTodayKpi {
  totalCents: number;
  cashCents: number;
  medicalAidCents: number;
  deltaPct: number;
}

export interface OutstandingClaimsKpi {
  totalCents: number;
  claimCount: number;
  shortPaidCount: number;
}

export interface NoShowRateKpi {
  pct: number;
  deltaPct: number;
}

export interface DashboardKpis {
  todaysAppointments: TodaysAppointmentsKpi;
  revenueToday: RevenueTodayKpi;
  outstandingClaims: OutstandingClaimsKpi;
  noShowRate: NoShowRateKpi;
}

/** Payer tag on a queued patient. */
export type Payer = 'Medical Aid' | 'Cash';

/** Live-queue status pill. */
export type QueueStatus =
  | 'In chair'
  | 'Arrived'
  | 'Walk-in'
  | 'Confirmed'
  | 'Booked';

export interface QueueEntry {
  time: string; // "08:30"
  patientName: string;
  initials: string;
  procedure: string;
  provider: string;
  payer: Payer;
  status: QueueStatus;
}

export type NeedsAttentionType =
  | 'short_paid'
  | 'overdue_invoice'
  | 'recall'
  | 'claim_rejected'
  | 'message';

export interface NeedsAttentionItem {
  type: NeedsAttentionType;
  title: string;
  detail: string;
}

export interface WhatsAppMessage {
  patientName: string;
  initials: string;
  lastMessage: string;
  unread: boolean;
}

export interface Dashboard {
  greetingName: string;
  practiceName: string;
  branch: string;
  dateLabel: string;
  loadShedding: LoadSheddingInfo;
  kpis: DashboardKpis;
  liveQueue: QueueEntry[];
  needsAttention: NeedsAttentionItem[];
  whatsappInbox: WhatsAppMessage[];
  recallsDue: number;
}

/** Persona for the "Sign in as another role" control. */
export interface Persona {
  email: string;
  displayName: string;
  role: string;
}

export type PaymentMethod =
  | 'Yoco'
  | 'SnapScan'
  | 'Speedpoint'
  | 'PayShap'
  | 'EFT'
  | 'Cash';

export const PAYMENT_METHODS: PaymentMethod[] = [
  'Yoco',
  'SnapScan',
  'Speedpoint',
  'PayShap',
  'EFT',
  'Cash',
];

export interface CreatePaymentRequest {
  invoiceId: string;
  method: PaymentMethod;
  amountCents: number;
  idempotencyKey: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  method: PaymentMethod;
  state: string;
  idempotencyKey: string;
  gatewayRef: string | null;
  amountCents: number;
  confirmedUtc: string | null;
}
