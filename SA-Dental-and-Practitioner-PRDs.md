# South African Dental & Individual Practitioner Systems — PRD Pack

*Compiled 2026-06-18. Two systems, researched and specified for the South African market, reviewed adversarially, and revised. Contents:*

1. Research Summary — Dentist Practice Management System
2. Research Summary — Individual Practitioner Outlet Management System
3. PRD — Dentist Practice Management System ("Praxis Dental")
4. PRD — Individual Practitioner Outlet Management System
5. Review Agent 1 feedback (pain-point coverage)
6. Review Agent 2 feedback (user journeys)
7. Revised PRDs (every concern addressed)
8. Final summary — how each system solves the identified SA pain points

---

# PART 1 — RESEARCH SUMMARY: DENTIST PRACTICE MANAGEMENT SYSTEM

## How SA dental practices operate today
The SA private dental sector is dominated by small, owner-operated practices:
- **Solo dentist + 1 reception/admin + 1 chairside dental assistant** is the most common micro-practice. The dentist is simultaneously clinician, business owner, debtor manager and HR.
- **Group/associate practices**: 2–6 dentists sharing rooms and a front desk, often a shared practice number but individual HPCSA/BHF practice numbers per practitioner.
- **Oral hygienists** increasingly bill under their own practice number for prophylaxis/preventive codes — a distinct revenue stream software must support as a separate provider.
- **Dental assistants** are not separately billable but consume "chair time," the practice's true scarce resource.
- **Specialists** (ortho, perio, oral surgery, prostho) run referral-heavy, pre-auth-heavy, multi-visit plans.
- Practices are heavily **paper-bound**: paper notes, consent forms, printed tariff books, manual recall cards, Excel/WhatsApp diaries.
The chair (operatory) is the unit of capacity; scheduling is per-chair AND per-provider, with rooms shared between dentist and hygienist on alternating slots.

## The SA medical-aid and billing reality (the core problem)
This is where global tools (Dentrix, Dentally, Open Dental) fail.
- **Coding:** Dental procedures billed with **SADA codes** (e.g. **8101 oral examination**), restorations, extractions, prophylaxis, endo, prostho, ortho codes; SADA updates annually and links **lab codes (+L)**. Every claim line needs an **ICD-10** diagnosis — a frequent rejection cause.
- **No single mandated price:** the **NHRPL was scrapped in 2010**, the **BHF rate list in 2004**. Each scheme now publishes its **own tariff file** (GEMS, Discovery, Bonitas, Momentum, Medshield…). "Scheme rate," "medical-aid rate" and the dentist's fee can all differ — the gap is the patient's liability. **SADTC** laboratory codes apply to technician work.
- **Switching houses (claims clearing networks) — the integration backbone:** **Healthbridge** (largest, real-time responses at point of care), **MediSwitch** (Medinol), **MediKredit**. A new PMS must integrate with at least one switch; per-scheme direct integration is impractical.
- **Schemes the system must know:** Discovery Health (largest), **GEMS** (huge volume), **Bonitas**, **Momentum**, **Bestmed**, **Medshield**, **Medihelp**, **Fedhealth**, **Polmed**, **Profmed**, plus the **DENIS / DRC** dental managed-care network.
- **Rules complexity:** annual benefit limits and sub-limits (per plan, per year); **pre-authorisation** for advanced/specialised dentistry (crowns, bridges, implants, ortho, GA); waiting periods, age restrictions, **PMBs** (CMS guidance, e.g. CMScript 10 of 2024); **co-payments** and **gap cover** (Discovery Gap, Zestlife, Total Risk Administrators).
- **Claim rejections** are chronic: missing/invalid ICD-10, benefit exhausted, no pre-auth, code not covered, member inactive, dependant mismatch — each = manual rework + delayed cash.

## Payment workflows in SA
A SA dental practice juggles: real-time medical-aid claim at point of service (scheme pays practice or member); **patient portion/co-pay/shortfall** collected on the day via **speedpoint, Yoco, SnapScan, cash, EFT, PayShap**; **gap-cover** claims; **account/instalment** arrangements (ortho over 18–24 months, implants); and **debtor management** (slow-paying patients + scheme short-payments create ageing debtors, with manual statements and reminders).

## Patient booking & communication — WhatsApp-first
- **WhatsApp is the default channel** (~98% open rates). Patients expect to book, confirm, reschedule and ask "how much" over WhatsApp.
- **Phone calls and walk-ins** remain very common (older patients, pain/emergencies).
- **SMS** is the reliable fallback (Clickatell, BulkSMS.com, Cellfind, CM.com; ~R0.22/SMS).
- **No-show rates are high (20–40%)**; automated WhatsApp/SMS reminders cut no-shows 30–40%.
- Multilingual messaging matters (English, Afrikaans, isiZulu at minimum).

## SA operational realities
- **Load shedding / power cuts** → need offline-capable capture (consults, payments, queued claims) that syncs on reconnect, plus UPS/inverter resilience.
- **Unreliable connectivity** → degrade gracefully, never block clinical work.
- **Manual admin burden**, **paper records** (POPIA risk, retrieval delays), **slow payment follow-up** (the biggest silent revenue leak).

## Compliance landscape
- **POPIA:** patient health data is **special personal information** — explicit informed consent, registered **Information Officer**, documented policies, breach reporting to the Regulator; penalties up to **R10m** and/or imprisonment.
- **HPCSA:** record-keeping ethics; **retention minimum 6 years** from last consult; **minors until age 21**; mentally incapacitated for life. Software must enforce retention.

## Existing systems & gaps
| System | Strength | Gap for SA dental |
|---|---|---|
| **Healthbridge** | Best-in-class real-time claims/switching | Billing-centric; weak dental charting, WhatsApp UX, offline |
| **GoodX** | Full PM incl. charting, ICD-10, claims, POPIA | Enterprise feel, dated UX, cost for micro-practices |
| **Elixir, Vericlaim, Dr Software, Meditech** | Claims/billing | Fragmented, billing-only |
| **Dentrix, Dentally, Open Dental** | Mature dental clinical | No SA switching, no SADA, no POPIA-by-design, no WhatsApp, no DENIS |
| **DentalConnectAI** | AI WhatsApp receptionist | Front-desk only, not full PMS |

**Opportunity / whitespace:** no single product combines (a) dental clinical charting, (b) deep SA medical-aid switching + SADA/ICD-10 + pre-auth + benefit checks, (c) a WhatsApp-first patient experience, (d) load-shedding-grade offline resilience, (e) POPIA-by-design, (f) modern UX priced for micro/solo practices.

---

# PART 2 — RESEARCH SUMMARY: INDIVIDUAL PRACTITIONER OUTLET MANAGEMENT SYSTEM

