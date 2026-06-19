/* Dentist kit — Payment & Claim / Invoice screen. */
const { Card: ICard, Button: IBtn, PaymentTag: IPay, Alert: IAlert } = window.SoloCareDesignSystem_9d440b;

function Payment({ onNav }) {
  const inv = window.DENTIST_DATA.invoice;
  const [method, setMethod] = React.useState('cash');
  const methods = [
    { id: 'medicalaid', label: 'Medical Aid', icon: 'shield' },
    { id: 'cash', label: 'Cash', icon: 'wallet' },
    { id: 'card', label: 'Card', icon: 'wallet' },
    { id: 'eft', label: 'EFT', icon: 'wallet' },
    { id: 'snapscan', label: 'SnapScan', icon: 'phone' },
  ];
  const money = n => 'R ' + n.toLocaleString('en-ZA') + '.00';
  return (
    <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 20, alignItems: 'start' }}>
      <ICard pad={false}>
        <div style={{ padding: '18px 22px', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>Invoice</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-subtle)' }}>{inv.number} · {inv.patient}</div>
          </div>
          <span style={{ height: 26, padding: '0 11px', borderRadius: 'var(--radius-pill)', background: 'var(--warning-soft)', color: 'var(--warning-text)', fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center' }}>Unpaid</span>
        </div>
        <div style={{ padding: '8px 22px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead><tr style={{ textAlign: 'left' }}>
              <th style={{ padding: '10px 0', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-subtle)', fontWeight: 700 }}>Code</th>
              <th style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-subtle)', fontWeight: 700 }}>Description</th>
              <th style={{ textAlign: 'right', fontSize: 11, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--text-subtle)', fontWeight: 700 }}>Amount</th>
            </tr></thead>
            <tbody>
              {inv.items.map((it, i) => (
                <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                  <td style={{ padding: '12px 0', fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>{it.code}</td>
                  <td style={{ fontWeight: 500, color: 'var(--text-strong)' }}>{it.desc}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{money(it.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border-subtle)', background: 'var(--surface-app)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, padding: '4px 0', color: 'var(--text-muted)' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><IPay method="medicalaid" /> covered by Discovery</span><span style={{ fontFamily: 'var(--font-mono)' }}>{money(inv.aidCovered)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5, padding: '4px 0', color: 'var(--text-muted)' }}><span>Patient portion</span><span style={{ fontFamily: 'var(--font-mono)' }}>{money(inv.patientPortion)}</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: 10, marginTop: 6, borderTop: '1px solid var(--border-default)' }}><span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>Total</span><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 20, color: 'var(--text-strong)' }}>{money(inv.total)}</span></div>
        </div>
      </ICard>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <IAlert tone="warning" title="Card machine offline" icon={<Icon name="zap" size={17} />}>Load-shedding until 20:30. We've suggested <b>Cash</b> or <b>EFT</b> — the digital receipt will send when connectivity returns.</IAlert>
        <ICard>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Take payment · {money(inv.patientPortion)}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 16 }}>
            {methods.map(m => {
              const on = method === m.id;
              const dim = m.id === 'card';
              return (
                <button key={m.id} onClick={() => setMethod(m.id)} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 44, padding: '0 12px', borderRadius: 'var(--radius-md)', border: `1.5px solid ${on ? 'var(--brand)' : 'var(--border-default)'}`, background: on ? 'var(--brand-soft)' : 'var(--surface-card)', color: on ? 'var(--brand-soft-text)' : 'var(--text-body)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer', opacity: dim ? 0.5 : 1, position: 'relative' }}>
                  <Icon name={m.icon} size={16} /> {m.label}
                  {dim && <span style={{ position: 'absolute', right: 8, fontSize: 10, color: 'var(--amber-600)', fontWeight: 700 }}>down</span>}
                </button>
              );
            })}
          </div>
          <IBtn variant="accent" block size="lg" icon={<Icon name="check" size={18} />}>Confirm payment</IBtn>
          <button style={{ width: '100%', marginTop: 10, height: 40, border: 'none', background: 'transparent', color: 'var(--whatsapp-text)', fontWeight: 600, fontSize: 13.5, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            <Icon name="whatsapp" size={16} /> Send receipt on WhatsApp
          </button>
        </ICard>
      </div>
    </div>
  );
}
window.Payment = Payment;
