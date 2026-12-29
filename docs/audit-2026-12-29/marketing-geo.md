# Audit strategico: GEO, E-E-A-T, architettura, conversione, copy EN, link building

Data: 29/12/2026. Sito: makeityoursworld (it/en/es), letto dal codice in `src/` e dalle pagine EN renderizzate dal dev server (`/`, `/trips`, `/trips/mexico-island-hopping`, `/travel-tips/which-cenotes-to-choose`, `/destinations/mexico/tulum`, `/destinations/mexico`, `/about`). Solo lettura: nessuna modifica al codice.

Skill applicate (lette da `~/.claude/skills/`): `seo` (metodo), `seo-geo`, `seo-sxo`, `seo-content`, `seo-cluster`, `seo-plan`, `site-architecture`, `content-strategy`, `programmatic-seo`, `signup`, `popups`, `emails`, `marketing-psychology`, `analytics`, `link-building`, `social`, `humanizer` (solo inglese).

Limiti: niente dati di Search Console, analytics o backlink (non esistono o non sono collegati), niente SERP live; le stime di citabilità sono giudizi qualitativi, non previsioni. Crawl tecnico, UX e conteggi dei contenuti sono negli altri report di questa cartella.

---

## 1. GEO: quanto il sito è citabile da ChatGPT, Perplexity, AI Overviews

### Cosa c'è già (buono)

| Segnale | Stato | Dove |
|---|---|---|
| SSR / HTML statico | Sì: il testo è nell'HTML, leggibile anche da OAI-SearchBot e PerplexityBot che non eseguono JS | tutte le pagine |
| robots.txt | `User-Agent: * Allow: /`: tutti i crawler AI (OAI-SearchBot, Claude-SearchBot, PerplexityBot e i crawler di training) sono ammessi | `src/app/robots.ts` |
| llms.txt | Presente, trilingue, 3.388 righe, con link, estratto e data per ogni contenuto | `src/app/llms.txt/route.ts` |
| Blocco «In breve» / «At a glance» | Su viaggi (`InBreve`) e Paesi (`CountryHero`); i consigli aprono con un `lead` di 2-3 frasi che funziona da risposta diretta | `components/InBreve.tsx` |
| Schema | WebSite + Blog + Person (layout), BreadcrumbList ovunque, BlogPosting + TouristTrip sui viaggi, Article + FAQPage sui consigli, WebPage + TouristDestination/Country + FAQPage su destinazioni e Paesi, ProfilePage su `/about` | `lib/structured-data.ts` |
| Date | `datePublished`/`dateModified` nello schema e «Updated on» visibile su viaggi, consigli, Paesi, destinazioni | `lib/date-contenuti.ts` |
| Firma | `FirmaBreve` sotto il titolo e `FirmaAutore` in fondo, con `rel="author"` verso `/about` | `components/FirmaAutore.tsx` |
| Tabelle comparative | Es. «Cenotes at a glance» (12 cenote × zona × tipo × per chi): il formato più estraibile in assoluto | consiglio cenote |

### Cosa manca o indebolisce

