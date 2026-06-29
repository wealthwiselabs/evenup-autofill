import { useState } from 'react'
import { Check, FileText, Pencil, X } from 'lucide-react'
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

const DECISION_OPTIONS = ['Not decided', 'Accept', 'Reject']
// Selected verdict = solid, high-contrast fill; unselected = subtle outline.
const VERDICT_STYLE: Record<string, string> = {
  Accept: 'bg-success-fg text-white ring-success-fg',
  Reject: 'bg-danger-fg text-white ring-danger-fg',
  'Not decided': 'bg-text-muted text-white ring-text-muted',
}

export function SmartFieldRow({ field }: { field: SmartField }) {
  const open = useCaseStore((s) => s.expandedFieldId === field.id)
  const toggleExpanded = useCaseStore((s) => s.toggleExpanded)
  const setExpanded = useCaseStore((s) => s.setExpanded)
  const confirmField = useCaseStore((s) => s.confirmField)
  const reopenField = useCaseStore((s) => s.reopenField)
  const resolveConflict = useCaseStore((s) => s.resolveConflict)
  const editField = useCaseStore((s) => s.editField)
  const setDecision = useCaseStore((s) => s.setDecision)
  const editDecisionRationale = useCaseStore((s) => s.editDecisionRationale)
  const openSourcePanel = useCaseStore((s) => s.openSourcePanel)
  const isConflict = field.status === 'conflict'

  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(field.value)

  // Decision fields render a structured verdict selector instead of free-text value.
  if (field.decision) {
    const decision = field.decision
    const overrides = field.value !== decision.recommended
    return (
      <div id={`field-${field.id}`} className={cn('border-l-2 bg-surface', ACCENT[field.status] ?? 'border-l-border')}>
        <div className="flex items-stretch">
          <div className="flex flex-1 items-start gap-3 px-4 py-3">
            <span className="w-48 shrink-0 pt-1 text-[13px] text-text-muted">{field.label}</span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {DECISION_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setDecision(field.id, opt)}
                    className={cn(
                      'rounded-full px-3 py-1 text-[12px] font-semibold ring-1',
                      field.value === opt ? VERDICT_STYLE[opt] : 'bg-surface text-text ring-border hover:bg-canvas',
                    )}
                  >
                    {opt}
                  </button>
                ))}
                <span className="text-[11px] text-text-muted">
                  {overrides ? `· overrides AI (${decision.recommended})` : '· AI recommended'}
                </span>
              </div>
              {editing ? (
                <div className="mt-1.5">
                  <textarea
                    autoFocus
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={3}
                    aria-label="Edit decision reasoning"
                    className="w-full resize-y rounded-md border border-brand-blue/50 bg-surface px-2.5 py-1.5 text-[12px] text-text outline-none focus:border-brand-blue"
                  />
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      onClick={() => {
                        editDecisionRationale(field.id, draft.trim() || decision.rationale)
                        setEditing(false)
                      }}
                      className="rounded-md bg-brand-blue px-2.5 py-1 text-[12px] font-medium text-white hover:bg-brand-blue/90"
                    >
                      Save
                    </button>
                    <button onClick={() => setEditing(false)} className="text-[12px] text-text-muted hover:text-text">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-1.5 flex items-start gap-1.5">
                  <p className="text-[12px] text-text-muted">{decision.rationale}</p>
                  <button
                    onClick={() => {
                      setDraft(decision.rationale)
                      setEditing(true)
                    }}
                    aria-label="Edit reasoning"
                    title="Edit reasoning"
                    className="shrink-0 rounded p-0.5 text-text-muted hover:bg-canvas hover:text-text"
                  >
                    <Pencil size={12} />
                  </button>
                </div>
              )}
            </div>
            <span className="w-20 shrink-0" />
            <span className="flex w-3 shrink-0 justify-center pt-1.5">
              <ConfidenceDot confidence={field.confidence} />
            </span>
            <span className="w-32 shrink-0 pt-1">
              <StatusChip status={field.status} />
            </span>
          </div>
          <div className="flex w-16 shrink-0 items-start justify-end gap-1 pr-3 pt-3">
            <span className="flex w-5 justify-center">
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
            </span>
          </div>
        </div>
      </div>
    )
  }

  const startEdit = () => {
    setDraft(field.value)
    setExpanded(null)
    setEditing(true)
  }
  const saveEdit = () => {
    editField(field.id, draft.trim() || field.value)
    setEditing(false)
  }

  return (
    <div id={`field-${field.id}`} className={cn('border-l-2 bg-surface', ACCENT[field.status] ?? 'border-l-border')}>
      {editing ? (
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="w-48 shrink-0 text-[13px] text-text-muted">{field.label}</span>
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit()
              if (e.key === 'Escape') setEditing(false)
            }}
            aria-label={`Edit ${field.label}`}
            className="flex-1 rounded-md border border-brand-blue/50 bg-surface px-2.5 py-1.5 text-[14px] text-text outline-none focus:border-brand-blue"
          />
          <button
            onClick={saveEdit}
            className="inline-flex items-center gap-1 rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
          >
            <Check size={14} /> Save
          </button>
          <button onClick={() => setEditing(false)} aria-label="Cancel edit" className="text-text-muted hover:text-text">
            <X size={16} />
          </button>
        </div>
      ) : (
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

          {/* row actions — edit (all fields) + source (citation fields); fixed slots keep columns aligned */}
          <div className="flex w-16 shrink-0 items-center justify-end gap-1 pr-3">
            <button
              onClick={startEdit}
              aria-label="Edit value"
              title="Edit value"
              className="rounded p-1 text-text-muted hover:bg-canvas hover:text-text"
            >
              <Pencil size={14} />
            </button>
            <span className="flex w-5 justify-center">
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
            </span>
          </div>
        </div>
      )}

      {open && !editing && isConflict && (
        <div className="px-4 pb-3">
          <ConflictResolver
            candidates={field.candidates}
            onResolve={(value) => {
              resolveConflict(field.id, value)
              setExpanded(null)
            }}
            onViewSource={(i) => openSourcePanel(field.id, i)}
            onClose={() => setExpanded(null)}
          />
        </div>
      )}

      {open && !editing && !isConflict && field.citation && (
        <div className="px-4 pb-3">
          <SourcePeek
            citation={field.citation}
            confirmed={field.status === 'confirmed'}
            onConfirm={() => {
              confirmField(field.id)
              setExpanded(null)
            }}
            onReopen={() => {
              reopenField(field.id)
              setExpanded(null)
            }}
            onReviewSource={() => {
              openSourcePanel(field.id)
              setExpanded(null)
            }}
            onClose={() => setExpanded(null)}
          />
        </div>
      )}
    </div>
  )
}
