# Struttura da preservare nel restyling

Analisi del codice al commit `15d2985`, 29 dicembre 2026. Questo documento è il riferimento per modificare la grafica mantenendo architettura informativa, contenuti, navigazione e funzioni. Analisi statica: sito e CMS non sono stati avviati.

## Mappa delle pagine

```text
App.vue
├── Navabar.vue — intestazione fissa, condivisa
├── router-view
│   ├── / → Homepage.vue
│   │   ├── #hero-section — presentazione + slider fotografico
│   │   ├── separatore decorativo
│   │   ├── #gallery — album fotografici
│   │   ├── separatore decorativo
│   │   ├── #about — ritratto + biografia
│   │   ├── #lineerotanti — quattro righe di testo scorrevole
│   │   └── #info — social + contatti
│   └── /album/:slug → AlbumDetailPage.vue
│       ├── ritorno alla homepage
│       ├── copertina + presentazione album
│       ├── griglia fotografica
│       └── lightbox per copertina e fotografie
└── Footer.vue — condiviso
```

Non esistono pagine autonome About, Contatti o Gallery: sono sezioni della homepage. Non sono presenti form di contatto, ricerca, filtri, checkout o autenticazione. `/studio` è il basePath configurato per Sanity Studio, avviato con comando separato; non è una rotta Vue del portfolio.

## Homepage: ordine e contenuti

| Blocco | Contenuti e comportamento da mantenere |
| --- | --- |
| Header | Nome/logo testuale cliccabile per tornare in cima alla home. Gallery → `/#gallery`, About → `/#about`, Contatti → `/#info`. Menu desktop e menu mobile apribile/chiudibile. Nelle pagine album rimangono nome e Contatti; Gallery e About sono nascosti. |
| Hero | Eyebrow, H1, sottotitolo, descrizione, due CTA (fallback: gallery e contatti). Slider delle foto selezionate negli album, testo alternativo e link all'album della foto attiva. Cambio ogni 6,5 secondi, dissolvenza di 2,2 secondi. |
| Gallery | Eyebrow, titolo, descrizione, contatore album visibili/totali. Ogni card apre `/album/:slug` e mostra copertina, titolo, sintesi e invito ad aprire. Sei album iniziali; se gli album sono più di sei, pulsante per mostrarli tutti e richiuderli. Nessun filtro o paginazione. |
| About | Ritratto con alt, ruolo, titolo/nome e due paragrafi biografici. |
| Testi scorrevoli | Quattro righe configurabili, ripetute per lo scorrimento continuo. Il contenuto appartiene alla struttura; dimensioni e movimento sono aspetti grafici. |
| Social | Eyebrow, titolo, descrizione e tre card con etichetta, nome, descrizione, URL. Fallback: Instagram, Pinterest, Behance. Apertura in nuova scheda. |
| Contatti | Eyebrow, titolo, descrizione e due CTA articolate: WhatsApp ed email, ciascuna con testi e destinazione configurabili. Non c'è invio di un modulo. |
| Footer | Nome, descrizione, due link configurabili, torna su e crediti a klyk.studio e thefroggystudio. |

## Dettaglio album

Conservare URL e slug, titolo H1, sintesi, luogo, numero di foto, copertina cliccabile, ordine delle foto e ritorno alla homepage. Lo slug viene osservato: passando a un altro album la pagina ricarica i dati, chiude il lightbox e aggiorna SEO e animazioni.

Il lightbox include copertina, fotografie, titolo, alt visibile come descrizione, contatore, miniature selezionabili, precedente/successiva e zoom. Si chiude con il pulsante, clic sullo sfondo o Escape; le frecce della tastiera navigano. Durante l'apertura blocca lo scroll del body e lo ripristina alla chiusura/uscita dalla pagina. Lo zoom si azzera cambiando immagine.

Lo slug sconosciuto mostra «Album non trovato», ritorno alla homepage e metadati `noindex, nofollow`. Non esiste una rotta catch-all per altri URL sconosciuti.

## Dati e CMS

Flusso: componenti → `src/lib/content.ts` → `src/lib/sanity.ts` → API Sanity. Senza configurazione o in caso di errore vengono usati contenuti seed; anche diversi campi mancanti vengono completati con fallback. La homepage e il footer richiedono separatamente i contenuti, senza cache condivisa.