1. **L'entità «Riccardo Basilico» non esiste fuori dal sito.** La `Person` non ha `sameAs`, `siteConfig.contact.social` è `{}`, nessuna pagina linka Instagram/YouTube/TikTok (verificato: zero link social nell'HTML). Per `seo-geo` le menzioni del brand (YouTube, Reddit, Instagram) pesano sulla visibilità AI più dei backlink: oggi un modello non ha modo di collegare il sito al Rick creatore UGC. È la lacuna numero uno. Serve l'input di Rick (URL dei profili).
2. **Lo «At a glance» delle destinazioni a volte risponde con un non-dato**, proprio nella posizione più citabile (il primo 30% della pagina). Esempio Tulum: «Best time to go: I didn't note it for Tulum…», «Getting around: I have no notes on how we got around in Tulum», «Getting there: By van or car from Mahahual» come prima opzione. L'onestà è un pregio, ma la frase da citare deve venire prima: «Nov-Apr (dry season). From Cancún airport: 2 h by ADO bus or car.» e la nota personale dopo.
3. **FAQPage dei viaggi incostante.** Sui viaggi la FAQ è generata da campi (`durata`, `budgetTotale`, `periodo`) che non compaiono in pagina come domande e risposte; sotto due risposte non viene emessa. Su `/trips/mexico-island-hopping` non c'è FAQPage. Nota: Google mostra i rich result FAQ solo per siti governativi e sanitari dal 2023, quindi il valore è solo per le AI e per la chiarezza. Meglio una piccola sezione FAQ **visibile** in fondo a ogni viaggio («Quanti giorni servono?», «Quanto costa?», «Quando andare?», «Serve l'auto?») da cui esce lo schema.
4. **Le fonti ci sono ma sono nascoste.** I consigli hanno fonti accurate (es. Guida Michelin México 2026, OpenTable, con data di verifica) ma in un commento nel sorgente: «Fonti (verificate il 22/12/2026; non visibili in pagina)». `seo-geo` e `seo-content` premiano le affermazioni attribuite. Un blocco «Fonti e verifiche» in fondo, 3-5 link, costa poco e alza la fiducia di persone e modelli.
5. **`dateModified` in blocco.** Le date vengono dall'ultimo commit (`tools/date-contenuti.mjs`): 75 viaggi su 98 risultano aggiornati il 3/12/2026, 38 Paesi su 59 lo stesso giorno. Un aggiornamento di massa per un cambio di layout o di traduzione non è un aggiornamento del contenuto; Google sconsiglia di cambiare la data per modifiche minori, e le date tutte uguali tolgono valore al segnale di freschezza. Proposta: contare come aggiornamento solo i commit che toccano il corpo in italiano, oppure un campo `aggiornato` esplicito come già fanno i consigli.
6. **llms.txt**: c'è e va bene, ma `seo-geo` (con la guida AI di Google del 2026) lo considera senza effetto su Google e senza prova d'uso dagli altri. Non investirci altro tempo.

### Probabilità di citazione (stima qualitativa)

- **Consigli «quale scegliere» e «dove mangiare/dormire»** (cenote, Holbox o Cozumel, dove mangiare a Cancún): **media**. Struttura ottima (risposta in apertura, tabella, FAQ, indirizzi con prezzi), ma il dominio è nuovo, su `vercel.app`, senza backlink né menzioni. Perplexity e AI Mode pescano anche oltre la top 10, quindi sono i primi candidati.
- **Itinerari**: **bassa-media**. Pagine lunghe (19 minuti), ricche di dati veri (traghetti a 420/415 pesos, Visitax, quote Contoy), ma la risposta sintetica «14 giorni, ecco il giro» è sparsa tra In breve, Practical info e giorni.
- **Destinazioni**: **bassa** finché lo «At a glance» resta a tratti vuoto.
- **Dominio**: `makeityoursworld.vercel.app` è un sottodominio di Vercel. Comprare e attivare `makeityoursworld.com` (già previsto in `site-config.ts`) prima di qualsiasi azione di link building: i link guadagnati sul `.vercel.app` si perderebbero in parte con il redirect.

---

## 2. E-E-A-T e SXO

### Esperienza diretta (la «E» più importante per un travel blog)

