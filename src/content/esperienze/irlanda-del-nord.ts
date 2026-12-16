import type { Esperienza } from '@/lib/types'

// Schede costruite sul viaggio "Le due Irlande" (98), parte nell'Irlanda del Nord.
// Ricerca del 16/12/2026: docs/esperienze-ricerca/d-europa.md. Nessun ricordo personale nel markdown.

export const esperienzeIrlandaDelNord: Esperienza[] = [
  {
    slug: 'giants-causeway',
    paeseSlug: 'irlanda-del-nord',
    destinazioneSlug: 'causeway-coastal-route',
    nome: "Il Giant's Causeway e la costa di Antrim",
    titoloBreve: "Il Giant's Causeway",
    localita: 'Bushmills, contea di Antrim',
    cosE: "Le circa 40.000 colonne di basalto a forma di esagono che scendono in mare, nate da un'eruzione di circa 60 milioni di anni fa, con i sentieri sulla scogliera sopra. È patrimonio UNESCO e lo gestisce il National Trust.",
    percheFarla: "È il luogo più visitato dell'Irlanda del Nord e uno dei paesaggi geologici più strani d'Europa. Lungo la stessa costa ci sono il ponte di corda di Carrick-a-Rede e le Dark Hedges.",
    durata: '2-3 ore',
    periodo: "tutto l'anno; la mattina presto o nel tardo pomeriggio, prima e dopo i pullman da Belfast",
    costo: "scogli gratuiti a piedi; il biglietto del centro visitatori, con parcheggio e audioguida, circa 15-16 sterline per un adulto (2026), meno prenotando online",
    comePrenotare: 'sul sito del National Trust, con fascia oraria; per Carrick-a-Rede la prenotazione a orario è obbligatoria',
    cosaPortare: 'scarpe con buona suola: le colonne bagnate scivolano',
    perChiEAdatta: 'chiunque, bambini compresi',
    giudizio: 'da-verificare',
    alternative: [
      'Il ponte di corda di Carrick-a-Rede, con biglietto a orario',
      'Le rovine del Dunluce Castle sulla scogliera, a pochi minuti',
    ],
    tripSlugs: ['irlanda-due-irlande'],
    imageAlt: "Le colonne esagonali di basalto del Giant's Causeway che scendono in mare",
  },
  {
    slug: 'belfast-black-taxi',
    paeseSlug: 'irlanda-del-nord',
    destinazioneSlug: 'belfast',
    nome: 'I murales e le peace walls di Belfast in black taxi',
    titoloBreve: 'Belfast in black taxi, murales e peace walls',
    localita: 'Belfast',
    cosE: "Il giro con un taxi nero e un autista del posto nei quartieri dei Troubles: i murales repubblicani di Falls Road, quelli lealisti di Shankill Road e le peace walls che ancora li separano, dove si può lasciare una firma.",
    percheFarla: "Molti autisti hanno vissuto quegli anni e li raccontano dalla loro parte. È il modo più diretto di capire cosa ha cambiato l'Accordo del Venerdì Santo, e cosa no.",
    durata: '1 ora e mezza-2 ore',
    periodo: "tutto l'anno; meglio evitare i giorni intorno al 12 luglio, con le parate",
    costo: 'il prezzo dipende dall\'operatore e dal numero di persone nel taxi: va chiesto al momento della prenotazione',
    comePrenotare: 'con gli operatori di black taxi tour indicati da Visit Belfast, spesso con ritiro in hotel',
    cosaPortare: 'curiosità e rispetto: sono quartieri abitati',
    perChiEAdatta: 'chi vuole capire la storia recente dell\'Irlanda del Nord',
    giudizio: 'da-verificare',
    alternative: [
      'Titanic Belfast, il museo sul cantiere dove fu costruito il transatlantico',
      'La Crumlin Road Gaol, il carcere vittoriano con la visita guidata',
    ],
    tripSlugs: ['irlanda-due-irlande'],
    imageAlt: 'Un murale politico dipinto sul muro di una casa in un quartiere di Belfast',
  },
]
