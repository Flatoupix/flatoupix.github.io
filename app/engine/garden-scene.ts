import { FixedLoop } from './core/loop'
import { clamp, createRng } from './core/math'
import {
  drawBeetleBlue,
  drawBush,
  drawButterfly,
  drawFlower,
  drawFlowerCluster,
  drawGrassTuft,
  drawHedgehog,
  drawSoilPatch,
  type BushKind,
  type FlowerClusterKind,
} from './render/garden-shapes'
import { FALLBACK_PALETTE, type Palette } from './render/palette'

export interface GardenGrassTuft {
  /** Coordonnées normalisées [0..1] pour rester stables au redimensionnement. */
  nx: number
  ny: number
  variant: 0 | 1 | 2
  scale: number
  /** Phase individuelle légère dans la rafale. */
  phase: number
  /** Courbure courante [-0.3..1.1]. */
  bend: number
}

export interface GardenBush {
  nx: number
  ny: number
  kind: BushKind
  flowers: FlowerClusterKind
  scale: number
  sway: number
  flowerLag: number
}

export interface GardenWildflower {
  nx: number
  ny: number
  r: number
  petals: number
  tone: 'blue' | 'pink' | 'yellow'
}

export interface WindSpeck {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  maxLife: number
  r: number
}

export interface GardenSceneOptions {
  seed?: number
  palette?: Palette
  maxFps?: number
  maxDpr?: number
  /** Si true, rend la scène composée au repos (ex: prefers-reduced-motion). */
  staticPose?: boolean
}

export interface GardenSceneState {
  readonly time: number
  readonly width: number
  readonly height: number
  readonly grass: readonly GardenGrassTuft[]
  readonly bushes: readonly GardenBush[]
  readonly beetle: { x: number, y: number, angle: number, walkPhase: number }
  readonly butterfly: { x: number, y: number, angle: number, flapPhase: number, targetX: number, targetY: number }
  readonly hedgehog: { state: 'hidden' | 'darting', x: number, y: number, angle: number, walkPhase: number, fromBush: number, toBush: number, progress: number }
  readonly gust: { active: boolean, front: number, strength: number }
}

export interface GardenSceneController {
  readonly state: GardenSceneState
  readonly running: boolean
  start(): void
  stop(): void
  destroy(): void
  resize(width: number, height: number): void
  setPalette(palette: Palette): void
  setStaticPose(isStatic: boolean): void
  steerButterfly(x: number, y: number): void
  steerButterflyNext(): void
  triggerGust(): void
  triggerHedgehog(): void
  step(dt: number): void
  render(): void
}

/**
 * Répartit les touffes d'herbe en petits groupes naturels avec une graine stable :
 * la disposition ne change jamais d'une image à l'autre.
 */
export function generateSeededGrass(seed: number): GardenGrassTuft[] {
  const rng = createRng(seed)
  // 5 petits groupes autour de la clairière (hors centres des 2 buissons)
  const clusterCenters = [
    { nx: 0.16, ny: 0.74 },
    { nx: 0.44, ny: 0.22 },
    { nx: 0.52, ny: 0.78 },
    { nx: 0.84, ny: 0.25 },
    { nx: 0.34, ny: 0.56 },
  ]
  const tufts: GardenGrassTuft[] = []
  for (const center of clusterCenters) {
    const count = 2 + Math.floor(rng() * 2) // 2 ou 3 touffes par groupe
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2
      const d = 0.025 + rng() * 0.055
      tufts.push({
        nx: clamp(center.nx + Math.cos(a) * d, 0.08, 0.92),
        ny: clamp(center.ny + Math.sin(a) * d * 1.1, 0.14, 0.90),
        variant: (Math.floor(rng() * 3) as 0 | 1 | 2),
        scale: 0.55 + rng() * 0.32,
        phase: rng() * Math.PI * 2,
        bend: 0,
      })
    }
  }
  return tufts
}

