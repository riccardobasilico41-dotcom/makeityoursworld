import { richNodes } from '@/components/ui/Rich'
import type { Metadata } from 'next'
import { Filigrana } from '@/components/Filigrana'
import { SalvaBottone } from '@/components/SalvaBottone'
import { ScaricaGuida } from '@/components/ScaricaGuida'
import { FirmaAutore, FirmaBreve } from '@/components/FirmaAutore'
import { OrganizzaViaggio, PrenotaViaggio } from '@/components/OrganizzaViaggio'
import { luoghiDaPrenotare, viaggioInAuto } from '@/lib/prenota-viaggio'
import { notFound } from 'next/navigation'
import { listaPerViaggio, copertina as copertinaViaggio, editoriale } from '@/lib/i18n/contenuti'
import { linguaCorrente } from '@/lib/i18n/server'
import { type Lingua } from '@/lib/i18n/config'

/** Vecchi indirizzi con «-360» (titoli rinominati il 30/10/2026): redirect permanente al nuovo. */
import { Prose } from '@/components/Prose'
import { CardRicordo } from '@/components/scheda/CardRicordo'
import { Tendina } from '@/components/Tendina'
import { ScrollProgress } from '@/components/motion-primitives/scroll-progress'
import { TripSummary } from '@/components/TripSummary'
import { ReelDalViaggio } from '@/components/ReelDalViaggio'
import { reelsPerViaggio } from '@/content/reels'
import { RiepilogoViaggio } from '@/components/RiepilogoViaggio'
import { datiInBreve, minutiDiLettura, PREFISSO_TAPPA, type DatiInBreve } from '@/lib/riepilogo-viaggio'
import { InBreve } from '@/components/InBreve'
import { pdfGuida } from '@/lib/guide-pdf'
import { testiPdf } from '@/components/ScaricaGuida'
import { Clock, Compass, MapPinned, RotateCcw, Search, Sparkles, Users } from 'lucide-react'
import { InfoPratiche } from '@/components/scheda/Blocchi'
import { BudgetBreakdown } from '@/components/BudgetBreakdown'
import type { TocItem } from '@/components/StickyTableOfContents'
import { GiorniBarraMobile, type VoceGiorno } from '@/components/signature/GiorniBarraMobile'
import { IndiceViaggio } from '@/components/signature/IndiceViaggio'
import { idGiorno, numeroGiorno, partiGiorno, tappeDeiGiorni } from '@/components/signature/giorni-ancore'
import { AltreGuidePaese } from '@/components/AltreGuidePaese'
import { areaDelPaese, conPaesiDelleDestinazioni, paesiDelViaggio } from '@/lib/viaggi-filtri'
import { AREE } from '@/lib/aree'
import { PageHeader } from '@/components/ui/PageHeader'
import { creditiCopertine } from '@/content/viaggi-copertine-crediti'
import { creditiHeroVideo } from '@/content/viaggi-hero-video-crediti'
import { DaySectionSignature } from '@/components/signature/DaySectionSignature'
import { creditiGiornoFoto } from '@/content/viaggi-giorno-foto-crediti'
import { RouteLine } from '@/components/signature/RouteLine'
import { MappaRottaDifferita } from '@/components/signature/rotta-client'
import Link from '@/components/ui/Link'
import { datiRotta } from '@/lib/mappa-rotta'
import { linkGoogleMaps, luoghiDellaRotta } from '@/lib/luoghi-rotta'
import { localizza } from '@/lib/i18n/percorsi'
import { dateContenuto, dataLeggibile } from '@/lib/date-contenuti'
import { Container } from '@/components/ui/Container'
import { colorePaese, testaTitolo } from '@/lib/colori-etichette'
import { getAllViaggi, getViaggioBySlug, type Viaggio } from '@/lib/viaggi'
import { emailPubblica, giscusAttivo, siteConfig } from '@/lib/site-config'
import { getEsperienzeDelViaggio, getPaese, getTripMeta } from '@/lib/geo'
import { ExperienceCard } from '@/components/ExperienceCard'
import { TimbroViaggio } from '@/components/signature/TimbroViaggio'
import { coordinateDestinazioni } from '@/content/mappe/coordinate'
import { SIZES } from '@/lib/schede'
import type { Esperienza } from '@/lib/types'
import type { ViaggioInBreve, TripMeta } from '@/lib/types'
import { getContinente, slugify } from '@/lib/utils'
import { JsonLd } from '@/components/JsonLd'
import { articoloViaggioJsonLd, breadcrumbJsonLd, viaggioTuristicoJsonLd } from '@/lib/structured-data'
import { DomandeRapide } from '@/components/scheda/DomandeRapide'
import { linkDestinazione } from '@/lib/link-destinazione'
import { RelatedContent } from '@/components/RelatedContent'
import { getAllConsigli } from '@/lib/consigli'
import { etichetta, etichette } from '@/lib/i18n/etichette'
import type { EditorialMeta } from '@/content/viaggi-editorial'
import { getHeroVideo } from '@/content/viaggi-hero-video'
import { pageMetadata, primoTitoloCheSta, titoloSeoViaggio } from '@/lib/seo'
import { DomandeViaggio } from '@/components/domande/DomandeViaggio'
import { PrenotaHotelNoti } from '@/components/LinkPartner'
import { CommentiGiscus } from '@/components/CommentiGiscus'
import { hotelNoti } from '@/lib/hotel-noti'
import { ProssimaDestinazione } from '@/components/ProssimaDestinazione'
import { domandePubblicate } from '@/lib/domande/archivio'
import type { Domanda } from '@/lib/domande/tipi'

