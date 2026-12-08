<script setup lang="ts">
const { identity } = useAppConfig()
const { data: projects } = await useProjects()
const featured = computed(() => projects.value.filter(p => p.featured))

useSeoMeta({
  title: 'Développeur front-end, vers le Lead Frontend',
  titleTemplate: 'Pierre Nowak — %s',
  description: 'Pierre Nowak, développeur front-end Vue 3 / Nuxt / TypeScript venu du design graphique et de l\'UX. Design systems, Developer Experience, expérimentations agentiques.',
  ogTitle: 'Pierre Nowak — Développeur front-end',
  ogDescription: 'Vue 3, Nuxt, TypeScript, design systems et Developer Experience. Du design graphique à l\'architecture front-end.',
})

const workshops = [
  { to: '/engineering', n: '01', title: 'Engineering', text: 'Architecture front-end, design systems, DX, accessibilité, qualité.' },
  { to: '/agentic', n: '02', title: 'Agentic', text: 'Faire produire du logiciel par des agents, et le vérifier sur preuves.' },
  { to: '/game-lab', n: '03', title: 'Game Lab', text: 'Jeux, prototypes et mécaniques — Construct 3, Godot, web.' },
  { to: '/product-lab', n: '04', title: 'Product Lab', text: 'Usages, gamification et aide à la décision.' },
]
</script>

<template>
  <div>
    <section class="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-28">
      <div
        class="max-w-4xl"
        data-living-obstacle
      >
        <p class="ds-label mb-6">
          Pierre Nowak · Flatoupix
        </p>
        <h1 class="ds-display text-[clamp(2.8rem,9vw,6.5rem)]">
          Je conçois des interfaces <span class="text-accent">et</span> les systèmes qui les font durer.
        </h1>
        <p class="mt-8 max-w-2xl text-xl leading-relaxed text-ink-2">
          Développeur front-end venu du design graphique et de l'UX, spécialisé dans l'écosystème
          <strong class="font-medium text-ink">Vue 3, Nuxt et TypeScript</strong>. Design systems, Developer Experience,
          et un pont permanent entre technique, design et produit. Je me dirige vers un rôle de
          <strong class="font-medium text-ink">Lead Frontend / Tech Lead Front</strong>.
        </p>
        <div class="mt-10 flex flex-wrap items-center gap-3">
          <a
            :href="identity.linkedin"
            class="rounded-full bg-ink px-5 py-2.5 font-medium text-paper no-underline hover:bg-accent"
          >LinkedIn</a>
          <a
            :href="identity.github"
            class="rounded-full border border-ink px-5 py-2.5 font-medium text-ink no-underline hover:border-accent hover:text-accent"
          >GitHub</a>
          <a
            v-if="identity.cv"
            :href="identity.cv"
            class="rounded-full border border-ink px-5 py-2.5 font-medium text-ink no-underline hover:border-accent hover:text-accent"
          >CV (PDF)</a>
          <NuxtLink
            v-else
            to="/parcours"
            class="rounded-full border border-ink px-5 py-2.5 font-medium text-ink no-underline hover:border-accent hover:text-accent"
          >Parcours</NuxtLink>
        </div>
      </div>
    </section>

    <section
      class="mx-auto max-w-6xl px-5 sm:px-8"
      aria-labelledby="essentiel"
    >
      <h2
        id="essentiel"
        class="ds-label mb-4"
      >
        L'essentiel en deux minutes
      </h2>
      <div
        class="grid gap-px overflow-hidden rounded-[var(--ds-radius)] border border-line bg-line md:grid-cols-3"
        data-living-obstacle
      >
        <div class="bg-paper p-6">
          <p class="ds-heading text-xl">
            Ce que je fais
          </p>
          <p class="mt-3 text-ink-2">
            Des applications Vue et Nuxt en TypeScript, des composants et des design tokens partagés, l'outillage qui rend une équipe rapide et sereine.
          </p>
        </div>
        <div class="bg-paper p-6">
          <p class="ds-heading text-xl">
            D'où je viens
          </p>
          <p class="mt-3 text-ink-2">
            Du design graphique en 2009, puis de l'UX/UI. Je parle la langue des designers et celle des développeurs, et je traduis entre les deux.
          </p>
        </div>
        <div class="bg-paper p-6">
          <p class="ds-heading text-xl">
            Ce que j'explore
          </p>
          <p class="mt-3 text-ink-2">
            Le développement agentique, l'IA locale, le game design. Mes projets personnels disent honnêtement qui a écrit quoi.
          </p>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 class="ds-heading text-3xl sm:text-4xl">
          Sélection
        </h2>
        <UiArrowLink to="/projets">
          Tous les projets ({{ projects.length }})
        </UiArrowLink>
      </div>
      <ul class="grid gap-4 sm:grid-cols-2">
        <li
          v-for="(project, i) in featured"
          :key="project.path"
        >
          <ProjectCard
            :project="project"
            :index="i"
          />
        </li>
      </ul>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <h2 class="ds-heading mb-8 text-3xl sm:text-4xl">
        Trajectoire
      </h2>
      <TrajectoryStrip />
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <h2 class="ds-heading mb-8 text-3xl sm:text-4xl">
        Ateliers
      </h2>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="w in workshops"
          :key="w.to"
        >
          <NuxtLink
            :to="w.to"
            class="block h-full ds-surface rounded-[var(--ds-radius)] p-5 no-underline transition-colors hover:border-ink-3"
            data-living-obstacle
          >
            <span class="ds-label">Atelier {{ w.n }}</span>
            <span class="ds-heading mt-3 block text-2xl">{{ w.title }}</span>
            <span class="mt-2 block text-sm text-ink-2">{{ w.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <div
        class="grid gap-6 rounded-[var(--ds-radius)] border border-dashed border-ink-3 bg-paper/90 p-6 sm:grid-cols-[1fr_auto] sm:items-center"
        data-living-obstacle
      >
        <div>
          <p class="ds-label">
            Note de terrain
          </p>
          <p class="mt-2 max-w-2xl text-ink-2">
            Ce site est habité. Des explorateurs, des bâtisseurs, des mites et deux factions de drones vivent dans ses marges,
            contournent le contenu et réagissent à votre curseur. Ils dorment la nuit. Le bouton en haut de page les calme ou les arrête.
          </p>
        </div>
        <UiArrowLink to="/lab">
          Observer l'écosystème
        </UiArrowLink>
      </div>
    </section>
  </div>
</template>
