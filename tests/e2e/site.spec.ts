import { expect, test } from '@playwright/test'

const ROUTES = ['/', '/projets', '/jouer', '/engineering', '/agentic', '/game-lab', '/product-lab', '/parcours', '/contact', '/projets/garageverse', '/projets/dogaan', '/games/crazy-popping-catz']

test.describe('navigation', () => {
  for (const route of ROUTES) {
    test(`${route} se charge sans erreur`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', e => errors.push(e.message))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push(m.text())
      })
      const response = await page.goto(route)
      expect(response?.status()).toBe(200)
      await expect(page.locator('h1')).toHaveCount(1)
      await page.waitForLoadState('networkidle')
      expect(errors).toEqual([])
    })
  }

  test('le menu principal mène aux sections', async ({ page, isMobile }) => {
    await page.goto('/')
    if (isMobile) await page.getByRole('button', { name: 'Menu' }).click()
    const nav = page.getByRole('navigation', { name: 'Navigation principale' }).filter({ visible: true })
    await nav.getByRole('link', { name: 'Engineering' }).click()
    await expect(page).toHaveURL(/\/engineering$/)
    await expect(page.locator('h1')).toHaveText('Engineering')
  })

  test('une page inconnue renvoie la page 404', async ({ page }) => {
    const response = await page.goto('/nexiste-pas')
    expect(response?.status()).toBe(404)
  })

  for (const scheme of ['light', 'dark'] as const) {
    test(`le fond est une prairie verte nuancée (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
      for (const route of ['/', '/projets/garageverse', '/cv']) {
        await page.goto(route)
        const { color, image } = await page.evaluate(() => {
          const style = getComputedStyle(document.documentElement)
          return { color: style.backgroundColor, image: style.backgroundImage }
        })
        const [r, g, b] = (color.match(/\d+(\.\d+)?/g) ?? []).map(Number) as [number, number, number]
        // Le vert domine : ni papier blanc/crème, ni gris.
        expect(g, `${route} ${color}`).toBeGreaterThan(r)
        expect(g, `${route} ${color}`).toBeGreaterThan(b)
        expect(g - Math.min(r, b), `${route} ${color}`).toBeGreaterThanOrEqual(20)
        expect(image, route).toMatch(/gradient/)
      }
    })
  }

  test('aucun débordement horizontal', async ({ page }) => {
    for (const route of [...ROUTES, '/projets/orchestrator', '/projets/super-potatoes-extractor', '/cv']) {
      await page.goto(route)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, route).toBeLessThanOrEqual(1)
    }
  })
})

test.describe('publication', () => {
  test('app-ads.txt reste servi à la racine', async ({ request }) => {
    const response = await request.get('/app-ads.txt')
    expect(response.status()).toBe(200)
    expect(await response.text()).toContain('google.com, pub-6015621851012331, DIRECT, f08c47fec0942fa0')
  })

  test('le sitemap liste les fiches projets', async ({ request }) => {
    const text = await (await request.get('/sitemap.xml')).text()
    expect(text).toContain('https://flatoupix.github.io/projets/garageverse')
    expect(text).toContain('https://flatoupix.github.io/projets/dogaan')
  })
})

test.describe('projets', () => {
  test('les filtres réduisent la liste et se reflètent dans l\'URL', async ({ page }) => {
    await page.goto('/projets')
    const cards = page.locator('main article')
    const total = await cards.count()
    await page.getByRole('combobox', { name: 'Contribution' }).selectOption('agent-delegated')
    await expect(page).toHaveURL(/contribution=agent-delegated/)
    await expect(cards).not.toHaveCount(total)
    await expect(cards.filter({ hasText: 'GarageVerse' })).toHaveCount(1)
    await page.getByRole('button', { name: 'Réinitialiser les filtres' }).click()
    await expect(cards).toHaveCount(total)
  })

  test('un dépôt privé n\'expose aucun lien GitHub', async ({ page }) => {
    await page.goto('/projets/orchestrator')
    await expect(page.getByText('Dépôt privé')).toBeVisible()
    await expect(page.locator('a[href*="github.com/Flatoupix/orchestrator"]')).toHaveCount(0)
  })

  test('une fiche indique les rôles humain et IA', async ({ page }) => {
    await page.goto('/projets/garageverse')
    const facts = page.getByRole('complementary', { name: 'Fiche technique' })
    await expect(facts).toContainText('Rôle de Pierre')
    await expect(facts).toContainText('Implémentation déléguée à des agents')
    await expect(facts).toContainText('aucune ligne de code')
  })
})

test.describe('jeux', () => {
  test('un clic depuis l\'accueil lance un jeu', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Jouer à Koniwa' }).first().click()
    await expect(page).toHaveURL(/\/jouer\/koniwa$/)
    await expect(page.locator('h1')).toHaveText('Koniwa')
    // Flutter ajoute son hôte de rendu une fois le jeu démarré.
    await expect(page.frameLocator('iframe').locator('flutter-view, flt-glass-pane').first()).toBeAttached({ timeout: 25_000 })
    await page.getByRole('link', { name: /Quitter/ }).click()
    await expect(page).toHaveURL(/\/projets\/koniwa$/)
  })

  test('chaque jeu proposé a sa page, sans débordement', async ({ page }) => {
    await page.goto('/jouer')
    const links = await page.getByRole('link', { name: /^Jouer à / }).evaluateAll(a => a.map(l => l.getAttribute('href')!))
    expect(links.length).toBeGreaterThanOrEqual(6)
    // Les jeux servis par d'autres dépôts n'existent pas en local : seule la page est vérifiée.
    await page.route(url => !/^\/(jouer|projets|_nuxt|images|decor|favicon)/.test(url.pathname), route => route.fulfill({ contentType: 'text/html', body: '<p>jeu</p>' }))
    for (const href of links) {
      await page.goto(href)
      await expect(page.locator('iframe')).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), href).toBeLessThanOrEqual(1)
    }
  })

  test('un jeu absent du web l\'explique au lieu de proposer un bouton', async ({ page }) => {
    await page.goto('/projets/neon-carnage')
    await expect(page.getByText('Pas de version en ligne')).toBeVisible()
    await expect(page.getByRole('link', { name: /^Jouer/ }).filter({ hasText: 'Néon' })).toHaveCount(0)
  })
})

test.describe('CV', () => {
  test('la page CV n\'expose ni e-mail ni ville', async ({ page }) => {
    await page.goto('/cv')
    await expect(page.locator('h1')).toHaveText('Pierre Nowak')
    await expect(page.getByText('Maisons du Monde').first()).toBeVisible()
    const text = await page.locator('body').innerText()
    expect(text).not.toMatch(/@gmail|Sainte-Genevi/i)
  })

  test('le PDF du CV est servi', async ({ request }) => {
    const response = await request.get('/cv/pierre-nowak-cv.pdf')
    expect(response.status()).toBe(200)
    expect(response.headers()['content-type']).toContain('application/pdf')
  })

  test('le parcours affiche la chronologie', async ({ page }) => {
    await page.goto('/parcours')
    await expect(page.getByRole('heading', { name: 'Développeur front-end', exact: true }).first()).toBeVisible()
    await expect(page.getByText('AMD Technic', { exact: true })).toBeVisible()
  })
})

test('les quatre sélecteurs restent dans le cadre des filtres', async ({ page }) => {
  await page.goto('/projets/')
  const form = page.getByRole('form', { name: 'Filtrer les projets' })
  await expect(form.locator('select')).toHaveCount(4)
  const contained = await form.evaluate((el) => {
    const bounds = el.getBoundingClientRect()
    return Array.from(el.querySelectorAll('select')).every((select) => {
      const field = select.getBoundingClientRect()
      return field.left >= bounds.left && field.right <= bounds.right
    })
  })
  expect(contained).toBe(true)
})

test('le portrait se charge', async ({ page }) => {
  await page.goto('/')
  const portrait = page.getByRole('img', { name: 'Portrait de Pierre Nowak' })
  await expect(portrait).toBeVisible()
  await expect(portrait).toHaveJSProperty('naturalWidth', 800)
  await expect(page.getByText('Creative technologist', { exact: true }).first()).toBeVisible()
  await expect(page.getByText('Développeur front-end chez Maisons du Monde', { exact: true })).toBeVisible()
})
