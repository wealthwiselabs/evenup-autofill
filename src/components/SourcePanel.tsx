import { useEffect, useRef, useState } from 'react'
import { ChevronDown, CircleCheck, ExternalLink, FileText, Pencil, X } from 'lucide-react'
import type { Citation } from '../data/types'
import { buildDocPage } from '../data/mockDocs'
import { useCaseStore } from '../store/useCaseStore'
import { cn } from '../lib/cn'

type SourceItem = Citation & { value?: string; authorityRank?: number }

// Scrollable mock document page with the cited sentence highlighted in context.
function DocView({ source, snippet }: { source: string; snippet: string }) {
  const citedRef = useRef<HTMLParagraphElement>(null)
  const { header, paragraphs } = buildDocPage(source, snippet)
  useEffect(() => {
    citedRef.current?.scrollIntoView({ block: 'center' })
  }, [source, snippet])

  return (
    <div className="mt-2 max-h-[280px] overflow-y-auto rounded-md border border-border bg-canvas p-4 text-[13px] leading-relaxed">
      <div className="mb-3 text-[11px] font-semibold uppercase tracking-wide text-text-muted">{header}</div>
      {paragraphs.map((p, i) =>
        p.cited ? (
          <p
            key={i}
            ref={citedRef}
            className="my-1.5 rounded bg-warning-bg px-1.5 py-1 font-medium text-text ring-1 ring-warning-strong/40"
          >
            {p.text}
          </p>
        ) : (
          <p key={i} className="my-1.5 text-text-muted">
            {p.text}
          </p>
        ),
      )}
      <p className="mt-3 text-center text-[11px] italic text-text-muted">— illustrative document body —</p>
    </div>
  )
}

export function SourcePanel() {
  const fieldId = useCaseStore((s) => s.sourcePanelFieldId)
  const field = useCaseStore((s) => s.fields.find((f) => f.id === fieldId) ?? null)
  const sourceIndex = useCaseStore((s) => s.sourcePanelIndex)
  const close = useCaseStore((s) => s.closeSourcePanel)
  const confirmField = useCaseStore((s) => s.confirmField)
  const reopenField = useCaseStore((s) => s.reopenField)
  const resolveConflict = useCaseStore((s) => s.resolveConflict)
  const editField = useCaseStore((s) => s.editField)

  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [openIndex, setOpenIndex] = useState(sourceIndex)

  // Reset transient panel state whenever a different field (or target source) is opened.
  useEffect(() => {
    setEditing(false)
    setOpenIndex(sourceIndex)
  }, [fieldId, sourceIndex])

  if (!field) return null
  const isConflict = field.status === 'conflict'
  // Multi-candidate fields (conflicts — resolved or not) show ALL candidate documents so
  // the user can compare what was chosen against the alternatives.
  const items: SourceItem[] = field.sources?.length
    ? field.sources
    : field.candidates.length > 1
      ? [...field.candidates]
          .sort((a, b) => a.authorityRank - b.authorityRank)
          .map((c) => ({ source: c.source, page: c.page, snippet: c.snippet, value: c.value, authorityRank: c.authorityRank }))
      : field.citation
        ? [field.citation]
        : []
  if (!items.length) return null
  const canConfirm = field.status !== 'confirmed'

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/20" onClick={close} aria-hidden />

      <aside
        className="fixed right-0 top-0 z-50 flex h-full w-[440px] flex-col border-l border-border bg-surface shadow-xl"
        role="dialog"
        aria-label={`Source for ${field.label}`}
      >
        <header className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="text-[13px] font-bold text-text">{isConflict ? 'Resolve conflict' : 'Source'}</div>
          <button onClick={close} aria-label="Close source panel" className="text-text-muted hover:text-text">
            <X size={18} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {/* FIELD — editable value */}
          <div className="flex items-center justify-between">
            <div className="text-[12px] uppercase tracking-wide text-text-muted">Field</div>
            {!editing && (
              <button
                onClick={() => {
                  setDraft(field.value)
                  setEditing(true)
                }}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-blue hover:underline"
              >
                <Pencil size={12} /> Edit
              </button>
            )}
          </div>
          <div className="mt-0.5 text-[14px] font-semibold text-text">{field.label}</div>

          {editing ? (
            <div className="mt-1.5">
              <textarea
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={4}
                aria-label={`Edit ${field.label}`}
                className="w-full resize-y rounded-md border border-brand-blue/50 bg-surface px-3 py-2 text-[14px] text-text outline-none focus:border-brand-blue"
              />
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() => {
                    editField(field.id, draft.trim() || field.value)
                    setEditing(false)
                  }}
                  className="rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-medium text-white hover:bg-brand-blue/90"
                >
                  Save
                </button>
                <button onClick={() => setEditing(false)} className="text-[13px] text-text-muted hover:text-text">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-1 text-[14px] text-text">{field.value}</div>
          )}

          {/* SOURCES / candidates — accordion */}
          <div className="mt-6 text-[12px] uppercase tracking-wide text-text-muted">
            {isConflict ? `Conflicting sources (${items.length})` : items.length > 1 ? `Sources (${items.length})` : 'Source'}
          </div>
          <div className="mt-2 space-y-2">
            {items.map((src, i) => {
              const open = openIndex === i
              return (
                <div key={`${src.source}-${src.page}-${i}`} className="rounded-md border border-border">
                  <button
                    onClick={() => setOpenIndex(open ? -1 : i)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-[13px] font-semibold text-brand-blue"
                  >
                    <FileText size={14} className="shrink-0" />
                    <span className="flex-1">
                      {src.source} · {src.page}
                    </span>
                    {src.authorityRank != null && (
                      <span className="shrink-0 rounded bg-canvas px-1.5 py-0.5 text-[11px] font-normal text-text-muted">
                        authority #{src.authorityRank}
                      </span>
                    )}
                    <ChevronDown size={16} className={cn('shrink-0 transition-transform', open && 'rotate-180')} />
                  </button>
                  {open && (
                    <div className="border-t border-border px-3 pb-3">
                      <DocView source={src.source} snippet={src.snippet} />
                      {src.value ? (
                        !isConflict && src.value === field.value ? (
                          <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-success-bg px-3 py-1.5 text-[13px] font-medium text-success-fg">
                            <CircleCheck size={14} /> Current value: {src.value}
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              resolveConflict(field.id, src.value!)
                              close()
                            }}
                            className="mt-2 w-full rounded-md bg-brand-blue px-3 py-2 text-[13px] font-semibold text-white hover:bg-brand-blue/90"
                          >
                            Use this value: {src.value}
                          </button>
                        )
                      ) : (
                        <button
                          disabled
                          className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[13px] text-text-muted"
                        >
                          <ExternalLink size={14} /> Open full document
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <footer className="border-t border-border px-5 py-4">
          {isConflict ? (
            <p className="text-center text-[12px] text-text-muted">
              Higher authority outranks lower — review a source and pick “Use this value”.
            </p>
          ) : canConfirm ? (
            <button
              onClick={() => {
                confirmField(field.id)
                close()
              }}
              className="w-full rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
            >
              Confirm value
            </button>
          ) : (
            <div className="flex items-center justify-center gap-3 text-[13px]">
              <span className="font-medium text-success-fg">✓ Confirmed</span>
              <button
                onClick={() => reopenField(field.id)}
                className="text-text-muted hover:text-text"
              >
                Reopen
              </button>
            </div>
          )}
        </footer>
      </aside>
    </>
  )
}
