import aboutHomepageImage from '../assets/aboutHomepage.webp'
import { fetchSanityData, isSanityConfigured } from './sanity'

export function optimizeImageUrl(url: string, width = 1800) {
    if (!url) {
        return url
    }

    try {
        const parsed = new URL(url)
        if (parsed.hostname === 'cdn.sanity.io' && parsed.pathname.startsWith('/images/')) {
            parsed.searchParams.set('auto', 'format')
            parsed.searchParams.set('fit', 'max')
            parsed.searchParams.set('w', String(width))
            return parsed.href
        }
        if (parsed.hostname === 'images.unsplash.com') {
            parsed.searchParams.set('auto', 'format')
            parsed.searchParams.set('fit', 'crop')
            parsed.searchParams.set('w', String(width))
            parsed.searchParams.set('q', '80')
            return parsed.href
        }
    } catch { /* Local image paths need no CDN parameters. */ }

    return url
}

export type HeroCta = {
    label: string
    href: string
}

export type HeroSettings = {
    eyebrow: string
    title: string
    subtitle: string
    description: string
    primaryCta: HeroCta
    secondaryCta: HeroCta
}

export type GallerySettings = {
    eyebrow: string
    title: string
    description: string
    expandLabel: string
    collapseLabel: string
    portfolioCta: HeroCta
}

export type AboutSettings = {
    imageUrl: string
    imageAlt: string
    title: string
    role: string
    firstParagraph: string
    secondParagraph: string
    cta: HeroCta
}

export type MarqueeSettings = {
    lines: string[]
}

export type SocialCard = {
    enabled?: boolean
    label: string
    title: string
    description: string
    href: string
}

export type SocialSettings = {
    eyebrow: string
    title: string
    description: string
    cards: SocialCard[]
}

export type ContactCta = {
    eyebrow: string
    title: string
    description: string
    label: string
    href: string
    actionLabel: string
}

export type ContactSettings = {
    eyebrow: string
    title: string
    description: string
    whatsapp: ContactCta
    email: ContactCta
    pageCta: HeroCta
}

export type FooterLink = {
    label: string
    href: string
}

export type FooterSettings = {
    brandName: string
    description: string
    links: FooterLink[]
    backToTopLabel: string
    backToTopHref: string
}

export type AlbumPhoto = {
    _key: string
    title: string
    alt: string
    imageUrl: string
    featuredInHomepage: boolean
    heroOrder?: number
}

export type PhotoAlbum = {
    _id: string
    title: string
    slug: string
    summary: string
    location: string
    coverImageUrl: string
    coverImageAlt: string
    orderRank?: number
    photos: AlbumPhoto[]
    categoryId?: string
    categoryTitle?: string
    seo?: { title?: string; description?: string; imageUrl?: string }
}

export type HeroImage = AlbumPhoto & {
    albumSlug: string
    albumTitle: string
}

export type HomepageContent = {
    hero: HeroSettings
    gallery: GallerySettings
    about: AboutSettings
    marquee: MarqueeSettings
    social: SocialSettings
    contact: ContactSettings
    footer: FooterSettings
    albums: PhotoAlbum[]
    featuredImages: HeroImage[]
}

type SanityHomepageResponse = {
    hero?: Partial<HeroSettings>
    gallery?: Partial<GallerySettings>
    about?: Partial<AboutSettings>
    marquee?: Partial<MarqueeSettings>
    social?: Partial<SocialSettings>
    contact?: Partial<ContactSettings>
    footer?: Partial<FooterSettings>
    albums?: Array<Partial<PhotoAlbum>>
}

type SanityAlbumResponse = Partial<PhotoAlbum> | null

export const seedHeroSettings: HeroSettings = {
    eyebrow: 'Fotografa · Ritratti e progetti fotografici',
    title: 'Fotografie che\nparlano di te.',
    subtitle: 'Ritratti e progetti fotografici con Francesca Bianchetti.',
    description:
        'Cerchi fotografie per te, per la tua famiglia o per il tuo lavoro? Guarda i miei progetti e raccontami cosa hai in mente.',
    primaryCta: {
        label: 'Parliamo del progetto',
        href: '/contatti',
    },
    secondaryCta: {
        label: 'Esplora il portfolio',
        href: '/portfolio',
    },
}

