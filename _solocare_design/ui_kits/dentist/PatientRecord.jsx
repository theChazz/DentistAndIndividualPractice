/* Dentist kit — Patient Record screen. */
const { Card: PCard, Button: PBtn, Tabs: PTabs, PaymentTag: PPay, Avatar: PAv, Badge: PBadge } = window.SoloCareDesignSystem_9d440b;

function PatientRecord({ onNav }) {
  const p = window.DENTIST_DATA.patient;
  const [tab, setTab] = React.useState('overview');
  const field = (label, val) => (
    <div><div style={{ fontSize: 11.5, color: 'var(--text-subtle)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 2 }}>{label}</div><div style={{ fontSize: 14, color: 'var(--text-strong)', fontWeight: 500 }}>{val}</div></div>
  );
  return (
    <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <PCard pad={false}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '20px 24px' }}>
          <PAv name={p.name} size={64} />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text-strong)', margin: 0 }}>{p.name}</h2>
              <PBadge tone="info">{p.scheme}</PBadge>
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 5, fontSize: 13, color: 'var(--text-muted)' }}>
              <span><Icon name="phone" size={13} style={{ verticalAlign: -2, marginRight: 4 }} />{p.cell}</span>
              <span>{p.age} yrs · {p.dob}</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--success-text)' }}><Icon name="shield" size={13} /> POPIA consent {p.consent}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 11.5, color: 'var(--text-subtle)', fontWeight: 600 }}>BALANCE DUE</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 500, color: 'var(--clay-700)' }}>{p.balance}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, padding: '0 24px 16px' }}>
          <PBtn size="md" icon={<Icon name="calendar" size={15} />}>Book appointment</PBtn>
          <PBtn variant="accent" size="md" icon={<Icon name="wallet" size={15} />} onClick={() => onNav('payments')}>Take payment</PBtn>
          <PBtn variant="whatsapp" size="md" icon={<Icon name="whatsapp" size={15} />} onClick={() => onNav('messages')}>WhatsApp</PBtn>
          <button style={{ marginLeft: 'auto', width: 44, height: 44, border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', background: 'var(--surface-card)', cursor: 'pointer' }}><Icon name="more" size={18} color="var(--text-muted)" /></button>
        </div>
      </PCard>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 18, alignItems: 'start' }}>
        <PCard>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Details</div>
          <div style={{ display: 'grid', gap: 14 }}>
            {field('ID number', p.id)}
            {field('Medical aid', `${p.scheme} · ${p.plan}`)}
            {field('Member number', p.memberNo)}
            {field('Allergies', p.allergies)}
            {field('Address', p.address)}
            {field('Next of kin', p.nextOfKin)}
          </div>
          <div style={{ marginTop: 16, padding: '11px 13px', background: 'var(--sage-50)', borderRadius: 'var(--radius-md)', display: 'flex', gap: 9, fontSize: 12.5, color: 'var(--sage-700)' }}>
            <Icon name="shield" size={15} color="var(--sage-600)" style={{ flexShrink: 0, marginTop: 1 }} />
            <span>Record last viewed by you, today 09:02. Export or delete this patient's data anytime (POPIA).</span>
          </div>
        </PCard>

        <PCard pad={false}>
          <div style={{ padding: '6px 18px 0' }}>
            <PTabs value={tab} onChange={setTab} tabs={[{ id: 'overview', label: 'Overview' }, { id: 'appointments', label: 'Appointments' }, { id: 'clinical', label: 'Clinical' }, { id: 'payments', label: 'Payments', count: 3 }, { id: 'documents', label: 'Documents' }]} />
          </div>
          <div style={{ padding: 18 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 10 }}>Visit history</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {p.history.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderBottom: i < p.history.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                  <span style={{ width: 38, height: 38, borderRadius: 9, background: 'var(--clay-50)', color: 'var(--clay-600)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon name="tooth" size={19} /></span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{h.service}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{h.date} · {h.dr}</div>
                  </div>
                  <PPay method={h.pay} />
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 500, color: 'var(--text-strong)', width: 70, textAlign: 'right' }}>{h.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </PCard>
      </div>
    </div>
  );
}
window.PatientRecord = PatientRecord;
