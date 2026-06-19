import * as React from 'react';
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
  required?: boolean;
}
/** Labelled text input with icon, helper and error states. */
export function Input(props: InputProps): JSX.Element;
