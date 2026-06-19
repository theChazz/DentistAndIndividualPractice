import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ApiError } from '../api/client';
import { getPatients } from '../api/endpoints';
import type { PatientSummary } from '../api/types';
import { demoPatients } from '../api/mock';

export function Patients() {
  const [patients, setPatients] = useState<PatientSummary[]>([]);
  const [demo, setDemo] = useState(false);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const ctrl = new AbortController();
    (async () => {
      try {
        const list = await getPatients(ctrl.signal);
        setPatients(list);
        setDemo(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        // Only fall back to demo data when the API is genuinely unreachable.
        if (err instanceof ApiError && err.status === 0) {
          setPatients(demoPatients);
          setDemo(true);
        } else {
          setPatients([]);
          setDemo(false);
        }
      } finally {
        setLoading(false);
      }
    })();
    return () => ctrl.abort();
  }, []);

  const filtered = patients.filter((p) =>
    `${p.firstName} ${p.lastName} ${p.phone}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <section className="page patients">
      <div className="page-head">
        <h2>Patients</h2>
        {demo && (
          <span className="pill demo">
            Demo data — not connected to your practice
          </span>
        )}
      </div>

      <input
        className="search"
        placeholder="Search by name or phone…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Lang</th>
            <th>Medical aid</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>
                {p.firstName} {p.lastName}
              </td>
              <td>{p.phone}</td>
              <td>{p.language}</td>
              <td>{p.scheme ?? <span className="muted">Private / cash</span>}</td>
              <td>
                {demo ? (
                  <span className="muted">—</span>
                ) : (
                  <Link className="btn-link" to={`/patients/${p.id}`}>
                    Open
                  </Link>
                )}
              </td>
            </tr>
          ))}
          {!loading && filtered.length === 0 && (
            <tr>
              <td colSpan={5} className="muted center">
                {query
                  ? `No patients match “${query}”.`
                  : 'No patients on file yet.'}
              </td>
            </tr>
          )}
          {loading && (
            <tr>
              <td colSpan={5} className="muted center">
                Loading…
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
