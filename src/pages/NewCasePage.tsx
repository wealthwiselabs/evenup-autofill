import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Loader2, Sparkles, UploadCloud } from 'lucide-react'
import { Logo } from '../components/Logo'
import { AutofillProgress } from '../components/AutofillProgress'
import { caseHeader, documents, TOTAL_FILE_COUNT } from '../data/averyMonroe'
import { DOC_TYPES, classifyDoc } from '../data/mockDocs'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'

type Step = 'upload' | 'detecting' | 'types' | 'details' | 'creating'

const STEPS = ['Add documents', 'Detect types', 'Review details']
const STEP_OF: Record<Step, number> = { upload: 0, detecting: 1, types: 1, details: 2, creating: 2 }

const CASE_TYPES = [
  'Motor Vehicle Collision',
  'Trucking / Commercial Vehicle',
  'Premises Liability (Slip & Fall)',
  'Medical Malpractice',
  'Product Liability',
  'Wrongful Death',
  'Pedestrian / Bicycle Accident',
  'Dog Bite / Animal Attack',
  'Nursing Home Negligence',
  'Workers’ Compensation',
  'General Negligence',
  'Other',
]

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="mt-4 flex items-center gap-2 text-[13px]">
      {STEPS.map((label, i) => (
        <span key={label} className="flex items-center gap-2">
          <span
            className={cn(
              'flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold',
              i < current ? 'bg-success-fg text-white' : i === current ? 'bg-brand-blue text-white' : 'bg-canvas text-text-muted ring-1 ring-border',
            )}
          >
            {i < current ? '✓' : i + 1}
          </span>
          <span className={cn(i === current ? 'font-semibold text-text' : 'text-text-muted')}>{label}</span>
          {i < STEPS.length - 1 && <span className="mx-1 text-border">———</span>}
        </span>
      ))}
    </div>
  )
}