Punti forti, da proteggere:
- Voce in prima persona coerente nei testi IT e nei «My memory» delle destinazioni; date reali di viaggio dove esistono («April 6-17, 2024» per il Giappone); prezzi pagati («on my trip entry was 320 pesos»); errori e stop non riusciti («Many of Tulum's beach clubs are expensive and so-so»); sezione «Who I recommend · Tried myself».
- Destinazioni non confermate da Rick restano «non visitate» (vedi `DA-CONFERMARE.md`).
- 4 reel verticali girati da Rick (`src/content/reels.ts`).

Il problema grosso: **le foto non sono di Rick.** Nei file crediti: foto dei giorni dei viaggi 1.498 Wikimedia, 297 Unsplash, 88 Pexels, 0 di Rick; copertine 88 Wikimedia, 16 Unsplash; video hero 114 Pexels. Le uniche foto di Rick sono le due di `/about`. Per i valutatori di qualità (QRG, sezione Experience) e per i lettori, un diario che dice «io c'ero» illustrato con foto di altri è un segnale contraddittorio. Su un sito UGC-travel (l'email è `rick.ugctravel@…`) è anche un'occasione persa: Rick ha materiale.
- Proposta minima: 1 foto di Rick per viaggio (copertina o giorno chiave), con didascalia «Foto mia, Holbox, luglio 2023»; ampliare i reel a tutti i viaggi per cui esistono clip. Serve l'input di Rick (archivio foto).

Altri punti:
- **Coerenza delle affermazioni.** `/about` dice «all of them are rooted in places I've visited», mentre `DA-CONFERMARE.md` elenca itinerari «standard da confermare» (es. Canada). Se un viaggio è in parte ricostruito, dirlo in pagina (lo fa già bene «Holbox… come from my Mexico Beach Life trip. Isla Contoy and Cozumel from my other trips») e ammorbidire la frase in `/about`.
- **Riquadro autore**: c'è, ma è minimo (avatar, «osteopath, but above all a traveler»). Aggiungere una riga di esperienza verificabile («53 Paesi, 7 viaggi in Messico dal 2019») e i social. Che sia osteopata è autorevolezza solo nel suo campo: non va messo in primo piano nella bio da viaggiatore.
- **Voce «we» vs «I»**: in home «Counts the trips we recommend for that month, not when we did them» e «Our top trips»; altrove «I». Scegliere «I» ovunque (è un diario personale, e lo schema dichiara una Person, non una Organization).

### Intento di ricerca per tipo di pagina (`seo-sxo`)

| Tipo pagina | Query tipo | Intento | Corrispondenza |
|---|---|---|---|
| Viaggio | «mexico island hopping itinerary», «messico 14 giorni» | itinerario giorno per giorno | Buona. Debole solo il «colpo d'occhio»: manca una tabella giorno → dove dormi → spostamento |
| Consiglio «dove mangiare» | «where to eat in Cancún» | lista con indirizzi, zona, prezzo | Buona (sezioni per zona, prezzi, indirizzi). Manca una mappa o un link Google Maps per indirizzo, che è ciò che chi cerca usa subito |
| Consiglio «quale scegliere» | «which cenotes to visit» | confronto e decisione | Ottima (tabella + verdetto personale «For me the closed ones are the best») |
| Destinazione | «Tulum what to see», «Tulum 2 days» | cosa vedere, quanti giorni, come arrivare | Media: title «what to see in 2-3 days» ma lo «At a glance» ha buchi |
| Paese | title «Things to do in Mexico: Yucatán, Oaxaca, Baja and tips» | panoramica del Paese | **Disallineata**: l'apertura parla di un solo viaggio («Thirteen days across the Yucatán…») mentre il Messico ha 5 itinerari. Chi cerca «things to do in Mexico» vuole prima la scelta tra regioni e viaggi, poi il racconto |

---

## 3. Architettura e link interni (`site-architecture`, `seo-cluster`, `programmatic-seo`)

### Stato

- Gerarchia: Home → Regione (`/regions/...`) → Paese (`/destinations/mexico`) → Destinazione / Esperienza; Viaggi in `/trips` con filtri; Consigli in `/travel-tips`; 7 Meraviglie. Breadcrumb visibile + BreadcrumbList coerente con l'URL (es. Home / Trips / North & Central America / Mexico / …).
- Hub e spoke funzionano: il Paese elenca destinazioni, esperienze, consigli (`ConsigliPaese`), FAQ, mesi, calcolatore; la destinazione linka le sue guide («Tulum guides → Where to eat in Tulum»); i consigli linkano «The trips behind this article»; i mesi («dove andare a gennaio») hanno circa 90 link interni ciascuno.
- Sitemap: 3.345 URL (tre lingue).

