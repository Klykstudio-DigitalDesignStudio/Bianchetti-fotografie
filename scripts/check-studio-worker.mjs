import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import worker from '../dist/_worker.js'

const calls = []
const env = { ASSETS: { async fetch(request) {
  const path = new URL(request.url).pathname
  calls.push({path,method:request.method})
  if (path === '/studio/') return new Response(request.method === 'HEAD' ? null : '<div id="sanity"></div>', {headers:{'Content-Type':'text/html'}})
  if (path === '/studio/static/app.js') return new Response('export default {}', {headers:{'Content-Type':'application/javascript'}})
  return new Response('Missing asset', {status:404})
} } }
const request = (path, method = 'GET') => new Request('https://studio.example.test' + path, {method,headers:{accept:'text/html'}})
let response = await worker.fetch(request('/studio/structure/photoAlbum;album-example'), env)
assert.equal(response.status,200)
assert.match(await response.text(),/id="sanity"/)
assert.deepEqual(calls.map(call=>call.path),['/studio/structure/photoAlbum;album-example','/studio/'])
assert.match(response.headers.get('content-security-policy'),/sha256-/)
assert(!response.headers.get('content-security-policy').includes('__STUDIO_CSP__'))
assert.equal(response.headers.get('x-robots-tag'),'noindex, nofollow')
calls.length = 0
response = await worker.fetch(request('/studio/structure/aboutPage','HEAD'), env)
assert.equal(response.status,200)
assert.equal(await response.text(),'')
assert(calls.every(call=>call.method==='HEAD'))
for (const path of ['/studio/static/missing.js','/portfolio/unknown','/studio-other']) {
  calls.length = 0
  response = await worker.fetch(request(path), env)
  assert.equal(response.status,404)
  assert.deepEqual(calls.map(call=>call.path),[path])
}
calls.length = 0
response = await worker.fetch(request('/studio/','POST'), env)
assert.equal(response.status,405)
assert.equal(calls.length,0)
response = await worker.fetch(request('/studio/static/app.js'), env)
assert.equal(response.headers.get('content-type'),'application/javascript')
const routes = JSON.parse(await readFile('dist/_routes.json','utf8'))
assert.deepEqual(routes.include,['/studio','/studio/*'])
assert.deepEqual(routes.exclude,['/studio/static/*'])
console.log('Studio routing passed: deep links, HEAD, security headers, public-route isolation, static assets and unsupported methods.')
