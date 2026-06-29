import { Sparkles } from 'lucide-react'

export function UpdatedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue-2/10 px-2 py-0.5 text-[11px] font-semibold text-brand-blue-2">
      <Sparkles size={12} strokeWidth={2.5} />
      updated
    </span>
  )
}
