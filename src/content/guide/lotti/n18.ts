import type { Guida } from '../types'
import { guidaIndiaSudTajMahal } from '../india-sud-taj-mahal'
import { guidaThailandiaNord } from '../thailandia-nord'

/** Guide nuove (dicembre 2026), lotto n18: slug del viaggio → guida. */
export const guideN18: Record<string, Guida> = {
  'india-sud-taj-mahal': guidaIndiaSudTajMahal,
  'thailandia-nord': guidaThailandiaNord,
}
