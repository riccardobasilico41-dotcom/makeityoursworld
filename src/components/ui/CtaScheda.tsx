import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Lingua } from '@/lib/i18n/config'

/**
 * Invito in fondo a una scheda cliccabile: testo rosso semibold e freccia che scivola di 2 px al
 * passaggio sulla scheda (`group`). Non è un link: il link è la scheda intera.
 */
export function CtaScheda({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold text-rosso ${className}`}>
      {children}
      <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
    </span>
  )
}

/** Le parole delle CTA, uguali in tutte le schede del sito. */
export const CTA = {
  /** destinazioni, esperienze, quiz */
  scopri: { it: 'Scopri', en: 'Discover', es: 'Descubre' },
  /** viaggi */
  leggi: { it: "Leggi l'itinerario", en: 'Read the itinerary', es: 'Lee el itinerario' },
  /** Paesi */
  esplora: { it: 'Esplora il Paese', en: 'Explore the country', es: 'Explora el país' },
  /** meraviglie e consigli */
  guida: { it: 'Leggi la guida', en: 'Read the guide', es: 'Lee la guía' },
  /** liste dell'attrezzatura */
  apri: { it: 'Apri la lista', en: 'Open the list', es: 'Abre la lista' },
} satisfies Record<string, Record<Lingua, string>>
