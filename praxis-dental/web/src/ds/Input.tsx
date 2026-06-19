import * as React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
  required?: boolean;
  /** Wrapper style (the field-group container). */
  wrapperStyle?: React.CSSProperties;
}

/** Labelled text input with icon, helper and error states. */
export function Input({
  label,
  hint,
  error,
  icon = null,
  suffix = null,
  required = false,
  id,
  style = {},
  wrapperStyle = {},
  ...rest
}: InputProps) {
  const reactId = React.useId();
  const inputId = id || `in-${reactId}`;
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--brand)' : 'var(--border-default)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...wrapperStyle }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-body)' }}>
          {label}
          {required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          height: 44,
          padding: '0 12px',
          background: 'var(--surface-card)',
          border: `1.5px solid ${borderColor}`,
          borderRadius: 'var(--radius-md)',
          boxShadow: focus ? (error ? '0 0 0 3px rgb(197 56 74 / 0.18)' : 'var(--shadow-focus)') : 'none',
          transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
        }}
      >
        {icon && <span style={{ color: 'var(--text-subtle)', display: 'inline-flex' }}>{icon}</span>}
        <input
          id={inputId}
          onFocus={(e) => {
            setFocus(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocus(false);
            rest.onBlur?.(e);
          }}
          {...rest}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--font-sans)',
            fontSize: 15,
            color: 'var(--text-strong)',
            minWidth: 0,
            ...style,
          }}
        />
        {suffix && (
          <span style={{ color: 'var(--text-subtle)', fontSize: 13, fontFamily: 'var(--font-mono)' }}>{suffix}</span>
        )}
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12.5, color: error ? 'var(--danger-text)' : 'var(--text-subtle)' }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
