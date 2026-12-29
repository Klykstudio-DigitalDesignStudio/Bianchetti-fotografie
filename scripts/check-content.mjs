import assert from 'node:assert/strict'
import { createServer } from 'vite'

const server = await createServer({ optimizeDeps:{noDiscovery:true,entries:[]}, server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { buildWebsiteContent } = await server.ssrLoadModule('/src/lib/pages.ts')
  const seeds = await server.ssrLoadModule('/src/lib/content.ts')
  const { safeHref, formatLabel } = await server.ssrLoadModule('/src/lib/links.ts')
  const home = {
    hero:seeds.seedHeroSettings,gallery:seeds.seedGallerySettings,about:seeds.seedAboutSettings,
    marquee:seeds.seedMarqueeSettings,social:seeds.seedSocialSettings,contact:seeds.seedContactSettings,
    footer:seeds.seedFooterSettings,albums:seeds.seedAlbums,featuredImages:[],
  }
  const content = buildWebsiteContent(home,{
    site:{
      brandName:'Nome dal CMS',navigation:{portfolio:'I miei progetti'},labels:{zoomIn:'Ingrandisci'},
      footer:{links:[],credits:[],description:''},
      social:{cards:[]},callout:{href:'javascript:alert(1)'},
    },
    aboutPage:{title:'Una biografia nuova',description:'Un testo nuovo',imageUrl:'https://example.test/portrait.webp',steps:[],cta:{label:'Scrivimi',href:'/contatti'}},
    portfolioPage:{title:'Progetti nuovi',emptyMessage:'Ancora nessun album'},
    contactPage:{whatsapp:{href:'+39 3330000000'},email:{href:'francesca@example.test'}},
    categories:[],
  })
  assert.equal(content.site.brandName,'Nome dal CMS')
  assert.equal(content.site.navigation.portfolio,'I miei progetti')
  assert.equal(content.site.labels.zoomIn,'Ingrandisci')
  assert.equal(content.site.callout.href,'/contatti')
  assert.equal(content.site.footer.description,'')
  assert.deepEqual(content.site.footer.links,[])
  assert.deepEqual(content.site.footer.credits,[])
  assert.deepEqual(content.site.social.cards,[])
  assert.deepEqual(content.aboutPage.steps,[])
  assert.equal(content.aboutPage.imageUrl,'https://example.test/portrait.webp')
  assert.equal(content.aboutPage.seo.title,'Una biografia nuova')
  assert.equal(content.aboutPage.seo.description,'Un testo nuovo')
  assert.equal(content.portfolioPage.title,'Progetti nuovi')
  assert.equal(content.contactPage.whatsapp.href,'https://wa.me/393330000000')
  assert.equal(content.contactPage.email.href,'mailto:francesca@example.test')
  assert.equal(content.home.contact.email.href,content.contactPage.email.href)
  assert.deepEqual(content.categories,[])
  assert.equal(safeHref('javascript:alert(1)'),'/')
  assert.equal(safeHref('//example.test'),'/')
  assert.equal(safeHref('/portfolio'),'/portfolio')
  assert.equal(safeHref('mailto:test@example.test'),'mailto:test@example.test')
  assert.equal(safeHref('https://'),'/')
  assert.equal(safeHref('https://user:password@example.test'),'/')
  assert.equal(safeHref('mailto:test@example.test?subject=one%0d%0abcc:other@example.test'),'/')
  assert.equal(safeHref('javascript:alert(1)','javascript:alert(2)'),'')
  const {contactHref} = await server.ssrLoadModule('/src/lib/links.ts')
  assert.equal(contactHref('https://wa.me/393331234567','whatsapp'),'')
  assert.equal(contactHref('mailto:francesca@example.com','email'),'')
  assert.equal(contactHref('https://unrelated.example.test','whatsapp'),'')
  const optimized = seeds.optimizeImageUrl('https://cdn.sanity.io/images/project/dataset/image.webp?w=800&auto=format',1400)
  assert.equal(new URL(optimized).searchParams.getAll('w').length,1)
  assert.equal(new URL(optimized).searchParams.get('w'),'1400')
  for (const count of [0,1,3]) {
    const cards = ['Instagram','Pinterest','Behance'].map((title,index)=>({title,href:'https://social.example.test/'+title,enabled:index<count}))
    const result = buildWebsiteContent(home,{site:{social:{cards}}})
    assert.equal(result.site.social.cards.length,count)
    assert.equal(result.home.social.cards.length,count)
    assert(!result.site.footer.links.some(link=>link.href.includes('instagram.com')))
  }
  const invalid = buildWebsiteContent(home,{site:{social:{cards:[{title:'Bad link',href:'javascript:alert(1)'}]}},contactPage:{whatsapp:{href:''},email:{href:''}}})
  assert.deepEqual(invalid.site.social.cards,[])
  assert.equal(invalid.contactPage.whatsapp.href,'')
  assert.equal(invalid.contactPage.email.href,'')
  assert.equal(formatLabel('Foto {current} / {total}: {title}',{current:1,total:3,title:'Luce'}),'Foto 1 / 3: Luce')
  console.log('Content checks passed: CMS overrides, empty content, shared contacts, images, SEO, safe links and labels.')
} finally { await server.close() }
