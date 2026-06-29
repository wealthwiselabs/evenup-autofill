import { ChevronRight, ArrowRight } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'

const STAGES = ['Lead', 'Intake & Screening', 'Investigation', 'Demand', 'Litigation', 'Resolution']
const ACTIVE: Record<string, string> = { intake: 'Intake & Screening', investigation: 'Investigation' }

export function StagePipeline() {
  const stage = useCaseStore((s) => s.currentStage)
  const advanceStage = useCaseStore((s) => s.advanceStage)
  const activeLabel = ACTIVE[stage]

  return (
    <div className="flex items-center gap-1 py-2 text-[13px]">
      {STAGES.map((label, i) => (
        <span key={label} className="flex items-center gap-1">
          <span
            className={cn(
              'rounded-full px-2.5 py-1 font-medium',
              label === activeLabel ? 'bg-brand-blue text-white' : 'text-text-muted',
            )}
          >
            {label}
          </span>
          {i < STAGES.length - 1 && <ChevronRight size={14} className="text-border" />}
        </span>
      ))}
      {stage === 'intake' && (
        <button
          onClick={advanceStage}
          className="ml-3 inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 font-semibold text-white hover:bg-brand-blue/90"
        >
          Advance stage <ArrowRight size={14} />
        </button>
      )}
    </div>
  )
}
