<script setup lang="ts">
const { identity } = useAppConfig()
</script>
<template>
  <div class="flex flex-wrap gap-2 sm:gap-3">
    <NuxtLink to="/cv" class="cv-link">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h6"/></svg>
      Voir le CV
    </NuxtLink>
    <a :href="identity.github" class="bg-paper-2 hover:bg-line">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .7a11.5 11.5 0 0 0-3.63 22.41c.58.1.79-.25.79-.55v-2.15c-3.21.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.3 1.19-3.1-.12-.29-.52-1.46.12-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.76.12 3.05.74.8 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.42.36.78 1.06.78 2.15v3.16c0 .31.21.66.8.55A11.5 11.5 0 0 0 12 .7"/></svg>GitHub
    </a>
    <a :href="identity.linkedin" class="bg-paper-2 hover:bg-line">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M2 2h20v20H2zM5 9v10h3V9zm1.5-4A1.6 1.6 0 1 0 6.5 8a1.6 1.6 0 0 0 0-3zM10 9v10h3v-5.5c0-2.6 3.2-2.8 3.2 0V19H19v-6c0-4.9-4.3-4.9-6-2.7V9z"/></svg>LinkedIn
    </a>
  </div>
</template>
<style scoped>
a { display: inline-flex; align-items: center; gap: .55rem; padding: .5rem 1.4rem; min-height: 3rem; border-radius: 999px; font-size: 1.05rem; box-shadow: var(--ds-cartel-shadow); }
.cv-link { background: var(--ds-accent); color: var(--ds-paper); font-weight: 600; }
.cv-link:hover { background: var(--ds-ink); color: var(--ds-paper); }
svg { width: 18px; height: 18px; }
@media (max-width: 480px), (min-width: 768px) and (max-width: 900px) { a { padding: .5rem .8rem; gap: .3rem; font-size: .95rem; } svg { width: 15px; height: 15px; } }
@media (max-width: 355px) { a { padding-inline: .6rem; } svg { display: none; } }
</style>
