'use client'

import type { MouseEvent } from 'react'
import { Heart } from 'lucide-react'
import { track } from '@vercel/analytics'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'
import { alternaSalvato, isSalvato, useSalvati, type ElementoSalvato } from '@/lib/salvati'

export type { ElementoSalvato } from '@/lib/salvati'

const T = {
  it: { salva: 'Salva', salvato: 'Salvato' },
  en: { salva: 'Save', salvato: 'Saved' },
  es: { salva: 'Guardar', salvato: 'Guardado' },
} satisfies Record<Lingua, Record<string, string>>

/**
 * Cuore «Salva / Salvato» per «Il mio prossimo viaggio» (/salvati).
 * Al primo render è sempre «non salvato»: lo stato vero arriva dopo
 * l'idratazione, letto da localStorage.
 *
 * - `icona`: quadrato 44px con solo il cuore (per card e testate su foto).
 * - `pulsante`: cuore + testo «Salva» / «Salvato».
 */
export function SalvaBottone({
  elemento,
  variante = 'pulsante',
  className = '',
}: {
  elemento: ElementoSalvato
  variante?: 'icona' | 'pulsante'
  className?: string
}) {
  const t = T[useLingua()]
  const salvati = useSalvati()
  const salvato = isSalvato(salvati, elemento)
  const etichetta = salvato ? t.salvato : t.salva

  function clic(e: MouseEvent<HTMLButtonElement>) {
    // Se finisce dentro un link o una card cliccabile, non navigare.
    e.preventDefault()
    e.stopPropagation()
    if (!salvato) track('salva_viaggio', { tipo: elemento.tipo, slug: elemento.id.slice(0, 100) })
    alternaSalvato(elemento)
  }

  const cuore = (
    <Heart
      size={variante === 'icona' ? 20 : 18}
      aria-hidden="true"
      fill={salvato ? 'currentColor' : 'none'}
      className={salvato ? 'text-rosso' : undefined}
    />
  )

  if (variante === 'icona') {
    return (
      <button
        type="button"
        onClick={clic}
        aria-pressed={salvato}
        aria-label={`${etichetta}: ${elemento.titolo}`}
        title={etichetta}
        className={`btn-icona ${className}`}
      >
        {cuore}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={clic}
      aria-pressed={salvato}
      className={`btn btn-secondario bg-cream ${className}`}
    >
      {cuore}
      {etichetta}
    </button>
  )
}
