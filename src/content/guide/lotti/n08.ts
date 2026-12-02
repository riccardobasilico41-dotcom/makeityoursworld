import type { Guida } from '../types'
import { guidaManchesterLiverpoolPremierLeague } from '../manchester-liverpool-premier-league'
import { guidaScoziaHighlandsDistillerie } from '../scozia-highlands-distillerie'

/** Guide nuove (dicembre 2026), lotto n08: slug del viaggio → guida. */
export const guideN08: Record<string, Guida> = {
  'manchester-liverpool-premier-league': guidaManchesterLiverpoolPremierLeague,
  'scozia-highlands-distillerie': guidaScoziaHighlandsDistillerie,
}
