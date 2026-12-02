import type { Guida } from '../types'
import { guidaViennaWeekend } from '../vienna-weekend'
import { guidaBudapestWeekend } from '../budapest-weekend'

/** Guide nuove (dicembre 2026), lotto n01: slug del viaggio → guida. */
export const guideN01: Record<string, Guida> = {
  'vienna-weekend': guidaViennaWeekend,
  'budapest-weekend': guidaBudapestWeekend,
}
