import { useEffect, useMemo, useReducer } from 'react'
import { buildDeck } from '../model/factory'
import { DEFAULT_MOVES, DEFAULT_TIME, FLIP_BACK_DELAY_MS } from '../model/constants'
import { createInitialState, gameReducer } from '../model/gameMachine'
import { selectSelectedCards } from '../model/selectors'

export function useMemoryGame() {
  const initialDeck = useMemo(() => buildDeck(), [])
  const [state, dispatch] = useReducer(
    gameReducer,
    createInitialState(initialDeck, DEFAULT_MOVES, DEFAULT_TIME)
  )

  // timer
  useEffect(() => {
    if (state.status !== 'playing') return
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000)
    return () => clearInterval(id)
  }, [state.status])

  // resolve pair after selecting second card
  useEffect(() => {
    if (state.status !== 'checking') return

    const { first, second } = selectSelectedCards(state)
    if (!first || !second) return

    const timeout = setTimeout(() => {
      if (first.imageId === second.imageId) {
        dispatch({ type: 'RESOLVE_MATCH' })
      } else {
        dispatch({ type: 'RESOLVE_MISMATCH' })
      }
    }, FLIP_BACK_DELAY_MS)

    return () => clearTimeout(timeout)
  }, [state])

  const onCardClick = (cardId: string) => {
    dispatch({ type: 'SELECT_CARD', payload: { cardId } })
  }

  const onRestart = () => {
    dispatch({
      type: 'RESTART',
      payload: {
        cards: buildDeck(),
        moves: DEFAULT_MOVES,
        time: DEFAULT_TIME,
      },
    })
  }

  return { state, onCardClick, onRestart }
}
