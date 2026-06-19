// Shared presentational primitives for the new Tailwind-based shell.
import type { ReactNode } from 'react';
import type { AvatarTone } from './avatarTone';

/** Brand mark: the SoloCare logo (clay rounded-square with cream tooth + sage smile). */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <img
      src="/brand/logo-mark.svg"
      alt="SoloCare"
      width={size}
      height={size}
      style={{ width: size, height: size, borderRadius: 9, display: 'block' }}
    />
  );
}

/** A simple tooth icon (lucide doesn't ship one). */
export function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 5.5C9.8 3.7 6.4 3.3 4.7 5.2 3 7.1 3.6 9.9 4.2 12.4c.4 1.6.5 3.1.8 4.7.2 1.2.5 3 1.6 3.6 1.3.7 1.8-1.2 2.1-2.3.3-1.2.6-2.7 1.4-3.4.6-.5 1.2-.5 1.8 0 .8.7 1.1 2.2 1.4 3.4.3 1.1.8 3 2.1 2.3 1.1-.6 1.4-2.4 1.6-3.6.3-1.6.4-3.1.8-4.7.6-2.5 1.2-5.3-.5-7.2C18.6 3.3 14.8 3.7 12 5.5Z" />
    </svg>
  );
}

/** Circular initials avatar with a deterministic soft colour. */
export function Avatar({
  initials,
  size = 38,
  tone = 'teal',
}: {
  initials: string;
  size?: number;
  tone?: AvatarTone;
}) {
  const tones: Record<string, string> = {
    teal: 'bg-teal-100 text-teal-700',
    violet: 'bg-violet-100 text-violet-600',
    amber: 'bg-amber-100 text-amber-700',
    sky: 'bg-sky-100 text-sky-600',
    rose: 'bg-rose-100 text-rose-600',
    emerald: 'bg-emerald-100 text-emerald-600',
  };
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ${tones[tone]}`}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}

export function Card({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-ink-200 bg-white shadow-card ${className}`}
    >
      {children}
    </div>
  );
}
