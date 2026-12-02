'use client'

import { Children, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'

const T = {
  it: { prima: 'Indietro', dopo: 'Avanti' },
  en: { prima: 'Previous', dopo: 'Next' },
  es: { prima: 'Anterior', dopo: 'Siguiente' },
} as const

// Seme del mescolamento: uno per caricamento della pagina, così l'ordine resta fermo mentre si
// scorre e cambia alla visita successiva. Sul server non c'è (ordine originale, buono per l'HTML).
let seme: number | null = null
const nessunaIscrizione = () => () => {}
const semeClient = () => (seme ??= Math.floor(Math.random() * 2 ** 31))
const semeServer = () => null

/** Permutazione di n elementi da un seme (mulberry32 + Fisher-Yates): stessa per lo stesso seme. */
function permutazione(n: number, s: number) {
  let a = s
  const caso = () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const ordine = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(caso() * (i + 1))
    ;[ordine[i], ordine[j]] = [ordine[j], ordine[i]]
  }
  return ordine
}

/**
 * Fila di card che scorre in orizzontale, con le frecce e una barra che mostra a che punto
 * si è. Sul telefono si scorre col dito; le card si fermano allineate (scroll-snap).
 * Con `mescola` l'ordine delle card cambia a ogni visita: il server manda l'ordine originale,
 * il browser lo rimescola subito dopo l'idratazione (useSyncExternalStore, niente mismatch).
 */
export function BinarioCard({ children, etichetta, mescola = false }: { children: ReactNode; etichetta: string; mescola?: boolean }) {
  const lingua = useLingua()
  const t = T[lingua]
  const binario = useRef<HTMLDivElement>(null)
  const s = useSyncExternalStore(nessunaIscrizione, semeClient, semeServer)
  const figli = Children.toArray(children)
  const ordinati = mescola && s !== null ? permutazione(figli.length, s).map((i) => figli[i]) : figli
  const [avanzamento, setAvanzamento] = useState({ inizio: 0, larghezza: 1 })
  const [estremi, setEstremi] = useState({ primo: true, ultimo: false })

  useEffect(() => {
    const el = binario.current
    if (!el) return
    const aggiorna = () => {
      const max = el.scrollWidth - el.clientWidth
      const larghezza = el.scrollWidth ? el.clientWidth / el.scrollWidth : 1
      setAvanzamento({ inizio: max > 0 ? (el.scrollLeft / max) * (1 - larghezza) : 0, larghezza })
      setEstremi({ primo: el.scrollLeft < 8, ultimo: el.scrollLeft > max - 8 })
    }
    aggiorna()
    el.addEventListener('scroll', aggiorna, { passive: true })
    addEventListener('resize', aggiorna)
    return () => {
      el.removeEventListener('scroll', aggiorna)
      removeEventListener('resize', aggiorna)
    }
  }, [])

  const sposta = (verso: 1 | -1) => {
    const el = binario.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const passo = card ? card.offsetWidth + 20 : el.clientWidth * 0.8
    const ridotto = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: verso * passo, behavior: ridotto ? 'auto' : 'smooth' })
  }

  const freccia =
    'inline-flex size-11 items-center justify-center border-2 border-ink bg-cream text-ink transition-[background-color,color,transform] duration-150 hover:bg-ink hover:text-cream active:translate-y-px disabled:pointer-events-none disabled:opacity-30'

  return (
    <div>
      <div
        ref={binario}
        role="region"
        aria-label={etichetta}
        tabIndex={0}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pb-4 pt-2 motion-safe:scroll-smooth sm:-mx-8 sm:scroll-px-8 sm:px-8 [scrollbar-width:none] focus-visible:-outline-offset-2 [&::-webkit-scrollbar]:hidden"
      >
        {ordinati.map((figlio, i) => (
          <div
            key={typeof figlio === 'object' && figlio !== null && 'key' in figlio && figlio.key != null ? figlio.key : i}
            className="flex w-[82%] shrink-0 snap-start sm:w-[22rem] [&>*]:w-full"
          >
            {figlio}
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-5">
        <div className="relative h-[3px] flex-1 bg-alpine/10" aria-hidden>
          <div
            className="absolute inset-y-0 bg-rosso transition-[left] duration-150 ease-out"
            style={{ left: `${avanzamento.inizio * 100}%`, width: `${avanzamento.larghezza * 100}%` }}
          />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => sposta(-1)} disabled={estremi.primo} aria-label={t.prima} className={freccia}>
            <ArrowLeft size={18} aria-hidden />
          </button>
          <button type="button" onClick={() => sposta(1)} disabled={estremi.ultimo} aria-label={t.dopo} className={freccia}>
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}
