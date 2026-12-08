<script setup lang="ts">
const { identity } = useAppConfig()
</script>

<template>
  <footer class="relative z-[1] mt-24 border-t border-line bg-paper">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[2fr_1fr_1fr]">
      <div>
        <p class="ds-heading text-xl">
          Pierre Nowak
        </p>
        <p class="mt-2 max-w-sm text-sm text-ink-2">
          Lead Frontend & Design System. Du design graphique à l'architecture, avec le produit en ligne de mire.
        </p>
      </div>
      <div>
        <p class="ds-label mb-3">
          Ailleurs
        </p>
        <ul class="space-y-1.5 text-sm">
          <li><a :href="identity.linkedin">LinkedIn</a></li>
          <li><a :href="identity.github">GitHub</a></li>
          <li>
            <NuxtLink to="/cv">
              CV
            </NuxtLink>
          </li>
        </ul>
      </div>
      <div>
        <p class="ds-label mb-3">
          Ce site
        </p>
        <ul class="space-y-1.5 text-sm">
          <li>
            <NuxtLink to="/lab">
              Lab — écosystème
            </NuxtLink>
          </li>
          <li><a :href="identity.repository">Code source</a></li>
          <li>
            <NuxtLink to="/games/crazy-popping-catz">
              Game Dave — Crazy Popping Catz
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
    <p class="mx-auto max-w-6xl px-5 pb-8 text-xs text-ink-3 sm:px-8">
      Nuxt · Vue 3 · TypeScript · Tailwind CSS · Canvas 2D. Aucun traceur, aucune police chargée depuis un service tiers.
    </p>
  </footer>
</template>
