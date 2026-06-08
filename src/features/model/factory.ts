import { shuffle } from '../../lib/random/shuffle'
import type { Card } from './types'
import { TOTAL_PAIRS } from './constants'

export function buildDeck(): Card[] {
  const base = Array.from({ length: TOTAL_PAIRS }, (_, i) => i + 1)

  const doubled = [...base, ...base]

  const cards: Card[] = doubled.map((imageId, idx) => ({
    id: `card-${idx}-${imageId}-${Math.random().toString(36).slice(2, 7)}`,
    imageId,
    imageUrl: `/images/product-${imageId}.jpg`,
    isFlipped: false,
    isMatched: false,
  }))

  return shuffle(cards)
}
