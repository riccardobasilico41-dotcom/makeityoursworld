---
version: alpha
name: Make It Yours World — Taccuino
description: Diario di viaggio editoriale. Carta panna, inchiostro caldo, un solo rosso; titoli in un serif largo e morbido, testo in un sans pensato per leggere bene.
colors:
  primary: "#B3261E"
  primary-dark: "#8E1D17"
  ink: "#161412"
  alpine: "#1E1B18"
  alpine-dark: "#121110"
  stone: "#3B3833"
  cream: "#F4EEE3"
  cream-dark: "#E9E0CF"
  sabbia: "#E3D3B8"
  white: "#FFFFFF"
typography:
  hero:
    fontFamily: Young Serif
    fontSize: clamp(2.5rem, 1.35rem + 4.4vw, 6rem)
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  h1:
    fontFamily: Young Serif
    fontSize: clamp(2.4rem, 4.6vw, 4.5rem)
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  h1-long:
    fontFamily: Young Serif
    fontSize: clamp(1.8rem, 2.9vw, 2.75rem)
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  h2:
    fontFamily: Young Serif
    fontSize: clamp(1.75rem, 1.25rem + 1.5vw, 2.5rem)
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  h3:
    fontFamily: Young Serif
    fontSize: 1.375rem
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: 0em
  stat:
    fontFamily: Young Serif
    fontSize: clamp(2.25rem, 1.8rem + 1.6vw, 3.25rem)
    fontWeight: 400
    lineHeight: 1
    fontFeature: '"lnum", "tnum"'
  body-lg:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.625
  body-md:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.75rem
    fontWeight: 600
    lineHeight: 1rem
    letterSpacing: 0.2em
  nav:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 0.95rem
    fontWeight: 500
  brand:
    fontFamily: American Typewriter
    fontWeight: 700
rounded:
  none: 0px
  dot: 9999px
spacing:
  xs: 4px
  sm: 12px
  md: 24px
  lg: 32px
  section-mobile: 56px
  section-desktop: 80px
  container: 72rem
  container-wide: 84rem
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.cream}"
    typography: "{typography.nav}"
    rounded: "{rounded.none}"
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.cream}"
  button-secondary:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: 48px
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  eyebrow:
    textColor: "{colors.primary}"
    typography: "{typography.label}"
  page-header:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.h1}"
  page-header-lead:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.stone}"
    typography: "{typography.body-lg}"
  home-hero:
    backgroundColor: "{colors.alpine-dark}"
    textColor: "{colors.cream}"
    typography: "{typography.hero}"
  home-hero-second-line:
    backgroundColor: "{colors.alpine-dark}"
    textColor: "{colors.sabbia}"
  card-feature:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.h3}"
    rounded: "{rounded.none}"
  card-list:
    backgroundColor: "{colors.white}"
    textColor: "{colors.alpine}"
    rounded: "{rounded.none}"
  section-alt:
    backgroundColor: "{colors.cream-dark}"
    textColor: "{colors.ink}"
  footer:
    backgroundColor: "{colors.alpine}"
    textColor: "{colors.cream}"
---

# Design — Make It Yours World

Il sistema che il sito usa davvero (fine dicembre 2026). Le regole stanno in `src/app/globals.css`
(token e utility), in `src/app/caratteri.ts` (font) e in pochi componenti condivisi; questo file
li descrive. Se un componente nuovo ha bisogno di qualcosa che qui non c'è, si aggiunge qui e in
`globals.css`, non a mano nel componente.

## Overview

Stile «Taccuino»: un diario di viaggio stampato, non un'app. **Angoli vivi ovunque** (niente
pillole, niente schede arrotondate; tondi solo i pallini indicatori), **bordi neri**, **ombre
rosse sfalsate e piene** (nessuna sfumatura), un solo accento rosso su carta panna. I titoli
hanno la voce di un serif morbido e largo, il testo quella di un sans fatto per leggere bene
anche al sole e sul telefono. Lo scheletro grafico (bordi, ombre, schede) è quello dello stile
«Ghat» di ottobre 2026; cambiano i caratteri e l'apertura delle pagine.

## Colors

