#!/usr/bin/env node
/**
 * Génère public/cv/pierre-nowak-cv.pdf à partir de la page /cv du build.
 * Prérequis : `npm run generate` et `npx playwright install chromium`.
 * Usage : node scripts/build-cv-pdf.mjs
 */
import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const port = 4180
const output = 'public/cv/pierre-nowak-cv.pdf'

const server = spawn(process.execPath, ['scripts/serve-static.mjs', '.output/public', String(port)], { stdio: 'pipe' })
await new Promise((resolve, reject) => {
  server.stdout.on('data', d => String(d).includes('Serving') && resolve())
  server.on('error', reject)
})

try {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  const page = await browser.newPage()
  await page.emulateMedia({ media: 'print', colorScheme: 'light', reducedMotion: 'reduce' })
  await page.goto(`http://127.0.0.1:${port}/cv`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await mkdir('public/cv', { recursive: true })
  await page.pdf({ path: output, format: 'A4', printBackground: false, preferCSSPageSize: true, tagged: true, outline: true })
  await browser.close()
  console.log(`CV généré : ${output}`)
}
finally {
  server.kill()
}
