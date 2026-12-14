import { describe, expect, it } from 'vitest'
import { FixedLoop } from '~/engine/core/loop'

function fakeFrames() {
  let cb: ((t: number) => void) | null = null
  let id = 0
  return {
    requestFrame: (fn: (t: number) => void) => {
      cb = fn
      return ++id
    },
    cancelFrame: () => {
      cb = null
    },
    fire: (t: number) => cb?.(t),
    get pending() {
      return cb !== null
    },
  }
}

describe('FixedLoop', () => {
  it('exécute des pas fixes indépendamment du rythme des images', () => {
    const frames = fakeFrames()
    const steps: number[] = []
    const loop = new FixedLoop(dt => steps.push(dt), () => {}, { step: 0.1, ...frames })
    loop.start()
    frames.fire(0)
    frames.fire(250)
    expect(steps).toHaveLength(2)
    expect(steps.every(s => s === 0.1)).toBe(true)
  })

  it('limite le rattrapage après une longue pause', () => {
    const frames = fakeFrames()
    let steps = 0
    const loop = new FixedLoop(() => steps++, () => {}, { step: 0.01, maxSubSteps: 3, ...frames })
    loop.start()
    frames.fire(0)
    frames.fire(5000)
    expect(steps).toBe(3)
  })

  it('s\'arrête proprement', () => {
    const frames = fakeFrames()
    const loop = new FixedLoop(() => {}, () => {}, frames)
    loop.start()
    expect(loop.running).toBe(true)
    loop.stop()
    expect(loop.running).toBe(false)
    expect(frames.pending).toBe(false)
  })

  it('plafonne le nombre d\'images rendues', () => {
    const frames = fakeFrames()
    let renders = 0
    const loop = new FixedLoop(() => {}, () => renders++, { maxFps: 30, ...frames })
    loop.start()
    for (let t = 0; t <= 1000; t += 1000 / 120) frames.fire(t)
    expect(renders).toBeLessThanOrEqual(32)
    expect(renders).toBeGreaterThanOrEqual(25)
  })
})
