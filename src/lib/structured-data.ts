import { siteConfig, socialPubblici } from './site-config'
import { LOCALE, type Lingua } from './i18n/config'
import { localizza } from './i18n/percorsi'
import { SITO } from './i18n/sito'

/**
 * Helper per i dati strutturati schema.org. Restituiscono oggetti da passare a
 * <JsonLd />: tenerli qui evita di ripetere url assoluti e @context in ogni
 * pagina, e rende esplicito quale tipo usiamo dove.
 */

/** `percorso` è canonico (italiano, senza prefisso): lo traduce per la lingua. */
function url(percorso: string, lingua: Lingua): string {
  return `${siteConfig.url}${localizza(percorso, lingua)}`
}

const ID_AUTORE = `${siteConfig.url}/#riccardo-basilico`
const idSito = (lingua: Lingua) => `${url('/', lingua)}#sito`

const T = {
  it: { jobTitle: 'Osteopata', knowsAbout: ['Viaggi', 'Itinerari di viaggio', 'Trekking', 'Osteopatia'] },
  en: { jobTitle: 'Osteopath', knowsAbout: ['Travel', 'Travel itineraries', 'Trekking', 'Osteopathy'] },
  es: { jobTitle: 'Osteópata', knowsAbout: ['Viajes', 'Itinerarios de viaje', 'Senderismo', 'Osteopatía'] },
} satisfies Record<Lingua, { jobTitle: string; knowsAbout: string[] }>

/** Chi scrive il sito: stessa persona della sezione «The face behind the project» in Home. */
export function autore(lingua: Lingua) {
  return {
    '@type': 'Person',
    '@id': ID_AUTORE,
    name: 'Riccardo Basilico',
    alternateName: 'Rick',
    jobTitle: T[lingua].jobTitle,
    image: `${siteConfig.url}/images/chi-sono/riccardo-basilico-taj-mahal.jpg`,
    url: url('/chi-sono', lingua),
    knowsAbout: T[lingua].knowsAbout,
    // profili social veri (site-config): legano l'autore alla stessa persona fuori dal sito
    ...(socialPubblici.length ? { sameAs: socialPubblici.map((s) => s.url) } : {}),
  }
}

/** Versione italiana, tenuta per compatibilità. */
export const AUTORE = autore('it')

/**
 * Dati del sito, nel layout di ogni pagina: WebSite e Blog (niente SearchAction: Google ha ritirato
 * il box di ricerca nei sitelink a novembre 2024), entrambi pubblicati da Rick. È un diario personale, non un'azienda: niente Organization
 * inventata, l'editore è la persona. Gli @id legano questi nodi all'autore degli articoli.
 */
export function sitoJsonLd(lingua: Lingua) {
  const home = url('/', lingua)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': idSito(lingua),
        name: siteConfig.brandName,
        url: home,
        description: SITO[lingua].description,
        inLanguage: LOCALE[lingua].html,
        publisher: { '@id': ID_AUTORE },
      },
      {
        '@type': 'Blog',
        '@id': `${home}#blog`,
        name: siteConfig.brandName,
        description: SITO[lingua].description,
        url: home,
        inLanguage: LOCALE[lingua].html,
        isPartOf: { '@id': idSito(lingua) },
        author: { '@id': ID_AUTORE },
        publisher: { '@id': ID_AUTORE },
      },
      autore(lingua),
    ],
  }
}

/** Autore, per la Home (il WebSite è già nel layout): dice a Google e ai motori AI chi c'è dietro il diario. */
export function autoreJsonLd(lingua: Lingua) {
  return { '@context': 'https://schema.org', ...autore(lingua) }
}

export type VoceBreadcrumb = { nome: string; percorso: string }

/** Traccia il percorso di navigazione: aiuta Google a mostrare le briciole nei risultati. */
export function breadcrumbJsonLd(voci: VoceBreadcrumb[], lingua: Lingua) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: voci.map((voce, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: voce.nome,
      item: url(voce.percorso, lingua),
    })),
  }
}

/** Un itinerario raccontato giorno per giorno è a tutti gli effetti un articolo di diario. */
export function articoloViaggioJsonLd(
  {
    titolo,
    descrizione,
    percorso,
    sezioni,
    aggiornato,
    pubblicato,
  }: {
    titolo: string
    descrizione: string
    percorso: string
    sezioni: string[]
    /** Data dell'ultima modifica, AAAA-MM-GG. */
    aggiornato?: string
    /** Data di pubblicazione, AAAA-MM-GG. */
    pubblicato?: string
  },
  lingua: Lingua,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: titolo,
    description: descrizione,
    url: url(percorso, lingua),
    image: `${url(percorso, lingua)}/opengraph-image`,
    inLanguage: LOCALE[lingua].html,
    mainEntityOfPage: url(percorso, lingua),
    author: autore(lingua),
    publisher: autore(lingua),
    isPartOf: { '@id': `${url('/', lingua)}#blog` },
    articleSection: sezioni,
    ...(pubblicato ? { datePublished: pubblicato } : {}),
    ...(aggiornato ? { dateModified: aggiornato } : {}),
  }
}

