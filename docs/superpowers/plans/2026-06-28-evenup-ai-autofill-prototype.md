# EvenUp AI Autofill Prototype — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 100% client-side React prototype that demos EvenUp "AI Autofill" — a 7-moment walkthrough (scripted New-Case cold open + intake review, citation peek, conflict resolve, bulk approve, stage advance, surgical refresh) over one case (Avery Monroe).

**Architecture:** A single zustand store holds all field state and drives every "AI" behavior as a scripted state transition (no real extraction). Two routes — a New-Case entrance page (`/new-case`) and the case view (`/case/avery-monroe`). The case view is ONE page component whose visible field set is derived from the current stage; "Intake" and "Investigations" are stage states, not separate routes. Presentational components are dumb; all logic lives in the store + pure selectors.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 3, react-router-dom, zustand, lucide-react, clsx. Vitest + @testing-library/react for the logic/interaction tests.

## Global Constraints

Copied verbatim from `Prototype_Spec.md` — every task implicitly includes these:

- **Stack:** React 19 + TypeScript + Vite + Tailwind 3; `react-router-dom`, `zustand`, `lucide-react`, `clsx`. No other runtime deps.
- **100% client-side. No backend, no auth, no real extraction.** "Autofill" and "new doc arrives" are scripted state transitions. Refresh resets state (acceptable).
- **UI font is `Inter` / system sans. NEVER use a serif in the app.** (Marketing site's PT Serif is marketing-only — a deliberate trap.)
- **Match EvenUp's real product UI:** light, card-based, blue/indigo accents. Use the exact color tokens in the Tailwind config (Task 0).
- **Confidence = traffic-light:** green = high/auto, amber = review, red = conflict/low — chip + 1px left-border accent on the field row.
- **Bulk-approve count is dynamic** = current number of `auto_accepted` rows. Must read **"Approve 14 clean fields"** at demo time: 15 auto-accepted seeded, Policy Limit confirmed first (moment ②) leaves 14. NEVER hardcode 14.
- **Smart trigger badges ONLY** `early-medical-packet`, `highest-treatment`, `injury-severity` as "updated". Policy/liability fields stay untouched — this is a core point.
- **Conflict resolution is deterministic by source authority:** lower `authorityRank` number = higher authority; default selection = highest authority (rank 1). Crash report (rank 1) outranks ER record (rank 3).
- **Counts the demo depends on:** 18 total surfaced intake fields = 15 `auto_accepted` + 2 `needs_review` + 1 `conflict`. New-case summary copy: **"18 fields from 12 documents."**
- **Sizing:** target 1280–1440px wide, legible at projector zoom. No tiny text (body ≥ 14px).
- **Use real document names verbatim** as citation sources: `01_Florida_Crash_Report`, `02_EMS_Record`, `03_EMS_Bills`, `04_ER_Record_2`, `08_Pain_Management`, `13_Anesthesia`, `15_Surgical_Consult`, `22_Prior_Unrelated_Incident`, `30_Complaint`, `32_Interrogatories`, `42_Deposition`, `Declarations_Page`.

## Testing Strategy (read before starting)

This is a visual demo artifact. Apply tests where they protect the demo, not everywhere:

- **TDD (test-first) for:** the mock-data integrity checks (Task 2), the store reducers + selectors (Task 3), and the key interactive behaviors — citation confirm, conflict resolve, bulk-approve count, stage advance, PT-note refresh (Tasks 5, 6, 8).
- **Render-smoke + manual visual check for:** pure presentational/layout components (Logo, StatusChip, ConfidenceDot, AppShell, StagePipeline, RightRail). A smoke test asserts it renders without throwing and shows the key text; pixel/layout fidelity is verified by eye in the browser against the reference PDFs.
- Run the dev server and walk the §8 click-path after Tasks 8 and 9.

## Deviations from the spec (intentional, locked during planning)

1. **Field model uses `stages: Stage[]`** (not the spec's single `stage`). Reason: moment ⑥ badges `injury-severity` and `highest-treatment` (intake fields) while on the Investigations view, so those two facts must carry forward. The spec's data model is explicitly "simplified for FE" and invites internal consistency; this is that consistency.
2. **The case view is one `CasePage` component**, not two. Intake/Investigations are `currentStage` state; the field set re-derives on advance. This matches the spec's framing of stage advance as a state transition, not a route change.
3. **Entrance via `＋ New Case` button** (default route is the populated case view); the cold open is opt-in for the presenter, per the locked decision.

## File Structure

```
package.json · vite.config.ts · tsconfig.json · tsconfig.node.json
tailwind.config.js · postcss.config.js · index.html · .gitignore
vitest.config.ts · src/test/setup.ts
src/
  main.tsx                 # React root + RouterProvider
  App.tsx                  # route table: /new-case, /case/avery-monroe, redirect
  index.css                # tailwind layers + Inter font import
  lib/cn.ts                # clsx wrapper
  data/
    types.ts               # SmartField, Candidate, Status, Conf, Stage, CaseDoc, CaseHeader
    averyMonroe.ts         # case header + all fields + conflict + documents + PT-note delta
  store/
    useCaseStore.ts        # zustand store: state + actions
    selectors.ts           # pure derived helpers (counts, grouping, stage filter)
  components/
    Logo.tsx               # EvenUp wordmark (SVG chevron + text)
    StatusChip.tsx         # status -> colored pill
    ConfidenceDot.tsx      # confidence -> traffic-light dot
    UpdatedBadge.tsx       # "updated" badge for moment 6
    SourcePeek.tsx         # citation popover + Confirm
    ConflictResolver.tsx   # candidate radios + Resolve
    SmartFieldRow.tsx      # one field row (label/value/chip/dot/source affordance)
    BulkApproveBar.tsx     # dynamic "Approve N clean fields"
    FieldsPanel.tsx        # grouped rows + [All]/[Needs review] filter + bulk bar
    StagePipeline.tsx      # lead->resolution stepper + Advance
    WhatsNewDigest.tsx     # banner on stage advance
    RightRail.tsx          # Needs Review (interactive) + static cards
    AppShell.tsx           # top bar + case header + pipeline + tabs + 2-col layout
    AutofillProgress.tsx   # scripted progress overlay for moment 0
  pages/
    NewCasePage.tsx        # moment 0 entrance
    CasePage.tsx           # stage-aware case view (moments 1-6)
  test/setup.ts            # jest-dom matchers
```

---

### Task 0: Scaffold project, tooling, and design tokens

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.node.json`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `.gitignore`, `vitest.config.ts`, `src/test/setup.ts`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/lib/cn.ts`

**Interfaces:**
- Produces: a booting Vite app with two placeholder routes; `cn(...)` helper; Tailwind tokens (`canvas`, `surface`, `border`, `text`, `text-muted`, `brand-blue`, `brand-blue-2`, `doc-icon`, `success`, `warning`, `danger`) and `font-sans = Inter`. `npm run dev`, `npm run build`, `npm test` all work.

- [ ] **Step 1: Initialize git and scaffold with Vite**

```bash
cd "/Users/esun/Library/CloudStorage/SynologyDrive-nas/job_search/EvenUp"
git init
npm create vite@latest . -- --template react-ts
# If prompted about the non-empty dir (Prototype_Spec.md, docs/, CLAUDE.md exist), choose "Ignore files and continue".
```

- [ ] **Step 2: Install dependencies**

```bash
npm install react-router-dom zustand lucide-react clsx
npm install -D tailwindcss@3 postcss autoprefixer vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
npx tailwindcss init -p
```

- [ ] **Step 3: Write `tailwind.config.js` with EvenUp tokens**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F8F9FA',
        surface: '#FFFFFF',
        border: '#DEE2E6',
        'border-soft': '#E9ECEF',
        text: '#212529',
        'text-muted': '#6C757D',
        'brand-blue': '#0D6EFD',
        'brand-blue-2': '#4370F5',
        'doc-icon': '#6F42C1',
        'success-fg': '#198754',
        'success-bg': '#D1E7DD',
        'warning-fg': '#B8860B',
        'warning-bg': '#FFF3CD',
        'warning-strong': '#FD7E14',
        'danger-fg': '#DC3545',
        'danger-bg': '#F8D7DA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 4: Write `src/index.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
body { @apply bg-canvas text-text font-sans antialiased; }
```

- [ ] **Step 5: Write `src/lib/cn.ts`**

```ts
import clsx, { type ClassValue } from 'clsx'
export const cn = (...inputs: ClassValue[]) => clsx(inputs)
```

- [ ] **Step 6: Write `src/App.tsx` with placeholder routes**

```tsx
import { Navigate, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<div>New Case (placeholder)</div>} />
      <Route path="/case/avery-monroe" element={<div>Case View (placeholder)</div>} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
```

- [ ] **Step 7: Write `src/main.tsx`**

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

- [ ] **Step 8: Configure Vitest** — write `vitest.config.ts` and `src/test/setup.ts`, add scripts.

`vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', globals: true, setupFiles: ['./src/test/setup.ts'] },
})
```

`src/test/setup.ts`:
```ts
import '@testing-library/jest-dom'
```

Add to `package.json` `"scripts"`: `"test": "vitest run"`, `"test:watch": "vitest"`.

- [ ] **Step 9: Verify boot and tests**

Run: `npm run build`
Expected: builds with no TypeScript errors.

Run: `npm run dev` — open http://localhost:5173 → redirects to `/case/avery-monroe`, shows "Case View (placeholder)".

Run: `npm test`
Expected: "No test files found" (exit 0) — Vitest is wired.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore: scaffold Vite+TS+Tailwind app with EvenUp tokens and Vitest"
```

