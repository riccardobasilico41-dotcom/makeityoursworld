import type { Guida } from '../types'
import { guidaCastelliLoira } from '../castelli-loira'
import { guidaProvenzaCamargue } from '../provenza-camargue'

/** Guide nuove (dicembre 2026), lotto n10: slug del viaggio → guida. */
export const guideN10: Record<string, Guida> = {
  'castelli-loira': guidaCastelliLoira,
  'provenza-camargue': guidaProvenzaCamargue,
}
