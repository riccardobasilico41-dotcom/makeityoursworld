'use client'

import Link from '@/components/ui/Link'
import { linkDestinazione } from '@/lib/link-destinazione'
import { proiettaPercorso, costruisciPath, ROUTE_VIEWBOX, type PuntoTappa } from './geo'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { percorso: 'Percorso' },
  en: { percorso: 'Route' },
  es: { percorso: 'Ruta' },
} satisfies Record<Lingua, Record<string, string>>

/**
 * Linea di rotta: il primitivo cartografico condiviso da Homepage (geografia
 * decorativa) e dalla pagina viaggio firmata (mappa reale del percorso).
 * Ferma: prima si disegnava all'ingresso nello schermo e le tappe comparivano
 * una alla volta, così chi scorreva i giorni vedeva i punti solo dopo 1-2 s
 * (dicembre 2026: niente comparse allo scorrimento, vedi DESIGN.md).
 *
 * `decorative` disattiva marker/etichette/link (usato sullo sfondo dell'hero):
 * in quel caso l'SVG è `aria-hidden`, perché non porta informazione propria.
 */
export function RouteLine({
  tappe,
  paeseSlug,
  decorative = false,
  className = '',
  strokeClassName = 'stroke-cream/40',
  labelClassName = 'text-cream/70',
  evidenzia,
  elenco = true,
}: {
  tappe: PuntoTappa[]
  paeseSlug?: string
  decorative?: boolean
  className?: string
  strokeClassName?: string
  labelClassName?: string
  /** Indici delle tappe da evidenziare (la tappa del giorno che si sta leggendo, nella pagina viaggio). */
  evidenzia?: number[]
  /** `false` nasconde l'elenco delle tappe sotto la linea (mappa compatta laterale). */
  elenco?: boolean
}) {
  const lingua = useLingua()
  const { punti } = proiettaPercorso(tappe)
  if (punti.length === 0) return null
  const d = costruisciPath(punti)

  // `className` fissa l'altezza dell'area grafica (SVG), mai del componente
  // intero: in modalità non decorativa segue l'elenco delle tappe —
  // altezza variabile che non deve mai finire
  // dentro un contenitore ad altezza fissa, o trabocca invece di spingere in
  // basso il contenuto successivo (bug reale trovato in fase di verifica).
  // Solo in modalità decorativa (nessun contenuto sotto la SVG) l'altezza va
  // sul contenitore esterno: lì serve riempire per intero un genitore già
  // dimensionato (es. `absolute inset-0`), non solo l'area della SVG.
  if (decorative) {
    return (
      <div className={className}>
        <svg viewBox={ROUTE_VIEWBOX} className="h-full w-full overflow-visible" aria-hidden="true">
          <path
            d={d}
            fill="none"
            strokeWidth={0.3}
            strokeLinecap="round"
            className={strokeClassName}
          />
        </svg>
      </div>
    )
  }

  return (
    <div>
      <svg
        viewBox={ROUTE_VIEWBOX}
        className={`w-full overflow-visible ${className || 'h-24'}`}
        role="img"
        aria-label={`${T[lingua].percorso}: ${tappe.map((t) => t.nome).join(' → ')}`}
      >
        <path
          d={d}
          fill="none"
          strokeWidth={0.3}
          strokeLinecap="round"
          className={strokeClassName}
        />
        {punti.map((p, i) => (
          <circle
            key={`${p.nome}-${i}`}
            cx={p.x}
            cy={p.y}
            r={0.9}
            className={strokeClassName.replace('stroke-', 'fill-')}
          />
        ))}
        {/* la tappa del giorno: un anello rosso fermo, senza animazione (cambia con lo scroll) */}
        {punti.map((p, i) =>
          evidenzia?.includes(i) ? (
            <g key={`evidenziata-${p.nome}-${i}`} aria-hidden="true">
              <circle cx={p.x} cy={p.y} r={2.4} className="fill-none stroke-rosso" strokeWidth={0.5} />
              <circle cx={p.x} cy={p.y} r={1.2} className="fill-rosso" />
            </g>
          ) : null,
        )}
      </svg>

      {elenco && <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        {punti.map((p, i) => {
          const qui = evidenzia?.includes(i)
          const contenuto = (
            <>
              <span className={`font-display text-sm ${qui ? 'text-rosso' : labelClassName}`}>{p.nome}</span>
              {p.coordinateLabel && (
                <span className="ml-2 font-mono text-[0.65rem] tabular-nums text-current/60">
                  {p.coordinateLabel}
                </span>
              )}
            </>
          )
          const href = linkDestinazione(p.destinazioneSlug, p.paeseSlug, paeseSlug)
          return (
            <li key={`${p.nome}-${i}`} aria-current={qui ? 'location' : undefined}>
              {href ? (
                <Link
                  href={href}
                  className="inline-flex items-baseline gap-0 underline decoration-current/20 underline-offset-4 transition-colors hover:decoration-current"
                >
                  {contenuto}
                </Link>
              ) : (
                <span className="inline-flex items-baseline gap-0">{contenuto}</span>
              )}
            </li>
          )
        })}
      </ul>}
    </div>
  )
}
