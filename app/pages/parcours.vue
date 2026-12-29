<script setup lang="ts">
const { identity } = useAppConfig()
const { data: cv } = await useCv()
</script>

<template>
  <SectionPage name="parcours">
    <template #before>
      <div class="ds-tilt mb-14" data-living-obstacle>
        <TrajectoryStrip />
      </div>
    </template>

    <section
      v-if="cv"
      class="mt-20"
      aria-labelledby="savoir-faire"
      data-living-obstacle
    >
      <h2
        id="savoir-faire"
        class="ds-heading mb-8 text-3xl"
      >
        Savoir-faire
      </h2>
      <CvExpertise :expertise="cv.expertise" />
    </section>

    <section
      v-if="cv"
      class="mt-20"
      aria-labelledby="experience"
      data-living-obstacle
    >
      <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="experience"
          class="ds-heading text-3xl"
        >
          Expérience
        </h2>
        <div class="flex flex-wrap gap-6">
          <UiArrowLink to="/cv">
            CV en une page
          </UiArrowLink>
          <UiArrowLink
            v-if="identity.cv"
            :to="identity.cv"
            external
          >
            PDF
          </UiArrowLink>
        </div>
      </div>
      <CvExperience :experience="cv.experience" />
    </section>

    <section
      v-if="cv"
      class="ds-tilt-back mt-20 grid gap-10 md:grid-cols-2"
      aria-labelledby="formation"
      data-living-obstacle
    >
      <div>
        <h2
          id="formation"
          class="ds-heading mb-6 text-3xl"
        >
          Formation
        </h2>
        <ul class="grid gap-4">
          <li
            v-for="e in cv.education"
            :key="e.title"
          >
            <p class="ds-heading text-lg">
              {{ e.title }}
            </p>
            <p class="text-sm text-ink-3">
              {{ e.school }} · {{ e.period }}
            </p>
            <p
              v-for="d in e.details"
              :key="d"
              class="mt-1 max-w-[60ch] text-ink-2"
            >
              {{ d }}
            </p>
          </li>
        </ul>
      </div>
      <div>
        <h2 class="ds-heading mb-6 text-3xl">
          Langues
        </h2>
        <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
          <template
            v-for="l in cv.languages"
            :key="l.name"
          >
            <dt class="font-medium">
              {{ l.name }}
            </dt>
            <dd class="text-ink-2">
              {{ l.level }}
            </dd>
          </template>
        </dl>
        <h2 class="ds-heading mt-10 mb-6 text-3xl">
          Certifications
        </h2>
        <ul class="grid gap-2 text-ink-2">
          <li
            v-for="c in cv.certifications"
            :key="c"
          >
            {{ c }}
          </li>
        </ul>
      </div>
    </section>
  </SectionPage>
</template>
