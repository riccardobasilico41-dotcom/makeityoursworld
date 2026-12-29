import { FileDown } from 'lucide-react'
import { pdfGuida, pesoPdf, type PdfGuida } from '@/lib/guide-pdf'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { scarica: 'Scarica la guida PDF', breve: 'Guida PDF', inLingua: { it: '', en: '(in inglese)', es: '(in spagnolo)' } },
  en: { scarica: 'Download the PDF guide', breve: 'PDF guide', inLingua: { it: '(in Italian)', en: '', es: '(in Spanish)' } },
  es: { scarica: 'Descargar la guía en PDF', breve: 'Guía en PDF', inLingua: { it: '(en italiano)', en: '(en inglés)', es: '' } },
} satisfies Record<Lingua, { scarica: string; breve: string; inLingua: Record<Lingua, string> }>

/** Testi del pulsante: etichetta, nota sulla lingua del file se è diversa da quella della pagina, peso. */
export function testiPdf(pdf: PdfGuida, lingua: Lingua) {
  const t = T[lingua]
  const nota = pdf.lingua !== lingua ? t.inLingua[pdf.lingua] : ''
  const peso = pesoPdf(pdf.byte, lingua)
  // «PDF» è già in `scarica`: prima l'etichetta diceva «guida PDF PDF, 4,9 MB»
  const completo = `${[t.scarica, nota].filter(Boolean).join(' ')}, ${peso}`
  return { scarica: t.scarica, breve: t.breve, nota, peso, completo }
}

/**
 * Pulsante per scaricare la guida PDF del viaggio (A5, da stampare o tenere sul telefono).
 * Compare solo se il viaggio ha un PDF in uno dei registri di src/lib/guide-pdf.ts: nella lingua
 * della pagina se c'è, altrimenti l'italiano, con la nota «(in italiano)».
 * - `pieno` (predefinito): bottone rosso, in fondo alla pagina.
 * - `riquadro`: bottone dentro «In breve», a tutta larghezza su mobile.
 */
export async function ScaricaGuida({ slug, variante = 'pieno' }: { slug: string; variante?: 'pieno' | 'riquadro' }) {
  const lingua = await linguaCorrente()
  const pdf = pdfGuida(slug, lingua)
  if (!pdf) return null
  const t = testiPdf(pdf, lingua)
  return (
    <a
      href={pdf.href}
      download
      type="application/pdf"
      hrefLang={pdf.lingua}
      className={`btn btn-primario flex-wrap gap-y-0 ${variante === 'riquadro' ? 'w-full sm:w-auto' : ''}`}
    >
      <FileDown size={17} aria-hidden />
      {t.scarica}
      <span className="whitespace-nowrap text-xs font-normal text-cream">
        {t.nota ? `${t.nota} · ` : ''}
        {t.peso}
      </span>
    </a>
  )
}
