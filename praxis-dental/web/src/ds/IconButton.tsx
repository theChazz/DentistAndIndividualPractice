import * as React from 'react';

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ghost' | 'soft' | 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label (also the tooltip). */
  label: string;
  children?: React.ReactNode;
}

/** Square icon-only button — toolbars, table rows, headers. */
export function IconButton({
  variant = 'ghost',
  size = 'md',
  label,
  children,
  style = {},
  ...rest
}: IconButtonProps) {
  const sizes = { sm: 32, md: 40, lg: 48 } as const;
  const dim = sizes[size] ?? sizes.md;
  const palettes = {
    ghost: { bg: 'transparent', color: 'var(--text-muted)', hover: 'var(--surface-hover)' },
    soft: { bg: 'var(--brand-soft)', color: 'var(--brand-soft-text)', hover: 'var(--clay-100)' },
    solid: { bg: 'var(--brand)', color: '#fff', hover: 'var(--brand-hover)' },
    outline: { bg: 'var(--surface-card)', color: 'var(--text-body)', hover: 'var(--surface-hover)' },
  } as const;
  const p = palettes[variant] ?? palettes.ghost;
  const [hover, setHover] = React.useState(false);
  return (
    <button
      aria-label={label}
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: dim,
        height: dim,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: hover ? p.hover : p.bg,
        color: p.color,
        border: variant === 'outline' ? '1.5px solid var(--border-default)' : '1.5px solid transparent',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        transition: 'background var(--dur-fast) var(--ease-soft)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
