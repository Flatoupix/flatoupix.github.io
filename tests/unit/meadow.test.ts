import { describe, expect, it } from 'vitest'
import { generateMeadow, gustAt, meadowGrid, type MeadowSpotKind } from '~/engine/meadow'

function spread(kind: MeadowSpotKind, spots: ReturnType<typeof generateMeadow>): number {
  const xs = spots.filter(s => s.kind === kind).map(s => s.nx)
  return xs.length ? Math.max(...xs) - Math.min(...xs) : 0
}

describe('generateMeadow', () => {
  it('produit une prairie strictement stable pour une même graine', () => {
    expect(generateMeadow(2026, 9, 6)).toEqual(generateMeadow(2026, 9, 6))
  })

  for (const [label, width, height] of [['bureau', 1280, 800], ['mobile', 390, 844]] as const) {
    it(`sème touffes, fleurs et buissons sur au moins trois quarts de la largeur (${label})`, () => {
      const { columns, rows } = meadowGrid(width, height)
      const spots = generateMeadow(2026, columns, rows)
      for (const kind of ['tuft', 'flower', 'bush'] as const) {
        expect(spots.some(s => s.kind === kind), kind).toBe(true)
        expect(spread(kind, spots), kind).toBeGreaterThanOrEqual(0.75)
      }
    })
  }

  it('occupe aussi la colonne centrale, pas seulement les marges', () => {
    const spots = generateMeadow(2026, 9, 6)
    expect(spots.filter(s => s.nx > 0.3 && s.nx < 0.7).length).toBeGreaterThan(10)
  })

  it('reste dans l’écran et peint les buissons après l’herbe', () => {
    const spots = generateMeadow(2026, 9, 6)
    for (const s of spots) {
      expect(s.nx).toBeGreaterThanOrEqual(0)
      expect(s.nx).toBeLessThanOrEqual(1)
      expect(s.ny).toBeGreaterThanOrEqual(0)
      expect(s.ny).toBeLessThanOrEqual(1)
    }
    const firstBush = spots.findIndex(s => s.kind === 'bush')
    expect(spots.slice(firstBush).every(s => s.kind === 'bush')).toBe(true)
  })
})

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
