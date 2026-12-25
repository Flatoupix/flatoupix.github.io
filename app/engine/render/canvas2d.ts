import { clamp, createRng } from '../core/math'
import type { Entity, Particle, Resource, Structure } from '../core/types'
import type { World } from '../core/world'
import type { InsectId, InsectSprites } from '../koniwa/insects'
import { buildScene, paintBackdrop, paintSceneLife, type KoniwaScene } from '../koniwa/scene'
import { glowFrame, gustAt, gustFront } from '../meadow'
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
   * Décor Koniwa plein écran derrière le contenu : herbe au vent, rayons, pollen et buisson curieux.
   * Les cartels de lecture, opaques et au-dessus du canvas, masquent le décor sous le texte.
   */
  meadow?: boolean
  /** Canvas de fond recevant le décor fixe, repeint seulement au redimensionnement ou au changement de thème. */
  backdrop?: CanvasRenderingContext2D
  /** Insectes de Koniwa ; sans eux, les silhouettes vectorielles du terrarium sont utilisées. */
  insects?: InsectSprites
  reducedMotion?: boolean
}

/** Graine fixe : les lueurs gardent la même disposition d'une visite à l'autre. */
const GLOW_SEED = 2026

const BUTTERFLIES = ['colias-crocea', 'aglais-io', 'papilio-machaon'] as const

/** Côté du dessin (128 × 128) en pixels CSS : les insectes gardent entre eux les rapports du jeu, un peu resserrés. */
const INSECT_SIZES: Record<InsectId, number> = {
  'hoplia-coerulea': 46,
  'apis-mellifera': 42,
  'lucanus-cervus': 66,
  'coccinella-septempunctata': 46,
  'papilio-machaon': 62,
  'aglais-io': 58,
  'colias-crocea': 58,
  'polyommatus-icarus': 50,
  'deilephila-porcellus': 56,
  'erinaceus-europaeus': 84,
}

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
  private scene: KoniwaScene | null = null
  private backdropDpr = 1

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
    const { insects } = this.options
    for (const e of world.entities) {
      if (insects) this.insect(e, insects, world.width)
      else this.entity(e)
    }
    for (const p of world.particles) this.particle(p)
    ctx.restore()
  }

  /** Recompose le décor à la taille demandée et peint sa partie fixe sur le canvas de fond. */
  layoutScene(width: number, height: number, dpr: number): void {
    this.scene = buildScene(width, height)
    const backdrop = this.options.backdrop
    if (!backdrop) return
    backdrop.canvas.width = Math.round(width * dpr)
    backdrop.canvas.height = Math.round(height * dpr)
    this.backdropDpr = dpr
    this.paintBackdrop()
  }

  /** À rappeler après un changement de palette. */
  paintBackdrop(): void {
    const backdrop = this.options.backdrop
    if (backdrop && this.scene) paintBackdrop(backdrop, this.scene, this.backdropDpr, this.palette.scene)
  }

  private drawMeadow(world: World): void {
    const { ctx } = this
    const p = this.palette
    const t = world.time
    if (this.scene) {
      paintSceneLife(ctx, this.scene, p.scene, {
        time: t,
        gust: x => gustAt(x, world.width, t),
        lookAt: world.pointer.active ? world.pointer : null,
        dark: p.dark,
      })
    }
    this.drawWind(world)
    if (p.dark) {
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      for (const light of glowFrame(GLOW_SEED, world, p.dark, this.options.reducedMotion)) {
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

  /** Insecte de Koniwa correspondant à une entité ; `null` si l'espèce se cache la nuit. */
  private insectFor(e: Entity): InsectId | null {
    const { dark } = this.palette
    switch (e.species.shape) {
      case 'scout': return 'hoplia-coerulea'
      case 'mite': return dark ? null : 'apis-mellifera'
      case 'builder': return 'lucanus-cervus'
      case 'queen': return 'erinaceus-europaeus'
      case 'drone':
        if (e.faction !== 1) return 'coccinella-septempunctata'
        if (dark) return 'deilephila-porcellus'
        return e.rare ? 'polyommatus-icarus' : BUTTERFLIES[e.id % BUTTERFLIES.length]!
    }
  }

  private insect(e: Entity, insects: InsectSprites, worldWidth: number): void {
    const id = this.insectFor(e)
    if (!id) return
    const { ctx } = this
    const asleep = e.mode === 'sleep'
    const speed = Math.hypot(e.vel.x, e.vel.y)
    const beat = id === 'apis-mellifera' ? 44 : 9
    ctx.save()
    ctx.globalAlpha = asleep ? 0.6 : 1
    insects.draw(ctx, id, e.pos.x, e.pos.y, Math.atan2(e.vel.y, e.vel.x), INSECT_SIZES[id] * clamp(worldWidth / 1200, 0.72, 1.1), {
      walkPhase: asleep ? 0 : e.age * (5 + speed * 0.2),
      flap: asleep ? 0.3 : 0.21 + 0.79 * Math.abs(Math.sin(e.age * beat * 0.6 + e.id)),
      night: this.palette.dark,
    })
    ctx.restore()
  }

  private entity(e: Entity): void {
    const { ctx } = this
    const angle = Math.atan2(e.vel.y, e.vel.x)
    const unit = 0.78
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
