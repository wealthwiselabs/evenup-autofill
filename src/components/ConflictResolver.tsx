import { useState } from 'react'
import { FileText } from 'lucide-react'
import type { Candidate } from '../data/types'

export function ConflictResolver({
  candidates,
  onResolve,
  onViewSource,
  onClose,
}: {
  candidates: Candidate[]
  onResolve: (value: string) => void
  onViewSource: (rankedIndex: number) => void
  onClose: () => void
}) {
  const ranked = [...candidates].sort((a, b) => a.authorityRank - b.authorityRank)
  const [picked, setPicked] = useState(ranked[0].value)

  return (
    <div className="mt-2 rounded-md border border-danger-fg/30 bg-danger-bg/40 p-3">
      <p className="text-xs font-semibold text-danger-fg">Conflicting values — pick the source of record</p>
      <div className="mt-2 space-y-2">
        {ranked.map((c, i) => (
          <label key={c.value} className="flex cursor-pointer items-start gap-2 rounded-md bg-surface p-2 ring-1 ring-border">
            <input
              type="radio"
              name="conflict"
              className="mt-1"
              checked={picked === c.value}
              onChange={() => setPicked(c.value)}
            />
            <span className="text-[13px]">
              <span className="font-semibold text-text">{c.value}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  onViewSource(i)
                }}
                className="ml-2 inline-flex items-center gap-1 text-brand-blue hover:underline"
              >
                <FileText size={12} /> {c.source} · {c.page}
              </button>
              <span className="ml-2 rounded bg-canvas px-1.5 py-0.5 text-[11px] text-text-muted">
                authority #{c.authorityRank}
              </span>
              <span className="block italic text-text-muted">"{c.snippet}"</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-[12px] text-text-muted">Crash report outranks ER bill (source authority).</p>
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => onResolve(picked)}
          className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
        >
          Resolve
        </button>
        <button onClick={onClose} className="ml-auto text-[13px] text-text-muted hover:text-text">
          Close
        </button>
      </div>
    </div>
  )
}
