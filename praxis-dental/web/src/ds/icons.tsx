/**
 * SoloCare icon set — the EXACT glyphs from the design system
 * (`ui_kits/_shared/icons.jsx`), ported to React + TS.
 *
 * Rendering the real SoloCare paths (not Lucide substitutes) so the WhatsApp
 * glyph, queue, chat, tooth, etc. match the design kit pixel-for-pixel.
 * Stroke 2, round caps/joins, 24×24 viewBox. API unchanged: <Icon name="calendar" size={20} />.
 */
import type { CSSProperties } from 'react';

/** name → SVG path data. `|` separates multiple sub-paths; `|rx` flags the rounded calendar. */
export const SC_ICON_PATHS: Record<string, string> = {
  dashboard: 'M3 13h8V3H3zM13 21h8V11h-8zM13 3v6h8V3zM3 21h8v-6H3z',
  calendar: 'M8 2v4M16 2v4M3 10h18M3 4h18v18H3z|rx',
  users:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',
  queue: 'M3 6h18M3 12h18M3 18h12',
  wallet:
    'M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6|M16 12h.01',
  chat: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  chart: 'M3 3v18h18|m7 14 4-4 3 3 5-6',
  settings:
    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z',
  plus: 'M12 5v14M5 12h14',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16|m21 21-4.3-4.3',
  bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',
  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z',
  whatsapp:
    'M3 21l1.65-4.5A9 9 0 1 1 12 21a9 9 0 0 1-4.5-1.2L3 21|M8.5 8.5c0 3.5 3.5 7 7 7|M8.5 8.5c.3-1 1.2-1 1.7 0l.6 1.3c.2.5 0 .8-.3 1.1l-.4.4M15.5 15.5c1 .3 1 1.2 0 1.7l-1.3.6c-.5.2-.8 0-1.1-.3l-.4-.4',
  zap: 'M13 2 3 14h9l-1 8 10-12h-9l1-8z',
  check: 'M20 6 9 17l-5-5',
  checkcheck: 'M18 6 7 17l-2-2|m22 10-7.5 7.5L13 16',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18|M12 7v5l3 2',
  chevronRight: 'm9 18 6-6-6-6',
  chevronDown: 'm6 9 6 6 6-6',
  chevronLeft: 'm15 18-6-6 6-6',
  x: 'M18 6 6 18M6 6l12 12',
  more: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2|M19 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2|M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  tooth:
    'M12 5.5c-1.5-1.2-3.2-1.5-4.5-1.5C5 4 3.5 5.8 3.5 8.4c0 1.6.6 2.7 1.2 4.9.6 2.1.6 4.7 1.8 5.9.7.7 1.7.4 2-.7.4-1.4.5-3.3 1.5-3.3s1.1 1.9 1.5 3.3c.3 1.1 1.3 1.4 2 .7 1.2-1.2 1.2-3.8 1.8-5.9.6-2.2 1.2-3.3 1.2-4.9C18.5 5.8 17 4 14.5 4c-1.3 0-2.5.3-2.5 1.5z',
  pencil: 'M12 20h9|M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z',
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4|M7 10l5 5 5-5|M12 15V3',
  arrowUp: 'M12 19V5M5 12l7-7 7 7',
  arrowDown: 'M12 5v14M19 12l-7 7-7-7',
  mapPin: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0|M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  receipt:
    'M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z|M8 7h8M8 11h8M8 15h5',
  home: 'M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  scissors:
    'M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6|M20 4 8.12 15.88|M14.47 14.48 20 20|M8.12 8.12 12 12',
  star: 'M12 2l2.9 6.3 6.9.7-5.1 4.6 1.4 6.8L12 17.8 5.9 20.4 7.3 13.6 2.2 9l6.9-.7z',
  user: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2|M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|M16 17l5-5-5-5|M21 12H9',
  filter: 'M22 3H2l8 9.46V19l4 2v-8.54z',
  refresh: 'M3 12a9 9 0 0 1 15-6.7L21 8|M21 3v5h-5|M21 12a9 9 0 0 1-15 6.7L3 16|M3 21v-5h5',
};

/** Back-compat alias (kept because ds/index.ts re-exports it). */
export const SC_ICONS = SC_ICON_PATHS;

export interface IconProps {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  /** When true, fills the glyph with `color` (e.g. the load-shedding zap). */
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** <Icon name="whatsapp" size={20} /> — renders the exact SoloCare glyph. */
export function Icon({
  name,
  size = 20,
  color = 'currentColor',
  strokeWidth = 2,
  fill = false,
  className,
  style,
}: IconProps) {
  const raw = SC_ICON_PATHS[name];
  if (!raw) return null;
  const segs = raw.replace('|rx', '').split('|');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? color : 'none'}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {name === 'calendar' ? (
        <g>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </g>
      ) : (
        segs.map((d, i) => <path key={i} d={d} />)
      )}
    </svg>
  );
}

/** Custom SoloCare tooth glyph as a standalone component (Lucide style). */
export function Tooth({
  size = 24,
  color = 'currentColor',
  strokeWidth = 2,
  style,
}: {
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: CSSProperties;
}) {
  return <Icon name="tooth" size={size} color={color} strokeWidth={strokeWidth} style={style} />;
}
