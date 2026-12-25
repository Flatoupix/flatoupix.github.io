import { createRng } from '../core/math'
import type { ScenePalette } from '../render/palette'

/**
 * Décor de l'écran d'accueil de Koniwa : un vallon vu du dessus, bordé de buissons fleuris,
 * traversé par un sentier de sable. La composition est une liste de formes pures, peinte une seule
 * fois sur un canvas dédié (et exportée en SVG pour le fond CSS, voir scripts/build-decor.mjs).
 */
export type SceneFill = Exclude<keyof ScenePalette, 'sky' | 'path'>
export type SceneSide = 'left' | 'right' | null

export interface SceneShape {
  x: number
  y: number
  rx: number
  ry: number
  rot: number
  fill: SceneFill
  /** Lisière à laquelle la forme appartient ; `null` pour le sol. */
  side: SceneSide
}

export interface SceneTuft {
  x: number
  y: number
  length: number
  phase: number
}

export interface KoniwaScene {
  /** Pixels CSS par unité de scène. */
  scale: number
  /** Dimensions en unités de scène. */
  width: number
  height: number
  shapes: SceneShape[]
  tufts: SceneTuft[]
  /** Centre des yeux du buisson curieux. */
  eyes: { x: number, y: number }
}

/** Écran de référence du jeu : sous ces proportions, le décor garde sa taille et s'étire. */
const REF_WIDTH = 390
const REF_HEIGHT = 535
const SEED = 327
/** Au-delà de cette largeur (en unités), le buisson curieux quitte le centre pour la marge visible. */
const WIDE = 560

// Gabarits du jeu : [distance au bord, hauteur relative, taille].
const LEAVES = [[57, 0.018, 72], [9, 0.106, 54], [2, 0.51, 45], [28, 0.72, 57], [68, 0.9, 64], [20, 0.84, 79]] as const
const BUSHES = [[5, 0.035, 65], [69, -0.02, 52], [-19, 0.58, 48], [3, 0.79, 53], [16, 0.96, 84], [89, 1.03, 53]] as const
const FLOWERS = [
  [37, 0.045, 17], [12, 0.094, 10], [83, 0.019, 10], [21, 0.469, 9], [53, 0.531, 6], [13, 0.59, 14],
  [39, 0.677, 11], [76, 0.737, 7], [19, 0.778, 17], [47, 0.818, 9], [22, 0.921, 14], [80, 0.969, 18],
] as const

const FOLIAGE = ['foliage1', 'foliage2', 'foliage3'] as const
const PETALS = ['petalCream', 'petalGold', 'petalCoral'] as const

type Point = readonly [number, number]
type Cubic = readonly [Point, Point, Point, Point]

/** Les deux rives du sentier, du fond vers le premier plan. */
export function pathBanks(w: number, h: number): readonly [Cubic, Cubic] {
  const c = w / 2
  return [
    [[c - 8, h * 0.426], [c + 150, h * 0.55], [c - 217, h * 0.7], [c + 15, h * 1.06]],
    [[c + 4, h * 0.426], [c + 158, h * 0.55], [c - 128, h * 0.72], [c + 187, h * 1.06]],
  ]
}

function cubicAt([a, b, c, d]: Cubic, axis: 0 | 1, t: number): number {
  const u = 1 - t
  return u * u * u * a[axis] + 3 * u * u * t * b[axis] + 3 * u * t * t * c[axis] + t * t * t * d[axis]
}

/** Abscisse d'une rive à une hauteur donnée (la hauteur croît toujours le long de la courbe). */
function bankX(bank: Cubic, y: number): number {
  let low = 0
  let high = 1
  for (let i = 0; i < 20; i++) {
    const mid = (low + high) / 2
    if (cubicAt(bank, 1, mid) < y) low = mid
    else high = mid
  }
  return cubicAt(bank, 0, low)
}

export function isOnPath(x: number, y: number, w: number, h: number): boolean {
  if (y < h * 0.426) return false
  const [left, right] = pathBanks(w, h)
  return x >= bankX(left, y) && x <= bankX(right, y)
}

