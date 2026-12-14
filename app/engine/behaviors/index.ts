import { pointInRect, vec } from '../core/math'
import type { Behavior, Entity, WorldApi } from '../core/types'
import { flee, seek } from './steering'

/**
 * Bibliothèque de comportements composables.
 * Chaque fabrique retourne un objet sans état global : l'état propre
 * à une entité est stocké sur l'entité elle-même.
 */

export function wander(weight = 1, jitter = 2.2): Behavior {
  return {
    id: 'wander',
    update(e, w, dt) {
      if (e.mode === 'sleep') return
      e.heading += (w.random() - 0.5) * jitter * dt * 6
      // Une entité occupée à une tâche flâne beaucoup moins.
      const focus = e.mode === 'forage' || e.mode === 'return' || e.mode === 'fight' ? 0.2 : 1
      e.acc.x += Math.cos(e.heading) * e.species.maxForce * 0.5 * weight * focus
      e.acc.y += Math.sin(e.heading) * e.species.maxForce * 0.5 * weight * focus
    },
  }
}

/** Ramène doucement les entités dans les limites du monde. */
export function stayInBounds(margin = 24, weight = 2): Behavior {
  return {
    id: 'stay-in-bounds',
    update(e, w) {
      const f = e.species.maxForce * weight
      if (e.pos.x < margin) e.acc.x += f
      else if (e.pos.x > w.width - margin) e.acc.x -= f
      if (e.pos.y < margin) e.acc.y += f
      else if (e.pos.y > w.height - margin) e.acc.y -= f
    },
  }
}

/**
 * Contourne les zones de contenu (composants du site).
 * Les entités longent les blocs au lieu de les traverser.
 */
export function avoidObstacles(padding = 14, weight = 3): Behavior {
  return {
    id: 'avoid-obstacles',
    update(e, w) {
      for (const r of w.obstacles) {
        if (!pointInRect(e.pos, r, padding)) continue
        const left = e.pos.x - (r.x - padding)
        const right = r.x + r.w + padding - e.pos.x
        const top = e.pos.y - (r.y - padding)
        const bottom = r.y + r.h + padding - e.pos.y
        const min = Math.min(left, right, top, bottom)
        const f = e.species.maxForce * weight
        if (min === left) e.acc.x -= f
        else if (min === right) e.acc.x += f
        else if (min === top) e.acc.y -= f
        else e.acc.y += f
        // Tangente : longer le bord plutôt que de rebondir.
        if (min === left || min === right) e.acc.y += Math.sign(e.vel.y || 1) * f * 0.4
        else e.acc.x += Math.sign(e.vel.x || 1) * f * 0.4
      }
    },
  }
}

/** Réaction au curseur selon la curiosité de l'espèce. */
export function pointerReaction(radius = 140, weight = 1.2): Behavior {
  return {
    id: 'pointer',
    update(e, w) {
      if (!w.pointer.active || e.mode === 'sleep') return
      const dx = w.pointer.x - e.pos.x
      const dy = w.pointer.y - e.pos.y
      const d2 = dx * dx + dy * dy
      if (d2 > radius * radius) return
      if (e.species.curiosity > 0) {
        // S'approche sans se coller au curseur.
        if (d2 > 28 * 28) seek(e, w.pointer, weight * e.species.curiosity, 60)
      }
      else if (e.species.curiosity < 0) {
        e.mode = 'flee'
        flee(e, w.pointer, weight * -e.species.curiosity)
      }
    },
  }
}

const flockScratch: Entity[] = []

/** Séparation, alignement et cohésion entre membres de la même espèce. */
export function flock(radius = 46, separation = 1.6, alignment = 0.6, cohesion = 0.4): Behavior {
  return {
    id: 'flock',
    update(e, w) {
      if (e.mode === 'sleep') return
      const near = w.neighbors(e.pos, radius, flockScratch)
      let n = 0
      let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0
      for (const o of near) {
        if (o === e || o.species !== e.species) continue
        const dx = e.pos.x - o.pos.x
        const dy = e.pos.y - o.pos.y
        const d2 = dx * dx + dy * dy || 0.01
        sx += dx / d2
        sy += dy / d2
        ax += o.vel.x
        ay += o.vel.y
        cx += o.pos.x
        cy += o.pos.y
        n++
      }
      if (n === 0) return
      const f = e.species.maxForce
      e.acc.x += sx * f * separation * 8
      e.acc.y += sy * f * separation * 8
      e.acc.x += (ax / n - e.vel.x) * alignment
      e.acc.y += (ay / n - e.vel.y) * alignment
      seek(e, vec(cx / n, cy / n), cohesion * 0.2)
    },
  }
}

