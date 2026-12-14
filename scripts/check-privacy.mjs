#!/usr/bin/env node
/**
 * Contrôle de confidentialité du build public.
 *
 * 1. Motifs de secrets courants (jetons GitHub, clés d'API, clés privées, JWT).
 * 2. Liens vers des repositories Flatoupix absents de la liste publique.
 * 3. Adresses e-mail.
 * 4. Liste noire privée (noms de projets confidentiels) : lue depuis la variable
 *    PRIVACY_DENYLIST (CI, secret GitHub) ou le fichier PRIVACY_DENYLIST_FILE.
 *    Elle n'est jamais versionnée dans ce dépôt public.
 *
 * Usage : node scripts/check-privacy.mjs <dossier du build>
 */
import { readFile, readdir } from 'node:fs/promises'
import { gunzipSync } from 'node:zlib'
import { existsSync } from 'node:fs'
import { extname, join, relative, resolve } from 'node:path'

const root = resolve(process.argv[2] ?? '.output/public')
const TEXT = new Set(['.html', '.js', '.json', '.txt', '.xml', '.css', '.svg', '.md'])

const SECRET_PATTERNS = [
  ['jeton GitHub', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ['clé AWS', /\bAKIA[0-9A-Z]{16}\b/],
  ['clé Google', /\bAIza[0-9A-Za-z_-]{35}\b/],
  ['clé OpenAI / Anthropic', /\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{24,}\b/],
  ['clé Stripe', /\b[sr]k_live_[0-9a-zA-Z]{20,}\b/],
  ['clé privée', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['JWT', /\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
]
const EMAIL = /[A-Za-z0-9._%+-]+@(?!2x\b|3x\b)[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
const EMAIL_ALLOW = [/@vitejs\b/, /@nuxt\b/, /@vue\b/, /@fontsource\b/]

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await walk(path))
    else if (TEXT.has(extname(entry.name))) out.push(path)
  }
  return out
}

async function loadDenylist() {
  let raw = process.env.PRIVACY_DENYLIST ?? ''
  const file = process.env.PRIVACY_DENYLIST_FILE ?? resolve('../_private-audit/privacy-denylist.txt')
  if (!raw && existsSync(file)) raw = await readFile(file, 'utf8')
  return raw
    .split(/[\n,]/)
    .map(line => line.trim())
    .filter(line => line && !line.startsWith('#'))
    .map((line) => {
      // /motif/drapeaux pour une expression régulière, sinon mot entier insensible à la casse.
      const m = line.match(/^\/(.+)\/([a-z]*)$/)
      return m ? new RegExp(m[1], m[2]) : new RegExp(`\\b${line.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')
    })
}

const { repositories } = JSON.parse(await readFile(new URL('./public-repos.json', import.meta.url), 'utf8'))
const publicRepos = new Set(repositories.map(r => r.toLowerCase()))
const denylist = await loadDenylist()
const problems = []

for (const file of await walk(root)) {
  const raw = await readFile(file, 'utf8')
  // Nuxt Content distribue aussi ses collections sous forme de SQL gzip en base64.
  const text = file.endsWith('/sql_dump.txt') && raw.startsWith('H4sI')
    ? gunzipSync(Buffer.from(raw, 'base64')).toString('utf8')
    : raw
  const rel = relative(root, file)
  for (const [label, pattern] of SECRET_PATTERNS) {
    if (pattern.test(text)) problems.push(`${rel} : ${label}`)
  }
  for (const m of text.matchAll(/github\.com\/Flatoupix\/([A-Za-z0-9._-]+)/gi)) {
    const repo = m[1].replace(/\.git$/, '').toLowerCase()
    if (!publicRepos.has(repo)) problems.push(`${rel} : lien vers un repository non public`)
  }
  for (const m of text.matchAll(EMAIL)) {
    if (!EMAIL_ALLOW.some(a => a.test(m[0]))) problems.push(`${rel} : adresse e-mail`)
  }
  for (const pattern of denylist) {
    pattern.lastIndex = 0
    if (pattern.test(text)) problems.push('Terme confidentiel détecté dans le build')
  }
}

const unique = [...new Set(problems)]
if (unique.length) {
  console.error(`Contrôle de confidentialité : ${unique.length} problème(s)`)
  for (const p of unique) console.error(`  - ${p}`)
  process.exit(1)
}
console.log(`Contrôle de confidentialité : OK (${denylist.length} terme(s) en liste noire${denylist.length ? '' : ', liste noire absente'})`)
