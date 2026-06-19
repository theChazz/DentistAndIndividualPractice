# Agent Teams Plan — Two Separate Build Teams

Two **completely separate** specialist teams build the two systems. No agent is shared. Every agent is single-purpose (one task, no juggling). Role definitions live in `.claude/agents/` and double as reusable subagent definitions.

> Reference: https://code.claude.com/docs/en/agent-teams

## Technology stack (all teammates follow `CLAUDE.md`)
Backend **C# / ASP.NET Core (.NET 8+)** · DB **SQLite via EF Core** (offline-first) · Web **React + TypeScript** (Dentist console) · Mobile **React Native / Expo** (Outlet app, Android-primary). Money in cents/ZAR; JWT + RBAC; idempotent payments; encrypted PII/PHI.

## Enablement (required — experimental feature)
Agent teams are off by default. Add to `.claude/settings.json` (or user settings):
```json
{ "env": { "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1" } }
```
Optional: set a default teammate model in `/config` → "Default teammate model".

## Team A — Praxis Dental (Dentist Practice Management): lead + 8 specialists
| # | Agent | Single responsibility | Owns (files) |
|---|---|---|---|
| 1 | `praxis-dental-data-engineer` | Schema, models, retention engine, offline-sync data layer | db/ migrations/ models/ schema/ |
| 2 | `praxis-dental-backend-engineer` | API, scheduling/diary, clinical/treatment-plan logic, no-show levers | api/ services/ controllers/ |
| 3 | `praxis-dental-frontend-engineer` | Practice console (diary, odontogram), billing screens, patient self-service | web/ ui/ frontend/ |
| 4 | `praxis-dental-claims-engineer` | Medical-aid switch, SADA/ICD-10/tariff engine, eligibility tiers, pre-auth, ERA | integrations/claims/ codes/ tariffs/ |
| 5 | `praxis-dental-payments-engineer` | Payment rails, idempotent state machine, invoicing, debtors | integrations/payments/ billing/ |
| 6 | `praxis-dental-comms-engineer` | WhatsApp + SMS, templates, opt-in, reminders/recalls | integrations/messaging/ |
| 7 | `praxis-dental-compliance-security-engineer` | POPIA/HPCSA, consent, audit, RBAC/MFA, encryption, DSAR/breach | security/ compliance/ |
| 8 | `praxis-dental-qa-engineer` | Cross-module E2E + SA-scenario release gate | tests/e2e/ tests/acceptance/ |

## Team B — Praxis Solo (Individual Practitioner): lead + 7 specialists
| # | Agent | Single responsibility | Owns (files) |
|---|---|---|---|
| 1 | `praxis-solo-data-engineer` | Schema, models, retention, offline reconciliation, mode flag | db/ migrations/ models/ schema/ |
| 2 | `praxis-solo-backend-engineer` | API, soft-lock booking, no-show/deposit rules, modes, home-visit | api/ services/ controllers/ |
| 3 | `praxis-solo-mobile-engineer` | Mobile-first app + client booking-link surface | mobile/ app/ web/booking-link/ |
| 4 | `praxis-solo-billing-engineer` | Payment rails, idempotent state machine, deposits, cash+medical-aid invoicing | integrations/payments/ billing/ |
| 5 | `praxis-solo-comms-engineer` | Tiered WhatsApp/SMS onboarding, templates, opt-in, messaging economics | integrations/messaging/ |
| 6 | `praxis-solo-compliance-engineer` | POPIA + HPCSA/AHPCSA, consent, audit, RBAC, DSAR/breach | security/ compliance/ |
| 7 | `praxis-solo-qa-engineer` | Cross-module E2E + SA-scenario release gate | tests/e2e/ tests/acceptance/ |

(Team B has one fewer role: no real-time claims-switch in MVP, and payments+invoicing combine into one Billing role.)

## Concurrency & phasing (docs recommend ≤5 running at once)
Roles are durable; the lead activates a subset per phase so you never run 8 concurrently.

**Phase 1 — Foundation (4 concurrent):** data, backend, frontend/mobile, compliance-security (sets guardrails early).
**Phase 2 — Integrations (4–5 concurrent):** claims (Team A only), payments/billing, comms, backend continues; compliance reviews.
**Phase 3 — Hardening (3–4 concurrent):** qa drives E2E; the engineers whose paths are red fix; compliance final review.

## How to launch (one team per session — run the two teams in two separate sessions)
Open a session in the dentist repo and tell the lead, e.g.:
```
Spawn my Praxis Dental build team as teammates, Phase 1 first (max 4 concurrent):
praxis-dental-data-engineer, praxis-dental-backend-engineer, praxis-dental-frontend-engineer,
praxis-dental-compliance-security-engineer. Use the matching agent definitions.
Require plan approval before any teammate writes code. Break work into the
PRD's modules and assign tasks; wait for teammates before doing work yourself.
```
Then in a SEPARATE session for the Praxis Solo system, spawn the `praxis-solo-*` team the same way. The two teams never coexist in one session (one-team-per-session limit), which also guarantees no agent is shared.

## Guardrails baked in
- **No file conflicts**: each agent owns a disjoint directory set (per the docs' best practice).
- **No juggling**: each definition states "you do ONE job" and what NOT to touch.
- **Plan approval**: recommend requiring it for data/claims/payments/compliance (high-risk surfaces).

