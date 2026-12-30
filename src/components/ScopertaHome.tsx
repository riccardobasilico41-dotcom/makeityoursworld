import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { contaPaesi, getAllPaesi } from '@/lib/geo'
import { getAllViaggi } from '@/lib/viaggi'
import { MESI_BREVI, NOMI_MESI, fasciaDi, giorniDaDurata, stiliDaCategorie } from '@/lib/viaggi-filtri-stato'
import { mesiConsigliatiDelViaggio } from '@/lib/viaggi-filtri'
import { LOCALE, type Lingua } from '@/lib/i18n/config'
import { contaGuidePdf } from '@/lib/guide-pdf-archivio'

/** Valori del contratto URL di /viaggi (`durata`, `stile`): restano in italiano in tutte le lingue. */
const DURATE = ['weekend', '4-7', '8-14', '15+'] as const
const STILI = ['mare', 'gastronomia', 'montagna', 'trekking', 'archeologia'] as const
const MESI = Array.from({ length: 12 }, (_, i) => i + 1)

const T = {
  it: {
    numeri: 'L’archivio in numeri',
    itinerari: 'itinerari giorno per giorno',
    paesi: 'Paesi raccontati',
    giornate: 'giornate di viaggio raccontate',
    guide: 'guide PDF da scaricare',
    titolo: 'Trova il tuo viaggio',
    descrizione: 'Scegli una cosa sola: il tempo che hai, il mese in cui parti o quello che ti piace fare. Il numero dice quanti viaggi trovi.',
    viaggi: (n: number) => (n === 1 ? '1 viaggio' : `${n} viaggi`),
    quanto: 'Quanto tempo hai',
    durate: { weekend: 'Weekend', '4-7': '4-7 giorni', '8-14': '8-14 giorni', '15+': 'Più di 2 settimane' },
    quando: 'Quando parti',
    quandoMese: (m: string) => `Viaggi consigliati a ${m}`,
    notaMesi: 'Conta i viaggi che consigliamo in quel mese, non quando li abbiamo fatti.',
    interessi: 'Cosa ti piace',
    stili: { mare: 'Mare', gastronomia: 'Gastronomia', montagna: 'Montagna', trekking: 'Trekking', archeologia: 'Archeologia' },
    porte: 'Oppure sfoglia',
    tutti: 'Tutti i viaggi',
    destinazioni: 'Destinazioni',
    mappa: 'Mappa del mondo',
    meraviglie: 'Meraviglie',
  },
  en: {
    numeri: 'The archive in numbers',
    itinerari: 'day-by-day itineraries',
    paesi: 'countries covered',
    giornate: 'travel days written up',
    guide: 'PDF guides to download',
    titolo: 'Find your trip',
    descrizione: 'Pick just one thing: the time you have, the month you leave or what you enjoy. The number tells you how many trips match.',
    viaggi: (n: number) => (n === 1 ? '1 trip' : `${n} trips`),
    quanto: 'How much time you have',
    durate: { weekend: 'Weekend', '4-7': '4–7 days', '8-14': '8–14 days', '15+': 'Over 2 weeks' },
    quando: 'When you leave',
    quandoMese: (m: string) => `Trips best done in ${m}`,
    notaMesi: 'Counts the trips we recommend for that month, not when we did them.',
    interessi: 'What you enjoy',
    stili: { mare: 'Beach', gastronomia: 'Food', montagna: 'Mountains', trekking: 'Trekking', archeologia: 'Archaeology' },
    porte: 'Or browse',
    tutti: 'All trips',
    destinazioni: 'Destinations',
    mappa: 'World map',
    meraviglie: 'Wonders',
  },
  es: {
    numeri: 'El archivo en cifras',
    itinerari: 'itinerarios día a día',
    paesi: 'países en el archivo',
    giornate: 'días de viaje relatados',
    guide: 'guías PDF para descargar',
    titolo: 'Encuentra tu viaje',
    descrizione: 'Elige una sola cosa: el tiempo que tienes, el mes en que sales o lo que te gusta hacer. El número indica cuántos viajes hay.',
    viaggi: (n: number) => (n === 1 ? '1 viaje' : `${n} viajes`),
    quanto: 'Cuánto tiempo tienes',
    durate: { weekend: 'Fin de semana', '4-7': '4-7 días', '8-14': '8-14 días', '15+': 'Más de 2 semanas' },
    quando: 'Cuándo sales',
    quandoMese: (m: string) => `Viajes recomendados en ${m}`,
    notaMesi: 'Cuenta los viajes que recomendamos para ese mes, no cuándo los hicimos.',
    interessi: 'Qué te gusta',
    stili: { mare: 'Mar', gastronomia: 'Gastronomía', montagna: 'Montaña', trekking: 'Trekking', archeologia: 'Arqueología' },
    porte: 'O explora',
    tutti: 'Todos los viajes',
    destinazioni: 'Destinos',
    mappa: 'Mapa del mundo',
    meraviglie: 'Maravillas',
  },
} satisfies Record<
  Lingua,
  {
    numeri: string
    itinerari: string
    paesi: string
    giornate: string
    guide: string
    titolo: string
    descrizione: string
    viaggi: (n: number) => string
    quanto: string
    durate: Record<(typeof DURATE)[number], string>
    quando: string
    quandoMese: (m: string) => string
    notaMesi: string
    interessi: string
    stili: Record<(typeof STILI)[number], string>
    porte: string
    tutti: string
    destinazioni: string
    mappa: string
    meraviglie: string
  }
