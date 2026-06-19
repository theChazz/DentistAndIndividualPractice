import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import {
  getPatientRecord,
  listPatients,
  type PatientRecord as PatientRecordDto,
  type RecordClaim,
  type RecordInvoice,
  type RecordNote,
  type RecordVisit,
} from '../api/patientRecord';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Icon,
  IconButton,
  PaymentTag,
  Tabs,
} from '../ds';
import type { PaymentMethod } from '../ds';
import { formatDateSA, formatRand, formatTime24 } from '../lib/format';

type TabId = 'visits' | 'invoices' | 'claims' | 'notes';

const SUBTLE_LABEL: React.CSSProperties = {
  fontSize: 11.5,
  color: 'var(--text-subtle)',
  fontWeight: 600,
  textTransform: 'uppercase',
  letterSpacing: '.05em',
  marginBottom: 2,
};

const MONO: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontWeight: 500,
};

export function PatientRecord() {
  const { id: routeId } = useParams<{ id: string }>();
  const [record, setRecord] = useState<PatientRecordDto | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'offline' | 'error' | 'notfound'>(
    'loading',
  );
  const [tab, setTab] = useState<TabId>('visits');

  useEffect(() => {
    const ctrl = new AbortController();
    setState('loading');
    (async () => {
      try {
        // Use the route id; otherwise pick the first real patient so the
        // screen renders live data even when mounted without wiring.
        let id = routeId;
        if (!id) {
          const list = await listPatients(ctrl.signal);
          id = list[0]?.id;
        }
        if (!id) {
          setState('notfound');
          return;
        }
        const r = await getPatientRecord(id, ctrl.signal);
        setRecord(r);
        setState('ready');
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError && err.status === 404) setState('notfound');
        else if (err instanceof ApiError && err.status === 0) setState('offline');
        else setState('error');
      }
    })();
    return () => ctrl.abort();
  }, [routeId]);

  if (state === 'loading') {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <span style={{ color: 'var(--text-muted)' }}>Loading patient file…</span>
        </Card>
      </div>
    );
  }

  if (state === 'offline') {
    return (
      <div style={{ padding: 24 }}>
        <Alert tone="warning" title="Connection unavailable" icon={<Icon name="zap" size={17} />}>
          We can’t reach the practice server right now. This patient file can’t be shown until the
          connection comes back.
        </Alert>
      </div>
    );
  }

  if (state === 'notfound' || state === 'error' || !record) {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <EmptyState
            icon={<Icon name="user" size={26} />}
            title={state === 'notfound' ? 'Patient not found' : 'Could not load this patient'}
            message="Pick a patient from the list and try again."
          />
        </Card>
      </div>
    );
  }

  const { patient, medicalAid, balanceCents, consent, history } = record;
  const name = patient.fullName || `${patient.firstName} ${patient.lastName}`.trim();
  const ageLabel = patient.age != null ? `${patient.age} yrs` : null;
  const dobLabel = patient.dateOfBirth ? formatDateSA(patient.dateOfBirth) : null;
  const aidActive = (medicalAid?.status ?? '').toLowerCase() === 'active';

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Header card */}
      <Card pad={false}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px' }}>
          <Avatar name={name} size={64} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 22,
                  fontWeight: 700,
                  color: 'var(--text-strong)',
                  margin: 0,
                }}
              >
                {name}
              </h2>
              {medicalAid ? (
                <Badge
                  tone={aidActive ? 'info' : 'neutral'}
                  icon={<Icon name="shield" size={12} />}
                >
                  {medicalAid.scheme} · {medicalAid.plan}
                </Badge>
              ) : (
                <Badge tone="neutral">Private / cash</Badge>
              )}
              {medicalAid && (
                <Badge tone={aidActive ? 'success' : 'warning'}>{medicalAid.status}</Badge>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 16,
                marginTop: 6,
                fontSize: 13,
                color: 'var(--text-muted)',
                flexWrap: 'wrap',
              }}
            >
              {patient.phone && (
                <span>
                  <Icon
                    name="phone"
                    size={13}
                    style={{ verticalAlign: -2, marginRight: 4 }}
                  />
                  {patient.phone}
                </span>
              )}
              {(ageLabel || dobLabel) && (
                <span>{[ageLabel, dobLabel].filter(Boolean).join(' · ')}</span>
              )}
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  color: consent.popiaGranted ? 'var(--success-text)' : 'var(--warning-text)',
                }}
              >
                <Icon name="shield" size={13} />
                POPIA consent {consent.popiaGranted ? 'granted' : 'not granted'}
              </span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={SUBTLE_LABEL}>Balance due</div>
            <div
              style={{
                ...MONO,
                fontSize: 22,
                color: balanceCents > 0 ? 'var(--clay-700)' : 'var(--text-strong)',
              }}
            >
              {formatRand(balanceCents)}
            </div>
          </div>
        </div>

        {/* Consent line: granted at / last viewed by */}
        <div
          style={{
            margin: '0 24px',
            padding: '11px 13px',
            background: 'var(--sage-50)',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            gap: 9,
            fontSize: 12.5,
            color: 'var(--sage-700)',
          }}
        >
          <Icon
            name="shield"
            size={15}
            color="var(--sage-600)"
            style={{ flexShrink: 0, marginTop: 1 }}
          />
          <span>
            {consent.popiaGranted && consent.grantedAtUtc
              ? `POPIA consent granted on ${formatDateSA(consent.grantedAtUtc)}. `
              : 'POPIA consent not yet captured for this patient. '}
            {consent.lastViewedBy && consent.lastViewedAtUtc
              ? `Record last viewed by ${consent.lastViewedBy} at ${formatTime24(
                  consent.lastViewedAtUtc,
                )} on ${formatDateSA(consent.lastViewedAtUtc)}.`
              : 'No prior access recorded.'}{' '}
            Export or delete this patient’s data anytime (POPIA).
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, padding: '14px 24px 16px' }}>
          <Button size="md" icon={<Icon name="calendar" size={15} />}>
            Book appointment
          </Button>
          <Button variant="accent" size="md" icon={<Icon name="wallet" size={15} />}>
            Take payment
          </Button>
          <Button variant="whatsapp" size="md" icon={<Icon name="whatsapp" size={15} />}>
            WhatsApp
          </Button>
          <div style={{ marginLeft: 'auto' }}>
            <IconButton variant="outline" label="More actions">
              <Icon name="more" size={18} />
            </IconButton>
          </div>
        </div>
      </Card>

      {/* Body: details + tabbed history */}
      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 18, alignItems: 'start' }}>
        <Card>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 14 }}>
            Details
          </div>
          <div style={{ display: 'grid', gap: 14 }}>
            <Field label="ID number" value={patient.saIdNumber || '—'} mono />
            <Field
              label="Medical aid"
              value={medicalAid ? `${medicalAid.scheme} · ${medicalAid.plan}` : 'Private / cash'}
            />
            <Field label="Member number" value={medicalAid?.memberNumber || '—'} mono />
            <Field label="Phone" value={patient.phone || '—'} />
            <Field label="Email" value={patient.email || '—'} />
            <Field label="Address" value={patient.addressLine || '—'} />
            <Field label="Language" value={patient.language || '—'} />
          </div>
        </Card>

        <Card pad={false}>
          <div style={{ padding: '6px 18px 0' }}>
            <Tabs
              value={tab}
              onChange={(t) => setTab(t as TabId)}
              tabs={[
                { id: 'visits', label: 'Visits', count: history.visits.length },
                { id: 'invoices', label: 'Invoices', count: history.invoices.length },
                { id: 'claims', label: 'Claims', count: history.claims.length },
                { id: 'notes', label: 'Notes', count: history.notes.length },
              ]}
            />
          </div>
          <div style={{ padding: 18 }}>
            {tab === 'visits' && <VisitsTab visits={history.visits} />}
            {tab === 'invoices' && <InvoicesTab invoices={history.invoices} />}
            {tab === 'claims' && <ClaimsTab claims={history.claims} />}
            {tab === 'notes' && <NotesTab notes={history.notes} />}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function Field({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div style={SUBTLE_LABEL}>{label}</div>
      <div
        style={{
          fontSize: 14,
          color: 'var(--text-strong)',
          fontWeight: 500,
          ...(mono ? { fontFamily: 'var(--font-mono)' } : {}),
        }}
      >
        {value}
      </div>
    </div>
  );
}