### Problemi

1. **Il Paese non fa da vero hub dei viaggi.** Su `/destinations/mexico` il blocco principale è un solo viaggio (Beach Life). Gli altri 4 (Yucatán completo, island hopping, ecc.) devono stare in un blocco «I miei 5 viaggi in Messico: quale scegliere» subito sotto l'H1, con durata, stile e per chi.
2. **Il consiglio di confronto Paese non c'è per tutti.** Esistono «Messico o Costa Rica», «Holbox, Cozumel… quale isola»: per i Paesi con 3 o più viaggi (Italia 16, Francia 9, Indonesia 6, Messico 5, Giappone 4, Spagna 4) manca «Quale itinerario scegliere in X», la pagina che risponde alla domanda più naturale di chi arriva.
3. **Pagine profonde**: le esperienze sono a 4 livelli (Home → Paese → esperienza) e raggiungibili quasi solo dal Paese. Non è grave con 44 esperienze; basta linkarle anche dai giorni dei viaggi in cui compaiono (verificare negli altri report se succede già).

### Opportunità programmatiche con dati già nel sito

I dati ci sono già: `src/content/paesi-mesi/*.ts` contiene per 58-60 Paesi i 12 mesi (voto ideale/buono/sconsigliato, tmax/tmin, pioggia, nota) e i costi giornalieri in 3 fasce + volo dall'Italia; `paesi/*.ts` ha `periodoMigliore`, `budgetIndicativo`, `durataConsigliata`. Oggi sono sezioni in fondo alla pagina Paese (`MesiPaese`, `CalcolatoreBudget`), sotto FAQ e consigli.

Playbook consigliati (dal più sicuro al più rischioso):

| Pagina | URL esempio | Dati | Rischio thin content | Giudizio |
|---|---|---|---|---|
| **Quando andare in X** | `/travel-tips/when-to-go-to-mexico` | 12 mesi + note + viaggi consigliati per mese + eventi | basso se le note dei mesi sono piene | **Sì, per i ~20 Paesi con note complete**. Esiste già il modello: `quando-andare-in-giappone` |
| **Quanto costa un viaggio in X** | `/travel-tips/how-much-does-a-trip-to-mexico-cost` | costi 3 fasce + volo + budget reali dei viaggi (`budgetTotale`) | basso: unisce dato medio e spesa vera di Rick | **Sì**. Modello: `quanto-costa-un-viaggio-in-india` |
| Dove andare a [mese] | già fatto (12 pagine) | — | — | Collegarle meglio alle pagine «Quando andare in X» |
| X a [mese] («Messico a dicembre») | 58 × 12 = ~700 pagine | un voto + una riga | **alto** | **No**, salvo i 10-15 abbinamenti con ricerca vera (Giappone ad aprile, Islanda in estate, Thailandia a dicembre, Messico a Natale) scritti a mano |
| X o Y | già 8 pagine | — | — | Continuare a mano, solo coppie reali |

Regola da `programmatic-seo`: ogni pagina generata deve avere almeno un elemento unico e di prima mano (la spesa vera di Rick, il mese in cui è andato, cosa avrebbe cambiato). Senza, meglio non generarla.

Alternativa più leggera: prima di creare URL nuovi, rendere le sezioni esistenti sul Paese ancorabili e citabili (H2 «When to go to Mexico» e «How much does a trip to Mexico cost», con una frase di risposta prima della tabella) e alzarle nella pagina.

---

## 4. Conversione: cosa c'è e un funnel minimo

### Stato (verificato nel codice)

