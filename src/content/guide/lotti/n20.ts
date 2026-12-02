import type { Guida } from '../types'
import { guidaOkinawaEstate } from '../okinawa-estate'
import { guidaFilippineItinerario } from '../filippine-itinerario'

/** Guide nuove (dicembre 2026), lotto n20: slug del viaggio → guida. */
export const guideN20: Record<string, Guida> = {
  'okinawa-estate': guidaOkinawaEstate,
  'filippine-itinerario': guidaFilippineItinerario,
}