/**
 * Moteur autonome de la scène jardin (trajectoires, interactions et rafales
 * séparées des boucles d'animation des créatures).
 */
export class GardenSimulation {
  width: number
  height: number
  time = 0
  readonly grass: GardenGrassTuft[]
  readonly bushes: GardenBush[]
  readonly wildflowers: GardenWildflower[]
  readonly specks: WindSpeck[] = []

  readonly beetle = {
    x: 0,
    y: 0,
    angle: 0.35,
    targetX: 0,
    targetY: 0,
    speed: 22,
    walkPhase: 0,
    pauseTimer: 0,
  }

  readonly butterfly = {
    x: 0,
    y: 0,
    angle: -0.4,
    targetX: 0,
    targetY: 0,
    speed: 62,
    flapPhase: 0,
    boost: 0,
    retargetTimer: 3.5,
  }

  readonly hedgehog = {
    state: 'hidden' as 'hidden' | 'darting',
    x: 0,
    y: 0,
    angle: 0,
    walkPhase: 0,
    fromBush: 0,
    toBush: 1,
    progress: 0,
    cooldown: 2.6,
  }

  readonly gust = {
    active: false,
    front: -0.3,
    strength: 0,
    cooldown: 4.5,
  }

  private readonly rng: () => number
  private staticPose: boolean
  private presetSpotIndex = 0

  constructor(width: number, height: number, seed = 2026, staticPose = false) {
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    this.rng = createRng(seed)
    this.staticPose = staticPose

    // Deux buissons aux silhouettes différentes + fleurs superposées séparément
    this.bushes = [
      { nx: 0.22, ny: 0.30, kind: 'round', flowers: 'yellow', scale: 0.96, sway: 0, flowerLag: 0 },
      { nx: 0.77, ny: 0.72, kind: 'spread', flowers: 'coral', scale: 0.92, sway: 0, flowerLag: 0 },
    ]
    this.grass = generateSeededGrass(seed + 17)
    this.wildflowers = [
      { nx: 0.13, ny: 0.61, r: 5.8, petals: 5, tone: 'blue' },
      { nx: 0.60, ny: 0.20, r: 6.2, petals: 5, tone: 'pink' },
      { nx: 0.86, ny: 0.42, r: 5.4, petals: 5, tone: 'blue' },
      { nx: 0.38, ny: 0.85, r: 6.5, petals: 8, tone: 'yellow' },
    ]

    this.placeInitialPose()
  }

  private placeInitialPose(): void {
    this.beetle.x = this.width * 0.43
    this.beetle.y = this.height * 0.64
    this.beetle.targetX = this.width * 0.56
    this.beetle.targetY = this.height * 0.48
    this.beetle.angle = -0.5

    this.butterfly.x = this.width * 0.62
    this.butterfly.y = this.height * 0.34
    this.butterfly.targetX = this.width * 0.36
    this.butterfly.targetY = this.height * 0.52
    this.butterfly.angle = -2.5

    // En pose statique (reduced motion), le hérisson est bien visible entre les deux buissons.
    if (this.staticPose) {
      this.hedgehog.state = 'darting'
      this.hedgehog.fromBush = 0
      this.hedgehog.toBush = 1
      this.hedgehog.progress = 0.38
      this.syncHedgehogPos()
    }
    else {
      this.hedgehog.state = 'hidden'
      this.hedgehog.progress = 0
      this.syncHedgehogPos()
    }
  }

  setStaticPose(isStatic: boolean): void {
    this.staticPose = isStatic
    if (isStatic) {
      this.gust.active = false
      this.gust.strength = 0
      for (const t of this.grass) t.bend = 0
      for (const b of this.bushes) {
        b.sway = 0
        b.flowerLag = 0
      }
      this.hedgehog.state = 'darting'
      this.hedgehog.progress = 0.38
      this.syncHedgehogPos()
    }
  }

