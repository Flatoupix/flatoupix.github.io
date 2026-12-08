import type { World } from './world'
import type { SpeciesDef, Vec2 } from './types'
import { pointInRect } from './math'

export interface PopulationTarget {
  species: SpeciesDef
  count: number
  /** Factions possibles, tirées au hasard à l'apparition. */
  factions?: number[]
  /** Probabilité qu'une apparition soit un spécimen rare. */
  rareChance?: number
}

export interface DirectorOptions {
  targets: PopulationTarget[]
  /** Ressources visées en permanence dans le monde. */
  resources: number
  /** Intervalle entre deux vérifications, en secondes. */
  interval?: number
}

/**
 * Le directeur maintient l'écosystème vivant : il réintroduit les espèces
 * disparues par les bords et sème des ressources, sans jamais dépasser
 * les limites du monde.
 */
export class Director {
  private timer = 0

  constructor(private readonly world: World, private options: DirectorOptions) {}

  configure(options: DirectorOptions): void {
    this.options = options
  }

  /** Peuple immédiatement le monde (au démarrage). */
  populate(): void {
    for (const t of this.options.targets) {
      for (let i = 0; i < t.count; i++) this.spawnOne(t, this.randomFreePoint())
    }
    for (let i = 0; i < this.options.resources; i++) this.world.addResource(this.randomFreePoint())
  }

  update(dt: number): void {
    this.timer += dt
    if (this.timer < (this.options.interval ?? 2.5)) return
    this.timer = 0
    for (const t of this.options.targets) {
      const alive = this.world.entities.filter(e => e.species === t.species).length
      if (alive < t.count) this.spawnOne(t, this.edgePoint())
    }
    if (this.world.resources.length < this.options.resources) {
      this.world.addResource(this.randomFreePoint())
    }
  }

  private spawnOne(t: PopulationTarget, pos: Vec2): void {
    const factions = t.factions ?? [0]
    const faction = factions[Math.floor(this.world.random() * factions.length)] ?? 0
    const rare = (t.rareChance ?? 0) > 0 && this.world.random() < (t.rareChance ?? 0)
    this.world.spawn(t.species, pos, { faction, rare })
  }

  private edgePoint(): Vec2 {
    const w = this.world
    const side = Math.floor(w.random() * 4)
    if (side === 0) return { x: w.random() * w.width, y: 2 }
    if (side === 1) return { x: w.width - 2, y: w.random() * w.height }
    if (side === 2) return { x: w.random() * w.width, y: w.height - 2 }
    return { x: 2, y: w.random() * w.height }
  }

  /** Point au hasard hors des zones de contenu (10 essais maximum). */
  randomFreePoint(): Vec2 {
    const w = this.world
    let p: Vec2 = { x: w.random() * w.width, y: w.random() * w.height }
    for (let i = 0; i < 10; i++) {
      if (!w.obstacles.some(r => pointInRect(p, r, 16))) return p
      p = { x: w.random() * w.width, y: w.random() * w.height }
    }
    return p
  }
}
