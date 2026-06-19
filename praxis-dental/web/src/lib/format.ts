// SA-specific formatting helpers.

/**
 * Format an integer cent amount in the SoloCare house style:
 * "R 1 240.00" — "R" prefix, a space separator, space-grouped thousands
 * and two decimals. This is the canonical brand money format.
 *
 * @example formatRand(124000) // "R 1 240.00"
 * @example formatRand(-5000)  // "-R 50.00"
 */
export function formatRand(cents: number): string {
  const neg = cents < 0;
  const rands = Math.abs(cents) / 100;
  const [whole, frac] = rands.toFixed(2).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${neg ? '-' : ''}R ${grouped}.${frac}`;
}

/**
 * Format an ISO datetime (or Date) as a 24-hour time, e.g. "09:30", "18:00".
 */
export function formatTime24(value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

/**
 * Format an ISO date as the SoloCare house date, e.g. "16 Jun 2026".
 */
export function formatDateSA(value: string | Date): string {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString('en-ZA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/** Format an integer cent amount as ZAR currency, e.g. 62000 -> "R 620,00". */
export function formatZar(cents: number): string {
  const rands = cents / 100;
  return new Intl.NumberFormat('en-ZA', {
    style: 'currency',
    currency: 'ZAR',
  }).format(rands);
}

/**
 * Format an integer cent amount as a compact ZAR figure with space-grouped
 * thousands and no decimals, e.g. 3148000 -> "R31 480". This is the style used
 * across the dashboard KPI cards.
 */
export function formatZarWhole(cents: number): string {
  const rands = Math.round(cents / 100);
  // Group thousands with a plain ASCII space (SA convention).
  const grouped = String(Math.abs(rands)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${rands < 0 ? '-R' : 'R'}${grouped}`;
}

/** Compact ZAR for sub-figures, e.g. 820000 -> "R8.2k". */
export function formatZarShort(cents: number): string {
  const rands = cents / 100;
  if (rands >= 1000) {
    const k = rands / 1000;
    return `R${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}k`;
  }
  return `R${Math.round(rands)}`;
}

/** Format an ISO datetime as a SA short time, e.g. "08:30". */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString('en-ZA', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

/** Format an ISO date as SA short date, e.g. "18/06/2026". */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-ZA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}
