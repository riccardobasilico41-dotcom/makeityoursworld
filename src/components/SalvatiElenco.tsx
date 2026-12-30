'use client'

import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import Link from '@/components/ui/Link'
import { SIZES } from '@/lib/schede'
import { Check, FileDown, Heart, Share2, X } from 'lucide-react'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import type { Lingua } from '@/lib/i18n/config'
import guidePdf from '@/content/guide-pdf.json'
import { caricaVoci } from '@/lib/indice-client'
import {
  aggiungiTutti,
  isSalvato,
  leggiCondivisione,
  queryCondivisione,
  togliSalvato,
  useIdratato,
  useSalvati,
  type ElementoSalvato,
  type RiferimentoSalvato,
  type TipoSalvato,
} from '@/lib/salvati'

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
    condividi: 'Condividi la lista',
    copiato: 'Link copiato: incollalo dove vuoi.',
    copiaQui: 'Copia questo link:',
    titoloCondivisione: 'La mia lista di viaggio',
    condivisaOcchiello: 'Lista condivisa',
    condivisaTitolo: 'Una lista condivisa con te',
    condivisaTesto: (n: number) => `${n} ${n === 1 ? 'elemento' : 'elementi'} da un link. Aggiungili ai tuoi salvati per ritrovarli in questo browser.`,
    aggiungiTutti: 'Aggiungi tutti ai miei salvati',
    aggiunti: 'Aggiunti ai tuoi salvati.',
    giaTutti: 'Sono già tutti nei tuoi salvati.',
    chiudiCondivisa: 'Chiudi la lista condivisa',
    caricoCondivisa: 'Carico la lista…',
    erroreCondivisa: 'Non riesco a leggere la lista condivisa. Riprova fra poco.',
    pdf: (mb: string) => `Guida PDF · ${mb} MB`,
    tuoi: 'I tuoi salvati',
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
    condividi: 'Share the list',
    copiato: 'Link copied: paste it wherever you like.',
    copiaQui: 'Copy this link:',
    titoloCondivisione: 'My travel list',
    condivisaOcchiello: 'Shared list',
    condivisaTitolo: 'A list shared with you',
    condivisaTesto: (n: number) => `${n} ${n === 1 ? 'item' : 'items'} from a link. Add them to your saved items to keep them in this browser.`,
    aggiungiTutti: 'Add all to my saved items',
    aggiunti: 'Added to your saved items.',
    giaTutti: 'They are all in your saved items already.',
    chiudiCondivisa: 'Close the shared list',
    caricoCondivisa: 'Loading the list…',
    erroreCondivisa: "I can't read the shared list. Try again in a moment.",
    pdf: (mb: string) => `PDF guide (Italian) · ${mb} MB`,
    tuoi: 'Your saved items',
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
    condividi: 'Compartir la lista',
    copiato: 'Enlace copiado: pégalo donde quieras.',
    copiaQui: 'Copia este enlace:',
    titoloCondivisione: 'Mi lista de viaje',
    condivisaOcchiello: 'Lista compartida',
    condivisaTitolo: 'Una lista compartida contigo',
    condivisaTesto: (n: number) => `${n} ${n === 1 ? 'elemento' : 'elementos'} desde un enlace. Añádelos a tus guardados para tenerlos en este navegador.`,
    aggiungiTutti: 'Añadir todos a mis guardados',
    aggiunti: 'Añadidos a tus guardados.',
    giaTutti: 'Ya están todos en tus guardados.',
    chiudiCondivisa: 'Cerrar la lista compartida',
    caricoCondivisa: 'Cargando la lista…',
    erroreCondivisa: 'No puedo leer la lista compartida. Inténtalo de nuevo en un momento.',
    pdf: (mb: string) => `Guía PDF (en italiano) · ${mb} MB`,
    tuoi: 'Tus guardados',
  },
} satisfies Record<Lingua, Record<string, unknown>>

type Testi = (typeof T)[Lingua]

const TIPI: TipoSalvato[] = ['viaggio', 'destinazione', 'esperienza']
const GUIDE = guidePdf as Record<string, number>

/** Peso della guida PDF di un viaggio, se esiste (registro in src/content/guide-pdf.json). */
function mbGuida(el: Pick<ElementoSalvato, 'tipo' | 'id'>, lingua: Lingua): string | null {
  const byte = el.tipo === 'viaggio' ? GUIDE[el.id] : undefined
  if (!byte) return null
  const mb = (byte / 1_000_000).toFixed(1)
  return lingua === 'en' ? mb : mb.replace('.', ',')
}

/** Elenco di /salvati, raggruppato per tipo, con la lista condivisa (?v=&d=&e=) sopra se c'è. */
export function SalvatiElenco() {
  return (
    <Suspense fallback={<div className="min-h-[40vh]" aria-busy="true" />}>
      <SalvatiConUrl />
    </Suspense>
  )
}

