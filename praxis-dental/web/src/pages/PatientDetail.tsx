import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ApiError } from '../api/client';
import { getPatient, getQuote } from '../api/endpoints';
import type {
  EligibilityTier,
  PatientDetail as PatientDetailDto,
  Quote,
} from '../api/types';
import { formatDate, formatZar } from '../lib/format';
import { BillingPanel } from '../components/BillingPanel';

const TIER_COPY: Record<EligibilityTier, { label: string; note: string }> = {
  T1: {
    label: 'T1 · Membership only',
    note: 'Benefit balance not available — estimate only.',
  },
  T2: {
    label: 'T2 · Eligibility + status',
    note: 'Co-pay shown as a range; final amount depends on your scheme’s response.',
  },
  T3: {
    label: 'T3 · Benefit balance available',
    note: 'Balance read live from the scheme.',
  },
};

export function PatientDetail() {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<PatientDetailDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    const ctrl = new AbortController();
    (async () => {
      try {
        const p = await getPatient(id, ctrl.signal);
        setPatient(p);
        setError(null);
        setNotFound(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
        } else if (err instanceof ApiError && err.status === 0) {
          setError(
            'Cannot reach the practice server. This patient file cannot be shown right now.',
          );
        } else {
          setError('Could not load this patient.');
        }
      }
    })();
    return () => ctrl.abort();
  }, [id]);

  if (notFound) {
    return (
      <section className="page">
        <p>Patient not found.</p>
        <Link className="btn-link" to="/patients">
          ← Back to patients
        </Link>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page">
        <div className="form-error">{error}</div>
        <Link className="btn-link" to="/patients">
          ← Back to patients
        </Link>
      </section>
    );
  }

  if (!patient) {
    return (
      <section className="page">
        <p className="muted">Loading…</p>
      </section>
    );
  }

  return (
    <section className="page patient-detail">
      <div className="page-head">
        <h2>
          {patient.firstName} {patient.lastName}
        </h2>
        <Link className="btn-link" to="/patients">
          ← Patients
        </Link>
      </div>

      <div className="detail-cols">
        <div className="card">
          <h3>Demographics</h3>
          <dl className="kv">
            <dt>SA ID number</dt>
            <dd>{patient.saIdNumber || '—'}</dd>
            <dt>Date of birth</dt>
            <dd>{patient.dateOfBirth ? formatDate(patient.dateOfBirth) : '—'}</dd>
            <dt>Phone</dt>
            <dd>{patient.phone}</dd>
            <dt>Email</dt>
            <dd>{patient.email ?? '—'}</dd>
            <dt>Language</dt>
            <dd>{patient.language}</dd>
          </dl>
          {patient.medicalAlerts.length > 0 && (
            <div className="alerts">
              {patient.medicalAlerts.map((a) => (
                <span key={a} className="pill warn">
                  {a}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3>Medical-aid membership</h3>
          {patient.medicalAid ? (
            <dl className="kv">
              <dt>Scheme</dt>
              <dd>{patient.medicalAid.scheme}</dd>
              <dt>Plan</dt>
              <dd>{patient.medicalAid.plan}</dd>
              <dt>Member no.</dt>
              <dd>{patient.medicalAid.memberNumber}</dd>
              <dt>Dependant</dt>
              <dd>{patient.medicalAid.dependantCode}</dd>
              <dt>Eligibility</dt>
              <dd>
                <span className={`pill tier-${patient.medicalAid.eligibilityTier}`}>
                  {patient.medicalAid.eligibilityTier}
                </span>
              </dd>
            </dl>
          ) : (
            <p className="muted">Private / cash patient — no medical aid on file.</p>
          )}
        </div>
      </div>

      <QuotePanel patientId={patient.id} />

      <BillingPanel patientId={patient.id} />
    </section>
  );
}

function QuotePanel({ patientId }: { patientId: string }) {
  const [codesInput, setCodesInput] = useState('8101');
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runQuote = useCallback(async () => {
    const codes = codesInput
      .split(/[\s,]+/)
      .map((c) => c.trim())
      .filter(Boolean);
    if (codes.length === 0) {
      setError('Enter at least one tariff code.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const q = await getQuote(patientId, codes);
      setQuote(q);
    } catch (err) {
      setQuote(null);
      setError(
        err instanceof ApiError && err.status === 0
          ? 'Cannot reach the server — no estimate available.'
          : 'Could not produce an estimate for those codes.',
      );
    } finally {
      setLoading(false);
    }
  }, [patientId, codesInput]);

  // Produce an initial estimate for the default code on mount.
  useEffect(() => {
    void runQuote();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId]);

  const copy = quote ? TIER_COPY[quote.tier] : null;
  const hasRange =
    quote != null &&
    quote.rangeLowCents != null &&
    quote.rangeHighCents != null;

  return (
    <div className="card quote-panel">
      <div className="quote-head">
        <h3>Treatment estimate</h3>
        {quote && copy && (
          <span className={`pill tier-${quote.tier}`}>{copy.label}</span>
        )}
      </div>

      <div className="quote-controls">
        <label>
          Tariff codes
          <input
            value={codesInput}
            onChange={(e) => setCodesInput(e.target.value)}
            placeholder="e.g. 8101, 8132"
          />
        </label>
        <button className="btn-primary" onClick={runQuote} disabled={loading}>
          {loading ? 'Quoting…' : 'Estimate'}
        </button>
      </div>

      {error && <div className="form-error">{error}</div>}

      {quote && copy && (
        <>
          <table className="data-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Description</th>
                <th className="num">Fee</th>
              </tr>
            </thead>
            <tbody>
              {quote.lines.map((l) => (
                <tr key={l.code}>
                  <td>{l.code}</td>
                  <td>{l.description}</td>
                  <td className="num">{formatZar(l.feeCents)}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td colSpan={2}>Gross fee</td>
                <td className="num">{formatZar(quote.grossCents)}</td>
              </tr>
            </tbody>
          </table>

          <div className="estimate">
            <div className="estimate-label">Estimated patient liability</div>
            {hasRange ? (
              <div className="estimate-amount">
                {formatZar(quote.rangeLowCents as number)} –{' '}
                {formatZar(quote.rangeHighCents as number)}
              </div>
            ) : (
              <div className="estimate-amount">
                {formatZar(quote.estimateCents)}
              </div>
            )}
            <p className="estimate-note">{copy.note}</p>
            {quote.tier === 'T3' && quote.balanceAsAt && (
              <p className="estimate-note">
                Balance as at{' '}
                {new Date(quote.balanceAsAt).toLocaleString('en-ZA')}.
              </p>
            )}
            {hasRange && (
              <p className="estimate-note strong">
                This is a best-available estimate. You will be told before any
                extra is charged.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
