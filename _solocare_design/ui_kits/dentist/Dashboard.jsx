/* Dentist kit — Dashboard screen. */
const { StatCard, Card, Button, StatusPill, PaymentTag, Avatar, Badge } = window.SoloCareDesignSystem_9d440b;

function Dashboard({ onNav }) {
  const d = window.DENTIST_DATA;
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {d.kpis.map((k, i) => (
          <StatCard key={i} label={k.label} value={k.value} delta={k.delta} deltaTone={k.deltaTone} sub={k.sub} accent={k.accent} icon={<Icon name={k.icon} size={18} />} />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 20, alignItems: 'start' }}>
        <Card pad={false}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>Live queue</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>5 patients · Dr Reddy &amp; Dr Naidoo</div>
            </div>
            <Button size="sm" variant="secondary" icon={<Icon name="plus" size={15} />} onClick={() => onNav('diary')}>Check in walk-in</Button>
          </div>
          <div>
            {d.queue.map((q, i) => (
              <div key={q.id} onClick={() => onNav('patient')} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 20px', borderBottom: i < d.queue.length - 1 ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)', width: 52, flexShrink: 0 }}>{q.time}</span>
                <Avatar name={q.name} size={36} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' }}>{q.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{q.service} · {q.practitioner}</div>
                </div>
                <PaymentTag method={q.pay} />
                <StatusPill status={q.status} />
              </div>
            ))}
          </div>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>Needs attention</span>
              <Badge tone="danger">3</Badge>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: 'shield', tone: 'var(--amber-600)', bg: 'var(--amber-50)', t: '3 medical-aid claims short-paid', s: 'Discovery · R 4 220 unrecovered' },
                { icon: 'wallet', tone: 'var(--red-500)', bg: 'var(--red-50)', t: 'Invoice INV-2026-0388 overdue', s: '14 days · R 1 980' },
                { icon: 'clock', tone: 'var(--blue-500)', bg: 'var(--blue-50)', t: '12 patients due for 6-month recall', s: 'Send WhatsApp nudge' },
              ].map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                  <span style={{ width: 32, height: 32, borderRadius: 8, background: a.bg, color: a.tone, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name={a.icon} size={16} /></span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{a.t}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card pad={false}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>WhatsApp inbox</span>
              <span style={{ fontSize: 12.5, color: 'var(--whatsapp-text)', fontWeight: 600, cursor: 'pointer' }} onClick={() => onNav('messages')}>Open</span>
            </div>
            {d.messages.slice(0, 2).map((m, i) => (
              <div key={i} style={{ display: 'flex', gap: 11, alignItems: 'center', padding: '11px 18px', borderBottom: i === 0 ? '1px solid var(--border-subtle)' : 'none' }}>
                <Avatar name={m.name} size={34} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{m.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.preview}</div>
                </div>
                {m.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--whatsapp)', flexShrink: 0 }} />}
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
window.Dashboard = Dashboard;
