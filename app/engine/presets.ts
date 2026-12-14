import type { DirectorOptions } from './core/director'
import type { WorldFeatures, WorldLimits } from './core/types'
import { builder, drone, mite, scout } from './species'

export type EcosystemMode = 'alive' | 'calm' | 'lab'

export interface EcosystemPreset {
  director: DirectorOptions
  limits: WorldLimits
  features: Omit<WorldFeatures, 'night'>
}

/**
 * Densité adaptée à la surface : un écran de téléphone accueille
 * moins d'entités qu'un grand écran de bureau.
 */
export function densityFor(width: number, height: number): number {
  const area = width * height
  if (area < 450_000) return 0.5
  if (area < 1_200_000) return 0.8
  return 1
}

export function createPreset(mode: EcosystemMode, width: number, height: number): EcosystemPreset {
  const k = densityFor(width, height)
  const n = (base: number) => Math.max(1, Math.round(base * k))

  if (mode === 'calm') {
    return {
      director: {
        targets: [
          { species: scout, count: n(2) },
          { species: mite, count: n(2) },
          { species: drone, count: n(1), factions: [1] },
        ],
        resources: n(3),
        interval: 4,
      },
      limits: { maxEntities: n(10), maxParticles: 32, maxResources: 6, maxStructures: n(3) },
      features: { combat: false, reproduction: false, building: true },
    }
  }

  if (mode === 'lab') {
    return {
      director: {
        targets: [
          { species: scout, count: 4 },
          { species: mite, count: 10 },
          { species: builder, count: 4, factions: [1, 2] },
          { species: drone, count: 6, factions: [1, 2], rareChance: 0.03 },
        ],
        resources: 12,
        interval: 2,
      },
      limits: { maxEntities: 64, maxParticles: 180, maxResources: 24, maxStructures: 10 },
      features: { combat: true, reproduction: true, building: true },
    }
  }

  // Marges des pages : discret et serein (quelques insectes et fleurs en bordure).
  return {
    director: {
      targets: [
        { species: scout, count: n(2) },
        { species: mite, count: n(3) },
        { species: builder, count: n(1), factions: [1, 2] },
        { species: drone, count: n(2), factions: [1, 2], rareChance: 0.02 },
      ],
      resources: n(5),
      interval: 3.5,
    },
    limits: { maxEntities: n(14), maxParticles: n(60), maxResources: n(8), maxStructures: n(4) },
    features: { combat: false, reproduction: true, building: true },
  }
}
