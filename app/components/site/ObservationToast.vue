<script setup lang="ts">
const route = useRoute()
const { latest } = useObservationLog()
let timer: ReturnType<typeof setTimeout> | undefined

watch(latest, (value) => {
  clearTimeout(timer)
  if (value) timer = setTimeout(() => (latest.value = null), 6000)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    class="pointer-events-none fixed bottom-4 right-4 z-30 max-w-[18rem]"
    aria-live="polite"
  >
    <div
      v-if="latest && route.path.replace(/\/$/, '') === '/lab'"
      class="pointer-events-auto ds-surface rounded-[var(--ds-radius)] px-4 py-3 shadow-sm"
    >
      <div class="flex items-start justify-between gap-3">
        <p class="ds-label">
          Nouvelle observation
        </p>
        <button
          type="button"
          class="-mr-1 -mt-1 rounded px-1 text-ink-3 hover:text-ink"
          aria-label="Fermer la notification"
          @click="latest = null"
        >
          ×
        </button>
      </div>
      <p class="ds-heading mt-1">
        {{ latest.title }}
      </p>
      <p class="mt-1 text-sm text-ink-2">
        {{ latest.description }}
        <NuxtLink
          to="/lab#carnet"
          class="whitespace-nowrap"
        >Carnet</NuxtLink>
      </p>
    </div>
  </div>
</template>
