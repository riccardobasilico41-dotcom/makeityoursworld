import type { Guida } from '../types'
import { guidaClassicJapan } from '../classic-japan'
import { guidaHokkaidoSciGiappone } from '../hokkaido-sci-giappone'

/** Guide nuove (dicembre 2026), lotto n19: slug del viaggio → guida. */
export const guideN19: Record<string, Guida> = {
  'classic-japan': guidaClassicJapan,
  'hokkaido-sci-giappone': guidaHokkaidoSciGiappone,
}
