import { clamp, createRng, distSq, limit, vec } from './math'
import { SpatialHash } from './spatial-hash'
import type {
  Entity,
  Particle,
  ParticleKind,
  PointerState,
  Rect,
  Resource,
  SpawnOptions,
  SpeciesDef,
  Structure,
  Vec2,
  WorldApi,
  WorldEvent,
  WorldFeatures,
  WorldLimits,
} from './types'

export interface WorldOptions {
  width: number
  height: number
  seed?: number
  limits?: Partial<WorldLimits>
  features?: Partial<WorldFeatures>
}

export const DEFAULT_LIMITS: WorldLimits = {
  maxEntities: 48,
  maxParticles: 160,
  maxResources: 24,
  maxStructures: 10,
}

const SHOT_DAMAGE = 0.34
const STRUCTURE_MIN_DISTANCE = 48
const MAX_STRUCTURE_LEVEL = 5

type Listener = (event: WorldEvent) => void

/**
 * Monde de simulation : stocke l'état, applique les comportements des
 * espèces et fait respecter les limites de population et de particules.
 */
export class World implements WorldApi {
  width: number
  height: number
  time = 0
  readonly limits: WorldLimits
  readonly features: WorldFeatures
  readonly pointer: PointerState = { x: 0, y: 0, active: false }
  obstacles: Rect[] = []
  readonly entities: Entity[] = []
  readonly resources: Resource[] = []
  readonly structures: Structure[] = []
  readonly particles: Particle[] = []

  private nextId = 1
  private readonly rng: () => number
  private readonly grid = new SpatialHash<Entity>(64)
  private readonly listeners = new Set<Listener>()
  private readonly scratch: Entity[] = []

  constructor(options: WorldOptions) {
    this.width = options.width
    this.height = options.height
    this.rng = createRng(options.seed ?? 1)
    this.limits = { ...DEFAULT_LIMITS, ...options.limits }
    this.features = { combat: true, reproduction: true, building: true, night: false, ...options.features }
  }

  random(): number {
    return this.rng()
  }

