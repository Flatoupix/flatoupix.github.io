import { describe, expect, it } from 'vitest'
import { GardenSimulation, generateSeededGrass } from '~/engine/garden-scene'

describe('generateSeededGrass', () => {
  it('produit une répartition strictement stable pour une même graine', () => {
    expect(generateSeededGrass(2026)).toEqual(generateSeededGrass(2026))
  })
})

describe('GardenSimulation', () => {
  it('conserve les positions des touffes d’herbe au fil des images', () => {
    const sim = new GardenSimulation(360, 270, 2026)
    const before = sim.grass.map(t => [t.nx, t.ny, t.variant])
    for (let i = 0; i < 90; i++) sim.step(1 / 30)
    const after = sim.grass.map(t => [t.nx, t.ny, t.variant])
    expect(after).toEqual(before)
  })

  it('change le cap du papillon lors d’une interaction ciblée', () => {
    const sim = new GardenSimulation(360, 270, 2026)
    sim.steerButterfly(60, 40)
    expect(sim.butterfly.targetX).toBe(60)
    expect(sim.butterfly.targetY).toBe(40)
    expect(sim.butterfly.boost).toBe(1)
  })

  it('fait plier l’herbe puis bouger les buissons avec décalage lors d’une rafale', () => {
    const sim = new GardenSimulation(360, 270, 2026)
    sim.triggerGust()
    for (let i = 0; i < 18; i++) sim.step(1 / 30)
    const maxGrassBendEarly = Math.max(...sim.grass.map(t => Math.abs(t.bend)))
    expect(maxGrassBendEarly).toBeGreaterThan(0.25)

    for (let i = 0; i < 18; i++) sim.step(1 / 30)
    const maxBushSwayLater = Math.max(...sim.bushes.map(b => Math.abs(b.sway)))
    expect(maxBushSwayLater).toBeGreaterThan(1)
  })

  it('fait traverser le hérisson d’un buisson à l’autre', () => {
    const sim = new GardenSimulation(360, 270, 2026)
    const startBush = sim.hedgehog.fromBush
    sim.triggerHedgehog()
    expect(sim.hedgehog.state).toBe('darting')
    for (let i = 0; i < 120; i++) sim.step(1 / 30)
    expect(sim.hedgehog.state).toBe('hidden')
    expect(sim.hedgehog.fromBush).not.toBe(startBush)
  })
})
