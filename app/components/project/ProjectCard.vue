<script setup lang="ts">
import { contributionLabels, domainLabels, figureNumber, type ProjectSummary } from '~/utils/projects'

const props = defineProps<{ project: ProjectSummary, index: number }>()
const humanModes = computed(() => props.project.contribution.filter(c => c !== 'unknown'))
</script>

<template>
  <article
    class="group relative flex h-full flex-col ds-surface rounded-[var(--ds-radius)] p-5 transition-colors hover:border-ink-3"
    data-living-obstacle
  >
    <div class="mb-6 flex items-start justify-between gap-3">
      <span class="ds-label">{{ figureNumber(index) }} · {{ project.year }}</span>
      <UiStatus :status="project.status" />
    </div>
    <h3 class="ds-heading text-2xl">
      <NuxtLink
        :to="project.path"
        class="no-underline after:absolute after:inset-0 after:content-['']"
      >
        {{ project.title }}
      </NuxtLink>
    </h3>
    <p class="mt-2 text-ink-2">
      {{ project.tagline }}
    </p>
    <div class="mt-auto pt-6">
      <p class="ds-label mb-2">
        {{ project.domains.map(d => domainLabels[d]).join(' · ') }}
      </p>
      <ul
        class="flex flex-wrap gap-1.5"
        aria-label="Modes de contribution"
      >
        <li
          v-for="mode in humanModes"
          :key="mode"
        >
          <UiTag :tone="mode === 'agent-delegated' || mode === 'ai-assisted' ? 'signal' : 'accent'">
            {{ contributionLabels[mode] }}
          </UiTag>
        </li>
        <li v-if="project.contributionToConfirm">
          <UiTag>Contribution à préciser</UiTag>
        </li>
      </ul>
    </div>
  </article>
</template>
