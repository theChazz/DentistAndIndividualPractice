import { useOnline } from '../lib/useOnline';
import { Icon } from '../ds';

/**
 * Amber load-shedding / sync-state banner. Mirrors the SoloCare dentist shell:
 * a warm warning strip with a sync indicator on the right.
 *
 * The schedule text is illustrative for the foundation wave — the real
 * stage/window and sync state will be driven by the backend sync layer.
 */
export function LoadSheddingBar() {
  const online = useOnline();

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 16px',
        background: 'var(--amber-50)',
        borderBottom: '1px solid var(--amber-100)',
        fontSize: 13,
      }}
    >
      <Icon name="zap" size={16} color="var(--amber-600)" fill />
      <span style={{ color: 'var(--amber-700)', fontWeight: 600 }}>Stage 4 load-shedding 18:00–20:30 today.</span>
      <span className="hidden md:inline" style={{ color: 'var(--amber-700)', opacity: 0.85 }}>
        Card machine may go offline — cash &amp; EFT still work. Bookings save on this device and sync when power returns.
      </span>
      <span
        style={{
          marginLeft: 'auto',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          color: online ? 'var(--sage-600)' : 'var(--amber-700)',
          fontWeight: 600,
          whiteSpace: 'nowrap',
        }}
      >
        <Icon name="refresh" size={14} color={online ? 'var(--sage-500)' : 'var(--amber-600)'} />
        {online ? 'All synced' : 'Offline — saving locally'}
      </span>
    </div>
  );
}
