import type { GameStatus as TGameStatus } from '../../features/model/types'

interface Props {
  status: TGameStatus
}

export default function GameStatus({ status }: Props) {
  const map: Record<TGameStatus, string> = {
    idle: '🟡 Ready',
    playing: '🎮 Playing',
    checking: '🔍 Checking...',
    won: '✅ You Won',
    lost: '❌ You Lost',
  }

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2 font-medium">
      {map[status]}
    </div>
  )
}
