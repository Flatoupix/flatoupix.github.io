<script setup lang="ts">
import type { ProjectSummary } from '~/utils/projects'

defineProps<{ projects: ProjectSummary[], heading?: string }>()
</script>

<template>
  <section
    v-if="projects.length"
    class="mt-20"
    :aria-label="heading"
  >
    <h2
      v-if="heading"
      class="ds-cartel ds-heading mb-6 w-fit max-w-full px-5 py-3 text-2xl"
    >
      {{ heading }}
    </h2>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="(project, i) in projects"
        :key="project.path"
      >
        <ProjectCard
          :project="project"
          :index="i"
        />
      </li>
    </ul>
  </section>
</template>