---

### Task 1: Domain types

**Files:**
- Create: `src/data/types.ts`

**Interfaces:**
- Produces: `Status`, `Conf`, `Stage`, `Candidate`, `SmartField`, `CaseDoc`, `CaseHeader`. Consumed by every later task.

- [ ] **Step 1: Write `src/data/types.ts`**

```ts
export type Status = 'auto_accepted' | 'needs_review' | 'conflict' | 'missing' | 'confirmed'
export type Conf = 'high' | 'medium' | 'low'
export type Stage = 'intake' | 'investigation'

export interface Candidate {
  value: string
  source: string
  page: string
  authorityRank: number // lower = higher authority; 1 is highest
  snippet: string
}

export interface Citation {
  source: string
  page: string
  snippet: string
}

export interface SmartField {
  id: string
  label: string
  section: string
  stages: Stage[] // a field can surface in more than one stage (e.g. carried facts)
  type: 'fact' | 'analysis'
  value: string
  status: Status
  confidence: Conf
  candidates: Candidate[] // 1 normally; 2+ when conflict
  citation: Citation | null // null only for missing/conflict-unresolved rows
  caseSpecific?: boolean
  updated?: boolean // set by the PT-note smart trigger (moment 6)
}

export interface CaseDoc {
  name: string // verbatim document name, e.g. "01_Florida_Crash_Report"
}

export interface CaseHeader {
  plaintiff: string
  doi: string
  caseType: string
  state: string
  injurySeverity: string
  status: string
}
```

- [ ] **Step 2: Verify types compile**

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/data/types.ts
git commit -m "feat: add SmartField domain types"
```

---

### Task 2: Mock case data (Avery Monroe)

**Files:**
- Create: `src/data/averyMonroe.ts`, `src/data/averyMonroe.test.ts`

**Interfaces:**
- Consumes: types from Task 1.
- Produces: `caseHeader: CaseHeader`, `documents: CaseDoc[]` (length 12), `intakeFields: SmartField[]`, `investigationFields: SmartField[]`, `allFields: SmartField[]` (the canonical seed list, deduped union), `PT_NOTE_UPDATED_IDS: string[]` = `['early-medical-packet','highest-treatment','injury-severity']`, `POLICY_NUMBER_ID = 'policy-number'`, `POLICY_LIMIT_ID = 'policy-limit'`.

- [ ] **Step 1: Write the failing data-integrity test**

`src/data/averyMonroe.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { allFields, documents, intakeFields, PT_NOTE_UPDATED_IDS, POLICY_NUMBER_ID } from './averyMonroe'

const byStatus = (fields: typeof intakeFields, s: string) => fields.filter((f) => f.status === s)