const T = {
  it: {
    faqGiorni: (p: string) => `Quanti giorni servono per un viaggio in ${p}?`,
    faqCosto: (p: string) => `Quanto costa un viaggio in ${p}?`,
    faqQuando: (p: string) => `Quando andare in ${p}?`,
    home: 'Home',
    viaggi: 'Viaggi',
    inBreve: 'Perché questo viaggio',
    mappa: 'Mappa',
    itinerarioZone: 'Itinerario per zone',
    itinerarioGiorni: 'Itinerario giorno per giorno',
    esperienze: 'Cosa fare lungo il viaggio',
    esperienzeLead: 'Le esperienze sul percorso, ognuna con la sua scheda: costi, durata, come prenotare.',
    altreEsperienze: (n: number) => `Altre ${n} esperienze`,
    cosaVedere: 'Cosa vedere e fare',
    doveDormire: 'Dove dormire',
    doveMangiare: 'Dove mangiare',
    budget: 'Budget',
    consigli: 'Consigli pratici',
    errori: 'Errori da evitare',
    organizza: 'Organizza il viaggio',
    schedaPratica: 'Scheda pratica',
    inQuestaPagina: 'In questa pagina',
    min: 'min',
    diLettura: 'di lettura',
    periodo: 'Il mio viaggio: ',
    durata: 'Durata: ',
    effettuato: (p: string) => `Viaggio effettuato nel periodo: ${p}.`,
    verifica: 'Prezzi, orari, documenti e traghetti vanno sempre verificati prima della partenza.',
    laRotta: 'La rotta',
    rottaLead: "Le tappe dell'itinerario, nell'ordine in cui si visitano.",
    rottaLeadMappa: "Le tappe dell'itinerario su una mappa vera, nell'ordine in cui si visitano: tocca un numero per avvicinarti e aprire la scheda.",
    tappeInOrdine: 'Le tappe, in ordine',
    apriMaps: 'Apri il percorso in Google Maps',
    scaricaKml: 'Salva le tappe in Google My Maps (KML)',
    kmlAiuto: 'In My Maps: «Crea una nuova mappa» → «Importa» e scegli il file. Poi la ritrovi nell\'app di Google Maps, in Salvati → Mappe.',
    aggiornato: 'Aggiornato il',
    segnala: 'Segnala un errore',
    oggettoErrore: (t: string) => `Errore nella pagina: ${t}`,
    rottaLeadUnica: (nome: string) => `Tutte le tappe del viaggio ruotano attorno a una sola destinazione, ${nome}: la mappa mostra dove si trova.`,
    doveHoDormito: 'Dove ho dormito',
    doveHoDormitoSub: 'Gli hotel tappa per tappa, con le alternative',
    doveHoMangiato: 'Dove ho mangiato',
    percheHoScelto: 'Perché ho scelto questo viaggio',
    cosaCercavo: 'Cosa cercavo',
    treEsperienzePiuBelle: 'Le tre esperienze più belle',
    cosaCambierei: 'Cosa cambierei oggi',
    sennoDiPoi: 'Con il senno di poi: cosa farei diversamente',
    aChiLoConsiglio: 'A chi lo consiglio',
    guideCollegate: 'Guide nate da questo viaggio',
    guida: 'Guida',
  },
  en: {
    faqGiorni: (p: string) => `How many days do you need for a trip to ${p}?`,
    faqCosto: (p: string) => `How much does a trip to ${p} cost?`,
    faqQuando: (p: string) => `When is the best time to go to ${p}?`,
    home: 'Home',
    viaggi: 'Trips',
    inBreve: 'Why this trip',
    mappa: 'Map',
    itinerarioZone: 'Itinerary by area',
    itinerarioGiorni: 'Day-by-day itinerary',
    esperienze: 'Things to do along the way',
    esperienzeLead: 'The experiences on the route, each with its own page: cost, duration, how to book.',
    altreEsperienze: (n: number) => `${n} more experiences`,
    cosaVedere: 'What to see and do',
    doveDormire: 'Where to sleep',
    doveMangiare: 'Where to eat',
    budget: 'Budget',
    consigli: 'Practical tips',
    errori: 'Mistakes to avoid',
    organizza: 'Plan the trip',
    schedaPratica: 'Practical info',
    inQuestaPagina: 'On this page',
    min: 'min',
    diLettura: 'read',
    periodo: 'My trip: ',
    durata: 'Length: ',
    effettuato: (p: string) => `Trip taken in: ${p}.`,
    verifica: 'Prices, opening hours, documents and ferries should always be checked before departure.',
    laRotta: 'The route',
    rottaLead: 'The stops of the itinerary, in the order they are visited.',
    rottaLeadMappa: 'The stops of the itinerary on a real map, in the order they are visited: tap a number to zoom in and open its page.',
    tappeInOrdine: 'The stops, in order',
    apriMaps: 'Open the route in Google Maps',
    scaricaKml: 'Save the stops to Google My Maps (KML)',
    kmlAiuto: 'In My Maps: “Create a new map” → “Import” and pick the file. You will then find it in the Google Maps app, under Saved → Maps.',
    aggiornato: 'Updated on',
    segnala: 'Report a mistake',
    oggettoErrore: (t: string) => `Mistake on the page: ${t}`,
    rottaLeadUnica: (nome: string) => `Every stop of the trip revolves around a single destination, ${nome}: the map shows where it is.`,
    doveHoDormito: 'Where I stayed',
    doveHoDormitoSub: 'The hotels stop by stop, with alternatives',
    doveHoMangiato: 'Where I ate',
    percheHoScelto: 'Why I chose this trip',
    cosaCercavo: 'What I was looking for',
    treEsperienzePiuBelle: 'The three best experiences',
    cosaCambierei: 'What I would change today',
    sennoDiPoi: "With hindsight: what I'd do differently",
    aChiLoConsiglio: 'Who I recommend it to',
    guideCollegate: 'Guides born from this trip',
    guida: 'Guide',
  },
  es: {
    faqGiorni: (p: string) => `¿Cuántos días hacen falta para un viaje a ${p}?`,
    faqCosto: (p: string) => `¿Cuánto cuesta un viaje a ${p}?`,
    faqQuando: (p: string) => `¿Cuándo ir a ${p}?`,
    home: 'Inicio',
    viaggi: 'Viajes',
    inBreve: 'Por qué este viaje',
    mappa: 'Mapa',
    itinerarioZone: 'Itinerario por zonas',
    itinerarioGiorni: 'Itinerario día a día',
    esperienze: 'Qué hacer durante el viaje',
    esperienzeLead: 'Las experiencias del recorrido, cada una con su ficha: precio, duración, cómo reservar.',
    altreEsperienze: (n: number) => `Otras ${n} experiencias`,
    cosaVedere: 'Qué ver y hacer',
    doveDormire: 'Dónde dormir',
    doveMangiare: 'Dónde comer',
    budget: 'Presupuesto',
    consigli: 'Consejos prácticos',
    errori: 'Errores que evitar',
    organizza: 'Organiza el viaje',
    schedaPratica: 'Ficha práctica',
    inQuestaPagina: 'En esta página',
    min: 'min',
    diLettura: 'de lectura',
    periodo: 'Mi viaje: ',
    durata: 'Duración: ',
    effettuato: (p: string) => `Viaje realizado en el periodo: ${p}.`,
    verifica: 'Los precios, horarios, documentos y ferris deben comprobarse siempre antes de salir.',
    laRotta: 'La ruta',
    rottaLead: 'Las paradas del itinerario, en el orden en que se visitan.',
    rottaLeadMappa: 'Las paradas del itinerario en un mapa real, en el orden en que se visitan: toca un número para acercarte y abrir su ficha.',
    tappeInOrdine: 'Las paradas, en orden',
    apriMaps: 'Abrir la ruta en Google Maps',
    scaricaKml: 'Guardar las paradas en Google My Maps (KML)',
    kmlAiuto: 'En My Maps: «Crear un mapa nuevo» → «Importar» y elige el archivo. Luego lo encuentras en la app de Google Maps, en Guardados → Mapas.',
    aggiornato: 'Actualizado el',
    segnala: 'Avisar de un error',
    oggettoErrore: (t: string) => `Error en la página: ${t}`,
    rottaLeadUnica: (nome: string) => `Todas las paradas del viaje giran en torno a un solo destino, ${nome}: el mapa muestra dónde está.`,
    doveHoDormito: 'Dónde dormí',
    doveHoDormitoSub: 'Los hoteles parada a parada, con alternativas',
    doveHoMangiato: 'Dónde comí',
    percheHoScelto: 'Por qué elegí este viaje',
    cosaCercavo: 'Qué buscaba',
    treEsperienzePiuBelle: 'Las tres mejores experiencias',
    cosaCambierei: 'Qué cambiaría hoy',
    sennoDiPoi: 'Visto ahora: qué haría distinto',
    aChiLoConsiglio: 'A quién se lo recomiendo',
    guideCollegate: 'Guías nacidas de este viaje',
    guida: 'Guía',
  },
} satisfies Record<Lingua, Record<string, string | ((p: string) => string) | ((n: number) => string)>>

