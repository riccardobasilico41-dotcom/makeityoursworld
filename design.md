# Design — Make It Yours World

Il sistema che il sito usa davvero (dicembre 2026). Le regole stanno in `src/app/globals.css`
(token e utility) e in pochi componenti condivisi; questo file li descrive. Se un componente
nuovo ha bisogno di qualcosa che qui non c'è, si aggiunge qui e in `globals.css`, non a mano
nel componente.

Stile «Ghat», editoriale e grafico: **angoli vivi ovunque** (niente pillole, niente schede
arrotondate; tondi solo i pallini indicatori), **bordi neri**, **ombre rosse sfalsate e piene**
(nessuna sfumatura), un solo accento rosso.

## Colori

Token in `:root` di `globals.css`, esposti a Tailwind con `@theme inline` (`bg-cream`,
`text-rosso`…). I nomi storici restano, i valori sono questi:

| token | valore | uso |
|---|---|---|
| `cream` | `#F4EEE3` | fondo della pagina (panna) |
| `cream-dark` | `#E9E0CF` | fasce alternate (spesso a `/30`–`/50`) |
| `alpine` | `#1E1B18` | titoli, fondi scuri |
| `alpine-dark` | `#121110` | fondo delle foto mentre arrivano |
| `ink` | `#161412` | testo, bordi |
| `stone` | `#3B3833` | testo secondario |
| `rosso` / `rosso-dark` | `#B3261E` / `#8E1D17` | unico accento: occhielli, CTA, ombre, icone della riga meta |

`sabbia` (`#E3D3B8`): solo la seconda riga, in corsivo, del titolo dell'apertura della Home, sullo
scuro.

Colori di servizio, anche loro token (niente esadecimali nei componenti):
`carta` (apertura con le filigrane), `pergamena` (mappa disegnata delle meraviglie), `mappa`,
`mappa-riga`, `mappa-griglia` (mappe del mondo e del Paese), `mese-5` … `mese-2` con i loro
`-bordo` (calendari dei mesi; la scala completa è `COLORE_MESE` in `src/lib/colori-mesi.ts`).
Negli attributi SVG si passano come `style={{ stroke: 'var(--color-…)' }}`.

Etichette sulle foto: colori scuri per area in `src/lib/colori-etichette.ts` (contrasto ≥ 4,5:1
col testo crema). `coloreArea` per Paesi e viaggi, `coloreTipo` solo per il tipo di una
destinazione. `colorePaese` è il colore della prima parte dei titoli dei viaggi.

## Caratteri

Self-hosted in `src/app/fonts` con `next/font/local`.

- **Bricolage Grotesque** (500-800) per i titoli: `font-display`, peso 750, interlinea 0.98,
  tracking -0.03em, sempre in tondo (anche `italic` resta dritto).
- **Schibsted Grotesk** (400-700) per il testo: `font-sans`.
- **Courier Prime** (`font-typewriter`) solo per i dettagli «da diario».
- **Serif editoriale** (`--font-serif-editoriale`: Iowan Old Style, Palatino, Georgia; caratteri di
  sistema, nessun file da scaricare): **solo** nell'apertura della Home, per il titolo (`titolo-hero`,
  seconda riga `titolo-hero-corsivo` in corsivo e sabbia) e per i numeri della striscia sotto
  (`numero-editoriale`). È l'unica eccezione voluta ai titoli in Bricolage.

Due misure di titolo in tutto il sito:

- `titolo-sezione`: H2 di sezione, 28 → 40 px, peso 750. Si usa attraverso `SectionHeading`
  (`src/components/ui/SectionHeading.tsx`), con `eyebrow` facoltativo, `description` e `laterale`
  (testo o link a destra del titolo).
- `titolo-scheda`: titolo di ogni scheda o riquadro, 20 → 22 px, peso 650. **Sempre questo**,
  mai `font-display text-xl` scritto a mano.

`occhiello`: la riga rossa in maiuscoletto (12 px, semibold, tracking 0.2em) sopra un titolo o
dentro una scheda.

## Spaziatura e impaginazione

- `Container` (`src/components/ui/Container.tsx`): `max-w-6xl px-6 sm:px-8` (`largo` = 84rem).
  Mai riscritto a mano.
- `sezione`: spaziatura verticale delle sezioni (56 → 80 px). Niente `py-16` sparsi.
- Griglie di schede: `gap-5`, 1 → 2 (sm) → 3 (lg) colonne. Gli `li` sono `flex`, le schede
  `h-full`, così in una riga hanno tutte la stessa altezza.

## Bottoni

- `btn btn-primario`: rosso pieno, 48 px d'altezza, una sola azione principale per vista.
- `btn btn-secondario`: bordo nero 2 px, fondo dal contesto (`bg-white` o `bg-cream`),
  al passaggio si riempie di nero.
- `btn-icona`: quadrato 44 px con la sola icona (frecce dei binari, salva, chiudi, torna su, zoom
  della mappa); si spegne da solo quando è `disabled`.
- `chip`: filtri e salti rapidi, filo leggero, 44 px.
- Link testuali: rossi, semibold, freccia `ArrowRight` 15.

Pressione di tutti i bottoni: 1 px verso il basso, niente altro.

## Schede

Tre famiglie, tutte in `globals.css`:

- **`scheda` + `scheda-link`** («feature»): bordo nero 2 px e ombra rossa 6 px; al passaggio
  l'ombra si allunga a 9 px e la scheda sale di 2 px (solo se il movimento è consentito), alla
  pressione torna giù. Per ciò che è messo in evidenza: viaggi top della Home, aree, inviti
  all'azione, il primo risultato del quiz.
