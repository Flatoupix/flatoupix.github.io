#!/usr/bin/env node
/**
 * Vérifie que chaque lien interne des pages générées mène à un fichier existant,
 * et que les fichiers indispensables (app-ads.txt, 404.html, .nojekyll) sont présents.
 * Usage : node scripts/check-links.mjs <dossier du build>
 */
import { readFile, readdir } from 'node:fs/promises'
import { existsSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.output/public')
const REQUIRED = ['og.png', 'cv/pierre-nowak-cv.pdf', 'app-ads.txt', '404.html', '.nojekyll', 'robots.txt', 'sitemap.xml']
/** Sites de projets servis par d'autres repositories sous le même domaine. */
const PROJECT_SITES = ['/GarageVerse/', '/chromavore/', '/helios-bloom/', '/word-fighter/', '/crazy-popping-catz-privacy/', '/dogaan-game/']

async function htmlFiles(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await htmlFiles(path))
    else if (entry.name.endsWith('.html')) out.push(path)
  }
  return out
}

function resolves(path) {
  const clean = decodeURIComponent(path.split(/[?#]/)[0])
  const base = join(root, clean)
  return [base, join(base, 'index.html'), `${base}.html`].some(p => existsSync(p) && statSync(p).isFile())
}

const problems = []
for (const file of REQUIRED) {
  if (!existsSync(join(root, file))) problems.push(`fichier manquant : ${file}`)
}
for (const site of PROJECT_SITES) {
  if (existsSync(join(root, site))) problems.push(`le build masque le site de projet ${site}`)
}

let checked = 0
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, 'utf8')
  for (const m of html.matchAll(/\b(?:href|src|srcset)="([^"]+)"/g)) {
    const href = m[1]
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_nuxt/')) continue
    if (PROJECT_SITES.some(s => href.startsWith(s))) continue
    checked++
    if (!resolves(href)) problems.push(`${relative(root, file)} → ${href}`)
  }
}

if (problems.length) {
  console.error(`Liens : ${problems.length} problème(s)`)
  for (const p of [...new Set(problems)]) console.error(`  - ${p}`)
  process.exit(1)
}
console.log(`Liens internes : ${checked} vérifiés, tous valides`)
