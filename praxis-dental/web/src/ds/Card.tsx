import * as React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  /** Apply default padding. @default true */
  pad?: boolean;
  /** Lift on hover. @default false */
  interactive?: boolean;
  /** Use the larger resting shadow. @default false */
  elevated?: boolean;
  children?: React.ReactNode;
}

/** Base warm surface container: soft warm shadow, subtle border, generous radius. */
export function Card({
  as: Tag = 'div',
  pad = true,
  interactive = false,
  elevated = false,
  children,
  style = {},
  ...rest
}: CardProps) {
  const [hover, setHover] = React.useState(false);
  return (
    <Tag
      onMouseEnter={interactive ? () => setHover(true) : undefined}
      onMouseLeave={interactive ? () => setHover(false) : undefined}
      style={{
        background: 'var(--surface-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--card-radius)',
        boxShadow: elevated ? 'var(--shadow-lg)' : hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        padding: pad ? 'var(--card-pad)' : 0,
        transition: 'box-shadow var(--dur-base) var(--ease-soft), transform var(--dur-base) var(--ease-soft)',
        transform: interactive && hover ? 'translateY(-2px)' : 'none',
        cursor: interactive ? 'pointer' : 'default',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
