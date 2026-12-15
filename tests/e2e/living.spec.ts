import { expect, test } from '@playwright/test'

test.describe('écosystème', () => {
  test('le canvas ambiant n\'intercepte jamais les clics', async ({ page }) => {
    await page.goto('/')
    const canvas = page.locator('canvas.living-layer')
    await expect(canvas).toBeAttached()
    await expect(canvas).toHaveCSS('pointer-events', 'none')
    await expect(canvas).toHaveAttribute('aria-hidden', 'true')
  })

  test('arrêté par défaut si le système demande moins d\'animations', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('canvas.living-layer')).toBeHidden()
    await expect(page.getByRole('button', { name: /Écosystème : arrêté/ })).toBeVisible()
    await context.close()
  })

  test('la nuit reste figée après réactivation en mouvement réduit', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
    await page.goto('/')
    await page.getByRole('button', { name: /Écosystème : arrêté/ }).click()
    const canvas = page.locator('canvas.living-layer')
    await expect(canvas).toBeVisible()
    await expect.poll(() => canvas.evaluate((el: HTMLCanvasElement) => el.width)).toBeGreaterThan(300)
    await page.evaluate(() => document.fonts.ready.then(() => true))
    await page.waitForTimeout(300)
    const snapshot = () => canvas.evaluate((el: HTMLCanvasElement) => el.toDataURL())
    const first = await snapshot()
    await page.waitForTimeout(1000)
    expect(await snapshot() === first).toBe(true)
  })

  test('le réglage change de mode et persiste', async ({ page }) => {
    await page.goto('/')
    const toggle = page.getByRole('button', { name: /Écosystème :/ })
    await expect(toggle).toHaveAccessibleName(/vivant/)
    await toggle.click()
    await expect(toggle).toHaveAccessibleName(/calme/)
    await toggle.click()
    await expect(toggle).toHaveAccessibleName(/arrêté/)
    await expect(page.locator('canvas.living-layer')).toBeHidden()
    await page.reload()
    await expect(page.getByRole('button', { name: /Écosystème :/ })).toHaveAccessibleName(/arrêté/)
  })

  test('les lueurs suivent le thème et pulsent derrière les cartels', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' })
    await page.goto('/')
    const canvas = page.locator('canvas.living-layer')
    await expect(canvas).toHaveCSS('z-index', '0')
    const sample = () => canvas.evaluate((el: HTMLCanvasElement) => {
      const pixels = el.getContext('2d')!.getImageData(0, 0, el.width, el.height).data
      const points = []
      for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3]! > 60 && Math.abs(pixels[i]! - 226) <= 2
          && Math.abs(pixels[i + 1]! - 249) <= 2 && Math.abs(pixels[i + 2]! - 149) <= 2) {
          points.push(i, pixels[i + 3])
        }
      }
      return points
    })
    await page.getByRole('button', { name: 'Passer au thème sombre' }).click()
    await expect.poll(sample).not.toEqual([])
    const first = await sample()
    await page.waitForTimeout(1000)
    await expect.poll(sample).not.toEqual(first)
    await page.getByRole('button', { name: 'Passer au thème clair' }).click()
    await expect.poll(sample).toEqual([])
  })

  test('la simulation tourne et dessine', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(3500)
    const painted = await page.evaluate(() => {
      const c = document.querySelector<HTMLCanvasElement>('canvas.living-layer')!
      const data = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
      for (let i = 3; i < data.length; i += 4) if (data[i]! > 0) return true
      return false
    })
    expect(painted).toBe(true)
  })

  test('le Lab se contrôle au clavier', async ({ page }) => {
    await page.goto('/lab')
    const play = page.getByRole('button', { name: /^(Pause|Lancer)$/ })
    await expect(play).toHaveText('Pause')
    await play.focus()
    await page.keyboard.press('Enter')
    await expect(play).toHaveText('Lancer')
    await page.getByRole('button', { name: 'Papillon' }).click()
    await expect(page.getByRole('img', { name: /Terrarium/ })).toBeVisible()
  })

  test('la prairie peint aussi la colonne centrale, pas seulement les marges', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(3500)
    const painted = await page.evaluate(() => {
      const c = document.querySelector<HTMLCanvasElement>('canvas.living-layer')!
      const ctx = c.getContext('2d')!
      const bands = [[0.3, 0.7], [0.1, 0.9]] as const
      const band = c.width > 900 ? bands[0] : bands[1]
      const x0 = Math.floor(c.width * band[0])
      const data = ctx.getImageData(x0, 0, Math.floor(c.width * band[1]) - x0, c.height).data
      for (let i = 3; i < data.length; i += 4) if (data[i]! > 0) return true
      return false
    })
    expect(painted).toBe(true)
  })

  test('l’accueil n’a plus d’encart jardin et la prairie reste statique sous reduced-motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('.garden-panel, .garden-stage, .garden-fallback')).toHaveCount(0)
    await expect(page.getByRole('img', { name: /Scène de jardin/ })).toHaveCount(0)
    await expect(page.locator('canvas.living-layer')).toBeHidden()
    const background = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundImage)
    expect(background).toMatch(/gradient/)
    await expect(page.getByRole('link', { name: 'Voir le CV' })).toBeVisible()
    await context.close()
  })

  test('le thème sombre s\'applique et persiste', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    await page.getByRole('button', { name: 'Passer au thème sombre' }).click()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  })

  test('un clic sur un bouton n\'est jamais interprété par l\'écosystème', async ({ page }) => {
    await page.goto('/')
    await page.waitForTimeout(2500)
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: /Passer au thème/ }).click()
    const log = await page.evaluate(() => localStorage.getItem('flatoupix:observations') ?? '[]')
    expect(JSON.parse(log)).not.toContain('seeder')
  })
})

test('le mode arrêté couvre le Lab, y compris après rechargement', async ({ page }) => {
  await page.goto('/lab/')
  const toggle = page.getByRole('button', { name: /Écosystème :/ })
  await expect(page.getByRole('button', { name: 'Pause', exact: true })).toBeVisible()
  await expect(page.locator('canvas.living-layer')).toBeHidden()
  await toggle.click()
  await toggle.click()
  await expect(page.getByRole('button', { name: 'Activer l’écosystème' })).toBeVisible()
  await page.reload()
  await expect(toggle).toHaveAccessibleName(/arrêté/)
  await expect(page.locator('canvas:visible')).toHaveCount(0)
  await page.getByRole('button', { name: 'Activer l’écosystème' }).click()
  await expect(page.getByRole('img', { name: /Terrarium/ })).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('canvas:visible')).toHaveCount(0)
})
