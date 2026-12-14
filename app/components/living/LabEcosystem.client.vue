<script setup lang="ts">
import type { EcosystemController } from '~/engine/ecosystem'
import type { SpeciesId } from '~/engine/species'

/**
 * Terrarium du Lab : le même moteur que le calque ambiant, avec un
 * peuplement plus dense et des commandes pour l'observer et le manipuler.
 */
const canvas = ref<HTMLCanvasElement | null>(null)
const frame = ref<HTMLElement | null>(null)
const { reducedMotion, init } = useLivingSettings()
const log = useObservationLog()

const running = ref(false)
const speed = ref(1)
const features = reactive({ combat: true, reproduction: true, building: true, night: false })
const stats = reactive({ entities: 0, structures: 0, resources: 0, particles: 0, shots: 0, deaths: 0, births: 0 })
const status = ref('')

const spawnable: Array<{ id: SpeciesId, label: string }> = [
  { id: 'scout', label: 'Scarabée bleu' },
  { id: 'mite', label: 'Abeille' },
  { id: 'builder', label: 'Scarabée biscornu' },
  { id: 'drone', label: 'Papillon' },
  { id: 'queen', label: 'Hérisson' },
]

let controller: EcosystemController | null = null
let visible = true
let statsTimer: ReturnType<typeof setInterval> | undefined
const disposers: Array<() => void> = []

function refreshStats() {
  if (!controller) return
  const w = controller.world
  stats.entities = w.entities.length
  stats.structures = w.structures.length
  stats.resources = w.resources.length
  stats.particles = w.particles.length
}

function play() {
  if (!controller) return
  if (visible && !document.hidden) controller.start()
  running.value = true
}

function pause() {
  controller?.stop()
  running.value = false
}

function toggle() {
  if (running.value) pause()
  else play()
  status.value = running.value ? 'Simulation lancée' : 'Simulation en pause'
}

function step() {
  pause()
  controller?.stepOnce()
  refreshStats()
}

function summon(id: SpeciesId) {
  const ok = controller?.summon(id) ?? false
  status.value = ok ? `${spawnable.find(s => s.id === id)?.label} ajouté${id === 'mite' ? 'e' : ''}` : 'Population maximale atteinte'
  if (!running.value) controller?.stepOnce()
  refreshStats()
}

function reset() {
  controller?.reset()
  Object.assign(stats, { shots: 0, deaths: 0, births: 0 })
  refreshStats()
  status.value = 'Nouvel écosystème'
}

function local(e: PointerEvent | MouseEvent) {
  const rect = canvas.value!.getBoundingClientRect()
  return { x: e.clientX - rect.left, y: e.clientY - rect.top }
}

function onPointerMove(e: PointerEvent) {
  const p = local(e)
  controller?.pointer(p.x, p.y, true)
}

function onClick(e: MouseEvent) {
  if (!controller) return
  const p = local(e)
  const touched = controller.poke(p.x, p.y)
  if (touched === 0) controller.seedResource(p.x, p.y)
  if (!running.value) controller.stepOnce()
}

function onKey(e: KeyboardEvent) {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault()
    toggle()
  }
}

watch(speed, v => controller?.setSpeed(v))
watch(features, f => controller?.setFeatures({ ...f }), { deep: true })

onMounted(async () => {
  init()
  log.load()
  const { createEcosystem, readPalette } = await import('~/engine/ecosystem')
  if (!canvas.value || !frame.value) return
  controller = createEcosystem(canvas.value, {
    mode: 'lab',
    palette: readPalette(document.documentElement),
    maxFps: 60,
    seed: 2009,
    zoom: window.innerWidth < 640 ? 1.4 : 1.8,
  })
  const resize = () => {
    const r = frame.value!.getBoundingClientRect()
    controller?.resize(r.width, r.height)
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(frame.value)
  disposers.push(() => ro.disconnect())

  disposers.push(controller.on((event) => {
    if (event.type === 'shot') stats.shots++
    else if (event.type === 'death') stats.deaths++
    else if (event.type === 'spawn') stats.births++
    else if (event.type === 'rare-sighting') log.record('rare')
    else if (event.type === 'upgrade' && event.structure.level >= 5) log.record('architect')
    else if (event.type === 'poke') log.record('first-poke')
  }))

  // Pause automatique hors écran et onglet masqué.
  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    if (!visible) controller?.stop()
    else if (running.value && !document.hidden) controller?.start()
  })
  io.observe(frame.value)
  disposers.push(() => io.disconnect())
  const onVisibility = () => (document.hidden ? controller?.stop() : running.value && visible && controller?.start())
  document.addEventListener('visibilitychange', onVisibility)
  disposers.push(() => document.removeEventListener('visibilitychange', onVisibility))

  const themeObserver = new MutationObserver(() => controller?.setPalette(readPalette(document.documentElement)))
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  disposers.push(() => themeObserver.disconnect())

  statsTimer = setInterval(() => {
    if (running.value && visible && !document.hidden) refreshStats()
  }, 500)
  controller.stepOnce()
  refreshStats()
  if (!reducedMotion.value) play()
})

