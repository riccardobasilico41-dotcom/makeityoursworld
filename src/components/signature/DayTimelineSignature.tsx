'use client'

import { luogoPerPartner } from '@/lib/luogo-partner'
import { forwardRef, useEffect, useState } from 'react'
import Link from '@/components/ui/Link'
import { linkDestinazione } from '@/lib/link-destinazione'
import Image from 'next/image'
import { Route, BedDouble, Coins, Gauge, ArrowUpRight, ClipboardList, ChevronDown } from 'lucide-react'
import { Prose } from '@/components/Prose'
import { Reveal } from '@/components/Reveal'
import { FieldDossier } from './FieldDossier'
import { dividiGiorno, idGiorno, numeroGiorno, partiGiorno } from './giorni-ancore'
import type { ViaggioGiorno } from '@/lib/viaggi'
import type { GiornoMeta, IntensitaGiorno } from '@/lib/types'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { etichetta } from '@/lib/i18n/etichette'
import type { Lingua } from '@/lib/i18n/config'
import { prenota } from '@/lib/affiliazioni'
import { hotelCitato, type HotelNoto } from '@/lib/hotel-noti'
import { RigaPartner, TESTI_PARTNER } from '@/components/LinkPartner'
import { LightboxFoto, type FotoLightbox } from './LightboxFoto'

/**
 * Giorni che parlano di un'attività che di solito si fa con un tour (safari, whale watching,
 * visita guidata…): sotto il giorno compare «Cerca tour» con il luogo e l'attività.
 * I giorni di rientro citano spesso le attività dei giorni prima e restano fuori.
 */
const TOUR_TIPICO =
  /\b(tour (?:guidat|organizzat|in barca|di gruppo|privat)\w*|escursion[ei] (?:guidat|organizzat|in barca|con guida)\w*|guided (?:tour|hike|walk)s?|boat (?:tour|trip)s?|day tours?|tours? guiados?|excursi[oó]n(?:es)? guiadas?|visit[ae] guidat[ae]|guided visits?|visitas? guiadas?|safari|whale watching|avvistamento (?:delle )?balene|avistamiento de ballenas|snorkeling tour|free tour|food tour|jeep tour)\b/i
const RIENTRO = /^(rientro|ritorno|return|back home|regreso|vuelta)\b/i

const T = {
  it: {
    ritmo: { leggero: 'Ritmo leggero', medio: 'Ritmo medio', intenso: 'Ritmo intenso' },
    tratta: 'Tratta',
    pernottamento: 'Pernottamento',
    costiNoti: 'Costi noti',
    scopri: 'Scopri la destinazione',
    inPratica: 'In pratica',
    ingrandisci: (d: string) => `Ingrandisci la foto: ${d}`,
    leggi: 'Leggi il giorno',
    apriTutti: 'Apri tutti i giorni',
  },
  en: {
    ritmo: { leggero: 'Easy pace', medio: 'Moderate pace', intenso: 'Intense pace' },
    tratta: 'Route',
    pernottamento: 'Overnight stay',
    costiNoti: 'Known costs',
    scopri: 'Discover the destination',
    inPratica: 'In practice',
    ingrandisci: (d: string) => `Enlarge the photo: ${d}`,
    leggi: 'Read the day',
    apriTutti: 'Open all days',
  },
  es: {
    ritmo: { leggero: 'Ritmo suave', medio: 'Ritmo medio', intenso: 'Ritmo intenso' },
    tratta: 'Trayecto',
    pernottamento: 'Alojamiento',
    costiNoti: 'Costes conocidos',
    scopri: 'Descubre el destino',
    inPratica: 'En la práctica',
    ingrandisci: (d: string) => `Ampliar la foto: ${d}`,
    leggi: 'Leer el día',
    apriTutti: 'Abrir todos los días',
  },
} satisfies Record<Lingua, { ritmo: Record<IntensitaGiorno, string>; ingrandisci: (d: string) => string } & Record<string, unknown>>

const INTENSITA_CLASSES: Record<IntensitaGiorno, string> = {
  leggero: 'bg-alpine/10 text-alpine',
  medio: 'bg-rosso/10 text-rosso-dark',
  intenso: 'bg-rosso text-cream',
}

/**
 * Presentazione giorno-per-giorno di Signature Editorial: stesso contenuto e
 * stesso `GiornoMeta` del `DayTimeline` esistente (nessuna perdita di dati),
 * ma il numero del giorno diventa un vero ancoraggio tipografico invece di
 * un badge circolare. Un giorno con `info.immagine` (una foto reale del
 * viaggio, non stock) mostra quella; un giorno senza porta un Field Dossier
 * invece di restare una card bianca vuota.
 */
