import { Sparkles, X } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'

// Grounded items from docs/ground-truth-avery-monroe.md §7
const NEW_ITEMS = [
  'Vehicle custody/damage records not secured (tow, repair estimate, total-loss, rental)',
  'Address discrepancy flagged (Parties & Vehicles Index)',
  '8 eyewitnesses — contact info absent for all',
]

export function WhatsNewDigest() {
  const justAdvanced = useCaseStore((s) => s.justAdvanced)
  const dismiss = useCaseStore((s) => s.dismissWhatsNew)
  if (!justAdvanced) return null

  return (
    <div className="mb-4 rounded-lg border border-brand-blue-2/30 bg-brand-blue-2/5 p-4">
      <div className="flex items-center gap-2 text-[14px] font-bold text-brand-blue-2">
        <Sparkles size={16} /> What&apos;s new since your last review
        <button onClick={dismiss} className="ml-auto text-text-muted hover:text-text" aria-label="Dismiss">
          <X size={16} />
        </button>
      </div>
      <p className="mt-1 text-[13px] text-text-muted">
        Investigation fields surfaced automatically. Items needing attention:
      </p>
      <ul className="mt-2 list-disc pl-5 text-[13px] text-text">
        {NEW_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
