<script setup lang="ts">
useSeoMeta({
  title: 'Musique',
  description: 'Les albums conceptuels et projets musicaux de Pierre Nowak, alias GraduX : K.A.E.L.I.S., NOVA, PARALLAX MIND et autres explorations.',
  ogTitle: 'Musique · GraduX',
  ogDescription: 'Albums conceptuels, univers sonores et expériences musicales.',
})

const albums = [
  {
    "title": "K.A.E.L.I.S.",
    "status": "Album publié",
    "genre": "Science-fiction · Synthwave",
    "picture": "kaelis",
    "alt": "Une silhouette face à des ruines monumentales, sous une structure orbitale",
    "caption": "Pochette de l’album",
    "description": "Un récit musical de science-fiction sous forme de journal sonore. Une androïde solitaire découvre un monde en ruines : mémoire, temps et solitude traversent l’album. Certaines compositions sont issues de mes propres morceaux plus anciens, réinterprétés avec Suno.",
    "links": [
      {
        "label": "Apple Music",
        "to": "https://music.apple.com/fr/album/k-a-e-l-i-s/6783330561"
      },
      {
        "label": "Spotify",
        "to": "https://open.spotify.com/intl-fr/album/3xRH4nVLaFmnByFo1vDRSt"
      }
    ]
  },
  {
    "title": "NOVA",
    "status": "Concept album · Morceau publié",
    "genre": "Synthwave · Darkwave",
    "picture": "nova",
    "alt": "Une voiture sur une route nocturne dominant une ville et un soleil rouge",
    "caption": "Visuel du morceau NOVA",
    "description": "Une traversée nocturne de la ville, entre énergie synthwave, mélancolie et introspection. La musique fait de la route le fil conducteur d’un concept album cinématographique.",
    "links": [
      {
        "label": "Écouter NOVA",
        "to": "https://suno.com/song/a1fd5ad4-86f7-4fb4-b079-2ae06fb176f3"
      }
    ]
  },
  {
    "title": "PARALLAX MIND",
    "status": "Concept album · En développement",
    "genre": "Nu metal · Metalcore · Deathcore",
    "picture": "parallax-mind",
    "alt": "Une silhouette assise face aux grandes fenêtres d’un appartement sombre",
    "caption": "Visuel de morceau",
    "description": "Un projet qui explore le contraste entre l’image que l’on renvoie et le chaos que l’on dissimule. Des compositions métalliques qui alternent tension contenue et intensité.",
    "links": []
  },
  {
    "title": "Le Présent",
    "status": "Concept album · En développement",
    "genre": "Post-punk · Art rock",
    "picture": "le-present",
    "alt": "Lampe et appareils analogiques dans une ambiance sombre",
    "caption": "Visuel de morceau",
    "description": "Un récit autonome dans l’univers de K.A.E.L.I.S., situé avant les événements du premier album. Une autre perspective sonore et narrative.",
    "links": []
  },
  {
    "title": "Live from Nowhere",
    "status": "Réinterprétation live · En développement",
    "genre": "K.A.E.L.I.S. · Synthwave live",
    "picture": "live-from-nowhere",
    "alt": "Une guitare électrique en bois sous un faisceau lumineux",
    "caption": "Visuel de morceau",
    "description": "Une version live imaginée pour K.A.E.L.I.S. : les arrangements sont retravaillés pour retrouver la dynamique d’un concert, entre instruments, voix et ambiance de salle.",
    "links": []
  },
  {
    "title": "EP-GraduX",
    "status": "Sélection de morceaux · Publiée",
    "genre": "Acoustique · Électronique",
    "picture": "gradux",
    "alt": "Instrument à cordes ornementé posé près de chandeliers",
    "caption": "Visuel du morceau Baroque balad",
    "description": "Une sélection de morceaux publiés qui traverse plusieurs univers, de l’acoustique aux sonorités électroniques.",
    "links": [
      {
        "label": "Découvrir la sélection",
        "to": "https://suno.com/playlist/5aed878d-9cea-456b-b59e-b5d3b687abc3"
      }
    ]
  },
  {
    "title": "Au travers du temps",
    "status": "Projet musical distinct · Morceau publié",
    "genre": "Synthwave",
    "picture": "au-travers-du-temps",
    "alt": "Une silhouette face à un écran étoilé où se dessine une horloge",
    "caption": "Visuel du morceau Au travers du temps",
    "description": "Un univers musical à part, autour du temps et de son passage. Les sonorités électroniques et la voix féminine en composent la signature.",
    "links": [
      {
        "label": "Écouter Au travers du temps",
        "to": "https://suno.com/song/50b7bf4e-8cba-4a88-8a7f-bc554eb5f99d"
      }
    ]
  }
]
</script>