/** Map a backend payer tag to the DS PaymentTag method. */
function payerToTag(payer: string): PaymentMethod {
  const p = payer.toLowerCase();
  if (p.includes('medical') || p.includes('aid') || p.includes('scheme')) return 'medicalaid';
  if (p.includes('snap')) return 'snapscan';
  if (p.includes('eft')) return 'eft';
  if (p.includes('card') || p.includes('yoco') || p.includes('speedpoint')) return 'card';
  return 'cash';
}

function rowStyle(last: boolean): React.CSSProperties {
  return {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    padding: '13px 0',
    borderBottom: last ? 'none' : '1px solid var(--border-subtle)',
  };
}

function TimelineIcon({ name }: { name: string }) {
  return (
    <span
      style={{
        width: 38,
        height: 38,
        borderRadius: 9,
        background: 'var(--clay-50)',
        color: 'var(--clay-600)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon name={name} size={19} />
    </span>
  );
}

// ---------------------------------------------------------------------------
// Tab panels
// ---------------------------------------------------------------------------

function VisitsTab({ visits }: { visits: RecordVisit[] }) {
  if (visits.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="calendar" size={24} />}
        title="No visits yet"
        message="Past and upcoming visits will appear here once this patient has been seen."
      />
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {visits.map((v, i) => (
        <div key={i} style={rowStyle(i === visits.length - 1)}>
          <TimelineIcon name="tooth" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>
              {v.service}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {formatDateSA(v.dateUtc)} · {formatTime24(v.dateUtc)} · {v.provider}
            </div>
          </div>
          <Badge tone="neutral">{v.status}</Badge>
          <PaymentTag method={payerToTag(v.payer)} />
        </div>
      ))}
    </div>
  );
}

function invoiceStatusTone(status: string): 'success' | 'warning' | 'danger' | 'neutral' {
  const s = status.toLowerCase();
  if (s === 'paid') return 'success';
  if (s.includes('partial')) return 'warning';
  if (s.includes('overdue') || s.includes('reject')) return 'danger';
  return 'neutral';
}

function InvoicesTab({ invoices }: { invoices: RecordInvoice[] }) {
  if (invoices.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="receipt" size={24} />}
        title="No invoices yet"
        message="Invoices raised for this patient will be listed here."
      />
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {invoices.map((inv, i) => (
        <div key={inv.id} style={rowStyle(i === invoices.length - 1)}>
          <TimelineIcon name="receipt" />
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: 'var(--text-strong)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {inv.invoiceNumber}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {formatDateSA(inv.issuedUtc)} · Scheme {formatRand(inv.schemePaidCents)} · You-pay{' '}
              {formatRand(inv.patientPortionCents)}
            </div>
          </div>
          <Badge tone={invoiceStatusTone(inv.status)}>{inv.status}</Badge>
          <span style={{ ...MONO, fontSize: 14, color: 'var(--text-strong)', width: 96, textAlign: 'right' }}>
            {formatRand(inv.totalCents)}
          </span>
        </div>
      ))}
    </div>
  );
}

