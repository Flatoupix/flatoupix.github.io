import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const PAGES = ['/', '/projets', '/projets/garageverse', '/jouer', '/parcours', '/engineering', '/contact', '/cv']

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`accessibilité (${scheme})`, () => {
    for (const route of PAGES) {
      test(route, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
        await page.goto(route)
        await page.waitForLoadState('networkidle')
        const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
        const serious = results.violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
        expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([])
      })
    }
  })
}

test('lien d\'évitement vers le contenu', async ({ page, isMobile }) => {
  test.skip(isMobile, 'navigation clavier testée sur bureau')
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Aller au contenu' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeVisible()
})
