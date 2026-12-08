import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  {
    ignores: ['public/**', 'playwright-report/**', 'test-results/**'],
  },
  {
    // Le moteur de simulation reste indépendant de Vue et du DOM du site.
    files: ['app/engine/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['vue', '#app', '#imports', 'nuxt', '~/components/*', '~/composables/*'] },
      ],
    },
  },
)
