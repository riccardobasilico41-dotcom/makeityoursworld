'use client'

import { Suspense, useCallback, useId, useMemo, type ReactNode } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { ArrowRight, FileDown } from 'lucide-react'
import Link from '@/components/ui/Link'
import { useLingua } from '@/lib/i18n/LinguaProvider'
import { LOCALE, type Lingua } from '@/lib/i18n/config'
import type { FilePdf, GuidaArchivio } from '@/lib/guide-pdf-archivio'
import { FASCE_DURATA, etichettaPaese, type IdFascia, type OpzionePaese } from '@/lib/viaggi-filtri-stato'

/*
 * Archivio delle guide PDF (/it/guide-pdf, /pdf-guides, /es/guias-pdf): filtri per area, Paese,
 * durata e lingua del file, scritti nell'URL (?area=&paese=&durata=&lingua=) così un elenco
 * filtrato si condivide e «Indietro» lo ripercorre. I link ai .pdf li conta TracciaEventi
 * (evento `pdf_guida`) come tutti gli altri: qui nessun codice in più.
 */

const T = {
  it: {
    area: 'Area',
    paese: 'Paese',
    durata: 'Durata',
    lingua: 'Lingua del PDF',
    tutte: 'Tutte',
    tutti: 'Tutti',
    fasce: { weekend: 'Weekend (1-3 giorni)', '4-7': '4-7 giorni', '8-14': '8-14 giorni', '15+': 'Più di 2 settimane' },
    lingue: { it: 'Italiano', en: 'Inglese', es: 'Spagnolo' },
    risultati: (n: number, tot: number) => (n === tot ? `${tot} guide` : `${n} guide su ${tot}`),
    azzera: 'Azzera i filtri',
    vuoto: 'Nessuna guida con questi filtri.',
    scarica: 'Scarica il PDF',
    anche: 'Anche in',
    disponibile: 'Disponibile in',
    leggi: 'Leggi l’itinerario',
    filtri: 'Filtra le guide',
    giorni: (n: number) => (n === 1 ? '1 giorno' : `${n} giorni`),
  },
  en: {
    area: 'Region',
    paese: 'Country',
    durata: 'Length',
    lingua: 'PDF language',
    tutte: 'All',
    tutti: 'All',
    fasce: { weekend: 'Weekend (1–3 days)', '4-7': '4–7 days', '8-14': '8–14 days', '15+': 'Over 2 weeks' },
    lingue: { it: 'Italian', en: 'English', es: 'Spanish' },
    risultati: (n: number, tot: number) => (n === tot ? `${tot} guides` : `${n} of ${tot} guides`),
    azzera: 'Clear filters',
    vuoto: 'No guide matches these filters.',
    scarica: 'Download the PDF',
    anche: 'Also in',
    disponibile: 'Available in',
    leggi: 'Read the itinerary',
    filtri: 'Filter the guides',
    giorni: (n: number) => (n === 1 ? '1 day' : `${n} days`),
  },
  es: {
    area: 'Región',
    paese: 'País',
    durata: 'Duración',
    lingua: 'Idioma del PDF',
    tutte: 'Todas',
    tutti: 'Todos',
    fasce: { weekend: 'Fin de semana (1-3 días)', '4-7': '4-7 días', '8-14': '8-14 días', '15+': 'Más de 2 semanas' },
    lingue: { it: 'Italiano', en: 'Inglés', es: 'Español' },
    risultati: (n: number, tot: number) => (n === tot ? `${tot} guías` : `${n} de ${tot} guías`),
    azzera: 'Quitar filtros',
    vuoto: 'Ninguna guía con estos filtros.',
    scarica: 'Descargar el PDF',
    anche: 'También en',
    disponibile: 'Disponible en',
    leggi: 'Leer el itinerario',
    filtri: 'Filtrar las guías',
    giorni: (n: number) => (n === 1 ? '1 día' : `${n} días`),
  },
} as const

type Filtri = { area: string; paese: string; durata: string; lingua: string }
const VUOTI: Filtri = { area: '', paese: '', durata: '', lingua: '' }
const CHIAVI = ['area', 'paese', 'durata', 'lingua'] as const

const SELECT =
  'min-h-11 w-full rounded-none border-2 border-ink bg-white px-3 text-base text-ink sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rosso focus-visible:ring-offset-1'
const ETICHETTA = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone'

/** «3,3 MB» (it, es) o «3.3 MB» (en): come pesoPdf in src/lib/guide-pdf.ts. */
function peso(byte: number, lingua: Lingua) {
  const mb = (byte / 1_000_000).toFixed(1)
  return `${lingua === 'en' ? mb : mb.replace('.', ',')} MB`
}

