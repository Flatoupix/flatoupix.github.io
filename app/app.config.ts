/**
 * Données d'identité publiques. Aucune information personnelle
 * au-delà des liens professionnels.
 */
export default defineAppConfig({
  identity: {
    name: 'Pierre Nowak',
    handle: 'Flatoupix',
    role: 'Développeur front-end · Lead Frontend en devenir',
    linkedin: 'https://www.linkedin.com/in/pierrenowak',
    github: 'https://github.com/Flatoupix',
    /** Chemin du CV publié dans public/ ; null tant qu'il n'est pas fourni. */
    cv: null as string | null,
    repository: 'https://github.com/Flatoupix/flatoupix.github.io',
  },
})
