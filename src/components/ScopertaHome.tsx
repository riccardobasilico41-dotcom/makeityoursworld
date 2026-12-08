import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { contaPaesi, getAllPaesi } from '@/lib/geo'
import { getAllViaggi } from '@/lib/viaggi'
import { MESI_BREVI, NOMI_MESI } from '@/lib/viaggi-filtri-stato'
import { LOCALE, type Lingua } from '@/lib/i18n/config'
import guide from '@/content/guide-pdf.json'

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
    titolo: 'Da dove cominciare',
    descrizione: 'Parti dal tempo che hai, dal mese in cui puoi partire o da quello che ti piace fare.',
    quanto: 'Quanto tempo hai',
    durate: { weekend: 'Weekend', '4-7': '4-7 giorni', '8-14': '8-14 giorni', '15+': 'Più di 2 settimane' },
    quando: 'Quando parti',
    quandoMese: (m: string) => `Viaggi consigliati a ${m}`,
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
    titolo: 'Where to start',
    descrizione: 'Start from the time you have, the month you can leave or what you like doing.',
    quanto: 'How much time you have',
    durate: { weekend: 'Weekend', '4-7': '4–7 days', '8-14': '8–14 days', '15+': 'Over 2 weeks' },
    quando: 'When you leave',
    quandoMese: (m: string) => `Trips best done in ${m}`,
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
    titolo: 'Por dónde empezar',
    descrizione: 'Empieza por el tiempo que tienes, el mes en que puedes salir o lo que te gusta hacer.',
    quanto: 'Cuánto tiempo tienes',
    durate: { weekend: 'Fin de semana', '4-7': '4-7 días', '8-14': '8-14 días', '15+': 'Más de 2 semanas' },
    quando: 'Cuándo sales',
    quandoMese: (m: string) => `Viajes recomendados en ${m}`,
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
    quanto: string
    durate: Record<(typeof DURATE)[number], string>
    quando: string
    quandoMese: (m: string) => string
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
  const slug = new Set(viaggi.map((v) => v.slug))
  return {
    itinerari: viaggi.length,
    // Paesi con almeno un viaggio o una destinazione: è la copertura dell'archivio, non i Paesi visitati
    paesi: contaPaesi(getAllPaesi(lingua)),
    giornate: viaggi.reduce((n, v) => n + v.giorni.length, 0),
    guide: Object.keys(guide).filter((s) => slug.has(s)).length,
  }
}

const GRUPPO = 'border-t-2 border-ink pt-4'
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
  const voci = [
    { valore: n.itinerari, etichetta: t.itinerari },
    { valore: n.paesi, etichetta: t.paesi },
    { valore: n.giornate, etichetta: t.giornate },
    { valore: n.guide, etichetta: t.guide },
  ].filter((v) => v.valore > 0)

  return (
    <>
      <section aria-label={t.numeri} className="border-b-2 border-ink bg-cream">
        <Container largo>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {voci.map((v, i) => (
              <div key={v.etichetta} className={`flex flex-col-reverse gap-1.5 py-6 sm:py-8 ${CELLA[i]}`}>
                <dt className="text-sm leading-snug text-stone">{v.etichetta}</dt>
                <dd className="numero-editoriale text-ink">{fmt.format(v.valore)}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="scoperta-titolo" className="bg-cream sezione">
        <Container largo>
          <SectionHeading id="scoperta-titolo" title={t.titolo} description={t.descrizione} />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.35fr_1fr] lg:gap-8">
            <div className={GRUPPO}>
              <h3 className="occhiello">{t.quanto}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {DURATE.map((d) => (
                  <li key={d}>
                    <Link href={`/viaggi?durata=${encodeURIComponent(d)}`} className="chip">
                      {t.durate[d]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={GRUPPO}>
              <h3 className="occhiello">{t.quando}</h3>
              <ul className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {MESI.map((m) => (
                  <li key={m} className="flex">
                    <Link
                      href={`/viaggi?quando=${m}`}
                      aria-label={t.quandoMese(NOMI_MESI[lingua][m - 1])}
                      className="chip w-full justify-center"
                    >
                      {MESI_BREVI[lingua][m - 1]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={GRUPPO}>
              <h3 className="occhiello">{t.interessi}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {STILI.map((s) => (
                  <li key={s}>
                    <Link href={`/viaggi?stile=${encodeURIComponent(s)}`} className="chip">
                      {t.stili[s]}
                    </Link>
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
