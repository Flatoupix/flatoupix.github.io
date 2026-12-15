<script setup lang="ts">
defineProps<{ to: string, external?: boolean }>()
</script>

<template>
  <a
    v-if="external"
    :href="to"
    class="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
  >
    <slot />
    <span
      aria-hidden="true"
      class="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
    >↗</span>
  </a>
  <NuxtLink
    v-else
    :to="to"
    class="group inline-flex items-center gap-1.5 font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-accent"
  >
    <slot />
    <span
      aria-hidden="true"
      class="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
    >→</span>
  </NuxtLink>
</template>
