import { CheckCheck } from 'lucide-react'

export function BulkApproveBar({ count, onApprove }: { count: number; onApprove: () => void }) {
  if (count === 0) return null
  return (
    <div className="sticky bottom-0 mt-4 flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 shadow-sm">
      <span className="text-[13px] text-text-muted">{count} clean fields ready to approve in one action.</span>
      <button
        onClick={onApprove}
        className="inline-flex items-center gap-2 rounded-md bg-brand-blue px-4 py-2 text-[14px] font-semibold text-white hover:bg-brand-blue/90"
      >
        <CheckCheck size={16} /> Approve {count} clean fields
      </button>
    </div>
  )
}
