import * as React from 'react';

export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  icon?: React.ReactNode;
  onClose?: (() => void) | null;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Inline message banner. Tones map to semantic colours. */
export function Alert({ tone = 'info', title, icon = null, onClose = null, children, style = {} }: AlertProps) {
  const map: Record<string, [string, string, string]> = {
    info: ['var(--info-soft)', 'var(--info-text)', 'var(--blue-100)'],
    success: ['var(--success-soft)', 'var(--success-text)', 'var(--green-100)'],
    warning: ['var(--warning-soft)', 'var(--warning-text)', 'var(--amber-100)'],
    danger: ['var(--danger-soft)', 'var(--danger-text)', 'var(--red-100)'],
  };
  const [bg, color, border] = map[tone] ?? map.info;
  return (
    <div
      role="status"
      style={{
        display: 'flex',
        gap: 12,
        alignItems: 'flex-start',
        padding: '14px 16px',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 'var(--radius-md)',
        color,
        ...style,
      }}
    >
      {icon && <span style={{ display: 'inline-flex', marginTop: 1, flexShrink: 0 }}>{icon}</span>}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 3 }}>
        {title && <span style={{ fontSize: 14, fontWeight: 700 }}>{title}</span>}
        {children && <span style={{ fontSize: 13.5, color, opacity: 0.92 }}>{children}</span>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss"
          style={{
            border: 'none',
            background: 'transparent',
            color,
            cursor: 'pointer',
            padding: 2,
            opacity: 0.7,
            display: 'inline-flex',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
