<script setup lang="ts">
import { statusLabels, statusOrder, type ProjectStatus } from '~/utils/projects'

const props = defineProps<{ status: ProjectStatus }>()
// Jauge de maturité discrète : six crans, archivé à part.
const steps: ProjectStatus[] = statusOrder.filter(s => s !== 'archived')
const level = computed(() => steps.indexOf(props.status))
</script>

<template>
  <span class="inline-flex items-center gap-2 text-sm">
    <span
      v-if="status !== 'archived'"
      class="flex gap-1"
      aria-hidden="true"
    >
      <span
        v-for="(s, i) in steps"
        :key="s"
        class="size-2 rounded-full"
        :class="i <= level ? 'bg-accent' : 'bg-line'"
      />
    </span>
    <span class="text-ink-2">{{ statusLabels[status] }}</span>
  </span>
</template>