## How solo practitioners operate in SA
The SA individual practitioner outlet — solo physio, psychologist, dietitian, biokineticist, optometrist, podiatrist, beauty/aesthetic clinic, massage therapist, mobile nurse or traditional/complementary practitioner — is a **one-person business wearing every hat** (clinician, receptionist, bookkeeper, debt collector, marketer). Rarely any admin staff. This single-person-bandwidth reality is the defining constraint and distinguishes it from a multi-doctor/dental practice.
- **Manual diaries + WhatsApp booking.** WhatsApp is the de facto OS of SA small business (85–95% read rates). Booking is WhatsApp ping-pong.
- **Cash-heavy but digitising:** Yoco (~R799 device, ~2.95%), SnapScan/Zapper QR (~2.9%), bank speedpoints, EFT, immediate payments. Outlets juggle 3–4 methods with no single reconciled view.
- **Paper or fragmented records** collide with HPCSA record-keeping (6 years minimum; longer for minors and incompetent patients).
- **Two payment realities:** (a) cash/private patients paying on the day; (b) medical-aid-eligible allied health where the practitioner has a practice number and either bills the scheme or — very commonly for solo outlets — gives the patient a **compliant detailed invoice to self-submit**.

## Pain points for solo practitioners
No admin staff → time poverty; high no-shows (20–40% DNA, an unrecoverable empty slot = direct lost income); chasing payments (forgotten cards, EFTs that never arrive, clients waiting for refunds); fragmented payment reconciliation; medical-aid invoicing complexity (ICD-10 mandatory per claim line since 2005, tariff/procedure code, practice number, HPCSA number, per-session layout — a "total paid" slip is rejected); compliance anxiety (POPIA since 1 July 2020 + HPCSA/AHPCSA record-keeping); load shedding & connectivity.

## Client booking & payment expectations
WhatsApp-first, instant confirmation, 24h + ~2h reminders, one-tap reschedule/cancel (reduces no-shows 40–70%); low-friction payment choice (Yoco card, SnapScan/Zapper QR, EFT, cash, payment link); proper documents (compliant invoice for medical-aid claim-back, clean receipt); trust & privacy (POPIA consent).

## Existing systems & gaps
- **GoodX, Healthbridge** — powerful, billing/claims-grade, built for established practices; overkill for a cash-mostly solo outlet.
- **Bookem** (proudly SA) — closest fit (bookings, payments, notes, forms, reminders; ~R200/mo Core up to R1495/mo Medical), but not deeply WhatsApp-conversational and not laser-focused on the one-person cash + occasional-claim hybrid.
- **Healthbridge MyTime, Navitas, EZMed** — SMS/email-centric.
- **Fresha / Vagaro / Booksy** — great booking + pay, but no SA medical-aid invoicing, no HPCSA/POPIA framing, marketplace disintermediation risk.
- **Acuity / Calendly** — clean scheduling, no SA payments/medical aid/POPIA, weak WhatsApp.
- **Yoco/SnapScan dashboards** — payment only.

**Gap / opportunity:** no single, cheap, mobile/WhatsApp-first product purpose-built for the SA solo practitioner that unifies (1) conversational WhatsApp booking + reminders, (2) all SA payment rails reconciled, (3) light but HPCSA/POPIA-compliant records, and (4) **hybrid invoicing** for both pure cash patients AND compliant medical-aid self-submission — designed to work through load shedding, at a price a one-person outlet can justify (target sub-R300/month).

---

# PART 3 — PRD: DENTIST PRACTICE MANAGEMENT SYSTEM ("Praxis Dental")

## 1. Product overview
**Praxis Dental** — a cloud-first, offline-resilient, WhatsApp-first **Dental Practice Management System purpose-built for South Africa**. Unifies appointment scheduling, dental clinical charting, SA medical-aid claiming (via switching houses), patient & shortfall payments, debtor management, patient communication, and POPIA/HPCSA compliance for solo and small group dental practices. Positioning: "The PMS that speaks South African — real medical-aid claims, WhatsApp patients, works through load shedding, POPIA-ready out the box."

## 2. South African market context
Thousands of small/solo private dental + oral-hygienist practices, heavily paper-based. Claims run through switching houses to ~all schemes using SADA + ICD-10 against per-scheme tariff files (no NHRPL since 2010). DENIS caps network-dentist fees. Patients WhatsApp-first, no-show-prone, carrying co-pays/shortfalls funded by cash/Yoco/SnapScan/card/EFT/gap cover. Load shedding + connectivity demand offline resilience. POPIA (Information Officer, consent, breach, R10m) + HPCSA (6-year retention; minors to 21).

## 3. Target users
Primary: solo dentists and small group/associate practices (1–6 chairs). Secondary: oral hygienists (independent billing), specialists (pre-auth heavy), front-desk/admin/billing staff. Tertiary: dental assistants, principal (analytics/cash), patients. Buyer: practice owner-dentist or practice manager.

## 4. Business goals
1. No-show rate ~30% → <12% via WhatsApp/SMS reminders. 2. Cut claim-to-cash time and first-pass rejection rate (<5% rejections). 3. Reduce front-desk admin time per patient ≥40%. 4. Improve debtor collection (reduce >60-day debtors). 5. POPIA/HPCSA compliance with minimal effort. 6. Win SA micro/solo practices with affordable per-chair SaaS.

## 5. Customer (patient) pain points
Can't easily book (phone-only); no clarity on what they'll pay; forget appointments; re-supply details; surprise bills after short-pay; want preferred payment channel; want digital records.

## 6. Business/practitioner pain points
Manual diary/double-booking; high no-shows; manual tariff/code lookups + claim rejections; tracking benefit limits/pre-auths/PMBs per scheme; manual co-pay/shortfall collection + debtor chasing; paper records (POPIA risk); load shedding kills cloud tools; POPIA/HPCSA confusion; existing tools billing-only/enterprise/SA-blind.

## 7. Core features
Multi-provider/multi-chair diary; WhatsApp-first engagement (book/confirm/remind/recall/pay links, SMS fallback); dental charting (odontogram/perio/treatment plans/notes/imaging/consent); SA medical-aid claiming (SADA+ICD-10, per-scheme tariff files, real-time submit/response via switch, pre-auth, benefit checks, ERA reconciliation, gap cover); payments (Yoco/SnapScan/speedpoint/card/EFT/PayShap/cash, instalments, statements); debtor ageing + automated reminders; offline/load-shedding capture+sync; POPIA/HPCSA suite; reporting; patient self-service via WhatsApp.

## 8. Functional requirements
**Scheduling:** per-provider/per-chair create/move/cancel with double-booking prevention; appointment types with default durations; waitlist + walk-in queue + recall scheduling; online/WhatsApp booking with slot rules.
**Patient & clinical:** patient record (demographics, SA ID/passport, medical-aid membership, history, allergies, consents); odontogram + perio charting + treatment plans with phases and cost estimates; clinical notes + attach x-rays/images/lab + e-prescriptions; treatment-plan → claimable items mapping (SADA + ICD-10 + +L).
**Billing & claims:** per-scheme/per-plan tariff files (importable, versioned by year) + SADA/SADTC/ICD-10 libraries; real-time eligibility/benefit check + claim submission via switch (capture response + reason codes); pre-auth (request, store auth no., enforce); auto-calculate patient liability; ERA/remittance import + auto-reconciliation; gap-cover claim generation; resubmission/correction workflow.
**Payments & debtors:** Yoco/SnapScan/speedpoint/card/EFT/PayShap/cash; compliant tax invoices/receipts/statements; instalment plans with reminders; debtor ageing (30/60/90/120) + automated campaigns.
**Communication:** WhatsApp Business API + SMS; templated, consent-gated, multilingual (EN/AF/ZU); automated reminders/confirmations/recalls/payment links, all logged.
**Offline:** capture appointments/notes/payments offline; queue claims; auto-sync with conflict resolution.
**Compliance:** per-record consent capture + versioning; audit trail; retention rules enforced; export/deletion controls; breach incident logging.

