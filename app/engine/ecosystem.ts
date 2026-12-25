import { Director } from './core/director'
import { FixedLoop } from './core/loop'
import type { Rect, WorldEvent, WorldFeatures } from './core/types'
import { World } from './core/world'
import { InsectSprites } from './koniwa/insects'
import { createPreset, type EcosystemMode } from './presets'
import { Canvas2DRenderer } from './render/canvas2d'
import { FALLBACK_PALETTE, type Palette } from './render/palette'
import { species, type SpeciesId } from './species'

export interface EcosystemOptions {
  mode: EcosystemMode
  seed?: number
  maxFps?: number
  palette?: Palette
  night?: boolean
  reducedMotion?: boolean
  /** Plafond du devicePixelRatio, pour limiter le coût GPU. */
  maxDpr?: number
  /** Agrandissement du rendu (le monde est réduit d'autant). */
  zoom?: number
  /** Décor Koniwa plein écran, avec ses insectes, derrière les cartels de contenu. */
  meadow?: boolean
  /** Canvas placé sous le premier, pour la partie fixe du décor. */
  backdrop?: HTMLCanvasElement
}

export interface EcosystemController {
  readonly world: World
  readonly running: boolean
  start(): void
  stop(): void
  destroy(): void
  resize(width: number, height: number): void
  setObstacles(rects: Rect[]): void
  pointer(x: number, y: number, active: boolean): void
  poke(x: number, y: number): number
  setMode(mode: EcosystemMode): void
  setFeatures(features: Partial<WorldFeatures>): void
  setPalette(palette: Palette): void
  setSpeed(speed: number): void
  stepOnce(): void
  summon(id: SpeciesId, x?: number, y?: number, faction?: number): boolean
  seedResource(x: number, y: number): boolean
  reset(seed?: number): void
  on(listener: (event: WorldEvent) => void): () => void
}

/**
 * Adaptateur navigateur : relie le monde, la boucle et le rendu à un canvas.
 * Indépendant de Vue ; le composant appelant gère le cycle de vie.
 */
export function createEcosystem(canvas: HTMLCanvasElement, options: EcosystemOptions): EcosystemController {
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) throw new Error('Canvas 2D indisponible')

  let mode = options.mode
  const zoom = options.zoom ?? 1
  let width = (canvas.clientWidth || 1) / zoom
  let height = (canvas.clientHeight || 1) / zoom
  let dpr = 1
  let destroyed = false
  const listeners = new Set<(event: WorldEvent) => void>()
  let unbindWorld: () => void = () => {}

  let world = buildWorld(options.seed ?? Date.now())
  let preset = createPreset(mode, width, height)
  let director = new Director(world, preset.director)
  const insects = options.meadow ? new InsectSprites() : undefined
  const renderer = new Canvas2DRenderer(ctx, options.palette ?? FALLBACK_PALETTE, {
    meadow: options.meadow,
    backdrop: options.backdrop?.getContext('2d') ?? undefined,
    insects,
    reducedMotion: options.reducedMotion,
  })

  function buildWorld(seed: number): World {
    const p = createPreset(mode, width, height)
    const w = new World({
      width,
      height,
      seed,
      limits: p.limits,
      features: { ...p.features, night: options.night ?? false },
    })
    unbindWorld()
    unbindWorld = w.on(event => listeners.forEach(l => l(event)))
    return w
  }

  const loop = new FixedLoop(
    dt => {
      world.step(dt)
      director.update(dt)
    },
    () => renderer.render(world, dpr * zoom),
    { maxFps: options.maxFps ?? 30 },
  )

  function applySize(): void {
    dpr = Math.min(window.devicePixelRatio || 1, options.maxDpr ?? 1.5)
    canvas.width = Math.round(width * zoom * dpr)
    canvas.height = Math.round(height * zoom * dpr)
    if (options.meadow) renderer.layoutScene(width, height, dpr * zoom)
  }

  applySize()
  director.populate()
  // Boucle à l'arrêt (mouvement réduit) : une image de plus dès que les insectes sont prêts.
  insects?.load().then(() => {
    if (!destroyed && !loop.running) renderer.render(world, dpr * zoom)
  })

  const controller: EcosystemController = {
    get world() {
      return world
    },
    get running() {
      return loop.running
    },
    start() {
      if (!options.reducedMotion) loop.start()
    },
    stop: () => loop.stop(),
    destroy() {
      destroyed = true
      loop.stop()
      unbindWorld()
      listeners.clear()
      ctx.clearRect(0, 0, canvas.width, canvas.height)
    },
    resize(w, h) {
      width = Math.max(1, w / zoom)
      height = Math.max(1, h / zoom)
      world.resize(width, height)
      applySize()
      renderer.render(world, dpr * zoom)
    },
    setObstacles(rects) {
      world.setObstacles(zoom === 1 ? rects : rects.map(r => ({ x: r.x / zoom, y: r.y / zoom, w: r.w / zoom, h: r.h / zoom })))
      if (options.reducedMotion) renderer.render(world, dpr * zoom)
    },
    pointer: (x, y, active) => world.setPointer(x / zoom, y / zoom, active),
    poke: (x, y) => world.poke({ x: x / zoom, y: y / zoom }).length,
    setMode(next) {
      mode = next
      preset = createPreset(mode, width, height)
      Object.assign(world.limits, preset.limits)
      Object.assign(world.features, preset.features)
      director.configure(preset.director)
    },
    setFeatures: features => Object.assign(world.features, features),
    setPalette(palette) {
      renderer.palette = palette
      renderer.paintBackdrop()
      if (!loop.running) renderer.render(world, dpr * zoom)
    },
    setSpeed(speed) {
      loop.speed = speed
    },
    stepOnce: () => loop.stepOnce(),
    summon(id, x, y, faction) {
      const pos = x !== undefined && y !== undefined ? { x: x / zoom, y: y / zoom } : director.randomFreePoint()
      const f = faction ?? (id === 'drone' || id === 'builder' ? (world.random() < 0.5 ? 1 : 2) : 0)
      return world.spawn(species[id], pos, { faction: f, energy: 1 }) !== null
    },
    seedResource: (x, y) => world.addResource({ x: x / zoom, y: y / zoom }) !== null,
    reset(seed) {
      const running = loop.running
      loop.stop()
      const obstacles = world.obstacles
      world = buildWorld(seed ?? Date.now())
      world.setObstacles(obstacles)
      director = new Director(world, createPreset(mode, width, height).director)
      director.populate()
      renderer.render(world, dpr * zoom)
      if (running) loop.start()
    },
    on(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
  return controller
}

export type { EcosystemMode } from './presets'
export type { Palette } from './render/palette'
export { readPalette } from './render/palette'
