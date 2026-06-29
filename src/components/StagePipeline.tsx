import { ChevronRight, ArrowRight } from 'lucide-react'
import type { Stage } from '../data/types'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'

const STAGES = ['Lead', 'Intake & Screening', 'Investigation', 'Demand', 'Litigation', 'Resolution']
const STAGE_OF_LABEL: Record<string, Stage> = {
  'Intake & Screening': 'intake',
  Investigation: 'investigation',
}
const LABEL_OF_STAGE: Record<Stage, string> = {
  intake: 'Intake & Screening',
  investigation: 'Investigation',
}

export function StagePipeline() {
  const stage = useCaseStore((s) => s.currentStage)
  const maxStageReached = useCaseStore((s) => s.maxStageReached)
  const advanceStage = useCaseStore((s) => s.advanceStage)
  const goToStage = useCaseStore((s) => s.goToStage)
  const setAdvancing = useCaseStore((s) => s.setAdvancing)

  const currentLabel = LABEL_OF_STAGE[stage]
  const maxIndex = STAGES.indexOf(LABEL_OF_STAGE[maxStageReached])
  const atLastDemoStage = stage === 'investigation'

  // Play a brief "extracting…" transition, then surface the next stage's fields.
  const onAdvance = () => {
    setAdvancing(true)
    window.setTimeout(() => {
      advanceStage()
      setAdvancing(false)
    }, 1400)
  }

  return (
    <div className="flex items-center gap-1 py-2 text-[13px]">
      {STAGES.map((label, i) => {
        const isCurrent = label === currentLabel
        const targetStage = STAGE_OF_LABEL[label]
        const navigable = !!targetStage && !isCurrent && i <= maxIndex
        return (
          <span key={label} className="flex items-center gap-1">
            {navigable ? (
              <button
                onClick={() => goToStage(targetStage)}
                className="rounded-full px-2.5 py-1 font-medium text-brand-blue hover:bg-brand-blue/10"
              >
                {label}
              </button>
            ) : (
              <span
                className={cn(
                  'rounded-full px-2.5 py-1 font-medium',
                  isCurrent ? 'bg-brand-blue/10 text-brand-blue ring-1 ring-brand-blue/30' : 'text-text-muted',
                )}
              >
                {label}
              </span>
            )}
            {i < STAGES.length - 1 && <ChevronRight size={14} className="text-border" />}
          </span>
        )
      })}

      {/* Advance stays present across stages; disabled once at the last demo stage. */}
      <button
        onClick={onAdvance}
        disabled={atLastDemoStage}
        title={atLastDemoStage ? 'Final stage in this demo' : undefined}
        className={cn(
          'ml-3 inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-semibold',
          atLastDemoStage
            ? 'cursor-not-allowed bg-canvas text-text-muted ring-1 ring-border'
            : 'bg-brand-blue text-white hover:bg-brand-blue/90',
        )}
      >
        Advance stage <ArrowRight size={14} />
      </button>
    </div>
  )
}