<template>
  <div class="mx-auto max-w-6xl px-7 pt-10 sm:px-8 sm:pt-16">
    <header class="ds-tilt max-w-3xl" data-living-obstacle>
      <p class="ds-label mb-4">GraduX · Création musicale</p>
      <h1 class="ds-display text-[clamp(2.8rem,7vw,5rem)]">Musique<span aria-hidden="true" class="text-signal">.</span></h1>
      <p class="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
        J’aime construire des univers où les sons, les images et les récits se répondent.
        Ces projets mêlent direction artistique, écriture de concepts musicaux et expérimentations sonores,
        réalisés avec l’assistance de Suno.
      </p>
    </header>

    <section class="mt-12" aria-labelledby="albums">
      <h2 id="albums" class="ds-flag ds-heading mb-6 text-3xl sm:text-4xl">Albums et concepts</h2>
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="album in albums.slice(0, 4)"
          :key="album.title"
          class="ds-tag-card flex min-w-0 flex-col overflow-hidden border border-line"
          data-living-obstacle
        >
          <article class="flex h-full flex-col">
            <figure>
              <img :src="`/music/${album.picture}.webp`" :alt="album.alt" width="720" height="720" class="aspect-square w-full object-cover" :loading="album.picture === 'kaelis' ? 'eager' : 'lazy'">
              <figcaption class="px-5 pt-3 text-xs text-ink-2">{{ album.caption }}</figcaption>
            </figure>
            <div class="flex flex-1 flex-col p-5 pt-3">
              <p class="ds-label">{{ album.status }}</p>
              <h3 class="ds-heading mt-2 text-2xl">{{ album.title }}</h3>
              <p class="mt-1 text-sm font-medium text-ink">{{ album.genre }}</p>
              <p class="mt-4 leading-relaxed text-ink-2">{{ album.description }}</p>
              <ul v-if="album.links.length" class="mt-auto flex flex-wrap gap-4 pt-5">
                <li v-for="link in album.links" :key="link.to">
                  <UiArrowLink external :to="link.to">{{ link.label }}</UiArrowLink>
                </li>
              </ul>
            </div>
          </article>
        </li>
      </ul>
    </section>

    <section class="mt-16" aria-labelledby="experiences">
      <h2 id="experiences" class="ds-flag ds-heading mb-6 text-3xl sm:text-4xl">Versions et explorations</h2>
      <ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="album in albums.slice(4)" :key="album.title" class="ds-tag-card flex min-w-0 flex-col overflow-hidden border border-line" data-living-obstacle>
          <article class="flex h-full flex-col">
            <figure>
              <img :src="`/music/${album.picture}.webp`" :alt="album.alt" :width="album.picture === 'au-travers-du-temps' ? 480 : 720" height="720" class="aspect-square w-full object-cover" loading="lazy">
              <figcaption class="px-5 pt-3 text-xs text-ink-2">{{ album.caption }}</figcaption>
            </figure>
            <div class="flex flex-col p-5 pt-3">
              <p class="ds-label">{{ album.status }}</p>
              <h3 class="ds-heading mt-2 text-2xl">{{ album.title }}</h3>
              <p class="mt-1 text-sm font-medium text-ink">{{ album.genre }}</p>
              <p class="mt-4 leading-relaxed text-ink-2">{{ album.description }}</p>
              <ul v-if="album.links.length" class="mt-auto flex flex-wrap gap-4 pt-5">
                <li v-for="link in album.links" :key="link.to">
                  <UiArrowLink external :to="link.to">{{ link.label }}</UiArrowLink>
                </li>
              </ul>
            </div>
          </article>
        </li>
      </ul>
    </section>
  </div>
</template>