export function buildScene(widthPx: number, heightPx: number): KoniwaScene {
  const scale = Math.min(widthPx / REF_WIDTH, heightPx / REF_HEIGHT)
  const w = widthPx / scale
  const h = heightPx / scale
  const rng = createRng(SEED)
  const shapes: SceneShape[] = []
  const tufts: SceneTuft[] = []
  const pick = <T>(list: readonly T[]): T => list[Math.floor(rng() * list.length)]!

  const oval = (x: number, y: number, rx: number, ry: number, fill: SceneFill, side: SceneSide = null, rot = 0) => {
    shapes.push({ x, y, rx, ry, rot, fill, side })
  }

  const bush = (x: number, y: number, r: number, fill: SceneFill, side: SceneSide) => {
    oval(x, y + r * 0.13, r * 1.05, r, 'shade', side)
    oval(x, y, r, r, fill, side)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      oval(x + r * 0.68 * Math.cos(a), y + r * 0.68 * Math.sin(a), r * 0.41, r * 0.41, fill, side)
    }
    for (let i = 0; i < 6; i++) {
      const a = rng() * Math.PI * 2
      const d = rng() * r * 0.87
      const k = r * (0.035 + rng() * 0.05)
      oval(x + d * Math.cos(a), y + d * Math.sin(a), k, k, 'fleck', side)
    }
  }

  const flower = (x: number, y: number, r: number, petal: SceneFill, side: SceneSide) => {
    const phase = rng() * Math.PI * 2
    for (let i = 0; i < 5; i++) {
      const a = phase + i * Math.PI * 0.4
      oval(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.46, r * 0.46, petal, side)
    }
    oval(x, y, r * 0.3, r * 0.3, petal === 'petalGold' ? 'petalCream' : 'petalGold', side)
  }

  // Gravier du sentier, puis taches et touffes de la prairie.
  for (let i = 0; i < 180; i++) {
    const r = 1 + rng() * 5
    const x = w / 2 + rng() * 270 - 108
    const y = h * (0.52 + 0.5 * rng())
    const fill = rng() < 0.5 ? 'groundLight' : 'groundDark'
    if (isOnPath(x, y, w, h)) oval(x, y, r, r * 0.55, fill)
  }
  for (let i = 0; i < (260 * w) / REF_WIDTH; i++) {
    const x = rng() * w
    const y = rng() * h
    const r = 1 + rng() * 3
    const fill = pick(['groundLight', 'groundDark', 'groundLight'] as const)
    const length = 5 + rng() * 10
    const phase = rng() * Math.PI * 2
    if (isOnPath(x, y, w, h)) continue
    oval(x, y, r, r * 0.63, fill)
    if (i % 4 === 0) tufts.push({ x, y, length, phase })
  }

  // Les deux lisières.
  for (const side of ['left', 'right'] as const) {
    const at = (d: number) => (side === 'left' ? d : w - d)
    const turn = side === 'left' ? 1 : -1
    for (let j = 0; j < 9; j++) {
      bush(at(rng() * 32 - 24), h * (0.46 + j * 0.075), 32 + rng() * 35, pick(FOLIAGE), side)
    }
    for (const [d, ny, size] of LEAVES) {
      for (let j = -2; j <= 2; j++) {
        const angle = turn * (1.46 + j * 0.56)
        const length = size * (0.6 + rng() * 0.5)
        const x = at(d) + Math.sin(angle) * (length / 2)
        const y = h * ny - Math.cos(angle) * (length / 2)
        oval(x, y, length * 0.23, length * 0.54, pick(FOLIAGE), side, angle)
      }
    }
    for (const [d, ny, r] of BUSHES) bush(at(d), h * ny, r, d === 69 || d === 16 ? 'bushDeep' : 'bush', side)
    for (const [d, ny, r] of FLOWERS) {
      const wave = side === 'right' ? Math.sin(ny * 17) * 17 : 0
      flower(at(d + rng() * 14 - 7), h * ny + wave, r, PETALS[r % 3]!, side)
    }
  }

  // Petites fleurs semées dans l'herbe, hors du sentier.
  for (let i = 0; i < (22 * w) / REF_WIDTH; i++) {
    const x = rng() * w
    const y = h * (0.5 + 0.47 * rng())
    const r = 3 + rng() * 4
    const petal = pick(PETALS)
    if (!isOnPath(x, y, w, h)) flower(x, y, r, petal, null)
  }

  // Le buisson curieux : au centre sur téléphone comme dans le jeu, dans la marge sur grand écran.
  const wide = w > WIDE
  const eyesX = wide ? w - 46 : w * 0.36
  const eyesSide = wide ? 'right' : null
  bush(eyesX, h + 5, 75, 'bush', eyesSide)
  oval(eyesX, h - 12, 51, 39, 'bushDeep', eyesSide)
  flower(eyesX + (wide ? -34 : 33), h - 56, 15, 'petalCream', eyesSide)
  for (let j = 0; j < 4; j++) oval(eyesX - 52 + j * 35, h + 14, 31, 29 + (j % 2) * 4, 'foliage3', eyesSide)

  // L'herbe bouge sur le canvas animé, au-dessus du décor : aucune touffe ne doit pousser sur un buisson.
  const visibleTufts = tufts.filter(t => !isUnderFoliage(shapes, t.x, t.y) && !isUnderFoliage(shapes, t.x, t.y - t.length))

  return { scale, width: w, height: h, shapes, tufts: visibleTufts, eyes: { x: eyesX, y: h - 30 } }
}

