import { ExternalLink, FileText, X } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'

// Right-hand drawer that shows a field's cited source for direct review.
// Opened by clicking a row's document icon (SmartFieldRow → openSourcePanel).
export function SourcePanel() {
  const fieldId = useCaseStore((s) => s.sourcePanelFieldId)
  const field = useCaseStore((s) => s.fields.find((f) => f.id === fieldId) ?? null)
  const close = useCaseStore((s) => s.closeSourcePanel)
  const confirmField = useCaseStore((s) => s.confirmField)

  if (!field || !field.citation) return null
  const { citation } = field
  const canConfirm = field.status !== 'confirmed'

  return (
    <>
      {/* backdrop */}
      <div className="fixed inset-0 z-40 bg-black/20" onClick={close} aria-hidden />

      {/* drawer */}
      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-[400px] flex-col border-l border-border bg-surface shadow-xl"
        role="dialog"
        aria-label={`Source for ${field.label}`}
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="text-[13px] font-bold text-text">Source</div>
          <button onClick={close} aria-label="Close source panel" className="text-text-muted hover:text-text">
            <X size={18} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="text-[12px] uppercase tracking-wide text-text-muted">Field</div>
          <div className="mt-0.5 text-[14px] font-semibold text-text">{field.label}</div>
          <div className="mt-1 text-[14px] text-text">{field.value}</div>

          <div className="mt-5 flex items-center gap-1.5 text-[13px] font-semibold text-brand-blue">
            <FileText size={15} />
            {citation.source} · {citation.page}
          </div>

          {/* simulated document snippet */}
          <div className="mt-3 rounded-md border border-border bg-canvas p-4">
            <div className="mb-2 text-[11px] uppercase tracking-wide text-text-muted">Cited passage</div>
            <p className="text-[13px] italic leading-relaxed text-text">“{citation.snippet}”</p>
          </div>

          <button
            disabled
            className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[13px] text-text-muted"
          >
            <ExternalLink size={14} /> Open full document
          </button>
        </div>

        <footer className="border-t border-border px-5 py-4">
          {canConfirm ? (
            <button
              onClick={() => {
                confirmField(field.id)
                close()
              }}
              className="w-full rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
            >
              Confirm value
            </button>
          ) : (
            <div className="text-center text-[13px] font-medium text-success-fg">✓ Confirmed</div>
          )}
        </footer>
      </aside>
    </>
  )
}
