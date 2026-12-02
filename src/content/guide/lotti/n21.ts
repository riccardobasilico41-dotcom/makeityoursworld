import type { Guida } from '../types'
import { guidaBaliNusaKomodo } from '../bali-nusa-komodo'
import { guidaGiavaBaliGili } from '../giava-bali-gili'

/** Guide nuove (dicembre 2026), lotto n21: slug del viaggio → guida. */
export const guideN21: Record<string, Guida> = {
  'bali-nusa-komodo': guidaBaliNusaKomodo,
  'giava-bali-gili': guidaGiavaBaliGili,
}
