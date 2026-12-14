export interface Observation {
  id: string
  title: string
  description: string
}

/** Observations rares que le visiteur peut découvrir. */
export const OBSERVATIONS: Record<string, Observation> = {
  'first-poke': {
    id: 'first-poke',
    title: 'Premier contact',
    description: 'Vous avez dérangé une entité. Elle s\'en souviendra (peu de temps).',
  },
  'tickled': {
    id: 'tickled',
    title: 'Insistance',
    description: 'La même entité, dérangée trois fois. Elle préfère changer de quartier.',
  },
  'rare': {
    id: 'rare',
    title: 'Spécimen doré',
    description: 'Un drone rare a été aperçu. Environ une apparition sur soixante.',
  },
  'queen': {
    id: 'queen',
    title: 'La Reine',
    description: 'Invoquée par une séquence de touches que certains reconnaîtront.',
  },
  'night': {
    id: 'night',
    title: 'Couvre-feu',
    description: 'Entre minuit et cinq heures, l\'écosystème dort. Vous aussi, peut-être ?',
  },
  'architect': {
    id: 'architect',
    title: 'Urbanisme',
    description: 'Une structure a atteint son cinquième niveau.',
  },
  'seeder': {
    id: 'seeder',
    title: 'Jardinier',
    description: 'Vous avez semé une ressource d\'un clic dans le vide.',
  },
}

const STORAGE_KEY = 'flatoupix:observations'

/** Carnet d'observations persistant, affiché dans le Lab. */
export function useObservationLog() {
  const found = useState<string[]>('observations', () => [])
  const latest = useState<Observation | null>('observation-latest', () => null)

  function load() {
    if (!import.meta.client) return
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
      if (Array.isArray(raw)) found.value = raw.filter((id): id is string => typeof id === 'string' && id in OBSERVATIONS)
    }
    catch {
      found.value = []
    }
  }

  function record(id: keyof typeof OBSERVATIONS) {
    if (found.value.includes(id)) return
    found.value = [...found.value, id]
    latest.value = OBSERVATIONS[id] ?? null
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(found.value))
    }
    catch {
      // Le carnet reste en mémoire pour la visite.
    }
  }

  function clear() {
    found.value = []
    try {
      localStorage.removeItem(STORAGE_KEY)
    }
    catch {
      // Rien à faire.
    }
  }

  return { found: readonly(found), latest, load, record, clear }
}
