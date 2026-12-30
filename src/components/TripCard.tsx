'use client'

import Link from '@/components/ui/Link'
import Image from 'next/image'
import { ViewTransition, type ReactNode } from 'react'
import { CalendarDays, Clock, Compass, Landmark, MapPin, Mountain, Sun, TreePalm, Waves, type LucideProps } from 'lucide-react'
import type { Viaggio } from '@/lib/viaggi'
import { getContinente } from '@/lib/utils'
import { EtichettaFoto } from '@/components/ui/EtichettaFoto'
import { CTA, CtaScheda } from '@/components/ui/CtaScheda'
import { SIZES } from '@/lib/schede'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { etichetta } from '@/lib/i18n/etichette'
import type { Lingua } from '@/lib/i18n/config'
import { stagioneBreve } from '@/lib/viaggi-filtri-stato'

const T = {
  it: { durata: 'Durata', quando: 'Quando andare', budget: 'Budget', tipo: 'Tipo', combinato: 'Più viaggi in uno', paese: 'Il Paese' },
  en: { durata: 'Length', quando: 'Best time', budget: 'Budget', tipo: 'Type', combinato: 'Several trips in one', paese: 'The country' },
  es: { durata: 'Duración', quando: 'Cuándo ir', budget: 'Presupuesto', tipo: 'Tipo', combinato: 'Varios viajes en uno', paese: 'El país' },
} satisfies Record<Lingua, Record<string, string>>

/** Fondo del riquadro quando il viaggio non ha una copertina, per continente. */
const GRADIENTS: Record<string, string> = {
  Europa: 'from-[#2c4a6b] to-[#0f2439]',
  Africa: 'from-[#b5652b] to-[#5e2f11]',
  'Nord America': 'from-[#1f5c56] to-[#0b2624]',
  'America Centrale': 'from-[#2f6b3f] to-[#123018]',
  'Sud America': 'from-[#7a2e4e] to-[#2e0f1c]',
  'Medio Oriente': 'from-[#a8672f] to-[#4a2a10]',
  Asia: 'from-[#7a2e4e] to-[#33111e]',
  Oceania: 'from-[#16506b] to-[#08222e]',
}

const ICONS: Record<string, typeof Compass> = {
  Europa: Landmark,
  Africa: Sun,
  'Nord America': Mountain,
  'America Centrale': TreePalm,
  'Sud America': Mountain,
  'Medio Oriente': Waves,
  Asia: Mountain,
  Oceania: Waves,
}

/** Icona del riquadro senza foto: un componente lucide per continente. */
function IconaContinente({ continente, ...props }: { continente: string } & LucideProps) {
  const Icona = ICONS[continente] ?? Compass
  return <Icona {...props} />
}

/** Solo i campi che servono alla scheda: li prepara `riduciPerScheda` (src/lib/viaggio-scheda.ts) sul server. */
export type ViaggioScheda = Pick<
  Viaggio,
  'slug' | 'titolo' | 'descrizione' | 'categorie' | 'tags' | 'durata' | 'durataBreve' | 'periodoBreve'
> & {
  /** Copertina nella lingua della pagina (foto + testo alternativo), se il viaggio ne ha una. */
  copertina?: { immagine: string; imageAlt: string }
  /** Paesi del viaggio già tradotti («Guatemala · Belize · Panama»): l'etichetta sulla foto. */
  luogo?: string
  /** Paese principale (slug) e la sua area, per il colore dell'etichetta e il link al Paese. */
  paeseSlug?: string
  area?: string | null
  /** Tappe principali (variante «top»). */
  tappe?: string[]
  /** Campi della card «da confronto» dell'archivio: tutti facoltativi, se mancano la riga non c'è. */
  mesiConsigliati?: number[]
  budget?: string
  stili?: string[]
  provenienza?: 'journey' | 'combined'
}

/**
 * L'unica scheda di un viaggio, in tre varianti:
 * - `elenco` (predefinita): foto 4/3, Paese, titolo, descrizione, durata e periodo;
 * - `confronto`: la card dell'archivio /viaggi e di «Questo mese», con le stesse righe in ogni card
 *   (durata, quando andare, budget se c'è, tipo); ogni riga compare solo se il dato esiste;
 * - `top`: la fila «Da qui si parte» della Home, in evidenza, con foto alte, tappe e link al Paese.
 * `evidenza` usa la scheda «feature» (bordo nero e ombra) anche fuori dalla Home (primo risultato del quiz).
 * `testo` sostituisce la descrizione (il «perché» del quiz). `subito`: prima scheda della pagina
 * (elemento LCP sul telefono), senza lazy-loading. `sizes` lo decide il contenitore (src/lib/schede.ts).
 *
 * Tutta la scheda porta all'itinerario (il link del titolo si allarga con `after:`); il link al
 * Paese della variante `top` resta cliccabile sopra.
 */
