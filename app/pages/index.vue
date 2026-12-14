<script setup lang="ts">
const { data: projects } = await useProjects()
const featured = computed(() => projects.value.filter(p => p.featured))

useSeoMeta({
  title: 'Lead Frontend & Design System',
  titleTemplate: 'Pierre Nowak — %s',
  description: 'Pierre Nowak, Lead Frontend & Design System (Vue, Nuxt, TypeScript) venu du design graphique et de l\'UX. Design systems, Developer Experience, expérimentations agentiques.',
  ogTitle: 'Pierre Nowak — Lead Frontend & Design System',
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
    <section class="hero mx-auto grid max-w-6xl items-center gap-9 px-5 py-12 sm:px-8 lg:gap-0 lg:py-16">
      <div data-living-obstacle>
        <p class="ds-label mb-5 flex items-center gap-3 font-medium">
          <span class="h-0.5 w-8 bg-[var(--ds-flare)]" /> Portfolio · 2026
        </p>
        <h1 class="ds-display">
          Pierre Nowak<span aria-hidden="true" class="text-[var(--ds-flare)]">.</span>
        </h1>
        <p class="ds-heading mt-4 text-[clamp(1.25rem,2.25vw,1.9rem)]">
          Lead Frontend &amp; Design System
        </p>
        <p class="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-2">
          Du design graphique à l’architecture front-end, je fais le lien entre UX, produit et développement.
          Chez Maisons du Monde, j’accompagne les équipes qui utilisent et font évoluer le design system.
        </p>
        <p class="mt-5 flex items-center gap-3 font-mono text-sm font-medium">
          Vue 3 <span aria-hidden="true" class="text-signal">/</span> Nuxt <span aria-hidden="true" class="text-signal">/</span> TypeScript
        </p>
        <ProfileLinks class="mt-8" />
      </div>
      <FieldStation />
    </section>

    <section class="mx-auto max-w-6xl px-5 sm:px-8">
      <div class="mb-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-10" data-living-obstacle>
        <h2 class="ds-heading flex items-center gap-3 text-3xl sm:text-4xl">
          <span aria-hidden="true" class="font-mono text-[var(--ds-flare)]">+</span> Projets choisis
        </h2>
        <UiArrowLink to="/projets">
          Tous les projets ({{ projects.length }})
        </UiArrowLink>
      </div>
      <ul class="grid gap-5 md:grid-cols-3">
        <li v-for="(project, i) in featured" :key="project.path">
          <ProjectCard :project="project" :index="i" />
        </li>
      </ul>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <h2 class="ds-heading mb-8 text-3xl sm:text-4xl">
        Trajectoire
      </h2>
      <TrajectoryStrip />
      <p class="mt-5 max-w-2xl text-lg text-ink-2" data-living-obstacle>
        Depuis mes débuts dans le graphisme en 2009, je me rapproche du travail des équipes qui fabriquent les interfaces.
        Je cherche aujourd’hui un rôle de Lead Frontend ou de Tech Lead Front.
      </p>
      <UiArrowLink class="mt-4" to="/parcours">Voir le parcours</UiArrowLink>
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

<style scoped>
.hero { overflow: clip; }
h1 { font-size: clamp(2.6rem, 12.3vw, 5.2rem); letter-spacing: -.021em; font-weight: 690; }
@media (min-width: 62rem) {
  .hero { grid-template-columns: 52% 48%; }
  h1 { font-size: min(7vw, 5.15rem); }
}
@media (min-width: 40rem) and (max-width: 61.99rem) {
  .hero { grid-template-columns: 55% 45%; gap: 0; }
  h1 { font-size: 7vw; }
  .hero .text-lg { font-size: 1rem; padding-right: 1rem; }
}
</style>
