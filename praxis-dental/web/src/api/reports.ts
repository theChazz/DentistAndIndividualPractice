// Typed helpers for the Reports & analytics screen.
// Maps 1:1 to GET /reports verified against :5000.

import { api } from './client';

/** One day's revenue, split by funding source (cents). */
export interface RevenueByDay {
  date: string;
  totalCents: number;
  cashCents: number;
  medicalAidCents: number;
}

/** Revenue grouped by how it was collected (cents). */
export interface RevenueByPaymentMethod {
  method: string;
  totalCents: number;
  count: number;
}

/** Booked vs available minutes per chair. */
export interface ChairUtilisation {
  chair: string;
  bookedMinutes: number;
  availableMinutes: number;
  pct: number;
}

/** No-show summary for the window. */
export interface NoShowRate {
  pct: number;
  count: number;
}

/** Recall funnel: due -> booked -> completed. */
export interface RecallMetrics {
  due: number;
  booked: number;
  completed: number;
}

/** Full analytics payload for a date window. */
export interface ReportsData {
  from: string;
  to: string;
  revenueByDay: RevenueByDay[];
  byPaymentMethod: RevenueByPaymentMethod[];
  chairUtilisation: ChairUtilisation[];
  noShowRate: NoShowRate;
  recallMetrics: RecallMetrics;
}

/** GET /reports?from=&to= — analytics for a closed date range (inclusive). */
export const getReports = (from: string, to: string, signal?: AbortSignal) =>
  api.get<ReportsData>(
    `/reports?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
    signal,
  );

/** Sum a key across the revenue-by-day series (cents). */
export function sumRevenue(
  days: RevenueByDay[],
  key: 'totalCents' | 'cashCents' | 'medicalAidCents' = 'totalCents',
): number {
  return days.reduce((acc, d) => acc + d[key], 0);
}
