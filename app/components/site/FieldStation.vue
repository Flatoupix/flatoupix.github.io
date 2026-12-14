<template>
  <figure class="garden-vignette">
    <NuxtLink
      to="/lab"
      class="group block rounded-[var(--ds-radius)] no-underline"
      aria-label="Explorer le Lab et manipuler le jardin vivant"
    >
      <div class="overflow-hidden rounded-[var(--ds-radius)] border border-line bg-paper-2/75 p-4 transition-colors group-hover:border-accent">
        <svg
          viewBox="0 0 320 190"
          class="mx-auto block w-full max-w-[18rem]"
          fill="none"
          role="img"
          aria-label="Aperçu du jardin vivant vu du dessus avec buissons fleuris, scarabées et papillon"
        >
          <ellipse cx="96" cy="96" rx="58" ry="30" fill="var(--garden-soil)" />
          <ellipse cx="228" cy="116" rx="64" ry="32" fill="var(--garden-soil)" />
          <!-- Touffes rondes Slidelish -->
          <path fill="var(--garden-grass)" d="M40 144 C36 136 33 128 37 125 C40 123 44 130 45 136 C46 128 48 120 52 120 C56 120 55 129 54 136 C57 130 61 124 65 126 C67 129 62 137 57 144 Z" />
          <path fill="var(--garden-grass)" d="M168 62 C164 54 162 47 166 44 C169 42 172 49 173 55 C174 47 176 40 180 40 C183 40 183 48 182 55 C185 49 189 43 192 46 C194 48 189 56 185 62 Z" />
          <!-- Buisson rond -->
          <circle cx="74" cy="76" r="24" fill="var(--garden-bush-1)" />
          <circle cx="100" cy="64" r="26" fill="var(--garden-bush-1)" />
          <circle cx="122" cy="82" r="22" fill="var(--garden-bush-1)" />
          <circle cx="96" cy="98" r="24" fill="var(--garden-bush-1)" />
          <circle cx="84" cy="74" r="6" fill="var(--garden-flower-yellow)" />
          <circle cx="84" cy="74" r="2.8" fill="var(--garden-flower-pink-soft)" />
          <circle cx="110" cy="84" r="5.5" fill="var(--garden-flower-yellow)" />
          <circle cx="110" cy="84" r="2.5" fill="var(--garden-flower-coral)" />
          <!-- Buisson étalé -->
          <circle cx="204" cy="116" r="20" fill="var(--garden-bush-2)" />
          <circle cx="230" cy="106" r="24" fill="var(--garden-bush-2)" />
          <circle cx="258" cy="116" r="20" fill="var(--garden-bush-2)" />
          <rect x="204" y="106" width="54" height="26" rx="13" fill="var(--garden-bush-2)" />
          <circle cx="222" cy="112" r="6" fill="var(--garden-flower-coral)" />
          <circle cx="222" cy="112" r="2.6" fill="var(--garden-flower-cream)" />
          <circle cx="246" cy="118" r="5.5" fill="var(--garden-flower-blue)" />
          <circle cx="246" cy="118" r="2.5" fill="var(--garden-flower-yellow)" />
          <!-- Scarabée bleu -->
          <g transform="translate(152 138) rotate(-22)">
            <circle cx="0" cy="0" r="9" fill="var(--garden-beetle-blue)" />
            <ellipse cx="7" cy="0" rx="4" ry="5" fill="var(--ds-ink)" opacity="0.45" />
            <circle cx="-3" cy="-3.5" r="1.6" fill="var(--garden-flower-cream)" />
            <circle cx="-3" cy="3.5" r="1.6" fill="var(--garden-flower-cream)" />
          </g>
          <!-- Papillon rose à pois jaunes -->
          <g transform="translate(226 58) rotate(18)">
            <ellipse cx="4" cy="-9" rx="8" ry="10" fill="var(--garden-butterfly-wing)" />
            <ellipse cx="4" cy="9" rx="8" ry="10" fill="var(--garden-butterfly-wing)" />
            <ellipse cx="-6" cy="-6" rx="6" ry="5.5" fill="var(--garden-butterfly-wing)" />
            <ellipse cx="-6" cy="6" rx="6" ry="5.5" fill="var(--garden-butterfly-wing)" />
            <circle cx="5" cy="-11" r="2" fill="var(--garden-flower-yellow)" />
            <circle cx="5" cy="11" r="2" fill="var(--garden-flower-yellow)" />
            <rect x="-8" y="-2.2" width="16" height="4.4" rx="2.2" fill="var(--garden-butterfly-body)" />
          </g>
        </svg>
      </div>
      <span class="mx-auto mt-4 flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 font-mono text-xs font-medium text-ink group-hover:border-accent group-hover:text-accent">
        Explorer le Lab <span aria-hidden="true">↗</span>
      </span>
    </NuxtLink>
  </figure>
</template>

<style scoped>
.garden-vignette {
  width: 100%;
  max-width: 20rem;
  margin-inline: auto;
}
</style>
