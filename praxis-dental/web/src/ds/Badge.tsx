import * as React from 'react';

export interface BadgeProps {
  tone?: 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'whatsapp';
  variant?: 'soft' | 'solid';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Compact status / category label. Tones map to semantic + payment colours. */
export function Badge({ tone = 'neutral', variant = 'soft', icon = null, children, style = {} }: BadgeProps) {
  const tones: Record<string, { soft: [string, string]; solid: [string, string] }> = {
    neutral: { soft: ['var(--sand-100)', 'var(--sand-700)'], solid: ['var(--sand-700)', '#fff'] },
    brand: { soft: ['var(--clay-50)', 'var(--clay-700)'], solid: ['var(--brand)', '#fff'] },
    accent: { soft: ['var(--sage-50)', 'var(--sage-700)'], solid: ['var(--accent)', '#fff'] },
    success: { soft: ['var(--success-soft)', 'var(--success-text)'], solid: ['var(--success)', '#fff'] },
    warning: { soft: ['var(--warning-soft)', 'var(--warning-text)'], solid: ['var(--warning)', '#fff'] },
    danger: { soft: ['var(--danger-soft)', 'var(--danger-text)'], solid: ['var(--danger)', '#fff'] },
    info: { soft: ['var(--info-soft)', 'var(--info-text)'], solid: ['var(--info)', '#fff'] },
    whatsapp: { soft: ['var(--whatsapp-soft)', 'var(--whatsapp-text)'], solid: ['var(--whatsapp)', '#fff'] },
  };
  const [bg, color] = (tones[tone] ?? tones.neutral)[variant];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        height: 24,
        padding: '0 9px',
        background: bg,
        color,
        fontFamily: 'var(--font-sans)',
        fontSize: 12,
        fontWeight: 600,
        lineHeight: 1,
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {icon}
      {children}
    </span>
  );
}
