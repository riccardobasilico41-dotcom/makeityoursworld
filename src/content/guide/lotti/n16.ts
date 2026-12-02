import type { Guida } from '../types'
import { guidaMaldive } from '../maldive-guida'
import { guidaMaroccoCittaImperiali } from '../marocco-citta-imperiali'

/** Guide nuove (dicembre 2026), lotto n16: slug del viaggio → guida. */
export const guideN16: Record<string, Guida> = {
  'marocco-citta-imperiali': guidaMaroccoCittaImperiali,
  'maldive-guida': guidaMaldive,
}
