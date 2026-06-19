import * as React from 'react';
export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  icon?: React.ReactNode;
  onClose?: (() => void) | null;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Inline message banner. */
export function Alert(props: AlertProps): JSX.Element;
