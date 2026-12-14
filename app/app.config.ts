/**
 * Données d'identité publiques. Aucune information personnelle
 * au-delà des liens professionnels.
 */
export default defineAppConfig({
  identity: {
    name: 'Pierre Nowak',
    handle: 'Flatoupix',
    role: 'Lead Frontend · Design System',
    linkedin: 'https://www.linkedin.com/in/pierrenowak',
    github: 'https://github.com/Flatoupix',
    /** CV PDF généré depuis /cv par scripts/build-cv-pdf.mjs. */
    cv: '/cv/pierre-nowak-cv.pdf' as string | null,
    repository: 'https://github.com/Flatoupix/flatoupix.github.io',
  },
})