## 9. Non-functional requirements
Offline resilience (core functions usable during load shedding; sync on reconnect; no data loss); performance (<2s key screens; async claim handling); availability 99.5%+; SA/POPIA-adequate data residency, AES-256 at rest, TLS 1.2+ in transit; ISO 27001-aligned security, RBAC, MFA, audit logging; scalability (1–6 chairs to multi-branch); usability (minimal training, low-end Android); automated daily encrypted backups + point-in-time restore; localisation (ZAR, SA formats, EN/AF/ZU).

## 10. User roles and permissions
Principal dentist/owner (full, often Information Officer); associate dentist (own + shared); oral hygienist (own scope/claims); dental assistant (view/assist); receptionist/front desk (diary full, clinical summary view, submit claims, take payments); billing/admin clerk (full claims/ERA/payments/financial); practice manager (full ops); Information Officer (compliance tooling); patient (own bookings/records/claims status/payments/consent).

## 11. Customer (patient) user journey
1. **Discover/book:** WhatsApp (or web/phone); consent + POPIA notice captured on first contact. 2. **Pre-visit:** auto reminders 48h+24h with confirm/reschedule/cancel; digital intake form pre-filled if returning. 3. **Arrival:** front desk verifies medical-aid eligibility real-time; walk-ins queued. 4. **Treatment:** dentist charts/notes/plan; cost & co-pay quoted upfront. 5. **Checkout:** claim submitted real-time; patient pays co-pay/shortfall via Yoco/SnapScan/card/EFT/cash; invoice + receipt to WhatsApp. 6. **Follow-up:** recall scheduled; if scheme short-pays, statement + payment link; gap-cover claim raised. 7. **Ongoing:** view records/balances/invoices, pay via WhatsApp/self-service, manage consent/opt-out.

## 12. Business-side user journey
1. **Onboard:** import patients + scheme tariff files + provider/practice numbers; configure chairs/appt types/WhatsApp/payment providers/switch credentials/Information Officer. 2. **Daily start:** open diary; offline mode auto-engages if load shedding. 3. **Per patient:** verify eligibility → chart/plan → quote → treat → submit claim real-time → take co-pay → invoice. 4. **Claims mgmt:** work rejection/short-pay worklist, fix ICD-10/pre-auth, resubmit; import ERA, reconcile. 5. **Debtors:** ageing → automated WhatsApp/SMS reminders → instalment plans. 6. **Recalls/marketing:** auto recall list + consent-gated campaigns. 7. **Compliance:** Information Officer reviews audit/consent/retention/breach. 8. **Close-off:** owner reviews dashboards.

## 13. Key workflows
Real-time claim; pre-authorisation; rejection handling; no-show reduction; debtor chase; load-shedding offline capture + sync. (Detailed in functional requirements.)

## 14. Data requirements
Patient identity/contacts/language/consent/history; medical aid (scheme/plan/member/dependant, eligibility snapshots); clinical (odontogram/perio/plans/notes/images/scripts/lab); codes/tariffs (SADA, SADTC, ICD-10, per-scheme/per-year files, DENIS flags); claims (submissions/responses/reason codes/ERA/pre-auth/gap); financial (invoices/receipts/payments/statements/ageing/instalments); operational (appointments/providers/chairs/recalls/messages); compliance (audit log, consent register, retention metadata, breach). Retention per HPCSA.

## 15. Integrations needed
Switching: Healthbridge / MediSwitch / MediKredit. Schemes (via switch): Discovery, GEMS, Bonitas, Momentum, Bestmed, Medshield, Medihelp, Fedhealth, Polmed, Profmed; DENIS rules. Gap insurers. Payments: Yoco, SnapScan, speedpoint/PDQ, PayShap, card gateway (Peach/Ozow/PayFast). Messaging: WhatsApp Business API via BSP (Clickatell/Cellfind/CM.com), SMS. Calendar (Google/M365), email, accounting export (Xero/Sage). Code/tariff feeds (SADA/SADTC/ICD-10, scheme tariff files).

## 16. Payment and invoicing requirements
Calculate patient liability = fee − expected scheme payment (benefit limits, co-pays, DENIS rates); accept all rails; instalment plans; SARS-compliant tax invoices/receipts/statements via WhatsApp/email/print; gap-cover claim generation; debtor ageing + tiered reminders + payment links; daily cash-up.

## 17. Medical aid / claims requirements
SADA + SADTC(+L) + ICD-10 libraries + per-scheme/per-year tariff files; real-time eligibility/benefit check; real-time submission with reason codes; pre-auth workflow; benefit-limit/PMB/waiting-period/age awareness; ERA import + auto-reconciliation; short-pay/rejection worklist + resubmission; assignment-of-benefit; per-provider claiming; CMS coding/funding compliance.

## 18. POPIA / privacy / security requirements
Lawful processing of special personal info (explicit consent, minimisation); Information Officer support; consent management (versioned, channel-specific opt-in/out); encryption at rest/in transit, RBAC, MFA, full audit trail, SA residency, ISO 27001-aligned; retention/deletion per HPCSA; breach management (Regulator + patient notification); data-subject rights; R10m penalty awareness in UX guardrails.

## 19. Reporting and analytics requirements
Production (per dentist/hygienist/chair); collections; debtor ageing; no-show/cancellation rates + recovered revenue; claims (volume, first-pass, rejection reasons, short-pay value, days-to-cash); benefit-utilisation alerts; recall effectiveness; chair utilisation; payment-mix; compliance dashboard. Exportable + owner mobile dashboard.

## 20. Risks and assumptions
Risks: switching-house API/commercial dependence; annual tariff changes; WhatsApp policy/cost; offline sync conflicts; POPIA exposure; incumbent lock-in/migration; payment-provider breadth.
Assumptions: practices adopt cloud + WhatsApp if offline-resilient/affordable; a switch will partner; patients prefer WhatsApp and pay co-pays digitally; SA hosting acceptable; config-driven annual tariff updates; per-chair pricing viable.

## 21. Success metrics
No-show <12% in 3 months; first-pass acceptance >95%; days-to-cash −30%; admin time −40%; >60-day debtors −25%; ≥80% comms via WhatsApp/SMS with logged consent; 100% records within retention, zero reportable breaches; practice live within 2 weeks; offline continuity with zero data loss.

## 22. MVP scope
In: multi-provider/multi-chair diary + appointment types + recalls; WhatsApp + SMS reminders (consent-gated, EN/AF/ZU); patient record + basic odontogram + notes + treatment plan with cost estimate; SA claims via ONE switch (SADA+ICD-10, real-time submit/response, eligibility, pre-auth capture, liability calc); payments + tax invoices + receipts + statements; ERA import + rejection/short-pay worklist (manual-assisted); debtor ageing + automated reminders; offline capture + sync; POPIA core (consent, audit, RBAC/MFA, retention, SA hosting); core reports.
Out (later): full perio/imaging, gap-cover automation, multi-branch, accounting integrations, advanced analytics/AI, second switch, full patient portal.

