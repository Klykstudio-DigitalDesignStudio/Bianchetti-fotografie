# Modificare il sito da Sanity

Progetto: **Bianchetti fotografie**, ID `axuo70sl`, dataset `production`.

Accesso dal sito dev: [bianchetti-fotografie.pages.dev/studio/](https://bianchetti-fotografie.pages.dev/studio/). Lo Studio viene incluso nel deploy Cloudflare, con lo stesso progetto e gli stessi contenuti; richiede un account autorizzato. Non è necessario acquistare un dominio per usarlo. L'indirizzo alternativo [bianchetti-fotografie.sanity.studio](https://bianchetti-fotografie.sanity.studio/) resta disponibile.

Avviare lo Studio con `npm run studio` e aprire l'indirizzo stampato nel terminale (normalmente `http://localhost:3333/studio`). Accedere con l'account autorizzato al progetto. Il sito locale è disponibile con `npm run dev`.

## Dove si modifica ogni contenuto

| Voce nello Studio | Cosa controlla |
| --- | --- |
| Impostazioni comuni → Nome e logo | Nome, dicitura Fotografia, simboli del logo chiaro/scuro e nome del sito nei titoli SEO. |
| Impostazioni comuni → Menu | Etichette Home, Chi sono, Portfolio e Contattami in tutte le pagine. |
| Impostazioni comuni → Footer | Descrizione, link, copyright, torna su e crediti. |
| Impostazioni comuni → Social | Testi e profili condivisi tra Home, Contatti e footer. Ogni profilo ha l'interruttore **Mostra questo social sul sito**; i profili spenti spariscono. Se non ne rimane nessuno, il blocco social viene nascosto. |
| Impostazioni comuni → Invito al contatto | Titolo, descrizione e pulsante del blocco lime in fondo a Chi sono, Portfolio e album. |
| Impostazioni comuni → Testi dell'interfaccia | Etichette di gallery, contatori, menu mobile, zoom, miniature, chiusura, pagine mancanti e recapiti non disponibili. Mantenere i segnaposto `{title}`, `{number}`, `{current}`, `{total}` quando presenti. |
| Homepage → Hero | Titolo, sottotitolo, descrizione e due pulsanti principali. |
| Homepage → Album in evidenza | Titoli, descrizioni e pulsante **Tutti gli album**. La Home mostra i primi sei album; il Portfolio li contiene tutti. |
| Homepage → Anteprima Chi sono | Foto, testo alternativo, ruolo, titolo, paragrafi e pulsante verso la pagina completa. È indipendente dalla foto della pagina Chi sono. |
| Chi sono → Presentazione | Titolo, sottotitolo, biografia, ritratto con descrizione e pulsante di contatto. |
| Chi sono → Come lavoro | Titolo e fasi del processo: modificabili, riordinabili, aggiungibili o rimovibili. |
| Chi sono → Invito al portfolio | Seconda foto con descrizione, titolo e pulsante. |
| Portfolio | Titolo, introduzione, etichetta Tutti e messaggio categoria senza album. |
| Categorie album | Nomi e ordine dei filtri. La categoria si assegna nel singolo album. |
| Album fotografici | Titolo, slug, categoria, luogo, sintesi, copertina, descrizioni e tutte le foto. |
| Contatti | Titolo e introduzione della pagina, titolo e testo del pannello, WhatsApp ed email. Questi recapiti aggiornano anche i pulsanti della Home. |
| SEO nelle pagine e negli album | Titolo, descrizione e immagine per motori di ricerca e condivisione social. Se non compilati, il sito usa i contenuti della pagina. |

## Cambiare le foto

Caricare o sostituire la foto nel campo immagine e aggiornare il testo alternativo corrispondente. Copertina e fotografie degli album mantengono il requisito WebP del progetto; le nuove pagine accettano anche altri formati immagine supportati da Sanity.

Per mostrare una foto nello slider della Home: aprire il relativo album, espandere la fotografia, attivare **Featured in homepage** e impostare **Ordine nello slider hero**. L'ordine della gallery interna all'album segue invece l'ordine delle foto nell'elenco. Se nessuna foto è selezionata per la hero, vengono usate le copertine degli album disponibili.

## Pubblicare le bozze predisposte

Sono state create 15 bozze: cinque documenti per impostazioni/pagine, tre categorie e sette album, con immagini caricate nella libreria Sanity. Sono contenuti dimostrativi da rivedere: le foto non sono attribuite come lavori reali di Francesca e i recapiti vanno sostituiti con quelli corretti.

1. Rivedere e pubblicare prima le **Categorie album**. Gli album fanno riferimento alle categorie: il validatore richiede che la categoria sia pubblicata prima dell'album.
2. Sostituire foto e testi dimostrativi, verificare gli slug e pubblicare gli **Album fotografici**.
3. Rivedere i recapiti in **Contatti**, i social e i link nelle **Impostazioni comuni**, quindi pubblicare impostazioni e pagine.
4. Ricaricare il sito per verificare gli aggiornamenti. Eseguire anche una nuova build del frontend per aggiornare le pagine HTML, le anteprime social e la sitemap; automatizzare questa build nel servizio di hosting tramite webhook Sanity prima del lancio.

Il salvataggio automatico di Sanity conserva una bozza; il sito pubblico legge i documenti pubblicati. Nessun contenuto è stato pubblicato automaticamente durante questa configurazione. Prima della prima pubblicazione il sito usa gli esempi locali; successivamente rispetta anche gallerie e archivi vuoti.

I campi storici social/contatti/footer restano nel gruppo **Campi precedenti (compatibilità)** della Homepage per conservare i vecchi dati. Per la nuova versione usare Impostazioni comuni e Contatti.

I testi scorrevoli, il pulsante pausa, espandi/riduci e il link **Tutti i contatti** sono stati rimossi dalla Home. I dati precedenti sono conservati per compatibilità e i controlli rimossi sono nascosti nell'editor. La fascia fucsia sotto la copertina misura 60 px. Gli occhi scorrono in un ciclo continuo, fermo quando il visitatore richiede meno animazioni.

WhatsApp richiede il numero completo con prefisso internazionale, per esempio `+39` seguito dal numero italiano. L'email richiede un indirizzo reale. I recapiti mancanti, i domini email di esempio e il vecchio numero demo non aprono collegamenti: appare il messaggio modificabile **Al momento non disponibile**. Non usare dati inventati per rendere cliccabili i pulsanti.

Pinterest e Behance sono inizialmente disattivati; attivarli dopo aver inserito gli indirizzi dei profili effettivi. Verificare anche la proprietà del profilo Instagram predisposto. Le località inventate degli album demo sono state rimosse: compilarle solo con luoghi corretti.

## Manutenzione tecnica

Gli schemi dello Studio sono inclusi nel repository e la nuova interfaccia è stata distribuita sullo Studio online esistente. Per distribuire futuri aggiornamenti usare `npm run studio:deploy`; hostname e applicazione sono fissati nella configurazione CLI. Questo aggiorna l'editor, mentre la pubblicazione dei contenuti resta un'azione separata nello Studio.

Il frontend locale è autorizzato a leggere Sanity da `http://localhost:5173` e `http://127.0.0.1:5173`, senza token o cookie. Prima di pubblicare il sito su un nuovo dominio, aggiungere quel dominio alle origini CORS del progetto.

Il dominio `https://bianchetti-fotografie.pages.dev` è autorizzato anche per le richieste autenticate dello Studio. Il suo editor usa comunque il dataset `production`: la parola dev riguarda l'indirizzo del sito, non un dataset separato. Per il futuro dominio aggiungere l'origine esatta con credenziali e registrare il nuovo indirizzo Studio. Non autorizzare indiscriminatamente tutti i sottodomini `pages.dev`.

Gli script `prepare-sanity-drafts.mjs` e `bootstrap-sanity-drafts.mjs` preparano e creano esclusivamente le bozze iniziali. Il bootstrap controlla progetto e dataset e conserva ogni documento già esistente. Non servono per i normali aggiornamenti di Francesca.

`npm run build` genera anche l'HTML delle pagine principali e degli album, leggibile senza JavaScript. L'interfaccia continua a leggere i contenuti pubblicati da Sanity; l'HTML generato resta quello dell'ultima build. Configurare il dominio reale in `VITE_SITE_URL`: in sua assenza la sitemap non contiene indirizzi fittizi e i canonical vengono impostati nel browser sull'origine corrente. Le bozze non sono incluse nel frontend.

I file `public/_headers` e `public/_redirects` preparano intestazioni di protezione e gestione delle rotte per Cloudflare Pages/Netlify. Su altri host occorre configurare le equivalenti impostazioni. Verificare sul dominio definitivo HTTPS, intestazioni, risposte HTTP delle pagine mancanti, CORS e ricaricamento diretto degli album. Le metriche reali di velocità, l'indicizzazione e la visibilità nelle risposte AI richiedono il sito pubblico e gli strumenti del proprietario.
