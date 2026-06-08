import type { Card, GameAction, GameState } from './types'

export function createInitialState(cards: Card[], moves: number, time: number): GameState {
  return {
    status: 'idle',
    cards,
    firstSelectedId: null,
    secondSelectedId: null,
    movesLeft: moves,
    timeLeft: time,
    startedAtLeastOnce: false,
  }
}

function getCardById(cards: Card[], id: string | null) {
  if (!id) return null
  return cards.find((c) => c.id === id) ?? null
}

function allMatched(cards: Card[]) {
  return cards.every((c) => c.isMatched)
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'INIT_GAME':
    case 'RESTART': {
      return createInitialState(action.payload.cards, action.payload.moves, action.payload.time)
    }

    case 'SELECT_CARD': {
      // lock interactions in these states
      if (state.status === 'checking' || state.status === 'won' || state.status === 'lost') return state

      const target = state.cards.find((c) => c.id === action.payload.cardId)
      if (!target) return state
      if (target.isMatched || target.isFlipped) return state

      const cards = state.cards.map((c) =>
        c.id === target.id ? { ...c, isFlipped: true } : c
      )

      // first click starts game
      const nextStatus = state.status === 'idle' ? 'playing' : state.status

      if (!state.firstSelectedId) {
        return {
          ...state,
          status: nextStatus,
          startedAtLeastOnce: true,
          cards,
          firstSelectedId: target.id,
        }
      }

      // prevent selecting third card
      if (state.secondSelectedId) return state

      return {
        ...state,
        status: 'checking',
        cards,
        secondSelectedId: target.id,
      }
    }

    case 'RESOLVE_MATCH': {
      if (!state.firstSelectedId || !state.secondSelectedId) return state

      const cards = state.cards.map((c) =>
        c.id === state.firstSelectedId || c.id === state.secondSelectedId
          ? { ...c, isMatched: true }
          : c
      )

      const movesLeft = Math.max(0, state.movesLeft - 2)
      const won = allMatched(cards)

      return {
        ...state,
        status: won ? 'won' : (movesLeft <= 0 ? 'lost' : 'playing'),
        cards,
        firstSelectedId: null,
        secondSelectedId: null,
        movesLeft,
      }
    }

    case 'RESOLVE_MISMATCH': {
      if (!state.firstSelectedId || !state.secondSelectedId) return state

      const cards = state.cards.map((c) =>
        c.id === state.firstSelectedId || c.id === state.secondSelectedId
          ? { ...c, isFlipped: false }
          : c
      )

      const movesLeft = Math.max(0, state.movesLeft - 2)

      return {
        ...state,
        status: movesLeft <= 0 ? 'lost' : 'playing',
        cards,
        firstSelectedId: null,
        secondSelectedId: null,
        movesLeft,
      }
    }

    case 'TICK': {
      if (state.status !== 'playing') return state
      const timeLeft = Math.max(0, state.timeLeft - 1)
      return {
        ...state,
        timeLeft,
        status: timeLeft <= 0 ? 'lost' : state.status,
      }
    }

    default:
      return state
  }
}
