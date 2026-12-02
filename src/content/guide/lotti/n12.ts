import type { Guida } from '../types'
import { guidaTourDuMontBlanc } from '../tour-du-mont-blanc'
import { guidaSvizzeraAlpiVan } from '../svizzera-alpi-van'

/** Guide nuove (dicembre 2026), lotto n12: slug del viaggio → guida. */
export const guideN12: Record<string, Guida> = {
  'tour-du-mont-blanc': guidaTourDuMontBlanc,
  'svizzera-alpi-van': guidaSvizzeraAlpiVan,
}
