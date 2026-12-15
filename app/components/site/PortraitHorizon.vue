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
  </div>
</template>

<style scoped>
/* Le portrait seul, posé sur la prairie comme un cartel photo. */
.hero-visual {
  display: grid;
  justify-items: center;
}

.portrait-frame {
  overflow: hidden;
  width: min(100%, 20rem);
  padding: 0;
  border-radius: var(--ds-radius);
  border: 6px solid var(--ds-paper);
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

@media (max-width: 60rem) {
  .portrait-frame {
    width: min(15rem, 60vw);
  }
}

@media (max-width: 34rem) {
  .portrait-frame {
    width: min(10.5rem, 44vw);
    aspect-ratio: 1;
    border-radius: 999px;
  }
}
</style>
