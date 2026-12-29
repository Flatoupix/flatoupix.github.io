/** Régénérer l’aperçu à partir du site statique, après npm run generate. */
import { spawn } from 'node:child_process'
import { chromium } from '@playwright/test'

const port = 4181
const server = spawn(process.execPath, ['scripts/serve-static.mjs', '.output/public', String(port)], { stdio: 'pipe' })
let browser
try {
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve)
    server.once('error', reject)
    server.once('exit', code => reject(new Error(`Serveur de prévisualisation arrêté (${code})`)))
  })
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
    colorScheme: 'dark',
  })
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle' })
  // Conserver l’identité et le portrait. Les contrôles n’ont pas d’utilité sur une carte statique.
  await page.addStyleTag({ content: `
    header nav, header div.ml-auto, .hero div.flex, .hero .text-lg:not(.job), main section:not(.hero), footer { display: none !important; }
    header { position: absolute !important; width: 100%; top: 34px !important; border: 0 !important; background: none !important; backdrop-filter: none !important; }
    .hero { height: 630px; padding-block: 0; }
    .hero .ds-label { font-size: 15px; }
    .hero .text-accent { font-size: 38px; margin-top: 28px; }
    .hero p.font-mono { font-size: 21px; margin-top: 36px; }
    .hero .job { font-size: 22px; }
    .hero h1 { font-size: 88px; }
    .hero .scene { transform: translateY(16px); }
  ` })
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.portrait-frame img').evaluate(image => image.decode())
  await page.screenshot({ path: 'public/og.png' })
}
finally {
  server.kill()
  await browser?.close()
}
