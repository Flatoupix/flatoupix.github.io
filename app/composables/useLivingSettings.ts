export type LivingMode = 'alive' | 'calm' | 'off'

const STORAGE_KEY = 'flatoupix:living'
const MODES: LivingMode[] = ['alive', 'calm', 'off']

export const livingModeLabels: Record<LivingMode, string> = {
  alive: 'Vivant',
  calm: 'Calme',
  off: 'Arrêté',
}

/**
 * Réglage global de l'écosystème.
 * Par défaut : arrêté si l'utilisateur préfère réduire les animations,
 * vivant sinon. Un choix explicite est mémorisé.
 */
export function useLivingSettings() {
  const mode = useState<LivingMode>('living-mode', () => 'off')
  const reducedMotion = useState<boolean>('reduced-motion', () => true)
  const ready = useState<boolean>('living-ready', () => false)

  function init() {
    if (!import.meta.client || ready.value) return
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = query.matches
    let stored: string | null
    try {
      stored = localStorage.getItem(STORAGE_KEY)
    }
    catch {
      stored = null
    }
    mode.value = query.matches ? 'off' : MODES.includes(stored as LivingMode) ? (stored as LivingMode) : 'alive'
    const onChange = (event: MediaQueryListEvent) => {
      reducedMotion.value = event.matches
      if (event.matches) mode.value = 'off'
    }
    query.addEventListener('change', onChange)
    onScopeDispose(() => {
      query.removeEventListener('change', onChange)
      ready.value = false
    })
    ready.value = true
  }

  function setMode(next: LivingMode) {
    mode.value = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    }
    catch {
      // Sans stockage, le choix vaut pour la visite en cours.
    }
  }

  function cycle() {
    setMode(MODES[(MODES.indexOf(mode.value) + 1) % MODES.length]!)
  }

  return { mode: readonly(mode), reducedMotion: readonly(reducedMotion), ready: readonly(ready), init, setMode, cycle }
}
