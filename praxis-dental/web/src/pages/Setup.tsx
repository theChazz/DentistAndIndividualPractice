import { useEffect, useState } from 'react';
import { ApiError } from '../api/client';
import {
  createAppointmentType,
  createChair,
  createProvider,
  getAppointmentTypes,
  getChairs,
  getProviders,
} from '../api/endpoints';
import type { AppointmentType, Chair, Provider } from '../api/types';

export function Setup() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [chairs, setChairs] = useState<Chair[]>([]);
  const [types, setTypes] = useState<AppointmentType[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Provider form
  const [pName, setPName] = useState('');
  const [pDiscipline, setPDiscipline] = useState('dentist');
  // Chair form
  const [cName, setCName] = useState('');
  // Type form
  const [tName, setTName] = useState('');
  const [tDuration, setTDuration] = useState('30');

  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const [p, c, t] = await Promise.all([
          getProviders(ctrl.signal),
          getChairs(ctrl.signal),
          getAppointmentTypes(ctrl.signal),
        ]);
        setProviders(p);
        setChairs(c);
        setTypes(t);
        setError(null);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof ApiError && err.status === 0
            ? 'Cannot reach the practice server — settings are unavailable.'
            : 'Could not load practice settings.',
        );
      }
    })();
    return () => ctrl.abort();
  }, []);

  async function addProvider(e: React.FormEvent) {
    e.preventDefault();
    if (!pName.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const created = await createProvider({
        name: pName.trim(),
        discipline: pDiscipline,
      });
      setProviders((prev) => [...prev, created]);
      setPName('');
    } catch {
      setError('Could not add the provider.');
    } finally {
      setBusy(false);
    }
  }

  async function addChair(e: React.FormEvent) {
    e.preventDefault();
    if (!cName.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const created = await createChair({ name: cName.trim() });
      setChairs((prev) => [...prev, created]);
      setCName('');
    } catch {
      setError('Could not add the chair / room.');
    } finally {
      setBusy(false);
    }
  }

  async function addType(e: React.FormEvent) {
    e.preventDefault();
    const duration = Number.parseInt(tDuration, 10);
    if (!tName.trim() || Number.isNaN(duration) || duration <= 0) return;
    setBusy(true);
    setError(null);
    try {
      const created = await createAppointmentType({
        name: tName.trim(),
        durationMinutes: duration,
      });
      setTypes((prev) => [...prev, created]);
      setTName('');
      setTDuration('30');
    } catch {
      setError('Could not add the appointment type.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="page setup">
      <div className="page-head">
        <h2>Setup</h2>
      </div>
      <p className="muted">
        Configure your practice: who works here, which rooms / chairs you have,
        and the types of appointment you book.
      </p>

      {error && <div className="form-error">{error}</div>}

      <div className="setup-cols">
        {/* Providers */}
        <div className="card">
          <h3>Providers</h3>
          <ul className="setup-list">
            {providers.map((p) => (
              <li key={p.id}>
                {p.name} <span className="discipline">({p.discipline})</span>
              </li>
            ))}
            {providers.length === 0 && (
              <li className="muted">No providers yet.</li>
            )}
          </ul>
          <form className="setup-form" onSubmit={addProvider}>
            <label>
              Name
              <input
                value={pName}
                onChange={(e) => setPName(e.target.value)}
                placeholder="e.g. Dr Anneke van der Merwe"
              />
            </label>
            <label>
              Discipline
              <select
                value={pDiscipline}
                onChange={(e) => setPDiscipline(e.target.value)}
              >
                <option value="dentist">Dentist</option>
                <option value="hygienist">Hygienist</option>
              </select>
            </label>
            <button className="btn-primary" disabled={busy}>
              Add provider
            </button>
          </form>
        </div>

        {/* Chairs */}
        <div className="card">
          <h3>Chairs / Rooms</h3>
          <ul className="setup-list">
            {chairs.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
            {chairs.length === 0 && <li className="muted">No chairs yet.</li>}
          </ul>
          <form className="setup-form" onSubmit={addChair}>
            <label>
              Name
              <input
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="e.g. Surgery 1"
              />
            </label>
            <button className="btn-primary" disabled={busy}>
              Add chair
            </button>
          </form>
        </div>

        {/* Appointment types */}
        <div className="card">
          <h3>Appointment types</h3>
          <ul className="setup-list">
            {types.map((t) => (
              <li key={t.id}>
                {t.name}{' '}
                <span className="discipline">({t.durationMinutes} min)</span>
              </li>
            ))}
            {types.length === 0 && (
              <li className="muted">No appointment types yet.</li>
            )}
          </ul>
          <form className="setup-form" onSubmit={addType}>
            <label>
              Name
              <input
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="e.g. Checkup & Clean"
              />
            </label>
            <label>
              Duration (minutes)
              <input
                type="number"
                min="5"
                step="5"
                value={tDuration}
                onChange={(e) => setTDuration(e.target.value)}
              />
            </label>
            <button className="btn-primary" disabled={busy}>
              Add type
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