function claimStatusTone(status: string): 'success' | 'warning' | 'danger' | 'info' | 'neutral' {
  const s = status.toLowerCase();
  if (s === 'paid') return 'success';
  if (s.includes('short')) return 'warning';
  if (s.includes('reject')) return 'danger';
  if (s.includes('submit')) return 'info';
  return 'neutral';
}

function ClaimsTab({ claims }: { claims: RecordClaim[] }) {
  if (claims.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="shield" size={24} />}
        title="No claims yet"
        message="Medical-aid claims and their scheme responses will show up here."
      />
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {claims.map((c, i) => {
        const shortfall = c.claimedCents - c.paidCents;
        return (
          <div
            key={c.id}
            style={{
              padding: '14px 0',
              borderBottom: i === claims.length - 1 ? 'none' : '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <TimelineIcon name="shield" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>
                  Claimed {formatRand(c.claimedCents)} · Paid {formatRand(c.paidCents)}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                  Submitted {formatDateSA(c.submittedUtc)}
                  {shortfall > 0 ? ` · Shortfall ${formatRand(shortfall)}` : ''}
                </div>
              </div>
              <Badge tone={claimStatusTone(c.status)}>{c.status}</Badge>
            </div>
            {c.reasonCodes && (
              <div
                style={{
                  marginTop: 10,
                  marginLeft: 52,
                  padding: '9px 12px',
                  background: 'var(--warning-soft)',
                  color: 'var(--warning-text)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 12.5,
                }}
              >
                {c.reasonCodes}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function NotesTab({ notes }: { notes: RecordNote[] }) {
  if (notes.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="file" size={24} />}
        title="No notes yet"
        message="Clinical and admin notes added for this patient will be kept here."
      />
    );
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {notes.map((n, i) => (
        <div
          key={n.id ?? i}
          style={{
            padding: '12px 14px',
            background: 'var(--surface-sunken)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: 12,
              color: 'var(--text-subtle)',
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            <span>{n.author || 'Practice'}</span>
            {n.createdUtc && <span>{formatDateSA(n.createdUtc)}</span>}
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-strong)', lineHeight: 1.5 }}>
            {n.body || n.text || '—'}
          </div>
        </div>
      ))}
    </div>
  );
}

// Keep a reference so the tab union stays in sync if extended later.
export const PATIENT_RECORD_TABS = ['visits', 'invoices', 'claims', 'notes'] as const;
