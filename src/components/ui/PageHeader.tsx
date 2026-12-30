import Link from '@/components/ui/Link'
import { isValidElement, ViewTransition, type ReactNode } from 'react'
import { HeaderMedia, type Media } from './HeaderMedia'
import { richNodes } from './Rich'
import { linguaCorrente } from '@/lib/i18n/server'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: { briciole: 'Briciole di pane' },
  en: { briciole: 'Breadcrumb' },
  es: { briciole: 'Migas de pan' },
} satisfies Record<Lingua, Record<string, string>>

export type Crumb = { label: string; href?: string }
export type Credito = { autore: string; licenza: string; fonteUrl: string }

/** Testo semplice di un titolo (stringa, numeri, frammenti annidati), per misurarne la lunghezza. */
function testoDi(nodo: ReactNode): string {
  if (nodo == null || typeof nodo === 'boolean') return ''
  if (typeof nodo === 'string' || typeof nodo === 'number') return String(nodo)
  if (Array.isArray(nodo)) return nodo.map(testoDi).join('')
  if (isValidElement<{ children?: ReactNode }>(nodo)) return testoDi(nodo.props.children)
  return ''
}

/**
 * Scala del titolo in base alla lunghezza: i nomi brevi (Paesi, destinazioni) restano enormi, i titoli
 * lunghi scendono di corpo e allargano la riga, così anche il più lungo sta in 3-4 righe su desktop e
 * 5-6 su mobile.
 */
function scalaTitolo(lunghezza: number): string {
  // Young Serif è largo: corpi un poco sotto quelli del vecchio grotesk, stessa misura della riga.
  if (lunghezza <= 32) return 'text-[clamp(2.4rem,4.6vw,4.5rem)] max-w-[18ch]'
  if (lunghezza <= 56) return 'text-[clamp(2rem,3.6vw,3.4rem)] max-w-[22ch]'
  return 'text-[clamp(1.8rem,2.9vw,2.75rem)] max-w-[28ch]'
}

/**
 * Apertura unica di tutte le pagine interne (viaggi, Paesi, destinazioni, esperienze, aree,
 * consigli, archivi, 404). Uno schema solo, in chiaro: briciole, occhiello rosso, titolo in
 * Young Serif a scala secondo la lunghezza, introduzione, dati e azioni a sinistra; a destra la
 * foto o il video vero, senza velo e senza didascalie (crediti in /crediti-fotografici). Sotto lg
 * la foto apre la pagina. Senza media diventa una testata tipografica a colonna unica.
 * Il testo parte sempre dal margine del `Container`, come il contenuto sotto.
 * Sempre chiusa da una riga spessa (border-b-2), mai testo sopra la foto: l'unica apertura
 * «cinema» è quella della Home (CinematicHero).
 */
