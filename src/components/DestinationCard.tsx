import Link from '@/components/ui/Link'
import Image from 'next/image'
import { Waves, Trees, Landmark, Music, Tent, Compass, Clock } from 'lucide-react'
import type { Destinazione } from '@/lib/types'
import { coloreTipo } from '@/lib/colori-etichette'
import { plain } from '@/components/ui/Rich'
import { linguaCorrente } from '@/lib/i18n/server'
import { etichette } from '@/lib/i18n/etichette'
import { EtichettaFoto } from '@/components/ui/EtichettaFoto'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { SIZES } from '@/lib/schede'

const TIPOLOGIA_ICON: Record<string, typeof Waves> = {
  mare: Waves,
  natura: Trees,
  cultura: Landmark,
  nightlife: Music,
  campeggio: Tent,
}

const TIPOLOGIA_GRADIENT: Record<string, string> = {
  mare: 'from-[#1f5c56] to-[#0b2624]',
  natura: 'from-[#2f6b3f] to-[#123018]',
  cultura: 'from-[#124a6b] to-[#0a2c40]',
  nightlife: 'from-[#7a2e4e] to-[#33111e]',
  campeggio: 'from-[#5c4a2e] to-[#2b2013]',
}

/**
 * Scheda di una destinazione. L'etichetta sulla foto dice il tipo (mare, natura, cultura…), non il
 * Paese: le destinazioni compaiono sempre dentro la pagina del loro Paese o sotto il suo nome, quindi
 * il Paese sarebbe una ripetizione; il colore resta quello del tipo (`coloreTipo`).
 */
export async function DestinationCard({
  destinazione,
  paeseSlug,
  sizes = SIZES.griglia3,
}: {
  destinazione: Destinazione
  paeseSlug: string
  sizes?: string
}) {
  const lingua = await linguaCorrente()
  const tipoPrincipale = destinazione.tipologia[0] ?? 'mare'
  const Icon = TIPOLOGIA_ICON[tipoPrincipale] ?? Compass
  const gradient = TIPOLOGIA_GRADIENT[tipoPrincipale] ?? 'from-alpine to-alpine-dark'

  return (
    <Link href={`/destinazioni/${paeseSlug}/${destinazione.slug}`} className="scheda-lista group flex h-full w-full flex-col overflow-hidden">
      <div className={`scheda-foto flex aspect-[4/3] shrink-0 items-end p-5 sm:p-6 ${destinazione.immagine ? '' : `bg-gradient-to-br ${gradient}`}`}>
        {destinazione.immagine ? (
          <>
            <Image src={destinazione.immagine} alt={destinazione.imageAlt} fill sizes={sizes} className="object-cover" />
            <div className="velo-foto" />
          </>
        ) : (
          <Icon size={104} strokeWidth={1} aria-hidden className="pointer-events-none absolute -right-3 -top-3 text-cream/10" />
        )}
        <EtichettaFoto colore={coloreTipo(tipoPrincipale)}>{etichette(destinazione.tipologia, lingua).join(' · ')}</EtichettaFoto>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="titolo-scheda text-alpine">{destinazione.nome}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-stone">{plain(destinazione.introduzione)}</p>
        {destinazione.luoghi && destinazione.luoghi.length > 0 && (
          // i primi luoghi della mini guida, come assaggio di cosa c'è dentro
          <ul className="flex flex-wrap gap-1.5">
            {destinazione.luoghi.slice(0, 3).map((l) => (
              <li key={l.nome} className="bg-alpine/5 px-2 py-0.5 text-[11px] font-medium text-alpine">
                {l.nome}
              </li>
            ))}
          </ul>
        )}
        {destinazione.giorniConsigliati && (
          <p className="mt-auto flex items-center gap-1.5 border-t border-ink/10 pt-3 text-xs text-stone">
            <Clock size={14} aria-hidden className="text-rosso" />
            {destinazione.giorniConsigliati}
          </p>
        )}
        <CtaScheda className={destinazione.giorniConsigliati ? '' : 'mt-auto'}>{CTA.scopri[lingua]}</CtaScheda>
      </div>
    </Link>
  )
}
