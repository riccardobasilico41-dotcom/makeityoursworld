'use client'

import Image from 'next/image'
import Link from '@/components/ui/Link'
import { SIZES } from '@/lib/schede'
import { Heart, X } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'
import { togliSalvato, useIdratato, useSalvati, type TipoSalvato } from '@/lib/salvati'

const T = {
  it: {
    gruppi: { viaggio: 'Viaggi', destinazione: 'Destinazioni', esperienza: 'Esperienze' },
    vuotoTitolo: 'Non hai ancora salvato niente',
    vuotoTesto: "Tocca il cuore su un viaggio, una destinazione o un'esperienza: la ritrovi qui, pronta per organizzare il prossimo viaggio.",
    guardaViaggi: 'Guarda i viaggi',
    esplora: 'Esplora le destinazioni',
    uno: 'elemento salvato',
    molti: 'elementi salvati',
    togli: (titolo: string) => `Togli ${titolo} dai salvati`,
    togliTitle: 'Togli dai salvati',
  },
  en: {
    gruppi: { viaggio: 'Trips', destinazione: 'Destinations', esperienza: 'Experiences' },
    vuotoTitolo: "You haven't saved anything yet",
    vuotoTesto: 'Tap the heart on a trip, a destination or an experience: you will find it here, ready to plan your next trip.',
    guardaViaggi: 'Browse the trips',
    esplora: 'Explore the destinations',
    uno: 'saved item',
    molti: 'saved items',
    togli: (titolo: string) => `Remove ${titolo} from saved`,
    togliTitle: 'Remove from saved',
  },
  es: {
    gruppi: { viaggio: 'Viajes', destinazione: 'Destinos', esperienza: 'Experiencias' },
    vuotoTitolo: 'Todavía no has guardado nada',
    vuotoTesto: 'Toca el corazón en un viaje, un destino o una experiencia: lo encontrarás aquí, listo para organizar tu próximo viaje.',
    guardaViaggi: 'Ver los viajes',
    esplora: 'Explorar los destinos',
    uno: 'elemento guardado',
    molti: 'elementos guardados',
    togli: (titolo: string) => `Quitar ${titolo} de guardados`,
    togliTitle: 'Quitar de guardados',
  },
} satisfies Record<Lingua, Record<string, unknown>>

const TIPI: TipoSalvato[] = ['viaggio', 'destinazione', 'esperienza']

/** Elenco di /salvati, raggruppato per tipo. Legge localStorage solo dopo l'idratazione. */
export function SalvatiElenco() {
  const t = T[useLingua()]
  const salvati = useSalvati()
  const idratato = useIdratato()

  // Prima dell'idratazione non si sa ancora cosa c'è: niente stato vuoto lampeggiante.
  if (!idratato) return <div className="min-h-[40vh]" aria-busy="true" />

  if (!salvati.length) {
    return (
      <div className="border-2 border-ink p-8 sm:p-12">
        <Heart size={28} aria-hidden="true" className="text-rosso" />
        <h2 className="mt-4 font-display text-3xl text-ink">{t.vuotoTitolo}</h2>
        <p className="mt-3 max-w-[52ch] leading-relaxed text-stone">
          {t.vuotoTesto}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="/viaggi"
            className="btn btn-primario"
          >
            {t.guardaViaggi}
          </Link>
          <Link
            href="/destinazioni"
            className="text-[0.95rem] font-semibold text-ink underline decoration-rosso decoration-2 underline-offset-[6px] hover:text-rosso"
          >
            {t.esplora}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-14">
      <p className="text-sm text-stone" aria-live="polite">
        {salvati.length} {salvati.length === 1 ? t.uno : t.molti}
      </p>
      {TIPI.map((tipo) => {
        const voci = salvati.filter((s) => s.tipo === tipo)
        if (!voci.length) return null
        return (
          <section key={tipo} aria-labelledby={`salvati-${tipo}`}>
            <h2 id={`salvati-${tipo}`} className="border-b-2 border-ink pb-3 font-display text-3xl text-ink">
              {t.gruppi[tipo]} <span className="font-sans text-lg font-normal text-stone">({voci.length})</span>
            </h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {voci.map((v) => (
                <li key={`${v.tipo}-${v.id}`} className="scheda-lista group relative flex flex-col overflow-hidden">
                  <div className="scheda-foto aspect-[4/3] shrink-0">
                    {v.immagine ? (
                      <Image
                        src={v.immagine}
                        alt=""
                        fill
                        sizes={SIZES.griglia3}
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-cream/40">
                        <Heart size={32} aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5 pr-16 sm:p-6 sm:pr-16">
                    <h3 className="titolo-scheda text-alpine">
                      {/* Link esteso a tutta la card; il pulsante «Togli» resta sopra. */}
                      <Link href={v.href} className="after:absolute after:inset-0 hover:text-rosso">
                        {v.titolo}
                      </Link>
                    </h3>
                    {v.sottotitolo && <p className="line-clamp-3 text-sm text-stone">{v.sottotitolo}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => togliSalvato(v)}
                    aria-label={t.togli(v.titolo)}
                    title={t.togliTitle}
                    className="btn-icona absolute bottom-4 right-4 z-10"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
