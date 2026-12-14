<script setup lang="ts">
const { identity } = useAppConfig()
const { data: projects } = await useProjects()
const featured = computed(() => projects.value.filter(p => p.featured))

useSeoMeta({
  title: identity.role,
  titleTemplate: 'Pierre Nowak — %s',
  description: 'Pierre Nowak, développeur front-end spécialisé en Vue.js, Nuxt et TypeScript. Du design graphique et de l’UX aux design systems et à l’architecture front-end.',
  ogTitle: `${identity.name} — ${identity.role}`,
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
    <section class="hero mx-auto grid max-w-6xl items-center px-5 sm:px-8">
      <div data-living-obstacle>
        <p class="ds-label mb-5 flex items-center gap-3 font-medium">
          <span class="stripes" aria-hidden="true" /> Portfolio · 2026
        </p>
        <h1 class="ds-display">
          Pierre Nowak<span aria-hidden="true" class="text-[var(--ds-flare)]">.</span>
        </h1>
        <p class="ds-heading mt-4 text-accent text-[clamp(1.25rem,2.25vw,1.9rem)]">
          {{ identity.role }}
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
      <PortraitHorizon />
    </section>

    <section class="mx-auto max-w-6xl px-5 sm:px-8">
      <div class="mb-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-10" data-living-obstacle>
        <h2 class="ds-heading flex items-center gap-3 text-3xl sm:text-4xl">
          <span class="stripes" aria-hidden="true" /> Projets choisis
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
        J’ai commencé par le graphisme en 2009. Aujourd’hui, je travaille sur les composants et les outils
        qui permettent aux équipes de construire des interfaces cohérentes.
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
      <div class="lab grid items-center gap-6 overflow-hidden rounded-2xl border border-line p-6 sm:grid-cols-[1.4fr_1fr] sm:p-10" data-living-obstacle>
        <div>
          <p class="ds-label mb-4 flex items-center gap-3"><span class="stripes" aria-hidden="true" /> Note de terrain</p>
          <h2 class="ds-heading text-3xl sm:text-4xl">Ici, les bactéries sont innocentes.</h2>
          <p class="mt-4 max-w-md text-ink-2">
            Elles cherchent de quoi se nourrir et se divisent en silence. Pour les escarmouches, voyez plutôt du côté des drones.
            Dans le Lab, vous pouvez suspendre la simulation et observer chaque déplacement pas à pas.
          </p>
        </div>
        <FieldStation />
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero { padding-block: 4.5rem 4rem; grid-template-columns: 52% 48%; }
h1 { font-size: min(7vw, 5.15rem); letter-spacing: -.021em; font-weight: 690; }
.stripes {
  display: inline-block;
  width: 1.65rem;
  height: 1em;
  max-height: 1.4rem;
  margin-inline: .25rem;
  transform: skewX(-24deg);
  background: var(--ds-sunset);
  mask-image: repeating-linear-gradient(90deg, black 0 23%, transparent 23% 38.5%);
}
.lab {
  background: radial-gradient(ellipse at 75% 100%, color-mix(in srgb, var(--ds-horizon) 16%, transparent), transparent 70%), var(--ds-paper);
}
@media (min-width: 48rem) and (max-width: 62rem) {
  .hero { grid-template-columns: 54% 46%; }
  .hero .text-lg { font-size: 1rem; padding-right: 1rem; }
}
@media (max-width: 47.99rem) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 1rem; padding-block: 1.5rem 2.5rem; }
  .hero > :last-child { grid-row: 1; width: min(100%, 22rem); margin-inline: auto; justify-self: center; }
  .hero .ds-label { margin-bottom: .85rem; }
  .hero .text-lg { font-size: 1rem; margin-top: 1rem; }
  h1 { font-size: clamp(2.6rem, 12.8vw, 4.5rem); }
}
</style>
