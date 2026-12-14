import { createRng } from '../core/math'
import type { Entity, Particle, Resource, Structure } from '../core/types'
import type { World } from '../core/world'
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
  /** Mode marges discrètes : découpe les zones de texte et reste sur les bords. */
  marginsOnly?: boolean
}

interface SeededMarginSpot {
  side: 'left' | 'right'
  nx: number
  ny: number
  kind: 'tuft' | 'flower'
  variant: 0 | 1 | 2
  scale: number
  phase: number
}

function buildSeededMarginSpots(seed: number): SeededMarginSpot[] {
  const rng = createRng(seed)
  const spots: SeededMarginSpot[] = []
  for (let i = 0; i < 14; i++) {
    spots.push({
      side: i % 2 === 0 ? 'left' : 'right',
      nx: 0.16 + rng() * 0.62,
      ny: 0.10 + ((i + 0.5) / 14) * 0.82 + (rng() - 0.5) * 0.04,
      kind: rng() < 0.62 ? 'tuft' : 'flower',
      variant: (Math.floor(rng() * 3) as 0 | 1 | 2),
      scale: 0.45 + rng() * 0.25,
      phase: rng() * Math.PI * 2,
    })
  }
  return spots
}

/**
 * Rendu Canvas 2D du jardin (référence Slidelish) :
 * aplats vectoriels francs, silhouettes rondes, touffes stables et faune vivante.
 */
export class Canvas2DRenderer {
  private readonly marginSpots = buildSeededMarginSpots(2026)
  private readonly labTufts = buildSeededMarginSpots(4099)
  private readonly marginsOnly: boolean

  constructor(
    private readonly ctx: CanvasRenderingContext2D,
    public palette: Palette,
    options: RendererOptions = {},
  ) {
    this.marginsOnly = options.marginsOnly ?? false
  }

  render(world: World, dpr: number): void {
    const { ctx } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, world.width, world.height)

    ctx.save()
    if (this.marginsOnly) {
      const contentWidth = Math.min(world.width, 1152)
      const gutter = (world.width - contentWidth) / 2
      ctx.beginPath()
      if (gutter >= 44) {
        // Sur grand écran : restreint strictement aux deux gouttières latérales hors colonne de contenu.
        ctx.rect(0, 72, gutter - 8, Math.max(0, world.height - 72))
        ctx.rect(world.width - gutter + 8, 72, gutter - 8, Math.max(0, world.height - 72))
      }
      else {
        // Sur petit écran : rien derrière le texte ; uniquement les bords extérieurs de 16 px.
        ctx.rect(0, 72, 16, Math.max(0, world.height - 72))
        ctx.rect(world.width - 16, 72, 16, Math.max(0, world.height - 72))
      }
      ctx.clip()

      if (gutter >= 44 && world.obstacles.length > 0) {
        ctx.beginPath()
        ctx.rect(0, 0, world.width, world.height)
        for (const r of world.obstacles) {
          const pad = 10
          ctx.rect(r.x - pad, r.y - pad, r.w + pad * 2, r.h + pad * 2)
        }
        ctx.clip('evenodd')
      }
    }

    if (this.marginsOnly) {
      this.drawMarginFlora(world)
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

  private drawMarginFlora(world: World): void {
    // Repère la largeur utile de la colonne centrale pour ne placer la flore que dans les gouttières.
    const contentWidth = Math.min(world.width, 1152)
    const gutter = (world.width - contentWidth) / 2
    const gustWave = Math.max(0, Math.sin(world.time * 0.45)) ** 4

    if (gutter < 44) {
      // Sur mobile : deux brins discrets tout au bord bas, hors de la zone de texte (padding 20 px).
      const bend = Math.sin(world.time * 1.4) * 0.12 + gustWave * 0.45
      drawGrassTuft(this.ctx, 0, 8, world.height - 8, 0.36, bend, this.palette)
      drawGrassTuft(this.ctx, 2, world.width - 8, world.height - 8, 0.36, bend, this.palette)
      return
    }

    for (const spot of this.marginSpots) {
      const x = spot.side === 'left'
        ? Math.max(14, gutter * spot.nx)
        : Math.min(world.width - 14, world.width - gutter * spot.nx)
      const y = spot.ny * world.height
      if (spot.kind === 'tuft') {
        const bend = Math.sin(world.time * 1.4 + spot.phase) * 0.12 + gustWave * 0.55
        drawGrassTuft(this.ctx, spot.variant, x, y, spot.scale, bend, this.palette)
      }
      else {
        const color = spot.variant === 0
          ? this.palette.flowerYellow
          : spot.variant === 1
            ? this.palette.flowerPink
            : this.palette.flowerBlue
        const center = spot.variant === 0 ? this.palette.flowerPinkSoft : this.palette.flowerYellow
        drawFlower(this.ctx, x, y, 4.6 + spot.scale * 3.5, spot.variant === 0 ? 8 : 5, color, center, spot.phase)
      }
    }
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
    const baseScale = (this.marginsOnly ? 0.24 : 0.30) + s.level * 0.055
    const sway = Math.sin(time * 1.4 + s.id) * 1.2
    drawBush(this.ctx, kind, s.pos.x, s.pos.y, baseScale, sway, Math.abs(sway) * 0.12, this.palette)
    if (s.level >= 2) {
      const cluster = s.faction === 1 ? 'yellow' : s.faction === 2 ? 'coral' : 'mauve'
      drawFlowerCluster(this.ctx, cluster, s.pos.x, s.pos.y, baseScale, sway * 1.15, Math.abs(sway) * 0.12, this.palette)
    }
  }

  private resource(r: Resource): void {
    // Graine / petite fleur sauvage à butiner
    const radius = (this.marginsOnly ? 3.2 : 3.8) + r.amount * 0.5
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
    const { ctx } = this
    const angle = Math.atan2(e.vel.y, e.vel.x)
    const unit = this.marginsOnly ? 0.56 : 0.78
    const speed = Math.hypot(e.vel.x, e.vel.y)
    const walkPhase = e.mode === 'sleep' ? 0 : e.age * (6 + speed * 0.18)

    ctx.save()
    ctx.globalAlpha = e.mode === 'sleep' ? 0.5 : (this.marginsOnly ? 0.88 : 0.96)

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
