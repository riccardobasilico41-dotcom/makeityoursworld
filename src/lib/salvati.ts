'use client'

import { useSyncExternalStore } from 'react'
import { canonico } from '@/lib/i18n/percorsi'

// «Il mio prossimo viaggio»: preferiti salvati nel browser (localStorage,
// chiave `miy-salvati`). Tutti i componenti leggono lo stesso store e si
// aggiornano con un evento custom (stessa scheda) o `storage` (altre schede).

export type TipoSalvato = 'viaggio' | 'destinazione' | 'esperienza'

export type ElementoSalvato = {
  tipo: TipoSalvato
  id: string
  titolo: string
  /** Percorso canonico (italiano, senza prefisso): vale in tutte le lingue, lo traduce <Link>. */
  href: string
  /** Percorso in /public (come `immagine` di destinazioni ed esperienze). */
  immagine?: string
  sottotitolo?: string
}

const CHIAVE = 'miy-salvati'
const EVENTO = 'miy-salvati-cambiati'
const VUOTO: ElementoSalvato[] = []

// Se localStorage non c'è o è bloccato (navigazione privata, quota piena),
// i salvati restano in memoria per la sessione.
let soloMemoria = false
let memoria: string | null = null

function leggiRaw(): string | null {
  if (soloMemoria) return memoria
  try {
    return window.localStorage.getItem(CHIAVE)
  } catch {
    soloMemoria = true
    return memoria
  }
}

function scriviRaw(raw: string) {
  memoria = raw
  if (soloMemoria) return
  try {
    window.localStorage.setItem(CHIAVE, raw)
  } catch {
    soloMemoria = true
  }
}

const TIPI: TipoSalvato[] = ['viaggio', 'destinazione', 'esperienza']

function valido(x: unknown): x is ElementoSalvato {
  if (!x || typeof x !== 'object') return false
  const e = x as Record<string, unknown>
  return (
    TIPI.includes(e.tipo as TipoSalvato) &&
    typeof e.id === 'string' &&
    typeof e.titolo === 'string' &&
    typeof e.href === 'string' &&
    (e.immagine === undefined || typeof e.immagine === 'string') &&
    (e.sottotitolo === undefined || typeof e.sottotitolo === 'string')
  )
}

// Snapshot stabile: si riparsa solo quando la stringa salvata cambia.
let ultimoRaw: string | null = null
let ultimoValore: ElementoSalvato[] = VUOTO

function snapshot(): ElementoSalvato[] {
  const raw = leggiRaw()
  if (raw === ultimoRaw) return ultimoValore
  ultimoRaw = raw
  try {
    const dati: unknown = raw ? JSON.parse(raw) : []
    ultimoValore = Array.isArray(dati)
      ? dati.filter(valido).map((e) => ({ ...e, href: canonicoHref(e.href) }))
      : VUOTO
  } catch {
    ultimoValore = VUOTO
  }
  return ultimoValore
}

function iscrivi(cb: () => void) {
  const suStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === CHIAVE) cb()
  }
  window.addEventListener(EVENTO, cb)
  window.addEventListener('storage', suStorage)
  return () => {
    window.removeEventListener(EVENTO, cb)
    window.removeEventListener('storage', suStorage)
  }
}

/** Sul server e durante l'idratazione: sempre vuoto (niente errori di idratazione). */
const snapshotServer = () => VUOTO

export function useSalvati(): ElementoSalvato[] {
  return useSyncExternalStore(iscrivi, snapshot, snapshotServer)
}

const stessoElemento = (a: Pick<ElementoSalvato, 'tipo' | 'id'>, b: Pick<ElementoSalvato, 'tipo' | 'id'>) =>
  a.tipo === b.tipo && a.id === b.id

/** Porta un href eventualmente localizzato (/trips/…, /it/viaggi/…) alla forma canonica italiana. */
function canonicoHref(href: string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href
  const i = href.search(/[?#]/)
  const [percorso, coda] = i === -1 ? [href, ''] : [href.slice(0, i), href.slice(i)]
  return (canonico(percorso).percorso || '/') + coda
}

function salva(lista: ElementoSalvato[]) {
  scriviRaw(JSON.stringify(lista))
  window.dispatchEvent(new Event(EVENTO))
}

export function isSalvato(lista: ElementoSalvato[], el: Pick<ElementoSalvato, 'tipo' | 'id'>) {
  return lista.some((x) => stessoElemento(x, el))
}

export function aggiungiSalvato(el: ElementoSalvato) {
  const lista = snapshot()
  if (isSalvato(lista, el)) return
  salva([...lista, { ...el, href: canonicoHref(el.href) }])
}

export function togliSalvato(el: Pick<ElementoSalvato, 'tipo' | 'id'>) {
  salva(snapshot().filter((x) => !stessoElemento(x, el)))
}

export function alternaSalvato(el: ElementoSalvato) {
  if (isSalvato(snapshot(), el)) togliSalvato(el)
  else aggiungiSalvato(el)
}

/** Aggiunge più elementi in un colpo (lista condivisa), saltando quelli già salvati. */
export function aggiungiTutti(elementi: ElementoSalvato[]) {
  const lista = snapshot()
  const nuovi = elementi.filter((e) => !isSalvato(lista, e)).map((e) => ({ ...e, href: canonicoHref(e.href) }))
  if (nuovi.length) salva([...lista, ...nuovi])
}

// --- Lista condivisa: /salvati?v=<viaggi>&d=<destinazioni>&e=<esperienze>, slug canonici separati da virgole ---

const PARAMETRO: Record<TipoSalvato, string> = { viaggio: 'v', destinazione: 'd', esperienza: 'e' }
const SEZIONE: Record<TipoSalvato, string> = { viaggio: '/viaggi/', destinazione: '/destinazioni/', esperienza: '/esperienze/' }
/** Slug del viaggio, oppure «paese/slug» per destinazioni ed esperienze. */
const ID_VALIDO = /^[a-z0-9-]{1,80}(?:\/[a-z0-9-]{1,80})?$/
const MAX_CONDIVISI = 60

export type RiferimentoSalvato = { tipo: TipoSalvato; id: string; href: string }

/** Query string della lista (senza «?»): solo tipi e slug, niente titoli né foto. */
export function queryCondivisione(lista: Pick<ElementoSalvato, 'tipo' | 'id'>[]): string {
  const p = new URLSearchParams()
  for (const tipo of TIPI) {
    const ids = lista.filter((e) => e.tipo === tipo && ID_VALIDO.test(e.id)).map((e) => e.id)
    if (ids.length) p.set(PARAMETRO[tipo], ids.join(','))
  }
  return p.toString().replace(/%2C/g, ',').replace(/%2F/g, '/')
}

/** Legge una lista condivisa dall'URL; gli slug non validi vengono scartati. */
export function leggiCondivisione(params: { get(nome: string): string | null }): RiferimentoSalvato[] {
  const out: RiferimentoSalvato[] = []
  for (const tipo of TIPI) {
    const ids = (params.get(PARAMETRO[tipo]) ?? '').split(',').map((s) => s.trim()).filter((s) => ID_VALIDO.test(s))
    for (const id of new Set(ids)) {
      // i viaggi hanno uno slug solo, destinazioni ed esperienze «paese/slug»
      if ((tipo === 'viaggio') === id.includes('/')) continue
      out.push({ tipo, id, href: SEZIONE[tipo] + id })
    }
  }
  return out.slice(0, MAX_CONDIVISI)
}

/** true solo dopo l'idratazione: per non mostrare lo stato vuoto prima di aver letto il browser. */
export function useIdratato(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}
