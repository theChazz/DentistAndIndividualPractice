import { useState } from 'react';
import { ApiError } from '../api/client';
import { createInvoice, createPayment } from '../api/endpoints';
import {
  PAYMENT_METHODS,
  type Invoice,
  type InvoiceLineInput,
  type Payment,
  type PaymentMethod,
} from '../api/types';
import { formatZar } from '../lib/format';

interface LineDraft {
  description: string;
  code: string;
  amountRands: string; // entered in rands; converted to cents on submit
}

const EMPTY_LINE: LineDraft = { description: '', code: '', amountRands: '' };

/** RFC4122-ish client key so retries are idempotent on the server. */
function newIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `pay-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function randsToCents(rands: string): number {
  const n = Number.parseFloat(rands);
  if (Number.isNaN(n)) return 0;
  return Math.round(n * 100);
}

/**
 * Billing flow for a patient: build an invoice (one or more lines), issue it,
 * then take a payment against it. Shows the real invoice number + payment state.
 */
export function BillingPanel({
  patientId,
  appointmentId,
}: {
  patientId: string;
  appointmentId?: string;
}) {
  const [lines, setLines] = useState<LineDraft[]>([{ ...EMPTY_LINE }]);
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [method, setMethod] = useState<PaymentMethod>('Yoco');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function updateLine(idx: number, patch: Partial<LineDraft>) {
    setLines((prev) => prev.map((l, i) => (i === idx ? { ...l, ...patch } : l)));
  }
  function addLine() {
    setLines((prev) => [...prev, { ...EMPTY_LINE }]);
  }
  function removeLine(idx: number) {
    setLines((prev) => prev.filter((_, i) => i !== idx));
  }

  const totalCents = lines.reduce((s, l) => s + randsToCents(l.amountRands), 0);

  async function handleCreateInvoice(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const payload: InvoiceLineInput[] = lines
      .filter((l) => l.description.trim() && randsToCents(l.amountRands) > 0)
      .map((l) => ({
        description: l.description.trim(),
        code: l.code.trim() || undefined,
        amountCents: randsToCents(l.amountRands),
      }));
    if (payload.length === 0) {
      setError('Add at least one line with a description and amount.');
      return;
    }
    setBusy(true);
    try {
      const inv = await createInvoice({
        patientId,
        appointmentId,
        lines: payload,
      });
      setInvoice(inv);
      setPayment(null);
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 0
          ? 'Cannot reach the server — the invoice was not created.'
          : 'Could not create the invoice.',
      );
    } finally {
      setBusy(false);
    }
  }

  async function handleTakePayment() {
    if (!invoice) return;
    setError(null);
    setBusy(true);
    try {
      const p = await createPayment({
        invoiceId: invoice.id,
        method,
        amountCents: invoice.totalCents,
        idempotencyKey: newIdempotencyKey(),
      });
      setPayment(p);
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 0
          ? 'Cannot reach the server — the payment was not taken.'
          : 'Could not take the payment.',
      );
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setLines([{ ...EMPTY_LINE }]);
    setInvoice(null);
    setPayment(null);
    setError(null);
  }

  return (
    <div className="card billing-panel">
      <h3>Invoice &amp; payment</h3>

      {error && <div className="form-error">{error}</div>}

      {!invoice && (
        <form onSubmit={handleCreateInvoice}>
          <table className="data-table billing-lines">
            <thead>
              <tr>
                <th>Description</th>
                <th>Code</th>
                <th className="num">Amount (R)</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {lines.map((l, i) => (
                <tr key={i}>
                  <td>
                    <input
                      value={l.description}
                      onChange={(e) =>
                        updateLine(i, { description: e.target.value })
                      }
                      placeholder="e.g. Oral examination"
                    />
                  </td>
                  <td>
                    <input
                      className="code-input"
                      value={l.code}
                      onChange={(e) => updateLine(i, { code: e.target.value })}
                      placeholder="8101"
                    />
                  </td>
                  <td className="num">
                    <input
                      className="amount-input"
                      type="number"
                      min="0"
                      step="0.01"
                      value={l.amountRands}
                      onChange={(e) =>
                        updateLine(i, { amountRands: e.target.value })
                      }
                      placeholder="0.00"
                    />
                  </td>
                  <td>
                    {lines.length > 1 && (
                      <button
                        type="button"
                        className="mini danger"
                        onClick={() => removeLine(i)}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan={2}>Total</td>
                <td className="num">{formatZar(totalCents)}</td>
                <td />
              </tr>
            </tbody>
          </table>
          <div className="modal-actions">
            <button type="button" className="btn-link" onClick={addLine}>
              + Add line
            </button>
            <button type="submit" className="btn-primary" disabled={busy}>
              {busy ? 'Creating…' : 'Create invoice'}
            </button>
          </div>
        </form>
      )}

      {invoice && (
        <div className="invoice-result">
          <dl className="kv">
            <dt>Invoice</dt>
            <dd>
              <strong>{invoice.invoiceNumber}</strong>
            </dd>
            <dt>Total</dt>
            <dd>{formatZar(invoice.totalCents)}</dd>
            <dt>Status</dt>
            <dd>
              <span className="pill">{invoice.status}</span>
            </dd>
          </dl>

          {!payment ? (
            <div className="take-payment">
              <label>
                Payment method
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>
              <div className="modal-actions">
                <button type="button" className="btn-link" onClick={reset}>
                  Start over
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleTakePayment}
                  disabled={busy}
                >
                  {busy
                    ? 'Processing…'
                    : `Take ${formatZar(invoice.totalCents)} via ${method}`}
                </button>
              </div>
            </div>
          ) : (
            <div className="payment-result">
              <dl className="kv">
                <dt>Payment</dt>
                <dd>
                  <span
                    className={`pill ${
                      payment.state === 'Confirmed' ? 'tier-T3' : 'warn'
                    }`}
                  >
                    {payment.state}
                  </span>
                </dd>
                <dt>Method</dt>
                <dd>{payment.method}</dd>
                <dt>Amount</dt>
                <dd>{formatZar(payment.amountCents)}</dd>
                {payment.confirmedUtc && (
                  <>
                    <dt>Confirmed</dt>
                    <dd>
                      {new Date(payment.confirmedUtc).toLocaleString('en-ZA')}
                    </dd>
                  </>
                )}
              </dl>
              <button type="button" className="btn-link" onClick={reset}>
                New invoice
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
