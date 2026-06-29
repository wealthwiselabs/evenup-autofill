import { AlertTriangle, Check, CircleCheck, FileQuestion, GitCompareArrows } from 'lucide-react'
import type { Status } from '../data/types'
import { cn } from '../lib/cn'

const MAP: Record<Status, { label: string; cls: string; Icon: typeof Check }> = {
  auto_accepted: { label: 'Auto-accepted', cls: 'bg-success-bg text-success-fg', Icon: Check },
  confirmed: { label: 'Confirmed', cls: 'bg-success-bg text-success-fg', Icon: CircleCheck },
  needs_review: { label: 'Needs review', cls: 'bg-warning-bg text-warning-fg', Icon: AlertTriangle },
  conflict: { label: 'Conflict', cls: 'bg-danger-bg text-danger-fg', Icon: GitCompareArrows },
  missing: { label: 'Missing', cls: 'bg-surface text-text-muted ring-1 ring-border', Icon: FileQuestion },
}

export function StatusChip({ status }: { status: Status }) {
  const { label, cls, Icon } = MAP[status]
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium', cls)}>
      <Icon size={12} strokeWidth={2.5} />
      {label}
    </span>
  )
}
