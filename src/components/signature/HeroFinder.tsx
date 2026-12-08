'use client'

import { useId, useRef, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Search } from 'lucide-react'
import Link from '@/components/ui/Link'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { localizza } from '@/lib/i18n/percorsi'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    label: 'Dove vuoi andare?',
    placeholder: 'Un Paese, una città, un’idea…',
    cerca: 'Cerca',
    tutti: (n: number) => `Esplora tutti i ${n} itinerari`,
    oppure: 'oppure',
    quiz: 'fai il quiz «Dove vado?»',
  },
  en: {
    label: 'Where do you want to go?',
    placeholder: 'A country, a city, an idea…',
    cerca: 'Search',
    tutti: (n: number) => `Explore all ${n} itineraries`,
    oppure: 'or',
    quiz: 'take the “Where should I go?” quiz',
  },
  es: {
    label: '¿Adónde quieres ir?',
    placeholder: 'Un país, una ciudad, una idea…',
    cerca: 'Buscar',
    tutti: (n: number) => `Explora los ${n} itinerarios`,
    oppure: 'o',
    quiz: 'haz el test «¿A dónde voy?»',
  },
} satisfies Record<Lingua, { label: string; placeholder: string; cerca: string; tutti: (n: number) => string; oppure: string; quiz: string }>

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream'

/**
 * Ricerca dell'apertura: un solo campo «Dove vuoi andare?» che porta all'archivio filtrato
 * (/viaggi?q=…), e sotto due link sobri, l'archivio completo e il quiz. Senza JavaScript il
 * modulo funziona lo stesso (GET su /viaggi). Durata, mese e interessi stanno nella sezione
 * «Da dove cominciare» subito sotto l'apertura (ScopertaHome).
 */
export function HeroFinder({ nViaggi }: { nViaggi: number }) {
  const lingua = useLingua()
  const t = T[lingua]
  const router = useRouter()
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  function invia(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = inputRef.current?.value.trim() ?? ''
    router.push(localizza(q ? `/viaggi?q=${encodeURIComponent(q)}` : '/viaggi', lingua))
  }

  return (
    <div className="w-full max-w-xl">
      <form role="search" action={localizza('/viaggi', lingua)} method="get" onSubmit={invia}>
        <label htmlFor={`${id}-q`} className="block text-xs font-semibold uppercase tracking-[0.2em] text-cream">
          {t.label}
        </label>
        <div className="mt-2.5 flex">
          <input
            ref={inputRef}
            id={`${id}-q`}
            name="q"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            placeholder={t.placeholder}
            className="h-14 min-w-0 flex-1 rounded-none border-2 border-r-0 border-cream bg-cream px-4 text-base text-ink placeholder:text-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream sm:px-5 sm:text-lg"
          />
          <button type="submit" className={`btn btn-primario h-14 shrink-0 ${FOCUS}`}>
            <Search size={18} aria-hidden="true" />
            <span className="max-[419px]:sr-only">{t.cerca}</span>
          </button>
        </div>
      </form>

      {/* secondari e sobri: l'archivio completo e, per chi non ha ancora un'idea, il quiz */}
      <p className="mt-3 flex flex-wrap items-center gap-x-2 text-[0.95rem] text-cream">
        <Link
          href="/viaggi"
          className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-cream/50 decoration-1 underline-offset-[6px] hover:decoration-cream ${FOCUS}`}
        >
          {t.tutti(nViaggi)}
          <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
        </Link>
        <span className="text-cream/85">{t.oppure}</span>
        <Link
          href="/dove-vado"
          className={`inline-flex min-h-11 items-center underline decoration-cream/50 decoration-1 underline-offset-[6px] hover:decoration-cream ${FOCUS}`}
        >
          {t.quiz}
        </Link>
      </p>
    </div>
  )
}