## 23. Future enhancements
AI WhatsApp/voice receptionist; automated gap-cover submission; auto-tariff feeds; predictive no-show scoring; multi-branch/DSO consolidation; intraoral imaging/PACS + e-scripts; accounting integrations + VAT exports; patient app/portal; treatment-plan financing + PayShap-native flows; benchmarking analytics; second switching house.

---

# PART 4 — PRD: INDIVIDUAL PRACTITIONER OUTLET MANAGEMENT SYSTEM

## 1. Product overview
A **mobile-first, WhatsApp-first practice-and-outlet management app** for SA solo practitioners and micro service outlets. Replaces the paper diary, WhatsApp ping-pong, shoebox of receipts and scattered payment dashboards with one simple tool for bookings, clients, records, payments and invoices — built for one person with no admin staff, designed to keep working during load shedding, priced for a one-person budget. Supports both **cash-only outlets** and **medical-aid-eligible allied-health practitioners** (compliant self-submission invoices), without forcing medical-aid complexity on cash-only users.

## 2. South African market context
WhatsApp dominant (85–95% read); high no-show culture (20–40% DNA); multi-rail payments (Yoco/SnapScan/Zapper/speedpoint/EFT/PayShap/cash); medical aid for allied health requires practice number, HPCSA/AHPCSA registration, ICD-10 + tariff codes, per-session detailed invoices; POPIA + HPCSA/AHPCSA record-keeping; load shedding & patchy connectivity; incumbents too heavy (GoodX/Healthbridge) or not SA-medical-aware (Fresha/Calendly).

## 3. Target users
Primary: allied health (medical-aid-capable) — physio, psychology, dietetics, biokinetics, optometry, podiatry, chiro, OT, speech; cash-mostly health/wellness — massage, wellness/spa, beauty/aesthetic, mobile nurses; traditional & complementary (AHPCSA). Secondary: optional part-time assistant. End customers: the practitioner's clients.

## 4. Business goals
1. Cut practitioner admin time ≥50%. 2. Reduce no-shows ≥40% via reminders + optional deposits. 3. Speed cash flow. 4. POPIA + HPCSA/AHPCSA record-keeping compliant-by-default. 5. Compliant medical-aid invoices so patients are reimbursed first time. 6. Affordable and simple enough that a non-technical solo operator adopts it in a day.

## 5. Customer (client) pain points
Can't book outside hours; forgets appointments; hard to reschedule/cancel; payment confusion/limited options; non-compliant medical-aid invoices → rejected claims; data-privacy uncertainty.

## 6. Business/practitioner pain points
Every hat/no admin; WhatsApp ping-pong/double-booking; no-shows; chasing cash/EFT/medical-aid refunds; fragmented payments; manual error-prone medical-aid invoicing; paper records + POPIA/HPCSA anxiety; systems failing during load shedding.

## 7. Core features
WhatsApp-first booking + booking link; smart offline-viewable calendar; automated confirmation + 24h/2h reminders (SMS fallback); no-show controls (optional deposit/prepay, cancellation window, flagging); client records (profiles, consent, SOAP notes, files); unified payments (cash/EFT + Yoco/SnapScan/Zapper/PayShap + payment links); invoicing (cash mode simple; medical-aid mode ICD-10+tariff+practice number+per-session); optional self-submission claim support; outstanding tracker + payment reminders; simple reports; offline-tolerant app.

## 8. Functional requirements
Services (name/duration/price/buffer/online-bookable/cash-vs-claimable); working hours/breaks/leave/locations incl. mobile/home; WhatsApp conversational + public-link booking with real-time clash prevention; automated WhatsApp confirmation + 24h/2h reminders + cancel/reschedule notices (pre-approved templates); client self-reschedule/cancel within rules; optional booking deposit/prepay; client profile + POPIA + clinical consent at first booking; templated per-visit notes (SOAP) + file/photo attachments; record payments (cash/EFT/card/QR) reconciled to appointment/invoice; Yoco/SnapScan/Zapper/PayShap integration + payment links; branded invoice & receipt PDF (email/WhatsApp); medical-aid mode (ICD-10, tariff/procedure codes, practice number, HPCSA/AHPCSA reg, member/scheme → per-session invoice); outstanding-balance tracking + automated reminders; no-show flagging/reporting; dashboard reports; role-based access; offline read/write for calendar/notes/payments with conflict-safe sync; data export + per-record POPIA access/deletion; bulk message/broadcast within WhatsApp policy with opt-out; ZAR only, VAT-aware (toggle, off by default below R1m threshold).

## 9. Non-functional requirements
Offline-first/load-shedding resilient (queue-and-sync); low bandwidth (works on 3G); mobile-first (Android-primary, iOS, responsive web); performance (booking confirm <3s online; cold start <3s); reliability 99.5%+ with durable local cache; security (TLS + at-rest encryption, POPIA-grade access, audit log); usability (first booking <30 min, no training; EN + isiZulu/Afrikaans phased); scalability (per-tenant isolation); transparent/capped messaging costs; SA/POPIA-aligned hosting.

## 10. User roles and permissions
Owner/Practitioner (full incl. POPIA Information Officer functions); Assistant/Receptionist (calendar/bookings/reminders/payments/invoicing; restricted clinical notes; no settings/subscription); Client/Patient (self-book/confirm/reschedule/cancel/pay/view own invoices/manage own consent — no login, OTP-verified); System/Admin vendor (support/provisioning, audited consented access only).

## 11. Customer (client) user journey
1. Discover via WhatsApp/booking link/Google/social/QR. 2. Book by messaging WhatsApp ("book physio Thursday") → bot offers slots, or link → pick service + slot. 3. First time: details + POPIA + clinical consent. 4. Confirm/pay deposit if required → instant WhatsApp confirmation with date/time/location/map/price. 5. Reminders 24h + 2h with reschedule/cancel buttons. 6. Attend (or one-tap reschedule). 7. Pay on day by card/QR/cash/EFT or payment link. 8. Receive receipt; if medical-aid, compliant claim-ready invoice to self-submit. 9. Follow-up: rebook prompt, optional review request, retained under POPIA.

## 12. Business-side user journey
1. Sign up; pick practitioner type (sets cash-only vs medical-aid mode). 2. Onboard: connect WhatsApp Business via BSP, set services/prices/hours, connect Yoco/SnapScan, reminder/deposit rules, practice number + HPCSA/AHPCSA + VAT. 3. Go live: share link/number/QR. 4. Daily: open app → today's diary (offline) → bookings auto-slotted. 5. During visit: open client → notes → mark attended. 6. Payment: capture cash/EFT or charge card/QR/link → reconciled. 7. Invoice/claim: one-tap receipt (cash) or compliant invoice (medical-aid). 8. Follow money: outstanding tracker auto-reminders. 9. Review: reports; manage POPIA requests.

## 13. Key workflows
Conversational booking; reminder & no-show; payment & reconciliation; cash vs medical-aid invoice mode-switch; records & consent with retention timer; offline sync (local writes queue → conflict-safe merge).

