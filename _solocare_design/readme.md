# SoloCare Design System

**SoloCare** is a care-practice management product designed for the South African context. It comprises two systems that share one warm, human brand and one component foundation:

1. **Dentist Practice Management System** — a desktop-first web app for the front desk and clinicians of a dental practice.
2. **Individual Practitioner Outlet Management System** — a mobile-first system for a single owner-operator service business (physio, wellness, beauty, allied health), plus a no-download customer booking page.

Both are built for how care actually runs here: walk-ins and bookings side by side, **WhatsApp** as the default channel, a **cash / card / EFT / SnapScan / medical-aid** payment mix, **POPIA** consent, and **load-shedding** as a daily fact of life.

> **Provenance.** This system was created from scratch. The attached source repository
> [`theChazz/DentistAndIndividualPractice`](https://github.com/theChazz/DentistAndIndividualPractice)
> was **empty** (no commits) at build time, so there were no existing brand assets, colours,
> fonts or UI code to derive from. "SoloCare" is an original brand. If real brand assets exist,
> drop them in and re-derive `tokens/` + `assets/` — the structure is ready for it.

The research and screen-design plan behind the two systems lives in **[`research/index.html`](research/index.html)** — a browsable dossier covering SA context, per-screen specs, customer & business journeys, two review rounds, and the revisions that followed.

---

## Content fundamentals — how SoloCare writes

The voice is **warm, plain and reassuring** — a friendly receptionist, not a clinical manual. Many users are anxious, in a hurry, or price-sensitive, so copy lowers the temperature.

- **Voice & person.** Talk to the user as **"you"**; the product is invisible ("we'll send the reminder", not "the system dispatches a notification"). Staff-facing copy is brisk and practical.
- **Plain SA English.** Short sentences. No jargon. Local money is always Rand: **`R 1 240.00`** (space as thousands separator, "R" prefix). Times are 24-hour (`09:30`, `18:00`). Dates: `16 Jun 2026`.
- **Casing.** Sentence case **everywhere** — buttons, headings, labels, menus ("Take payment", "New appointment", not "Take Payment"). Eyebrows/section kickers may be UPPERCASE with wide tracking.
- **Reassurance over instruction.** Confirmations say what happened and what's next: *"You're booked for Thu 14 March, 11:00 with Dr Reddy. We'll send a reminder the day before. 🦷"*
- **Money is always clear.** Never hide cost. Show price up front, the medical-aid-covered vs you-pay split before the visit, and a receipt after.
- **Buttons are verbs.** "Book appointment", "Take payment", "Send receipt on WhatsApp", "Add walk-in", "Find next available".
- **Empty states are kind & active.** *"No appointments yet today — walk-ins will appear here as reception checks them in."* + a clear action.
- **Emoji.** Sparingly, and only in **WhatsApp-style messages** to customers (👋 🦷 😊). Never in admin chrome, dashboards, reports or buttons.
- **Examples to copy.** Names reflect SA: Thandi Mokoena, Sipho Dlamini, Dr Reddy, Nomvula Sithole, Anneke. Schemes: Discovery Health, Bonitas. Channels: WhatsApp, SnapScan, EFT.

---

## Visual foundations

The look is **warm & human**: terracotta and sage on warm sand neutrals, soft generous corners, gentle warm-tinted shadows. It should feel friendly and trustworthy, never cold or corporate.

- **Colour.** Primary is **Clay** (terracotta `--clay-500 #D9583B`); accent is **Sage** (`--sage-500 #2F8170`) for health/trust/confirmations. Neutrals are **Sand** — warm off-whites and warm greys, never blue-grey. App background is a cream `--sand-50`; cards are pure white. Status colours: green success, amber warning (also load-shedding), crimson danger, blue info. Domain accents per payment method + a dedicated WhatsApp green. Use semantic aliases (`--brand`, `--surface-card`, `--text-body`, `--success`…), not raw scale steps, in product code.
- **Type.** Display/headings: **Bricolage Grotesque** (warm, characterful, 600–800, tight tracking). Body & UI: **Hanken Grotesk** (clean humanist, base 15px / 1.45). Numbers, money, invoice IDs, times: **DM Mono** with tabular figures. Headings use `text-wrap: balance`; body uses `text-wrap: pretty`.
- **Spacing & layout.** 4px base scale (`--space-*`). Desktop admin = 256px sidebar + 64px topbar; customer = ≤420px mobile with 64px bottom tab bar. Touch targets ≥ 44px everywhere (load-shedding = one-handed use).
- **Corners.** Soft and generous: inputs/buttons `--radius-md (10)`, cards `--radius-lg (14)`, sheets/large surfaces `--radius-xl (20)`, pills full-round. Nothing sharp-cornered.
- **Cards.** White surface, 1px `--border-subtle`, `--radius-lg`, soft `--shadow-sm` at rest. Interactive cards lift 2px and deepen to `--shadow-md` on hover. No coloured left-border accents.
- **Shadows.** Warm-tinted (brown base `28 22 14`), low alpha, soft — never grey or blue. Five steps xs→xl plus focus rings (clay for primary, sage for accent inputs).
- **Backgrounds.** Flat warm fills. The only gradient is the customer booking page hero (clay 500→600) — used deliberately, not as decoration. No noise, no textures, no patterns.
- **Borders.** 1px hairlines in sand-200/300 separate rows and panels. Dashed clay/sand borders mark "available" / "add" affordances (diary slots, add-walk-in).
- **Motion.** Quiet and quick. `--dur-fast 120ms` for hovers/toggles, `--dur-base 200ms` for cards/switches; easing `--ease-soft`/`--ease-out`. Buttons nudge up 1px on hover; switches slide. No bounces, no infinite loops, no decorative animation.
- **Hover / press.** Hover = darker fill (primary → `--brand-hover`) or a warm `--surface-hover` wash; primary/accent buttons also lift 1px. Disabled = 55% opacity. Focus = soft coloured ring (`--shadow-focus`).
- **Imagery vibe.** Warm and human — natural light, real practitioners and customers, South African settings. No cold clinical stock, no blue-tinted corporate imagery. (Imagery is supplied by the user; use `<image-slot>` placeholders.)
- **Transparency/blur.** Minimal — translucent white only on the booking-page hero chips. No glassmorphism in admin.

---

## Iconography

- **System:** **Lucide**-style — 24×24, 2px stroke, round caps/joins, friendly geometry. They match the warm, approachable tone (soft, not sharp or thin).
- **In the kits:** a hand-transcribed Lucide subset ships as `ui_kits/_shared/icons.jsx` (`<Icon name="calendar" size={20} />`). In production, swap for the official Lucide package/CDN — same names, same look. The `tooth` glyph is a custom SoloCare addition in the same style.
- **Brand mark:** `assets/logo-mark.svg` (clay rounded-square with a cream tooth + sage smile) and the `logo-wordmark.svg` / `-inverse.svg` lockups. These are original brand assets, not icons.
- **No emoji as UI icons.** Emoji appear only inside WhatsApp message bubbles. No unicode dingbats as functional icons.
- **Payment & status** are communicated by the `PaymentTag` and `StatusPill` components (colour + label), not by bespoke icons.

> **Substitution flags (please confirm / replace):**
> - **Fonts** (Bricolage Grotesque, Hanken Grotesk, DM Mono) are Google-Fonts-hosted via `tokens/fonts.css`. There was no original brand font. If you want self-hosted binaries or a different pairing, send the files and I'll swap the `@font-face`/`@import`.
> - **Icons** are a Lucide subset, not an official brand icon set (none existed). Confirm Lucide or point me at the intended set.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this); `@import`s all tokens.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `elevation.css`, `base.css`.
- `assets/` — `logo-mark.svg`, `logo-wordmark.svg`, `logo-wordmark-inverse.svg`.
- `research/index.html` — SA research & full screen-design plan (the UX dossier).
- `readme.md` (this file) · `SKILL.md` (Agent-Skill wrapper).

