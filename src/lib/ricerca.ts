// Ricerca nel sito senza librerie: indice statico (/cerca.json, generato al build e scaricato dal
// client solo alla prima apertura del pannello) + punteggio per pertinenza. Condiviso fra la route
// dell'indice, il pannello client e la pagina dei risultati /cerca.
//
// Oltre al confronto esatto o a inizio parola: sinonimi nelle tre lingue (thai → Thailandia,
// usa → Stati Uniti), più parole («visto india»: prima chi le ha tutte, poi chi ne ha quasi tutte)
// ed errori di battitura (distanza di modifica ≤ 1 sopra i 5 caratteri, ≤ 2 sopra i 9).

import { LOCALE, type Lingua } from './i18n/config'

export type TipoVoce = 'paese' | 'destinazione' | 'viaggio' | 'consiglio' | 'esperienza' | 'meraviglia'

export type VoceIndice = {
  tipo: TipoVoce
  nome: string
  href: string
  /** Paese (Paesi veri del viaggio; per i Paesi lo Stato delle regioni e il continente): secondo campo di ricerca. */
  paese: string
  /** Riga breve sotto il nome nei risultati. */
  dettaglio: string
  /** Tag, tipologia, località: terzo campo di ricerca. */
  tag: string[]
  /** Parole in più, che pesano poco (descrizione e titoli delle sezioni dei Consigli). */
  testo?: string
  immagine?: string
}

const ETICHETTE_GRUPPI: Record<Lingua, Record<TipoVoce, string>> = {
  it: { paese: 'Paesi', destinazione: 'Destinazioni', viaggio: 'Viaggi', consiglio: 'Consigli', esperienza: 'Esperienze', meraviglia: 'Meraviglie' },
  en: { paese: 'Countries', destinazione: 'Destinations', viaggio: 'Trips', consiglio: 'Travel tips', esperienza: 'Experiences', meraviglia: 'Wonders' },
  es: { paese: 'Países', destinazione: 'Destinos', viaggio: 'Viajes', consiglio: 'Consejos', esperienza: 'Experiencias', meraviglia: 'Maravillas' },
}

const ORDINE_GRUPPI: TipoVoce[] = ['paese', 'destinazione', 'viaggio', 'consiglio', 'esperienza', 'meraviglia']

/** Gruppi dei risultati, nell'ordine di visualizzazione, con l'etichetta nella lingua. */
export const gruppi = (lingua: Lingua): { tipo: TipoVoce; etichetta: string }[] =>
  ORDINE_GRUPPI.map((tipo) => ({ tipo, etichetta: ETICHETTE_GRUPPI[lingua][tipo] }))

/** Versione italiana, tenuta per compatibilità. */
export const GRUPPI = gruppi('it')

export const MAX_PER_GRUPPO = 8

/** Proposte quando non c'è nessun risultato (e nella pagina /cerca vuota). */
export const RICERCHE_POPOLARI: Record<Lingua, string[]> = {
  it: ['Giappone', 'Thailandia', 'Islanda', 'Aurora boreale', 'Bernina Express', 'New York'],
  en: ['Japan', 'Thailand', 'Iceland', 'Northern lights', 'Bernina Express', 'New York'],
  es: ['Japón', 'Tailandia', 'Islandia', 'Aurora boreal', 'Bernina Express', 'Nueva York'],
}

