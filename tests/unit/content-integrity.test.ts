import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { describe, expect, it } from 'vitest'

/**
 * Invariants éditoriaux : ils protègent l'honnêteté des fiches
 * (pas de code IA présenté comme personnel, pas de lien vers un dépôt privé).
 */
const dir = join(process.cwd(), 'content/projects')
const publicRepos: string[] = JSON.parse(readFileSync(join(process.cwd(), 'scripts/public-repos.json'), 'utf8')).repositories

const projects = readdirSync(dir)
  .filter(f => f.endsWith('.md'))
  .map((file) => {
    const raw = readFileSync(join(dir, file), 'utf8')
    const front = raw.match(/^---\n([\s\S]*?)\n---/)
    return { file, data: parse(front?.[1] ?? '') as Record<string, unknown> }
  })

describe('fiches projets', () => {
  it('existent', () => {
    expect(projects.length).toBeGreaterThan(0)
  })

  for (const { file, data } of projects) {
    describe(file, () => {
      const contribution = data.contribution as string[]

      it('un dépôt privé n\'a pas de lien GitHub', () => {
        if (data.visibility === 'private') expect(data.repo).toBeUndefined()
      })

      it('un lien GitHub pointe vers un dépôt public connu', () => {
        if (!data.repo) return
        const name = String(data.repo).split('/').pop()
        expect(publicRepos).toContain(name)
      })

      it('une contribution inconnue est signalée comme à préciser', () => {
        if (contribution.includes('unknown')) expect(data.contributionToConfirm).toBe(true)
      })

      it('une implémentation déléguée n\'est pas présentée comme du code personnel', () => {
        if (contribution.includes('agent-delegated')) {
          expect(contribution).not.toContain('personal-code')
          expect(String(data.aiRole)).not.toMatch(/non documenté/i)
        }
      })

      it('a une image présente dans le site et décrite', () => {
        expect(existsSync(join(process.cwd(), 'public', String(data.image)))).toBe(true)
        expect(String(data.imageAlt ?? '').length).toBeGreaterThan(10)
      })

      it('un jeu se lance ici, ou la fiche dit pourquoi', () => {
        if (!(data.domains as string[]).includes('game')) return
        expect(Boolean(data.play) !== Boolean(data.playNote)).toBe(true)
        if (data.play) expect(data.demo).toBe(`https://flatoupix.github.io${data.play}`)
      })

      it('décrit le rôle humain et le rôle de l\'IA', () => {
        expect(String(data.humanRole).length).toBeGreaterThan(3)
        expect(String(data.aiRole).length).toBeGreaterThan(3)
      })
    })
  }
})
