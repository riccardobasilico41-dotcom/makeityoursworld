'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { BedDouble, ChevronDown, FileDown, Map as MapIcon, X } from 'lucide-react'
import { RouteLine } from './RouteLine'
import { MiniMappaRotta } from './rotta-client'
import { useAncoraAttiva } from './useAncoraAttiva'
import type { PuntoTappa } from './geo'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { etichetta } from '@/lib/i18n/etichette'
import type { Lingua } from '@/lib/i18n/config'

const T = {
  it: {
    indice: 'Indice della pagina',
    inQuestaPagina: 'In questa pagina',
    di: (n: number | string, tot: number, u: string) => `${u} ${n} di ${tot}`,
    sezioni: 'Sezioni',
    indiceBreve: 'Indice',
    mappa: 'Mappa',
    chiudiMappa: 'Chiudi la mappa',
    tappaDelGiorno: 'Tappa del giorno',
    nessunaTappa: 'Questo giorno non ha una tappa sulla mappa.',
    mappaCompleta: 'Vai alla rotta completa',
  },
  en: {
    indice: 'Page index',
    inQuestaPagina: 'On this page',
    di: (n: number | string, tot: number, u: string) => `${u} ${n} of ${tot}`,
    sezioni: 'Sections',
    indiceBreve: 'Index',
    mappa: 'Map',
    chiudiMappa: 'Close the map',
    tappaDelGiorno: "Today's stop",
    nessunaTappa: 'This day has no stop on the map.',
    mappaCompleta: 'Go to the full route',
  },
  es: {
    indice: 'Índice de la página',
    inQuestaPagina: 'En esta página',
    di: (n: number | string, tot: number, u: string) => `${u} ${n} de ${tot}`,
    sezioni: 'Secciones',
    indiceBreve: 'Índice',
    mappa: 'Mapa',
    chiudiMappa: 'Cerrar el mapa',
    tappaDelGiorno: 'Parada del día',
    nessunaTappa: 'Este día no tiene una parada en el mapa.',
    mappaCompleta: 'Ir a la ruta completa',
  },
} satisfies Record<Lingua, Record<string, string | ((n: number | string, tot: number, u: string) => string)>>

export type VoceGiorno = { numero: string; id: string; data?: string; luogo: string }
export type VoceSezione = { href: string; label: string }

/**
 * Indice compatto per telefono e tablet (sotto `lg`, dove c'è l'indice laterale): una barra
 * sticky in cima all'articolo con «Giorno 3 di 12 · Kamakura ▾» e un pulsante «Mappa».
 * Il primo apre l'elenco dei giorni e delle sezioni, il secondo la rotta con la tappa del
 * giorno evidenziata. Entrambi si aprono sotto la barra, senza bloccare la pagina: si
 * continua a scorrere e la tappa segue il giorno che si legge. Prima era una fila di
 * pulsanti «G1 G2 G3…» valida solo dentro i giorni.
 */
