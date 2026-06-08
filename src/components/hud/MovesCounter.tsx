interface Props {
  movesLeft: number
}
export default function MovesCounter({ movesLeft }: Props) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 font-medium">
      🎯 Moves: <span className="tabular-nums">{movesLeft}</span>
    </div>
  )
}