export const seedGallerySettings: GallerySettings = {
    eyebrow: 'Album fotografici',
    title: 'Progetti fotografici.',
    description:
        'Una selezione di progetti e ricerche fotografiche.',
    expandLabel: 'Scopri di più',
    collapseLabel: 'Mostra meno',
    portfolioCta: { label: 'Tutti gli album', href: '/portfolio' },
}

export const seedAboutSettings: AboutSettings = {
    cta: { label: 'Scopri chi sono', href: '/chi-sono' },
    imageUrl: aboutHomepageImage,
    imageAlt: 'Ritratto di Francesca Bianchetti',
    title: 'Ciao, sono Francesca.',
    role: 'Fotografa',
    firstParagraph:
        'Prima degli scatti, mi interessa capire chi ho davanti e quali fotografie desidera. Partiamo da una conversazione e prepariamo insieme il servizio.',
    secondParagraph:
        'Se non sai come muoverti davanti all’obiettivo, ne parliamo. Ti accompagno nella scelta del contesto e durante le fotografie.',
}

export const seedMarqueeSettings: MarqueeSettings = {
    lines: [
        'Francesca Bianchetti • Dettaglio • Fotografia di Ritratto',
        'Storie Autentiche • Eleganza Contemporanea',
        'Narrazione Visiva • Cura Tecnica • Sensibilita',
        'Galleria • Portfolio • Servizi Fotografici',
    ],
}

export const seedSocialSettings: SocialSettings = {
    eyebrow: 'SEGUIMI',
    title: 'Seguimi sui social',
    description:
        'Qui condivido gli ultimi lavori e quello che succede durante un servizio fotografico.',
    cards: [
        {
            label: 'SOCIAL',
            title: 'Instagram',
            enabled: true,
            description: 'Nuove fotografie e momenti dal set.',
            href: 'https://www.instagram.com/francescabianchetti/',
        },
        {
            label: 'ISPIRAZIONI',
            title: 'Pinterest',
            enabled: false,
            description: 'Fotografie e riferimenti per preparare nuovi progetti.',
            href: 'https://www.pinterest.com/',
        },
        {
            label: 'PROGETTI',
            title: 'Behance',
            enabled: false,
            description: 'I progetti fotografici, dal primo scatto alla serie completa.',
            href: 'https://www.behance.net/',
        },
    ],
}

export const seedContactSettings: ContactSettings = {
    pageCta: { label: 'Tutti i contatti', href: '/contatti' },
    eyebrow: 'CONTATTAMI',
    title: 'Parliamo delle tue fotografie.',
    description:
        'Scrivimi che fotografie vorresti, il luogo e una data indicativa. Possiamo partire anche da una domanda.',
    whatsapp: {
        eyebrow: 'CONTATTAMI SU',
        title: 'WhatsApp',
        description: 'Per una domanda o per chiedere disponibilità.',
        label: 'Apri chat',
        href: '',
        actionLabel: 'Apri chat',
    },
    email: {
        eyebrow: 'OPPURE INVIAMI UNA',
        title: 'Email',
        description: 'Per descrivere il progetto e inviare riferimenti.',
        label: 'Apri mail',
        href: '',
        actionLabel: 'Apri mail',
    },
}

export const seedFooterSettings: FooterSettings = {
    brandName: 'Francesca Bianchetti',
    description: 'Ritratti e progetti fotografici con Francesca Bianchetti.',
    links: [
        {
            label: 'Instagram',
            href: 'https://www.instagram.com/francescabianchetti/',
        },
    ],
    backToTopLabel: 'Torna su',
    backToTopHref: '#hero-section',
}

