/* Dentist kit — Appointments / Diary screen. */
const { Card: DCard, Button: DBtn, StatusPill: DStatus, PaymentTag: DPay, Avatar: DAv } = window.SoloCareDesignSystem_9d440b;

function Diary() {
  const d = window.DENTIST_DATA;
  const statusBg = { inchair: 'var(--clay-50)', arrived: 'var(--info-soft)', confirmed: 'var(--surface-card)', walkin: 'var(--sage-50)', free: 'transparent' };
  const statusBorder = { inchair: 'var(--clay-300)', arrived: 'var(--blue-200)', confirmed: 'var(--border-default)', walkin: 'var(--sage-300)', free: 'var(--border-subtle)' };
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: 3 }}>
          <button style={{ width: 32, height: 32, border: 'none', background: 'transparent', borderRadius: 7, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chevronLeft" size={17} color="var(--text-muted)" /></button>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', padding: '0 8px' }}>Mon, 16 Jun</span>
          <button style={{ width: 32, height: 32, border: 'none', background: 'transparent', borderRadius: 7, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="chevronRight" size={17} color="var(--text-muted)" /></button>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Day', 'Week'].map((v, i) => (
            <button key={v} style={{ height: 36, padding: '0 14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', background: i === 0 ? 'var(--brand-soft)' : 'var(--surface-card)', color: i === 0 ? 'var(--brand-soft-text)' : 'var(--text-muted)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer' }}>{v}</button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <DBtn variant="secondary" size="md" icon={<Icon name="zap" size={15} />}>Find next available</DBtn>
          <DBtn size="md" icon={<Icon name="plus" size={16} />}>New appointment</DBtn>
        </div>
      </div>

      <DCard pad={false} style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr 1fr', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ padding: '12px 10px' }} />
          {d.practitioners.map(p => (
            <div key={p} style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10, borderLeft: '1px solid var(--border-subtle)' }}>
              <DAv name={p} size={28} tone="sage" />
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-strong)' }}>{p}</span>
              <span style={{ marginLeft: 'auto', fontSize: 11.5, color: 'var(--text-subtle)' }}>Chair {p === 'Dr Reddy' ? '1' : '2'}</span>
            </div>
          ))}
        </div>
        <div style={{ overflowY: 'auto' }}>
          {d.diary.map((row, ri) => (
            <div key={ri} style={{ display: 'grid', gridTemplateColumns: '70px 1fr 1fr', minHeight: 76, borderBottom: ri < d.diary.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <div style={{ padding: '8px 10px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-subtle)' }}>{row.time}</div>
              {row.cols.map((c, ci) => (
                <div key={ci} style={{ padding: 8, borderLeft: '1px solid var(--border-subtle)' }}>
                  {c && c.status !== 'free' && (
                    <div style={{ background: statusBg[c.status], border: `1.5px solid ${statusBorder[c.status]}`, borderRadius: 'var(--radius-md)', padding: '9px 11px', height: '100%', boxShadow: 'var(--shadow-xs)', cursor: 'grab' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 }}>
                        <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{c.name}</span>
                        <DStatus status={c.status} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{c.service}</span>
                        {c.pay && <DPay method={c.pay} />}
                      </div>
                    </div>
                  )}
                  {c && c.status === 'free' && (
                    <button style={{ width: '100%', height: '100%', minHeight: 56, border: '1.5px dashed var(--border-default)', borderRadius: 'var(--radius-md)', background: 'transparent', color: 'var(--text-subtle)', fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                      <Icon name="plus" size={15} /> Available
                    </button>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </DCard>
    </div>
  );
}
window.Diary = Diary;
