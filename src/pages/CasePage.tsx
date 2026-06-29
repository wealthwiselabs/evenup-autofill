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
    </AppShell>
  )
}
