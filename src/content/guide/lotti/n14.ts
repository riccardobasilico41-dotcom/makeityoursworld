import type { Guida } from '../types'
import { guidaTransilvaniaExpress } from '../transilvania-express'
import { guidaBulgariaBanskoRila } from '../bulgaria-bansko-rila'

/** Guide nuove (dicembre 2026), lotto n14: slug del viaggio → guida. */
export const guideN14: Record<string, Guida> = {
  'transilvania-express': guidaTransilvaniaExpress,
  'bulgaria-bansko-rila': guidaBulgariaBanskoRila,
}
