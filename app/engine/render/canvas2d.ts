import { clamp, createRng } from '../core/math'
import type { Entity, Particle, Resource, Structure } from '../core/types'
import type { World } from '../core/world'
import { generateMeadow, glowFrame, gustAt, gustFront, meadowGrid, type MeadowSpot } from '../meadow'
import {
  drawBee,
  drawBeetleBlue,
  drawBeetleGnarled,
  drawBeetleRed,
  drawBush,
  drawButterfly,
  drawFlower,
  drawFlowerCluster,
  drawGrassTuft,
  drawHedgehog,
  drawSoilPatch,
} from './garden-shapes'
import type { Palette } from './palette'

export interface RendererOptions {
  /**
   * Prairie plein écran derrière le contenu : herbe, fleurs, buissons et rafales sur toute la surface.
   * Les cartels de lecture, opaques et au-dessus du canvas, masquent le décor sous le texte.
   */
  meadow?: boolean
  reducedMotion?: boolean
}

/** Graine fixe : la prairie garde la même disposition d'une visite à l'autre. */
const MEADOW_SEED = 2026

interface SeededTuft {
  nx: number
  ny: number
  variant: 0 | 1 | 2
  scale: number
  phase: number
}

function buildSeededTufts(seed: number): SeededTuft[] {
  const rng = createRng(seed)
  const tufts: SeededTuft[] = []
  for (let i = 0; i < 14; i++) {
    tufts.push({
      nx: 0.16 + rng() * 0.62,
      ny: 0.10 + ((i + 0.5) / 14) * 0.82 + (rng() - 0.5) * 0.04,
      variant: (Math.floor(rng() * 3) as 0 | 1 | 2),
      scale: 0.45 + rng() * 0.25,
      phase: rng() * Math.PI * 2,
    })
  }
  return tufts
}

/**
 * Rendu Canvas 2D du jardin (référence Slidelish) :
 * aplats vectoriels francs, silhouettes rondes, touffes stables et faune vivante.
 */
export class Canvas2DRenderer {
  private readonly labTufts = buildSeededTufts(4099)
  private readonly meadow: boolean
  private meadowSpots: MeadowSpot[] = []
  private meadowGridKey = ''
  private shadedFor: Palette | null = null
  private shadedPalette: Palette | null = null

  constructor(
    private readonly ctx: CanvasRenderingContext2D,
    public palette: Palette,
    private readonly options: RendererOptions = {},
  ) {
    this.meadow = options.meadow ?? false
  }

  render(world: World, dpr: number): void {
    const { ctx } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, world.width, world.height)

    ctx.save()
    if (this.meadow) {
      this.drawMeadow(world)
    }
    else {
      this.drawTerrariumGround(world)
    }

