// Demo data — used ONLY as an honestly-labelled fallback when the API is
// genuinely unreachable (e.g. load-shedding before the local server is up).
//
// Per the honest-data rule (PRD §11): core CLINICAL and FINANCIAL screens
// (diary, quotes, invoices, payments) do NOT fall back to fake data — they
// show a real error or empty state instead. The only demo fallback we keep is
// the read-only Patients *list*, so the front desk has something to look at
// offline; it is always rendered behind a "Demo data — not connected" banner.

import type { PatientSummary } from './types';

export const demoPatients: PatientSummary[] = [
  {
    id: 'demo-1',
    firstName: 'Thabo',
    lastName: 'Mokoena',
    phone: '0821234567',
    language: 'EN',
    scheme: 'Discovery',
  },
  {
    id: 'demo-2',
    firstName: 'Lerato',
    lastName: 'Nkosi',
    phone: '0739876543',
    language: 'ZU',
    scheme: 'GEMS',
  },
];
