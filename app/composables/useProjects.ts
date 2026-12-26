import type { ProjectsCollectionItem } from '@nuxt/content'
import { sortProjects, type ProjectSummary } from '~/utils/projects'

/** Chemin de contenu (/projects/x) → route publique (/projets/x). */
export const projectRoute = (contentPath: string) => contentPath.replace(/^\/projects\//, '/projets/')

export function toSummary(item: ProjectsCollectionItem): ProjectSummary {
  return {
    path: projectRoute(item.path),
    title: item.title,
    tagline: item.tagline,
    year: item.year,
    status: item.status,
    domains: item.domains,
    tech: item.tech ?? [],
    contribution: item.contribution,
    contributionToConfirm: item.contributionToConfirm ?? false,
    featured: item.featured ?? false,
    order: item.order ?? 100,
    visibility: item.visibility,
    specimen: item.specimen,
    image: item.image,
    demo: item.demo,
    play: item.play,
    controls: item.controls,
    playNote: item.playNote,
  }
}

export function useProjects() {
  return useAsyncData('projects', async () => {
    const items = await queryCollection('projects').all()
    return sortProjects(items.map(toSummary))
  }, { default: () => [] as ProjectSummary[] })
}
