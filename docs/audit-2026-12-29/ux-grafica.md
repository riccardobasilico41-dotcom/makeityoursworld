# Audit UX e grafica — 29 dicembre 2026

Solo verifica: nessun file del sito è stato modificato. Controllato su `next dev` (localhost:3000, ramo
`feat/ux-dicembre`, commit `1cbfdec`) con Playwright/Chromium a **375 px** e **1440 px**, «riduci movimento»
attivo per le foto statiche, più lettura del codice. Skill applicate: `hallmark` (audit + slop test),
`critique` (punteggi Nielsen + personas), `web-design-guidelines` (regole Vercel scaricate oggi),
`ui-ux-pro-max` come checklist a11y/UX, e le nuove `accessibility`, `mobile-native`,
`fix-layout-shift`, `break-ui`, `choreograph`, `gestures`. Ogni rilievo porta tra parentesi quadre
la skill che l'ha prodotto.

Screenshot in `/private/tmp/claude-501/s/374315668968/scratchpad/ux-shots/` (cartella temporanea:
copiarla se serve tenerla). Nomi: `<pagina>-<375|1440>-fold.jpg` (prima schermata), `-full.jpg`
(pagina intera), `-focus.jpg` (dopo 14 Tab), ritagli in `crops/`. Dati misurati in `data-all.json` ed
`extra.json` nella stessa cartella.

Limiti: `npx impeccable` (detector automatico) non è stato lanciato perché scarica un pacchetto
da npm; al suo posto ho cercato a mano gli stessi pattern nel codice. CLS misurato senza
rallentare la rete (server locale): conferma da rifare su build di produzione con Slow 4G.
Nei `-full.jpg` le foto sotto la piega appaiono nere perché sono `loading="lazy"`: **non è un difetto**.

---

## 0. Il problema da sistemare oggi (P0)

**Su desktop ≥ 1280 px l'itinerario giorno per giorno è schiacciato in una colonna di 224 px a destra,
con 800 px di vuoto a sinistra.** Vale per tutti i viaggi (verificato su Messico island hopping e
Giappone). [hallmark · critique · break-ui]

- Prova: `trip-messico-1440-scroll.jpg`, `crops/trip-messico-1440-6400.jpg`. Misura: `#giorno-1`
  a x=1136, larghezza 224 px a 1440; a x=1024, 224 px a 1280; corretto (712 px) a 1024.
- Causa: `DayTimelineSignature.tsx` (riga 140-353) restituisce un frammento `<>` con il bottone
  «Apri tutti i giorni» **e** l'`<ol>`. In `DaySectionSignature.tsx:62` il genitore è
  `xl:grid xl:grid-cols-[minmax(0,1fr)_14rem]`: il bottone prende la colonna larga, l'`<ol>` finisce
  nella colonna da 14rem, la barra laterale scende alla riga dopo. Regressione del commit della
  fisarmonica dei giorni (`ad1fcb5`).
- Correzione: avvolgere bottone + `<ol>` in un solo `<div className="min-w-0">` dentro
  `DayTimelineSignature`, oppure mettere `xl:col-start-1` sull'`<ol>` e sul bottone. Una riga.

---

## 1. Scorecard per template

Voto 1-5 (5 = pronto). «Desktop» e «Mobile» sono la resa vista, «Coerenza» è quanto il template
usa gli stessi componenti degli altri.

