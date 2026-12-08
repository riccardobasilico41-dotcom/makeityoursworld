import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/components/ui/Link'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd, raccoltaJsonLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/seo'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'
import { getAllConsigli } from '@/lib/consigli'
import { NOMI_TEMI, TEMI, areeDelConsiglio, paesiDelConsiglio, temaDel } from '@/lib/consigli-temi'
import { areaDelPaese } from '@/lib/viaggi-filtri'
import { getPaese } from '@/lib/geo'
import { AREE } from '@/lib/aree'
import type { Consiglio } from '@/content/consigli/tipi'

const T = {
  it: {
    home: 'Home',
    titolo: 'Consigli di viaggio',
    eyebrow: 'Le domande che mi fate',
    lead: 'Quando andare, quanto costa, come muoversi: le risposte alle domande che arrivano più spesso, da quello che ho visto nei viaggi.',
    descrizione: 'Consigli di viaggio pratici: quando andare, quanto costa, come muoversi. Le risposte alle domande più frequenti, dai viaggi fatti davvero.',
    perTema: 'Per tema',
    perArea: 'Per area o Paese',
    tutte: 'Tutte le aree',
    tuttiPaesi: 'Tutti i Paesi',
    filtro: (n: number, dove: string) => `${n} ${n === 1 ? 'consiglio' : 'consigli'}: ${dove}`,
    togli: 'Togli il filtro',
    nessuno: 'Nessun consiglio per questo filtro.',
  },
  en: {
    home: 'Home',
    titolo: 'Travel tips',
    eyebrow: 'The questions you ask me',
    lead: 'When to go, how much it costs, how to get around: answers to the questions I get most often, from what I saw on my trips.',
    descrizione: 'Practical travel tips: when to go, how much it costs, how to get around. Answers to the most common questions, from trips I actually took.',
    perTema: 'By topic',
    perArea: 'By region or country',
    tutte: 'All regions',
    tuttiPaesi: 'All countries',
    filtro: (n: number, dove: string) => `${n} ${n === 1 ? 'tip' : 'tips'}: ${dove}`,
    togli: 'Clear the filter',
    nessuno: 'No tips for this filter.',
  },
  es: {
    home: 'Inicio',
    titolo: 'Consejos de viaje',
    eyebrow: 'Las preguntas que me hacéis',
    lead: 'Cuándo ir, cuánto cuesta, cómo moverse: las respuestas a las preguntas que más me llegan, a partir de lo que vi en mis viajes.',
    descrizione: 'Consejos de viaje prácticos: cuándo ir, cuánto cuesta, cómo moverse. Respuestas a las preguntas más frecuentes, de viajes hechos de verdad.',
    perTema: 'Por tema',
    perArea: 'Por región o país',
    tutte: 'Todas las regiones',
    tuttiPaesi: 'Todos los países',
    filtro: (n: number, dove: string) => `${n} ${n === 1 ? 'consejo' : 'consejos'}: ${dove}`,
    togli: 'Quitar el filtro',
    nessuno: 'Ningún consejo para este filtro.',
  },
} satisfies Record<Lingua, Record<string, string | ((n: number, dove: string) => string)>>

/** Foto delle schede: 96 px nella riga compatta del telefono, poi come le griglie a tre colonne. */
const SIZES_SCHEDA = '(min-width: 1152px) 22rem, (min-width: 1024px) 31vw, (min-width: 640px) calc(50vw - 3rem), 96px'

const primo = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? ''

/** Paesi con almeno un consiglio, col nome nella lingua e la loro area, in ordine alfabetico. */
function paesiConConsigli(consigli: Consiglio[], lingua: Lingua) {
  const conteggi = new Map<string, number>()
  for (const c of consigli) for (const p of paesiDelConsiglio(c)) conteggi.set(p, (conteggi.get(p) ?? 0) + 1)
  return [...conteggi]
    .map(([slug, n]) => ({ slug, n, nome: getPaese(slug, lingua)?.nome ?? slug, area: areaDelPaese(slug) }))
    .sort((a, b) => a.nome.localeCompare(b.nome, lingua))
}

export async function generateMetadata(): Promise<Metadata> {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  return pageMetadata({ title: t.titolo, description: t.descrizione, path: '/consigli', lingua })
}

/*
 * Indice dei Consigli: sezioni per tema (salti in alto con semplici ancore) e filtro per area o Paese
 * (?area=asia, ?paese=giappone: link veri, funzionano anche senza JavaScript). Il filtro rende la
 * pagina dinamica, ma l'HTML arriva completo dal server; il canonical resta /consigli.
 * Sul telefono le schede sono righe compatte: prima la pagina era una griglia di 78 foto alta 38.000 px.
 */
