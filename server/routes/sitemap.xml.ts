import { queryCollection } from '@nuxt/content/server'

const STATIC_ROUTES = ['/', '/projets', '/engineering', '/agentic', '/game-lab', '/product-lab', '/musique', '/parcours', '/lab', '/contact', '/cv', '/games/crazy-popping-catz']

/** Sitemap généré au build (prérendu). */
export default defineEventHandler(async (event) => {
  const base = useRuntimeConfig().public.siteUrl
  const projects = await queryCollection(event, 'projects').select('path').all()
  const urls = [...STATIC_ROUTES, ...projects.map(p => p.path.replace(/^\/projects\//, '/projets/'))]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(u => `  <url><loc>${base}${u === '/' ? '/' : u}</loc></url>`)
    .join('\n')}\n</urlset>\n`
})
