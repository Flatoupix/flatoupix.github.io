<script setup lang="ts">
import { statusLabels, statusOrder, type ProjectStatus } from '~/utils/projects'

const props = defineProps<{ status: ProjectStatus }>()
// Jauge de maturité discrète : six crans, archivé à part.
const steps: ProjectStatus[] = statusOrder.filter(s => s !== 'archived')
const level = computed(() => steps.indexOf(props.status))
</script>

<template>
  <span class="inline-flex items-center gap-2 text-xs">
    <span
      v-if="status !== 'archived'"
      class="flex gap-0.5"
      aria-hidden="true"
    >
      <span
        v-for="(s, i) in steps"
        :key="s"
        class="h-2 w-1 rounded-[1px]"
        :class="i <= level ? 'bg-accent' : 'bg-line'"
      />
    </span>
    <span class="font-mono uppercase tracking-wider text-ink-2">{{ statusLabels[status] }}</span>
  </span>
</template>