- **`scheda-lista`**: filo leggero su bianco, al passaggio diventa nero. Per tutti gli elenchi e
  le griglie (archivio viaggi, Paesi, destinazioni, esperienze, meraviglie, consigli, liste
  dell'attrezzatura, salvati).
- **`scheda-riquadro`**: bordo nero 2 px senza ombra e senza stato di passaggio. Solo per blocchi
  di contenuto **non cliccabili** (contatti consigliati, agenzie, proposte di collaborazione).

Anatomia comune di una scheda con foto:

1. **Foto** in un contenitore `scheda-foto` con proporzione fissa: `aspect-[4/3]` per le schede
   di elenco, `aspect-[16/10]` per i Paesi. Unica eccezione voluta: la variante `top` di
   `TripCard` (fila della Home) con altezze che cambiano un poco da scheda a scheda.
2. **Velo** `velo-foto` (uno solo, dal basso) e **etichetta** `EtichettaFoto`
   (`src/components/ui/EtichettaFoto.tsx`): Paese nel colore della sua area; per le destinazioni
   il tipo nel colore del tipo.
3. **Corpo** `p-5 sm:p-6`, `gap-3`: `titolo-scheda`, descrizione `line-clamp-3`, riga meta con
   icone rosse 14 px (`Clock` durata, `CalendarDays` periodo, `MapPin` luogo) sopra un filo.
4. **CTA** `CtaScheda` (`src/components/ui/CtaScheda.tsx`): testo rosso semibold e `ArrowRight` 15
   che scivola di 2 px. Le parole sono in `CTA` nello stesso file, uguali in tutte le schede:
   «Leggi l'itinerario» (viaggi), «Scopri» (destinazioni, esperienze), «Esplora il Paese»,
   «Leggi la guida» (meraviglie, consigli), «Apri la lista».

Senza foto, il riquadro tiene la stessa proporzione con un fondo scuro e un'icona decorativa
(`aria-hidden`): le schede in griglia restano allineate.

Componenti:

- `TripCard` (client): l'unica scheda di un viaggio, varianti `elenco`, `confronto` (archivio,
  «Questo mese») e `top` (Home, con tappe e link al Paese); `evidenza` per la scheda «feature»;
  `testo` per sostituire la descrizione (quiz). I dati li prepara `riduciPerScheda`
  (`src/lib/viaggio-scheda.ts`) sul server, Paese e area compresi.
- `PaeseCard`, `DestinationCard`, `MeravigliaCard`, `ExperienceCard`.
- `BinarioCard`: l'unica fila che scorre in orizzontale (frecce `btn-icona`, barra di avanzamento,
  scroll-snap).
- `sizes` delle foto: lo passa il contenitore, dai valori di `SIZES` in `src/lib/schede.ts`
  (`binario`, `griglia3`, `griglia2`, `singola`).

## Passaggio, focus, movimento

- **Hover sulle foto**: solo `scheda-foto`, zoom del 3 % in 500 ms, mai con «riduci movimento».
  Niente `hover:scale-105` né `active:scale-…` scritti a mano: la pressione delle schede la dà
  `scheda-link`.
- **Focus**: uno solo, il filo rosso globale `:focus-visible` (2 px, staccato 2 px; crema sui
  fondi scuri). Le schede non hanno anelli propri; `scheda-lista` e `scheda-link` reagiscono anche
  al focus di un link interno (`:has(a:focus-visible)`). Fanno eccezione i campi dei moduli, che
  tengono un anello perché il filo resterebbe sotto il bordo nero.
- Durate: micro 120 ms, short 220 ms, long 420 ms; easing `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`.
- Comparsa allo scorrimento solo in CSS (`Reveal`, `RevealItem`, `.rivela`): il contenuto è
  visibile anche senza JavaScript.

## Briciole

La prima briciola è `HOME[lingua]` (`src/lib/i18n/briciole.ts`: Home / Home / Inicio), sia
nell'intestazione sia nel JSON-LD `BreadcrumbList`.

## Pagine

- Apertura delle pagine interne: `PageHeader` (`src/components/ui/PageHeader.tsx`). La Home apre
  con `CinematicHero`: il video «Runaway» a tutta larghezza (90 % della finestra su schermi
  orizzontali; sul telefono 16:9 sotto la testata), titolo serif, una riga di testo, una sola
  ricerca (`HeroFinder`) e due link sobri (archivio e quiz); pausa discreta in basso a destra. Il
  poster è l'LCP; con «riduci movimento» resta fermo il poster. Subito sotto, `ScopertaHome`: la
  striscia con i numeri dell'archivio (letti dai dati: itinerari, Paesi raccontati, giornate, guide
  PDF; mai «Paesi visitati») e «Da dove cominciare» con durata, mese e interessi.
- **Testata** (`Testata.tsx`): sticky; scorrendo in giù si nasconde, risalendo torna compatta, solo
  con `transform` (niente CLS). Nella Home è fissa e trasparente sopra il video finché la pagina è
  in cima (`.testata-home[data-trasparente]` inverte i colori della sola barra).
- **Lingua**: la bandierina della lingua corrente (`Bandiera.tsx`, SVG 3:2 ad angoli vivi) apre un
  piccolo menu con le altre due (`SelettoreLingua.tsx`, `role="menu"`, frecce, Esc).
- L'apertura con le filigrane (`IntroFiligrane`) compare solo se la visita comincia dalla Home, per
  circa un secondo.
- **Ben**, la mascotte: `src/components/ben/` e `docs/BEN.md`.

---

### Storico

Il sistema nasce da `hallmark redesign` (Fraunces + Inter, blu alpino, bottoni a pillola) e passa
allo stile «Ghat» nell'ottobre 2026. La versione precedente di questo file, con le scelte di
allora (macrostrutture, nav N6, footer Ft1), è nella storia git.
