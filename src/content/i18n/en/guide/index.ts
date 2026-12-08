import type { Guida } from '@/content/guide/types'
import { guidaLofotenEstate2025 } from './lofoten-estate-2025'

/**
 * Guide PDF tradotte in inglese: slug del viaggio (italiano, canonico) → guida.
 * Uno slug assente qui ricade sulla guida italiana (vedi guidaPerLingua in
 * src/content/guide/lingue.ts). Procedura: docs/guide-tradotte.md.
 */
export const guide: Record<string, Guida> = {
  'lofoten-estate-2025': guidaLofotenEstate2025,
}
