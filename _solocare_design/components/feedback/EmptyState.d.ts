import * as React from 'react';
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  message?: string;
  action?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Friendly empty state with optional action. */
export function EmptyState(props: EmptyStateProps): JSX.Element;
