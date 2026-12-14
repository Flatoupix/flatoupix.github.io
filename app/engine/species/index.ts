import {
  avoidObstacles,
  flock,
  forage,
  pointerReaction,
  reproduce,
  skirmish,
  sleepAtNight,
  stayInBounds,
  wander,
} from '../behaviors'
import type { SpeciesDef } from '../core/types'

/**
 * Catalogue des espèces. Une espèce = une forme + des paramètres
 * physiques + une liste ordonnée de comportements.
 * Ajouter une espèce ne demande aucune modification du moteur.
 */

/** Petits robots explorateurs, curieux du curseur. */
export const scout: SpeciesDef = {
  id: 'scout',
  label: 'Explorateur',
  shape: 'scout',
  radius: 4,
  maxSpeed: 34,
  maxForce: 60,
  metabolism: 0.004,
  curiosity: 1,
  behaviors: [sleepAtNight(), wander(1), pointerReaction(160, 1.2), avoidObstacles(), stayInBounds()],
}

/** Créatures microscopiques, en essaim, timides. */
export const mite: SpeciesDef = {
  id: 'mite',
  label: 'Bactérie',
  shape: 'mite',
  radius: 2,
  maxSpeed: 42,
  maxForce: 90,
  metabolism: 0.012,
  curiosity: -1,
  behaviors: [
    sleepAtNight(),
    wander(0.6, 3),
    flock(),
    forage(120),
    pointerReaction(110, 1.6),
    reproduce(),
    avoidObstacles(),
    stayInBounds(),
  ],
}

/** Bâtisseurs : collectent et construisent de petites structures. */
export const builder: SpeciesDef = {
  id: 'builder',
  label: 'Bâtisseur',
  shape: 'builder',
  radius: 3.5,
  maxSpeed: 26,
  maxForce: 50,
  metabolism: 0.006,
  curiosity: 0.3,
  behaviors: [sleepAtNight(), wander(0.7), forage(220), pointerReaction(120, 0.6), avoidObstacles(), stayInBounds()],
}

/** Drones de deux factions qui s'affrontent en escarmouches miniatures. */
export const drone: SpeciesDef = {
  id: 'drone',
  label: 'Drone',
  shape: 'drone',
  radius: 3.5,
  maxSpeed: 48,
  maxForce: 80,
  metabolism: 0.005,
  curiosity: -0.4,
  behaviors: [sleepAtNight(), wander(0.8), skirmish(), pointerReaction(100, 0.8), avoidObstacles(), stayInBounds()],
}

/** Espèce secrète (easter egg) : grande, lente, attire les bâtisseurs. */
export const queen: SpeciesDef = {
  id: 'queen',
  label: 'Reine',
  shape: 'queen',
  radius: 7,
  maxSpeed: 16,
  maxForce: 30,
  metabolism: 0,
  curiosity: 0.6,
  behaviors: [wander(0.5), pointerReaction(200, 0.5), avoidObstacles(18), stayInBounds(40)],
}

export const species = { scout, mite, builder, drone, queen } as const
export type SpeciesId = keyof typeof species