export const DayTimelineSignature = forwardRef<
  HTMLOListElement,
  {
    giorni: ViaggioGiorno[]
    meta: GiornoMeta[]
    paeseSlug: string
    unitaLabel?: string
    hotel?: HotelNoto[]
    /** Crediti delle foto dei giorni non scattate nel viaggio, per titolo del giorno (didascalia del lightbox). */
    crediti?: Record<string, { autore: string; licenza: string }>
  }
>(function DayTimelineSignature({ giorni, meta, paeseSlug, unitaLabel = 'Giorno', hotel = [], crediti = {} }, ref) {
  const lingua = useLingua()
  const t = T[lingua]
  const unitaVista = etichetta(unitaLabel, lingua)
  // le foto dei giorni, in ordine, per il lightbox (frecce e swipe passano da un giorno all'altro)
  const foto: (FotoLightbox & { titoloGiorno: string })[] = giorni.flatMap((giorno, i) => {
    const info = meta.find((m) => m.titoloGiorno === giorno.titolo)
    if (!info?.immagine) return []
    const luogo = partiGiorno(giorno.titolo).luogo
    const giornoN = `${unitaVista} ${numeroGiorno(giorno.titolo, i)}`
    return [{
      titoloGiorno: giorno.titolo,
      src: info.immagine,
      alt: info.imageAlt ?? (luogo || giorno.titolo),
      // «Giorno 3 · Kamakura»; senza luogo nel titolo («Giorno 0») il giorno e, se c'è, la descrizione della foto
      didascalia: luogo ? `${giornoN} · ${luogo}` : [giornoN, info.imageAlt].filter(Boolean).join(' · '),
      credito: crediti[giorno.titolo],
    }]
  })
  const [aperta, setAperta] = useState<number | null>(null)

  // Fisarmonica: i primi due giorni aperti, gli altri chiusi su titolo, tratta e una riga di racconto.
  // Il testo resta nella pagina (hidden="until-found": Google lo legge, «Trova» del browser lo apre);
  // un link a un giorno (indice, barra, #giorno-n nell'indirizzo) lo apre da solo.
  const [aperti, setAperti] = useState<Set<number>>(() => new Set([0, 1]))
  const [tutti, setTutti] = useState(false)
  const apri = (i: number) => setAperti((s) => (s.has(i) ? s : new Set(s).add(i)))
  useEffect(() => {
    const daIndirizzo = () => {
      const i = giorni.findIndex((_, k) => `#${idGiorno(k)}` === window.location.hash)
      if (i >= 0) apri(i)
    }
    daIndirizzo()
    // i link interni cambiano l'hash; anche un clic sullo stesso giorno due volte lo riapre
    const clic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]')
      const i = a ? giorni.findIndex((_, k) => a.getAttribute('href') === `#${idGiorno(k)}`) : -1
      if (i >= 0) apri(i)
    }
    window.addEventListener('hashchange', daIndirizzo)
    document.addEventListener('click', clic, true)
    return () => {
      window.removeEventListener('hashchange', daIndirizzo)
      document.removeEventListener('click', clic, true)
    }
  }, [giorni])
  const chiusi = giorni.length > 3 && !tutti

  return (
    <div className="min-w-0">
    <LightboxFoto foto={foto} indice={aperta} onCambia={setAperta} />
    {chiusi && (
      <div className="-mt-4 mb-8 flex justify-end">
        <button type="button" onClick={() => setTutti(true)} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-rosso underline decoration-2 underline-offset-[5px] hover:text-rosso-dark">
          {t.apriTutti} ({giorni.length})
          <ChevronDown size={16} aria-hidden />
        </button>
      </div>
    )}
    <ol ref={ref} className="space-y-12 sm:space-y-16">
      {giorni.map((giorno, i) => {
        const info = meta.find((m) => m.titoloGiorno === giorno.titolo)
        const hrefDestinazione = linkDestinazione(info?.destinazioneSlug, info?.paeseSlug, paeseSlug)
        const numero = numeroGiorno(giorno.titolo, i)
        const { data, luogo } = partiGiorno(giorno.titolo)
        const unita = etichetta(unitaLabel, lingua)
        // «Giorno 0» senza luogo: il titolo resta il titolo; le zone dei roadtrip sono già il luogo
        const titolo = luogo || giorno.titolo
        const { racconto, pratica } = dividiGiorno(giorno.corpo)
        // «Prenota» solo se il pernottamento nomina un hotel scritto in «Dove abbiamo dormito»
        const hotelDelGiorno = hotelCitato(info?.pernottamento, hotel)
        const tour = !RIENTRO.test(titolo) ? giorno.corpo.match(TOUR_TIPICO)?.[0] : undefined
        // il posto, non il titolo del giorno: «Arrivo a Kyoto» → «Kyoto», «Tulum e i cenote» → «Tulum»
        const luogoTour = luogoPerPartner(titolo)
        const aperto = !chiusi || aperti.has(i)
        const corpoId = `${idGiorno(i)}-corpo`
        // una riga di anticipo: la prima frase del racconto, senza markdown
        const anticipo = (racconto ?? '')
          .replace(/[*_`#>]|\[([^\]]*)\]\([^)]*\)/g, '$1')
          .replace(/\s+/g, ' ')
          .trim()
          .split(/(?<=[.!?])\s/)[0]
        // oltre circa 180 caratteri: taglio a fine parola, con i puntini
        const anticipoBreve =
          anticipo && anticipo.length > 180
            ? anticipo.slice(0, 180).replace(/[\s,;:.!?—–-]+\S*$/, '').replace(/[\s,;:—–-]+$/, '') + '…'
            : anticipo

        return (
          // <li> figlio diretto di <ol> (HTML valido); l'animazione sta dentro, sul contenuto.
          // scroll-mt più alto della barra sticky dell'indice sul telefono (circa 60 px)
          <li key={giorno.titolo} id={idGiorno(i)} className="scroll-mt-20 lg:scroll-mt-8">
            <Reveal className="grid gap-3">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="font-display text-6xl font-medium leading-none text-alpine/20">
                  {numero.padStart(2, '0')}
                </span>
                {info && (
                  <span
                    className={`inline-flex h-fit items-center gap-1.5 rounded-none px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${INTENSITA_CLASSES[info.intensita]}`}
                  >
                    <Gauge size={12} aria-hidden />
                    {t.ritmo[info.intensita]}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                {/* 1. Giorno (e data, se il titolo la porta) → 2. Località */}
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rosso">
                  {unita} {numero}
                  {data && <span className="ml-2 font-normal tabular-nums tracking-normal text-stone">{data}</span>}
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-medium leading-tight text-ink sm:text-3xl">{titolo}</h3>

                {!aperto && (
                  <div className="mt-4 flex gap-4 border-l-2 border-rosso/60 pl-4">
                    <div className="min-w-0 flex-1">
                      {info?.tratta && (
                        <p className="flex items-start gap-1.5 text-sm text-ink">
                          <Route size={15} aria-hidden className="mt-0.5 shrink-0 text-stone/60" />
                          <span className="min-w-0">{info.tratta}</span>
                        </p>
                      )}
                      {anticipoBreve && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone">{anticipoBreve}</p>}
                      <button
                        type="button"
                        onClick={() => apri(i)}
                        aria-expanded={false}
                        aria-controls={corpoId}
                        className="mt-3 inline-flex min-h-11 items-center gap-1.5 border-2 border-ink bg-white px-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                      >
                        {t.leggi} {numero}
                        <ChevronDown size={16} aria-hidden className="text-rosso" />
                      </button>
                    </div>
                    {info?.immagine && (
                      <div className="scheda-foto relative aspect-square w-20 shrink-0 self-start [&_img]:filter-none sm:w-28">
                        <Image src={info.immagine} alt="" fill sizes="7rem" className="object-cover" />
                      </div>
                    )}
                  </div>
                )}

                <div
                  id={corpoId}
                  // il testo chiuso resta nel documento: «Trova nella pagina» lo trova e lo apre
                  hidden={(aperto ? undefined : 'until-found') as unknown as boolean}
                  ref={(el) => {
                    if (!el) return
                    const trovato = () => apri(i)
                    el.addEventListener('beforematch', trovato)
                    return () => el.removeEventListener('beforematch', trovato)
                  }}
                >
                {/* tratta, notte, costi: dove si è e dove si dorme, prima del racconto */}
                {info && (info.tratta || info.pernottamento || info.costiNoti) && (
                  <dl className="mt-4 grid gap-3 border-y-2 border-ink/10 py-4 text-sm sm:grid-cols-3">
                    {info.tratta && (
                      <div className="relative pl-[23px]">
                        <dt className="text-xs text-stone/85">
                          <Route size={15} aria-hidden="true" className="absolute left-0 top-0.5 text-stone/60" />
                          {t.tratta}
                        </dt>
                        <dd className="text-ink">{info.tratta}</dd>
                      </div>
                    )}
                    {info.pernottamento && (
                      <div className="relative pl-[23px]">
                        <dt className="text-xs text-stone/85">
                          <BedDouble size={15} aria-hidden="true" className="absolute left-0 top-0.5 text-stone/60" />
                          {t.pernottamento}
                        </dt>
                        <dd className="flex flex-wrap items-center gap-1.5 text-ink">{info.pernottamento}</dd>
                        {hotelDelGiorno && (
                          <RigaPartner
                            className="mt-1"
                            lingua={lingua}
                            etichetta={TESTI_PARTNER[lingua].prenota}
                            voci={[{ testo: 'Booking', link: prenota.hotel(`${hotelDelGiorno.hotel}, ${hotelDelGiorno.citta}`, lingua) }]}
                          />
                        )}
                      </div>
                    )}
                    {info.costiNoti && (
                      <div className="relative pl-[23px]">
                        <dt className="text-xs text-stone/85">
                          <Coins size={15} aria-hidden="true" className="absolute left-0 top-0.5 text-stone/60" />
                          {t.costiNoti}
                        </dt>
                        <dd className="text-ink">{info.costiNoti}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {/* 3. Racconto e attività, così come sono nel markdown */}
                {racconto && <Prose className="mt-5 text-[0.95rem] leading-relaxed">{racconto}</Prose>}

                {/* 4. Consigli: il blocco «In pratica» del markdown, staccato dal racconto */}
                {pratica && (
                  <div className="mt-6 border-2 border-ink bg-cream-dark/50 p-4 sm:p-5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-rosso">
                      <ClipboardList size={14} aria-hidden />
                      {t.inPratica}
                    </p>
                    <Prose className="mt-2 text-sm prose-ul:my-0 prose-li:my-1">{pratica}</Prose>
                  </div>
                )}

                {tour && luogoTour && (
                  <RigaPartner
                    className="mt-4"
                    lingua={lingua}
                    etichetta={TESTI_PARTNER[lingua].cercaTour}
                    voci={[{ testo: `${luogoTour} · ${tour.toLowerCase()}`, link: prenota.tour(`${luogoTour} ${tour.toLowerCase()}`, lingua) }]}
                  />
                )}

                {hrefDestinazione && (
                  <Link
                    href={hrefDestinazione}
                    className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-rosso hover:text-rosso-dark"
                  >
                    {t.scopri}
                    <ArrowUpRight size={14} aria-hidden />
                  </Link>
                )}

                {/* 5. Foto del giorno (solo scatti del viaggio, mai stock) dopo il testo: sul
                    telefono il racconto e le info arrivano prima. Senza foto, il Field Dossier.
                    Sempre impilata sotto, mai in una colonna affiancata (con tre livelli di grid
                    annidati la soglia `lg:` si calcolava sullo schermo e le colonne si sovrapponevano). */}
                {info?.immagine ? (
                  // la foto si apre a schermo intero (LightboxFoto): stessa misura di prima, niente salti
                  <button
                    type="button"
                    onClick={() => setAperta(foto.findIndex((f) => f.titoloGiorno === giorno.titolo))}
                    aria-label={t.ingrandisci(foto.find((f) => f.titoloGiorno === giorno.titolo)?.didascalia ?? titolo)}
                    aria-haspopup="dialog"
                    className="scheda-foto relative mt-6 block aspect-[4/3] [&_img]:filter-none w-full cursor-zoom-in overflow-hidden rounded-none sm:aspect-[16/10]"
                  >
                    <Image
                      src={info.immagine}
                      alt={info.imageAlt ?? titolo}
                      fill
                      sizes="(min-width: 1280px) 34rem, (min-width: 640px) 70vw, 100vw"
                      className="object-cover"
                    />
                  </button>
                ) : (
                  <FieldDossier
                    size="sm"
                    eyebrow={`${unita} ${numero}`}
                    titolo={info?.destinazioneSlug ?? titolo}
                    meta={info?.intensita ? t.ritmo[info.intensita] : undefined}
                    className="mt-6 h-28"
                  />
                )}
                </div>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ol>
    </div>
  )
})