// slug fuori dall'elenco: nessuna rotta, quindi la 404 vera di global-not-found.tsx (già nell'HTML)
export const dynamicParams = false

export async function generateStaticParams() {
  // gli slug dei viaggi sono uguali in ogni lingua
  return getAllViaggi('en').map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lingua = await linguaCorrente()
  const viaggio = getViaggioBySlug(slug, lingua)
  if (!viaggio) return {}

  const editorial = editoriale(slug, lingua)
  return pageMetadata({
    ogPropria: true, // opengraph-image.tsx della pagina
    title: primoTitoloCheSta([editorial.seoTitle, editorial.titoloBreve, titoloSeoViaggio(viaggio.titolo)]),
    description: editorial.seoDescription ?? viaggio.descrizione,
    socialTitle: editorial.socialTitle,
    socialDescription: editorial.socialDescription,
    path: `/viaggi/${viaggio.slug}`,
    type: 'article',
    lingua,
  })
}

const CAMPI_VIAGGIO_IN_BREVE = [
  'percheHoScelto',
  'cosaCercavo',
  'treEsperienzePiuBelle',
  'aChiLoConsiglio',
] as const satisfies (keyof ViaggioInBreve)[]

const ICONE_IN_BREVE = {
  percheHoScelto: Compass,
  cosaCercavo: Search,
  treEsperienzePiuBelle: Sparkles,
  cosaCambierei: RotateCcw,
  aChiLoConsiglio: Users,
} as const

/** Voce «Prenota» della barra dei giorni su mobile: porta al riquadro dopo «In breve». */
const T_PRENOTA: Record<Lingua, string> = { it: 'Prenota', en: 'Book', es: 'Reservar' }