- `heroSettings`, documento singleton con ID `heroSettings`: contiene in realtà tutti i testi della homepage e del footer, CTA, ritratto About, quattro righe scorrevoli e card social.
- `photoAlbum`: titolo, slug, sintesi, luogo, copertina e alt, `orderRank`, array `photos`.
- Ogni foto: `_key`, titolo, alt, immagine, `featuredInHomepage`, `heroOrder`.
- Gallery CMS: ordinamento per `orderRank` crescente (default 999), poi creazione decrescente. Le foto conservano l'ordine dell'array del CMS.
- Slider hero: raccoglie le foto con `featuredInHomepage`, ordinate per `heroOrder`; conserva il riferimento all'album. Se non ci sono foto selezionate, usa quelle seed.
- Lo Studio richiede WebP per copertine e foto, con hotspot; il frontend usa URL asset con parametri di ottimizzazione, senza una proiezione esplicita di crop/hotspot.
- Variabili frontend: `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_SANITY_API_VERSION`, `VITE_SITE_URL`, `VITE_SITE_NAME`. Il clone contiene solo `.env.example`; la configurazione effettiva del CMS frontend non è stata verificata. Lo Studio ha progetto e dataset configurati nel proprio file.

Durante il restyling mantenere nomi dei campi, query, normalizzazioni, fallback e collegamenti tra foto, album e hero. Evitare di sostituire i contenuti dinamici con testi o immagini scritti nei template.

## Mappa tecnica degli interventi grafici

| File | Responsabilità |
| --- | --- |
| `src/style.css` | Tailwind, font Melodrama, regole globali, transizioni, marquee. |
| `src/components/Navabar.vue` | Header fisso, menu responsive, ritorno in cima, offset ancore di 96px. Il nome del file è effettivamente «Navabar». |
| `src/components/NavItem.vue` | Link menu, stato evidenziato ed evento di navigazione per chiudere il menu mobile. |
| `src/components/Bottone.vue` | CTA condivisa: tag `a`/`button`, varianti full/outline, tre dimensioni, focus visibile. |
| `src/components/Footer.vue` | Footer e relativi contenuti CMS. |
| `src/Pages/Homepage.vue` | Tutte le sezioni della homepage, card album inline, slider, stato espansione e animazioni. |
| `src/Pages/AlbumDetailPage.vue` | Layout album, griglia, lightbox, tastiera e SEO album. |
| `src/App.vue` | Composizione header/pagina/footer. |
| `src/lib/content.ts`, `sanity.ts` | Modello contenuti e accesso CMS: non richiedono modifiche per un restyling. |
| `src/lib/seo.ts`, `site.ts` | Metadati, canonical, Open Graph, Twitter e JSON-LD. |

`FotoCard.vue` e `HelloWorld.vue` non risultano importati nel sito: le card effettive sono nel template della homepage. Sono presenti sia `router.js` sia `router.ts`; l'import in `main.ts` è senza estensione e Vite normalmente risolve `.js` prima di `.ts`. Le rotte coincidono, ma solo il file TypeScript contiene `scrollBehavior`: verificare la risoluzione effettiva prima di affidarsi allo scroll del router.

## Vincoli del restyling

Preservare percorsi `/` e `/album/:slug`, nomi rotta `Homepage` e `album-detail`, ancore `hero-section`, `gallery`, `about`, `info`, ordine dei blocchi, informazioni e azioni disponibili. Conservare il marquee come blocco prima dei contatti. Mantenere header e footer condivisi, integrazione CMS e gestione SEO.

Si possono modificare palette, font, spaziature, bordi, sfondi, maschere fotografiche, separatori, stile pulsanti/card e trattamento delle animazioni. Le attuali maschere SVG e onde decorative non sono vincoli funzionali. Il layout può essere ridisegnato mantenendo gerarchia e fruibilità responsive: oggi hero/About e social/contatti si affiancano sui grandi schermi, le griglie passano da una a due a tre colonne, il menu passa a desktop da `md`.

Se si modificano i template, aggiornare contestualmente riferimenti `ref`, selettori `data-gsap-*` e classi `lineerotanti-*` usati da GSAP/CSS, mantenendo pulizia delle animazioni allo smontaggio. Il controllo reduced-motion esistente riguarda GSAP; slider e marquee CSS attualmente continuano a muoversi.

## Punti esistenti da considerare

