<script setup lang="ts">
import { OBSERVATIONS } from '~/composables/useObservationLog'
import { livingModeLabels, type LivingMode } from '~/composables/useLivingSettings'

useSeoMeta({
  title: 'Lab — écosystème',
  description: 'Le moteur de simulation qui habite ce portfolio : espèces, comportements, règles et carnet d\'observations.',
})

const { mode, setMode, init } = useLivingSettings()
const { found, load, clear } = useObservationLog()
onMounted(() => {
  init()
  load()
})
const modes: LivingMode[] = ['alive', 'calm', 'off']

const species = [
  { name: 'Scarabées bleus', text: 'Ronds et curieux : ils errent entre les touffes, contournent le contenu et viennent voir le curseur.' },
  { name: 'Abeilles', text: 'Elles butinent en petit essaim, gardent leurs distances et essaiment quand les graines abondent.' },
  { name: 'Scarabées biscornus', text: 'Collectent les graines et font grandir de petits buissons fleuris jusqu’à pleine floraison.' },
  { name: 'Papillons & scarabées rouges', text: 'Vifs et colorés : ils traversent la clairière par saccades. De temps à autre, un papillon mauve apparaît.' },
  { name: 'Hérisson', text: 'Discret et rapide : il trottine d’un buisson à l’autre et peut être appelé dans le terrarium.' },
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24">
    <UiSectionHeading
      eyebrow="Lab · Jardin vivant"
      title="Écosystème"
      :level="1"
    >
      Un moteur Canvas 2D générique, écrit pour ce site : des espèces du jardin composées de comportements réutilisables,
      des touffes stables et des silhouettes vectorielles inspirées de Slidelish. En dehors du Lab, il anime la prairie derrière chaque page.
    </UiSectionHeading>

    <LabEcosystem v-if="mode !== 'off'" />
    <div v-else class="ds-surface rounded-xl p-6">
      <p>La simulation est arrêtée.</p>
      <button type="button" class="mt-4 rounded-lg bg-ink px-4 py-2 text-paper" @click="setMode('alive')">
        Activer l’écosystème
      </button>
    </div>
    <nav aria-label="Autres laboratoires" class="ds-cartel mt-8 flex w-fit max-w-full flex-wrap gap-6 px-5 py-3">
      <UiArrowLink to="/game-lab">Game Lab</UiArrowLink>
      <UiArrowLink to="/product-lab">Product Lab</UiArrowLink>
    </nav>

    <div class="mt-16 grid gap-12 lg:grid-cols-2">
      <section
        aria-labelledby="especes"
        data-living-obstacle
      >
        <h2
          id="especes"
          class="ds-heading mb-6 text-2xl"
        >
          Espèces
        </h2>
        <dl class="grid gap-4">
          <div
            v-for="s in species"
            :key="s.name"
          >
            <dt class="ds-heading">
              {{ s.name }}
            </dt>
            <dd class="text-ink-2">
              {{ s.text }}
            </dd>
          </div>
        </dl>
      </section>

      <section
        aria-labelledby="reglages"
        data-living-obstacle
      >
        <h2
          id="reglages"
          class="ds-heading mb-6 text-2xl"
        >
          Réglages du site
        </h2>
        <p class="mb-4 text-ink-2">
          Choisissez comment l'écosystème se comporte sur le site. Le mode arrêté suspend aussi le Lab. Le réglage est mémorisé.
          Si votre système demande de réduire les animations, il est arrêté par défaut.
        </p>
        <div
          role="radiogroup"
          aria-label="Mode de l'écosystème"
          class="inline-flex overflow-hidden rounded border border-line"
        >
          <button
            v-for="m in modes"
            :key="m"
            type="button"
            role="radio"
            :aria-checked="mode === m"
            class="px-4 py-2 text-sm aria-checked:bg-ink aria-checked:text-paper"
            @click="setMode(m)"
          >
            {{ livingModeLabels[m] }}
          </button>
        </div>
        <ul class="mt-6 space-y-1.5 text-sm text-ink-2">
          <li>Aucun son, jamais.</li>
          <li>Le canvas est derrière le contenu et n'intercepte aucun clic sur un lien ou un bouton.</li>
          <li>Simulation suspendue quand l'onglet est masqué, plafonnée à 30 images par seconde.</li>
          <li>Moteur chargé après l'affichage de la page, uniquement s'il est activé.</li>
        </ul>
      </section>
    </div>

    <section
      id="carnet"
      class="mt-16"
      aria-labelledby="carnet-titre"
    >
      <div class="ds-cartel mb-6 flex flex-wrap items-end justify-between gap-4 px-5 py-3">
        <h2
          id="carnet-titre"
          class="ds-heading text-2xl"
        >
          Carnet d'observations · {{ found.length }}/{{ Object.keys(OBSERVATIONS).length }}
        </h2>
        <button
          v-if="found.length"
          type="button"
          class="text-sm underline underline-offset-4"
          @click="clear"
        >
          Effacer le carnet
        </button>
      </div>
      <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="o in Object.values(OBSERVATIONS)"
          :key="o.id"
          class="ds-surface rounded-[var(--ds-radius)] p-4"
          :class="{ 'border-dashed': !found.includes(o.id) }"
        >
          <template v-if="found.includes(o.id)">
            <p class="ds-heading">
              {{ o.title }}
            </p>
            <p class="mt-1 text-sm text-ink-2">
              {{ o.description }}
            </p>
          </template>
          <template v-else>
            <p class="ds-heading text-ink-3">
              ???
            </p>
            <p class="mt-1 text-sm text-ink-2">
              Observation non découverte.
            </p>
          </template>
        </li>
      </ul>
    </section>
  </div>
</template>