function fascia(giorni: number | null): IdFascia | null {
  if (giorni === null) return null
  return FASCE_DURATA.find((f) => giorni >= f.min && giorni <= f.max)?.id ?? null
}

function passa(g: GuidaArchivio, f: Filtri) {
  if (f.area && !g.aree.includes(f.area)) return false
  if (f.paese && !g.paesi.includes(f.paese)) return false
  if (f.durata && fascia(g.giorni) !== f.durata) return false
  if (f.lingua && !g.file.some((x) => x.lingua === f.lingua)) return false
  return true
}

type Props = {
  guide: GuidaArchivio[]
  aree: { slug: string; nome: string }[]
  paesi: OpzionePaese[]
}

export function GuidePdfArchivio(props: Props) {
  return (
    <Suspense fallback={<Archivio {...props} filtri={VUOTI} aggiorna={() => {}} />}>
      <ArchivioConUrl {...props} />
    </Suspense>
  )
}

function ArchivioConUrl(props: Props) {
  const params = useSearchParams()
  const router = useRouter()
  const filtri = useMemo<Filtri>(() => {
    const leggi = (k: keyof Filtri, validi: Set<string>) => {
      const v = (params.get(k) ?? '').trim()
      return validi.has(v) ? v : ''
    }
    return {
      area: leggi('area', new Set(props.aree.map((a) => a.slug))),
      paese: leggi('paese', new Set(props.paesi.map((p) => p.slug))),
      durata: leggi('durata', new Set(FASCE_DURATA.map((f) => f.id))),
      lingua: leggi('lingua', new Set(['it', 'en', 'es'])),
    }
  }, [params, props.aree, props.paesi])

  const aggiorna = useCallback(
    (modifiche: Partial<Filtri>) => {
      // percorso pubblico com'è nella barra (/pdf-guides, /es/guias-pdf): la query cambia, il resto no
      const q = new URLSearchParams(window.location.search)
      for (const [k, v] of Object.entries(modifiche)) {
        if (v) q.set(k, v)
        else q.delete(k)
      }
      const qs = q.toString()
      router.replace(`${window.location.pathname}${qs ? `?${qs}` : ''}`, { scroll: false })
    },
    [router],
  )

  return <Archivio {...props} filtri={filtri} aggiorna={aggiorna} />
}

function Campo({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={ETICHETTA}>
        {label}
      </label>
      {children}
    </div>
  )
}

