import { Sparkles, X } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'
import { TOTAL_FILE_COUNT } from '../data/averyMonroe'

// Intake: what AI Autofill just produced + the items it flagged for review.
const INTAKE_LEAD = `AI Autofill created this case from ${TOTAL_FILE_COUNT} documents — 18 fields populated, 15 auto-accepted. Items needing attention:`
const INTAKE_ITEMS = [
  'Liability Conclusion — confirm the ~80/20 comparative-fault split (impairment & equipment evidence)',
  'Insurance — Plaintiff Policy # — two conflicting policy numbers to resolve',
  'Prior Injury / Bad Fact — 2022 injury + pre-existing degenerative changes to review',
]

// Investigation: fields that surfaced on stage advance (grounded, docs/ground-truth §7).
const INVESTIGATION_LEAD = 'Investigation fields surfaced automatically. Items needing attention:'
const INVESTIGATION_ITEMS = [
  'Vehicle custody/damage records not secured (tow, repair estimate, total-loss, rental)',
  'Address discrepancy flagged (Parties & Vehicles Index)',
  '8 eyewitnesses — contact info absent for all',
]

export function WhatsNewDigest() {
  const stage = useCaseStore((s) => s.currentStage)
  const justAdvanced = useCaseStore((s) => s.justAdvanced)
  const intakeDigestOpen = useCaseStore((s) => s.intakeDigestOpen)
  const dismissWhatsNew = useCaseStore((s) => s.dismissWhatsNew)
  const dismissIntakeDigest = useCaseStore((s) => s.dismissIntakeDigest)

  const isInvestigation = stage === 'investigation'
  const visible = isInvestigation ? justAdvanced : intakeDigestOpen
  if (!visible) return null

  const lead = isInvestigation ? INVESTIGATION_LEAD : INTAKE_LEAD
  const items = isInvestigation ? INVESTIGATION_ITEMS : INTAKE_ITEMS
  const dismiss = isInvestigation ? dismissWhatsNew : dismissIntakeDigest

  return (
    <div className="mb-4 rounded-lg border border-brand-blue-2/30 bg-brand-blue-2/5 p-4">
      <div className="flex items-center gap-2 text-[14px] font-bold text-brand-blue-2">
        <Sparkles size={16} /> What&apos;s new since your last review
        <button onClick={dismiss} className="ml-auto text-text-muted hover:text-text" aria-label="Dismiss">
          <X size={16} />
        </button>
      </div>
      <p className="mt-1 text-[13px] text-text-muted">{lead}</p>
      <ul className="mt-2 list-disc pl-5 text-[13px] text-text">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
