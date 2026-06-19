# SoloCare Practice — Dentist Practice Management System

**SoloCare Practice** is a desktop-first web console for the front desk and clinicians of a South African dental practice. Built around how care actually runs here: walk-ins and bookings side by side, **WhatsApp** as the default channel, a **cash / card / EFT / SnapScan / medical-aid** payment mix, **POPIA** consent, and **load-shedding** as a daily fact of life.

> Scope: this repo is the **dentist system only**. (An earlier sibling "individual practitioner" system was removed.) Brand/design system lives in `_solocare_design/` (Clay accent, **Sage green primary**, warm Sand neutrals, Bricolage/Hanken/DM Mono).

Reference: `SA-Dental-and-Practitioner-PRDs.md` (research + PRD), `BUILD-STATUS.md` (what's built).

## Technology Stack
| Layer | Technology |
|---|---|
| Backend / API | **C# / ASP.NET Core Web API (.NET 9)** — `praxis-dental/src/PraxisDental.Api` |
| Data | **SQLite** via **EF Core** — `praxis-dental/src/PraxisDental.Data` |
| Web console | **React + TypeScript (Vite)** + Tailwind — `praxis-dental/web` |
| Tests | xUnit (.NET) |

> Note: internal .NET namespaces are still `PraxisDental.*` (the product display name is **SoloCare Practice**). A full namespace rename can follow if wanted.

### Conventions
- **Offline-first**: SQLite local store + sync-state per row; payments/claims that need a network are **queued**, never silently dropped.
- **API**: REST, JSON, versioned (`/api/v1`); JWT auth; **RBAC enforced at the API boundary** (area policies) and mirrored in the UI.
- **Money**: integer **cents** in ZAR; never floats. Every payment write carries an **idempotency key**.
- **PII/PHI**: encrypted at rest; audit-trail; no diagnosis text on shared invoices (ICD-10 code only).
- **Brand**: use the SoloCare semantic CSS variables (`var(--brand)` = Sage green, `var(--accent)` = Clay, `var(--surface-card)`…), the design-system components in `web/src/ds/`, and the icon set in `web/src/ds/icons.tsx`.

## Run
- API: `cd praxis-dental && dotnet run --project src/PraxisDental.Api` (migrates + seeds; demo date 2026-06-16)
- Web: `cd praxis-dental/web && npm install && npm run dev`
- Demo login: `owner@brightsmile.co.za` / `Demo!2026` (or "Sign in as another role").