function Archivio({ guide, aree, paesi, filtri, aggiorna }: Props & { filtri: Filtri; aggiorna: (m: Partial<Filtri>) => void }) {
  const lingua = useLingua()
  const t = T[lingua]
  const id = useId()
  const visibili = guide.filter((g) => passa(g, filtri))
  // quante guide resterebbero scegliendo quel valore, con gli altri filtri come sono
  const conta = (f: Filtri) => guide.filter((g) => passa(g, f)).length
  const attivi = CHIAVI.some((k) => filtri[k])
  // il Paese si sceglie dentro l'area scelta
  const paesiArea = paesi.filter((p) => !filtri.area || p.area === filtri.area)
  const fmt = new Intl.NumberFormat(LOCALE[lingua].html)

  const opzione = (valore: string, testo: string, chiave: keyof Filtri) => {
    const n = conta({ ...filtri, [chiave]: valore })
    return (
      <option key={valore} value={valore} disabled={n === 0 && filtri[chiave] !== valore}>
        {testo} ({fmt.format(n)})
      </option>
    )
  }

  return (
    <>
      <form role="search" aria-label={t.filtri} onSubmit={(e) => e.preventDefault()} className="grid gap-4 border-b-2 border-ink pb-6 sm:grid-cols-2 lg:grid-cols-4">
        <Campo id={`${id}-area`} label={t.area}>
          <select
            id={`${id}-area`}
            value={filtri.area}
            onChange={(e) => {
              const area = e.target.value
              const p = paesi.find((x) => x.slug === filtri.paese)
              aggiorna(p && area && p.area !== area ? { area, paese: '' } : { area })
            }}
            className={SELECT}
          >
            <option value="">{t.tutte}</option>
            {aree.map((a) => opzione(a.slug, a.nome, 'area'))}
          </select>
        </Campo>
        <Campo id={`${id}-paese`} label={t.paese}>
          <select id={`${id}-paese`} value={filtri.paese} onChange={(e) => aggiorna({ paese: e.target.value })} className={SELECT}>
            <option value="">{t.tutti}</option>
            {paesiArea.map((p) => opzione(p.slug, etichettaPaese(p), 'paese'))}
          </select>
        </Campo>
        <Campo id={`${id}-durata`} label={t.durata}>
          <select id={`${id}-durata`} value={filtri.durata} onChange={(e) => aggiorna({ durata: e.target.value })} className={SELECT}>
            <option value="">{t.tutte}</option>
            {FASCE_DURATA.map((f) => opzione(f.id, t.fasce[f.id], 'durata'))}
          </select>
        </Campo>
        <Campo id={`${id}-lingua`} label={t.lingua}>
          <select id={`${id}-lingua`} value={filtri.lingua} onChange={(e) => aggiorna({ lingua: e.target.value })} className={SELECT}>
            <option value="">{t.tutte}</option>
            {(['it', 'en', 'es'] as const).map((l) => opzione(l, t.lingue[l], 'lingua'))}
          </select>
        </Campo>
      </form>

      <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-ink" aria-live="polite">
          {t.risultati(visibili.length, guide.length)}
        </p>
        {attivi && (
          <button
            type="button"
            onClick={() => aggiorna(VUOTI)}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-rosso underline underline-offset-4"
          >
            {t.azzera}
          </button>
        )}
      </div>

      {visibili.length === 0 ? (
        <div className="mt-6 border-2 border-dashed border-ink/30 p-8 text-center">
          <p className="text-ink">{t.vuoto}</p>
          <button type="button" onClick={() => aggiorna(VUOTI)} className="btn btn-secondario mt-4">
            {t.azzera}
          </button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibili.map((g) => (
            <li key={g.slug} className="flex">
              <Scheda guida={g} lingua={lingua} preferita={filtri.lingua as Lingua | ''} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function Scheda({ guida: g, lingua, preferita }: { guida: GuidaArchivio; lingua: Lingua; preferita: Lingua | '' }) {
  const t = T[lingua]
  // il file principale: quello della lingua filtrata se c'è, altrimenti quello della pagina (o il primo)
  const principale: FilePdf = g.file.find((f) => f.lingua === preferita) ?? g.file[0]
  const altri = g.file.filter((f) => f !== principale)
  const nota = principale.lingua !== lingua ? ` · ${t.lingue[principale.lingua]}` : ''
  return (
    <article className="scheda-lista flex w-full flex-col p-4 sm:p-5">
      <div className="flex gap-4">
        {g.copertina && (
          <Link href={`/viaggi/${g.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[4/3] w-24 shrink-0 self-start overflow-hidden bg-cream-dark sm:w-28">
            <Image src={g.copertina.immagine} alt="" fill sizes="7rem" className="object-cover" />
          </Link>
        )}
        <div className="min-w-0">
          <p className="occhiello">
            {[g.luogo, g.giorni ? t.giorni(g.giorni) : g.durata].filter(Boolean).join(' · ')}
          </p>
          <h2 className="mt-1 text-lg font-semibold leading-snug text-ink">
            <Link href={`/viaggi/${g.slug}`} className="hover:text-rosso hover:underline">
              {g.titolo}
            </Link>
          </h2>
        </div>
      </div>
      <p className="mt-3 text-xs text-stone">
        {t.disponibile}{' '}
        {g.file.map((f, i) => (
          <span key={f.lingua}>
            {i > 0 && ', '}
            <span lang={f.lingua} className="font-semibold uppercase text-ink">{f.lingua}</span>
          </span>
        ))}
      </p>
      <div className="mt-auto pt-4">
        <a
          href={principale.href}
          download
          type="application/pdf"
          hrefLang={principale.lingua}
          className="btn btn-primario w-full flex-wrap gap-y-0"
        >
          <FileDown size={17} aria-hidden />
          {t.scarica}
          <span className="whitespace-nowrap text-xs font-normal text-cream">
            {peso(principale.byte, lingua)}
            {nota}
          </span>
        </a>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
          {altri.length > 0 ? (
            <span className="text-stone">
              {t.anche}{' '}
              {altri.map((f, i) => (
                <span key={f.lingua}>
                  {i > 0 && ', '}
                  <a href={f.href} download type="application/pdf" hrefLang={f.lingua} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-rosso">
                    {t.lingue[f.lingua]} · {peso(f.byte, lingua)}
                  </a>
                </span>
              ))}
            </span>
          ) : (
            <span />
          )}
          <Link href={`/viaggi/${g.slug}`} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-rosso hover:underline">
            {t.leggi}
            <ArrowRight size={15} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}
