import * as React from 'react';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  style?: React.CSSProperties;
}

/** On/off toggle switch (sage when on). Controlled or uncontrolled. */
export function Switch({ checked, defaultChecked, onChange, disabled = false, label, style = {} }: SwitchProps) {
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isOn = checked !== undefined ? checked : internal;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(!isOn);
    onChange?.(!isOn);
  };
  const track = (
    <span
      onClick={toggle}
      style={{
        width: 44,
        height: 26,
        borderRadius: 'var(--radius-pill)',
        flexShrink: 0,
        background: isOn ? 'var(--accent)' : 'var(--sand-300)',
        position: 'relative',
        transition: 'background var(--dur-base) var(--ease-soft)',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: isOn ? 21 : 3,
          width: 20,
          height: 20,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: 'var(--shadow-sm)',
          transition: 'left var(--dur-base) var(--ease-out)',
        }}
      />
    </span>
  );
  if (!label) return <span style={{ opacity: disabled ? 0.55 : 1, ...style }}>{track}</span>;
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        opacity: disabled ? 0.55 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...style,
      }}
    >
      {track}
      <span style={{ fontSize: 14.5, fontWeight: 500, color: 'var(--text-strong)' }}>{label}</span>
    </label>
  );
}
