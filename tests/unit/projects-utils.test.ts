import { describe, expect, it } from 'vitest'
import {
  facetCounts,
  figureNumber,
  filterProjects,
  parseFilter,
  playRoute,
  sortProjects,
  splitPlayable,
  statusOrder,
  type ProjectSummary,
} from '~/utils/projects'

const base: ProjectSummary = {
  path: '/projets/a',
  title: 'A',
  tagline: '',
  year: 2026,
  status: 'prototype',
  domains: ['game'],
  tech: ['Godot 4'],
  contribution: ['product-design'],
  contributionToConfirm: false,
  featured: false,
  order: 10,
  visibility: 'public',
}

const projects: ProjectSummary[] = [
  base,
  { ...base, path: '/projets/b', title: 'B', status: 'playable', domains: ['game', 'agentic'], tech: ['TypeScript'], contribution: ['agent-delegated'], order: 2 },
  { ...base, path: '/projets/c', title: 'C', status: 'mvp', domains: ['product'], tech: ['Flutter'], contribution: ['unknown'], order: 2, year: 2025 },
]

describe('filterProjects', () => {
  it('ne filtre rien sans critère', () => {
    expect(filterProjects(projects, {})).toHaveLength(3)
  })
  it('combine les critères', () => {
    expect(filterProjects(projects, { domain: 'game', contribution: 'agent-delegated' }).map(p => p.title)).toEqual(['B'])
  })
  it('filtre par technologie', () => {
    expect(filterProjects(projects, { tech: 'Flutter' }).map(p => p.title)).toEqual(['C'])
  })
})

describe('jeux jouables', () => {
  it('sépare les jeux lancés ici des autres, sans lister les outils', () => {
    const [a, b, c] = projects as [ProjectSummary, ProjectSummary, ProjectSummary]
    const { playable, elsewhere } = splitPlayable([{ ...a, play: '/a/' }, { ...b, playNote: 'Android' }, c])
    expect(playable.map(p => p.title)).toEqual(['A'])
    expect(elsewhere.map(p => p.title)).toEqual(['B'])
  })
  it('déduit la page de jeu de la fiche', () => {
    expect(playRoute('/projets/koniwa')).toBe('/jouer/koniwa')
  })
})

describe('sortProjects', () => {
  it('trie par ordre, puis par année décroissante', () => {
    expect(sortProjects(projects).map(p => p.title)).toEqual(['B', 'C', 'A'])
  })
  it('ne modifie pas le tableau d\'origine', () => {
    const copy = [...projects]
    sortProjects(projects)
    expect(projects).toEqual(copy)
  })
})

describe('facetCounts', () => {
  it('compte les valeurs de chaque facette', () => {
    const f = facetCounts(projects)
    expect(f.domain.game).toBe(2)
    expect(f.status.mvp).toBe(1)
    expect(f.tech.TypeScript).toBe(1)
  })
})

describe('parseFilter', () => {
  it('accepte une valeur connue', () => {
    expect(parseFilter('mvp', statusOrder)).toBe('mvp')
  })
  it('refuse une valeur inconnue ou non textuelle', () => {
    expect(parseFilter('<script>', statusOrder)).toBeNull()
    expect(parseFilter(undefined, statusOrder)).toBeNull()
  })
  it('prend la première valeur d\'un tableau', () => {
    expect(parseFilter(['playable', 'mvp'], statusOrder)).toBe('playable')
  })
})

describe('figureNumber', () => {
  it('numérote façon catalogue', () => {
    expect(figureNumber(0)).toBe('FIG. 01')
    expect(figureNumber(11)).toBe('FIG. 12')
  })
})
