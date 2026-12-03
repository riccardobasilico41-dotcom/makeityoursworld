import type { ReactNode } from 'react'
import { coloreArea } from '@/lib/colori-etichette'

/**
 * Etichetta sulla foto di una scheda (Paese, area o tipo). Il colore è quello dell'area del Paese
 * (`coloreArea(areaDelPaese(paeseSlug))`: l'area la calcola sul server chi prepara i dati, così la
 * scheda resta leggera anche nel browser); `colore` lo sostituisce solo dove l'etichetta dice
 * un'altra cosa (il tipo di una destinazione). Testo crema, contrasto ≥ 4,5:1 con tutti i colori.
 */
export function EtichettaFoto({
  area,
  colore,
  children,
  className = '',
}: {
  area?: string | null
  colore?: string
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={`relative z-10 w-fit px-2 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cream ${className}`}
      style={{ backgroundColor: colore ?? coloreArea(area) }}
    >
      {children}
    </p>
  )
}
