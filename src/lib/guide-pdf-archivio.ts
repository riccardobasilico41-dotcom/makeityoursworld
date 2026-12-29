import { REGISTRO_PDF, percorsoPdf } from './guide-pdf'
import { getAllViaggi, getViaggioBySlug } from './viaggi'
import { copertina } from './i18n/contenuti'
import { getPaese } from './geo'
import type { Lingua } from './i18n/config'
import { areeDelViaggio, paesiDelViaggio } from './viaggi-filtri'
import { giorniDaDurata } from './viaggi-filtri-stato'

/** Un file PDF di una guida: lingua, indirizzo pubblico e peso. */
export type FilePdf = { lingua: Lingua; href: string; byte: number }

/** Una guida dell'archivio /guide-pdf: i dati della scheda e dei filtri, già pronti per il browser. */
export type GuidaArchivio = {
  slug: string
  titolo: string
  /** Paesi del viaggio nella lingua della pagina («Guatemala · Belize · Panama»). */
  luogo?: string
  paesi: string[]
  aree: string[]
  giorni: number | null
  durata: string
  copertina?: { immagine: string; imageAlt: string }
  /** I file che esistono, prima quello nella lingua della pagina, poi gli altri nell'ordine it, en, es. */
  file: FilePdf[]
}

/**
 * Le guide PDF dell'archivio: i viaggi pubblicati che hanno almeno un PDF nei registri
 * (src/content/guide-pdf*.json), nell'ordine dell'archivio dei viaggi. È lo stesso conteggio
 * della striscia dei numeri in Home: un PDF senza viaggio (slug rinominato) non conta.
 */
export function guideDelArchivio(lingua: Lingua): GuidaArchivio[] {
  const ordine: Lingua[] = [lingua, ...(['it', 'en', 'es'] as const).filter((l) => l !== lingua)]
  return getAllViaggi(lingua).flatMap((v) => {
    const file = ordine
      .filter((l) => REGISTRO_PDF[l][v.slug])
      .map((l) => ({ lingua: l, href: percorsoPdf(v.slug, l), byte: REGISTRO_PDF[l][v.slug] }))
    if (file.length === 0) return []
    const paesi = paesiDelViaggio(v.slug)
    const nomi = paesi.map((p) => getPaese(p, lingua)?.nome).filter((n): n is string => Boolean(n))
    const cop = copertina(v.slug, lingua)
    return [
      {
        slug: v.slug,
        titolo: v.titolo,
        ...(nomi.length ? { luogo: nomi.join(' · ') } : {}),
        paesi,
        aree: areeDelViaggio(v.slug),
        giorni: giorniDaDurata(getViaggioBySlug(v.slug, 'it')?.durata ?? v.durata),
        durata: v.durataBreve,
        ...(cop ? { copertina: { immagine: cop.immagine, imageAlt: cop.imageAlt } } : {}),
        file,
      },
    ]
  })
}

/** Quante guide PDF ha l'archivio (per la Home e per i testi). */
export const contaGuidePdf = (lingua: Lingua) => guideDelArchivio(lingua).length
