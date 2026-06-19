# Build Status — Praxis Dental & Praxis Solo

Built 2026-06-18 by the specialist subagent teams, per the PRDs in `SA-Dental-and-Practitioner-PRDs.md`. Stack: C#/.NET 9 + EF Core/SQLite + React (web) + React Native/Expo (mobile).

## Verified green (all four codebases)
| Codebase | Result |
|---|---|
| `praxis-dental` backend (.NET) | **Build 0 errors · 5/5 tests pass** |
| `praxis-dental/web` (React+Vite) | **`npm run build` succeeds** |
| `praxis-solo` backend (.NET) | **Build 0 errors · 7/7 tests pass** |
| `praxis-solo/mobile` (Expo RN) | **`tsc --noEmit` clean** |

Backends were also smoke-tested at runtime: migrate + seed on startup, JWT login returns a token, double-booking returns 409, idempotent payments don't duplicate.

## What's implemented (MVP core slice)

### Praxis Dental (53 C# files, 21 web files)
- **Data:** 24 EF entities (Patient, MedicalAidMembership, Provider, Chair, Appointment w/ soft-lock, TreatmentPlan/Item, ClinicalNote, ToothChartEntry, ProcedureCode/Icd10Code/SchemeTariff, Claim/ClaimLine, Invoice/InvoiceLine, Payment, ConsentRecord, AuditLog, AppUser), DbContext, design-time factory, `InitialCreate` migration. Money as integer cents; sync/audit columns; retention metadata.
- **API:** Auth (JWT register/login), Patients (CRUD + memberships), Appointments (double-booking prevention, soft-lock, reschedule cap=2, cancel/no-show), Payments (idempotency-key, no double-charge, state machine), Consent (POPIA/clinical/marketing).
- **Web console:** Login, Diary (per-provider/chair day view, hold/no-show states, optimistic+offline), Patients list + detail with **tiered confidence quote panel (T1/T2/T3)**, offline banner, ZAR formatting, EN/AF/ZU indicator, mock-fallback when API offline.

### Praxis Solo (43 C# files, 15 mobile files)
- **Data:** 12 EF entities (PractitionerProfile w/ CashOnly/MedicalAid mode + HPCSA/AHPCSA, Service, Client, Appointment w/ soft-lock + deposit + home-visit, ClinicalNote SOAP, ConsentRecord, Payment, Invoice/InvoiceLine, Icd10Code, AuditLog, AppUser), DbContext, factory, `InitialCreate` migration.
- **API:** Auth, Practitioner (mode/council), Services CRUD, Bookings (soft-lock-on-offer 10-min TTL, reschedule cap, cancel/no-show, home-visit + travel fee), Payments (idempotent, state machine), Invoices (**mode guardrail: CashOnly rejects medical-aid/ICD-10 invoices**).
- **Mobile app:** Login, Diary (offline-first cache + banner), New Booking (service/client/time/location/deposit), Payment (Yoco/SnapScan/Zapper/PayShap/EFT/Cash + "verify" state), Client Booking link (OTP + fallback ladder), ZAR + big-touch UI, mode-aware (hides medical-aid fields in CashOnly).

## NOT yet built (next phases — stubs/absent)
These are specified in the PRDs but out of this MVP slice:
- **Medical-aid switch integration** (Healthbridge/MediSwitch) — entities + claim models exist; real-time submit/eligibility/ERA **not** wired (needs commercial switch access).
- **Real payment-gateway integration** — payment state machine + idempotency exist; live Yoco/SnapScan/PayShap API calls are **not** connected (recorded as method only).
- **WhatsApp Business API + SMS** comms service — not implemented (Phase 2 `comms-engineer`).
- **Full POPIA/compliance suite** — consent capture + audit log exist; DSAR/breach workflows, retention-deletion enforcement, RBAC matrix beyond `[Authorize]` are **not** complete.
- **Offline sync engine** — sync-state columns + soft-lock fields exist and the UIs cache locally, but the **server reconciliation/conflict-queue** is not implemented.
- **Clinical depth** — odontogram UI, perio charting, imaging attach (Dental); deeper SOAP/forms (Solo).
- **E2E test suites** (`qa-engineer`), gap-cover, instalments, reporting/analytics, accounting export.

## Known tech-debt to clean up
- **Dental `BaseEntity.RowVersion`** was configured store-generated (`IsRowVersion()`), which SQLite cannot generate, so the API uses a `RowVersionInterceptor` + thin `ApiDbContext` (ValueGenerated.Never) workaround. Solo handled this correctly at the Data layer. **Fix:** make Dental's RowVersion a client-set concurrency token in the Data project and retire the workaround.
- JWT signing keys in `appsettings.json` are dev placeholders — replace for any real deployment.

## How to run (dev)
- Backend (each): `cd praxis-dental` (or `praxis-solo`) → `dotnet run --project src/PraxisDental.Api` (migrates + seeds an Owner user).
- Web: `cd praxis-dental/web` → set `VITE_API_BASE` in `.env` → `npm run dev`.
- Mobile: `cd praxis-solo/mobile` → `npx expo start`.
- Seeded Owner (Solo): `owner@praxissolo.local` / `Owner#12345`.

## Repos are NOT committed to git yet
Both folders are working directories; no `git init`/commit was done (awaiting your go-ahead).
