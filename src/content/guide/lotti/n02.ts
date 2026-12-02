import type { Guida } from '../types'
import { guidaPragaWeekend } from '../praga-weekend'
import { guidaCracoviaWeekend } from '../cracovia-weekend'

/** Guide nuove (dicembre 2026), lotto n02: slug del viaggio → guida. */
export const guideN02: Record<string, Guida> = {
  'praga-weekend': guidaPragaWeekend,
  'cracovia-weekend': guidaCracoviaWeekend,
}