>

/** I numeri della striscia, letti dai dati del sito a ogni rigenerazione della Home. */
function numeri(lingua: Lingua) {
  const viaggi = getAllViaggi(lingua)
  return {
    itinerari: viaggi.length,
    // Paesi con almeno un viaggio o una destinazione: è la copertura dell'archivio, non i Paesi visitati
    paesi: contaPaesi(getAllPaesi(lingua)),
    giornate: viaggi.reduce((n, v) => n + v.giorni.length, 0),
    // stesso conteggio dell'archivio /guide-pdf, a cui porta la cella
    guide: contaGuidePdf(lingua),
  }
}

/** Quanti viaggi trova ogni scelta: stessi criteri dei filtri di /viaggi (dati italiani, uguali in ogni lingua). */
function conteggi() {
  const viaggi = getAllViaggi('it')
  const durate = Object.fromEntries(DURATE.map((d) => [d, 0])) as Record<(typeof DURATE)[number], number>
  const stili = Object.fromEntries(STILI.map((s) => [s, 0])) as Record<(typeof STILI)[number], number>
  const mesi = MESI.map(() => 0)
  for (const v of viaggi) {
    const f = fasciaDi(giorniDaDurata(v.durata))
    if (f) durate[f]++
    const st = stiliDaCategorie(v.categorie, v.tags)
    for (const s of STILI) if (st.includes(s)) stili[s]++
    for (const m of mesiConsigliatiDelViaggio(v.slug)) mesi[m - 1]++
  }
  return { durate, stili, mesi }
}

function Intestazione({ n, testo }: { n: number; testo: string }) {
  return (
    <h3 className="flex items-baseline gap-3">
      <span aria-hidden className="numero-editoriale !text-2xl text-rosso">{n}</span>
      <span className="titolo-scheda text-ink">{testo}</span>
    </h3>
  )
}

/** Una scelta del riquadro: nome a sinistra, quanti viaggi a destra. */
function Scelta({ href, nome, conta, titolo }: { href: string; nome: string; conta: number; titolo: string }) {
  return (
    <Link
      href={href}
      className="group flex min-h-12 w-full items-center justify-between gap-3 border border-ink/20 bg-white/60 px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
    >
      <span className="min-w-0 text-pretty">{nome}</span>
      <span className="shrink-0 text-xs font-medium tabular-nums text-stone group-hover:text-cream/75" title={titolo}>
        {conta}
      </span>
    </Link>
  )
}

const GRUPPO = 'scheda flex flex-col bg-cream p-5 sm:p-6'
/** Fili della striscia: 2 × 2 sul telefono, una riga da lg in su. */
const CELLA = [
  'pr-4 sm:pr-8',
  'border-l border-ink/20 pl-4 sm:pl-8',
  'border-t border-ink/20 pr-4 sm:pr-8 lg:border-t-0 lg:border-l lg:pl-8',
  'border-l border-t border-ink/20 pl-4 sm:pl-8 lg:border-t-0',
]

/**
 * Subito sotto l'apertura: la striscia con i numeri dell'archivio, poi «Da dove cominciare» con
 * i filtri che prima stavano nell'apertura (durata, mese consigliato, interessi: sono link
 * all'archivio filtrato, /viaggi?durata=…, ?quando=…, ?stile=…) e le quattro porte del sito.
 */