- Header e lightbox condividono `z-50`: controllare visivamente la sovrapposizione. Il lightbox non implementa dialog semantico, focus trap o ripristino del focus.
- Informazioni delle card gallery visibili su mobile, ma da `md` mostrate tramite hover: verificare tastiera e dispositivi touch nel nuovo design.
- ID duplicati `eyebrow` e `decorative-zig-zag`: non usarli come nuove ancore o selettori univoci.
- Il link footer fallback `#hero-section` non trova il target nella pagina album. Il logo dell'header invece gestisce esplicitamente il ritorno alla home.
- Il ciclo del lightbox non è simmetrico: da copertina si passa alla prima/ultima foto, dalla prima si torna indietro alla copertina, dall'ultima si passa avanti alla prima. Documentare un eventuale cambiamento come correzione funzionale.
- Alcuni fallback sono segnaposto (email `example.com`, numero WhatsApp, link social generici); non costituiscono contatti verificati.
- Sitemap e robots sono generati in prebuild: lo script legge gli slug seed dal sorgente, senza interrogare Sanity, e usa `process.env.VITE_SITE_URL` o `https://example.com`. Il caricamento dei file `.env` non è implementato dallo script.
- Routing history: il server di pubblicazione deve servire la SPA anche aprendo direttamente un URL album; configurazione hosting non verificata.

Questi punti sono osservazioni sul codice attuale, non interventi eseguiti né requisiti da riprodurre nel nuovo design.

## Restyling applicato — 29 dicembre 2026

Riferimento: frame Figma `37:69`, `37:457`, `37:334`, `37:693` del file `omqukTnqXOoB9uy0ZgREll`.

- Palette crema/lilla/lime/fucsia/viola scuro, Fraunces Black e Bricolage Grotesque. Font WOFF2 e SVG originali serviti localmente, con licenze dei font in `public/fonts` e mappa degli asset in `public/brand/README.md`.
- Ordine delle sezioni e rotte invariati. Sei album iniziali, contatore, espansione, foto hero selezionate dal CMS, biografia completa, quattro righe scorrevoli, tre social, WhatsApp, email e crediti conservati.
- Il menu usa le etichette del design: «Chi sono» raggiunge `#about`, «Portfolio» raggiunge `#gallery`. Le ulteriori pagine, i filtri e il form presenti negli altri mockup non vengono aggiunti alla struttura concordata.
- I testi seed della hero, i titoli gallery/About/contatti e la descrizione social sono stati adattati al design, rimuovendo i messaggi tecnici di esempio. Le CTA hero sono contatto e portfolio; tutti i campi restano modificabili da Sanity, senza modifiche agli schemi o alle query.
- Header sticky con ingombro nel layout e offset responsive. Entrambi i router esistenti gestiscono le ancore. «Torna su» dal footer album raggiunge ora la homepage.
- Card leggibili senza hover; separatori senza ID duplicati. Slider e marquee hanno comandi pausa; reduced-motion disattiva le animazioni e impedisce l'avvio automatico dello slider.
- Dettaglio album con testo a sinistra/copertina a destra su desktop e impaginazione verticale su mobile; foto conservate nel loro ordine. Il lightbox usa un dialog nativo, navigazione con frecce, miniature, zoom, focus contenuto nel dialog, ripristino del focus e dello scroll. Protetta anche la navigazione da copertina quando non ci sono foto.

Verifiche eseguite: build TypeScript/Vite, test browser Chrome a 320/390/768/1024/1440 px, gallery 6→7→6, menu mobile, link da album alle ancore, metadati e slug non trovato, lightbox desktop/mobile e tastiera. Verificata anche la resa con dati Sanity simulati (8 album, testi lunghi, ordine hero, link, footer) e fallback su errore API. Foto seed e asset locali caricati durante il controllo visivo.

Limiti: non è stato verificato il dataset Sanity reale, perché manca la configurazione frontend locale. Foto e recapiti seed restano dimostrativi; dominio/sitemap/hosting richiedono i dati di pubblicazione. Questa nota aggiorna lo stato di analisi statica descritto all'inizio del documento.

## Aggiornamento multipagina richiesto dall'utente

Le indicazioni iniziali sulla versione a sezioni sono superate dalla successiva richiesta esplicita di implementare tutte le pagine del mockup. La navigazione attuale è:

| Percorso | Pagina | Gestione Sanity |
| --- | --- | --- |
| `/` | Home con slider, sei album, anteprima bio, social attivi e contatti | `heroSettings` + contenuti comuni |
| `/chi-sono` | Presentazione, foto, processo e invito al portfolio | `aboutPage` |
| `/portfolio` | Tutti gli album con filtri per categoria | `portfolioPage`, `albumCategory`, `photoAlbum` |
| `/contatti` | Contatti diretti WhatsApp/email e social; nessun form | `contactPage` + social comuni |
| `/portfolio/:slug` | Dettaglio album e lightbox | `photoAlbum` + etichette comuni |
| `/album/:slug` | Alias compatibile dei vecchi link | Stesso documento album, canonical nuovo |

