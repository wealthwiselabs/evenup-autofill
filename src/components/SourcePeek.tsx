import { ExternalLink, FileText } from 'lucide-react'
import type { Citation } from '../data/types'

// Compact inline bar: a quick glance at the cited source + one-click Confirm.
// "Review source" escalates to the side panel, which owns the full passage.
export function SourcePeek({
  citation,
  onConfirm,
  onReviewSource,
  onClose,
}: {
  citation: Citation
  onConfirm: () => void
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
        <button
          onClick={onConfirm}
          className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
        >
          Confirm
        </button>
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
