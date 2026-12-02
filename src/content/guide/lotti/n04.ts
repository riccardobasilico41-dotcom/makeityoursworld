import type { Guida } from '../types'
import { guidaCapitaliNordiche } from '../capitali-nordiche'
import { guidaCapitaliBaltiche } from '../capitali-baltiche'

/** Guide nuove (dicembre 2026), lotto n04: slug del viaggio → guida. */
export const guideN04: Record<string, Guida> = {
  'capitali-nordiche': guidaCapitaliNordiche,
  'capitali-baltiche': guidaCapitaliBaltiche,
}
