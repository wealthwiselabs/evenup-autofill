import { useState } from 'react'
import { FileText } from 'lucide-react'
import type { SmartField } from '../data/types'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'
import { StatusChip } from './StatusChip'
import { ConfidenceDot } from './ConfidenceDot'
import { UpdatedBadge } from './UpdatedBadge'
import { SourcePeek } from './SourcePeek'
import { ConflictResolver } from './ConflictResolver'

const ACCENT: Record<string, string> = {
  auto_accepted: 'border-l-success-fg',
  confirmed: 'border-l-success-fg',
  needs_review: 'border-l-warning-strong',
  conflict: 'border-l-danger-fg',
  missing: 'border-l-text-muted',
}

export function SmartFieldRow({ field }: { field: SmartField }) {
  const [open, setOpen] = useState(false)
  const confirmField = useCaseStore((s) => s.confirmField)
  const resolveConflict = useCaseStore((s) => s.resolveConflict)
  const isConflict = field.status === 'conflict'

  return (
    <div id={`field-${field.id}`} className={cn('border-l-2 bg-surface', ACCENT[field.status] ?? 'border-l-border')}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-canvas/60"
        aria-expanded={open}
        aria-label={field.label}
      >
        <span className="w-48 shrink-0 text-[13px] text-text-muted">{field.label}</span>
        <span className="flex-1 text-[14px] text-text">{field.value}</span>
        {field.updated && <UpdatedBadge />}
        <ConfidenceDot confidence={field.confidence} />
        <StatusChip status={field.status} />
        {field.citation && <FileText size={14} className="text-brand-blue" />}
      </button>

      {open && isConflict && (
        <div className="px-4 pb-3">
          <ConflictResolver
            candidates={field.candidates}
            onResolve={(value) => {
              resolveConflict(field.id, value)
              setOpen(false)
            }}
            onClose={() => setOpen(false)}
          />
        </div>
      )}

      {open && !isConflict && field.citation && (
        <div className="px-4 pb-3">
          <SourcePeek
            citation={field.citation}
            onConfirm={() => {
              confirmField(field.id)
              setOpen(false)
            }}
            onClose={() => setOpen(false)}
          />
        </div>
      )}
    </div>
  )
}
