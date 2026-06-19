// Typed diary fetch helpers for the Praxis Dental web console.
// Wraps the raw fetch client; types are kept local to this file so the diary
// screen stays self-contained. Verified against the live API at :5000.

import { api } from './client';

// ---------------------------------------------------------------------------
// Reference data
// ---------------------------------------------------------------------------

export interface DiaryProvider {
  id: string;
  /** Display name, e.g. "Priya Reddy". */
  name: string;
  discipline: 'dentist' | 'hygienist' | string;
}

export interface DiaryChair {
  id: string;
  name: string;
}

export interface DiaryAppointmentType {
  id: string;
  name: string;
  durationMinutes: number;
}

export interface DiaryPatient {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  scheme: string | null;
}

// ---------------------------------------------------------------------------
// Appointments
// ---------------------------------------------------------------------------

/**
 * Appointment status as emitted by the server (PascalCase). We normalise these
 * to the design-system pill states on display — see `pillStatusFor`.
 */
export type DiaryAppointmentStatus =
  | 'Booked'
  | 'Confirmed'
  | 'Arrived'
  | 'InProgress'
  | 'Completed'
  | 'Cancelled'
  | 'NoShow'
  | 'WalkIn'
  | 'Hold'
  | string;

export interface DiaryAppointment {
  id: string;
  patientId: string | null;
  patientName: string;
  providerId: string;
  chairId: string;
  /** ISO datetime (local wall-clock, no offset). */
  start: string;
  end: string;
  status: DiaryAppointmentStatus;
  appointmentType: string;
  appointmentTypeId?: string;
  notes?: string | null;
}

export interface CreateDiaryAppointment {
  patientId: string;
  providerId: string;
  chairId: string;
  appointmentTypeId: string;
  /** ISO datetime, e.g. "2026-06-16T09:30:00". */
  start: string;
  end: string;
}

export interface NextAvailableSlot {
  start: string; // ISO datetime
  end: string; // ISO datetime
  chairId: string;
  chairName: string;
}

// ---------------------------------------------------------------------------
// Fetch helpers (1:1 with real routes)
// ---------------------------------------------------------------------------

export const fetchProviders = (signal?: AbortSignal) =>
  api.get<DiaryProvider[]>('/providers', signal);

export const fetchChairs = (signal?: AbortSignal) =>
  api.get<DiaryChair[]>('/chairs', signal);

export const fetchAppointmentTypes = (signal?: AbortSignal) =>
  api.get<DiaryAppointmentType[]>('/appointment-types', signal);

export const fetchPatients = (signal?: AbortSignal) =>
  api.get<DiaryPatient[]>('/patients', signal);

export const fetchAppointments = (date: string, signal?: AbortSignal) =>
  api.get<DiaryAppointment[]>(
    `/appointments?date=${encodeURIComponent(date)}`,
    signal,
  );

export const bookAppointment = (body: CreateDiaryAppointment) =>
  api.post<DiaryAppointment>('/appointments', body);

export const fetchNextAvailable = (
  providerId: string,
  durationMinutes: number,
  signal?: AbortSignal,
) =>
  api.get<NextAvailableSlot>(
    `/appointments/next-available?providerId=${encodeURIComponent(
      providerId,
    )}&durationMinutes=${durationMinutes}`,
    signal,
  );

// ---------------------------------------------------------------------------
// Status mapping — server PascalCase -> design-system StatusPill states.
// (StatusPill accepts: confirmed | pending | walkin | arrived | inchair |
//  completed | cancelled | noshow)
// ---------------------------------------------------------------------------

export type DiaryPillStatus =
  | 'confirmed'
  | 'pending'
  | 'walkin'
  | 'arrived'
  | 'inchair'
  | 'completed'
  | 'cancelled'
  | 'noshow';

export function pillStatusFor(status: string): DiaryPillStatus {
  switch (status.toLowerCase().replace(/[\s_-]/g, '')) {
    case 'confirmed':
      return 'confirmed';
    case 'arrived':
      return 'arrived';
    case 'inprogress':
    case 'inchair':
      return 'inchair';
    case 'walkin':
      return 'walkin';
    case 'completed':
    case 'done':
      return 'completed';
    case 'cancelled':
      return 'cancelled';
    case 'noshow':
      return 'noshow';
    case 'hold':
      return 'pending';
    default:
      return 'pending'; // Booked / unknown -> pending
  }
}
