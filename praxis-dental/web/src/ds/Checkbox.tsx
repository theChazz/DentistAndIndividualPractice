import * as React from 'react';

export interface CheckboxProps {
  label?: string;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}

/** Checkbox with optional label & description. Controlled or uncontrolled. */
export function Checkbox({
  label,
  description,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  style = {},
}: CheckboxProps) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    onChange?.(!isOn);
  };
  return (
    <label
      style={{
        display: 'flex',
        gap: 10,
        alignItems: description ? 'flex-start' : 'center',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        ...style,
      }}
      onClick={toggle}
    >
      <span
        style={{
          width: 20,
          height: 20,
          flexShrink: 0,
          borderRadius: 'var(--radius-xs)',
          border: `1.5px solid ${isOn ? 'var(--brand)' : 'var(--border-strong)'}`,
          background: isOn ? 'var(--brand)' : 'var(--surface-card)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all var(--dur-fast) var(--ease-soft)',
          marginTop: description ? 1 : 0,
        }}
      >
        {isOn && (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        )}
      </span>
      {(label || description) && (
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {label && <span style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-strong)' }}>{label}</span>}
          {description && <span style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{description}</span>}
        </span>
      )}
    </label>
  );
}