export function NewCasePage() {
  const navigate = useNavigate()
  const runAutofill = useCaseStore((s) => s.runAutofill)
  const reset = useCaseStore((s) => s.reset)

  const [step, setStep] = useState<Step>('upload')
  const [types, setTypes] = useState<Record<string, string>>(() =>
    Object.fromEntries(documents.map((d) => [d.name, classifyDoc(d.name).type])),
  )
  const [details, setDetails] = useState({
    name: caseHeader.plaintiff,
    caseType: caseHeader.caseType,
    state: caseHeader.state,
    doi: caseHeader.doi,
    plaintiff: caseHeader.plaintiff,
    defendant: 'Lone Star Logistics, LLC',
    severity: caseHeader.injurySeverity,
  })

  // Brief "detecting…" pass before the type-review step.
  useEffect(() => {
    if (step !== 'detecting') return
    const t = setTimeout(() => setStep('types'), 900)
    return () => clearTimeout(t)
  }, [step])

  const createCase = () => {
    reset()
    runAutofill()
    setStep('creating')
  }

  const typeCount = new Set(Object.values(types)).size

  return (
    <div className="min-h-full">
      <header className="flex items-center border-b border-border bg-surface px-6 py-3">
        <Logo />
      </header>

      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/case/avery-monroe')} className="inline-flex items-center gap-1 text-[13px] text-brand-blue hover:underline">
            <ArrowLeft size={14} /> Back to cases
          </button>
          {step !== 'creating' && (
            <button onClick={() => navigate('/case/avery-monroe')} className="text-[13px] text-text-muted hover:text-text">
              Skip ▸
            </button>
          )}
        </div>
        <h1 className="mt-3 text-[22px] font-bold text-text">Create case</h1>
        {step !== 'creating' && <StepIndicator current={STEP_OF[step]} />}

        {/* STEP 1 — Add documents */}
        {step === 'upload' && (
          <div className="mt-6 rounded-lg border border-border bg-surface p-5">
            <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-canvas px-6 py-7 text-center">
              <UploadCloud size={26} className="text-text-muted" />
              <p className="mt-2 text-[13px] text-text-muted">Drop case documents here or browse</p>
            </div>
            <div className="mt-4 text-[13px] font-bold text-text">Attached documents ({TOTAL_FILE_COUNT})</div>
            <ul className="mt-2 max-h-64 divide-y divide-border-soft overflow-y-auto">
              {documents.map((doc) => (
                <li key={doc.name} className="flex items-center gap-2 py-2 text-[13px]">
                  <FileText size={14} className="text-brand-blue" />
                  <span className="text-text">{doc.name}</span>
                  <CheckCircle2 size={14} className="ml-auto text-success-fg" />
                </li>
              ))}
            </ul>
            <button
              onClick={() => setStep('detecting')}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
            >
              <Sparkles size={16} /> Detect document types <ArrowRight size={15} />
            </button>
          </div>
        )}

        {/* STEP 2 (loading) — detecting */}
        {step === 'detecting' && (
          <div className="mt-6 flex flex-col items-center gap-3 rounded-lg border border-border bg-surface py-16 text-center">
            <Loader2 className="animate-spin text-brand-blue" size={28} />
            <div className="text-[15px] font-semibold text-text">Detecting document types…</div>
            <div className="text-[13px] text-text-muted">Classifying {TOTAL_FILE_COUNT} documents</div>
          </div>
        )}

        {/* STEP 2 — confirm types */}
        {step === 'types' && (
          <div className="mt-6 rounded-lg border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <div className="text-[13px] font-bold text-text">Detected document types</div>
              <span className="text-[12px] text-text-muted">
                {documents.length} of {TOTAL_FILE_COUNT} shown · {typeCount} types
              </span>
            </div>
            <p className="mt-1 text-[12px] text-text-muted">AI classified each document — override any that look wrong.</p>
            <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
              {documents.map((doc) => {
                const { type, confidence } = classifyDoc(doc.name)
                const overridden = types[doc.name] !== type
                return (
                  <li key={doc.name} className="flex items-center gap-2 text-[13px]">
                    <FileText size={14} className="shrink-0 text-brand-blue" />
                    <span className="w-44 shrink-0 truncate text-text" title={doc.name}>
                      {doc.name}
                    </span>
                    <select
                      value={types[doc.name]}
                      onChange={(e) => setTypes((t) => ({ ...t, [doc.name]: e.target.value }))}
                      aria-label={`Type for ${doc.name}`}
                      className="flex-1 rounded-md border border-border bg-surface px-2 py-1 text-[13px] text-text outline-none focus:border-brand-blue"
                    >
                      {DOC_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    <span
                      className={cn(
                        'w-16 shrink-0 text-right text-[11px]',
                        overridden ? 'text-text-muted' : 'text-success-fg',
                      )}
                    >
                      {overridden ? 'edited' : `AI ${confidence}%`}
                    </span>
                  </li>
                )
              })}
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <button onClick={() => setStep('upload')} className="text-[13px] text-text-muted hover:text-text">
                ← Back
              </button>
              <button
                onClick={() => setStep('details')}
                className="ml-auto inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
              >
                Confirm types <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — review AI-generated case details */}
        {step === 'details' && (
          <div className="mt-6 rounded-lg border border-border bg-surface p-5">
            <div className="flex items-center gap-2">
              <div className="text-[13px] font-bold text-text">Case details</div>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-2/10 px-2 py-0.5 text-[11px] font-semibold text-brand-blue-2">
                <Sparkles size={11} /> AI-generated
              </span>
            </div>
            <p className="mt-1 text-[12px] text-text-muted">Generated from the documents — review and edit before creating.</p>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <Field label="Case name" value={details.name} onChange={(v) => setDetails((d) => ({ ...d, name: v }))} />
              <SelectField
                label="Case type"
                value={details.caseType}
                options={CASE_TYPES}
                onChange={(v) => setDetails((d) => ({ ...d, caseType: v }))}
              />
              <Field label="State of incident" value={details.state} onChange={(v) => setDetails((d) => ({ ...d, state: v }))} />
              <Field label="Date of incident" value={details.doi} onChange={(v) => setDetails((d) => ({ ...d, doi: v }))} />
              <Field label="Plaintiff" value={details.plaintiff} onChange={(v) => setDetails((d) => ({ ...d, plaintiff: v }))} />
              <Field label="Defendant" value={details.defendant} onChange={(v) => setDetails((d) => ({ ...d, defendant: v }))} />
              <Field label="Injury severity" value={details.severity} onChange={(v) => setDetails((d) => ({ ...d, severity: v }))} />
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button onClick={() => setStep('types')} className="text-[13px] text-text-muted hover:text-text">
                ← Back
              </button>
              <button
                onClick={createCase}
                className="ml-auto inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
              >
                <Sparkles size={16} /> Create case <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Creating — autofill pass */}
        {step === 'creating' && (
          <div className="mt-6">
            <AutofillProgress onDone={() => navigate('/case/avery-monroe')} />
          </div>
        )}
      </main>
    </div>
  )
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-text-muted">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-[14px] text-text outline-none focus:border-brand-blue"
      />
    </label>
  )
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: string[]
  onChange: (v: string) => void
}) {
  return (
    <label className="block">
      <span className="text-[12px] font-medium text-text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-[14px] text-text outline-none focus:border-brand-blue"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  )
}
