import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight, Users, Loader2 } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { ApiError } from '../api/client';
import { getPersonas } from '../api/endpoints';
import type { Persona } from '../api/types';
import { Avatar, BrandMark } from '../ui/primitives';
import { toneFor } from '../ui/avatarTone';

const PERSONA_PASSWORD = 'Demo!2026';

const FALLBACK_PERSONAS: Persona[] = [
  { email: 'owner@brightsmile.co.za', displayName: 'Naledi Khumalo', role: 'owner' },
  { email: 'reception@brightsmile.co.za', displayName: 'Carol Adams', role: 'receptionist' },
  { email: 'dentist@brightsmile.co.za', displayName: 'Dr S. Naidoo', role: 'associate' },
  { email: 'billing@brightsmile.co.za', displayName: 'Yusuf Patel', role: 'billing' },
];

interface LocationState {
  from?: { pathname: string };
}

function roleLabel(role: string): string {
  return role.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('owner@brightsmile.co.za');
  const [password, setPassword] = useState('Demo!2026');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPersonas, setShowPersonas] = useState(false);
  const [personas, setPersonas] = useState<Persona[]>(FALLBACK_PERSONAS);
  const [pendingPersona, setPendingPersona] = useState<string | null>(null);

  const from = (location.state as LocationState | null)?.from?.pathname ?? '/dashboard';

  useEffect(() => {
    const ctrl = new AbortController();
    getPersonas(ctrl.signal)
      .then((list) => {
        if (list.length) setPersonas(list);
      })
      .catch(() => {
        /* keep fallback personas */
      });
    return () => ctrl.abort();
  }, []);

  function describeError(err: unknown): string {
    if (err instanceof ApiError && err.status === 0) {
      return 'Cannot reach the server. Check your connection and try again.';
    }
    if (err instanceof ApiError && err.status === 401) {
      return 'Incorrect email or password.';
    }
    return 'Sign in failed. Please try again.';
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(describeError(err));
    } finally {
      setBusy(false);
    }
  }

  async function handlePersona(p: Persona) {
    setError(null);
    setPendingPersona(p.email);
    try {
      await login(p.email, PERSONA_PASSWORD);
      navigate(from, { replace: true });
    } catch (err) {
      setError(describeError(err));
      // also pre-fill so the user can complete sign-in manually
      setEmail(p.email);
      setPassword('');
    } finally {
      setPendingPersona(null);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-teal-900 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-teal-400/20 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <BrandMark size={40} />
          <div className="text-lg font-bold">
            SoloCare <span className="font-normal text-white/70">Practice</span>
          </div>
        </div>

        <div className="relative">
          <h1 className="max-w-[14ch] text-4xl font-bold leading-tight">
            Run your rooms — even through load-shedding.
          </h1>
          <ul className="mt-8 space-y-4 text-white/90">
            {[
              'WhatsApp-first bookings & reminders',
              'Real medical-aid claims — SADA & ICD-10',
              'Works offline · POPIA-compliant',
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-sm">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative text-sm text-white/60">
          South African dental practice management
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center bg-white px-6 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <BrandMark />
            <div className="text-lg font-bold text-ink-900">SoloCare Practice</div>
          </div>

          <h2 className="text-2xl font-bold text-ink-900">Sign in</h2>
          <p className="mt-1 text-sm text-ink-500">
            Welcome back — sign in to your front-desk console.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">
                Email
              </label>
              <input
                type="email"
                value={email}
                autoComplete="username"
                placeholder="owner@brightsmile.co.za"
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 w-full rounded-xl border border-ink-200 px-3.5 text-sm text-ink-900 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink-700">
                Password
              </label>
              <input
                type="password"
                value={password}
                autoComplete="current-password"
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 w-full rounded-xl border border-ink-200 px-3.5 text-sm text-ink-900 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-sm font-medium text-rose-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="flex h-11 w-full items-center justify-center rounded-xl bg-teal-600 text-sm font-semibold text-white shadow-soft transition hover:bg-teal-700 disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Sign in'}
            </button>
          </form>

          {/* Personas */}
          <div className="mt-6 border-t border-ink-100 pt-5">
            <button
              type="button"
              onClick={() => setShowPersonas((v) => !v)}
              className="flex w-full items-center justify-between rounded-xl border border-ink-200 px-3.5 py-2.5 text-sm font-medium text-ink-700 transition hover:bg-ink-50"
            >
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4 text-ink-400" />
                Sign in as another role
              </span>
              <ChevronRight
                className={`h-4 w-4 text-ink-400 transition-transform ${
                  showPersonas ? 'rotate-90' : ''
                }`}
              />
            </button>

            {showPersonas && (
              <ul className="mt-3 space-y-2">
                {personas.map((p) => {
                  const pending = pendingPersona === p.email;
                  return (
                    <li key={p.email}>
                      <button
                        type="button"
                        disabled={pending}
                        onClick={() => handlePersona(p)}
                        className="flex w-full items-center gap-3 rounded-xl border border-ink-200 p-2.5 text-left transition hover:border-teal-300 hover:bg-teal-50/40 disabled:opacity-60"
                      >
                        <Avatar
                          initials={initialsOf(p.displayName)}
                          size={36}
                          tone={toneFor(p.displayName)}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-ink-800">
                            {p.displayName}
                          </span>
                          <span className="block truncate text-xs text-ink-400">
                            {roleLabel(p.role)} · {p.email}
                          </span>
                        </span>
                        {pending ? (
                          <Loader2 className="h-4 w-4 animate-spin text-teal-600" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-ink-300" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <p className="mt-4 text-xs text-ink-400">
              One tap signs you in with the demo password. Default:{' '}
              <span className="font-medium text-ink-500">
                owner@brightsmile.co.za
              </span>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
