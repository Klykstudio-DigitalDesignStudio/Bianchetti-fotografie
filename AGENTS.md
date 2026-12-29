# Restyling del sito

Prima di modificare la grafica, leggere `STRUTTURA-SITO.md`: documenta la struttura approvata da preservare, analizzata al commit `15d2985`.

Per gli interventi grafici mantenere ordine e contenuti delle sezioni, rotte e ancore, navigazione, funzioni gallery/slider/lightbox, integrazione Sanity e SEO. Modificare questi aspetti solo se richiesto dall'utente. Usare la checklist del documento per verificare il restyling; le anomalie documentate non sono comportamenti da replicare obbligatoriamente.

L'utente ha successivamente richiesto il sito multipagina di Figma: `/`, `/chi-sono`, `/portfolio`, `/contatti`, `/portfolio/:slug`. `/album/:slug` resta un alias compatibile. Le voci di menu devono aprire le pagine dedicate; WhatsApp ed email sostituiscono il form del mockup Contatti. Testi, immagini, categorie, pulsanti e contenuti condivisi devono avere campi Sanity corrispondenti. Queste istruzioni aggiornano i vincoli iniziali della versione a sezioni.

Aggiornamento richiesto: niente pulsante pausa slideshow, testi scorrevoli, espandi/riduci album o CTA Tutti i contatti nella Home. Mantenere la copertina, fascia fucsia alta al massimo 60 px, occhi in ciclo continuo e solo Tutti gli album dopo i primi sei progetti. I social devono rispettare l'interruttore Sanity in Home, Contatti e footer, nascondendo il blocco se vuoto. WhatsApp ed email restano distinti anche nell'hover. Non attivare recapiti fittizi né inventare località o credenziali professionali. Ogni build genera HTML per SEO; dopo modifiche CMS serve una nuova build per aggiornarlo.

Lo Studio deve essere disponibile anche su `/studio/` nello stesso deploy Cloudflare del sito, incluso `bianchetti-fotografie.pages.dev`. È un'applicazione Sanity separata, generata dal postbuild: non aggiungerla al router Vue o alla sitemap. Preservare il fallback delle sue rotte, gli asset `/studio/static/` e la CSP dedicata. L'origine dev ha CORS autenticato ed è registrata come Studio esterno nel progetto esistente; non pubblicare contenuti o allargare le origini a tutti i domini di anteprima.

Il postbuild genera un Pages Worker per le sole pagine `/studio`, con asset e sito pubblico esclusi tramite `_routes.json`. Le risposte HTML del Worker devono applicare esplicitamente le intestazioni di protezione: `_headers` copre le risposte statiche. Verificare sempre il ricaricamento diretto di una rotta interna Studio sul dominio Cloudflare; Vite preview non riproduce le regole del provider.
