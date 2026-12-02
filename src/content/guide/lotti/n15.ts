import type { Guida } from '../types'
import { guidaMontenegroItinerario } from '../montenegro-itinerario'
import { guidaTurchiaItinerario } from '../turchia-itinerario'

/** Guide nuove (dicembre 2026), lotto n15: slug del viaggio → guida. */
export const guideN15: Record<string, Guida> = {
  'montenegro-itinerario': guidaMontenegroItinerario,
  'turchia-itinerario': guidaTurchiaItinerario,
}
