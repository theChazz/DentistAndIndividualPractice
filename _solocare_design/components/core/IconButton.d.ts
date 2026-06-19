import * as React from 'react';
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ghost' | 'soft' | 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label (also the tooltip). */
  label: string;
  children?: React.ReactNode;
}
/** Square icon-only button for toolbars and rows. */
export function IconButton(props: IconButtonProps): JSX.Element;
