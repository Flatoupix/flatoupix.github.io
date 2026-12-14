import type { Entity, Particle, Resource, Structure } from '../core/types'
import type { World } from '../core/world'
import type { Palette } from './palette'

/**
 * Rendu Canvas 2D minimaliste : des glyphes de quelques pixels,
 * dessinés en traits fins, pour rester discrets derrière le contenu.
 */
export class Canvas2DRenderer {
  constructor(
    private readonly ctx: CanvasRenderingContext2D,
    public palette: Palette,
  ) {}

  render(world: World, dpr: number): void {
    const { ctx } = this
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, world.width, world.height)
    ctx.lineWidth = 1
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (const s of world.structures) this.structure(s)
    for (const r of world.resources) this.resource(r)
    for (const e of world.entities) this.entity(e)
    for (const p of world.particles) this.particle(p)
  }

  private factionColor(faction: number): string {
    if (faction === 1) return this.palette.factionA
    if (faction === 2) return this.palette.factionB
    return this.palette.ink
  }

  private structure(s: Structure): void {
    const { ctx } = this
    const color = this.factionColor(s.faction)
    ctx.strokeStyle = color
    ctx.globalAlpha = 0.55
    // Petite tour : un étage par niveau.
    for (let i = 0; i < s.level; i++) {
      const w = 9 - i
      ctx.strokeRect(s.pos.x - w / 2, s.pos.y - 4 - i * 4, w, 4)
    }
    ctx.beginPath()
    ctx.moveTo(s.pos.x, s.pos.y - 4 - s.level * 4)
    ctx.lineTo(s.pos.x, s.pos.y - 9 - s.level * 4)
    ctx.lineTo(s.pos.x + 4, s.pos.y - 8 - s.level * 4)
    ctx.stroke()
    ctx.globalAlpha = 1
  }

  private resource(r: Resource): void {
    const { ctx } = this
    ctx.fillStyle = this.palette.accent
    ctx.globalAlpha = 0.35 + r.amount * 0.15
    ctx.beginPath()
    ctx.moveTo(r.pos.x, r.pos.y - 3)
    ctx.lineTo(r.pos.x + 3, r.pos.y)
    ctx.lineTo(r.pos.x, r.pos.y + 3)
    ctx.lineTo(r.pos.x - 3, r.pos.y)
    ctx.closePath()
    ctx.fill()
    ctx.globalAlpha = 1
  }

  private entity(e: Entity): void {
    const { ctx } = this
    const angle = Math.atan2(e.vel.y, e.vel.x)
    const color = e.rare ? this.palette.rare : this.factionColor(e.faction)
    ctx.save()
    ctx.translate(e.pos.x, e.pos.y)
    ctx.strokeStyle = color
    ctx.fillStyle = color
    ctx.globalAlpha = e.mode === 'sleep' ? 0.45 : 0.9
    switch (e.species.shape) {
      case 'scout': {
        // Petit robot en pixels, toujours lisible quelle que soit sa direction.
        const side = e.vel.x < 0 ? -1 : 1
        const stride = e.mode === 'sleep' ? 0 : Math.round(Math.sin(e.age * 14))
        ctx.fillRect(-6, -4, 12, 8)
        ctx.fillRect(-4, 4, 3, 2 + stride)
        ctx.fillRect(1, 4, 3, 2 - stride)
        ctx.fillRect(-1, -7, 2, 3)
        ctx.fillStyle = this.palette.signal
        ctx.fillRect(-1.5, -9, 3, 3)
        ctx.fillRect(-7, -2, 1, 4)
        ctx.fillRect(6, -2, 1, 4)
        ctx.fillStyle = this.palette.paper
        ctx.fillRect(-3 + side, -2, 2, 4)
        ctx.fillRect(1 + side, -2, 2, 4)
        break
      }
      case 'mite': {
        ctx.rotate(angle)
        ctx.fillStyle = e.rare ? this.palette.rare : this.palette.accent
        ctx.beginPath()
        ctx.roundRect(-3, -1.6, 6, 3.2, 1.6)
        ctx.fill()
        ctx.fillStyle = this.palette.paper
        ctx.fillRect(.3, -.65, 1.3, 1.3)
        break
      }
      case 'builder': {
        ctx.rotate(angle)
        ctx.strokeRect(-3, -3, 6, 6)
        if (e.carrying) ctx.fillRect(-1, -1, 2, 2)
        break
      }
      case 'drone': {
        ctx.rotate(angle)
        ctx.beginPath()
        ctx.moveTo(5, 0)
        ctx.lineTo(-3.5, -3)
        ctx.lineTo(-1.5, 0)
        ctx.lineTo(-3.5, 3)
        ctx.closePath()
        ctx.stroke()
        break
      }
      case 'queen': {
        ctx.beginPath()
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + e.age * 0.4
          ctx.lineTo(Math.cos(a) * 7, Math.sin(a) * 7)
        }
        ctx.closePath()
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(0, 0, 2, 0, Math.PI * 2)
        ctx.fill()
        break
      }
    }
    if (e.rare) {
      ctx.globalAlpha = 0.4 + Math.sin(e.age * 4) * 0.2
      ctx.beginPath()
      ctx.arc(0, 0, 9, 0, Math.PI * 2)
      ctx.stroke()
    }
    ctx.restore()
  }

  private particle(p: Particle): void {
    const { ctx } = this
    const t = Math.max(0, p.life / p.maxLife)
    ctx.globalAlpha = t
    if (p.kind === 'shot') {
      ctx.strokeStyle = this.factionColor(p.faction)
      ctx.beginPath()
      ctx.moveTo(p.pos.x, p.pos.y)
      ctx.lineTo(p.pos.x - p.vel.x * 0.02, p.pos.y - p.vel.y * 0.02)
      ctx.stroke()
    }
    else if (p.kind === 'sleep') {
      ctx.fillStyle = this.palette.muted
      ctx.font = '8px ui-monospace, monospace'
      ctx.fillText('z', p.pos.x, p.pos.y)
    }
    else {
      ctx.fillStyle = p.kind === 'spark' ? this.factionColor(p.faction) : this.palette.muted
      ctx.fillRect(p.pos.x - 0.75, p.pos.y - 0.75, 1.5, 1.5)
    }
    ctx.globalAlpha = 1
  }
}
