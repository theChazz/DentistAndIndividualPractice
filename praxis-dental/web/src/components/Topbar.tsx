import { useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { Avatar, Badge, Icon } from '../ds';

const TITLES: { match: (p: string) => boolean; title: string; sub: string }[] = [
  { match: (p) => p.startsWith('/dashboard'), title: 'Dashboard', sub: 'Your day at a glance' },
  { match: (p) => p.startsWith('/diary'), title: 'Appointments', sub: 'Diary & scheduling' },
  { match: (p) => p.startsWith('/patients'), title: 'Patients', sub: 'Patient records' },
  { match: (p) => p.startsWith('/recalls'), title: 'Reports', sub: 'Recalls & insights' },
  { match: (p) => p.startsWith('/payments'), title: 'Payments & claims', sub: 'Invoices, receipts & medical aid' },
  { match: (p) => p.startsWith('/claims'), title: 'Payments & claims', sub: 'Medical-aid submissions' },
  { match: (p) => p.startsWith('/messages'), title: 'Messages', sub: 'WhatsApp & SMS' },
  { match: (p) => p.startsWith('/setup'), title: 'Settings', sub: 'Practice configuration' },
];

function roleLabel(role: string): string {
  return role.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  const location = useLocation();
  const { user } = useAuth();

  const ctx = TITLES.find((t) => t.match(location.pathname)) ?? {
    title: 'SoloCare',
    sub: 'Practice console',
  };

  const name = user?.name ?? 'Practice user';
  const role = roleLabel(user?.role ?? 'staff');

  return (
    <header
      style={{
        height: 64,
        flexShrink: 0,
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--surface-card)',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 16px',
      }}
    >
      <button
        type="button"
        onClick={onMenu}
        className="lg:hidden"
        aria-label="Open menu"
        style={{
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
          color: 'var(--text-muted)',
          display: 'inline-flex',
          padding: 6,
        }}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Page context */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 20,
            fontWeight: 700,
            color: 'var(--text-strong)',
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {ctx.title}
        </h1>
        <div style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{ctx.sub}</div>
      </div>

      {/* Search */}
      <div
        className="hidden md:flex"
        style={{
          alignItems: 'center',
          gap: 12,
          height: 40,
          padding: '0 12px',
          background: 'var(--surface-app)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          width: 280,
        }}
      >
        <Icon name="search" size={17} color="var(--text-subtle)" />
        <input
          type="search"
          placeholder="Search patients, invoices…"
          style={{
            border: 'none',
            background: 'transparent',
            outline: 'none',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            color: 'var(--text-body)',
            flex: 1,
            minWidth: 0,
          }}
        />
      </div>

      {/* Notifications */}
      <button
        type="button"
        aria-label="Notifications"
        style={{
          position: 'relative',
          width: 40,
          height: 40,
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          background: 'var(--surface-card)',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <Icon name="bell" size={18} color="var(--text-muted)" />
        <span
          style={{
            position: 'absolute',
            top: 8,
            right: 9,
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: 'var(--brand)',
            border: '1.5px solid var(--surface-card)',
          }}
        />
      </button>

      {/* Role chip */}
      <div className="hidden sm:flex" style={{ alignItems: 'center', gap: 8 }}>
        <Avatar name={name} size={28} />
        <Badge tone="neutral">{role}</Badge>
      </div>
    </header>
  );
}
