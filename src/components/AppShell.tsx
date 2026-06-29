import { useNavigate } from 'react-router-dom'
import { Plus, Search } from 'lucide-react'
import { Logo } from './Logo'
import { StagePipeline } from './StagePipeline'
import { RightRail } from './RightRail'
import { SourcePanel } from './SourcePanel'
import { caseHeader } from '../data/averyMonroe'

// Grounded tabs: Overview · Timeline (87) · Medical Bills · Agents · Activity
const TABS: { label: string; badge?: number }[] = [
  { label: 'Overview' },
  { label: 'Timeline', badge: 87 },
  { label: 'Medical Bills' },
  { label: 'Agents' },
  { label: 'Activity' },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-full font-sans">
      {/* top bar */}
      <header className="flex items-center gap-4 border-b border-border bg-surface px-6 py-3">
        <Logo />
        <div className="ml-4 flex items-center gap-2 rounded-md bg-canvas px-3 py-1.5 text-text-muted">
          <Search size={15} />
          <span className="text-[13px]">Search cases…</span>
        </div>
        <button
          onClick={() => navigate('/new-case')}
          className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-brand-blue px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-brand-blue/90"
        >
          <Plus size={15} /> New Case
        </button>
        {/* avatar placeholder */}
        <div className="h-8 w-8 rounded-full bg-brand-blue-2/20" />
      </header>

      {/* case header */}
      <div className="mx-auto max-w-[1400px] px-6 pt-5">
        <div className="text-[13px] text-text-muted">Cases › {caseHeader.plaintiff}</div>
        <h1 className="mt-1 text-[24px] font-bold text-text">{caseHeader.plaintiff}</h1>
        <p className="text-[13px] text-text-muted">
          {caseHeader.doi} · {caseHeader.caseType} · {caseHeader.state} · Injury Severity{' '}
          <span className="rounded bg-warning-bg px-1.5 py-0.5 font-medium text-warning-fg">
            {caseHeader.injurySeverity}
          </span>
        </p>
        <StagePipeline />

        {/* tab bar */}
        <div className="mt-1 flex gap-4 border-b border-border text-[13px]">
          {TABS.map((tab, i) => (
            <span
              key={tab.label}
              className={
                i === 0
                  ? 'flex items-center gap-1.5 border-b-2 border-brand-blue pb-2 font-semibold text-text'
                  : 'flex items-center gap-1.5 pb-2 text-text-muted'
              }
            >
              {tab.label}
              {tab.badge !== undefined && (
                <span className="rounded-full bg-brand-blue/15 px-1.5 py-0.5 text-[11px] font-medium text-brand-blue">
                  {tab.badge}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* 2-col layout */}
      <main className="mx-auto flex max-w-[1400px] gap-6 px-6 py-5">
        <div className="flex-1">{children}</div>
        <RightRail />
      </main>

      {/* right-hand source review drawer (opened by clicking a row's document icon) */}
      <SourcePanel />
    </div>
  )
}
