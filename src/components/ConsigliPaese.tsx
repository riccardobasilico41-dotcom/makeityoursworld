import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { NOMI_TEMI, consigliDelPaese, temaDel } from '@/lib/consigli-temi'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    titolo: (p: string) => `Consigli per ${p}`,
    desc: 'Le guide pratiche che parlano di questo Paese: quando andare, dove dormire e mangiare, come muoversi.',
    tutti: (n: number, p: string) => `Tutti i ${n} consigli: ${p}`,
  },
  en: {
    titolo: (p: string) => `Tips for ${p}`,
    desc: 'The practical guides about this country: when to go, where to stay and eat, how to get around.',
    tutti: (n: number, p: string) => `All ${n} tips: ${p}`,
  },
  es: {
    titolo: (p: string) => `Consejos para ${p}`,
    desc: 'Las guías prácticas sobre este país: cuándo ir, dónde dormir y comer, cómo moverse.',
    tutti: (n: number, p: string) => `Los ${n} consejos: ${p}`,
  },
} satisfies Record<Lingua, Record<string, unknown>>

const MAX = 6

/** Gli articoli dei Consigli che riguardano il Paese, in righe compatte; oltre sei, il link all'indice filtrato. */
export async function ConsigliPaese({ paeseSlug, nomePaese }: { paeseSlug: string; nomePaese: string }) {
  const consigli = consigliDelPaese(paeseSlug)
  if (!consigli.length) return null
  const lingua = await linguaCorrente()
  const t = T[lingua]
  return (
    <section id="consigli" className="scroll-mt-24 border-t border-alpine/10 sezione">
      <Container>
        <SectionHeading title={t.titolo(nomePaese)} description={t.desc} />
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {consigli.slice(0, MAX).map((c) => (
            <li key={c.slug} className="flex">
              <Link href={`/consigli/${c.slug}`} className="scheda-lista group flex w-full items-center gap-4 p-3">
                <span className="scheda-foto relative size-20 shrink-0">
                  <Image src={c.immagine} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="occhiello block text-[0.7rem]">{NOMI_TEMI[lingua][temaDel(c.slug)]}</span>
                  <span className="mt-1 block font-semibold leading-snug text-ink group-hover:text-rosso">{c.testi[lingua].titolo}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {consigli.length > MAX && (
          <p className="mt-6">
            <Link href={`/consigli?paese=${paeseSlug}`} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-rosso">
              {t.tutti(consigli.length, nomePaese)}
              <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </p>
        )}
      </Container>
    </section>
  )
}