  resize(width: number, height: number): void {
    const prevW = this.width
    const prevH = this.height
    this.width = Math.max(1, width)
    this.height = Math.max(1, height)
    const sx = this.width / prevW
    const sy = this.height / prevH
    this.beetle.x *= sx
    this.beetle.y *= sy
    this.beetle.targetX *= sx
    this.beetle.targetY *= sy
    this.butterfly.x *= sx
    this.butterfly.y *= sy
    this.butterfly.targetX *= sx
    this.butterfly.targetY *= sy
    this.syncHedgehogPos()
  }

  /** Change immédiatement le cap du papillon vers le point cliqué / touché. */
  steerButterfly(x: number, y: number): void {
    this.butterfly.targetX = clamp(x, 22, this.width - 22)
    this.butterfly.targetY = clamp(y, 22, this.height - 22)
    this.butterfly.boost = 1
    this.butterfly.retargetTimer = 3.8
    // Petits grains de pollen discrets au changement de cap
    for (let i = 0; i < 3; i++) {
      const a = this.rng() * Math.PI * 2
      this.specks.push({
        x: this.butterfly.x,
        y: this.butterfly.y,
        vx: Math.cos(a) * 18,
        vy: Math.sin(a) * 18,
        life: 0.55,
        maxLife: 0.55,
        r: 2.2,
      })
    }
  }

  /** Équivalent clavier du clic : choisit le prochain point du jardin pour le papillon. */
  steerButterflyNext(): void {
    const spots: Array<[number, number]> = [
      [0.26, 0.28],
      [0.74, 0.26],
      [0.75, 0.68],
      [0.24, 0.74],
      [0.52, 0.46],
    ]
    this.presetSpotIndex = (this.presetSpotIndex + 1) % spots.length
    const [nx, ny] = spots[this.presetSpotIndex]!
    this.steerButterfly(this.width * nx, this.height * ny)
  }

  /** Déclenche une rafale traversant le jardin de gauche à droite. */
  triggerGust(): void {
    this.gust.active = true
    this.gust.front = -0.25
    this.gust.strength = 1
    this.gust.cooldown = 7 + this.rng() * 3.5
  }

  /** Fait surgir le hérisson d'un buisson vers l'autre. */
  triggerHedgehog(): void {
    if (this.hedgehog.state === 'darting') return
    this.hedgehog.state = 'darting'
    this.hedgehog.progress = 0
    this.syncHedgehogPos()
  }

  step(dt: number): void {
    this.time += dt
    this.stepTrajectoriesAndWind(dt)
    this.stepAnimationLoops(dt)
  }

