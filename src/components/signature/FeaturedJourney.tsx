import Link from '@/components/ui/Link'
import Image from 'next/image'
import { ArrowRight, CalendarDays, Clock } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/Reveal'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { inEvidenza: 'Il viaggio in evidenza', tappe: 'Le tappe', leggi: "Leggi l'itinerario completo", altre: (n: number) => `e altre ${n}` },
  en: { inEvidenza: 'Featured trip', tappe: 'The stops', leggi: 'Read the full itinerary', altre: (n: number) => `and ${n} more` },
  es: { inEvidenza: 'El viaje destacado', tappe: 'Las paradas', leggi: 'Lee el itinerario completo', altre: (n: number) => `y ${n} más` },
} satisfies Record<Lingua, Record<string, string | ((n: number) => string)>>

/**
 * Il viaggio in evidenza della Home, in una schermata: la foto a tutta larghezza come fondo,
 * sopra titolo, apertura, le prime tappe e la CTA verso l'itinerario. Prima era un racconto in tre battute con lo scroll ancorato
 * (gsap, 270vh): ritmo e punto forte restano nella pagina del viaggio, qui non si ripetono.
 */
export function FeaturedJourney({
  lingua,
  titolo,
  href,
  apertura,
  tappe,
  durata,
  periodo,
  copertina,
}: {
  lingua: Lingua
  titolo: string
  href: string
  apertura: string
  /** Nomi delle tappe, già senza doppioni, nell'ordine del viaggio. */
  tappe: string[]
  durata?: string
  periodo?: string
  copertina?: { immagine: string; imageAlt: string }
}) {
  const t = T[lingua]
  const prime = tappe.slice(0, 4)
  const resto = tappe.length - prime.length

  return (
    <section aria-labelledby="evidenza-titolo" className="relative isolate flex min-h-[38rem] items-end overflow-hidden bg-ink text-cream lg:min-h-[85svh]">
      {copertina && (
        <Image
          src={copertina.immagine}
          alt={copertina.imageAlt}
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
      )}
      {/* velo: pieno in basso e a sinistra, dove sta il testo; la foto resta viva in alto a destra */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/20 lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/45 lg:to-transparent" />
      <Container largo>
        <Reveal>
          <div className="max-w-2xl py-14 sm:py-20">
            <p className="occhiello !text-sabbia">{t.inEvidenza}</p>
            <h2 id="evidenza-titolo" className="mt-3 font-display text-[clamp(2.25rem,1.4rem+3.4vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-balance text-cream">
              {titolo}
            </h2>
            {(durata || periodo) && (
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-cream/85">
                {durata && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={15} aria-hidden className="text-sabbia" />
                    {durata}
                  </span>
                )}
                {periodo && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={15} aria-hidden className="text-sabbia" />
                    {periodo}
                  </span>
                )}
              </p>
            )}
            <p className="mt-5 line-clamp-4 max-w-[52ch] text-base leading-relaxed text-cream/90 sm:text-lg">{apertura}</p>

            {prime.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/70">{t.tappe}</p>
                <ol className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                  {prime.map((nome, i) => (
                    <li key={nome} className="inline-flex max-w-full items-center gap-2 border border-cream/40 bg-ink/40 px-2.5 py-1 backdrop-blur-sm">
                      <span className="text-[11px] font-semibold tabular-nums text-sabbia">{String(i + 1).padStart(2, '0')}</span>
                      {nome}
                    </li>
                  ))}
                  {resto > 0 && <li className="text-xs text-cream/70">{t.altre(resto)}</li>}
                </ol>
              </div>
            )}

            <Link href={href} className="btn btn-primario mt-8">
              {t.leggi}
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
