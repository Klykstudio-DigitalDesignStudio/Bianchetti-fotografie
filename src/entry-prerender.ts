import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createSiteRouter } from './router'
import { useWebsiteContent } from './lib/pages'
import { buildPageTitle } from './lib/site'

export async function prerender(path: string) {
  await useWebsiteContent().ready
  const router = createSiteRouter()
  await router.push(path)
  await router.isReady()
  const context: Record<string, any> = {}
  const html = await renderToString(createSSRApp(App).use(router), context)
  return { html, seo: context.seo || {}, title: buildPageTitle(context.seo?.title, context.seo?.siteTitle) }
}
export async function prerenderPaths() {
  const {content, ready} = useWebsiteContent()
  await ready
  return ['/', '/chi-sono', '/portfolio', '/contatti', ...content.value.home.albums.map(album => '/portfolio/' + encodeURIComponent(album.slug)), '/404']
}