export async function PageHeader({
  crumbs,
  eyebrow,
  badge,
  title,
  titleNote,
  lead,
  meta,
  actions,
  media,
  riquadro,
  compatto,
  timbro,
  inAlto,
  transizione,
}: {
  crumbs?: Crumb[]
  eyebrow?: ReactNode
  badge?: ReactNode
  title: ReactNode
  /** Seconda riga più piccola sotto il titolo, dentro l'H1 (nome in lingua locale, parte del titolo dopo i due punti). */
  titleNote?: ReactNode
  lead?: ReactNode
  meta?: ReactNode
  actions?: ReactNode
  media?: Media
  /** Blocco dopo l'introduzione e prima dei dati (l'«In breve» delle pagine viaggio). */
  riquadro?: ReactNode
  /**
   * Testata alta quanto il suo testo, senza l'altezza minima a tutto schermo e il vuoto sopra il titolo:
   * per le pagine con un `riquadro` che deve stare in vista senza scorrere su desktop.
   */
  compatto?: boolean
  /** Non più mostrato sotto la foto: i crediti sono raccolti in /crediti-fotografici. */
  credito?: Credito
  /** Elemento sopra l'angolo della foto (il timbro del viaggio); solo nella testata con la foto accanto. */
  timbro?: ReactNode
  luogo?: string
  /**
   * Con la foto accanto: testo allineato in alto sotto le briciole invece che spinto in basso
   * (articoli «Consigli», dove la foto è alta e il titolo restava a metà con un vuoto sopra).
   */
  inAlto?: boolean
  /**
   * Nome della transizione condivisa con la foto di una scheda (`foto-viaggio-<slug>`): navigando
   * dall'elenco la foto della scheda si allarga in quella dell'apertura. Nomi unici nella pagina.
   */
  transizione?: string
}) {
  const lingua = await linguaCorrente()
  const briciole = crumbs && crumbs.length > 0 && (
    <nav aria-label={T[lingua].briciole} className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-stone">
      {crumbs.map((c, i) => (
        <span key={`${c.label}-${i}`} className="inline-flex min-w-0 max-w-full items-center gap-1.5">
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.href ? (
            <Link href={c.href} className="py-1 underline-offset-2 hover:underline hover:text-rosso">
              {c.label}
            </Link>
          ) : (
            <span aria-current="page" className="inline-block min-w-0 max-w-[22ch] truncate align-bottom text-ink sm:max-w-[48ch]" title={c.label}>
              {c.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
  // Stessa scansione in tutte le testate: etichetta → titolo 12 px → introduzione 24 px → dati e azioni 32 px.
  // Le distanze stanno sull'elemento che segue, così una testata senza etichetta non si porta dietro il vuoto.
  const corpo = (
    <div>
      {(eyebrow || badge) && (
        <div className="mb-3 flex flex-wrap items-center gap-3">
          {eyebrow && <p className="occhiello">{eyebrow}</p>}
          {badge}
        </div>
      )}
      <h1 className={`entra-guida font-display text-balance text-ink ${scalaTitolo(testoDi(title).length)}`}>
        {title}
        {titleNote && (
          <span className="mt-3 block max-w-[46ch] font-sans text-lg font-normal leading-snug tracking-normal text-pretty text-stone sm:text-xl">{titleNote}</span>
        )}
      </h1>
      {lead && <div className="entra-segue mt-6 max-w-[52ch] text-lg leading-relaxed text-stone">{lead}</div>}
      {riquadro && <div className="entra-coda mt-8">{riquadro}</div>}
      {meta && <div className="entra-coda mt-8 border-t border-ink/15 pt-6">{meta}</div>}
      {actions && <div className="entra-coda mt-8 flex flex-wrap items-center gap-6">{actions}</div>}
    </div>
  )

  if (!media) {
    return (
      <section className="entra-pagina border-b-2 border-ink">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
          {briciole}
          <div className={briciole ? 'mt-8' : ''}>{corpo}</div>
        </div>
      </section>
    )
  }

  const riquadroMedia = (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark sm:aspect-[16/9] lg:aspect-auto lg:flex-1">
      <HeaderMedia media={media} />
      {timbro}
    </div>
  )

  // Testo su fondo chiaro con la foto accanto: briciole in alto, testo in basso (o in alto con `inAlto`).
  // A sinistra il testo parte dal margine del Container (72rem + 2rem di respiro), non dal bordo della finestra.
  return (
    <section className={`entra-pagina grid grid-cols-1 border-b-2 border-ink lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] ${compatto ? '' : 'lg:min-h-[min(46rem,calc(100dvh-4rem))]'}`}>
      <div className={`flex flex-col px-6 pb-12 pt-8 sm:px-8 sm:pt-10 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12 ${compatto ? 'lg:pb-10' : 'lg:pb-14'}`}>
        {briciole}
        <div className={`${inAlto ? '' : 'lg:mt-auto'} ${briciole ? (compatto || inAlto ? 'mt-6 lg:pt-6' : 'mt-8 lg:pt-12') : ''}`}>{corpo}</div>
      </div>
      {/* sotto lg la foto apre la pagina (prima arrivava dopo titolo, sintesi e «In breve», a schermate di distanza) */}
      <figure className="relative order-first m-0 flex flex-col border-b-2 border-ink lg:order-none lg:border-b-0">
        {transizione ? (
          // la foto della scheda dell'elenco diventa questa (TripCard, stesso nome): solo con la foto ferma
          <ViewTransition name={transizione} share="foto-viaggio" default="none">
            {riquadroMedia}
          </ViewTransition>
        ) : (
          riquadroMedia
        )}
      </figure>
    </section>
  )
}

/** Riga di dati brevi sotto il titolo (periodo, durata, budget…). */
export function HeaderFacts({ items }: { items: { label: string; value?: ReactNode }[] }) {
  const pieni = items.filter((i) => i.value)
  if (!pieni.length) return null
  const lunghi = pieni.some((i) => typeof i.value === 'string' && i.value.length > 70)
  return (
    <dl className={`grid gap-x-8 gap-y-5 ${lunghi ? 'sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
      {pieni.map((i) => (
        <div key={i.label}>
          <dt className="text-xs font-semibold uppercase tracking-wider text-stone">{i.label}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-ink">{typeof i.value === 'string' ? richNodes(i.value) : i.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Azione primaria piena rossa + secondaria sottolineata, come nella Home. */
export function HeaderAction({ href, children, secondary }: { href: string; children: ReactNode; secondary?: boolean }) {
  return secondary ? (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-ink underline decoration-rosso decoration-2 underline-offset-[6px] hover:text-rosso"
    >
      {children}
    </Link>
  ) : (
    <Link
      href={href}
      className="btn btn-primario"
    >
      {children}
    </Link>
  )
}