export default async function ViaggioPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const lingua = await linguaCorrente()
  const t = T[lingua]
  const viaggio = getViaggioBySlug(slug, lingua)
  if (!viaggio) notFound()

  const meta = getTripMeta(viaggio.slug, lingua)
  if (!meta) notFound()
  const copertina = copertinaViaggio(viaggio.slug, lingua)
  const editorial = editoriale(viaggio.slug, lingua)
  // domande dei lettori già moderate: lette in cache, la pagina resta statica (la moderazione la rigenera)
  const domande = await domandePubblicate(viaggio.slug, lingua)

  const cosaVedereSezione = viaggio.sezioni.find((s) => /^(Cosa vedere|What to see|Qué ver)/i.test(s.titolo))
  const consigliSezione = viaggio.sezioni.find((s) => /^(Consigli pratici|Practical tips|Consejos prácticos)/i.test(s.titolo))
  const altreSezioni = viaggio.sezioni.filter((s) => s !== cosaVedereSezione && s !== consigliSezione)

  const toc: TocItem[] = []
  if (meta && CAMPI_VIAGGIO_IN_BREVE.some((key) => meta.viaggioInBreve[key]))
    toc.push({ href: '#il-viaggio-in-breve', label: t.inBreve })
  if (meta && meta.tappeMappa.length > 0) toc.push({ href: '#mappa', label: t.laRotta }) // come il titolo: «Mappa» finiva accanto al pulsante «Mappa» della barra mobile
  if (viaggio.giorni.length > 0)
    toc.push({
      href: '#itinerario-giorno-per-giorno',
      label: meta?.unitaGiorniLabel ? t.itinerarioZone : t.itinerarioGiorni,
    })
  const esperienze = getEsperienzeDelViaggio(viaggio.slug, lingua)
  if (esperienze.length > 0) toc.push({ href: '#esperienze-del-viaggio', label: t.esperienze })
  if (cosaVedereSezione) toc.push({ href: `#${slugify(cosaVedereSezione.titolo)}`, label: t.cosaVedere })
  if (viaggio.doveDormito) toc.push({ href: '#dove-dormire', label: t.doveDormire })
  if (viaggio.doveMangiato) toc.push({ href: '#dove-mangiare', label: t.doveMangiare })
  const haBudget = Boolean(meta?.budget.some((v) => v.valore))
  if (haBudget) toc.push({ href: '#budget', label: t.budget })
  if (meta?.viaggioInBreve.cosaCambierei) toc.push({ href: '#senno-di-poi', label: t.sennoDiPoi })
  if (consigliSezione) {
    toc.push({ href: `#${slugify(consigliSezione.titolo)}`, label: t.consigli })
    toc.push({ href: `#${slugify(consigliSezione.titolo)}`, label: t.errori })
  }
  if (meta) toc.push({ href: '#organizza', label: t.organizza })

  // Home › Viaggi › Area › Paese › titolo: per i viaggi multi-Paese il primo Paese (il principale)
  const primoPaese = paesiDelViaggio(viaggio.slug)[0] ?? meta.paeseSlug
  const paese = getPaese(primoPaese, lingua)
  const areaSlug = areaDelPaese(primoPaese)
  const area = areaSlug ? AREE.find((a) => a.slug === areaSlug) : undefined
  const briciole: { nome: string; percorso: string }[] = [
    { nome: t.home, percorso: '/' },
    { nome: t.viaggi, percorso: '/viaggi' },
    ...(area ? [{ nome: area.nome[lingua], percorso: `/aree/${area.slug}` }] : []),
    ...(paese ? [{ nome: paese.nome, percorso: `/destinazioni/${paese.slug}` }] : []),
    { nome: viaggio.titolo, percorso: `/viaggi/${viaggio.slug}` },
  ]

  // il luogo del titolo («Rome in 4 days…» → Rome), altrimenti il Paese
  // «In breve» in cima alla pagina: la sua frase di sintesi fa anche da description nel JSON-LD
  // (prima era l'apertura tagliata a 200 caratteri con «…»)
  const metaConPaesi = conPaesiDelleDestinazioni(meta)
  const inBreve = datiInBreve(viaggio, metaConPaesi, lingua)
  const nomePaese = viaggio.titolo.match(/^(.+?)\s+(?:in|en)\s+\d/i)?.[1] ?? getPaese(meta.paeseSlug, lingua)?.nome ?? viaggio.titolo

  return (
    <>
      <JsonLd
        data={[
          articoloViaggioJsonLd(
            {
              titolo: viaggio.titolo,
              descrizione: inBreve.sintesi || viaggio.descrizione,
              percorso: `/viaggi/${viaggio.slug}`,
              sezioni: viaggio.sezioni.map((s) => s.titolo),
              aggiornato: dateContenuto('viaggi', viaggio.slug)?.aggiornato,
              pubblicato: dateContenuto('viaggi', viaggio.slug)?.pubblicato,
            },
            lingua,
          ),
          breadcrumbJsonLd(briciole, lingua),
          // il percorso: le tappe in ordine, con la scheda della destinazione quando c'è
          viaggioTuristicoJsonLd(
            {
              titolo: viaggio.titolo,
              descrizione: inBreve.sintesi || viaggio.descrizione,
              percorso: `/viaggi/${viaggio.slug}`,
              tappe: metaConPaesi.tappeMappa.map((tp) => ({
                nome: tp.nome.replace(PREFISSO_TAPPA, '').trim(),
                percorso: linkDestinazione(tp.destinazioneSlug, tp.paeseSlug, meta.paeseSlug) ?? undefined,
              })),
              tipi: etichette(meta.stile, lingua),
            },
            lingua,
          ),
        ].filter((d) => d !== null)}
      />
      <ScrollProgress className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-rosso motion-reduce:hidden max-lg:hidden" />

      <SignatureViaggioContent
        lingua={lingua}
        viaggio={viaggio}
        // ogni tappa e giorno con il Paese della sua destinazione (viaggi multi-Paese)
        meta={metaConPaesi}
        inBreve={inBreve}
        copertina={copertina}
        video={getHeroVideo(viaggio.slug)}
        editorial={editorial}
        toc={toc}
        briciole={briciole}
        cosaVedereSezione={cosaVedereSezione}
        consigliSezione={consigliSezione}
        altreSezioni={altreSezioni}
        esperienze={esperienze}
        domande={domande}
        nomePaese={nomePaese}
      />
    </>
  )
}

type SezioneViaggio = Viaggio['sezioni'][number]

/**
 * Composizione Signature Editorial della pagina viaggio: apertura firmata
 * (foto reale se in `copertineViaggi`, altrimenti Field Dossier a scala
 * hero), mappa del percorso con `RouteLine`, e giorno-per-giorno con numeri
 * grandi + segnaposto di percorso.
 */
