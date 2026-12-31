'use client'

import NextLink from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { ChevronDown } from 'lucide-react'
import { track } from '@vercel/analytics'
import { Bandiera } from './Bandiera'
import { LINGUE_PUBBLICATE, LOCALE, type Lingua } from '@/lib/i18n/config'
import { canonico, localizza } from '@/lib/i18n/percorsi'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { usePaginaNonTrovata } from '@/lib/i18n/NonTrovata'

// Nel menu ogni lingua si chiama col suo nome, nella lingua stessa (con lang sul link), come chiede
// WCAG 3.1.2; il bottone dice cosa fa e qual è la lingua attuale.
const ETICHETTA: Record<Lingua, { nav: string; corrente: string; scegli: string }> = {
  en: { nav: 'Language', corrente: 'current language', scegli: 'Change language' },
  it: { nav: 'Lingua', corrente: 'lingua attuale', scegli: 'Cambia lingua' },
  es: { nav: 'Idioma', corrente: 'idioma actual', scegli: 'Cambiar idioma' },
}

function ricordaLingua(l: Lingua) {
  try {
    document.cookie = `lingua=${l}; path=/; max-age=31536000; samesite=lax`
  } catch {}
}

/**
 * Bandierina della lingua corrente nell'header: è un bottone che apre un piccolo menu con le altre
 * due lingue (bandiera e nome, ciascuno con il suo `lang`). Frecce su/giù tra le voci, Esc chiude e
 * riporta il focus al bottone, Tab o un clic fuori chiudono.
 * Ogni voce porta alla stessa pagina nell'altra lingua, con filtri (?…) e ancora (#…).
 * Ricorda la scelta in un cookie, ma il sito non reindirizza mai da solo in base al browser.
 * Su una 404 porta alla home dell'altra lingua (fallback esplicito, mai un altro 404).
 *
 * Durante il rendering sul server `usePathname()` restituisce la rotta interna dopo la riscrittura del
 * proxy (/en/viaggi/…): `canonico()` la riconosce. Prima no, e l'HTML conteneva /it/en/… e /es/en/…
 * (404 con clic centrale, «apri in nuova scheda», crawler e prima dell'idratazione).
 */