export function GiorniBarraMobile({
  giorni,
  sezioni,
  unitaLabel = 'Giorno',
  tappe,
  tappeGiorni,
  paeseSlug,
  rottaSlug,
  pdf,
  prenota,
}: {
  giorni: VoceGiorno[]
  sezioni: VoceSezione[]
  unitaLabel?: string
  tappe: PuntoTappa[]
  /** Per ogni giorno, gli indici delle sue tappe in `tappe` (vedi `tappeDeiGiorni`). */
  tappeGiorni: number[][]
  paeseSlug: string
  /** slug del viaggio, se ha la mappa vera della rotta (src/lib/mappa-rotta.ts): al posto della linea astratta */
  rottaSlug?: string
  /**
   * Guida PDF del viaggio: un quadrato con l'icona nella barra, così si scarica da qualunque punto
   * della pagina senza tornare in cima. `etichetta` è il nome accessibile completo (lingua e peso).
   */
  pdf?: { href: string; lingua: Lingua; etichetta: string }
  /**
   * «Prenota»: ancora al riquadro dei link di prenotazione dopo «In breve» (#prenota). Sta fermo
   * all'inizio della fila dei capitoli, fuori dallo scorrimento, così è sempre a un tocco.
   */
  prenota?: { href: string; etichetta: string }
}) {
  const lingua = useLingua()
  const t = T[lingua]
  const unita = etichetta(unitaLabel, lingua)
  const [aperto, setAperto] = useState<'indice' | 'mappa' | null>(null)
  const pannelloId = useId()
  const barraRef = useRef<HTMLDivElement>(null)
  const elencoRef = useRef<HTMLOListElement>(null)

  const giorno = useAncoraAttiva(
    giorni.map((g) => g.id),
    'itinerario-giorno-per-giorno',
  )
  const sezione = useAncoraAttiva(sezioni.map((s) => s.href.slice(1)))
  const evidenzia = giorno >= 0 ? (tappeGiorni[giorno] ?? []) : []

  // Esc chiude; un tocco fuori dalla barra chiude l'elenco (la mappa resta finché non la si chiude)
  useEffect(() => {
    if (!aperto) return
    const tasto = (e: KeyboardEvent) => e.key === 'Escape' && setAperto(null)
    const fuori = (e: PointerEvent) => {
      if (aperto === 'indice' && barraRef.current && !barraRef.current.contains(e.target as Node)) setAperto(null)
    }
    document.addEventListener('keydown', tasto)
    document.addEventListener('pointerdown', fuori)
    return () => {
      document.removeEventListener('keydown', tasto)
      document.removeEventListener('pointerdown', fuori)
    }
  }, [aperto])

  // quanto della pagina è stato letto: una linea rossa sul bordo basso della barra
  const lineaRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let raf = 0
    const aggiorna = () => {
      raf = 0
      const tot = document.documentElement.scrollHeight - window.innerHeight
      const q = tot > 0 ? Math.min(1, Math.max(0, window.scrollY / tot)) : 0
      if (lineaRef.current) lineaRef.current.style.transform = `scaleX(${q})`
    }
    const su = () => {
      if (!raf) raf = requestAnimationFrame(aggiorna)
    }
    aggiorna()
    window.addEventListener('scroll', su, { passive: true })
    window.addEventListener('resize', su)
    return () => {
      window.removeEventListener('scroll', su)
      window.removeEventListener('resize', su)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // la fila dei capitoli scorre da sola fino a quello che si sta leggendo
  const capitoliRef = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const fila = capitoliRef.current
    const voce = sezione >= 0 ? (fila?.children[sezione] as HTMLElement | undefined) : undefined
    if (!fila || !voce) return
    fila.scrollTo({ left: voce.offsetLeft - fila.clientLeft - parseFloat(getComputedStyle(fila).paddingLeft), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [sezione])

  // all'apertura, il giorno corrente è già in vista nell'elenco
  useEffect(() => {
    if (aperto !== 'indice' || giorno < 0) return
    const voce = elencoRef.current?.children[giorno] as HTMLElement | undefined
    voce?.scrollIntoView({ block: 'nearest' })
  }, [aperto, giorno])

  if (giorni.length === 0 && sezioni.length === 0) return null

  const corrente = giorno >= 0 ? giorni[giorno] : undefined
  // il capitolo si legge già nella fila sotto: qui il giorno che si legge, altrimenti «Indice»
  // numero vero del giorno («Giorno 2-4» conta come tre): il totale è l'ultimo giorno, non quante schede ci sono
  const ultimo = Number(giorni.at(-1)?.numero.split(/[-–]/).pop())
  const totale = Number.isFinite(ultimo) && ultimo >= giorni.length ? ultimo : giorni.length
  const etichettaBarra = corrente ? t.di(corrente.numero, totale, unita) : t.indiceBreve
  const haMappa = tappe.length > 0

  return (
    <div
      ref={barraRef}
      className="sotto-testata sticky top-0 z-30 -mx-6 border-y-2 border-ink bg-cream sm:-mx-8 lg:hidden"
      style={{ paddingTop: 'env(safe-area-inset-top)' }}
    >
      <nav aria-label={t.indice} className="@container flex items-stretch gap-1.5 py-1.5 px-6 sm:px-8">
        <button
          type="button"
          aria-expanded={aperto === 'indice'}
          aria-controls={pannelloId}
          onClick={() => setAperto((a) => (a === 'indice' ? null : 'indice'))}
          className="flex min-h-11 min-w-0 flex-1 items-center justify-between gap-2 border-2 border-ink bg-white px-3 text-left text-sm font-semibold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosso focus-visible:ring-offset-1"
        >
          <span className="min-w-0 truncate">
            <span className="tabular-nums">{etichettaBarra}</span>
            {corrente?.luogo && <span className="font-normal text-stone"> · {corrente.luogo}</span>}
          </span>
          <ChevronDown
            size={18}
            aria-hidden
            className={`shrink-0 text-rosso transition-transform duration-150 motion-reduce:transition-none ${aperto === 'indice' ? 'rotate-180' : ''}`}
          />
        </button>
        {pdf && (
          <a
            href={pdf.href}
            download
            type="application/pdf"
            hrefLang={pdf.lingua}
            aria-label={pdf.etichetta}
            title={pdf.etichetta}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border-2 border-ink bg-white px-2 text-rosso"
          >
            <FileDown size={18} aria-hidden />
            <span aria-hidden className="ml-1 text-xs font-bold text-ink @max-[20rem]:hidden">PDF</span>
          </a>
        )}
        {haMappa && (
          <button
            type="button"
            aria-expanded={aperto === 'mappa'}
            aria-controls={pannelloId}
            aria-label={aperto === 'mappa' ? t.chiudiMappa : t.mappa}
            onClick={() => setAperto((a) => (a === 'mappa' ? null : 'mappa'))}
            className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 border-2 px-3 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosso focus-visible:ring-offset-1 ${
              aperto === 'mappa' ? 'border-rosso bg-rosso text-cream' : 'border-ink bg-white text-ink'
            }`}
          >
            {aperto === 'mappa' ? <X size={16} aria-hidden /> : <MapIcon size={16} aria-hidden />}
            {/* con il testo ingrandito (o a 320 px) resta l'icona: l'etichetta è nell'aria-label */}
            <span aria-hidden className="@max-[20rem]:hidden">{t.mappa}</span>
          </button>
        )}
      </nav>
      {/* i capitoli a portata di pollice: si scorrono di lato, quello che si legge è pieno */}
      {(sezioni.length > 1 || prenota) && (
        <div className="flex items-start">
        {prenota && (
          <a
            href={prenota.href}
            className="mb-2 ml-6 inline-flex min-h-9 shrink-0 items-center gap-1 border border-rosso bg-rosso px-2.5 text-xs font-semibold text-cream sm:ml-8"
          >
            <BedDouble size={13} aria-hidden />
            {prenota.etichetta}
          </a>
        )}
        {sezioni.length > 1 && (
        <ul
          ref={capitoliRef}
          aria-label={t.sezioni}
          className={`relative flex min-w-0 flex-1 gap-1.5 overflow-x-auto pb-2 pr-6 [scrollbar-width:none] sm:pr-8 [&::-webkit-scrollbar]:hidden ${prenota ? 'pl-1.5' : 'pl-6 sm:pl-8'}`}
        >
          {sezioni.map((s, i) => (
            <li key={s.href} className="shrink-0">
              <a
                href={s.href}
                aria-current={i === sezione ? 'location' : undefined}
                className={`inline-flex min-h-9 items-center whitespace-nowrap border px-2.5 text-xs font-semibold transition-colors ${
                  i === sezione ? 'border-ink bg-ink text-cream' : 'border-ink/20 bg-white/60 text-ink'
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        )}
        </div>
      )}
      <div aria-hidden className="absolute inset-x-0 -bottom-0.5 h-0.5 overflow-hidden">
        <div ref={lineaRef} className="h-full origin-left bg-rosso" style={{ transform: 'scaleX(0)' }} />
      </div>

      {aperto && (
        <div
          id={pannelloId}
          className={`absolute inset-x-0 top-full max-h-[min(60vh,32rem)] overflow-y-auto overscroll-contain border-b-2 border-ink bg-cream pb-[env(safe-area-inset-bottom)]`}
        >
          {aperto === 'indice' ? (
            <div className="px-6 py-4 sm:px-8">
              {giorni.length > 0 && (
                <ol ref={elencoRef} className="divide-y divide-ink/10 border-y border-ink/10">
                  {giorni.map((g, i) => {
                    const qui = i === giorno
                    return (
                      <li key={g.id}>
                        <a
                          href={`#${g.id}`}
                          onClick={() => setAperto(null)}
                          aria-current={qui ? 'step' : undefined}
                          className={`flex min-h-11 items-center gap-3 py-2 pr-2 text-sm ${qui ? 'font-semibold text-rosso' : 'text-ink'}`}
                        >
                          <span
                            className={`inline-flex h-8 min-w-10 shrink-0 items-center justify-center border-2 px-1 text-xs font-semibold tabular-nums ${
                              qui ? 'border-rosso bg-rosso text-cream' : 'border-ink/25 bg-white text-ink'
                            }`}
                          >
                            {g.numero}
                          </span>
                          <span className="min-w-0">
                            <span className="sr-only">{unita} {g.numero}: </span>
                            {g.luogo || `${unita} ${g.numero}`}
                            {g.data && <span className="ml-1.5 text-xs font-normal tabular-nums text-stone">{g.data}</span>}
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ol>
              )}
              {sezioni.length > 0 && (
                <>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-stone/85">{t.sezioni}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {sezioni.map((s, i) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          onClick={() => setAperto(null)}
                          aria-current={i === sezione ? 'location' : undefined}
                          className={`inline-flex min-h-11 items-center border-2 px-3 text-sm font-medium ${
                            i === sezione ? 'border-rosso text-rosso' : 'border-ink/25 bg-white text-ink'
                          }`}
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ) : (
            <div className="px-6 py-4 sm:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone/85">
                {corrente ? `${t.tappaDelGiorno} · ${unita} ${corrente.numero}` : t.mappa}
              </p>
              {corrente && evidenzia.length === 0 && <p className="mt-1 text-sm text-stone">{t.nessunaTappa}</p>}
              {rottaSlug ? (
                <>
                  {evidenzia.length > 0 && (
                    <p className="mt-1 font-display text-base leading-snug text-rosso">
                      {[...new Set(evidenzia.map((i) => tappe[i]?.nome).filter(Boolean))].join(' · ')}
                    </p>
                  )}
                  <MiniMappaRotta slug={rottaSlug} evidenzia={evidenzia} subito className="mx-auto mt-3 max-w-[calc(34vh*4/3)]" />
                </>
              ) : (
              <div className="mt-3 border-2 border-ink bg-white p-3">
                <RouteLine
                  tappe={tappe}
                  paeseSlug={paeseSlug}
                  evidenzia={evidenzia}
                  strokeClassName="stroke-alpine/60"
                  labelClassName="text-alpine"
                  className="h-32"
                />
              </div>
              )}
              <a
                href="#mappa"
                onClick={() => setAperto(null)}
                className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-rosso underline underline-offset-4"
              >
                {t.mappaCompleta}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
