/* Dentist kit — app shell: Sidebar + Topbar. */
const { NavItem, Badge, Avatar } = window.SoloCareDesignSystem_9d440b;

function Sidebar({ active, onNav }) {
  const items = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'diary', label: 'Appointments', icon: 'calendar', count: 24 },
    { id: 'patients', label: 'Patients', icon: 'users' },
    { id: 'payments', label: 'Payments & Claims', icon: 'wallet', count: 8 },
    { id: 'messages', label: 'Messages', icon: 'whatsapp', count: 2 },
    { id: 'reports', label: 'Reports', icon: 'chart' },
  ];
  return (
    <aside style={{ width: 256, flexShrink: 0, background: 'var(--surface-card)', borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px 18px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <img src="../../assets/logo-mark.svg" alt="" style={{ width: 34, height: 34, borderRadius: 9 }} />
        <div style={{ lineHeight: 1.15 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-strong)' }}>SoloCare</div>
          <div style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>Practice</div>
        </div>
      </div>
      <div style={{ padding: '6px 12px', display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {items.map(it => (
          <NavItem key={it.id} icon={<Icon name={it.icon} size={19} />} label={it.label} active={active === it.id} count={it.count} onClick={() => onNav(it.id)} />
        ))}
      </div>
      <div style={{ padding: '6px 12px 12px', borderTop: '1px solid var(--border-subtle)' }}>
        <NavItem icon={<Icon name="settings" size={19} />} label="Settings" active={active === 'settings'} onClick={() => onNav('settings')} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', marginTop: 4 }}>
          <Avatar name={window.DENTIST_DATA.user.name} size={34} />
          <div style={{ lineHeight: 1.2, flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{window.DENTIST_DATA.user.name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>{window.DENTIST_DATA.user.role}</div>
          </div>
          <Icon name="logout" size={17} color="var(--text-subtle)" />
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title, subtitle, onSearch, children }) {
  return (
    <header style={{ height: 64, flexShrink: 0, borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)', display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px' }}>
      <div style={{ flex: 1 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--text-strong)', margin: 0 }}>{title}</h1>
        {subtitle && <div style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 40, padding: '0 12px', background: 'var(--surface-app)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', width: 280 }}>
        <Icon name="search" size={17} color="var(--text-subtle)" />
        <input placeholder="Search patients, invoices…" style={{ border: 'none', background: 'transparent', outline: 'none', fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-body)', flex: 1 }} />
      </div>
      <button style={{ position: 'relative', width: 40, height: 40, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="bell" size={18} color="var(--text-muted)" />
        <span style={{ position: 'absolute', top: 8, right: 9, width: 7, height: 7, borderRadius: '50%', background: 'var(--brand)', border: '1.5px solid var(--surface-card)' }} />
      </button>
      {children}
    </header>
  );
}

function LoadSheddingBar() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 24px', background: 'var(--amber-50)', borderBottom: '1px solid var(--amber-100)', fontSize: 13 }}>
      <Icon name="zap" size={16} color="var(--amber-600)" fill />
      <span style={{ color: 'var(--amber-700)', fontWeight: 600 }}>Stage 4 load-shedding 18:00–20:30 today.</span>
      <span style={{ color: 'var(--amber-700)', opacity: 0.85 }}>Card machine may go offline — cash &amp; EFT still work. Bookings save on this device and sync when power returns.</span>
      <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--sage-600)', fontWeight: 600 }}>
        <Icon name="refresh" size={14} color="var(--sage-500)" /> All synced
      </span>
    </div>
  );
}
window.Sidebar = Sidebar; window.Topbar = Topbar; window.LoadSheddingBar = LoadSheddingBar;
