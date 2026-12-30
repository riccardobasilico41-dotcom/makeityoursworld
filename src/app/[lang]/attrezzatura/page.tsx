import type { Metadata } from 'next'
import Link from '@/components/ui/Link'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { HOME } from '@/lib/i18n/briciole'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/structured-data'
import { pageMetadata } from '@/lib/seo'
import { listeValigia } from '@/lib/i18n/contenuti'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    titolo: 'Cosa mettere in valigia: le liste per viaggio',
    desc: 'Liste pronte per la valigia: Islanda in tenda, inverno artico, snorkeling, Ande, rifugi alpini, settimana bianca, weekend in città e zaino ai tropici.',
    cosa: 'Cosa mettere in valigia',
    eyebrow: 'Liste per la valigia',
    lead: 'Una lista per ogni tipo di viaggio, costruita sui consigli pratici degli itinerari: le stesse cose che abbiamo usato davvero, divise per sezione e con il link per trovarle.',
    sezioniVoci: (s: number, v: number) => `${s} sezioni · ${v} voci`,
  },
  en: {
    titolo: 'What to Pack: Checklists by Trip',
    desc: 'Ready-made packing lists: Iceland by tent, Arctic winter, snorkeling, the Andes, Alpine huts, a ski week, a city weekend and a tropical backpack.',
    cosa: 'What to pack',
    eyebrow: 'Packing lists',
    lead: 'A list for every kind of trip, built from the practical tips in the itineraries: the same things we actually used, split by section and with a link to find them.',
    sezioniVoci: (s: number, v: number) => `${s} sections · ${v} items`,
  },
  es: {
    titolo: 'Qué meter en la maleta: listas por viaje',
    desc: 'Listas listas para la maleta: Islandia en tienda, invierno ártico, snorkel, los Andes, refugios alpinos, semana de esquí, fin de semana en la ciudad y mochila para los trópicos.',
    cosa: 'Qué meter en la maleta',
    eyebrow: 'Listas para la maleta',
    lead: 'Una lista para cada tipo de viaje, construida a partir de los consejos prácticos de los itinerarios: las mismas cosas que usamos de verdad, divididas por sección y con el enlace para encontrarlas.',
    sezioniVoci: (s: number, v: number) => `${s} secciones · ${v} artículos`,
  },
} satisfies Record<Lingua, Record<string, string | ((a: number, b: number) => string)>>

export async function generateMetadata(): Promise<Metadata> {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  return pageMetadata({ title: t.titolo, description: t.desc, path: '/attrezzatura', lingua })
}

export default async function AttrezzaturaIndexPage() {
  const lingua = await linguaCorrente()
  const t = T[lingua]
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { nome: HOME[lingua], percorso: '/' },
          { nome: t.cosa, percorso: '/attrezzatura' },
        ], lingua)}
      />
      <PageHeader
        crumbs={[{ label: HOME[lingua], href: '/' }, { label: t.cosa }]}
        eyebrow={t.eyebrow}
        title={t.cosa}
        lead={<p>{t.lead}</p>}
      />
      <section className="sezione">
        <Container>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {listeValigia(lingua).map((lista) => {
              const voci = lista.sezioni.reduce((n, s) => n + s.voci.length, 0)
              return (
                <li key={lista.slug} className="flex">
                  <Link href={`/attrezzatura/${lista.slug}`} className="scheda-lista group flex h-full w-full flex-col gap-3 p-5 sm:p-6">
                    <p className="occhiello">{t.sezioniVoci(lista.sezioni.length, voci)}</p>
                    <h2 className="titolo-scheda text-alpine">{lista.titolo}</h2>
                    <p className="line-clamp-3 text-sm leading-relaxed text-stone">{lista.sottotitolo}</p>
                    <CtaScheda className="mt-auto">{CTA.apri[lingua]}</CtaScheda>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
    </>
  )
}