export const seedAlbums: PhotoAlbum[] = [
    {
        _id: 'album-maternita-luce',
        categoryId: 'category-persone',
        categoryTitle: 'Persone',
        title: 'Maternità in controluce',
        slug: 'maternita-in-controluce',
        summary: 'Ritratti durante l’attesa, tra la luce di una finestra e le mani sul ventre.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/8e214552e27faafc4f210e36b2376a7049860ac5-1200x1807.webp',
        coverImageAlt: 'Cover album maternita in controluce',
        orderRank: 1,
        photos: [
            {
                _key: 'maternita-1',
                title: 'Ritratto frontale',
                alt: 'Ritratto maternita in una stanza luminosa',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/0926b558ebb918c9f00ad50fc0a07efec4bc1ec5-1200x1800.webp',
                featuredInHomepage: true,
                heroOrder: 1,
            },
            {
                _key: 'maternita-2',
                title: 'Mani sul ventre',
                alt: 'Dettaglio delle mani sul ventre in gravidanza',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/7a1e82983b41ea083ad433c3d1dde8d4e74f40e8-1200x1450.webp',
                featuredInHomepage: false,
            },
            {
                _key: 'maternita-3',
                title: 'Profilo vicino alla finestra',
                alt: 'Profilo in controluce vicino a una finestra',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/24bde9d92ae5deab08c1bfbbca1ed5687591b67f-1200x800.webp',
                featuredInHomepage: true,
                heroOrder: 4,
            },
        ],
    },
    {
        _id: 'album-famiglia-casa',
        title: 'Famiglia a casa',
        slug: 'famiglia-a-casa',
        categoryId: 'category-persone',
        categoryTitle: 'Persone',
        summary: 'Un servizio a casa, tra giochi, abbracci e momenti in famiglia.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/9c3bee8f5e56d433b2b1b19d61d9786a470e50d3-1200x800.webp',
        coverImageAlt: 'Cover album famiglia a casa',
        orderRank: 2,
        photos: [
            {
                _key: 'famiglia-1',
                title: 'Abbraccio sul divano',
                alt: 'Famiglia seduta insieme sul divano',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/7913e06f957d466c2224a742bed33f089cde2dbd-1200x801.webp',
                featuredInHomepage: true,
                heroOrder: 2,
            },
            {
                _key: 'famiglia-2',
                title: 'Gioco sul tappeto',
                alt: 'Genitori e bambini mentre giocano sul tappeto',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/d58999555d8ff8dd334a0e2a0a64258e80458e0d-1200x1800.webp',
                featuredInHomepage: false,
            },
            {
                _key: 'famiglia-3',
                title: 'Ritratto naturale',
                alt: 'Ritratto di famiglia con luce naturale',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/4b7a279d51feb37a0ed662d757594c4d31efb37a-1200x800.webp',
                featuredInHomepage: false,
            },
        ],
    },
    {
        _id: 'album-brand-editoriale',
        title: 'Branding editoriale',
        slug: 'branding-editoriale',
        categoryId: 'category-ricerca',
        categoryTitle: 'Ricerca visiva',
        summary: 'Ritratti, dettagli e immagini di lavoro da usare sul sito e nei canali del tuo progetto.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/a5a6da9b12b870a878209fb77b440d37da3dd9bd-1200x1800.webp',
        coverImageAlt: 'Cover album branding editoriale',
        orderRank: 3,
        photos: [
            {
                _key: 'branding-1',
                title: 'Ritratto editoriale',
                alt: 'Ritratto editoriale in studio',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/49fb67505ca5c6b35a71516a4895a414eb7d4618-1200x1648.webp',
                featuredInHomepage: true,
                heroOrder: 3,
            },
            {
                _key: 'branding-2',
                title: 'Dettaglio prodotto',
                alt: 'Dettaglio mani e materiali del brand',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/5bbc23db3b6e3a4117d2b7e6e161d445a2c53a9e-1200x1661.webp',
                featuredInHomepage: false,
            },
            {
                _key: 'branding-3',
                title: 'Scena di lavoro',
                alt: 'Professionista al lavoro davanti a una scrivania',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/813c95c938e56a3e94859bcf4d3952283f36a5a4-1200x1800.webp',
                featuredInHomepage: false,
            },
        ],
    },
    {
        _id: 'album-coppia-lago',
        title: 'Coppia al lago',
        slug: 'coppia-al-lago',
        categoryId: 'category-persone',
        categoryTitle: 'Persone',
        summary: 'Una passeggiata in coppia, fotografata tra il molo e la riva del lago.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/4b7a279d51feb37a0ed662d757594c4d31efb37a-1200x800.webp',
        coverImageAlt: 'Cover album coppia al lago',
        orderRank: 4,
        photos: [
            {
                _key: 'coppia-1',
                title: 'Passeggiata sul molo',
                alt: 'Coppia che cammina sul molo al tramonto',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/0926b558ebb918c9f00ad50fc0a07efec4bc1ec5-1200x1800.webp',
                featuredInHomepage: false,
            },
        ],
    },
    {
        _id: 'album-neonato-casa',
        title: 'Neonato a casa',
        slug: 'neonato-a-casa',
        categoryId: 'category-dettagli',
        categoryTitle: 'Dettagli',
        summary: 'I primi giorni a casa: piccoli gesti, mani e momenti insieme.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/d58999555d8ff8dd334a0e2a0a64258e80458e0d-1200x1800.webp',
        coverImageAlt: 'Cover album neonato a casa',
        orderRank: 5,
        photos: [
            {
                _key: 'neonato-1',
                title: 'Dettaglio mani',
                alt: 'Dettaglio delle mani di un neonato',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/9c3bee8f5e56d433b2b1b19d61d9786a470e50d3-1200x800.webp',
                featuredInHomepage: false,
            },
        ],
    },
    {
        _id: 'album-ritratti-studio',
        title: 'Ritratti in studio',
        slug: 'ritratti-in-studio',
        categoryId: 'category-persone',
        categoryTitle: 'Persone',
        summary: 'Ritratti su fondo neutro per presentarti sul sito, nel curriculum o sui tuoi profili professionali.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/49fb67505ca5c6b35a71516a4895a414eb7d4618-1200x1648.webp',
        coverImageAlt: 'Cover album ritratti in studio',
        orderRank: 6,
        photos: [
            {
                _key: 'studio-1',
                title: 'Ritratto neutro',
                alt: 'Ritratto in studio con sfondo neutro',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/a5a6da9b12b870a878209fb77b440d37da3dd9bd-1200x1800.webp',
                featuredInHomepage: false,
            },
        ],
    },
    {
        _id: 'album-evento-intimo',
        title: 'Evento intimo',
        slug: 'evento-intimo',
        categoryId: 'category-ricerca',
        categoryTitle: 'Ricerca visiva',
        summary: 'Le persone, i brindisi e i dettagli di un incontro da ricordare.',
        location: '',
        coverImageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/7913e06f957d466c2224a742bed33f089cde2dbd-1200x801.webp',
        coverImageAlt: 'Cover album evento intimo',
        orderRank: 7,
        photos: [
            {
                _key: 'evento-1',
                title: 'Brindisi serale',
                alt: 'Piccolo brindisi durante un evento serale',
                imageUrl: 'https://cdn.sanity.io/images/axuo70sl/production/8e214552e27faafc4f210e36b2376a7049860ac5-1200x1807.webp',
                featuredInHomepage: false,
            },
        ],
    },
]

