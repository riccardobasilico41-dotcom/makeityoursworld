import pdfIt from '@/content/guide-pdf.json'
import pdfEn from '@/content/guide-pdf-en.json'
import pdfEs from '@/content/guide-pdf-es.json'
import type { Lingua } from '@/lib/i18n/config'

/*
 * Registro dei PDF delle guide, uno per lingua (slug canonico del viaggio → byte del file),
 * scritto da tools/guida-pdf.cjs insieme al file:
 *   it → src/content/guide-pdf.json     → public/guide-pdf/<slug>.pdf     (com'era: indirizzi invariati)
 *   en → src/content/guide-pdf-en.json  → public/guide-pdf/en/<slug>.pdf
 *   es → src/content/guide-pdf-es.json  → public/guide-pdf/es/<slug>.pdf
 * Niente lettura del disco qui: altrimenti Vercel copia tutti i PDF dentro le funzioni.
 * Coerenza file ↔ registri: `node tools/controlla-guide-pdf.mjs`.
 */

export const REGISTRO_PDF: Record<Lingua, Record<string, number>> = { it: pdfIt, en: pdfEn, es: pdfEs }

/** Indirizzo pubblico del PDF di una guida in una lingua. */
export const percorsoPdf = (slug: string, lingua: Lingua) =>
  lingua === 'it' ? `/guide-pdf/${slug}.pdf` : `/guide-pdf/${lingua}/${slug}.pdf`

export type PdfGuida = {
  href: string
  byte: number
  /** Lingua del file: diversa da quella della pagina quando la traduzione non c'è ancora. */
  lingua: Lingua
}

/** Il PDF da offrire nella pagina: quello della lingua se esiste, altrimenti l'italiano; null se il viaggio non ha guida. */
export function pdfGuida(slug: string, lingua: Lingua): PdfGuida | null {
  for (const l of [lingua, 'it'] as const) {
    const byte = REGISTRO_PDF[l][slug]
    if (byte) return { href: percorsoPdf(slug, l), byte, lingua: l }
  }
  return null
}

/** Peso del file leggibile: «1,9 MB» (it, es) o «1.9 MB» (en). */
export function pesoPdf(byte: number, lingua: Lingua): string {
  const mb = (byte / 1_000_000).toFixed(1)
  return `${lingua === 'en' ? mb : mb.replace('.', ',')} MB`
}
