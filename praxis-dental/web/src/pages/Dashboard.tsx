import { useEffect, useState } from 'react';
import { ApiError } from '../api/client';
import { getDashboard } from '../api/endpoints';
import type {
  Dashboard as DashboardDto,
  NeedsAttentionItem,
  QueueEntry,
  WhatsAppMessage,
} from '../api/types';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Icon,
  PaymentTag,
  StatCard,
  StatusPill,
} from '../ds';
import type { AppointmentStatus } from '../ds';
import type { PaymentMethod } from '../ds';
import { formatRand, formatZarShort } from '../lib/format';

const DASHBOARD_DATE = '2026-06-16';

export function Dashboard() {
  const [data, setData] = useState<DashboardDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const d = await getDashboard(DASHBOARD_DATE, ctrl.signal);
        setData(d);
        setError(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setData(null);
        setError(
          err instanceof ApiError && err.status === 0
            ? 'Cannot reach the practice server. The dashboard will load once the connection returns.'
            : 'Could not load the dashboard right now. Please try again shortly.',
        );
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  if (loading && !data) return <LoadingDashboard />;

  if (!data) {
    return (
      <div style={{ padding: 24 }}>
        <EmptyState
          icon={<Icon name="refresh" size={24} />}
          title="Dashboard unavailable"
          message={error ?? 'Please try again shortly.'}
          action={
            <Button variant="secondary" onClick={() => window.location.reload()}>
              Try again
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        maxWidth: 1280,
        margin: '0 auto',
      }}
    >
      <Greeting data={data} />

      {data.loadShedding.active && (
        <Alert tone="warning" icon={<Icon name="zap" size={18} />}>
          {data.loadShedding.message}
        </Alert>
      )}

      <KpiRow data={data} />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 1fr)',
          gap: 20,
          alignItems: 'start',
        }}
      >
        <LiveQueueCard
          queue={data.liveQueue}
          walkIns={data.kpis.todaysAppointments.walkIns}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <NeedsAttentionCard items={data.needsAttention} />
          <WhatsAppCard inbox={data.whatsappInbox} />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------- Greeting */

function Greeting({ data }: { data: DashboardDto }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '-0.01em',
            color: 'var(--text-strong)',
          }}
        >
          Good morning, {firstNameOf(data.greetingName)}
        </h1>
        <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--text-muted)' }}>
          {data.practiceName} · {data.branch} · {data.dateLabel}
        </p>
      </div>
      <Button
        variant="secondary"
        size="sm"
        icon={<Icon name="zap" size={15} />}
      >
        Send today's reminders
      </Button>
    </div>
  );
}

function firstNameOf(greeting: string): string {
  // "Dr Naidoo (Owner)" -> "Dr Naidoo"; "Lindiwe Khumalo" -> "Lindiwe".
  const stripped = greeting.replace(/\s*\(.*\)\s*$/, '').trim();
  return stripped || greeting;
}

/* ----------------------------------------------------------------- KPI cards */

function KpiRow({ data }: { data: DashboardDto }) {
  const { todaysAppointments: a, revenueToday: r, outstandingClaims: c, noShowRate: n } =
    data.kpis;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        gap: 16,
      }}
    >
      <StatCard
        label="Today's appointments"
        value={String(a.count)}
        delta={a.deltaVsYesterday >= 0 ? `+${a.deltaVsYesterday}` : String(a.deltaVsYesterday)}
        deltaTone={a.deltaVsYesterday >= 0 ? 'success' : 'danger'}
        sub={`${a.walkIns} walk-ins`}
        accent="clay"
        icon={<Icon name="calendar" size={18} />}
      />
      <StatCard
        label="Revenue today"
        value={formatRand(r.totalCents)}
        delta={`${r.deltaPct >= 0 ? '+' : ''}${Math.round(r.deltaPct)}%`}
        deltaTone={r.deltaPct >= 0 ? 'success' : 'danger'}
        sub={`Cash ${formatZarShort(r.cashCents)} · Aid ${formatZarShort(r.medicalAidCents)}`}
        accent="sage"
        icon={<Icon name="wallet" size={18} />}
      />
      <StatCard
        label="Outstanding claims"
        value={formatRand(c.totalCents)}
        delta={`${c.claimCount} claims`}
        deltaTone="neutral"
        sub={`${c.shortPaidCount} short-paid`}
        accent="amber"
        icon={<Icon name="shield" size={18} />}
      />
      <StatCard
        label="No-show rate"
        value={`${n.pct}%`}
        delta={`${n.deltaPct >= 0 ? '+' : ''}${n.deltaPct}%`}
        deltaTone={n.deltaPct <= 0 ? 'success' : 'danger'}
        sub="this month"
        accent="blue"
        icon={<Icon name="chart" size={18} />}
      />
    </div>
  );
}

/* --------------------------------------------------------------- Live queue */

/** Map server payer string -> PaymentTag method. */
function payTagMethod(payer: string): PaymentMethod {
  return payer.toLowerCase().replace(/[\s_-]/g, '') === 'medicalaid'
    ? 'medicalaid'
    : 'cash';
}

/** Map server queue status -> StatusPill state. */
function queuePillStatus(status: string): AppointmentStatus {
  switch (status.toLowerCase().replace(/[\s_-]/g, '')) {
    case 'inchair':
    case 'inprogress':
      return 'inchair';
    case 'arrived':
      return 'arrived';
    case 'walkin':
      return 'walkin';
    case 'confirmed':
      return 'confirmed';
    default:
      return 'pending';
  }
}

