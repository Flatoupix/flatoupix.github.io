import { describe, expect, it } from 'vitest'
import { gustAt } from '~/engine/meadow'

describe('gustAt', () => {
  it('fait traverser la rafale de gauche à droite', () => {
    const width = 1280
    const peak = (time: number) => {
      let best = 0
      let at = 0
      for (let x = 0; x <= width; x += 10) {
        const g = gustAt(x, width, time)
        if (g > best) {
          best = g
          at = x
        }
      }
      return at
    }
    expect(peak(3)).toBeLessThan(peak(5))
    expect(gustAt(640, width, 4)).toBeGreaterThanOrEqual(0)
    expect(gustAt(640, width, 4)).toBeLessThanOrEqual(1)
  })
})
