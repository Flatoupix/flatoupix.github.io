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
 * Catalogue des espèces du jardin. Une espèce = une forme + des paramètres
 * physiques + une liste ordonnée de comportements.
 * Les identifiants internes restent stables pour le moteur de simulation.
 */

/** Scarabée bleu rond, curieux, se balade dans les marges. */
export const scout: SpeciesDef = {
  id: 'scout',
  label: 'Scarabée bleu',
  shape: 'scout',
  radius: 5,
  maxSpeed: 30,
  maxForce: 56,
  metabolism: 0.004,
  curiosity: 1,
  behaviors: [sleepAtNight(), wander(1), pointerReaction(160, 1.1), avoidObstacles(), stayInBounds()],
}

/** Petites abeilles butineuses en essaim, un peu timides. */
export const mite: SpeciesDef = {
  id: 'mite',
  label: 'Abeille',
  shape: 'mite',
  radius: 3,
  maxSpeed: 42,
  maxForce: 88,
  metabolism: 0.012,
  curiosity: -1,
  behaviors: [
    sleepAtNight(),
    wander(0.6, 3),
    flock(),
    forage(120),
    pointerReaction(110, 1.5),
    reproduce(),
    avoidObstacles(),
    stayInBounds(),
  ],
}

/** Scarabée biscornu : collecte les graines et fait pousser les buissons fleuris. */
export const builder: SpeciesDef = {
  id: 'builder',
  label: 'Scarabée biscornu',
  shape: 'builder',
  radius: 4.5,
  maxSpeed: 24,
  maxForce: 48,
  metabolism: 0.006,
  curiosity: 0.3,
  behaviors: [sleepAtNight(), wander(0.7), forage(220), pointerReaction(120, 0.6), avoidObstacles(), stayInBounds()],
}

/** Papillons (faction 1) et scarabées rouges (faction 2) vifs et mobiles. */
export const drone: SpeciesDef = {
  id: 'drone',
  label: 'Papillon',
  shape: 'drone',
  radius: 4.5,
  maxSpeed: 46,
  maxForce: 78,
  metabolism: 0.005,
  curiosity: -0.4,
  behaviors: [sleepAtNight(), wander(0.8), skirmish(), pointerReaction(100, 0.8), avoidObstacles(), stayInBounds()],
}

/** Hérisson discret (easter egg) : traverse tranquillement le jardin. */
export const queen: SpeciesDef = {
  id: 'queen',
  label: 'Hérisson',
  shape: 'queen',
  radius: 8,
  maxSpeed: 22,
  maxForce: 34,
  metabolism: 0,
  curiosity: 0.4,
  behaviors: [wander(0.5), pointerReaction(200, 0.5), avoidObstacles(18), stayInBounds(40)],
}

export const species = { scout, mite, builder, drone, queen } as const
export type SpeciesId = keyof typeof species