export function ScopertaHome({ lingua }: { lingua: Lingua }) {
  const t = T[lingua]
  const n = numeri(lingua)
  const fmt = new Intl.NumberFormat(LOCALE[lingua].html)
  const c = conteggi()
  const voci = [
    { valore: n.itinerari, etichetta: t.itinerari },
    { valore: n.paesi, etichetta: t.paesi },
    { valore: n.giornate, etichetta: t.giornate },
    { valore: n.guide, etichetta: t.guide, href: '/guide-pdf' },
  ].filter((v) => v.valore > 0)

  return (
    <>
      <section aria-label={t.numeri} className="border-b-2 border-ink bg-cream">
        <Container largo>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {voci.map((v, i) => (
              <div key={v.etichetta} className={`relative flex flex-col-reverse gap-1.5 py-6 sm:py-8 ${CELLA[i]}`}>
                <dt className="text-sm leading-snug text-stone">
                  {'href' in v && v.href ? (
                    // tutta la cella porta all'archivio delle guide (link esteso con ::after)
                    <Link
                      href={v.href}
                      className="group inline-flex items-center gap-1.5 font-semibold text-rosso underline decoration-rosso/40 underline-offset-4 after:absolute after:inset-0 hover:decoration-rosso"
                    >
                      {v.etichetta}
                      <ArrowRight size={14} aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ) : (
                    v.etichetta
                  )}
                </dt>
                <dd className="numero-editoriale text-ink">{fmt.format(v.valore)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="scoperta-titolo" className="bg-cream sezione">
        <Container largo>
          <SectionHeading id="scoperta-titolo" title={t.titolo} description={t.descrizione} />

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-8">
            <div className={GRUPPO}>
              <Intestazione n={1} testo={t.quanto} />
              <ul className="mt-5 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 lg:grid-cols-1">
                {DURATE.map((d) => (
                  <li key={d} className="flex">
                    <Scelta href={`/viaggi?durata=${encodeURIComponent(d)}`} nome={t.durate[d]} conta={c.durate[d]} titolo={t.viaggi(c.durate[d])} />
                  </li>
                ))}
              </ul>
            </div>

            <div className={GRUPPO}>
              <Intestazione n={2} testo={t.quando} />
              <ul className="mt-5 grid grid-cols-3 gap-2 min-[400px]:grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 xl:grid-cols-6">
                {MESI.map((m) => (
                  <li key={m} className="flex">
                    <Link
                      href={`/viaggi?quando=${m}`}
                      aria-label={`${t.quandoMese(NOMI_MESI[lingua][m - 1])}: ${t.viaggi(c.mesi[m - 1])}`}
                      className="group flex min-h-14 w-full flex-col items-center justify-center border border-ink/20 bg-white/60 py-1.5 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                    >
                      <span className="text-sm font-semibold">{MESI_BREVI[lingua][m - 1]}</span>
                      <span className="text-xs tabular-nums text-stone group-hover:text-cream/75">{c.mesi[m - 1]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-auto pt-5 text-sm leading-snug text-stone">{t.notaMesi}</p>
            </div>

            <div className={GRUPPO}>
              <Intestazione n={3} testo={t.interessi} />
              <ul className="mt-5 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 lg:grid-cols-1">
                {STILI.map((s) => (
                  <li key={s} className="flex">
                    <Scelta href={`/viaggi?stile=${encodeURIComponent(s)}`} nome={t.stili[s]} conta={c.stili[s]} titolo={t.viaggi(c.stili[s])} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* le quattro porte del sito: l'archivio, le destinazioni, la mappa (più giù in questa pagina), le meraviglie */}
          <nav aria-label={t.porte} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-ink/20 pt-4">
            <span className="text-sm text-stone">{t.porte}</span>
            {[
              { href: '/viaggi', nome: t.tutti },
              { href: '/destinazioni', nome: t.destinazioni },
              { href: '#mondo-titolo', nome: t.mappa },
              { href: '/meraviglie', nome: t.meraviglie },
            ].map((p) =>
              p.href.startsWith('#') ? (
                <a key={p.href} href={p.href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rosso hover:underline">
                  {p.nome}
                  <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <Link key={p.href} href={p.href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rosso hover:underline">
                  {p.nome}
                  <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              )
            )}
          </nav>
        </Container>
      </section>
    </>
  )
}
