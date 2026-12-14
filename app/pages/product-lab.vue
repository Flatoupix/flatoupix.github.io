<script setup lang="ts">
const { data: projects } = await useProjects()
const products = computed(() => projects.value.filter(p => p.domains.includes('product')))
</script>

<template>
  <SectionPage name="product-lab">
    <ProjectGrid
      :projects="products"
      heading="Expérimentations produit"
    />
  </SectionPage>
</template>
