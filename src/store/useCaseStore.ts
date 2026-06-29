import { create } from 'zustand'
import type { SmartField, Stage } from '../data/types'
import { allFields, PT_NOTE_UPDATED_IDS } from '../data/averyMonroe'

// Deep-ish clone so reset() restores pristine seed state (refresh-equivalent).
const seed = (): SmartField[] => allFields.map((f) => ({ ...f, candidates: f.candidates.map((c) => ({ ...c })) }))

interface CaseState {
  fields: SmartField[]
  currentStage: Stage
  maxStageReached: Stage // furthest stage advanced to (enables clicking back to earlier stages)
  autofillComplete: boolean
  ptNoteApplied: boolean
  justAdvanced: boolean
  intakeDigestOpen: boolean // intake "what's new" summary visible (post-autofill arrival)
  advancing: boolean // true while the "extracting…" transition modal plays
  addDocOpen: boolean // true while the Add-document (upload + classify) modal is open
  expandedFieldId: string | null // which field row is expanded inline (lifted so the rail can expand it too)
  sourcePanelFieldId: string | null // which field's source is open in the right side panel
  sourcePanelIndex: number // which source in the panel accordion to expand first
  confirmField: (id: string) => void
  reopenField: (id: string) => void
  resolveConflict: (id: string, value: string) => void
  editField: (id: string, value: string) => void
  setDecision: (id: string, verdict: string) => void
  editDecisionRationale: (id: string, rationale: string) => void
  bulkApprove: () => void
  advanceStage: () => void
  goToStage: (stage: Stage) => void
  setAdvancing: (advancing: boolean) => void
  applyPtNote: () => void
  openAddDocument: () => void
  closeAddDocument: () => void
  runAutofill: () => void
  dismissWhatsNew: () => void
  dismissIntakeDigest: () => void
  toggleExpanded: (id: string) => void
  setExpanded: (id: string | null) => void
  openSourcePanel: (id: string, index?: number) => void
  closeSourcePanel: () => void
  reset: () => void
}

const patch = (fields: SmartField[], id: string, change: Partial<SmartField>): SmartField[] =>
  fields.map((f) => (f.id === id ? { ...f, ...change } : f))

export const useCaseStore = create<CaseState>((set) => ({
  fields: seed(),
  currentStage: 'intake',
  maxStageReached: 'intake',
  autofillComplete: false,
  ptNoteApplied: false,
  justAdvanced: false,
  intakeDigestOpen: true,
  advancing: false,
  addDocOpen: false,
  expandedFieldId: null,
  sourcePanelFieldId: null,
  sourcePanelIndex: 0,

  confirmField: (id) => set((s) => ({ fields: patch(s.fields, id, { status: 'confirmed' }) })),

  // Pull a confirmed field back into the review queue.
  reopenField: (id) => set((s) => ({ fields: patch(s.fields, id, { status: 'needs_review' }) })),

  resolveConflict: (id, value) =>
    set((s) => ({
      fields: s.fields.map((f) => {
        if (f.id !== id) return f
        // Attach the chosen candidate's citation so the resolved field stays inspectable
        // (doc icon + source peek); the panel still shows ALL candidates for comparison.
        const chosen = f.candidates.find((c) => c.value === value)
        return {
          ...f,
          value,
          status: 'confirmed',
          confidence: 'high',
          citation: chosen ? { source: chosen.source, page: chosen.page, snippet: chosen.snippet } : f.citation,
        }
      }),
    })),

  // A manual edit only corrects the value — it does NOT confirm the field.
  // Confirmation stays an explicit, separate action.
  editField: (id, value) => set((s) => ({ fields: patch(s.fields, id, { value }) })),

  // Pick an intake-decision verdict. "Not decided" reopens it for review; any real verdict confirms it.
  setDecision: (id, verdict) =>
    set((s) => ({
      fields: patch(s.fields, id, { value: verdict, status: verdict === 'Not decided' ? 'needs_review' : 'confirmed' }),
    })),

  editDecisionRationale: (id, rationale) =>
    set((s) => ({
      fields: s.fields.map((f) => (f.id === id && f.decision ? { ...f, decision: { ...f.decision, rationale } } : f)),
    })),

  bulkApprove: () =>
    set((s) => ({
      fields: s.fields.map((f) => (f.status === 'auto_accepted' ? { ...f, status: 'confirmed' } : f)),
    })),

  advanceStage: () => set({ currentStage: 'investigation', maxStageReached: 'investigation', justAdvanced: true }),

  // Manual stage navigation (e.g. clicking a completed pill to go back) — no "what's new" digest.
  goToStage: (stage) => set({ currentStage: stage, justAdvanced: false }),

  setAdvancing: (advancing) => set({ advancing }),

  applyPtNote: () =>
    set((s) => ({
      ptNoteApplied: true,
      fields: s.fields.map((f) => (PT_NOTE_UPDATED_IDS.includes(f.id) ? { ...f, updated: true } : f)),
    })),

  openAddDocument: () => set({ addDocOpen: true }),
  closeAddDocument: () => set({ addDocOpen: false }),

  runAutofill: () => set({ autofillComplete: true }),
  dismissWhatsNew: () => set({ justAdvanced: false }),
  dismissIntakeDigest: () => set({ intakeDigestOpen: false }),

  toggleExpanded: (id) => set((s) => ({ expandedFieldId: s.expandedFieldId === id ? null : id })),
  setExpanded: (id) => set({ expandedFieldId: id }),

  openSourcePanel: (id, index = 0) => set({ sourcePanelFieldId: id, sourcePanelIndex: index }),
  closeSourcePanel: () => set({ sourcePanelFieldId: null }),

  reset: () =>
    set({
      fields: seed(),
      currentStage: 'intake',
      maxStageReached: 'intake',
      autofillComplete: false,
      ptNoteApplied: false,
      justAdvanced: false,
      intakeDigestOpen: true,
      advancing: false,
      addDocOpen: false,
      expandedFieldId: null,
      sourcePanelFieldId: null,
      sourcePanelIndex: 0,
    }),
}))
