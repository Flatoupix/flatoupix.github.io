<script setup lang="ts">
const { theme, toggle } = useTheme()
const label = computed(() => (theme.value === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre'))
</script>

<template>
  <button
    type="button"
    class="grid size-12 shrink-0 place-items-center rounded-full text-ink-2 hover:bg-paper-2 hover:text-ink"
    :aria-label="label"
    :title="label"
    @click="toggle"
  >
    <svg
      v-if="theme === 'dark'"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    ><circle
      cx="12"
      cy="12"
      r="4"
    /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    <svg
      v-else
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    ><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
  </button>
</template>
