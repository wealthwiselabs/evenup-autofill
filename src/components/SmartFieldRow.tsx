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
  const open = useCaseStore((s) => s.expandedFieldId === field.id)
  const toggleExpanded = useCaseStore((s) => s.toggleExpanded)
  const setExpanded = useCaseStore((s) => s.setExpanded)
  const confirmField = useCaseStore((s) => s.confirmField)
  const resolveConflict = useCaseStore((s) => s.resolveConflict)
  const openSourcePanel = useCaseStore((s) => s.openSourcePanel)
  const isConflict = field.status === 'conflict'

  return (
    <div id={`field-${field.id}`} className={cn('border-l-2 bg-surface', ACCENT[field.status] ?? 'border-l-border')}>
      <div className="flex items-stretch">
        {/* clickable row body — expands inline */}
        <button
          onClick={() => toggleExpanded(field.id)}
          className="flex flex-1 items-center gap-3 px-4 py-3 text-left hover:bg-canvas/60"
          aria-expanded={open}
          aria-label={field.label}
        >
          <span className="w-48 shrink-0 text-[13px] text-text-muted">{field.label}</span>
          <span className="flex-1 text-[14px] text-text">{field.value}</span>
          {/* fixed-width trailing columns so dots + chips align across all rows */}
          <span className="flex w-20 shrink-0 justify-end">{field.updated && <UpdatedBadge />}</span>
          <span className="flex w-3 shrink-0 justify-center">
            <ConfidenceDot confidence={field.confidence} />
          </span>
          <span className="w-32 shrink-0">
            <StatusChip status={field.status} />
          </span>
        </button>

        {/* fixed source-icon slot (kept even when empty, so the columns above stay aligned) */}
        <div className="flex w-10 shrink-0 items-center justify-center">
          {field.citation && (
            <button
              onClick={() => openSourcePanel(field.id)}
              aria-label="View source"
              title="View source"
              className="rounded p-1 text-brand-blue hover:bg-brand-blue/10"
            >
              <FileText size={15} />
            </button>
          )}
        </div>
      </div>

      {open && isConflict && (
        <div className="px-4 pb-3">
          <ConflictResolver
            candidates={field.candidates}
            onResolve={(value) => {
              resolveConflict(field.id, value)
              setExpanded(null)
            }}
            onClose={() => setExpanded(null)}
          />
        </div>
      )}

      {open && !isConflict && field.citation && (
        <div className="px-4 pb-3">
          <SourcePeek
            citation={field.citation}
            onConfirm={() => {
              confirmField(field.id)
              setExpanded(null)
            }}
            onClose={() => setExpanded(null)}
          />
        </div>
      )}
    </div>
  )
}
