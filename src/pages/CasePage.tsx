import { Loader2 } from 'lucide-react'
import { AppShell } from '../components/AppShell'
import { FieldsPanel } from '../components/FieldsPanel'
import { WhatsNewDigest } from '../components/WhatsNewDigest'
import { AddDocumentModal } from '../components/AddDocumentModal'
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

  return (
    <AppShell>
      {stage === 'investigation' && <WhatsNewDigest />}
      <FieldsPanel />
      <AdvanceOverlay />
      <AddDocumentModal />
    </AppShell>
  )
}