## 14. Data requirements
Practitioner/outlet (profile, type, HPCSA/AHPCSA number, practice number, banking, payment keys, VAT, locations, hours, services/prices); client/patient (identity, contacts, scheme/member/dependant, timestamped versioned consents, opt-ins); appointment (service/time/status/location/deposit/no-show); clinical/service record (notes/files/forms/ICD-10/retention metadata); financial (payments method/ref/txn id, invoices/receipts, tariff codes, balances, claim status); operational/audit (message logs, audit trail, reminders, sync state). Retention rules encoded per record type + secure deletion.

## 15. Integrations needed
WhatsApp Business Platform via BSP (Meta Cloud API/360dialog/Infobip; CIPC docs for verification); SMS (Clickatell/BulkSMS); payments (Yoco, SnapScan, Zapper, PayShap/EFT; optional Peach/Paystack); calendar (Google/iCal two-way); email; Maps; optional/phased medical-aid switch + ICD-10/tariff lookup; phased accounting (Xero/Sage/QuickBooks).

## 16. Payment and invoicing requirements
Accept/record all SA rails; payment links via WhatsApp/SMS; deposits/prepay; single reconciled ledger; branded ZAR invoices/receipts with VAT toggle (off by default); cash mode (simple); outstanding management + automated reminders + ageing; refund/credit handling.

## 17. Medical aid / claims requirements
Per-practitioner mode (cash-only never sees fields); compliant self-submission invoice (practice number, HPCSA/AHPCSA reg, scheme + member/dependant, ICD-10 per line, tariff codes, per-session layout); ICD-10/tariff lookup; claim status tracking; future direct submission; explicit cash-only handling with zero claims overhead.

## 18. POPIA / privacy / security requirements
Consent-by-design (explicit, specific, voluntary POPIA + clinical consent, versioned, withdrawable); Information Officer support (templates/guidance; owner is default IO); special-info processing on consent only; retention engine (6 years from dormancy; minors to 21; lifetime for incompetent; configurable extensions; secure deletion); security (TLS, at-rest encryption, password/biometric + OTP, RBAC, audit log, least-privilege vendor access); SA-aligned hosting + documented sub-processors; breach handling; no diagnosis text on shared invoices (only ICD-10 code).

## 19. Reporting and analytics requirements
Financial (income by method/service; outstanding/ageing; VAT summary); operational (bookings, utilisation, no-show/late-cancel rate, busiest times); client (new vs returning, rebooking, top services); compliance (consent status, retention/deletion actions, audit export); claims (submitted/reimbursed/outstanding, rejection reasons). Exportable (CSV/PDF), mobile dashboards.

## 20. Risks and assumptions
Risks: WhatsApp API approval friction + per-conversation cost; gateway KYC delays; scheme rejection of imperfect claim formatting; POPIA liability; offline sync conflicts; price sensitivity; marketplace/billing incumbents; low digital literacy; Meta policy changes.
Assumptions: practitioner has smartphone + WhatsApp + a payment method; clients comfortable booking on WhatsApp; ZAR-only, VAT-optional; majority cash + occasional claim hybrid; SA hosting acceptable; up-to-date ICD-10/tariff data obtainable; simplicity over depth.

## 21. Success metrics
Activation (% live within 24h; onboarding <30 min); engagement (weekly active; bookings via WhatsApp; % self-service); outcome (no-show −40%; days-to-payment down; % invoices paid within 7 days; claim first-time-acceptance); retention/growth (monthly churn <4%; NPS; paid conversion; referrals); compliance (% valid consent; retention adherence; zero reportable breaches).

## 22. MVP scope
In: WhatsApp booking + link with clash prevention; mobile offline-viewable calendar; WhatsApp confirmation + 24h/2h reminders (SMS fallback); reschedule/cancel + no-show flag; optional deposit; client profiles + consent + simple notes; payments (cash/EFT + Yoco + SnapScan + links + reconciled ledger); invoicing cash + medical-aid compliant (self-submission); outstanding tracker + reminders; core reports; Owner + Assistant roles; offline-tolerant core + sync.
Out: direct electronic claim submission; accounting integrations; multi-location franchising; advanced marketing/loyalty; multi-language beyond English (phase next); inventory.

## 23. Future enhancements
Direct medical-aid claim submission via switch + real-time eligibility; full Zapper/PayShap + Peach/Paystack; AI WhatsApp assistant; multi-language UI; loyalty/packages/recurring programmes; opt-in marketplace/discovery; accounting integrations + SARS exports; telehealth + online intake; home-visit routing; tiered pricing with a free/entry tier.

---

# PART 5 — REVIEW AGENT 1 FEEDBACK (PAIN-POINT COVERAGE)

## System 1 — Praxis Dental (Dental): verdicts & gaps
Most patient/practitioner pain points are credibly addressed (booking, reminders, records, co-pay collection, debtor chasing, paper-to-digital). **Aspirational/weak:** cost clarity, "no surprise bills," >95% first-pass and benefit/PMB tracking all rest on the assumption that SA switches return **live remaining-benefit/PMB balances** — which they often do not (membership/eligibility yes; live balances no). No-show <12% is targeted with reminders only and **no deposit/cancellation lever** (PRD2 has them). Offline→online **conflict resolution is undefined** for diary/notes/claims, and you **cannot submit claims offline**.

Key gaps: (1) switch **commercial/accreditation access + per-transaction cost** is assumed not secured; (2) **tariff file licensing/IP** offloaded by "importable"; (3) ICD-10 **accuracy ≠ availability** — a library doesn't prevent wrong-coding rejections; (4) **WhatsApp economics/policy** (per-conversation cost, opt-in, template approval, 24h window, utility-vs-marketing) treated as free; (5) **ERA auto-reconciliation** oversold; (6) **Information Officer** is a legal accountable person, not a feature; cite HPCSA retention source; (7) **gap cover** has no real-time provider API; (8) success metrics lack **baselines/method**; (9) **DENIS/DRC** pre-auth is administrator-specific, not generic.

**Praxis Dental clarification questions:** per-scheme live-benefit availability + UI when unavailable; switch accreditation path/timeline/cost + who pays; tariff licensing/redistribution rights; ICD-10 validation mechanism behind >95%; baselines/method for every metric; the no-show lever; offline conflict policy + queued-claims patient message; WhatsApp cost/opt-in/categorisation; realistic ERA auto-match rate; IO legal-vs-tooling + retention source; gap-cover integration depth + who submits; per-administrator pre-auth; PMB identification at point of care.

## System 2 — Outlet: verdicts & gaps
Strong on bookings, reminders, no-show controls (deposits/cancellation), unified payments. **Factual landmine: "NHRPL-aligned"** — NHRPL was set aside ~2010; there is no current legal national tariff; schemes pay their own scheme tariffs. **AHPCSA/traditional + wellness modalities are often not claimable** — "compliant medical-aid invoices" can set false reimbursement expectations. **CIPC/WhatsApp:** unregistered sole props may be unable to verify the WhatsApp Business API, threatening the WhatsApp-first core and "live within 24h" (Meta approval takes days). **Sub-R300 vs messaging costs** — per-conversation WhatsApp + SMS fallback could exceed the subscription; who pays? **"Claim status tracking"** in self-submission can only be a manual flag (no scheme API). POPIA IO obligation still applies to solo practices. Offline booking/payment behaviour + deposit-collection-online economics unclear. **"Churn <4%"** ambiguous (monthly vs annual). **"Medical-aid refund tracking"** is impossible — patient-side data.

