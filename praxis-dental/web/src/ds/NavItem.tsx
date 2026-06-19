import * as React from 'react';

export interface NavItemProps {
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
  count?: number | null;
  onClick?: () => void;
  /** Optional element to render as (e.g. for router links). @default "button" */
  as?: React.ElementType;
  style?: React.CSSProperties;
  [key: string]: unknown;
}

/** Sidebar navigation item with active state and optional count badge. */
export function NavItem({
  icon = null,
  label,
  active = false,
  count = null,
  onClick,
  as: Tag = 'button',
  style = {},
  ...rest
}: NavItemProps) {
  const [hover, setHover] = React.useState(false);
  return (
    <Tag
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        width: '100%',
        height: 42,
        padding: '0 12px',
        border: 'none',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        textAlign: 'left',
        textDecoration: 'none',
        background: active ? 'var(--brand-soft)' : hover ? 'var(--surface-hover)' : 'transparent',
        color: active ? 'var(--brand-soft-text)' : 'var(--text-body)',
        fontFamily: 'var(--font-sans)',
        fontSize: 14.5,
        fontWeight: active ? 700 : 500,
        transition: 'background var(--dur-fast) var(--ease-soft)',
        ...style,
      }}
      {...rest}
    >
      <span style={{ display: 'inline-flex', color: active ? 'var(--brand)' : 'var(--text-muted)', flexShrink: 0 }}>
        {icon}
      </span>
      <span style={{ flex: 1 }}>{label}</span>
      {count != null && (
        <span
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            minWidth: 20,
            height: 20,
            padding: '0 6px',
            borderRadius: 'var(--radius-pill)',
            background: active ? 'var(--brand)' : 'var(--sand-200)',
            color: active ? '#fff' : 'var(--text-muted)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {count}
        </span>
      )}
    </Tag>
  );
}
