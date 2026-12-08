<script setup lang="ts">
const props = defineProps<{ name: string }>()
const page = await useSectionPage(props.name)
</script>

<template>
  <div
    v-if="page"
    class="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24"
  >
    <header
      class="mb-14 max-w-4xl"
      data-living-obstacle
    >
      <p class="ds-label mb-4">
        {{ page.eyebrow }}
      </p>
      <h1 class="ds-display text-5xl sm:text-7xl">
        {{ page.title }}
      </h1>
      <p class="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
        {{ page.lead }}
      </p>
    </header>
    <slot name="before" />
    <div
      class="ds-prose rounded-[var(--ds-radius)] bg-paper/95"
      data-living-obstacle
    >
      <ContentRenderer :value="page" />
    </div>
    <slot />
  </div>
</template>
