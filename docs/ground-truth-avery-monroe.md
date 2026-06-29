# Ground Truth — Avery Monroe Case (EvenUp Prototype Reference)

_Compiled 2026-06-28 from primary source files. Every value is cited; "(spec only — source silent)" marks items the build spec invented where the real docs have nothing to say. This file is read-only reference — do not edit the prototype code here._

---

## 1. Case Header Facts

| Field | Real Value | Source |
|---|---|---|
| Plaintiff | **Avery Monroe** | Stage 1 docx header; Case PDF p.1 |
| Date of Incident | **May 17, 2024** (at approximately **19:42 / 7:42 PM**) | Stage 1 docx (Incident Summary, SOL section); Case PDF p.1 |
| Case Type | **Motor Vehicle Accident** (UI label: "Motor Vehicle Collision") | Stage 1 docx; Case PDF p.1 |
| State of Incident | **FL (Florida)** | Stage 1 docx; Case PDF p.1 |
| Jurisdiction specifics | **I-95 Southbound at NW 79th Street, Miami-Dade County, Florida** | Stage 1 docx (Incident Summary) |
| Defendant — driver | **Samir Qureshi** | Stage 1 docx (multiple sections) |
| Defendant — employer/owner | **Lone Star Logistics, LLC** (Texas LLC, interstate freight, ~127 trucks) | Stage 1 docx (Defendant Commercial Entity) |
| Commercial entity? | **Yes** — commercial tractor-trailer (2021 Freightliner Cascadia, 53-ft trailer) | Stage 1 docx; `31_b_responses_to_interrogatories_to_lone_star` p.1 |
| Insurer (defendant BI) | **Great West Casualty Company** | Stage 1 docx (Insurance Coverage Snapshot); `31_b_responses_to_interrogatories_to_lone_star` p.3 |
| Defendant Policy Number | **GWC-LSL-2024-001** | Stage 1 docx; Stage 2 docx (Insurance & Claim Setup); both cite `31_b_responses_to_interrogatories_to_lone_star` p.3 |
| Policy Limits (defendant BI) | **$1,000,000 combined single limit (CSL)** + **$5,000,000 umbrella coverage** | Stage 1 docx; `31_b_responses_to_interrogatories_to_lone_star` p.3 |
| Medical Bills Total | **$71,155** | Case PDF p.1 (Financials right rail) |
| Primary Policy Limit (as shown in UI) | **$1,000,000** ("Remaining: $928,846 \| Primary Policy Limit: $1,000,000") | Case PDF p.1 Financials panel |
| Injury Severity (UI chip) | **Serious** (orange chip in case header) | Case PDF p.1 header |
| Injury Severity (AI Playbook output) | **"🟩🟩🟩 Moderate Severity"** — disc bulges cervical/lumbar spine, annular tear L5-S1, Type II SLAP tear right shoulder, PTSD/MDD/GAD | Stage 1 docx (Injury Severity section) |
| Status | **Open** | Case PDF p.1 (green "Open" chip next to case name) |
| Plaintiff's insurer | **State Farm Insurance** | Stage 1 docx (Insurance Coverage Snapshot); `01_Florida_Crash_Report` p.1 |
| Case updated timestamp (in UI) | "Case updated May 11 at 3:11 PM" | Case PDF p.1 |
| Plaintiff Attorney | (blank / dash "-" in the UI) | Case PDF p.1 Overview panel |

**Note on the policy limits framing:** The underlying interrogatory source says "**$1,000,000 combined single limit and $5,000,000 umbrella coverage**" — a CSL policy plus a separate umbrella, not "$1M per person / $5M total occurrence." The UI Financials panel displays it as "Commercial - $1,000,000/person $5,000,000/total" — that display label is the EvenUp UI's interpretation. The spec uses the UI display phrasing, which is acceptable for the prototype.

---

## 2. Stage 1 — Intake & Screening Fields (real values from source docx)

_Source: `Avery-Monroe-Stage 1_ Intake & Screening.docx` (generated 2025-12-16)_

