'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { ArrowUp } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { aria: "Torna all'inizio della pagina", titolo: 'Torna su' },
  en: { aria: 'Back to the top of the page', titolo: 'Back to top' },
  es: { aria: 'Volver al principio de la página', titolo: 'Volver arriba' },
} satisfies Record<Lingua, Record<string, string>>

/**
 * «Torna su» in basso a destra, per tutte le pagine lunghe: compare dopo circa
 * uno schermo e mezzo di scroll. 48 px, angoli vivi, bordo nero come i bottoni
 * del sito. Con prefers-reduced-motion il ritorno è istantaneo e il bottone
 * appare senza dissolvenza. Nessun altro elemento fisso occupa quell'angolo; quando arriva il
 * footer il bottone si toglie, così non copre i link legali.
 */
export function TornaSu() {
  const t = T[useLingua()]
  const [scorso, setScorso] = useState(false)
  // sul telefono il bottone copriva i link legali del footer: quando il footer è in vista sparisce
  const [footerInVista, setFooterInVista] = useState(false)
  const visibile = scorso && !footerInVista

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const osservatore = new IntersectionObserver(([voce]) => setFooterInVista(voce.isIntersecting))
    osservatore.observe(footer)
    return () => osservatore.disconnect()
  }, [])

  useEffect(() => {
    let frame = 0
    const controlla = () => {
      frame = 0
      setScorso(window.scrollY > window.innerHeight * 1.5)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(controlla)
    }
    controlla()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const tornaSu = (e: MouseEvent<HTMLButtonElement>) => {
    const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: ridotto ? 'auto' : 'smooth' })
    // Con tocco o mouse (detail > 0) il focus non si sposta: prima finiva sul link nascosto
    // «Salta al contenuto», che compariva come un riquadro in alto a sinistra. Con la tastiera
    // (Invio/Spazio, detail 0) riparte dal marchio nella testata.
    if (e.detail > 0) {
      e.currentTarget.blur()
      return
    }
    document.querySelector<HTMLElement>('header a[href]')?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={tornaSu}
      aria-label={t.aria}
      title={t.titolo}
      tabIndex={visibile ? 0 : -1}
      aria-hidden={!visibile}
      className={`btn-icona fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 shadow-[3px_3px_0_var(--color-ink)] sm:right-[max(1.5rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] ${
        visibile ? 'translate-y-0 opacity-100' : 'pointer-events-none invisible translate-y-2 opacity-0 motion-reduce:translate-y-0'
      }`}
    >
      <ArrowUp size={20} aria-hidden />
    </button>
  )
}
