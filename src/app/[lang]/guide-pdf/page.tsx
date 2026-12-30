import type { Metadata } from 'next'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/JsonLd'
import { GuidePdfArchivio } from '@/components/GuidePdfArchivio'
import { breadcrumbJsonLd, raccoltaJsonLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/seo'
import { HOME } from '@/lib/i18n/briciole'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'
import { guideDelArchivio } from '@/lib/guide-pdf-archivio'
import { opzioniPaesi } from '@/lib/viaggi-filtri'
import { AREE } from '@/lib/aree'

/*
 * Archivio delle guide PDF: /it/guide-pdf, /pdf-guides, /es/guias-pdf (segmento «guide-pdf» in
 * SEGMENTI di src/lib/i18n/config.ts). La Home promette le guide da scaricare: qui ci sono tutte,
 * filtrabili, con il peso del file e le lingue in cui esistono. I file restano in /public/guide-pdf.
 */

const T = {
  it: {
    titolo: 'Guide PDF di viaggio gratuite',
    breve: 'Guide PDF',
    eyebrow: 'Da scaricare e stampare',
    desc: (n: number) =>
      `${n} guide PDF di viaggio gratuite, una per itinerario: tappe giorno per giorno, mappe, hotel, costi e consigli pratici. Da scaricare, stampare o tenere sul telefono.`,
    lead: (n: number) =>
      `${n} guide in formato A5, una per ogni itinerario: le tappe giorno per giorno, la mappa, dove ho dormito, quanto ho speso e le informazioni pratiche. Gratis e senza registrazione, da stampare o da tenere sul telefono anche senza connessione.`,
    tutti: 'Oppure sfoglia tutti i viaggi',
  },
  en: {
    titolo: 'Free PDF travel guides',
    breve: 'PDF guides',
    eyebrow: 'To download and print',
    desc: (n: number) =>
      `${n} free PDF travel guides, one per itinerary: day-by-day stops, maps, hotels, costs and practical tips. Download, print or keep them on your phone.`,
    lead: (n: number) =>
      `${n} A5 guides, one for each itinerary: the day-by-day stops, the map, where I slept, what I spent and the practical information. Free and with no sign-up, to print or keep on your phone even offline.`,
    tutti: 'Or browse all trips',
  },
  es: {
    titolo: 'Guías de viaje en PDF gratis',
    breve: 'Guías en PDF',
    eyebrow: 'Para descargar e imprimir',
    desc: (n: number) =>
      `${n} guías de viaje en PDF gratis, una por itinerario: etapas día a día, mapas, hoteles, costes y consejos prácticos. Para descargar, imprimir o llevar en el móvil.`,
    lead: (n: number) =>
      `${n} guías en formato A5, una para cada itinerario: las etapas día a día, el mapa, dónde dormí, cuánto gasté y la información práctica. Gratis y sin registro, para imprimir o llevar en el móvil incluso sin conexión.`,
    tutti: 'O explora todos los viajes',
  },
} satisfies Record<Lingua, Record<string, string | ((n: number) => string)>>

export async function generateMetadata(): Promise<Metadata> {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const n = guideDelArchivio(lingua).length
  return pageMetadata({ title: t.titolo, description: t.desc(n), path: '/guide-pdf', lingua })
}

export default async function GuidePdfPage() {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const guide = guideDelArchivio(lingua)
  const conGuida = new Set(guide.flatMap((g) => g.paesi))
  const areeConGuida = new Set(guide.flatMap((g) => g.aree))

  return (
    <>
      <JsonLd
        data={[
          raccoltaJsonLd(
            {
              nome: t.titolo,
              descrizione: t.desc(guide.length),
              percorso: '/guide-pdf',
              // ogni voce porta al viaggio: il PDF è la sua versione da stampare
              elementi: guide.map((g) => ({ nome: g.titolo, percorso: `/viaggi/${g.slug}` })),
            },
            lingua,
          ),
          breadcrumbJsonLd([{ nome: HOME[lingua], percorso: '/' }, { nome: t.breve, percorso: '/guide-pdf' }], lingua),
        ]}
      />
      <PageHeader
        crumbs={[{ label: HOME[lingua], href: '/' }, { label: t.breve }]}
        eyebrow={t.eyebrow}
        title={t.titolo}
        lead={
          <>
            <p>{t.lead(guide.length)}</p>
            <p className="mt-3 text-base">
              <Link href="/viaggi" className="inline-flex min-h-11 items-center font-semibold underline decoration-rosso decoration-2 underline-offset-4">
                {t.tutti} →
              </Link>
            </p>
          </>
        }
      />
      <section className="sezione">
        <Container>
          <GuidePdfArchivio
            guide={guide}
            aree={AREE.filter((a) => areeConGuida.has(a.slug)).map((a) => ({ slug: a.slug, nome: a.nome[lingua] }))}
            paesi={opzioniPaesi(lingua).filter((p) => conGuida.has(p.slug))}
          />
        </Container>
      </section>
    </>
  )
}
