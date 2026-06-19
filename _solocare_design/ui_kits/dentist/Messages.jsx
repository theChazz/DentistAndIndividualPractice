/* Dentist kit — Messages (WhatsApp inbox) screen. */
const { Card: MCard, Avatar: MAv, Button: MBtn, Badge: MBadge } = window.SoloCareDesignSystem_9d440b;

function Messages() {
  const d = window.DENTIST_DATA;
  const [active, setActive] = React.useState(0);
  const tmpl = ['Reminder', 'Confirm booking', 'Running late', 'Recall due'];
  return (
    <div style={{ padding: 24, height: '100%' }}>
      <MCard pad={false} style={{ height: '100%', display: 'grid', gridTemplateColumns: '320px 1fr', overflow: 'hidden' }}>
        <div style={{ borderRight: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="whatsapp" size={19} color="var(--whatsapp)" />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16 }}>WhatsApp</span>
            <MBadge tone="whatsapp" style={{ marginLeft: 'auto' }}>2 new</MBadge>
          </div>
          <div style={{ overflowY: 'auto' }}>
            {d.messages.map((m, i) => (
              <div key={i} onClick={() => setActive(i)} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '13px 18px', cursor: 'pointer', background: active === i ? 'var(--surface-hover)' : 'transparent', borderBottom: '1px solid var(--border-subtle)', borderLeft: active === i ? '3px solid var(--whatsapp)' : '3px solid transparent' }}>
                <MAv name={m.name} size={40} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{m.name}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-subtle)' }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.preview}</div>
                </div>
                {m.unread && <span style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--whatsapp)', flexShrink: 0 }} />}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--sand-100)' }}>
          <div style={{ padding: '13px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <MAv name={d.messages[0].name} size={38} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text-strong)' }}>{d.messages[0].name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-subtle)' }}>082 555 7711 · linked to patient record</div>
            </div>
            <MBtn variant="secondary" size="sm" icon={<Icon name="calendar" size={14} />}>Book from chat</MBtn>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            {d.thread.map((t, i) => (
              <div key={i} style={{ alignSelf: t.from === 'us' ? 'flex-end' : 'flex-start', maxWidth: '70%' }}>
                <div style={{ padding: '9px 13px', borderRadius: t.from === 'us' ? '14px 14px 4px 14px' : '14px 14px 14px 4px', background: t.from === 'us' ? 'var(--whatsapp-soft)' : 'var(--surface-card)', border: '1px solid var(--border-subtle)', fontSize: 13.5, color: 'var(--text-body)', lineHeight: 1.45, boxShadow: 'var(--shadow-xs)' }}>{t.text}</div>
                <div style={{ fontSize: 10.5, color: 'var(--text-subtle)', marginTop: 3, textAlign: t.from === 'us' ? 'right' : 'left', display: 'flex', gap: 4, justifyContent: t.from === 'us' ? 'flex-end' : 'flex-start', alignItems: 'center' }}>
                  {t.time} {t.from === 'us' && <Icon name="checkcheck" size={13} color="var(--whatsapp)" />}
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '12px 18px', background: 'var(--surface-card)', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', gap: 7, marginBottom: 10 }}>
              {tmpl.map(t => <span key={t} style={{ height: 28, padding: '0 11px', borderRadius: 'var(--radius-pill)', background: 'var(--surface-app)', border: '1px solid var(--border-subtle)', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>{t}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ flex: 1, height: 44, padding: '0 14px', background: 'var(--surface-app)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-pill)', display: 'flex', alignItems: 'center', fontSize: 13.5, color: 'var(--text-subtle)' }}>Type a message…</div>
              <button style={{ width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'var(--whatsapp)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chevronRight" size={20} /></button>
            </div>
          </div>
        </div>
      </MCard>
    </div>
  );
}
window.Messages = Messages;
