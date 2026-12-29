<script setup lang="ts">
definePageMeta({ layout: 'play' })

const slug = String(useRoute().params.slug)
const { data: project } = await useAsyncData(`play-${slug}`, () => queryCollection('projects').path(`/projects/${slug}`).first())

if (!project.value?.play) {
  throw createError({ statusCode: 404, statusMessage: 'Ce projet ne se joue pas ici', fatal: true })
}

useSeoMeta({
  title: `Jouer à ${project.value.title}`,
  description: project.value.tagline,
  ogTitle: `Jouer à ${project.value.title} · Pierre Nowak`,
  ogDescription: project.value.tagline,
})

const frame = ref<HTMLIFrameElement>()
const loaded = ref(false)

/** Le clavier doit répondre sans avoir à cliquer d'abord dans le jeu. */
function onLoad() {
  loaded.value = true
  frame.value?.focus()
}

// Un jeu déjà chargé avant l'hydratation n'émet plus d'événement load.
onMounted(() => {
  const doc = frame.value?.contentDocument
  if (doc?.readyState === 'complete' && doc.URL !== 'about:blank') onLoad()
})
</script>

<template>
  <div
    v-if="project"
    class="contents"
  >
    <header class="flex items-center gap-2 px-2 sm:gap-4 sm:px-4">
      <NuxtLink
        :to="`/projets/${slug}`"
        class="inline-flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-full px-3 no-underline hover:bg-paper-2"
      >
        ← Quitter<span class="sr-only"> le jeu et voir la fiche</span>
      </NuxtLink>
      <h1 class="ds-heading min-w-0 truncate text-lg">
        {{ project.title }}
      </h1>
      <p
        v-if="project.controls"
        class="hidden text-sm text-ink-3 md:block"
      >
        {{ project.controls }}
      </p>
      <a
        v-if="project.demo"
        :href="project.demo"
        class="ml-auto inline-flex min-h-12 shrink-0 items-center rounded-full px-3 no-underline hover:bg-paper-2"
      >Plein écran<span class="sr-only">, sans la barre du site</span></a>
    </header>
    <div class="relative min-h-0 flex-1 bg-paper-2">
      <p
        v-if="!loaded"
        class="absolute inset-0 grid place-items-center text-ink-2"
        role="status"
      >
        Le jeu se charge…
      </p>
      <iframe
        ref="frame"
        :src="project.play"
        :title="project.title"
        allow="autoplay; fullscreen; gamepad"
        class="relative block h-full w-full border-0"
        @load="onLoad"
      />
    </div>
  </div>
</template>