export function SelettoreLingua({
  className = '',
  apriVerso = 'destra',
  inLinea = false,
}: {
  className?: string
  apriVerso?: 'destra' | 'sinistra'
  /** Nel menu del telefono: le tre lingue una accanto all'altra, senza tendina (che sbordava sotto). */
  inLinea?: boolean
}) {
  const lingua = useLingua()
  const pathname = usePathname() ?? '/'
  const router = useRouter()
  const nonTrovata = usePaginaNonTrovata()
  const { percorso } = canonico(pathname)
  const id = useId()
  const [aperto, setAperto] = useState(false)
  const radice = useRef<HTMLDivElement>(null)
  const bottone = useRef<HTMLButtonElement>(null)
  const voci = useRef<(HTMLAnchorElement | null)[]>([])

  // clic fuori: chiude
  useEffect(() => {
    if (!aperto) return
    function fuori(e: PointerEvent) {
      if (radice.current && !radice.current.contains(e.target as Node)) setAperto(false)
    }
    document.addEventListener('pointerdown', fuori)
    return () => document.removeEventListener('pointerdown', fuori)
  }, [aperto])

  if (LINGUE_PUBBLICATE.length < 2) return null
  const t = ETICHETTA[lingua]
  const altre = LINGUE_PUBBLICATE.filter((l) => l !== lingua)

  const destinazione = (l: Lingua) => localizza(nonTrovata ? '/' : percorso, l)

  function clic(e: MouseEvent<HTMLAnchorElement>, l: Lingua) {
    ricordaLingua(l)
    track('lingua', { da: lingua, a: l })
    if (e.type === 'click' && e.button === 0) setAperto(false)
    if (nonTrovata) return
    // tiene filtri e ancora (es. /trips?paese=giappone#giorno-3) nella nuova lingua
    const resto = location.search + location.hash
    const href = destinazione(l) + resto
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      // nuova scheda o finestra: il browser usa l'href del link, che aggiorno prima dell'azione predefinita
      e.currentTarget.setAttribute('href', href)
      return
    }
    if (!resto) return
    e.preventDefault()
    router.push(href)
  }

  function apri(primaVoce: number | null) {
    setAperto(true)
    if (primaVoce !== null) requestAnimationFrame(() => voci.current[primaVoce]?.focus())
  }

  function tastiBottone(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      apri(0)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      apri(altre.length - 1)
    } else if (e.key === 'Escape' && aperto) {
      e.stopPropagation()
      e.nativeEvent.stopImmediatePropagation()
      setAperto(false)
    }
  }

  function tastiMenu(e: KeyboardEvent<HTMLUListElement>) {
    const i = voci.current.findIndex((v) => v === document.activeElement)
    const vai = (n: number) => voci.current[(n + altre.length) % altre.length]?.focus()
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      vai(i + 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      vai(i - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      vai(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      vai(altre.length - 1)
    } else if (e.key === 'Escape') {
      // non chiude anche il menu mobile che lo contiene: si torna solo al bottone
      e.stopPropagation()
      e.nativeEvent.stopImmediatePropagation()
      setAperto(false)
      bottone.current?.focus()
    } else if (e.key === 'Tab') {
      setAperto(false)
    }
  }

  if (inLinea) {
    return (
      <nav aria-label={t.nav} className={className}>
        <ul className="grid grid-cols-3 gap-2">
          {LINGUE_PUBBLICATE.map((l) => (
            <li key={l}>
              <NextLink
                href={destinazione(l)}
                hrefLang={LOCALE[l].html}
                lang={LOCALE[l].html}
                aria-current={l === lingua ? 'true' : undefined}
                onClick={(e) => (l === lingua ? undefined : clic(e, l))}
                className={`flex min-h-12 items-center justify-center gap-2 border-2 px-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rosso ${
                  l === lingua ? 'border-ink bg-ink text-cream' : 'border-ink/25 text-ink hover:border-ink'
                }`}
              >
                <Bandiera lingua={l} />
                {LOCALE[l].nome}
              </NextLink>
            </li>
          ))}
        </ul>
      </nav>
    )
  }

  return (
    <div
      ref={radice}
      role="group"
      aria-label={t.nav}
      className={`relative flex items-center ${className}`}
      onBlur={(e) => {
        if (aperto && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setAperto(false)
      }}
    >
      <button
        ref={bottone}
        type="button"
        aria-haspopup="menu"
        aria-expanded={aperto}
        aria-controls={`${id}-menu`}
        aria-label={`${t.scegli}: ${LOCALE[lingua].nome} (${t.corrente})`}
        title={LOCALE[lingua].nome}
        onClick={() => (aperto ? setAperto(false) : apri(null))}
        onKeyDown={tastiBottone}
        className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 text-ink transition-colors duration-150 hover:text-rosso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rosso"
      >
        <Bandiera lingua={lingua} />
        <ChevronDown
          size={14}
          aria-hidden="true"
          className={`transition-transform duration-150 motion-reduce:transition-none ${aperto ? 'rotate-180' : ''}`}
        />
      </button>
      <ul
        id={`${id}-menu`}
        role="menu"
        aria-label={t.nav}
        hidden={!aperto}
        onKeyDown={tastiMenu}
        className={`menu-lingue absolute top-full z-50 mt-1 min-w-40 border-2 border-ink bg-cream py-1 text-ink shadow-[4px_4px_0_0_var(--color-ink)] ${
          apriVerso === 'destra' ? 'right-0' : 'left-0'
        }`}
      >
        {altre.map((l, i) => (
          <li key={l} role="none">
            <NextLink
              ref={(el) => {
                voci.current[i] = el
              }}
              role="menuitem"
              href={destinazione(l)}
              hrefLang={LOCALE[l].html}
              lang={LOCALE[l].html}
              onClick={(e) => clic(e, l)}
              onAuxClick={(e) => clic(e, l)}
              className="flex min-h-11 items-center gap-3 px-4 text-[0.95rem] font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-cream focus-visible:bg-ink focus-visible:text-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-rosso"
            >
              <Bandiera lingua={l} />
              {LOCALE[l].nome}
            </NextLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