| Field / Question | Real Answer (verbatim / condensed) | Source citation in doc |
|---|---|---|
| **Incident Summary** | "On May 17, 2024, at approximately 7:42 PM, a motor vehicle collision occurred on I-95 Southbound at NW 79th Street in Miami-Dade County, Florida. The incident involved a 2018 Honda CR-V driven by Avery Monroe and a 2021 Freightliner Cascadia tractor-trailer operated by Samir Qureshi. The accident occurred when Monroe slowed for traffic due to construction, and Qureshi struck the rear of her vehicle at 58 mph without applying brakes for 3.1 seconds prior to impact." | `01_Florida_Crash_Report` pp.1-2; `38_Vehicle_Expert_Report` p.2 |
| **Defendant is Commercial Entity** | "🟢 Yes (Lone Star Logistics, LLC + The vehicle involved…Lone Star Logistics, LLC, which is a Texas Limited Liability Company engaged in interstate freight transportation.)" | `01_Florida_Crash_Report` p.1; `31_b_responses_to_interrogatories_to_lone_star` pp.1,3; `32_b_Samir_Qureshi_Interrogatory_Responses` p.2; `33_b_qureshi_responses_to_requests_for_admission` p.2 |
| **Liability & Comparative Fault** | **Conclusion: Strong for Plaintiff.** Fault split: Samir Qureshi 80% (negligence, BAC 0.06%, THC positive, cell phone use, no braking 3.1 sec, overloaded vehicle 1,200 lbs, brakes 9,000 mi overdue); Lone Star Logistics 20% (negligent maintenance, negligent supervision). | `44_Deposition_Transcript_Samir_Qureshi_Detailed` p.6,9; `01_Florida_Crash_Report` pp.1-4; `38_Vehicle_Expert_Report` pp.2,47 |
| **Defendant Driving Large Vehicle** | "🟢 Yes — 2021 Freightliner Cascadia tractor-trailer with a 53-foot trailer… overloaded by approximately 1,200 pounds above the legal weight limit… 9,247 miles overdue for scheduled brake maintenance at the time of the collision." | `01_Florida_Crash_Report` pp.1-2; `38_Vehicle_Expert_Report` p.2; `44_Deposition_Transcript_Samir_Qureshi_Detailed` p.3 |
| **Property Damage Level** | "🟢 High Property Damage — severe rear-end damage, bent frame, airbag deployment; vehicle spun counterclockwise and made secondary contact with the center barrier wall." | `01_Florida_Crash_Report` pp.1-2 |
| **EMS at Scene** | Avery Monroe: Yes — transported by EMS to Jackson Memorial Hospital Trauma Center (ALS transport, IV therapy, Morphine Sulfate). Samir Qureshi: No — evaluated at scene, declined transport. | `02_EMS_Record` p.3; `03_EMS_Bills` p.1; `01_Florida_Crash_Report` pp.1-2 |
| **Injury Severity (Snapshot)** | "🟩🟩🟩 **Moderate Severity** — disc bulges in her cervical and lumbar spine, an annular tear at L5-S1, and a Type II SLAP tear in her right shoulder. These injuries have resulted in ongoing pain, functional limitations, and psychological distress, including diagnoses of PTSD, major depressive disorder, and generalized anxiety disorder." | `04_ER_Record_2` p.3; `20_Psychotherapy_Records` p.1 |
| **Highest Level of Treatment** | "🟩🟩🟩 **Interventional** — cervical epidural steroid injection C6-C7 on June 19, 2024 (Dr. Robert Martinez, South Florida Pain & Spine Specialists)." Other treatments: lumbar TFESI L5-S1 (07/10/2024), lumbar interlaminar ESI L4-L5 (08/14/2024), 43 PT sessions (05/20–11/29/2024), ER visit 05/17/2024, psychotherapy, cognitive/vestibular therapy. Right shoulder arthroscopy with SLAP repair **scheduled** 02/28/2025 (not yet performed). | `08_Pain_Management_Records_2` pp.3-4; `06_Physical_Therapy_Records` p.1; `04_ER_Record_2` p.1; `16_Orthopedic_Surgery_Records_2` p.4 |
| **Insurance Coverage Snapshot** | Defendant BI: Great West Casualty Company, Policy # GWC-LSL-2024-001, $1M CSL + $5M umbrella. Plaintiff's vehicle insurer: State Farm Insurance. **Two conflicting policy numbers for plaintiff's State Farm policy:** FL-M524-789-91-611 (crash report) and POL-2018-FL-789456 (ER bill). Claim #, adjuster contact: not in available documents. | `31_b_responses_to_interrogatories_to_lone_star` pp.3; `01_Florida_Crash_Report` p.1; `05_ER_Bill` p.3 |
| **SOL & Intake Decision** | State: Florida. DOI: 05/17/2024. **Computed SOL Expiration: 05/17/2026** (2-year FL SOL). Intake Decision: **🟢 Accept**. "Red flags: defendant driver BAC 0.06% + THC positive; equipment deficiencies; detailed medical records not yet fully obtained." | `01_Florida_Crash_Report` p.1; `04_ER_Record_2` p.1; `31_b_responses_to_interrogatories_to_lone_star` p.3; `38_Vehicle_Expert_Report` p.47 |

---

## 3. Stage 2 — Investigations Fields (real values from source docx)

_Source: `Avery-Monroe-Stage 2_ Investigations _ Pre-Suit Development (MVA Cases).docx` (generated 2025-12-16)_

