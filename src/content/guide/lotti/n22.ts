import type { Guida } from '../types'
import { guidaBaliSulawesiRajaAmpat } from '../bali-sulawesi-raja-ampat'
import { guidaIndonesiaIsolaPerIsola } from '../indonesia-isola-per-isola'

/** Guide nuove (dicembre 2026), lotto n22: slug del viaggio → guida. */
export const guideN22: Record<string, Guida> = {
  'bali-sulawesi-raja-ampat': guidaBaliSulawesiRajaAmpat,
  'indonesia-isola-per-isola': guidaIndonesiaIsolaPerIsola,
}