const homepageQuery = `
{
  "hero": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    eyebrow,
    title,
    subtitle,
    description,
    primaryCta,
    secondaryCta
  },
  "gallery": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "eyebrow": galleryEyebrow,
    "title": galleryTitle,
    "description": galleryDescription,
    "expandLabel": galleryExpandLabel,
    "collapseLabel": galleryCollapseLabel,
    "portfolioCta": galleryPortfolioCta
  },
  "about": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "imageUrl": aboutImage.asset->url,
    "imageAlt": coalesce(aboutImageAlt, aboutTitle, "Ritratto about"),
    "title": aboutTitle,
    "role": aboutRole,
    "firstParagraph": aboutFirstParagraph,
    "secondParagraph": aboutSecondParagraph,
    "cta": aboutCta
  },
  "marquee": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "lines": [
      marqueeLine1,
      marqueeLine2,
      marqueeLine3,
      marqueeLine4
    ]
  },
  "social": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "eyebrow": socialEyebrow,
    "title": socialTitle,
    "description": socialDescription,
    "cards": [
      {
        "label": socialCard1Label,
        "title": socialCard1Title,
        "description": socialCard1Description,
        "href": socialCard1Href
      },
      {
        "label": socialCard2Label,
        "title": socialCard2Title,
        "description": socialCard2Description,
        "href": socialCard2Href
      },
      {
        "label": socialCard3Label,
        "title": socialCard3Title,
        "description": socialCard3Description,
        "href": socialCard3Href
      }
    ]
  },
  "contact": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "eyebrow": contactEyebrow,
    "title": contactTitle,
    "description": contactDescription,
    "pageCta": contactPageCta,
    "whatsapp": {
      "eyebrow": whatsappEyebrow,
      "title": whatsappTitle,
      "description": whatsappDescription,
      "label": whatsappLabel,
      "href": whatsappHref,
      "actionLabel": whatsappActionLabel
    },
    "email": {
      "eyebrow": emailEyebrow,
      "title": emailTitle,
      "description": emailDescription,
      "label": emailLabel,
      "href": emailHref,
      "actionLabel": emailActionLabel
    }
  },
  "footer": *[_type == "heroSettings" && _id == "heroSettings"][0]{
    "brandName": footerBrandName,
    "description": footerDescription,
    "links": [
      {
        "label": footerLink1Label,
        "href": footerLink1Href
      },
      {
        "label": footerLink2Label,
        "href": footerLink2Href
      }
    ],
    "backToTopLabel": footerBackToTopLabel,
    "backToTopHref": footerBackToTopHref
  },
  "albums": *[_type == "photoAlbum"] | order(coalesce(orderRank, 999) asc, _createdAt desc)[]{
    _id,
    title,
    "slug": slug.current,
    summary,
    location,
    "coverImageUrl": coverImage.asset->url,
    "coverImageAlt": coalesce(coverImageAlt, title),
    orderRank,
    "categoryId": category->_id,
    "categoryTitle": category->title,
    seo{title, description, "imageUrl": image.asset->url},
    photos[]{
      _key,
      title,
      "alt": coalesce(alt, title, "Foto album"),
      "imageUrl": image.asset->url,
      featuredInHomepage,
      heroOrder
    }
  }
}
`

