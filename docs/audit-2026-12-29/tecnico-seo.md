# Audit tecnico e SEO/GEO, 29 dicembre 2026

Sito: https://makeityoursworld.vercel.app. Ho misurato un build di produzione (`next build` + `next start -p 3500`) di HEAD `1cbfdec`, in un worktree a parte. Non ho fatto crawl della produzione: con gli audit Vercel risponde ai bot con una pagina 403. Ho fatto solo una richiesta normale a robots.txt, llms.txt e /it per vedere stato e header.

Strumenti usati:
- crawl Python (stdlib) di tutte le URL della sitemap, senza seguire i redirect, con 8 richieste in parallelo;
- Playwright (venv temporaneo) su 10 pagine tipo, telefono 390×844 DPR 3 e desktop 1440×900, cache disabilitata, apertura a filigrane saltata;
- `test_static_site.py` di rikiminaj;
- checklist delle skill core-web-vitals, performance, best-practices, web-quality-audit, seo-technical, seo-hreflang, seo-schema, seo-sitemap e seo-agentic. Ogni problema porta tra parentesi quadre la skill che l'ha fatto emergere.

Avvertenza: durante le misure il Mac era molto carico (load average circa 110, con altri agenti al lavoro). I tempi assoluti (LCP) sono indicativi. Byte, richieste e struttura invece sono affidabili.

## Numeri in sintesi

| Voce | Valore |
|---|---|
| URL nella sitemap | **3.345** (1.115 per lingua), tutte **200** |
| Errori di rete o 5xx | 0 |
| Title duplicati | 1 coppia (it/es, Valles Centrales) |
| Title oltre 65 caratteri | **0** (massimo 60, media 52) |
| Description mancanti o duplicate | 0 / 0 |
| Description fuori dall'intervallo 70–160 | 1 (68 caratteri) |
| Pagine con H1 diversi da uno | **0** |
| Salti di livello nei titoli | 9 pagine (h2 → h4) |
| Canonical assente o sbagliato | 0 |
| Hreflang incompleti o incoerenti (it/en/es/x-default) | 0. x-default è sempre l'inglese |
| og:image mancante | 0. Tutte 1200×630 |
| og:image generica del sito | 327 pagine |
| JSON-LD non valido | 0 |
| FAQPage con domande non visibili in pagina | **1.479 pagine** |
| Link interni rotti | **0** (4.010 destinazioni uniche, controllate anche le 422 fuori sitemap: PDF, KML, pagine noindex) |
| Link interni con redirect | 0 |
| Pagine EN/ES con link verso /it/ (escluso il selettore della lingua) | **0** |
| Pagine della sitemap senza link interni (orfane) | 0 |
| Immagini senza alt | 0 |
| Immagini senza width/height (e non `fill`) | 6 (3 pagine, Dolomiti) |
| Note di lavoro visibili | 1 vera («da verificare sul sito del parco», Provenza IT). Le altre 5 sono consigli legittimi («to be checked at the visitor centre») |
| Frasi italiane su EN/ES | 0 su 376 pagine viaggi/consigli/meraviglie EN+ES. Restano solo nomi propri («Sentiero degli Dei») |
| HTML più pesante | 823 KB (Indonesia, ES); 124 KB compresso. 128 pagine sopra 500 KB, 0 sopra 1 MB |
| lastmod nella sitemap | 2.991 su 3.345. **2.145 hanno la stessa data, 2026-12-03** |
| 404 | Vere, con HTML completo senza JS, `noindex`, titolo e H1 nella lingua giusta |
| Redirect | /consigli → /it/consigli 308, /en → / 308, /en/trips → /trips 308: un solo salto, nessuna catena |

## Problemi in ordine di priorità

### Alta

