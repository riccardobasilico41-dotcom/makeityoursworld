import { useId } from 'react'
import type { Lingua } from '@/lib/i18n/config'

/**
 * Bandierina della lingua in SVG (niente emoji: su Windows non si vedono come bandiere).
 * Tutte in 3:2, angoli vivi, filo sottile per staccarle sia dal crema sia dal video.
 * Inglese → Regno Unito, italiano → Italia, spagnolo → Spagna (senza stemma: a 16 px
 * sarebbe una macchia). Decorative: il nome della lingua lo porta l'elemento che le contiene.
 */
export function Bandiera({ lingua, className = '' }: { lingua: Lingua; className?: string }) {
  // id unico per il ritaglio: la stessa bandiera può stare due volte nella pagina (testata e menu)
  const clip = `bandiera-uk-${useId().replace(/:/g, '')}`
  return (
    <svg
      viewBox="0 0 30 20"
      aria-hidden="true"
      focusable="false"
      className={`block h-4 w-6 shrink-0 outline outline-1 -outline-offset-1 outline-black/25 ${className}`}
    >
      {lingua === 'it' && (
        <>
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#fff" />
          <rect x="20" width="10" height="20" fill="#ce2b37" />
        </>
      )}
      {lingua === 'es' && (
        <>
          <rect width="30" height="20" fill="#aa151b" />
          <rect y="5" width="30" height="10" fill="#f1bf00" />
        </>
      )}
      {lingua === 'en' && (
        // Union Jack (60×30) ritagliata al centro in 3:2, come fanno le bandierine dei selettori
        <svg viewBox="0 0 60 30" width="30" height="20" preserveAspectRatio="xMidYMid slice">
          <clipPath id={clip}>
            <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
          </clipPath>
          <rect width="60" height="30" fill="#012169" />
          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
          <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clip})`} stroke="#c8102e" strokeWidth="4" />
          <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
          <path d="M30,0 v30 M0,15 h60" stroke="#c8102e" strokeWidth="6" />
        </svg>
      )}
    </svg>
  )
}