| Template | Pagina provata | Desktop | Mobile | Coerenza | Nota principale | Screenshot |
|---|---|---|---|---|---|---|
| Home | `/it`, `/en` | 4 | 3,5 | 4 | Apertura forte, testo subito visibile; pagina lunga 11.136 px a 375 (era 8.590 a novembre) | `home-it-1440-fold`, `home-it-375-full`, `crops/home-it-375-*` |
| Archivio viaggi | `/it/viaggi` | 4 | 3,5 | 4 | Filtri nell'URL, Paese e «Quando andare»; a 375 è ancora 28.723 px | `viaggi-1440-fold`, `viaggi-375-fold`, `crops/viaggi-375-3000` |
| Viaggio | `messico-island-hopping`, `giappone-itinerario` | **2** (P0 sopra) | 4 | 3,5 | Mobile ottimo (foto prima, timbro, numeri grandi); desktop rotto nei giorni | `trip-messico-1440-fold`, `trip-messico-375-fold`, `crops/trip-messico-375-*` |
| Paese | `/it/destinazioni/messico` | 3,5 | 3 | 3 | Testo su foto con velo pesante: su mobile la foto quasi non si vede | `paese-messico-1440-fold`, `paese-messico-375-fold` |
| Destinazione | `/it/destinazioni/messico/valladolid` | 3,5 | 3 | 3 | Stesso schema del Paese; 16 H2, pagina 18.666 px a 375 | `dest-valladolid-*` |
| Esperienza | `/it/esperienze/italia/tre-cime-lavaredo` | 3,5 | 3 | 3 | Testata su foto; occhiello lungo su due righe + bollino «La rifarei» | `esperienza-*` |
| Consigli (indice) | `/it/consigli` | 4 | 4 | 4 | Chip per tema e per area chiari | `consigli-*` |
| Articolo | `/it/consigli/quali-cenote-scegliere` | 3,5 | 4 | 4 | Bel testo; a 1440 ~250 px di vuoto sopra l'occhiello; tabella a 4 colonne stretta a 375 | `articolo-cenote-1440-fold`, `crops/cenote-375-1200` |
| Guida stampabile | `/it/guide/messico-island-hopping/stampa` | 4 | 3,5 | 4 | Copertina riuscita; il PDF Messico pesa **20,0 MB** (Giappone 3,3 MB) | `guida-stampa-*` |
| Red Bull CYMI | `/it/red-bull-can-you-make-it` | 4,5 | 4 | 4 | La pagina più «personale» del sito; funziona | `redbull-*` |
| Cerca | `/it/cerca?q=messico` | 4 | 4 | 4 | Conteggi per tipo, chiaro | `cerca-*` |
| Quiz «Dove vado?» | `/it/dove-vado` | 3,5 | 4 | 4 | Al caricamento in `next dev` scorre via l'H1 (vedi §6) | `dove-vado-*` |
| 404 | `/it/pagina-che-non-esiste` | 4 | 4 | 4 | Stato 404 vero, titolo «Pagina non trovata», uscite utili | `404-*` |

### Punteggio Nielsen (critique)

| # | Euristica | Voto | Perché |
|---|---|---|---|
| 1 | Stato del sistema | 3 | Indice dei giorni con giorno attivo e barra di avanzamento; nessun peso del PDF prima di 20 MB |
| 2 | Linguaggio del mondo reale | 4 | Voce in prima persona, mesi, durate, prezzi con anno |
| 3 | Controllo e libertà | 3 | Filtri nell'URL e «Azzera»; fisarmonica con «Apri tutti» |
| 4 | Coerenza e standard | 2 | Due testate (chiara divisa / testo su foto), tre margini sinistri diversi, «Nord America» vs «Nord e Centro America», H2 metà maiuscoletto metà normali nel viaggio |
| 5 | Prevenzione errori | 3 | Box «In breve» del viaggio si contraddice («marzo-agosto» e «dipende da cosa conta di più») |
| 6 | Riconoscere, non ricordare | 3 | Il menu non dice «da dove cominciare»; le guide PDF non hanno un indice |
| 7 | Flessibilità | 3 | Ricerca con `/`, filtri, salvati; nessun filtro budget |
| 8 | Estetica e minimalismo | 3 | Sistema «Ghat» riconoscibile; pagine Paese/destinazione troppo lunghe |
| 9 | Recupero dagli errori | 3 | 404 buona; stato vuoto dei filtri non riverificato |
| 10 | Aiuto | 3 | Quiz e «Da dove cominciare» in Home; niente contatto diretto nel footer |
| | **Totale** | **30/40** | Buono, frenato dalla coerenza tra template |

---

## 2. Verdetto anti-slop (hallmark + critique)

**Non sembra fatto da un'AI.** Angoli vivi, bordi neri, ombre rosse piene, Bricolage + Schibsted +
Courier per il diario, timbro del viaggio, foto vere con crediti: è uno stile proprio. Il ritmo della
Home non è il solito hero → 3 card → CTA → footer.

Cosa scricchiola rispetto al sistema dichiarato in `DESIGN.md`:

- **DESIGN.md è vecchio** sull'apertura: dice titolo in serif editoriale + seconda riga in corsivo,
  il codice (`globals.css:513-526`) usa Bricolage 800 dritto. Va aggiornato il paragrafo
  «Caratteri» e «Pagine». [hallmark: design-system drift]
