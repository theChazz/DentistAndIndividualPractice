import * as React from 'react';
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children?: React.ReactNode;
}
/** Styled native select. */
export function Select(props: SelectProps): JSX.Element;
