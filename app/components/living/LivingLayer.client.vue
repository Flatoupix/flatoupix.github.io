<script setup lang="ts">
import type { EcosystemController } from '~/engine/ecosystem'

/**
 * Calque ambiant : deux canvas fixes derrière le contenu (décor Koniwa immobile,
 * puis insectes et herbe animés), jamais interactifs pour la souris. Le moteur est chargé à la demande, après l'affichage.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const backdrop = ref<HTMLCanvasElement | null>(null)
const ready = ref(false)
const { mode, reducedMotion, init } = useLivingSettings()
const log = useObservationLog()
const route = useRoute()
const announcement = ref('')

let controller: EcosystemController | null = null
let loading: Promise<void> | null = null
let disposers: Array<() => void> = []
const pokeCounts = new Map<number, number>()


const isNight = () => {
  const h = new Date().getHours()
  return h >= 0 && h < 5
}

function collectObstacles() {
  if (!controller) return
  const rects: Array<{ x: number, y: number, w: number, h: number }> = []
  document.querySelectorAll<HTMLElement>('[data-living-obstacle], header, footer, .ds-prose, main article, main form').forEach((el) => {
    const r = el.getBoundingClientRect()
    if (r.bottom < -40 || r.top > window.innerHeight + 40 || r.width === 0) return
    rects.push({ x: r.left, y: r.top, w: r.width, h: r.height })
  })
  controller.setObstacles(rects)
}

let frameRequested = 0
function scheduleObstacles() {
  if (frameRequested) return
  frameRequested = requestAnimationFrame(() => {
    frameRequested = 0
    collectObstacles()
  })
}

function listen<K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void, options?: AddEventListenerOptions) {
  window.addEventListener(type, handler, options)
  disposers.push(() => window.removeEventListener(type, handler, options))
}

function isInteractive(target: EventTarget | null): boolean {
  return target instanceof Element && !!target.closest('a, button, input, select, textarea, label, summary, [role="button"], [data-living-obstacle]')
}

async function boot() {
  if (controller || loading || !canvas.value || mode.value === 'off') return
  loading = (async () => {
    const { createEcosystem, readPalette } = await import('~/engine/ecosystem')
    if (!canvas.value || mode.value === 'off') return
    const el = canvas.value
    controller = createEcosystem(el, {
      mode: mode.value === 'calm' ? 'calm' : 'alive',
      palette: readPalette(document.documentElement),
      night: isNight(),
      reducedMotion: reducedMotion.value,
      maxFps: 30,
      meadow: true,
      backdrop: backdrop.value ?? undefined,
    })
    controller.resize(window.innerWidth, window.innerHeight)
    collectObstacles()
    ready.value = true
    if (isNight()) log.record('night')

    disposers.push(controller.on((event) => {
      if (event.type === 'rare-sighting') {
        log.record('rare')
      }
      else if (event.type === 'poke') {
        log.record('first-poke')
        const n = (pokeCounts.get(event.entity.id) ?? 0) + 1
        pokeCounts.set(event.entity.id, n)
        if (n >= 3) log.record('tickled')
        if (pokeCounts.size > 64) pokeCounts.clear()
      }
      else if (event.type === 'upgrade' && event.structure.level >= 5) {
        log.record('architect')
      }
    }))

    listen('resize', () => {
      controller?.resize(window.innerWidth, window.innerHeight)
      scheduleObstacles()
    }, { passive: true })
    listen('scroll', scheduleObstacles, { passive: true })
    listen('pointermove', (e) => {
      if (e.pointerType === 'mouse') controller?.pointer(e.clientX, e.clientY, true)
    }, { passive: true })
    listen('pointerleave', () => controller?.pointer(0, 0, false))
    listen('blur', () => controller?.pointer(0, 0, false))
    // Phase de capture : la cible est examinée avant qu'un re-rendu ne la détache du DOM.
    listen('click', (e) => {
      if (!controller || isInteractive(e.target) || window.getSelection()?.toString()) return
      const touched = controller.poke(e.clientX, e.clientY)
      if (touched === 0 && controller.seedResource(e.clientX, e.clientY)) log.record('seeder')
    }, { capture: true })

    const onVisibility = () => (document.hidden ? controller?.stop() : controller?.start())
    document.addEventListener('visibilitychange', onVisibility)
    disposers.push(() => document.removeEventListener('visibilitychange', onVisibility))

    const themeObserver = new MutationObserver(() => controller?.setPalette(readPalette(document.documentElement)))
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    disposers.push(() => themeObserver.disconnect())

    const contentObserver = new ResizeObserver(scheduleObstacles)
    contentObserver.observe(document.body)
    disposers.push(() => contentObserver.disconnect())

    if (!document.hidden) controller.start()
  })()
  await loading
  loading = null
}

function teardown() {
  disposers.forEach(dispose => dispose())
  disposers = []
  cancelAnimationFrame(frameRequested)
  frameRequested = 0
  pokeCounts.clear()
  controller?.destroy()
  controller = null
  ready.value = false
}

function whenIdle(task: () => void) {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(task, { timeout: 2500 })
    disposers.push(() => window.cancelIdleCallback(id))
  }
  else {
    const timer = setTimeout(task, 1200)
    disposers.push(() => clearTimeout(timer))
  }
}

useKonami(() => {
  if (!controller) return
  controller.summon('queen')
  log.record('queen')
  announcement.value = 'Un hérisson traverse le jardin.'
})

onMounted(() => {
  init()
  log.load()
  if (mode.value !== 'off') whenIdle(boot)
})

watch(reducedMotion, () => {
  if (!controller) return
  teardown()
  if (mode.value !== 'off') boot()
})

watch(mode, (next) => {
  if (next === 'off') teardown()
  else if (!controller) boot()
  else controller.setMode(next === 'calm' ? 'calm' : 'alive')
})

watch(() => route.path, () => {
  if (controller) scheduleObstacles()
}, { flush: 'post' })
onBeforeUnmount(teardown)
</script>

<template>
  <div>
    <canvas
      ref="backdrop"
      class="living-backdrop"
      :class="{ 'is-off': mode === 'off', 'is-ready': ready }"
      aria-hidden="true"
    />
    <canvas
      ref="canvas"
      class="living-layer"
      :class="{ 'is-off': mode === 'off' }"
      aria-hidden="true"
    />
    <p
      class="sr-only"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </div>
</template>

<style scoped>
.living-backdrop,
.living-layer {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: 0;
  pointer-events: none;
}
/* Le décor peint se fond dans le décor CSS au lieu de surgir. */
.living-backdrop {
  opacity: 0;
}
.living-backdrop.is-ready {
  opacity: 1;
}
@media (prefers-reduced-motion: no-preference) {
  .living-backdrop {
    transition: opacity 0.6s ease-out;
  }
}
.is-off {
  display: none;
}
</style>
