import * as React from 'react';

export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  delta?: React.ReactNode;
  deltaTone?: 'success' | 'danger' | 'neutral';
  icon?: React.ReactNode;
  accent?: 'clay' | 'sage' | 'amber' | 'blue';
  style?: React.CSSProperties;
}

/** Dashboard metric tile. Big mono number, optional delta and icon chip. */
export function StatCard({
  label,
  value,
  sub = null,
  delta = null,
  deltaTone = 'success',
  icon = null,
  accent = 'clay',
  style = {},
}: StatCardProps) {
  const chip = (
    {
      clay: ['var(--clay-50)', 'var(--clay-600)'],
      sage: ['var(--sage-50)', 'var(--sage-600)'],
      amber: ['var(--amber-50)', 'var(--amber-600)'],
      blue: ['var(--blue-50)', 'var(--blue-600)'],
    } as const
  )[accent] ?? ['var(--clay-50)', 'var(--clay-600)'];
  const dt = (
    {
      success: 'var(--success-text)',
      danger: 'var(--danger-text)',
      neutral: 'var(--text-muted)',
    } as const
  )[deltaTone];
  return (
    <div
      style={{
        background: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{label}</span>
        {icon && (
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 'var(--radius-md)',
              background: chip[0],
              color: chip[1],
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontFeatureSettings: '"tnum" 1',
            fontSize: 30,
            fontWeight: 500,
            color: 'var(--text-strong)',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </span>
        {delta && <span style={{ fontSize: 13, fontWeight: 700, color: dt }}>{delta}</span>}
      </div>
      {sub && <span style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{sub}</span>}
    </div>
  );
}
