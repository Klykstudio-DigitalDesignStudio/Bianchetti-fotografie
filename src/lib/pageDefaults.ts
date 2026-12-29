export const uiDefaults = {
  contactUnavailable: 'Al momento non disponibile',
  pageNotFoundTitle: 'Questa pagina non è disponibile',
  pageNotFoundDescription: 'Il link potrebbe essere cambiato. Puoi tornare alla home o esplorare gli album fotografici.',
  backToHome: 'Torna alla home',
  skipToContent: 'Vai al contenuto',
  navigationLabel: 'Navigazione principale',
  mobileNavigationLabel: 'Menu mobile',
  footerNavigationLabel: 'Navigazione nel footer',
  menuOpen: 'Menu +',
  menuClose: 'Chiudi −',
  albumLabel: 'Album fotografico',
  albumShown: 'Album mostrati',
  openAlbum: 'Apri album',
  featuredLabel: 'Dagli album fotografici',
  pauseSlideshow: 'Pausa slideshow',
  resumeSlideshow: 'Riprendi slideshow',
  pauseMarquee: 'Pausa testi scorrevoli',
  resumeMarquee: 'Riprendi testi scorrevoli',
  marqueeLabel: 'Il mio mondo fotografico',
  backToPortfolio: 'Tutti gli album',
  galleryTitle: 'Galleria',
  galleryDescription: 'Seleziona una fotografia per visualizzarla a schermo intero.',
  photoCountLabel: 'Numero foto',
  locationLabel: 'Luogo',
  contactAlbumLabel: 'Parliamo del progetto',
  notFoundTitle: 'Album non trovato',
  notFoundDescription: 'Questo album non è disponibile. Esplora gli altri progetti fotografici nel portfolio.',
  closeLightbox: 'Chiudi',
  zoomIn: 'Zoom',
  zoomOut: 'Riduci',
  previousPhoto: 'Foto precedente',
  nextPhoto: 'Foto successiva',
  showCover: 'Mostra copertina',
  coverLabel: 'Cover album',
  photoCounter: 'Foto {current} / {total}',
  showPhoto: 'Mostra foto {number}',
  thumbnailsLabel: 'Miniature dell’album',
  openCover: 'Apri copertina: {title}',
  openPhoto: 'Apri foto {number}: {title}',
}
export type UiLabels = typeof uiDefaults

export const siteDefaults = {
  brandName: 'Francesca Bianchetti',
  brandCaption: 'Fotografia',
  logoAlt: 'Francesca Bianchetti Fotografia',
  seoTitleSuffix: 'Francesca Bianchetti Fotografia',
  navigation: { home: 'Home', about: 'Chi sono', portfolio: 'Portfolio', contact: 'Contattami' },
  footer: {
    description: 'Ritratti e progetti fotografici con Francesca Bianchetti.',
    backToTopLabel: 'Torna su',
    backToTopHref: '/#hero-section',
    copyrightText: '© Francesca Bianchetti',
    creditsPrefix: 'Made by',
    creditsSeparator: 'and',
    credits: [{ label: 'klyk.studio', href: 'https://www.klyk.studio' }, { label: 'thefroggystudio', href: 'https://www.thefroggystudio.com' }],
  },
  callout: {
    title: 'Ti servono nuove\nfotografie?',
    description: 'Scrivimi che fotografie ti servono, dove vorresti realizzarle e se hai già una data in mente.',
    label: 'Parliamo del progetto',
    href: '/contatti',
  },
}

export const aboutPageDefaults = {
  title: 'Ciao, sono\nFrancesca.',
  subtitle: 'Prima di fotografarti, ci conosciamo.',
  description: 'Sono Francesca Bianchetti e mi occupo di fotografia. Quando mi scrivi, partiamo da te: a cosa ti serviranno le immagini, come vorresti vederti e quali fotografie ti piacciono. Da qui scegliamo come preparare il servizio.',
  imageAlt: 'Francesca dietro l’obiettivo',
  cta: { label: 'Lavoriamo insieme', href: '/contatti' },
  processTitle: 'Dal primo incontro\nallo scatto.',
  steps: [
    { _key: 'ascolto', number: '01', title: 'Mi racconti cosa cerchi', description: 'Parliamo delle immagini che ti servono, della data e del luogo. Definiamo insieme il servizio prima di fissarlo.' },
    { _key: 'incontro', number: '02', title: 'Prepariamo gli scatti', description: 'Scegliamo il contesto e i dettagli da curare. Durante il servizio ti accompagno davanti all’obiettivo.' },
    { _key: 'consegna', number: '03', title: 'Ricevi le fotografie', description: 'Concordiamo selezione, formato e tempi di consegna in base al tuo progetto.' },
  ],
  portfolioTitle: 'Guarda i miei\nprogetti fotografici.',
  portfolioImageAlt: 'Dettagli e progetti fotografici',
  portfolioCta: { label: 'Esplora il portfolio', href: '/portfolio' },
}

export const portfolioPageDefaults = {
  title: 'Il mio portfolio fotografico.',
  description: 'Apri un album per vedere il servizio completo. Puoi usare le categorie per trovare le fotografie più vicine a quello che hai in mente.',
  allLabel: 'Tutti',
  filtersLabel: 'Filtra gli album per categoria',
  emptyMessage: 'Non ci sono ancora album in questa categoria.',
}

export const contactPageDefaults = {
  title: 'Raccontami\nla tua idea.',
  description: 'Vorresti un servizio fotografico o hai una domanda? Scegli come contattarmi e raccontami cosa cerchi.',
  panelTitle: 'Parliamo del progetto',
  panelDescription: 'Per iniziare mi bastano il tipo di fotografie, il luogo e una data indicativa, se la conosci. Se hai riferimenti o un progetto da descrivere, puoi inviarmeli via email.',
}

export const seedCategories = [
  { _id: 'category-persone', title: 'Persone', slug: 'persone' },
  { _id: 'category-dettagli', title: 'Dettagli', slug: 'dettagli' },
  { _id: 'category-ricerca', title: 'Ricerca visiva', slug: 'ricerca-visiva' },
]