  /** Couche 1 : trajectoires, machine d'état du hérisson et propagation des rafales. */
  private stepTrajectoriesAndWind(dt: number): void {
    // 1. Scarabée : balade calme avec petites pauses
    if (this.beetle.pauseTimer > 0) {
      this.beetle.pauseTimer -= dt
    }
    else {
      const dx = this.beetle.targetX - this.beetle.x
      const dy = this.beetle.targetY - this.beetle.y
      const dist = Math.hypot(dx, dy)
      if (dist < 14) {
        this.beetle.pauseTimer = 0.6 + this.rng() * 1.4
        this.beetle.targetX = this.width * (0.15 + this.rng() * 0.70)
        this.beetle.targetY = this.height * (0.18 + this.rng() * 0.66)
      }
      else {
        const desired = Math.atan2(dy, dx)
        const diff = wrapAngle(desired - this.beetle.angle)
        this.beetle.angle += clamp(diff, -2.4 * dt, 2.4 * dt)
        const stepLen = this.beetle.speed * dt
        this.beetle.x = clamp(this.beetle.x + Math.cos(this.beetle.angle) * stepLen, 18, this.width - 18)
        this.beetle.y = clamp(this.beetle.y + Math.sin(this.beetle.angle) * stepLen, 18, this.height - 18)
      }
    }

    // 2. Papillon : vol léger avec ondulation et changement de cap réactif
    this.butterfly.retargetTimer -= dt
    this.butterfly.boost = Math.max(0, this.butterfly.boost - dt * 1.4)
    const bdx = this.butterfly.targetX - this.butterfly.x
    const bdy = this.butterfly.targetY - this.butterfly.y
    const bDist = Math.hypot(bdx, bdy)
    if (bDist < 18 || this.butterfly.retargetTimer <= 0) {
      this.butterfly.retargetTimer = 2.6 + this.rng() * 2.4
      this.butterfly.targetX = this.width * (0.14 + this.rng() * 0.72)
      this.butterfly.targetY = this.height * (0.14 + this.rng() * 0.72)
    }
    const flutterWobble = Math.sin(this.time * 4.2) * 0.26
    const bDesired = Math.atan2(bdy, bdx) + flutterWobble
    const bDiff = wrapAngle(bDesired - this.butterfly.angle)
    const turnRate = (4.2 + this.butterfly.boost * 4.5) * dt
    this.butterfly.angle += clamp(bDiff, -turnRate, turnRate)
    const bSpeed = this.butterfly.speed * (1 + this.butterfly.boost * 0.55)
    this.butterfly.x = clamp(this.butterfly.x + Math.cos(this.butterfly.angle) * bSpeed * dt, 16, this.width - 16)
    this.butterfly.y = clamp(this.butterfly.y + Math.sin(this.butterfly.angle) * bSpeed * dt, 16, this.height - 16)

    // 3. Hérisson : surgit d'un buisson, file vers l'autre, puis se cache
    if (this.hedgehog.state === 'hidden') {
      this.hedgehog.cooldown -= dt
      if (this.hedgehog.cooldown <= 0) {
        this.hedgehog.state = 'darting'
        this.hedgehog.progress = 0
      }
    }
    else {
      this.hedgehog.progress += dt * 0.42
      if (this.hedgehog.progress >= 1) {
        this.hedgehog.state = 'hidden'
        this.hedgehog.progress = 0
        const prevFrom = this.hedgehog.fromBush
        this.hedgehog.fromBush = this.hedgehog.toBush
        this.hedgehog.toBush = prevFrom
        this.hedgehog.cooldown = 6.5 + this.rng() * 4.5
      }
      this.syncHedgehogPos()
    }

    // 4. Rafales : onde de gauche à droite → plie d'abord l'herbe, puis décale les buissons
    if (!this.gust.active) {
      this.gust.cooldown -= dt
      if (this.gust.cooldown <= 0) this.triggerGust()
    }
    else {
      this.gust.front += dt * 0.78
      if (this.specks.length < 10 && this.rng() < dt * 7) {
        this.specks.push({
          x: clamp(this.gust.front * this.width, 0, this.width),
          y: this.height * (0.12 + this.rng() * 0.76),
          vx: 85 + this.rng() * 45,
          vy: (this.rng() - 0.4) * 20,
          life: 0.9 + this.rng() * 0.5,
          maxLife: 1.4,
          r: 2 + this.rng() * 1.4,
        })
      }
      if (this.gust.front > 1.55) {
        this.gust.active = false
        this.gust.strength = 0
      }
    }

    // Propagation sur les touffes d'herbe (réponse immédiate au passage du front)
    for (const tuft of this.grass) {
      const gentle = Math.sin(this.time * 1.7 + tuft.phase) * 0.12
      let gustForce = 0
      if (this.gust.active) {
        const d = this.gust.front - tuft.nx
        if (d > -0.25 && d < 0.55) {
          gustForce = Math.exp(-((d - 0.08) * (d - 0.08)) / 0.032) * 0.95
        }
      }
      const target = gentle + gustForce
      tuft.bend += (target - tuft.bend) * Math.min(1, dt * 8.5)
    }

    // Propagation sur les buissons AVEC décalage (lag de +0.16 derrière l'herbe)
    for (const bush of this.bushes) {
      const gentle = Math.sin(this.time * 1.1 + bush.nx * 5) * 0.6
      let bushForce = 0
      if (this.gust.active) {
        const d = this.gust.front - (bush.nx + 0.16)
        if (d > -0.25 && d < 0.6) {
          bushForce = Math.exp(-((d - 0.08) * (d - 0.08)) / 0.04) * 6.4
        }
      }
      const targetSway = gentle + bushForce
      bush.sway += (targetSway - bush.sway) * Math.min(1, dt * 5.2)
      // Les fleurs suivent le buisson avec un micro-décalage élastique
      bush.flowerLag += (bush.sway * 1.18 - bush.flowerLag) * Math.min(1, dt * 4.1)
    }

    // Particules de pollen / pétales emportées
    for (let i = this.specks.length - 1; i >= 0; i--) {
      const s = this.specks[i]!
      s.life -= dt
      s.x += s.vx * dt
      s.y += s.vy * dt + Math.sin(this.time * 6 + i) * 8 * dt
      if (s.life <= 0) this.specks.splice(i, 1)
    }
  }