| Field / Question | Real Answer (verbatim / condensed) | Source citation in doc |
|---|---|---|
| **Police / Crash Report Stack** | "✅ Obtained — Complete. Agency: Miami-Dade Police Department. Report/Incident #: **2024-05-17-1942-A79**. Officer: Michael Rodriguez, Badge 4782. Filename: 01_Florida_Crash_Report copy 3.pdf." Note: no explicit confirmation it's the final version; recommends contacting MDPD for supplementals. | `01_Florida_Crash_Report` pp.1,3 |
| **CAD / Dispatch Log** | "🟠 Partial — Written CAD/Dispatch Logs: Partial. Call Summaries: ❌ Absent." Recommends FOIA to Miami-Dade Fire Rescue (incident # 2024-58742, window 19:43–20:15). | `02_EMS_Record` p.1 |
| **Parties & Vehicles Index** | 3 parties: (1) Avery Monroe — 2018 Honda CR-V, State Farm Insurance, contact present; (2) Samir Qureshi — 2021 Freightliner Cascadia, insurer not stated in docs, contact present; (3) Lone Star Logistics, LLC — 2021 Freightliner Cascadia, Great West Casualty GWC-LSL-2024-001, contact present. **Address discrepancies** between crash report and interrogatory responses for Qureshi and Lone Star Logistics — flagged for investigation. | `01_Florida_Crash_Report` p.1; `32_b_Samir_Qureshi_Interrogatory_Responses` p.1; `31_b_responses_to_interrogatories_to_lone_star` pp.1,3 |
| **Insurance & Claim Setup** | Defendant BI: Great West Casualty, GWC-LSL-2024-001, $1M CSL + $5M umbrella. Plaintiff UM/UIM/PIP/MedPay: State Farm, Policy # POL-2018-FL-789456 (from ER bill). Claim # and adjuster: not available. **Incomplete — requests needed.** | `31_b_responses_to_interrogatories_to_lone_star` p.3; `05_ER_Bill` p.3 |
| **Scene / Vehicle Media Inventory** | Scene photos: **Present** (Photograph #765, #578). Vehicle Damage Photos: **Present** (Photograph #765, #578 — vehicle damage assessment). Third-Party Video: **Present** — forward-facing dashcam footage from V2 (defendant's truck). Missing: additional scene angles, close-ups, skid marks, interior photos. Request language provided for third-party video. | `01_Florida_Crash_Report` pp.9-10; `33_b_qureshi_responses_to_requests_for_admission` p.3 |
| **Witness Roster & Contactability** | **8 eyewitnesses** listed from crash report (Witness #1 through #8) — all have NO contact info, all Partial status. Plus: Avery Monroe (Plaintiff), Samir Qureshi (Defendant), David Martinez (Corporate Rep, Lone Star — no contact), James Mitchell (Paramedic, partial), Maria Rodriguez (EMT, partial), Officer Michael Rodriguez (Investigating Officer, no contact). | `01_Florida_Crash_Report` pp.3-11; `02_EMS_Record` p.3; multiple |
| **Early Medical Packet & Bills** | EMS Run Sheet: Complete. ER Records: Complete. Imaging Reports: Partial. First 2-4 Weeks Treatment Notes: Partial. Bills/Ledgers: Partial. **Open Question: treatment gap of approximately 29 days** between ER discharge (05/17/2024) and first cognitive vestibular therapy (06/15/2024) — exceeds the 7-day threshold. First PT session was June 25, 2024 (~38 days post-accident). | `02_EMS_Record` p.1; `04_ER_Record_2` p.1; `10_Diagnostic_Imaging_Records_2` p.2; `18_Cognitive_Vestibular_Therapy_Records_2` p.3 |
| **Property Damage & Vehicle Custody** | Tow/Impound: Not secured. Repair Estimate: Not secured. Total-Loss Paperwork: Not secured. Rental Receipts: Not secured. EDR/Black-Box: **Partially secured** — ECM data analysis in `38_Vehicle_Expert_Report` (58 mph, no braking 3.1 sec). Recommended next requests: tow yard release, carrier estimate/photo set, EDR preservation/inspection letter. | `38_Vehicle_Expert_Report` p.2; `01_Florida_Crash_Report` p.2 |

---

## 4. Bad Facts / Key Facts (real values from source docx)

_Source: `Avery-Monroe-Bad Facts _ Key Facts.docx` (generated 2026-04-03)_

### Prior Injury (verbatim from Pre-Existing Conditions section)

> "🔴 Prior Injury — Patient presented to Emergency Department via EMS on **August 15, 2022**, following a fall from ladder while performing home repairs. Patient fell approximately 8 feet, landing on left foot/ankle with secondary head impact on concrete. Brief confusion at scene with no reported loss of consciousness. Underwent ORIF on left ankle due to **closed bimalleolar fracture of left ankle (Weber Type B) with associated grade I concussion**." Source: `22_Prior_Unrelated_Injury_Medical_Bill` p.3

### Pre-Existing Degenerative Changes (NOT from the 2022 incident)

> "🟡 Degenerative Change(s) or Prior Condition(s) Affecting the Same Body Part:
> Cervical Spine X-ray: **Degenerative changes at C5-C6.** Date: 05/17/2024.
> Lumbar Spine X-ray: **Mild degenerative disc disease L4-L5 and L5-S1.** Date: 05/17/2024."
> Source: `04_ER_Record_2` p.3

### TBI Identifier

> "🔴 Diagnosed TBI — Post-concussion syndrome | Date: 05/17/2024 | Provider: Dr. Chen. Post-concussion syndrome, vestibular dysfunction post-MVA | Date: 06/15/2024 | Provider: Miami Rehabilitation Center."
> Note: "The patient also had a prior concussion diagnosis from August 15, 2022, associated with a fall from a ladder." Source: `06_Physical_Therapy_Records` p.15; `22_Prior_Unrelated_Injury_Medical_Bill` p.3

### IME Causation Characterization

> "IME physician: Characterized as both aggravation and new injury — 'The imaging findings show degenerative changes that may have been present before the accident. The disc bulges are mild and commonly seen in asymptomatic individuals. The SLAP tear could be traumatic or degenerative in origin. The annular tear at L5-S1 is the only finding clearly suggestive of acute trauma.'" Source: `39_IME_Report` p.38

### Case Detractor Flags

- **🔴 Delayed Care** — First documented PT session June 25, 2024 (~38 days post-incident). Source: `06_Physical_Therapy_Records` p.8
- **🔴 Prior Injuries vs Documented Aggravation** — left ankle fracture + concussion from 2022; "no clear documentation of how this prior injury was aggravated by the current motor vehicle accident." Source: `04_ER_Record_2` p.1
- **🔴 Inconsistent Symptom Notes** — cervical spine pain 7-8/10 (June 25) vs 6-7/10 (June 30). Source: `06_Physical_Therapy_Records` pp.8-9
- Note: "Limited Property Damage" flag in detractors is contradicted by the Bad Facts "Bad Facts — Limited Property Damage" section which says "✅ NO LIMITED PROPERTY DAMAGE DOCUMENTED" based on crash report/EMS.

### Bad Facts Cleared

- Substance Use: None for plaintiff
- Seatbelt: Worn (restrained driver per EMS, ER, and deposition)
- Disputed Liability: Not in dispute (consistent rear-end narrative)

---

## 5. Real Document / Citation Source Names

As they appear in the source docx files (full names with " copy 3" suffix on most):

| Short ID (spec) | Full filename in source docs | Notes |
|---|---|---|
| `01_Florida_Crash_Report` | `01_Florida_Crash_Report copy 3.pdf` | Miami-Dade PD, Report # 2024-05-17-1942-A79, Officer Rodriguez Badge 4782 |
| `02_EMS_Record` | `02_EMS_Record copy 3.pdf` | EMS Run Sheet, incident # 2024-58742 |
| `03_EMS_Bills` | `03_EMS_Bills copy.pdf` | (no " copy 3") |
| `04_ER_Record_2` | `04_ER_Record_2 copy 3.pdf` | Jackson Memorial Hospital ER |
| `05_ER_Bill` | `05_ER_Bill copy 4.pdf` | (copy 4; source of POL-2018-FL-789456) |
| `06_Physical_Therapy_Records` | `06_Physical_Therapy_Records copy 4.pdf` | Advanced PT & Sports Medicine; 43 sessions |
| `08_Pain_Management` | `08_Pain_Management_Records_2 copy 3.pdf` | South Florida Pain & Spine Specialists, Dr. Martinez |
| `10_Diagnostic_Imaging` | `10_Diagnostic_Imaging_Records_2 copy 3.pdf` | |
| `11_Diagnostic_Imaging_Bill` | `11_Diagnostic_Imaging_Bill copy 3.pdf` | |
| `13_Anesthesia` | `13_Anesthesi...` (truncated in UI) | Visible in case file list |
| `15_Surgical_Consult` | `15_Surgical_C... copy 3.pdf` (truncated in UI) | ACDF estimate $85K; `16_Orthopedic_Surgery_Records_2 copy 3.pdf` also present |
| `18_Cognitive_Vestibular` | `18_Cognitive_Vestibular_Therapy_Records_2 copy 3.pdf` | Miami Rehabilitation Center |
| `20_Psychotherapy` | `20_Psychotherapy_Records copy 3.pdf` | Miami Mental Health Center; PTSD/MDD/GAD |
| `22_Prior_Unrelated` | `22_Prior_Unrelated_Injury_Medical_Bill copy 3.pdf` | 08/15/2022 ladder fall |
| `30_Complaint` | `30_Complaint_for_Damages copy 3.pdf` | |
| `31_a_interrogatories` | `31_a_interrog...` (truncated in UI) | |
| `31_b_responses_to_interrogatories_to_lone_star` | `31_b_responses_to_interrogatories_to_lone_star copy 3.pdf` | Key source for GWC policy # and limits |
| `32_a_Interrogatories` | `32_a_Interrog...` (truncated in UI) | Monroe interrogatories |
| `32_b_Samir_Qureshi_Interrogatory_Responses` | `32_b_Samir_Qureshi_Interrogatory_Responses copy 3.pdf` | |
| `33_a_RFA` | `33_a_RFA_Re...` | |
| `33_b_qureshi_responses_to_requests_for_admission` | `33_b_qureshi_responses_to_requests_for_admission copy 3.pdf` | Qureshi admits acting within scope of employment |
| `35_a / 35_b` | `35_a_RFP_Ind...`, `35_b_Qureshi...` | |
| `36_a / 36_b` | `36_a_RFP_Cor...`, `36_b_Lone_St...` | |
| `38_Vehicle_Expert_Report` | `38_Vehicle_Expert_Report copy 3.pdf` | ECM data, overload, brake analysis |
| `39_IME_Report` | `39_IME_Report copy 3.pdf` | Defense IME; causation characterization |
| `40_Subpoena` | `40_Subpoena...` | |
| `42_deposition_avery_monroe` | `42_deposition_transcript_avery_monroe copy 3.pdf` | |
| `43_deposition_corporate_rep` | `43_deposition_transcript_corporate_representative copy 3.pdf` | |
| `44_deposition_qureshi` | `44_Deposition_Transcript_Samir_Qureshi_Detailed copy 3.pdf` | |

**Total case files: 36** (as shown in the EvenUp UI).

**IMPORTANT: There is NO file named `Declarations_Page` or any dec page in the case file list.** The spec's `Declarations_Page` citation source is invented. See §6.

---

## 6. The Policy Number Conflict

### What the real sources show

The conflict is over the **plaintiff's (Avery Monroe's) vehicle insurance** with State Farm, not the defendant's policy:

**Candidate A:** `FL-M524-789-91-611`
- Source: `01_Florida_Crash_Report copy 3.pdf` (p.1)
- Context: crash report lists plaintiff's vehicle insurance as State Farm, policy # FL-M524-789-91-611
- Cited in Stage 1 docx: "Policy Number: FL-M524-789-91-611 (from crash report)"

**Candidate B:** `POL-2018-FL-789456`
- Source: `05_ER_Bill copy 4.pdf` (p.3) — **this is the ER Bill file, NOT `04_ER_Record_2`**
- Context: ER bill lists "Insurance ref POL-2018-FL-789456 on file"
- Cited in Stage 1 docx: "Policy Number: POL-2018-FL-789456 (from ER bill)"
- Also appears in Stage 2 docx (Insurance & Claim Setup table) as the sole policy number listed for plaintiff's State Farm UM/UIM coverage, citing `05_ER_Bill copy 4.pdf (p.3)`

**The defendant's Great West Casualty policy has ONE number only:** `GWC-LSL-2024-001` — no conflict.

### Corrections to the spec's §6 conflict data

| Spec claim | Real value |
|---|---|
| Candidate A snippet: "Policy No. FL-M524-789-91-611, **Great West Casualty**" | **Wrong carrier.** FL-M524-789-91-611 is plaintiff's **State Farm** policy number. Great West Casualty's policy number is GWC-LSL-2024-001. |
| Candidate B source: "`04_ER_Record_2` p.1" | **Wrong file.** Real source is **`05_ER_Bill` p.3** (the ER billing file, not the ER medical record). |
| Framing: "Insurance — Policy Number" (ambiguous about whose) | Source docs make clear this is the **plaintiff's vehicle insurance** (State Farm) policy number — not the defendant's. |

---

## 7. UI Style — EvenUp Real Product

_Grounded in `Case_ Avery Monroe - EvenUp.pdf` (3 pages) and `Cases - EvenUp - new-case-creation.pdf` (1 page) and `Case_ Avery Monroe - EvenUp - ai-playbook-list.pdf` (1 page)._

### Overall Layout (Case View)

The real product is a **2-column layout** on a white/near-white canvas:

- **Top bar:** Full-width white bar. Left: breadcrumb "Cases > Avery Monroe" (small gray text). Center: "Case updated May 11 at 3:11 PM | ⟳ Update with AI" (blue link text for "Update with AI"). Right: "Request" button, avatar initials chips (SP / HY / ES), "⋮" kebab menu.
- **Case header (below top bar):** "Avery Monroe **[Open]**" — case name is large bold dark text (~28-32px), "Open" is a small green chip inline. Below: "05/17/2024 • Motor Vehicle Collision • Florida • Injury Severity **[Serious]**" — the "Serious" chip is a small orange/amber rounded pill.
- **Tabs (horizontal):** Overview | Timeline **87** | Medical Bills | Agents | AI Playbooks | Activity. Active tab ("Overview") has a blue underline. "Timeline" has a badge count (87). The tab strip is flush-width, light gray background, each tab in gray text except active.
- **Main column (left ~55%):** Has a sub-tab row: "Overview | Plaintiff | 1 | Defendant | 1 | Policy | 1 | Recipient" (each with numeric badge). Below: a white card with case fields (Date of Incident, Case Type, State of Incident, Creator, Plaintiff Attorney). Then "Generated Documents" table. Then "Care Timeline" section.
- **Right rail (~40%):** Cards stacked vertically: Case Companion → Missing Docs Check → Financials → Agents.

### Right Rail Cards (detailed)

- **Case Companion:** "Ask Companion" button (blue outlined). Input field "Ask a question and use @ to prioritize sources…". Toolbar: Prompts | Person | Label | Paperclip | "Balanced ▾" dropdown | send arrow. Quick action chips: "Case strengths" | "Recommendations for future treatments".
- **Missing Docs Check:** Warning triangle (orange/amber). "3 providers missing documentation. **View Results**" (blue link). "Last ran Dec 16, 2025 | ▶ Run" button.
- **Financials:** "View Bills" button (blue outlined). "Medical Bills: **$71,155**" (bold right-aligned). Green progress bar (narrow fill, small fraction of total). "Remaining: $928,846 \| Primary Policy Limit: $1,000,000". Then: "Great West Casaulty Company - Bodily Injury (3rd Party) **Primary** [edit icon]" / "Other (Other)" / "Commercial - $1,000,000/person $5,000,000/total".
- **Agents:** "Launch" button (blue outlined). List: Treatment Check-In, Balance Verification, Records Status Follow-Up, Liability and Coverage Verification, Opening a Claim — each with icon, last-call timestamp, "Completed" chip (light green bg), scheduled time. "View More" button at bottom.

### Strengths & Weaknesses Section (in main column, below docs)

Cards side by side. "Interventional Treatment Recommendations" | "Negative Diagnostic Tests" | "Prior Incidents" (accordion rows with ▲▼ sort arrows). Source chips: numbered blue squares "1 08_Pain_Manageme..." "2 08_Pain_Manageme..." "3 08_Pain_Manageme..." "4 04_ER_Record_2 co..." + "View all".

### Case Files Section

Table: "Uploaded File Name | File Type | Associated Expert Review". Rows: filename (truncated, with small blue document icon) | .pdf | Standard Demand. "Total: 36 Files" at bottom.

### Colors (observed in PDF)

- **Background:** White or very near-white
- **Case name:** Dark charcoal/near-black, bold
- **"Open" chip:** Green — consistent with spec's `success` color
- **"Serious" chip:** Orange/amber — consistent with spec's `warning` severity orange
- **Active tab underline:** Bright blue — consistent with spec's `brand-blue`
- **"Update with AI," "View Results," "View Bills," "+ Add Plaintiff" links:** Bright blue
- **Primary action buttons ("Continue to Case", "Run All"):** Solid dark blue background, white text
- **Secondary/outlined buttons ("Request a Document", "Ask Companion", "View Bills", "Launch", "Rerun", "Latest Result"):** White with blue border/text
- **Document icons in file list:** Blue (not violet/purple — the spec's `doc-icon: #6F42C1` violet is NOT confirmed by the UI; the icons appear blue)
- **"Completed" chips (Agents section):** Light green background, darker green text — consistent with spec's `success`
- **Warning (Missing Docs):** Orange triangle icon
- **Progress bar:** Green fill on light gray track

### Typography (observed)

The UI is **definitively sans-serif throughout** — no serif typeface in the app at all. Inter or system-ui sans appears accurate. Font weights: case name ~700 (bold), section headers ~600 (semibold), body ~400. Spec's typography guidance is consistent with what's observed.

### AI Playbook List UI

- Same header/tabs as case view (tabs: Overview | Timeline 87 | Medical Bills | Agents | **AI Playbooks** [active] | Activity)
- Info banner (light blue bg): "If auto-run is enabled, the AI Playbook will be automatically run when new cases are created and daily when new files are uploaded." + "▶ Run All" button (blue)
- Sub-tabs: "Published Results" | "Test Results"
- Table: Name (blue hyperlink) | Status | Last Run | Run Type | Actions
- Rows:
  - Bad Facts / Key Facts | Complete | 3 months ago | Auto Run | [Rerun] [Latest Result]
  - Cast of Characters + Doc Review | Not Run | Not run | [Run on Demand] [Run] [Latest Result grayed]
  - Pinned AI Playbook (MVC) | Complete | 4 months ago | [Run on Demand] | [Rerun] [Latest Result]
  - Stage 1: Intake & Screening | Complete | 6 months ago | [Run on Demand] | [Rerun] [Latest Result]
  - Stage 2: Investigations / Pre-Suit Development (MVA Cases) | Complete | 6 months ago | [Run on Demand] | [Rerun] [Latest Result]
- "Created by EvenUp • Edit AI Playbook" under each name (gray, small)
- Status "Complete" = green text; "Not Run" = gray text
- Buttons: "Rerun" (outlined, with refresh icon), "Latest Result" (outlined, with download icon); "Run" (blue play icon text); "Run All" (solid blue + play icon)

### New Case Creation UI

**This is a simple form — NOT a document upload interface.**

Page structure:
- "← Back" link (blue)
- "Create Case" (large bold heading)
- "All fields marked with * are required." (small gray text)
- **Card 1 — "Case Details":**
  - Row: "* Case Type" (dropdown) | "* Date of Incident" (date picker, calendar icon)
  - Row: "State of Incident" (dropdown, full width, not required)
- **Card 2 — "Plaintiff Information":**
  - Row: "* First Name" (text) | "* Last Name" (text)
  - Row: "* Pronoun" (dropdown) | "Role" (dropdown, not required)
  - Row: US flag "+1" phone country | "Phone Number" (text)
  - "+ Add Plaintiff" (blue text link)
- **Footer:** "Request a Document" (outlined button) | "Continue to Case" (solid blue button)

**No document upload, no file attachment, no AI Autofill button** on the real new-case-creation screen. The "Run AI Autofill" entrance concept in the prototype is an **addition** to the real UI flow, not a reproduction of it.

### Stage Pipeline / No-Stage-Pipeline Note

The real current-portal UI (what the PDFs show) has **NO stage pipeline indicator** in the case header. The stage pipeline (Lead → Intake → Investigations → Demand → Litigation → Resolution) is a SOW-specific feature that the prototype adds, based on assumptions about SOW's design. The PRD explicitly labels this as an assumption (Appendix D). The prototype's stage pipeline is correct to include — it just isn't visible in the current portal screenshots.

---

## 8. Discrepancies vs. Build Spec §6

Listed in order of impact on the prototype.

### Critical (will break demo accuracy if wrong)

**1. SOL Expiration: 05/17/2026 (real) vs. 05/17/2028 (spec)**
- Source says: "Computed SOL Expiration: 05/17/2026" — Florida's personal injury SOL changed from 4 years to 2 years in 2023 (HB 837, effective March 2023). The real AI Playbook correctly computed 2 years.
- Spec says: "05/17/2028 (FL 4-yr from DOI)"
- Recommendation: **Use 05/17/2026** (2-year FL SOL). Leaving 2028 in the prototype is demonstrably wrong for a Florida 2024 case.

**2. `Declarations_Page` citation source does not exist in the case files**
- The spec uses `Declarations_Page p.1` as the primary citation for Insurance — Policy Limit (the demo's citation-peek moment). No such file exists in the 36 case files.
- Real source for defendant BI policy limits: `31_b_responses_to_interrogatories_to_lone_star` p.3
- Recommendation: **Use `31_b_responses_to_interrogatories_to_lone_star` as the citation source** for policy limits in the demo, or keep `Declarations_Page` as a plausible-but-illustrative source (since a dec page would be a natural source in a real case — it's simply not in this specific file set). If keeping illustrative, note it explicitly in the prototype data file comment.

**3. Policy Number conflict Candidate A snippet incorrectly attributes FL-M524-789-91-611 to Great West Casualty**
- Real: FL-M524-789-91-611 is the plaintiff's (Avery Monroe's) State Farm policy number from the crash report. Great West Casualty's number is GWC-LSL-2024-001.
- Spec snippet: "Policy No. FL-M524-789-91-611, Great West Casualty"
- Recommendation: **Fix the snippet** to: "Policy No. FL-M524-789-91-611 — State Farm Insurance (Monroe vehicle)" or frame the conflict as being about the plaintiff's UM/PIP policy number rather than implying it's the defendant's.

**4. Candidate B source is `05_ER_Bill`, not `04_ER_Record_2`**
- Real: POL-2018-FL-789456 appears in `05_ER_Bill copy 4.pdf` p.3
- Spec says: source `04_ER_Record_2` p.1
- Recommendation: **Change to `05_ER_Bill`** in the mock data.

### Significant (affects field accuracy)

**5. Highest Level of Treatment: Interventional (real) vs. Surgical (spec)**
- Real: "🟩🟩🟩 Interventional" — epidural steroid injections (cervical and lumbar, three procedures). ACDF is only "proposed/recommended" and not yet performed. Right shoulder SLAP repair scheduled 02/28/2025.
- Spec: "Surgical — ACDF C5-C6 recommended (~$85,000 est.)"
- The $85K figure IS real (from the surgical consult cost estimate shown in Strengths & Weaknesses). But the treatment level label should be "Interventional," not "Surgical."
- Recommendation: **Change value to "Interventional — epidural steroid injections (cervical C6-C7 + lumbar); ACDF C5-C6 recommended (~$85,000 est., not yet performed)"**. This is more accurate and still references the compelling $85K figure.

**6. Prior injury: Left ankle + concussion (real) vs. "possible prior cervical" (spec)**
- Real: 08/15/2022 — fall from ladder ~8 feet; closed bimalleolar fracture of left ankle (Weber Type B), ORIF performed; grade I concussion (head impact on concrete). NO cervical injury from 2022.
- The cervical C5-C6 degenerative changes are noted on 05/17/2024 imaging as pre-existing degenerative (age-related) changes — not from the 2022 incident.
- Spec: "Prior incident 08/15/2022 (fall from ladder) — possible prior cervical"
- Recommendation: **Change to "Prior incident 08/15/2022 (fall from ladder, ~8 ft) — left ankle bimalleolar fracture (ORIF) + grade I concussion. Cervical C5-C6 degenerative changes noted on 05/17/2024 imaging as pre-existing (age-related)."**

**7. Treatment gap: 29-day gap EXISTS (real) vs. "no treatment gap" (spec)**
- Real Stage 2 doc: "treatment gap of approximately 29 days between the ER discharge (05/17/2024) and the first cognitive vestibular therapy session (06/15/2024). This gap exceeds the 7-day threshold and should be investigated further."
- Spec Stage 2: "Early Medical Packet & Bills | Continuous PT (43 visits); bills $71,155; **no treatment gap**"
- Recommendation: **Change to note the gap**: "bills $71,155; 29-day gap between ER (05/17) and first follow-up therapy (06/15) — flagged."

### Notable (demo verisimilitude)

**8. Vehicle damage photos: Present (real) vs. "missing" (spec)**
- Real Stage 2: Vehicle damage photos ARE present (Photograph #765, #578, vehicle damage assessment). Dashcam footage from defendant's truck is also present.
- Spec: "Scene photos present; vehicle-damage photos missing | missing"
- Recommendation: If you want a `missing` field for dramatic effect, use a different item. Real missing items: tow/impound records, repair estimate, total-loss paperwork, rental receipts. Use "Scene/Vehicle Media Inventory | scene photos + dashcam present; **vehicle interior photos, skid-mark photos missing**" for accuracy.

**9. Witness count: 8 eyewitnesses (real) vs. "1 witness" (spec)**
- Real: 8 eyewitnesses from crash report, all with no contact info (partial). Plus corporate rep, paramedics, EMT, officer — all partial.
- Spec: "1 witness — unreached | needs_review"
- Recommendation: **Either keep "1 witness" as illustrative simplification (note it in code comments), or use "8 eyewitnesses — contact info absent for all; next step: check supplemental sheets."**

**10. Crash Report #: Real value now confirmed**
- Real: `2024-05-17-1942-A79` (from Stage 2 doc)
- Spec: "(illustrative)"
- Recommendation: **Use the real crash report number** `2024-05-17-1942-A79` instead of an illustrative value.

**11. Injury Severity label inconsistency in sources**
- The EvenUp UI chip (case PDF) shows "Serious" — this is what the prototype should display and the spec uses it correctly.
- The Stage 1 AI Playbook output says "🟩🟩🟩 Moderate Severity." This is a different rating scale (the playbook's internal 3-tier severity system vs. the UI's dropdown value).
- Recommendation: **Keep "Serious" in the prototype** — it matches the real UI chip. The playbook's "Moderate Severity" label is the AI Playbook's internal prose output, not the case field value.

**12. Liability Conclusion value understated in spec**
- Spec: "Defendant at fault (rear-end; citation issued)"
- Real conclusion: "**Strong for Plaintiff.** Qureshi: BAC 0.06%, THC positive, cell phone use, 58 mph with no braking 3.1s, overloaded vehicle 1,200 lbs, brakes 9,247 mi overdue." Plus Lone Star Logistics 20% fault for negligent maintenance/supervision.
- Recommendation: Keep spec's simplified value for the mock data (it's a summary), but the "needs_review / medium" status is not well-supported by the source — the real conclusion is definitively strong for plaintiff. Consider changing status to `auto_accepted / high` for Liability Conclusion, or flag for needs_review only on the defendant impairment/equipment sub-issue.

---

_End of ground truth. Last verified against source files: 2026-06-28._
