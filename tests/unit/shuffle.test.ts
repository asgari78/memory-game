import { describe, it, expect } from 'vitest'
import { shuffle } from '../../src/lib/random/shuffle'

describe('shuffle', () => {
  it('returns same length', () => {
    const arr = [1, 2, 3, 4, 5]
    const result = shuffle(arr)
    expect(result).toHaveLength(arr.length)
  })

  it('contains same items', () => {
    const arr = [1, 2, 3, 4, 5]
    const result = shuffle(arr).sort()
    expect(result).toEqual([...arr].sort())
  })
})
