export function Logo() {
  return (
    <div className="flex items-center gap-2 text-text">
      <img src={`${import.meta.env.BASE_URL}evenup-mark.png`} alt="EvenUp" className="h-6 w-6 object-contain" />
      <span className="text-[17px] font-bold tracking-tight">EvenUp</span>
    </div>
  )
}
