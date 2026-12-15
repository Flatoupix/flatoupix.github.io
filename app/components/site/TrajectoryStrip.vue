<script setup lang="ts">
import { trajectory } from '~/utils/timeline'
</script>

<template>
  <ol
    class="grid gap-px overflow-hidden rounded-[var(--ds-radius)] border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-4"
    data-living-obstacle
  >
    <li
      v-for="(step, i) in trajectory"
      :key="step.title"
      class="bg-paper p-5"
    >
      <p class="ds-label">
        {{ String(i + 1).padStart(2, '0') }} · {{ step.period }}
      </p>
      <p class="ds-heading mt-3 text-xl">
        {{ step.title }}
      </p>
      <p class="mt-2 text-sm text-ink-2">
        {{ step.focus }}
      </p>
    </li>
  </ol>
</template>
