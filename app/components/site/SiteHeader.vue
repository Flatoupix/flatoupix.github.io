<script setup lang="ts">
import { primaryNav } from '~/utils/navigation'

const open = ref(false)
const route = useRoute()
watch(() => route.path, () => (open.value = false))

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75"
    @keydown="onKey"
  >
    <div class="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 sm:px-8">
      <NuxtLink
        to="/"
        class="flex items-baseline gap-2 no-underline"
      >
        <span class="ds-heading text-lg">Pierre Nowak</span>
        <span class="ds-label hidden sm:inline">Flatoupix</span>
      </NuxtLink>

      <nav
        aria-label="Navigation principale"
        class="ml-auto hidden lg:block"
      >
        <ul class="flex items-center gap-1">
          <li
            v-for="item in primaryNav"
            :key="item.to"
          >
            <NuxtLink
              :to="item.to"
              class="rounded px-2.5 py-1.5 text-sm text-ink-2 no-underline transition-colors hover:bg-paper-2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-1 lg:ml-2">
        <LivingToggle />
        <ThemeToggle />
        <button
          type="button"
          class="rounded px-2.5 py-1.5 text-sm lg:hidden"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          @click="open = !open"
        >
          {{ open ? 'Fermer' : 'Menu' }}
        </button>
      </div>
    </div>

    <nav
      v-show="open"
      id="mobile-nav"
      aria-label="Navigation principale"
      class="border-t border-line lg:hidden"
    >
      <ul class="mx-auto grid max-w-6xl gap-px px-5 py-3 sm:px-8">
        <li
          v-for="item in primaryNav"
          :key="item.to"
        >
          <NuxtLink
            :to="item.to"
            class="block py-2.5 text-lg no-underline ds-heading"
          >
            {{ item.label }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink
            to="/lab"
            class="block py-2.5 text-lg no-underline ds-heading"
          >
            Lab — écosystème
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>
