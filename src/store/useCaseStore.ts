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
