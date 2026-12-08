'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { chiudi: 'Chiudi la foto', prima: 'Foto precedente', dopo: 'Foto successiva', di: (n: number, tot: number) => `${n} di ${tot}`, foto: 'Foto' },
  en: { chiudi: 'Close the photo', prima: 'Previous photo', dopo: 'Next photo', di: (n: number, tot: number) => `${n} of ${tot}`, foto: 'Photo' },
  es: { chiudi: 'Cerrar la foto', prima: 'Foto anterior', dopo: 'Foto siguiente', di: (n: number, tot: number) => `${n} de ${tot}`, foto: 'Foto' },
} satisfies Record<Lingua, Record<string, string | ((n: number, tot: number) => string)>>

export type FotoLightbox = {
  src: string
  alt: string
  /** «Giorno 3 · Kamakura» */
  didascalia: string
  credito?: { autore: string; licenza: string }
}

/**
 * Foto dei giorni a schermo intero, in un `<dialog>` nativo: Esc chiude (lo fa il browser, che
 * rimette anche il focus sul bottone della foto), frecce della tastiera e dello schermo, swipe
 * orizzontale sul telefono. Didascalia con giorno e luogo, più i crediti quando ci sono.
 * Niente dipendenze: la foto è la stessa `next/image` della pagina, a misura di schermo.
 */
export function LightboxFoto({
  foto,
  indice,
  onCambia,
}: {
  foto: FotoLightbox[]
  /** foto aperta, null = chiusa */
  indice: number | null
  onCambia: (i: number | null) => void
}) {
  const t = T[useLingua()]
  const ref = useRef<HTMLDialogElement>(null)
  const tocco = useRef<number | null>(null)
  const tot = foto.length

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (indice !== null && !d.open) d.showModal()
    if (indice === null && d.open) d.close()
  }, [indice])

  const vai = (passo: number) => indice !== null && tot > 1 && onCambia((indice + passo + tot) % tot)
  const f = indice !== null ? foto[indice] : undefined

  return (
    <dialog
      ref={ref}
      aria-label={f?.didascalia}
      onClose={() => onCambia(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') vai(1)
        if (e.key === 'ArrowLeft') vai(-1)
      }}
      // clic sullo sfondo (fuori da foto e comandi) chiude
      onClick={(e) => e.target === e.currentTarget && onCambia(null)}
      onTouchStart={(e) => (tocco.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const x0 = tocco.current
        tocco.current = null
        const x1 = e.changedTouches[0]?.clientX
        if (x0 === null || x1 === undefined || Math.abs(x1 - x0) < 50) return
        vai(x1 < x0 ? 1 : -1)
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-alpine-dark p-0 text-cream backdrop:bg-alpine-dark"
    >
      {f && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6">
            <p className="text-xs font-semibold tabular-nums tracking-[0.18em] text-cream/80">{tot > 1 ? t.di(indice! + 1, tot) : ''}</p>
            <button type="button" onClick={() => onCambia(null)} aria-label={t.chiudi} className="btn-icona border-cream bg-alpine-dark text-cream" autoFocus>
              <X size={20} aria-hidden />
            </button>
          </div>
          <figure className="relative m-0 flex min-h-0 flex-1 flex-col px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-16">
            <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onCambia(null)}>
              <Image key={f.src} src={f.src} alt={f.alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-cream">
              {f.didascalia}
              {f.credito && (
                <span className="block text-xs text-cream/75">
                  {t.foto}: {f.credito.autore}, {f.credito.licenza}
                </span>
              )}
            </figcaption>
            {tot > 1 && (
              <>
                <button type="button" onClick={() => vai(-1)} aria-label={t.prima} className="btn-icona absolute left-2 top-1/2 -translate-y-1/2 border-cream bg-alpine-dark text-cream sm:left-4">
                  <ChevronLeft size={22} aria-hidden />
                </button>
                <button type="button" onClick={() => vai(1)} aria-label={t.dopo} className="btn-icona absolute right-2 top-1/2 -translate-y-1/2 border-cream bg-alpine-dark text-cream sm:right-4">
                  <ChevronRight size={22} aria-hidden />
                </button>
              </>
            )}
          </figure>
        </div>
      )}
    </dialog>
  )
}