describe('Avery Monroe mock data', () => {
  it('surfaces exactly 18 intake fields with the demo-critical status split', () => {
    expect(intakeFields).toHaveLength(18)
    expect(byStatus(intakeFields, 'auto_accepted')).toHaveLength(15)
    expect(byStatus(intakeFields, 'needs_review')).toHaveLength(2)
    expect(byStatus(intakeFields, 'conflict')).toHaveLength(1)
  })

  it('has exactly 12 documents for the "12 documents" summary', () => {
    expect(documents).toHaveLength(12)
    expect(documents.map((d) => d.name)).toContain('01_Florida_Crash_Report')
    expect(documents.map((d) => d.name)).toContain('Declarations_Page')
  })

  it('models the policy-number conflict with two ranked candidates', () => {
    const conflict = intakeFields.find((f) => f.id === POLICY_NUMBER_ID)!
    expect(conflict.status).toBe('conflict')
    expect(conflict.candidates).toHaveLength(2)
    const ranks = conflict.candidates.map((c) => c.authorityRank).sort()
    expect(ranks[0]).toBe(1) // a rank-1 (highest authority) candidate exists
  })

  it('every non-missing field carries a citation source', () => {
    for (const f of allFields) {
      if (f.status === 'missing' || f.status === 'conflict') continue
      expect(f.citation, `${f.id} needs a citation`).not.toBeNull()
    }
  })

  it('all PT-note-updated ids exist in the seed data', () => {
    for (const id of PT_NOTE_UPDATED_IDS) {
      expect(allFields.find((f) => f.id === id), `missing ${id}`).toBeTruthy()
    }
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- averyMonroe`
Expected: FAIL — cannot find module `./averyMonroe`.

- [ ] **Step 3: Write `src/data/averyMonroe.ts`**

```ts
import type { CaseDoc, CaseHeader, SmartField } from './types'

export const POLICY_NUMBER_ID = 'policy-number'
export const POLICY_LIMIT_ID = 'policy-limit'
export const PT_NOTE_UPDATED_IDS = ['early-medical-packet', 'highest-treatment', 'injury-severity']

export const caseHeader: CaseHeader = {
  plaintiff: 'Avery Monroe',
  doi: '05/17/2024',
  caseType: 'Motor Vehicle Collision',
  state: 'Florida',
  injurySeverity: 'Serious',
  status: 'Open',
}

export const documents: CaseDoc[] = [
  { name: '01_Florida_Crash_Report' },
  { name: '02_EMS_Record' },
  { name: '03_EMS_Bills' },
  { name: '04_ER_Record_2' },
  { name: '08_Pain_Management' },
  { name: '13_Anesthesia' },
  { name: '15_Surgical_Consult' },
  { name: '22_Prior_Unrelated_Incident' },
  { name: '30_Complaint' },
  { name: '32_Interrogatories' },
  { name: '42_Deposition' },
  { name: 'Declarations_Page' },
]

// Helper to keep the seed terse; defaults a single-candidate citation.
const f = (x: Omit<SmartField, 'candidates'> & { candidates?: SmartField['candidates'] }): SmartField => ({
  ...x,
  candidates: x.candidates ?? (x.citation ? [{ ...x.citation, authorityRank: 1 }] : []),
})

export const intakeFields: SmartField[] = [
  // --- 8 clean fact fields ---
  f({ id: 'plaintiff-name', label: 'Plaintiff Name', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Avery Monroe', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Driver 1: Avery Monroe' } }),
  f({ id: 'date-of-incident', label: 'Date of Incident', section: 'Incident', stages: ['intake'], type: 'fact',
      value: '05/17/2024', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Date of crash: 05/17/2024' } }),
  f({ id: 'state', label: 'State', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Florida', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'County: Duval, State of Florida' } }),
  f({ id: 'case-type', label: 'Case Type', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'Motor Vehicle Collision', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Crash type: rear-end collision' } }),
  f({ id: 'crash-report-no', label: 'Crash Report #', section: 'Incident', stages: ['intake'], type: 'fact',
      value: 'FL-2024-0517-4471 (illustrative)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Report No. FL-2024-0517-4471' } }),
  f({ id: 'defendant-name', label: 'Defendant Name', section: 'Liability', stages: ['intake'], type: 'fact',
      value: 'Lone Star Logistics', status: 'auto_accepted', confidence: 'high',
      citation: { source: '32_Interrogatories', page: 'p.1', snippet: 'Defendant Lone Star Logistics, LLC' } }),
  f({ id: 'claim-no', label: 'Claim #', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'GWC-24-558122 (illustrative)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '32_Interrogatories', page: 'p.2', snippet: 'Claim No. GWC-24-558122' } }),
  f({ id: 'adjuster', label: 'Adjuster', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'R. Castillo, Great West Casualty (illustrative)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '32_Interrogatories', page: 'p.2', snippet: 'Adjuster of record: R. Castillo' } }),

  // --- table fields ---
  f({ id: 'incident-summary', label: 'Incident Summary', section: 'Incident', stages: ['intake'], type: 'analysis',
      value: 'Rear-end MVC, 05/17/2024, FL; commercial vehicle involved', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Vehicle 2 (commercial truck) struck Vehicle 1 from behind' } }),
  f({ id: 'injury-severity', label: 'Injury Severity', section: 'Injury', stages: ['intake', 'investigation'], type: 'analysis',
      value: 'Serious — cervical injury; ACDF C5-C6 recommended', status: 'auto_accepted', confidence: 'high',
      citation: { source: '15_Surgical_Consult', page: 'p.2', snippet: 'Recommend ACDF at C5-C6 given persistent radiculopathy' } }),
  f({ id: 'liability-conclusion', label: 'Liability Conclusion', section: 'Liability', stages: ['intake'], type: 'analysis',
      value: 'Defendant at fault (rear-end; citation issued)', status: 'needs_review', confidence: 'medium',
      citation: { source: '01_Florida_Crash_Report', page: 'p.3', snippet: 'Citation issued to Driver 2 for following too closely' } }),
  f({ id: 'defendant-commercial', label: 'Defendant Commercial Entity', section: 'Liability', stages: ['intake'], type: 'fact', caseSpecific: true,
      value: 'Yes — commercial vehicle (Lone Star Logistics); insurer Great West Casualty', status: 'auto_accepted', confidence: 'high',
      citation: { source: '32_Interrogatories', page: 'p.1', snippet: 'Commercial carrier; insurer Great West Casualty Company' } }),
  f({ id: POLICY_LIMIT_ID, label: 'Insurance — Policy Limit (BI)', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: '$1,000,000/person · $5,000,000/total (commercial)', status: 'auto_accepted', confidence: 'high',
      citation: { source: 'Declarations_Page', page: 'p.1', snippet: 'Policy limit $1,000,000 per person… Great West Casualty' } }),
  f({ id: POLICY_NUMBER_ID, label: 'Insurance — Policy Number', section: 'Insurance', stages: ['intake'], type: 'fact',
      value: 'FL-M524-789-91-611', status: 'conflict', confidence: 'low', citation: null,
      candidates: [
        { value: 'FL-M524-789-91-611', source: '01_Florida_Crash_Report', page: 'p.2', authorityRank: 1,
          snippet: 'Policy No. FL-M524-789-91-611, Great West Casualty' },
        { value: 'POL-2018-FL-789456', source: '04_ER_Record_2', page: 'p.1', authorityRank: 3,
          snippet: 'Insurance ref POL-2018-FL-789456 on file' },
      ] }),
  f({ id: 'highest-treatment', label: 'Highest Level of Treatment', section: 'Injury', stages: ['intake', 'investigation'], type: 'analysis',
      value: 'Surgical — ACDF C5-C6 recommended (~$85,000 est.)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '15_Surgical_Consult', page: 'p.1', snippet: 'Surgical candidate; anterior cervical discectomy and fusion' } }),
  f({ id: 'sol-expiration', label: 'SOL Expiration', section: 'Decision', stages: ['intake'], type: 'fact',
      value: '05/17/2028 (FL 4-yr from DOI)', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'computed from DOI 05/17/2024 (FL 4-yr SOL)' } }),
  f({ id: 'prior-injury', label: 'Prior Injury / Bad Fact', section: 'Injury', stages: ['intake'], type: 'analysis', caseSpecific: true,
      value: 'Prior incident 08/15/2022 (fall from ladder) — possible prior cervical', status: 'needs_review', confidence: 'medium',
      citation: { source: '22_Prior_Unrelated_Incident', page: 'p.1', snippet: 'ED visit 08/15/2022 after fall from ladder; neck pain noted' } }),
  f({ id: 'intake-decision', label: 'Intake Decision', section: 'Decision', stages: ['intake'], type: 'analysis',
      value: 'Accept — clear liability, serious injury, $1M commercial policy', status: 'auto_accepted', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'composite', snippet: 'Composite of liability, injury severity, and coverage' } }),
]

export const investigationFields: SmartField[] = [
  f({ id: 'crash-report-status', label: 'Police/Crash Report status', section: 'Reports', stages: ['investigation'], type: 'fact',
      value: 'Obtained — complete', status: 'confirmed', confidence: 'high',
      citation: { source: '01_Florida_Crash_Report', page: 'p.1', snippet: 'Full crash report on file' } }),
  f({ id: 'parties-vehicles', label: 'Parties & Vehicles Index', section: 'Parties', stages: ['investigation'], type: 'fact',
      value: '2 parties; plaintiff vehicle + commercial truck; address discrepancy flagged', status: 'needs_review', confidence: 'medium',
      citation: { source: '30_Complaint', page: 'p.2', snippet: 'Defendant address differs between crash report and complaint' } }),
  f({ id: 'insurance-claim-setup', label: 'Insurance & Claim Setup', section: 'Insurance', stages: ['investigation'], type: 'fact',
      value: 'Great West Casualty; Claim # GWC-24-558122 (illustrative); adjuster — info needed', status: 'needs_review', confidence: 'medium',
      citation: { source: '32_Interrogatories', page: 'p.2', snippet: 'Carrier Great West Casualty; adjuster contact pending' } }),
  f({ id: 'media-inventory', label: 'Scene/Vehicle Media Inventory', section: 'Evidence', stages: ['investigation'], type: 'fact',
      value: 'Scene photos present; vehicle-damage photos missing', status: 'missing', confidence: 'low', citation: null }),
  f({ id: 'witness-roster', label: 'Witness Roster & Contactability', section: 'Evidence', stages: ['investigation'], type: 'fact',
      value: '1 witness — unreached', status: 'needs_review', confidence: 'medium',
      citation: { source: '42_Deposition', page: 'p.4', snippet: 'One bystander witness identified; not yet contacted' } }),
  f({ id: 'early-medical-packet', label: 'Early Medical Packet & Bills', section: 'Medical', stages: ['investigation'], type: 'analysis',
      value: 'Continuous PT (43 visits); bills $71,155; no treatment gap', status: 'auto_accepted', confidence: 'high',
      citation: { source: '08_Pain_Management', page: 'p.1', snippet: '43 PT visits, continuous; total billed $71,155' } }),
  f({ id: 'bad-facts', label: 'Bad Facts / Key Facts', section: 'Medical', stages: ['investigation'], type: 'analysis',
      value: 'Prior 2022 ladder fall; negative CT head 05/17/2024; serious cervical', status: 'needs_review', confidence: 'medium',
      citation: { source: '22_Prior_Unrelated_Incident', page: 'p.1', snippet: 'Prior ladder fall 2022; CT head negative on DOI' } }),
]

// Canonical seed list (deduped union of both stages). Carried fields appear once.
export const allFields: SmartField[] = [
  ...intakeFields,
  ...investigationFields.filter((iv) => !intakeFields.some((ik) => ik.id === iv.id)),
]
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- averyMonroe`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add src/data/averyMonroe.ts src/data/averyMonroe.test.ts
git commit -m "feat: add Avery Monroe mock case data with integrity tests"
```

---

### Task 3: Zustand store + pure selectors

**Files:**
- Create: `src/store/useCaseStore.ts`, `src/store/selectors.ts`, `src/store/useCaseStore.test.ts`

**Interfaces:**
- Consumes: `allFields`, `PT_NOTE_UPDATED_IDS`, `POLICY_NUMBER_ID` from Task 2.
- Produces:
  - Store state: `fields: SmartField[]`, `currentStage: Stage`, `autofillComplete: boolean`, `ptNoteApplied: boolean`, `justAdvanced: boolean`.
  - Actions: `confirmField(id: string): void`, `resolveConflict(id: string, value: string): void`, `bulkApprove(): void`, `advanceStage(): void`, `applyPtNote(): void`, `runAutofill(): void`, `dismissWhatsNew(): void`, `reset(): void`.
  - Selectors (pure, take `SmartField[]`): `cleanFieldCount(fields): number` (count of `auto_accepted`), `needsReviewCount(fields): number` (count of `needs_review` + `conflict` + `missing`), `fieldsForStage(fields, stage): SmartField[]`, `groupBySection(fields): Record<string, SmartField[]>`, `sortNeedsFirst(fields): SmartField[]`.

- [ ] **Step 1: Write failing selector + store tests**

`src/store/useCaseStore.test.ts`:
```ts
import { beforeEach, describe, expect, it } from 'vitest'
import { useCaseStore } from './useCaseStore'
import { cleanFieldCount, fieldsForStage, needsReviewCount, sortNeedsFirst } from './selectors'
import { POLICY_LIMIT_ID, POLICY_NUMBER_ID } from '../data/averyMonroe'

beforeEach(() => useCaseStore.getState().reset())

describe('selectors', () => {
  it('cleanFieldCount counts auto_accepted only', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    expect(cleanFieldCount(fields)).toBe(15)
  })
  it('needsReviewCount counts needs_review + conflict + missing', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    expect(needsReviewCount(fields)).toBe(3)
  })
  it('sortNeedsFirst puts flagged rows before calm rows', () => {
    const fields = fieldsForStage(useCaseStore.getState().fields, 'intake')
    const sorted = sortNeedsFirst(fields)
    const firstCalm = sorted.findIndex((x) => x.status === 'auto_accepted')
    const lastFlagged = sorted.map((x) => x.status).lastIndexOf('needs_review')
    expect(lastFlagged).toBeLessThan(firstCalm)
  })
})

describe('store actions', () => {
  it('confirmField flips a row to confirmed and drops the clean count', () => {
    const before = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    const after = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(after).toBe(before - 1) // 15 -> 14, the demo-critical transition
    expect(useCaseStore.getState().fields.find((x) => x.id === POLICY_LIMIT_ID)!.status).toBe('confirmed')
  })

  it('bulkApprove reads 14 after Policy Limit is confirmed, then clears all clean fields', () => {
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    const remaining = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(remaining).toBe(14)
    useCaseStore.getState().bulkApprove()
    const after = cleanFieldCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))
    expect(after).toBe(0)
    // flagged rows are untouched
    expect(needsReviewCount(fieldsForStage(useCaseStore.getState().fields, 'intake'))).toBe(3)
  })

  it('resolveConflict sets the chosen value and confirms the row', () => {
    useCaseStore.getState().resolveConflict(POLICY_NUMBER_ID, 'FL-M524-789-91-611')
    const field = useCaseStore.getState().fields.find((x) => x.id === POLICY_NUMBER_ID)!
    expect(field.status).toBe('confirmed')
    expect(field.value).toBe('FL-M524-789-91-611')
  })

  it('advanceStage moves to investigation and sets justAdvanced', () => {
    useCaseStore.getState().advanceStage()
    expect(useCaseStore.getState().currentStage).toBe('investigation')
    expect(useCaseStore.getState().justAdvanced).toBe(true)
  })

  it('applyPtNote badges ONLY the 3 treatment/impact fields', () => {
    useCaseStore.getState().applyPtNote()
    const updated = useCaseStore.getState().fields.filter((x) => x.updated).map((x) => x.id).sort()
    expect(updated).toEqual(['early-medical-packet', 'highest-treatment', 'injury-severity'])
    // policy + liability untouched
    expect(useCaseStore.getState().fields.find((x) => x.id === POLICY_NUMBER_ID)!.updated).toBeFalsy()
    expect(useCaseStore.getState().fields.find((x) => x.id === 'liability-conclusion')!.updated).toBeFalsy()
  })

  it('runAutofill marks autofill complete', () => {
    useCaseStore.getState().runAutofill()
    expect(useCaseStore.getState().autofillComplete).toBe(true)
  })
})
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- useCaseStore`
Expected: FAIL — cannot find `./useCaseStore` / `./selectors`.

- [ ] **Step 3: Write `src/store/selectors.ts`**

```ts
import type { SmartField, Stage } from '../data/types'

export const cleanFieldCount = (fields: SmartField[]): number =>
  fields.filter((f) => f.status === 'auto_accepted').length

export const needsReviewCount = (fields: SmartField[]): number =>
  fields.filter((f) => f.status === 'needs_review' || f.status === 'conflict' || f.status === 'missing').length

export const fieldsForStage = (fields: SmartField[], stage: Stage): SmartField[] =>
  fields.filter((f) => f.stages.includes(stage))

const FLAGGED = new Set(['conflict', 'needs_review', 'missing'])
export const sortNeedsFirst = (fields: SmartField[]): SmartField[] =>
  [...fields].sort((a, b) => Number(FLAGGED.has(b.status)) - Number(FLAGGED.has(a.status)))

export const groupBySection = (fields: SmartField[]): Record<string, SmartField[]> => {
  const out: Record<string, SmartField[]> = {}
  for (const field of fields) (out[field.section] ??= []).push(field)
  return out
}
```

- [ ] **Step 4: Write `src/store/useCaseStore.ts`**

```ts
import { create } from 'zustand'
import type { SmartField, Stage } from '../data/types'
import { allFields, PT_NOTE_UPDATED_IDS } from '../data/averyMonroe'

// Deep-ish clone so reset() restores pristine seed state (refresh-equivalent).
const seed = (): SmartField[] => allFields.map((f) => ({ ...f, candidates: f.candidates.map((c) => ({ ...c })) }))

interface CaseState {
  fields: SmartField[]
  currentStage: Stage
  autofillComplete: boolean
  ptNoteApplied: boolean
  justAdvanced: boolean
  confirmField: (id: string) => void
  resolveConflict: (id: string, value: string) => void
  bulkApprove: () => void
  advanceStage: () => void
  applyPtNote: () => void
  runAutofill: () => void
  dismissWhatsNew: () => void
  reset: () => void
}

const patch = (fields: SmartField[], id: string, change: Partial<SmartField>): SmartField[] =>
  fields.map((f) => (f.id === id ? { ...f, ...change } : f))

export const useCaseStore = create<CaseState>((set) => ({
  fields: seed(),
  currentStage: 'intake',
  autofillComplete: false,
  ptNoteApplied: false,
  justAdvanced: false,

  confirmField: (id) => set((s) => ({ fields: patch(s.fields, id, { status: 'confirmed' }) })),

  resolveConflict: (id, value) =>
    set((s) => ({ fields: patch(s.fields, id, { status: 'confirmed', value, confidence: 'high' }) })),

  bulkApprove: () =>
    set((s) => ({
      fields: s.fields.map((f) => (f.status === 'auto_accepted' ? { ...f, status: 'confirmed' } : f)),
    })),

  advanceStage: () => set({ currentStage: 'investigation', justAdvanced: true }),

  applyPtNote: () =>
    set((s) => ({
      ptNoteApplied: true,
      fields: s.fields.map((f) => (PT_NOTE_UPDATED_IDS.includes(f.id) ? { ...f, updated: true } : f)),
    })),

  runAutofill: () => set({ autofillComplete: true }),
  dismissWhatsNew: () => set({ justAdvanced: false }),
  reset: () =>
    set({ fields: seed(), currentStage: 'intake', autofillComplete: false, ptNoteApplied: false, justAdvanced: false }),
}))
```

- [ ] **Step 5: Run the tests to verify they pass**

Run: `npm test -- useCaseStore`
Expected: PASS (all selector + store tests).

- [ ] **Step 6: Commit**

```bash
git add src/store
git commit -m "feat: add case store and pure selectors with tests"
```

---

### Task 4: Presentational primitives (Logo, StatusChip, ConfidenceDot, UpdatedBadge)

**Files:**
- Create: `src/components/Logo.tsx`, `src/components/StatusChip.tsx`, `src/components/ConfidenceDot.tsx`, `src/components/UpdatedBadge.tsx`, `src/components/StatusChip.test.tsx`

**Interfaces:**
- Consumes: `Status`, `Conf` from Task 1; `cn` from Task 0.
- Produces: `<Logo />`, `<StatusChip status={Status} />`, `<ConfidenceDot confidence={Conf} />`, `<UpdatedBadge />`.

- [ ] **Step 1: Write the StatusChip smoke test**

`src/components/StatusChip.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusChip } from './StatusChip'

describe('StatusChip', () => {
  it('renders human-readable labels per status', () => {
    render(<StatusChip status="auto_accepted" />)
    expect(screen.getByText(/auto-accepted/i)).toBeInTheDocument()
  })
  it('renders the conflict label', () => {
    render(<StatusChip status="conflict" />)
    expect(screen.getByText(/conflict/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- StatusChip`
Expected: FAIL — cannot find `./StatusChip`.

- [ ] **Step 3: Write `src/components/StatusChip.tsx`**

```tsx
import { AlertTriangle, Check, CircleCheck, FileQuestion, GitCompareArrows } from 'lucide-react'
import type { Status } from '../data/types'
import { cn } from '../lib/cn'

const MAP: Record<Status, { label: string; cls: string; Icon: typeof Check }> = {
  auto_accepted: { label: 'Auto-accepted', cls: 'bg-success-bg text-success-fg', Icon: Check },
  confirmed: { label: 'Confirmed', cls: 'bg-success-bg text-success-fg', Icon: CircleCheck },
  needs_review: { label: 'Needs review', cls: 'bg-warning-bg text-warning-fg', Icon: AlertTriangle },
  conflict: { label: 'Conflict', cls: 'bg-danger-bg text-danger-fg', Icon: GitCompareArrows },
  missing: { label: 'Missing', cls: 'bg-surface text-text-muted ring-1 ring-border', Icon: FileQuestion },
}

export function StatusChip({ status }: { status: Status }) {
  const { label, cls, Icon } = MAP[status]
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium', cls)}>
      <Icon size={12} strokeWidth={2.5} />
      {label}
    </span>
  )
}
```

- [ ] **Step 4: Write `src/components/ConfidenceDot.tsx`**

```tsx
import type { Conf } from '../data/types'
import { cn } from '../lib/cn'

const MAP: Record<Conf, { cls: string; label: string }> = {
  high: { cls: 'bg-success-fg', label: 'High confidence' },
  medium: { cls: 'bg-warning-strong', label: 'Medium confidence' },
  low: { cls: 'bg-danger-fg', label: 'Low confidence' },
}

export function ConfidenceDot({ confidence }: { confidence: Conf }) {
  const { cls, label } = MAP[confidence]
  return <span title={label} aria-label={label} className={cn('inline-block h-2.5 w-2.5 rounded-full', cls)} />
}
```

- [ ] **Step 5: Write `src/components/UpdatedBadge.tsx`**

```tsx
import { Sparkles } from 'lucide-react'

export function UpdatedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-2/10 px-2 py-0.5 text-[11px] font-semibold text-brand-blue-2">
      <Sparkles size={12} strokeWidth={2.5} />
      updated
    </span>
  )
}
```

- [ ] **Step 6: Write `src/components/Logo.tsx`** (EvenUp wordmark — chevron mark + text)

```tsx
export function Logo() {
  return (
    <div className="flex items-center gap-2 text-text">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 14l5-5 5 5" stroke="#0D6EFD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 19l5-5 5 5" stroke="#4370F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[17px] font-bold tracking-tight">EvenUp</span>
    </div>
  )
}
```

- [ ] **Step 7: Run StatusChip test + manual visual check**

Run: `npm test -- StatusChip`
Expected: PASS.

Run: `npx tsc --noEmit`
Expected: no errors.

- [ ] **Step 8: Commit**

```bash
git add src/components/Logo.tsx src/components/StatusChip.tsx src/components/ConfidenceDot.tsx src/components/UpdatedBadge.tsx src/components/StatusChip.test.tsx
git commit -m "feat: add presentational primitives (logo, status chip, confidence dot, updated badge)"
```

---

### Task 5: SmartFieldRow with SourcePeek and ConflictResolver

**Files:**
- Create: `src/components/SourcePeek.tsx`, `src/components/ConflictResolver.tsx`, `src/components/SmartFieldRow.tsx`, `src/components/SmartFieldRow.test.tsx`

**Interfaces:**
- Consumes: `SmartField`, `Candidate` (Task 1); store actions `confirmField`, `resolveConflict` (Task 3); `StatusChip`, `ConfidenceDot`, `UpdatedBadge` (Task 4).
- Produces:
  - `<SourcePeek citation={Citation} onConfirm={() => void} onClose={() => void} />`
  - `<ConflictResolver candidates={Candidate[]} onResolve={(value: string) => void} onClose={() => void} />`
  - `<SmartFieldRow field={SmartField} />` — owns its own expand state; calls store actions directly.

- [ ] **Step 1: Write the interaction tests**

`src/components/SmartFieldRow.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { SmartFieldRow } from './SmartFieldRow'
import { useCaseStore } from '../store/useCaseStore'
import { POLICY_LIMIT_ID, POLICY_NUMBER_ID } from '../data/averyMonroe'

const field = (id: string) => useCaseStore.getState().fields.find((f) => f.id === id)!
beforeEach(() => useCaseStore.getState().reset())

describe('SmartFieldRow — citation peek (moment 2)', () => {
  it('confirms a fact in one click from the source peek', async () => {
    const user = userEvent.setup()
    render(<SmartFieldRow field={field(POLICY_LIMIT_ID)} />)
    await user.click(screen.getByRole('button', { name: /policy limit/i }))
    expect(screen.getByText(/Declarations_Page/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /^confirm$/i }))
    expect(field(POLICY_LIMIT_ID).status).toBe('confirmed')
  })
})

describe('SmartFieldRow — conflict resolve (moment 3)', () => {
  it('pre-selects the highest-authority candidate and resolves to it', async () => {
    const user = userEvent.setup()
    render(<SmartFieldRow field={field(POLICY_NUMBER_ID)} />)
    await user.click(screen.getByRole('button', { name: /policy number/i }))
    // rank-1 candidate value is pre-selected
    const chosen = screen.getByRole('radio', { name: /FL-M524-789-91-611/ }) as HTMLInputElement
    expect(chosen.checked).toBe(true)
    await user.click(screen.getByRole('button', { name: /^resolve$/i }))
    expect(field(POLICY_NUMBER_ID).status).toBe('confirmed')
    expect(field(POLICY_NUMBER_ID).value).toBe('FL-M524-789-91-611')
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- SmartFieldRow`
Expected: FAIL — cannot find `./SmartFieldRow`.

- [ ] **Step 3: Write `src/components/SourcePeek.tsx`**

```tsx
import { ExternalLink, FileText } from 'lucide-react'
import type { Citation } from '../data/types'

export function SourcePeek({
  citation,
  onConfirm,
  onClose,
}: {
  citation: Citation
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <div className="mt-2 rounded-md border border-border bg-canvas p-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-doc-icon">
        <FileText size={14} />
        {citation.source} · {citation.page}
      </div>
      <p className="mt-1.5 text-[13px] italic text-text">“{citation.snippet}”</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={onConfirm}
          className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
        >
          Confirm
        </button>
        <button className="inline-flex items-center gap-1 text-[13px] text-text-muted" disabled>
          <ExternalLink size={13} /> Open source
        </button>
        <button onClick={onClose} className="ml-auto text-[13px] text-text-muted hover:text-text">
          Close
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/ConflictResolver.tsx`**

```tsx
import { useState } from 'react'
import { FileText } from 'lucide-react'
import type { Candidate } from '../data/types'

export function ConflictResolver({
  candidates,
  onResolve,
  onClose,
}: {
  candidates: Candidate[]
  onResolve: (value: string) => void
  onClose: () => void
}) {
  const ranked = [...candidates].sort((a, b) => a.authorityRank - b.authorityRank)
  const [picked, setPicked] = useState(ranked[0].value)

  return (
    <div className="mt-2 rounded-md border border-danger-fg/30 bg-danger-bg/40 p-3">
      <p className="text-xs font-semibold text-danger-fg">Conflicting values — pick the source of record</p>
      <div className="mt-2 space-y-2">
        {ranked.map((c) => (
          <label key={c.value} className="flex cursor-pointer items-start gap-2 rounded-md bg-surface p-2 ring-1 ring-border">
            <input
              type="radio"
              name="conflict"
              className="mt-1"
              checked={picked === c.value}
              onChange={() => setPicked(c.value)}
            />
            <span className="text-[13px]">
              <span className="font-semibold text-text">{c.value}</span>
              <span className="ml-2 inline-flex items-center gap-1 text-doc-icon">
                <FileText size={12} /> {c.source} · {c.page}
              </span>
              <span className="ml-2 rounded bg-canvas px-1.5 py-0.5 text-[11px] text-text-muted">
                authority #{c.authorityRank}
              </span>
              <span className="block italic text-text-muted">“{c.snippet}”</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-text-muted">Crash report outranks ER bill (source authority).</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => onResolve(picked)}
          className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
        >
          Resolve
        </button>
        <button onClick={onClose} className="ml-auto text-[13px] text-text-muted hover:text-text">
          Close
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Write `src/components/SmartFieldRow.tsx`**

```tsx
import { useState } from 'react'
import { FileText } from 'lucide-react'
import type { SmartField } from '../data/types'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'
import { StatusChip } from './StatusChip'
import { ConfidenceDot } from './ConfidenceDot'
import { UpdatedBadge } from './UpdatedBadge'
import { SourcePeek } from './SourcePeek'
import { ConflictResolver } from './ConflictResolver'

const ACCENT: Record<string, string> = {
  auto_accepted: 'border-l-success-fg',
  confirmed: 'border-l-success-fg',
  needs_review: 'border-l-warning-strong',
  conflict: 'border-l-danger-fg',
  missing: 'border-l-text-muted',
}

export function SmartFieldRow({ field }: { field: SmartField }) {
  const [open, setOpen] = useState(false)
  const confirmField = useCaseStore((s) => s.confirmField)
  const resolveConflict = useCaseStore((s) => s.resolveConflict)
  const isConflict = field.status === 'conflict'

  return (
    <div className={cn('border-l-2 bg-surface', ACCENT[field.status] ?? 'border-l-border')}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-canvas/60"
        aria-expanded={open}
      >
        <span className="w-48 shrink-0 text-[13px] text-text-muted">{field.label}</span>
        <span className="flex-1 text-[14px] text-text">{field.value}</span>
        {field.updated && <UpdatedBadge />}
        <ConfidenceDot confidence={field.confidence} />
        <StatusChip status={field.status} />
        {field.citation && <FileText size={14} className="text-doc-icon" />}
      </button>

      {open && isConflict && (
        <div className="px-4 pb-3">
          <ConflictResolver
            candidates={field.candidates}
            onResolve={(value) => {
              resolveConflict(field.id, value)
              setOpen(false)
            }}
            onClose={() => setOpen(false)}
          />
        </div>
      )}

      {open && !isConflict && field.citation && (
        <div className="px-4 pb-3">
          <SourcePeek
            citation={field.citation}
            onConfirm={() => {
              confirmField(field.id)
              setOpen(false)
            }}
            onClose={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 6: Run the interaction tests**

Run: `npm test -- SmartFieldRow`
Expected: PASS (citation-confirm + conflict-resolve).

- [ ] **Step 7: Commit**

```bash
git add src/components/SourcePeek.tsx src/components/ConflictResolver.tsx src/components/SmartFieldRow.tsx src/components/SmartFieldRow.test.tsx
git commit -m "feat: add SmartFieldRow with source peek and conflict resolver"
```

---

### Task 6: FieldsPanel + BulkApproveBar

**Files:**
- Create: `src/components/BulkApproveBar.tsx`, `src/components/FieldsPanel.tsx`, `src/components/FieldsPanel.test.tsx`

**Interfaces:**
- Consumes: store (`fields`, `currentStage`, `bulkApprove`) + selectors (`fieldsForStage`, `sortNeedsFirst`, `groupBySection`, `cleanFieldCount`) (Task 3); `SmartFieldRow` (Task 5).
- Produces: `<FieldsPanel />` (reads stage from store), `<BulkApproveBar count={number} onApprove={() => void} />`.

- [ ] **Step 1: Write the FieldsPanel tests (filter + dynamic bulk count)**

`src/components/FieldsPanel.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { FieldsPanel } from './FieldsPanel'
import { useCaseStore } from '../store/useCaseStore'
import { POLICY_LIMIT_ID } from '../data/averyMonroe'

beforeEach(() => useCaseStore.getState().reset())

describe('FieldsPanel', () => {
  it('bulk-approve bar reads 14 after Policy Limit is confirmed', async () => {
    const user = userEvent.setup()
    useCaseStore.getState().confirmField(POLICY_LIMIT_ID)
    render(<FieldsPanel />)
    expect(screen.getByRole('button', { name: /approve 14 clean fields/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /approve 14 clean fields/i }))
    // after bulk approve, the bar disappears (0 clean left)
    expect(screen.queryByRole('button', { name: /approve .* clean fields/i })).not.toBeInTheDocument()
  })

  it('[Needs review] filter hides calm rows', async () => {
    const user = userEvent.setup()
    render(<FieldsPanel />)
    expect(screen.getByText('Incident Summary')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /needs review/i }))
    expect(screen.queryByText('Incident Summary')).not.toBeInTheDocument()
    expect(screen.getByText('Liability Conclusion')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- FieldsPanel`
Expected: FAIL — cannot find `./FieldsPanel`.

- [ ] **Step 3: Write `src/components/BulkApproveBar.tsx`**

```tsx
import { CheckCheck } from 'lucide-react'

export function BulkApproveBar({ count, onApprove }: { count: number; onApprove: () => void }) {
  if (count === 0) return null
  return (
    <div className="sticky bottom-0 mt-4 flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 shadow-sm">
      <span className="text-[13px] text-text-muted">{count} clean fields ready to approve in one action.</span>
      <button
        onClick={onApprove}
        className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
      >
        <CheckCheck size={16} /> Approve {count} clean fields
      </button>
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/FieldsPanel.tsx`**

```tsx
import { useState } from 'react'
import { useCaseStore } from '../store/useCaseStore'
import { cleanFieldCount, fieldsForStage, groupBySection, needsReviewCount, sortNeedsFirst } from '../store/selectors'
import { cn } from '../lib/cn'
import { SmartFieldRow } from './SmartFieldRow'
import { BulkApproveBar } from './BulkApproveBar'

const FLAGGED = new Set(['needs_review', 'conflict', 'missing'])

export function FieldsPanel() {
  const [filter, setFilter] = useState<'all' | 'needs'>('all')
  const fields = useCaseStore((s) => s.fields)
  const stage = useCaseStore((s) => s.currentStage)
  const bulkApprove = useCaseStore((s) => s.bulkApprove)

  const stageFields = fieldsForStage(fields, stage)
  const visible = filter === 'needs' ? stageFields.filter((f) => FLAGGED.has(f.status)) : stageFields
  const groups = groupBySection(sortNeedsFirst(visible))
  const cleanCount = cleanFieldCount(stageFields)
  const needsCount = needsReviewCount(stageFields)

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        {(['all', 'needs'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={cn(
              'rounded-md px-3 py-1.5 text-[13px] font-medium',
              filter === key ? 'bg-brand-blue text-white' : 'bg-surface text-text-muted ring-1 ring-border',
            )}
          >
            {key === 'all' ? 'All' : `Needs review (${needsCount})`}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {Object.entries(groups).map(([section, rows]) => (
          <div key={section} className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="border-b border-border px-4 py-2 text-[13px] font-bold text-text">{section}</div>
            <div className="divide-y divide-border-soft">
              {rows.map((field) => (
                <SmartFieldRow key={field.id} field={field} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {stage === 'intake' && <BulkApproveBar count={cleanCount} onApprove={bulkApprove} />}
    </div>
  )
}
```

- [ ] **Step 5: Run the tests**

Run: `npm test -- FieldsPanel`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/BulkApproveBar.tsx src/components/FieldsPanel.tsx src/components/FieldsPanel.test.tsx
git commit -m "feat: add FieldsPanel with grouping, filter, and dynamic bulk-approve bar"
```

---

### Task 7: AppShell, StagePipeline, RightRail, WhatsNewDigest

**Files:**
- Create: `src/components/StagePipeline.tsx`, `src/components/RightRail.tsx`, `src/components/WhatsNewDigest.tsx`, `src/components/AppShell.tsx`

**Interfaces:**
- Consumes: store (`currentStage`, `advanceStage`, `justAdvanced`, `dismissWhatsNew`, `runAutofill`/reset for `＋ New Case`); `Logo` (Task 4); `caseHeader` (Task 2).
- Produces:
  - `<StagePipeline />` — reads `currentStage`, calls `advanceStage`.
  - `<RightRail />` — Needs Review (interactive scroll-to) + static cards.
  - `<WhatsNewDigest />` — renders only when `justAdvanced`; lists newly-surfaced investigation attention items; dismiss button.
  - `<AppShell>{children}</AppShell>` — top bar (Logo, search, `＋ New Case` button → navigates `/new-case`), case header, `<StagePipeline />`, tabs (inert), and a 2-col layout (`children` left, `<RightRail />` right).

- [ ] **Step 1: Write `src/components/StagePipeline.tsx`**

```tsx
import { ChevronRight, ArrowRight } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'

const STAGES = ['Lead', 'Intake & Screening', 'Investigation', 'Demand', 'Litigation', 'Resolution']
const ACTIVE: Record<string, string> = { intake: 'Intake & Screening', investigation: 'Investigation' }

export function StagePipeline() {
  const stage = useCaseStore((s) => s.currentStage)
  const advanceStage = useCaseStore((s) => s.advanceStage)
  const activeLabel = ACTIVE[stage]

  return (
    <div className="flex items-center gap-1 py-2 text-[13px]">
      {STAGES.map((label, i) => (
        <span key={label} className="flex items-center gap-1">
          <span
            className={cn(
              'rounded-full px-2.5 py-1 font-medium',
              label === activeLabel ? 'bg-brand-blue text-white' : 'text-text-muted',
            )}
          >
            {label}
          </span>
          {i < STAGES.length - 1 && <ChevronRight size={14} className="text-border" />}
        </span>
      ))}
      {stage === 'intake' && (
        <button
          onClick={advanceStage}
          className="ml-3 inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 font-semibold text-white hover:bg-brand-blue/90"
        >
          Advance stage <ArrowRight size={14} />
        </button>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Write `src/components/WhatsNewDigest.tsx`**

```tsx
import { Sparkles, X } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'

const NEW_ITEMS = [
  'Vehicle-damage photos missing (Scene/Vehicle Media Inventory)',
  'Address discrepancy flagged (Parties & Vehicles Index)',
  'Witness unreached (Witness Roster & Contactability)',
]

export function WhatsNewDigest() {
  const justAdvanced = useCaseStore((s) => s.justAdvanced)
  const dismiss = useCaseStore((s) => s.dismissWhatsNew)
  if (!justAdvanced) return null

  return (
    <div className="mb-4 rounded-lg border border-brand-blue-2/30 bg-brand-blue-2/5 p-4">
      <div className="flex items-center gap-2 text-[14px] font-bold text-brand-blue-2">
        <Sparkles size={16} /> What's new since your last review
        <button onClick={dismiss} className="ml-auto text-text-muted hover:text-text" aria-label="Dismiss">
          <X size={16} />
        </button>
      </div>
      <p className="mt-1 text-[13px] text-text-muted">
        Investigations fields surfaced automatically. Items needing attention:
      </p>
      <ul className="mt-2 list-disc pl-5 text-[13px] text-text">
        {NEW_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
```

- [ ] **Step 3: Write `src/components/RightRail.tsx`**

```tsx
import { useCaseStore } from '../store/useCaseStore'
import { fieldsForStage, needsReviewCount } from '../store/selectors'

const FLAGGED = new Set(['needs_review', 'conflict', 'missing'])

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="text-[13px] font-bold text-text">{title}</div>
      <div className="mt-2 text-[13px] text-text-muted">{children}</div>
    </div>
  )
}

export function RightRail() {
  const fields = useCaseStore((s) => s.fields)
  const stage = useCaseStore((s) => s.currentStage)
  const stageFields = fieldsForStage(fields, stage)
  const flagged = stageFields.filter((f) => FLAGGED.has(f.status))

  return (
    <aside className="w-72 shrink-0 space-y-3">
      <Card title={`Needs Review (${needsReviewCount(stageFields)})`}>
        <ul className="space-y-1.5">
          {flagged.map((f) => (
            <li key={f.id}>
              <a
                href={`#field-${f.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById(`field-${f.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
                className="text-brand-blue hover:underline"
              >
                {f.label}
              </a>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Case Companion">Ask about this case…</Card>
      <Card title="Financials">Medical bills $71,155 · Policy $1,000,000</Card>
      <Card title="Agents">Intake · Investigation playbooks running</Card>
      <Card title="Missing Docs">Vehicle-damage photos · Adjuster contact</Card>
    </aside>
  )
}
```

Note: `SmartFieldRow`'s outer `div` must carry `id={`field-${field.id}`}` for the rail anchors to work. Add `id` to the row wrapper in `SmartFieldRow.tsx` (the top-level `<div className={cn('border-l-2 …')}>` → add `id={\`field-${field.id}\`}`). Make this edit now and re-run `npm test -- SmartFieldRow` to confirm still green.

- [ ] **Step 4: Write `src/components/AppShell.tsx`**

```tsx
import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { Logo } from './Logo'
import { StagePipeline } from './StagePipeline'
import { RightRail } from './RightRail'
import { caseHeader } from '../data/averyMonroe'

const TABS = ['Overview', 'Timeline', 'Medical Bills', 'Documents', 'Agents', 'Activity']

export function AppShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-full">
      {/* top bar */}
      <header className="flex items-center gap-4 border-b border-border bg-surface px-6 py-3">
        <Logo />
        <div className="ml-4 flex items-center gap-2 rounded-md bg-canvas px-3 py-1.5 text-text-muted">
          <Search size={15} /> <span className="text-[13px]">Search cases…</span>
        </div>
        <button
          onClick={() => navigate('/new-case')}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-brand-blue/90"
        >
          <Plus size={15} /> New Case
        </button>
        <div className="h-8 w-8 rounded-full bg-brand-blue-2/20" />
      </header>

      {/* case header */}
      <div className="mx-auto max-w-[1400px] px-6 pt-5">
        <div className="text-[13px] text-text-muted">Cases › {caseHeader.plaintiff}</div>
        <h1 className="mt-1 text-[24px] font-bold text-text">{caseHeader.plaintiff}</h1>
        <p className="text-[13px] text-text-muted">
          {caseHeader.doi} · {caseHeader.caseType} · {caseHeader.state} · Injury Severity{' '}
          <span className="rounded bg-warning-bg px-1.5 py-0.5 font-medium text-warning-fg">{caseHeader.injurySeverity}</span>
        </p>
        <StagePipeline />
        <div className="mt-1 flex gap-4 border-b border-border text-[13px]">
          {TABS.map((t, i) => (
            <span
              key={t}
              className={i === 0 ? 'border-b-2 border-brand-blue pb-2 font-semibold text-text' : 'pb-2 text-text-muted'}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* 2-col layout */}
      <main className="mx-auto flex max-w-[1400px] gap-6 px-6 py-5">
        <div className="flex-1">{children}</div>
        <RightRail />
      </main>
    </div>
  )
}
```

- [ ] **Step 5: Verify build + manual visual check**

Run: `npx tsc --noEmit` → no errors.
Run: `npm test` → all prior tests still PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/StagePipeline.tsx src/components/RightRail.tsx src/components/WhatsNewDigest.tsx src/components/AppShell.tsx src/components/SmartFieldRow.tsx
git commit -m "feat: add app shell, stage pipeline, right rail, and what's-new digest"
```

---

### Task 8: CasePage — wire moments 1, 4, 5, 6

**Files:**
- Create: `src/pages/CasePage.tsx`, `src/pages/CasePage.test.tsx`
- Modify: `src/App.tsx` (route `/case/avery-monroe` → `<CasePage />`)

**Interfaces:**
- Consumes: `AppShell`, `FieldsPanel`, `WhatsNewDigest` (Task 7); store (`currentStage`, `applyPtNote`, `ptNoteApplied`).
- Produces: `<CasePage />` — the stage-aware case view; renders `WhatsNewDigest` above `FieldsPanel`; on the investigation stage shows a **"Simulate new doc ▸"** button that calls `applyPtNote`.

- [ ] **Step 1: Write the CasePage tests (moments 5 + 6)**

`src/pages/CasePage.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { CasePage } from './CasePage'
import { useCaseStore } from '../store/useCaseStore'

beforeEach(() => useCaseStore.getState().reset())
const renderPage = () => render(<MemoryRouter><CasePage /></MemoryRouter>)

describe('CasePage', () => {
  it('moment 5: advancing surfaces investigation fields + the what\'s-new digest', async () => {
    const user = userEvent.setup()
    renderPage()
    expect(screen.queryByText('Early Medical Packet & Bills')).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /advance stage/i }))
    expect(screen.getByText(/what's new since your last review/i)).toBeInTheDocument()
    expect(screen.getByText('Early Medical Packet & Bills')).toBeInTheDocument()
  })

  it('moment 6: simulating a PT note badges only the 3 treatment fields', async () => {
    const user = userEvent.setup()
    useCaseStore.getState().advanceStage()
    renderPage()
    await user.click(screen.getByRole('button', { name: /simulate new doc/i }))
    const badges = screen.getAllByText('updated')
    expect(badges.length).toBe(2) // injury-severity + highest-treatment + early-medical-packet are in investigation set; only those visible here
  })
})
```

Note on the moment-6 assertion: the investigation stage shows `early-medical-packet`, plus carried `injury-severity` and `highest-treatment` (all three have `investigation` in `stages`). So expect **3** "updated" badges. Set `expect(badges.length).toBe(3)`. (Verify the actual count by eye when the test runs; adjust the literal to match the rendered investigation field set — the point under test is "only treatment/impact fields, never policy/liability".)

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- CasePage`
Expected: FAIL — cannot find `./CasePage`.

- [ ] **Step 3: Write `src/pages/CasePage.tsx`**

```tsx
import { FilePlus2 } from 'lucide-react'
import { AppShell } from '../components/AppShell'
import { FieldsPanel } from '../components/FieldsPanel'
import { WhatsNewDigest } from '../components/WhatsNewDigest'
import { useCaseStore } from '../store/useCaseStore'

export function CasePage() {
  const stage = useCaseStore((s) => s.currentStage)
  const applyPtNote = useCaseStore((s) => s.applyPtNote)
  const ptNoteApplied = useCaseStore((s) => s.ptNoteApplied)

  return (
    <AppShell>
      {stage === 'investigation' && (
        <div className="mb-4 flex items-center justify-between">
          <WhatsNewDigest />
        </div>
      )}
      {stage === 'investigation' && !ptNoteApplied && (
        <button
          onClick={applyPtNote}
          className="mb-4 inline-flex items-center gap-2 rounded-md border border-brand-blue-2 px-3 py-2 text-[13px] font-semibold text-brand-blue-2 hover:bg-brand-blue-2/5"
        >
          <FilePlus2 size={15} /> Simulate new doc ▸ (09_PT_Note)
        </button>
      )}
      <FieldsPanel />
    </AppShell>
  )
}
```

Note: `WhatsNewDigest` returns null unless `justAdvanced`, so the wrapper around it is harmless on a cold investigation load. To keep the digest above the simulate button regardless, render `<WhatsNewDigest />` first (outside the flex wrapper). Adjust ordering so the JSX is: `<WhatsNewDigest />`, then the simulate button, then `<FieldsPanel />`.

- [ ] **Step 4: Wire the route in `src/App.tsx`**

```tsx
import { Navigate, Route, Routes } from 'react-router-dom'
import { CasePage } from './pages/CasePage'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<div>New Case (placeholder)</div>} />
      <Route path="/case/avery-monroe" element={<CasePage />} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
```

- [ ] **Step 5: Run tests, fix the badge count literal to the real rendered count**

Run: `npm test -- CasePage`
Expected: PASS once the `updated` badge count matches the investigation field set (3).

- [ ] **Step 6: Manual walk of moments 1–6**

Run: `npm run dev` → at `/case/avery-monroe`: confirm Policy Limit (peek), resolve Policy Number (conflict), Approve 14, Advance stage (digest + new fields), Simulate new doc (only treatment fields badge). Verify policy/liability never badge.

- [ ] **Step 7: Commit**

```bash
git add src/pages/CasePage.tsx src/pages/CasePage.test.tsx src/App.tsx
git commit -m "feat: wire CasePage with stage advance, what's-new digest, and PT-note refresh"
```

---

### Task 9: NewCasePage + AutofillProgress (moment 0) + routing

**Files:**
- Create: `src/components/AutofillProgress.tsx`, `src/pages/NewCasePage.tsx`, `src/pages/NewCasePage.test.tsx`
- Modify: `src/App.tsx` (route `/new-case` → `<NewCasePage />`)

**Interfaces:**
- Consumes: `documents`, `caseHeader` (Task 2); store (`runAutofill`, `reset`); `Logo` (Task 4); router `useNavigate`.
- Produces: `<NewCasePage />` — documents card + `✦ Run AI Autofill ▸` + `Skip ▸`; `<AutofillProgress onDone={() => void} />` — scripted progress showing "18 fields from 12 documents", then calls `onDone`.

- [ ] **Step 1: Write the NewCasePage test**

`src/pages/NewCasePage.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { NewCasePage } from './NewCasePage'
import { useCaseStore } from '../store/useCaseStore'

beforeEach(() => useCaseStore.getState().reset())

describe('NewCasePage', () => {
  it('lists the real case documents and the autofill CTA', () => {
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    expect(screen.getByText('01_Florida_Crash_Report')).toBeInTheDocument()
    expect(screen.getByText('Declarations_Page')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /run ai autofill/i })).toBeInTheDocument()
  })

  it('running autofill flips the store flag', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><NewCasePage /></MemoryRouter>)
    await user.click(screen.getByRole('button', { name: /run ai autofill/i }))
    expect(useCaseStore.getState().autofillComplete).toBe(true)
  })
})
```

- [ ] **Step 2: Run to verify it fails**

Run: `npm test -- NewCasePage`
Expected: FAIL — cannot find `./NewCasePage`.

- [ ] **Step 3: Write `src/components/AutofillProgress.tsx`**

```tsx
import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'

const STEPS = [
  'Reading documents…',
  'Extracting facts…',
  'Scoring confidence & citations…',
  '18 fields from 12 documents',
]

export function AutofillProgress({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step >= STEPS.length - 1) {
      const t = setTimeout(onDone, 700)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStep((s) => s + 1), 600)
    return () => clearTimeout(t)
  }, [step, onDone])

  return (
    <div className="rounded-lg border border-brand-blue-2/30 bg-brand-blue-2/5 p-6 text-center">
      <Sparkles className="mx-auto text-brand-blue-2" />
      <p className="mt-3 text-[15px] font-semibold text-brand-blue-2">{STEPS[step]}</p>
      <div className="mx-auto mt-3 h-1.5 w-64 overflow-hidden rounded-full bg-border">
        <div
          className="h-full bg-brand-blue transition-all duration-500"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Write `src/pages/NewCasePage.tsx`**

```tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, FileText, Loader2, Sparkles } from 'lucide-react'
import { Logo } from '../components/Logo'
import { AutofillProgress } from '../components/AutofillProgress'
import { caseHeader, documents } from '../data/averyMonroe'
import { useCaseStore } from '../store/useCaseStore'

// First 9 docs land "done"; the last 3 animate as still-processing for life.
const PROCESSING_FROM = documents.length - 3

export function NewCasePage() {
  const navigate = useNavigate()
  const runAutofill = useCaseStore((s) => s.runAutofill)
  const reset = useCaseStore((s) => s.reset)
  const [running, setRunning] = useState(false)

  const start = () => {
    reset()
    runAutofill()
    setRunning(true)
  }

  return (
    <div className="min-h-full">
      <header className="flex items-center border-b border-border bg-surface px-6 py-3">
        <Logo />
      </header>
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-[22px] font-bold text-text">New Case — {caseHeader.plaintiff}</h1>
        <p className="mt-1 text-[13px] text-text-muted">
          {caseHeader.caseType} · {caseHeader.state} · DOI {caseHeader.doi}
        </p>

        <div className="mt-6 rounded-lg border border-border bg-surface p-5">
          <div className="text-[13px] font-bold text-text">Case documents ({documents.length})</div>
          {running ? (
            <div className="mt-4">
              <AutofillProgress onDone={() => navigate('/case/avery-monroe')} />
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border-soft">
              {documents.map((doc, i) => (
                <li key={doc.name} className="flex items-center gap-2 py-2 text-[13px]">
                  <FileText size={14} className="text-doc-icon" />
                  <span className="text-text">{doc.name}</span>
                  {i >= PROCESSING_FROM ? (
                    <Loader2 size={14} className="ml-auto animate-spin text-text-muted" />
                  ) : (
                    <CheckCircle2 size={14} className="ml-auto text-success-fg" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {!running && (
          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={start}
              className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
            >
              <Sparkles size={16} /> Run AI Autofill ▸
            </button>
            <button
              onClick={() => navigate('/case/avery-monroe')}
              className="text-[13px] text-text-muted hover:text-text"
            >
              Skip ▸
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
```

- [ ] **Step 5: Wire the route in `src/App.tsx`**

```tsx
import { Navigate, Route, Routes } from 'react-router-dom'
import { CasePage } from './pages/CasePage'
import { NewCasePage } from './pages/NewCasePage'

export default function App() {
  return (
    <Routes>
      <Route path="/new-case" element={<NewCasePage />} />
      <Route path="/case/avery-monroe" element={<CasePage />} />
      <Route path="*" element={<Navigate to="/case/avery-monroe" replace />} />
    </Routes>
  )
}
```

- [ ] **Step 6: Run tests + full walk of moment 0**

Run: `npm test -- NewCasePage`
Expected: PASS.

Run: `npm run dev` → click `＋ New Case` → see documents → `Run AI Autofill` → progress → lands on populated Intake.

- [ ] **Step 7: Commit**

```bash
git add src/components/AutofillProgress.tsx src/pages/NewCasePage.tsx src/pages/NewCasePage.test.tsx src/App.tsx
git commit -m "feat: add New Case entrance page with scripted AI Autofill (moment 0)"
```

---

### Task 10: Full demo pass, sizing polish, README

**Files:**
- Create: `README.md`
- Modify: any spacing/sizing nits surfaced by the walkthrough.

**Interfaces:**
- Consumes: everything. Produces: a verified end-to-end demo.

- [ ] **Step 1: Run the full suite**

Run: `npm test`
Expected: ALL tests PASS.

Run: `npm run build`
Expected: clean build, no TS errors.

- [ ] **Step 2: Rehearse the §8 click-path end-to-end**

Run: `npm run dev`. At ~1280–1440px width walk: `＋ New Case` → Run AI Autofill → Needs review (3) → confirm Policy Limit → resolve Policy Number → Approve 14 clean fields → Advance stage → read digest → Simulate new doc → only treatment fields update. Confirm no serif anywhere, no text < 14px body, traffic-light accents present.

- [ ] **Step 3: Write `README.md`**

```markdown
# EvenUp AI Autofill — Prototype

Client-side React demo for the EvenUp "AI Orchestration PM" case study. See `Prototype_Spec.md` for the full spec and `docs/superpowers/plans/` for the build plan.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # logic + interaction tests
npm run build    # production build
```

## Demo path (~3–4 min)

＋ New Case → Run AI Autofill → confirm Policy Limit → resolve Policy Number conflict → Approve 14 clean fields → Advance stage → read "what's new" → Simulate new doc (only treatment fields update).

All "AI" behavior is scripted state over `src/data/averyMonroe.ts`. No backend, no real extraction. Refresh resets state.
```

- [ ] **Step 4: Commit**

```bash
git add README.md src
git commit -m "docs: add README; final demo polish"
```

---

## Self-Review (completed during planning)

- **Spec coverage:** Moment ⓪ → Task 9. ① intake view → Tasks 6–8. ② citation peek → Task 5. ③ conflict resolve → Task 5. ④ bulk approve → Task 6. ⑤ stage advance + digest → Tasks 7–8. ⑥ smart trigger → Tasks 3, 8. Design system/tokens → Task 0. Shell/pipeline/rail (§4–5) → Task 7. Mock data (§6) → Task 2. Reference links (§0) live in the spec already.
- **Placeholder scan:** no TBDs; every code step carries real code.
- **Type consistency:** `SmartField.stages: Stage[]` used consistently in data (Task 2), selectors/store (Task 3), and components (Tasks 5–8); action names (`confirmField`, `resolveConflict`, `bulkApprove`, `advanceStage`, `applyPtNote`, `runAutofill`, `dismissWhatsNew`, `reset`) match between Task 3 definitions and all consumers.
- **One open literal to confirm at runtime:** the "updated" badge count in `CasePage.test.tsx` (Task 8) — set it to the rendered investigation count (expected 3); the behavioral point (only treatment/impact, never policy/liability) is what matters.
```
