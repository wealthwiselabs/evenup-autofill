import type { Conf } from '../data/types'
import { cn } from '../lib/cn'

const MAP: Record<Conf, { cls: string; label: string }> = {
  high: { cls: 'bg-success-fg', label: 'High confidence' },
  medium: { cls: 'bg-warning-strong', label: 'Medium confidence' },
  low: { cls: 'bg-danger-fg', label: 'Low confidence' },
}

export function ConfidenceDot({ confidence }: { confidence: Conf }) {
  const { cls, label } = MAP[confidence]
  return <span title={label} aria-label={label} className={cn('inline-block h-2.5 w-2.5 rounded-full', cls)} />
}
