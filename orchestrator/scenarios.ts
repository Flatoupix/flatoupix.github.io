import type { Page } from '@playwright/test'

// Même forme que le type Scenarios du moteur (plugin orchestrateur, browser.ts).
type Context = { page: Page, url: string, width: number, capture: (name: string) => Promise<void> }
type Scenarios = { labels?: Record<string, string>, run: Record<string, (context: Context) => Promise<void>> }

// Parcours du portfolio : le moteur a déjà ouvert l'accueil. Captures en thème clair puis en nuit sobre.
const scenarios: Scenarios = {
  labels: { accueil: 'Accueil clair et nuit', cv: 'Page CV' },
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
    async cv({ page, url, capture }) {
      await page.goto(new URL('cv/', url).href)
      await page.getByRole('heading', { level: 1 }).first().waitFor()
      await capture('cv-haut')
    },
  },
}
export default scenarios
