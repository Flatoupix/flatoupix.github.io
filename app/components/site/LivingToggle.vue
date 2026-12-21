<script setup lang="ts">
import { livingModeLabels } from '~/composables/useLivingSettings'

const { mode, cycle, init } = useLivingSettings()
onMounted(init)
const label = computed(() => `Écosystème : ${livingModeLabels[mode.value].toLowerCase()}. Changer de mode`)
</script>

<template>
  <button
    type="button"
    class="flex h-12 min-w-12 shrink-0 justify-center items-center gap-2 rounded-full px-3 text-base text-ink-2 hover:bg-paper-2 hover:text-ink"
    :aria-label="label"
    :title="label"
    @click="cycle"
  >
    <span
      class="living-dot"
      :data-mode="mode"
      aria-hidden="true"
    />
    <span class="hidden sm:inline">{{ livingModeLabels[mode] }}</span>
  </button>
</template>

<style scoped>
.living-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid var(--ds-accent);
  background: var(--ds-accent);
}
.living-dot[data-mode="calm"] {
  background: transparent;
}
.living-dot[data-mode="off"] {
  border-color: var(--ds-ink-3);
  background: transparent;
}
@media (prefers-reduced-motion: no-preference) {
  .living-dot[data-mode="alive"] {
    animation: pulse 2.4s ease-in-out infinite;
  }
}
@keyframes pulse {
  50% {
    transform: scale(0.6);
  }
}
</style>
