'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { Marchio } from '@/components/Marchio'
import { canonico } from '@/lib/i18n/percorsi'

/*
 * Apertura del sito ispirata a Franco Maria Ricci: una griglia di riquadri con le filigrane
 * dei Paesi che si alternano, e al centro il marchio.
 *
 * Solo nella Home e solo se la visita comincia dalla Home: chi arriva da Google su un viaggio
 * entra subito nella pagina (audit UX P1). Arriva già nell'HTML del server, resta ~0,7 s e
 * sfuma in 0,3 s, senza aspettare l'evento `load`: in tutto circa un secondo, poi il video.
 * Uno script in linea, eseguito prima che il browser disegni, la nasconde subito se è già
 * stata vista nella sessione o con «riduci movimento», così il sito non lampeggia.
 * `?intro=colore|bn` la forza (sempre e solo in Home).
 */

/** Millisecondi sullo schermo, contati da quando è arrivato l'HTML; poi la sfumatura. */
const DURATA = 700
const SFUMATURA = 300
const CELLE = 160 // abbastanza per coprire uno schermo grande; quelle in più restano fuori vista

const FILTRI = {
  colore: 'saturate(1.5) contrast(1.35) brightness(0.92)',
  bn: 'grayscale(1) contrast(2.4) brightness(0.72)',
}


function daSaltare() {
  try {
    const q = new URLSearchParams(location.search).get('intro')
    const forzata = q === 'colore' || q === 'bn'
    const vista = sessionStorage.getItem('intro-vista') === '1'
    const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches
    return { salta: !forzata && (vista || ridotto), variante: forzata ? (q as 'colore' | 'bn') : null }
  } catch {
    return { salta: false, variante: null }
  }
}

const nessunaIscrizione = () => () => {}

/**
 * Le 160 celle non sono <img> ma sfondi CSS: una classe per filigrana, definita una volta sola.
 * Prima ogni pagina aveva 160 <img> nel DOM (e ~40 KB di HTML) anche quando l'apertura non
 * parte; uno sfondo dentro un elemento con display:none non viene scaricato.
 */
function stile(immagini: string[]) {
  return (
    '.if-c{display:flex;aspect-ratio:1/1;align-items:center;justify-content:center;border:.5px solid color-mix(in oklab,var(--color-ink) 10%,transparent);padding:14%}' +
    '.if-c>span{display:block;width:100%;height:100%;background-position:center;background-size:contain;background-repeat:no-repeat}' +
    (Object.keys(FILTRI) as (keyof typeof FILTRI)[]).map((v) => `#intro-filigrane[data-v=${v}] .if-c>span{filter:${FILTRI[v]}}`).join('') +
    immagini.map((src, i) => `.if-${i}{background-image:url(${JSON.stringify(src)})}`).join('')
  )
}

export function IntroFiligrane({ immagini, variante = 'colore' }: { immagini: string[]; variante?: 'colore' | 'bn' }) {
  // la pagina d'ingresso decide una volta sola: fuori dalla Home l'apertura non c'è, né ora né dopo
  const pathname = usePathname() ?? '/'
  const [stato, setStato] = useState<'visibile' | 'esce' | 'nascosta'>(() => (canonico(pathname).percorso === '/' ? 'visibile' : 'nascosta'))
  const inHome = stato !== 'nascosta'
  // variante forzata con ?intro=colore|bn: letta dall'URL nel browser (sul server e nell'idratazione vale la prop)
  const forzataUrl = useSyncExternalStore(nessunaIscrizione, () => daSaltare().variante, () => null)
  const scelta = forzataUrl ?? variante
  // disposizione iniziale fissa (uguale su server e browser), poi cambia a caso
  const [celle, setCelle] = useState(() => Array.from({ length: CELLE }, (_, k) => (k * 7) % immagini.length))

  useEffect(() => {
    if (!inHome) {
      // ingresso da un'altra pagina: l'apertura conta come vista, tornando in Home non compare
      try {
        sessionStorage.setItem('intro-vista', '1')
      } catch {}
      return
    }
    const { salta } = daSaltare()
    if (salta) {
      // lo script in linea l'ha già nascosta prima del primo disegno: qui si toglie solo dal DOM,
      // in un callback (niente setState sincrono nell'effetto, regola react-hooks/set-state-in-effect)
      const via = setTimeout(() => setStato('nascosta'), 0)
      return () => clearTimeout(via)
    }
    try {
      sessionStorage.setItem('intro-vista', '1')
    } catch {}

    const giro = setInterval(() => {
      setCelle((prima) => {
        const dopo = [...prima]
        for (let k = 0; k < 12; k++) dopo[Math.floor(Math.random() * dopo.length)] = Math.floor(Math.random() * immagini.length)
        return dopo
      })
    }, 140)

    // esce dopo DURATA ms da quando è arrivato l'HTML (cioè da quando è sullo schermo), senza
    // aspettare il caricamento di immagini e video
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const inizio = nav?.responseStart ?? 0
    const esci = () => setStato((s) => (s === 'visibile' ? 'esce' : s))
    const limite = setTimeout(esci, Math.max(0, DURATA - (performance.now() - inizio)))
    const tasto = (e: KeyboardEvent) => e.key === 'Escape' && esci()
    addEventListener('keydown', tasto)

    return () => {
      clearInterval(giro)
      clearTimeout(limite)
      removeEventListener('keydown', tasto)
    }
  }, [immagini.length, inHome])

  // ferma il giro delle filigrane appena inizia la sfumatura, poi toglie tutto
  useEffect(() => {
    if (stato !== 'esce') return
    const t = setTimeout(() => setStato('nascosta'), SFUMATURA)
    return () => clearTimeout(t)
  }, [stato])

  if (stato === 'nascosta') return null
  return (
      <div
        id="intro-filigrane"
        data-v={scelta}
        aria-hidden="true"
        suppressHydrationWarning
        onClick={() => setStato('esce')}
        className="intro-filigrane fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-carta transition-opacity ease-out"
        style={{ opacity: stato === 'esce' ? 0 : 1, transitionDuration: `${SFUMATURA}ms`, pointerEvents: stato === 'esce' ? 'none' : undefined }}
      >
        <style>{stile(immagini)}</style>
        <div className="grid h-full w-full grid-cols-[repeat(auto-fill,minmax(92px,1fr))] content-start sm:grid-cols-[repeat(auto-fill,minmax(128px,1fr))]">
          {/* niente <img> né preload: con l'apertura già nascosta (display:none) le filigrane non si scaricano */}
          {celle.map((i, k) => (
            <div key={k} className="if-c">
              <span className={`if-${i}`} />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <div className="border-2 border-ink bg-carta px-8 py-6 text-center shadow-[8px_8px_0_var(--color-ink)] sm:px-14 sm:py-9">
            <p className="text-[clamp(1.9rem,6vw,4.5rem)] leading-none text-ink">
              <Marchio />
            </p>
          </div>
        </div>
      </div>
  )
}
