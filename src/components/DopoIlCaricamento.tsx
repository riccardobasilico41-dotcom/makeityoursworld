'use client'

import { useEffect, useState, type ReactNode } from 'react'

const GESTI = ['scroll', 'pointerdown', 'keydown', 'touchstart'] as const

/**
 * Mostra i figli solo a pagina caricata e con il browser libero. Serve alle decorazioni
 * pesanti (le filigrane pesano fino a 500 KB l'una): scaricate subito rubavano banda alla
 * foto di copertina e ritardavano il primo disegno della pagina.
 *
 * `mobileAlPrimoGesto`: sui telefoni (sotto 640 px) aspetta anche il primo gesto (scorrere,
 * toccare, un tasto). Una decorazione grande che compare da sola a pagina ferma diventava
 * l'elemento LCP (filigrana a 4,1 s); dopo il primo gesto il browser non misura più l'LCP.
 * `alPrimoGesto`: lo stesso su tutti gli schermi (su desktop la filigrana era l'LCP, 1,35 s,
 * nel viaggio Messico island hopping: audit del 29/12).
 */
export function DopoIlCaricamento({
  children,
  mobileAlPrimoGesto = false,
  alPrimoGesto = false,
}: {
  children: ReactNode
  mobileAlPrimoGesto?: boolean
  alPrimoGesto?: boolean
}) {
  const [pronto, setPronto] = useState(false)
  useEffect(() => {
    let annullato = false
    const via = () => {
      const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number })
        .requestIdleCallback
      if (idle) idle(() => !annullato && setPronto(true), { timeout: 2500 })
      else setTimeout(() => !annullato && setPronto(true), 300)
    }
    const dopoIlCarico = () => {
      if (document.readyState === 'complete') via()
      else window.addEventListener('load', via, { once: true })
    }
    const gesto = () => {
      GESTI.forEach((g) => window.removeEventListener(g, gesto))
      dopoIlCarico()
    }
    if (alPrimoGesto || (mobileAlPrimoGesto && window.matchMedia('(max-width: 639px)').matches)) {
      GESTI.forEach((g) => window.addEventListener(g, gesto, { once: true, passive: true }))
    } else dopoIlCarico()
    return () => {
      annullato = true
      window.removeEventListener('load', via)
      GESTI.forEach((g) => window.removeEventListener(g, gesto))
    }
  }, [mobileAlPrimoGesto, alPrimoGesto])
  return pronto ? <>{children}</> : null
}