onBeforeUnmount(() => {
  clearInterval(statsTimer)
  disposers.forEach(d => d())
  controller?.destroy()
  controller = null
})
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
    <div
      ref="frame"
      class="relative h-[62vh] min-h-[360px] overflow-hidden rounded-[var(--ds-radius)] border border-line bg-paper-2"
    >
      <canvas
        ref="canvas"
        class="absolute inset-0 h-full w-full cursor-crosshair"
        tabindex="0"
        role="img"
        :aria-label="`Terrarium : ${stats.entities} entités, ${stats.structures} structures, ${stats.resources} ressources. Espace ou Entrée pour lancer ou suspendre.`"
        @pointermove="onPointerMove"
        @pointerleave="controller?.pointer(0, 0, false)"
        @click="onClick"
        @keydown="onKey"
      />
      <p
        v-if="!running"
        class="pointer-events-none absolute left-3 top-3 rounded bg-paper/90 px-2 py-1 text-xs text-ink-2"
      >
        En pause
      </p>
    </div>

    <div class="grid content-start gap-4 text-sm">
      <fieldset class="ds-surface rounded-[var(--ds-radius)] p-4">
        <legend class="ds-label px-1">
          Simulation
        </legend>
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded bg-ink px-3 py-1.5 font-medium text-paper hover:bg-accent"
            @click="toggle"
          >
            {{ running ? 'Pause' : 'Lancer' }}
          </button>
          <button
            type="button"
            class="rounded border border-line px-3 py-1.5 hover:border-ink-3"
            @click="step"
          >
            Pas à pas
          </button>
          <button
            type="button"
            class="rounded border border-line px-3 py-1.5 hover:border-ink-3"
            @click="reset"
          >
            Réinitialiser
          </button>
        </div>
        <label class="mt-3 flex items-center justify-between gap-3">
          <span>Vitesse</span>
          <select
            v-model.number="speed"
            class="rounded border border-line bg-paper px-2 py-1"
          >
            <option :value="0.5">×0,5</option>
            <option :value="1">×1</option>
            <option :value="2">×2</option>
            <option :value="4">×4</option>
          </select>
        </label>
      </fieldset>

      <fieldset class="ds-surface rounded-[var(--ds-radius)] p-4">
        <legend class="ds-label px-1">
          Règles
        </legend>
        <label class="flex items-center gap-2 py-0.5"><input
          v-model="features.combat"
          type="checkbox"
        > Poursuites</label>
        <label class="flex items-center gap-2 py-0.5"><input
          v-model="features.reproduction"
          type="checkbox"
        > Essaimage</label>
        <label class="flex items-center gap-2 py-0.5"><input
          v-model="features.building"
          type="checkbox"
        > Floraison</label>
        <label class="flex items-center gap-2 py-0.5"><input
          v-model="features.night"
          type="checkbox"
        > Nuit</label>
      </fieldset>

      <fieldset class="ds-surface rounded-[var(--ds-radius)] p-4">
        <legend class="ds-label px-1">
          Introduire
        </legend>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="s in spawnable"
            :key="s.id"
            type="button"
            class="rounded border border-line px-3 py-1.5 hover:border-ink-3"
            @click="summon(s.id)"
          >
            {{ s.label }}
          </button>
        </div>
      </fieldset>

      <div class="ds-surface rounded-[var(--ds-radius)] p-4">
        <p class="ds-label mb-2">
          Relevés
        </p>
        <dl class="grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-xs">
          <dt>Entités</dt><dd class="text-right">
            {{ stats.entities }}
          </dd>
          <dt>Buissons</dt><dd class="text-right">
            {{ stats.structures }}
          </dd>
          <dt>Graines</dt><dd class="text-right">
            {{ stats.resources }}
          </dd>
          <dt>Pollen</dt><dd class="text-right">
            {{ stats.particles }}
          </dd>
          <dt>Naissances</dt><dd class="text-right">
            {{ stats.births }}
          </dd>
          <dt>Échanges</dt><dd class="text-right">
            {{ stats.shots }}
          </dd>
          <dt>Disparitions</dt><dd class="text-right">
            {{ stats.deaths }}
          </dd>
        </dl>
      </div>
      <p
        class="sr-only"
        aria-live="polite"
      >
        {{ status }}
      </p>
    </div>
  </div>
</template>