- **Secondo accento**: i titoli dei viaggi usano `colorePaese` (Messico in magenta, `trip-messico-1440-fold`),
  accanto al rosso dell'occhiello e dei numeri. Il sistema dice «un solo accento rosso». Scelta da
  confermare o documentare. [hallmark gate accento]
- **Zoom delle foto** al passaggio: `DESIGN.md` dice 3 %, `globals.css:378` fa `scale(1.05)`.
- **Esadecimali nei componenti** (52 righe): sfumature in `DestinationCard.tsx:22-25`, colori in
  `TripCard`, mappe, `rotta-client`. Le bandiere vanno bene; il resto andrebbe in token. [hallmark gate 48]
- **Pillole**: `ReelDalViaggio.tsx:118,127` usa `rounded-full` sui bottoni (il sistema vieta le pillole).
  `backdrop-blur` in 4 punti (FeaturedJourney, TimbroViaggio, Reel…): il sistema dice «niente vetro».
- **`font-display text-xl` scritto a mano** in 19 punti (Giscus, FirmaAutore, OrganizzaViaggio…)
  invece di `titolo-scheda`. [DESIGN.md regola esplicita]
- Nessuna intestazione in corsivo, nessun testo a gradiente, nessuna metrica inventata: i numeri
  della striscia vengono dai dati. ✓

---

## 3. Top 10 miglioramenti (impatto / sforzo)

