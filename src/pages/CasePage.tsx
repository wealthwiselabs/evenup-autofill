import { FilePlus2, Loader2 } from 'lucide-react'
import { AppShell } from '../components/AppShell'
import { FieldsPanel } from '../components/FieldsPanel'
import { WhatsNewDigest } from '../components/WhatsNewDigest'
import { useCaseStore } from '../store/useCaseStore'

function AdvanceOverlay() {
  const advancing = useCaseStore((s) => s.advancing)
  if (!advancing) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface px-10 py-8 shadow-xl">
        <Loader2 className="animate-spin text-brand-blue" size={28} />
        <div className="text-[15px] font-semibold text-text">Extracting investigation fields…</div>
        <div className="text-[13px] text-text-muted">Running the Investigations playbook across the case file</div>
      </div>
    </div>
  )
}

export function CasePage() {
  const stage = useCaseStore((s) => s.currentStage)
  const applyPtNote = useCaseStore((s) => s.applyPtNote)
  const ptNoteApplied = useCaseStore((s) => s.ptNoteApplied)

  return (
    <AppShell>
      {stage === 'investigation' && <WhatsNewDigest />}
      {stage === 'investigation' && !ptNoteApplied && (
        <button
          onClick={applyPtNote}
          className="mb-4 inline-flex items-center gap-2 rounded-md border border-brand-blue-2 px-3 py-2 text-[13px] font-semibold text-brand-blue-2 hover:bg-brand-blue-2/5"
        >
          <FilePlus2 size={15} /> Simulate new doc ▸ (09_PT_Note)
        </button>
      )}
      <FieldsPanel />
      <AdvanceOverlay />
    </AppShell>
  )
}
