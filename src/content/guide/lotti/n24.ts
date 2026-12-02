import type { Guida } from '../types'
import { guidaBoliviaItinerario } from '../bolivia-itinerario'
import { guidaBrasileItinerario } from '../brasile-itinerario'

/** Guide nuove (dicembre 2026), lotto n24: slug del viaggio → guida. */
export const guideN24: Record<string, Guida> = {
  'bolivia-itinerario': guidaBoliviaItinerario,
  'brasile-itinerario': guidaBrasileItinerario,
}
