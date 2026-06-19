# Dentist Practice Management — UI kit

A desktop-first web app for the front desk and clinicians of a South African dental practice. Built on the SoloCare design system; all primitives come from `window.SoloCareDesignSystem_*` (the compiled `_ds_bundle.js`).

## Screens
- **Dashboard** (`Dashboard.jsx`) — today's KPIs, live queue, "needs attention" (short-paid claims, overdue invoices, recalls due), WhatsApp inbox preview.
- **Appointments / Diary** (`Diary.jsx`) — day view by practitioner/chair, booked + walk-in + emergency streams, drag-to-reschedule affordance, find-next-available.
- **Patient record** (`PatientRecord.jsx`) — header with medical-aid badge & balance, details, POPIA consent + "viewed by" line, tabbed history.
- **Payment & claim** (`Payment.jsx`) — invoice with medical-aid split vs patient portion, SA payment-method picker, load-shedding card-down fallback, WhatsApp receipt.
- **Messages** (`Messages.jsx`) — WhatsApp inbox with threads, quick-reply templates, book-from-chat, delivery/read ticks.
- **Reports** (`Reports.jsx`) — revenue by day, by payment method, chair utilisation, no-show & recall metrics.

## Structure
- `index.html` — app shell + screen switcher (the interactive entry point).
- `shell.jsx` — `Sidebar`, `Topbar`, `LoadSheddingBar`.
- `data.jsx` — mock data (`window.DENTIST_DATA`).
- Screens load via `<script type="text/babel" src>` and expose themselves on `window`.
- Icons come from `../_shared/icons.jsx` (`window.Icon`).

## Notes
This is a high-fidelity recreation for design reference — interactions are cosmetic (navigation works; forms/payments are mocked). Roles, fields and flows follow the screen plan in `/research/index.html`.
