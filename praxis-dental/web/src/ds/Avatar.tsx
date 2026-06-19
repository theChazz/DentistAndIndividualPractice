import * as React from 'react';

export interface AvatarProps {
  name?: string;
  src?: string | null;
  /** Pixel diameter. @default 40 */
  size?: number;
  tone?: 'auto' | 'clay' | 'sage' | 'amber' | 'blue';
  style?: React.CSSProperties;
}

/** Round avatar with initials fallback and warm tinted background. */
export function Avatar({ name = '', src = null, size = 40, tone = 'auto', style = {} }: AvatarProps) {
  const initials =
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase() || '?';
  const tints: [string, string][] = [
    ['var(--clay-100)', 'var(--clay-700)'],
    ['var(--sage-100)', 'var(--sage-700)'],
    ['var(--amber-100)', 'var(--amber-700)'],
    ['var(--blue-100)', 'var(--blue-700)'],
  ];
  let pick = tints[0];
  if (tone === 'auto') {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % tints.length;
    pick = tints[h];
  } else {
    pick = ({ clay: tints[0], sage: tints[1], amber: tints[2], blue: tints[3] } as const)[tone] ?? tints[0];
  }
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: src ? 'var(--sand-200)' : pick[0],
        color: pick[1],
        fontFamily: 'var(--font-sans)',
        fontWeight: 700,
        fontSize: size * 0.38,
        overflow: 'hidden',
        ...style,
      }}
    >
      {src ? (
        <img src={src} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        initials
      )}
    </span>
  );
}
