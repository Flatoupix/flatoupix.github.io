<script setup lang="ts">
// Page éditeur conservée de l'ancien site racine (Game Dave).
useSeoMeta({
  title: 'Crazy Popping Catz — Game Dave',
  titleTemplate: '%s',
  description: 'Crazy Popping Catz, le jeu d\'arcade de Game Dave. Assistance et politique de confidentialité.',
})
</script>

<template>
  <div class="mx-auto max-w-2xl px-5 py-20 sm:px-8">
    <div
      class="ds-surface rounded-[var(--ds-radius)] p-8"
      data-living-obstacle
    >
      <p class="ds-label">
        Game Dave
      </p>
      <h1 class="ds-display mt-3 text-5xl">
        Crazy Popping Catz
      </h1>
      <p class="mt-5 text-lg leading-relaxed text-ink-2">
        Éclate les chats qui tombent du ciel, accumule les points et relève le défi en mode Normal ou Sudden Death.
      </p>
      <nav
        aria-label="Informations et assistance"
        class="mt-8 flex flex-wrap gap-3"
      >
        <a
          href="https://play.google.com/store/apps/details?id=com.game.dave"
          class="rounded-full bg-ink inline-flex min-h-12 items-center px-5 text-paper no-underline hover:bg-accent"
        >Google Play</a>
        <a
          href="https://flatoupix.github.io/crazy-popping-catz-privacy/"
          class="rounded-full border-2 border-ink inline-flex min-h-12 items-center px-5 no-underline hover:border-accent hover:text-accent"
        >Confidentialité</a>
        <a
          href="https://github.com/Flatoupix/crazy-popping-catz-privacy/issues"
          class="rounded-full border-2 border-ink inline-flex min-h-12 items-center px-5 no-underline hover:border-accent hover:text-accent"
        >Assistance</a>
      </nav>
      <p class="mt-8 text-sm text-ink-3">
        En savoir plus sur la conception du jeu :
        <NuxtLink to="/projets/crazy-popping-catz">
          fiche projet
        </NuxtLink>.
      </p>
    </div>
  </div>
</template>
