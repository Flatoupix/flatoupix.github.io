export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'flatoupix:theme'

/** Thème clair / sombre, initialisé par le script inline de nuxt.config. */
export function useTheme() {
  const theme = useState<Theme>('theme', () => 'light')

  function apply(next: Theme) {
    theme.value = next
    if (import.meta.client) {
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem(STORAGE_KEY, next)
      }
      catch {
        // Stockage indisponible (navigation privée) : le thème reste valable pour la session.
      }
    }
  }

  function sync() {
    if (import.meta.client) {
      theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
    }
  }

  return {
    theme: readonly(theme),
    toggle: () => apply(theme.value === 'dark' ? 'light' : 'dark'),
    sync,
  }
}
