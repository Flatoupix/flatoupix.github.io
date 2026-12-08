/**
 * Charge une page éditoriale de content/pages et définit ses métadonnées.
 * Les métadonnées sont déclarées avant l'attente : après un `await`,
 * un composant (hors page) perd le contexte Nuxt.
 */
export async function useSectionPage(name: string) {
  const request = useAsyncData(`page-${name}`, () => queryCollection('pages').path(`/pages/${name}`).first())
  const page = request.data
  useSeoMeta({
    title: () => page.value?.title,
    description: () => page.value?.lead,
    ogTitle: () => (page.value ? `${page.value.title} · Pierre Nowak` : undefined),
    ogDescription: () => page.value?.lead,
  })
  await request
  if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
  }
  return page
}
