import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve, sep } from 'node:path'

const root = process.cwd()
const dist = resolve(root, 'dist')
const output = resolve(dist, 'studio')
if (!output.startsWith(dist + sep) || output !== resolve(root, 'dist/studio')) {
  throw new Error('Studio output must stay inside dist/studio.')
}
// Ensure the website was built before allowing the CLI to clean its own subfolder.
await readFile(resolve(dist, 'index.html'), 'utf8')
const result = spawnSync(process.execPath, [resolve(root, 'node_modules/sanity/bin/sanity'), 'build', output, '--yes'], {
  cwd: root,
  stdio: 'inherit',
  env: { ...process.env, SANITY_STUDIO_BASEPATH: '/studio', SANITY_STUDIO_SELF_HOSTED: 'true' },
})
if (result.error) throw result.error
if (result.status !== 0) process.exit(result.status || 1)

const htmlFile = resolve(output, 'index.html')
const html = (await readFile(htmlFile, 'utf8'))
  .replaceAll('href="/static/', 'href="/studio/static/')
  .replaceAll('src="/static/', 'src="/studio/static/')
await writeFile(htmlFile, html, 'utf8')
const manifestFile = resolve(output, 'static/manifest.webmanifest')
const manifest = JSON.parse(await readFile(manifestFile, 'utf8'))
manifest.start_url = '/studio/'
manifest.scope = '/studio/'
manifest.icons = (manifest.icons || []).map(icon => ({
  ...icon,
  src: icon.src?.startsWith('/static/') ? '/studio' + icon.src : icon.src,
}))
await writeFile(manifestFile, JSON.stringify(manifest), 'utf8')
if (!html.includes('/studio/static/')) throw new Error('Studio asset URLs must use /studio/static/.')
const inlineHashes = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter(([,attributes,body]) => !/\bsrc\s*=/i.test(attributes) && body.trim())
  .map(([, , body]) => "'sha256-" + createHash('sha256').update(body).digest('base64') + "'")
const csp = [
  "default-src 'self'",
  "script-src 'self' " + inlineHashes.join(' ') + ' https://core.sanity-cdn.com',
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' https: data: blob:",
  "font-src 'self' https://studio-static.sanity.io data:",
  "connect-src 'self' https://*.sanity.io wss://*.sanity.io https://*.sanity-cdn.com",
  "worker-src 'self' blob:",
  'frame-src https://*.sanity.io',
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self' https://*.sanity.io",
  'upgrade-insecure-requests',
].join('; ')
const headersFile = resolve(dist, '_headers')
const websiteHeaders = await readFile(resolve(root, 'public/_headers'), 'utf8')
await writeFile(headersFile, websiteHeaders + `\n# Self-hosted Studio: override only its CSP; public website policy stays unchanged.\n/studio/*\n  ! Content-Security-Policy\n  Content-Security-Policy: ${csp}\n  X-Robots-Tag: noindex, nofollow\n`, 'utf8')
const workerSource = await readFile(resolve(root, 'scripts/studio-worker.mjs'), 'utf8')
await writeFile(resolve(dist, '_worker.js'), workerSource.replace("'__STUDIO_CSP__'", JSON.stringify(csp)), 'utf8')
await writeFile(resolve(dist, '_routes.json'), JSON.stringify({
  version: 1,
  include: ['/studio', '/studio/*'],
  exclude: ['/studio/static/*'],
}), 'utf8')
console.log('Studio built at /studio/ with dedicated security headers and inline-script hashes.')