**A1. FAQPage in JSON-LD con domande che in pagina non si vedono: 1.479 pagine** [seo-schema, seo-technical]
- Dove: tutte le 453×3 esperienze e 40×3 viaggi. Esempi: /it/esperienze/italia/alta-via-1 («Quanto costa Alta Via 1 delle Dolomiti?»), /trips/lofoten-summer-2025 («How many days do you need for a trip to Lofoten?»), /it/viaggi/islanda-2023.
- Causa: `faqJsonLd()` in `src/lib/structured-data.ts:232` costruisce domande sintetiche dai campi pratici (costo, durata, periodo). È chiamata in `src/app/[lang]/esperienze/[paese]/[slug]/page.tsx:205` e `src/app/[lang]/viaggi/[slug]/page.tsx:367`. Le risposte sono visibili, le domande no. Le linee guida Google chiedono che le domande FAQ siano visibili. In più, dal 7 maggio 2026 Google non mostra più le FAQ come rich result (seo-schema), quindi il guadagno è nullo e resta il rischio di «markup non corrispondente».
- Proposta: emettere FAQPage solo dove la FAQ è davvero in pagina (consigli, destinazioni con `faq`, meraviglie, `FaqPaese`). Per viaggi ed esperienze, oppure, mostrare le stesse domande come una piccola sezione «Domande rapide» visibile, che serve anche alla GEO.

