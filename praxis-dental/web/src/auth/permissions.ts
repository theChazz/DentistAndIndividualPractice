/**
 * Role-based access control for the Praxis Dental web console.
 *
 * This matrix is enforced both here (UI gating) and server-side by the backend.
 * KEEP THE TWO IN LOCKSTEP — if you change a role's areas, change the backend too.
 *
 * Areas are coarse-grained console sections. Routes map onto areas, the nav
 * filters by area, and each role lands on the first area it can access.
 */

export const AREAS = [
  'dashboard',
  'diary',
  'patients',
  'payments',
  'claims',
  'messages',
  'reports',
  'settings',
] as const;

export type Area = (typeof AREAS)[number];

/**
 * Canonical role -> allowed areas. Order matters: the FIRST area listed is the
 * role's landing area. `owner` and `manager` get everything (AREAS order).
 */
export const ROLE_AREAS: Record<string, readonly Area[]> = {
  owner: AREAS,
  manager: AREAS,
  reception: ['dashboard', 'diary', 'patients', 'payments', 'messages'],
  associate: ['diary', 'patients', 'messages'],
  hygienist: ['diary', 'patients', 'messages'],
  assistant: ['diary', 'patients', 'messages'],
  billing: ['payments', 'claims', 'reports'],
  information_officer: ['patients', 'reports', 'settings'],
};

/** Aliases collapsed onto the canonical keys above. */
const ROLE_ALIASES: Record<string, string> = {
  principal: 'owner',
  receptionist: 'reception',
  informationofficer: 'information_officer',
};

/**
 * Lowercase the role and resolve known aliases to canonical role keys.
 * Unknown roles pass through (and will resolve to zero areas).
 */
export function normalizeRole(role: string | null | undefined): string {
  const lowered = (role ?? '').toLowerCase().trim();
  return ROLE_ALIASES[lowered] ?? lowered;
}

/** The areas a role may access (empty array for unknown/console-less roles). */
export function allowedAreas(role: string | null | undefined): Area[] {
  const key = normalizeRole(role);
  return [...(ROLE_AREAS[key] ?? [])];
}

/** Whether a role may access a given area. */
export function canAccess(role: string | null | undefined, area: Area): boolean {
  return allowedAreas(role).includes(area);
}

/** Map a route path to the area that guards it (or null if unguarded/unknown). */
export function areaForPath(path: string): Area | null {
  // Normalise: strip query/hash, drop trailing slash (but keep root "/").
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';

  if (clean === '/dashboard') return 'dashboard';
  if (clean === '/diary') return 'diary';
  if (clean === '/patients' || clean.startsWith('/patients/')) return 'patients';
  if (clean === '/payments' || clean.startsWith('/payments/')) return 'payments';
  if (clean === '/claims') return 'claims';
  if (clean === '/messages') return 'messages';
  if (clean === '/reports') return 'reports';
  if (clean === '/setup' || clean === '/settings') return 'settings';
  return null;
}

/** The route a given area lives at (used for landing + redirects). */
const AREA_PATH: Record<Area, string> = {
  dashboard: '/dashboard',
  diary: '/diary',
  patients: '/patients',
  payments: '/payments',
  claims: '/claims',
  messages: '/messages',
  reports: '/reports',
  settings: '/setup',
};

/** Route path for an area. */
export function pathForArea(area: Area): string {
  return AREA_PATH[area];
}

/**
 * The route a role should land on after login (the first allowed area).
 * Roles with no areas land on /no-access.
 */
export function landingPathFor(role: string | null | undefined): string {
  const areas = allowedAreas(role);
  if (areas.length === 0) return '/no-access';
  return AREA_PATH[areas[0]];
}
