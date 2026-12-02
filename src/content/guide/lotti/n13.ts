import type { Guida } from '../types'
import { guidaSardegnaDueAnime } from '../sardegna-due-anime'
import { guidaSettimanaBianca } from '../settimana-bianca'

/** Guide nuove (dicembre 2026), lotto n13: slug del viaggio → guida. */
export const guideN13: Record<string, Guida> = {
  'sardegna-due-anime': guidaSardegnaDueAnime,
  'settimana-bianca': guidaSettimanaBianca,
}
