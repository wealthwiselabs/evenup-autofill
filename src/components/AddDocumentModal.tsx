import { useEffect, useState } from 'react'
import { CheckCircle2, FileText, Loader2, Sparkles, UploadCloud, X } from 'lucide-react'
import { useCaseStore } from '../store/useCaseStore'
import { PT_NOTE_LABELS } from '../data/averyMonroe'

// Scripted incoming document for the demo (no real file I/O).
const INCOMING = { name: '09_PT_Note.pdf', autoType: 'Physical Therapy / Treatment Note', confidence: 96 }

const DOC_TYPES = [
  'Physical Therapy / Treatment Note',
  'Emergency / ER Record',
  'Medical Bill',
  'Diagnostic Imaging',
  'Pain Management Record',
  'Deposition Transcript',
  'Interrogatory Responses',
  'IME Report',
  'Police / Crash Report',
  'Other',
]

// Which fields a document type feeds (drives the dependency-aware, surgical refresh).
const AFFECTED_BY_TYPE: Record<string, string[]> = {
  'Physical Therapy / Treatment Note': PT_NOTE_LABELS,
  'Pain Management Record': PT_NOTE_LABELS,
  'Emergency / ER Record': ['Injury Severity'],
}

type Step = 'upload' | 'analyzing' | 'review'

export function AddDocumentModal() {
  const open = useCaseStore((s) => s.addDocOpen)
  const close = useCaseStore((s) => s.closeAddDocument)
  const applyPtNote = useCaseStore((s) => s.applyPtNote)

  const [step, setStep] = useState<Step>('upload')
  const [docType, setDocType] = useState(INCOMING.autoType)

  // Reset to the first step each time the modal opens.
  useEffect(() => {
    if (open) {
      setStep('upload')
      setDocType(INCOMING.autoType)
    }
  }, [open])

  // Brief "analyzing…" pass before the classification review.
  useEffect(() => {
    if (step !== 'analyzing') return
    const t = setTimeout(() => setStep('review'), 800)
    return () => clearTimeout(t)
  }, [step])

  if (!open) return null
  const affected = AFFECTED_BY_TYPE[docType] ?? []

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
      <div className="w-[460px] rounded-xl border border-border bg-surface shadow-xl">
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="text-[14px] font-bold text-text">Add document</div>
          <button onClick={close} aria-label="Close" className="text-text-muted hover:text-text">
            <X size={18} />
          </button>
        </header>

        <div className="px-5 py-5">
          {step === 'upload' && (
            <>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-canvas px-6 py-8 text-center">
                <UploadCloud size={28} className="text-text-muted" />
                <p className="mt-2 text-[13px] text-text-muted">Drop a file here or browse</p>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-canvas px-3 py-2">
                <FileText size={16} className="text-brand-blue" />
                <span className="text-[13px] text-text">{INCOMING.name}</span>
                <span className="ml-auto text-[12px] text-text-muted">ready</span>
              </div>
              <button
                onClick={() => setStep('analyzing')}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
              >
                <Sparkles size={16} /> Upload &amp; classify
              </button>
            </>
          )}

          {step === 'analyzing' && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <Loader2 className="animate-spin text-brand-blue" size={26} />
              <div className="text-[14px] font-semibold text-text">Classifying document…</div>
              <div className="text-[13px] text-text-muted">Reading {INCOMING.name} and detecting its type</div>
            </div>
          )}

          {step === 'review' && (
            <>
              <div className="flex items-center gap-2 rounded-md border border-border bg-canvas px-3 py-2">
                <FileText size={16} className="text-brand-blue" />
                <span className="text-[13px] font-medium text-text">{INCOMING.name}</span>
              </div>

              <div className="mt-4">
                <label className="text-[12px] font-medium uppercase tracking-wide text-text-muted">
                  Document type
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <select
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    aria-label="Document type"
                    className="flex-1 rounded-md border border-border bg-surface px-2.5 py-2 text-[14px] text-text outline-none focus:border-brand-blue"
                  >
                    {DOC_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {docType === INCOMING.autoType && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-success-bg px-2 py-1 text-[11px] font-medium text-success-fg">
                      <Sparkles size={11} /> AI · {INCOMING.confidence}%
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[12px] text-text-muted">
                  {docType === INCOMING.autoType ? 'Auto-classified by AI — override if needed.' : 'Manually overridden.'}
                </p>
              </div>

              <div className="mt-4 rounded-md border border-border bg-canvas p-3">
                <div className="text-[12px] font-medium text-text">Fields this document will refresh</div>
                {affected.length ? (
                  <ul className="mt-1.5 space-y-1">
                    {affected.map((f) => (
                      <li key={f} className="flex items-center gap-1.5 text-[13px] text-text">
                        <CheckCircle2 size={13} className="text-success-fg" /> {f}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1.5 text-[13px] text-text-muted">
                    No dependent fields detected for this type — policy & liability fields are left untouched.
                  </p>
                )}
                <p className="mt-2 text-[12px] italic text-text-muted">
                  Surgical, dependency-driven refresh — not a full re-run.
                </p>
              </div>

              <button
                onClick={() => {
                  applyPtNote()
                  close()
                }}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
              >
                Process document
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
