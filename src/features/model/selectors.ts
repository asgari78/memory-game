import type { GameState } from './types'

export const selectIsInteractionLocked = (state: GameState) =>
  state.status === 'checking' || state.status === 'won' || state.status === 'lost'

export const selectSelectedCards = (state: GameState) => {
  const first = state.cards.find((c) => c.id === state.firstSelectedId) ?? null
  const second = state.cards.find((c) => c.id === state.secondSelectedId) ?? null
  return { first, second }
}
