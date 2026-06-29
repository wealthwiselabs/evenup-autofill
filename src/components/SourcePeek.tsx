import { CircleCheck, ExternalLink, FileText } from 'lucide-react'
import type { Citation } from '../data/types'

// Compact inline bar. Unconfirmed: quick one-click Confirm. Confirmed: a "Confirmed"
// state with a subtle Reopen. "Review source" escalates to the full side panel.
export function SourcePeek({
  citation,
  confirmed,
  onConfirm,
  onReopen,
  onReviewSource,
  onClose,
}: {
  citation: Citation
  confirmed: boolean
  onConfirm: () => void
  onReopen: () => void
  onReviewSource: () => void
  onClose: () => void
}) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3 rounded-md border border-border bg-canvas px-3 py-2">
      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-blue">
        <FileText size={14} />
        {citation.source} · {citation.page}
      </span>
      <div className="ml-auto flex items-center gap-3">
        {confirmed ? (
          <>
            <span className="inline-flex items-center gap-1 text-[13px] font-medium text-success-fg">
              <CircleCheck size={14} /> Confirmed
            </span>
            <button onClick={onReopen} className="text-[13px] text-text-muted hover:text-text">
              Reopen
            </button>
          </>
        ) : (
          <button
            onClick={onConfirm}
            className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
          >
            Confirm
          </button>
        )}
        <button
          onClick={onReviewSource}
          className="inline-flex items-center gap-1 text-[13px] font-medium text-brand-blue hover:underline"
        >
          Review source <ExternalLink size={13} />
        </button>
        <button onClick={onClose} className="text-[13px] text-text-muted hover:text-text">
          Close
        </button>
      </div>
    </div>
  )
}
