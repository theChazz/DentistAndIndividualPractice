// Honestly-labelled demo dashboard, used ONLY when the live
// GET /api/v1/dashboard endpoint is unreachable (e.g. before the backend is
// wired). The screen renders the exact same shape either way; a "Demo data"
// marker is shown so nothing is dressed up as live.

import type { Dashboard } from './types';

export const demoDashboard: Dashboard = {
  greetingName: 'Naledi',
  practiceName: 'Bright Smile Dental',
  branch: 'Sandton',
  dateLabel: 'Monday, 16 June',
  loadShedding: {
    active: true,
    stage: 4,
    window: '18:00–20:30',
    message: 'Stage 4 load-shedding today · 18:00–20:30 — inverter will carry the front desk.',
  },
  kpis: {
    todaysAppointments: { count: 24, deltaVsYesterday: 3, walkIns: 6 },
    revenueToday: {
      totalCents: 3148000,
      cashCents: 820000,
      medicalAidCents: 1900000,
      deltaPct: 12,
    },
    outstandingClaims: { totalCents: 4722000, claimCount: 8, shortPaidCount: 3 },
    noShowRate: { pct: 6.4, deltaPct: -1.2 },
  },
  liveQueue: [
    { time: '08:30', patientName: 'Thabo Mokoena', initials: 'TM', procedure: 'Scale & polish', provider: 'Dr Naidoo', payer: 'Medical Aid', status: 'In chair' },
    { time: '08:45', patientName: 'Lerato Nkosi', initials: 'LN', procedure: 'Crown prep', provider: 'Dr Naidoo', payer: 'Medical Aid', status: 'Arrived' },
    { time: '09:00', patientName: 'Pieter van Wyk', initials: 'PW', procedure: 'Filling · 2 surfaces', provider: 'Dr Pillay', payer: 'Cash', status: 'Walk-in' },
    { time: '09:15', patientName: 'Aisha Patel', initials: 'AP', procedure: 'Consultation', provider: 'Dr Naidoo', payer: 'Medical Aid', status: 'Confirmed' },
    { time: '09:30', patientName: 'Sipho Dlamini', initials: 'SD', procedure: 'Extraction', provider: 'Dr Pillay', payer: 'Cash', status: 'Confirmed' },
    { time: '10:00', patientName: 'Megan Botha', initials: 'MB', procedure: 'Whitening review', provider: 'Dr Naidoo', payer: 'Cash', status: 'Booked' },
  ],
  needsAttention: [
    { type: 'short_paid', title: '3 short-paid claims', detail: 'Discovery rejected line 8132 · R2 140 outstanding' },
    { type: 'overdue_invoice', title: 'Overdue invoice · INV-20418', detail: 'P. van Wyk · R1 980 · 41 days' },
    { type: 'recall', title: '12 recalls due this week', detail: '6-month check-ups — send WhatsApp reminders' },
    { type: 'claim_rejected', title: 'Claim rejected · GEMS', detail: 'L. Nkosi · missing ICD-10 · resubmit today' },
  ],
  whatsappInbox: [
    { patientName: 'Lerato Nkosi', initials: 'LN', lastMessage: 'Hi, can I move my 2pm to Thursday?', unread: true },
    { patientName: 'Pieter van Wyk', initials: 'PW', lastMessage: 'Thanks, see you just now 👍', unread: false },
    { patientName: 'Aisha Patel', initials: 'AP', lastMessage: 'Is the whitening on special this month?', unread: true },
    { patientName: 'Sipho Dlamini', initials: 'SD', lastMessage: 'Confirmed for 9:30, thank you.', unread: false },
  ],
  recallsDue: 12,
};