  on(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  notify(event: WorldEvent): void {
    for (const listener of this.listeners) listener(event)
  }

  resize(width: number, height: number): void {
    this.width = width
    this.height = height
    for (const e of this.entities) {
      e.pos.x = clamp(e.pos.x, 0, width)
      e.pos.y = clamp(e.pos.y, 0, height)
    }
  }

  setObstacles(rects: Rect[]): void {
    this.obstacles = rects
  }

  setPointer(x: number, y: number, active = true): void {
    this.pointer.x = x
    this.pointer.y = y
    this.pointer.active = active
  }

  spawn(species: SpeciesDef, pos: Vec2, options: SpawnOptions = {}): Entity | null {
    if (this.entities.length >= this.limits.maxEntities) return null
    const entity: Entity = {
      id: this.nextId++,
      species,
      pos: vec(pos.x, pos.y),
      vel: vec(),
      acc: vec(),
      heading: options.heading ?? this.rng() * Math.PI * 2,
      faction: options.faction ?? 0,
      energy: options.energy ?? 0.8,
      age: 0,
      carrying: 0,
      mode: 'idle',
      cooldown: this.rng(),
      pokes: 0,
      rare: options.rare ?? false,
      alive: true,
    }
    this.entities.push(entity)
    this.notify({ type: 'spawn', entity })
    if (entity.rare) this.notify({ type: 'rare-sighting', entity })
    return entity
  }

  addResource(pos: Vec2, amount = 3): Resource | null {
    if (this.resources.length >= this.limits.maxResources) return null
    const resource: Resource = { id: this.nextId++, pos: vec(pos.x, pos.y), amount, alive: true }
    this.resources.push(resource)
    return resource
  }

  takeResource(resource: Resource): boolean {
    if (!resource.alive || resource.amount <= 0) return false
    resource.amount -= 1
    if (resource.amount <= 0) resource.alive = false
    return true
  }

  build(pos: Vec2, faction: number): Structure | null {
    if (!this.features.building || this.structures.length >= this.limits.maxStructures) return null
    for (const s of this.structures) {
      if (distSq(s.pos, pos) < STRUCTURE_MIN_DISTANCE * STRUCTURE_MIN_DISTANCE) return null
    }
    for (const r of this.obstacles) {
      if (pos.x > r.x - 12 && pos.x < r.x + r.w + 12 && pos.y > r.y - 12 && pos.y < r.y + r.h + 12) return null
    }
    const structure: Structure = { id: this.nextId++, pos: vec(pos.x, pos.y), faction, level: 1, age: 0 }
    this.structures.push(structure)
    this.notify({ type: 'build', structure })
    return structure
  }

  upgrade(structure: Structure): void {
    if (structure.level >= MAX_STRUCTURE_LEVEL) return
    structure.level += 1
    this.notify({ type: 'upgrade', structure })
  }

  emit(kind: ParticleKind, pos: Vec2, vel: Vec2, life: number, faction = 0, ownerId = 0): void {
    if (this.particles.length >= this.limits.maxParticles) return
    this.particles.push({ pos: vec(pos.x, pos.y), vel: vec(vel.x, vel.y), life, maxLife: life, kind, faction, ownerId })
  }

  neighbors(pos: Vec2, radius: number, out: Entity[] = []): Entity[] {
    return this.grid.query(pos, radius, out)
  }

  nearestResource(pos: Vec2, radius: number): Resource | null {
    let best: Resource | null = null
    let bestD = radius * radius
    for (const r of this.resources) {
      if (!r.alive) continue
      const d = distSq(r.pos, pos)
      if (d < bestD) {
        bestD = d
        best = r
      }
    }
    return best
  }

  nearestStructure(pos: Vec2, faction: number): Structure | null {
    let best: Structure | null = null
    let bestD = Infinity
    for (const s of this.structures) {
      if (s.faction !== faction) continue
      const d = distSq(s.pos, pos)
      if (d < bestD) {
        bestD = d
        best = s
      }
    }
    return best
  }

  /** Réaction à un clic : les entités proches s'écartent et l'événement est signalé. */
  poke(pos: Vec2, radius = 36): Entity[] {
    const touched = this.neighbors(pos, radius, [])
    for (const e of touched) {
      const dx = e.pos.x - pos.x || this.rng() - 0.5
      const dy = e.pos.y - pos.y || this.rng() - 0.5
      const l = Math.sqrt(dx * dx + dy * dy) || 1
      e.vel.x += (dx / l) * e.species.maxSpeed * 1.5
      e.vel.y += (dy / l) * e.species.maxSpeed * 1.5
      e.pokes += 1
      this.notify({ type: 'poke', entity: e })
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2
      this.emit('dust', pos, vec(Math.cos(a) * 40, Math.sin(a) * 40), 0.5)
    }
    return touched
  }

  kill(entity: Entity, cause: 'energy' | 'shot'): void {
    if (!entity.alive) return
    entity.alive = false
    for (let i = 0; i < 5; i++) {
      const a = this.rng() * Math.PI * 2
      this.emit('spark', entity.pos, vec(Math.cos(a) * 60, Math.sin(a) * 60), 0.6, entity.faction)
    }
    this.notify({ type: 'death', entity, cause })
  }

  /** Avance la simulation de dt secondes. */
  step(dt: number): void {
    this.time += dt
    this.grid.clear()
    for (const e of this.entities) this.grid.insert(e)

    for (const e of this.entities) {
      if (!e.alive) continue
      e.acc.x = 0
      e.acc.y = 0
      for (const behavior of e.species.behaviors) behavior.update(e, this, dt)
      limit(e.acc, e.species.maxForce)
      e.vel.x += e.acc.x * dt
      e.vel.y += e.acc.y * dt
      const speedCap = e.mode === 'sleep' ? e.species.maxSpeed * 0.15 : e.species.maxSpeed
      limit(e.vel, speedCap)
      e.pos.x += e.vel.x * dt
      e.pos.y += e.vel.y * dt
      e.pos.x = clamp(e.pos.x, -8, this.width + 8)
      e.pos.y = clamp(e.pos.y, -8, this.height + 8)
      e.age += dt
      e.cooldown = Math.max(0, e.cooldown - dt)
      e.energy = Math.min(1, e.energy - e.species.metabolism * dt)
      if (e.energy <= 0) this.kill(e, 'energy')
    }

    this.updateParticles(dt)
    for (const s of this.structures) s.age += dt
    this.compact()
  }

  private updateParticles(dt: number): void {
    for (const p of this.particles) {
      p.life -= dt
      p.pos.x += p.vel.x * dt
      p.pos.y += p.vel.y * dt
      if (p.kind === 'shot' && p.life > 0) {
        const hits = this.grid.query(p.pos, 6, this.scratch)
        for (const target of hits) {
          if (!target.alive || target.faction === p.faction || target.id === p.ownerId) continue
          target.energy -= SHOT_DAMAGE
          p.life = 0
          this.emit('spark', p.pos, vec(0, -20), 0.3, p.faction)
          if (target.energy <= 0) this.kill(target, 'shot')
          break
        }
      }
      else {
        p.vel.x *= 0.94
        p.vel.y *= 0.94
      }
    }
  }

  /** Retire les éléments morts sans réallouer les tableaux. */
  private compact(): void {
    removeWhere(this.entities, e => !e.alive)
    removeWhere(this.resources, r => !r.alive)
    removeWhere(this.particles, p => p.life <= 0)
  }
}

function removeWhere<T>(list: T[], dead: (item: T) => boolean): void {
  let write = 0
  for (let read = 0; read < list.length; read++) {
    const item = list[read]!
    if (!dead(item)) list[write++] = item
  }
  list.length = write
}
