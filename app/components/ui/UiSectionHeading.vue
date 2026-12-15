<script setup lang="ts">
withDefaults(defineProps<{ eyebrow?: string, title: string, level?: 1 | 2 }>(), { eyebrow: undefined, level: 2 })
</script>

<template>
  <div
    class="mb-8 max-w-3xl"
    data-living-obstacle
  >
    <p
      v-if="eyebrow"
      class="ds-label mb-3"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="`h${level}`"
      :class="level === 1 ? 'ds-display text-5xl sm:text-6xl md:text-7xl' : 'ds-heading text-3xl sm:text-4xl'"
    >
      {{ title }}
    </component>
    <div
      v-if="$slots.default"
      class="mt-4 text-pretty text-lg text-ink-2"
    >
      <slot />
    </div>
  </div>
</template>
