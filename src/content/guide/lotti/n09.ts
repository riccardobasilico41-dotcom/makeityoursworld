import type { Guida } from '../types'
import { guidaIrlandaDueIrlande } from '../irlanda-due-irlande'
import { guidaSpagnaNordItinerario } from '../spagna-nord-itinerario'

/** Guide nuove (dicembre 2026), lotto n09: slug del viaggio → guida. */
export const guideN09: Record<string, Guida> = {
  'irlanda-due-irlande': guidaIrlandaDueIrlande,
  'spagna-nord-itinerario': guidaSpagnaNordItinerario,
}
