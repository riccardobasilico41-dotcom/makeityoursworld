'use client'

import Link from '@/components/ui/Link'
import { ArrowRight } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'
import { RICERCHE_POPOLARI } from '@/lib/ricerca'

const T = {
  it: {
    nessuno: 'Nessun risultato per',
    prova: 'Prova con una di queste',
    altrimenti: 'Oppure',
    archivio: (q: string) => `Cerca «${q}» nell'archivio dei viaggi`,
    quiz: 'Fai il quiz «Dove vado?»',
    destinazioni: 'Sfoglia le destinazioni',
  },
  en: {
    nessuno: 'No results for',
    prova: 'Try one of these',
    altrimenti: 'Or',
    archivio: (q: string) => `Search “${q}” in the trip archive`,
    quiz: 'Take the “Where should I go?” quiz',
    destinazioni: 'Browse the destinations',
  },
  es: {
    nessuno: 'Ningún resultado para',
    prova: 'Prueba con una de estas',
    altrimenti: 'O bien',
    archivio: (q: string) => `Buscar «${q}» en el archivo de viajes`,
    quiz: 'Haz el test «¿A dónde voy?»',
    destinazioni: 'Explora los destinos',
  },
} satisfies Record<Lingua, Record<string, string | ((q: string) => string)>>

/**
 * Ricerca senza risultati (pannello e pagina /cerca): le ricerche popolari, l'archivio dei viaggi
 * con la stessa parola, il quiz e le destinazioni. Nel pannello le ricerche popolari riempiono il
 * campo (`scegli`); nella pagina sono link a /cerca?q=, così funzionano anche senza JavaScript.
 */
export function RicercaVuota({ q, scegli, chiudi }: { q: string; scegli?: (q: string) => void; chiudi?: () => void }) {
  const lingua = useLingua()
  const t = T[lingua]
  const chip = 'chip'
  return (
    <div className={scegli ? 'px-5 py-8' : ''}>
      {q && (
        <p className="mb-6 text-stone">
          {t.nessuno} <span className="font-semibold text-ink">&ldquo;{q}&rdquo;</span>
        </p>
      )}
      <p className="occhiello">{t.prova}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {RICERCHE_POPOLARI[lingua].map((p) => (
          <li key={p}>
            {scegli ? (
              <button type="button" onClick={() => scegli(p)} className={chip}>
                {p}
              </button>
            ) : (
              <Link href={`/cerca?q=${encodeURIComponent(p)}`} className={chip}>
                {p}
              </Link>
            )}
          </li>
        ))}
      </ul>
      <p className="occhiello mt-8">{t.altrimenti}</p>
      <ul className="mt-3 space-y-2">
        {[
          ...(q ? [{ href: `/viaggi?q=${encodeURIComponent(q)}`, testo: t.archivio(q) }] : []),
          { href: '/dove-vado', testo: t.quiz },
          { href: '/destinazioni', testo: t.destinazioni },
        ].map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={chiudi}
              className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-rosso"
            >
              {l.testo}
              <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
