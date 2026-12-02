import type { Guida } from '../types'
import { guidaLapponiaSvedeseAbisko } from '../lapponia-svedese-abisko'
import { guidaIslanda2024 } from '../islanda-2024'

/** Guide nuove (dicembre 2026), lotto n06: slug del viaggio → guida. */
export const guideN06: Record<string, Guida> = {
  'lapponia-svedese-abisko': guidaLapponiaSvedeseAbisko,
  'islanda-2024': guidaIslanda2024,
}