| Elemento | Stato |
|---|---|
| Newsletter / cattura email | **Assente.** La privacy dice esplicitamente «no accounts, newsletters, advertising or analytics» |
| Guida PDF | 98 PDF, scaricabili **liberamente** (`ScaricaGuida`): ottimo per i lettori, nessuna cattura. Sulla pagina EN del viaggio island hopping il PDF è «(in Italian) · 20.0 MB»: pesante da telefono e in un'altra lingua |
| Social follow | **Assente** (nessun profilo configurato) |
| Affiliazioni | Architettura pronta (`lib/affiliazioni.ts`, `rel="sponsored"` automatico, avviso, pagina Trasparenza), **ma tutti gli ID sono vuoti**: i link a Booking, GetYourGuide ecc. oggi sono link normali e non rendono nulla |
| Qualità dei link partner | Le ricerche usano il **titolo della tappa**, non il luogo: `booking.com/searchresults…?ss=Tulum and the Dos Ojos cenotes, Messico` e `getyourguide.com/s/?q=Chichén Itzá at opening time and the Ik Kil cenote guided to…`. Il nome del Paese è in italiano anche sulla pagina inglese («Messico»). Sono ricerche che danno pochi o zero risultati: da correggere prima di attivare le affiliazioni (usare il nome della destinazione, `Tulum, Mexico`) |
| Analytics / eventi | **Nessuno**: niente `@vercel/analytics`, niente GA4, niente Plausible |
| Commenti | Giscus predisposto, acceso solo con le variabili d'ambiente |
| Salvati | Funzione «Save» in localStorage: un buon aggancio per l'email («mandami la mia lista») |
| Contatto | Email attiva; modulo domande spento finché manca l'indirizzo del titolare |

### Funnel minimo proposto (senza dark pattern)

Pensato per un diario personale, non per un e-commerce. Ordine di lavoro:

1. **Misurare prima di tutto** (`analytics`). Vercel Web Analytics (senza cookie, quindi nessun banner di consenso; la privacy va comunque aggiornata). Pochi eventi, nome oggetto_azione:
   - `pdf_download` (slug, lingua del file)
   - `partner_click` (partner, tipo pagina, slug, posizione: in breve / giorno / organizza)
   - `trip_saved`
   - `quiz_completed` (dove-vado)
   - `newsletter_signup` (fonte)
   Le domande a cui rispondono: quali pagine portano a un clic partner? Il PDF viene scaricato? Le tre lingue convertono allo stesso modo?
2. **Attivare le affiliazioni** (serve Rick: iscrizione e P. IVA se diventa attività economica, come già annotato in `DA-CONFERMARE.md`). Le priorità per un sito di itinerari: Booking (dormire per tappa), GetYourGuide/Viator (tour indicati nei giorni: Contoy, squalo balena), DiscoverCars (road trip), Heymondo (assicurazione, nei consigli pratici). Posizione: dove la decisione è già presa nel testo (giorno «dormo a Holbox» → link all'hotel o alla zona), non in banner.
3. **Una newsletter sola, mensile, «Dove andare il mese prossimo»** (`emails`, `content-strategy`). Contenuto già esistente: le 12 pagine «dove andare a [mese]» e il blocco «Questo mese» in home. Promessa chiara, frequenza dichiarata, un clic per disiscriversi.
   - Cattura (`signup`, `popups`): un modulo con il solo campo email, **inline**, in tre punti: dopo il blocco «Organizza il viaggio» del viaggio, in fondo ai consigli, nella pagina «Salvati». **Niente popup a tempo né exit intent**: su un diario personale abbassano la fiducia. Al massimo uno slide-in discreto dopo il 60% di scroll su mobile, chiudibile, che non torna per 30 giorni.
   - **Il PDF resta libero.** Metterlo dietro un'email ora toglierebbe un vantaggio ai lettori e il link di download a Google. Offrire invece, accanto al pulsante, «Ricevi anche gli aggiornamenti di questo viaggio (prezzi, traghetti) via email»: è un motivo vero per iscriversi, perché i prezzi cambiano davvero (il traghetto di Cozumel è passato a 420/415 pesos).
   - Sequenza di benvenuto (3 email): 1) grazie + i 3 viaggi preferiti di Rick; 2) «come uso il sito per organizzare un viaggio in 2 ore» (quiz, filtri, salvati, PDF); 3) invito a rispondere: «dove vai quest'anno?» (risposte = idee per contenuti e segnale di fiducia per il provider). Strumento: Buttondown o MailerLite (UE, piano gratuito).
   - Prerequisiti legali: indirizzo del titolare, aggiornamento privacy, doppio opt-in.
