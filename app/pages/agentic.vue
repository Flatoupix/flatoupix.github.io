<script setup lang="ts">
const { data: projects } = await useProjects()
const agentic = computed(() => projects.value.filter(p => p.domains.includes('agentic')))
</script>

<template>
  <SectionPage name="agentic">
    <ProjectGrid
      :projects="agentic"
      heading="Projets liés"
    />
  </SectionPage>
</template>
