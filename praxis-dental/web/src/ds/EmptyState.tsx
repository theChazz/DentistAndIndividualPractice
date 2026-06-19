import * as React from 'react';

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message?: string;
  action?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Friendly empty state — icon chip, message and optional action. */
export function EmptyState({ icon = null, title, message, action = null, style = {} }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: 12,
        padding: '40px 24px',
        ...style,
      }}
    >
      {icon && (
        <span
          style={{
            width: 56,
            height: 56,
            borderRadius: 'var(--radius-xl)',
            background: 'var(--brand-soft)',
            color: 'var(--brand)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </span>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxWidth: 320 }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: 'var(--text-strong)' }}>
          {title}
        </span>
        {message && <span style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.5 }}>{message}</span>}
      </div>
      {action}
    </div>
  );
}
