import type { Vec2 } from './types'

/**
 * Grille de hachage spatial : réduit la recherche de voisins
 * de O(n²) à un coût proche de O(n) pour des entités réparties.
 */
export class SpatialHash<T extends { pos: Vec2 }> {
  private readonly cells = new Map<number, T[]>()

  constructor(private readonly cellSize: number) {}

  private key(cx: number, cy: number): number {
    // Combine deux entiers signés en une clé numérique unique pour des mondes < 65 536 cellules de côté.
    return ((cx + 32768) << 16) | ((cy + 32768) & 0xffff)
  }

  clear(): void {
    for (const bucket of this.cells.values()) bucket.length = 0
  }

  insert(item: T): void {
    const k = this.key(Math.floor(item.pos.x / this.cellSize), Math.floor(item.pos.y / this.cellSize))
    let bucket = this.cells.get(k)
    if (!bucket) {
      bucket = []
      this.cells.set(k, bucket)
    }
    bucket.push(item)
  }

  query(pos: Vec2, radius: number, out: T[] = []): T[] {
    out.length = 0
    const r2 = radius * radius
    const minX = Math.floor((pos.x - radius) / this.cellSize)
    const maxX = Math.floor((pos.x + radius) / this.cellSize)
    const minY = Math.floor((pos.y - radius) / this.cellSize)
    const maxY = Math.floor((pos.y + radius) / this.cellSize)
    for (let cx = minX; cx <= maxX; cx++) {
      for (let cy = minY; cy <= maxY; cy++) {
        const bucket = this.cells.get(this.key(cx, cy))
        if (!bucket) continue
        for (const item of bucket) {
          const dx = item.pos.x - pos.x
          const dy = item.pos.y - pos.y
          if (dx * dx + dy * dy <= r2) out.push(item)
        }
      }
    }
    return out
  }
}
