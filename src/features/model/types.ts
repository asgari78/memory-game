export type GameStatus = 'idle' | 'playing' | 'checking' | 'won' | 'lost'

export interface Card {
  id: string          // unique per card (not pair)
  imageId: number     // 1..8 (pair key)
  imageUrl: string
  isFlipped: boolean
  isMatched: boolean
}

export interface GameState {
  status: GameStatus
  cards: Card[]
  firstSelectedId: string | null
  secondSelectedId: string | null
  movesLeft: number
  timeLeft: number
  startedAtLeastOnce: boolean
}

export type GameAction =
  | { type: 'INIT_GAME'; payload: { cards: Card[]; moves: number; time: number } }
  | { type: 'SELECT_CARD'; payload: { cardId: string } }
  | { type: 'RESOLVE_MATCH' }
  | { type: 'RESOLVE_MISMATCH' }
  | { type: 'TICK' }
  | { type: 'RESTART'; payload: { cards: Card[]; moves: number; time: number } }
