import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/Reveal'
import { BinarioCard } from '@/components/BinarioCard'
import { TripCard } from '@/components/TripCard'
import { getViaggioBySlug } from '@/lib/viaggi'
import { getTripMeta } from '@/lib/geo'
import { riduciPerScheda } from '@/lib/viaggio-scheda'
import { SIZES } from '@/lib/schede'
import type { Lingua } from '@/lib/i18n/config'

/** I nostri viaggi migliori, nell'ordine in cui compaiono nella fila. */
export const TOP = [
  'lofoten-estate-2025',
  'islanda-2024',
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
  it: { eyebrow: 'I nostri viaggi top', titolo: 'Da qui si parte', sotto: 'I viaggi che rifarei domani: ognuno con l’itinerario giorno per giorno e la guida del Paese.', fila: 'I nostri viaggi top' },
  en: { eyebrow: 'Our top trips', titolo: 'Start here', sotto: 'The trips I would do again tomorrow, each with a day-by-day itinerary and a guide to the country.', fila: 'Our top trips' },
  es: { eyebrow: 'Nuestros viajes top', titolo: 'Empieza por aquí', sotto: 'Los viajes que repetiría mañana, cada uno con el itinerario día a día y la guía del país.', fila: 'Nuestros viajes top' },
} satisfies Record<Lingua, Record<string, string>>

/**
 * Fila dei viaggi top in home: card grandi con foto, Paese, tappe principali, durata e periodo,
 * che scorrono in orizzontale (frecce e barra di avanzamento).
 */
export function ViaggiTop({ lingua }: { lingua: Lingua }) {
  const t = T[lingua]
  const schede = TOP.flatMap((slug) => {
    const v = getViaggioBySlug(slug, lingua)
    return v && getTripMeta(slug, lingua) ? [riduciPerScheda(v, lingua, { tappe: true })] : []
  })

  return (
    <section className="border-t border-alpine/10 sezione">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={t.eyebrow} title={t.titolo} laterale={<p className="max-w-sm text-sm leading-relaxed text-stone">{t.sotto}</p>} />
        </Reveal>

        <Reveal className="mt-12">
          {/* l'ordine cambia a ogni visita (mescolato nel browser), il server manda quello di TOP */}
          <BinarioCard etichetta={t.fila} mescola>
            {schede.map((v, i) => (
              <TripCard key={v.slug} viaggio={v} variante="top" indice={i} sizes={SIZES.binario} />
            ))}
          </BinarioCard>
        </Reveal>
      </Container>
    </section>
  )
}
