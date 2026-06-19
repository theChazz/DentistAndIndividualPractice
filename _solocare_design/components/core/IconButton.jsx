import React from 'react';

/** Square icon-only button — toolbars, table rows, mobile headers. */
export function IconButton({ variant = 'ghost', size = 'md', label, children, style = {}, ...rest }) {
  const sizes = { sm: 32, md: 40, lg: 48 };
  const dim = sizes[size] || sizes.md;
  const palettes = {
    ghost: { bg: 'transparent', color: 'var(--text-muted)', hover: 'var(--surface-hover)' },
    soft: { bg: 'var(--brand-soft)', color: 'var(--brand-soft-text)', hover: 'var(--clay-100)' },
    solid: { bg: 'var(--brand)', color: '#fff', hover: 'var(--brand-hover)' },
    outline: { bg: 'var(--surface-card)', color: 'var(--text-body)', hover: 'var(--surface-hover)' },
  };
  const p = palettes[variant] || palettes.ghost;
  const [hover, setHover] = React.useState(false);
  return (
    <button
      aria-label={label}
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: dim, height: dim, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: hover ? p.hover : p.bg, color: p.color,
        border: variant === 'outline' ? '1.5px solid var(--border-default)' : '1.5px solid transparent',
        borderRadius: 'var(--radius-md)', cursor: 'pointer',
        transition: 'background var(--dur-fast) var(--ease-soft)', ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
