import { getDestinazione, getPaese } from './geo'
import { luogoPerPartner } from './luogo-partner'
import type { TripMeta } from './types'
import type { Lingua } from './i18n/config'
import type { Viaggio } from './viaggi'

/** Un luogo dove dormire o cercare tour, col Paese nella lingua della pagina («Tulum», «Mexico»). */
export type LuogoDaPrenotare = { nome: string; paese: string }

/**
 * Le tappe dove si dorme, nell'ordine del viaggio, come luoghi da cercare sui siti dei partner:
 * il nome della destinazione collegata quando c'è (è il nome del posto, non il titolo della tappa),
 * altrimenti il nome della tappa ripulito; il Paese è quello della tappa (viaggi multi-Paese), tradotto.
 * `meta` è il TripMeta con il Paese su ogni tappa (`conPaesiDelleDestinazioni`).
 */
export function luoghiDaPrenotare(meta: TripMeta, lingua: Lingua): LuogoDaPrenotare[] {
  const visti = new Set<string>()
  const out: LuogoDaPrenotare[] = []
  for (const t of meta.tappeMappa) {
    if (t.soloGiornata) continue
    const paeseSlug = t.paeseSlug ?? meta.paeseSlug
    const dest = t.destinazioneSlug && paeseSlug ? getDestinazione(paeseSlug, t.destinazioneSlug, lingua) : undefined
    const nome = luogoPerPartner(dest?.nome ?? t.nome)
    const chiave = nome.toLowerCase()
    if (!nome || visti.has(chiave)) continue
    visti.add(chiave)
    out.push({ nome, paese: getPaese(paeseSlug, lingua)?.nome ?? '' })
  }
  return out
}

/** Il viaggio si fa (anche) in auto: noleggio, on the road, road trip, camper. Letto dal markdown italiano. */
export function viaggioInAuto(viaggioIt: Viaggio): boolean {
  return /noleggi|on the road|road ?trip|camper|auto propria|in auto\b/i.test(
    [viaggioIt.categorie.join(' '), viaggioIt.compagni, viaggioIt.schedaPratica, viaggioIt.slug.replace(/-/g, ' ')].join(' '),
  )
}
