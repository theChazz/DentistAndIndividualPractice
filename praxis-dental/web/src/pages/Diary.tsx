import { useCallback, useEffect, useMemo, useState } from 'react';
import { ApiError } from '../api/client';
import {
  bookAppointment,
  fetchAppointmentTypes,
  fetchAppointments,
  fetchChairs,
  fetchNextAvailable,
  fetchPatients,
  fetchProviders,
  pillStatusFor,
} from '../api/diary';
import type {
  CreateDiaryAppointment,
  DiaryAppointment,
  DiaryAppointmentType,
  DiaryChair,
  DiaryPatient,
  DiaryProvider,
  NextAvailableSlot,
} from '../api/diary';
import {
  Alert,
  Avatar,
  Button,
  Card,
  EmptyState,
  Icon,
  IconButton,
  PaymentTag,
  Select,
  StatusPill,
} from '../ds';
import { formatTime24 } from '../lib/format';

// Day grid: half-hour slots from 08:00 to 17:00.
const SLOT_START = 8;
const SLOT_END = 17;
const SLOTS: string[] = [];
for (let h = SLOT_START; h < SLOT_END; h++) {
  SLOTS.push(`${String(h).padStart(2, '0')}:00`);
  SLOTS.push(`${String(h).padStart(2, '0')}:30`);
}

/** Slot key from an ISO start ("08:00" / "08:30"). */
function slotOf(iso: string): string {
  const d = new Date(iso);
  const m = d.getMinutes() < 30 ? '00' : '30';
  return `${String(d.getHours()).padStart(2, '0')}:${m}`;
}

/** Friendly "Tue, 16 Jun" label for a YYYY-MM-DD string. */
function dayLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-ZA', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
}

