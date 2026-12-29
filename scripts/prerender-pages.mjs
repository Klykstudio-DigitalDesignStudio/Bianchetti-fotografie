import { createServer, loadEnv } from 'vite'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'

const root = process.cwd()
const output = resolve(root, 'dist')
const template = await readFile(resolve(output, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(resolve(output, '.vite/manifest.json'), 'utf8'))
const env = { ...loadEnv('production', root, 'VITE_'), ...process.env }
const configuredOrigin = env.VITE_SITE_URL?.trim().replace(/\/+$/, '') || ''
const origin = configuredOrigin && !/(?:localhost|127\.0\.0\.1|example\.(?:com|org|net)|tuodominio\.it)/i.test(new URL(configuredOrigin).hostname) ? configuredOrigin : ''
const server = await createServer({ mode:'production', optimizeDeps:{noDiscovery:true,entries:[]}, server:{middlewareMode:true,hmr:false}, appType:'custom' })
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))
const clean = value => String(value || '').replace(/\s+/g,' ').trim()

function withoutPlaceholderUrls(value) {
  if (Array.isArray(value)) return value.map(withoutPlaceholderUrls)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value)
    .filter(([,item]) => typeof item !== 'string' || !item.startsWith('https://example.com'))
    .map(([key,item])=>[key,withoutPlaceholderUrls(item)]))
  return value
}

try {
  const { prerender, prerenderPaths } = await server.ssrLoadModule('/src/entry-prerender.ts')
  const paths = [...new Set(await prerenderPaths())]
  for (const path of paths) {
    if (!path.startsWith('/') || path.split('/').some(part => part === '..' || part === '.')) throw new Error('Invalid prerender path')
    const { html, seo, title } = await prerender(path)
    const description = clean(seo.description)
    const meta = (attribute, name, content) => `<meta data-seo-managed="true" ${attribute}="${escape(name)}" content="${escape(content)}" />`
    const absolute = value => /^https?:\/\//i.test(value) ? value : origin ? origin + (value.startsWith('/') ? value : '/' + value) : value
    const image = seo.image ? absolute(seo.image) : ''
    const head = [
      `<title>${escape(clean(title))}</title>`,
      meta('name','description',description),
      meta('name','robots',seo.noindex ? 'noindex, nofollow' : 'index, follow'),
      meta('property','og:site_name',seo.siteTitle || ''),
      meta('property','og:title',clean(title)),
      meta('property','og:description',description),
      meta('property','og:type',seo.type || 'website'),
      meta('name','twitter:card',image ? 'summary_large_image' : 'summary'),
      meta('name','twitter:title',clean(title)),
      meta('name','twitter:description',description),
    ]
    if (origin) {
      head.push(`<link id="dynamic-canonical" rel="canonical" href="${escape(origin + (seo.path || path))}" />`)
      head.push(meta('property','og:url',origin + (seo.path || path)))
    }
    if (image) head.push(meta('property','og:image',image),meta('name','twitter:image',image))
    if (seo.jsonLd) {
      const json = JSON.stringify(origin ? seo.jsonLd : withoutPlaceholderUrls(seo.jsonLd)).replace(/</g,'\\u003c')
      head.push(`<script id="dynamic-jsonld" type="application/ld+json">${json}</script>`)
    }
    let document = template
      .replace(/<title>[\s\S]*?<\/title>/i,'')
      .replace(/<meta[^>]+(?:name="(?:description|robots)"|property="og:site_name")[^>]*>/gi,'')
      .replace('</head>',head.join('\n')+'\n</head>')
      .replace('<div id="app"></div>',()=>'<div id="app">'+html+'</div>')
    for (const [source,asset] of Object.entries(manifest)) {
      document = document.replaceAll('/'+source,'/'+asset.file)
    }
    const file = path === '/404' ? resolve(output,'404.html') : resolve(output,'.'+path,'index.html')
    if (!file.startsWith(output + sep)) throw new Error('Prerender output must stay inside dist')
    await mkdir(dirname(file),{recursive:true})
    await writeFile(file,document,'utf8')
    // Clean-URL hosts and Vite preview resolve /page to /page.html.
    // Directory-index hosts use the copy above.
    if (path !== '/' && path !== '/404') {
      const cleanUrlFile = resolve(output,'.'+path+'.html')
      if (!cleanUrlFile.startsWith(output + sep)) throw new Error('Invalid clean URL output')
      await mkdir(dirname(cleanUrlFile),{recursive:true})
      await writeFile(cleanUrlFile,document,'utf8')
    }
  }
  console.log(`Prerendered ${paths.length} pages with readable HTML and individual metadata.`)
} finally { await server.close() }
