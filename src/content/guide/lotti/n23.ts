import type { Guida } from '../types'
import { guidaSumatraMentawai } from '../sumatra-mentawai'
import { guidaPeruDueSettimane } from '../peru-due-settimane'

/** Guide nuove (dicembre 2026), lotto n23: slug del viaggio → guida. */
export const guideN23: Record<string, Guida> = {
  'sumatra-mentawai': guidaSumatraMentawai,
  'peru-due-settimane': guidaPeruDueSettimane,
}
