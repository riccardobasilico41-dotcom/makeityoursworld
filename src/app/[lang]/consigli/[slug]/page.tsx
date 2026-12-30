import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Prose } from '@/components/Prose'
import { FirmaBreve } from '@/components/FirmaAutore'
import { TripCard } from '@/components/TripCard'
import { riduciPerScheda } from '@/lib/viaggio-scheda'
import { SIZES } from '@/lib/schede'
import { JsonLd } from '@/components/JsonLd'
import { autore, breadcrumbJsonLd, faqDaMarkdown, faqJsonLd } from '@/lib/structured-data'
import { dateContenuto } from '@/lib/date-contenuti'
import { pageMetadata, titoloSeoViaggio } from '@/lib/seo'
import { linguaCorrente } from '@/lib/i18n/server'
import { LOCALE, type Lingua } from '@/lib/i18n/config'
import { getViaggioBySlug } from '@/lib/viaggi'
import { getAllConsigli, getConsiglio } from '@/lib/consigli'
import { localizza } from '@/lib/i18n/percorsi'
import { siteConfig } from '@/lib/site-config'

const T = {
  it: { home: 'Home', consigli: 'Consigli di viaggio', aggiornato: 'Aggiornato il', viaggi: 'I viaggi da cui nasce questo articolo' },
  en: { home: 'Home', consigli: 'Travel tips', aggiornato: 'Updated on', viaggi: 'The trips behind this article' },
  es: { home: 'Inicio', consigli: 'Consejos de viaje', aggiornato: 'Actualizado el', viaggi: 'Los viajes de los que nace este artículo' },
} satisfies Record<Lingua, Record<string, string>>

// slug fuori dall'elenco: nessuna rotta, quindi la 404 vera di global-not-found.tsx (già nell'HTML)
export const dynamicParams = false

export function generateStaticParams() {
  return getAllConsigli().map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lingua = await linguaCorrente()
  const c = getConsiglio(slug)
  if (!c) return {}
  const testo = c.testi[lingua]
  return pageMetadata({
    title: testo.titoloSeo ?? titoloSeoViaggio(testo.titolo),
    description: testo.descrizione,
    path: `/consigli/${c.slug}`,
    type: 'article',
    lingua,
  })
}

export default async function ConsiglioPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params
  const lingua = await linguaCorrente()
  const c = getConsiglio(slug)
  if (!c) notFound()
  const t = T[lingua]
  const testo = c.testi[lingua]
  const data = new Date(`${c.aggiornato}T12:00:00Z`).toLocaleDateString(LOCALE[lingua].html, { day: 'numeric', month: 'long', year: 'numeric' })
  const viaggi = c.viaggi
    .map((s) => getViaggioBySlug(s, lingua))
    .filter((v): v is NonNullable<typeof v> => Boolean(v))
    .map((v) => riduciPerScheda(v, lingua))

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: testo.titolo,
            description: testo.descrizione,
            inLanguage: LOCALE[lingua].html,
            ...(dateContenuto('consigli', c.slug) ? { datePublished: dateContenuto('consigli', c.slug)!.pubblicato } : {}),
            dateModified: c.aggiornato,
            image: `${siteConfig.url}${c.immagine}`,
            mainEntityOfPage: `${siteConfig.url}${localizza(`/consigli/${c.slug}`, lingua)}`,
            url: `${siteConfig.url}${localizza(`/consigli/${c.slug}`, lingua)}`,
            isPartOf: { '@id': `${siteConfig.url}${localizza('/', lingua)}#blog` },
            author: autore(lingua),
            publisher: autore(lingua),
          },
          faqJsonLd(faqDaMarkdown(testo.corpo), lingua),
          breadcrumbJsonLd(
            [
              { nome: t.home, percorso: '/' },
              { nome: t.consigli, percorso: '/consigli' },
              { nome: testo.titolo, percorso: `/consigli/${c.slug}` },
            ],
            lingua,
          ),
        ].filter((d) => d !== null)}
      />
      <PageHeader
        crumbs={[{ label: t.home, href: '/' }, { label: t.consigli, href: '/consigli' }, { label: testo.titolo }]}
        eyebrow={t.consigli}
        title={testo.titolo}
        lead={
          <>
            <p>{testo.lead}</p>
            <FirmaBreve />
          </>
        }
        meta={<p className="text-sm text-stone">{t.aggiornato} {data}</p>}
        media={{ tipo: 'foto', src: c.immagine, alt: c.imageAlt[lingua] }}
        inAlto
      />
      <section className="sezione">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Prose>{testo.corpo}</Prose>
          </div>
          {viaggi.length > 0 && (
            <div className="mt-16">
              <h2 className="titolo-sezione text-ink">{t.viaggi}</h2>
              <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {viaggi.map((v) => (
                  <li key={v.slug} className="flex">
                    <TripCard viaggio={v} sizes={SIZES.griglia3} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
