<script setup lang="ts">
import { splitPlayable } from '~/utils/projects'

useSeoMeta({
  title: 'Jouer',
  description: 'Les jeux et prototypes de Pierre Nowak à lancer dans le navigateur, sans compte ni installation.',
})

const { data: projects } = await useProjects()
const games = computed(() => splitPlayable(projects.value))
</script>

<template>
  <div class="mx-auto max-w-6xl px-7 pt-16 sm:px-8 sm:pt-24">
    <UiSectionHeading
      title="Jouer"
      :level="1"
    >
      Un clic et la partie commence, dans le navigateur, sans rien installer.
    </UiSectionHeading>

    <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="project in games.playable"
        :key="project.path"
      >
        <article
          class="ds-tag-card flex h-full flex-col p-5"
          data-living-obstacle
        >
          <div class="-mx-3 -mt-3 mb-5 aspect-video overflow-hidden rounded-[calc(var(--ds-radius)-0.75rem)] bg-paper-2">
            <img
              :src="project.image"
              alt=""
              class="h-full w-full object-cover"
            >
          </div>
          <h2 class="ds-heading text-2xl">
            {{ project.title }}
          </h2>
          <p class="mt-2 mb-5 text-ink-2">
            {{ project.tagline }}
          </p>
          <div class="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
            <PlayButton
              :path="project.path"
              :title="project.title"
            />
            <NuxtLink
              :to="project.path"
              class="inline-flex min-h-12 items-center"
            >
              La fiche<span class="sr-only"> de {{ project.title }}</span>
            </NuxtLink>
          </div>
        </article>
      </li>
    </ul>

    <section
      class="mt-16"
      aria-labelledby="ailleurs"
      data-living-obstacle
    >
      <h2
        id="ailleurs"
        class="ds-heading text-3xl"
      >
        Pas dans le navigateur
      </h2>
      <ul class="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
        <li
          v-for="project in games.elsewhere"
          :key="project.path"
          class="flex items-start gap-4"
        >
          <img
            :src="project.image"
            alt=""
            loading="lazy"
            class="aspect-video w-28 shrink-0 rounded-xl object-cover"
          >
          <div>
            <NuxtLink
              :to="project.path"
              class="ds-heading text-lg"
            >
              {{ project.title }}
            </NuxtLink>
            <p class="mt-1 text-sm text-ink-2">
              {{ project.playNote }}
            </p>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
