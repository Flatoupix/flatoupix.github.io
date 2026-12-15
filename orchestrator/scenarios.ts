import type { Page } from '@playwright/test'

// Même forme que le type Scenarios du moteur (plugin orchestrateur, browser.ts).
type Context = { page: Page, url: string, width: number, capture: (name: string) => Promise<void> }
type Scenarios = { labels?: Record<string, string>, run: Record<string, (context: Context) => Promise<void>> }

// Le serveur du moteur ne sert pas les index de dossiers : on navigue par les liens du site (routage côté client).
async function follow(page: Page, name: RegExp) {
  await page.getByRole('link', { name }).first().click()
  await page.getByRole('heading', { level: 1 }).first().waitFor()
  await page.waitForTimeout(600)
}

// Parcours du portfolio : le moteur a déjà ouvert l'accueil. Captures en thème clair puis en nuit sobre.
const scenarios: Scenarios = {
  labels: { accueil: 'Accueil clair et nuit', cv: 'Page CV', pages: 'Projets, fiche et parcours, clair et nuit' },
  run: {
    async accueil({ page, capture }) {
      await page.getByRole('heading', { level: 1 }).first().waitFor()
      await capture('accueil-haut')
      await page.evaluate(() => window.scrollTo(0, innerHeight * 0.9))
      await capture('accueil-milieu')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.55))
      await capture('accueil-projets')
      await page.evaluate(() => window.scrollTo(0, 0))
      await page.getByRole('button', { name: /Passer au thème sombre/ }).first().click()
      await capture('nuit-haut')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.55))
      await capture('nuit-projets')
    },
    async pages({ page, capture }) {
      await page.getByRole('heading', { level: 1 }).first().waitFor()
      await page.evaluate(() => window.scrollTo(0, innerHeight * 0.9))
      await capture('accueil-projets')
      await follow(page, /Tous les projets/)
      await capture('projets')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.4))
      await capture('projets-suite')
      await follow(page, /Orchestrator/)
      await capture('fiche')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await capture('fiche-fin')
      await page.getByRole('link', { name: /Flatoupix/ }).first().click()
      await page.getByRole('heading', { level: 1 }).first().waitFor()
      await page.getByRole('button', { name: /Passer au thème sombre/ }).first().click()
      await page.waitForTimeout(1500)
      await capture('nuit-accueil')
      await page.evaluate(() => window.scrollTo(0, innerHeight * 1.2))
      await page.waitForTimeout(800)
      await capture('nuit-milieu')
      await follow(page, /Voir le parcours/)
      await capture('nuit-parcours')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await capture('nuit-pied')
    },
    async cv({ page, capture }) {
      await follow(page, /Voir le CV/)
      await capture('cv-haut')
    },
  },
}
export default scenarios
