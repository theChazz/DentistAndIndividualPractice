# SoloCare Practice

A **Dentist Practice Management System** for South Africa — a desktop-first web console for the front desk and clinicians of a dental practice.

Built for how SA practices actually run: walk-ins + bookings side by side, **WhatsApp-first** patient comms, the **cash / card / EFT / SnapScan / medical-aid** payment mix, **POPIA** consent, and **load-shedding** resilience.

## Stack
- **Backend / API:** C# · ASP.NET Core Web API (.NET 9) · EF Core + SQLite — `praxis-dental/src`
- **Web console:** React + TypeScript (Vite) + Tailwind, on the **SoloCare design system** — `praxis-dental/web`
- **Tests:** xUnit

## Features
- **Dashboard** — today's KPIs (revenue cash/medical-aid split), live queue (walk-ins + bookings), needs-attention (short-paid claims, overdue invoices, recalls), WhatsApp inbox preview, load-shedding banner.
- **Appointments / Diary** — day view by practitioner/chair, double-booking prevention, find-next-available.
- **Patient record** — medical-aid badge + balance, POPIA consent + "viewed by", tabbed history.
- **Payment & claim** — medical-aid-covers vs you-pay split, SA payment-method picker, load-shedding card-down fallback, WhatsApp receipt.
- **Messages** — WhatsApp inbox with threads, quick-reply templates, delivery/read ticks.
- **Reports** — revenue by day/method, chair utilisation, no-show & recall metrics.
- **Roles (RBAC)** — Owner/Manager full access; Reception, Clinician and Billing scoped; enforced in the **UI and the API**.
- **Trust/correctness** — idempotent payments (no double-charge), honest medical-aid quoting (T1/T2/T3), SA ID validation, no stack-trace leaks.

## Run locally
```bash
# API (migrates + seeds a demo practice; demo date 2026-06-16)
cd praxis-dental
dotnet run --project src/PraxisDental.Api      # http://localhost:5000

# Web console
cd web
npm install
npm run dev                                    # http://localhost:5173
```
Demo login: **owner@brightsmile.co.za** / **Demo!2026** (or use "Sign in as another role").

## Design system
The SoloCare brand (Sage-green primary, Clay accent, warm Sand neutrals; Bricolage Grotesque / Hanken Grotesk / DM Mono; the icon set and components) lives in `_solocare_design/` and is implemented in `praxis-dental/web/src/ds/` + `src/styles/tokens/`.