function albumQuery(slug: string) {
    return `
*[_type == "photoAlbum" && slug.current == ${JSON.stringify(slug)}][0]{
  _id,
  title,
  "slug": slug.current,
  summary,
  location,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coalesce(coverImageAlt, title),
  orderRank,
  "categoryId": category->_id,
  "categoryTitle": category->title,
  seo{title, description, "imageUrl": image.asset->url},
  photos[]{
    _key,
    title,
    "alt": coalesce(alt, title, "Foto album"),
    "imageUrl": image.asset->url,
    featuredInHomepage,
    heroOrder
  }
}
`
}

function normalizeCta(value: Partial<HeroCta> | undefined, fallback: HeroCta): HeroCta {
    return {
        label: value?.label?.trim() || fallback.label,
        href: value?.href?.trim() || fallback.href,
    }
}

function normalizeHero(value: Partial<HeroSettings> | undefined): HeroSettings {
    return {
        eyebrow: value?.eyebrow?.trim() || seedHeroSettings.eyebrow,
        title: value?.title?.trim() || seedHeroSettings.title,
        subtitle: value?.subtitle?.trim() || seedHeroSettings.subtitle,
        description: value?.description?.trim() || seedHeroSettings.description,
        primaryCta: normalizeCta(value?.primaryCta, seedHeroSettings.primaryCta),
        secondaryCta: normalizeCta(value?.secondaryCta, seedHeroSettings.secondaryCta),
    }
}

function normalizeGallery(value: Partial<GallerySettings> | undefined): GallerySettings {
    return {
        eyebrow: value?.eyebrow?.trim() || seedGallerySettings.eyebrow,
        title: value?.title?.trim() || seedGallerySettings.title,
        description: value?.description?.trim() || seedGallerySettings.description,
        expandLabel: value?.expandLabel?.trim() || seedGallerySettings.expandLabel,
        collapseLabel: value?.collapseLabel?.trim() || seedGallerySettings.collapseLabel,
        portfolioCta: normalizeCta(value?.portfolioCta, seedGallerySettings.portfolioCta),
    }
}

function normalizeAbout(value: Partial<AboutSettings> | undefined): AboutSettings {
    return {
        imageUrl: optimizeImageUrl(value?.imageUrl?.trim() || seedAboutSettings.imageUrl, 1400),
        imageAlt: value?.imageAlt?.trim() || seedAboutSettings.imageAlt,
        title: value?.title?.trim() || seedAboutSettings.title,
        role: value?.role?.trim() || seedAboutSettings.role,
        firstParagraph: value?.firstParagraph?.trim() || seedAboutSettings.firstParagraph,
        secondParagraph: value?.secondParagraph?.trim() || seedAboutSettings.secondParagraph,
        cta: normalizeCta(value?.cta, seedAboutSettings.cta),
    }
}

function normalizeMarquee(value: Partial<MarqueeSettings> | undefined): MarqueeSettings {
    const lines = (value?.lines || []).map((line) => line?.trim() || '').filter(Boolean)

    return {
        lines: lines.length === 4 ? lines : seedMarqueeSettings.lines,
    }
}

