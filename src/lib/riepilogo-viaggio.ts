import type { Viaggio } from '@/lib/viaggi'
import type { TripMeta } from '@/lib/types'
import { getAllDestinazioni, getAllPaesi, getPaese } from '@/lib/geo'
import type { Lingua } from '@/lib/i18n/config'
import { mesiConsigliatiDelViaggio } from '@/lib/viaggi-filtri'
import { NOMI_MESI } from '@/lib/viaggi-filtri-stato'

/*
 * Dati del riepilogo in cima all'articolo di viaggio. Tutto viene da quello che
 * c'è già: righe di testa del markdown (Viaggio), overlay `TripMeta` e voci
 * "- **Etichetta:** testo" della «Scheda pratica». Niente stime: una voce senza
 * dato resta vuota e il riquadro non la mostra.
 */

/** Voci di primo livello della Scheda pratica ("- **Quando andare:** …"), chiave in minuscolo. */
export function vociSchedaPratica(markdown: string): Record<string, string> {
  const voci: Record<string, string> = {}
  let chiave: string | null = null
  for (const riga of markdown.split('\n')) {
    const m = riga.match(/^[-*]\s+\*\*([^*]+?):?\*\*:?\s*(.*)$/)
    if (m) {
      chiave = m[1].replace(/:$/, '').trim().toLowerCase()
      voci[chiave] = m[2].trim()
    } else if (chiave && /^\s+\S/.test(riga)) {
      voci[chiave] = `${voci[chiave]} ${riga.trim()}`.trim()
    } else {
      chiave = null
    }
  }
  return voci
}

const NOTA_LAVORO =
  /(da confermare|da verificare|da completare|da ricordare|da recuperare|to be confirmed|to be checked|to be completed|por confirmar|por verificar|por completar)/i

const T = {
  it: {
    compagnia: { gruppo: 'in gruppo', coppia: 'in coppia', solo: 'da solo' },
    tappa: 'tappa',
    tappe: 'tappe',
    paesi: 'Paesi',
    inPaese: (n: string, paese: string) => `${n} in ${paese}`,
  },
  en: {
    compagnia: { gruppo: 'in a group', coppia: 'as a couple', solo: 'solo' },
    tappa: 'stop',
    tappe: 'stops',
    paesi: 'countries',
    inPaese: (n: string, paese: string) => `${n} in ${paese}`,
  },
  es: {
    compagnia: { gruppo: 'en grupo', coppia: 'en pareja', solo: 'solo' },
    tappa: 'parada',
    tappe: 'paradas',
    paesi: 'países',
    inPaese: (n: string, paese: string) => `${n} en ${paese}`,
  },
} satisfies Record<Lingua, Record<string, string | Record<NonNullable<TripMeta['compagnia']>, string> | ((a: string, b: string) => string)>>

/** Prefisso delle tappe di rientro/arrivo (nelle tre lingue), da togliere per ricavare il luogo. */
export const PREFISSO_TAPPA =
  /^(Rientro|Ritorno|Arrivo) (a|ad|in) |^(Return|Back|Arrival|Arriving|Returning) (to|in|at) |^(Regreso|Vuelta|Llegada) (a|en) /i

/** Prima frase o primo inciso, per stare in una casella che si legge al volo. */
export function breve(testo: string | undefined, max = 100): string | undefined {
  if (!testo) return undefined
  let t = testo.replace(/\s+/g, ' ').trim()
  if (!t || NOTA_LAVORO.test(t)) return undefined
  const tagli = [': ', ' — ', ' – ', '. ', '; ']
    .map((s) => t.indexOf(s))
    .filter((i) => i > 3)
  if (tagli.length) t = t.slice(0, Math.min(...tagli))
  t = t.replace(/[.,;:]$/, '')
  if (t.length > max) t = t.slice(0, max).replace(/\s+\S*$/, '') + '…'
  // un ** aperto e tagliato a metà resterebbe in pagina così com'è
  if ((t.match(/\*\*/g) ?? []).length % 2 === 1) t = t.replace(/\*\*/g, '')
  return t.charAt(0).toUpperCase() + t.slice(1)
}

function prima(voci: Record<string, string>, test: (chiave: string) => boolean): string | undefined {
  const k = Object.keys(voci).find(test)
  return k ? voci[k] : undefined
}

