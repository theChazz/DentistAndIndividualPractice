import * as React from 'react';
export interface BadgeProps {
  tone?: 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'whatsapp';
  variant?: 'soft' | 'solid';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Compact status / category label. */
export function Badge(props: BadgeProps): JSX.Element;