/** Minuscole, senza accenti, solo lettere e cifre separate da uno spazio. */
export function normalizza(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/*
 * Sinonimi, già normalizzati. Ogni gruppo vale in tutte e tre le lingue: chi scrive «thai» trova
 * la Thailandia, chi scrive «japon» nella pagina italiana trova il Giappone. Le voci con «>» davanti
 * fanno scattare il gruppo ma non si cercano a loro volta («america» porta agli Stati Uniti, ma
 * «usa» non deve portare all'America Centrale).
 */
const SINONIMI: string[][] = [
  ['thailandia', 'tailandia', 'thailand', 'thai', '>siam'],
  ['stati uniti', 'usa', 'united states', 'estados unidos', 'eeuu', '>america', '>us', '>stati uniti d america'],
  ['regno unito', 'inghilterra', 'england', 'united kingdom', 'uk', 'gran bretagna', 'great britain', 'britain', 'reino unido', 'inglaterra'],
  ['aurora boreale', 'aurora', 'northern lights', 'aurora borealis', 'aurora boreal', 'luci del nord'],
  ['giappone', 'japan', 'japon'],
  ['corea del sud', 'corea', 'south korea', 'korea'],
  ['emirati arabi uniti', 'emirati', 'uae', 'emiratos arabes', 'united arab emirates'],
  ['new york', 'nyc', 'nueva york'],
  ['citta del messico', 'mexico city', 'ciudad de mexico', 'cdmx'],
  ['messico', 'mexico'],
  ['scozia', 'scotland', 'escocia'],
  ['svizzera', 'switzerland', 'suiza'],
  ['egitto', 'egypt', 'egipto'],
  ['marocco', 'morocco', 'marruecos'],
  ['olanda', 'paesi bassi', 'netherlands', 'holland', 'paises bajos', 'holanda'],
  ['islanda', 'iceland', 'islandia'],
  ['norvegia', 'norway', 'noruega'],
  ['visto', 'visti', 'visa', 'visas', 'visado', 'visados'],
  ['treno', 'treni', 'train', 'trains', 'tren', 'trenes', 'ferrovia', 'railway'],
  ['dormire', 'alloggio', 'hotel', 'where to stay', 'dormir', 'alojamiento'],
  ['mangiare', 'cibo', 'ristoranti', 'food', 'eat', 'restaurants', 'comer', 'comida', 'restaurantes'],
  ['spiaggia', 'spiagge', 'beach', 'beaches', 'playa', 'playas'],
  ['sci', 'ski', 'skiing', 'esqui', 'settimana bianca', 'ski week'],
  ['quando andare', 'when to go', 'cuando ir', 'periodo migliore', 'best time'],
  ['costo', 'costi', 'quanto costa', 'budget', 'cost', 'how much', 'presupuesto', 'cuanto cuesta'],
]

type Concetto = { alternative: { parola: string; peso: number }[]; originale: string }

const GRUPPO_DI = new Map<string, number>()
SINONIMI.forEach((g, i) => g.forEach((v) => GRUPPO_DI.set(v.replace(/^>/, ''), i)))
const PIU_LUNGA = Math.max(...[...GRUPPO_DI.keys()].map((k) => k.split(' ').length))

/** Parole che non dicono niente da sole: tolte se nella ricerca c'è altro. */
const VUOTE = new Set(
  'a ad al alla alle allo ai agli il lo la le i gli un una uno di da del della dei delle in con per su e o ed the of to in on at for and or an el los las de del en y con por para un una'.split(' '),
)

type VoceNormalizzata = VoceIndice & { _nome: string; _paese: string; _tag: string; _testo: string }
export type IndicePreparato = {
  voci: VoceNormalizzata[]
  vocabolario: string[]
  /** Le stesse parole divise per lunghezza: gli errori ammessi si cercano solo fra quelle di lunghezza vicina. */
  perLunghezza: Map<number, string[]>
  /** Parole simili già calcolate (si scrive una lettera alla volta: le stesse parole tornano spesso). */
  simili: Map<string, string[]>
}

export function preparaIndice(voci: VoceIndice[]): IndicePreparato {
  const parole = new Set<string>()
  const pronte = voci.map((v) => {
    const n = {
      ...v,
      // spazio anche in fondo: i sinonimi e le parole corrette valgono solo come parole intere
      _nome: ` ${normalizza(v.nome)} `,
      _paese: ` ${normalizza(v.paese)} `,
      _tag: ` ${normalizza(v.tag.join(' '))} `,
      // con lo spazio anche in fondo: qui contano solo le parole intere (vedi `punti`)
      _testo: ` ${normalizza(v.testo ?? '')} `,
    }
    for (const campo of [n._nome, n._paese, n._tag, n._testo]) for (const p of campo.split(' ')) if (p.length >= 4) parole.add(p)
    return n
  })
  const vocabolario = [...parole]
  const perLunghezza = new Map<number, string[]>()
  for (const p of vocabolario) perLunghezza.set(p.length, [...(perLunghezza.get(p.length) ?? []), p])
  return { voci: pronte, vocabolario, perLunghezza, simili: new Map() }
}

/** Distanza di modifica (Levenshtein) fra a e b, oppure max + 1 appena la supera. */
export function distanza(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prima = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const riga = [i]
    let minimo = i
    for (let j = 1; j <= b.length; j++) {
      const v = Math.min(prima[j] + 1, riga[j - 1] + 1, prima[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      riga.push(v)
      if (v < minimo) minimo = v
    }
    if (minimo > max) return max + 1
    prima = riga
  }
  return prima[b.length]
}

/** Errori ammessi per una parola: nessuno fino a 5 caratteri, 1 da 6 a 9, 2 da 10 in su. */
export const erroriAmmessi = (parola: string) => (parola.length > 9 ? 2 : parola.length > 5 ? 1 : 0)

/** Le parole dell'indice a cui la parola scritta somiglia abbastanza (solo se non ne trova di esatte). */
function simili(parola: string, indice: IndicePreparato): string[] {
  const gia = indice.simili.get(parola)
  if (gia) return gia
  const max = erroriAmmessi(parola)
  const vicine: string[] = []
  for (let l = parola.length - max; l <= parola.length + max; l++) vicine.push(...(indice.perLunghezza.get(l) ?? []))
  const trovate = !max || indice.vocabolario.some((v) => v.startsWith(parola)) ? [] : vicine.filter((v) => distanza(parola, v, max) <= max)
  if (indice.simili.size > 500) indice.simili.clear()
  indice.simili.set(parola, trovate)
  return trovate
}

/** Dalla ricerca ai concetti da trovare: parole e frasi, ciascuna con i suoi sinonimi ed errori ammessi. */
function concetti(q: string, indice: IndicePreparato): Concetto[] {
  const tutte = q.split(' ')
  const parole = tutte.filter((p) => !VUOTE.has(p))
  const usate = parole.length ? parole : tutte
  const out: Concetto[] = []
  for (let i = 0; i < usate.length; ) {
    let trovato = false
    for (let n = Math.min(PIU_LUNGA, usate.length - i); n >= 1 && !trovato; n--) {
      const frase = usate.slice(i, i + n).join(' ')
      const g = GRUPPO_DI.get(frase)
      if (g === undefined) continue
      const alternative = SINONIMI[g]
        .filter((v) => !v.startsWith('>'))
        .map((v) => ({ parola: v, peso: v === frase ? 1 : 0.9 }))
      if (!alternative.some((a) => a.parola === frase)) alternative.unshift({ parola: frase, peso: 1 })
      out.push({ alternative, originale: frase })
      i += n
      trovato = true
    }
    if (trovato) continue
    const parola = usate[i]
    out.push({
      alternative: [{ parola, peso: 1 }, ...simili(parola, indice).map((v) => ({ parola: v, peso: 0.75 }))],
      originale: parola,
    })
    i++
  }
  return out
}

/** Sotto questa lunghezza un termine vale solo a inizio parola: «ski» non deve pescare dentro altre parole. */
const MIN_DENTRO = 4

/**
 * Punteggio di un termine in un campo (con uno spazio all'inizio e uno in fondo): inizio parola >
 * contenuto. I sinonimi e le correzioni (`intera`) contano solo come parole intere: «sci» → «esqui»
 * non deve trovare l'Esquilino.
 */
function punti(campo: string, termine: string, pesoInizio: number, pesoDentro: number, intera = false): number {
  if (intera) return campo.includes(` ${termine} `) ? pesoInizio : 0
  if (campo.includes(` ${termine}`)) return pesoInizio
  if (pesoDentro && termine.length >= MIN_DENTRO && !termine.includes(' ') && campo.includes(termine)) return pesoDentro
  return 0
}

/**
 * Nel testo lungo (descrizione, titoli delle sezioni) solo parole intere, o l'inizio di una parola
 * da 5 lettere in su: «sci» non deve trovare gli «scippi» dell'articolo su Roma.
 */
function puntiTesto(campo: string, termine: string, intera: boolean): number {
  if (campo.includes(` ${termine} `)) return 12
  if (!intera && termine.length >= 5 && campo.includes(` ${termine}`)) return 10
  return 0
}

function puntiConcetto(voce: VoceNormalizzata, c: Concetto): number {
  let migliore = 0
  for (const { parola, peso } of c.alternative) {
    const intera = peso < 1
    const p =
      peso *
      Math.max(
        punti(voce._nome, parola, 100, 50, intera),
        punti(voce._paese, parola, 40, 20, intera),
        punti(voce._tag, parola, 30, 15, intera),
        puntiTesto(voce._testo, parola, intera),
      )
    if (p > migliore) migliore = p
  }
  return migliore
}

/** Sotto questo numero di risultati con tutte le parole entrano anche quelli che ne hanno quasi tutte. */
const POCHI = 3

export function cerca(
  indice: IndicePreparato,
  query: string,
  lingua: Lingua,
  maxPerGruppo = MAX_PER_GRUPPO,
): Map<TipoVoce, VoceIndice[]> {
  const q = normalizza(query)
  const risultati = new Map<TipoVoce, VoceIndice[]>()
  if (!q) return risultati
  const lista = concetti(q, indice)

  const pieni: { voce: VoceNormalizzata; punteggio: number }[] = []
  const parziali: { voce: VoceNormalizzata; punteggio: number }[] = []
  for (const voce of indice.voci) {
    let totale = 0
    let presi = 0
    for (const c of lista) {
      const p = puntiConcetto(voce, c)
      if (p) {
        totale += p
        presi++
      }
    }
    if (!presi) continue
    // Nome che comincia con la frase intera, o identico: in cima.
    if (voce._nome.startsWith(` ${q}`)) totale += 60
    if (voce._nome === ` ${q} `) totale += 40
    if (presi === lista.length) pieni.push({ voce, punteggio: totale })
    else if (lista.length > 1 && presi >= lista.length - 1) parziali.push({ voce, punteggio: totale })
  }

  const ordina = (a: { voce: VoceNormalizzata; punteggio: number }, b: { voce: VoceNormalizzata; punteggio: number }) =>
    b.punteggio - a.punteggio || a.voce.nome.localeCompare(b.voce.nome, LOCALE[lingua].html)
  pieni.sort(ordina)
  parziali.sort(ordina)
  const trovati = pieni.length >= POCHI ? pieni : [...pieni, ...parziali]

  for (const { voce } of trovati) {
    const gruppo = risultati.get(voce.tipo) ?? []
    if (gruppo.length < maxPerGruppo) {
      gruppo.push(voce)
      risultati.set(voce.tipo, gruppo)
    }
  }
  return risultati
}