const nomeTappa = (n: string) => n.replace(PREFISSO_TAPPA, '').trim().toLowerCase()

/** Paesi toccati: quelli nominati nella Categoria più quelli delle destinazioni collegate alle tappe. */
function paesiDelViaggio(viaggio: Viaggio, meta: TripMeta, lingua: Lingua): string[] {
  const paesi = new Set<string>()
  // le categorie dei viaggi restano in italiano in ogni lingua: si confrontano con i nomi italiani
  const perNome = new Map(getAllPaesi('it').map((p) => [p.nome.toLowerCase(), p.slug]))
  for (const c of viaggio.categorie) {
    const slug = perNome.get(c.toLowerCase())
    if (slug) paesi.add(slug)
  }
  const destinazioni = getAllDestinazioni(lingua)
  for (const t of meta.tappeMappa) {
    if (!t.destinazioneSlug) continue
    const trovate = destinazioni.filter((d) => d.slug === t.destinazioneSlug)
    const d = trovate.find((x) => x.paeseSlug === meta.paeseSlug) ?? (trovate.length === 1 ? trovate[0] : undefined)
    if (d) paesi.add(d.paeseSlug)
  }
  return [...paesi]
}

export type DatiRiepilogo = {
  durata?: string
  /** «Quando andare»: il periodo ideale per rifare il viaggio (Scheda pratica, poi mesiConsigliati). Mai la data di Rick. */
  quando?: string
  /** «Il mio viaggio»: quando è partito Rick, dal «Periodo del viaggio» del markdown; assente se l'intestazione è vuota. */
  ilMioViaggio?: string
  budget?: string
  /** Prima opzione per arrivare in centro dall'aeroporto (il resto è nella Scheda pratica). */
  aeroporto?: string
  ritmo?: string
  muoversi?: string
  tappe?: string
  /** «Con chi»: TripMeta.compagnia tradotta («in coppia»); assente se non è noto. */
  compagnia?: string
  /** Testo libero su come ha viaggiato («in autonomia, con auto a noleggio»): «Compagni di viaggio» del markdown, o viaggioInBreve.conChiSonoPartito. */
  comeHoViaggiato?: string
  adattoA?: string
}

/** Mesi consigliati in intervalli leggibili: [4,5,6,9,10] → «aprile-giugno, settembre-ottobre». */
function intervalliMesi(mesi: number[], lingua: Lingua): string | undefined {
  const m = [...new Set(mesi)].filter((x) => x >= 1 && x <= 12).sort((a, b) => a - b)
  if (!m.length) return undefined
  if (m.length === 12) return { it: 'tutto l\'anno', en: 'all year round', es: 'todo el año' }[lingua]
  const gruppi: number[][] = []
  for (const x of m) {
    const g = gruppi[gruppi.length - 1]
    if (g && x === g[g.length - 1] + 1) g.push(x)
    else gruppi.push([x])
  }
  // dicembre-gennaio: unisce l'ultimo gruppo al primo se l'anno «gira»
  if (gruppi.length > 1 && gruppi[0][0] === 1 && gruppi[gruppi.length - 1].at(-1) === 12) gruppi.unshift([...gruppi.pop()!, ...gruppi.shift()!])
  const nomi = NOMI_MESI[lingua]
  return gruppi.map((g) => (g.length === 1 ? nomi[g[0] - 1] : `${nomi[g[0] - 1]}-${nomi[g[g.length - 1] - 1]}`)).join(', ')
}

// la prima lettera, anche dopo un ** di grassetto («**aprile…» → «**Aprile…»)
const maiuscola = (t?: string) => (t ? t.replace(/\p{L}/u, (c) => c.toUpperCase()) : undefined)

/** Le prime voci di «adatto a» che stanno in una riga lunga; almeno la prima, accorciata. */
function adattoA(voci: string[]): string | undefined {
  const scelte: string[] = []
  for (const v of voci) {
    const t = v.trim()
    if (!t) continue
    if (scelte.length === 0) scelte.push(breve(t, 120) ?? t)
    else if ([...scelte, t].join(' · ').length <= 120) scelte.push(t)
    else break
  }
  return scelte.length ? scelte.join(' · ') : undefined
}