`siteSettings` centralizza nome/logo, menu, social, footer, invito al contatto e testi dei comandi. I pulsanti della Home portano alle pagine dedicate; le vecchie ancore rimangono disponibili. I recapiti di Contatti sono riusati in Home per evitare doppie modifiche. Le foto di anteprima Home e della pagina Chi sono hanno campi separati e chiaramente etichettati.

Gli schemi sono registrati nello Studio e organizzati per pagina. Sono state predisposte nel progetto reale `axuo70sl` 15 bozze con immagini WebP nella libreria: 5 impostazioni/pagine, 3 categorie e 7 album. Nessun documento contenuto è stato pubblicato. Le categorie ancora in bozza devono essere pubblicate prima degli album; i riferimenti restano protetti. Compilare i recapiti reali nei campi obbligatori di Contatti prima della pubblicazione.

Il frontend locale è collegato al dataset `production` tramite `.env.local` (nessun token nel browser). Prima della prima pubblicazione mostra i contenuti dimostrativi; con documenti pubblicati rispetta anche gallerie vuote e album senza foto, senza inserire foto seed estranee. Le richieste asincrone di Home/album non possono sovrascrivere SEO e stato di una pagina già abbandonata.

Lo Studio e gli schemi sono distribuiti su `https://bianchetti-fotografie.sanity.studio/`, mantenendo le bozze dei contenuti. Le origini locali del sito su porta 5173 sono autorizzate in CORS senza credenziali. Sito e Studio sono allineati a Vite 7 con i peer React/React DOM/styled-components necessari allo Studio; il frontend rimane Vue. Il test riproducibile dei contenuti è `npm run check:content`.

Sitemap e canonical sono aggiornati alle nuove pagine; gli slug della sitemap provengono dagli album pubblicati su Sanity, con fallback locale solo su indisponibilità del CMS. La guida operativa è in `GESTIONE-CONTENUTI.md`.

Verifiche: build TypeScript/Vite, estrazione ufficiale degli schemi Sanity, navigazione/filtri/contatti/lightbox a cinque larghezze e prova CMS simulata di campi, foto, etichette, SEO, categorie, rimozione delle foto e archivio vuoto. Lo Studio locale richiede anche i peer React/React DOM/styled-components di Sanity; il sito rimane Vue.

## Verifica al termine del restyling

La checklist seguente descrive i controlli funzionali della prima versione a sezioni e va letta insieme alla mappa aggiornata sopra.

- [ ] Ordine sezioni, contenuti e ancore invariati; menu e CTA raggiungono le destinazioni previste anche partendo da un album.
- [ ] Gallery: sei album iniziali, contatore corretto, espansione/riduzione e apertura di ogni album.
- [ ] Hero: selezione e ordine foto dal CMS, rotazione e link all'album coerenti.
- [ ] Album: URL diretto e cambio slug, dati corretti, foto ordinate, stato non trovato.
- [ ] Lightbox: copertina, miniature, frecce, tastiera, chiusura, zoom e ripristino scroll.
- [ ] Social, WhatsApp, email, footer e crediti presenti e funzionanti.
- [ ] Contenuti CMS e fallback entrambi verificati; nessuna modifica involontaria agli schemi.
- [ ] Mobile, tablet e desktop fruibili; focus visibile, alt e testi leggibili, niente overflow orizzontale indesiderato.
- [ ] Metadati homepage/album, canonical, JSON-LD e noindex dello slug sconosciuto preservati.
- [ ] Build eseguita; controllare separatamente sitemap, dominio e apertura diretta delle rotte sul server.


## Ritocchi e controlli del 29 dicembre 2026

Queste modifiche sostituiscono le voci precedenti relative a pausa, testi scorrevoli ed espansione della gallery.

