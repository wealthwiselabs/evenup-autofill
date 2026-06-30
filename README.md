# EvenUp AI Autofill — Prototype

**▶ Live demo: https://wealthwiselabs.github.io/evenup-autofill/**

A 100% client-side React prototype for the EvenUp "AI Orchestration PM" case study. It demos **AI Autofill**: turning a pile of case documents into a structured case record where every field is a cited, confidence-scored fact, surfaced for the current stage, with deterministic conflict resolution and surgical refresh.

- Full spec: [`Prototype_Spec.md`](./Prototype_Spec.md)
- Source-grounded data/UI reference: [`docs/ground-truth-avery-monroe.md`](./docs/ground-truth-avery-monroe.md)
- Build plan: [`docs/superpowers/plans/`](./docs/superpowers/plans/)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # logic + interaction tests (Vitest)
npm run build    # type-check + production build
```

## Demo path (~3–4 min)

**＋ New Case → Run AI Autofill** ("18 fields from 36 documents" → lands on the populated Intake view) → point out **Needs review (3)** → **confirm Policy Limit** (citation peek) → **resolve the Policy Number conflict** (plaintiff State Farm; crash report outranks ER bill by source authority) → **Approve 14 clean fields** → **Advance stage** (Intake → Investigations) → read the **"what's new"** digest → **Simulate new PT note** (only the three treatment/impact fields badge "updated"; policy/liability untouched).

For a cold start mid-deck, skip the entrance and open directly on `/case/avery-monroe`.

## How it works

All "AI" behavior is **scripted state** over a single mock-data module — there is no backend, no LLM, and no real extraction. "Autofill" and "a new document arrives" are zustand state transitions. Refreshing the page resets state (fine for a live demo).

- **Data** (`src/data/averyMonroe.ts`) — the Avery Monroe case, grounded in the real case files (see the ground-truth doc). 18 intake fields = 15 auto-accepted + 2 needs-review + 1 conflict.
- **State** (`src/store/`) — `useCaseStore` (zustand) holds fields, stage, and the autofill/PT-note flags; pure `selectors` derive counts, grouping, and the stage-filtered view.
- **View** (`src/components/`, `src/pages/`) — one stage-aware `CasePage` (Intake/Investigations are stage state, not separate routes), a `NewCasePage` entrance, and a shared `AppShell` + `SmartFieldRow`. The design matches EvenUp's real product UI (light, card-based, blue/indigo accents, Inter sans).

## Tech

React 19 · TypeScript · Vite · Tailwind 3 · react-router-dom · zustand · lucide-react · Vitest + Testing Library.