export function datiRiepilogo(viaggio: Viaggio, meta: TripMeta, lingua: Lingua): DatiRiepilogo {
  const t = T[lingua]
  const scheda = vociSchedaPratica(viaggio.schedaPratica)

  // due dati separati, mai nella stessa stringa: il periodo ideale (per ogni viaggio) e quello
  // in cui è partito Rick (solo se l'intestazione «Periodo del viaggio» c'è: i contenuti la
  // lasciano vuota quando la data non è certa)
  const quando =
    breve(prima(scheda, (k) => /^(quando|when|cu[aá]ndo)$/.test(k) || /^(quando andare|when to go|best time( to go)?|cu[aá]ndo (ir|viajar))/.test(k)), 70) ??
    intervalliMesi(mesiConsigliatiDelViaggio(viaggio.slug), lingua)
  const ilMioViaggio = viaggio.periodoBreve.trim() || undefined

  const totale = meta.budget.find((v) => /^(totale|total)$/i.test(v.etichetta.trim()))?.valore
  // dalla Scheda pratica vale solo una cifra: «gestito dal DMC» non è un budget
  const budgetScheda = breve(prima(scheda, (k) => /^(budget( indicativo)?|costi( indicativi)?|costs?|indicative budget|presupuesto( orientativo| indicativo)?|costes( orientativos)?)$/.test(k)), 110)
  const budget =
    breve(meta.budgetTotale, 110) ?? breve(totale, 110) ?? (budgetScheda && /\d/.test(budgetScheda) ? budgetScheda : undefined)

  const muoversi =
    breve(meta.trasporti, 110) ??
    breve(prima(scheda, (k) => /^(come ci si muove|come mi sono mosso|trasporti( interni)?|getting around|how i got around|transport|internal transport|domestic transport|c[oó]mo (moverse|me mov[ií]|se mueve|desplazarse)|transporte( interno)?)$/.test(k)), 110)

  // «Dall'aeroporto al centro» della Scheda pratica: qui solo l'aeroporto e la prima opzione
  const aeroportoIntero = prima(scheda, (k) => /^(dall['’]aeroporto( al centro)?|from the airport( to the cent(re|er))?|del aeropuerto( al centro)?|desde el aeropuerto( al centro)?)$/.test(k))
  let aeroporto: string | undefined
  if (aeroportoIntero) {
    let a = aeroportoIntero.replace(/\s+/g, ' ').trim().split(' · ')[0].replace(/[.;,]$/, '')
    if (a.length > 150) a = a.slice(0, 150).replace(/\s+\S*$/, '') + '…'
    if ((a.match(/\*\*/g) ?? []).length % 2 === 1) a = a.replace(/\*\*/g, '')
    aeroporto = a.charAt(0).toUpperCase() + a.slice(1)
  }

  const nomi = new Set(meta.tappeMappa.map((t) => nomeTappa(t.nome)).filter(Boolean))
  const paesi = paesiDelViaggio(viaggio, meta, lingua)
  let tappe: string | undefined
  if (nomi.size > 0) {
    const n = `${nomi.size} ${nomi.size === 1 ? t.tappa : t.tappe}`
    if (paesi.length > 1) tappe = `${paesi.length} ${t.paesi} · ${n}`
    else {
      const paese = getPaese(paesi[0] ?? meta.paeseSlug, lingua)?.nome
      tappe = paese ? t.inPaese(n, paese) : n
    }
  } else if (paesi.length > 1) tappe = `${paesi.length} ${t.paesi}`

  return {
    durata: maiuscola(viaggio.durataBreve),
    quando: maiuscola(quando),
    ilMioViaggio: maiuscola(ilMioViaggio),
    budget,
    aeroporto,
    ritmo: breve(meta.ritmo, 90),
    muoversi,
    tappe,
    compagnia: meta.compagnia ? maiuscola(t.compagnia[meta.compagnia]) : undefined,
    comeHoViaggiato: maiuscola(viaggio.compagniBreve || breve(meta.viaggioInBreve.conChiSonoPartito, 110)),
    adattoA: adattoA(meta.adattoA),
  }
}

/** Minuti di lettura del testo che finisce in pagina, a 200 parole al minuto. */
export function minutiDiLettura(viaggio: Viaggio): number {
  const testo = [
    viaggio.apertura,
    viaggio.schedaPratica,
    ...viaggio.giorni.map((g) => `${g.titolo} ${g.corpo}`),
    ...viaggio.sezioni.map((s) => `${s.titolo} ${s.corpo}`),
    viaggio.doveDormito,
    viaggio.doveMangiato,
    viaggio.chiusura,
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/\]\([^)]*\)/g, ']')
  const parole = testo.match(/[\p{L}\p{N}]+/gu)?.length ?? 0
  return Math.max(1, Math.ceil(parole / 200))
}

/* ------------------------------------------------------------------ */
/* «In breve»: il riquadro in cima alla pagina e la sua frase di sintesi */
/* ------------------------------------------------------------------ */

/** Le tappe della mappa nell'ordine di visita, senza ripetizioni («Rientro a Tokyo» è Tokyo). */
export function nomiTappe(meta: TripMeta): string[] {
  const visti = new Set<string>()
  const nomi: string[] = []
  for (const t of meta.tappeMappa) {
    const nome = t.nome.replace(PREFISSO_TAPPA, '').trim()
    const k = nome.toLowerCase()
    if (!nome || visti.has(k)) continue
    visti.add(k)
    nomi.push(nome)
  }
  return nomi
}

const FRASE = {
  it: {
    e: ' e ',
    paese: (p: string) => `in ${p}`,
    daA: (a: string, b: string) => `da ${a} a ${b}`,
    anello: (a: string) => `in anello da ${a}`,
    unaTappa: (a: string) => `a ${a}`,
    passando: (x: string) => `passando per ${x}`,
    altre: (n: number) => `altre ${n} tappe`,
    altreBreve: (n: number) => `e altre ${n}`,
    migliore: (m: string) => `quando andare: ${m}`,
    fatto: (p: string) => `il mio viaggio: ${p}`,
    budget: (b: string) => `budget indicativo: ${b}`,
  },
  en: {
    e: ' and ',
    paese: (p: string) => `in ${p}`,
    daA: (a: string, b: string) => `from ${a} to ${b}`,
    anello: (a: string) => `on a loop from ${a}`,
    unaTappa: (a: string) => `in ${a}`,
    passando: (x: string) => `by way of ${x}`,
    altre: (n: number) => `${n} more stops`,
    altreBreve: (n: number) => `and ${n} more`,
    migliore: (m: string) => `best time to go: ${m}`,
    fatto: (p: string) => `my trip: ${p}`,
    budget: (b: string) => `estimated budget: ${b}`,
  },
  es: {
    e: ' y ',
    paese: (p: string) => `en ${p}`,
    daA: (a: string, b: string) => `de ${a} a ${b}`,
    anello: (a: string) => `en circuito desde ${a}`,
    unaTappa: (a: string) => `en ${a}`,
    passando: (x: string) => `pasando por ${x}`,
    altre: (n: number) => `otras ${n} paradas`,
    altreBreve: (n: number) => `y ${n} más`,
    migliore: (m: string) => `cuándo ir: ${m}`,
    fatto: (p: string) => `mi viaje: ${p}`,
    budget: (b: string) => `presupuesto orientativo: ${b}`,
  },
} satisfies Record<Lingua, Record<string, string | ((a: string, b: string) => string) | ((n: number) => string)>>

/** «A, B e C» nella lingua. */
function elenco(voci: string[], e: string): string {
  return voci.length <= 1 ? (voci[0] ?? '') : `${voci.slice(0, -1).join(', ')}${e}${voci.at(-1)}`
}

const senzaMd = (t: string) => t.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
/** Minuscola iniziale solo per le parole comuni («Luglio 2023» → «luglio 2023»), non per sigle o nomi come «JR». */
const minuscola = (t: string, lingua: Lingua) =>
  lingua !== 'en' && /^\p{Lu}\p{Ll}/u.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t

const MAX_TAPPE_IN_BREVE = 6

export type DatiInBreve = DatiRiepilogo & {
  /** Le tappe principali in ordine di visita («A → B → C e altre 3»). */
  tappeInOrdine?: string
  /** Frase di sintesi autosufficiente: durata, percorso, periodo e budget (per la pagina, Google e le risposte AI). */
  sintesi: string
  /** Quante tappe ha la mappa (per i numeri grandi in cima all'«In breve»). */
  numeroTappe: number
  /** Il mese o i mesi migliori in breve («apr-giu»), se noti. */
  mesiMigliori?: string
}

/**
 * Dati dell'«In breve» in cima alla pagina viaggio e la frase di sintesi, costruita solo con
 * quello che c'è già (durata e periodo del markdown, tappe della mappa, mesi consigliati,
 * budget di TripMeta). Esempio: «9 giorni in Islanda in anello da Reykjavík, passando per Vík,
 * Höfn e Akureyri. Quando andare: giugno-agosto; il mio viaggio: luglio 2023. Budget indicativo: …».
 */
export function datiInBreve(viaggio: Viaggio, meta: TripMeta, lingua: Lingua): DatiInBreve {
  const d = datiRiepilogo(viaggio, meta, lingua)
  const f = FRASE[lingua]
  const nomi = nomiTappe(meta)

  const resto = nomi.length - MAX_TAPPE_IN_BREVE
  const tappeInOrdine = nomi.length ? nomi.slice(0, MAX_TAPPE_IN_BREVE).join(' → ') + (resto > 0 ? ` ${f.altreBreve(resto)}` : '') : undefined

  // percorso: il primo e l'ultimo luogo della mappa (in anello se coincidono), e fino a tre tappe in mezzo
  const tutte = meta.tappeMappa.map((t) => t.nome.replace(PREFISSO_TAPPA, '').trim()).filter(Boolean)
  let percorso = ''
  if (nomi.length === 1) percorso = f.unaTappa(nomi[0])
  else if (nomi.length > 1) {
    const primo = tutte[0]
    const ultimo = tutte[tutte.length - 1]
    const anello = primo.toLowerCase() === ultimo.toLowerCase()
    const mezzo = nomi.filter((n) => n.toLowerCase() !== primo.toLowerCase() && n.toLowerCase() !== ultimo.toLowerCase())
    const via = mezzo.length > 3 ? [...mezzo.slice(0, 3), f.altre(mezzo.length - 3)] : mezzo
    percorso = [anello ? f.anello(primo) : f.daA(primo, ultimo), via.length ? f.passando(elenco(via, f.e)) : ''].filter(Boolean).join(', ')
  }

  // «in Islanda» solo per i viaggi in un Paese, e non se l'unica tappa è il Paese stesso
  const paesi = paesiDelViaggio(viaggio, meta, lingua)
  const nomePaese = paesi.length <= 1 ? getPaese(paesi[0] ?? meta.paeseSlug, lingua)?.nome : undefined
  const dove = nomePaese && !(nomi.length === 1 && nomi[0].toLowerCase() === nomePaese.toLowerCase()) ? f.paese(nomePaese) : ''

  const mesiMigliori = intervalliMesi(mesiConsigliatiDelViaggio(viaggio.slug), lingua)
  const periodoMigliore = mesiMigliori ?? d.quando
  const fatto = d.ilMioViaggio

  const frasi = [
    // la durata senza le parentesi («9 giorni, 8 notti (6 in tenda…)»): i dettagli restano nella casella
    [d.durata ? minuscola(senzaMd(d.durata).replace(/\s*\([^)]*\)/g, ''), lingua) : '', dove, percorso].filter(Boolean).join(' '),
    [periodoMigliore && f.migliore(minuscola(senzaMd(periodoMigliore), lingua)), fatto && f.fatto(minuscola(senzaMd(fatto), lingua))].filter(Boolean).join('; '),
    // nella frase il budget intero se è breve, così non resta tagliato a metà con «…»
    d.budget ? f.budget(minuscola(senzaMd(meta.budgetTotale && meta.budgetTotale.length <= 160 ? meta.budgetTotale : d.budget), lingua)) : '',
  ]
    .map((s) => s.trim().replace(/[.;:,]+$/, ''))
    .filter(Boolean)
    .map((s) => `${maiuscola(s)}${s.endsWith('…') ? '' : '.'}`)
  return { ...d, tappeInOrdine, sintesi: frasi.join(' '), numeroTappe: nomi.length, mesiMigliori: mesiMigliori ?? undefined }
}
