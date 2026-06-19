import * as React from 'react';
export interface TabItem { id: string; label: string; icon?: React.ReactNode; count?: number; }
export interface TabsProps {
  tabs: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  style?: React.CSSProperties;
}
/** Underline tab bar with optional counts. */
export function Tabs(props: TabsProps): JSX.Element;
