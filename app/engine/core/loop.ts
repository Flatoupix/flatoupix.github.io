export interface LoopOptions {
  /** Pas de simulation fixe, en secondes. */
  step?: number
  /** Nombre maximal de pas rattrapés par image (évite la spirale de la mort). */
  maxSubSteps?: number
  /** Limite d'images par seconde pour économiser le CPU. */
  maxFps?: number
  requestFrame?: (cb: (time: number) => void) => number
  cancelFrame?: (id: number) => void
}

/**
 * Boucle à pas fixe : la simulation reste déterministe quel que soit
 * le taux de rafraîchissement, et le rendu peut être plafonné.
 */
export class FixedLoop {
  private readonly step: number
  private readonly maxSubSteps: number
  private readonly minFrameMs: number
  private readonly requestFrame: (cb: (time: number) => void) => number
  private readonly cancelFrame: (id: number) => void
  private frameId: number | null = null
  private last = -1
  private lastRender = -Infinity
  private accumulator = 0
  speed = 1

  constructor(
    private readonly update: (dt: number) => void,
    private readonly render: () => void,
    options: LoopOptions = {},
  ) {
    this.step = options.step ?? 1 / 30
    this.maxSubSteps = options.maxSubSteps ?? 4
    this.minFrameMs = options.maxFps ? 1000 / options.maxFps - 1 : 0
    this.requestFrame = options.requestFrame ?? (cb => requestAnimationFrame(cb))
    this.cancelFrame = options.cancelFrame ?? (id => cancelAnimationFrame(id))
  }

  get running(): boolean {
    return this.frameId !== null
  }

  start(): void {
    if (this.running) return
    this.last = -1
    this.frameId = this.requestFrame(this.tick)
  }

  stop(): void {
    if (this.frameId !== null) this.cancelFrame(this.frameId)
    this.frameId = null
  }

  /** Avance d'un pas unique (mode pas à pas du Lab). */
  stepOnce(): void {
    this.update(this.step)
    this.render()
  }

  private readonly tick = (time: number): void => {
    this.frameId = this.requestFrame(this.tick)
    if (this.last < 0) this.last = time
    if (time - this.lastRender < this.minFrameMs) return
    const elapsed = Math.min(0.25, (time - this.last) / 1000) * this.speed
    this.last = time
    this.lastRender = time
    this.accumulator += elapsed
    let steps = 0
    while (this.accumulator >= this.step && steps < this.maxSubSteps) {
      this.update(this.step)
      this.accumulator -= this.step
      steps++
    }
    if (steps === this.maxSubSteps) this.accumulator = 0
    this.render()
  }
}
