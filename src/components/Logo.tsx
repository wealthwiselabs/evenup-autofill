export function Logo() {
  return (
    <div className="flex items-center gap-2 text-text">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 14l5-5 5 5" stroke="#0D6EFD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 19l5-5 5 5" stroke="#4370F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[17px] font-bold tracking-tight">EvenUp</span>
    </div>
  )
}
