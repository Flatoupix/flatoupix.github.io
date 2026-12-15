import { describe, expect, it } from 'vitest'
import { glowFrame } from '~/engine/meadow'

const world = { width: 1280, height: 800, time: 0, obstacles: [] }

describe('lueurs de la prairie', () => {
  it('suit le thème à monde constant et plafonne la population', () => {
    expect(glowFrame(2026, world, false)).toEqual([])
    const lights = glowFrame(2026, world, true)
    expect(lights.some(l => l.ground)).toBe(true)
    expect(lights.some(l => !l.ground)).toBe(true)
    expect(glowFrame(2026, { ...world, width: 4000 }, true).length).toBeLessThanOrEqual(64)
    expect(glowFrame(2026, world, false)).toEqual([])
  })

  it('désynchronise les vols et les pulsations, en gardant les vers au sol', () => {
    const lights = glowFrame(2026, world, true)
    const later = glowFrame(2026, { ...world, time: 10 }, true)
    const flies = lights.filter(l => !l.ground)
    expect(new Set(flies.map(l => l.phase)).size).toBe(flies.length)
    for (const light of lights.slice(0, 6)) {
      const next = later.find(l => l.phase === light.phase)!
      expect(next.intensity).not.toBe(light.intensity)
      const distance = Math.hypot(next.x - light.x, next.y - light.y)
      if (light.ground) expect(distance).toBeLessThan(2)
      else expect(distance).toBeGreaterThan(0)
    }
  })

  it('fige le vol et la luminosité en mouvement réduit', () => {
    expect(glowFrame(2026, world, true, true)).toEqual(glowFrame(2026, { ...world, time: 10 }, true, true))
  })

  it('laisse libres les cartels et peuple les marges mobiles', () => {
    const obstacles = [{ x: 28, y: 0, w: 264, h: 800 }]
    const lights = glowFrame(2026, { ...world, width: 320, obstacles }, true)
    expect(lights.length).toBeGreaterThan(0)
    expect(lights.every(l => l.x < 28 || l.x > 292)).toBe(true)
  })
})
