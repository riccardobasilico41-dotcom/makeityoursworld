import type { Guida } from '../types'
import { guidaBerlinoWeekend } from '../berlino-weekend'
import { guidaAmsterdamWeekend } from '../amsterdam-weekend'

/** Guide nuove (dicembre 2026), lotto n03: slug del viaggio → guida. */
export const guideN03: Record<string, Guida> = {
  'berlino-weekend': guidaBerlinoWeekend,
  'amsterdam-weekend': guidaAmsterdamWeekend,
}
