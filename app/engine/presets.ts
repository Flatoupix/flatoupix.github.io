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
          { species: mite, count: n(6) },
          { species: builder, count: n(2), factions: [1, 2] },
        ],
        resources: n(5),
        interval: 4,
      },
      limits: { maxEntities: n(16), maxParticles: 40, maxResources: 8, maxStructures: n(4) },
      features: { combat: false, reproduction: false, building: true },
    }
  }

  if (mode === 'lab') {
    return {
      director: {
        targets: [
          { species: scout, count: 4 },
          { species: mite, count: 16 },
          { species: builder, count: 5, factions: [1, 2] },
          { species: drone, count: 8, factions: [1, 2], rareChance: 0.03 },
        ],
        resources: 14,
        interval: 2,
      },
      limits: { maxEntities: 90, maxParticles: 260, maxResources: 30, maxStructures: 16 },
      features: { combat: true, reproduction: true, building: true },
    }
  }

  return {
    director: {
      targets: [
        { species: scout, count: n(3) },
        { species: mite, count: n(10) },
        { species: builder, count: n(3), factions: [1, 2] },
        { species: drone, count: n(4), factions: [1, 2], rareChance: 0.015 },
      ],
      resources: n(8),
      interval: 3,
    },
    limits: { maxEntities: n(32), maxParticles: n(120), maxResources: n(12), maxStructures: n(8) },
    features: { combat: true, reproduction: true, building: true },
  }
}
