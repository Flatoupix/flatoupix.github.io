/**
 * Types du moteur Living Portfolio.
 * Le moteur ne dépend ni de Vue ni du DOM du site : il manipule des données
 * et laisse le rendu et les entrées à des adaptateurs.
 */

export interface Vec2 {
  x: number
  y: number
}

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export type EntityMode = 'idle' | 'forage' | 'return' | 'fight' | 'sleep' | 'flee'

export type SpeciesShape = 'scout' | 'mite' | 'drone' | 'builder' | 'queen'

export interface Entity {
  id: number
  species: SpeciesDef
  pos: Vec2
  vel: Vec2
  acc: Vec2
  /** Angle de déambulation, conservé d'une frame à l'autre. */
  heading: number
  faction: number
  /** Énergie entre 0 et 1 : à 0, l'entité disparaît. */
  energy: number
  age: number
  carrying: number
  mode: EntityMode
  cooldown: number
  pokes: number
  rare: boolean
  alive: boolean
}

export interface Resource {
  id: number
  pos: Vec2
  amount: number
  alive: boolean
}

export interface Structure {
  id: number
  pos: Vec2
  faction: number
  level: number
  age: number
}

export type ParticleKind = 'spark' | 'shot' | 'dust' | 'sleep'

export interface Particle {
  pos: Vec2
  vel: Vec2
  life: number
  maxLife: number
  kind: ParticleKind
  faction: number
  ownerId: number
}

/**
 * Un comportement ajoute une force de pilotage à l'entité (entity.acc)
 * ou modifie son état. Il ne doit jamais supprimer d'élément du monde
 * directement : il passe par les méthodes de World.
 */
export interface Behavior {
  readonly id: string
  update(entity: Entity, world: WorldApi, dt: number): void
}

export interface SpeciesDef {
  id: string
  label: string
  shape: SpeciesShape
  radius: number
  maxSpeed: number
  maxForce: number
  /** Perte d'énergie par seconde. */
  metabolism: number
  /** -1 : fuit le curseur, 1 : s'en approche. */
  curiosity: number
  behaviors: readonly Behavior[]
}

export interface WorldLimits {
  maxEntities: number
  maxParticles: number
  maxResources: number
  maxStructures: number
}

export interface WorldFeatures {
  combat: boolean
  reproduction: boolean
  building: boolean
  /** Les entités dorment (easter egg nocturne). */
  night: boolean
}

export interface PointerState {
  x: number
  y: number
  active: boolean
}

export type WorldEvent =
  | { type: 'spawn'; entity: Entity }
  | { type: 'death'; entity: Entity; cause: 'energy' | 'shot' }
  | { type: 'build'; structure: Structure }
  | { type: 'upgrade'; structure: Structure }
  | { type: 'poke'; entity: Entity }
  | { type: 'shot'; from: Entity }
  | { type: 'rare-sighting'; entity: Entity }

/** Surface du monde exposée aux comportements. */
export interface WorldApi {
  readonly width: number
  readonly height: number
  readonly time: number
  readonly features: Readonly<WorldFeatures>
  readonly pointer: Readonly<PointerState>
  readonly obstacles: readonly Rect[]
  readonly entities: readonly Entity[]
  readonly resources: readonly Resource[]
  readonly structures: readonly Structure[]
  readonly limits: Readonly<WorldLimits>
  random(): number
  neighbors(pos: Vec2, radius: number, out?: Entity[]): Entity[]
  nearestResource(pos: Vec2, radius: number): Resource | null
  nearestStructure(pos: Vec2, faction: number): Structure | null
  takeResource(resource: Resource): boolean
  build(pos: Vec2, faction: number): Structure | null
  upgrade(structure: Structure): void
  spawn(species: SpeciesDef, pos: Vec2, options?: SpawnOptions): Entity | null
  emit(kind: ParticleKind, pos: Vec2, vel: Vec2, life: number, faction?: number, ownerId?: number): void
  notify(event: WorldEvent): void
}

export interface SpawnOptions {
  faction?: number
  energy?: number
  rare?: boolean
  heading?: number
}
