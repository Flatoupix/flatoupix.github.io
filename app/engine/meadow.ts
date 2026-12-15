import { clamp, createRng } from './core/math'
import type { World } from './core/world'
import type { BushKind, FlowerClusterKind } from './render/garden-shapes'

export type MeadowSpotKind = 'tuft' | 'flower' | 'bush'

export interface MeadowSpot {
  kind: MeadowSpotKind
  /** Coordonnées normalisées [0..1] : la prairie suit le redimensionnement sans se réorganiser. */
  nx: number
  ny: number
  variant: 0 | 1 | 2
  bush: BushKind
  /** Grappe de fleurs posée sur un buisson (absente pour un buisson nu). */
  flowers: FlowerClusterKind | null
  scale: number
  /** Décalage individuel dans le balancement et les rafales. */
  phase: number
}

const BUSH_KINDS: readonly BushKind[] = ['round', 'spread', 'star']
const CLUSTER_KINDS: readonly FlowerClusterKind[] = ['yellow', 'coral', 'mauve', 'cream']

/** Nombre de cases du semis selon la taille de l'écran : environ une plante pour 150 × 130 px. */
export function meadowGrid(width: number, height: number): { columns: number, rows: number } {
  return {
    columns: clamp(Math.round(width / 150), 3, 14),
    rows: clamp(Math.round(height / 130), 4, 12),
  }
}

/**
 * Sème une prairie plein écran avec une graine stable : une plante par case d'une grille
 * légèrement décalée, plus quelques touffes d'appoint. Touffes, fleurs et buissons couvrent
 * ainsi toute la largeur, sans paquets ni vides.
 */
export function generateMeadow(seed: number, columns: number, rows: number): MeadowSpot[] {
  const rng = createRng(seed)
  const spots: MeadowSpot[] = []
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      // Chaque colonne reçoit au moins un buisson et une fleur, sur deux rangs distincts.
      const bushRow = (col * 3 + 1) % rows
      const flowerRow = (bushRow + 1 + ((col * 2) % (rows - 1))) % rows
      const forced = row === bushRow ? 'bush' : row === flowerRow ? 'flower' : null
      const roll = rng()
      const kind: MeadowSpotKind = forced ?? (roll < 0.55 ? 'tuft' : roll < 0.82 ? 'flower' : 'bush')
      const flowered = rng() < 0.7
      // Les colonnes du bord poussent leurs plantes vers l'extérieur : la prairie touche les deux côtés.
      const jitter = col === 0 ? 0.05 + rng() * 0.3 : col === columns - 1 ? 0.65 + rng() * 0.3 : 0.18 + rng() * 0.64
      spots.push({
        kind,
        nx: clamp((col + jitter) / columns, 0.01, 0.99),
        ny: clamp((row + 0.18 + rng() * 0.64) / rows, 0.01, 0.99),
        variant: Math.floor(rng() * 3) as 0 | 1 | 2,
        bush: BUSH_KINDS[Math.floor(rng() * BUSH_KINDS.length)]!,
        flowers: flowered ? CLUSTER_KINDS[Math.floor(rng() * CLUSTER_KINDS.length)]! : null,
        scale: 0.8 + rng() * 0.4,
        phase: rng() * Math.PI * 2,
      })
    }
  }
  // Touffes d'appoint entre les cases, pour un gazon plus dense.
  const extra = Math.round(columns * rows * 0.5)
  for (let i = 0; i < extra; i++) {
    spots.push({
      kind: 'tuft',
      nx: 0.01 + rng() * 0.98,
      ny: 0.01 + rng() * 0.98,
      variant: Math.floor(rng() * 3) as 0 | 1 | 2,
      bush: 'round',
      flowers: null,
      scale: 0.65 + rng() * 0.3,
      phase: rng() * Math.PI * 2,
    })
  }
  // Ordre de peinture : herbe et fleurs au sol d'abord, buissons par-dessus, du haut vers le bas.
  const layer = (s: MeadowSpot) => (s.kind === 'bush' ? 1 : 0)
  return spots.sort((a, b) => layer(a) - layer(b) || a.ny - b.ny)
}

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
