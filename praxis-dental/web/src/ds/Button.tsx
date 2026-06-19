import * as React from 'react';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger' | 'whatsapp';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  block?: boolean;
  loading?: boolean;
  children?: React.ReactNode;
}

/**
 * SoloCare Button — warm, friendly action control.
 * Variants: primary (clay), accent (sage), secondary (outline), ghost, danger, whatsapp.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  icon = null,
  iconRight = null,
  block = false,
  loading = false,
  disabled = false,
  type = 'button',
  children,
  style = {},
  ...rest
}: ButtonProps) {
  const sizes = {
    sm: { fontSize: 13, padding: '0 14px', height: 34, gap: 7, radius: 'var(--radius-md)' },
    md: { fontSize: 15, padding: '0 18px', height: 44, gap: 8, radius: 'var(--radius-md)' },
    lg: { fontSize: 16, padding: '0 24px', height: 52, gap: 10, radius: 'var(--radius-lg)' },
  } as const;
  const palettes = {
    primary: { bg: 'var(--brand)', color: 'var(--text-on-brand)', border: 'transparent', hover: 'var(--brand-hover)' },
    accent: { bg: 'var(--accent)', color: '#fff', border: 'transparent', hover: 'var(--accent-hover)' },
    secondary: { bg: 'var(--surface-card)', color: 'var(--text-strong)', border: 'var(--border-default)', hover: 'var(--surface-hover)' },
    ghost: { bg: 'transparent', color: 'var(--text-body)', border: 'transparent', hover: 'var(--surface-hover)' },
    danger: { bg: 'var(--danger)', color: '#fff', border: 'transparent', hover: 'var(--red-600)' },
    whatsapp: { bg: 'var(--whatsapp)', color: '#fff', border: 'transparent', hover: '#1FB857' },
  } as const;
  const s = sizes[size] ?? sizes.md;
  const p = palettes[variant] ?? palettes.primary;
  const [hover, setHover] = React.useState(false);
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: block ? 'flex' : 'inline-flex',
        width: block ? '100%' : 'auto',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        height: s.height,
        padding: s.padding,
        fontFamily: 'var(--font-sans)',
        fontSize: s.fontSize,
        fontWeight: 600,
        lineHeight: 1,
        letterSpacing: '-0.01em',
        color: p.color,
        background: hover && !isDisabled ? p.hover : p.bg,
        border: `1.5px solid ${p.border === 'transparent' ? 'transparent' : p.border}`,
        borderRadius: s.radius,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.55 : 1,
        boxShadow: variant === 'secondary' || variant === 'ghost' ? 'none' : 'var(--shadow-xs)',
        transition: 'background var(--dur-fast) var(--ease-soft), transform var(--dur-fast) var(--ease-soft)',
        transform: hover && !isDisabled ? 'translateY(-1px)' : 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {loading ? (
        <span
          style={{
            width: 15,
            height: 15,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'sc-spin 0.7s linear infinite',
            opacity: 0.9,
          }}
        />
      ) : (
        icon
      )}
      {children}
      {iconRight}
    </button>
  );
}
