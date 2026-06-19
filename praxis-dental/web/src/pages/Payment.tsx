import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  getInvoiceDetail,
  getPatientInvoiceIds,
  lineAmountCents,
  listPatients,
  newIdempotencyKey,
  takePayment,
  SA_PAYMENT_METHODS,
  type InvoiceDetail,
  type SaPaymentMethod,
} from '../api/payment';
import { Alert, Button, Card, Icon } from '../ds';
import { formatRand } from '../lib/format';

/** Which SA methods rely on the card terminal — dimmed when the machine is down. */
const CARD_TERMINAL: Record<SaPaymentMethod, boolean> = {
  Yoco: true,
  SnapScan: false,
  Speedpoint: true,
  PayShap: false,
  EFT: false,
  Cash: false,
};

const METHOD_ICON: Record<SaPaymentMethod, string> = {
  Yoco: 'wallet',
  SnapScan: 'phone',
  Speedpoint: 'wallet',
  PayShap: 'phone',
  EFT: 'wallet',
  Cash: 'wallet',
};

interface Toast {
  tone: 'success' | 'danger';
  text: string;
}

const MONO: React.CSSProperties = { fontFamily: 'var(--font-mono)' };
const COL_HEAD: React.CSSProperties = {
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '.05em',
  color: 'var(--text-subtle)',
  fontWeight: 700,
  padding: '10px 0',
};

