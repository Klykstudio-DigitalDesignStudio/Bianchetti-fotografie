import { shallowRef } from 'vue'
import { getHomepageContent, optimizeImageUrl, seedAboutSettings, seedAlbums, seedContactSettings, seedFooterSettings, seedGallerySettings, seedHeroSettings, seedMarqueeSettings, seedSocialSettings, type ContactCta, type HeroCta, type HomepageContent } from './content'
import { fetchSanityData, isSanityConfigured } from './sanity'
import { aboutPageDefaults, contactPageDefaults, portfolioPageDefaults, seedCategories, siteDefaults, uiDefaults } from './pageDefaults'
import { safeHref, contactHref } from './links'

export type SeoContent = { title: string; description: string; imageUrl: string }
export type Category = { _id: string; title: string; slug: string }
export type SiteSettings = Omit<typeof siteDefaults, 'footer'> & {
  logoDarkUrl: string; logoLightUrl: string
  labels: typeof uiDefaults
  footer: typeof siteDefaults.footer & { links: HeroCta[] }
  social: typeof seedSocialSettings
}
export type AboutPageContent = typeof aboutPageDefaults & { imageUrl: string; portfolioImageUrl: string; seo: SeoContent }
export type PortfolioPageContent = typeof portfolioPageDefaults & { seo: SeoContent }
export type ContactPageContent = typeof contactPageDefaults & { whatsapp: ContactCta; email: ContactCta; seo: SeoContent }
export type WebsiteContent = {
  home: HomepageContent; homeSeo: SeoContent; site: SiteSettings
  aboutPage: AboutPageContent; portfolioPage: PortfolioPageContent; contactPage: ContactPageContent; categories: Category[]
}
type PartialDeep<T> = T extends Array<infer U> ? Array<PartialDeep<U>> : T extends object ? { [P in keyof T]?: PartialDeep<T[P]> } : T
type WebsiteResponse = PartialDeep<Omit<WebsiteContent, 'home'>>

export const pagesQuery = `{
  "site": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    brandName, brandCaption, logoAlt, seoTitleSuffix,
    "logoDarkUrl": logoDark.asset->url, "logoLightUrl": logoLight.asset->url,
    navigation, labels, footer, social, callout
  },
  "homeSeo": *[_type == "heroSettings" && _id == "heroSettings"][0].seo{title, description, "imageUrl": image.asset->url},
  "aboutPage": *[_type == "aboutPage" && _id == "aboutPage"][0]{
    title, subtitle, description, "imageUrl": image.asset->url, imageAlt, cta, processTitle, steps,
    portfolioTitle, "portfolioImageUrl": portfolioImage.asset->url, portfolioImageAlt, portfolioCta,
    seo{title, description, "imageUrl": image.asset->url}
  },
  "portfolioPage": *[_type == "portfolioPage" && _id == "portfolioPage"][0]{
    title, description, allLabel, filtersLabel, emptyMessage,
    seo{title, description, "imageUrl": image.asset->url}
  },
  "contactPage": *[_type == "contactPage" && _id == "contactPage"][0]{
    title, description, panelTitle, panelDescription, whatsapp, email,
    seo{title, description, "imageUrl": image.asset->url}
  },
  "categories": *[_type == "albumCategory"] | order(coalesce(orderRank, 999) asc, title asc){_id, title, "slug": slug.current}
}`

function text(value: unknown, fallback: string) { return typeof value === 'string' ? value.trim() : fallback }
function strings<T extends Record<string, string>>(fallback: T, value?: Partial<T>): T {
  return Object.fromEntries(Object.entries(fallback).map(([key, defaultValue]) => [key, text(value?.[key], defaultValue)])) as T
}
function link(value: Partial<HeroCta> | undefined, fallback: HeroCta): HeroCta {
  return { label: text(value?.label, fallback.label), href: safeHref(value?.href, fallback.href) }
}
function links(value: Array<Partial<HeroCta>> | undefined, fallback: HeroCta[]) {
  return (Array.isArray(value) ? value : fallback).filter(item => item.label && safeHref(item.href, '') && !/@example\.(com|org|net)/i.test(item.href || '')).map(item => link(item, {label: '', href: ''}))
}
function contact(value: Partial<ContactCta> | undefined, fallback: ContactCta, kind: 'email' | 'whatsapp') {
  const result = strings(fallback, value)
  const rawHref = result.href
  const destination = kind === 'email' && !rawHref.startsWith('mailto:') && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawHref)
    ? 'mailto:' + rawHref
    : kind === 'whatsapp' && /^[+\d\s()-]+$/.test(rawHref) ? 'https://wa.me/' + rawHref.replace(/\D/g, '') : rawHref
  return { ...result, href: contactHref(destination, kind) }
}
function seo(value: Partial<SeoContent> | undefined, title: string, description: string, imageUrl = ''): SeoContent {
  return {title: text(value?.title, title), description: text(value?.description, description), imageUrl: optimizeImageUrl(text(value?.imageUrl, imageUrl))}
}

