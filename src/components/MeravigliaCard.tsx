import Link from '@/components/ui/Link'
import Image from 'next/image'
import { Landmark, MapPin } from 'lucide-react'
import type { Meraviglia } from '@/lib/types'
import { linguaCorrente } from '@/lib/i18n/server'
import { EtichettaFoto } from '@/components/ui/EtichettaFoto'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { areaDelPaese } from '@/lib/viaggi-filtri'
import { SIZES } from '@/lib/schede'

/** Paese (slug di src/content/paesi) di ogni meraviglia, per il colore dell'etichetta. */
const PAESE: Record<string, string> = {
  'grande-muraglia-cinese': 'cina',
  petra: 'giordania',
  'cristo-redentore': 'brasile',
  'machu-picchu': 'peru',
  'chichen-itza': 'messico',
  colosseo: 'italia',
  'taj-mahal': 'india',
}

/**
 * Scheda di una meraviglia: etichetta col Paese nel colore della sua area, come le schede dei viaggi.
 * `subito`: la prima scheda in alto nella pagina (elemento LCP sul telefono) si carica senza lazy-loading.
 */
export async function MeravigliaCard({
  meraviglia,
  subito = false,
  sizes = SIZES.griglia3,
}: {
  meraviglia: Meraviglia
  subito?: boolean
  sizes?: string
}) {
  const lingua = await linguaCorrente()
  const paeseSlug = PAESE[meraviglia.slug]
  return (
    <Link href={`/meraviglie/${meraviglia.slug}`} className="scheda-lista group flex h-full w-full flex-col overflow-hidden">
      <div className={`scheda-foto flex aspect-[4/3] shrink-0 items-end p-5 sm:p-6 ${meraviglia.heroImage ? '' : 'bg-gradient-to-br from-alpine to-alpine-dark'}`}>
        {meraviglia.heroImage ? (
          <>
            <Image
              src={meraviglia.heroImage}
              alt={meraviglia.heroImageAlt}
              fill
              sizes={sizes}
              loading={subito ? 'eager' : undefined}
              fetchPriority={subito ? 'high' : undefined}
              className="object-cover"
            />
            <div className="velo-foto" />
          </>
        ) : (
          <Landmark size={104} strokeWidth={1} aria-hidden className="pointer-events-none absolute -right-3 -top-3 text-cream/10" />
        )}
        <EtichettaFoto area={paeseSlug ? areaDelPaese(paeseSlug) : null}>{meraviglia.paese}</EtichettaFoto>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="titolo-scheda text-alpine">{meraviglia.nome}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-stone">{meraviglia.descrizione}</p>
        {meraviglia.citta && (
          <p className="mt-auto flex items-center gap-1.5 border-t border-ink/10 pt-3 text-xs text-stone">
            <MapPin size={14} aria-hidden className="text-rosso" />
            {meraviglia.citta}
          </p>
        )}
        <CtaScheda className={meraviglia.citta ? '' : 'mt-auto'}>{CTA.guida[lingua]}</CtaScheda>
      </div>
    </Link>
  )
}
