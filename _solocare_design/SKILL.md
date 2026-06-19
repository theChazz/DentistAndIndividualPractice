---
name: solocare-design
description: Use this skill to generate well-branded interfaces and assets for SoloCare — a South African dental practice & individual practitioner outlet management system — for production or throwaway prototypes/mocks. Contains design guidelines, colours, type, fonts, assets, and UI kit components for prototyping (WhatsApp-first booking, walk-in queues, SA payment mix, POPIA, load-shedding).
user-invocable: true
---

Read `readme.md` in this skill first — it covers the brand context, content fundamentals, visual foundations, and iconography — then explore the other files as needed.

## What's here
- `styles.css` + `tokens/` — the global stylesheet and design tokens (colours, type, spacing, elevation, fonts). Link `styles.css` and use the semantic CSS custom properties (`--brand`, `--surface-card`, `--text-body`, `--success`, …).
- `assets/` — SoloCare logo mark & wordmark lockups.
- `components/` — reusable React primitives (Button, Card, Input, Badge, StatusPill, PaymentTag, …), grouped by concern. Each has a `.jsx`, a `.d.ts` props contract, and a `.prompt.md` usage note.
- `ui_kits/dentist/` and `ui_kits/practitioner/` — full-screen recreations to copy patterns from (admin dashboard, diary, patient record, payments, WhatsApp inbox, reports; mobile owner app + customer booking page).
- `research/index.html` — the SA research & screen-design plan (per-screen specs, user journeys).

## How to work
- **Visual artifacts** (slides, mocks, throwaway prototypes): copy the assets and tokens you need into your output folder and produce static/standalone HTML the user can open. Link `styles.css` (or inline the tokens) and reuse component markup from the UI kits.
- **Production code**: read the token files and component contracts to design accurately on-brand. Match the content fundamentals (warm plain SA English, sentence case, Rand formatting, WhatsApp tone) and visual foundations (Clay/Sage on Sand, soft corners, warm shadows, Lucide icons).
- Always respect the SA realities the system is built around: WhatsApp-first communication, walk-in + appointment queues, the cash/card/EFT/SnapScan/medical-aid payment mix, POPIA consent, and load-shedding / offline behaviour.

If the user invokes this skill without specifics, ask what they want to build (which system, which screen, audience, desktop vs mobile), ask a few focused questions, then act as an expert SoloCare designer and output HTML artifacts or production code as needed.
