import React from 'react';

/** Tab bar. Controlled (`value`/`onChange`) or uncontrolled. */
export function Tabs({ tabs = [], value, defaultValue, onChange, style = {} }) {
  const [internal, setInternal] = React.useState(defaultValue ?? (tabs[0] && tabs[0].id));
  const active = value !== undefined ? value : internal;
  const select = (id) => { if (value === undefined) setInternal(id); onChange && onChange(id); };
  return (
    <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border-subtle)', ...style }}>
      {tabs.map((t) => {
        const on = t.id === active;
        return (
          <button key={t.id} onClick={() => select(t.id)} style={{
            position: 'relative', border: 'none', background: 'transparent', cursor: 'pointer',
            padding: '10px 14px 12px', fontFamily: 'var(--font-sans)', fontSize: 14.5,
            fontWeight: on ? 700 : 500, color: on ? 'var(--text-strong)' : 'var(--text-muted)',
            display: 'inline-flex', alignItems: 'center', gap: 7,
          }}>
            {t.icon}{t.label}
            {t.count != null && <span style={{ fontSize: 11.5, fontWeight: 700, padding: '1px 7px', borderRadius: 'var(--radius-pill)', background: on ? 'var(--brand-soft)' : 'var(--surface-sunken)', color: on ? 'var(--brand-soft-text)' : 'var(--text-muted)' }}>{t.count}</span>}
            {on && <span style={{ position: 'absolute', left: 8, right: 8, bottom: -1, height: 2.5, borderRadius: 2, background: 'var(--brand)' }} />}
          </button>
        );
      })}
    </div>
  );
}