/** Collecte des ressources puis les rapporte à une structure (ou en construit une). */
export function forage(sense = 160): Behavior {
  return {
    id: 'forage',
    update(e, w) {
      if (e.mode === 'sleep' || e.mode === 'fight') return
      if (e.carrying === 0) {
        const r = w.nearestResource(e.pos, sense)
        if (!r) {
          e.mode = 'idle'
          return
        }
        e.mode = 'forage'
        seek(e, r.pos, 1.4, 30)
        const dx = r.pos.x - e.pos.x
        const dy = r.pos.y - e.pos.y
        if (dx * dx + dy * dy < 196 && w.takeResource(r)) {
          e.carrying = 1
          e.energy = Math.min(1, e.energy + 0.35)
        }
        return
      }
      e.mode = 'return'
      const home = w.nearestStructure(e.pos, e.faction)
      const homeD2 = home ? (home.pos.x - e.pos.x) ** 2 + (home.pos.y - e.pos.y) ** 2 : Infinity
      if (home && homeD2 < 260 * 260) {
        seek(e, home.pos, 1.2, 40)
        if (homeD2 < 324) {
          w.upgrade(home)
          e.carrying = 0
        }
        return
      }
      // Pas de base à portée : fonder une nouvelle structure ici, si l'endroit s'y prête.
      if (w.build(e.pos, e.faction)) e.carrying = 0
    },
  }
}

const enemyScratch: Entity[] = []

/** Escarmouches miniatures : tirs entre factions différentes. */
export function skirmish(range = 120, reload = 1.6, shotSpeed = 220): Behavior {
  return {
    id: 'skirmish',
    update(e, w) {
      if (!w.features.combat || e.mode === 'sleep') return
      const near = w.neighbors(e.pos, range, enemyScratch)
      let target: Entity | null = null
      let best = Infinity
      for (const o of near) {
        if (!o.alive || o.faction === e.faction || o.faction === 0) continue
        const d = (o.pos.x - e.pos.x) ** 2 + (o.pos.y - e.pos.y) ** 2
        if (d < best) {
          best = d
          target = o
        }
      }
      if (!target) {
        if (e.mode === 'fight') e.mode = 'idle'
        return
      }
      e.mode = 'fight'
      // Garder ses distances : tourner autour de la cible.
      const d = Math.sqrt(best) || 1
      if (d < range * 0.5) flee(e, target.pos, 0.6)
      else seek(e, target.pos, 0.4)
      if (e.cooldown <= 0) {
        const ux = (target.pos.x - e.pos.x) / d
        const uy = (target.pos.y - e.pos.y) / d
        w.emit('shot', e.pos, vec(ux * shotSpeed, uy * shotSpeed), range / shotSpeed, e.faction, e.id)
        w.notify({ type: 'shot', from: e })
        e.cooldown = reload * (0.7 + w.random() * 0.6)
      }
    },
  }
}

/** Division lorsque l'entité a assez d'énergie et que la population le permet. */
export function reproduce(threshold = 0.92, rate = 0.08): Behavior {
  return {
    id: 'reproduce',
    update(e, w, dt) {
      if (!w.features.reproduction || e.energy < threshold || e.rare) return
      if (w.entities.length >= w.limits.maxEntities * 0.85) return
      if (w.random() > rate * dt) return
      e.energy *= 0.5
      w.spawn(e.species, { x: e.pos.x + 6, y: e.pos.y + 6 }, { faction: e.faction, energy: e.energy })
    },
  }
}

/** La nuit, les entités ralentissent et dorment. */
export function sleepAtNight(): Behavior {
  return {
    id: 'sleep',
    update(e, w: WorldApi, dt) {
      if (!w.features.night) {
        if (e.mode === 'sleep') e.mode = 'idle'
        return
      }
      e.mode = 'sleep'
      e.vel.x *= 0.9
      e.vel.y *= 0.9
      if (w.random() < 0.15 * dt) w.emit('sleep', { x: e.pos.x + 4, y: e.pos.y - 6 }, { x: 4, y: -10 }, 1.6)
    },
  }
}
