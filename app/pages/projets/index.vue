<script setup lang="ts">
import {
  contributionLabels,
  domainLabels,
  facetCounts,
  filterProjects,
  parseFilter,
  statusLabels,
  statusOrder,
  type ContributionMode,
  type ProjectDomain,
  type ProjectStatus,
} from '~/utils/projects'

useSeoMeta({
  title: 'Projets',
  description: 'Jeux, outils et expérimentations produit de Pierre Nowak, avec statut et contribution exacte (personnelle, assistée par IA ou déléguée à des agents).',
})

const { data: projects } = await useProjects()
const route = useRoute()
const router = useRouter()

const domains = Object.keys(domainLabels) as ProjectDomain[]
const contributions = Object.keys(contributionLabels) as ContributionMode[]
const facets = computed(() => facetCounts(projects.value))
const techs = computed(() => Object.keys(facets.value.tech).sort((a, b) => a.localeCompare(b, 'fr')))

const filters = computed(() => ({
  domain: parseFilter(route.query.domaine, domains),
  status: parseFilter(route.query.statut, statusOrder),
  contribution: parseFilter(route.query.contribution, contributions),
  tech: parseFilter(route.query.tech, techs.value),
}))

const visible = computed(() => filterProjects(projects.value, filters.value))
const active = computed(() => Object.values(filters.value).some(Boolean))

function update(key: string, value: string) {
  const query = { ...route.query, [key]: value || undefined }
  router.replace({ query })
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
    <UiSectionHeading
      eyebrow="Catalogue"
      title="Projets"
      :level="1"
    >
      Jeux, outils et expérimentations produit. Chaque fiche indique son état d'avancement et qui a fait quoi :
      code personnel, assistance de l'IA, implémentation déléguée à des agents, ou contribution encore à préciser.
    </UiSectionHeading>

    <form
      class="mb-8 grid gap-3 ds-surface rounded-[var(--ds-radius)] p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.5fr]"
      aria-label="Filtrer les projets"
      data-living-obstacle
      @submit.prevent
    >
      <label class="grid min-w-0 gap-1 text-sm">
        <span class="ds-label">Domaine</span>
        <select
          class="w-full min-w-0 truncate rounded border border-line bg-paper px-2 py-1.5"
          :value="filters.domain ?? ''"
          @change="update('domaine', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Tous</option>
          <option
            v-for="d in domains"
            :key="d"
            :value="d"
            :disabled="!facets.domain[d]"
          >{{ domainLabels[d] }} ({{ facets.domain[d] ?? 0 }})</option>
        </select>
      </label>
      <label class="grid min-w-0 gap-1 text-sm">
        <span class="ds-label">Technologie</span>
        <select
          class="w-full min-w-0 truncate rounded border border-line bg-paper px-2 py-1.5"
          :value="filters.tech ?? ''"
          @change="update('tech', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Toutes</option>
          <option
            v-for="t in techs"
            :key="t"
            :value="t"
          >{{ t }} ({{ facets.tech[t] }})</option>
        </select>
      </label>
      <label class="grid min-w-0 gap-1 text-sm">
        <span class="ds-label">Maturité</span>
        <select
          class="w-full min-w-0 truncate rounded border border-line bg-paper px-2 py-1.5"
          :value="filters.status ?? ''"
          @change="update('statut', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Toutes</option>
          <option
            v-for="s in statusOrder"
            :key="s"
            :value="s"
            :disabled="!facets.status[s]"
          >{{ statusLabels[s as ProjectStatus] }} ({{ facets.status[s] ?? 0 }})</option>
        </select>
      </label>
      <label class="grid min-w-0 gap-1 text-sm">
        <span class="ds-label">Contribution</span>
        <select
          class="w-full min-w-0 truncate rounded border border-line bg-paper px-2 py-1.5"
          :value="filters.contribution ?? ''"
          @change="update('contribution', ($event.target as HTMLSelectElement).value)"
        >
          <option value="">Toutes</option>
          <option
            v-for="c in contributions"
            :key="c"
            :value="c"
            :disabled="!facets.contribution[c]"
          >{{ contributionLabels[c] }} ({{ facets.contribution[c] ?? 0 }})</option>
        </select>
      </label>
    </form>

    <p
      class="ds-cartel mb-6 flex w-fit max-w-full flex-wrap items-center gap-4 px-4 py-2 text-sm text-ink-2"
      aria-live="polite"
    >
      <span>{{ visible.length }} projet{{ visible.length > 1 ? 's' : '' }}</span>
      <button
        v-if="active"
        type="button"
        class="underline underline-offset-4"
        @click="router.replace({ query: {} })"
      >
        Réinitialiser les filtres
      </button>
    </p>

    <ul
      v-if="visible.length"
      class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      <li
        v-for="(project, i) in visible"
        :key="project.path"
      >
        <ProjectCard
          :project="project"
          :index="i"
        />
      </li>
    </ul>
    <p
      v-else
      class="ds-cartel w-fit max-w-full text-ink-2"
    >
      Aucun projet ne correspond à ces filtres.
    </p>
  </div>
</template>