Token in `:root` di `globals.css` (OKLCH, qui l'equivalente esadecimale), esposti a Tailwind con
`@theme inline` (`bg-cream`, `text-rosso`…). I nomi storici restano.

- **Rosso `#B3261E`** (`rosso`, *primary*): l'unico accento. Occhielli, CTA, ombre delle schede,
  icone della riga meta, numeri. `rosso-dark` `#8E1D17` per il passaggio.
- **Inchiostro `#161412`** (`ink`): testo e bordi. **`alpine` `#1E1B18`**: titoli e fondi scuri;
  `alpine-dark` `#121110` dietro le foto mentre arrivano.
- **Pietra `#3B3833`** (`stone`): testo secondario (≥ 9:1 sul panna).
- **Panna `#F4EEE3`** (`cream`): fondo della pagina; `cream-dark` `#E9E0CF` per le fasce alternate
  (spesso a `/30`–`/50`).
- **Sabbia `#E3D3B8`**: solo la seconda riga del titolo dell'apertura della Home, sullo scuro.

Colori di servizio, anche loro token (niente esadecimali nei componenti): `carta`, `pergamena`,
`mappa`, `mappa-riga`, `mappa-griglia`, `mese-5` … `mese-2` con i loro `-bordo` (scala completa in
`src/lib/colori-mesi.ts`). Negli attributi SVG si passano come `style={{ stroke: 'var(--color-…)' }}`.
Etichette sulle foto: colori scuri per area in `src/lib/colori-etichette.ts` (≥ 4,5:1 col testo
crema). `colorePaese` colora la prima parte dei titoli dei viaggi: è l'unica seconda voce di
colore ammessa, e solo lì.

## Typography

Tre famiglie, non di più. Self-hosted in `src/app/fonts` con `next/font/local` (`caratteri.ts`),
file di Google Fonts divisi in `latin` (accenti italiani e spagnoli, ñ, ¿ ¡, €, virgolette) e
`latin-ext` (ł, ő, ș… dei nomi di luogo) con il loro `unicode-range`: il secondo si scarica solo
se la pagina lo usa. Nella pila CSS il file `latin-ext` viene prima, poi `latin` con il fallback
metrico (`--font-display`, `--font-sans` in `globals.css`).

- **Young Serif** (`font-display`): titoli, numeri grandi, nomi nei menu. **Ha solo il peso 400 e
  nessun corsivo.** `html { font-synthesis: none }` impedisce al browser di inventare grassetti e
  corsivi: un `font-bold` o un `italic` su un titolo non fa niente, e non va scritto.
- **Atkinson Hyperlegible Next** (`font-sans`, variabile 200-800 con corsivo vero): testo,
  interfaccia, etichette, dati, mappe. Pesi usati: 400 testo, 500 menu, 600 occhielli e link,
  700 grassetti nel testo.
- **Macchina da scrivere** (`font-typewriter`: American Typewriter su Apple, Courier Prime 700
  altrove): solo il marchio «make it yours.world» e i dettagli «da diario».

Scala dei titoli (rapporto ≥ 1,25 tra un gradino e l'altro, gerarchia fatta da corpo e
interlinea, mai dal grassetto):

| uso | classe | corpo | interlinea | tracking |
|---|---|---|---|---|
| apertura della Home | `titolo-hero` | 40 → 96 px | 1 | -0,015em |
| H1 delle pagine interne | `PageHeader` (`scalaTitolo`) | 38 → 72 px (corto), 32 → 54 px (medio), 29 → 44 px (lungo) | 1,05 | -0,01em |
| H2 di sezione | `titolo-sezione` (via `SectionHeading`) | 28 → 40 px | 1,08 | -0,01em |
| titolo di scheda o riquadro | `titolo-scheda` | 20 → 22 px | 1,2 | 0 |
| numeri della striscia | `numero-editoriale` | 36 → 52 px | 1 | -0,01em, cifre tabellari |

Young Serif è largo: niente tracking più stretto di -0,015em, nemmeno nei titoli enormi.
Testo: 16-18 px, interlinea 1,6, righe entro 65-75 caratteri (`max-w-[52ch]` per le introduzioni).
`occhiello`: 12 px, 600, maiuscolo, tracking 0,2em, rosso.

Le anteprime social (`src/lib/og.tsx`) usano gli stessi caratteri in TTF statico
(`src/lib/og-fonts`: Young Serif 400, Atkinson Hyperlegible Next 600, Courier Prime 700). La
pagina di stampa delle guide (`guide/[slug]/stampa/stile.ts`) legge le variabili di `caratteri.ts`.

## Layout

- `Container` (`src/components/ui/Container.tsx`): `max-w-6xl px-6 sm:px-8` (`largo` = 84rem).
  Mai riscritto a mano.
- `sezione`: spaziatura verticale delle sezioni (56 → 80 px). Niente `py-16` sparsi.
- Griglie di schede: `gap-5`, 1 → 2 (sm) → 3 (lg) colonne; `li` `flex`, schede `h-full`.

### Apertura delle pagine: uno schema solo

Tutte le pagine interne (viaggi, Paesi, destinazioni, esperienze, aree, Amazzonia, consigli,
archivi, ricerca, Red Bull, 404) aprono con `PageHeader` (`src/components/ui/PageHeader.tsx`), in
chiaro, sempre nello stesso ordine e con le stesse distanze:

1. briciole (12 px, pietra; la prima è `HOME[lingua]` di `src/lib/i18n/briciole.ts`);
2. `occhiello` rosso (+ `badge` facoltativo) → 12 px →
3. H1 in Young Serif, corpo secondo la lunghezza (`titleNote`: seconda riga in sans dentro l'H1) → 24 px →
4. introduzione `lead` (18 px, pietra, 52ch) → 32 px →
5. `riquadro` facoltativo («In breve» dei viaggi), `meta` sopra un filo, `actions`.

Con una foto o un video (`media`) la testata si divide 7/5: testo a sinistra, che parte dal
margine del `Container` come il contenuto sotto, foto a destra senza velo e senza testo sopra; sotto
`lg` la foto apre la pagina. Senza media è una testata tipografica a colonna unica. Varianti:
`compatto` (alta quanto il testo), `inAlto` (testo sotto le briciole invece che in basso: articoli
dei Consigli), `timbro` (sull'angolo della foto dei viaggi). Chiusa sempre da `border-b-2`.
**Non esiste più la testata con il testo sulla foto** (`pieno`/`grande`, tolte a dicembre 2026).

L'unica apertura «cinema» è la Home: `CinematicHero`, video «Runaway» a tutta larghezza (90 % della
finestra su schermi orizzontali; sul telefono 16:9 sotto la testata), `titolo-hero` su due righe
(la seconda in sabbia, dritta), una riga di testo, `HeroFinder`, pausa in basso a destra. Il poster
è l'LCP; con «riduci movimento» resta fermo. Sotto, `ScopertaHome` con i numeri letti dai dati.

### Navigazione

`Header` → `Testata` (sticky; scorrendo in giù si nasconde, risalendo torna, solo `transform`; nella
Home trasparente sopra il video finché la pagina è in cima). Menu (`NavPrincipale`), stesse voci e
stesso ordine su desktop e telefono:

**Viaggi · Destinazioni ▾ · Quando andare · Guide PDF · Dove vado? · Chi sono**

- Destinazioni apre il pannello aree → Paesi; in fondo «Tutto su …», «Le sette meraviglie»,
  «Destinazioni».
- Quando andare porta alla sezione del tema in `/consigli#tema-quando`; Guide PDF a `/guide-pdf`
  (`/pdf-guides`, `/es/guias-pdf`); Dove vado? al quiz.
- Sul telefono: Viaggi e Destinazioni come due bottoni grandi, poi le altre quattro voci, poi aree
  e meraviglie a fisarmonica, Consigli, «Cerca nel sito», lingua.
- Lingua: bandierina (`Bandiera.tsx`, SVG 3:2) con menu delle altre due (`SelettoreLingua.tsx`).

## Elevation & Depth

Nessuna ombra sfumata. Profondità solo con **ombre rosse piene sfalsate** (6 px, 9 px al passaggio)
sulle schede «feature» e ombre nere piene (6 px) sui pannelli del menu. Niente vetro, niente
`backdrop-blur`, niente gradienti decorativi; il velo scuro si usa solo dove c'è testo su foto
(schede con etichetta, apertura della Home).

## Shapes

Angoli vivi (`rounded-none`) su tutto: bottoni, schede, campi, pannelli, bandiere. Tondi solo i
pallini indicatori e l'avatar della firma. Bordi: 2 px neri per ciò che conta, 1 px `ink/15` per i
fili di separazione.

## Components

- **Bottoni**: `btn btn-primario` (rosso pieno, 48 px, una sola azione principale per vista),
  `btn btn-secondario` (bordo nero 2 px, si riempie di nero), `btn-icona` (44 px), `chip` (filtri,
  44 px). Link testuali rossi, 600, `ArrowRight` 15. Pressione: 1 px in giù, niente altro.
- **Schede**: `scheda` + `scheda-link` («feature»: bordo nero 2 px, ombra rossa 6 → 9 px, sale di
  2 px); `scheda-lista` (filo leggero su bianco, diventa nero al passaggio: tutti gli elenchi);
  `scheda-riquadro` (bordo nero, nessuno stato: blocchi non cliccabili).
- **Anatomia di una scheda con foto**: `scheda-foto` con proporzione fissa (`4/3` elenchi, `16/10`
  Paesi) → `velo-foto` + `EtichettaFoto` → corpo `p-5 sm:p-6 gap-3` con `titolo-scheda`,
  descrizione `line-clamp-3`, riga meta con icone rosse 14 px → `CtaScheda` (parole in `CTA`).
- Componenti: `TripCard` (`elenco`, `confronto`, `top`; `evidenza`), `PaeseCard`,
  `DestinationCard`, `MeravigliaCard`, `ExperienceCard`, `BinarioCard`. `sizes` da `SIZES` in
  `src/lib/schede.ts`.
- **Ben**, la mascotte: `src/components/ben/` e `docs/BEN.md`.

### Movimento e focus

- Durate: micro 120 ms, short 220 ms, long 420 ms; easing `--ease-out` `cubic-bezier(0.16, 1, 0.3, 1)`.
  Si animano solo `transform` e `opacity`, mai proprietà di layout.
- Foto: solo `scheda-foto` zooma al passaggio (500 ms), mai con «riduci movimento».
- Comparsa allo scorrimento solo in CSS (`Reveal`, `RevealItem`, `.rivela`): contenuto visibile
  anche senza JavaScript, fermo con «riduci movimento». Niente rimbalzi né elastici.
- Focus: uno solo, il filo rosso globale `:focus-visible` (2 px, staccato 2 px; crema sullo scuro).

## Do's and Don'ts

- **Do** usare `titolo-sezione` / `titolo-scheda` / `PageHeader` per ogni titolo; **don't**
  scrivere `font-display text-xl font-bold` a mano.
- **Do** lasciare i titoli a peso 400 e in tondo; **don't** mettere `font-bold`, `font-extrabold`,
  `italic` o tracking stretto (`tracking-[-0.03em]`) su `font-display`.
- **Do** aprire ogni pagina interna con `PageHeader`; **don't** rifare una testata con il testo
  sopra la foto (resta solo la Home).
- **Do** tenere tre famiglie (Young Serif, Atkinson, macchina da scrivere); **don't** aggiungerne
  una quarta, nemmeno di sistema.
- **Do** passare ogni colore da un token; **don't** esadecimali nei componenti (le bandiere sì).
- **Do** angoli vivi e ombre piene; **don't** pillole, `rounded-xl`, vetro, gradienti nel testo,
  bordi colorati su un solo lato delle schede.
- **Do** un solo bottone rosso pieno per vista; **don't** due CTA primarie affiancate.

---

### Storico

`hallmark redesign` (Fraunces + Inter, blu alpino, pillole) → stile «Ghat» (ottobre 2026,
Bricolage Grotesque + Schibsted Grotesk, serif di sistema nell'apertura) → «Taccuino» (dicembre
2026: Young Serif + Atkinson Hyperlegible Next, un solo schema di testata, menu con Quando andare,
Guide PDF e quiz). Le versioni precedenti di questo file sono nella storia git.
