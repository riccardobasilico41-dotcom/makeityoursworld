import type { Metadata } from 'next'
import Image from 'next/image'
import { Compass, Landmark, Lightbulb, MapPin, Route, Search, Sparkles, type LucideIcon } from 'lucide-react'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { RicercaVuota } from '@/components/RicercaVuota'
import { HOME } from '@/lib/i18n/briciole'
import { linguaCorrente } from '@/lib/i18n/server'
import { localizza } from '@/lib/i18n/percorsi'
import type { Lingua } from '@/lib/i18n/config'
import { cerca, gruppi, preparaIndice, type IndicePreparato, type TipoVoce, type VoceIndice } from '@/lib/ricerca'
import { vociIndice } from '@/lib/ricerca-indice'

const T = {
  it: {
    titolo: 'Cerca nel sito',
    risultatiPer: (q: string) => `Risultati per «${q}»`,
    desc: 'Cerca fra viaggi, Paesi, destinazioni, consigli, esperienze e meraviglie.',
    eyebrow: 'Ricerca',
    etichetta: 'Cosa cerchi?',
    placeholder: 'Un Paese, una città, un viaggio, una domanda…',
    invia: 'Cerca',
    quanti: (n: number) => (n === 1 ? '1 risultato' : `${n} risultati`),
    salta: 'Vai a',
  },
  en: {
    titolo: 'Search the site',
    risultatiPer: (q: string) => `Results for “${q}”`,
    desc: 'Search trips, countries, destinations, travel tips, experiences and wonders.',
    eyebrow: 'Search',
    etichetta: 'What are you looking for?',
    placeholder: 'A country, a city, a trip, a question…',
    invia: 'Search',
    quanti: (n: number) => (n === 1 ? '1 result' : `${n} results`),
    salta: 'Jump to',
  },
  es: {
    titolo: 'Buscar en el sitio',
    risultatiPer: (q: string) => `Resultados para «${q}»`,
    desc: 'Busca entre viajes, países, destinos, consejos, experiencias y maravillas.',
    eyebrow: 'Búsqueda',
    etichetta: '¿Qué buscas?',
    placeholder: 'Un país, una ciudad, un viaje, una pregunta…',
    invia: 'Buscar',
    quanti: (n: number) => (n === 1 ? '1 resultado' : `${n} resultados`),
    salta: 'Ir a',
  },
} satisfies Record<Lingua, Record<string, string | ((x: never) => string)>>

const ICONE: Record<TipoVoce, LucideIcon> = {
  paese: Compass,
  destinazione: MapPin,
  viaggio: Route,
  consiglio: Lightbulb,
  esperienza: Sparkles,
  meraviglia: Landmark,
}

/** Risultati per gruppo nella pagina (nel pannello sono 8). */
const MAX_PAGINA = 40

// L'indice si prepara una volta per lingua e resta in memoria nel processo del server.
const indici: Partial<Record<Lingua, IndicePreparato>> = {}
const indiceDi = (l: Lingua) => (indici[l] ??= preparaIndice(vociIndice(l)))

const leggiQ = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : (v ?? '')).trim().slice(0, 80)

// Pagina dei risultati, condivisibile (/cerca?q=, /search?q=, /es/buscar?q=), fuori dagli indici.
export async function generateMetadata({ searchParams }: PageProps<'/[lang]/cerca'>): Promise<Metadata> {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const q = leggiQ((await searchParams).q)
  return {
    title: q ? t.risultatiPer(q) : t.titolo,
    description: t.desc,
    alternates: { canonical: localizza('/cerca', lingua) },
    robots: { index: false, follow: true },
  }
}

export default async function CercaPage({ searchParams }: PageProps<'/[lang]/cerca'>) {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const q = leggiQ((await searchParams).q)
  const risultati = q ? cerca(indiceDi(lingua), q, lingua, MAX_PAGINA) : new Map<TipoVoce, VoceIndice[]>()
  const elenco = gruppi(lingua).filter((g) => risultati.get(g.tipo)?.length)
  const totale = elenco.reduce((n, g) => n + (risultati.get(g.tipo)?.length ?? 0), 0)

  return (
    <>
      <PageHeader
        crumbs={[{ label: HOME[lingua], href: '/' }, { label: t.titolo }]}
        eyebrow={t.eyebrow}
        title={q ? t.risultatiPer(q) : t.titolo}
        lead={q ? <p>{totale ? t.quanti(totale) : t.desc}</p> : <p>{t.desc}</p>}
      />
      <Container className="sezione">
        {/* modulo GET: funziona anche senza JavaScript */}
        <form action={localizza('/cerca', lingua)} method="get" role="search" className="max-w-2xl">
          <label htmlFor="cerca-q" className="text-sm font-semibold text-ink">
            {t.etichetta}
          </label>
          <div className="mt-2 flex gap-3">
            <input
              id="cerca-q"
              name="q"
              type="search"
              defaultValue={q}
              maxLength={80}
              placeholder={t.placeholder}
              autoComplete="off"
              className="min-h-12 w-full min-w-0 flex-1 rounded-none border-2 border-ink bg-white px-3 text-base text-ink placeholder:text-stone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosso"
            />
            <button type="submit" className="btn btn-primario shrink-0">
              <Search size={18} aria-hidden="true" />
              {t.invia}
            </button>
          </div>
        </form>

        {!totale ? (
          <div className="mt-12">
            <RicercaVuota q={q} />
          </div>
        ) : (
          <>
            {elenco.length > 1 && (
              <nav aria-label={t.salta} className="mt-10 flex flex-wrap gap-2">
                {elenco.map((g) => (
                  <a key={g.tipo} href={`#gruppo-${g.tipo}`} className="chip">
                    {g.etichetta} ({risultati.get(g.tipo)!.length})
                  </a>
                ))}
              </nav>
            )}
            {elenco.map((g) => {
              const voci = risultati.get(g.tipo)!
              return (
                <section key={g.tipo} aria-labelledby={`gruppo-${g.tipo}`} className="mt-12 scroll-mt-24">
                  <h2 id={`gruppo-${g.tipo}`} className="titolo-sezione border-b-2 border-ink pb-3 text-alpine">
                    {g.etichetta} <span className="font-sans text-lg font-normal text-stone">({voci.length})</span>
                  </h2>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {voci.map((v) => {
                      const Icona = ICONE[v.tipo as TipoVoce]
                      return (
                        <li key={v.href} className="flex">
                          <Link href={v.href} className="scheda-lista group flex w-full items-center gap-4 p-3">
                            <span className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden bg-cream-dark text-stone">
                              {v.immagine ? (
                                <Image src={v.immagine} alt="" fill sizes="64px" className="object-cover" />
                              ) : (
                                <Icona size={22} aria-hidden="true" />
                              )}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-semibold text-ink group-hover:text-rosso">{v.nome}</span>
                              {v.dettaglio && <span className="mt-0.5 block text-sm text-stone">{v.dettaglio}</span>}
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              )
            })}
          </>
        )}
      </Container>
    </>
  )
}
