import { ExternalLink, FileText } from 'lucide-react'
import type { Citation } from '../data/types'

export function SourcePeek({
  citation,
  onConfirm,
  onClose,
}: {
  citation: Citation
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <div className="mt-2 rounded-md border border-border bg-canvas p-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
        <FileText size={14} />
        {citation.source} · {citation.page}
      </div>
      <p className="mt-1.5 text-[13px] italic text-text">"{citation.snippet}"</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={onConfirm}
          className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
        >
          Confirm
        </button>
        <button className="inline-flex items-center gap-1 text-[13px] text-text-muted" disabled>
          <ExternalLink size={13} /> Open source
        </button>
        <button onClick={onClose} className="ml-auto text-[13px] text-text-muted hover:text-text">
          Close
        </button>
      </div>
    </div>
  )
}
