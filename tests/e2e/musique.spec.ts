import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('les projets musicaux sont accessibles depuis l’accueil', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Découvrir les projets musicaux' }).click()
  await expect(page).toHaveURL(/\/musique\/?$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Musique.')
  await expect(page.getByRole('heading', { name: 'K.A.E.L.I.S.', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'NOVA', exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'PARALLAX MIND', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Apple Music' })).toHaveAttribute('href', /^https:\/\/music\.apple\.com\//)
  await expect(page.locator('main article')).toHaveCount(7)
  for (const img of await page.locator('main article img').all()) {
    await img.scrollIntoViewIfNeeded()
    await expect.poll(() => img.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1)
  await expect(page.locator('main audio')).toHaveCount(0)
})

for (const scheme of ['light', 'dark'] as const) {
  test(`musique accessible en mode ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
    await page.goto('/musique')
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(results.violations.filter(v => v.impact === 'serious' || v.impact === 'critical').map(v => v.id)).toEqual([])
  })
}

test('la rubrique musique apparaît au sitemap', async ({ request }) => {
  const response = await request.get('/sitemap.xml')
  expect(await response.text()).toContain('https://flatoupix.github.io/musique')
})
