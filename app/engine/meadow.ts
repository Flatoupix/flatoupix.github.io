import { clamp, createRng } from './core/math'
import type { World } from './core/world'

/**
 * Rafale de vent : un front qui balaie l'écran de gauche à droite toutes les `period` secondes.
 * Renvoie l'intensité [0..1] ressentie à l'abscisse x.
 */
export function gustAt(x: number, width: number, time: number, period = 9): number {
  const d = (x - gustFront(width, time, period)) / gustBand(width)
  return Math.exp(-d * d)
}

/** Abscisse du front de rafale : il part hors champ à gauche et ressort à droite. */
export function gustFront(width: number, time: number, period = 9): number {
  const band = gustBand(width)
  const travel = width + band * 4
  return ((time % period) / period) * travel - band * 2
}

function gustBand(width: number): number {
  return Math.max(160, width * 0.22)
}

/** Les premières lueurs longent les deux lisières, même sur écran étroit. */
export function glowFrame(seed: number, world: Pick<World, 'width' | 'height' | 'time' | 'obstacles'>, dark: boolean, reducedMotion = false) {
  const lights = []
  if (!dark) return []
  const { width, height, obstacles } = world
  const t = reducedMotion ? 0 : world.time
  const rng = createRng(seed)
  const count = clamp(Math.round(width * height / 20000), 16, 64)
  for (let i = 0; i < count; i++) {
    const ground = i % 3 === 2
    const edge = i < 6
    const phase = rng() * 2 * Math.PI
    const beat = phase + t * (ground ? 0.55 : 1.15 + rng() * 0.65)
    const drift = edge ? 3 : 18
    const x = (edge ? (i % 2 ? width - 13 : 13) : rng() * width)
      + (ground ? 0 : drift * (Math.sin(t * 0.46 + phase) + 0.3 * Math.cos(t + phase)))
    const y = (edge ? (0.22 + i * 0.14) * height : rng() * height)
      + (ground ? 0 : 11 * Math.cos(t * 0.63 + phase) + 4 * Math.sin(t * 1.1 + phase))
    const radius = ground ? 14 : 26
    let clearance = Math.min(x, width - x, y, height - y)
    for (const r of obstacles) {
      clearance = Math.min(clearance, Math.max(r.x - x, x - r.x - r.w, r.y - y, y - r.y - r.h))
    }
    if (clearance <= 3) continue
    const pulse = ground ? 0.62 + 0.24 * Math.sin(beat) : 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(beat)) ** 2
    lights.push({ x, y, ground, phase, radius, intensity: pulse * Math.min(1, (clearance - 3) / 6) })
  }
  return lights
}
