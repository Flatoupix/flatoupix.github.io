<script setup lang="ts">
import { trajectory } from '~/utils/timeline'
</script>

<template>
  <ol
    class="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
  >
    <li
      v-for="(step, i) in trajectory"
      :key="step.title"
      class="rounded-[var(--ds-radius-sm)] border-t-4 border-sage bg-paper-2 p-4 even:border-signal"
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
