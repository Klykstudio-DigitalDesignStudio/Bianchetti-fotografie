import { createServer } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const server = await createServer({ optimizeDeps:{noDiscovery:true,entries:[]}, server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const seeds = await server.ssrLoadModule('/src/lib/content.ts')
  const defaults = await server.ssrLoadModule('/src/lib/pageDefaults.ts')
  const { seedHeroSettings:hero,seedGallerySettings:gallery,seedAboutSettings:about,seedContactSettings:contact,seedFooterSettings:footer,seedSocialSettings:social,seedMarqueeSettings:marquee,seedAlbums:albums } = seeds
  const localImage = () => ({_type:'image',_sourceFile:resolve('src/assets/aboutHomepage.webp')})
  const remoteImage = url => {
    const parsed = new URL(url)
    if (parsed.hostname === 'cdn.sanity.io' && parsed.pathname.startsWith('/images/axuo70sl/production/')) {
      const filename = parsed.pathname.split('/').at(-1)
      return {_type:'image',asset:{_type:'reference',_ref:'image-'+filename.replace(/\.(\w+)$/,'-$1')}}
    }
    return {_type:'image',_sourceUrl:url}
  }
  const homepage = {
    _id:'drafts.heroSettings',_type:'heroSettings',...hero,
    galleryEyebrow:gallery.eyebrow,galleryTitle:gallery.title,galleryDescription:gallery.description,galleryExpandLabel:gallery.expandLabel,galleryCollapseLabel:gallery.collapseLabel,galleryPortfolioCta:gallery.portfolioCta,
    aboutImage:localImage(),aboutImageAlt:about.imageAlt,aboutTitle:about.title,aboutRole:about.role,aboutFirstParagraph:about.firstParagraph,aboutSecondParagraph:about.secondParagraph,aboutCta:about.cta,
    contactEyebrow:contact.eyebrow,contactTitle:contact.title,contactDescription:contact.description,contactPageCta:contact.pageCta,
    socialEyebrow:social.eyebrow,socialTitle:social.title,socialDescription:social.description,
    footerBrandName:footer.brandName,footerDescription:footer.description,footerBackToTopLabel:footer.backToTopLabel,footerBackToTopHref:'/#hero-section',
  }
  for(const [index,line] of marquee.lines.entries()) homepage['marqueeLine'+(index+1)]=line
  for(const [index,card] of social.cards.entries()) for(const [key,value] of Object.entries(card).filter(([key])=>key!=='enabled')) homepage['socialCard'+(index+1)+key[0].toUpperCase()+key.slice(1)]=value
  for(const [kind,channel] of Object.entries({whatsapp:contact.whatsapp,email:contact.email})) for(const [key,value] of Object.entries(channel)) homepage[kind+key[0].toUpperCase()+key.slice(1)]=value
  for(const [index,link] of footer.links.entries()) { homepage['footerLink'+(index+1)+'Label']=link.label;homepage['footerLink'+(index+1)+'Href']=link.href }
  const documents = [
    {_id:'drafts.siteSettings',_type:'siteSettings',...defaults.siteDefaults,labels:defaults.uiDefaults,social,footer:{...defaults.siteDefaults.footer,links:footer.links}},
    homepage,
    {_id:'drafts.aboutPage',_type:'aboutPage',...defaults.aboutPageDefaults,image:localImage(),portfolioImage:remoteImage(albums[0].coverImageUrl)},
    {_id:'drafts.portfolioPage',_type:'portfolioPage',...defaults.portfolioPageDefaults},
    {_id:'drafts.contactPage',_type:'contactPage',...defaults.contactPageDefaults,whatsapp:contact.whatsapp,email:contact.email},
    ...defaults.seedCategories.map((category,index)=>({_id:'drafts.'+category._id,_type:'albumCategory',title:category.title,slug:{_type:'slug',current:category.slug},orderRank:index})),
    ...albums.map(album=>({
      _id:'drafts.'+album._id,_type:'photoAlbum',title:album.title,slug:{_type:'slug',current:album.slug},summary:album.summary,location:album.location,orderRank:album.orderRank,
      category:{_type:'reference',_ref:album.categoryId,_weak:true,_strengthenOnPublish:{type:'albumCategory',weak:false}},
      coverImage:remoteImage(album.coverImageUrl),coverImageAlt:album.coverImageAlt,
      photos:album.photos.map(photo=>({_key:photo._key,_type:'object',title:photo.title,alt:photo.alt,image:remoteImage(photo.imageUrl),featuredInHomepage:photo.featuredInHomepage,heroOrder:photo.heroOrder})),
    })),
  ]
  function withArrayKeys(value) {
    if(Array.isArray(value)) return value.map((item,index)=>item && typeof item === 'object' ? withArrayKeys({_type:'object',_key:item._key || 'item-'+index,...item}) : item)
    if(value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,withArrayKeys(item)]))
    return value
  }
  const plan=documents.map(withArrayKeys)
  await mkdir('.verification.local',{recursive:true})
  await writeFile('.verification.local/sanity-draft-plan.json',JSON.stringify(plan,null,2))
  console.log('Prepared '+documents.length+' draft documents. No remote documents changed.')
} finally { await server.close() }
