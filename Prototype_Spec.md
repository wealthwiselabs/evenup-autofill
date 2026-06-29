# EvenUp AI Autofill — Prototype Build-Spec

_Created 2026-06-28. FE-only clickable React prototype for the EvenUp "AI Orchestration PM" case study. Companion to the PRD (`Dropbox/.../company_research/EvenUp/case_study/AI_Autofill_PRD.md`). This doc is the single source of truth for the build session — it pins down screens, components, mock data, and the demo click-path so nothing is re-derived._

> **Decisions locked:** Clickable React app (live demo) · full **7-moment** flow (a scripted New-Case cold open ⓪ + the 6 core moments) on **one case (Avery Monroe)** · **2 core pages** (Intake field view, Investigations field view) + **1 lightweight entrance page** (New Case / AI Autofill), with interactions layered · match **EvenUp's real product UI** (light, card-based, blue/indigo accents) · mock data grounded in the **real Avery Monroe case** · all client-side, no backend.

---

## 0. Reference materials

All sources live in `/Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/`. These are the authoritative inputs behind this spec — consult them when a value, label, or UI detail is ambiguous.

| File | What it grounds |
|---|---|
| [AI Orchestration PM_Case Study.pdf](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/AI Orchestration PM_Case Study.pdf>) | The case-study prompt this prototype answers |
| [AI_Autofill_PRD.md](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/AI_Autofill_PRD.md>) | The PRD — three gaps, field model, scope (companion doc) |
| [Case_ Avery Monroe - EvenUp.pdf](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Case_ Avery Monroe - EvenUp.pdf>) | Real EvenUp case-view UI → design system (§3) + shell layout (§4) |
| [Cases - EvenUp - new-case-creation.pdf](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Cases - EvenUp - new-case-creation.pdf>) | Real new-case-creation screen → Moment ⓪ (New Case page) |
| [Case_ Avery Monroe - EvenUp - ai-playbook-list.pdf](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Case_ Avery Monroe - EvenUp - ai-playbook-list.pdf>) | Real AI-playbook list UI → Agents/stage framing |
| [Avery-Monroe-Stage 1_ Intake & Screening.docx](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Avery-Monroe-Stage 1_ Intake & Screening.docx>) | Source for Stage-1 field set (§6) |
| [Avery-Monroe-Stage 2_ Investigations _ Pre-Suit Development (MVA Cases).docx](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Avery-Monroe-Stage 2_ Investigations _ Pre-Suit Development (MVA Cases).docx>) | Source for Stage-2 field set (§6) |
| [Avery-Monroe-Bad Facts _ Key Facts.docx](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Avery-Monroe-Bad Facts _ Key Facts.docx>) | Source for prior-injury / bad-fact fields |
| [Avery-Monroe-AI Playbook (MVC).docx](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/Avery-Monroe-AI Playbook (MVC).docx>) | Stage logic / what AI surfaces per stage |
| [PI_Domain_Primer.md](</Users/esun/Library/CloudStorage/Dropbox/Career/Job_Search/company_research/EvenUp/case_study/PI_Domain_Primer.md>) | Personal-injury domain background (terms, treatment, liability) |

---

## 1. Goal & demo context

