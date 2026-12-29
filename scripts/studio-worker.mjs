// Compiled into dist/_worker.js with the CSP generated from the Studio HTML.
const studioCsp = '__STUDIO_CSP__'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const isStudio = url.pathname === '/studio' || url.pathname.startsWith('/studio/')
    if (!isStudio || url.pathname.startsWith('/studio/static/')) return env.ASSETS.fetch(request)
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } })
    }
    let response = await env.ASSETS.fetch(request)
    const isNavigation = request.headers.get('accept')?.includes('text/html') || !/\.[^/]+$/.test(url.pathname)
    if (response.status === 404 && isNavigation) {
      await response.body?.cancel()
      url.pathname = '/studio/'
      url.search = ''
      response = await env.ASSETS.fetch(new Request(url, { method: request.method, headers: request.headers }))
    }
    const headers = new Headers(response.headers)
    headers.set('Content-Security-Policy', studioCsp)
    headers.set('X-Content-Type-Options', 'nosniff')
    headers.set('X-Frame-Options', 'DENY')
    headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
    headers.set('X-Robots-Tag', 'noindex, nofollow')
    headers.set('Cache-Control', 'no-cache')
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
  },
}
