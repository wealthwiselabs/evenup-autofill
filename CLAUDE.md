# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A **front-end-only clickable React prototype** for the EvenUp "AI Autofill / AI Orchestration PM" case study — a job-search portfolio artifact, walked through live and screenshotted into a deck. `Prototype_Spec.md` is the **locked single source of truth** for the build (screens, components, mock data, demo click-path). Read it before writing any code.

**Status:** as of this writing the repo is spec-only — no `package.json` or source exists yet. The first task is to scaffold the app described below. The companion PRD lives outside this repo at `Dropbox/.../company_research/EvenUp/case_study/AI_Autofill_PRD.md`.

## Stack & commands

- **React 19 + TypeScript + Vite + Tailwind 3.** `react-router-dom` (screen/stage flow), `zustand` (field data, statuses, review queue), `lucide-react` (icons), `clsx`.
- `npm run dev` — local dev server (the demo runs on localhost; this is enough for a live walkthrough).
- 100% client-side. **No backend, no auth, no real extraction/LLM, no persistence.** Refresh resets state — that's acceptable for the demo.
- Optional deploy target: GitHub Pages, only if a shareable URL is needed for the deck.

## Architecture — read this before building

The spec's "6 screens" are **6 demo moments layered over 2 real page components**, not 6 routes. Build:

- **Two page components** — Intake & Screening, Investigations — sharing **one `AppShell`** and **one `SmartFieldRow`**.
- The other "moments" (citation peek, conflict resolve, bulk-approve, smart-trigger, stage advance) are **interactions and state transitions on those pages**, not new screens. Resist creating extra routes; it bloats the build and breaks the single rehearsable demo path.

**All mock data lives in one module: `src/data/averyMonroe.ts`.** "Autofill" and "a new document arrives" are **scripted state transitions over this data**, never real work. The data is grounded in the real Avery Monroe case; the `SmartField` / `Candidate` / `Status` / `Conf` types are defined in spec §6 — use them verbatim.

Key state-driven behaviors (driven by zustand, defined in spec §5 and §7):
- **Stage pipeline** is interactive — `Advance stage ▸` drives Intake → Investigations, which **re-surfaces a different field set** plus a "What's new since your last review" digest (the hero moment).
- **Bulk-approve count is dynamic** = current number of `auto_accepted` rows. It must read **"Approve 14 clean fields"** at demo time: seed 15 auto-accepted fields, the demo confirms Policy Limit first (moment ②) leaving 14. Don't hardcode 14.
- **Smart trigger** (simulate new PT note) badges **only** treatment/impact fields (`Early Medical Packet & Bills`, `Highest Level of Treatment`, `Injury Severity`) as "updated" — policy/liability fields stay untouched. This surgical, dependency-driven refresh is a core point; preserve which fields do and don't update.
- **Conflict resolution is deterministic by source authority** — candidates carry an `authorityRank`; the default selection is the highest-authority candidate (crash report outranks ER record). Keep this explainable in the UI.

The end-to-end demo click-path is spec §8 — the prototype must support exactly that sequence cleanly.

## Design constraints that are easy to get wrong

- Match **EvenUp's real product UI**: light, card-based, blue/indigo accents. Exact tokens/colors are in spec §3 — use them.
- **UI font is `Inter` / system sans. Do NOT use a serif** in the app. (EvenUp's marketing site uses PT Serif; the product does not. This is a deliberate, called-out trap.)
- Confidence is shown as a **traffic-light** (green = high/auto, amber = review, red = conflict/low) via chip + left-border accent on the field row.
- Target **1280–1440px** wide, legible at projector zoom — it's screen-shared. No tiny text.

## Out of scope — do not build (spec §9)

Real extraction/LLM/backend/persistence; other cases or case types; stages beyond Intake + Investigations; firm config/catalog editor; learning loop; agent orchestration; auth; real Case Companion chat or Financials/Agents logic (these right-rail cards are **static visuals** for realism). Only the Needs Review rail card is interactive.