export function buildWebsiteContent(home: HomepageContent, raw: WebsiteResponse = {}): WebsiteContent {
  const { navigation, footer, callout, ...brand } = siteDefaults
  const { credits, ...footerTexts } = footer
  const { cta, steps, portfolioCta, ...aboutTexts } = aboutPageDefaults
  const socialInput = raw.site?.social
  const social = {
    ...strings({eyebrow:home.social.eyebrow,title:home.social.title,description:home.social.description}, socialInput),
    cards: (Array.isArray(socialInput?.cards) ? socialInput.cards : home.social.cards)
      .filter(card => card.enabled !== false && card.title && /^https:\/\//i.test(safeHref(card.href, '')))
      .map(card => ({
        ...strings({label:'SOCIAL',title:'',description:'',href:''}, card),
        enabled: true,
        href: safeHref(card.href, ''),
      })),
  }
  const site: SiteSettings = {
    ...strings({...brand, brandName:home.footer.brandName}, raw.site),
    logoDarkUrl: text(raw.site?.logoDarkUrl, ''),
    logoLightUrl: text(raw.site?.logoLightUrl, ''),
    navigation: strings(navigation, raw.site?.navigation),
    labels: strings(uiDefaults, raw.site?.labels),
    footer: {
      ...strings({...footerTexts, description:home.footer.description, backToTopLabel:home.footer.backToTopLabel, backToTopHref:home.footer.backToTopHref}, raw.site?.footer),
      links: links(raw.site?.footer?.links, home.footer.links),
      credits: links(raw.site?.footer?.credits, credits),
    },
    callout: {...strings(callout, raw.site?.callout), href:safeHref(raw.site?.callout?.href, callout.href)},
    social,
  }
  site.footer.backToTopHref = safeHref(site.footer.backToTopHref, '/#hero-section')
  // Social profiles have one visibility setting, including the footer.
  const socialHosts = /(?:^|\.)(instagram\.com|pinterest\.[a-z.]+|behance\.net)$/i
  const extraFooterLinks = site.footer.links.filter(item => {
    try { return !socialHosts.test(new URL(item.href).hostname) && !social.cards.some(card => card.href === item.href) }
    catch { return true }
  })
  site.footer.links = [...social.cards.map(card => ({label:card.title,href:card.href})), ...extraFooterLinks]
  const aboutPage: AboutPageContent = {
    ...strings(aboutTexts, raw.aboutPage),
    imageUrl: optimizeImageUrl(text(raw.aboutPage?.imageUrl, home.about.imageUrl),1400),
    portfolioImageUrl: optimizeImageUrl(text(raw.aboutPage?.portfolioImageUrl, home.albums[0]?.coverImageUrl || home.about.imageUrl),1400),
    cta: link(raw.aboutPage?.cta, cta),
    portfolioCta: link(raw.aboutPage?.portfolioCta, portfolioCta),
    steps: Array.isArray(raw.aboutPage?.steps) ? raw.aboutPage.steps.map((step,index) => strings(steps[index] || {...steps[0],_key:'step-'+index}, step)) : steps,
    seo: seo(raw.aboutPage?.seo, text(raw.aboutPage?.title, site.navigation.about), text(raw.aboutPage?.description, aboutPageDefaults.description), text(raw.aboutPage?.imageUrl, home.about.imageUrl)),
  }
  const portfolioPage = {
    ...strings(portfolioPageDefaults, raw.portfolioPage),
    seo: seo(raw.portfolioPage?.seo, text(raw.portfolioPage?.title, site.navigation.portfolio), text(raw.portfolioPage?.description, portfolioPageDefaults.description), home.albums[0]?.coverImageUrl),
  }
  const contactPage = {
    ...strings(contactPageDefaults, raw.contactPage),
    whatsapp: contact(raw.contactPage?.whatsapp, home.contact.whatsapp, 'whatsapp'),
    email: contact(raw.contactPage?.email, home.contact.email, 'email'),
    seo: seo(raw.contactPage?.seo, text(raw.contactPage?.title, site.navigation.contact), text(raw.contactPage?.description, contactPageDefaults.description)),
  }
  return {
    home:{...home,social,contact:{...home.contact,whatsapp:contactPage.whatsapp,email:contactPage.email}},
    homeSeo:seo(raw.homeSeo,site.brandName,home.hero.description,home.featuredImages[0]?.imageUrl),
    site, aboutPage, portfolioPage, contactPage,
    categories: Array.isArray(raw.categories) && (raw.categories.length || raw.site || raw.portfolioPage) ? raw.categories.filter((category): category is Category => Boolean(category._id && category.title)).map(category => ({...category,slug:category.slug || category._id})) : seedCategories,
  }
}

const seedHome: HomepageContent = {
  hero:seedHeroSettings,gallery:seedGallerySettings,about:seedAboutSettings,marquee:seedMarqueeSettings,
  social:seedSocialSettings,contact:seedContactSettings,footer:seedFooterSettings,albums:seedAlbums,
  featuredImages:seedAlbums.flatMap(album => album.photos.filter(photo => photo.featuredInHomepage).map(photo => ({...photo,albumSlug:album.slug,albumTitle:album.title}))).sort((a,b)=>(a.heroOrder ?? 999)-(b.heroOrder ?? 999)),
}
export const websiteContent = shallowRef<WebsiteContent>(buildWebsiteContent(seedHome))
let pending: Promise<void> | undefined

export function useWebsiteContent() {
  if (!pending) pending = Promise.all([
    getHomepageContent(),
    isSanityConfigured ? fetchSanityData<WebsiteResponse>(pagesQuery).catch(error => {
      console.error('Unable to load website pages from Sanity.', error)
      return {} as WebsiteResponse
    }) : Promise.resolve({} as WebsiteResponse),
  ]).then(([home, pages]) => { websiteContent.value = buildWebsiteContent(home, pages) })
  return { content: websiteContent, ready: pending }
}
