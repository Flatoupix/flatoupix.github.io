<script setup lang="ts">
import type { CvCollectionItem } from '@nuxt/content'

defineProps<{ expertise: CvCollectionItem['expertise'] }>()
</script>

<template>
  <dl class="cv-expertise grid gap-x-10 gap-y-7 sm:grid-cols-2">
    <div
      v-for="e in expertise"
      :key="e.name"
      class="cv-role"
    >
      <dt class="ds-heading text-lg">
        {{ e.name }}
      </dt>
      <dd class="cv-summary mt-1 text-ink-2">
        {{ e.summary }}
      </dd>
      <dd
        v-if="e.tools?.length"
        class="mt-1.5 text-sm font-medium"
      >
        {{ e.tools.join(', ') }}
      </dd>
      <dd class="mt-0.5 text-sm text-ink-3">
        {{ e.where }}
      </dd>
    </div>
  </dl>
</template>
