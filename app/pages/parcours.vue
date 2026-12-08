<script setup lang="ts">
const { identity } = useAppConfig()
</script>

<template>
  <SectionPage name="parcours">
    <template #before>
      <div class="mb-14">
        <TrajectoryStrip />
      </div>
    </template>
    <p class="mt-10 flex flex-wrap gap-6">
      <UiArrowLink
        v-if="identity.cv"
        :to="identity.cv"
        external
      >
        Télécharger le CV (PDF)
      </UiArrowLink>
      <UiArrowLink
        :to="identity.linkedin"
        external
      >
        Parcours détaillé sur LinkedIn
      </UiArrowLink>
    </p>
  </SectionPage>
</template>
