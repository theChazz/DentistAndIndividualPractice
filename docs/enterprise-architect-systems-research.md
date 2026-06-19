# Healthcare Software Systems — Enterprise Architecture Research

**Author perspective:** Senior Enterprise Architect
**Date:** 2026-06-10
**Scope:** Subsystems, modules, user personas, and user journeys for five healthcare systems:

1. Pharmacy Management System (PMS)
2. Hospital ERP
3. Hospital Management System (HMS)
4. Dentist Management System (DMS)
5. Emergency Department Information System (EDIS)

---

## Table of Contents

- [How to Read This Document](#how-to-read-this-document)
- [1. Pharmacy Management System (PMS)](#1-pharmacy-management-system-pms)
- [2. Hospital ERP](#2-hospital-erp)
- [3. Hospital Management System (HMS)](#3-hospital-management-system-hms)
- [4. Dentist Management System (DMS)](#4-dentist-management-system-dms)
- [5. Emergency Department Information System (EDIS)](#5-emergency-department-information-system-edis)
- [6. Cross-System Architecture View](#6-cross-system-architecture-view)
- [7. Sources](#7-sources)

---

## How to Read This Document

For each system I document three layers:

- **Subsystems** — the major architectural building blocks (bounded contexts / deployable domains). These are candidates for services or major packages in your architecture.
- **Modules** — the functional units inside each subsystem that users actually interact with (screens, workflows, reports).
- **User journeys** — who the actors are and how each persona moves through the system end-to-end. These should drive your use cases, permissions model, and API design.

A recurring architectural theme across all five systems: **a patient/customer master record at the center, a clinical or operational workflow engine around it, and a revenue/financial layer that closes every encounter.** Get the identity, workflow-state, and billing boundaries right and everything else composes cleanly.

---

## 1. Pharmacy Management System (PMS)

### 1.1 Overview

A PMS manages the full lifecycle of a prescription — from intake (e-prescription, paper, fax, phone) through clinical and insurance verification, dispensing, point of sale, and patient counseling — plus the inventory and regulatory machinery behind it. Two deployment flavors exist and your design should decide early which (or both) you target:

- **Retail/community pharmacy** — prescription queue, POS, insurance adjudication, customer-facing refills.
- **Hospital (inpatient) pharmacy** — integrates with CPOE/EHR, unit-dose dispensing, automated dispensing cabinets (ADC), eMAR/BCMA on the wards.

### 1.2 Subsystems

| Subsystem | Responsibility |
|---|---|
| **Prescription Processing** | Intake, data entry, queue management, clinical review (DUR), label generation |
| **e-Prescribing Gateway** | Secure receipt/transmission of e-Rx between prescribers, pharmacy, and payers (e.g., NCPDP SCRIPT / Surescripts-style networks); fill, renewal, change, cancel transactions |
| **Inventory & Supply Chain** | Stock control, reorder automation, barcode/NDC tracking, expiry and lot/batch tracking, supplier/purchase orders, multi-store transfer |
| **Patient Profile / Medication Record** | Demographics, allergies, medication history, insurance plans, consent, document management (EHR/EMR notes, scanned faxes, audit trail) |
| **Clinical Decision Support (DUR engine)** | Drug–drug interactions, duplications, contraindications, allergy alerts, dose checking |
| **Billing & Claims Adjudication** | Real-time electronic claims to insurers/PBMs (NCPDP Telecom), copay calculation, rejections/resubmission, cash sales |
| **Point of Sale (POS)** | Counter checkout, payment processing, OTC/retail sales, inventory sync, signature capture |
| **Compliance & Controlled Substances** | Schedule drug logs, prescription monitoring program (PDMP) reporting, regulator audit reports |
| **Reporting & Analytics** | Sales, margins, dispensing volumes, inventory turns, pharmacist workload |
| **Administration & Security** | Users, roles (pharmacist vs. technician privileges), store configuration, audit logging |
| *(Hospital flavor)* **Ward Integration** | CPOE order intake, unit-dose cart fill, ADC replenishment, eMAR/BCMA feed |

### 1.3 Modules

- **Prescription intake & data entry** (e-Rx queue, OCR for paper scripts, fax intake)
- **Prescription workflow queue** (statuses: received → entered → verified → filled → checked → ready → picked up)
- **Pharmacist verification workstation** (clinical check + final product check, image of drug/label)
- **Drug Utilization Review (DUR) alerts**
- **Label & leaflet printing** (barcode, auxiliary warnings, patient information leaflets)
- **Refill & renewal management** (auto-refill programs, prescriber renewal requests)
- **Inventory management** (perpetual stock, cycle counts, expiry reports, returns to vendor)
- **Purchasing/replenishment** (reorder points, wholesaler EDI ordering, receiving)
- **Insurance & claims** (eligibility, real-time adjudication, prior authorization tracking, reconciliation)
- **POS / cash register** (barcode scan, payments, FSA/HSA handling, receipts)
- **Patient communication** (SMS/app notifications: "ready for pickup", refill reminders)
- **Patient counseling documentation**
- **Compounding module** (formulas, ingredient lot tracking) — optional
- **Multi-store / central-fill management** — optional
- **Controlled-substance register & PDMP reporting**
- **Reports & dashboards** (sales, third-party reconciliation, pharmacist interventions)
- **User & role administration, audit trail**

### 1.4 User Personas

| Persona | Goals in the system |
|---|---|
| **Pharmacist** | Clinical verification, final check, counseling, interventions, controlled-drug sign-off |
| **Pharmacy Technician** | Data entry, filling, inventory tasks, claim submission |
| **Cashier / Front-of-store staff** | POS checkout, pickup verification |
| **Pharmacy Manager / Owner** | Purchasing, pricing, staffing, financial and compliance reports |
| **Prescriber (external)** | Sends e-Rx, responds to renewal/change requests |
| **Patient / Customer** | Requests refills, receives notifications, picks up, pays |
| **Insurer / PBM (system actor)** | Adjudicates claims in real time |
| **Regulator / Auditor** | Reviews controlled-substance and dispensing records |
| *(Hospital)* **Ward Nurse** | Receives unit doses, administers via eMAR/BCMA |

### 1.5 User Journeys

**Journey A — New prescription (retail, happy path):**
1. Prescriber transmits e-Rx → lands in the **intake queue** (or technician scans/OCRs a paper script).
2. **Technician** enters/validates patient, drug, sig, quantity; system links to the patient profile or creates one.
3. **DUR engine** runs automatically — interactions, allergies, duplicate therapy. Hard stops route to the pharmacist.
4. System submits the **insurance claim** in real time; adjudication returns copay or a rejection (refill-too-soon, prior auth needed) which the technician works.
5. Fill station: technician scans the stock bottle **barcode (NDC match)**, counts/pours, prints label.
6. **Pharmacist verification**: clinical review + visual product check; signs off electronically.
7. Script moves to **"ready"** — patient gets an SMS. Inventory decrements; controlled drugs append to the register.
8. **Pickup at POS**: identity check, signature, payment of copay, offer of counseling; pharmacist documents counseling if given.
9. Unclaimed scripts auto-return to stock after N days; claim is reversed.

**Journey B — Refill request:** Patient requests via app/IVR → system checks remaining refills → if zero, generates an electronic **renewal request** to the prescriber → on approval, enters the normal fill workflow.

**Journey C — Pharmacy manager:** Reviews dashboard (queue aging, rejected claims, inventory alerts) → approves wholesaler purchase order generated from reorder points → receives stock (scan-in, lot/expiry capture) → runs month-end third-party reconciliation and controlled-substance audit.

**Journey D — Hospital inpatient flow:** Physician enters order in CPOE → pharmacist verifies in PMS → unit-dose fill or ADC replenishment → nurse scans patient wristband + drug barcode (BCMA) → administration recorded in eMAR → PMS decrements ward stock and feeds the patient's bill.

---

## 2. Hospital ERP

### 2.1 Overview

The Hospital ERP is the **business backbone** of the hospital: finance, supply chain, human capital, and assets. It deliberately does *not* own clinical data — it integrates with the HMS/EHR for patient-driven demand (billing feeds, consumption of supplies, staffing demand). Commonly cited core healthcare-ERP domains: **Financials, Supply Chain, Procurement, Inventory, Human Resources, Asset Management, Analytics/BI**, plus integration touchpoints to patient/clinical systems.

### 2.2 Subsystems

| Subsystem | Responsibility |
|---|---|
| **Financial Management** | General ledger, AP/AR, budgeting, cost accounting (cost-per-department / cost-per-case), fixed assets accounting, financial reporting & consolidation |
| **Revenue Cycle Interface** | Receives charge/billing feeds from HMS; claims, payer contract management, collections (sometimes lives in HMS — define the boundary explicitly) |
| **Supply Chain Management (SCM)** | Procurement (requisition → PO → receipt → invoice match), vendor management, contracts, inventory/warehouse management, par-level replenishment to wards |
| **Human Capital Management (HCM)** | HR master data, recruitment/onboarding, payroll, leave/attendance, **credential & license tracking**, training, performance |
| **Workforce Scheduling** | Shift rostering, on-call management, agency staff, overtime rules |
| **Asset & Facilities Management** | Medical equipment registry, preventive maintenance (CMMS), calibration, biomedical engineering work orders, facilities/utilities |
| **Project & Capital Planning** | Capital expenditure projects, construction/renovation tracking |
| **Analytics / Business Intelligence** | Cross-domain dashboards, budget vs. actual, supply utilization, labor cost analytics |
| **Master Data & Integration Hub** | Item master, vendor master, chart of accounts, employee master; interfaces to HMS, PMS, lab, payroll banks, tax authorities |
| **Governance, Risk & Compliance** | Approval workflows, segregation of duties, audit trails, policy compliance |

### 2.3 Modules

- **General Ledger & financial close**
- **Accounts Payable** (3-way match, payment runs)
- **Accounts Receivable & cash application**
- **Budgeting & forecasting** (department budgets, budget checks on requisitions)
- **Cost accounting** (service-line and per-case costing)
- **Purchase requisitions & approval workflow** (role/budget-based routing)
- **Purchase orders & vendor portal**
- **Goods receipt & invoice matching**
- **Inventory & warehouse** (central stores, ward sub-stores, consignment stock, lot/expiry for medical supplies)
- **Vendor & contract management** (rate contracts, GPO pricing)
- **HR core & employee self-service**
- **Payroll** (statutory deductions, integration to GL)
- **Time & attendance, shift scheduling**
- **Credentialing & license expiry alerts** (clinician-specific HR need)
- **Recruitment & onboarding**
- **Fixed assets & depreciation**
- **Equipment maintenance (CMMS)** — work orders, PM schedules, downtime tracking
- **BI dashboards & statutory reporting**
- **Workflow/approval engine, audit, role-based access**

### 2.4 User Personas

| Persona | Goals in the system |
|---|---|
| **CFO / Finance Director** | Close the books, margin and cash visibility, budget control |
| **Accountant / AP & AR clerks** | Invoices, payments, reconciliation |
| **Procurement Officer / Purchasing Agent** | Convert requisitions to POs, vendor negotiation, contract compliance |
| **Department Head (e.g., Lab, OT, Nursing)** | Raise requisitions, manage department budget, approve team timesheets |
| **Storekeeper / Warehouse staff** | Receive goods, issue stock to wards, cycle counts |
| **HR Manager / Payroll Officer** | Hire-to-retire processes, payroll runs, credential compliance |
| **Nurse Manager / Roster Coordinator** | Build shift rosters, fill gaps, control overtime |
| **Biomedical Engineer** | Maintain equipment register, execute PM work orders |
| **Hospital Administrator / CEO** | Cross-domain KPIs, capital project status |
| **Auditor** | Trace transactions, verify approvals and segregation of duties |

### 2.5 User Journeys

**Journey A — Procure-to-Pay (the canonical ERP journey):**
1. A ward nurse manager notices low par stock (or the system auto-detects it) → **requisition** created with item, quantity, urgency.
2. Workflow engine routes for approval: department head (budget check) → procurement review; high-value items escalate to finance/CFO.
3. **Procurement officer** converts the approved requisition to a **purchase order** against the contracted vendor and price; PO transmitted electronically.
4. **Storekeeper** receives the delivery, scans items, records lot/expiry; discrepancies trigger vendor disputes.
5. **AP clerk** performs 3-way match (PO ↔ receipt ↔ invoice) → payment run → GL postings happen automatically throughout.
6. CFO sees spend vs. budget on the dashboard; auditor can replay the full approval trail.

**Journey B — Hire-to-Retire:**
Recruiter posts vacancy → candidate hired → HR onboards (employee master, credentials/licenses captured with expiry dates) → roster coordinator schedules shifts → attendance feeds payroll → payroll posts to GL → annual appraisal → offboarding revokes access and settles dues. The system proactively alerts when a clinician's license nears expiry (a compliance-critical hospital twist).

**Journey C — Equipment lifecycle:** Capital request approved in budgeting → asset purchased via P2P → tagged in asset register → preventive-maintenance schedule auto-generates work orders for biomedical engineering → breakdown reported from a ward creates a corrective work order → depreciation runs monthly → end-of-life disposal with approval.

**Journey D — Monthly close (CFO):** Sub-ledgers (AP, AR, payroll, assets, inventory) close → accruals and allocations (cost-center allocation of utilities, overheads to clinical departments) → financial statements → service-line profitability review with department heads.

---

## 3. Hospital Management System (HMS)

### 3.1 Overview

The HMS is the **clinical-operational core** of the hospital: it owns the patient master, the encounter (outpatient visit or inpatient stay), clinical documentation (EMR), orders and results, and patient billing. Industry module lists consistently converge on: **OPD, IPD, EMR, Pharmacy, Laboratory (LIS), Radiology (RIS/PACS), Billing, Operating Theatre, Nursing, Medical Records (MRD), Blood Bank, Patient Portal, and Analytics** — with one patient ID linking every visit and admission into a single longitudinal profile.

### 3.2 Subsystems

| Subsystem | Responsibility |
|---|---|
| **Patient Master / Registration (MPI)** | Unique patient ID (UHID), demographics, insurance, merge/duplicate handling |
| **Appointment & Scheduling** | Doctor schedules, slots, queues/tokens, reminders |
| **Outpatient (OPD)** | Visit workflow: registration → consult → orders → prescription → billing |
| **Inpatient (IPD/ADT)** | Admission–Discharge–Transfer, bed/ward management, care plans, discharge summary |
| **EMR / Clinical Documentation** | Notes, diagnoses (ICD coding), vitals, allergies, problem lists, e-prescriptions, order entry (CPOE) |
| **Nursing Subsystem** | Nursing station worklists, vitals charting, medication administration (eMAR), care notes, handover |
| **Laboratory Information System (LIS)** | Test orders, sample tracking/barcoding, analyzer interfaces, results validation & reporting |
| **Radiology (RIS) + PACS** | Imaging orders, scheduling, reporting; PACS for image storage/viewing |
| **Pharmacy (in-hospital)** | Drug dispensing to OPD patients and wards, stock (often a slimmer embedded version of the PMS, or an integration to it) |
| **Operating Theatre (OT)** | OT scheduling, pre-op checklists, surgical team and consumables recording, anesthesia notes |
| **Emergency interface** | Either an embedded ED module or integration with a dedicated EDIS (your system #5) |
| **Billing & Revenue Cycle** | Service charge capture from every module, package/insurance/TPA handling, deposits, final bill, claims |
| **Medical Records Department (MRD)** | Chart completion, coding, record requests, retention |
| **Blood Bank** | Donor management, cross-match, issue tracking |
| **Dietary / Housekeeping / Laundry** | Patient meal orders, bed turnover, support services |
| **Patient Portal & Engagement** | Online booking, reports download, payments, teleconsultation |
| **Analytics & Compliance** | Operational/clinical KPIs, accreditation (e.g., NABH/JCI) reporting, registries |
| **Administration & Security** | Roles per department, consent, audit, interoperability (HL7/FHIR) |

### 3.3 Modules

- Patient registration & UHID management
- Appointment booking (walk-in, online, call center) & queue/token display
- Doctor consultation desk (EMR note, diagnosis coding, e-prescription, order entry)
- OPD billing/cashier
- ADT: admission requests, bed board, transfers, discharge processing
- Bed & ward management (occupancy, room classes, housekeeping status)
- Nursing station: task lists, vitals, intake/output, eMAR, shift handover
- CPOE: lab, radiology, procedure, diet, and medication orders
- LIS: order-to-result workflow, QC, results sign-off, critical value alerts
- RIS/PACS: modality worklist, radiologist reporting, image viewer
- OT scheduling & surgical documentation
- Pharmacy dispensing & ward indents
- Blood bank requests & issue
- IPD billing: interim bills, deposits/advances, insurance pre-authorization, final settlement
- Discharge summary generation & medical records coding
- Patient portal / mobile app (booking, reports, bills, telehealth)
- Referral & camp management; ambulance management (optional)
- MIS dashboards, accreditation & statutory reports
- User/role/department administration, audit log

### 3.4 User Personas

| Persona | Goals in the system |
|---|---|
| **Patient** | Book, consult, get tests/medicines, view records, pay |
| **Front-desk / Registration clerk** | Register patients, book appointments, manage queues |
| **Doctor / Consultant** | See worklist, document, order, prescribe, review results, discharge |
| **Nurse** | Execute care plans, chart vitals, administer meds, handover |
| **Lab Technician / Pathologist** | Process samples, validate and release results |
| **Radiology Technician / Radiologist** | Perform studies, report images |
| **Pharmacist** | Dispense against prescriptions/indents |
| **OT Coordinator / Surgeon / Anesthetist** | Schedule and document surgeries |
| **Billing clerk / Insurance (TPA) desk** | Capture charges, pre-auth, final bills, claims |
| **MRD / Coder** | Complete and code charts |
| **Hospital Administrator** | Occupancy, throughput, revenue dashboards |

### 3.5 User Journeys

**Journey A — Outpatient (OPD) visit:**
1. Patient books online or walks in → **registration** creates/retrieves UHID → consultation fee billed → token issued.
2. Patient appears on the **doctor's queue**; nurse may capture vitals first.
3. **Doctor** opens the EMR: history, examination, diagnosis (ICD), orders labs/imaging, writes e-prescription, advises follow-up.
4. Patient pays for **lab/radiology** at billing → sample collected (barcoded) → results validated and published to EMR and patient portal; critical values alert the doctor.
5. Patient collects medicines at **pharmacy** (prescription auto-available), pays, leaves. Follow-up reminder is scheduled.

**Journey B — Inpatient (IPD) stay:**
1. Admission ordered from OPD/ED → **ADT** assigns bed per availability and room class; deposit/insurance **pre-authorization** captured.
2. **Treating doctor** creates the care plan and orders; **nurses** execute — vitals, eMAR medication rounds, nursing notes — every chargeable event flows to the interim bill.
3. If surgery: OT scheduling → pre-op checklist → procedure documented → consumables and implants charged.
4. Daily doctor rounds update orders; transfers (e.g., ward → ICU) recorded via ADT.
5. **Discharge**: doctor writes discharge summary → pharmacy returns/final meds → billing assembles final bill → insurance settlement / patient payment → bed released to housekeeping → MRD codes and archives the chart.

**Journey C — Administrator:** Morning dashboard — bed occupancy, ED load, OT utilization, revenue vs. target, pending discharges blocking beds — drills into bottlenecks and reallocates resources.

---

## 4. Dentist Management System (DMS)

### 4.1 Overview

A DMS (dental practice management system) is an ambulatory clinic system specialized for dentistry: **graphical tooth/perio charting, imaging integration (X-ray/intraoral camera/CBCT), multi-visit treatment plans, dental insurance claims (ADA/CDT coding), and an aggressive recall/recare engine.** Scope decision: single practice vs. multi-location group (DSO) — the latter adds central scheduling, consolidated reporting, and provider credentialing across sites.

### 4.2 Subsystems

| Subsystem | Responsibility |
|---|---|
| **Patient Management** | Demographics, medical/dental history, alerts (allergies, premedication), family/household linking, documents & consents |
| **Scheduling & Front Office** | Multi-chair/multi-provider calendar, online booking, confirmations/reminders, waitlist, check-in (kiosk/QR) |
| **Clinical Charting** | Graphical odontogram (tooth chart), existing/planned/completed work, periodontal charting (probing depths, bleeding, furcation, gingival margins), clinical notes with templates, voice-driven perio entry |
| **Imaging** | Acquisition/integration of intraoral X-rays, panoramic, CBCT, intraoral camera; storage in patient record; AI-assisted diagnostics (optional) |
| **Treatment Planning & Case Presentation** | Multi-phase plans, CDT/ADA-coded procedures, cost estimates with insurance breakdown, patient acceptance/e-signature |
| **Billing, Insurance & Claims** | Eligibility verification, e-claims with attachments (X-rays, narratives), EOB posting, patient ledgers, payment plans/financing |
| **Recall / Recare Engine** | Hygiene recall scheduling, overdue-patient identification, multi-channel outreach campaigns |
| **Patient Communication & Engagement** | Two-way SMS/email, forms before visit, reviews/marketing, patient portal |
| **Lab Case Management** | Crown/denture lab orders, case tracking, due-date alerts |
| **Inventory & Sterilization** | Clinical supplies, sterilization cycle logging/traceability (compliance) |
| **Reporting & Analytics** | Production/collection, provider productivity, case acceptance rate, hygiene reappointment rate |
| **Administration** | Users/roles, fee schedules, payer contracts, multi-location management, audit |

### 4.3 Modules

- Patient registration & online intake forms
- Appointment book (color-coded by provider/operatory), reminders & confirmations
- Self check-in kiosk / QR check-in
- Odontogram (restorative charting) with CDT procedure codes
- Periodontal chart (6-point probing, comparisons over time)
- Clinical notes & templates, prescriptions (incl. e-prescribing)
- Imaging bridge & viewer (X-ray, CBCT, camera)
- Treatment plan builder & case presentation (options, phasing, financials)
- Informed consent & e-signature
- Insurance eligibility, pre-determinations, e-claims & attachments, claim tracking
- Patient ledger, statements, payment processing, financing/payment plans
- Recall/recare campaign manager
- Lab case tracking
- Sterilization & compliance log
- Inventory management
- Referral management (to/from specialists: ortho, oral surgery, perio)
- Dashboards: production, collections, schedule utilization, accounts receivable aging
- Multi-location admin, user roles, audit

### 4.4 User Personas

| Persona | Goals in the system |
|---|---|
| **Patient** | Book online, fill forms ahead, understand treatment cost, pay, get reminders |
| **Front Desk / Receptionist** | Schedule, confirm, check in/out, collect payments |
| **Dental Assistant** | Room prep, capture X-rays, chart under dentist direction, sterilization logs |
| **Dental Hygienist** | Perio charting, prophylaxis documentation, recall scheduling |
| **Dentist / Specialist** | Examine, diagnose, chart, plan treatment, perform and document procedures |
| **Treatment Coordinator** | Present plans, financial arrangements, drive case acceptance |
| **Office Manager** | Claims follow-up, AR, payroll-adjacent reports, KPIs |
| **Insurance Payer (system actor)** | Eligibility, pre-determination, claim adjudication |
| **Dental Lab (external)** | Receives cases, returns prosthetics |

### 4.5 User Journeys

**Journey A — New patient, exam to completed treatment:**
1. Patient finds the practice online → **books a slot** → receives digital intake forms (medical history, insurance) completed before arrival; system verifies **insurance eligibility** automatically.
2. Arrival: QR/kiosk **check-in**; front desk validates ID/insurance.
3. **Assistant** seats the patient, captures X-rays/photos — images attach to the chart automatically.
4. **Dentist** examines: charts existing conditions and findings on the odontogram; hygienist records a baseline perio chart.
5. Dentist builds a **treatment plan** (e.g., 2 fillings, 1 crown, perio maintenance), phased across visits, CDT-coded.
6. **Treatment coordinator** presents the plan with insurance estimate and patient portion; patient signs acceptance; follow-up visits scheduled.
7. Each treatment visit: procedure performed → chart updated planned→completed → claim generated with X-ray attachments → patient pays their portion at checkout.
8. **EOB** posts when the payer pays; discrepancies go to the office manager's worklist.
9. Patient enters the **recall engine** — 6-month hygiene recall with automated multi-channel reminders.

**Journey B — Hygiene recall visit:** Recall engine flags the patient due → automated SMS sequence → patient books → hygienist performs cleaning + updated perio chart → dentist does periodic exam, flags new findings → new treatment plan if needed → re-appointed before leaving (key practice KPI).

**Journey C — Crown with lab case:** Prep appointment documented → digital/physical impression → **lab case** created with due date → tracking until the lab returns the crown → patient recalled for seat appointment → case closed; claim includes lab narrative.

**Journey D — Office manager (daily/monthly):** Morning huddle dashboard (today's production, unconfirmed appointments, unscheduled treatment) → works claim rejections and AR aging → month-end production/collection and case-acceptance reports per provider.

---

## 5. Emergency Department Information System (EDIS)

### 5.1 Overview

The EDIS is a high-acuity, real-time clinical workflow system for the ED. Its defining artifacts are the **triage module** (acuity scoring, e.g., ESI 1–5) and the **real-time, color-coded patient tracking board** showing every patient's location, status, assigned staff, and pending items at a glance. Typical EDIS capability sets include **patient tracking, triage, CPOE, nurse charting, physician documentation, results review, disposition/discharge, and an administration toolkit** — tightly interfaced with registration (ADT), LIS/RIS, pharmacy, and the longitudinal EMR. Time-stamped state transitions (door-to-doctor, door-to-disposition, length of stay) are first-class data because ED operations and regulatory reporting depend on them.

### 5.2 Subsystems

| Subsystem | Responsibility |
|---|---|
| **Arrival & Quick Registration** | Rapid patient identification at door or bedside (full registration can complete later — "treat first, register in parallel") |
| **Triage** | Chief complaint capture (coded), vitals, allergy/med history, acuity scoring (ESI/CTAS/MTS), age-dependent vital-sign alerts, risk flags (stroke, ACS, sepsis, domestic violence) |
| **Patient Tracking / Whiteboard** | Real-time board: location (waiting room, bay, imaging), status, assigned doctor/nurse, timers, pending orders/results, color-coded acuity |
| **Bed/Room & Resource Management** | ED bay assignment, fast-track vs. main ED streaming, isolation flags |
| **CPOE & Order Sets** | Complaint-driven order sets (chest pain, trauma), labs, imaging, medications, with decision support |
| **Clinical Documentation** | Physician notes (templates per complaint), nurse charting (assessments, interventions, serial vitals), procedure and sedation records, scribes |
| **Medication Management** | ED med administration, eMAR/BCMA, medication reconciliation against home meds |
| **Results Management** | Lab/imaging results inbox, critical value alerts, result-pending tracking on the board |
| **Disposition Management** | Discharge (instructions, prescriptions, follow-up), admit (bed request to HMS/ADT), transfer (EMTALA documentation), observation status, AMA/LWBS tracking |
| **Pre-hospital / EMS Interface** | Ambulance pre-arrival notifications, handover documentation (optional but high value) |
| **Charge Capture & Coding Feed** | E/M level support, procedure charges to the billing system |
| **Reporting & Operational Analytics** | Throughput metrics (door-to-doctor, LOS, LWBS rate), volume forecasting, regulatory/quality registries |
| **Administration Toolkit** | Board configuration, order-set authoring, role management, audit |
| **Integration Layer** | ADT/registration, LIS, RIS/PACS, pharmacy, EMR, tracking-board feeds (HL7/FHIR) |

### 5.3 Modules

- Quick-registration / patient lookup (with later full registration merge)
- Triage workstation (vitals, coded chief complaint, acuity calculator, alerts)
- Tracking board (configurable views: full ED, fast-track, charge-nurse view)
- Room/bay assignment & patient location updates
- Physician worklist ("patients to be seen", ranked by acuity and wait time)
- CPOE with ED order sets and clinical decision support
- Nurse task list & charting (interventions, reassessments, I&O)
- eMAR / barcode medication administration
- Results review & critical alerts
- Procedure/sedation documentation
- Clinical pathways (stroke, STEMI, sepsis timers/checklists)
- Disposition module: discharge instructions & e-prescriptions; admission request; transfer documentation
- Medication reconciliation
- Patient/family communication (waiting room status, callbacks)
- Charge capture & coding worksheet
- Operational dashboards & regulatory reports (door-to-doctor, LOS, LWBS, 72-hour returns)
- Downtime mode (paper fallback / read-only board) — EDs cannot stop when the network does
- Admin toolkit, role-based access, audit

### 5.4 User Personas

| Persona | Goals in the system |
|---|---|
| **Patient** | Be seen quickly; understand wait and next steps |
| **Triage Nurse** | Rapid, defensible acuity assignment; flag high-risk presentations |
| **Registration Clerk** | Complete identity/insurance capture without delaying care |
| **ED Physician / NP/PA** | Pick up patients, order, document, decide disposition fast |
| **ED Nurse** | Execute orders, chart, medicate, reassess, discharge logistics |
| **Charge Nurse / Flow Coordinator** | Manage the board: beds, staffing, surge, boarding patients |
| **Paramedic / EMS (external)** | Pre-arrival notification and handover |
| **Consultant / Specialist** | Respond to ED consults, review the ED chart |
| **Inpatient Bed Manager (HMS actor)** | Receive admission requests, assign inpatient beds |
| **ED Director / Quality Manager** | Throughput KPIs, quality registries, staffing decisions |
| **Coder / Biller** | Accurate E/M level and procedure capture |

### 5.5 User Journeys

**Journey A — Walk-in patient (the core flow):**
1. **Arrival**: quick-registration creates a minimal record; patient appears on the **tracking board** in "waiting room" status.
2. **Triage nurse** captures vitals, coded chief complaint, allergies/meds; system computes/supports **ESI acuity**; age-based vital alerts and risk flags (e.g., possible stroke) fire automatically. Acuity colors the board.
3. **Registration completes in parallel** (bedside if needed) — insurance, demographics — without blocking care.
4. **Charge nurse** assigns a bay (or streams to fast-track for low acuity); board updates location in real time.
5. **Physician** picks the patient from the worklist → documents history/exam → launches a **complaint-driven order set** (labs, ECG, imaging, meds).
6. **Nurse** sees new orders on the task list → draws labs (barcode), administers meds (BCMA/eMAR), charts reassessments. Board shows "results pending" timers.
7. **Results return** → physician reviews (critical values alert immediately) → treatment adjusted or disposition decided.
8. **Disposition**:
   - *Discharge*: instructions + e-prescriptions + follow-up; nurse completes discharge; timestamps close the encounter.
   - *Admit*: admission request flows to HMS bed management; patient "boards" in the ED (visible on the board) until the inpatient bed is ready; handover documented.
   - *Transfer*: EMTALA-compliant transfer documentation to the receiving facility.
9. **Charge capture** feeds billing; the encounter syncs to the longitudinal EMR; metrics (door-to-doctor, LOS) are recorded automatically.

**Journey B — Ambulance arrival (high acuity):** EMS pre-arrival notification posts to the board before the patient arrives → resus bay reserved, team alerted (e.g., STEMI pathway pre-activated) → on arrival, handover documented → pathway timers (door-to-ECG, door-to-balloon) tracked → straight-to-bay flow with registration entirely at bedside.

**Journey C — Charge nurse shift:** Opens the charge view of the board → balances assignments across nurses → monitors waiting-room count and longest wait → escalates surge plan when occupancy crosses thresholds → manages boarding patients with the inpatient bed manager → shift handover uses the board as the single source of truth.

**Journey D — ED director (weekly/monthly):** Reviews throughput dashboards (median door-to-doctor, LOS by disposition, LWBS rate, 72-hour unplanned returns) → identifies bottleneck (e.g., imaging turnaround) → adjusts staffing/fast-track hours → exports regulatory and quality-registry reports.

---

## 6. Cross-System Architecture View

Because you are building all five, design the **seams** deliberately:

| Integration | Direction | Notes |
|---|---|---|
| HMS ↔ EDIS | ADT, orders/results, EMR sync, admission requests | EDIS is effectively a specialized front door to the HMS; share the patient master (MPI) |
| HMS ↔ PMS | e-prescriptions, ward indents, dispense → charge capture | Decide if hospital pharmacy is an HMS module or the PMS in "hospital mode" |
| HMS ↔ ERP | Charge/revenue feed to GL; supply consumption from wards; HR/credential data for doctor master | Keep clinical data out of ERP; keep GL out of HMS |
| EDIS ↔ PMS | ED medication orders, discharge e-prescriptions | |
| DMS ↔ others | Largely standalone (ambulatory), but reuse the identity, scheduling, billing, and imaging building blocks | Strong candidate to share a platform core with HMS OPD |
| All systems | Shared platform services: identity/MPI, RBAC/audit, notification (SMS/email), payments, document storage, HL7/FHIR interface engine, analytics warehouse | Build these once |

**Common architectural patterns observed across all five:**
1. **Master identity + encounter model** — every system is a state machine over an encounter (prescription, requisition, visit, admission, ED stay, dental case).
2. **Worklist/queue-driven UX** — every clinical persona works from a queue (Rx queue, approval inbox, doctor's list, tracking board, recall list).
3. **Charge capture as a side effect** — every clinical/operational action should emit billable events; never make billing a separate manual step.
4. **Decision support at the point of action** — DUR alerts, budget checks, acuity alerts, eligibility checks.
5. **Audit and role separation everywhere** — healthcare is audit-first; design the audit log and RBAC into the platform core, not per app.

---

## 7. Sources

Research grounded via web search (June 2026):

**Pharmacy Management System**
- [Pharmacy Management System: Common Modules and Features — Healthcare Tech Outlook](https://www.healthcaretechoutlook.com/news/pharmacy-management-system-common-modules-and-features-nid-2277.html)
- [Pharmacy Management Systems: A Guide to Software & Vendors — IntuitionLabs](https://intuitionlabs.ai/articles/pharmacy-management-systems-guide)
- [Let's Build Pharmacy Management Software — TATEEDA](https://tateeda.com/blog/pharmacy-management-software-development)
- [How to Create Pharmacy Management System — Cleveroad](https://www.cleveroad.com/blog/how-to-create-pharmacy-management-system/)
- [How Are Prescriptions Processed? Guide to Pharmacy Workflow — MedX](https://medxdrg.com/understanding-how-are-prescriptions-processed-a-guide-to-the-pharmacy-workflow)
- [Automated Workflows — Datascan Pharmacy Software](https://datascanpharmacy.com/pharmacy-workflow-automation-reducing-manual-errors-and-bottlenecks/)
- [Pharmacy for Technicians (unit dose, ADC, BCMA) — Kendall Hunt](https://library.kendallhunt.com/PES/PharmPractice7E/kh_book/pages/11_ch11-section04.html)
- [Complete Guide to eMAR Systems — eMAR Plus](https://www.emarplus.com/blog/the-complete-guide-to-emar-systems-in-2025)

**Hospital ERP**
- [Top 10 Healthcare ERP Modules — NetSuite](https://www.netsuite.com/portal/resource/articles/erp/healthcare-erp-modules.shtml)
- [Role of ERP Systems in Healthcare — Priority Software](https://www.priority-software.com/resources/role-of-erp-in-healthcare/)
- [How to Implement ERP Software for Healthcare — TATEEDA](https://tateeda.com/blog/implement-erp-software-for-healthcare)
- [ERP, SCM, and Financial Planning for Healthcare — Oracle Health](https://www.oracle.com/health/erp/)
- [Purchase Requisition Workflow — Microsoft Dynamics 365 Docs](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow)
- [ERP in Procurement — Ramp](https://ramp.com/blog/erp-in-procurement)
- [Procurement Approval Workflow Best Practices — Zycus](https://www.zycus.com/blog/workflow-management/building-a-best-in-class-procurement-approval-workflow)

**Hospital Management System**
- [Hospital Management System: Features, Solutions, Modules — Glorium Technologies](https://gloriumtech.com/hospital-management-system-features-solutions-modules/)
- [15 Standard Modules in Hospital Management System — Adrine](https://www.adrine.in/blog/hospital-management-system-modules-list)
- [HMS: Modules, Features of Software Components — EffectiveSoft](https://www.effectivesoft.com/blog/basic-components-of-a-hospital-management-system.html)
- [HMS: Features, Modules, Functions, Advantages — Existek](https://existek.com/blog/hospital-managment-system/)
- [11 Modules of HMS — LeadSquared](https://www.leadsquared.com/industries/healthcare/hospital-management-system-hms/)
- [OPD and IPD Management: A Complete Guide — SBS](https://sbs-me.com/opd-and-ipd-management-in-hospitals-a-complete-guide/)
- [How Hospital Software Streamlines OPD and IPD Management — Healcard](https://blog.healcard.com/how-hospital-software-streamlines-opd-and-ipd-management/)

**Dentist Management System**
- [Dental Practice Management Software: Features & Examples — Heidi Health](https://www.heidihealth.com/en-us/blog/dental-practice-management-software)
- [Modern Practice Management Software for General Dentistry — Curve Dental](https://www.curvedental.com/blog/modern-practice-management-software-for-general-dentistry)
- [All-in-One Dental Practice Management Software — DentiMax](https://dentimax.com/dental-software/)
- [Denticon Dental Practice Management Software — Planet DDS](https://www.planetdds.com/denticon/)
- [Dental Patient Management System Complete Guide — Fuzen](https://www.fuzen.io/posts/dental-patient-management-system-for-dental-clinics-complete-guide)
- [Dental Recall and Appointment Scheduling Best Practices — CareCredit](https://www.carecredit.com/providers/insights/dental-recall-appointment-scheduling-best-practices/)

**Emergency Department Information System**
- [EDIS: What Hospitals Need to Know — Medsphere](https://www.medsphere.com/blog/emergency-department-information-systems/)
- [EDIS (Emergency Department) — MEDHOST](https://www.medhost.com/edis-emergency-department/)
- [Wellsoft EDIS — Medsphere](https://www.medsphere.com/solutions/emergency-department-edis/)
- [VA Emergency Department Integration Software User Guide (PDF)](https://www.va.gov/vdl/documents/Clinical/Emergency_Dept_Integration_Software/edis_2_2_ug.pdf)
- [An Integrated Computerized Triage System in the ED — PMC/NIH](https://pmc.ncbi.nlm.nih.gov/articles/PMC2656061/)
- [Emergency Room Workflow: Boosting Patient Flow Efficiency — Future of Patient Logistics](https://www.thefutureofpatientlogistics.com/emergency-room-workflow-patient-flow/)
- [Improving Emergency Department Patient Flow — PMC/NIH](https://pmc.ncbi.nlm.nih.gov/articles/PMC5051606/)