    for (const s of world.structures) this.structure(s, world.time)
    for (const r of world.resources) this.resource(r)
    for (const e of world.entities) this.entity(e)
    for (const p of world.particles) this.particle(p)
    ctx.restore()
  }

  /** Palette des buissons de prairie : leur ombre portée est un vert profond plutôt qu'un sol clair. */
  private meadowPalette(): Palette {
    if (this.shadedFor !== this.palette || !this.shadedPalette) {
      this.shadedFor = this.palette
      this.shadedPalette = { ...this.palette, soil2: this.palette.meadowDeep }
    }
    return this.shadedPalette
  }

  private drawMeadow(world: World): void {
    const { ctx } = this
    const { columns, rows } = meadowGrid(world.width, world.height)
    const key = `${columns}x${rows}`
    if (key !== this.meadowGridKey) {
      this.meadowSpots = generateMeadow(MEADOW_SEED, columns, rows)
      this.meadowGridKey = key
    }
    const p = this.palette
    const shaded = this.meadowPalette()
    // Plantes un peu plus petites sur mobile, pour garder de l'air entre les cartels.
    const unit = clamp(world.width / 1100, 0.62, 1)
    const t = world.time
    const flowerColors = [
      [p.flowerYellow, p.flowerCoral],
      [p.flowerPink, p.flowerYellow],
      [p.flowerCream, p.flowerCoral],
      [p.flowerBlue, p.flowerYellow],
    ] as const

    for (const spot of this.meadowSpots) {
      const x = spot.nx * world.width
      const y = spot.ny * world.height
      const gust = gustAt(x, world.width, t)
      if (spot.kind === 'tuft') {
        const bend = Math.sin(t * 1.4 + spot.phase) * 0.1 + gust * 0.85
        drawGrassTuft(ctx, spot.variant, x, y, spot.scale * unit * 0.9, bend, p)
      }
      else if (spot.kind === 'flower') {
        const [petal, center] = flowerColors[Math.floor(spot.phase) % flowerColors.length]!
        const r = (5 + spot.scale * 3) * unit
        drawFlower(ctx, x + gust * 2.5, y, r, spot.variant === 0 ? 8 : 5, petal, center, spot.phase + gust * 0.5)
        if (spot.variant === 2) drawFlower(ctx, x + 13 * unit + gust * 2.5, y + 9 * unit, r * 0.75, 5, petal, center, spot.phase)
      }
      else {
        // Le buisson ploie d'abord, la grappe de fleurs suit avec un léger retard.
        const sway = Math.sin(t * 1.1 + spot.phase) * 0.8 + gust * 5
        const scale = 0.42 * spot.scale * unit
        drawBush(ctx, spot.bush, x, y, scale, sway, sway * 0.15, shaded)
        if (spot.flowers) drawFlowerCluster(ctx, spot.flowers, x, y, scale, sway * 1.25, sway * 0.18, shaded)
      }
    }
    this.drawWind(world)
    if (p.dark) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      for (const light of glowFrame(MEADOW_SEED, world, p.dark, this.options.reducedMotion)) {
        const { x, y, radius, ground, intensity } = light
        const color = ground ? p.glowworm : p.firefly
        const halo = ctx.createRadialGradient(x, y, 0, x, y, radius)
        halo.addColorStop(0, color)
        halo.addColorStop(1, 'transparent')
        ctx.globalAlpha = intensity * 0.6
        ctx.fillStyle = halo
        ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2)
        ctx.globalAlpha = intensity
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.ellipse(x, y, ground ? 2.5 : 3, ground ? 1.5 : 3, 0, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.restore()
    }
  }

  /** Rafale visible : quelques traits clairs portés par le front de vent. */
  private drawWind(world: World): void {
    const { ctx } = this
    const front = gustFront(world.width, world.time)
    ctx.save()
    ctx.strokeStyle = this.palette.meadowLight
    ctx.lineCap = 'round'
    ctx.lineWidth = 2
    const lines = 7
    for (let i = 0; i < lines; i++) {
      const y = ((i + 0.5) / lines) * world.height + Math.sin(world.time * 0.8 + i * 1.7) * 18
      const x = front - 40 + ((i * 53) % 120) - 60
      const length = 70 + ((i * 37) % 60)
      ctx.globalAlpha = 0.5
      ctx.beginPath()
      ctx.moveTo(x - length, y)
      ctx.quadraticCurveTo(x - length * 0.4, y - 7, x, y - 2)
      ctx.stroke()
    }
    ctx.restore()
  }

  private drawTerrariumGround(world: World): void {
    drawSoilPatch(this.ctx, world.width * 0.28, world.height * 0.34, 0.9, this.palette)
    drawSoilPatch(this.ctx, world.width * 0.72, world.height * 0.68, 0.95, this.palette)
    const gustWave = Math.max(0, Math.sin(world.time * 0.5)) ** 4
    for (let i = 0; i < this.labTufts.length; i++) {
      const s = this.labTufts[i]!
      const x = (0.08 + ((i * 0.19 + s.nx * 0.14) % 0.84)) * world.width
      const y = s.ny * world.height
      const bend = Math.sin(world.time * 1.6 + s.phase) * 0.14 + gustWave * 0.7
      drawGrassTuft(this.ctx, s.variant, x, y, s.scale * 0.85, bend, this.palette)
    }
  }

  private structure(s: Structure, time: number): void {
    // Chaque structure est un petit buisson qui s'étoffe et fleurit du niveau 1 à 5.
    const kind = s.faction === 1 ? 'round' : s.faction === 2 ? 'spread' : 'star'
    const baseScale = (this.meadow ? 0.27 : 0.30) + s.level * 0.055
    const sway = Math.sin(time * 1.4 + s.id) * 1.2
    drawBush(this.ctx, kind, s.pos.x, s.pos.y, baseScale, sway, Math.abs(sway) * 0.12, this.palette)
    if (s.level >= 2) {
      const cluster = s.faction === 1 ? 'yellow' : s.faction === 2 ? 'coral' : 'mauve'
      drawFlowerCluster(this.ctx, cluster, s.pos.x, s.pos.y, baseScale, sway * 1.15, Math.abs(sway) * 0.12, this.palette)
    }
  }

  private resource(r: Resource): void {
    // Graine / petite fleur sauvage à butiner
    const radius = (this.meadow ? 3.5 : 3.8) + r.amount * 0.5
    drawFlower(
      this.ctx,
      r.pos.x,
      r.pos.y,
      radius,
      5,
      r.id % 2 === 0 ? this.palette.flowerYellow : this.palette.flowerCream,
      this.palette.flowerCoral,
      r.id,
    )
  }

  private entity(e: Entity): void {
    if (this.meadow && this.palette.dark && (e.species.shape === 'mite' || (e.species.shape === 'drone' && e.faction === 1))) return
    const { ctx } = this
    const angle = Math.atan2(e.vel.y, e.vel.x)
    const unit = this.meadow ? 0.7 : 0.78
    const speed = Math.hypot(e.vel.x, e.vel.y)
    const walkPhase = e.mode === 'sleep' ? 0 : e.age * (6 + speed * 0.18)

    ctx.save()
    ctx.globalAlpha = e.mode === 'sleep' ? 0.5 : 0.96

    switch (e.species.shape) {
      case 'scout': {
        drawBeetleBlue(ctx, e.pos.x, e.pos.y, angle, unit, walkPhase, this.palette, e.rare)
        break
      }
      case 'mite': {
        drawBee(ctx, e.pos.x, e.pos.y, angle, unit * 0.82, e.age * 24, this.palette)
        break
      }
      case 'builder': {
        drawBeetleGnarled(ctx, e.pos.x, e.pos.y, angle, unit * 0.92, walkPhase, this.palette)
        break
      }
      case 'drone': {
        if (e.faction === 1) {
          drawButterfly(ctx, e.pos.x, e.pos.y, angle, unit * 0.95, e.age * 11, e.rare ? 'mauve' : 'pink', this.palette)
        }
        else {
          drawBeetleRed(ctx, e.pos.x, e.pos.y, angle, unit * 0.92, walkPhase, this.palette)
        }
        break
      }
      case 'queen': {
        drawHedgehog(ctx, e.pos.x, e.pos.y, angle, unit * 1.15, walkPhase * 1.2, this.palette)
        break
      }
    }

    if (e.rare) {
      ctx.globalAlpha = 0.55
      ctx.strokeStyle = this.palette.rare
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(e.pos.x, e.pos.y, 12 * unit, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.restore()
  }

  private particle(p: Particle): void {
    const { ctx } = this
    const t = Math.max(0, p.life / p.maxLife)
    ctx.save()
    ctx.globalAlpha = t * 0.85
    if (p.kind === 'shot') {
      // Grain de pollen léger plutôt qu'un tir laser
      ctx.fillStyle = p.faction === 1 ? this.palette.flowerYellow : this.palette.flowerPinkSoft
      ctx.beginPath()
      ctx.arc(p.pos.x, p.pos.y, 2, 0, Math.PI * 2)
      ctx.fill()
    }
    else if (p.kind === 'sleep') {
      ctx.fillStyle = this.palette.muted
      ctx.font = '8px ui-monospace, monospace'
      ctx.fillText('z', p.pos.x, p.pos.y)
    }
    else {
      ctx.fillStyle = p.kind === 'spark' ? this.palette.flowerYellow : this.palette.soil2
      ctx.beginPath()
      ctx.arc(p.pos.x, p.pos.y, 1.8, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }
}
