import { describe, it, expect } from 'vitest'
import { createInitialState, gameReducer } from '../../src/features/model/gameMachine'
import type { Card } from '../../src/features/model/types'

function makeCards(): Card[] {
  return [
    { id: 'a1', imageId: 1, imageUrl: '/images/1.png', isFlipped: false, isMatched: false },
    { id: 'a2', imageId: 1, imageUrl: '/images/1.png', isFlipped: false, isMatched: false },
    { id: 'b1', imageId: 2, imageUrl: '/images/2.png', isFlipped: false, isMatched: false },
    { id: 'b2', imageId: 2, imageUrl: '/images/2.png', isFlipped: false, isMatched: false },
  ]
}

describe('gameReducer', () => {
  it('starts from idle and first select moves to playing', () => {
    const init = createInitialState(makeCards(), 10, 60)
    const s1 = gameReducer(init, { type: 'SELECT_CARD', payload: { cardId: 'a1' } })
    expect(s1.status).toBe('playing')
    expect(s1.firstSelectedId).toBe('a1')
    expect(s1.cards.find(c => c.id === 'a1')?.isFlipped).toBe(true)
  })

  it('locks third click while checking', () => {
    const init = createInitialState(makeCards(), 10, 60)
    const s1 = gameReducer(init, { type: 'SELECT_CARD', payload: { cardId: 'a1' } })
    const s2 = gameReducer(s1, { type: 'SELECT_CARD', payload: { cardId: 'b1' } })
    expect(s2.status).toBe('checking')

    const s3 = gameReducer(s2, { type: 'SELECT_CARD', payload: { cardId: 'a2' } })
    expect(s3).toEqual(s2) // no change
  })

  it('match marks both cards and decreases moves by 2', () => {
    const init = createInitialState(makeCards(), 10, 60)
    const s1 = gameReducer(init, { type: 'SELECT_CARD', payload: { cardId: 'a1' } })
    const s2 = gameReducer(s1, { type: 'SELECT_CARD', payload: { cardId: 'a2' } })
    const s3 = gameReducer(s2, { type: 'RESOLVE_MATCH' })

    expect(s3.cards.find(c => c.id === 'a1')?.isMatched).toBe(true)
    expect(s3.cards.find(c => c.id === 'a2')?.isMatched).toBe(true)
    expect(s3.movesLeft).toBe(8)
  })

  it('mismatch flips back both cards and decreases moves by 2', () => {
    const init = createInitialState(makeCards(), 10, 60)
    const s1 = gameReducer(init, { type: 'SELECT_CARD', payload: { cardId: 'a1' } })
    const s2 = gameReducer(s1, { type: 'SELECT_CARD', payload: { cardId: 'b1' } })
    const s3 = gameReducer(s2, { type: 'RESOLVE_MISMATCH' })

    expect(s3.cards.find(c => c.id === 'a1')?.isFlipped).toBe(false)
    expect(s3.cards.find(c => c.id === 'b1')?.isFlipped).toBe(false)
    expect(s3.movesLeft).toBe(8)
    expect(s3.status).toBe('playing')
  })

  it('tick decreases time only in playing state', () => {
    const init = createInitialState(makeCards(), 10, 60)
    const idleTick = gameReducer(init, { type: 'TICK' })
    expect(idleTick.timeLeft).toBe(60)

    const s1 = gameReducer(init, { type: 'SELECT_CARD', payload: { cardId: 'a1' } })
    const playTick = gameReducer(s1, { type: 'TICK' })
    expect(playTick.timeLeft).toBe(59)
  })
})
