import { useEffect, useMemo, useState } from 'react';
import { ApiError } from '../api/client';
import {
  getReports,
  sumRevenue,
  type ReportsData,
  type RevenueByDay,
  type RevenueByPaymentMethod,
  type ChairUtilisation,
} from '../api/reports';
import { Card, StatCard, Button, Alert, EmptyState, Icon } from '../ds';
import { formatRand, formatZarWhole } from '../lib/format';

// The demo dataset centres on the week ending Tue 16 Jun 2026.
const DEMO_FROM = '2026-06-10';
const DEMO_TO = '2026-06-16';

const MONO: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontFeatureSettings: '"tnum" 1',
};

// Stable palette for the payment-method bar/legend.
const METHOD_COLORS: Record<string, string> = {
  EFT: 'var(--blue-500)',
  Cash: 'var(--whatsapp)',
  Card: 'var(--clay-400)',
  Yoco: 'var(--clay-400)',
  SnapScan: 'var(--amber-500)',
  PayShap: 'var(--sage-500)',
};
const METHOD_FALLBACKS = ['var(--clay-300)', 'var(--sage-400)', 'var(--amber-500)', 'var(--blue-500)'];

function methodColor(method: string, i: number): string {
  return METHOD_COLORS[method] ?? METHOD_FALLBACKS[i % METHOD_FALLBACKS.length];
}

/* Reports & analytics — KPI cards + lightweight CSS-bar charts. */
export function Reports() {
  const [data, setData] = useState<ReportsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const d = await getReports(DEMO_FROM, DEMO_TO, ctrl.signal);
        setData(d);
        setOffline(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError) setOffline(true);
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 116,
                borderRadius: 'var(--radius-lg)',
                background: 'var(--surface-hover)',
              }}
            />
          ))}
        </div>
        <div style={{ height: 280, borderRadius: 'var(--card-radius)', background: 'var(--surface-hover)' }} />
      </div>
    );
  }

  if (!data) {
    return (
      <div style={{ padding: 24 }}>
        <Card>
          <EmptyState
            icon={<Icon name="chart" size={24} />}
            title="Reports unavailable"
            message="We could not reach the analytics service. Try again once you are back online."
          />
        </Card>
      </div>
    );
  }

  return <ReportsView data={data} offline={offline} />;
}

