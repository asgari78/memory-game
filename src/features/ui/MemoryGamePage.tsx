import GameBoard from '../../components/board/GameBoard'
import RestartButton from '../../components/controls/RestartButton'
import Timer from '../../components/hud/Timer'
import MovesCounter from '../../components/hud/MovesCounter'
import GameStatus from '../../components/hud/GameStatus'
import EndgameBanner from '../../components/hud/EndgameBanner'
import { useMemoryGame } from '../hooks/useMemoryGame'
import { selectIsInteractionLocked } from '../model/selectors'

export default function MemoryGamePage() {
  const { state, onCardClick, onRestart } = useMemoryGame()
  const locked = selectIsInteractionLocked(state)

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100 p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-5 sm:gap-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Memory Game</h1>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <Timer timeLeft={state.timeLeft} />
          <MovesCounter movesLeft={state.movesLeft} />
          <GameStatus status={state.status} />
        </div>

        <EndgameBanner status={state.status} onRestart={onRestart} />

        <GameBoard cards={state.cards} locked={locked} onCardClick={onCardClick} />

        <RestartButton onRestart={onRestart} />
      </div>
    </main>
  )
}
