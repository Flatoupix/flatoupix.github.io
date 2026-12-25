<script setup lang="ts">
import { playRoute } from '~/utils/projects'

defineProps<{ path: string, title: string }>()
</script>

<template>
  <NuxtLink
    :to="playRoute(path)"
    class="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-6 font-semibold text-paper no-underline hover:bg-ink"
  >
    <svg
      viewBox="0 0 12 14"
      width="12"
      height="14"
      fill="currentColor"
      aria-hidden="true"
    ><path d="M1.6.3 11.2 6a1.2 1.2 0 0 1 0 2L1.6 13.7A1 1 0 0 1 0 12.9V1.1A1 1 0 0 1 1.6.3" /></svg>
    <span>Jouer<span class="sr-only"> à {{ title }}</span></span>
  </NuxtLink>
</template>
