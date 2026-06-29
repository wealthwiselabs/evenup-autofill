import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, FileText, Loader2, Sparkles } from 'lucide-react'
import { Logo } from '../components/Logo'
import { AutofillProgress } from '../components/AutofillProgress'
import { caseHeader, documents, TOTAL_FILE_COUNT } from '../data/averyMonroe'
import { useCaseStore } from '../store/useCaseStore'

// First docs land "done"; the last 3 animate as still-processing for life.
const PROCESSING_FROM = documents.length - 3

export function NewCasePage() {
  const navigate = useNavigate()
  const runAutofill = useCaseStore((s) => s.runAutofill)
  const reset = useCaseStore((s) => s.reset)
  const [running, setRunning] = useState(false)

  const start = () => {
    reset()
    runAutofill()
    setRunning(true)
  }

  return (
    <div className="min-h-full">
      <header className="flex items-center border-b border-border bg-surface px-6 py-3">
        <Logo />
      </header>
      <main className="mx-auto max-w-2xl px-6 py-10">
        <h1 className="text-[22px] font-bold text-text">New Case — {caseHeader.plaintiff}</h1>
        <p className="mt-1 text-[13px] text-text-muted">
          {caseHeader.caseType} · {caseHeader.state} · DOI {caseHeader.doi}
        </p>

        <div className="mt-6 rounded-lg border border-border bg-surface p-5">
          <div className="text-[13px] font-bold text-text">Case documents ({TOTAL_FILE_COUNT})</div>
          {running ? (
            <div className="mt-4">
              <AutofillProgress onDone={() => navigate('/case/avery-monroe')} />
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-border-soft">
              {documents.map((doc, i) => (
                <li key={doc.name} className="flex items-center gap-2 py-2 text-[13px]">
                  <FileText size={14} className="text-brand-blue" />
                  <span className="text-text">{doc.name}</span>
                  {i >= PROCESSING_FROM ? (
                    <Loader2 size={14} className="ml-auto animate-spin text-text-muted" />
                  ) : (
                    <CheckCircle2 size={14} className="ml-auto text-success-fg" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {!running && (
          <div className="mt-5 flex items-center gap-3">
            <button
              onClick={start}
              className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
            >
              <Sparkles size={16} /> Run AI Autofill ▸
            </button>
            <button
              onClick={() => navigate('/case/avery-monroe')}
              className="text-[13px] text-text-muted hover:text-text"
            >
              Skip ▸
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
