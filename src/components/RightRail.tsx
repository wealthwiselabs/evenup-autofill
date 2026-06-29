import { useCaseStore } from '../store/useCaseStore'
import { fieldsForStage, needsReviewCount } from '../store/selectors'

const FLAGGED = new Set(['needs_review', 'conflict', 'missing'])

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-3">
      <div className="text-[13px] font-bold text-text">{title}</div>
      <div className="mt-2 text-[13px] text-text-muted">{children}</div>
    </div>
  )
}

export function RightRail() {
  const fields = useCaseStore((s) => s.fields)
  const stage = useCaseStore((s) => s.currentStage)
  const setExpanded = useCaseStore((s) => s.setExpanded)
  const stageFields = fieldsForStage(fields, stage)
  const flagged = stageFields.filter((f) => FLAGGED.has(f.status))

  return (
    <aside className="w-72 shrink-0 space-y-3">
      {/* (a) Needs Review — interactive inbox */}
      <Card title={`Needs Review (${needsReviewCount(stageFields)})`}>
        <ul className="space-y-1.5">
          {flagged.map((f) => (
            <li key={f.id}>
              <a
                href={`#field-${f.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  setExpanded(f.id)
                  document.getElementById(`field-${f.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                }}
                className="text-brand-blue hover:underline"
              >
                {f.label}
              </a>
            </li>
          ))}
        </ul>
      </Card>

      {/* (b) Case Companion */}
      <Card title="Case Companion">
        <button className="mb-2 w-full rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-brand-blue/90">
          Ask Companion
        </button>
        <input
          type="text"
          placeholder="Ask a question and use @ to prioritize sources…"
          className="w-full rounded-md border border-border bg-canvas px-2.5 py-1.5 text-[12px] text-text-muted outline-none"
          readOnly
        />
      </Card>

      {/* (c) Missing Docs Check — amber warning */}
      <Card title="Missing Docs Check">
        <div className="flex items-start gap-2 rounded-md bg-warning-bg px-2.5 py-2 text-warning-fg">
          <span className="font-medium">3 providers missing documentation</span>
        </div>
        <button className="mt-2 text-brand-blue hover:underline">View Results</button>
      </Card>

      {/* (d) Financials — real grounded values */}
      <Card title="Financials">
        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between">
            <span className="text-[13px] font-semibold text-text">Medical Bills</span>
            <span className="text-[13px] font-bold text-text">$71,155</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-success-fg" style={{ width: '7%' }} />
          </div>
          <p className="text-[12px] text-text-muted">Remaining: $928,846 · Primary Policy Limit: $1,000,000</p>
          <p className="text-[12px] text-text-muted">
            Great West Casualty — BI (3rd party) · Commercial $1,000,000/person $5,000,000/total
          </p>
        </div>
      </Card>

      {/* (e) Agents — with completed chips */}
      <Card title="Agents">
        <ul className="space-y-2">
          {['Treatment Check-In', 'Records Status Follow-Up', 'Liability & Coverage Verification'].map((agent) => (
            <li key={agent} className="flex items-center justify-between">
              <span className="text-[13px] text-text">{agent}</span>
              <span className="rounded-full bg-success-fg/15 px-2 py-0.5 text-[11px] font-medium text-success-fg">
                Completed
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </aside>
  )
}
