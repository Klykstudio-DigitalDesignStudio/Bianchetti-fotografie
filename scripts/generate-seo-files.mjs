import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { loadEnv } from 'vite'

const projectRoot = process.cwd()
const publicDir = resolve(projectRoot, 'public')
const settings = { ...loadEnv('production', projectRoot, 'VITE_'), ...process.env }
const siteUrl = (settings.VITE_SITE_URL || '').trim().replace(/\/+$/, '')
if (siteUrl && (!/^https?:\/\//i.test(siteUrl) || new URL(siteUrl).origin !== siteUrl)) {
  throw new Error('VITE_SITE_URL must be an absolute site origin, without paths or credentials.')
}
const publicOrigin = siteUrl && !/(?:localhost|127\.0\.0\.1|example\.(?:com|org|net)|tuodominio\.it)/i.test(new URL(siteUrl).hostname)
if (!publicOrigin) console.warn('SEO: set the real VITE_SITE_URL before publication. No placeholder URLs will be added to the sitemap.')
const contentSource = readFileSync(resolve(projectRoot, 'src/lib/content.ts'), 'utf8')
let albumSlugs = [...new Set([...contentSource.matchAll(/slug:\s*'([^']+)'/g)].map(match => match[1]))]

if (settings.VITE_SANITY_PROJECT_ID && settings.VITE_SANITY_DATASET) {
  try {
    const query = '*[_type == "photoAlbum" && defined(slug.current)].slug.current'
    const apiVersion = settings.VITE_SANITY_API_VERSION || '2025-02-19'
    const url = new URL('https://' + settings.VITE_SANITY_PROJECT_ID + '.api.sanity.io/v' + apiVersion + '/data/query/' + settings.VITE_SANITY_DATASET)
    url.searchParams.set('query', query)
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    const payload = await response.json()
    if (!Array.isArray(payload.result)) throw new Error('Unexpected album response')
    albumSlugs = [...new Set(payload.result.filter(slug => typeof slug === 'string' && slug.trim()))]
  } catch (error) {
    console.warn('Sitemap: Sanity unavailable; using local album slugs. ' + error.message)
  }
}
function escapeXml(value) {
  return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[char]))
}
const urls = publicOrigin ? ['/', '/chi-sono', '/portfolio', '/contatti', ...albumSlugs.map(slug => '/portfolio/' + encodeURIComponent(slug))] : []
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${escapeXml(siteUrl + url)}</loc>
    <changefreq>${url === '/' || url === '/portfolio' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${url === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>
`
mkdirSync(publicDir, { recursive: true })
writeFileSync(resolve(publicDir, 'sitemap.xml'), sitemap, 'utf8')
writeFileSync(resolve(publicDir, 'robots.txt'), 'User-agent: *\nAllow: /\n' + (publicOrigin ? '\nSitemap: ' + siteUrl + '/sitemap.xml\n' : ''), 'utf8')
