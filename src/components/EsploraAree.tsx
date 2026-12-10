import Image from 'next/image'
import Link from '@/components/ui/Link'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { AREE } from '@/lib/aree'
import { contaPaesi, getAllPaesi } from '@/lib/geo'
import { contaViaggiNellArea } from '@/lib/viaggi-filtri'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    eyebrow: 'Esplora per area',
    titolo: 'Da che parte del mondo?',
    paesi: (n: number) => `${n} ${n === 1 ? 'Paese' : 'Paesi'}`,
    viaggi: (n: number) => `${n} ${n === 1 ? 'viaggio' : 'viaggi'}`,
  },
  en: {
    eyebrow: 'Explore by region',
    titolo: 'Which part of the world?',
    paesi: (n: number) => `${n} ${n === 1 ? 'country' : 'countries'}`,
    viaggi: (n: number) => `${n} ${n === 1 ? 'trip' : 'trips'}`,
  },
  es: {
    eyebrow: 'Explora por región',
    titolo: '¿Hacia qué parte del mundo?',
    paesi: (n: number) => `${n} ${n === 1 ? 'país' : 'países'}`,
    viaggi: (n: number) => `${n} ${n === 1 ? 'viaje' : 'viajes'}`,
  },
} satisfies Record<Lingua, Record<string, string | ((n: number) => string)>>

/**
 * Porte d'ingresso della Home: le cinque aree di src/lib/aree.ts in riquadri compatti,
 * con il numero di Paesi (lo stesso della pagina /aree/<slug>) e di viaggi (lo stesso
 * del filtro ?area= dell'archivio). Ogni riquadro apre la pagina dell'area.
 */
export function EsploraAree({ lingua }: { lingua: Lingua }) {
  const t = T[lingua]
  const paesi = getAllPaesi(lingua)
  const aree = AREE.map((a) => ({
    area: a,
    nPaesi: contaPaesi(paesi.filter((p) => a.continenti.includes(p.continente))),
    nViaggi: contaViaggiNellArea(a.slug),
  }))

  return (
    <section aria-labelledby="aree-titolo" className="bg-ink text-cream sezione">
      <Container>
        <Reveal>
          <SectionHeading id="aree-titolo" eyebrow={t.eyebrow} title={t.titolo} scuro />
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-5">
          {aree.map(({ area, nPaesi, nViaggi }, i) => (
            // con cinque riquadri su due colonne l'ultimo prende la riga intera
            <li key={area.slug} className={`flex ${i === aree.length - 1 ? 'col-span-2 lg:col-span-1' : ''}`}>
              <Link
                href={`/aree/${area.slug}`}
                className="scheda scheda-link group flex h-full min-h-11 w-full flex-col overflow-hidden border-cream bg-white"
              >
                <div className="scheda-foto aspect-[16/9] w-full shrink-0 border-b-2 border-ink lg:aspect-[4/3]">
                  <Image
                    src={area.immagine}
                    alt={area.imageAlt[lingua]}
                    fill
                    sizes="(min-width: 1024px) 14rem, (min-width: 640px) 45vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-1 p-3.5 sm:p-4">
                  <h3 className="titolo-scheda flex items-start justify-between gap-2 text-alpine lg:text-lg">
                    {area.nome[lingua]}
                    <ArrowUpRight size={16} aria-hidden className="mt-0.5 shrink-0 text-rosso transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-stone">
                    {t.paesi(nPaesi)}
                    {nViaggi > 0 && <> · {t.viaggi(nViaggi)}</>}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
