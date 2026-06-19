import * as React from 'react';
export interface NavItemProps {
  icon?: React.ReactNode;
  label: string;
  active?: boolean;
  count?: number | null;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** Sidebar navigation item with active state and count. */
export function NavItem(props: NavItemProps): JSX.Element;
