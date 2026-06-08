interface Props {
  timeLeft: number
}
export default function Timer({ timeLeft }: Props) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 font-medium">
      ⏱ Time: <span className="tabular-nums">{timeLeft}s</span>
    </div>
  )
}
