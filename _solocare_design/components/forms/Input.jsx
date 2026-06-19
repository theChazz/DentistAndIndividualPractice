import React from 'react';

/** Text input with optional leading icon, label and helper/error text. */
export function Input({
  label, hint, error, icon = null, suffix = null, required = false,
  id, style = {}, ...rest
}) {
  const inputId = id || `in-${Math.random().toString(36).slice(2, 8)}`;
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : (focus ? 'var(--brand)' : 'var(--border-default)');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-body)' }}>
          {label}{required && <span style={{ color: 'var(--danger)', marginLeft: 2 }}>*</span>}
        </label>
      )}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 12px',
        background: 'var(--surface-card)', border: `1.5px solid ${borderColor}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: focus ? (error ? '0 0 0 3px rgb(197 56 74 / 0.18)' : 'var(--shadow-focus)') : 'none',
        transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)',
      }}>
        {icon && <span style={{ color: 'var(--text-subtle)', display: 'inline-flex' }}>{icon}</span>}
        <input
          id={inputId}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          {...rest}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            fontFamily: 'var(--font-sans)', fontSize: 15, color: 'var(--text-strong)', minWidth: 0,
          }}
        />
        {suffix && <span style={{ color: 'var(--text-subtle)', fontSize: 13, fontFamily: 'var(--font-mono)' }}>{suffix}</span>}
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12.5, color: error ? 'var(--danger-text)' : 'var(--text-subtle)' }}>{error || hint}</span>
      )}
    </div>
  );
}