/** Même teinte, sans opacité : un dégradé canvas vers `transparent` passerait par du gris. Attend #rrggbb[aa]. */
function faded(hex: string): string {
  return `${hex.slice(0, 7)}00`
}

/** Vrai si un point tombe sous le feuillage des lisières. */
function isUnderFoliage(shapes: readonly SceneShape[], x: number, y: number): boolean {
  return shapes.some((s) => {
    if (!s.side || s.fill === 'shade') return false
    const dx = x - s.x
    const dy = y - s.y
    const u = (dx * Math.cos(s.rot) + dy * Math.sin(s.rot)) / s.rx
    const v = (dy * Math.cos(s.rot) - dx * Math.sin(s.rot)) / s.ry
    return u * u + v * v < 1
  })
}

/** Peint le décor fixe. À n'appeler qu'au redimensionnement ou au changement de thème. */
export function paintBackdrop(ctx: CanvasRenderingContext2D, scene: KoniwaScene, dpr: number, p: ScenePalette): void {
  const { width: w, height: h } = scene
  const unit = scene.scale * dpr
  ctx.setTransform(unit, 0, 0, unit, 0, 0)

  const sky = ctx.createLinearGradient(0, 0, 0, h)
  p.sky.forEach((color, i) => sky.addColorStop(SKY_STOPS[i]!, color))
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, w, h)

  const [left, right] = pathBanks(w, h)
  const sand = ctx.createLinearGradient(0, h * 0.43, 0, h)
  sand.addColorStop(0, faded(p.path[0]))
  sand.addColorStop(0.38, p.path[0])
  sand.addColorStop(1, p.path[1])
  ctx.fillStyle = sand
  ctx.beginPath()
  ctx.moveTo(...left[0])
  ctx.bezierCurveTo(...left[1], ...left[2], ...left[3])
  ctx.lineTo(...right[3])
  ctx.bezierCurveTo(...right[2], ...right[1], ...right[0])
  ctx.closePath()
  ctx.fill()

  for (const s of scene.shapes) {
    ctx.fillStyle = p[s.fill]
    ctx.beginPath()
    ctx.ellipse(s.x, s.y, s.rx, s.ry, s.rot, 0, Math.PI * 2)
    ctx.fill()
  }
}

/** Position des six couleurs du dégradé ; le fond CSS de `html` utilise les mêmes. */
export const SKY_STOPS = [0, 0.26, 0.38, 0.55, 0.78, 1] as const

export interface SceneLife {
  time: number
  /** Intensité de la rafale [0..1] à une abscisse en pixels CSS. */
  gust: (x: number) => number
  /** Point regardé par le buisson curieux, en pixels CSS. */
  lookAt: { x: number, y: number } | null
  dark: boolean
}

