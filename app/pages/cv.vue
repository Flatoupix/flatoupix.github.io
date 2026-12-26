<script setup lang="ts">
definePageMeta({ layout: 'print' })

const { identity } = useAppConfig()
const { data: cv } = await useCv()
if (!cv.value) throw createError({ statusCode: 404, statusMessage: 'CV introuvable', fatal: true })

useSeoMeta({
  title: 'CV',
  description: `CV de Pierre Nowak — ${cv.value.headline}.`,
})

function print() {
  window.print()
}
</script>

<template>
  <div
    v-if="cv"
    class="cv-sheet mx-auto max-w-4xl px-5 py-10 sm:px-10"
  >
    <nav
      class="cv-toolbar mb-10 flex flex-wrap items-center gap-4 text-sm"
      aria-label="Actions"
    >
      <NuxtLink to="/parcours">
        ← Profil
      </NuxtLink>
      <a
        v-if="identity.cv"
        :href="identity.cv"
        class="ml-auto"
        download
      >Télécharger le PDF</a>
      <button
        type="button"
        class="rounded-full bg-ink inline-flex min-h-12 items-center px-5 text-paper hover:bg-accent"
        :class="{ 'ml-auto': !identity.cv }"
        @click="print"
      >
        Imprimer
      </button>
    </nav>

    <header class="cv-header grid gap-6 border-b border-ink pb-8 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h1 class="ds-display text-5xl sm:text-6xl">
          Pierre Nowak
        </h1>
        <p class="ds-heading mt-3 text-2xl text-accent">
          {{ cv.headline }}
        </p>
        <p class="mt-1 text-ink-2">
          {{ cv.subheadline }}
        </p>
      </div>
      <ul class="cv-contact grid content-start gap-1 text-sm sm:text-right">
        <li>{{ cv.region }}</li>
        <li><a :href="identity.linkedin">linkedin.com/in/pierrenowak</a></li>
        <li><a :href="identity.github">github.com/Flatoupix</a></li>
        <li><a href="https://flatoupix.github.io">flatoupix.github.io</a></li>
      </ul>
    </header>

    <section
      class="cv-section mt-8"
      aria-labelledby="cv-profil"
    >
      <h2
        id="cv-profil"
        class="ds-label mb-3"
      >
        Profil
      </h2>
      <p class="max-w-[72ch] text-lg leading-relaxed text-ink-2">
        {{ cv.summary }}
      </p>
      <ul class="mt-4 grid gap-2 sm:grid-cols-2">
        <li
          v-for="f in cv.focus"
          :key="f"
          class="relative pl-4 text-ink-2 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-accent"
        >
          {{ f }}
        </li>
      </ul>
    </section>

    <section
      class="cv-section mt-10"
      aria-labelledby="cv-experience"
    >
      <h2
        id="cv-experience"
        class="ds-label mb-6"
      >
        Expérience
      </h2>
      <CvExperience
        :experience="cv.experience"
        compact
      />
    </section>

    <section
      class="cv-section mt-10"
      aria-labelledby="cv-competences"
    >
      <h2
        id="cv-competences"
        class="ds-label mb-6"
      >
        Savoir-faire
      </h2>
      <CvExpertise :expertise="cv.expertise" />
    </section>

    <div class="cv-columns mt-10 grid gap-10 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <section aria-labelledby="cv-formation">
        <h2
          id="cv-formation"
          class="ds-label mb-4"
        >
          Formation
        </h2>
        <ul class="grid gap-4">
          <li
            v-for="e in cv.education"
            :key="e.title"
          >
            <p class="ds-heading">
              {{ e.title }}
            </p>
            <p class="text-sm text-ink-3">
              {{ e.school }} · {{ e.period }}
            </p>
            <p
              v-for="d in e.details"
              :key="d"
              class="mt-1 text-sm text-ink-2"
            >
              {{ d }}
            </p>
          </li>
        </ul>
      </section>
      <div class="grid content-start gap-8">
        <section aria-labelledby="cv-langues">
          <h2
            id="cv-langues"
            class="ds-label mb-3"
          >
            Langues
          </h2>
          <dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
            <template
              v-for="l in cv.languages"
              :key="l.name"
            >
              <dt class="font-medium">
                {{ l.name }}
              </dt>
              <dd class="text-ink-2">
                {{ l.level }}
              </dd>
            </template>
          </dl>
        </section>
        <section aria-labelledby="cv-certifications">
          <h2
            id="cv-certifications"
            class="ds-label mb-3"
          >
            Certifications
          </h2>
          <ul class="grid gap-1 text-sm text-ink-2">
            <li
              v-for="c in cv.certifications"
              :key="c"
            >
              {{ c }}
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style>
/* À l'écran, la feuille du CV est un cartel posé sur la prairie. */
.cv-sheet {
  width: calc(100% - 1.5rem);
  margin-block: 1.5rem;
  background: var(--ds-paper);
  border-radius: var(--ds-radius);
  box-shadow: var(--ds-cartel-shadow);
}

@media print {
  @page {
    size: A4;
    margin: 14mm 14mm 16mm;
  }
  html {
    /* Toujours imprimé en thème clair, sans fond. */
    --ds-paper: #fff;
    --ds-paper-2: #f3f3f3;
    --ds-ink: #111;
    --ds-ink-2: #333;
    --ds-ink-3: #666;
    --ds-line: #ccc;
    --ds-accent: #1d6b57;
    background: #fff !important;
    font-size: 9.5pt;
  }
  .cv-toolbar {
    display: none !important;
  }
  .cv-sheet {
    width: auto;
    max-width: none;
    margin: 0;
    padding: 0;
    background: none;
    border-radius: 0;
    box-shadow: none;
  }
  .cv-sheet a {
    color: inherit;
    text-decoration: none;
  }
  .cv-header {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .cv-contact {
    text-align: right;
  }
  .cv-job {
    grid-template-columns: 9rem minmax(0, 1fr);
  }
  /* Toute la largeur du papier sert : le CV tient sur trois pages. */
  .cv-section p,
  .cv-experience * {
    max-width: none;
  }
  .cv-experience,
  .cv-experience ol {
    gap: 1rem;
  }
  .cv-highlights {
    margin-top: 0.4rem;
    gap: 0.2rem;
  }
  .cv-section,
  .cv-columns {
    margin-top: 1.25rem;
  }
  .cv-section > h2 {
    margin-bottom: 0.75rem;
  }
  /* Un poste reste entier ; une entreprise peut s'étaler sur deux pages. */
  .cv-role {
    break-inside: avoid;
  }
  .cv-sheet h2 {
    break-after: avoid;
  }
  .cv-expertise {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.7rem 1.5rem;
  }
  /* Le PDF garde les outils et les lieux ; les phrases restent à l'écran. */
  .cv-expertise .cv-summary {
    display: none;
  }
  .cv-columns {
    grid-template-columns: 1.4fr 1fr;
    break-inside: avoid;
  }
  .ds-display {
    font-size: 30pt;
  }
}
</style>
