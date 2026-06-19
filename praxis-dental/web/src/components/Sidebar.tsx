import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { NavItem, Avatar, Icon } from '../ds';
import { canAccess, type Area } from '../auth/permissions';

interface NavEntry {
  to: string;
  label: string;
  icon: string;
  count?: number;
  /** Area that gates this item — only shown if the role can access it. */
  area: Area;
  /** Path prefixes that should mark this item active. */
  match?: string[];
}

const PRIMARY: NavEntry[] = [
  { to: '/dashboard', label: 'Dashboard', icon: 'dashboard', area: 'dashboard' },
  { to: '/diary', label: 'Appointments', icon: 'calendar', count: 24, area: 'diary' },
  { to: '/patients', label: 'Patients', icon: 'users', area: 'patients' },
  { to: '/payments', label: 'Payments & claims', icon: 'wallet', count: 8, area: 'payments', match: ['/payments', '/claims'] },
  { to: '/messages', label: 'Messages', icon: 'chat', count: 2, area: 'messages' },
  { to: '/reports', label: 'Reports', icon: 'chart', area: 'reports', match: ['/reports'] },
];

function roleLabel(role: string): string {
  return role.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  const name = user?.name ?? 'Practice user';
  const role = roleLabel(user?.role ?? 'staff');

  // Only show nav items whose area the current role may access.
  const items = PRIMARY.filter((it) => canAccess(user?.role, it.area));
  const canSettings = canAccess(user?.role, 'settings');

  function go(to: string) {
    navigate(to);
    onNavigate?.();
  }

  function isActive(entry: NavEntry): boolean {
    const prefixes = entry.match ?? [entry.to];
    return prefixes.some((p) => path === p || path.startsWith(p + '/') || path.startsWith(p));
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  const settingsActive = path.startsWith('/setup') || path.startsWith('/settings');

  return (
    <aside
      style={{
        width: 256,
        flexShrink: 0,
        background: 'var(--surface-card)',
        borderRight: '1px solid var(--border-subtle)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      {/* Brand */}
      <div style={{ padding: '20px 18px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <img src="/brand/logo-mark.svg" alt="" width={34} height={34} style={{ width: 34, height: 34, borderRadius: 9 }} />
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-strong)' }}>
            SoloCare
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>Practice</div>
        </div>
      </div>

      {/* Primary nav */}
      <div style={{ padding: '6px 12px', display: 'flex', flexDirection: 'column', gap: 2, flex: 1, overflowY: 'auto' }}>
        {items.map((it) => (
          <NavItem
            key={it.to}
            icon={<Icon name={it.icon} size={19} />}
            label={it.label}
            active={isActive(it)}
            count={it.count ?? null}
            onClick={() => go(it.to)}
          />
        ))}
      </div>

      {/* Settings + user block */}
      <div style={{ padding: '6px 12px 12px', borderTop: '1px solid var(--border-subtle)' }}>
        {canSettings && (
          <NavItem
            icon={<Icon name="settings" size={19} />}
            label="Settings"
            active={settingsActive}
            onClick={() => go('/setup')}
          />
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', marginTop: 4 }}>
          <Avatar name={name} size={34} />
          <div style={{ lineHeight: 1.2, flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 600,
                color: 'var(--text-strong)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {name}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>{role}</div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign out"
            aria-label="Sign out"
            style={{
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              display: 'inline-flex',
              padding: 4,
              borderRadius: 'var(--radius-sm)',
              color: 'var(--text-subtle)',
            }}
          >
            <Icon name="logout" size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