- Copertina conservata; fascia fucsia da 60 px anche su mobile. Slider senza pulsante sovrapposto, fermo con movimento ridotto o mentre si interagisce con la copertina.
- Due gruppi identici di occhi scorrono in un ciclo di 36 secondi. Il punto finale coincide con l'inizio del gruppo successivo; nessun testo scorrevole rimane nella pagina.
- Sei album in Home e un solo pulsante Tutti gli album, con spazio sopra. Rimosso Tutti i contatti sotto i recapiti.
- Ogni social ha il proprio interruttore Sanity. Zero social attivi significa nessun blocco vuoto; le stesse scelte valgono nel footer. Pinterest e Behance demo sono spenti.
- Contatti con canali distinti: WhatsApp scuro, email chiara con hover fucsia. Recapiti mancanti o demo non generano collegamenti cliccabili.
- Presentazione, processo, seconda immagine e inviti della pagina Chi sono restano compilabili da Sanity, inclusi descrizioni alternative e metadati.

### Contenuti e conversione

Revisione secondo [stop-slop](https://github.com/hardikpandya/stop-slop) e [CRO](https://www.skills.sh/coreyhaines31/marketingskills/cro). Il sito presenta un portfolio fotografico; l'obiettivo della visita è una richiesta di contatto, con una via alternativa per esplorare gli album. Fonti di traffico e tassi di conversione non sono disponibili.

La hero ora risponde a tre domande: cosa offre Francesca (ritratti e progetti fotografici), cosa può cercare il cliente (foto per sé, la famiglia o il lavoro), dove agire (Parliamo del progetto). I testi di contatto chiedono tipo di servizio, luogo e data indicativa; non promettono tempi di risposta o prezzi non confermati. Nessuna recensione, premio, esperienza o sede è stata inventata. I testi restano bozze da approvare.

Confronto della sola hero, escludendo menu e logo e includendo pulsanti e didascalia:

| Misura | Prima | Dopo |
| --- | --- | --- |
| Parole | 43 | 52 |
| Pulsanti pieni | 1 | 1 |
| Altre azioni | 3 | 2 |
| Passaggi dalla hero a un recapito | 2 | 2 |

Le parole aggiunte spiegano il servizio e a chi si rivolge; il controllo pausa è stato tolto. Il conteggio dei passaggi presume recapiti reali configurati. Non sono disponibili dati per dichiarare un aumento delle conversioni. Dopo il lancio si può confrontare il pulsante Parliamo del progetto con Chiedi disponibilità, misurando richieste effettive e non solo click.

### SEO e lettura senza JavaScript

Applicati [SEO Audit](https://www.skills.sh/coreyhaines31/marketingskills/seo-audit) e [AI SEO](https://www.skills.sh/coreyhaines31/marketingskills/ai-seo): contenuti leggibili, gerarchia dei titoli, link interni, descrizioni delle immagini, metadati distinti e dati strutturati coerenti con il testo visibile. La build genera 12 pagine HTML nell'attuale insieme dimostrativo: quattro pagine principali, sette album e una pagina di errore. Include file per URL senza estensione e copie index per host con directory; il browser continua a leggere Sanity.

Il sito non è stato misurato su un dominio pubblico: mancano dominio definitivo, Search Console, dati reali Core Web Vitals e verifiche ripetute della presenza nelle risposte AI. Nessuna posizione o citazione è promessa. La sitemap resta senza indirizzi finché VITE_SITE_URL non contiene un dominio reale. Pubblicare contenuti reali e collegare il webhook Sanity alla build dell'hosting prima del lancio, per evitare HTML e anteprime social arretrati rispetto al CMS.

### Controllo difensivo mirato

Revisione del frontend e dei collegamenti CMS seguendo [Cloudflare Security Audit](https://github.com/cloudflare/security-audit-skill), nel contesto delle modifiche. Non è un penetration test né un audit completo delle dipendenze.

Correzioni: validazione dei collegamenti anche nei valori di fallback, rifiuto di URL malformati e con credenziali incorporate, filtro dei recapiti demo, timeout delle letture CMS e prospettiva published esplicita. Il testo usa l'escaping Vue; il JSON-LD dinamico usa textContent e quello statico protegge il carattere di apertura dei tag. Nessun token Sanity è inserito nel frontend e non sono aggiunti form o endpoint di scrittura pubblici.

Le intestazioni in _headers sono misure di protezione predisposte, non evidenza che l'hosting le applichi. Prima del lancio verificare sul server definitivo HTTPS, CSP, CORS, risposte HTTP 404 e fallback delle rotte. La pagina Vue non trovata è noindex; il codice HTTP dipende dall'host. Non sono stati verificati ruoli e permessi amministrativi del progetto, configurazioni live del provider o advisory esterne delle dipendenze. Non emerge da questo controllo una garanzia di assenza di vulnerabilità.
