import * as React from 'react';
export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  sub?: React.ReactNode;
  delta?: React.ReactNode;
  deltaTone?: 'success' | 'danger' | 'neutral';
  icon?: React.ReactNode;
  accent?: 'clay' | 'sage' | 'amber' | 'blue';
  style?: React.CSSProperties;
}
/** Dashboard metric tile with mono value. */
export function StatCard(props: StatCardProps): JSX.Element;
