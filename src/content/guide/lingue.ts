import type { Lingua } from '@/lib/i18n/config'
import type { Guida } from './types'
import { guide as guideIt } from './index'
import { guide as guideEn } from '@/content/i18n/en/guide'
import { guide as guideEs } from '@/content/i18n/es/guide'

/*
 * Guide PDF nelle tre lingue. I dati italiani (src/content/guide/<slug>.ts) sono l'originale;
 * le traduzioni stanno in src/content/i18n/{en,es}/guide/<slug>.ts con lo stesso tipo `Guida`
 * e si registrano nell'index.ts della loro cartella. Come per il resto del sito, se la
 * traduzione manca resta l'italiano. Procedura: docs/guide-tradotte.md.
 */

const TRADOTTE: Record<Lingua, Record<string, Guida>> = { it: guideIt, en: guideEn, es: guideEs }

/** La guida nella lingua chiesta e la lingua in cui è davvero scritta (l'italiano se manca la traduzione). */
export function guidaPerLingua(slug: string, lingua: Lingua): { guida: Guida; lingua: Lingua } | undefined {
  const tradotta = TRADOTTE[lingua][slug]
  if (tradotta) return { guida: tradotta, lingua }
  const it = guideIt[slug]
  return it ? { guida: it, lingua: 'it' } : undefined
}
