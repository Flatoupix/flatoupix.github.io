<script setup lang="ts">
import { contributionLabels, domainLabels, figureNumber, type ProjectSummary } from '~/utils/projects'

const props = defineProps<{ project: ProjectSummary, index: number }>()
const humanModes = computed(() => props.project.contribution.filter(c => c !== 'unknown'))
</script>

<template>
  <article
    class="group relative flex h-full overflow-hidden flex-col ds-tag-card border-2 border-transparent p-5 motion-safe:transition-colors hover:border-sage"
    data-living-obstacle
  >
    <div v-if="project.image" class="-mx-3 -mt-3 mb-5 aspect-video overflow-hidden rounded-[calc(var(--ds-radius)-0.75rem)] bg-paper-2">
      <img :src="project.image" alt="" loading="lazy" class="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" :class="{ garage: project.path === '/projets/garageverse' }">
    </div>
    <div class="mb-4 flex flex-wrap items-start justify-between gap-3">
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
    <!-- Au-dessus du lien qui couvre la carte : un clic lance le jeu, le reste ouvre la fiche. -->
    <div v-if="project.play" class="relative z-10 mt-5 w-fit">
      <PlayButton :path="project.path" :title="project.title" />
    </div>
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

<style scoped>
.garage { object-position: left bottom; transform: scale(1.65); transform-origin: 0 100%; }
</style>