/**
 * La pagina web che descrive un luogo (destinazione, meraviglia): porta autore e date,
 * che su TouristDestination/TouristAttraction non esistono. `about` rimanda al luogo.
 */
export function paginaLuogoJsonLd(
  {
    nome,
    percorso,
    pubblicato,
    aggiornato,
    luogo,
  }: { nome: string; percorso: string; pubblicato?: string; aggiornato?: string; luogo: Record<string, unknown> },
  lingua: Lingua,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: nome,
    url: url(percorso, lingua),
    inLanguage: LOCALE[lingua].html,
    isPartOf: { '@id': idSito(lingua) },
    author: autore(lingua),
    publisher: { '@id': ID_AUTORE },
    ...(pubblicato ? { datePublished: pubblicato } : {}),
    ...(aggiornato ? { dateModified: aggiornato } : {}),
    about: { ...luogo, url: url(percorso, lingua) },
  }
}

/**
 * Domande e risposte dalla sezione «Domande frequenti» di un testo markdown
 * (formato: **Domanda?** a capo risposta). I link markdown diventano testo.
 */
export function faqDaMarkdown(corpo: string): DomandaRisposta[] {
  const inizio = corpo.search(/^## (Domande frequenti|FAQ|Frequently asked questions|Preguntas frecuentes)\s*$/m)
  if (inizio < 0) return []
  const resto = corpo.slice(inizio).split('\n').slice(1).join('\n')
  const fine = resto.search(/^## /m)
  const sezione = fine < 0 ? resto : resto.slice(0, fine)
  const voci: DomandaRisposta[] = []
  for (const m of sezione.matchAll(/\*\*(.+?)\*\*\s*\n((?:(?!\*\*)[^\n]+\n?)+)/g)) {
    const risposta = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*?/g, '').trim()
    voci.push({ domanda: m[1].trim(), risposta })
  }
  return voci
}

/** Indice di raccolta: usato dalle pagine elenco (viaggi, destinazioni, meraviglie). */
export function raccoltaJsonLd(
  {
    nome,
    descrizione,
    percorso,
    elementi,
  }: {
    nome: string
    descrizione: string
    percorso: string
    elementi: { nome: string; percorso: string }[]
  },
  lingua: Lingua,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: nome,
    description: descrizione,
    url: url(percorso, lingua),
    inLanguage: LOCALE[lingua].html,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: elementi.length,
      itemListElement: elementi.map((elemento, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: elemento.nome,
        url: url(elemento.percorso, lingua),
      })),
    },
  }
}

export type DomandaRisposta = { domanda: string; risposta?: string }

/**
 * Domande frequenti costruite sulle informazioni pratiche già visibili nella
 * pagina (costo, durata, periodo…): per i motori di risposta AI e per Google.
 * Le voci senza risposta si saltano; sotto due domande non si emette nulla.
 */
export function vociFaq(voci: DomandaRisposta[]): Required<DomandaRisposta>[] {
  return voci
    .filter((v): v is Required<DomandaRisposta> => Boolean(v.risposta?.trim()))
    .map((v) => ({ ...v, risposta: v.risposta.replace(/\*\*|__|\[([^\]]+)\]\([^)]*\)/g, '$1').trim() }))
}

/**
 * Il markup va emesso solo per domande e risposte visibili in pagina (linee guida Google):
 * per le domande costruite dai campi pratici c'è <DomandeRapide>, che le mostra e le marca insieme.
 */
export function faqJsonLd(voci: DomandaRisposta[], lingua: Lingua) {
  const piene = vociFaq(voci)
  if (piene.length < 2) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: LOCALE[lingua].html,
    mainEntity: piene.map((v) => ({
      '@type': 'Question',
      name: v.domanda,
      acceptedAnswer: { '@type': 'Answer', text: v.risposta },
    })),
  }
}

/**
 * L'itinerario come TouristTrip: le tappe in ordine (ItemList), con il link alla scheda della
 * destinazione quando esiste. Accompagna il BlogPosting della pagina viaggio, che resta il
 * racconto; questo è il percorso, leggibile dai motori di risposta («itinerario di 7 giorni in…»).
 * Sotto le due tappe non si emette nulla.
 */
export function viaggioTuristicoJsonLd(
  {
    titolo,
    descrizione,
    percorso,
    tappe,
    tipi,
  }: {
    titolo: string
    descrizione: string
    percorso: string
    tappe: { nome: string; percorso?: string }[]
    /** Stili del viaggio già tradotti (es. «Natura», «Città»): diventano touristType. */
    tipi?: string[]
  },
  lingua: Lingua,
) {
  if (tappe.length < 2) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: titolo,
    description: descrizione,
    url: url(percorso, lingua),
    inLanguage: LOCALE[lingua].html,
    ...(tipi?.length ? { touristType: tipi } : {}),
    provider: { '@id': ID_AUTORE },
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: tappe.length,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      itemListElement: tappe.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Place',
          name: t.nome,
          ...(t.percorso ? { url: url(t.percorso, lingua) } : {}),
        },
      })),
    },
  }
}