function normalizeSocialCard(value: Partial<SocialCard> | undefined, fallback: SocialCard): SocialCard {
    return {
        enabled: value?.enabled ?? fallback.enabled ?? true,
        label: value?.label?.trim() || fallback.label,
        title: value?.title?.trim() || fallback.title,
        description: value?.description?.trim() || fallback.description,
        href: value?.href?.trim() || fallback.href,
    }
}

function normalizeSocial(value: Partial<SocialSettings> | undefined): SocialSettings {
    const rawCards = value?.cards || []
    const hasConfiguredCards = rawCards.some((card) => {
        return Boolean(card?.title?.trim() && card?.href?.trim())
    })

    const cards = hasConfiguredCards
        ? rawCards
            .slice(0, 3)
            .filter((card) => Boolean(card?.title?.trim() && card?.href?.trim()))
            .map((card, index) => normalizeSocialCard(card, seedSocialSettings.cards[index] || seedSocialSettings.cards[0]))
        : seedSocialSettings.cards

    return {
        eyebrow: value?.eyebrow?.trim() || seedSocialSettings.eyebrow,
        title: value?.title?.trim() || seedSocialSettings.title,
        description: value?.description?.trim() || seedSocialSettings.description,
        cards,
    }
}

function normalizeContactCta(value: Partial<ContactCta> | undefined, fallback: ContactCta): ContactCta {
    return {
        eyebrow: value?.eyebrow?.trim() || fallback.eyebrow,
        title: value?.title?.trim() || fallback.title,
        description: value?.description?.trim() || fallback.description,
        label: value?.label?.trim() || fallback.label,
        href: value?.href?.trim() || fallback.href,
        actionLabel: value?.actionLabel?.trim() || fallback.actionLabel,
    }
}

function normalizeContact(value: Partial<ContactSettings> | undefined): ContactSettings {
    return {
        eyebrow: value?.eyebrow?.trim() || seedContactSettings.eyebrow,
        title: value?.title?.trim() || seedContactSettings.title,
        description: value?.description?.trim() || seedContactSettings.description,
        whatsapp: normalizeContactCta(value?.whatsapp, seedContactSettings.whatsapp),
        email: normalizeContactCta(value?.email, seedContactSettings.email),
        pageCta: normalizeCta(value?.pageCta, seedContactSettings.pageCta),
    }
}

function normalizeFooterLink(value: Partial<FooterLink> | undefined, fallback: FooterLink): FooterLink {
    return {
        label: value?.label?.trim() || fallback.label,
        href: value?.href?.trim() || fallback.href,
    }
}

function normalizeFooter(value: Partial<FooterSettings> | undefined): FooterSettings {
    const rawLinks = value?.links || []
    const hasConfiguredLinks = rawLinks.some((link) => Boolean(link?.label?.trim() && link?.href?.trim()))

    const links = hasConfiguredLinks
        ? rawLinks
            .slice(0, 2)
            .filter((link) => Boolean(link?.label?.trim() && link?.href?.trim()))
            .map((link, index) => normalizeFooterLink(link, seedFooterSettings.links[index] || seedFooterSettings.links[0]))
        : seedFooterSettings.links

    return {
        brandName: value?.brandName?.trim() || seedFooterSettings.brandName,
        description: value?.description?.trim() || seedFooterSettings.description,
        links,
        backToTopLabel: value?.backToTopLabel?.trim() || seedFooterSettings.backToTopLabel,
        backToTopHref: value?.backToTopHref?.trim() || seedFooterSettings.backToTopHref,
    }
}

function normalizePhotos(
    photos: Array<Partial<AlbumPhoto>> | undefined
): AlbumPhoto[] {
    const normalizedPhotos = (photos || [])
        .filter((photo): photo is Partial<AlbumPhoto> & { imageUrl: string } => Boolean(photo?.imageUrl))
        .map((photo, index) => ({
            _key: photo._key || `photo-${index + 1}`,
            title: photo.title?.trim() || `Foto ${index + 1}`,
            alt: photo.alt?.trim() || photo.title?.trim() || `Foto ${index + 1}`,
            imageUrl: optimizeImageUrl(photo.imageUrl, 1800),
            featuredInHomepage: Boolean(photo.featuredInHomepage),
            heroOrder: typeof photo.heroOrder === 'number' ? photo.heroOrder : undefined,
        }))

    return normalizedPhotos
}