**Outlet clarification questions:** actual tariff source behind "NHRPL-aligned"; which modalities are actually claimable; sole-prop WhatsApp onboarding without CIPC; honest "live within 24h" path; modelled messaging cost + bundled-or-passed-through + cap; claim-status automation honesty; guardrails preventing cash-only clinical invoices; IO registration guidance vs flag; offline degraded-mode + conflict sync-back; deposit economics for low-ticket; churn definition/basis; AHPCSA-awareness; patient-side refund tracking impossibility.

**Single most important question to both teams:** Have you obtained, in writing, switching-house software-vendor access, the exact data fields each switch/scheme returns (especially remaining benefit + PMB), and the per-transaction cost? Everything downstream depends on it.

---

# PART 6 — REVIEW AGENT 2 FEEDBACK (USER JOURNEYS)

## System 1 — Praxis Dental journey breaks
**Biggest break:** "offline mode auto-engages during load shedding" **contradicts** "real-time eligibility" (Step 3) and "real-time claim" (Step 5) — both impossible offline; what does the front desk tell the patient? **Payment state machine** undefined for load-shedding/network loss mid-transaction on Yoco/SnapScan (charged-but-no-receipt / double-charge). **Co-pay quoted upfront** without reliable benefit balance → wrong-quote disputes. **Short-pay after the patient already paid** an upfront co-pay → patient now owes more = trust flashpoint with no defined communication flow. **Consent for phone-only & walk-in patients** who never touch WhatsApp/web is undefined. **WhatsApp opt-in/24h-window/template** mechanics missing; **no-smartphone/feature-phone** fallback missing; **multilingual** consent/reminders missing (consent not understood = invalid). **No triage/emergency** path; **no pre-auth deferral branch**; annually-changing **tariff maintenance** unclear; **gap-cover submission ownership** unclear; **reschedule loop/cap** missing; **multi-machine offline diary** reconciliation missing.

**Praxis Dental questions (14):** offline vs real-time reconciliation + patient script; mid-transaction payment state machine; upfront-quote protection; short-pay-after-payment flow; phone-only/walk-in consent capture; WhatsApp categorisation per message; feature-phone fallback; multilingual + language captured; triage/walk-in/emergency path; pre-auth deferral branch; tariff maintenance + stale-tariff behaviour; gap-cover submitter + detail capture; reschedule cap; multi-machine diary reconciliation.

## System 2 — Outlet journey breaks
**NLU** ("book physio Thursday") optimistic for multilingual/code-switched SA — fallback when unparsed? **Double-booking race** (two clients or client + walk-in, single diary) — soft-lock on offer or only on confirm? **Deposit refund/forfeit/netting lifecycle** entirely absent. **Mobile/home-visit** practitioners (address capture POPIA, travel fee) unhandled. **24h-window/template** constraints on 24h/2h reminders treated as free. **2h reschedule button** → same-day chaos; reschedule-loop cap missing. **Load-shedding mid-payment** state machine missing (solo, single terminal). **Deposit netting** to day-of payment missing. **OTP failure** fallback missing. **Meta/BSP verification waiting period** journey undefined; **personal-number migration** gotcha (API deactivates normal WhatsApp app) unsurfaced. **Walk-ins/offline bookings** collision reconciliation missing. **Solo-IO POPIA DSAR/breach** guidance missing.

**Outlet questions (13):** deposit lifecycle; slot-locking; verification-wait operating mode; personal-number migration warning; utility-vs-marketing per message + opt-in/window; OTP-failure fallback; 2h-window reschedule/cancel + loop cap; home-visit module (address/travel/deposit); mid-payment state machine; intentional client-borne short-pay + invoice-acceptability; offline-booking collision reconciliation; solo-IO DSAR/breach workflow.