function shiftDate(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function Diary() {
  const [date, setDate] = useState<string>('2026-06-16');
  const [providers, setProviders] = useState<DiaryProvider[]>([]);
  const [chairs, setChairs] = useState<DiaryChair[]>([]);
  const [appointmentTypes, setAppointmentTypes] = useState<DiaryAppointmentType[]>([]);
  const [patients, setPatients] = useState<DiaryPatient[]>([]);
  const [appointments, setAppointments] = useState<DiaryAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [formSeed, setFormSeed] = useState<Partial<CreateDiaryAppointment> & { slot?: string }>(
    {},
  );

  // Reference data loaded once.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [p, c, t, pat] = await Promise.all([
          fetchProviders(),
          fetchChairs(),
          fetchAppointmentTypes(),
          fetchPatients(),
        ]);
        if (cancelled) return;
        setProviders(p);
        setChairs(c);
        setAppointmentTypes(t);
        setPatients(pat);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof ApiError && err.status === 0
              ? 'Cannot reach the practice server. The diary is unavailable until the connection returns.'
              : 'Could not load the diary configuration.',
          );
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const loadDay = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      try {
        const a = await fetchAppointments(date, signal);
        setAppointments(a);
        setError(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setAppointments([]);
        setError(
          err instanceof ApiError && err.status === 0
            ? 'Cannot reach the practice server — the day cannot be shown.'
            : 'Could not load appointments for this day.',
        );
      } finally {
        setLoading(false);
      }
    },
    [date],
  );

  useEffect(() => {
    const ctrl = new AbortController();
    void loadDay(ctrl.signal);
    return () => ctrl.abort();
  }, [loadDay]);

  // Index appointments by provider+chair+slot.
  const grid = useMemo(() => {
    const map = new Map<string, DiaryAppointment>();
    for (const a of appointments) {
      map.set(`${a.providerId}|${a.chairId}|${slotOf(a.start)}`, a);
    }
    return map;
  }, [appointments]);

  const configReady =
    providers.length > 0 && chairs.length > 0 && appointmentTypes.length > 0;

  function openNew(seed: Partial<CreateDiaryAppointment> & { slot?: string } = {}) {
    setNotice(null);
    setFormSeed(seed);
    setFormOpen(true);
  }

  async function handleCreate(req: CreateDiaryAppointment): Promise<string | null> {
    try {
      await bookAppointment(req);
      setFormOpen(false);
      setNotice('Appointment booked.');
      await loadDay();
      return null;
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        return 'That slot is taken — the provider or chair is already booked at that time. Pick another slot.';
      }
      if (err instanceof ApiError && err.status === 0) {
        return 'Cannot reach the server — the appointment was not saved. It will need re-booking when the connection returns.';
      }
      return 'Could not save the appointment. Check the details and try again.';
    }
  }

  async function findNextAvailable() {
    setNotice(null);
    const provider = providers[0];
    if (!provider) return;
    try {
      const slot: NextAvailableSlot = await fetchNextAvailable(provider.id, 30);
      setNotice(
        `Next opening with ${provider.name}: ${formatTime24(slot.start)}–${formatTime24(
          slot.end,
        )} in ${slot.chairName}.`,
      );
      openNew({
        providerId: provider.id,
        chairId: slot.chairId,
        slot: slotOf(slot.start),
      });
    } catch (err) {
      setNotice(
        err instanceof ApiError && err.status === 0
          ? 'Cannot reach the server to find the next opening.'
          : 'Could not find the next available slot.',
      );
    }
  }

  return (
    <div
      style={{
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        height: '100%',
        maxWidth: 1280,
        margin: '0 auto',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            background: 'var(--surface-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 3,
          }}
        >
          <IconButton
            label="Previous day"
            size="sm"
            onClick={() => setDate((d) => shiftDate(d, -1))}
          >
            <Icon name="chevronLeft" size={17} />
          </IconButton>
          <span
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--text-strong)',
              padding: '0 8px',
              minWidth: 96,
              textAlign: 'center',
            }}
          >
            {dayLabel(date)}
          </span>
          <IconButton
            label="Next day"
            size="sm"
            onClick={() => setDate((d) => shiftDate(d, 1))}
          >
            <Icon name="chevronRight" size={17} />
          </IconButton>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="Pick a date"
          style={{
            height: 36,
            padding: '0 10px',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--surface-card)',
            color: 'var(--text-body)',
            fontFamily: 'var(--font-sans)',
            fontSize: 13.5,
          }}
        />

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 10 }}>
          <Button
            variant="secondary"
            icon={<Icon name="zap" size={15} />}
            onClick={findNextAvailable}
            disabled={!configReady}
          >
            Find next available
          </Button>
          <Button
            icon={<Icon name="plus" size={16} />}
            onClick={() => openNew()}
            disabled={!configReady || patients.length === 0}
            title={
              !configReady
                ? 'Add providers, chairs and appointment types under Setup first.'
                : patients.length === 0
                  ? 'Add a patient first.'
                  : undefined
            }
          >
            New appointment
          </Button>
        </div>
      </div>

      {error && <Alert tone="danger" icon={<Icon name="zap" size={18} />}>{error}</Alert>}
      {notice && (
        <Alert tone="info" icon={<Icon name="zap" size={18} />} onClose={() => setNotice(null)}>
          {notice}
        </Alert>
      )}

      {/* Grid */}
      <Card
        pad={false}
        style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', minHeight: 0 }}
      >
        {!configReady && !error ? (
          <EmptyState
            icon={<Icon name="calendar" size={24} />}
            title="The diary isn't set up yet"
            message="Add providers, chairs and appointment types under Setup to start booking."
          />
        ) : (
          <DiaryGrid
            providers={providers}
            chairs={chairs}
            grid={grid}
            loading={loading}
            appointmentCount={appointments.length}
            onSlotClick={(providerId, chairId, slot) =>
              openNew({ providerId, chairId, slot })
            }
            onAppointmentClick={(a) => {
              const prov = providers.find((p) => p.id === a.providerId)?.name ?? '';
              setNotice(
                `${a.patientName} · ${a.appointmentType} · ${formatTime24(a.start)}–${formatTime24(
                  a.end,
                )}${prov ? ` with ${prov}` : ''}`,
              );
            }}
          />
        )}
      </Card>

      {formOpen && (
        <NewAppointmentModal
          date={date}
          providers={providers}
          chairs={chairs}
          appointmentTypes={appointmentTypes}
          patients={patients}
          seed={formSeed}
          onCancel={() => setFormOpen(false)}
          onCreate={handleCreate}
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------- Diary grid */

function DiaryGrid({
  providers,
  chairs,
  grid,
  loading,
  appointmentCount,
  onSlotClick,
  onAppointmentClick,
}: {
  providers: DiaryProvider[];
  chairs: DiaryChair[];
  grid: Map<string, DiaryAppointment>;
  loading: boolean;
  appointmentCount: number;
  onSlotClick: (providerId: string, chairId: string, slot: string) => void;
  onAppointmentClick: (a: DiaryAppointment) => void;
}) {
  // One column per provider×chair pairing. We default each provider to the
  // first chair so the day always shows two side-by-side practitioner lanes,
  // and fall back through the appointment's actual chair when looking up.
  const columns = providers.map((p, i) => ({
    provider: p,
    chair: chairs[i] ?? chairs[0],
  }));

  const colCount = columns.length || 1;
  const template = `64px repeat(${colCount}, minmax(0, 1fr))`;

  return (
    <>
      {/* Header row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: template,
          borderBottom: '1px solid var(--border-subtle)',
          flexShrink: 0,
        }}
      >
        <div style={{ padding: '12px 10px' }} />
        {columns.map(({ provider, chair }, ci) => (
          <div
            key={provider.id}
            style={{
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              borderLeft: '1px solid var(--border-subtle)',
            }}
          >
            <Avatar name={provider.name} size={28} tone="sage" />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: 'var(--text-strong)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {provider.name}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--text-subtle)' }}>
                {provider.discipline} · {chair?.name ?? `Chair ${ci + 1}`}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Body */}
      <div style={{ overflowY: 'auto', flex: 1 }}>
        {loading && appointmentCount === 0 && (
          <div style={{ padding: 16, fontSize: 13, color: 'var(--text-muted)' }}>
            Loading the day…
          </div>
        )}
        {SLOTS.map((slot, ri) => (
          <div
            key={slot}
            style={{
              display: 'grid',
              gridTemplateColumns: template,
              minHeight: 70,
              borderBottom:
                ri < SLOTS.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <div
              style={{
                padding: '8px 10px',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--text-subtle)',
              }}
            >
              {slot}
            </div>
            {columns.map(({ provider, chair }) => {
              const appt =
                grid.get(`${provider.id}|${chair?.id}|${slot}`) ??
                // Fall back: any appointment for this provider at this slot
                // regardless of which chair the server assigned it to.
                [...grid.values()].find(
                  (a) => a.providerId === provider.id && slotOf(a.start) === slot,
                );
              return (
                <div
                  key={provider.id}
                  style={{ padding: 8, borderLeft: '1px solid var(--border-subtle)' }}
                >
                  {appt ? (
                    <AppointmentCard appt={appt} onClick={() => onAppointmentClick(appt)} />
                  ) : (
                    <button
                      onClick={() => onSlotClick(provider.id, chair?.id ?? '', slot)}
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: 54,
                        border: '1.5px dashed var(--border-default)',
                        borderRadius: 'var(--radius-md)',
                        background: 'transparent',
                        color: 'var(--text-subtle)',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 6,
                      }}
                    >
                      <Icon name="plus" size={15} /> Available
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

/* ----------------------------------------------------------- Appointment card */

const STATUS_BG: Record<string, string> = {
  inchair: 'var(--clay-50)',
  arrived: 'var(--info-soft)',
  confirmed: 'var(--surface-card)',
  walkin: 'var(--sage-50)',
  completed: 'var(--sand-100)',
  cancelled: 'var(--danger-soft)',
  noshow: 'var(--red-50)',
  pending: 'var(--surface-card)',
};

const STATUS_BORDER: Record<string, string> = {
  inchair: 'var(--clay-300)',
  arrived: 'var(--blue-200)',
  confirmed: 'var(--border-default)',
  walkin: 'var(--sage-300)',
  completed: 'var(--sand-300)',
  cancelled: 'var(--red-200)',
  noshow: 'var(--red-200)',
  pending: 'var(--border-default)',
};

/** Emergency / pain visits read as cash walk-ins; tag accordingly. */
function payMethodFor(appt: DiaryAppointment): 'medicalaid' | 'cash' {
  const t = appt.appointmentType.toLowerCase();
  return t.includes('emergency') || t.includes('pain') ? 'cash' : 'medicalaid';
}

function AppointmentCard({
  appt,
  onClick,
}: {
  appt: DiaryAppointment;
  onClick: () => void;
}) {
  const pill = pillStatusFor(appt.status);
  return (
    <div
      onClick={onClick}
      style={{
        background: STATUS_BG[pill] ?? 'var(--surface-card)',
        border: `1.5px solid ${STATUS_BORDER[pill] ?? 'var(--border-default)'}`,
        borderRadius: 'var(--radius-md)',
        padding: '9px 11px',
        height: '100%',
        boxShadow: 'var(--shadow-xs)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: 5,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 700,
            color: 'var(--text-strong)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {appt.patientName}
        </span>
        <StatusPill status={pill} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span
          style={{
            fontSize: 12.5,
            color: 'var(--text-muted)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {appt.appointmentType} · {formatTime24(appt.start)}
        </span>
        <PaymentTag method={payMethodFor(appt)} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------ New appointment modal */

function NewAppointmentModal({
  date,
  providers,
  chairs,
  appointmentTypes,
  patients,
  seed,
  onCancel,
  onCreate,
}: {
  date: string;
  providers: DiaryProvider[];
  chairs: DiaryChair[];
  appointmentTypes: DiaryAppointmentType[];
  patients: DiaryPatient[];
  seed: Partial<CreateDiaryAppointment> & { slot?: string };
  onCancel: () => void;
  onCreate: (req: CreateDiaryAppointment) => Promise<string | null>;
}) {
  const [patientId, setPatientId] = useState(seed.patientId ?? patients[0]?.id ?? '');
  const [providerId, setProviderId] = useState(seed.providerId ?? providers[0]?.id ?? '');
  const [chairId, setChairId] = useState(seed.chairId ?? chairs[0]?.id ?? '');
  const [appointmentTypeId, setAppointmentTypeId] = useState(
    seed.appointmentTypeId ?? appointmentTypes[0]?.id ?? '',
  );
  const [slot, setSlot] = useState(seed.slot ?? SLOTS[0]);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const selectedType = appointmentTypes.find((t) => t.id === appointmentTypeId);
  const durationMinutes = selectedType?.durationMinutes ?? 30;

  const endLabel = useMemo(() => {
    const [h, m] = slot.split(':').map(Number);
    const end = new Date(`${date}T00:00:00`);
    end.setHours(h, m + durationMinutes, 0, 0);
    return formatTime24(end);
  }, [slot, durationMinutes, date]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    setBusy(true);

    const [h, m] = slot.split(':').map(Number);
    const startLocal = `${date}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
    const end = new Date(`${date}T00:00:00`);
    end.setHours(h, m + durationMinutes, 0, 0);
    const endLocal = `${date}T${String(end.getHours()).padStart(2, '0')}:${String(
      end.getMinutes(),
    ).padStart(2, '0')}:00`;

    const result = await onCreate({
      patientId,
      providerId,
      chairId,
      appointmentTypeId,
      start: startLocal,
      end: endLocal,
    });
    setBusy(false);
    if (result) setFormError(result);
  }

  return (
    <div
      onClick={onCancel}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(40, 30, 24, 0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        zIndex: 50,
      }}
    >
      <Card
        as="form"
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        onSubmit={submit}
        style={{ width: '100%', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 16 }}
        elevated
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 18,
                fontWeight: 700,
                color: 'var(--text-strong)',
              }}
            >
              New appointment
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-subtle)' }}>{dayLabel(date)}</div>
          </div>
          <IconButton label="Close" onClick={onCancel} type="button">
            <Icon name="x" size={18} />
          </IconButton>
        </div>

        {formError && (
          <Alert tone="danger" icon={<Icon name="zap" size={18} />}>
            {formError}
          </Alert>
        )}

        <Select
          label="Patient"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
          required
        >
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.firstName} {p.lastName} · {p.phone}
            </option>
          ))}
        </Select>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Select
            label="Provider"
            value={providerId}
            onChange={(e) => setProviderId(e.target.value)}
          >
            {providers.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
          <Select label="Chair" value={chairId} onChange={(e) => setChairId(e.target.value)}>
            {chairs.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </div>

        <Select
          label="Appointment type"
          value={appointmentTypeId}
          onChange={(e) => setAppointmentTypeId(e.target.value)}
        >
          {appointmentTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} · {t.durationMinutes} min
            </option>
          ))}
        </Select>

        <Select
          label="Start time"
          value={slot}
          onChange={(e) => setSlot(e.target.value)}
          hint={`Ends around ${endLabel} (${durationMinutes} min)`}
        >
          {SLOTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 4 }}>
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" loading={busy}>
            Book appointment
          </Button>
        </div>
      </Card>
    </div>
  );
}
