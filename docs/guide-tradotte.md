# Guide PDF tradotte (inglese e spagnolo)

Brief per chi traduce una guida PDF e la genera. La prima guida tradotta, da usare come modello,
è `src/content/i18n/en/guide/lofoten-estate-2025.ts` (inglese, dicembre 2026).

## Come funziona

| Pezzo | Italiano (originale) | Inglese / spagnolo |
|---|---|---|
| Dati della guida | `src/content/guide/<slug>.ts` | `src/content/i18n/{en,es}/guide/<slug>.ts` |
| Registro dei dati | `src/content/guide/index.ts` (con i lotti) | `src/content/i18n/{en,es}/guide/index.ts` |
| Pagina di stampa | `/it/guide/<slug>/stampa` | `/guide/<slug>/stampa` (en, senza prefisso), `/es/guide/<slug>/stampa` |
| Etichette fisse della stampa | `src/app/[lang]/guide/[slug]/stampa/testi.ts` | stesso file, chiavi `en` ed `es` |
| PDF pubblicato | `public/guide-pdf/<slug>.pdf` | `public/guide-pdf/{en,es}/<slug>.pdf` |
| Registro dei PDF (slug → byte) | `src/content/guide-pdf.json` | `src/content/guide-pdf-{en,es}.json` |
| Canonical del PDF (`next.config.ts`) | `/it/viaggi/<slug>` | `/trips/<slug inglese>`, `/es/viajes/<slug spagnolo>` |

- `guidaPerLingua(slug, lingua)` (`src/content/guide/lingue.ts`) sceglie la traduzione se c'è,
  altrimenti l'italiano, come il resto dei contenuti i18n del sito.
- La pagina di stampa usa **dati ed etichette della stessa lingua**: se la traduzione non c'è,
  `/es/guide/<slug>/stampa` mostra la guida italiana con le etichette italiane (attributo
  `lang="it"` sul contenitore `.guida`). Nessun PDF a due lingue.
- I QR e gli indirizzi verso il sito (`paginaSito`, `pagineSito`, colophon) passano da
  `localizza()`: nei dati si scrive sempre il percorso canonico italiano (`/viaggi/lofoten-estate-2025`,
  `/esperienze/norvegia/spiaggia-di-bunes`) e la stampa lo traduce (`/trips/lofoten-summer-2025`…).
- Il pulsante «Scarica la guida» (`src/components/ScaricaGuida.tsx`, registri in `src/lib/guide-pdf.ts`)
  nelle pagine en/es offre il PDF della lingua se è nel registro, altrimenti l'italiano con la nota
  «(in Italian)» / «(en italiano)». Lo stesso vale per l'«In breve», la barra fissa su mobile, il fondo
  dell'itinerario e «Organizza il viaggio».
- Lo slug del file è sempre quello **italiano** del viaggio (`lofoten-estate-2025`), anche in en/es.

## Tradurre una guida

1. Copia `src/content/guide/<slug>.ts` in `src/content/i18n/<lingua>/guide/<slug>.ts`.
   - Tipi da `@/content/guide/types` (`import type { Guida, … } from '@/content/guide/types'`), stessi
     nomi esportati del file italiano.
   - Se il file italiano importa sezioni comuni da un'altra guida (es. `tromso.ts` usa le sezioni
     Norvegia di `lofoten-estate-2025.ts`), importale dalla traduzione corrispondente se esiste,
     altrimenti traducile nel file.
2. Traduci tutti i testi leggibili: titoli, intro, `cosaInPiu`, racconti, note, avvisi, `cosa`, orari,
   biglietti, `dormire`, `costiNoti`, etichette delle tappe (`giorno`: «Day 2», «Día 2»), legenda e
   note della mappa, «Prima di partire», emergenze, contatti, budget, valigia, frasario, `nonVerificato`,
   `consultate`, titoli delle fonti.
   - `paese` nella lingua («Norway», «Noruega»); `verificatoAl` nella forma della lingua
     («December 2026», «diciembre de 2026»): finisce in «Checked in …» / «Comprobado en …».
   - Frasario: il campo `it` di `FraseGuida` contiene la frase **nella lingua del lettore** (il nome è
     storico); `loc` e `scritto` restano. Le trascrizioni `loc` sono all'italiana («sci» = «sh», vocali
     italiane): spiegalo in `lingua.pronuncia`, come nella guida delle Lofoten.
