import type { Rect, Vec2 } from './types'

export const vec = (x = 0, y = 0): Vec2 => ({ x, y })

export function clamp(value: number, min: number, max: number): number {
  return value < min ? min : value > max ? max : value
}

export function length(x: number, y: number): number {
  return Math.sqrt(x * x + y * y)
}

export function distSq(a: Vec2, b: Vec2): number {
  const dx = a.x - b.x
  const dy = a.y - b.y
  return dx * dx + dy * dy
}

/** Limite la norme d'un vecteur, en place. */
export function limit(v: Vec2, max: number): Vec2 {
  const l2 = v.x * v.x + v.y * v.y
  if (l2 > max * max) {
    const l = Math.sqrt(l2)
    v.x = (v.x / l) * max
    v.y = (v.y / l) * max
  }
  return v
}

export function pointInRect(p: Vec2, r: Rect, padding = 0): boolean {
  return (
    p.x >= r.x - padding
    && p.x <= r.x + r.w + padding
    && p.y >= r.y - padding
    && p.y <= r.y + r.h + padding
  )
}

/**
 * Générateur pseudo-aléatoire déterministe (mulberry32).
 * Indispensable pour rejouer une simulation dans les tests.
 */
export function createRng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
