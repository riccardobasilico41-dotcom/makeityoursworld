'use client'

import { useEffect } from 'react'
import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'
import { track } from '@vercel/analytics'

/**
 * Vercel Web Analytics (senza cookie) più due eventi raccolti con un solo ascoltatore delegato sui clic:
 * - `pdf_guida`: clic su una guida PDF → { slug, lingua }
 * - `partner`: clic su un link verso un partner (host di SITI in src/lib/affiliazioni.ts) → { partner, pagina }
 * Gli altri eventi (quiz_completato, salva_viaggio, lingua) partono dai loro componenti.
 * Nessun dato personale: solo slug, nomi di partner e percorsi senza query string.
 */

// host → nome del partner (vale anche per i sottodomini: it.trip.com, esim.holafly.com…)
const PARTNER: [string, string][] = [
  ['booking.com', 'booking'],
  ['trip.com', 'trip.com'],
  ['getyourguide.', 'getyourguide'],
  ['viator.com', 'viator'],
  ['amazon.', 'amazon'],
  ['amzn.to', 'amazon'],
  ['heymondo.', 'heymondo'],
  ['airalo.com', 'airalo'],
  ['holafly.com', 'holafly'],
  ['discovercars.com', 'discovercars'],
  ['skyscanner.', 'skyscanner'],
]

const ADMIN = /^\/(?:[a-z]{2}\/)?admin(?:\/|$)/

/** Toglie query string e ancora (il quiz /dove-vado mette le risposte nella query) e scarta l'area admin. */
function primaDiInviare(evento: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const u = new URL(evento.url)
    if (ADMIN.test(u.pathname)) return null
    return { ...evento, url: u.origin + u.pathname }
  } catch {
    return evento
  }
}

function nomePartner(host: string): string | null {
  const h = host.toLowerCase()
  return PARTNER.find(([pezzo]) => h.includes(pezzo))?.[1] ?? null
}

const corto = (s: string) => s.slice(0, 100)

export function TracciaEventi() {
  useEffect(() => {
    function clic(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      let u: URL
      try {
        u = new URL(a.href, location.href)
      } catch {
        return
      }
      if (ADMIN.test(location.pathname)) return

      if (u.origin === location.origin && (u.pathname.endsWith('.pdf') || u.pathname.includes('/guide-pdf/'))) {
        const parti = u.pathname.split('/').filter(Boolean)
        const file = parti[parti.length - 1] ?? ''
        const i = parti.indexOf('guide-pdf')
        const lingua = i >= 0 && parti.length - i > 2 ? parti[i + 1] : 'it'
        track('pdf_guida', { slug: corto(file.replace(/\.pdf$/i, '')), lingua: corto(lingua) })
        return
      }

      if (u.origin !== location.origin) {
        const partner = nomePartner(u.hostname)
        if (partner) track('partner', { partner, pagina: corto(location.pathname) })
      }
    }
    // auxclick: anche il clic centrale (apri in nuova scheda)
    document.addEventListener('click', clic, true)
    document.addEventListener('auxclick', clic, true)
    return () => {
      document.removeEventListener('click', clic, true)
      document.removeEventListener('auxclick', clic, true)
    }
  }, [])

  return <Analytics beforeSend={primaDiInviare} />
}
