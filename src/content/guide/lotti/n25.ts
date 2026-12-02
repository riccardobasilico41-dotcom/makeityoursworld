import type { Guida } from '../types'
import { guidaCentroAmericaItinerario } from '../centro-america-itinerario'
import { guidaCostaRicaItinerario } from '../costa-rica-itinerario'

/** Guide nuove (dicembre 2026), lotto n25: slug del viaggio → guida. */
export const guideN25: Record<string, Guida> = {
  'costa-rica-itinerario': guidaCostaRicaItinerario,
  'centro-america-itinerario': guidaCentroAmericaItinerario,
}