  /** Couche 2 : boucles d'animation cycliques, indépendantes des trajectoires. */
  private stepAnimationLoops(dt: number): void {
    const beetleMoving = this.beetle.pauseTimer <= 0
    if (beetleMoving) this.beetle.walkPhase += dt * 11
    this.butterfly.flapPhase += dt * (11.5 + this.butterfly.boost * 9)
    if (this.hedgehog.state === 'darting') this.hedgehog.walkPhase += dt * 18
  }

  private syncHedgehogPos(): void {
    const from = this.bushes[this.hedgehog.fromBush]!
    const to = this.bushes[this.hedgehog.toBush]!
    const t = smoothstep(this.hedgehog.progress)
    const fx = from.nx * this.width
    const fy = from.ny * this.height
    const tx = to.nx * this.width
    const ty = to.ny * this.height
    // Légère courbe en arc entre les deux buissons
    const arc = Math.sin(t * Math.PI) * 18 * (this.hedgehog.fromBush === 0 ? -1 : 1)
    this.hedgehog.x = fx + (tx - fx) * t + arc * 0.35
    this.hedgehog.y = fy + (ty - fy) * t + arc
    this.hedgehog.angle = Math.atan2(ty - fy, tx - fx)
  }
}

function wrapAngle(a: number): number {
  let r = a
  while (r > Math.PI) r -= Math.PI * 2
  while (r < -Math.PI) r += Math.PI * 2
  return r
}

