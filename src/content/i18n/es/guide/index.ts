import type { Guida } from '@/content/guide/types'

/**
 * Guide PDF tradotte in spagnolo: slug del viaggio (italiano, canonico) → guida.
 * Uno slug assente qui ricade sulla guida italiana (vedi guidaPerLingua in
 * src/content/guide/lingue.ts). Procedura: docs/guide-tradotte.md.
 */
export const guide: Record<string, Guida> = {}
