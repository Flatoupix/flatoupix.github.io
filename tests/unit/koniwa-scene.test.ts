import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import insects from '~/engine/koniwa/insects.json'
import { legAngle } from '~/engine/koniwa/insects'
import { buildScene, eyeOpenness, isOnPath } from '~/engine/koniwa/scene'

const SCREENS = [['bureau', 1440, 900], ['mobile', 390, 844], ['paysage étroit', 844, 390]] as const

describe('buildScene', () => {
  it('compose toujours le même décor pour une même taille', () => {
    expect(buildScene(1440, 900)).toEqual(buildScene(1440, 900))
  })

  for (const [label, width, height] of SCREENS) {
    it(`borde les deux côtés et garde le buisson curieux à l’écran (${label})`, () => {
      const scene = buildScene(width, height)
      for (const side of ['left', 'right'] as const) {
        const edge = scene.shapes.filter(s => s.side === side)
        expect(edge.some(s => s.fill.startsWith('petal')), side).toBe(true)
        expect(edge.some(s => s.fill === 'bushDeep'), side).toBe(true)
      }
      expect(scene.width * scene.scale).toBeCloseTo(width)
      expect(scene.eyes.x).toBeGreaterThan(20)
      expect(scene.eyes.x).toBeLessThan(scene.width - 20)
      expect(scene.eyes.y).toBeLessThan(scene.height)
    })

    it(`laisse le sentier libre d’herbe (${label})`, () => {
      const scene = buildScene(width, height)
      expect(scene.tufts.length).toBeGreaterThan(20)
      expect(scene.tufts.some(t => isOnPath(t.x, t.y, scene.width, scene.height))).toBe(false)
    })
  }

  it('place le buisson curieux dans la marge sur grand écran', () => {
    const scene = buildScene(1440, 900)
    expect((scene.width - scene.eyes.x) * scene.scale).toBeLessThan(110)
  })
})

describe('animation', () => {
  it('cligne sans jamais fermer complètement les yeux', () => {
    const samples = Array.from({ length: 400 }, (_, i) => eyeOpenness(i / 40))
    expect(Math.min(...samples)).toBeGreaterThan(0)
    expect(Math.min(...samples)).toBeLessThan(0.1)
    expect(samples.filter(v => v > 0.95).length).toBeGreaterThan(300)
  })

  it('fait avancer les deux trépieds en opposition', () => {
    expect(legAngle(0, 0, 1)).toBeCloseTo(-legAngle(1, 0, 1))
    expect(legAngle(0, 0, 0)).toBeCloseTo(0)
  })
})

describe('insectes', () => {
  it('chaque insecte a son dessin, et une aile s’il vole', () => {
    for (const [id, def] of Object.entries(insects)) {
      const file = (part: string) => existsSync(`app/engine/koniwa/svg/${id}-${part}.svg`)
      expect(file('body'), id).toBe(true)
      expect(file('wing'), id).toBe(def.motion !== 'walk')
    }
  })
})
