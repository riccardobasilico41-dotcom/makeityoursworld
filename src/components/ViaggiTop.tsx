import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/Reveal'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import Link from '@/components/ui/Link'
import { EtichettaFoto } from '@/components/ui/EtichettaFoto'
import { getViaggioBySlug } from '@/lib/viaggi'
import { getTripMeta } from '@/lib/geo'
import { riduciPerScheda } from '@/lib/viaggio-scheda'
import type { Lingua } from '@/lib/i18n/config'

/** I nostri viaggi migliori, nell'ordine in cui compaiono nella fila. */
export const TOP = [
  'lofoten-estate-2025',
  'islanda-2023',
  'india-rajasthan-varanasi',
  'cina-classica',
  'giappone-itinerario',
  'messico-beach-life',
  'peru-due-settimane',
  'giava-bali-gili',
  'sumatra-mentawai',
  'costa-rica-itinerario',
  'sri-lanka-2023',
  'giordania-itinerario',
  'egitto-completo',
]

const T = {
  it: { eyebrow: 'I nostri viaggi top', titolo: 'Da qui si parte', sotto: 'I viaggi che rifarei domani: ognuno con l’itinerario giorno per giorno e la guida del Paese.', altri: 'Gli altri viaggi top', tutti: 'Tutti i viaggi' },
  en: { eyebrow: 'Our top trips', titolo: 'Start here', sotto: 'The trips I would do again tomorrow, each with a day-by-day itinerary and a guide to the country.', altri: 'The other top trips', tutti: 'All trips' },
  es: { eyebrow: 'Nuestros viajes top', titolo: 'Empieza por aquí', sotto: 'Los viajes que repetiría mañana, cada uno con el itinerario día a día y la guía del país.', altri: 'Los otros viajes top', tutti: 'Todos los viajes' },
} satisfies Record<Lingua, Record<string, string>>

/** L'elenco fatto partire da un punto diverso ogni giorno (la Home si rigenera ogni 24 ore). */
function ruotaDelGiorno<T>(lista: T[]): T[] {
  if (lista.length === 0) return lista
  const inizio = Math.floor(Date.now() / 86_400_000) % lista.length
  return [...lista.slice(inizio), ...lista.slice(0, inizio)]
}

/** Quanti viaggi grandi nella vetrina. */
const IN_VETRINA = 3

/**
 * Vetrina dei viaggi top in Home: tre viaggi grandi con foto verticale a tutta scheda (il primo
 * più largo su desktop), titolo e dati sopra la foto; sotto, gli altri viaggi top in una riga di
 * link. I tre cambiano ogni giorno (la Home si rigenera ogni 24 ore) scorrendo l'elenco TOP.
 */
export function ViaggiTop({ lingua }: { lingua: Lingua }) {
  const t = T[lingua]
  const schede = TOP.flatMap((slug) => {
    const v = getViaggioBySlug(slug, lingua)
    return v && getTripMeta(slug, lingua) ? [riduciPerScheda(v, lingua)] : []
  })
  const ruotate = ruotaDelGiorno(schede)
  const vetrina = ruotate.slice(0, IN_VETRINA)
  const altri = ruotate.slice(IN_VETRINA)
  // due viaggi nello stesso Paese («Indonesia», «Indonesia»): il chip usa la testa del titolo
  // («Giava, Bali e Gili», «Sumatra e Mentawai»), senza la durata e quello che segue i due punti
  const ripetuti = new Set(altri.map((v) => v.luogo).filter((l, i, a) => l && a.indexOf(l) !== i))
  const nomeChip = (v: (typeof altri)[number]) =>
    v.luogo && !ripetuti.has(v.luogo)
      ? v.luogo
      : v.titolo.split(':')[0].replace(/\s+(?:in|en)\s+(?:\d+|una?|due|tre|two|three|dos|tres|un)\b.*$/i, '').trim()

  return (
    <section aria-labelledby="top-titolo" className="border-t border-alpine/10 sezione">
      <Container largo>
        <Reveal>
          <SectionHeading id="top-titolo" eyebrow={t.eyebrow} title={t.titolo} laterale={<p className="max-w-sm text-sm leading-relaxed text-stone">{t.sotto}</p>} />
        </Reveal>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] lg:gap-8">
          {vetrina.map((v, i) => (
            <li key={v.slug} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <article className="scheda scheda-link group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-ink text-cream md:aspect-[3/4] lg:aspect-auto lg:h-[36rem]">
                {v.copertina && (
                  <div className="scheda-foto absolute inset-0">
                    <Image
                      src={v.copertina.immagine}
                      alt={v.copertina.imageAlt}
                      fill
                      sizes={i === 0 ? '(min-width: 1024px) 40vw, (min-width: 768px) 90vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw'}
                      className="object-cover"
                    />
                  </div>
                )}
                <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 via-45% to-transparent" />
                <div className="relative flex flex-col gap-3 p-6 sm:p-7">
                  <EtichettaFoto area={v.area}>{v.luogo}</EtichettaFoto>
                  <h3 className={`font-display font-extrabold leading-[0.98] tracking-[-0.03em] text-balance text-cream ${i === 0 ? 'text-2xl sm:text-[2rem]' : 'text-xl sm:text-2xl'}`}>
                    <Link href={`/viaggi/${v.slug}`} className="after:absolute after:inset-0 after:z-10">
                      {v.titolo}
                    </Link>
                  </h3>
                  {(v.durataBreve || v.periodoBreve) && (
                    <p className="flex flex-wrap items-center gap-x-3 text-sm text-cream/85">
                      {[v.durataBreve, v.periodoBreve].filter(Boolean).join(' · ')}
                      <ArrowRight size={16} aria-hidden className="text-sabbia transition-transform group-hover:translate-x-1" />
                    </p>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>

        {altri.length > 0 && (
          <nav aria-label={t.altri} className="mt-10 border-t border-ink/20 pt-5">
            <p className="occhiello">{t.altri}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {altri.map((v) => (
                <li key={v.slug}>
                  <Link href={`/viaggi/${v.slug}`} className="chip" title={v.titolo}>
                    {nomeChip(v)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/viaggi" className="chip border-ink bg-ink text-cream hover:bg-rosso hover:border-rosso">
                  {t.tutti}
                  <ArrowRight size={14} aria-hidden className="ml-1.5" />
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </Container>
    </section>
  )
}
