import type { Consiglio } from '@/content/consigli/tipi'
import type { Lingua } from './i18n/config'
import { getAllConsigli } from './consigli'
import { areaDelPaese, paesiDelViaggio } from './viaggi-filtri'

/*
 * Temi e Paesi degli articoli dei Consigli, ricavati dai dati che ci sono già (slug, destinazione,
 * viaggi collegati): niente campo nuovo nei 77 file. Li usano l'indice /consigli (sezioni per tema,
 * filtro per Paese o area), le pagine Paese e l'indice della ricerca.
 */

export const TEMI = ['quando', 'dormire', 'mangiare', 'confronti', 'trasporti', 'panorami', 'altro'] as const
export type Tema = (typeof TEMI)[number]

export const NOMI_TEMI: Record<Lingua, Record<Tema, string>> = {
  it: {
    quando: 'Quando andare',
    dormire: 'Dove dormire',
    mangiare: 'Dove mangiare e bere',
    confronti: 'X o Y: quale scegliere',
    trasporti: 'Treni e trasporti',
    panorami: 'Panorami e serate',
    altro: 'Altri consigli',
  },
  en: {
    quando: 'When to go',
    dormire: 'Where to stay',
    mangiare: 'Where to eat and drink',
    confronti: 'X or Y: which to choose',
    trasporti: 'Trains and getting around',
    panorami: 'Views and evenings out',
    altro: 'More tips',
  },
  es: {
    quando: 'Cuándo ir',
    dormire: 'Dónde dormir',
    mangiare: 'Dónde comer y beber',
    confronti: 'X o Y: cuál elegir',
    trasporti: 'Trenes y transporte',
    panorami: 'Miradores y noches',
    altro: 'Más consejos',
  },
}

/** Le eccezioni alle regole sugli slug. */
const TEMA_FISSO: Record<string, Tema> = {
  'aurora-boreale-dove-quando': 'quando',
  'thailandia-quale-mare-quando': 'quando',
  'singapore-hawker-centre': 'mangiare',
  'edimburgo-whisky-bar': 'mangiare',
  'mercati-di-londra': 'mangiare',
  'bernina-express-tirano-st-moritz': 'trasporti',
  'domodossola-berna-in-treno': 'trasporti',
  'guida-a-sinistra': 'trasporti',
  'kyoto-all-alba': 'panorami',
}

export function temaDel(slug: string): Tema {
  if (TEMA_FISSO[slug]) return TEMA_FISSO[slug]
  if (/^(dove-andare-|quando-andare-)/.test(slug)) return 'quando'
  if (slug.startsWith('dove-dormire-')) return 'dormire'
  if (slug.startsWith('dove-mangiare-')) return 'mangiare'
  if (/-o-/.test(slug)) return 'confronti'
  if (/rooftop|panoram|miradouros|di-sera/.test(slug)) return 'panorami'
  return 'altro'
}

/** Gli articoli «dove andare a <mese>» parlano di tutto il mondo: non stanno sotto nessun Paese. */
const generale = (c: Consiglio) => /^dove-andare-a/.test(c.slug)

/** Slug dei Paesi di un articolo: quello della destinazione, poi quelli dei viaggi collegati. */
export function paesiDelConsiglio(c: Consiglio): string[] {
  if (generale(c)) return []
  const daDestinazione = c.destinazione ? [c.destinazione.split('/')[0]] : []
  return [...new Set([...daDestinazione, ...c.viaggi.flatMap((v) => paesiDelViaggio(v))])]
}

export function areeDelConsiglio(c: Consiglio): string[] {
  return [...new Set(paesiDelConsiglio(c).map(areaDelPaese).filter((a): a is string => !!a))]
}

/** Gli articoli che parlano di un Paese (per la sezione nella pagina Paese). */
export function consigliDelPaese(paeseSlug: string): Consiglio[] {
  return getAllConsigli().filter((c) => paesiDelConsiglio(c).includes(paeseSlug))
}

/** Titoli delle sezioni (## e ###) del corpo: parole chiave in più per la ricerca («Volo e visto»). */
export function sezioniDel(testo: string): string[] {
  return [...testo.matchAll(/^#{2,3}\s+(.+)$/gm)].map((m) => m[1].replace(/[*_`[\]]/g, '').trim())
}