**Cross-cutting (both):** WhatsApp is treated as a free, always-available outbound channel (it isn't — verification, templates, opt-in, 24h window, marketing-vs-utility); load-shedding-mid-payment state machine; money owed after the patient/client has left (short-pay reconciliation; deposit refunds). Each PRD asserts the happy path and must specify the failure branches.

---

# PART 7 — REVISED PRDs (ALL CONCERNS ADDRESSED)

## 7A. Praxis Dental (Dental) — Revision 1.1

### Resolutions to Review Agent 1
1. **Benefit/PMB balance — scoped down.** Three **eligibility tiers** surfaced per patient/scheme: **T1 Membership-only** ("Benefit balance not available — estimate only"), **T2 Eligibility+status** (co-pay shown as a **range**), **T3 Benefit-balance-available** (only some schemes/options; "balance as at <timestamp>"). No scheme assumed T3 by default. "No surprise bills" replaced with "best-available estimate with clear confidence labelling."
2. **Switch accreditation — specified, gating.** New "Commercial & Accreditation Dependencies" section: vendor-agreement path per switch, **~3–6 months** to accreditation, **~R2–R5 per claim transaction** (scheme/switch-dependent), **passed through to the practice** as a transparent line item (not absorbed).
3. **Tariff IP — specified.** SADA code *framework* used (structural); **per-scheme tariff amounts are scheme IP and not redistributed** — practice loads tariffs licensed via the switch's tariff service where available, or its own negotiated tariff. Managed-tariff service is roadmap, contingent on licensing.
4. **ICD-10 accuracy — specified.** Pre-submission **validation engine**: procedure↔ICD-10 plausibility, required-field/laterality/tooth-number checks, scheme rule packs, and a **rejection-reason learning library**. First-pass driven by validation, not library presence.
5. **No-show lever — added.** Deposits/prepay, cancellation-window policy, reschedule cap (default 2), repeat-no-show profiling → deposit-required booking.
6. **Offline conflict model — specified.** Per-entity: diary slot (**per-slot soft-lock + reconciliation queue**, no silent overwrite); clinical notes (append-only per author); **claims drafted offline → queued → submitted online only** (patient told "claim queued"); payments reconciled against gateway.
7. **WhatsApp economics — specified.** Billed **per 24-hour conversation**; categorisation: reminders/confirmations/statements/debtor = **utility**, recalls/re-engagement = **marketing** (explicit opt-in); pre-approved templates; 24-hour window; opt-in captured, timestamped, revocable; conversation cost surfaced in reporting.
8. **ERA — re-scoped** to **assisted reconciliation** (~70–85% line auto-match where structured remittance returned) + manual workbench.
9. **Information Officer — clarified.** A **registered, accountable natural person** (practice owner) registered with the Information Regulator; Praxis Dental provides tooling, not the role. Retention cited to **HPCSA Guidelines on Keeping of Patient Records (Booklet 9)**: 6 years from last consult; minors to 21; incapacitated for life.
10. **Gap cover — specified.** No real-time API; **manual flag**; member usually submits; Praxis Dental generates a **submission pack** (itemised account + remittance + ICD-10/procedure detail); insurer + policy number captured from patient.
11. **Metrics — baselines + method** captured in a **4-week onboarding observation period**; first-pass headline lowered **95% → ≥90% (→95% over time)**; no-show <12% **conditional on deposit/cancellation levers**.
12. **Pre-auth — administrator-specific** (DENIS/DRC and each managed-care administrator have their own protocol profile); generic pre-auth rejected as a design.

### Resolutions to Review Agent 2
1. **Offline vs real-time — resolved.** Eligibility + claim submission **online-only**; offline shows **last-known-good cached eligibility with a staleness flag** and a scripted front-desk message: *"Our connection to medical schemes is temporarily unavailable… We've recorded your visit and will confirm your benefit and submit your claim as soon as we're back online. Your estimate today is based on last-known information."*
2. **Payment state machine — specified.** `Initiated → Pending → Confirmed | Failed | Uncertain`; **Uncertain** reconciled against the Yoco/SnapScan transaction API on reconnect; duplicate-charge detection; receipt regenerated from confirmed gateway record, never auto-recharged.
3. **Upfront quote protection — specified.** Quotes carry **confidence labels** (T3 timestamped; T1/T2 a **range** "final amount depends on your scheme's response; you will be told before any extra is charged"); patient acknowledges estimate nature (digital or verbal-with-witness).
4. **Short-pay-after-payment — specified.** Captures reason codes, computes residual liability, generates a **plain-language, chosen-language patient explanation** (itemised, apology-toned), offers payment link/instalment, logs the justification trail.
5. **Phone-only/walk-in consent — specified.** In-practice capture via tablet kiosk, paper-to-digital, or **verbal consent with witnessed audit entry** (who/when/language), timestamped and language-stamped.
6. **WhatsApp per-message strategy — specified** (utility vs marketing table; opt-in; 24h window).
7. **Feature-phone fallback — specified.** WhatsApp → **SMS** → **printed** for reminders/invoices/statements/payment links; self-service degrades to phone + front desk.
8. **Multilingual — specified.** Per-patient language (EN, isiZulu, isiXhosa, Afrikaans, Sesotho); reminders/quotes/statements/**consent** rendered in that language; consent in an un-selected language treated as **invalid**.
9. **Triage/emergency/walk-in — specified.** Queue-priority flag; consent before treatment; incapacitated-emergency rules logged.
10. **Pre-auth deferral branch — specified.** Plan → pre-auth submitted → **treatment deferred (Awaiting Authorisation)** → on approval book/treat → claim; patient messaged with expected turnaround.
11. **Stale tariff — specified.** Version + effective-date stamping; **"Tariff may be outdated (effective <date>) — verify before quoting"** warning; practice (or roadmap managed service) owns annual updates.
12. **Gap-cover submitter — specified** (member submits; Praxis Dental assists with pack; details captured).
13. **Reschedule cap — specified** (default 2 self-reschedules before front-desk involvement).
14. **Multi-machine diary — specified** (per-slot ownership + reconciliation queue on reconnect).

**Honest scope-downs:** first-pass 95% → 90% (→95% over time); benefit clarity universal → tiered/estimate-labelled/range; ERA auto → assisted; no-show <12% → conditional on levers; claiming/eligibility explicitly online-only; IO, gap-cover API and tariff redistribution removed as product claims and replaced with tooling/assist/per-practice licensing.

## 7B. Outlet System — Revision 2

### Resolutions to Review Agent 1
1. **"NHRPL" — corrected.** All NHRPL references removed; invoices reference the **practitioner's own billed rate** (optionally with a code the practitioner selects) plus a disclaimer: *"Charged at the practitioner's rate. Reimbursement is determined by the member's scheme tariff and plan benefits and is not guaranteed."*
2. **Claimability — Claimability Matrix added.** **Routinely claimable** (physio, biokinetics, dietetics, OT, podiatry, speech, audiology — subject to scheme/plan); **Conditionally/scheme-dependent** (stronger caveat); **Not claimable → cash-only** (most beauty/aesthetics, general wellness/massage, most AHPCSA traditional) — Medical-Aid Mode **disabled**, app explains why offering a "medical-aid invoice" would set false expectations.
3. **Sole prop without CIPC — tiered onboarding.** WhatsApp API **no longer a prerequisite**: **Tier 0** (booking link + SMS + payments + calendar + records) live day 1, no CIPC/Meta needed; **Tier 1** WhatsApp API as an upgrade once Meta requirements met.
4. **"Live within 24h" — corrected** to mean **Tier 0 live within 24h**; WhatsApp API "typically 3–10 business days, dependent on Meta," with booking-link + SMS as the functional interim.
5. **Messaging economics — specified.** **Bundled monthly allowance with a hard cap**; overage either **throttled to essentials** (keep transactional, pause marketing) or **pay-as-you-go top-up**; **live message-credit balance** shown; subscription excludes overage; no surprise pass-through.
6. **Claim status — corrected** to **"Claim follow-up (manual status flag)"**; explicitly no scheme API.
7. **Cash-only guardrails — specified.** Cash mode **cannot** emit ICD-10, tariff codes, or "for medical-aid submission" wording; switching to Medical-Aid Mode requires a claimable profession + valid council registration + practice number.
8. **POPIA IO — specified.** Product provides **Information Officer registration guidance + templates**, explicitly **not** acting as IO or registering on their behalf; legal accountability stays with the practitioner.
9. **Offline degraded-mode + sync — specified** (see journey resolutions).
10. **Deposit economics — scoped.** Deposits **optional, recommended only above a configurable ticket threshold** (~R350 default); below that, **"soft hold + reminder"**; deposits unavailable offline.
11. **Churn — corrected.** Stated as **monthly logo churn**: **launch target <8%/month; 12-month aspiration <4%/month**, tracked **per persona** (cash-only churns higher).
12. **AHPCSA-awareness — specified.** Suite detects **HPCSA vs AHPCSA**, validates per-council registration-number formats, applies the correct retention rules; practice-number/billing fields appear only where applicable.
13. **Patient-side refund — corrected.** "Medical-aid refund tracking" removed; app tracks only **amount outstanding from patient to practitioner** (usually zero in self-submission).

### Resolutions to Review Agent 2
1. **NLU — scoped + fallback ladder:** attempt parse → if low confidence/unrecognised language **send booking link** → if confused twice **human handoff**. No claim of robust multilingual NLU at launch.
2. **Double-booking — soft-lock on offer** (default 10-min TTL hold) for single-diary practitioners; walk-ins entered by the practitioner take an immediate hard lock.
3. **Verification-wait journey — specified.** Booking-link-only + SMS is the defined interim operating mode.
4. **Personal-number migration — specified.** Blocking onboarding warning that API migration **deactivates the normal WhatsApp app** on that number; recommended default is a **separate/dedicated number**.
5. **Template taxonomy — specified.** Utility (confirmation, 24h/2h reminders, deposit/reschedule confirmations, real-debt reminders) vs Marketing (review requests, re-engagement, specials, opt-in required); 24-hour window respected; opt-in at first booking with opt-out honoured.
6. **OTP-failure fallback — specified.** Resend once → switch channel → **continue-without-verification** (booking flagged `unverified`, highlighted to practitioner). Never silently abandoned.
7. **2h-window reschedule/cancel — specified.** Allowed but triggers configured late-change consequence (deposit forfeit or no-show flag); **reschedule-loop cap = 2** (configurable), 3rd attempt requires approval/deposit.
8. **Home-visit module — added.** Client-address capture as POPIA personal info (purpose-bound, encrypted, access-logged, deletable); configurable travel/zone fee; higher default deposit; travel buffer + map link in calendar.
9. **Payment state machine — specified.** `INITIATED → AWAITING_GATEWAY → SETTLED | FAILED | UNKNOWN`; **idempotency key** prevents double-charge; UNKNOWN parked in "verify" state, reconciled against gateway before any receipt; manual "mark as paid (cash/EFT)" distinguished from gateway-settled.
10. **Deposit lifecycle — specified table:** client cancel inside window = forfeit (configurable to credit); outside window = refund/credit; **practitioner cancel = always full refund/credit**; reschedule = deposit carried (no re-charge); no-show = forfeit; attended = **netted** against total.
11. **Intentional client-borne short-pay — disclosed.** Practitioner paid in full at point of care; client self-submits and absorbs any shortfall; consent copy: *"Payment is due in full at your appointment. You may claim from your medical aid; any shortfall is your responsibility."* A **scheme-acceptability checklist** (practice number, valid registration format, ICD-10, date of service, member details, coded line items) maximises acceptance but **explicitly does not guarantee** payment.
12. **Offline-booking collision — specified.** Offline entries get local UUID + timestamp; on reconnect a reconciliation pass detects slot collisions and surfaces a **conflict queue** with one-tap keep/move/cancel; no silent overwrite.
13. **Solo-IO DSAR/breach — specified.** Guided (not legal/auto-filing) **DSAR queue** (log, locate, export, record fulfilment within POPIA timelines) and **breach-notification checklist** (assess, record, notify Regulator + data subjects, template notices, timeline tracker).

**Honest adjustments:** WhatsApp-first → SMS/link-first with WhatsApp upgrade; "live within 24h" = Tier 0 only; NLU best-effort + link fallback; churn <4% = 12-month aspiration (<8% at launch, per-persona); no guarantee of scheme acceptance; NHRPL/claim-status/refund-tracking corrected; deposits only above a ticket threshold and unavailable offline.

---

# PART 8 — FINAL SUMMARY: HOW EACH SYSTEM SOLVES THE SA PAIN POINTS

## Praxis Dental (Dental) — pain point → mechanism
| SA pain point | How Praxis Dental solves it (post-revision) |
|---|---|
| Phone-only booking, no after-hours channel | WhatsApp + web booking with consent captured on first contact; phone/walk-in patients get in-practice consent + SMS/print fallback |
| High no-shows (20–40%) | 48h/24h WhatsApp/SMS reminders + **deposits, cancellation window, reschedule cap, repeat-no-show profiling** (target <12% conditional on levers) |
| No cost clarity; surprise bills | **Tiered eligibility (T1/T2/T3)** with confidence-labelled quotes (range when balance unknown) + estimate acknowledgement + plain-language short-pay explanation flow |
| Claim rejections (ICD-10/pre-auth/benefit) | Pre-submission **validation engine** (plausibility, required-field, scheme rule packs) + **rejection-reason learning**; **administrator-specific pre-auth** with deferral branch; first-pass re-scoped to ≥90%→95% |
| Manual tariff/code lookups; stale tariffs | SADA/SADTC/ICD-10 libraries + version-stamped per-scheme tariff files with **stale-tariff warnings** (licensing handled per-practice, honestly scoped) |
| Co-pay/shortfall collection + debtor chasing | Liability calc + Yoco/SnapScan/card/EFT/PayShap with an **idempotent payment state machine**; debtor ageing + tiered automated reminders + payment links + gap-cover submission packs |
| Paper records / POPIA risk | Digital charting + audit trail + **HPCSA-cited retention** (6yr/minors-to-21/lifetime) + consent register; IO clarified as a legal person with supporting tooling |
| Load shedding kills cloud tools | Offline capture for diary/notes/payments; **claims queued (online-only) with scripted patient messaging**; per-entity conflict resolution + multi-machine reconciliation |
| WhatsApp cost/policy risk | Per-conversation economics surfaced; utility-vs-marketing categorisation; opt-in + template approval + 24h window respected |
| Tools billing-only/enterprise/SA-blind | One product: charting + SA switching + WhatsApp + offline + POPIA, priced per chair; switch access/cost made an explicit gating dependency (not a hidden assumption) |

## Outlet System — pain point → mechanism
| SA pain point | How the Outlet System solves it (post-revision) |
|---|---|
| One person, no admin bandwidth | Tier-0 same-day onboarding (booking link + SMS + payments) — no CIPC/Meta needed; automation of booking, reminders, invoicing, follow-ups |
| WhatsApp ping-pong + double-booking | Booking link + best-effort NLU with link/human fallback; **soft-lock-on-offer** prevents the single-diary double-book race; offline-booking conflict queue |
| High no-shows | 24h/2h reminders + **deposit (above a ticket threshold), cancellation window, no-show flagging, reschedule-loop cap**; honest about low-ticket economics |
| Chasing cash/EFT/refunds; fragmented payments | Unified reconciled ledger across cash/EFT/Yoco/SnapScan/Zapper/PayShap + **idempotent payment state machine**; outstanding tracker (patient-side only — refund-tracking myth removed) |
| Error-prone medical-aid invoicing | **Mode-locked** medical-aid invoices with ICD-10 + practitioner-rate line items + **acceptability checklist** (no NHRPL fiction, no guarantee); **Claimability Matrix** stops false reimbursement promises |
| Cash-only operators forced through medical complexity | Per-practitioner **Cash Mode** with hard guardrails (no ICD-10/tariff/clinical wording) |
| Paper records + POPIA/HPCSA anxiety | Light SOAP records + consent + **HPCSA-vs-AHPCSA-aware** retention; solo-IO **registration guidance + DSAR/breach workflows** |
| Load shedding / patchy connectivity | Offline-viewable calendar + manual offline bookings + reconnect reconciliation; payment "verify" state prevents double-charge |
| WhatsApp cost/approval friction | Tiered channel (SMS/link first, WhatsApp upgrade); **bundled-and-capped messaging** with live credit balance; personal-number migration warning |
| Home-visit practitioners | Dedicated module: POPIA address capture, travel fee, travel buffer, higher default deposit |

## Why these are SA-specific, not generic
Both systems are built around the things that actually break in South Africa: **medical-aid claiming through switching houses** (Healthbridge/MediSwitch/MediKredit) with **SADA + ICD-10** and **per-scheme tariff files** (no NHRPL since 2010); **DENIS/DRC administrator-specific pre-auth**; **gap cover** as a member-submitted pack (no provider API); **WhatsApp-first** patients with real per-conversation costs, opt-in, template and 24-hour-window rules; **load-shedding** offline resilience with queued-claims and idempotent payments; **POPIA** (special personal information, registered Information Officer, breach duty, R10m) and **HPCSA/AHPCSA** retention (6yr / minors-to-21); and SA payment rails (**Yoco, SnapScan, Zapper, PayShap, speedpoint, EFT, cash**). The revisions deliberately replaced every overpromise (universal live benefit balances, free WhatsApp, NHRPL tariffs, automated claim-status, IO-as-feature) with a labelled estimate, a specified failure branch, or an honest roadmap item — which is precisely what makes them deployable in the real SA environment rather than a generic template.

