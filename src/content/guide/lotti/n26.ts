import type { Guida } from '../types'
import { guidaMessicoCdmxBajaCalifornia } from '../messico-cdmx-baja-california'
import { guidaMessicoIslandHopping } from '../messico-island-hopping'
import { guidaMessicoYucatanCompleto } from '../messico-yucatan-completo'

/** Guide nuove (dicembre 2026), lotto n26: slug del viaggio → guida. */
export const guideN26: Record<string, Guida> = {
  'messico-cdmx-baja-california': guidaMessicoCdmxBajaCalifornia,
  'messico-yucatan-completo': guidaMessicoYucatanCompleto,
  'messico-island-hopping': guidaMessicoIslandHopping,
}