export function TripCard({
  viaggio,
  variante = 'elenco',
  evidenza = variante === 'top',
  subito = false,
  sizes = SIZES.griglia3,
  testo,
  transizione = false,
}: {
  viaggio: ViaggioScheda
  variante?: 'elenco' | 'confronto' | 'top'
  evidenza?: boolean
  subito?: boolean
  sizes?: string
  testo?: ReactNode
  indice?: number
  /**
   * La foto diventa quella dell'apertura del viaggio quando si apre la scheda (PageHeader, stesso
   * nome `foto-viaggio-<slug>`). Solo dove il viaggio compare una volta (l'archivio /viaggi).
   */
  transizione?: boolean
}) {
  const lingua = useLingua()
  const t = T[lingua]
  const continente = getContinente(viaggio.categorie)
  const copertina = viaggio.copertina
  const confronto = variante === 'confronto'
  const top = variante === 'top'
  const stagione = stagioneBreve(viaggio.mesiConsigliati, lingua)
  const tipo = (viaggio.stili ?? []).slice(0, 2).map((s) => etichetta(s, lingua)).join(' · ')
  const righe = confronto
    ? [
        { k: t.durata, v: viaggio.durataBreve },
        { k: t.quando, v: stagione },
        { k: t.budget, v: viaggio.budget },
        { k: t.tipo, v: tipo && tipo.charAt(0).toUpperCase() + tipo.slice(1) },
      ].filter((r): r is { k: string; v: string } => Boolean(r.v))
    : []
  const haMeta = confronto ? righe.length > 0 : Boolean(viaggio.durataBreve || viaggio.periodoBreve)
  const filo = evidenza ? 'border-t-2 border-ink pt-4' : 'border-t border-ink/10 pt-3'

  const foto = copertina && (
    <Image
      src={copertina.immagine}
      alt={copertina.imageAlt}
      fill
      sizes={sizes}
      loading={subito ? 'eager' : undefined}
      fetchPriority={subito ? 'high' : undefined}
      className="object-cover"
    />
  )

  return (
    <article
      className={`group relative flex h-full w-full flex-col overflow-hidden ${evidenza ? 'scheda scheda-link bg-white' : 'scheda-lista'}`}
    >
      <div
        className={`scheda-foto flex shrink-0 items-end p-5 sm:p-6 aspect-[4/3] ${
          evidenza ? 'border-b-2 border-ink' : ''
        } ${copertina ? '' : `bg-gradient-to-br ${GRADIENTS[continente] ?? 'from-alpine to-alpine-dark'}`}`}
      >
        {copertina ? (
          <>
            {transizione ? (
              <ViewTransition name={`foto-viaggio-${viaggio.slug}`} share="foto-viaggio" default="none">
                {foto}
              </ViewTransition>
            ) : (
              foto
            )}
            <div className="velo-foto" />
          </>
        ) : (
          <IconaContinente
            continente={continente}
            size={120}
            strokeWidth={1}
            aria-hidden
            className="pointer-events-none absolute -right-4 -top-4 text-cream/10"
          />
        )}
        <EtichettaFoto area={viaggio.area}>{viaggio.luogo ?? etichetta(continente, lingua)}</EtichettaFoto>
        {viaggio.provenienza === 'combined' && (
          <p className="absolute right-3 top-3 z-10 border border-cream/70 bg-ink/70 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cream">
            {t.combinato}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <h3 className="titolo-scheda text-alpine">
          <Link href={`/viaggi/${viaggio.slug}`} className="after:absolute after:inset-0 after:z-10">
            {viaggio.titolo}
          </Link>
        </h3>
        {testo ?? (viaggio.descrizione && <p className="line-clamp-3 text-sm leading-relaxed text-stone">{viaggio.descrizione}</p>)}
        {top && viaggio.tappe && viaggio.tappe.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {viaggio.tappe.map((n) => (
              <li key={n} className="bg-alpine/5 px-2 py-0.5 text-[11px] font-medium text-alpine">
                {n}
              </li>
            ))}
          </ul>
        )}
        {confronto
          ? righe.length > 0 && (
              <dl className={`mt-auto grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs ${filo}`}>
                {righe.map((r) => (
                  <div key={r.k} className="contents">
                    <dt className="font-semibold uppercase tracking-wider text-stone/85">{r.k}</dt>
                    <dd className="text-ink">{r.v}</dd>
                  </div>
                ))}
              </dl>
            )
          : (viaggio.durataBreve || viaggio.periodoBreve) && (
              <p className={`mt-auto flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-stone ${filo}`}>
                {viaggio.durataBreve && (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} aria-hidden className="text-rosso" />
                    {viaggio.durataBreve}
                  </span>
                )}
                {viaggio.periodoBreve && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} aria-hidden className="text-rosso" />
                    {viaggio.periodoBreve}
                  </span>
                )}
              </p>
            )}
        <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 ${haMeta ? '' : 'mt-auto'}`}>
          <CtaScheda>{CTA.leggi[lingua]}</CtaScheda>
          {top && viaggio.paeseSlug && viaggio.luogo && (
            <Link
              href={`/destinazioni/${viaggio.paeseSlug}`}
              aria-label={`${t.paese}: ${viaggio.luogo}`}
              className="relative z-20 -my-3 inline-flex min-h-11 items-center gap-1 text-sm text-stone underline-offset-4 hover:text-ink hover:underline"
            >
              <MapPin size={13} aria-hidden className="text-rosso" />
              {t.paese}
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
