import type { Guida } from '../types'
import { guidaIndiaRajasthanVaranasi } from '../india-rajasthan-varanasi'
import { guidaIndiaRajasthan10Giorni } from '../india-rajasthan-10-giorni'

/** Guide nuove (dicembre 2026), lotto n17: slug del viaggio → guida. */
export const guideN17: Record<string, Guida> = {
  'india-rajasthan-varanasi': guidaIndiaRajasthanVaranasi,
  'india-rajasthan-10-giorni': guidaIndiaRajasthan10Giorni,
}
