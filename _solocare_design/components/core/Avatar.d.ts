import * as React from 'react';
export interface AvatarProps {
  name?: string;
  src?: string | null;
  /** Pixel diameter. @default 40 */
  size?: number;
  tone?: 'auto' | 'clay' | 'sage' | 'amber' | 'blue';
  style?: React.CSSProperties;
}
/** Round avatar with initials fallback. */
export function Avatar(props: AvatarProps): JSX.Element;
