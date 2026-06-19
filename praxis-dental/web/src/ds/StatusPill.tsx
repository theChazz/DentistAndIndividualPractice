import * as React from 'react';

export type AppointmentStatus =
  | 'confirmed'
  | 'pending'
  | 'walkin'
  | 'arrived'
  | 'inchair'
  | 'completed'
  | 'cancelled'
  | 'noshow';

export interface StatusPillProps {
  status?: AppointmentStatus;
  style?: React.CSSProperties;
}

/** Appointment / queue status pill with a leading dot (SoloCare workflow states). */
export function StatusPill({ status = 'pending', style = {} }: StatusPillProps) {
  const map: Record<AppointmentStatus, [string, string, string, string]> = {
    confirmed: ['Confirmed', 'var(--success-soft)', 'var(--success-text)', 'var(--success)'],
    pending: ['Pending', 'var(--warning-soft)', 'var(--warning-text)', 'var(--warning)'],
    walkin: ['Walk-in', 'var(--sage-50)', 'var(--sage-700)', 'var(--sage-500)'],
    arrived: ['Arrived', 'var(--info-soft)', 'var(--info-text)', 'var(--info)'],
    inchair: ['In chair', 'var(--clay-50)', 'var(--clay-700)', 'var(--clay-500)'],
    completed: ['Completed', 'var(--sand-100)', 'var(--sand-700)', 'var(--sand-500)'],
    cancelled: ['Cancelled', 'var(--danger-soft)', 'var(--danger-text)', 'var(--danger)'],
    noshow: ['No-show', 'var(--red-50)', 'var(--red-700)', 'var(--red-500)'],
  };
  const [label, bg, color, dot] = map[status] ?? map.pending;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 24,
        padding: '0 10px 0 8px',
        background: bg,
        color,
        borderRadius: 'var(--radius-pill)',
        fontSize: 12,
        fontWeight: 600,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, flexShrink: 0 }} />
      {label}
    </span>
  );
}