function LiveQueueCard({ queue, walkIns }: { queue: QueueEntry[]; walkIns: number }) {
  const providers = Array.from(new Set(queue.map((q) => q.provider)));
  const subtitle =
    queue.length === 0
      ? 'No one in the queue yet'
      : `${queue.length} patients${providers.length ? ` · ${providers.join(' & ')}` : ''}`;

  return (
    <Card pad={false}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 16,
              fontWeight: 700,
              color: 'var(--text-strong)',
            }}
          >
            Live queue
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{subtitle}</div>
        </div>
        <Button size="sm" variant="secondary" icon={<Icon name="plus" size={15} />}>
          Add walk-in
          {walkIns > 0 && (
            <span style={{ marginLeft: 2, opacity: 0.85, fontWeight: 700 }}>· {walkIns}</span>
          )}
        </Button>
      </div>

      {queue.length === 0 ? (
        <EmptyState
          icon={<Icon name="queue" size={24} />}
          title="The queue is empty"
          message="Walk-ins and arrivals will appear here as patients check in."
        />
      ) : (
        <div>
          {queue.map((q, i) => (
            <div
              key={`${q.time}-${q.patientName}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '13px 20px',
                borderBottom:
                  i < queue.length - 1 ? '1px solid var(--border-subtle)' : 'none',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 13,
                  color: 'var(--text-muted)',
                  width: 54,
                  flexShrink: 0,
                }}
              >
                {q.time}
              </span>
              <Avatar name={q.patientName} size={36} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 14.5,
                    fontWeight: 600,
                    color: 'var(--text-strong)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {q.patientName}
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: 'var(--text-muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {q.procedure} · {q.provider}
                </div>
              </div>
              <PaymentTag method={payTagMethod(q.payer)} />
              <StatusPill status={queuePillStatus(q.status)} />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

/* --------------------------------------------------------- Needs attention */

type AttentionVisual = { icon: string; bg: string; fg: string };

function attentionVisual(type: NeedsAttentionItem['type']): AttentionVisual {
  switch (String(type).toLowerCase().replace(/[\s_-]/g, '')) {
    case 'shortpaidclaim':
    case 'shortpaid':
      return { icon: 'shield', bg: 'var(--amber-50)', fg: 'var(--amber-600)' };
    case 'claimrejected':
      return { icon: 'shield', bg: 'var(--red-50)', fg: 'var(--red-500)' };
    case 'overdueinvoice':
      return { icon: 'wallet', bg: 'var(--red-50)', fg: 'var(--red-500)' };
    case 'recalldue':
    case 'recall':
      return { icon: 'clock', bg: 'var(--blue-50)', fg: 'var(--blue-500)' };
    case 'message':
      return { icon: 'whatsapp', bg: 'var(--sage-50)', fg: 'var(--sage-600)' };
    default:
      return { icon: 'bell', bg: 'var(--sand-100)', fg: 'var(--text-muted)' };
  }
}

function NeedsAttentionCard({ items }: { items: NeedsAttentionItem[] }) {
  return (
    <Card>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 15,
            fontWeight: 700,
            color: 'var(--text-strong)',
          }}
        >
          Needs attention
        </span>
        {items.length > 0 && <Badge tone="danger">{items.length}</Badge>}
      </div>
      {items.length === 0 ? (
        <EmptyState
          icon={<Icon name="check" size={24} />}
          title="All caught up"
          message="No short-paid claims, overdue invoices or recalls need you right now."
          style={{ padding: '24px 8px' }}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((a, i) => {
            const v = attentionVisual(a.type);
            return (
              <div key={i} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    background: v.bg,
                    color: v.fg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon name={v.icon} size={16} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}
                  >
                    {a.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.detail}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

/* -------------------------------------------------------------- WhatsApp box */

function WhatsAppCard({ inbox }: { inbox: WhatsAppMessage[] }) {
  const unread = inbox.filter((m) => m.unread).length;
  const preview = inbox.slice(0, 3);
  return (
    <Card pad={false}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 18px',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 15,
              fontWeight: 700,
              color: 'var(--text-strong)',
            }}
          >
            WhatsApp inbox
          </span>
          {unread > 0 && (
            <Badge tone="whatsapp">{unread} unread</Badge>
          )}
        </div>
        <span
          style={{
            fontSize: 12.5,
            color: 'var(--whatsapp-text)',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Open
        </span>
      </div>
      {preview.length === 0 ? (
        <EmptyState
          icon={<Icon name="whatsapp" size={24} />}
          title="No messages"
          message="Patient WhatsApp messages will land here."
          style={{ padding: '24px 8px' }}
        />
      ) : (
        preview.map((m, i) => (
          <div
            key={`${m.patientName}-${i}`}
            style={{
              display: 'flex',
              gap: 11,
              alignItems: 'center',
              padding: '11px 18px',
              borderBottom:
                i < preview.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <Avatar name={m.patientName} size={34} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                {m.patientName}
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: m.unread ? 'var(--text-body)' : 'var(--text-muted)',
                  fontWeight: m.unread ? 600 : 400,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {m.lastMessage}
              </div>
            </div>
            {m.unread && (
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--whatsapp)',
                  flexShrink: 0,
                }}
              />
            )}
          </div>
        ))
      )}
    </Card>
  );
}

/* --------------------------------------------------------------- Loading */

function LoadingDashboard() {
  return (
    <div
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        maxWidth: 1280,
        margin: '0 auto',
      }}
    >
      <div
        style={{
          height: 28,
          width: 280,
          borderRadius: 8,
          background: 'var(--sand-100)',
        }}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: 16,
        }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            style={{
              height: 120,
              borderRadius: 'var(--radius-lg)',
              background: 'var(--sand-100)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
