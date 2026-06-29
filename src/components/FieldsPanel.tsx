import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'
import { cleanFieldCount, fieldsForStage, groupBySection, needsReviewCount, sortNeedsFirst } from '../store/selectors'
import { cn } from '../lib/cn'
import { SmartFieldRow } from './SmartFieldRow'
import { BulkApproveBar } from './BulkApproveBar'

const FLAGGED = new Set(['needs_review', 'conflict', 'missing'])

export function FieldsPanel() {
  const [filter, setFilter] = useState<'all' | 'needs'>('all')
  const fields = useCaseStore((s) => s.fields)
  const stage = useCaseStore((s) => s.currentStage)
  const bulkApprove = useCaseStore((s) => s.bulkApprove)
  const openAddDocument = useCaseStore((s) => s.openAddDocument)

  const stageFields = fieldsForStage(fields, stage)
  const visible = filter === 'needs' ? stageFields.filter((f) => FLAGGED.has(f.status)) : stageFields
  // Stable section order from the full stage field order (independent of status), so a row
  // changing to needs-review never reorders whole sections (e.g. Decision stays at the bottom).
  const sectionOrder = [...new Set(stageFields.map((f) => f.section))]
  const grouped = groupBySection(visible)
  const sections = sectionOrder.filter((s) => grouped[s]?.length)
  const cleanCount = cleanFieldCount(stageFields)
  const needsCount = needsReviewCount(stageFields)

  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        {(['all', 'needs'] as const).map((key) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={cn(
              'rounded-md px-3 py-1.5 text-[13px] font-medium',
              filter === key ? 'bg-brand-blue text-white' : 'bg-surface text-text-muted ring-1 ring-border',
            )}
          >
            {key === 'all' ? 'All' : `Needs review (${needsCount})`}
          </button>
        ))}
        <button
          onClick={openAddDocument}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-[13px] font-medium text-text hover:bg-canvas"
        >
          <Plus size={15} /> Add document
        </button>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div key={section} className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="border-b border-border px-4 py-2 text-[13px] font-bold text-text">{section}</div>
            <div className="divide-y divide-border-soft">
              {sortNeedsFirst(grouped[section]).map((field) => (
                <SmartFieldRow key={field.id} field={field} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {stage === 'intake' && <BulkApproveBar count={cleanCount} onApprove={bulkApprove} />}
    </div>
  )
}