**What it proves:** that AI Autofill turns SOW into a case record staff trust — every field a cited, confidence-scored fact, surfaced for the current stage, with deterministic conflict resolution and surgical refresh. (Closes the PRD's three gaps: legible/cited, facts-not-summaries, surgical refresh.)

**Audience:** EvenUp panel — HM (Director of Product), her boss (VP of Product), a peer PM. Not deeply technical. The prototype is **walked through live** and/or screenshotted into the deck.

**The demo click-path narrative (the spine — rehearse this):**
0. Click **＋ New Case** → the **New Case / AI Autofill** page: case documents already attached (real doc names) → click **✦ Run AI Autofill** → a short scripted progress pass ("18 fields from 36 documents") → lands on the populated Intake view. *(Shows the input → output: docs in, a cited case record out.)*
1. Open Avery Monroe → the **Intake & Screening field view**: most fields calm/auto-accepted with citations; a **"Needs review (3)"** cluster up top.
2. Click **Policy Limit** → inline **citation peek** (dec-page snippet) → confirm in one click. *("Every value traces to a document — trust at a glance.")*
3. Open the **Policy Number conflict** → two candidate values from two sources; source-authority picked the default; resolve. *("When docs disagree, resolution is deterministic and explainable.")*
4. **Bulk-approve** the 14 clean fields in one action; flagged ones still need a touch. *("Clean fields cost the case manager no time.")*
5. **Advance the stage** Intake → Investigations → the field set **re-surfaces automatically** + a **"what's new since your last review"** digest. *(The hero moment — zero manual pinning.)*
6. A **new PT note arrives** → only treatment/impact fields badge **"updated"**; policy fields untouched. *("Surgical refresh, not a full re-run.")*

---

## 2. Tech & constraints

Match the established prototype scaffold (Comfy / Anthropic builds on the NAS):

- **React 19 + TypeScript + Vite + Tailwind 3**
- **react-router-dom** for the screen/stage flow · **zustand** for app state (field data, statuses, review queue) · **lucide-react** for icons · **clsx** for conditional classes
- **100% client-side.** All mock data in one TS module (`src/data/averyMonroe.ts`). **No backend, no auth, no real extraction.** "Autofill" and "new doc arrives" are scripted state transitions.
- Runs via `npm run dev` (localhost); deployable to GitHub Pages if a shareable URL is wanted.
- **Screen-share-friendly:** target 1280–1440px wide; legible at projector zoom; no tiny text.

**Scope reality:** the flow is **7 demo moments over 2 core pages + 1 lightweight entrance page**. Build two core page components (Intake, Investigations) sharing one app shell + one field-row component; the citation peek, conflict resolve, bulk-approve, and smart-trigger are **interactions/state on those pages**, not separate routes. The **New Case / AI Autofill** entrance (Moment ⓪) is a single extra page whose "extraction" is pure scripted theater over the existing mock data — no real parsing. This keeps the build small and the demo a single rehearsable path.

**Routing & entry:** the app opens by default on the populated Intake case view (`/case/avery-monroe`). A **`＋ New Case`** button in the shell launches the cold open (`/new-case`); running autofill there navigates back to the populated Intake. A zustand flag (`autofillComplete`) gates the transition; a small **Skip ▸** affordance on the New Case page lets a live walkthrough jump straight to Intake. Refresh resets state (acceptable per §9).

---

## 3. Design system — match EvenUp's real product UI

Grounded in EvenUp's actual case-view UI (observed) + brand. **Light, clean, card-based, professional.**

**Important:** the EvenUp *app* uses a **bold sans** UI (the marketing site's PT Serif is marketing-only — do NOT use serif in the app).

### Colors
| Token | Hex | Use |
|---|---|---|
| `canvas` | `#F8F9FA` | page background |
| `surface` | `#FFFFFF` | cards, panels, rows |
| `border` | `#E9ECEF` / `#DEE2E6` | card + row borders |
| `text` | `#212529` | primary text |
| `text-muted` | `#6C757D` | labels, secondary |
| `brand-blue` (primary action) | `#0D6EFD` | primary buttons, links, active tab |
| `brand-blue-2` (accent) | `#4370F5` | highlights, focus, "AI" accents |
| `doc-icon` | `#6F42C1` | document/source icons (violet, as in real UI) |
| **Status / traffic-light confidence** | | |
| `success` (auto-accepted / high) | `#198754` on `#D1E7DD` | green chip |
| `warning` (needs review / medium) | `#B8860B` text on `#FFF3CD`; severity chip orange `#FD7E14` | amber chip |
| `danger` (conflict / low) | `#DC3545` on `#F8D7DA` | red chip |
| `missing` | `#6C757D` outline on `#FFFFFF` | gray outline chip |

### Typography
- **UI font:** `Inter` (or system-ui sans) throughout — matches the real product. Weights: 600/700 headers, 400/500 body.
- Case name (`Avery Monroe`) = bold ~24px. Section titles = bold ~14–16px. Field labels = 13px muted. Field values = 14px text.

### Shape & components
- Cards: `surface`, 1px `border`, `rounded-lg` (8px), subtle shadow, bold section title with optional count badge.
- Chips/status: `rounded-full`, 11–12px, colored light bg + colored text + small leading icon (lucide).
- Buttons: primary = `brand-blue` bg / white / `rounded-md` (6px); secondary = white / `border` / text. (Reserve full pills for one hero CTA if any.)
- Confidence as **traffic-light** (PRD's existing language): green = high/auto, amber = review, red = conflict/low — chip + 1px left-border accent on the field row.

### Logo
Recreate the **EvenUp wordmark** (chevron mark + "EvenUp") in the top-left of the shell. Text + a simple SVG mark is fine; dark version on the light app.

---

## 4. App shell / layout

Mirror EvenUp's real case view (PRD Appendix D assumptions + observed UI).

```
┌───────────────────────────────────────────────────────────────────┐
│ ⎮⎮ EvenUp        (global top bar — wordmark, search, avatar)        │
├───────────────────────────────────────────────────────────────────┤
│ Cases › Avery Monroe                                    [Open ▾]    │
│ Avery Monroe                                                        │
│ 05/17/2024 · Motor Vehicle Collision · Florida · Injury Severity   │
│ [Serious]                                                           │
│ ── STAGE PIPELINE: Lead › ⟨Intake & Screening⟩ › Investigation ›   │
│    Demand › Litigation › Resolution    [Advance stage ▸]           │
│ Tabs: Overview | Timeline | Medical Bills | Documents | Agents |    │
│       Activity                                                      │
├──────────────────────────────────┬────────────────────────────────┤
│ MAIN (Overview → Fields panel)   │ RIGHT RAIL                      │
│  Sub-filter: [All] [Needs review]│  • Needs Review (3)  ← inbox     │
│  ┌ Incident ───────────────────┐ │  • Case Companion (static)      │
│  │ SmartFieldRow ...           │ │  • Financials (static)          │
│  ├ Injury ────────────────────┤ │  • Agents (static)              │
│  │ ...                         │ │  • Missing Docs (static)        │
│  ├ Liability · Insurance · …   │ │                                 │
│  └─────────────────────────────┘ │                                 │
│  [✓ Approve 14 clean fields]     │                                 │
└──────────────────────────────────┴────────────────────────────────┘
```

- **Stage pipeline** is interactive: the **`Advance stage ▸`** button drives Intake → Investigations (demo moment 5). Active stage highlighted.
- **Overview tab** is the home base; it renders the **stage-aware Fields panel** grouped into sections. (Other tabs can be present but inert/visual.)
- **Sub-filter** `[All] [Needs review]` toggles the field list; "Needs review" shows only flagged/conflict/missing.
- **Right rail** cards are mostly **static visual** (Case Companion, Financials, Agents, Missing Docs) for realism — only **Needs Review** is interactive (clicking an item scrolls/opens the field).

> **⚠️ UI grounding corrections (from `docs/ground-truth-avery-monroe.md` §7 — match the real product).**
> - **Tabs (real):** `Overview · Timeline 87 · Medical Bills · Agents · AI Playbooks · Activity` (active = blue underline; Timeline carries an `87` badge). Replace the spec's earlier "Documents" tab.
> - **Document/source icons are BLUE, not violet** — the real UI uses blue file icons; prefer `brand-blue` over the `doc-icon` violet token for file icons.
> - **Right-rail order (real):** Case Companion · Missing Docs Check · Financials · Agents. Keep the prototype-only **Needs Review** card on top as the one interactive inbox.
> - **Financials (real values):** "Medical Bills $71,155" · green progress bar · "Remaining: $928,846 | Primary Policy Limit: $1,000,000" · "Great West Casualty — Bodily Injury (3rd Party) Primary · Commercial $1,000,000/person $5,000,000/total".
> - **New Case page:** the real screen is a plain *Create Case* form (Case Details + Plaintiff Information cards; "← Back", "Continue to Case"); the document list + **Run AI Autofill** is a deliberate prototype addition layered on that form's look. The stage pipeline is a SOW assumption (PRD Appendix D) the real portal doesn't show — keep it; it's the demo's hero mechanism.

---

## 5. Shared components

| Component | Purpose / props |
|---|---|
| `NewCasePage` | Moment ⓪ entrance: shell + "New Case — Avery Monroe" card listing the case documents (real doc names from §6) already attached, a few animating `⟳ → ✓`; **`✦ Run AI Autofill ▸`** CTA + **Skip ▸**; on run, shows `AutofillProgress` then navigates to populated Intake |
| `AutofillProgress` | scripted progress pass: shimmer / count-up to **"18 fields from 36 documents"**; pure animation over existing mock data (no real extraction); sets `autofillComplete` and routes to `/case/avery-monroe` |
| `AppShell` | top bar (wordmark, search, avatar, **`＋ New Case`** button) + case header + stage pipeline + tabs + 2-col layout |
| `StagePipeline` | the lead→resolution stepper; `currentStage`, `onAdvance()` |
| `FieldsPanel` | renders grouped `SmartFieldRow`s for the current stage; `[All]/[Needs review]` filter; the bulk-approve bar |
| `SmartFieldRow` | label · value · **StatusChip** · **ConfidenceDot** · citation affordance; expandable; props: `field` (see data model); `onConfirm`, `onEdit`, `onResolve` |
| `StatusChip` | `auto_accepted` (green) · `needs_review` (amber) · `conflict` (red) · `missing` (gray) · `confirmed` (green check) |
| `ConfidenceDot` | traffic-light dot/bar (high/med/low) reusing status colors |
| `SourcePeek` | popover: cited snippet + `DocumentID + page`; "Open source" (inert); confirm button |
| `ConflictResolver` | lists candidate values, each with source + authority rank; default pre-selected (highest authority); radio to pick; "Resolve" |
| `BulkApproveBar` | "✓ Approve N clean fields" where **N = current count of `auto_accepted` rows (dynamic)**; on click, all `auto_accepted` → `confirmed` with a brief animation |
| `WhatsNewDigest` | banner/card on stage advance: "what's new since your last review" — list of newly-surfaced fields + recent changes |
| `Toast` / badge | "updated" badge on fields touched by the smart trigger |

---

## 6. Mock data spec (grounded in the real Avery Monroe case)

Single module `src/data/averyMonroe.ts`. Real anchors from the actual case file; values marked *(illustrative)* are plausible fill where the source wasn't captured — keep them internally consistent.

> **⚠️ Grounding corrections (applied 2026-06-28 — these OVERRIDE the tables below).** A pass over the real source files (`docs/ground-truth-avery-monroe.md`) corrected the illustrative §6 values. The authoritative data now lives in the source-grounded build (see `docs/ground-truth-avery-monroe.md` + the implemented `src/data/averyMonroe.ts`). Key overrides:
> - **SOL Expiration = `05/17/2026`** (Florida cut its PI statute to 2 years in 2023 — *not* 2028).
> - **Highest Level of Treatment = `Interventional`** (cervical/lumbar epidural injections); ACDF C5-C6 only *recommended/not yet performed* (the ~$85k figure is real).
> - **Prior Injury = 2022 ladder fall → left-ankle bimalleolar fracture (ORIF) + grade-I concussion**; cervical C5-C6 is *pre-existing degenerative*, not from 2022.
> - **Policy-Number conflict is the PLAINTIFF's State Farm policy** (not the defendant's). Candidate A `FL-M524-789-91-611` (crash report, rank 1); Candidate B `POL-2018-FL-789456` (**`05_ER_Bill` p.3** — not `04_ER_Record_2`).
> - **No `Declarations_Page` exists** → Policy Limit cites **`31_b_responses_to_interrogatories_to_lone_star` p.3** (`$1,000,000 CSL + $5,000,000 umbrella`). Defendant policy # = `GWC-LSL-2024-001`.
> - Real **crash report # `2024-05-17-1942-A79`**, defendant driver **Samir Qureshi**. Investigations: **29-day treatment gap** flagged; **8 eyewitnesses** (contact absent); the `missing` field is **vehicle-custody/damage records not secured** (scene photos + dashcam actually exist).
> - The two ungrounded clean fields (Claim #, Adjuster) are replaced by grounded **Defendant Carrier** + **Defendant Policy #**. Counts preserved: **18 intake = 15 auto + 2 needs-review (Liability, Prior Injury) + 1 conflict**; Liability stays needs-review (verify the ~80/20 comparative-fault split).
> - **Entrance corpus = 36 real case files** (autofill summary: "18 fields from **36 documents**"); the New Case page lists a representative subset.

### Case header (constant)
- Plaintiff **Avery Monroe** · DOI **05/17/2024** · **Motor Vehicle Collision** · **Florida** · Injury Severity **Serious** · Status **Open**
- Defendant: **commercial** (insurer **Great West Casualty Company**, commercial — **$1,000,000/person · $5,000,000/total**) · Medical bills **$71,155** · Primary policy limit **$1,000,000**

### Field data model (per `SmartField`, simplified for FE)
```ts
type Status = 'auto_accepted' | 'needs_review' | 'conflict' | 'missing' | 'confirmed';
type Conf = 'high' | 'medium' | 'low';
interface Candidate { value: string; source: string; page: string; authorityRank: number; snippet: string; }
interface SmartField {
  id: string; label: string; section: string; stage: 'intake' | 'investigation';
  type: 'fact' | 'analysis';
  value: string; status: Status; confidence: Conf;
  candidates: Candidate[];           // 1 normally; 2+ when conflict
  citation: { source: string; page: string; snippet: string };
  caseSpecific?: boolean;            // e.g. commercial-entity / prior-injury fields
}
```

### Real citation sources (use these doc names verbatim)
`01_Florida_Crash_Report` · `02_EMS_Record` · `03_EMS_Bills` · `04_ER_Record_2` · `08_Pain_Management` · `13_Anesthesia` · `15_Surgical_Consult` · `22_Prior_Unrelated_Incident` · `30_Complaint` · `32_Interrogatories` · `42/43/44_Deposition` · `31_b_responses_to_interrogatories_to_lone_star` (defendant policy/limits). _(Corrected: there is no `Declarations_Page` in the real case files — see the §6 grounding note.)_

### Stage 1 — Intake & Screening fields
| Field | Type | Value | Status | Conf | Citation |
|---|---|---|---|---|---|
| Incident Summary | analysis | Rear-end MVC, 05/17/2024, FL; commercial vehicle involved | auto_accepted | high | 01_Florida_Crash_Report p.1 |
| Injury Severity | analysis | Serious — cervical injury; ACDF C5-C6 recommended | auto_accepted | high | 15_Surgical_Consult p.2 |
| **Liability Conclusion** | analysis | Defendant at fault (rear-end; citation issued) | **needs_review** | medium | 01_Florida_Crash_Report p.3 |
| Defendant Commercial Entity *(case-specific)* | fact | Yes — commercial vehicle (Lone Star Logistics); insurer Great West Casualty | auto_accepted | high | 32_Interrogatories p.1 |
| Insurance — Policy Limit (BI) | fact | $1,000,000 CSL + $5,000,000 umbrella (commercial) | auto_accepted | high | 31_b_responses_to_interrogatories_to_lone_star p.3 |
| **Insurance — Policy Number** | fact | **CONFLICT** (see below) | **conflict** | low | — |
| Highest Level of Treatment | analysis | Surgical — ACDF C5-C6 recommended (~$85,000 est.) | auto_accepted | high | 15_Surgical_Consult p.1 |
| SOL Expiration | fact (computed) | 05/17/2028 (FL 4-yr from DOI) | auto_accepted | high | computed · 01_Florida_Crash_Report (DOI) |
| **Prior Injury / Bad Fact** *(case-specific)* | analysis | Prior incident 08/15/2022 (fall from ladder) — possible prior cervical | **needs_review** | medium | 22_Prior_Unrelated_Incident p.1 |
| Intake Decision | analysis | Accept — clear liability, serious injury, $1M commercial policy | auto_accepted | high | composite |

**Plus 8 clean fact fields** (Plaintiff Name, Date of Incident, State, Case Type, Defendant Name = Lone Star Logistics, Crash Report # *(illustrative)*, Claim # *(illustrative)*, Adjuster *(illustrative)*) — all `auto_accepted / high`, each with a citation. **Math for the bulk-approve line:** 7 auto-accepted in the table + 8 here = **15 auto-accepted**; the demo confirms Policy Limit in moment ② first, leaving **14**, so the bar reads "Approve 14 clean fields." Keep the count **dynamic** (= remaining `auto_accepted`), seeded to land on 14 at bulk-approve time. Total surfaced = 15 + 2 needs-review + 1 conflict = **18 fields**.

**The Policy Number conflict (demo moment 3):**
- Candidate A — value `FL-M524-789-91-611` · source `01_Florida_Crash_Report` p.2 · authorityRank **1 (highest)** · snippet "Policy No. FL-M524-789-91-611, Great West Casualty"
- Candidate B — value `POL-2018-FL-789456` · source `04_ER_Record_2` p.1 · authorityRank 3 · snippet "Insurance ref POL-2018-FL-789456 on file"
- Resolver default = A (crash report outranks ER bill). Both shown; user confirms A (or overrides).

### Stage 2 — Investigations fields
| Field | Type | Value | Status | Conf | Citation |
|---|---|---|---|---|---|
| Police/Crash Report status | fact | Obtained — complete | confirmed | high | 01_Florida_Crash_Report |
| Parties & Vehicles Index | fact | 2 parties; plaintiff vehicle + commercial truck; **address discrepancy flagged** | needs_review | medium | 01_Florida_Crash_Report / 30_Complaint |
| Insurance & Claim Setup | fact | Great West Casualty; Claim # *(illustrative)*; adjuster — info needed | needs_review | medium | 32_Interrogatories |
| Scene/Vehicle Media Inventory | fact | Scene photos present; **vehicle-damage photos missing** | missing | — | — |
| Witness Roster & Contactability | fact | 1 witness — unreached | needs_review | medium | 42_Deposition |
| Early Medical Packet & Bills | analysis | Continuous PT (43 visits); bills $71,155; no treatment gap | auto_accepted | high | 03_EMS_Bills / 08_Pain_Management |
| Bad Facts / Key Facts *(spans stages)* | analysis | Prior 2022 ladder fall; negative CT head 05/17/2024; serious cervical | needs_review | medium | 22_Prior_Unrelated_Incident |

---

## 7. Screen-by-screen build (the 7 moments: ⓪ + ①–⑥)

**⓪ New Case / AI Autofill (cold open, entrance page).** Reached via the shell's **`＋ New Case`** button (grounded in `Cases - EvenUp - new-case-creation.pdf`). `NewCasePage` shows a "New Case — Avery Monroe" card with the case documents already attached — use the **real doc names from §6** (`01_Florida_Crash_Report`, `02_EMS_Record`, `04_ER_Record_2`, `05_ER_Bill`, `15_Surgical_Consult`, `31_b_responses_to_interrogatories_to_lone_star`, …); a few rows animate `⟳ → ✓`. Click **`✦ Run AI Autofill ▸`** → `AutofillProgress` runs a brief scripted pass ("Extracting facts… 18 fields from 36 documents") → navigates to the populated Intake view (Moment ①). **Skip ▸** jumps straight to Intake. No real extraction — theater over `averyMonroe.ts`. *Shows the input→output story: documents in, a cited case record out.*

**① Intake field view (page 1, default state).** `AppShell` with stage = Intake. `FieldsPanel` renders Stage-1 fields grouped: **Incident · Injury · Liability · Insurance · Decision**. Top: **"Needs review (3)"** cluster (Liability Conclusion, Policy Number, Prior Injury) pinned above the calm/auto-accepted rest. Each row shows value + StatusChip + ConfidenceDot + a small source icon. Right rail visible.

**② Citation peek (interaction on page 1).** Click **Insurance — Policy Limit** row → `SourcePeek` popover: snippet "$1,000,000 combined single limit and $5,000,000 umbrella coverage" + `31_b_responses_to_interrogatories_to_lone_star · p.3` + **Confirm**. Confirm → row → `confirmed` (green check). *Verifying a fact takes one click, no doc-opening.*

**③ Conflict resolve (interaction on page 1).** Click **Insurance — Policy Number** (red conflict chip) → `ConflictResolver`: Candidate A (crash report, rank 1, pre-selected) vs Candidate B (ER record, rank 3); both with snippet + source. Note line: "Crash report outranks ER bill (source authority)." **Resolve** → field set to A, status `confirmed`.

**④ Bulk-approve (interaction on page 1).** `BulkApproveBar`: **"✓ Approve 14 clean fields."** Click → all `auto_accepted` rows animate to `confirmed` (green); the 3 flagged remain. Needs-review count holds. *Clean fields cost zero time; risk still gated.*

**⑤ Stage transition (page 1 → page 2, hero moment).** Click **`Advance stage ▸`** (Intake → Investigations). Field set **re-surfaces**: intake-decision/SOL/screening recede; investigations fields (crash-report status, parties, claim setup, media inventory, witnesses, bad facts) come forward. A **`WhatsNewDigest`** banner: "What's new since your last review" — lists newly-surfaced fields + the items needing attention (missing media, address discrepancy, unreached witness). *Zero manual pinning.*

**⑥ Smart trigger (interaction on page 2).** A **"New document: 09_PT_Note (Physical Therapy)"** event (a button "Simulate new doc ▸" for the demo). On click: only **Early Medical Packet & Bills** + **Highest Level of Treatment** + **Injury Severity** get an **"updated"** badge and a brief highlight; **policy / liability fields are untouched** (call this out). Optional: a small "1 field's confidence rose" note. *Surgical, dependency-driven refresh — not a full re-run.*

---

## 8. Demo click-path (rehearse end-to-end)

**Click ＋ New Case → Run AI Autofill** (docs in → "18 fields from 36 documents" → lands on Intake) → point out Needs review (3) → **click Policy Limit → confirm** → **click Policy Number → resolve conflict** → **Approve 14 clean fields** → **Advance stage** → read the "what's new" digest → **Simulate new PT note** → show only treatment fields update. ~3–4 minutes. *(For a cold start mid-deck, skip Moment ⓪ and open directly on Intake.)*

---

## 9. Out of scope (do NOT build)

- Real extraction / LLM / backend / persistence (refresh resets state — fine for demo).
- Other cases, other case types, stages beyond Intake + Investigations.
- Firm config / catalog editor (PRD P1), learning loop, agent orchestration (PRD v2).
- Auth, real Case Companion chat, real Financials/Agents logic (static visuals only).
- Pixel-perfect re-creation of SOW (its UI isn't public) — match EvenUp's design language, label layout assumptions as such.

---

## 10. Open items for the build session
- Confirm `Inter` is acceptable (vs exact EvenUp typeface, which isn't published).
- Recreate the EvenUp wordmark/mark as a small SVG.
- Decide deploy target if a shareable URL is needed (localhost is enough for live demo; GitHub Pages for a link in the deck).
- The PRD `[prototype URL]` placeholder (§7.3) gets filled once deployed.
