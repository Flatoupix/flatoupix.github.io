import type { Entity, Vec2 } from '../core/types'

/** Ajoute une force qui oriente l'entité vers une cible, à vitesse maximale. */
export function seek(e: Entity, target: Vec2, weight = 1, arrive = 0): void {
  const dx = target.x - e.pos.x
  const dy = target.y - e.pos.y
  const d = Math.sqrt(dx * dx + dy * dy)
  if (d < 0.0001) return
  let speed = e.species.maxSpeed
  if (arrive > 0 && d < arrive) speed *= d / arrive
  e.acc.x += ((dx / d) * speed - e.vel.x) * weight
  e.acc.y += ((dy / d) * speed - e.vel.y) * weight
}

export function flee(e: Entity, from: Vec2, weight = 1): void {
  const dx = e.pos.x - from.x
  const dy = e.pos.y - from.y
  const d = Math.sqrt(dx * dx + dy * dy) || 1
  e.acc.x += ((dx / d) * e.species.maxSpeed - e.vel.x) * weight
  e.acc.y += ((dy / d) * e.species.maxSpeed - e.vel.y) * weight
}