function smoothstep(t: number): number {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

export function createGardenScene(canvas: HTMLCanvasElement, options: GardenSceneOptions = {}): GardenSceneController {
  const maybeCtx = canvas.getContext('2d', { alpha: true })
  if (!maybeCtx) throw new Error('Canvas 2D indisponible')
  const ctx: CanvasRenderingContext2D = maybeCtx

  let palette = options.palette ?? FALLBACK_PALETTE
  let width = Math.max(1, canvas.clientWidth || 360)
  let height = Math.max(1, canvas.clientHeight || 270)
  let dpr = 1

  const sim = new GardenSimulation(width, height, options.seed ?? 2026, options.staticPose ?? false)

  function applySize(): void {
    dpr = Math.min(window.devicePixelRatio || 1, options.maxDpr ?? 2)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
  }

  function render(): void {
    const scaleUnit = clamp(Math.min(width, height) / 310, 0.72, 1.18)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)

    // 1. Taches de sol plates
    drawSoilPatch(ctx, width * 0.24, height * 0.34, 1.05 * scaleUnit, palette)
    drawSoilPatch(ctx, width * 0.74, height * 0.74, 1.15 * scaleUnit, palette)
    drawSoilPatch(ctx, width * 0.48, height * 0.52, 0.72 * scaleUnit, palette)

    // 2. Petites fleurs sauvages dispersées (esprit Slidelish)
    for (const f of sim.wildflowers) {
      const color = f.tone === 'blue' ? palette.flowerBlue : f.tone === 'pink' ? palette.flowerPink : palette.flowerYellow
      const center = f.tone === 'yellow' ? palette.flowerPinkSoft : palette.flowerYellow
      drawFlower(ctx, f.nx * width, f.ny * height, f.r * scaleUnit, f.petals, color, center, f.nx * 6)
    }

    // 3. Touffes d'herbe en petits groupes stables (plient en premier sous la rafale)
    for (const t of sim.grass) {
      drawGrassTuft(ctx, t.variant, t.nx * width, t.ny * height, t.scale * scaleUnit, t.bend, palette)
    }

    // 4. Scarabée bleu au sol
    drawBeetleBlue(ctx, sim.beetle.x, sim.beetle.y, sim.beetle.angle, 0.92 * scaleUnit, sim.beetle.walkPhase, palette)

    // 5. Hérisson (passe sous la lisière des buissons au départ et à l'arrivée)
    if (sim.hedgehog.state === 'darting') {
      drawHedgehog(ctx, sim.hedgehog.x, sim.hedgehog.y, sim.hedgehog.angle, 1.05 * scaleUnit, sim.hedgehog.walkPhase, palette)
    }

    // 6. Deux buissons fleuris (feuillage + fleurs dessinés séparément avec léger décalage au vent)
    for (const b of sim.bushes) {
      const bx = b.nx * width
      const by = b.ny * height
      const bs = b.scale * scaleUnit
      drawBush(ctx, b.kind, bx, by, bs, b.sway, Math.abs(b.sway) * 0.16, palette)
      drawFlowerCluster(ctx, b.flowers, bx, by, bs, b.flowerLag, Math.abs(b.flowerLag) * 0.14, palette)
    }

    // 7. Particules légères de pollen pendant les rafales / changements de cap
    for (const s of sim.specks) {
      ctx.save()
      ctx.globalAlpha = clamp(s.life / s.maxLife, 0, 1) * 0.85
      ctx.fillStyle = palette.flowerYellow
      ctx.beginPath()
      ctx.arc(s.x, s.y, s.r * scaleUnit, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    // 8. Papillon en vol par-dessus les buissons
    drawButterfly(ctx, sim.butterfly.x, sim.butterfly.y, sim.butterfly.angle, 1.08 * scaleUnit, sim.butterfly.flapPhase, 'pink', palette)
  }

  const loop = new FixedLoop(
    dt => sim.step(dt),
    render,
    { maxFps: options.maxFps ?? 30 },
  )

  applySize()
  render()

  return {
    get state() {
      return sim
    },
    get running() {
      return loop.running
    },
    start: () => loop.start(),
    stop: () => loop.stop(),
    destroy() {
      loop.stop()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    },
    resize(w, h) {
      width = Math.max(1, w)
      height = Math.max(1, h)
      sim.resize(width, height)
      applySize()
      render()
    },
    setPalette(next) {
      palette = next
      if (!loop.running) render()
    },
    setStaticPose(isStatic) {
      sim.setStaticPose(isStatic)
      render()
    },
    steerButterfly(x, y) {
      sim.steerButterfly(x, y)
      if (!loop.running) {
        sim.step(0.12)
        render()
      }
    },
    steerButterflyNext() {
      sim.steerButterflyNext()
      if (!loop.running) {
        sim.step(0.12)
        render()
      }
    },
    triggerGust() {
      sim.triggerGust()
      if (!loop.running) {
        sim.step(0.35)
        render()
      }
    },
    triggerHedgehog() {
      sim.triggerHedgehog()
      if (!loop.running) {
        sim.step(0.35)
        render()
      }
    },
    step(dt) {
      sim.step(dt)
      render()
    },
    render,
  }
}
