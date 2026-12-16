import Link from '@/components/ui/Link'
import Image from 'next/image'
import { MapPin, Clock, Sparkles } from 'lucide-react'
import type { Esperienza } from '@/lib/types'
import { PersonalVerdict } from './ui/PersonalVerdict'
import { plain } from '@/components/ui/Rich'
import { linguaCorrente } from '@/lib/i18n/server'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { SIZES } from '@/lib/schede'

/**
 * Scheda di un'esperienza. Senza foto c'è un segnaposto della stessa proporzione, così in griglia
 * tutte le schede partono dalla stessa altezza.
 */
export async function ExperienceCard({
  esperienza,
  paeseSlug,
  sizes = SIZES.griglia3,
}: {
  esperienza: Esperienza
  paeseSlug: string
  sizes?: string
}) {
  const lingua = await linguaCorrente()
  return (
    <Link href={`/esperienze/${paeseSlug}/${esperienza.slug}`} className="scheda-lista group flex h-full w-full flex-col overflow-hidden">
      {/* senza foto, su telefono (una colonna) basta una fascia: in griglia resta 4:3 per allineare le schede */}
      <div className={`scheda-foto shrink-0 ${esperienza.immagine ? 'aspect-[4/3]' : 'aspect-[5/1] bg-gradient-to-br from-alpine to-alpine-dark sm:aspect-[4/3]'}`}>
        {esperienza.immagine ? (
          <Image src={esperienza.immagine} alt={esperienza.imageAlt} fill sizes={sizes} className="object-cover" />
        ) : (
          <Sparkles size={104} strokeWidth={1} aria-hidden className="pointer-events-none absolute -right-3 -top-3 text-cream/10" />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="titolo-scheda text-alpine">{esperienza.nome}</h3>
          <PersonalVerdict giudizio={esperienza.giudizio} className="shrink-0" />
        </div>
        <p className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-stone">
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} aria-hidden className="text-rosso" /> {plain(esperienza.localita)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} aria-hidden className="text-rosso" /> {plain(esperienza.durata)}
          </span>
        </p>
        <p className="line-clamp-3 text-sm leading-relaxed text-stone">{plain(esperienza.percheFarla)}</p>
        <CtaScheda className="mt-auto">{CTA.scopri[lingua]}</CtaScheda>
      </div>
    </Link>
  )
}