export default async function ConsigliPage({ searchParams }: PageProps<'/[lang]/consigli'>) {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const consigli = getAllConsigli()
  const sp = await searchParams
  const paesi = paesiConConsigli(consigli, lingua)
  const paese = paesi.find((p) => p.slug === primo(sp.paese))
  const area = AREE.find((a) => a.slug === (paese?.area ?? primo(sp.area)))
  const filtrati = paese
    ? consigli.filter((c) => paesiDelConsiglio(c).includes(paese.slug))
    : area
      ? consigli.filter((c) => areeDelConsiglio(c).includes(area.slug))
      : consigli
  const perTema = TEMI.map((tema) => ({ tema, voci: filtrati.filter((c) => temaDel(c.slug) === tema) })).filter((g) => g.voci.length)
  const areeConConsigli = AREE.filter((a) => paesi.some((p) => p.area === a.slug))
  const dove = paese?.nome ?? area?.nome[lingua]
  const attivo = 'border-ink bg-ink text-cream'
  const primaFoto = perTema[0]?.voci[0]?.slug

  const chipPaese = (p: (typeof paesi)[number]) => (
    <li key={p.slug}>
      <Link
        href={`/consigli?paese=${p.slug}`}
        scroll={false}
        aria-current={paese?.slug === p.slug ? 'page' : undefined}
        className={`chip ${paese?.slug === p.slug ? attivo : ''}`}
      >
        {p.nome} ({p.n})
      </Link>
    </li>
  )

  return (
    <>
      <JsonLd
        data={[
          raccoltaJsonLd(
            {
              nome: t.titolo,
              descrizione: t.descrizione,
              percorso: '/consigli',
              elementi: consigli.map((c) => ({ nome: c.testi[lingua].titolo, percorso: `/consigli/${c.slug}` })),
            },
            lingua,
          ),
          breadcrumbJsonLd([{ nome: t.home, percorso: '/' }, { nome: t.titolo, percorso: '/consigli' }], lingua),
        ]}
      />
      <PageHeader crumbs={[{ label: t.home, href: '/' }, { label: t.titolo }]} eyebrow={t.eyebrow} title={t.titolo} lead={<p>{t.lead}</p>} />
      <section className="sezione">
        <Container>
          {/* Filtri: i temi sono ancore alle sezioni, aree e Paesi link con la query */}
          <div className="space-y-6 border-b border-ink/15 pb-8">
            <nav aria-label={t.perTema}>
              <p className="occhiello">{t.perTema}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {perTema.map((g) => (
                  <li key={g.tema}>
                    <a href={`#tema-${g.tema}`} className="chip">
                      {NOMI_TEMI[lingua][g.tema]} ({g.voci.length})
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t.perArea}>
              <p className="occhiello">{t.perArea}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                <li>
                  <Link href="/consigli" scroll={false} aria-current={!area ? 'page' : undefined} className={`chip ${!area ? attivo : ''}`}>
                    {t.tutte}
                  </Link>
                </li>
                {areeConConsigli.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/consigli?area=${a.slug}`}
                      scroll={false}
                      aria-current={area?.slug === a.slug && !paese ? 'page' : undefined}
                      className={`chip ${area?.slug === a.slug ? attivo : ''}`}
                    >
                      {a.nome[lingua]}
                    </Link>
                  </li>
                ))}
              </ul>
              {/* i Paesi dell'area scelta; senza area tutti, in un riquadro che si apre anche senza JavaScript */}
              {area ? (
                <ul className="mt-3 flex flex-wrap gap-2">{paesi.filter((p) => p.area === area.slug).map(chipPaese)}</ul>
              ) : (
                <details className="mt-3">
                  <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-ink underline decoration-rosso decoration-2 underline-offset-4">
                    {t.tuttiPaesi} ({paesi.length})
                  </summary>
                  <ul className="mt-3 flex flex-wrap gap-2">{paesi.map(chipPaese)}</ul>
                </details>
              )}
            </nav>
            {dove && (
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-ink">
                {t.filtro(filtrati.length, dove)}
                <Link href="/consigli" scroll={false} className="inline-flex min-h-11 items-center text-rosso underline-offset-4 hover:underline">
                  {t.togli}
                </Link>
              </p>
            )}
          </div>

          {!perTema.length && <p className="mt-10 text-stone">{t.nessuno}</p>}

          {perTema.map((g) => (
            <section key={g.tema} aria-labelledby={`tema-${g.tema}`} className="mt-12">
              <h2 id={`tema-${g.tema}`} className="titolo-sezione scroll-mt-24 border-b-2 border-ink pb-3 text-alpine">
                {NOMI_TEMI[lingua][g.tema]} <span className="font-sans text-lg font-normal tracking-normal text-stone">({g.voci.length})</span>
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {g.voci.map((c) => (
                  <li key={c.slug} className="flex">
                    {/* sul telefono una riga compatta (foto piccola a sinistra), da sm in su la scheda intera */}
                    <Link href={`/consigli/${c.slug}`} className="scheda-lista group flex h-full w-full flex-row overflow-hidden sm:flex-col">
                      <div className="scheda-foto relative aspect-square w-24 shrink-0 sm:aspect-[4/3] sm:w-full">
                        <Image src={c.immagine} alt={c.imageAlt[lingua]} fill sizes={SIZES_SCHEDA} className="object-cover" priority={c.slug === primaFoto} />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col justify-center gap-2 p-3 sm:justify-start sm:gap-3 sm:p-6">
                        <h3 className="titolo-scheda text-alpine max-sm:text-[1.05rem] max-sm:leading-tight">{c.testi[lingua].titolo}</h3>
                        <p className="hidden text-sm leading-relaxed text-stone sm:line-clamp-3">{c.testi[lingua].descrizione}</p>
                        <div className="mt-auto hidden sm:block">
                          <CtaScheda>{CTA.guida[lingua]}</CtaScheda>
                        </div>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </section>
    </>
  )
}
