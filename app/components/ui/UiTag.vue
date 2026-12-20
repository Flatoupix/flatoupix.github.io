<script setup lang="ts">
withDefaults(defineProps<{ tone?: 'neutral' | 'accent' | 'signal' }>(), { tone: 'neutral' })
</script>

<template>
  <span
    class="inline-flex items-center rounded-full border-2 px-3 py-0.5 text-sm leading-5"
    :class="{
      'border-line text-ink-2': tone === 'neutral',
      'border-transparent bg-accent-soft text-ink': tone === 'accent',
      'border-transparent bg-signal-soft text-ink': tone === 'signal',
    }"
  ><slot /></span>
</template>
