import insectData from './insects.json'

/**
 * Insectes de Koniwa : mêmes dessins (SVG 128 × 128, tête vers la droite) et mêmes membres articulés
 * que dans le jeu. Le corps et l'aile sont des images, les pattes et antennes sont tracées à la volée.
 */
export type InsectId = keyof typeof insectData

interface Limb {
  role: string
  tripod: number
  width: number
  color: string
  points: number[][]
  tips: (number | string)[][]
}

interface InsectDef {
  motion: string
  wingsAbove: boolean
  limbs: Limb[]
}

interface Sprite {
  body: HTMLCanvasElement
  wing: HTMLCanvasElement | null
}

const SIZE = 128
const HALF = SIZE / 2
/** Amplitude du pas, reprise du jeu (marche en trépied alterné). */
const STRIDE = 0.31
/** Voile bleuté posé sur les insectes la nuit, pour les fondre dans le jardin sombre. */
const NIGHT_VEIL = 'rgba(18, 40, 58, 0.3)'

const DEFS = insectData as Record<InsectId, InsectDef>
export const INSECT_IDS = Object.keys(DEFS) as InsectId[]

const sources = import.meta.glob<string>('./svg/*.svg', { query: '?raw', import: 'default', eager: true })

function rasterize(svg: string, night: boolean): Promise<HTMLCanvasElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = SIZE
      const ctx = canvas.getContext('2d')
      if (!ctx) return reject(new Error('Canvas 2D indisponible'))
      ctx.drawImage(image, 0, 0, SIZE, SIZE)
      if (night) {
        ctx.globalCompositeOperation = 'source-atop'
        ctx.fillStyle = NIGHT_VEIL
        ctx.fillRect(0, 0, SIZE, SIZE)
      }
      resolve(canvas)
    }
    image.onerror = () => reject(new Error('Insecte illisible'))
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`
  })
}

/** Angle d'une patte : les deux trépieds avancent en opposition. */
export function legAngle(tripod: number, side: 0 | 1, walkPhase: number): number {
  return (tripod === side ? 1 : -1) * STRIDE * Math.sin(walkPhase)
}

export class InsectSprites {
  private readonly day = new Map<InsectId, Sprite>()
  private readonly night = new Map<InsectId, Sprite>()

  /** Charge toutes les planches ; un insecte illisible est simplement absent du décor. */
  async load(): Promise<void> {
    await Promise.allSettled(INSECT_IDS.flatMap(id => [false, true].map(async (night) => {
      const body = sources[`./svg/${id}-body.svg`]
      const wing = sources[`./svg/${id}-wing.svg`]
      if (!body) return
      const sprite: Sprite = {
        body: await rasterize(body, night),
        wing: wing ? await rasterize(wing, night) : null,
      }
      ;(night ? this.night : this.day).set(id, sprite)
    })))
  }

  /** `size` est le côté du dessin en pixels CSS ; `flap` replie les ailes (0 fermées, 1 ouvertes). */
  draw(
    ctx: CanvasRenderingContext2D,
    id: InsectId,
    x: number,
    y: number,
    angle: number,
    size: number,
    pose: { walkPhase: number, flap: number, night: boolean },
  ): void {
    const sprite = (pose.night ? this.night : this.day).get(id)
    if (!sprite) return
    const def = DEFS[id]
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    ctx.scale(size / SIZE, size / SIZE)
    ctx.translate(-HALF, -HALF)
    for (const side of [0, 1] as const) {
      mirrored(ctx, side, () => {
        for (const limb of def.limbs) drawLimb(ctx, limb, side, def.motion === 'walk' ? pose.walkPhase : 0)
      })
    }
    if (!def.wingsAbove) drawWings(ctx, sprite.wing, pose.flap)
    ctx.drawImage(sprite.body, 0, 0)
    if (def.wingsAbove) drawWings(ctx, sprite.wing, pose.flap)
    ctx.restore()
  }
}

function mirrored(ctx: CanvasRenderingContext2D, side: 0 | 1, paint: () => void): void {
  ctx.save()
  if (side === 1) {
    ctx.translate(0, SIZE)
    ctx.scale(1, -1)
  }
  paint()
  ctx.restore()
}

function drawLimb(ctx: CanvasRenderingContext2D, limb: Limb, side: 0 | 1, walkPhase: number): void {
  const [ox, oy] = limb.points[0] as [number, number]
  ctx.save()
  ctx.translate(ox, oy)
  if (limb.role === 'leg') ctx.rotate(legAngle(limb.tripod, side, walkPhase))
  ctx.strokeStyle = limb.color
  ctx.lineWidth = limb.width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  for (const [px, py] of limb.points as [number, number][]) ctx.lineTo(px - ox, py - oy)
  ctx.stroke()
  for (const [px, py, r, color] of limb.tips as [number, number, number, string][]) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(px - ox, py - oy, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}

function drawWings(ctx: CanvasRenderingContext2D, wing: HTMLCanvasElement | null, flap: number): void {
  if (!wing) return
  for (const side of [0, 1] as const) {
    mirrored(ctx, side, () => {
      ctx.translate(0, HALF)
      ctx.scale(1, flap)
      ctx.translate(0, -HALF)
      ctx.drawImage(wing, 0, 0)
    })
  }
}