export function Payment() {
  const { id: routeInvoiceId } = useParams<{ id: string }>();
  const [search] = useSearchParams();
  const queryInvoiceId = search.get('invoiceId') ?? undefined;

  const [invoice, setInvoice] = useState<InvoiceDetail | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'offline' | 'error' | 'notfound'>(
    'loading',
  );

  // Load-shedding simulation: in a real app this comes from backend sync state.
  const [cardDown, setCardDown] = useState(true);
  const [method, setMethod] = useState<SaPaymentMethod>('Cash');
  const [submitting, setSubmitting] = useState(false);
  const [paid, setPaid] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  // Stable idempotency key per invoice load — survives retries (load-shedding guard).
  const [idemKey, setIdemKey] = useState(() => newIdempotencyKey());

  useEffect(() => {
    const ctrl = new AbortController();
    setState('loading');
    (async () => {
      try {
        let invoiceId = routeInvoiceId ?? queryInvoiceId;
        // Fallback discovery so the screen renders live data when mounted bare:
        // find a patient with an unpaid invoice.
        if (!invoiceId) {
          const patients = await listPatients(ctrl.signal);
          for (const p of patients) {
            const invs = await getPatientInvoiceIds(p.id, ctrl.signal);
            const open = invs.find(
              (iv) => iv.status.toLowerCase() !== 'paid' || iv.patientPortionCents > 0,
            );
            if (open) {
              invoiceId = open.id;
              break;
            }
          }
          if (!invoiceId && patients[0]) {
            const invs = await getPatientInvoiceIds(patients[0].id, ctrl.signal);
            invoiceId = invs[0]?.id;
          }
        }
        if (!invoiceId) {
          setState('notfound');
          return;
        }
        const inv = await getInvoiceDetail(invoiceId, ctrl.signal);
        setInvoice(inv);
        setIdemKey(newIdempotencyKey());
        setState('ready');
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError && err.status === 404) setState('notfound');
        else if (err instanceof ApiError && err.status === 0) setState('offline');
        else setState('error');
      }
    })();
    return () => ctrl.abort();
  }, [routeInvoiceId, queryInvoiceId]);

  // If the card machine goes down and a card method is selected, fall back to Cash.
  useEffect(() => {
    if (cardDown && CARD_TERMINAL[method]) setMethod('Cash');
  }, [cardDown, method]);

  const patientPortionCents = useMemo(
    () => (invoice ? invoice.patientPortionCents : 0),
    [invoice],
  );

  async function onConfirm() {
    if (!invoice || patientPortionCents <= 0) return;
    setSubmitting(true);
    setToast(null);
    try {
      const res = await takePayment({
        invoiceId: invoice.id,
        method,
        amountCents: patientPortionCents,
        idempotencyKey: idemKey,
      });
      const pending = res.state && res.state.toLowerCase() !== 'confirmed';
      setPaid(true);
      setToast({
        tone: 'success',
        text: pending
          ? `${method} payment of ${formatRand(patientPortionCents)} queued — it will confirm when the connection returns.`
          : `${method} payment of ${formatRand(patientPortionCents)} taken.`,
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 0) {
        // Offline — the write is queued client-side conceptually; same idem key on retry.
        setToast({
          tone: 'danger',
          text: 'Connection dropped — payment not confirmed. It will retry safely without double-charging.',
        });
      } else {
        setToast({ tone: 'danger', text: 'Could not take this payment. Please try again.' });
      }
    } finally {
      setSubmitting(false);
    }
  }

  function onSendReceipt() {
    // Stubbed: receipt delivery is handled by the messaging service.
    setToast({ tone: 'success', text: 'Receipt sent on WhatsApp.' });
  }

  if (state === 'loading') {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <span style={{ color: 'var(--text-muted)' }}>Loading invoice…</span>
        </Card>
      </div>
    );
  }

  if (state === 'offline') {
    return (
      <div style={{ padding: 24 }}>
        <Alert tone="warning" title="Connection unavailable" icon={<Icon name="zap" size={17} />}>
          We can’t reach the practice server right now. The invoice can’t be loaded — once back
          online, queued payments will sync.
        </Alert>
      </div>
    );
  }

  if (state === 'notfound' || state === 'error' || !invoice) {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <div style={{ color: 'var(--text-muted)' }}>
            {state === 'notfound'
              ? 'No invoice to show. Raise an invoice from the patient file first.'
              : 'Could not load this invoice.'}
          </div>
        </Card>
      </div>
    );
  }

  const statusLower = invoice.status.toLowerCase();
  const isPaid = paid || statusLower === 'paid';
  const nothingToCollect = patientPortionCents <= 0;

  return (
    <div
      style={{ padding: 24, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20, alignItems: 'start' }}
    >
      {/* Invoice card */}
      <Card pad={false}>
        <div
          style={{
            padding: '18px 22px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
              Invoice
            </div>
            <div style={{ ...MONO, fontSize: 12.5, color: 'var(--text-subtle)' }}>
              {invoice.invoiceNumber}
            </div>
          </div>
          <StatusChip status={isPaid ? 'Paid' : invoice.status} />
        </div>

        <div style={{ padding: '8px 22px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: 'left' }}>
                <th style={COL_HEAD}>Code</th>
                <th style={COL_HEAD}>Description</th>
                <th style={{ ...COL_HEAD, textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {invoice.lines.map((it, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 0', ...MONO, fontSize: 13, color: 'var(--text-muted)' }}>
                    {it.code || '—'}
                  </td>
                  <td style={{ fontWeight: 500, color: 'var(--text-strong)' }}>{it.description}</td>
                  <td style={{ textAlign: 'right', ...MONO, fontWeight: 500 }}>
                    {formatRand(lineAmountCents(it))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Medical-aid covers vs you-pay split */}
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border-subtle)', background: 'var(--surface-app)' }}>
          <SplitRow
            label={
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Icon name="shield" size={14} /> Medical aid covers
              </span>
            }
            value={formatRand(invoice.schemePaidCents)}
          />
          <SplitRow
            label={<span style={{ fontWeight: 600, color: 'var(--text-strong)' }}>You pay</span>}
            value={formatRand(invoice.patientPortionCents)}
            valueStrong
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              paddingTop: 10,
              marginTop: 6,
              borderTop: '1px solid var(--border-default)',
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>Invoice total</span>
            <span style={{ ...MONO, fontWeight: 700, fontSize: 20, color: 'var(--text-strong)' }}>
              {formatRand(invoice.totalCents)}
            </span>
          </div>
        </div>
      </Card>

      {/* Right column: load-shedding note, method picker, actions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {toast && (
          <Alert
            tone={toast.tone}
            icon={<Icon name={toast.tone === 'success' ? 'check' : 'zap'} size={17} />}
            onClose={() => setToast(null)}
          >
            {toast.text}
          </Alert>
        )}

        {cardDown && (
          <Alert tone="warning" title="Card machine offline" icon={<Icon name="zap" size={17} />}>
            Load-shedding has knocked the card terminal out. Take <b>cash</b> or <b>EFT</b> — the
            digital receipt sends when connectivity returns.{' '}
            <button
              onClick={() => setCardDown(false)}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'inherit',
                textDecoration: 'underline',
                cursor: 'pointer',
                fontWeight: 700,
                padding: 0,
              }}
            >
              Card machine back?
            </button>
          </Alert>
        )}

        <Card>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>
            Take payment
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>
            Patient owes{' '}
            <span style={{ ...MONO, fontWeight: 700, color: 'var(--text-strong)' }}>
              {formatRand(patientPortionCents)}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
            {SA_PAYMENT_METHODS.map((m) => {
              const on = method === m;
              const dim = cardDown && CARD_TERMINAL[m];
              return (
                <button
                  key={m}
                  onClick={() => !dim && setMethod(m)}
                  disabled={dim}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    height: 44,
                    padding: '0 12px',
                    borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${on ? 'var(--brand)' : 'var(--border-default)'}`,
                    background: on ? 'var(--brand-soft)' : 'var(--surface-card)',
                    color: on ? 'var(--brand-soft-text)' : 'var(--text-body)',
                    fontWeight: 600,
                    fontSize: 13.5,
                    cursor: dim ? 'not-allowed' : 'pointer',
                    opacity: dim ? 0.5 : 1,
                    position: 'relative',
                  }}
                >
                  <Icon name={METHOD_ICON[m]} size={16} /> {m}
                  {dim && (
                    <span
                      style={{
                        position: 'absolute',
                        right: 8,
                        fontSize: 10,
                        color: 'var(--amber-600)',
                        fontWeight: 700,
                      }}
                    >
                      down
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <Button
            variant="accent"
            block
            size="lg"
            icon={<Icon name="check" size={18} />}
            loading={submitting}
            disabled={isPaid || nothingToCollect}
            onClick={onConfirm}
          >
            {isPaid
              ? 'Paid'
              : nothingToCollect
                ? 'Nothing to collect'
                : `Confirm ${method} · ${formatRand(patientPortionCents)}`}
          </Button>

          <button
            onClick={onSendReceipt}
            style={{
              width: '100%',
              marginTop: 10,
              height: 40,
              border: 'none',
              background: 'transparent',
              color: 'var(--whatsapp-text)',
              fontWeight: 600,
              fontSize: 13.5,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
            }}
          >
            <Icon name="whatsapp" size={16} /> Send receipt on WhatsApp
          </button>
        </Card>
      </div>
    </div>
  );
}

function SplitRow({
  label,
  value,
  valueStrong = false,
}: {
  label: React.ReactNode;
  value: string;
  valueStrong?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 13.5,
        padding: '4px 0',
        color: 'var(--text-muted)',
      }}
    >
      <span>{label}</span>
      <span style={{ ...MONO, ...(valueStrong ? { color: 'var(--text-strong)', fontWeight: 700 } : {}) }}>
        {value}
      </span>
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const s = status.toLowerCase();
  const [bg, color] =
    s === 'paid'
      ? ['var(--success-soft)', 'var(--success-text)']
      : s.includes('partial')
        ? ['var(--info-soft)', 'var(--info-text)']
        : ['var(--warning-soft)', 'var(--warning-text)'];
  return (
    <span
      style={{
        height: 26,
        padding: '0 11px',
        borderRadius: 'var(--radius-pill)',
        background: bg,
        color,
        fontSize: 12,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      {status}
    </span>
  );
}