function SignatureViaggioContent({
  lingua,
  viaggio,
  meta,
  copertina,
  video,
  editorial,
  toc,
  briciole,
  cosaVedereSezione,
  consigliSezione,
  altreSezioni,
  esperienze,
  domande,
  inBreve,
  nomePaese,
}: {
  lingua: Lingua
  viaggio: Viaggio
  meta: TripMeta
  inBreve: DatiInBreve
  copertina?: { immagine: string; imageAlt: string }
  video?: { src: string; poster: string }
  editorial: EditorialMeta
  toc: TocItem[]
  briciole: { nome: string; percorso: string }[]
  cosaVedereSezione?: SezioneViaggio
  consigliSezione?: SezioneViaggio
  altreSezioni: SezioneViaggio[]
  esperienze: Esperienza[]
  domande: Domanda[]
  /** Il luogo del titolo o il Paese, per le domande frequenti. */
  nomePaese: string
}) {
  const t = T[lingua]
  // la sezione budget solo se almeno una voce ha un valore
  const haBudget = meta.budget.some((v) => v.valore)

  // indice: le sezioni nell'ordine in cui compaiono in pagina (serve per segnare quella che si
  // legge), una voce per ancora; i giorni con numero, data e luogo dal titolo del markdown
  const ordine = [
    '#il-viaggio-in-breve',
    '#scheda-pratica',
    '#mappa',
    '#itinerario-giorno-per-giorno',
    '#esperienze-del-viaggio',
    cosaVedereSezione ? `#${slugify(cosaVedereSezione.titolo)}` : '',
    '#dove-dormire',
    '#dove-mangiare',
    '#budget',
    '#senno-di-poi',
    consigliSezione ? `#${slugify(consigliSezione.titolo)}` : '',
    '#organizza',
  ]
  const sezioni = [...(viaggio.schedaPratica ? [{ href: '#scheda-pratica', label: t.schedaPratica }] : []), ...toc]
    .filter((v, i, a) => a.findIndex((x) => x.href === v.href) === i)
    .sort((a, b) => ordine.indexOf(a.href) - ordine.indexOf(b.href))
  const giorniIndice: VoceGiorno[] = viaggio.giorni.map((g, i) => {
    const { data, luogo } = partiGiorno(g.titolo)
    return { numero: numeroGiorno(g.titolo, i), id: idGiorno(i), data, luogo }
  })
  const tappeGiorni = tappeDeiGiorni(
    viaggio.giorni.map((g) => ({
      titolo: g.titolo,
      destinazioneSlug: meta.giorni.find((m) => m.titoloGiorno === g.titolo)?.destinazioneSlug,
    })),
    meta.tappeMappa,
  )

  // mappa vera della rotta (contorni, rilievo, tappe numerate): se manca, la linea schematica
  const rotta = meta.tappeMappa.length > 0 ? datiRotta(viaggio.slug, lingua) : null
  // hotel con il nome scritto in «Dove abbiamo dormito»: «Prenota» lì e accanto ai pernottamenti
  const hotel = hotelNoti(viaggio.doveDormito)
  // data dell'ultima modifica del testo (da git, tools/date-contenuti.mjs)
  const iso = dateContenuto('viaggi', viaggio.slug)?.aggiornato
  const dataAggiornamento = iso ? { iso, testo: dataLeggibile(iso, lingua) } : null
  const mapsUrl = linkGoogleMaps(luoghiDellaRotta(viaggio.slug, lingua))
  // guida PDF (nella lingua della pagina se c'è, altrimenti in italiano): anche nella barra sticky su mobile
  const pdf = pdfGuida(viaggio.slug, lingua)
  // «Prenota questo viaggio» (subito dopo «In breve») e «Organizza il viaggio» (in fondo): i luoghi
  // dove si dorme col loro Paese tradotto, non i titoli delle tappe («Arrivo a Kyoto»)
  const luoghiPrenota = luoghiDaPrenotare(meta, lingua)
  const paesePrenota = getPaese(meta.paeseSlug, lingua)?.nome ?? etichetta(viaggio.categorie[1] ?? getContinente(viaggio.categorie), lingua)
  // crediti delle foto dei giorni (chiave: titolo italiano del giorno) riportati ai titoli della lingua,
  // giorno per giorno nello stesso ordine: al client passa solo quello che serve a questo viaggio
  const creditiViaggio = creditiGiornoFoto[viaggio.slug] ?? {}
  const giorniIt = getTripMeta(viaggio.slug, 'it')?.giorni ?? []
  const creditiFoto = Object.fromEntries(
    meta.giorni.flatMap((g, i) => {
      const c = creditiViaggio[g.titoloGiorno] ?? creditiViaggio[giorniIt[i]?.titoloGiorno ?? '']
      return c ? [[g.titoloGiorno, { autore: c.autore, licenza: c.licenza }]] : []
    }),
  )
  const nTappa = new Map(rotta?.tappe.map((q) => [q.id, q.n]))
  const unica = rotta?.punti.length === 1 ? rotta.punti[0] : null
  // con un solo punto sulla mappa l'elenco riporta le tappe del viaggio (tutte nello stesso posto), senza numero
  const elencoTappe = !rotta
    ? []
    : unica
      ? meta.tappeMappa.map((tp) => ({ n: null, nome: tp.nome.replace(PREFISSO_TAPPA, '').trim(), href: unica.href.startsWith('/') ? unica.href : null }))
      : rotta.punti.map((p) => ({ n: nTappa.get(p.id) ?? null, nome: p.nome, href: p.href.startsWith('/') ? p.href : null }))

  return (
    <>
      <Filigrana paese={meta.paeseSlug} />
      <PageHeader
        crumbs={briciole.map((b, i) => (i === briciole.length - 1 ? { label: b.nome } : { label: b.nome, href: b.percorso }))}
        eyebrow={etichetta(getContinente(viaggio.categorie), lingua)}
        {...(() => {
          // Titoli lunghi da frase SEO («Manchester e Liverpool in un weekend lungo: la Premier League, …»):
          // sulla pagina la parte prima dei due punti fa da titolo grande (in colore del Paese), il resto
          // scende in una riga più piccola sotto, sempre dentro l'H1. I due punti restano per i lettori di schermo.
          const titolo = editorial.editorialHeadline ?? viaggio.titolo
          const colore = colorePaese(meta.paeseSlug, getContinente(viaggio.categorie))
          const parti = testaTitolo(titolo)
          if (!parti) return { title: titolo }
          const [testa, resto] = parti
          if (testa.endsWith(':') && resto.trim()) {
            const sotto = resto.trim()
            return {
              title: <span style={{ color: colore }}>{testa.slice(0, -1)}</span>,
              titleNote: (
                <>
                  <span className="sr-only">: </span>
                  {sotto.charAt(0).toLocaleUpperCase(lingua) + sotto.slice(1)}
                </>
              ),
            }
          }
          return {
            title: (
              <>
                <span style={{ color: colore }}>{testa}</span>
                {resto}
              </>
            ),
          }
        })()}
        lead={
          <>
            {editorial.editorialHook && <p>{editorial.editorialHook}</p>}
            <FirmaBreve />
          </>
        }
        compatto
        riquadro={<InBreve dati={inBreve} lingua={lingua} slug={viaggio.slug} />}
        meta={
          // a capo per voci intere (flex-wrap): su mobile prima si spezzava in tre colonne strette («43 min di / lettura»)
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-stone">
            <Clock size={16} aria-hidden className="text-rosso" />
            <span>
              <span className="font-semibold text-ink">{minutiDiLettura(viaggio)} {t.min}</span> {t.diLettura}
            </span>
            {dataAggiornamento && (
              <span>
                · {t.aggiornato} <time dateTime={dataAggiornamento.iso}>{dataAggiornamento.testo}</time>
              </span>
            )}
            {emailPubblica && (
              <a
                href={`mailto:${emailPubblica}?subject=${encodeURIComponent(t.oggettoErrore(viaggio.titolo))}`}
                className="inline-flex min-h-6 items-center whitespace-nowrap underline decoration-rosso decoration-1 underline-offset-4 hover:text-rosso"
              >
                · {t.segnala}
              </a>
            )}
          </p>
        }
        media={
          video
            ? { tipo: 'video', src: video.src, poster: video.poster }
            : copertina
              ? { tipo: 'foto', src: copertina.immagine, alt: copertina.imageAlt }
              : undefined
        }
        transizione={video || copertina ? `foto-viaggio-${viaggio.slug}` : undefined}
        credito={video ? creditiHeroVideo[viaggio.slug] : copertina ? creditiCopertine[viaggio.slug] : undefined}
        timbro={(() => {
          // la prima tappa della mappa: nome e coordinate (a mano nei viaggi-dati o della destinazione)
          const prima = meta.tappeMappa[0]
          const paesePrima = prima?.paeseSlug ?? meta.paeseSlug
          const c: [number, number] | undefined =
            prima && typeof prima.lat === 'number' && typeof prima.lng === 'number'
              ? [prima.lat, prima.lng]
              : prima?.destinazioneSlug
                ? coordinateDestinazioni[`${paesePrima}/${prima.destinazioneSlug}`]
                : undefined
          const nomePaeseTimbro = getPaese(meta.paeseSlug, lingua)?.nome
          if (!nomePaeseTimbro) return undefined
          return (
            <TimbroViaggio
              paese={nomePaeseTimbro}
              partenza={prima?.nome.replace(PREFISSO_TAPPA, '').trim().split(/[,(]/)[0].trim()}
              lat={c?.[0]}
              lng={c?.[1]}
              quando={/\d{4}/.test(viaggio.periodoBreve) ? viaggio.periodoBreve : undefined}
              lingua={lingua}
            />
          )
        })()}
        actions={
          <>
            <SalvaBottone
              elemento={{ tipo: 'viaggio', id: viaggio.slug, titolo: viaggio.titolo, href: `/viaggi/${viaggio.slug}`, immagine: copertina?.immagine, sottotitolo: viaggio.durataBreve }}
            />
          </>
        }
      />

      {/* Durata, periodo, tappe, budget, ritmo e per chi stanno nell'«In breve» dentro l'apertura;
          qui le altre voci pratiche (aeroporto, spostamenti, Paesi e area, tipo di viaggio, con chi). */}
      <RiepilogoViaggio viaggio={viaggio} meta={meta} />

      {/* Indice: da lg una colonna laterale sticky (sezioni + giorni), sotto lg una barra sticky
          «Giorno 3 di 12 ▾» + «Mappa» in cima all'articolo. Prima era una fila di pulsanti fissa qui. */}
      <section className="pb-16 sm:pb-20">
        <Container largo>
          <div className="lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden pt-16 lg:block">
            <IndiceViaggio sezioni={sezioni} giorni={giorniIndice} unitaLabel={meta.unitaGiorniLabel} />
          </aside>
          <div className="min-w-0 space-y-16">
            <GiorniBarraMobile
              giorni={giorniIndice}
              sezioni={sezioni}
              unitaLabel={meta.unitaGiorniLabel}
              tappe={meta.tappeMappa}
              tappeGiorni={tappeGiorni}
              paeseSlug={meta.paeseSlug}
              rottaSlug={rotta ? viaggio.slug : undefined}
              pdf={pdf ? { href: pdf.href, lingua: pdf.lingua, etichetta: testiPdf(pdf, lingua).completo } : undefined}
              prenota={{ href: '#prenota', etichetta: T_PRENOTA[lingua] }}
            />
            {viaggio.apertura && (
              <p className="font-display text-xl italic leading-relaxed text-alpine sm:text-2xl lg:text-3xl">
                {richNodes(viaggio.apertura)}
              </p>
            )}

            <div className="space-y-8">
              <TripSummary meta={meta} />
              {CAMPI_VIAGGIO_IN_BREVE.some((key) => meta.viaggioInBreve[key]) && (
                <div id="il-viaggio-in-breve" className="scroll-mt-24">
                  <InfoPratiche
                    id="il-viaggio-in-breve-titolo"
                    titolo={t.inBreve}
                    fascia={false}
                    avviso={false}
                    voci={CAMPI_VIAGGIO_IN_BREVE.map((key) => ({ label: t[key], value: meta.viaggioInBreve[key], icona: ICONE_IN_BREVE[key] }))}
                  />
                </div>
              )}
              <PrenotaViaggio
                luoghi={luoghiPrenota}
                paese={paesePrenota}
                auto={viaggioInAuto(getViaggioBySlug(viaggio.slug, 'it') ?? viaggio)}
                cina={viaggio.categorie.includes('Cina')}
              />
            </div>

            <ReelDalViaggio reels={reelsPerViaggio(viaggio.slug)} lingua={lingua} />

            {viaggio.schedaPratica && (
              <div id="scheda-pratica" className="scroll-mt-24 border-2 border-ink bg-cream-dark/50 p-6 sm:p-8">
                <h2 className="titolo-scheda text-alpine">{t.schedaPratica}</h2>
                {viaggio.periodo && viaggio.periodo !== viaggio.periodoBreve && (
                  <p className="mt-4 text-sm leading-relaxed text-stone">
                    <span className="font-semibold text-ink">{t.periodo}</span>
                    {viaggio.periodo}
                  </p>
                )}
                {viaggio.durata && viaggio.durata !== viaggio.durataBreve && (
                  <p className="mt-4 text-sm leading-relaxed text-stone">
                    <span className="font-semibold text-ink">{t.durata}</span>
                    {viaggio.durata}
                  </p>
                )}
                <Prose className="mt-4 max-w-none text-sm prose-ul:my-0 prose-li:my-1.5 lg:columns-2 lg:gap-10 [&_li]:break-inside-avoid">{viaggio.schedaPratica}</Prose>
              </div>
            )}

            <p className="text-xs leading-relaxed text-stone/85">
              {viaggio.periodo && (
                <>
                  {t.effettuato(viaggio.periodo)}
                  <br />
                </>
              )}
              {t.verifica}
            </p>
            {meta.tappeMappa.length > 0 && (
              <div id="mappa" className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">{t.laRotta}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">
                  {unica ? t.rottaLeadUnica(unica.nome) : rotta ? t.rottaLeadMappa : t.rottaLead}
                </p>
                {rotta ? (
                  <>
                    <div className="mt-8">
                      <MappaRottaDifferita slug={viaggio.slug} w={rotta.mappa.w} h={rotta.mappa.h} />
                    </div>
                    {/* alternativa testuale alla mappa: le tappe numerate, ognuna verso la sua scheda */}
                    {/* da lg le tappe stanno nella colonna accanto alla mappa (MappaAtlante): qui solo sotto lg */}
                    <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-stone/85 lg:hidden">{t.tappeInOrdine}</h3>
                    <ol className="mt-3 flex flex-wrap gap-2 lg:hidden">
                      {elencoTappe.map((q, i) => {
                        const corpo = (
                          <>
                            {q.n !== null && (
                              <span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center bg-rosso text-xs font-bold tabular-nums text-cream">
                                {q.n}
                              </span>
                            )}
                            <span>{q.nome}</span>
                          </>
                        )
                        return (
                          <li key={`${q.n}-${i}`}>
                            {q.href ? (
                              <Link
                                href={q.href}
                                aria-label={q.n !== null ? `${q.n}. ${q.nome}` : undefined}
                                className="inline-flex min-h-11 items-center gap-2 border-2 border-ink bg-white px-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                              >
                                {corpo}
                              </Link>
                            ) : (
                              <span className="inline-flex min-h-11 items-center gap-2 border-2 border-ink/30 px-3 text-sm font-semibold text-stone">{corpo}</span>
                            )}
                          </li>
                        )
                      })}
                    </ol>
                    {mapsUrl && (
                      <div className="mt-6 flex flex-col gap-2 text-sm">
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primario w-fit"
                        >
                          <MapPinned size={16} aria-hidden />
                          {t.apriMaps}
                        </a>
                        <a
                          href={localizza(`/rotte/${viaggio.slug}/kml`, lingua)}
                          download={`${viaggio.slug}.kml`}
                          className="inline-flex min-h-11 w-fit items-center font-semibold text-ink underline decoration-rosso decoration-2 underline-offset-[5px] hover:text-rosso"
                        >
                          {t.scaricaKml}
                        </a>
                        <p className="max-w-xl text-xs leading-relaxed text-stone">{t.kmlAiuto}</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="mt-8 border-2 border-ink bg-white p-6 sm:p-10">
                    <RouteLine
                      tappe={meta.tappeMappa}
                      paeseSlug={meta.paeseSlug}
                      strokeClassName="stroke-alpine/70"
                      labelClassName="text-alpine"
                      className="h-48"
                    />
                  </div>
                )}
              </div>
            )}

            {viaggio.giorni.length > 0 && (
              <div id="itinerario-giorno-per-giorno" className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">
                  {meta.unitaGiorniLabel ? t.itinerarioZone : t.itinerarioGiorni}
                </h2>
                <div className="mt-10">
                  <DaySectionSignature
                    giorni={viaggio.giorni}
                    meta={meta.giorni}
                    paeseSlug={meta.paeseSlug}
                    unitaLabel={meta.unitaGiorniLabel}
                    tappe={meta.tappeMappa}
                    tappeGiorni={tappeGiorni}
                    rottaSlug={rotta ? viaggio.slug : undefined}
                    hotel={hotel}
                    crediti={creditiFoto}
                  />
                </div>
                {/* finiti i giorni, la guida da portare con sé (la stessa dell'«In breve» in cima) */}
                {pdf && (
                  <div className="mt-10">
                    <ScaricaGuida slug={viaggio.slug} />
                  </div>
                )}
              </div>
            )}

            {esperienze.length > 0 && (
              <div id="esperienze-del-viaggio" className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">{t.esperienze}</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone">{t.esperienzeLead}</p>
                <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {esperienze.slice(0, 6).map((e) => (
                    <li key={`${e.paeseSlug}/${e.slug}`} className="flex">
                      <ExperienceCard esperienza={e} paeseSlug={e.paeseSlug} sizes={SIZES.griglia3} />
                    </li>
                  ))}
                </ul>
                {esperienze.length > 6 && (
                  <details className="group mt-5">
                    <summary className="btn btn-secondario w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      {t.altreEsperienze(esperienze.length - 6)}
                    </summary>
                    <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                      {esperienze.slice(6).map((e) => (
                        <li key={`${e.paeseSlug}/${e.slug}`} className="flex">
                          <ExperienceCard esperienza={e} paeseSlug={e.paeseSlug} sizes={SIZES.griglia3} />
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            )}

            {cosaVedereSezione && (
              <div id={slugify(cosaVedereSezione.titolo)} className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">{cosaVedereSezione.titolo}</h2>
                <Prose className="mt-4">{cosaVedereSezione.corpo}</Prose>
              </div>
            )}

            {/* approfondimenti, hotel e ristoranti chiusi a tendina: la pagina resta percorribile
                sul telefono e chi cerca un dettaglio lo apre dall'indice */}
            <div className="-my-8 space-y-0 [&>details+details]:border-t-0">
              {altreSezioni.map((sezione) => (
                <Tendina key={sezione.titolo} id={slugify(sezione.titolo)} titolo={sezione.titolo}>
                  <Prose className="mt-2">{sezione.corpo}</Prose>
                </Tendina>
              ))}
              {viaggio.doveDormito && (
                <Tendina id="dove-dormire" titolo={t.doveHoDormito} sottotitolo={t.doveHoDormitoSub}>
                  <Prose className="hotel-schede mt-2 max-w-none text-sm">{viaggio.doveDormito}</Prose>
                  {hotel.length > 0 && <PrenotaHotelNoti hotel={hotel} lingua={lingua} />}
                </Tendina>
              )}
              {viaggio.doveMangiato && (
                <Tendina id="dove-mangiare" titolo={t.doveHoMangiato}>
                  <Prose className="hotel-schede mt-2 max-w-none text-sm">{viaggio.doveMangiato}</Prose>
                </Tendina>
              )}
            </div>

            {haBudget && (
              <div id="budget" className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">{t.budget}</h2>
                <div className="mt-4">
                  <BudgetBreakdown voci={meta.budget} />
                </div>
              </div>
            )}

            {meta.viaggioInBreve.cosaCambierei && (
              <div id="senno-di-poi" className="scroll-mt-24 border-l-4 border-rosso pl-5 sm:pl-6">
                <h2 className="titolo-sezione text-alpine">{t.sennoDiPoi}</h2>
                <p className="mt-3 text-lg leading-relaxed text-ink">{richNodes(meta.viaggioInBreve.cosaCambierei)}</p>
              </div>
            )}

            {/* domande che si cercano davvero («how many days», «trip cost»), visibili e marcate in FAQPage
                con lo stesso testo; le domande dei lettori sono già in pagina (DomandeViaggio), solo nel JSON-LD */}
            <DomandeRapide
              lingua={lingua}
              voci={[
                { domanda: t.faqGiorni(nomePaese), risposta: [viaggio.durata, meta.ritmo].filter(Boolean).join('. ') },
                { domanda: t.faqCosto(nomePaese), risposta: meta.budgetTotale },
                // «quando andare» è il periodo ideale, non la data in cui è partito Rick
                { domanda: t.faqQuando(nomePaese), risposta: inBreve.quando },
              ]}
              giaVisibili={domande.map((d) => ({ domanda: d.testo, risposta: d.risposta?.testo }))}
            />

            {consigliSezione && (
              <div id={slugify(consigliSezione.titolo)} className="scroll-mt-24">
                <h2 className="titolo-sezione text-alpine">{consigliSezione.titolo}</h2>
                <Prose className="mt-4">{consigliSezione.corpo}</Prose>
              </div>
            )}

            {viaggio.chiusura && (
              <CardRicordo
                etichetta={{ it: 'Il mio ricordo', en: 'My memory', es: 'Mi recuerdo' }[lingua]}
                className="mt-6"
              >
                {richNodes(viaggio.chiusura)}
              </CardRicordo>
            )}

            {viaggio.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {viaggio.tags.map((tag) => (
                  <span key={tag} className="rounded-none bg-alpine/5 px-3 py-1 text-xs font-medium text-alpine">
                    #{etichetta(tag, lingua)}
                  </span>
                ))}
              </div>
            )}
            <OrganizzaViaggio
              luoghi={luoghiPrenota}
              paese={viaggio.categorie[1] ?? getContinente(viaggio.categorie)}
              asia={getContinente(viaggio.categorie) === 'Asia'}
              cina={viaggio.categorie.includes('Cina')}
              lista={listaPerViaggio(viaggio.slug, lingua)}
              // la guida PDF anche qui, per chi arriva in fondo dopo aver letto tutto
              guida={pdf ? <ScaricaGuida slug={viaggio.slug} /> : undefined}
            />
            <FirmaAutore />
            <ProssimaDestinazione slug={viaggio.slug} lingua={lingua} />
            <AltreGuidePaese slug={viaggio.slug} lingua={lingua} />
            {/* gli articoli del blog che citano questo viaggio: prima il link andava solo da loro a qui */}
            <RelatedContent
              titolo={t.guideCollegate}
              items={getAllConsigli()
                .filter((c) => c.viaggi.includes(viaggio.slug))
                .slice(0, 6)
                .map((c) => ({
                  href: `/consigli/${c.slug}`,
                  eyebrow: t.guida,
                  titolo: c.testi[lingua].titolo,
                  sottotitolo: c.testi[lingua].descrizione,
                }))}
            />
            <DomandeViaggio viaggio={viaggio.slug} lingua={lingua} domande={domande} />
            {giscusAttivo && (
              <CommentiGiscus
                config={giscusAttivo}
                termine={`viaggi/${viaggio.slug}`}
                lingua={lingua}
                temaUrl={siteConfig.url.startsWith('https://') ? `${siteConfig.url}/giscus/tema.css` : undefined}
              />
            )}
          </div>
          </div>

        </Container>
      </section>
    </>
  )
}