3. **Non cambiare**: id, `slug`, `tripSlug`, URL, coordinate GPS, telefoni, prezzi e cifre, nomi di
   luoghi, locali, hotel, operatori, traghetti e strade, i valori di `stato` (`usato`, `ufficiale`,
   `non-provato`) e di `etichetta`. Il numero di voci di ogni elenco deve restare uguale all'originale.
4. Tono: la prima persona di Rick resta dove c'è in italiano («I», «my trip»; «yo», «mi viaje»), frasi
   semplici e concrete, niente aggiunte. Formato dei numeri della lingua (10.68 NOK in inglese, 10,68 NOK
   in spagnolo).
5. **Dati pensati per chi parte dall'Italia** (documenti CIE, Viaggiare Sicuri/Farnesina, ambasciata
   d'Italia, roaming «come in Italia», prese italiane, prefisso 0039): traducili fedelmente rendendo
   esplicito che riguardano i viaggiatori italiani («for Italian citizens»). Non inventare equivalenti
   per altre nazionalità: il titolo di sezione «Embassy of Italy» / «Embajada de Italia» lo dice già.
6. Registra la guida in `src/content/i18n/<lingua>/guide/index.ts`:
   `'<slug>': guidaNomeEsportato,`.
7. Controlla i tipi: `PATH=$HOME/.local/node/bin:$PATH npx tsc --noEmit -p .` (dopo `npx next typegen`).

Un'etichetta fissa nuova della pagina di stampa va aggiunta in `testi.ts` nelle tre lingue (il tipo
`TestiStampa` non compila se ne manca una).

## Generare il PDF

Serve il dev server acceso (la pagina di stampa esiste solo in sviluppo) e gli strumenti in
`~/.local/pdf-tools` (playwright-core e pdf-lib):

```sh
PATH=$HOME/.local/node/bin:$PATH npx next dev -p 3400
node tools/guida-pdf.cjs <slug> "<Nome per il file>" 3400 en   # oppure es
~/.local/pdf-tools/py/bin/python tools/comprimi-guide.py --lingua en   # comprime e aggiorna guide-pdf-en.json
node tools/controlla-guide-pdf.mjs
```

- Lo script apre `/guide/<slug>/stampa` (en) o `/es/guide/<slug>/stampa` (es), si ferma se la
  traduzione non c'è o se la pagina non è nella lingua chiesta, e scrive:
  - il PDF nella cartella «Make It Yours - Guide PDF» (SanDisk o Scrivania), col nome
    `Make It Yours - <Nome> (guide, EN).pdf` / `(guía, ES).pdf`;
  - la copia per il sito in `public/guide-pdf/<lingua>/<slug>.pdf`;
  - il peso in `src/content/guide-pdf-<lingua>.json`.
- Senza lingua (o con `it`) fa quello che faceva prima: `/it/guide/<slug>/stampa`,
  `public/guide-pdf/<slug>.pdf`, `src/content/guide-pdf.json`.
- Il canonical del PDF tradotto (`next.config.ts`) si aggiorna da solo dal registro: dopo un nuovo
  PDF riavvia il dev server per vederlo negli header.

## Controlli prima del commit

- Apri `/guide/<slug>/stampa` (o `/es/…`) e scorri: nessuna parola italiana nelle etichette, numeri
  e date nella forma della lingua, QR che puntano a `/trips/…` o `/es/viajes/…`.
- `node tools/controlla-guide-pdf.mjs` deve dire «OK».
- Nella pagina del viaggio in quella lingua il pulsante non mostra più «(in Italian)».
