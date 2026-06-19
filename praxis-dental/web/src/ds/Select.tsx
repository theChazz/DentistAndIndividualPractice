import * as React from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children?: React.ReactNode;
  /** Wrapper style (the field-group container). */
  wrapperStyle?: React.CSSProperties;
}

/** Styled native select to match SoloCare inputs. */
export function Select({
  label,
  hint,
  error,
  required = false,
  children,
  id,
  style = {},
  wrapperStyle = {},
  ...rest
}: SelectProps) {
  const reactId = React.useId();
  const selId = id || `sel-${reactId}`;
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--brand)' : 'var(--border-default)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...wrapperStyle }}>
      {label && (
        <label htmlFor={selId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-body)' }}>
          {label}
          {required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div style={{ position: 'relative' }}>
        <select
          id={selId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...rest}
          style={{
            width: '100%',
            height: 44,
            padding: '0 38px 0 12px',
            appearance: 'none',
            WebkitAppearance: 'none',
            background: 'var(--surface-card)',
            border: `1.5px solid ${borderColor}`,
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-sans)',
            fontSize: 15,
            color: 'var(--text-strong)',
            cursor: 'pointer',
            boxShadow: focus ? 'var(--shadow-focus)' : 'none',
            outline: 'none',
            transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
            ...style,
          }}
        >
          {children}
        </select>
        <span
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            color: 'var(--text-subtle)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12.5, color: error ? 'var(--danger-text)' : 'var(--text-subtle)' }}>
          {error || hint}
        </span>
      )}
    </div>
  );
}