4. **Social follow**: link ai profili nel footer, nel riquadro autore e in `/about` (e in `sameAs`). Sotto ogni reel: «Altri video su Instagram».

Leve psicologiche lecite (`marketing-psychology`): reciprocità (PDF e contenuti gratis prima di chiedere), prova da esperienza («prezzo che ho pagato io»), specificità del contenuto della newsletter. Da evitare: scarsità finta, conteggi di iscritti gonfiati, caselle pre-spuntate, «No, non mi interessa viaggiare» come chiusura del popup.

---

## 5. Copy inglese (`humanizer`)

Pagine lette: home, `/trips`, `/trips/mexico-island-hopping`, `/travel-tips/which-cenotes-to-choose`, `/destinations/mexico/tulum`, `/destinations/mexico`, `/about`. Giudizio generale: l'inglese è corretto, ma in molti punti è un **calco dell'italiano** più che una scrittura da AI. I consigli (cenote) sono la parte migliore: frasi brevi, dati, opinione. Gli schemi da sistemare:

| # | Schema (humanizer) | Dove | Testo attuale | Riscrittura proposta |
|---|---|---|---|---|
| 1 | Not X but Y / messa in scena | Home, hero | «day-by-day itineraries, checked and double-checked, not copied from other guides.» | «Day-by-day itineraries from trips I've taken, with the prices I paid.» |
| 2 | Calco dall'italiano, sostantivi astratti | Home, Sicilia | «Sicily is systematically undersized at the planning stage: on the map it looks like an island, in reality it's a nation» | «Everyone underestimates Sicily. It looks like an island on the map, but it drives like a country.» |
| 3 | Chiusa a effetto | Home, Sicilia | «Ten days, two or three bases, and time to stop.» | «Ten days, two or three bases, with time to stay put.» (o eliminarla) |
| 4 | Voce incoerente we/I | Home | «Counts the trips we recommend for that month, not when we did them.» / «Our top trips» | «Counts the trips I recommend for that month, not when I went.» / «My top trips» |
| 5 | Elenco a tre forzato | Home, Red Bull | «Eight days, 16 cities, 7 checkpoints and second place overall… Proof that I am a little crazy.» | Tenere i numeri, togliere la chiusa: «…and second place overall with the Sloth's Team.» |
| 6 | Significato gonfiato | Home, Taj Mahal | «One of the most photographed monuments in the world, and one where the time of your visit radically changes the experience.» | «Go at sunrise: by 10 am the crowds and the haze flatten everything.» (dato concreto al posto di «radically changes») |
| 7 | Calco «the choice that pays off most is the opposite» | Home, Sicilia | «The choice that pays off most is the opposite: take one half and do it well.» | «Pick one half and do it properly.» |
| 8 | Etichetta che non dice cosa contiene | Viaggio | «Traveling with: I've been to Mexico several times» | Etichetta «When I went» (come sulla pagina Paese) |
| 9 | Frase vuota in posizione chiave | Viaggio, In breve | «Best time to go: It depends on what matters most» | «Best time to go: mid-May to mid-September for whale sharks; December to April for drier weather.» |
| 10 | Prosa sul documento invece che sul soggetto | Destinazione Tulum | «I didn't note it for Tulum; the dry season recommended for the area applies, from November to April.» | «November to April (dry season).» e la nota personale, se serve, in «My memory» |
| 11 | Stessa cosa | Destinazione Tulum | «Getting around: I have no notes on how we got around in Tulum.» | «Bike or colectivo in town; taxi to the beach (agree the fare first).» oppure togliere la riga |
| 12 | Calco, frase lunga a cascata | Tulum, «Who I recommend» | «When I can, when they deserve it and when I remember the name, I leave the contacts of people who helped me…» | «These are people who helped me and earned a mention. It's not a complete list: I often did things on my own, and I've forgotten some names.» |
| 13 | Calco «Why go… elsewhere it's hard to find them together» | Tulum | «Culture (the archaeological site), sea (Playa Paraíso) and nights out in the same stop: elsewhere it's hard to find them together.» | «Ruins on a cliff, a white-sand beach below them and a proper night out, all in one place.» |
| 14 | Formula ripetuta su ogni pagina | Viaggio e destinazione | «Prices, opening hours and availability change: it pays to double-check them before you go.» | «Prices and opening hours change; I last checked them in October 2026.» (la data rende utile la frase) |
| 15 | Superlativo + giustificazione | Pagina Paese Messico | «an experience that costs quite a bit but is worth every euro spent» | «It costs about €150 and it was the best day of the trip.» (con la cifra vera) |
| 16 | Corsivo/virgolette di comodo | Consiglio cenote | «the “Instagrammable” cenote, with the perfect photo and a queue to take it, or the amazing experience» | «Suytun is the photo cenote, with a queue for the shot. The caves are the better swim.» |