function ReportsView({ data, offline }: { data: ReportsData; offline: boolean }) {
  const revenueTotal = useMemo(() => sumRevenue(data.revenueByDay), [data]);
  const cashTotal = useMemo(() => sumRevenue(data.revenueByDay, 'cashCents'), [data]);
  const aidTotal = useMemo(() => sumRevenue(data.revenueByDay, 'medicalAidCents'), [data]);

  const recallPct = data.recallMetrics.due
    ? Math.round((data.recallMetrics.completed / data.recallMetrics.due) * 100)
    : 0;

  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      {offline && (
        <Alert tone="warning" icon={<Icon name="zap" size={18} />} title="Showing the last synced figures">
          We could not refresh from the server. These numbers may be stale until
          your connection returns.
        </Alert>
      )}

      {/* Header: range pills + export */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['This week', 'Month', 'Quarter', 'Year'].map((v, i) => (
            <button
              key={v}
              type="button"
              aria-pressed={i === 0}
              disabled={i !== 0}
              style={{
                height: 36,
                padding: '0 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
                background: i === 0 ? 'var(--brand-soft)' : 'var(--surface-card)',
                color: i === 0 ? 'var(--brand-soft-text)' : 'var(--text-muted)',
                fontWeight: 600,
                fontSize: 13.5,
                cursor: i === 0 ? 'default' : 'not-allowed',
                opacity: i === 0 ? 1 : 0.6,
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>
          {data.from} → {data.to}
        </span>
        <Button
          variant="secondary"
          size="md"
          icon={<Icon name="download" size={15} />}
          style={{ marginLeft: 'auto' }}
        >
          Export PDF
        </Button>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <StatCard
          label="Revenue this week"
          value={formatZarWhole(revenueTotal)}
          sub={`Cash ${formatZarWhole(cashTotal)} · Aid ${formatZarWhole(aidTotal)}`}
          accent="sage"
          icon={<Icon name="wallet" size={18} />}
        />
        <StatCard
          label="No-show rate"
          value={`${data.noShowRate.pct}%`}
          sub={`${data.noShowRate.count} missed this week`}
          accent="amber"
          icon={<Icon name="user" size={18} />}
        />
        <StatCard
          label="Recalls due"
          value={String(data.recallMetrics.due)}
          sub={`${data.recallMetrics.booked} booked · ${data.recallMetrics.completed} completed`}
          accent="blue"
          icon={<Icon name="refresh" size={18} />}
        />
        <StatCard
          label="Recall conversion"
          value={`${recallPct}%`}
          sub="completed of due"
          accent="clay"
          icon={<Icon name="chart" size={18} />}
        />
      </div>

      {/* Revenue by day + payment method */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, alignItems: 'start' }}>
        <RevenueByDayChart days={data.revenueByDay} />
        <PaymentMethodChart methods={data.byPaymentMethod} />
      </div>

      {/* Chair utilisation + recall funnel */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, alignItems: 'start' }}>
        <ChairUtilisationChart chairs={data.chairUtilisation} />
        <RecallFunnel metrics={data.recallMetrics} />
      </div>
    </div>
  );
}

/* --------------------------------------------------- Revenue by day (stacked) */

function RevenueByDayChart({ days }: { days: RevenueByDay[] }) {
  const max = Math.max(1, ...days.map((d) => d.totalCents));
  return (
    <Card>
      <ChartHeading title="Revenue by day" sub="Cash vs medical aid (Rand)" />
      <div style={{ display: 'flex', gap: 7, marginBottom: 18 }}>
        <LegendDot color="var(--whatsapp)" label="Cash" />
        <LegendDot color="var(--blue-500)" label="Medical aid" />
      </div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 14,
          height: 180,
          paddingBottom: 26,
          position: 'relative',
        }}
      >
        {days.map((d) => {
          const cashH = (d.cashCents / max) * 100;
          const aidH = (d.medicalAidCents / max) * 100;
          return (
            <div
              key={d.date}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                height: '100%',
                justifyContent: 'flex-end',
              }}
            >
              <span style={{ ...MONO, fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>
                {formatZarWhole(d.totalCents)}
              </span>
              <div
                title={`${dayLabel(d.date)} — Cash ${formatRand(d.cashCents)}, Aid ${formatRand(
                  d.medicalAidCents,
                )}`}
                style={{
                  width: '100%',
                  maxWidth: 46,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  height: `${Math.max(cashH + aidH, 2)}%`,
                  borderRadius: '6px 6px 0 0',
                  overflow: 'hidden',
                }}
              >
                <div style={{ height: `${aidH === 0 ? 0 : (aidH / (cashH + aidH)) * 100}%`, background: 'var(--blue-500)' }} />
                <div style={{ height: `${cashH === 0 ? 0 : (cashH / (cashH + aidH)) * 100}%`, background: 'var(--whatsapp)' }} />
              </div>
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  fontSize: 11.5,
                  color: 'var(--text-subtle)',
                  fontWeight: 600,
                }}
              >
                {dayLabel(d.date)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* --------------------------------------------------- Revenue by payment method */

function PaymentMethodChart({ methods }: { methods: RevenueByPaymentMethod[] }) {
  const total = Math.max(1, methods.reduce((acc, m) => acc + m.totalCents, 0));
  return (
    <Card>
      <ChartHeading title="Revenue by payment method" />
      <div
        style={{
          display: 'flex',
          height: 14,
          borderRadius: 'var(--radius-pill)',
          overflow: 'hidden',
          marginBottom: 18,
          background: 'var(--surface-hover)',
        }}
      >
        {methods.map((m, i) => (
          <div key={m.method} style={{ width: `${(m.totalCents / total) * 100}%`, background: methodColor(m.method, i) }} />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
        {methods.map((m, i) => {
          const pct = Math.round((m.totalCents / total) * 100);
          return (
            <div key={m.method} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 3,
                  background: methodColor(m.method, i),
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: 13.5, color: 'var(--text-body)', flex: 1 }}>
                {m.method}
                <span style={{ color: 'var(--text-subtle)', marginLeft: 6, fontSize: 12 }}>
                  · {m.count} {m.count === 1 ? 'payment' : 'payments'}
                </span>
              </span>
              <span style={{ ...MONO, fontSize: 13, color: 'var(--text-strong)', fontWeight: 500 }}>
                {formatRand(m.totalCents)}
              </span>
              <span style={{ ...MONO, fontSize: 12.5, color: 'var(--text-subtle)', width: 38, textAlign: 'right' }}>
                {pct}%
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------ Chair utilisation */

function ChairUtilisationChart({ chairs }: { chairs: ChairUtilisation[] }) {
  return (
    <Card>
      <ChartHeading title="Chair utilisation" sub="Booked vs available time, per chair" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {chairs.map((c) => (
          <div key={c.chair}>
            <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ fontSize: 13.5, color: 'var(--text-body)', fontWeight: 600, flex: 1 }}>
                {c.chair}
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-subtle)', marginRight: 10 }}>
                {Math.round(c.bookedMinutes / 60)}h of {Math.round(c.availableMinutes / 60)}h
              </span>
              <span style={{ ...MONO, fontSize: 13.5, fontWeight: 500, color: 'var(--text-strong)', width: 48, textAlign: 'right' }}>
                {c.pct}%
              </span>
            </div>
            <div
              style={{
                height: 12,
                borderRadius: 'var(--radius-pill)',
                background: 'var(--surface-hover)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${Math.min(100, c.pct)}%`,
                  height: '100%',
                  background: c.pct >= 70 ? 'var(--whatsapp)' : c.pct >= 40 ? 'var(--amber-500)' : 'var(--clay-400)',
                  borderRadius: 'var(--radius-pill)',
                  transition: 'width .3s',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ----------------------------------------------------------------- Recall funnel */

function RecallFunnel({ metrics }: { metrics: { due: number; booked: number; completed: number } }) {
  const max = Math.max(1, metrics.due, metrics.booked, metrics.completed);
  const stages: { label: string; value: number; color: string }[] = [
    { label: 'Due', value: metrics.due, color: 'var(--clay-400)' },
    { label: 'Booked', value: metrics.booked, color: 'var(--amber-500)' },
    { label: 'Completed', value: metrics.completed, color: 'var(--whatsapp)' },
  ];
  return (
    <Card>
      <ChartHeading title="Recall funnel" sub="Due → booked → completed" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {stages.map((s) => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', width: 78, flexShrink: 0 }}>
              {s.label}
            </span>
            <div style={{ flex: 1, height: 26, background: 'var(--surface-hover)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${(s.value / max) * 100}%`,
                  minWidth: s.value > 0 ? 28 : 0,
                  height: '100%',
                  background: s.color,
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: 8,
                  transition: 'width .3s',
                }}
              >
                <span style={{ ...MONO, fontSize: 12.5, fontWeight: 600, color: '#fff' }}>{s.value}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ----------------------------------------------------------------- Small bits */

function ChartHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div style={{ marginBottom: sub ? 14 : 16 }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>
        {title}
      </div>
      {sub && <div style={{ fontSize: 12.5, color: 'var(--text-subtle)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
      <span style={{ width: 10, height: 10, borderRadius: 3, background: color }} />
      {label}
    </span>
  );
}

/** Short weekday label from an ISO date, e.g. "Mon". */
function dayLabel(iso: string): string {
  return new Date(iso).toLocaleDateString('en-ZA', { weekday: 'short' });
}
