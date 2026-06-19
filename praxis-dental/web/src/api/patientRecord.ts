// Typed helpers for the Patient Record screen.
// Wraps GET /api/v1/patients/{id}/record and the patients list.
// Money is always integer cents (ZAR) per the stack conventions.

import { api } from './client';
import type { PatientSummary } from './types';

/** A single past visit on the patient's timeline. */
export interface RecordVisit {
  dateUtc: string; // ISO datetime
  service: string;
  provider: string;
  /** Scheme tag from the backend, e.g. "MedicalAid" | "Cash". */
  payer: string;
  status: string;
}

/** An invoice summary as shown on the patient's record (not the full line view). */
export interface RecordInvoice {
  id: string;
  invoiceNumber: string;
  issuedUtc: string; // ISO datetime
  totalCents: number;
  schemePaidCents: number;
  patientPortionCents: number;
  status: string;
}

/** A claim summary with short-pay reason codes where present. */
export interface RecordClaim {
  id: string;
  submittedUtc: string; // ISO datetime
  status: string; // e.g. "ShortPaid" | "Submitted" | "Paid" | "Rejected"
  claimedCents: number;
  paidCents: number;
  /** Free-text reason / tariff codes from the scheme response. */
  reasonCodes: string | null;
}

/** A clinical / admin note. Shape is tolerant — the dataset may surface either field set. */
export interface RecordNote {
  id?: string;
  createdUtc?: string; // ISO datetime
  author?: string | null;
  body?: string | null;
  text?: string | null;
}

export interface PatientRecordPatient {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  saIdNumber: string | null;
  dateOfBirth: string | null;
  age: number | null;
  phone: string | null;
  email: string | null;
  addressLine: string | null;
  language: string;
}

export interface PatientRecordMedicalAid {
  scheme: string;
  plan: string;
  memberNumber: string;
  status: string; // e.g. "Active"
}

export interface PatientRecordConsent {
  popiaGranted: boolean;
  grantedAtUtc: string | null;
  lastViewedBy: string | null;
  lastViewedAtUtc: string | null;
}

export interface PatientRecordHistory {
  visits: RecordVisit[];
  invoices: RecordInvoice[];
  claims: RecordClaim[];
  notes: RecordNote[];
}

export interface PatientRecord {
  patient: PatientRecordPatient;
  medicalAid: PatientRecordMedicalAid | null;
  balanceCents: number;
  consent: PatientRecordConsent;
  history: PatientRecordHistory;
}

/** GET /api/v1/patients/{id}/record */
export function getPatientRecord(
  id: string,
  signal?: AbortSignal,
): Promise<PatientRecord> {
  return api.get<PatientRecord>(`/patients/${id}/record`, signal);
}

/** GET /api/v1/patients — used to pick a real patient when none is supplied. */
export function listPatients(signal?: AbortSignal): Promise<PatientSummary[]> {
  return api.get<PatientSummary[]>('/patients', signal);
}
