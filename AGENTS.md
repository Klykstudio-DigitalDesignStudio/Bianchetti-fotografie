# Restyling del sito

Prima di modificare la grafica, leggere `STRUTTURA-SITO.md`: documenta la struttura approvata da preservare, analizzata al commit `15d2985`.

Per gli interventi grafici mantenere ordine e contenuti delle sezioni, rotte e ancore, navigazione, funzioni gallery/slider/lightbox, integrazione Sanity e SEO. Modificare questi aspetti solo se richiesto dall'utente. Usare la checklist del documento per verificare il restyling; le anomalie documentate non sono comportamenti da replicare obbligatoriamente.

L'utente ha successivamente richiesto il sito multipagina di Figma: `/`, `/chi-sono`, `/portfolio`, `/contatti`, `/portfolio/:slug`. `/album/:slug` resta un alias compatibile. Le voci di menu devono aprire le pagine dedicate; WhatsApp ed email sostituiscono il form del mockup Contatti. Testi, immagini, categorie, pulsanti e contenuti condivisi devono avere campi Sanity corrispondenti. Queste istruzioni aggiornano i vincoli iniziali della versione a sezioni.

Aggiornamento richiesto: niente pulsante pausa slideshow, testi scorrevoli, espandi/riduci album o CTA Tutti i contatti nella Home. Mantenere la copertina, fascia fucsia alta al massimo 60 px, occhi in ciclo continuo e solo Tutti gli album dopo i primi sei progetti. I social devono rispettare l'interruttore Sanity in Home, Contatti e footer, nascondendo il blocco se vuoto. WhatsApp ed email restano distinti anche nell'hover. Non attivare recapiti fittizi né inventare località o credenziali professionali. Ogni build genera HTML per SEO; dopo modifiche CMS serve una nuova build per aggiornarlo.