Nota di metodo: `humanizer` vale solo per l'inglese. Per l'italiano usare la skill `scrittura-italiana`. Le traduzioni EN/ES nascono dall'IT: correggere gli schemi nel file italiano (es. le note «non l'ho annotato») sistema le tre lingue insieme.

---

## 6. Social e link building: 5 idee realistiche (`link-building`, `social`)

Prima condizione (`link-building`, passo 1-2): dominio proprio attivo e almeno 2-3 pagine «da linkare» che altri non hanno. Il sito le ha già: il calendario mensile di 58 Paesi con voti e costi, il confronto dei cenote, i prezzi aggiornati dei traghetti.

1. **Dati originali come risorsa citabile.** Pubblicare «Quanto costa viaggiare nel 2027: 58 Paesi, spesa al giorno in 3 fasce» (dai `paesi-mesi`) come pagina con tabella scaricabile. È il formato che giornalisti di viaggio e newsletter italiane citano. Proporla a testate e blog italiani a gennaio (periodo di pianificazione).
2. **Red Bull Can You Make It.** Secondo posto assoluto 2024: è una storia vera con un marchio forte. Pitch a testate locali (Saronno, Varese, Milano), alla community dei partecipanti e alla pagina ufficiale dei team; chiedere il link alla pagina `/red-bull-can-you-make-it`.
3. **Il doppio profilo osteopata + viaggiatore.** Articoli ospite o interviste su riviste di salute e sport outdoor: «Come proteggere la schiena in un viaggio di 14 ore di bus/traghetti», «Zaino e postura nei trekking». Link naturale dalla bio verso `/about`. Anche Osteopatia Senza Frontiere (volontariato in Perù) può linkare il racconto del viaggio.
4. **Reddit e forum, con le risposte vere.** r/travel, r/solotravel, r/cancun, r/yucatan, il forum Viaggiatori di Turisti per Caso, gruppi Facebook «Messico fai da te». Rispondere con i dati (Visitax, traghetti, quote Contoy) e linkare solo quando la pagina è la risposta migliore. Per `seo-geo` Reddit è tra le fonti più citate da Perplexity e ChatGPT. Mai account multipli o link a raffica.
5. **Collaborazioni UGC → link.** Rick fa già contenuti UGC: in ogni accordo con hotel, tour operator o enti del turismo (Holbox, Quintana Roo, Visit Sicily) chiedere oltre al compenso un link alla guida del luogo sul loro sito o blog («press & creators»). È il link più facile da ottenere per un creatore.

Social (`social`): 3 pilastri che rimandano al sito senza diventare spam: 1) «prezzo vero» (un reel = un costo reale, link alla tabella budget); 2) «quale scegliere» (cenote, isole: carosello dal consiglio); 3) «io c'ero» (reel dei luoghi, link al giorno dell'itinerario). Ogni consiglio nuovo diventa 1 carosello + 1 reel + 1 post su Pinterest (che per i travel blog italiani porta ancora traffico organico).

