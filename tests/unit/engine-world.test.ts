import { describe, expect, it } from 'vitest'
import { World } from '~/engine/core/world'
import { Director } from '~/engine/core/director'
import { createRng } from '~/engine/core/math'
import { SpatialHash } from '~/engine/core/spatial-hash'
import { builder, drone, mite, scout } from '~/engine/species'
import { createPreset, densityFor } from '~/engine/presets'

function run(world: World, seconds: number, director?: Director) {
  const dt = 1 / 30
  for (let t = 0; t < seconds; t += dt) {
    world.step(dt)
    director?.update(dt)
  }
}

describe('createRng', () => {
  it('est déterministe pour une même graine', () => {
    const a = createRng(42)
    const b = createRng(42)
    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
  it('reste dans [0, 1[', () => {
    const r = createRng(7)
    for (let i = 0; i < 1000; i++) {
      const v = r()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe('SpatialHash', () => {
  it('retourne uniquement les éléments dans le rayon', () => {
    const grid = new SpatialHash<{ pos: { x: number, y: number } }>(32)
    const near = { pos: { x: 10, y: 10 } }
    const far = { pos: { x: 300, y: 300 } }
    grid.insert(near)
    grid.insert(far)
    expect(grid.query({ x: 0, y: 0 }, 20)).toEqual([near])
  })
  it('gère les coordonnées négatives', () => {
    const grid = new SpatialHash<{ pos: { x: number, y: number } }>(32)
    const item = { pos: { x: -40, y: -5 } }
    grid.insert(item)
    expect(grid.query({ x: -35, y: 0 }, 10)).toEqual([item])
  })
})

describe('World', () => {
  it('respecte la limite d\'entités', () => {
    const world = new World({ width: 400, height: 300, limits: { maxEntities: 5 } })
    for (let i = 0; i < 20; i++) world.spawn(scout, { x: 10, y: 10 })
    expect(world.entities).toHaveLength(5)
  })

  it('respecte la limite de particules', () => {
    const world = new World({ width: 400, height: 300, limits: { maxParticles: 10 } })
    for (let i = 0; i < 50; i++) world.emit('dust', { x: 0, y: 0 }, { x: 1, y: 1 }, 1)
    expect(world.particles).toHaveLength(10)
  })

  it('produit la même simulation pour la même graine', () => {
    const make = () => {
      const w = new World({ width: 800, height: 600, seed: 3 })
      const d = new Director(w, createPreset('alive', 800, 600).director)
      d.populate()
      run(w, 10, d)
      return w.entities.map(e => [e.species.id, Math.round(e.pos.x), Math.round(e.pos.y)])
    }
    expect(make()).toEqual(make())
  })

  it('garde les entités dans le monde', () => {
    const world = new World({ width: 300, height: 200, seed: 5 })
    for (let i = 0; i < 20; i++) world.spawn(mite, { x: 150, y: 100 })
    run(world, 20)
    for (const e of world.entities) {
      expect(e.pos.x).toBeGreaterThanOrEqual(-8)
      expect(e.pos.x).toBeLessThanOrEqual(308)
      expect(e.pos.y).toBeGreaterThanOrEqual(-8)
      expect(e.pos.y).toBeLessThanOrEqual(208)
    }
  })

  it('éloigne les entités des zones de contenu', () => {
    const world = new World({ width: 600, height: 400, seed: 9, features: { combat: false, reproduction: false } })
    world.setObstacles([{ x: 200, y: 100, w: 200, h: 200 }])
    const e = world.spawn(scout, { x: 300, y: 200 })!
    run(world, 8)
    const inside = e.pos.x > 200 && e.pos.x < 400 && e.pos.y > 100 && e.pos.y < 300
    expect(inside).toBe(false)
  })

  it('les bâtisseurs collectent et construisent', () => {
    const world = new World({ width: 600, height: 400, seed: 11 })
    const b = world.spawn(builder, { x: 100, y: 100 }, { faction: 1 })!
    world.addResource({ x: 120, y: 110 }, 1)
    run(world, 6)
    expect(b.carrying).toBe(0)
    expect(world.structures.length).toBeGreaterThanOrEqual(1)
  })

  it('les drones de factions opposées s\'affrontent', () => {
    const world = new World({ width: 400, height: 300, seed: 13 })
    world.spawn(drone, { x: 150, y: 150 }, { faction: 1 })
    world.spawn(drone, { x: 220, y: 150 }, { faction: 2 })
    const shots: number[] = []
    world.on(e => e.type === 'shot' && shots.push(world.time))
    run(world, 4)
    expect(shots.length).toBeGreaterThan(0)
  })

  it('aucun tir quand le combat est désactivé', () => {
    const world = new World({ width: 400, height: 300, seed: 13, features: { combat: false } })
    world.spawn(drone, { x: 150, y: 150 }, { faction: 1 })
    world.spawn(drone, { x: 220, y: 150 }, { faction: 2 })
    let shots = 0
    world.on(e => e.type === 'shot' && shots++)
    run(world, 4)
    expect(shots).toBe(0)
  })

  it('poke écarte les entités et émet un événement', () => {
    const world = new World({ width: 400, height: 300, seed: 2 })
    world.spawn(scout, { x: 100, y: 100 })
    world.step(1 / 30)
    const events: string[] = []
    world.on(e => events.push(e.type))
    expect(world.poke({ x: 102, y: 100 })).toHaveLength(1)
    expect(events).toContain('poke')
  })

  it('la nuit, les entités dorment', () => {
    const world = new World({ width: 400, height: 300, seed: 4, features: { night: true } })
    const e = world.spawn(scout, { x: 100, y: 100 })!
    run(world, 2)
    expect(e.mode).toBe('sleep')
  })

  it('le directeur réintroduit une espèce disparue sans dépasser les limites', () => {
    const world = new World({ width: 800, height: 600, seed: 21, limits: { maxEntities: 6 } })
    const director = new Director(world, { targets: [{ species: scout, count: 10 }], resources: 0, interval: 0.1 })
    director.populate()
    expect(world.entities).toHaveLength(6)
    for (const e of world.entities) world.kill(e, 'energy')
    world.step(1 / 30)
    expect(world.entities).toHaveLength(0)
    run(world, 2, director)
    expect(world.entities.length).toBeGreaterThan(0)
    expect(world.entities.length).toBeLessThanOrEqual(6)
  })

  it('reste stable sur une longue simulation', () => {
    const preset = createPreset('lab', 1400, 900)
    const world = new World({ width: 1400, height: 900, seed: 99, limits: preset.limits, features: preset.features })
    const director = new Director(world, preset.director)
    director.populate()
    run(world, 120, director)
    expect(world.entities.length).toBeLessThanOrEqual(preset.limits.maxEntities)
    expect(world.particles.length).toBeLessThanOrEqual(preset.limits.maxParticles)
    expect(world.structures.length).toBeLessThanOrEqual(preset.limits.maxStructures)
    for (const e of world.entities) {
      expect(Number.isFinite(e.pos.x)).toBe(true)
      expect(Number.isFinite(e.pos.y)).toBe(true)
    }
  })
})

describe('presets', () => {
  it('réduit la densité sur petit écran', () => {
    expect(densityFor(390, 844)).toBeLessThan(densityFor(1440, 900))
  })
  it('le mode calme désactive combat et reproduction', () => {
    const p = createPreset('calm', 1440, 900)
    expect(p.features.combat).toBe(false)
    expect(p.features.reproduction).toBe(false)
  })
})
