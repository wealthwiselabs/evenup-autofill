import { useEffect, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { TOTAL_FILE_COUNT } from '../data/averyMonroe'

const STEPS = [
  'Reading documents…',
  'Extracting facts…',
  'Scoring confidence & citations…',
  `18 fields from ${TOTAL_FILE_COUNT} documents`,
]

export function AutofillProgress({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step >= STEPS.length - 1) {
      const t = setTimeout(onDone, 700)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setStep((s) => s + 1), 600)
    return () => clearTimeout(t)
  }, [step, onDone])

  return (
    <div className="rounded-lg border border-brand-blue-2/30 bg-brand-blue-2/5 p-6 text-center">
      <Sparkles className="mx-auto text-brand-blue-2" />
      <p className="mt-3 text-[15px] font-semibold text-brand-blue-2">{STEPS[step]}</p>
      <div className="mx-auto mt-3 h-1.5 w-64 overflow-hidden rounded-full bg-border">
        <div
          className="h-full bg-brand-blue transition-all duration-500"
          style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  )
}