function normalizeAlbums(albums: Array<Partial<PhotoAlbum>> | undefined, fallbackAlbums: PhotoAlbum[]): PhotoAlbum[] {
    const normalizedAlbums = (albums || [])
        .filter((album): album is Partial<PhotoAlbum> & { slug: string; coverImageUrl: string } => {
            return Boolean(album?.slug && album?.coverImageUrl)
        })
        .map((album, index) => {
            return {
                _id: album._id || `album-${index + 1}`,
                title: album.title?.trim() || `Album ${index + 1}`,
                slug: album.slug,
                categoryId: album.categoryId || '',
                categoryTitle: album.categoryTitle || '',
                seo: album.seo,
                summary: album.summary?.trim() || '',
                location: album.location?.trim() || '',
                coverImageUrl: optimizeImageUrl(album.coverImageUrl, 1800),
                coverImageAlt: album.coverImageAlt?.trim() || album.title?.trim() || `Cover album ${index + 1}`,
                orderRank: typeof album.orderRank === 'number' ? album.orderRank : undefined,
                photos: normalizePhotos(album.photos),
            }
        })

    return Array.isArray(albums) ? normalizedAlbums : fallbackAlbums
}

function getFeaturedImages(albums: PhotoAlbum[]): HeroImage[] {
    return albums
        .flatMap((album) =>
            album.photos
                .filter((photo) => photo.featuredInHomepage)
                .map((photo) => ({
                    ...photo,
                    albumSlug: album.slug,
                    albumTitle: album.title,
                }))
        )
        .sort((first, second) => {
            const firstOrder = first.heroOrder ?? 999
            const secondOrder = second.heroOrder ?? 999

            return firstOrder - secondOrder
        })
}

function buildHomepageContent(
    hero: HeroSettings = seedHeroSettings,
    gallery: GallerySettings = seedGallerySettings,
    about: AboutSettings = seedAboutSettings,
    marquee: MarqueeSettings = seedMarqueeSettings,
    social: SocialSettings = seedSocialSettings,
    contact: ContactSettings = seedContactSettings,
    footer: FooterSettings = seedFooterSettings,
    albums: PhotoAlbum[] = seedAlbums
): HomepageContent {
    const featuredImages = getFeaturedImages(albums)

    return {
        hero,
        gallery,
        about,
        marquee,
        social,
        contact,
        footer,
        albums,
        featuredImages: featuredImages.length ? featuredImages : albums.map(album => ({
            _key: album._id, title: album.title, alt: album.coverImageAlt, imageUrl: album.coverImageUrl,
            featuredInHomepage: false, albumSlug: album.slug, albumTitle: album.title,
        })),
    }
}

export async function getHomepageContent(): Promise<HomepageContent> {
    if (!isSanityConfigured) {
        return buildHomepageContent()
    }

    try {
        const response = await fetchSanityData<SanityHomepageResponse>(homepageQuery)
        if (!response.hero && !response.albums?.length) return buildHomepageContent()
        const albums = normalizeAlbums(response.albums, seedAlbums)
        const hero = normalizeHero(response.hero)
        const gallery = normalizeGallery(response.gallery)
        const about = normalizeAbout(response.about)
        const marquee = normalizeMarquee(response.marquee)
        const social = normalizeSocial(response.social)
        const contact = normalizeContact(response.contact)
        const footer = normalizeFooter(response.footer)

        return buildHomepageContent(hero, gallery, about, marquee, social, contact, footer, albums)
    } catch (error) {
        console.error('Unable to load homepage content from Sanity.', error)
        return buildHomepageContent()
    }
}

export async function getAlbumBySlug(slug: string): Promise<PhotoAlbum | null> {
    if (!isSanityConfigured) {
        return seedAlbums.find((album) => album.slug === slug) || null
    }

    try {
        const response = await fetchSanityData<SanityAlbumResponse>(albumQuery(slug))

        if (!response?.slug || !response.coverImageUrl) {
            const isUnpublishedSite = await fetchSanityData<boolean>('count(*[_type in ["heroSettings", "photoAlbum"]]) == 0')
            return isUnpublishedSite === true ? seedAlbums.find(album => album.slug === slug) || null : null
        }

        return normalizeAlbums([response], seedAlbums).find((album) => album.slug === slug) || null
    } catch (error) {
        console.error(`Unable to load album "${slug}" from Sanity.`, error)
        return seedAlbums.find((album) => album.slug === slug) || null
    }
}
