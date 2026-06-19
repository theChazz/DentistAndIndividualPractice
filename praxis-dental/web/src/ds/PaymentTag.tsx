import * as React from 'react';

export type PaymentMethod = 'medicalaid' | 'cash' | 'card' | 'eft' | 'snapscan';

export interface PaymentTagProps {
  method?: PaymentMethod;
  label?: string;
  style?: React.CSSProperties;
}

/** Payment-method tag for the SA payment mix: medical aid, cash, card, EFT, SnapScan. */
export function PaymentTag({ method = 'cash', label, style = {} }: PaymentTagProps) {
  const map: Record<PaymentMethod, [string, string, string]> = {
    medicalaid: ['Medical Aid', 'var(--blue-50)', 'var(--blue-700)'],
    cash: ['Cash', 'var(--green-50)', 'var(--green-700)'],
    card: ['Card', 'var(--clay-50)', 'var(--clay-700)'],
    eft: ['EFT', 'var(--sage-50)', 'var(--sage-700)'],
    snapscan: ['SnapScan', 'var(--amber-50)', 'var(--amber-700)'],
  };
  const [defLabel, bg, color] = map[method] ?? map.cash;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 24,
        padding: '0 10px',
        background: bg,
        color,
        borderRadius: 'var(--radius-sm)',
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </svg>
      {label || defLabel}
    </span>
  );
}
