import tailwindcss from '@tailwindcss/vite'

const siteUrl = 'https://flatoupix.github.io'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content', '@nuxt/eslint'],
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  // Les noms de composants sont ceux des fichiers, sans préfixe de dossier.
  components: [{ path: '~/components', pathPrefix: false }],
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    strict: true,
    typeCheck: false,
  },
  runtimeConfig: {
    public: { siteUrl },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s · Pierre Nowak',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'author', content: 'Pierre Nowak' },
        { property: 'og:site_name', content: 'Flatoupix — Pierre Nowak' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: `${siteUrl}/og.png?v=2` },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      script: [
        {
          // Applique le thème avant le premier rendu pour éviter un flash.
          key: 'theme-init',
          tagPosition: 'head',
          innerHTML:
            "(function(){try{var t=localStorage.getItem('flatoupix:theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()",
        },
      ],
    },
  },
  content: {
    build: {
      markdown: {
        highlight: false,
        toc: { depth: 2 },
      },
    },
    experimental: { sqliteConnector: 'native' },
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml'],
      failOnError: true,
    },
  },
  eslint: {
    config: { stylistic: false },
  },
})
