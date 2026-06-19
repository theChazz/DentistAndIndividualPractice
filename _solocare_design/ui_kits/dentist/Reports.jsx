/* Dentist kit — Reports & Analytics screen. */
const { Card: RCard, StatCard: RStat, Button: RBtn } = window.SoloCareDesignSystem_9d440b;

function Reports() {
  const r = window.DENTIST_DATA.reports;
  const max = Math.max(...r.revenue);
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['This week', 'Month', 'Quarter', 'Year'].map((v, i) => (
            <button key={v} style={{ height: 36, padding: '0 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', background: i === 0 ? 'var(--brand-soft)' : 'var(--surface-card)', color: i === 0 ? 'var(--brand-soft-text)' : 'var(--text-muted)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer' }}>{v}</button>
          ))}
        </div>
        <RBtn variant="secondary" size="md" icon={<Icon name="download" size={15} />} style={{ marginLeft: 'auto' }}>Export PDF</RBtn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <RStat label="Revenue this week" value="R 172k" delta="+9%" deltaTone="success" accent="sage" icon={<Icon name="wallet" size={18} />} />
        <RStat label="Chair utilisation" value="82%" delta="+4%" deltaTone="success" accent="clay" icon={<Icon name="clock" size={18} />} />
        <RStat label="No-show rate" value="6.4%" delta="-1.2%" deltaTone="success" accent="blue" icon={<Icon name="chart" size={18} />} />
        <RStat label="Recall conversion" value="61%" delta="+7%" deltaTone="success" accent="amber" icon={<Icon name="refresh" size={18} />} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, alignItems: 'start' }}>
        <RCard>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Revenue by day</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-subtle)', marginBottom: 20 }}>Thousands of Rand</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18, height: 180, paddingBottom: 24, position: 'relative' }}>
            {r.revenue.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, height: '100%', justifyContent: 'flex-end' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)', fontWeight: 500 }}>{v}</span>
                <div style={{ width: '100%', maxWidth: 46, height: `${(v / max) * 100}%`, background: i === 5 ? 'var(--brand)' : 'var(--clay-200)', borderRadius: '6px 6px 0 0', transition: 'height .3s' }} />
                <span style={{ position: 'absolute', bottom: 0, fontSize: 11.5, color: 'var(--text-subtle)', fontWeight: 600 }}>{r.days[i]}</span>
              </div>
            ))}
          </div>
        </RCard>

        <RCard>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Revenue by payment method</div>
          <div style={{ display: 'flex', height: 14, borderRadius: 'var(--radius-pill)', overflow: 'hidden', marginBottom: 18 }}>
            {r.methods.map((m, i) => <div key={i} style={{ width: `${m.pct}%`, background: m.color }} />)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            {r.methods.map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 11, height: 11, borderRadius: 3, background: m.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13.5, color: 'var(--text-body)', flex: 1 }}>{m.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13.5, fontWeight: 500, color: 'var(--text-strong)' }}>{m.pct}%</span>
              </div>
            ))}
          </div>
        </RCard>
      </div>
    </div>
  );
}
window.Reports = Reports;
