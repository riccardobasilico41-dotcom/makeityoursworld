import type { ViaggioScheda } from '@/components/TripCard'
import { plain } from '@/components/ui/Rich'
import { getPaese, getTripMeta } from './geo'
import { copertina } from './i18n/contenuti'
import type { Lingua } from './i18n/config'
import { PREFISSO_TAPPA } from './riepilogo-viaggio'
import type { Viaggio } from './viaggi'
import { areaDelPaese, paesiDelViaggio } from './viaggi-filtri'

/**
 * Dati della scheda di un viaggio (TripCard), preparati sul server: al browser arrivano solo questi
 * campi, non il testo intero del viaggio. Il Paese (o i Paesi) c'è sempre, con il colore della sua
 * area: l'etichetta sulla foto non ripiega più sul continente.
 */
export function riduciPerScheda(v: Viaggio, lingua: Lingua, { tappe = false }: { tappe?: boolean } = {}): ViaggioScheda {
  const paesi = paesiDelViaggio(v.slug)
  const nomi = paesi.map((p) => getPaese(p, lingua)?.nome).filter((n): n is string => Boolean(n))
  const cop = copertina(v.slug, lingua)
  const scheda: ViaggioScheda = {
    slug: v.slug,
    titolo: v.titolo,
    descrizione: plain(v.descrizione),
    categorie: v.categorie,
    tags: v.tags,
    durata: v.durata,
    durataBreve: v.durataBreve,
    periodoBreve: v.periodoBreve,
    ...(cop ? { copertina: { immagine: cop.immagine, imageAlt: cop.imageAlt } } : {}),
    ...(nomi.length ? { luogo: nomi.join(' · ') } : {}),
    ...(paesi[0] ? { paeseSlug: paesi[0], area: areaDelPaese(paesi[0]) } : {}),
  }
  if (tappe) {
    const meta = getTripMeta(v.slug, lingua)
    const nomiTappe = (meta?.tappeMappa ?? []).map((t) => t.nome.replace(PREFISSO_TAPPA, '')).filter((n, i, a) => a.indexOf(n) === i)
    if (nomiTappe.length) scheda.tappe = nomiTappe.slice(0, 4)
  }
  return scheda
}
