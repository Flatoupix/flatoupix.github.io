<script setup lang="ts">
import { contributionLabels, domainLabels } from '~/utils/projects'

const route = useRoute()
const slug = String(route.params.slug)
const { data: project } = await useAsyncData(`project-${slug}`, () => queryCollection('projects').path(`/projects/${slug}`).first())

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Projet introuvable', fatal: true })
}

const { data: all } = await useProjects()
const index = computed(() => all.value.findIndex(p => p.path === `/projets/${slug}`))
const next = computed(() => (all.value.length ? all.value[(index.value + 1) % all.value.length] : undefined))

useSeoMeta({
  title: project.value.title,
  description: project.value.tagline,
  ogTitle: `${project.value.title} · Pierre Nowak`,
  ogDescription: project.value.tagline,
})
</script>

<template>
  <article
    v-if="project"
    class="mx-auto max-w-6xl px-5 pt-12 sm:px-8 sm:pt-20"
  >
    <nav
      aria-label="Fil d'Ariane"
      class="mb-10 text-sm"
    >
      <NuxtLink to="/projets">
        ← Projets
      </NuxtLink>
    </nav>

    <header
      class="mb-12 max-w-4xl"
      data-living-obstacle
    >
      <p class="ds-label mb-4">
        {{ project.domains.map(d => domainLabels[d]).join(' · ') }} · {{ project.year }}
        <template v-if="project.specimen">
          · {{ project.specimen }}
        </template>
      </p>
      <h1 class="ds-display text-5xl sm:text-7xl">
        {{ project.title }}
      </h1>
      <p class="mt-6 max-w-2xl text-xl leading-relaxed text-ink-2">
        {{ project.tagline }}
      </p>
      <div class="mt-8 flex flex-wrap items-center gap-5">
        <PlayButton
          v-if="project.play"
          :path="`/projets/${slug}`"
          :title="project.title"
        />
        <UiArrowLink
          v-else-if="project.demo"
          :to="project.demo"
          external
        >
          {{ project.demo.includes('play.google.com') ? 'Google Play' : 'Voir la démo' }}
        </UiArrowLink>
        <UiArrowLink
          v-if="project.repo && project.visibility === 'public'"
          :to="project.repo"
          external
        >
          Code sur GitHub
        </UiArrowLink>
        <span
          v-if="project.visibility === 'private'"
          class="text-sm text-ink-3"
        >Dépôt privé</span>
      </div>
      <p
        v-if="project.playNote"
        class="mt-4 text-sm text-ink-2"
      >
        {{ project.playNote }}
      </p>
    </header>

    <div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div
        class="ds-prose"
        data-living-obstacle
      >
        <img v-if="project.image" :src="project.image" :alt="project.imageAlt" class="mb-8 w-full rounded-xl">
        <ContentRenderer :value="project" />
      </div>

      <aside
        class="h-fit ds-surface rounded-[var(--ds-radius)] p-5 lg:sticky lg:top-24"
        aria-label="Fiche technique"
        data-living-obstacle
      >
        <dl class="grid gap-5 text-sm">
          <div>
            <dt class="ds-label mb-1.5">
              État
            </dt>
            <dd><UiStatus :status="project.status" /></dd>
          </div>
          <div>
            <dt class="ds-label mb-1.5">
              Mode de contribution
            </dt>
            <dd>
              <ul class="flex flex-wrap gap-1.5">
                <li
                  v-for="mode in project.contribution"
                  :key="mode"
                >
                  <UiTag :tone="mode === 'unknown' ? 'neutral' : mode === 'agent-delegated' || mode === 'ai-assisted' ? 'signal' : 'accent'">
                    {{ contributionLabels[mode] }}
                  </UiTag>
                </li>
              </ul>
            </dd>
          </div>
          <div>
            <dt class="ds-label mb-1.5">
              Rôle de Pierre
            </dt>
            <dd class="text-ink-2">
              {{ project.humanRole }}
            </dd>
          </div>
          <div>
            <dt class="ds-label mb-1.5">
              Rôle de l'IA
            </dt>
            <dd class="text-ink-2">
              {{ project.aiRole }}
            </dd>
          </div>
          <div v-if="project.tech?.length">
            <dt class="ds-label mb-1.5">
              Technologies
            </dt>
            <dd>
              <ul class="flex flex-wrap gap-1.5">
                <li
                  v-for="t in project.tech"
                  :key="t"
                >
                  <UiTag>{{ t }}</UiTag>
                </li>
              </ul>
            </dd>
          </div>
        </dl>
        <p
          v-if="project.contributionToConfirm"
          class="mt-5 border-t border-line pt-4 text-xs text-ink-3"
        >
          La répartition du travail sur ce projet n'est pas encore documentée. Elle sera précisée plutôt que supposée.
        </p>
      </aside>
    </div>

    <nav
      v-if="next && next.path !== route.path"
      class="mt-20 border-t border-line pt-8"
      aria-label="Projet suivant"
    >
      <p class="ds-label mb-2">
        Projet suivant
      </p>
      <NuxtLink
        :to="next.path"
        class="ds-heading text-3xl no-underline hover:text-accent"
      >
        {{ next.title }} →
      </NuxtLink>
    </nav>
  </article>
</template>