| # | Cosa | Impatto | Sforzo | Skill |
|---|---|---|---|---|
| 1 | **Sistemare la colonna dei giorni su desktop** (§0) | altissimo | 5 min | hallmark, break-ui |
| 2 | **Indice delle guide PDF**: la Home promette «97 guide PDF da scaricare» ma il numero non è un link e non esiste una pagina che le elenchi. Pagina `/guide` (o filtro «con PDF» nell'archivio) linkata dal numero, dal menu e dal footer | alto | ½ giornata | critique (Jordan), site-architecture |
| 3 | **Peso del PDF Messico island hopping: 20,0 MB** contro 3,3 MB del Giappone. Su telefono in roaming è un download che fallisce. Ricomprimere le foto della guida (sono le immagini intere: già segnalato al punto 16 dell'audit del 14/11) | alto | 1 ora | performance, mobile-native |
| 4 | **Una sola testata per le pagine interne**: Paese, destinazione, esperienza, Red Bull e 404 mettono il testo su foto col velo scuro; viaggi, articoli e archivio usano la testata chiara divisa con foto a destra (e su mobile «foto prima»). Portare Paese/destinazione/esperienza allo schema del viaggio: su mobile oggi la foto quasi non si vede (`paese-messico-375-fold`, `dest-valladolid-375-fold`) | alto | 1 giornata | critique (coerenza), accessibility (contrasto su foto) |
| 5 | **«Da dove cominciare» nel menu**: il menu ha Viaggi, Destinazioni, Meraviglie, Consigli, Chi sono. Il quiz e la Home «Trova il tuo viaggio» si trovano solo dalla Home e dall'archivio. Aggiungere nel menu mobile, sotto Viaggi/Destinazioni, due righe «Non sai dove andare? Fai il quiz» e «Guide PDF» | alto | 1 ora | critique (Jordan) |
| 6 | **Punto di contatto e newsletter**: nessuna `input[type=email]` in nessuna pagina, footer senza email né social (il codice dei social c'è ma la configurazione è vuota). Per un blog di viaggio la newsletter «avvisami quando esce la guida di X» è la conversione più naturale; almeno l'email nel footer e i social | alto | ½ giornata | critique, marketing |
| 7 | **«Organizza il viaggio» (affiliazioni) più in alto e più visibile nel viaggio**: oggi sta a ~20.000 px su mobile, come elenco di link piccoli (`crops/trip-messico-375-20000`). Un riquadro compatto «Prenota le tappe» subito dopo «In breve» e uno alla fine dei giorni chiave (Holbox, Cozumel) | medio-alto | ½ giornata | critique |
| 8 | **Coerenza delle aree**: occhiello «NORD AMERICA» e briciola «Nord e Centro America» nella stessa testata (viaggio e Paese Messico). Usare sempre `AREE` (era la P1 «due tassonomie» del 5/11, ancora aperta) | medio | 1 ora | critique |
| 9 | **Fix mobili da una riga** [mobile-native]: hover non limitato ai dispositivi con mouse (sticky hover dopo il tap su `btn-secondario`, `scheda-link`, `scheda-lista`, zoom foto: `globals.css:241-380`, usare `@media (hover: hover)`); campi a 14 px in `/viaggi` (ricerca e `select`: iOS ingrandisce la pagina al tocco; portarli a 16 px); `meta theme-color` assente; `viewport-fit=cover` assente, quindi gli `env(safe-area-inset-*)` già scritti in TornaSu, Lightbox e GiorniBarraMobile valgono 0 | medio | 1 ora | mobile-native |
| 10 | **Pausa per i video in loop** di `HeaderMedia` (2.2.2): aperto dal 5/11. `ReelDalViaggio` e `HeroVideo` la hanno già, riusare quel bottone | medio | 1 ora | accessibility |

---

## 4. Quick win (meno di mezz'ora ciascuno)

1. §0, la colonna dei giorni. [break-ui]
2. Chip «Più di 2 settimane 19» nel «Trova il tuo viaggio» della Home a 375: il numero esce dal
   riquadro (`crops/home-it-375-800.jpg`). `min-w-0` + `truncate` sull'etichetta, o «2+ settimane». [break-ui]
3. Link del footer su due righe a 375 («Cosa / portare», «Lavoriamo / insieme»: `crops/home-it-375-10200.jpg`)
   e alti 18 px: `whitespace-nowrap` + `min-h-11` o elenco verticale su mobile. [hallmark gate 49, accessibility 2.5.8]
4. Fascia vuota color panna (~95 px) tra l'ultima CTA scura e il footer in Home mobile (stesso ritaglio).
5. Box «In breve» del viaggio: «Periodo migliore: marzo-agosto» in alto e «Periodo migliore: Dipende da cosa
   conta di più» sotto (`crops/trip-messico-375-800.jpg`). Una delle due righe va tolta o riformulata.
   «Dall'aeroporto» compare due volte (Informazioni pratiche e Scheda pratica). [break-ui]
6. H2 della pagina viaggio: «IN BREVE», «INFORMAZIONI PRATICHE», «PERCHÉ QUESTO VIAGGIO» sono H2 con
   stile occhiello, gli altri sono `titolo-sezione`. Per lo screen reader sono tutti uguali, a vista no:
   rendere gli occhielli `<p class="occhiello">` dentro la sezione o dare a tutti lo stesso stile. [accessibility, critique]
7. Articolo a 1440: il blocco titolo è centrato in verticale accanto alla foto alta, ~250 px vuoti sopra
   l'occhiello (`articolo-cenote-1440-fold`). Allinearlo in alto (`self-start`). [hallmark]
8. Tag `#cozumel #tulum…` in fondo al viaggio sembrano chip ma non sono cliccabili: o link alla ricerca,
   o testo semplice senza riquadro. [critique]
9. `DESIGN.md`: aggiornare apertura della Home (Bricolage, non serif) e zoom foto (5 % o tornare a 3 %).
10. Margine sinistro dei contenuti a 1440: 48 px nel viaggio, 96 px nel Paese, 176 px nell'archivio e nei
    Consigli. Il `Container` è uno solo: le testate divise lo scavalcano. Decidere un allineamento. [hallmark]

---

## 5. Navigazione e conversione (critique, personas)

**Jordan, prima visita, cerca «un viaggio di 10 giorni a maggio»**: in Home trova subito
«Trova il tuo viaggio» con durata, mese e interessi (ottimo, `crops/home-it-375-800.jpg`) e la ricerca
nell'apertura. Nell'archivio i filtri Area / Paese / Durata / Quando andare sono chiari a desktop;
a 375 sono dietro «Filtri». Se arriva da Google su una pagina interna, però, il menu non gli dice da
dove partire (punto 5) e il budget non è filtrabile (dati solo su 9 viaggi, già noto).

**Marta, ha deciso il Messico e vuole la guida PDF da portare**: nel viaggio il bottone rosso
«Scarica la guida PDF 20,0 MB» è in alto nel box «In breve» (bene, si vede subito). Il peso è il
problema (punto 3). Dalla Home il numero «97 guide PDF» non porta da nessuna parte (punto 2).

**Luca, vuole prenotare hotel e tour**: i link di affiliazione esistono (16 nel viaggio Messico, 30 nel
Giappone, 2 in destinazione ed esperienza) ma stanno in fondo, piccoli, come elenco di parole
sottolineate. Nessun link visibile su `/it/destinazioni/messico` (0 domini di affiliazione trovati
nell'HTML: se passano da un redirect interno va bene, da verificare).

**Contatto**: solo «Lavoriamo insieme» nel footer. Nessuna email, nessun social, nessuna newsletter.

Menu mobile (`mobile-nav-375-open.jpg`): due bottoni grandi «Viaggi» e «Destinazioni», aree in
fisarmonica, Meraviglie, Consigli, Chi sono, «Cerca nel sito», lingua. Chiaro e con bersagli da 48 px.
Manca l'ingresso «da dove cominciare» e le guide PDF.

---

## 6. Accessibilità, tastiera, mobile, movimento (skill nuove)

**accessibility**
- Focus visibile su tutti i primi 14 elementi col Tab in tutte le 15 pagine a 1440 (gli unici senza
  sono i bottoni dell'overlay di sviluppo di Next). Sul rosso diventa panna: corretto (`home-it-1440-focus.jpg`).
- Skip link presente e primo nel Tab ovunque.
- Un solo H1 per pagina in tutte le 30 combinazioni; 404 risponde 404.
- Bersagli sotto 24 px: i link del footer (18 px, ovunque), le briciole, «Rick» (33×20), «Salva le tappe in
  Google My Maps» (20 px), i link delle esperienze nel Paese (18 px, 23-30 per pagina), «Apri in Google Maps»
  e «Sito ufficiale» nelle destinazioni (20 px). Passano 2.5.8 per spaziatura solo se non sono attaccati:
  nel footer a 375 sono in riga con un punto in mezzo, al limite.
- Video in loop senza pausa in `HeaderMedia` (aperto, punto 10).
- Testo su foto nelle testate Paese/destinazione/esperienza: leggibile grazie al velo all'85 %, ma è
  proprio il velo che nasconde la foto (punto 4).

**mobile-native**
- `user-scalable` non bloccato ✓; tap highlight già trasparente ✓; nessun `100vh` ✓; `overscroll-contain`
  su menu, ricerca e indici ✓; carosello `BinarioCard` con scroll-snap orizzontale nativo ✓.
- Da fare: hover non limitato a `(hover: hover)` nelle utility di `globals.css` (Tailwind v4 lo fa da solo
  per le classi `hover:`, ma non per `&:hover` nelle `@utility`), campi a 14 px in `/viaggi`, `theme-color`,
  `viewport-fit=cover` (tutto al punto 9). Da provare su un telefono vero: sticky hover e zoom dei campi
  non si vedono in emulazione.

**fix-layout-shift**
- CLS misurato = 0 su Home, viaggio, archivio e Paese a 375 dopo caricamento + scorrimento, rete locale
  senza limiti. Il menu sticky si nasconde con `transform` (niente CLS). Da ripetere in produzione con
  Slow 4G e cache disattivata come chiede la skill.

**break-ui**
- Chip della durata che trabocca (quick win 2), link del footer spezzati (3), box «In breve» con dati
  in contraddizione (5), tabella a 4 colonne nell'articolo cenote stretta a 375 (`crops/cenote-375-1200.jpg`:
  si legge, ma «X'Keken e Samulá» va su tre righe; valutare schede impilate sotto 480 px), titolo
  dell'esperienza col bollino «Imperdibile» che stringe il titolo su tre righe (`crops/trip-messico-375-14000.jpg`).

**choreograph**
- Comparsa allo scorrimento solo in CSS con ritardo per elemento (`Reveal`, `--rivela-ritardo`), contenuto
  visibile senza JS, ferma con «riduci movimento» ✓. Nessuna sequenza blocca i clic. Niente da correggere.

**gestures**
- `LightboxFoto` fa lo swipe con `touchstart`/`touchend`: la foto non segue il dito e cambia solo al
  rilascio. Accettabile; per un tocco «nativo» la foto dovrebbe seguire il dito 1:1 e chiudersi anche
  con uno swipe verticale. Bassa priorità.
- Mappe: trascinamento solo da avvicinate, `touch-action` gestito (`MappaMondo.tsx:179`) ✓.

**Quiz (`/it/dove-vado`)**: a 1440 la pagina si apre già scorsa sulla domanda e l'H1 non si vede
(`dove-vado-1440-fold.jpg`). Probabile effetto del doppio montaggio di React in sviluppo
(`DoveVadoQuiz.tsx:205-211` salta solo il primo render): verificare sulla build.

**web-design-guidelines (Vercel)**: nessun `transition: all`, nessun zoom bloccato, nessun `outline-none`
senza sostituto (quelli presenti sono su `<main>` e sui titoli che ricevono il focus da script, corretto),
`tabular-nums` usato (32 punti), `text-balance/pretty` su 18 titoli. Da sistemare: `theme-color` assente;
`LightboxFoto.tsx:84` chiude con clic su un `div` (ok perché c'è Esc e il bottone, ma meglio `<button>`
a tutto schermo dietro la foto).

---

## 7. Cosa resta aperto dagli audit precedenti

Da `docs/ux/AUDIT.md` (5/11):

| Punto | Stato oggi |
|---|---|
| P0-1 «Viaggi» nel menu | **Chiuso**: Viaggi è la prima voce, menu in riga a 1440 |
| P0-2 filtri nell'URL | **Chiuso**: `TripFilters` usa `useSearchParams`; la Home linka `/viaggi?durata=…`, `?quando=…`, `?stile=…` |
| P0-3 filtro Paese | **Chiuso** in apparenza (select Paese separata da Area) |
| P0-4 hero senza testo 17 s | **Chiuso**: titolo, ricerca e link subito visibili |
| P0-5 stato vuoto | Non riverificato |
| P1 Home lunga | **Peggiorata su mobile**: 11.136 px a 375 (era 8.590); migliorata a desktop (9.044, era 11.183) |
| P1 due tassonomie di continenti | **Aperto** («NORD AMERICA» vs «Nord e Centro America») |
| P1 briciole senza livello geografico | **Chiuso** per viaggi e Paesi |
| P1 archivio senza ordinamento | **Chiuso** (select «Ordina»); a 375 resta lungo 28.723 px (era 39.781) |
| P1 mese come dato | **Chiuso** (filtro «Quando andare», mesi con conteggi in Home) |
| P2 budget | Aperto (pochi dati) |

Da `docs/ux/P2-accessibilita.md` (5/11):

| Punto | Stato oggi |
|---|---|
| Video in loop senza pausa (`HeaderMedia`) | **Aperto** |
| Numeri decorativi dei giorni al 20 % | Scelta voluta, invariato |
| Briciole e link in riga sotto 44 px | **Aperto** (vedi §6) |
| Menu mobile non modale | Non riverificato con screen reader |
| Passata axe su build di produzione | **Aperta** |

Da `docs/audit-2026-11-14.md`, punti di interfaccia:

| # | Punto | Stato oggi |
|---|---|---|
| 4 | Inglese nella Home italiana, «Error 404» | **Chiuso** (nessuna di quelle stringhe nell'HTML; 404 in italiano) |
| 5 | 404 vuota senza JS, titolo della Home | **Chiuso**: titolo «Pagina non trovata \| Make It Yours World», stato 404 |
| 8 | Nome del sito incoerente | **Chiuso**: «© 2026 Make It Yours World» e «\| Make It Yours World» |
| 9 | Stili non uniformi | **In parte**: H2 unificati con `titolo-sezione`, schede in tre famiglie documentate; **restano** le due testate (chiara divisa / testo su foto) e gli H2-occhiello del viaggio |
| 10 | Titoli troppo lunghi | **In parte**: l'H1 del viaggio include il sottotitolo dopo i due punti; a 375 «Messico island hopping» sta su due righe, ma l'H1 del Red Bull a 1440 occupa quattro righe da 6 rem |
| 11 | Viaggi nascosti nell'HTML | **Chiuso**: l'archivio linka tutti i 98 viaggi nell'HTML |

---

## 8. Domande per decidere

1. Il magenta dei titoli dei viaggi (colore per Paese) è voluto? Se sì, va scritto in `DESIGN.md`
   come seconda voce del sistema; se no, titoli neri con la sola testa nel colore del Paese.
2. Paese e destinazione devono seguire il viaggio (testata chiara + foto prima su mobile) o restare
   «cinema» con testo sulla foto? Oggi il sito ha due linguaggi.
3. Newsletter sì o no? Se no, almeno l'email e Instagram nel footer.
