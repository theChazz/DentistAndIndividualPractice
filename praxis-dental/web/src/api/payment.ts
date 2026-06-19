// Typed helpers for the Payment / invoice screen.
// Wraps GET /api/v1/invoices/{id}, POST /api/v1/invoices, POST /api/v1/payments.
// Money is always integer cents (ZAR); every payment carries an idempotency key.

import { api } from './client';
import type { PatientSummary } from './types';

/** SA payment-method mix surfaced on the picker. */
export type SaPaymentMethod =
  | 'Yoco'
  | 'SnapScan'
  | 'Speedpoint'
  | 'PayShap'
  | 'EFT'
  | 'Cash';

export const SA_PAYMENT_METHODS: SaPaymentMethod[] = [
  'Yoco',
  'SnapScan',
  'Speedpoint',
  'PayShap',
  'EFT',
  'Cash',
];

/**
 * A single invoice line. The live API returns quantity / unit / line-total
 * fields; the simpler `amountCents` is accepted for forward-compat. The
 * `lineAmountCents` helper below resolves whichever is present.
 */
export interface InvoiceLine {
  description: string;
  code?: string | null;
  quantity?: number;
  unitPriceCents?: number;
  lineTotalCents?: number;
  amountCents?: number;
}

export interface InvoiceDetail {
  id: string;
  invoiceNumber: string;
  patientId: string;
  totalCents: number;
  status: string;
  schemePaidCents: number;
  patientPortionCents: number;
  lines: InvoiceLine[];
}

export interface CreateInvoiceBody {
  patientId: string;
  appointmentId?: string;
  lines: { description: string; code?: string; amountCents: number }[];
}

export interface PaymentResult {
  id: string;
  invoiceId: string;
  method: string;
  state: string;
  idempotencyKey: string;
  gatewayRef: string | null;
  amountCents: number;
  confirmedUtc: string | null;
}

export interface CreatePaymentBody {
  invoiceId: string;
  method: SaPaymentMethod;
  amountCents: number;
  idempotencyKey: string;
}

/** Resolve a line's amount in cents whichever field the API populated. */
export function lineAmountCents(line: InvoiceLine): number {
  return line.lineTotalCents ?? line.amountCents ?? line.unitPriceCents ?? 0;
}

/** GET /api/v1/invoices/{id} */
export function getInvoiceDetail(
  id: string,
  signal?: AbortSignal,
): Promise<InvoiceDetail> {
  return api.get<InvoiceDetail>(`/invoices/${id}`, signal);
}

/** POST /api/v1/invoices */
export function createInvoice(body: CreateInvoiceBody): Promise<InvoiceDetail> {
  return api.post<InvoiceDetail>('/invoices', body);
}

/** POST /api/v1/payments — idempotency key is required and generated client-side. */
export function takePayment(body: CreatePaymentBody): Promise<PaymentResult> {
  return api.post<PaymentResult>('/payments', body);
}

/** Generate an idempotency key for a payment write (load-shedding double-charge guard). */
export function newIdempotencyKey(): string {
  return crypto.randomUUID();
}

/** GET /api/v1/patients — used to discover a real patient/invoice when none is wired. */
export function listPatients(signal?: AbortSignal): Promise<PatientSummary[]> {
  return api.get<PatientSummary[]>('/patients', signal);
}

/** GET /api/v1/patients/{id}/record — used only to discover an unpaid invoice id. */
export function getPatientInvoiceIds(
  patientId: string,
  signal?: AbortSignal,
): Promise<
  { id: string; status: string; patientPortionCents: number }[]
> {
  return api
    .get<{ history: { invoices: { id: string; status: string; patientPortionCents: number }[] } }>(
      `/patients/${patientId}/record`,
      signal,
    )
    .then((r) => r.history.invoices);
}
