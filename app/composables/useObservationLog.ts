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
    title: 'Argus bleu',
    description: 'Un papillon bleu, rare, a été aperçu dans la clairière. Environ une apparition sur cinquante.',
  },
  'queen': {
    id: 'queen',
    title: 'Le Hérisson',
    description: 'Invoqué par une séquence de touches que certains reconnaîtront.',
  },
  'night': {
    id: 'night',
    title: 'Couvre-feu',
    description: 'Entre minuit et cinq heures, le jardin s’assoupit. Vous aussi, peut-être ?',
  },
  'architect': {
    id: 'architect',
    title: 'Pleine floraison',
    description: 'Un buisson a atteint son cinquième stade de floraison.',
  },
  'seeder': {
    id: 'seeder',
    title: 'Jardinier',
    description: 'Vous avez semé une graine d’un clic dans la marge.',
  },
}

const STORAGE_KEY = 'flatoupix:observations'

/** Carnet d'observations persistant, alimenté par le décor ambiant. */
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