---

## Piano d'azione in ordine di priorità

Impatto: A alto, M medio, B basso. Sforzo: S piccolo (≤ mezza giornata), M medio, L grande.

| # | Azione | Impatto | Sforzo | Serve Rick / account | Skill |
|---|---|---|---|---|---|
| 1 | Attivare il dominio `makeityoursworld.com` (già previsto via `NEXT_PUBLIC_SITE_URL`) | A | S | Sì: acquisto dominio, Vercel | seo-plan, link-building |
| 2 | Profili social in `siteConfig.contact.social` → `sameAs` nella Person, link in footer, firma, `/about` | A | S | Sì: URL dei profili | seo-geo, seo-content, social |
| 3 | Vercel Web Analytics + 5 eventi (`pdf_download`, `partner_click`, `trip_saved`, `quiz_completed`, `newsletter_signup`); aggiornare privacy | A | S | Sì: attivazione su Vercel | analytics |
| 4 | Correggere le query dei link partner (nome destinazione + Paese tradotto, non titolo della tappa) | A | S | No | analytics, marketing (CRO) |
| 5 | Riempire gli «At a glance» delle destinazioni: dato prima, nota personale dopo; niente «non l'ho annotato» in testa | A | M | In parte (dati dei viaggi) | seo-geo, seo-sxo, humanizer |
| 6 | Una foto di Rick per viaggio, con didascalia «foto mia, luogo, mese anno»; più reel | A | M | Sì: archivio foto/clip | seo-content (Experience) |
| 7 | Hub Paese: blocco «I miei N viaggi in X: quale scegliere» sotto l'H1; consiglio «quale itinerario in X» per Italia, Francia, Indonesia, Messico, Giappone, Spagna | A | M | No | seo-sxo, site-architecture, seo-cluster |
| 8 | Iscrizione alle affiliazioni (Booking, GetYourGuide/Viator, DiscoverCars, Heymondo) e ID in `site-config.ts` | A | S (tecnico) | Sì: account, eventuale P. IVA | content-strategy, marketing-psychology |
| 9 | Blocco «Fonti e verifiche» visibile nei consigli (le fonti sono già nei commenti del sorgente) | M | S | No | seo-content, seo-geo |
| 10 | `dateModified` solo per modifiche di contenuto (non per i commit di massa) | M | S | No | seo-geo, seo-content |
| 11 | FAQ visibile (4 domande) in fondo a ogni viaggio, da cui nasce lo schema | M | M | No | seo-geo |
| 12 | Newsletter mensile «dove andare il mese prossimo», modulo inline in 3 punti, 3 email di benvenuto, doppio opt-in | M | M | Sì: account provider, indirizzo titolare, privacy | emails, signup, popups |
| 13 | Pagine «Quando andare in X» e «Quanto costa X» per i ~20 Paesi con dati completi | M | M | In parte (spese vere) | programmatic-seo, seo-cluster |
| 14 | Revisione copy EN con la tabella del punto 5 (partendo dall'IT dove il problema nasce lì) | M | M | No | humanizer |
| 15 | Riquadro autore più ricco (Paesi, anni di viaggio, social); `/about` coerente con i viaggi ricostruiti | M | S | Sì: conferma dei dati | seo-content |
| 16 | PDF: versione EN/ES e versione leggera (<5 MB) per telefono | M | M | No | signup (riduzione attrito) |
| 17 | Link building: studio costi 2027, pitch Red Bull, articoli ospite salute/viaggio, Reddit/forum, link nelle collaborazioni UGC | M | L | Sì: tempo e contatti di Rick | link-building, social |
| 18 | Pinterest + calendario social a 3 pilastri | B-M | M | Sì: account | social |

Da non fare: altro lavoro su llms.txt; pagine programmatiche Paese × mese in massa (~700 pagine sottili); popup a tempo o exit intent; PDF dietro email.