**Foundation cards** (`guidelines/*.card.html`) — Type (4), Colors (5), Spacing (3), Brand (1). Rendered in the Design System tab.

**Components** (`components/<group>/`, exported on `window.SoloCareDesignSystem_*`)
- `core/` — Button, IconButton, Badge, Avatar, Card, StatCard
- `forms/` — Input, Select, Checkbox, Switch
- `feedback/` — Alert, EmptyState
- `navigation/` — Tabs, NavItem
- `domain/` — StatusPill (appointment/queue states), PaymentTag (SA payment mix)

**UI kits** (`ui_kits/`)
- `dentist/` — Dentist Practice Management (Dashboard, Diary, Patient record, Payment & claim, Messages/WhatsApp, Reports). Entry: `dentist/index.html`.
- `practitioner/` — Individual Practitioner Outlet (owner mobile app + customer booking page). Entry: `practitioner/index.html`.
- `_shared/icons.jsx` — shared icon set.

Both kits load the compiled `_ds_bundle.js` and compose the components above. The bundle, `_ds_manifest.json` and adherence config are generated automatically — don't edit them by hand.

> Want to build better SoloCare designs? Explore the (currently empty) source repo
> [`theChazz/DentistAndIndividualPractice`](https://github.com/theChazz/DentistAndIndividualPractice)
> for any future product code, and read `research/index.html` for the screen-by-screen intent.
