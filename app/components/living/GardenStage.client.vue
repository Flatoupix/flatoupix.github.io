<script setup lang="ts">
import type { GardenSceneController } from '~/engine/garden-scene'

const canvas = ref<HTMLCanvasElement | null>(null)
const frame = ref<HTMLElement | null>(null)
const { mode, reducedMotion, init } = useLivingSettings()

const running = ref(false)
const userPaused = ref(false)
const announcement = ref('')

let controller: GardenSceneController | null = null
let visible = true
const disposers: Array<() => void> = []

const shouldRun = computed(() => !reducedMotion.value && mode.value !== 'off' && !userPaused.value)

function syncPlayback() {
  if (!controller) return
  if (shouldRun.value && visible && !document.hidden) {
    controller.setStaticPose(false)
    controller.start()
    running.value = true
  }
  else {
    controller.stop()
    if (reducedMotion.value || mode.value === 'off') {
      controller.setStaticPose(true)
    }
    running.value = false
  }
}

function togglePlayback() {
  if (!controller) return
  if (running.value) {
    userPaused.value = true
    controller.stop()
    running.value = false
    announcement.value = 'Scène du jardin mise en pause.'
  }
  else {
    userPaused.value = false
    controller.setStaticPose(false)
    controller.start()
    running.value = true
    announcement.value = 'Animation du jardin reprise.'
  }
}

function onPointerDown(e: PointerEvent) {
  if (!controller || !canvas.value) return
  const rect = canvas.value.getBoundingClientRect()
  controller.steerButterfly(e.clientX - rect.left, e.clientY - rect.top)
  announcement.value = 'Le papillon change de cap.'
}

function onSteerButton() {
  controller?.steerButterflyNext()
  announcement.value = 'Le papillon change de cap.'
}

function onGustButton() {
  controller?.triggerGust()
  announcement.value = 'Une rafale traverse le jardin.'
}

function onCanvasKeyDown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    e.preventDefault()
    onSteerButton()
  }
  else if (e.key === ' ') {
    e.preventDefault()
  }
}

function onCanvasKeyUp(e: KeyboardEvent) {
  if (e.key === ' ') {
    onSteerButton()
  }
}

watch([mode, reducedMotion], () => {
  if (reducedMotion.value || mode.value === 'off') {
    userPaused.value = false
  }
  syncPlayback()
})

onMounted(async () => {
  init()
  const [{ createGardenScene }, { readPalette }] = await Promise.all([
    import('~/engine/garden-scene'),
    import('~/engine/render/palette'),
  ])
  if (!canvas.value || !frame.value) return

  controller = createGardenScene(canvas.value, {
    seed: 2026,
    palette: readPalette(document.documentElement),
    maxFps: 30,
    staticPose: !shouldRun.value,
  })

  const resize = () => {
    if (!frame.value) return
    const r = frame.value.getBoundingClientRect()
    controller?.resize(r.width, r.height)
  }
  resize()

  const ro = new ResizeObserver(resize)
  ro.observe(frame.value)
  disposers.push(() => ro.disconnect())

  const io = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    syncPlayback()
  })
  io.observe(frame.value)
  disposers.push(() => io.disconnect())

  const onVisibility = () => syncPlayback()
  document.addEventListener('visibilitychange', onVisibility)
  disposers.push(() => document.removeEventListener('visibilitychange', onVisibility))

  const themeObserver = new MutationObserver(() => {
    controller?.setPalette(readPalette(document.documentElement))
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  disposers.push(() => themeObserver.disconnect())

  syncPlayback()
})

onBeforeUnmount(() => {
  disposers.forEach(d => d())
  disposers.length = 0
  controller?.destroy()
  controller = null
})
</script>

<template>
  <figure class="garden-stage">
    <div
      ref="frame"
      class="garden-canvas-wrap relative overflow-hidden rounded-[var(--ds-radius)] border border-line bg-paper-2/65"
    >
      <canvas
        ref="canvas"
        class="garden-canvas block h-full w-full cursor-pointer"
        tabindex="0"
        role="img"
        aria-label="Scène de jardin vu du dessus : deux buissons fleuris, touffes d'herbe au vent, scarabée bleu, papillon et hérisson. Cliquer, toucher ou appuyer sur Entrée pour faire virer le papillon."
        @pointerdown="onPointerDown"
        @keydown="onCanvasKeyDown"
        @keyup="onCanvasKeyUp"
      />
      <span
        v-if="!running"
        class="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-line bg-paper/90 px-2 py-0.5 font-mono text-[0.68rem] text-ink-2"
      >
        Image fixe
      </span>
    </div>

    <figcaption class="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-3">
      <span class="font-mono uppercase tracking-wider">Jardin · vue du dessus</span>
      <div class="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          class="garden-btn"
          @click="onSteerButton"
        >
          Papillon
        </button>
        <button
          type="button"
          class="garden-btn"
          @click="onGustButton"
        >
          Rafale
        </button>
        <button
          type="button"
          class="garden-btn"
          @click="togglePlayback"
        >
          {{ running ? 'Pause' : 'Animer' }}
        </button>
      </div>
    </figcaption>
    <p
      class="sr-only"
      aria-live="polite"
    >
      {{ announcement }}
    </p>
  </figure>
</template>

<style scoped>
.garden-canvas-wrap {
  aspect-ratio: 4 / 3;
  width: 100%;
  min-height: 215px;
}
.garden-canvas {
  touch-action: pan-y;
}
.garden-btn {
  min-block-size: 28px;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--ds-line);
  background: var(--ds-paper);
  color: var(--ds-ink-2);
  font-family: var(--ds-font-mono);
  font-size: 0.72rem;
  cursor: pointer;
  transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
}
.garden-btn:hover {
  border-color: var(--ds-accent);
  color: var(--ds-accent);
}
@media (pointer: coarse) {
  .garden-btn {
    min-block-size: 36px;
    padding: 0.35rem 0.75rem;
  }
}
</style>
