import * as React from 'react';
export interface CardProps {
  as?: any;
  /** Apply default padding. @default true */
  pad?: boolean;
  /** Lift on hover. @default false */
  interactive?: boolean;
  /** Use the larger resting shadow. @default false */
  elevated?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Base warm surface container. */
export function Card(props: CardProps): JSX.Element;
