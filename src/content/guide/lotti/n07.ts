import type { Guida } from '../types'
import { guidaBrightonSevenSisters } from '../brighton-seven-sisters'
import { guidaLondraCotswolds } from '../londra-cotswolds'

/** Guide nuove (dicembre 2026), lotto n07: slug del viaggio → guida. */
export const guideN07: Record<string, Guida> = {
  'brighton-seven-sisters': guidaBrightonSevenSisters,
  'londra-cotswolds': guidaLondraCotswolds,
}
