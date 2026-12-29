# Francesca Bianchetti — Fotografie

Portfolio Vue 3 con Vite, TypeScript, Tailwind, GSAP e contenuti Sanity.

## Avvio locale

```powershell
npm ci
npm run dev
```

Aprire l'indirizzo stampato da Vite, normalmente `http://localhost:5173`. Il comando `npm ci` installa anche Vite: va eseguito dopo aver clonato il repository.

## Contenuti

Copiare `.env.example` in `.env.local` e compilare le variabili per collegare il frontend a Sanity. Senza configurazione sono mostrati gli album e i testi dimostrativi in `src/lib/content.ts`. Foto e recapiti dimostrativi vanno sostituiti con quelli reali prima della pubblicazione.

Sanity Studio si avvia separatamente con `npm run studio`. In Cloudflare viene pubblicato insieme al sito su `/studio/`, anche sul dominio dev: `https://bianchetti-fotografie.pages.dev/studio/`. Il progetto è `axuo70sl`, dataset `production`; l'accesso richiede un account autorizzato. La guida [GESTIONE-CONTENUTI.md](GESTIONE-CONTENUTI.md) spiega dove modificare testi, foto, categorie e recapiti e come pubblicare le bozze predisposte.

## Grafica e struttura

Il sito segue i mockup Figma desktop/mobile: Home, Chi sono, Portfolio, Contatti e dettaglio album. I contatti usano WhatsApp ed email. Gli album hanno URL `/portfolio/:slug`; i precedenti `/album/:slug` continuano a funzionare. La struttura, gli adattamenti e le verifiche sono documentati in [STRUTTURA-SITO.md](STRUTTURA-SITO.md). Font e simboli grafici sono serviti localmente; la provenienza degli SVG è in [public/brand/README.md](public/brand/README.md).

## Build

```powershell
npm run build
npm run preview
```

Per verificare le corrispondenze dei contenuti CMS eseguire `npm run check:content`. Sito e Studio usano Vite 7 per evitare conflitti tra il plugin Vue e il runtime React di Sanity; React e styled-components sono dipendenze dello Studio.

La build include il controllo TypeScript e genera HTML con contenuti e metadati per ogni pagina e album, leggibile senza JavaScript. Il prebuild genera sitemap e robots: impostare `VITE_SITE_URL` con il dominio reale; senza dominio la sitemap non contiene URL fittizi. La sitemap include le quattro pagine e gli album pubblicati su Sanity; se il CMS non è raggiungibile usa gli slug locali. Sul server configurare il fallback SPA per aprire direttamente tutte le rotte. `_headers` e `_redirects` sono predisposti per Cloudflare Pages/Netlify; verificarne l'effettiva applicazione sul servizio scelto.

Il postbuild esegue anche `scripts/build-studio.mjs`: lo Studio ha asset sotto `/studio/static/`, fallback delle sue rotte e una CSP dedicata con hash degli script iniziali. Il sito pubblico mantiene la propria CSP. Su Cloudflare lasciare `npm run build` come comando e `dist` come cartella di output: non servono token Sanity per la build. La configurazione dello Studio ospitato su `sanity.studio` resta disponibile separatamente.

La build genera anche un Pages Worker limitato alle pagine dell'editor (`_worker.js` e `_routes.json`); il sito pubblico e gli asset Studio restano statici. Serve per aprire o ricaricare i link interni senza ricevere la 404 del sito. La verifica automatica `scripts/check-studio-worker.mjs` controlla queste rotte dopo ogni build. Le intestazioni dello Studio sono applicate anche dal Worker, poiché `_headers` non governa le risposte delle Functions.

Finché Homepage e album non hanno documenti pubblicati il sito mostra i contenuti dimostrativi. Dopo la pubblicazione, ricaricare il sito per leggere gli aggiornamenti; eseguire una nuova build per aggiornare anche l'HTML statico, le anteprime social e la sitemap. Collegare un webhook Sanity al sistema di build dell'hosting prima del lancio. I contenuti già presenti nel vecchio documento Homepage rimangono compatibili; Impostazioni comuni e Contatti hanno precedenza per le rispettive sezioni condivise. Recapiti mancanti o demo restano non cliccabili; i social hanno un interruttore unico valido anche nel footer.
