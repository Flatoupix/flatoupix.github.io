#!/usr/bin/env node
/**
 * Exporte les lisières du décor Koniwa (app/engine/koniwa/scene.ts) en SVG pour le fond CSS,
 * visible avant le chargement du moteur, écosystème arrêté ou mouvement réduit.
 * À relancer après toute modification du décor ou des tokens --scene-* : node scripts/build-decor.mjs
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

const HEIGHT = 535
const WIDTH = 1000
const EDGE = 190

const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, appType: 'custom', logLevel: 'error' })
const { buildScene } = await vite.ssrLoadModule('/app/engine/koniwa/scene.ts')
const css = await readFile('app/assets/css/tokens.css', 'utf8')
const [day, night] = css.split('[data-theme="dark"]')
const kebab = name => name.replace(/([A-Z]|\d)/g, m => `-${m.toLowerCase()}`)
const n = value => Number(value.toFixed(1))

await mkdir('public/decor', { recursive: true })
const { shapes, eyes } = buildScene(WIDTH, HEIGHT)
for (const [theme, tokens] of [['jour', day], ['nuit', night]]) {
  const color = (name) => {
    const match = tokens.match(new RegExp(`--scene-${kebab(name)}: (#[0-9a-f]+);`))
    if (!match) throw new Error(`Token --scene-${kebab(name)} introuvable (${theme})`)
    return match[1]
  }
  for (const [side, slug, offset] of [['left', 'gauche', 0], ['right', 'droite', WIDTH - EDGE]]) {
    const ovals = shapes.filter(s => s.side === side).map((s) => {
      const cx = n(s.x - offset)
      const cy = n(s.y)
      const turn = s.rot ? ` transform="rotate(${n((s.rot * 180) / Math.PI)} ${cx} ${cy})"` : ''
      return `<ellipse cx="${cx}" cy="${cy}" rx="${n(s.rx)}" ry="${n(s.ry)}" fill="${color(s.fill)}"${turn}/>`
    })
    if (side === 'right') {
      for (const dx of [-12, 12]) {
        const cx = n(eyes.x + dx - offset)
        ovals.push(`<ellipse cx="${cx}" cy="${n(eyes.y)}" rx="8" ry="10" fill="${color('eye')}"/>`)
        ovals.push(`<circle cx="${cx - 2}" cy="${n(eyes.y - 3)}" r="4.4" fill="${color('pupil')}"/>`)
      }
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${EDGE}" height="${HEIGHT}" viewBox="0 0 ${EDGE} ${HEIGHT}">\n${ovals.join('\n')}\n</svg>\n`
    await writeFile(`public/decor/lisiere-${slug}-${theme}.svg`, svg)
  }
}
await vite.close()
