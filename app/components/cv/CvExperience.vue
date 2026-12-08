<script setup lang="ts">
import type { CvCollectionItem } from '@nuxt/content'
import { formatPeriod } from '~/utils/cv'

defineProps<{ experience: CvCollectionItem['experience'], compact?: boolean }>()
</script>

<template>
  <ol class="cv-experience grid gap-8">
    <li
      v-for="(job, i) in experience"
      :key="`${job.company}-${i}`"
      class="cv-job grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]"
    >
      <div>
        <p class="ds-heading text-lg">
          {{ job.company }}
        </p>
        <p
          v-if="job.location"
          class="text-sm text-ink-3"
        >
          {{ job.location }}
        </p>
      </div>
      <ol class="grid gap-6 border-l border-line pl-5">
        <li
          v-for="role in job.roles"
          :key="role.title + role.start"
          class="cv-role relative"
        >
          <span
            class="absolute -left-[1.6rem] top-2 size-2 rounded-full"
            :class="role.end ? 'bg-line' : 'bg-accent'"
            aria-hidden="true"
          />
          <h3 class="ds-heading text-xl">
            {{ role.title }}
          </h3>
          <p
            v-if="role.subtitle"
            class="text-ink-2"
          >
            {{ role.subtitle }}
          </p>
          <p class="ds-label mt-1">
            {{ formatPeriod(role.start, role.end) }}
          </p>
          <p
            v-if="role.description && !compact"
            class="mt-3 max-w-[68ch] text-ink-2"
          >
            {{ role.description }}
          </p>
          <ul
            v-if="role.highlights?.length"
            class="cv-highlights mt-3 grid max-w-[68ch] gap-1.5 text-ink-2"
          >
            <li
              v-for="h in role.highlights"
              :key="h"
              class="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-accent"
            >
              {{ h }}
            </li>
          </ul>
          <p
            v-if="role.stack?.length"
            class="mt-3 text-sm text-ink-3"
          >
            {{ role.stack.join(' · ') }}
          </p>
        </li>
      </ol>
    </li>
  </ol>
</template>
