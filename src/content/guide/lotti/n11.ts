import type { Guida } from '../types'
import { guidaRotteDeiViniFrancia } from '../rotte-dei-vini-francia'
import { guidaSettimanaBiancaFrancia } from '../settimana-bianca-francia'

/** Guide nuove (dicembre 2026), lotto n11: slug del viaggio → guida. */
export const guideN11: Record<string, Guida> = {
  'rotte-dei-vini-francia': guidaRotteDeiViniFrancia,
  'settimana-bianca-francia': guidaSettimanaBiancaFrancia,
}
