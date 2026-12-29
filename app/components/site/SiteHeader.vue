<script setup lang="ts">
import { primaryNav } from '~/utils/navigation'

const open = ref(false)
const menu = ref<HTMLButtonElement>()
const route = useRoute()
watch(() => route.path, () => (open.value = false))

function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    open.value = false
    menu.value?.focus()
  }
}
</script>

<template>
  <header
    class="sticky top-0 z-20 bg-paper ds-raised"
    @keydown="onKey"
  >
    <div class="mx-auto flex max-w-6xl items-center gap-2 px-3 py-3 sm:px-8">
      <NuxtLink
        to="/"
        class="flex items-center gap-2 no-underline"
      >
        <img src="/favicon.svg" width="36" height="36" alt="" class="rounded-full dark:bg-paper-2">
        <span class="ds-heading max-[360px]:sr-only whitespace-nowrap text-2xl">Flatoupix</span>
      </NuxtLink>

      <nav
        aria-label="Navigation principale"
        class="mx-auto hidden lg:block"
      >
        <ul class="flex items-center gap-1">
          <li
            v-for="item in primaryNav"
            :key="item.to"
          >
            <NuxtLink
              :to="item.to"
              class="inline-flex min-h-12 items-center rounded-full px-2.5 xl:px-4 text-base text-ink-2 no-underline transition-colors hover:bg-paper-2 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-signal aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex items-center gap-1 lg:ml-0">
        <LivingToggle />
        <span class="mx-1 h-5 w-px bg-line" />
        <ThemeToggle />
        <button
          ref="menu"
          type="button"
          class="min-h-12 min-w-12 rounded-full px-4 py-1.5 text-base hover:bg-paper-2 lg:hidden"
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

      </ul>
    </nav>
  </header>
</template>
