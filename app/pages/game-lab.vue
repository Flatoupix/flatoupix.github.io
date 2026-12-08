<script setup lang="ts">
const { data: projects } = await useProjects()
const games = computed(() => projects.value.filter(p => p.domains.includes('game')))
</script>

<template>
  <SectionPage name="game-lab">
    <ProjectGrid
      :projects="games"
      heading="Jeux et prototypes"
    />
  </SectionPage>
</template>
