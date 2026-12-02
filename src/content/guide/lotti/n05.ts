import type { Guida } from '../types'
import { guidaLofotenEstate2025 } from '../lofoten-estate-2025'
import { guidaTromso } from '../tromso'

/** Guide nuove (dicembre 2026), lotto n05: slug del viaggio → guida. */
export const guideN05: Record<string, Guida> = {
  'lofoten-estate-2025': guidaLofotenEstate2025,
  'tromso': guidaTromso,
}
