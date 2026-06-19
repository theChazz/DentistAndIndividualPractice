# Healthcare Software Systems — Business Analysis Research

**Prepared by:** Senior Business Analyst
**Date:** 2026-06-10
**Status:** Discovery / Pre-Build Research
**Scope:** Subsystems, modules, and user journeys for five planned healthcare systems:

1. Pharmacy Management System (PMS)
2. Hospital ERP
3. Hospital Management System (HMS)
4. Dentist Management System (DMS)
5. Emergency Department Information System (EDIS)

> **Methodology.** Findings are grounded in web research of industry guides, vendor platforms (Dentrix, Denticon, MEDHOST, Wellsoft, EPOWERdoc, NetSuite, ScriptPro, RedSail), peer-reviewed literature (NIH/PMC on ED patient flow, ADC/BCMA studies), and software-development references (AltexSoft, TATEEDA, Taction, Glorium). Sources are listed at the end of this document.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Pharmacy Management System (PMS)](#2-pharmacy-management-system-pms)
3. [Hospital ERP](#3-hospital-erp)
4. [Hospital Management System (HMS)](#4-hospital-management-system-hms)
5. [Dentist Management System (DMS)](#5-dentist-management-system-dms)
6. [Emergency Department Information System (EDIS)](#6-emergency-department-information-system-edis)
7. [Cross-System Integration Map](#7-cross-system-integration-map)
8. [Shared Non-Functional & Compliance Requirements](#8-shared-non-functional--compliance-requirements)
9. [Sources](#9-sources)

---

## 1. Executive Summary

The five systems form a layered healthcare software portfolio:

| System | Primary Domain | Core Question It Answers | Center of Gravity |
|---|---|---|---|
| **PMS** | Medication lifecycle | "Is the right drug dispensed safely to the right patient, and is stock/billing correct?" | Prescription & inventory workflow |
| **Hospital ERP** | Back-office operations | "Are the hospital's money, people, supplies, and assets managed efficiently?" | Finance, HR, supply chain |
| **HMS** | Whole-hospital clinical + admin operations | "How does a patient move through the hospital from registration to discharge?" | Patient journey & EMR |
| **DMS** | Dental practice operations | "How does a dental practice run its chair-time, clinical charting, and revenue?" | Scheduling, charting, claims |
| **EDIS** | Emergency care | "Where is every ED patient right now, how sick are they, and what happens next?" | Real-time tracking & triage |

Key analytical observations:

- **HMS and ERP overlap** in billing, inventory, and HR. A clean boundary: HMS owns *patient-facing/clinical* workflows; ERP owns *enterprise/back-office* workflows (GL, procurement, payroll, assets). Charges flow HMS → ERP revenue cycle.
- **PMS and EDIS are deep specialty systems** that must interoperate with HMS (orders, results, ADT feeds) rather than duplicate it.
- **DMS is largely standalone** (dental practices operate independently) but reuses the same patterns: scheduling, clinical documentation, imaging, claims.
- **Every system has the same three user strata:** front-office (intake/registration), clinical (diagnose/treat/dispense), and back-office (billing/admin/management). Designing personas once and specializing per system will save significant analysis effort.

---

## 2. Pharmacy Management System (PMS)

### 2.1 Overview

A PMS manages the complete medication lifecycle: prescription intake (electronic, fax, phone, walk-in), clinical verification, insurance adjudication, dispensing, counseling, inventory control, and regulatory record-keeping. It applies to **retail/community pharmacies** and, in extended form, **hospital (inpatient) pharmacies** with unit-dose dispensing, automated dispensing cabinets (ADCs), and barcode medication administration (BCMA) integration.

### 2.2 Subsystems

| Subsystem | Purpose |
|---|---|
| **Prescription Processing Subsystem** | Intake, validation, refill management, e-prescribing (e.g., Surescripts/NCPDP SCRIPT), prescription queue/workflow states |
| **Clinical Decision Support Subsystem** | Drug–drug interaction, drug–allergy, dosing checks, duplicate therapy alerts, therapeutic substitution |
| **Dispensing & Verification Subsystem** | Barcode-driven fill, label generation, pharmacist final verification (visual + clinical), will-call management |
| **Inventory & Procurement Subsystem** | Stock levels, lot/expiry tracking, reorder points, wholesaler EDI ordering, controlled-substance perpetual inventory |
| **Billing & Adjudication Subsystem** | Real-time insurance/PBM claim submission (NCPDP Telecom), copay calculation, rejections/reversals, cash pricing |
| **Patient Management Subsystem** | Master patient index, profiles, medication history, adherence programs, med sync |
| **Compliance & Reporting Subsystem** | Controlled substance reporting (PDMP/DEA), audit trails, recall management, regulatory reports |
| **Hospital Pharmacy Extension (if in scope)** | Unit-dose/cart fill, IV compounding/TPN, ADC replenishment, BCMA closed-loop integration, formulary management |
| **Patient Engagement Subsystem** | Refill reminders, ready-for-pickup notifications (SMS/app), mobile refill requests |

### 2.3 Modules

| # | Module | Key Capabilities |
|---|---|---|
| 1 | **e-Prescribing / Rx Intake** | Receive eRx, scan paper Rx, transcribe phone orders; prescriber verification; refill request routing back to prescriber |
| 2 | **Prescription Workflow Queue** | Status pipeline: Received → Data Entry → Insurance → Fill → Verify → Will-Call → Sold; priority flags (waiter vs. pickup later) |
| 3 | **Drug Database & Formulary** | NDC catalog, generics/brand equivalence, pricing tiers, drug imagery for verification |
| 4 | **Clinical Screening (DUR)** | Drug utilization review: interactions, allergies, dose range, age/pregnancy precautions |
| 5 | **Dispensing & Labeling** | Barcode scan-to-fill, label/leaflet printing, auxiliary warnings, robotic dispensing integration (e.g., ScriptPro) |
| 6 | **Inventory Management** | On-hand quantities, lot & expiration tracking, cycle counts, auto-replenishment, returns to wholesaler |
| 7 | **Insurance & Claims (Adjudication)** | Real-time PBM claims, rejection workqueue, prior authorization tracking, coordination of benefits |
| 8 | **Point of Sale (POS)** | Checkout, signature capture (HIPAA/counseling/controlled), payment processing, FSA/HSA handling |
| 9 | **Patient Profile & MTM** | Demographics, allergies, conditions, full med history; medication therapy management; immunization records |
| 10 | **Controlled Substances** | Perpetual CII inventory, PDMP reporting, DEA 222 management, discrepancy reporting |
| 11 | **Compounding** | Formula/recipe management, ingredient lot tracking, beyond-use dating |
| 12 | **Reporting & Analytics** | Script volume, fill times, inventory turns, third-party reimbursement analysis, expiring stock |
| 13 | **Communications** | Outbound SMS/IVR/app notifications; inbound refill requests; prescriber messaging |
| 14 | **Admin & Security** | User roles (pharmacist, technician, cashier, manager), workstation config, audit logs |

### 2.4 Users (Personas)

| Persona | Role in System |
|---|---|
| **Patient / Caregiver** | Drops off or sends prescriptions, requests refills, receives counseling, pays and picks up |
| **Prescriber (external)** | Sends eRx, responds to clarification and refill-authorization requests |
| **Entry / Intake Technician** | Front window + data entry; handles phone calls, new Rx intake, sets priority |
| **Fill / Dispensing Technician** | Retrieves stock, scans barcodes, counts/fills, labels |
| **Pharmacist (RPh)** | Clinical review (DUR), final product verification, counseling, controlled-substance accountability |
| **Pharmacy Manager / Pharmacist-in-Charge** | Inventory and purchasing oversight, compliance, staffing, reporting |
| **Cashier / Counter Staff** | POS checkout, will-call retrieval, signature capture |
| **Insurance/Billing Specialist** | Works rejection queues, prior auths, audits reimbursements |

### 2.5 User Journeys

#### Journey A — Patient: New Prescription (Retail)
1. **Prescription arrives** — prescriber sends eRx from their EHR; PMS receives it and matches/creates the patient profile.
2. **Notification** — patient gets SMS: "We received your prescription; ready by 3:40 PM." A walk-in patient drops a paper script instead; technician scans it.
3. **Wait or leave** — patient flags "waiting in store" (priority lane) or chooses pickup later.
4. **Pickup** — patient arrives, cashier scans the will-call bag; system prompts copay, counseling offer, and required signatures.
5. **Counseling** — pharmacist explains directions, side effects, interactions; documents counseling.
6. **Post-fill** — patient later receives refill reminders; can request refills via app/IVR, which re-enter the queue at step 1.

#### Journey B — Technician + Pharmacist: Fill Workflow (the core pipeline)
1. **Intake/Data entry (Entry Technician)** — verify patient identity and insurance; transcribe Rx details (drug, sig, quantity, refills); resolve illegible/incomplete prescriptions by calling the prescriber.
2. **Insurance adjudication (system/technician)** — claim submitted in real time to PBM; rejections (refill too soon, prior auth required, not covered) route to a rejection workqueue.
3. **Clinical verification — "pre-check" (Pharmacist)** — DUR screen results reviewed; pharmacist resolves interaction/allergy alerts, contacts prescriber if therapy change needed.
4. **Fill (Fill Technician)** — scan stock bottle barcode against the Rx (prevents picking errors), count/pour, apply label, stage with stock bottle for verification.
5. **Final verification — "check" (Pharmacist)** — visual check of product vs. drug image, label accuracy, clinical sanity check; release to will-call.
6. **Will-call & sale (Cashier)** — bag tagged and shelved; POS retrieves by patient; signatures captured; inventory decremented.
7. **Exceptions throughout** — partial fills, transfers in/out, owed quantities, return-to-stock after N days uncollected.

#### Journey C — Pharmacy Manager: Inventory & Compliance
1. Reviews **reorder report** (below-PAR items) each morning; approves EDI order to wholesaler.
2. Receives delivery; technician scans in stock, system updates lots/expiry.
3. Runs **expiring-stock** and **slow-mover** reports; processes returns.
4. Performs **controlled-substance reconciliation** (perpetual vs. physical count); investigates discrepancies; submits PDMP reports.
5. Reviews KPIs: scripts/day, average fill time, reject rate, inventory turns.

#### Journey D — Hospital Pharmacy (if inpatient scope is included)
1. Physician places medication order via CPOE in HMS/EHR → order interfaces to pharmacy system.
2. Pharmacist verifies order (dose, renal adjustment, interactions) → order activated on the eMAR.
3. Pharmacy fills via unit-dose cart fill or **ADC replenishment** (cabinet on the ward holds stock; >98% of US hospitals use ADCs/BCMA).
4. Nurse retrieves dose from ADC against the patient's profile; **BCMA**: scans patient wristband + medication barcode at bedside → administration recorded on eMAR (closed loop).
5. Pharmacy monitors ADC stock-outs, diversion analytics, and IV room workflow (compounding with ingredient scanning and beyond-use dating).

---

## 3. Hospital ERP

### 3.1 Overview

A Hospital ERP is the **back-office enterprise platform**: finance, human resources, supply chain, procurement, assets, and analytics — adapted for healthcare's peculiarities (clinical charge integration, multi-role employees with varying pay rates, lot-tracked medical supplies, regulatory compliance, grant/fund accounting). It is *not* the clinical system; it receives charge and consumption data from HMS/PMS/EDIS and turns it into financial and operational management.

### 3.2 Subsystems

| Subsystem | Purpose |
|---|---|
| **Financial Management Subsystem** | General ledger, AP/AR, budgeting, cash management, fixed assets, cost accounting per department/cost center |
| **Revenue Cycle Interface Subsystem** | Receives charges from clinical systems, maps to charge codes/cost centers, validation before claims |
| **Supply Chain Management (SCM) Subsystem** | Demand planning, inventory across stores/wards, lot & expiry, distribution to departments |
| **Procurement Subsystem** | Requisitions, approvals, RFQs, purchase orders, vendor/contract management, GPO pricing |
| **Human Capital Management (HCM) Subsystem** | HR records, recruitment/onboarding, credentials & license tracking, training/competency |
| **Payroll & Workforce Subsystem** | Time & attendance, shift/roster scheduling, multi-role/multi-rate pay rules, overtime/on-call differentials |
| **Asset & Facilities Subsystem** | Biomedical equipment registry, preventive maintenance, calibration, work orders, depreciation |
| **Analytics & BI Subsystem** | Dashboards, departmental P&L, KPI scorecards, regulatory and board reporting |
| **Governance & Compliance Subsystem** | Approval workflows, segregation of duties, audit trails, policy/document management |

### 3.3 Modules

| # | Module | Key Capabilities |
|---|---|---|
| 1 | **General Ledger & Financial Reporting** | Chart of accounts, journals, period close, fund accounting, consolidated statements |
| 2 | **Accounts Payable** | Invoice capture, 3-way match (PO–receipt–invoice), payment runs, vendor statements |
| 3 | **Accounts Receivable & Billing Integration** | Receivables from payers/patients, cash application, write-offs; integration with HMS billing |
| 4 | **Budgeting & Planning** | Department budgets, capital planning, variance analysis, forecasting |
| 5 | **Cost Accounting** | Cost centers, service-line costing, allocation rules (e.g., cost per bed-day, per procedure) |
| 6 | **Procurement / Purchasing** | Requisition-to-PO workflow, approval matrices, vendor catalogs, contract pricing compliance |
| 7 | **Inventory & Materials Management** | Central stores + ward sub-stores, PAR levels, barcode issue/consumption, lot & expiry, consignment stock |
| 8 | **Vendor & Contract Management** | Vendor master, performance scoring, contract lifecycle, GPO tier management |
| 9 | **Human Resources** | Employee master, org structure, credentialing/licensure expiry alerts, disciplinary records, appraisal |
| 10 | **Payroll** | Pay rules engine (multiple roles/rates per employee), statutory deductions, payslips, bank files |
| 11 | **Time, Attendance & Rostering** | Biometric/clock integration, shift patterns, leave management, agency/locum staff |
| 12 | **Fixed Assets & Biomedical Maintenance** | Asset register, depreciation, PM schedules, breakdown work orders, downtime tracking |
| 13 | **Facilities & Housekeeping (optional)** | Space management, utilities, housekeeping/laundry/dietary job scheduling |
| 14 | **Analytics / BI** | Real-time cash flow, supply spend, labor cost, occupancy-linked cost dashboards |
| 15 | **Workflow & Approvals Engine** | Configurable multi-level approvals, delegation, escalation, audit |
| 16 | **System Administration** | Role-based access, master data governance, integration monitoring |

### 3.4 Users (Personas)

| Persona | Role in System |
|---|---|
| **CFO / Finance Director** | Budgets, statements, margin and cash dashboards |
| **Finance Analyst / Accountant** | Journals, reconciliations, period close, cost reports |
| **AP Analyst** | Invoice matching, payment runs |
| **Department Manager / Budget Owner** | Raises requisitions, approves spend against budget, views departmental P&L |
| **Supply Chain Buyer / Procurement Officer** | Converts requisitions to POs, manages vendors and contracts |
| **Receiving Clerk / Storekeeper** | Goods receipt, putaway, issues stock to wards |
| **Ward/Department Requester (nurse manager, lab supervisor, pharmacy buyer)** | Requests supplies, confirms receipt |
| **HR Business Partner / HR Officer** | Hiring, records, credential tracking |
| **Payroll Officer** | Pay runs, exception handling |
| **Biomedical Engineer / Facilities Manager** | Maintenance work orders, asset lifecycle |
| **Executives / Board** | KPI dashboards, approvals above thresholds |

### 3.5 User Journeys

#### Journey A — Procure-to-Pay (the ERP backbone)
1. **Request** — a ward nurse manager notices surgical gloves below PAR (or the system auto-generates a requisition from reorder rules).
2. **Review & approve** — department manager approves against budget; high-value items escalate to finance/executive approval.
3. **Source & order** — supply chain buyer converts the requisition to a PO using contract/GPO pricing; PO transmitted to the vendor (EDI/email).
4. **Receive** — receiving clerk scans goods in; lot/expiry captured; discrepancies (short shipment, damage) logged.
5. **Reconcile (3-way match)** — AP analyst matches invoice to PO and receipt; exceptions route to the buyer.
6. **Pay** — payment run executed; vendor remittance issued; GL updated automatically.
7. **Report** — budget owner sees spend vs. budget; supply chain reviews vendor fill rates and price variance.

#### Journey B — Hire-to-Retire (HR/Payroll)
1. **Requisition & hire** — department head raises a staffing requisition; HR posts, screens, and hires; employee record created with role(s), pay rates, and credentials.
2. **Onboarding** — system tracks license verification, mandatory training, system access provisioning.
3. **Roster & time** — staff scheduled to shifts; clock-in/out captured; overtime and on-call differentials computed by pay rules (critical: hospital employees often hold multiple roles at different rates).
4. **Payroll run** — payroll officer reviews exceptions, runs payroll, posts to GL, issues payslips.
5. **Ongoing compliance** — credential expiry alerts (nursing license, ACLS) route to the employee and manager; non-renewal can block rostering.
6. **Performance & exit** — appraisals, transfers, and eventually offboarding with access revocation.

#### Journey C — Record-to-Report (Finance)
1. Clinical systems (HMS billing, pharmacy POS) post summarized charges/revenue to ERP daily; validation checks run before charges become claims.
2. Accountant reconciles sub-ledgers (AP, AR, inventory, assets) to GL.
3. Month-end close: accruals, depreciation run, allocations to cost centers.
4. Finance analyst produces departmental P&L and service-line cost reports.
5. CFO reviews dashboard (cash, margin, payer mix, labor cost %) and presents to board.

#### Journey D — Asset Maintenance (Biomedical)
1. Nurse reports a faulty infusion pump → work order created.
2. Biomedical engineer triages, repairs or sends to vendor; downtime and parts logged against the asset.
3. Preventive-maintenance scheduler auto-generates PM work orders (e.g., ventilator calibration every 6 months).
4. Asset manager reviews total cost of ownership and recommends replacement in capital budget.

---

## 4. Hospital Management System (HMS)

### 4.1 Overview

The HMS is the **integrated operational core of the hospital**: it manages the end-to-end administrative, clinical, and financial workflows around the patient — registration, outpatient (OPD) and inpatient (IPD) care, EMR, orders, lab, radiology, operation theatre, nursing, pharmacy dispensing, billing, and discharge. It is the system most users touch daily and the hub that PMS, EDIS, and ERP integrate with.

### 4.2 Subsystems

| Subsystem | Purpose |
|---|---|
| **Patient Administration Subsystem (PAS)** | Master patient index (MPI), registration, ADT (admission–discharge–transfer), bed management, appointment scheduling |
| **Clinical / EMR Subsystem** | Electronic medical record, clinical documentation, CPOE (orders), e-prescribing, problem lists, allergies, vitals |
| **Ancillary/Diagnostics Subsystem** | Laboratory (LIS), Radiology (RIS/PACS link), other diagnostics — order, perform, result, report |
| **Pharmacy Subsystem (in-hospital dispensing)** | Indents from wards, OPD/IPD dispensing, drug stock at pharmacy stores (interfaces with full PMS if separate) |
| **Nursing & Ward Management Subsystem** | Nursing station views, care plans, eMAR, vitals charting, shift handover |
| **Surgical/OT Subsystem** | Theatre scheduling, pre-op checklists, anesthesia record, consumables capture, post-op notes |
| **Revenue Cycle / Billing Subsystem** | OPD cash billing, IPD interim and final bills, insurance/TPA claims, packages, deposits/advances |
| **Medical Records (MRD) Subsystem** | Record completion tracking, coding (ICD-10/CPT), retrieval, statutory registers |
| **Patient Engagement Subsystem** | Patient portal/app, online booking, results access, teleconsultation, feedback |
| **Analytics & Compliance Subsystem** | Hospital KPIs (occupancy, ALOS, OPD volume), accreditation support (e.g., NABH/JCI), audit trails |

### 4.3 Modules

| # | Module | Key Capabilities |
|---|---|---|
| 1 | **Patient Registration & MPI** | Unique hospital ID (UHID), demographics, duplicate detection, ID/insurance capture, barcode/QR cards |
| 2 | **Appointment & Queue Management** | Doctor schedules, slot booking (desk/phone/online), token/queue displays, no-show handling |
| 3 | **OPD Management** | Consultation workflow, vitals capture, doctor's desk (notes, orders, eRx), OPD billing, follow-ups |
| 4 | **IPD / ADT Management** | Admission requests, bed allotment (ward/class), transfers, census, discharge processing |
| 5 | **Bed Management** | Real-time bed board by ward/status (occupied, reserved, cleaning), occupancy analytics |
| 6 | **EMR/EHR** | Longitudinal chart: encounters, diagnoses, allergies, documents, scanned records; role-based views |
| 7 | **CPOE & e-Prescribing** | Lab/radiology/medication/diet/nursing orders with order sets and alerts |
| 8 | **Laboratory (LIS)** | Test catalog, sample collection & barcode tracking, analyzer interfaces, validation, result auto-posting to chart, critical-value alerts |
| 9 | **Radiology (RIS)** | Order scheduling, modality worklist, reporting templates, DICOM/PACS image links |
| 10 | **Operation Theatre (OT)** | OT scheduling, surgical team assignment, WHO safety checklist, implant/consumable tracking, anesthesia notes |
| 11 | **Nursing Station / eMAR** | Task lists, medication administration with barcode check, vitals/intake-output charting, handover notes |
| 12 | **Pharmacy (dispensing)** | OPD/IPD pharmacy sales, ward indents, returns, stock at pharmacy points |
| 13 | **Billing & Insurance/TPA** | Tariffs, service packages, interim bills, deposits, credit/insurance approval workflow, final bill & settlement |
| 14 | **Discharge Management** | Discharge summary authoring, medication reconciliation, clearance checklist (nursing, pharmacy, billing) |
| 15 | **Medical Records (MRD) & Coding** | Chart completion, ICD coding, statistics, legal/insurance record requests |
| 16 | **Blood Bank (optional)** | Donor management, cross-match, issue tracking |
| 17 | **Dietary / Housekeeping / CSSD (support)** | Diet orders to kitchen, bed-cleaning tasks, sterilization tracking |
| 18 | **Patient Portal & Telehealth** | Online appointments, reports download, bill payment, video consults |
| 19 | **Reports & Dashboards** | OPD/IPD volumes, revenue, ALOS, bed occupancy, doctor productivity |
| 20 | **Administration & Security** | RBAC (receptionist, doctor, nurse, lab tech, billing, admin each see only what they need), audit logs, master data |

### 4.4 Users (Personas)

| Persona | Role in System |
|---|---|
| **Patient / Family** | Books appointments, registers, receives care, views reports/bills via portal |
| **Receptionist / Registration Clerk** | Creates/locates patient records, books appointments, manages queues |
| **OPD Doctor / Consultant** | Reviews chart, documents, orders tests, prescribes, refers/admits |
| **Ward Nurse / Charge Nurse** | Executes orders, administers meds (eMAR), charts vitals, manages handover |
| **Lab Technician / Pathologist** | Collects/receives samples, runs tests, validates and releases results |
| **Radiology Technologist / Radiologist** | Performs imaging, dictates/types reports |
| **Pharmacist (hospital)** | Dispenses against prescriptions/indents, manages drug stock |
| **OT Coordinator / Surgeon / Anesthetist** | Schedules and documents surgeries |
| **Billing Officer / Insurance (TPA) Coordinator** | Generates bills, manages approvals and claims, settlements |
| **MRD Officer / Coder** | Completes, codes, and archives records |
| **Hospital Administrator / Management** | Dashboards, occupancy, revenue, compliance |
| **IT Admin** | Users, roles, masters, interfaces |

### 4.5 User Journeys

#### Journey A — Outpatient (OPD) Visit
1. **Book** — patient books online via portal or calls; receptionist finds/creates the UHID and reserves a slot.
2. **Arrive & register** — front desk verifies identity and insurance, collects consultation fee (or tags credit/insurance), issues a queue token.
3. **Vitals** — nurse records height/weight/BP into the encounter.
4. **Consult** — doctor opens the patient's EMR, reviews history, documents findings, places lab/radiology orders and an e-prescription; advises follow-up or admission.
5. **Diagnostics** — patient pays for tests at billing; lab draws sample (barcode-tracked); results auto-post to the chart; critical values alert the doctor.
6. **Pharmacy** — patient collects medication at OPD pharmacy; stock decrements; charges post.
7. **Close** — follow-up appointment auto-suggested; visit summary available on the portal; feedback request sent.

#### Journey B — Inpatient (IPD) Stay: Admission to Discharge
1. **Admission decision** — OPD doctor or ED physician raises an admission request with provisional diagnosis and required ward/class.
2. **Bed allotment** — admission desk checks the bed board, allots a bed, collects deposit or initiates insurance pre-authorization (TPA workflow).
3. **Ward onboarding** — nurse receives the patient, baseline vitals, care plan initiated; doctor's admission orders entered via CPOE.
4. **Daily care cycle** — doctor rounds and updates orders → nurses execute (eMAR med passes with barcode verification, vitals, nursing notes) → lab/radiology orders flow to LIS/RIS and results return to chart → pharmacy indents replenish ward stock → all services post charges to the interim bill automatically.
5. **Surgery (if applicable)** — OT scheduled; pre-op checklist; surgical notes, implants, and consumables captured and charged.
6. **Discharge initiation** — doctor marks "fit for discharge" and authors the discharge summary with discharge meds.
7. **Clearance cascade** — nursing returns unused meds, pharmacy reconciles, billing finalizes (insurance final approval or patient settlement) — the HMS tracks each clearance so discharge isn't delayed by missing paperwork.
8. **Physical discharge** — gate pass issued, bed released to housekeeping for cleaning, then back to available pool.
9. **Post-discharge** — MRD completes and codes the chart; follow-up appointment scheduled; summary on the portal.

#### Journey C — Doctor's Day
1. Logs in → sees today's OPD list, ward census, and pending results/critical alerts.
2. Morning ward rounds on tablet: reviews overnight vitals/notes, modifies orders at bedside.
3. OPD session: queue-driven consultations with full chart context.
4. Approves discharge summaries, co-signs verbal orders, responds to nurse queries.
5. Reviews personal productivity/incentive reports.

#### Journey D — Billing/Insurance Coordinator
1. New IPD admission with insurance → submits pre-authorization with clinical notes to the TPA/payer.
2. Monitors approved limits vs. running interim bill; requests enhancement when costs approach the limit.
3. At discharge: assembles final bill + discharge summary + investigation reports; submits claim.
4. Tracks claim status, manages queries/denials, reconciles payments against AR (feeds ERP).

---

## 5. Dentist Management System (DMS)

### 5.1 Overview

A DMS (dental practice management system) runs a dental clinic or multi-location dental group end-to-end: appointment and chair-time management, clinical charting (odontogram, perio), imaging, treatment planning and case acceptance, insurance claims with attachments, billing/AR, patient communication, and recall (re-care) — the commercial engine of dentistry. Market references: Dentrix, Eaglesoft, Denticon, tab32, Curve, Oryx.

### 5.2 Subsystems

| Subsystem | Purpose |
|---|---|
| **Front-Office Subsystem** | Scheduling, registration/intake forms, insurance eligibility verification, patient communications |
| **Clinical Subsystem** | Tooth/odontogram charting, periodontal charting, clinical notes, treatment planning, prescriptions |
| **Imaging Subsystem** | Acquisition and storage of intraoral/extraoral X-rays, CBCT, photos; sensor/panoramic device integration; image-to-chart linkage |
| **Revenue Cycle Subsystem** | Fee schedules (CDT codes), claims with e-attachments, ERA/835 auto-posting, patient billing & payment plans, AR management |
| **Patient Engagement & Recall Subsystem** | Reminders (SMS/email), online booking, recall/re-care engine, reviews & reactivation campaigns |
| **Practice Analytics Subsystem** | Production/collection, hygiene reappointment %, case acceptance, provider and chair utilization |
| **Multi-Location / DSO Subsystem (if applicable)** | Centralized patient records, cross-location scheduling, consolidated reporting |
| **Administration Subsystem** | Providers, operatories, roles/permissions, templates, audit |

### 5.3 Modules

| # | Module | Key Capabilities |
|---|---|---|
| 1 | **Appointment Scheduling** | Multi-provider/multi-operatory calendar, online booking, confirmations, waitlist/ASAP list, block scheduling for production goals |
| 2 | **Patient Records & Intake** | Demographics, medical/dental history, digital consent forms completed before arrival, document management |
| 3 | **Insurance Eligibility** | Real-time verification before the visit, plan/coverage breakdowns, benefit remaining tracking |
| 4 | **Clinical Charting (Odontogram)** | Graphical tooth chart for existing conditions/completed/planned work; voice-activated perio charting; restorative charting |
| 5 | **Periodontal Charting** | Pocket depths, bleeding, recession over time; comparison views |
| 6 | **Treatment Planning & Case Presentation** | Multi-phase plans, CDT-coded procedures with fees and insurance estimates, alternatives, patient-friendly presentation, e-signature acceptance |
| 7 | **Imaging Integration** | Acquire/store all image types (digital X-ray, video, photos) in one patient record; side-by-side comparison; bridges to sensors/CBCT |
| 8 | **Clinical Notes & Templates** | Procedure-note templates, auto-notes from charted work, prescription writing (incl. eRx) |
| 9 | **Billing & Ledger** | Patient/family ledger, payments, adjustments, statements, payment plans, in-house membership plans |
| 10 | **Insurance Claims** | Batch e-claims with required X-ray/perio attachments, claim tracking, denial workqueue, ERA/835 auto-posting |
| 11 | **Recall / Re-care Engine** | Identifies patients due (e.g., 6-month hygiene), automated reminder sequences until booked, overdue lists for front-desk calling |
| 12 | **Patient Communication** | 2-way SMS/email, appointment reminders, post-op instructions, broadcast messaging, call/WhatsApp logging |
| 13 | **Lab Case Tracking** | Crown/denture lab cases: sent, due, received — tied to appointments |
| 14 | **Reporting & Analytics** | Daily huddle dashboard, production vs. goal, collections %, new patients, hygiene reappointment, unscheduled treatment |
| 15 | **Time Clock / Light Staff Management** | Staff clock-in, basic task assignment (e.g., insurance follow-ups to billing coordinator) |
| 16 | **Admin & Security** | Role-based access (front desk, hygienist, dentist, biller, manager), audit trails, HIPAA controls |

### 5.4 Users (Personas)

| Persona | Role in System |
|---|---|
| **Patient** | Books online, completes e-forms, receives reminders, accepts treatment plans, pays |
| **Front Desk / Receptionist** | Schedules, confirms, checks in/out, verifies insurance, manages recall call lists |
| **Dental Assistant** | Rooms patient, captures X-rays, charts existing conditions, prepares notes for dentist sign-off |
| **Dental Hygienist** | Performs cleanings, perio charting, flags findings for exam, sets next recall |
| **Dentist (Provider)** | Exams, diagnoses, treatment plans, performs procedures, signs notes and prescriptions |
| **Billing Coordinator / Insurance Specialist** | Claims, attachments, denials, patient AR, payment plans |
| **Treatment Coordinator (larger practices)** | Presents plans, financing, schedules accepted treatment |
| **Practice Manager / Owner-Dentist** | KPIs, production goals, staffing, fee schedules |
| **DSO Regional Manager (multi-site)** | Cross-location dashboards and standardization |

### 5.5 User Journeys

#### Journey A — New Patient: First Visit to Treatment Acceptance
1. **Discovery & booking** — patient books online (or calls); front desk captures insurance details; system runs **eligibility verification** before the visit.
2. **Pre-visit intake** — patient receives a link to complete medical history and consent forms at home; data lands directly in the chart.
3. **Check-in** — front desk confirms details; patient flagged "arrived" on the schedule; assistant sees it in the operatory view.
4. **Clinical exam** — assistant takes FMX/pano (images auto-attach to the record); hygienist performs perio charting; dentist examines and charts findings on the odontogram.
5. **Treatment plan** — dentist builds a phased plan (CDT codes, fees, insurance estimate); treatment coordinator presents options and financing; patient e-signs acceptance.
6. **Schedule & deposit** — accepted procedures scheduled across visits; pre-payment/deposit collected if required.
7. **Treatment visits** — procedures completed and converted from "planned" to "completed" on the chart; claims generated automatically with attachments.
8. **Recall enrollment** — patient added to 6-month hygiene re-care; reminder automation begins.

#### Journey B — Daily Front-Desk Cycle
1. **Morning huddle** — reviews today's schedule dashboard: production goal, unconfirmed appointments, patients with outstanding balances or unscheduled treatment.
2. **Confirmations** — automated reminders went out; front desk works the unconfirmed list; fills cancellations from the ASAP/waitlist.
3. **Check-in/out** — verifies forms and benefits at check-in; at check-out collects patient portion (estimated from coverage), schedules next visit *before the patient leaves*.
4. **Recall work** — calls/texts the overdue recall list generated by the recall engine; reactivation campaign for lapsed patients.

#### Journey C — Hygienist Re-care Visit
1. Reviews chart and last perio numbers before seating the patient.
2. Updates health history, performs prophylaxis, charts new perio measurements (voice-assisted), takes bitewings if due.
3. Flags suspicious findings; dentist performs periodic exam in-chair and updates the treatment plan.
4. Sets recall interval; notes auto-generated from charted procedures; front desk pre-books the next hygiene visit.

#### Journey D — Billing Coordinator: Claim-to-Cash
1. End of day: reviews completed procedures → batch-submits e-claims with X-ray/perio attachments.
2. Monitors clearinghouse rejections; corrects and resubmits.
3. ERA/835 files auto-post payments; variances and denials route to a workqueue.
4. Works denials (missing info, frequency limits), files appeals, bills secondary insurance.
5. Sends patient statements for remaining balances; sets up payment plans; reviews AR aging weekly with the practice manager.

---

## 6. Emergency Department Information System (EDIS)

### 6.1 Overview

An EDIS is a specialized clinical system for the **high-velocity, safety-critical ED environment**: real-time patient tracking, triage acuity scoring, rapid clinician documentation, CPOE with fast result return, disposition (discharge/admit/transfer), and throughput analytics. Its defining artifact is the **tracking board** — a color-coded, auto-refreshing view of every patient's location, status, acuity, assigned staff, elapsed time, and pending orders. Reference vendors: MEDHOST EDIS, Wellsoft, EPOWERdoc.

### 6.2 Subsystems

| Subsystem | Purpose |
|---|---|
| **Patient Tracking Subsystem** | Real-time tracking board ("central information manager"): location, status, staff assignments, timers, pending items; color-coded, no manual refresh |
| **Triage & Acuity Subsystem** | Structured triage (ESI 1–5 or local scale), vitals, chief complaint, allergy/medication capture, fast-track routing |
| **Registration/ADT Subsystem** | Quick registration (treat-first "stub" record), full demographics later, ADT feed to/from HMS |
| **Clinical Documentation Subsystem** | Physician and nurse charting (complaint-driven templates), simultaneous co-documentation, procedure and re-assessment notes |
| **Order Management (CPOE) Subsystem** | Standing order sets by complaint, lab/imaging/medication orders, electronic result return with alerting |
| **Disposition Subsystem** | Discharge instructions (large customizable libraries, 1200+ in some products), e-prescriptions, admission request/bed booking, transfer documentation, AMA/LWBS handling |
| **Communication & Alerting Subsystem** | Critical results, sepsis/stroke/STEMI pathway timers, consult paging, EMS pre-arrival notification |
| **Observation Unit Subsystem** | Short-stay observation encounters and protocols |
| **Analytics & Throughput Subsystem** | Door-to-doctor, length of stay, LWBS rate, boarding time, surge dashboards; regulatory reporting |
| **Administration Subsystem** | Tracking-board configuration, order-set governance, role-based views (triage view, fast-track view, charge-nurse view) |

### 6.3 Modules

| # | Module | Key Capabilities |
|---|---|---|
| 1 | **Tracking Board** | Single-screen ED status: name, bed, acuity, physician/nurse assigned, time-in-department, pending orders/results, status icons; configurable views per role |
| 2 | **Quick Registration** | Minimal-data arrival record so care starts immediately; later merge with full registration/MPI |
| 3 | **Triage** | Vitals capture (monitor integration), ESI scoring, chief-complaint templates, allergy/med history, isolation/risk screening (e.g., suicide, sepsis) |
| 4 | **Nurse Charting** | Assessments, interventions, medication administration, re-assessment timers, restraint/critical care documentation |
| 5 | **Physician Documentation** | Complaint-driven templates (T-sheets style), voice/scribe support, MDM capture, co-population with nursing record |
| 6 | **CPOE & Order Sets** | Protocolized order sets (chest pain, stroke), lab/rad/med orders, status of each order visible on tracking board |
| 7 | **Results Viewer** | Real-time lab/imaging results with abnormal/critical flagging long before paper reports |
| 8 | **Medication Management** | ED med orders, dispensing from ED stock/ADC, administration documentation, controlled substance handling |
| 9 | **Disposition & Discharge** | Diagnosis coding, customizable discharge instructions (multilingual), e-prescribing at discharge, follow-up referrals, work/school notes |
| 10 | **Admission/Transfer Handoff** | Bed request to HMS, SBAR handoff documentation, transfer packets (EMTALA-compliant) |
| 11 | **EMS / Pre-arrival** | Inbound ambulance notifications, pre-arrival stub records, mass-casualty mode |
| 12 | **Charge Capture & Coding** | E/M level calculation support, procedure and supply charges to billing (HMS/ERP) |
| 13 | **Reporting & Analytics** | Throughput KPIs (door-to-doc, LOS, LWBS, boarding), acuity mix, volume by hour, quality measures |
| 14 | **Administration** | Order set/template management, board layout config, user roles, audit |

### 6.4 Users (Personas)

| Persona | Role in System |
|---|---|
| **Patient (and family)** | Arrives (walk-in or EMS), is triaged, treated, and dispositioned; receives discharge instructions |
| **Triage Nurse** | First clinical contact; assigns acuity; starts the clinical record |
| **Registration Clerk** | Quick reg at arrival, complete bedside registration later, insurance capture |
| **ED Nurse** | Bedside care, order execution, med administration, re-assessments, disposition tasks |
| **Charge Nurse** | Owns the tracking board: bed assignments, flow, surge management, ambulance diversion decisions |
| **ED Physician / NP / PA** | Picks up patients from the board, examines, orders, documents, decides disposition |
| **Scribe (optional)** | Real-time documentation on behalf of the physician |
| **Specialist Consultant** | Responds to consult requests; documents recommendations |
| **ED Technician** | ECGs, splinting, transport, point-of-care tests |
| **Unit Clerk (HUC)** | Order coordination, calls, paperwork |
| **EMS Crew** | Pre-arrival notification, handover |
| **ED Director / Quality Manager** | Throughput and quality analytics, staffing decisions |
| **Coder / Biller (downstream)** | E/M leveling, claims from ED documentation |

### 6.5 User Journeys

#### Journey A — Walk-in Patient: Arrival to Discharge
1. **Arrival & quick reg** — clerk creates a stub record (name, DOB, complaint); patient appears on the tracking board in "Waiting Room" status.
2. **Triage** — triage nurse captures vitals, chief complaint, allergies, meds; assigns **ESI acuity 1–5**; standing protocol orders may start (e.g., ECG for chest pain within 10 minutes). Low-acuity patients route to **fast track**.
3. **Bedding** — charge nurse assigns a bed from the board; patient status/location updates in real time; full bedside registration completes insurance details.
4. **Physician evaluation** — physician self-assigns from the board, examines, documents via complaint template, places orders (labs, imaging, meds) — each order's status visible on the board.
5. **Treatment & results** — nurse administers meds and documents; results return electronically with critical-value alerts; physician re-evaluates.
6. **Disposition: discharge** — physician decides discharge; selects diagnosis, tailored discharge instructions (printed/portal, multilingual), e-prescribes, sets follow-up.
7. **Departure** — nurse reviews instructions with patient, removes IV, documents final vitals; patient marked "Departed"; room flips to "needs cleaning"; throughput timestamps recorded automatically.

#### Journey B — Critical Patient via EMS (e.g., STEMI)
1. **Pre-arrival** — EMS radios in; pre-arrival record created; cath lab/trauma team alerted; resus bay reserved on the board.
2. **Arrival & handover** — ESI 1; EMS handoff documented; treatment starts before registration (EMTALA: care first, paperwork later).
3. **Protocolized care** — STEMI order set fires; pathway timers track door-to-ECG and door-to-balloon; critical results flagged instantly.
4. **Disposition: admit/transfer** — physician requests admission; bed request flows to HMS bed management; SBAR handoff documented; if no capability on-site, transfer packet (EMTALA-compliant) generated.
5. **Boarding visibility** — until the inpatient bed is ready, the patient shows as "boarding" with elapsed-time alarms for the charge nurse.

#### Journey C — Charge Nurse: Running the Department
1. Shift start: reviews board — census, acuity mix, waiting-room count, longest wait, boarding patients.
2. Continuously balances assignments (nurse:patient ratios), opens/closes fast track based on demand by hour.
3. Watches alerts: re-triage timers for the waiting room, sepsis flags, LWBS risk (long waits).
4. Coordinates with HMS bed management on admissions; escalates surge plans or diversion when thresholds hit.
5. Shift end: handover using the board; reviews shift throughput stats.

#### Journey D — ED Physician Shift
1. Logs in, sets self "on duty" → appears as assignable on the board.
2. Picks up patients by acuity/wait time; documents in parallel with nursing (co-populated record).
3. Uses order sets for common complaints; monitors result-return queues across all assigned patients simultaneously.
4. Dispositions each patient (discharge/admit/observe); observation patients move to the obs unit module with protocol order sets.
5. End of shift: signs out remaining patients to oncoming physician (documented handoff); completes charts; coding/charge capture flows downstream to billing.

---

## 7. Cross-System Integration Map

A critical BA finding: these systems must be designed **as a portfolio**, not five islands.

| Integration | Direction | Content | Suggested Standard |
|---|---|---|---|
| HMS ↔ EDIS | bidirectional | ADT (admissions from ED), MPI lookup, bed requests, shared EMR data | HL7 v2 ADT/ORM/ORU or FHIR |
| HMS ↔ PMS | bidirectional | Medication orders (CPOE → pharmacy), dispense/administration status back, formulary | HL7 / FHIR MedicationRequest |
| EDIS → PMS | outbound | Discharge e-prescriptions, ED stock/ADC dispenses | NCPDP SCRIPT / HL7 |
| HMS → ERP | outbound | Daily charges/revenue, consumption postings, AR summaries | Batch GL/charge interface |
| PMS → ERP | outbound | Drug purchases, inventory valuation, POS revenue | Batch/API |
| ERP → HMS/PMS/EDIS | outbound | Item masters, vendors, employee/roster data for scheduling | Master data sync |
| DMS ↔ payers/clearinghouse | bidirectional | Eligibility (270/271), claims (837D), remittance (835) | X12 EDI |
| All systems | shared | Single sign-on, MPI (where co-located), audit aggregation, terminology (ICD-10, CPT/CDT, LOINC, SNOMED, NDC) | OAuth2/OIDC, FHIR terminology |

---

## 8. Shared Non-Functional & Compliance Requirements

Applies to all five systems; capture once in the program-level BRD:

- **Privacy & security:** HIPAA (or local equivalent) — RBAC so each role sees only what it needs, encryption at rest/in transit, full audit trails, breach procedures. RBAC is both a compliance requirement and a core usability feature (role-scoped screens).
- **Availability:** EDIS and inpatient HMS/eMAR are life-critical → target high availability with documented downtime procedures (paper fallback kits). EDIS tracking boards must update in real time without manual refresh.
- **Interoperability:** HL7 v2 / FHIR R4, NCPDP (pharmacy), DICOM (imaging), X12 EDI (claims).
- **Regulatory specifics:** DEA/controlled-substance rules and PDMP reporting (PMS); EMTALA documentation (EDIS); medical-record retention statutes (HMS/DMS); accreditation reporting such as NABH/JCI (HMS).
- **Auditability:** every clinical action attributable to a user, timestamped, immutable.
- **Usability under pressure:** ED and pharmacy users are interrupt-driven — minimize clicks, support barcode scanning, keyboard-first flows, color-coded queues.
- **Reporting/analytics layer:** consistent KPI definitions across systems (e.g., a "visit," "encounter," "charge") to enable enterprise dashboards.

---

## 9. Sources

### Pharmacy Management System
- [AltexSoft — Pharmacy Management System: Benefits, Features, and Providers](https://www.altexsoft.com/blog/pharmacy-management-system/)
- [IntuitionLabs — Pharmacy Management Systems: A Guide to Software & Vendors](https://intuitionlabs.ai/articles/pharmacy-management-systems-guide)
- [TATEEDA — Let's Build Pharmacy Management Software](https://tateeda.com/blog/pharmacy-management-software-development)
- [ScriptPro — Pharmacy Management System](https://scriptpro.com/pharmacy-management-system/)
- [OSP Labs — Tailored Pharmacy System](https://www.osplabs.com/pharmacy-management-system/)
- [MedX DRG — How Are Prescriptions Processed? Guide to Pharmacy Workflow](https://medxdrg.com/understanding-how-are-prescriptions-processed-a-guide-to-the-pharmacy-workflow)
- [ComputerTalk — From Chaos to Calm: Benefits of Workflow in a Busy Pharmacy](https://www.computertalk.com/from-chaos-to-calm-the-benefits-of-workflow-in-a-busy-pharmacy/)
- [Ontario College of Pharmacists — Integrating Pharmacy Technicians into the Dispensing Workflow](https://ocpinfo.com/pharmacy-professionals/practice-topics/integrating-pharmacy-technicians-into-the-dispensing-workflow/)
- [PMC/JMIR — Implementation of an Automated Dispensing Cabinet System (ADC/BCMA)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8486989/)
- [PMC — Automated dispensing cabinets and omitted doses](https://pmc.ncbi.nlm.nih.gov/articles/PMC11914821/)

### Hospital ERP
- [NetSuite — Top 10 Healthcare ERP Modules](https://www.netsuite.com/portal/resource/articles/erp/healthcare-erp-modules.shtml)
- [NetSuite — How to Implement ERP in Healthcare](https://www.netsuite.com/portal/resource/articles/erp/erp-implementation-in-healthcare.shtml)
- [Priority Software — Role of ERP Systems in Healthcare](https://www.priority-software.com/resources/role-of-erp-in-healthcare/)
- [ERP Research — Best Hospital ERP Software / Healthcare ERP Requirements](https://www.erpresearch.com/industries/healthcare-life-sciences/hospitals)
- [HFMA — Premier's ERP solution for healthcare](https://www.hfma.org/operations-management/premiers-erp-solution-addresses-unique-needs-of-the-healthcare-industry/)
- [sysgenpro — Healthcare ERP Training Design for Clinical and Administrative Teams](https://sysgenpro.com/implementation/healthcare-erp-training-design-helping-clinical-and-administrative-teams-use-new-workflows)
- [Multiview ERP — ERP for Health Systems](https://multiviewcorp.com/industries/clinics-hospitals-and-health-systems)

### Hospital Management System
- [Taction Soft — Hospital Management System Development Guide](https://www.tactionsoft.com/blog/hospital-management-system-development-guide/)
- [Adrine — 15 Standard Modules in Hospital Management System](https://www.adrine.in/blog/hospital-management-system-modules-list)
- [Medinous — Hospital Management System: A Complete Guide](https://medinous.com/hospital-management-system-complete-guide/)
- [MocDoc — A detailed view of Hospital Management System](https://mocdoc.com/blog/a-detailed-view-of-hospital-management-system-hms)
- [MedSoftwares — What Is a Hospital Management System? Complete Guide 2026](https://www.medsoftwares.com/news/what-is-hospital-management-system-complete-guide-2026)
- [Saince — How a Modern HMS Improves Hospital Efficiency from Registration to Discharge](https://www.saince.com/blog/how-a-modern-hms-improves-hospital-efficiency-from-registration-to-discharge/)
- [SmartHealth Asia — Hospital Workflows Explained](https://smarthealthasia.com/blog/hospital-workflows/)
- [Glorium Technologies — HMS Features, Solutions, Modules](https://gloriumtech.com/hospital-management-system-features-solutions-modules/)

### Dentist Management System
- [Dentrix — All-in-One Dental Practice Management Platform](https://www.dentrix.com/)
- [tab32 — Cloud-Based Dental Practice Management](https://tab32.com/)
- [Planet DDS — Denticon Practice Management Software](https://www.planetdds.com/denticon/)
- [Eaglesoft (Patterson Dental)](https://www.pattersondental.com/cp/software/dental-practice-management-software/eaglesoft)
- [Fuzen — Dental Patient Management System Complete Guide](https://www.fuzen.io/posts/dental-patient-management-system-for-dental-clinics-complete-guide)
- [Adit — Top Features of Dental Practice Management Software](https://adit.com/top-features-dental-practice-management-software-2025)
- [Flex Dental — Dental Office Workflow](https://learn.flex.dental/flex-dental-seo-blogs/dental-office-workflow-boost-efficiency-patient-satisfaction)
- [Dental Recall System — Front-Desk Scripts, Workflows & KPI Tracker](https://dentalrecallsystem.com/)
- [Curve Dental — Guide to Modern Practice Management Software](https://www.curvedental.com/blog/modern-practice-management-software-for-general-dentistry)

### Emergency Department Information System
- [MEDHOST — EDIS (Emergency Department Information System)](https://www.medhost.com/edis-emergency-department/)
- [Medsphere — Emergency Department Information Systems: What Hospitals Need to Know](https://www.medsphere.com/blog/emergency-department-information-systems/)
- [Medsphere/Wellsoft — Emergency Department EDIS EHR](https://www.medsphere.com/solutions/emergency-department-edis/)
- [EPOWERdoc — Patient Tracking & EDIS Solutions](https://www.epowerdoc.com/edis-solutions/patient-tracking)
- [MedProjects — Why Hospitals Should Invest in an EDIS](https://medprojects.com/2017/08/emergency-department-information-system/)
- [VA — Emergency Department Integration Software (EDIS) User Guide](https://www.va.gov/vdl/documents/Clinical/Emergency_Dept_Integration_Software/edis_2_2_ug.pdf)
- [PMC/NIH — Improving emergency department patient flow](https://pmc.ncbi.nlm.nih.gov/articles/PMC5051606/)
- [PMC/NIH — Quantifying Dynamic Flow of ED Patient Managements: A Multistate Model](https://pmc.ncbi.nlm.nih.gov/articles/PMC7737449/)
- [PMC/NIH — Patient flow in emergency departments: umbrella review](https://pmc.ncbi.nlm.nih.gov/articles/PMC10913567/)

---

*End of document.*
