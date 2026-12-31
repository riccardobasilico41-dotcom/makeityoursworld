'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { canonico } from '@/lib/i18n/percorsi'

/** Sotto questi pixel di scorrimento la testata è quella piena di sempre. */
const CIMA = 80
/** Nella Home, sotto questi pixel la testata è trasparente sopra il video. */
const TRASPARENTE_FINO = 24
/** Quanto bisogna risalire (px) perché la testata ricompaia: niente sfarfallii al minimo tocco. */
const RISALITA = 12
/** Dopo un clic su un'àncora (#giorno-3…) la testata non ricompare: non deve coprire il titolo d'arrivo. */
const PAUSA_ANCORA = 1200

type Stato = 'cima' | 'nascosta' | 'compatta'

/**
 * Contenitore della testata.
 *
 * - In cima alla pagina è quella di sempre. Nelle pagine interne sta nel flusso (sticky, quindi
 *   lo spazio è suo fin dall'HTML del server: niente spostamenti); nella Home è fissa sopra il
 *   video dell'apertura e trasparente finché non si scorre (colori invertiti da
 *   `.testata-trasparente` in globals.css, senza toccare i componenti).
 * - Scorrendo verso il basso si nasconde; risalendo ricompare compatta (meno spazio sopra e
 *   sotto), con menu, ricerca, lingua e salvati. Tutto con `transform`: nessun elemento della
 *   pagina si sposta, quindi niente CLS.
 * - Resta visibile se dentro c'è il focus o un menu aperto; col Tab ricompare da sola.
 * - Dopo un clic su un link interno alla pagina (#…) non ricompare per un attimo, così non copre
 *   il titolo su cui si arriva (gli `scroll-mt-*` dei giorni e delle sezioni restano validi).
 *
 * Server e primo disegno del client partono entrambi da «cima»: nessuna differenza di
 * idratazione; lo scorrimento si legge solo negli effetti.
 */
export function Testata({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/'
  const home = canonico(pathname).percorso === '/'
  const ref = useRef<HTMLElement>(null)
  const [stato, setStato] = useState<Stato>('cima')
  const [trasparente, setTrasparente] = useState(true)

  useEffect(() => {
    let ultimo = window.scrollY
    let risalita = 0
    let ancoraFino = 0
    let attesa = 0

    const occupata = () => {
      const h = ref.current
      if (!h) return false
      // focus da tastiera dentro la testata, menu mobile o tendine aperte: non si nasconde
      return !!h.querySelector(':focus-visible, [aria-expanded="true"]')
    }

    const aggiorna = () => {
      attesa = 0
      const y = window.scrollY
      const delta = y - ultimo
      ultimo = y
      setTrasparente(y < TRASPARENTE_FINO)
      if (y < CIMA) {
        risalita = 0
        setStato('cima')
        return
      }
      if (delta > 0) {
        risalita = 0
        if (!occupata()) setStato('nascosta')
      } else if (delta < 0) {
        risalita -= delta
        if (risalita >= RISALITA && performance.now() > ancoraFino) setStato('compatta')
      }
    }
    const alloScorrimento = () => {
      if (!attesa) attesa = requestAnimationFrame(aggiorna)
    }
    const alClic = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (a && a.pathname === location.pathname) allAncora()
    }
    const allAncora = () => {
      ancoraFino = performance.now() + PAUSA_ANCORA
    }
    const alFocus = (e: FocusEvent) => {
      if (window.scrollY >= CIMA && ref.current?.contains(e.target as Node)) setStato('compatta')
    }

    aggiorna()
    window.addEventListener('scroll', alloScorrimento, { passive: true })
    window.addEventListener('hashchange', allAncora)
    document.addEventListener('click', alClic, true)
    document.addEventListener('focusin', alFocus)
    return () => {
      cancelAnimationFrame(attesa)
      window.removeEventListener('scroll', alloScorrimento)
      window.removeEventListener('hashchange', allAncora)
      document.removeEventListener('click', alClic, true)
      document.removeEventListener('focusin', alFocus)
    }
  }, [pathname])

  // Stato e altezza della testata su <html>: le barre sticky in cima (giorni, filtri) scendono
  // sotto la testata quando è visibile invece di finirci sotto (globals.css, .sotto-testata).
  useEffect(() => {
    document.documentElement.dataset.testata = stato
  }, [stato])
  useEffect(() => {
    const h = ref.current
    if (!h) return
    const misura = () => document.documentElement.style.setProperty('--testata-h', `${h.offsetHeight}px`)
    misura()
    const ro = new ResizeObserver(misura)
    ro.observe(h)
    return () => {
      ro.disconnect()
      delete document.documentElement.dataset.testata
    }
  }, [])

  return (
    <header
      ref={ref}
      data-stato={stato}
      data-trasparente={home && stato === 'cima' && trasparente ? 'true' : 'false'}
      /* pt/pl/pr env(): con viewport-fit=cover la testata fissa della Home sta sotto la tacca; quella
         sticky prende i margini laterali dal body (globals.css, blocco «mobile-native») */
      className={`testata top-0 z-40 border-b pt-[env(safe-area-inset-top)] ${home ? 'testata-home fixed inset-x-0 pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]' : 'sticky'}`}
    >
      {children}
    </header>
  )
}