**A2. Produzione: protezione anti-bot davanti al sito** [seo-agentic P0, seo-technical «Anti-bot blocks»]
- Le richieste automatiche di audit ricevono la pagina 403 di Vercel. Una singola richiesta `curl` normale di oggi ha avuto 200 (robots.txt, llms.txt, /it), quindi il blocco dipende dal tipo di client.
- Rischio: se la regola del firewall (Attack Challenge Mode, Bot Protection o regola personalizzata) colpisce anche crawler verificati o agenti AI (GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Google-Extended), robots.txt e llms.txt aperti non servono a niente.
- Da fare (non l'ho toccato): nel pannello Vercel → Firewall, controllare che «Verified bots» sia in *allow* e che la challenge non sia sempre attiva. Poi verificare in Search Console (Ispezione URL) e nei log Vercel che Googlebot e i bot AI ricevano 200.

### Media

**M1. Immagine social generica su 327 pagine** [seo-technical, web-quality-audit SEO]
- Dove: tutti gli 83×3 consigli (/it/consigli/quali-cenote-scegliere, /travel-tips/…, /es/consejos/…), le 8×3 liste attrezzatura, le 5×3 aree, oltre a home, Red Bull e archivi.
- Effetto: chi condivide un articolo vede il logo del sito e non la foto o il titolo del pezzo. Per i consigli, il contenuto più condivisibile, è un'occasione persa.
- Causa: `src/app/[lang]/consigli/[slug]/` non ha `opengraph-image` e la pagina non passa `ogPropria: true` a `pageMetadata` (`src/lib/seo.ts:152`). Stessa cosa per `aree/[area]` e `attrezzatura/[slug]`.

**M2. lastmod e dateModified tutti uguali** [seo-sitemap]
- Dati: 2.145 URL su 2.991 hanno lastmod **2026-12-03**. Nei 240 Article/BlogPosting, `dateModified` più frequente è la stessa data.
- Causa probabile: `tools/date-contenuti.mjs` prende la data dell'ultimo commit che ha toccato il file. Il 3 dicembre un commit di massa (revisione tipografica o simile) ha toccato quasi tutti i testi. Google ignora lastmod quando sembra poco affidabile.
- Inoltre 354 URL non hanno lastmod: tutte le 92×3 esperienze di Paesi senza data, le 9×3 attrezzature, le 5×3 aree e le pagine statiche.
- Proposta: escludere da `date-contenuti` i commit marcati come «solo forma», per esempio con una lista di hash da ignorare (`--ignore-rev` o un file `.date-ignore`).

**M3. Prestazioni: filigrane decorative pesanti, a volte elemento LCP** [core-web-vitals, performance]
- `public/images/filigrane/messico-a.webp` e `-b.webp` pesano 437 e 483 KB. Servite a 640 px q50 pesano ancora **210–243 KB ciascuna**. Sono le due immagini più pesanti su viaggio, Paese, destinazione, esperienza e meraviglia (es. /it/viaggi/messico-island-hopping, /it/destinazioni/messico, /it/meraviglie/petra).
- Su desktop, nel viaggio island hopping, l'elemento LCP è proprio la filigrana (1,35 s in locale) e non la foto.
- Causa: `src/components/Filigrana.tsx:20,25`, con `fill`, `sizes="40vw"` e `quality={50}`. È già `loading="lazy"` e `fetchPriority="low"`. Il peso viene dal file sorgente (PNG→WebP con alfa, molto dettaglio).
- Proposta: ricomprimere le filigrane (larghezza massima 900 px, WebP q40 o AVIF, oppure versione a toni ridotti). Servirebbe un obiettivo di circa 60 KB a coppia.

**M4. Archivio /it/viaggi su telefono: 5,3 MB di immagini scorrendo fino in fondo** [performance]
- Dati: 98 card. A DPR 3 il browser sceglie w=1080 (fino a 281 KB per card, es. copertina Malesia). Totale pagina 6,8 MB su telefono contro 2,4 MB su desktop.
- Causa: `sizes` delle card (`calc(100vw - 3rem)` sotto 640 px) in `src/components/TripCard.tsx`, insieme alla scelta di Next per DPR 3. È corretto in teoria, ma è pesante.
- Proposta: limitare `deviceSizes` o `imageSizes` in `next.config.ts` (es. senza 1080 per le card) oppure usare `quality={60}` per le card. In alternativa, paginazione o «Mostra altri», senza però nascondere i link nell'HTML (oggi sono tutti presenti, bene).

**M5. JSON-LD: `SearchAction` e `Blog` ripetuti su ogni pagina** [seo-schema]
- 3.345 pagine portano WebSite + SearchAction + Blog + Person dal layout (`src/lib/structured-data.ts:64`, `src/app/[lang]/layout.tsx`).
- Il box di ricerca nei sitelink (SearchAction) Google l'ha ritirato a novembre 2024: è solo peso morto. Il resto è innocuo, ma conviene che WebSite e Blog stiano solo in home.

**M6. Header di sicurezza assenti** [best-practices]
- In produzione c'è solo HSTS, che mette Vercel. Mancano `Content-Security-Policy` (almeno `frame-ancestors 'self'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy`.
- Dove si mettono: in `headers()` di `next.config.ts`. Oggi lì c'è solo il `Link: rel=canonical` dei PDF.

### Bassa

- **B1. Salti h2 → h4 in 9 pagine** (3 viaggi ×3 lingue): /it/viaggi/lofoten-estate-2025, /trips/iceland-2023, /es/viajes/lofoten-verano-2025. È un sottotitolo h4 dentro una sezione h2 del template viaggio, probabilmente in `src/components/` (sezione «In breve» o il box del giorno), o un `####` nel markdown di quei viaggi. [seo-technical]
- **B2. Un viaggio senza TouristTrip**: /it/viaggi/tromso (e EN/ES). Ha meno di due tappe, quindi `viaggioTuristicoJsonLd` (`src/lib/structured-data.ts`) non emette nulla. È voluto, ma Tromsø è un viaggio vero: conviene dargli le tappe. [seo-schema]
- **B3. Immagini del markdown non ottimizzate**: 6 `<img>` crudi senza width/height né next/image. Sono le 2 foto nel testo del viaggio Dolomiti (`src/content/viaggi/23-dolomiti-roadtrip.md:104` e le versioni EN/ES). `giorno-5-puez-odle.jpg` arriva intero, 306 KB. Causa: `src/components/Prose.tsx` rende le immagini markdown con `<img>`. Stesso schema in 3 file di contenuto. [core-web-vitals CLS, performance]
- **B4. Title duplicato it/es**: «Valles Centrales: Teotitlán, Matatlán, Mitla» su /it/destinazioni/messico/valles-centrales-oaxaca e /es/destinos/mexico/valles-centrales-oaxaca. Fra lingue diverse non è grave, ma basta aggiungere «Oaxaca» o tradurre il titolo. [seo-technical]
- **B5. Una description corta**: /experiences/jordan/aqaba-diving, 68 caratteri.
- **B6. Una nota di lavoro**: /it/viaggi/provenza-camargue: «ingresso circa 8,50 € (da verificare sul sito del parco)».
- **B7. llms.txt troppo grande** [seo-agentic]: 475 KB, 3.388 righe, 3.315 link (tutte le pagine nelle 3 lingue con estratto). Lo standard llms.txt prevede un indice breve. Inoltre il blockquote di riassunto sta dopo `## English` e non subito dopo l'H1. Proposta: un llms.txt di circa 100–200 righe (chi è l'autore, metodo, 20–30 pagine pilastro per lingua) e il resto in `llms-full.txt`. File: `src/app/llms.txt/route.ts`.
- **B8. robots.txt senza Content-Signal e senza gruppi per i bot AI** [seo-agentic P1]: oggi c'è solo `User-Agent: * / Allow: /`. Funziona, ma non dichiara le preferenze (`Content-Signal: search=yes, ai-input=yes, ai-train=…`). Va deciso con Rick se consentire l'addestramento. File: `src/app/robots.ts`.
- **B9. Niente Markdown per gli agenti** [seo-agentic P1]: né URL `.md` né `Accept: text/markdown`. Opzionale.
- **B10. Etichetta del pulsante PDF ripetuta**: `aria-label="Scarica la guida PDF PDF, 4,9 MB"` («PDF PDF»). File: `src/components/ScaricaGuida.tsx`. [web-quality-audit a11y]
- **B11. HTML pesante per l'RSC inline**: le pagine viaggio arrivano a 820 KB di HTML, di cui circa 247 KB di payload `self.__next_f` (testo duplicato per l'idratazione). Compresso è 124 KB, quindi accettabile, ma è il primo posto dove intervenire se il TTFB peggiora. [performance]
- **B12. Cache dei file in public/**: `/images/*`, `/videos/*` e `/guide-pdf/*` escono con `max-age=0` (su Vercel poi c'è la CDN con revalidate). Nessun `immutable` su file senza versione: va bene, ed è la regola da mantenere anche quando i PDF passeranno da Vercel Blob tramite rewrite (`tools/carica-guide-blob.mjs`, non ancora committato). `/_next/static/*` è `immutable` per un anno (corretto). `/_next/image` ha `max-age=14400`. [performance]

## Prestazioni (Playwright, build locale, rete senza throttling)

| Pagina | Disp. | Richieste | Peso iniziale | Peso dopo scroll | JS (compr.) | Immagini | LCP (elemento) | CLS |
|---|---|---|---|---|---|---|---|---|
| /it | telefono | 79 | 902 KB | 2,2 MB | 265 KB | 1,2 MB | 3,7 s* (poster video) | 0,063 |
| /it | desktop | 98 | 941 KB | 2,3 MB | 375 KB | 958 KB | 0,46 s (video) | 0 |
| / (EN) | telefono | 115 | 903 KB | 2,5 MB | 375 KB | 1,2 MB | 0,40 s (video) | 0,002 |
| /it/viaggi | telefono | 129 | 1,3 MB | **6,8 MB** | 372 KB | **5,3 MB** | 0,30 s (testo) | 0 |
| /it/viaggi | desktop | 143 | 1,1 MB | 2,4 MB | 372 KB | 891 KB | 0,21 s (testo) | 0 |
| /it/viaggi/messico-island-hopping | telefono | 109 | 822 KB | 2,9 MB | 370 KB | 1,9 MB | 1,0 s (foto Holbox) | 0,001 |
| /it/viaggi/messico-island-hopping | desktop | 112 | 1,2 MB | 2,0 MB | 370 KB | 971 KB | 1,35 s (**filigrana**) | 0,002 |
| /it/destinazioni/messico | telefono | 97 | 1,0 MB | 2,6 MB | 370 KB | 1,6 MB | 0,66 s (foto) | 0 |
| /it/destinazioni/messico/holbox | telefono | 77 | 679 KB | 1,5 MB | 375 KB | 638 KB | 0,42 s (foto) | 0,002 |
| /it/consigli | telefono | 145 | 904 KB | 2,2 MB | 258 KB | 1,5 MB | 0,82 s (testo) | 0 |
| /it/consigli/quali-cenote-scegliere | telefono | 66 | 657 KB | 1,3 MB | 365 KB | 484 KB | 1,6 s (foto cenote) | 0 |
| /it/esperienze/italia/alta-via-1 | desktop | 69 | 1,1 MB | 1,7 MB | 370 KB | 950 KB | 1,5 s (foto) | 0,007 |
| /it/meraviglie/petra | telefono | 70 | 1,2 MB | 1,9 MB | 366 KB | 593 KB + 551 KB video | 0,44 s (video) | 0,002 |

\* Prima misura della sessione, a server freddo e con la macchina carica. /, che ha lo stesso template, misura 0,40 s.

- Errori in console: **0** su tutte le pagine. Scroll orizzontale a 320/375/768/1440: **0** ovunque.
- Font: 133 KB (tre woff2 self-hosted). JS: 19–23 script, circa 370 KB compressi per pagina. È tanto per un sito di contenuti, ma uniforme: pesa più il bundle condiviso (motion/gsap) che la singola pagina.
- Il video desktop della Home è sceso da 54,6 MB a 16,6 MB (`runaway-hero-75s.mp4`). Nei 6 s misurati non si scarica (Media 0 KB): parte dopo `load`, come previsto.
- `test_static_site.py`: 165/176 controlli superati. Gli 11 «falliti» sono tutti «images sized/loaded» su immagini `fill` e lazy non ancora caricate al momento del controllo, cioè un falso positivo dello script con next/image `fill`. Nessun errore di heading, description, canonical o JSON-LD.

## Confronto con gli audit precedenti

### docs/audit-2026-11-14.md (punti tecnici e SEO)

| # | Problema di allora | Oggi |
|---|---|---|
| 1 | Note di lavoro visibili («[anno da confermare]», «to be verified», «da verificare» ×80, link markdown stampati) | **Risolto quasi del tutto**: 1 nota vera (Provenza). 0 «[anno», 0 `](http` stampati, 0 «por verificar». Le etichette «(NPS, 2026)» non sono rientrate nel controllo automatico |
| 2 | 187 pagine EN/ES con link verso /it/ | **Risolto**: 0 (escluso il selettore della lingua, corretto) |
| 4 | Inglese sulla Home italiana («The face behind the project»…) | **Risolto**: 0 occorrenze |
| 5 | 404 bianca senza JS (`__next_error__`) | **Risolto**: HTML completo, 404, noindex, lingua giusta (`src/app/global-not-found.tsx`) |
| 6 | Testi non tradotti in EN/ES | **Risolto** per viaggi, consigli e meraviglie: 0 frasi italiane su 376 pagine. Restano nomi propri |
| 8 | Nome del sito incoerente | **Risolto**: «Make It Yours World» nei title (suffisso unico) e nel footer |
| 10 | 38 title oltre 60 caratteri | **Risolto**: 0 oltre 60 |
| 11 | 17 viaggi senza link HTML, archivio con 46 su 97 | **Risolto**: 0 pagine orfane, l'archivio ha i link di tutti i 98 viaggi nell'HTML |
| 16 | 26 file oltre 800 KB | **Risolto**: 0 file sopra 800 KB in `public/images`. Restano filigrane da 440–480 KB (M3) |
| 21 | Pagine pesanti (New York 1,66 MB, 39 sopra 1 MB, circa 160 img nel DOM) | **Migliorato**: massimo 823 KB, 0 sopra 1 MB, 128 sopra 500 KB. Massimo 98 img nel DOM (archivio) |
| 3, 9, 12–15, 17–20, 22–23 | Filigrane opache, stili, foto stock e senza fonte, completezza contenuti, tic di scrittura | Fuori dall'ambito di questo audit tecnico (vedi gli altri report del 29/12) |

### docs/ux/P2-seo-prestazioni.md

| Problema | Oggi |
|---|---|
| 66 pagine senza og:image | **Risolto**: 0. Restano 327 con l'immagine generica (M1) |
| og:image inglesi con doppio redirect | **Risolto**: 0 redirect sui link interni, og localizzati |
| JSON-LD `Blog` con autore italiano e url radice | **Risolto** (`autore(lingua)`) |
| BreadcrumbList mancante su /viaggi, /destinazioni, /meraviglie | **Risolto**: presente sugli indici |
| Sitemap con lastmod = data della build | **Risolto**, con date vere da git. Nuovo problema: date tutte uguali (M2) |
| 7 title di esperienze oltre 65 caratteri | **Risolto**: 0 |
| Video Home desktop 54,6 MB | **Migliorato**: 16,6 MB, avvio differito |
| 36 preload delle miniature dell'apertura | **Risolto**: nessun preload `/images/intro` misurato |
| Archivio /viaggi: LCP 6,8 s su telefono (prima card lazy) | **Risolto**: ora l'LCP è il testo del lead (0,3 s). Resta il peso totale (M4) |
| «Pagina aggiornata il» con la data della build | **Risolto**: date da `date-contenuti.json`. `dateModified` è nel BlogPosting/Article su tutti i 240 articoli (con il limite di M2) |
| alt delle opengraph-image dei viaggi in italiano | Non ricontrollato (`og:image:alt` di `pageMetadata` è localizzato) |
| Errore ESLint in `IntroFiligrane.tsx:48` | Non ricontrollato (niente lint in questo audit) |

## Note sulle skill applicate

- **seo-hreflang**: tutti i controlli superati. Ci sono self-reference, ritorni reciproci, x-default=en, codici ISO validi e canonical allineati, sia nell'HTML sia nella sitemap.
- **seo-sitemap**: 3.345 URL, ben sotto i 50.000, nessuna URL noindex o non 200. Le pagine noindex (cerca, salvati, privacy, cookie, crediti, cosa-uso-in-viaggio) sono escluse, ed è giusto. Unico problema: M2.
- **seo-technical**: crawl pulito. Nessun redirect a catena, 404 vere renderizzate sul server, canonical nell'HTML iniziale. Le pagine `/guide/<slug>/stampa` sono 404 in produzione per scelta (`SOLO_LOCALE`).
- **seo-agentic**: P0 «contenuto senza JS» superato (404 inclusa), CLS ≤ 0,1 superato, robots.txt raggiungibile. Da sistemare: WAF (A2), Content-Signal (B8), dimensione di llms.txt (B7), Markdown (B9).
- **best-practices**: nessuna source map esposta in `.next/static`, doctype, charset e viewport ok, 0 errori in console. Mancano gli header di sicurezza (M6).
- **core-web-vitals / performance**: LCP locale sotto 1,7 s ovunque (tranne la prima misura a freddo) e CLS massimo 0,063. Interventi utili: filigrane (M3), immagini dell'archivio su telefono (M4), immagini markdown (B3). INP non misurato (serve un'interazione reale o dati CrUX).
- **web-quality-audit**: Lighthouse non eseguito, quindi in questo report non ci sono punteggi Lighthouse né dati di campo CrUX. Per i dati reali: PageSpeed Insights o Search Console → Core Web Vitals.
