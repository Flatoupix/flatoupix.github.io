<template>
  <figure class="station">
    <div class="survey" aria-hidden="true">
      <span v-for="i in 4" :key="i">+</span>
    </div>
    <NuxtLink to="/lab" class="group relative block rounded-lg" aria-label="Explorer le Lab et manipuler l’écosystème">
      <picture>
        <source media="(max-width: 640px)" srcset="/images/station-560.webp">
        <img src="/images/station-960.webp" width="960" height="774" alt="Îlot miniature avec station de recherche, cascade et robots explorateurs" fetchpriority="high">
      </picture>
      <span class="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 font-mono text-xs font-medium group-hover:border-accent group-hover:text-accent">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 0v6m0 12v6M0 12h6m12 0h6"/></svg>
        Explorer le Lab <span aria-hidden="true">↗</span>
      </span>
    </NuxtLink>
  </figure>
</template>

<style scoped>
.station { position: relative; isolation: isolate; width: 100%; max-width: 33rem; margin-inline: auto; }
.station::before {
  content: ""; position: absolute; inset: -10% -7%; z-index: -1;
  background: radial-gradient(var(--ds-ink-3) .9px, transparent 1px) center / 17px 17px;
  opacity: .43; mask-image: radial-gradient(ellipse, black 44%, transparent 73%);
}
img { width: 94%; margin-inline: auto; filter: drop-shadow(0 16px 13px rgb(22 46 32 / 10%)); }
.survey { position: absolute; inset: 5% 0 13%; display:grid; grid-template-columns: 1fr auto; align-content: space-between; font: 18px var(--ds-font-mono); color: var(--ds-ink-3); }
</style>
