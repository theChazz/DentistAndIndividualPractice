// Deterministic avatar-tone selection, kept separate from the component module
// so React Fast Refresh stays happy (components-only exports there).

export type AvatarTone =
  | 'teal'
  | 'violet'
  | 'amber'
  | 'sky'
  | 'rose'
  | 'emerald';

const TONES: AvatarTone[] = ['teal', 'violet', 'amber', 'sky', 'rose', 'emerald'];

/** Pick a stable avatar tone from a seed string so colours feel intentional. */
export function toneFor(seed: string): AvatarTone {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return TONES[h % TONES.length];
}
