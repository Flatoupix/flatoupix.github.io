/**
 * Logique pure des fiches projets : libellés et filtres.
 * Sans dépendance à Nuxt, donc testable unitairement.
 */

export type ProjectStatus = 'concept' | 'prototype' | 'mvp' | 'in-development' | 'playable' | 'released' | 'finished' | 'archived'
export type ContributionMode = 'personal-code' | 'visual-design' | 'ai-assisted' | 'agent-delegated' | 'product-design' | 'open-source' | 'unknown'
export type ProjectDomain = 'game' | 'product' | 'agentic' | 'tooling' | 'engineering'

export interface ProjectSummary {
  path: string
  title: string
  tagline: string
  year: number
  status: ProjectStatus
  domains: ProjectDomain[]
  tech: string[]
  contribution: ContributionMode[]
  contributionToConfirm: boolean
  featured: boolean
  order: number
  visibility: 'public' | 'private'
  specimen?: string
  image?: string
  demo?: string
  play?: string
  controls?: string
  playNote?: string
}

/** Page de jeu d'un projet : /projets/x → /jouer/x. */
export const playRoute = (projectPath: string) => projectPath.replace(/^\/projets\//, '/jouer/')

/** Sépare les jeux jouables ici de ceux qui demandent autre chose, en gardant l'ordre reçu. */
export function splitPlayable<T extends ProjectSummary>(projects: readonly T[]) {
  return {
    playable: projects.filter(p => p.play),
    elsewhere: projects.filter(p => !p.play && p.playNote),
  }
}

export const statusLabels: Record<ProjectStatus, string> = {
  'concept': 'Concept',
  'prototype': 'Prototype',
  'mvp': 'MVP',
  'in-development': 'En développement',
  'playable': 'Jouable',
  'released': 'Publié',
  'finished': 'Terminé',
  'archived': 'Archivé',
}

/** Ordre de maturité, utilisé pour trier et pour la jauge de statut. */
export const statusOrder: ProjectStatus[] = ['concept', 'prototype', 'mvp', 'in-development', 'playable', 'released', 'finished', 'archived']

export const contributionLabels: Record<ContributionMode, string> = {
  'personal-code': 'Développement personnel',
  'visual-design': 'Développement visuel',
  'ai-assisted': 'Développement assisté par IA',
  'agent-delegated': 'Implémentation déléguée à des agents',
  'product-design': 'Conception produit',
  'open-source': 'Contribution open source',
  'unknown': 'Contribution à préciser',
}

export const domainLabels: Record<ProjectDomain, string> = {
  game: 'Jeu',
  product: 'Produit',
  agentic: 'Agentic',
  tooling: 'Outillage',
  engineering: 'Engineering',
}

export interface ProjectFilters {
  domain?: ProjectDomain | null
  status?: ProjectStatus | null
  contribution?: ContributionMode | null
  tech?: string | null
}

export function filterProjects<T extends ProjectSummary>(projects: readonly T[], filters: ProjectFilters): T[] {
  return projects.filter(p =>
    (!filters.domain || p.domains.includes(filters.domain))
    && (!filters.status || p.status === filters.status)
    && (!filters.contribution || p.contribution.includes(filters.contribution))
    && (!filters.tech || p.tech.includes(filters.tech)),
  )
}

export function sortProjects<T extends ProjectSummary>(projects: readonly T[]): T[] {
  return [...projects].sort((a, b) => a.order - b.order || b.year - a.year || a.title.localeCompare(b.title, 'fr'))
}

/** Valeurs disponibles pour chaque filtre, avec leur nombre d'occurrences. */
export function facetCounts<T extends ProjectSummary>(projects: readonly T[]) {
  const count = <K extends string>(values: K[]) =>
    values.reduce<Record<string, number>>((acc, v) => ((acc[v] = (acc[v] ?? 0) + 1), acc), {})
  return {
    domain: count(projects.flatMap(p => p.domains)),
    status: count(projects.map(p => p.status)),
    contribution: count(projects.flatMap(p => p.contribution)),
    tech: count(projects.flatMap(p => p.tech)),
  }
}

/** Lit un filtre depuis la query string en refusant les valeurs inconnues. */
export function parseFilter<K extends string>(value: unknown, allowed: readonly K[]): K | null {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' && (allowed as readonly string[]).includes(v) ? (v as K) : null
}

/** Numéro de figure façon catalogue de musée : FIG. 07 */
export function figureNumber(index: number): string {
  return `FIG. ${String(index + 1).padStart(2, '0')}`
}
