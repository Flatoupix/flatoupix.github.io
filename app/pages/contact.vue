<script setup lang="ts">
const { identity } = useAppConfig()
</script>

<template>
  <SectionPage name="contact">
    <ul class="mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
      <li>
        <a
          :href="identity.linkedin"
          class="block ds-surface rounded-[var(--ds-radius)] p-5 no-underline hover:border-ink-3"
          data-living-obstacle
        >
          <span class="ds-label">Échanger</span>
          <span class="ds-heading mt-2 block text-2xl">LinkedIn ↗</span>
        </a>
      </li>
      <li>
        <a
          :href="identity.github"
          class="block ds-surface rounded-[var(--ds-radius)] p-5 no-underline hover:border-ink-3"
          data-living-obstacle
        >
          <span class="ds-label">Lire le code</span>
          <span class="ds-heading mt-2 block text-2xl">GitHub ↗</span>
        </a>
      </li>
    </ul>
  </SectionPage>
</template>