/** Peint ce qui bouge : herbe au vent, rayons, pollen, éclats et regard du buisson. */
export function paintSceneLife(ctx: CanvasRenderingContext2D, scene: KoniwaScene, p: ScenePalette, life: SceneLife): void {
  const { width: w, height: h, scale } = scene
  const { time: t } = life
  ctx.save()
  ctx.scale(scale, scale)

  ctx.fillStyle = p.tuft
  for (const tuft of scene.tufts) {
    const bend = 0.16 * Math.sin(t * 1.6 + tuft.phase) + 0.75 * life.gust(tuft.x * scale)
    ctx.beginPath()
    for (let j = -1; j <= 1; j++) {
      const angle = bend + j * 0.63
      const half = (tuft.length * (j === 0 ? 1 : 0.8)) / 2
      const cx = tuft.x + Math.sin(angle) * half
      const cy = tuft.y - Math.cos(angle) * half
      ctx.moveTo(cx + Math.cos(angle), cy + Math.sin(angle))
      ctx.ellipse(cx, cy, 1, half, angle, 0, Math.PI * 2)
    }
    ctx.fill()
  }

  if (!life.dark) paintDaylight(ctx, w, h, t, p)
  paintEyes(ctx, scene, p, life)
  ctx.restore()
}

const RAY_WIDTHS = [15, 53, 8, 99] as const

function paintDaylight(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: ScenePalette): void {
  RAY_WIDTHS.forEach((rayWidth, i) => {
    ctx.save()
    ctx.translate(w * (0.42 + i * 0.18) + 12 * Math.sin(t * 0.4 + i), -50)
    ctx.rotate(0.44 + 0.025 * Math.sin(t * 0.45))
    const ray = ctx.createLinearGradient(0, 0, rayWidth, 0)
    ray.addColorStop(0, faded(p.ray))
    ray.addColorStop(0.5, p.ray)
    ray.addColorStop(1, faded(p.ray))
    ctx.fillStyle = ray
    ctx.fillRect(0, 0, rayWidth, h * 1.8)
    ctx.restore()
  })

  ctx.fillStyle = p.pollen
  for (let i = 0; i < 48; i++) {
    const x = ((i * 73) % w) + 10 * Math.sin(t * 0.62 + i)
    const y = h * (1 - ((i * 0.137 + (t * (6 + (i % 12))) / h) % 1))
    ctx.beginPath()
    ctx.arc(x, y, 1 + (i % 3) * 0.8, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.fillStyle = p.petalCream
  for (let i = 0; i < 15; i++) {
    const size = 0.5 + 2 * (0.5 + 0.5 * Math.sin(t * 2 + i)) ** 4
    const x = (i * 97) % w
    const y = (i * 61) % h
    ctx.beginPath()
    ctx.moveTo(x, y - 1.3 * size)
    ctx.quadraticCurveTo(x + 0.1 * size, y - 0.12 * size, x + 1.3 * size, y)
    ctx.quadraticCurveTo(x + 0.1 * size, y + 0.12 * size, x, y + 1.3 * size)
    ctx.quadraticCurveTo(x - 0.1 * size, y + 0.12 * size, x - 1.3 * size, y)
    ctx.quadraticCurveTo(x - 0.1 * size, y - 0.12 * size, x, y - 1.3 * size)
    ctx.fill()
  }
}

/** Ouverture des yeux [0.04..1] : un clignement bref toutes les cinq secondes environ. */
export function eyeOpenness(t: number): number {
  return 1 - 0.96 * Math.max(0, Math.cos(t * 1.27 + 2)) ** 64
}

function paintEyes(ctx: CanvasRenderingContext2D, scene: KoniwaScene, p: ScenePalette, life: SceneLife): void {
  const { eyes, scale } = scene
  let dx = 1 + 2 * Math.sin(life.time * 0.9)
  let dy = -2
  if (life.lookAt) {
    const angle = Math.atan2(life.lookAt.y / scale - eyes.y, life.lookAt.x / scale - eyes.x)
    dx = Math.cos(angle) * 3
    dy = Math.sin(angle) * 4.5
  }
  for (const offset of [-12, 12]) {
    ctx.save()
    ctx.translate(eyes.x + offset, eyes.y)
    ctx.scale(1, eyeOpenness(life.time))
    ctx.fillStyle = p.eye
    ctx.beginPath()
    ctx.ellipse(0, 0, 8, 10, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = p.pupil
    ctx.beginPath()
    ctx.arc(dx, dy, 4.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
}
