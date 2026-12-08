<script setup lang="ts">
const { sync } = useTheme()
onMounted(sync)
</script>

<template>
  <div class="min-h-dvh">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >Aller au contenu</a>
    <main id="main">
      <slot />
    </main>
  </div>
</template>
