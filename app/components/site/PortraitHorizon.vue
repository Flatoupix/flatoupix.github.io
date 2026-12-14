<template>
  <div class="hero-visual">
    <div
      class="portrait-frame"
      data-living-obstacle
    >
      <img
        src="/images/pierre-nowak.webp"
        alt="Portrait de Pierre Nowak"
        width="800"
        height="1000"
        fetchpriority="high"
      >
    </div>

    <div
      class="garden-panel"
      data-living-obstacle
    >
      <ClientOnly>
        <GardenStage />
        <template #fallback>
          <div
            class="garden-fallback rounded-[var(--ds-radius)] border border-line bg-paper-2/65"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 360 270"
              class="h-full w-full"
              fill="none"
            >
              <ellipse cx="86" cy="92" rx="48" ry="26" fill="var(--garden-soil)" />
              <ellipse cx="268" cy="198" rx="54" ry="28" fill="var(--garden-soil)" />
              <circle cx="64" cy="76" r="22" fill="var(--garden-bush-1)" />
              <circle cx="88" cy="64" r="24" fill="var(--garden-bush-1)" />
              <circle cx="108" cy="82" r="21" fill="var(--garden-bush-1)" />
              <circle cx="84" cy="94" r="22" fill="var(--garden-bush-1)" />
              <circle cx="244" cy="194" r="19" fill="var(--garden-bush-2)" />
              <circle cx="268" cy="184" r="22" fill="var(--garden-bush-2)" />
              <circle cx="294" cy="194" r="18" fill="var(--garden-bush-2)" />
              <circle cx="76" cy="72" r="6" fill="var(--garden-flower-yellow)" />
              <circle cx="96" cy="84" r="5" fill="var(--garden-flower-pink)" />
              <circle cx="266" cy="188" r="6" fill="var(--garden-flower-coral)" />
              <circle cx="288" cy="194" r="5" fill="var(--garden-flower-cream)" />
            </svg>
          </div>
        </template>
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped>
.hero-visual {
  display: grid;
  grid-template-columns: minmax(8.5rem, 10.5rem) minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
}

.portrait-frame {
  overflow: hidden;
  border-radius: var(--ds-radius);
  border: 1px solid var(--ds-line);
  background: var(--ds-paper-2);
  aspect-ratio: 4 / 5;
}

.portrait-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 26%;
}

.garden-fallback {
  aspect-ratio: 4 / 3;
  width: 100%;
  min-height: 215px;
}

@media (max-width: 34rem) {
  .hero-visual {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }
  .portrait-frame {
    width: min(10.5rem, 44vw);
    aspect-ratio: 1;
    border-radius: 999px;
    margin-inline: auto;
  }
}
</style>
