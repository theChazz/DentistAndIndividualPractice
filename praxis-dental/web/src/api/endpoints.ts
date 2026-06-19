// Typed endpoint helpers wrapping the raw fetch client.
// Each function maps 1:1 to a REAL backend route (verified against :5000).

import { api } from './client';
import type {
  Appointment,
  AppointmentType,
  Chair,
  CreateAppointmentRequest,
  CreateInvoiceRequest,
  CreatePatientRequest,
  CreatePaymentRequest,
  Dashboard,
  Invoice,
  PatientDetail,
  PatientSummary,
  Payment,
  Persona,
  Provider,
  Quote,
} from './types';

// --- Dashboard -------------------------------------------------------------

export const getDashboard = (date: string, signal?: AbortSignal) =>
  api.get<Dashboard>(`/dashboard?date=${encodeURIComponent(date)}`, signal);

// --- Auth personas (login "sign in as another role") -----------------------

export const getPersonas = (signal?: AbortSignal) =>
  api.get<Persona[]>('/auth/personas', signal);

// --- Reference data (Setup) ------------------------------------------------

export const getProviders = (signal?: AbortSignal) =>
  api.get<Provider[]>('/providers', signal);
export const createProvider = (body: { name: string; discipline: string }) =>
  api.post<Provider>('/providers', body);

export const getChairs = (signal?: AbortSignal) =>
  api.get<Chair[]>('/chairs', signal);
export const createChair = (body: { name: string }) =>
  api.post<Chair>('/chairs', body);

export const getAppointmentTypes = (signal?: AbortSignal) =>
  api.get<AppointmentType[]>('/appointment-types', signal);
export const createAppointmentType = (body: {
  name: string;
  durationMinutes: number;
}) => api.post<AppointmentType>('/appointment-types', body);

// --- Diary -----------------------------------------------------------------

export const getAppointments = (date: string, signal?: AbortSignal) =>
  api.get<Appointment[]>(`/appointments?date=${encodeURIComponent(date)}`, signal);

export const createAppointment = (body: CreateAppointmentRequest) =>
  api.post<Appointment>('/appointments', body);

// --- Patients --------------------------------------------------------------

export const getPatients = (signal?: AbortSignal) =>
  api.get<PatientSummary[]>('/patients', signal);

export const getPatient = (id: string, signal?: AbortSignal) =>
  api.get<PatientDetail>(`/patients/${id}`, signal);

export const createPatient = (body: CreatePatientRequest) =>
  api.post<PatientDetail>('/patients', body);

export const getQuote = (id: string, codes: string[], signal?: AbortSignal) =>
  api.get<Quote>(
    `/patients/${id}/quote?codes=${encodeURIComponent(codes.join(','))}`,
    signal,
  );

// --- Invoices & payments ---------------------------------------------------

export const createInvoice = (body: CreateInvoiceRequest) =>
  api.post<Invoice>('/invoices', body);

export const getInvoice = (id: string) => api.get<Invoice>(`/invoices/${id}`);

export const createPayment = (body: CreatePaymentRequest) =>
  api.post<Payment>('/payments', body);