function SalvatiConUrl() {
  const lingua = useLingua()
  const t = T[lingua]
  const salvati = useSalvati()
  const idratato = useIdratato()
  const params = useSearchParams()
  const condivisi = useMemo(() => leggiCondivisione(params), [params])

  // Prima dell'idratazione non si sa ancora cosa c'è: niente stato vuoto lampeggiante.
  if (!idratato) return <div className="min-h-[40vh]" aria-busy="true" />

  return (
    <div className="space-y-16">
      {condivisi.length > 0 && <ListaCondivisa riferimenti={condivisi} salvati={salvati} t={t} lingua={lingua} />}
      {salvati.length ? (
        <ElencoMio salvati={salvati} t={t} lingua={lingua} titolo={condivisi.length ? t.tuoi : undefined} />
      ) : (
        !condivisi.length && <Vuoto t={t} />
      )}
    </div>
  )
}

function Vuoto({ t }: { t: Testi }) {
  return (
    <div className="border-2 border-ink p-8 sm:p-12">
      <Heart size={28} aria-hidden="true" className="text-rosso" />
      <h2 className="mt-4 font-display text-3xl text-ink">{t.vuotoTitolo}</h2>
      <p className="mt-3 max-w-[52ch] leading-relaxed text-stone">{t.vuotoTesto}</p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <Link href="/viaggi" className="btn btn-primario">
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

/** Pulsante «Condividi la lista»: menu di condivisione del telefono, altrimenti copia negli appunti. */
function Condividi({ salvati, t }: { salvati: ElementoSalvato[]; t: Testi }) {
  const [stato, setStato] = useState<'' | 'copiato' | 'mostra'>('')
  const [url, setUrl] = useState('')

  async function condividi() {
    const link = `${window.location.origin}${window.location.pathname}?${queryCondivisione(salvati)}`
    setUrl(link)
    if (navigator.share) {
      try {
        await navigator.share({ title: t.titoloCondivisione, url: link })
        return
      } catch (e) {
        // annullata da chi condivide: niente altro da fare
        if (e instanceof DOMException && e.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(link)
      setStato('copiato')
    } catch {
      setStato('mostra')
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button type="button" onClick={condividi} className="btn btn-secondario bg-white">
        <Share2 size={17} aria-hidden="true" />
        {t.condividi}
      </button>
      <p aria-live="polite" className="text-sm text-stone">
        {stato === 'copiato' && (
          <span className="inline-flex items-center gap-1.5 text-ink">
            <Check size={15} aria-hidden="true" className="text-rosso" />
            {t.copiato}
          </span>
        )}
      </p>
      {stato === 'mostra' && (
        <label className="block w-full max-w-xl text-sm text-stone">
          {t.copiaQui}
          <input
            readOnly
            value={url}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-1 min-h-11 w-full rounded-none border-2 border-ink bg-white px-3 text-sm text-ink"
          />
        </label>
      )}
    </div>
  )
}

function LinkGuida({ el, lingua, t }: { el: Pick<ElementoSalvato, 'tipo' | 'id'>; lingua: Lingua; t: Testi }) {
  const mb = mbGuida(el, lingua)
  if (!mb) return null
  return (
    <a
      href={`/guide-pdf/${el.id}.pdf`}
      download
      type="application/pdf"
      hrefLang="it"
      className="relative z-10 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-rosso hover:underline"
    >
      <FileDown size={15} aria-hidden="true" />
      {t.pdf(mb)}
    </a>
  )
}

/** Scheda di un elemento (salvato o condiviso): link esteso a tutta la scheda, PDF e «Togli» sopra. */
function Scheda({ el, lingua, t, togli }: { el: ElementoSalvato; lingua: Lingua; t: Testi; togli?: () => void }) {
  return (
    <li className="scheda-lista group relative flex flex-col overflow-hidden">
      <div className="scheda-foto aspect-[4/3] shrink-0">
        {el.immagine ? (
          <Image src={el.immagine} alt="" fill sizes={SIZES.griglia3} className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-cream/40">
            <Heart size={32} aria-hidden="true" />
          </div>
        )}
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-5 sm:p-6 ${togli ? 'pr-16 sm:pr-16' : ''}`}>
        <h3 className="titolo-scheda text-alpine">
          {/* Link esteso a tutta la card; il PDF e il pulsante «Togli» restano sopra. */}
          <Link href={el.href} className="after:absolute after:inset-0 hover:text-rosso">
            {el.titolo}
          </Link>
        </h3>
        {el.sottotitolo && <p className="line-clamp-3 text-sm text-stone">{el.sottotitolo}</p>}
        <LinkGuida el={el} lingua={lingua} t={t} />
      </div>
      {togli && (
        <button type="button" onClick={togli} aria-label={t.togli(el.titolo)} title={t.togliTitle} className="btn-icona absolute bottom-4 right-4 z-10">
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </li>
  )
}

function Gruppi({ elementi, render, prefisso, t }: { elementi: ElementoSalvato[]; render: (el: ElementoSalvato) => ReactNode; prefisso: string; t: Testi }) {
  return (
    <>
      {TIPI.map((tipo) => {
        const voci = elementi.filter((s) => s.tipo === tipo)
        if (!voci.length) return null
        return (
          <section key={tipo} aria-labelledby={`${prefisso}-${tipo}`}>
            <h3 id={`${prefisso}-${tipo}`} className="border-b-2 border-ink pb-3 font-display text-3xl text-ink">
              {t.gruppi[tipo]} <span className="font-sans text-lg font-normal text-stone">({voci.length})</span>
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{voci.map(render)}</ul>
          </section>
        )
      })}
    </>
  )
}

function ElencoMio({ salvati, t, lingua, titolo }: { salvati: ElementoSalvato[]; t: Testi; lingua: Lingua; titolo?: string }) {
  return (
    <section aria-label={titolo ?? t.tuoi} className="space-y-14">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className={titolo ? 'titolo-sezione text-alpine' : 'sr-only'}>{titolo ?? t.tuoi}</h2>
          <p className="mt-2 text-sm text-stone" aria-live="polite">
            {salvati.length} {salvati.length === 1 ? t.uno : t.molti}
          </p>
        </div>
        <Condividi salvati={salvati} t={t} />
      </div>
      <Gruppi
        elementi={salvati}
        prefisso="salvati"
        t={t}
        render={(v) => <Scheda key={`${v.tipo}-${v.id}`} el={v} lingua={lingua} t={t} togli={() => togliSalvato(v)} />}
      />
    </section>
  )
}

/**
 * Lista arrivata da un link (/salvati?v=…&d=…&e=…): titoli e foto si leggono dall'indice statico della
 * ricerca, scaricato solo adesso. Si può aggiungere tutto ai propri salvati con un tocco.
 */
function ListaCondivisa({ riferimenti, salvati, t, lingua }: { riferimenti: RiferimentoSalvato[]; salvati: ElementoSalvato[]; t: Testi; lingua: Lingua }) {
  const [voci, setVoci] = useState<{ lingua: Lingua; mappa: Map<string, ElementoSalvato> } | null>(null)
  const [errore, setErrore] = useState(false)
  const [aggiunti, setAggiunti] = useState(false)

  useEffect(() => {
    let vivo = true
    caricaVoci(lingua).then(
      (lista) => {
        if (!vivo) return
        const mappa = new Map<string, ElementoSalvato>()
        for (const v of lista) {
          if (v.tipo !== 'viaggio' && v.tipo !== 'destinazione' && v.tipo !== 'esperienza') continue
          const id = v.href.split('/').slice(2).join('/')
          mappa.set(v.href, { tipo: v.tipo, id, titolo: v.nome, href: v.href, immagine: v.immagine, sottotitolo: v.dettaglio })
        }
        setVoci({ lingua, mappa })
      },
      () => vivo && setErrore(true),
    )
    return () => {
      vivo = false
    }
  }, [lingua])

  const elementi = voci?.lingua === lingua ? riferimenti.map((r) => voci.mappa.get(r.href)).filter((e): e is ElementoSalvato => !!e) : []
  const tuttiGia = elementi.length > 0 && elementi.every((e) => isSalvato(salvati, e))

  return (
    <section aria-labelledby="lista-condivisa" className="space-y-10 border-2 border-ink bg-white p-6 sm:p-10">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="occhiello">
            <Share2 size={14} aria-hidden="true" className="mr-1.5 inline align-[-2px]" />
            {t.condivisaOcchiello}
          </p>
          <h2 id="lista-condivisa" className="titolo-sezione mt-2 text-alpine">
            {t.condivisaTitolo}
          </h2>
          <p className="mt-3 max-w-[60ch] text-stone">{t.condivisaTesto(elementi.length || riferimenti.length)}</p>
        </div>
        <Link href="/salvati" className="inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-rosso decoration-2 underline-offset-4 hover:text-rosso">
          {t.chiudiCondivisa}
        </Link>
      </div>
      {errore ? (
        <p className="text-stone">{t.erroreCondivisa}</p>
      ) : !voci ? (
        <p className="text-stone">{t.caricoCondivisa}</p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={tuttiGia}
              onClick={() => {
                aggiungiTutti(elementi)
                setAggiunti(true)
              }}
              className="btn btn-primario disabled:cursor-default disabled:opacity-60"
            >
              <Heart size={17} aria-hidden="true" />
              {t.aggiungiTutti}
            </button>
            <p aria-live="polite" className="text-sm text-ink">
              {aggiunti ? t.aggiunti : tuttiGia ? t.giaTutti : ''}
            </p>
          </div>
          <Gruppi elementi={elementi} prefisso="condivisi" t={t} render={(v) => <Scheda key={`${v.tipo}-${v.id}`} el={v} lingua={lingua} t={t} />} />
        </>
      )}
    </section>
  )
}
