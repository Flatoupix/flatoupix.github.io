<script setup lang="ts">
const { sync } = useTheme()
onMounted(sync)
</script>

<template>
  <div class="relative min-h-dvh">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
    >Aller au contenu</a>
    <LivingLayer />
    <SiteHeader />
    <main
      id="main"
      class="relative z-[1]"
    >
      <slot />
    </main>
    <SiteFooter />
    <ObservationToast />
  </div>
</template>
