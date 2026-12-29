<script setup lang="ts">
const { identity } = useAppConfig()
const { data: projects } = await useProjects()
const featured = computed(() => projects.value.filter(p => p.featured))
const koniwa = computed(() => projects.value.find(p => p.path === '/projets/koniwa'))

useSeoMeta({
  title: identity.role,
  titleTemplate: 'Pierre Nowak — %s',
  description: 'Pierre Nowak, creative technologist. Développeur front-end Vue et TypeScript venu du design graphique, il conçoit des design systems, des outils et des jeux à essayer en ligne.',
  ogTitle: `${identity.name} — ${identity.role}`,
  ogDescription: 'Design graphique, UX, développement front-end et jeux jouables en un clic.',
})

const workshops = [
  { to: '/engineering', n: '01', title: 'Engineering', text: 'Design systems, architecture Vue et outils pour les équipes. Mon métier au quotidien.' },
  { to: '/agentic', n: '02', title: 'Agentic', text: 'Confier du code à des agents, puis vérifier ce qu’ils rendent.' },
  { to: '/game-lab', n: '03', title: 'Game Lab', text: 'Un geste, une règle, une partie : ce que j’apprends en fabriquant des jeux.' },
  { to: '/product-lab', n: '04', title: 'Product Lab', text: 'Des applications qui partent d’un usage réel, pour bouger, choisir ou apprendre.' },
]
</script>

<template>
  <div>
    <section class="hero mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8">
      <div data-living-obstacle>
        <p class="ds-label mb-5 flex items-center gap-2.5 font-medium">
          <span class="botanical-mark" aria-hidden="true" /> Portfolio · 2026
        </p>
        <h1 class="ds-display">
          Pierre Nowak<span aria-hidden="true" class="text-signal">.</span>
        </h1>
        <p class="ds-heading mt-4 text-accent text-[clamp(1.25rem,2.25vw,1.9rem)]">
          {{ identity.role }}
        </p>
        <p class="job mt-2 text-lg font-medium">
          {{ identity.job }}
        </p>
        <p class="mt-6 max-w-[30rem] text-lg leading-relaxed text-ink-2">
          Je dessine, je code et je fabrique des prototypes pour voir si une idée tient debout.
          Au travail, un design system en Vue et TypeScript. À côté, des jeux et des outils
          que vous pouvez essayer ici.
        </p>
        <ProfileLinks class="mt-8" />
      </div>
      <PortraitHorizon />
    </section>

    <section class="mx-auto max-w-6xl px-7 sm:px-8">
      <div class="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h2 class="ds-flag ds-heading flex items-center gap-3 text-3xl sm:text-4xl">
          <span class="botanical-mark" aria-hidden="true" /> Projets choisis
        </h2>
        <UiArrowLink class="inline-flex min-h-12 items-center rounded-full bg-paper px-5 shadow-[var(--ds-cartel-shadow)]" to="/projets">
          Tous les projets ({{ projects.length }})
        </UiArrowLink>
      </div>
      <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(project, i) in featured" :key="project.path">
          <ProjectCard :project="project" :index="i" />
        </li>
      </ul>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-7 sm:px-8">
      <div class="ds-tilt" data-living-obstacle>
        <h2 class="ds-heading mb-8 text-3xl sm:text-4xl">
          Trajectoire
        </h2>
        <TrajectoryStrip />
        <p class="mt-5 max-w-2xl text-lg text-ink-2">
          J’ai commencé par le graphisme, j’y ai ajouté l’UX, puis le code. Je me sers des trois quand
          je construis un composant ou un jeu.
        </p>
        <UiArrowLink class="mt-4" to="/parcours">Voir le profil complet</UiArrowLink>
      </div>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-7 sm:px-8">
      <h2 class="ds-flag ds-heading mb-8 text-3xl sm:text-4xl">
        Ateliers
      </h2>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="w in workshops"
          :key="w.to"
        >
          <NuxtLink
            :to="w.to"
            class="ds-tag-card block h-full border border-line p-5 no-underline motion-safe:transition-colors hover:border-sage"
            data-living-obstacle
          >
            <span class="ds-label">Atelier {{ w.n }}</span>
            <span class="ds-heading mt-3 block text-2xl">{{ w.title }}</span>
            <span class="mt-2 block text-sm text-ink-2">{{ w.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-7 sm:px-8">
      <div class="ds-tag-card grid items-center gap-6 border border-line p-5 sm:grid-cols-[9rem_minmax(0,1fr)]" data-living-obstacle>
        <img src="/music/kaelis.webp" width="720" height="720" alt="Pochette de K.A.E.L.I.S." class="aspect-square w-full max-w-40 rounded object-cover" loading="lazy">
        <div>
          <p class="ds-label">GraduX · Création musicale</p>
          <h2 class="ds-heading mt-2 text-3xl sm:text-4xl">Musique</h2>
          <p class="mt-3 max-w-xl text-ink-2">Albums conceptuels, compositions et univers sonores. De la science-fiction de K.A.E.L.I.S. aux explorations synthwave et metal.</p>
          <UiArrowLink class="mt-4" to="/musique">Découvrir les projets musicaux</UiArrowLink>
        </div>
      </div>
    </section>

    <section class="mx-auto mt-24 max-w-6xl px-7 sm:px-8">
      <div class="lab ds-tilt-back mx-auto max-w-3xl p-4 sm:p-10" data-living-obstacle>
        <div>
          <p class="ds-label mb-4 flex items-center gap-2.5"><span class="botanical-mark" aria-hidden="true" /> Le décor</p>
          <h2 class="ds-heading text-3xl sm:text-4xl">Ce jardin est un jeu.</h2>
          <p class="mt-4 max-w-md text-ink-2">
            Les buissons et les insectes qui bougent derrière ces pages viennent de Koniwa, mon jeu de détente.
            Dans le jeu, on peut les toucher et remplir un carnet.
          </p>
          <PlayButton v-if="koniwa?.play" class="mt-6" :path="koniwa.path" :title="koniwa.title" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  padding-block: 4rem 3.5rem;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
}
h1 {
  font-size: min(5.6vw, 4.6rem);
}
.botanical-mark {
  display: inline-block;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 999px;
  background: var(--ds-accent);
  box-shadow: 0.9rem 0 0 -0.14rem var(--ds-signal);
  margin-right: 0.85rem;
}
.lab {
  background: color-mix(in srgb, var(--ds-paper-2) 45%, var(--ds-paper));
}
@media (max-width: 60rem) {
  .hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    padding-block: 2rem 2.5rem;
  }
  h1 {
    font-size: clamp(2.6rem, 11vw, 4.2rem);
  }
}
</style>
