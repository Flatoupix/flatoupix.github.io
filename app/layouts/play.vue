<script setup lang="ts">
// Le jeu prend tout l'écran : ni décor animé ni pied de page, pour lui laisser la machine.
const { sync } = useTheme()
onMounted(sync)
</script>

<template>
  <main id="main" class="flex h-dvh flex-col bg-paper">
    <slot />
  </main>
</template>
