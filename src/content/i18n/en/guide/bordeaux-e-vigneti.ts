import type { Guida } from '@/content/guide/types'
import {
  ambasciataParigi, consolati, fontiFrancia, frasarioFrancese, linguaFrancese, numeriFrancese,
  numeriFrancia, primaDiPartireFrancia, valigiaDocumentiFrancia,
} from './francia-comune'

/**
 * PDF guide «Bordeaux and its vineyards», English translation of
 * src/content/guide/bordeaux-e-vigneti.ts. Story from src/content/viaggi/43-bordeaux-e-vigneti.md and
 * src/content/viaggi-dati/bordeaux-e-vigneti.ts. Contacts and rates checked on 2 Nov 2026 on the
 * official websites (in `fonti`). Coordinates: Base Adresse Nationale and OpenStreetMap. Times: OSRM.
 */

export const guidaBordeaux: Guida = {
  slug: 'bordeaux-e-vigneti',
  tripSlug: 'bordeaux-e-vigneti',
  paese: 'France',
  titolo: 'Bordeaux and its vineyards',
  sottotitolo: 'Seven days based in the city: Saint-Émilion, Pomerol, the Médoc, Sauternes and a day on the ocean at Arcachon.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Seven days and six nights with friends, always in the same accommodation in Bordeaux. Two days on foot in the city, four by car between the two banks of the vineyards and Sauternes, the last one on the ocean.',
    'The story is on the website. Here you will find the distances from the city to each area, the contacts of the tourist offices, the rules on wine and driving, useful numbers and a minimal phrasebook.',
    'The rule for vineyard days: whoever drives does not drink. The alternatives are a guided excursion, or spitting at tastings, which is perfectly normal there.',
  ],
  cosaInPiu: [
    'Kilometres and times from Bordeaux to Saint-Émilion, Pomerol, Graves, Médoc, Sauternes and Pilat',
    'How to book the visit to the monolithic church of Saint-Émilion',
    'Dune du Pilat car park rates by season',
    'Emergency numbers, consulates, Bordeaux university hospital',
    'Rules for driving in France, packing list and French phrasebook',
  ],
  tappe: [
    { nome: 'Bordeaux', gps: [44.84146, -0.57049], giorno: 'Days 1-2', etichetta: 'sinistra' },
    { nome: 'Saint-Émilion', gps: [44.89326, -0.15631], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Pomerol', gps: [44.9318, -0.20381], giorno: 'Day 4', etichetta: 'sopra' },
    { nome: 'Pessac (Graves)', gps: [44.78747, -0.67593], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Margaux', gps: [45.03531, -0.66974], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Pauillac', gps: [45.19514, -0.76992], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Sauternes', gps: [44.5353, -0.34283], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Dune du Pilat', gps: [44.57684, -1.22464], giorno: 'Day 7', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Bordeaux city',
      paginaSito: '/destinazioni/francia/bordeaux',
      racconto:
        'We spent the first day on foot: Place de la Bourse with the Miroir d\'eau, the eighteenth-century centre, the Chartrons district. In the evening an entrecôte à la bordelaise.',
      tratte: [],
      senzaStrada: 'The centre is easy to explore on foot; the tram links the Bourse to the Chartrons.',
      luoghi: [
        { nome: 'Place de la Bourse and Miroir d\'eau', indirizzo: 'Place de la Bourse, 33000 Bordeaux', gps: [44.84146, -0.57049], nota: 'Free access.', fonti: ['ban'] },
        {
          nome: 'Office de tourisme de Bordeaux',
          indirizzo: '12 cours du XXX Juillet, 33000 Bordeaux',
          orari: 'Monday-Saturday 9:00-18:00; Sunday and public holidays 10:00-17:00',
          telefono: '+33 5 56 00 66 00',
          web: 'bordeaux-tourisme.com',
          gps: [44.84365, -0.57436],
          nota: 'Sells the CityPass (24, 48, 72 or 96 hours: Cité du Vin, public transport, museums). The price is on the website.',
          fonti: ['ot-bordeaux', 'ban'],
        },
      ],
      mangiare: [],
      dormire: 'Bordeaux city, six nights in the same accommodation (name not noted down).',
      nota: 'To drive into the Bordeaux low-emission zone you need the Crit\'Air sticker.',
    },
    {
      numero: 2,
      titolo: 'La Cité du Vin and the Chartrons',
      racconto:
        'The morning at the Cité du Vin, the most orderly way to understand the vineyards before going there. The afternoon back in the Chartrons, among the former warehouses of the wine merchants, with a canelé as an afternoon snack.',
      tratte: [],
      senzaStrada: 'From the Bourse to the Cité du Vin is about 3 km along the Garonne: on foot or by tram.',
      luoghi: [
        {
          nome: 'La Cité du Vin',
          indirizzo: '134 quai de Bacalan, 33300 Bordeaux',
          web: 'laciteduvin.com',
          gps: [44.86237, -0.55002],
          nota: 'Timed-entry ticket, including a glass at the belvedere. Opening hours and prices change with the season: best to check on laciteduvin.com. Included in the CityPass.',
          fonti: ['osm', 'ot-bordeaux'],
        },
      ],
      mangiare: [],
      dormire: 'Bordeaux city.',
    },
    {
      numero: 3,
      titolo: 'Saint-Émilion',
      paginaSito: '/esperienze/francia/saint-emilion',
      racconto:
        'A whole day on the right bank. The monolithic church, carved out of the rock, can only be visited with a guide; then the medieval village and a tasting by appointment.',
      tratte: [
        { da: 'Bordeaux', a: 'Saint-Émilion', km: 39, minuti: 42 },
        { da: 'Saint-Émilion', a: 'Bordeaux', km: 39, minuti: 43 },
      ],
      luoghi: [
        {
          nome: 'Saint-Émilion souterrain (monolithic church)',
          indirizzo: 'Departs from Place de l\'Église Monolithe, 33330 Saint-Émilion',
          orari: 'Guided tour only, 45 minutes to 1 hour. Times on the website or at the tourist office.',
          biglietto: 'Reduced for ages 6-17 and students; free under 6 (a ticket is still required). Full price on the website.',
          web: 'saint-emilion-tourisme.com',
          gps: [44.89326, -0.15631],
          nota: 'The tour is in French; Italian speakers can ask at the tourist office for the printed text in Italian before going in.',
          fonti: ['se-souterrain', 'osm'],
        },
        {
          nome: 'Office de tourisme du Grand Saint-Émilionnais',
          indirizzo: 'Le Doyenné, Place des Créneaux, 33330 Saint-Émilion',
          telefono: '+33 5 57 55 28 28 · accueil@saint-emilion-tourisme.com',
          web: 'saint-emilion-tourisme.com',
          fonti: ['se-contatti'],
        },
      ],
      mangiare: [],
      dormire: 'Bordeaux city.',
      nota: 'The village sits on a slope, with steep cobbled lanes: comfortable shoes.',
    },
    {
      numero: 4,
      titolo: 'Pomerol and the Graves',
      racconto:
        'We drove through Pomerol, tiny, with the most expensive wines in the world, then went down into the Graves, south of the city.',
      tratte: [
        { da: 'Bordeaux', a: 'Pomerol', km: 40, minuti: 41 },
        { da: 'Pomerol', a: 'Pessac (Graves)', km: 56, minuti: 50 },
        { da: 'Pessac', a: 'Bordeaux', km: 13, minuti: 21 },
      ],
      luoghi: [
        { nome: 'Pomerol', indirizzo: 'Pomerol (Gironde)', gps: [44.9318, -0.20381], nota: 'The estates can only be visited by appointment, and many do not receive visitors at all.', fonti: ['ban'] },
        { nome: 'Graves and Pessac-Léognan', indirizzo: 'Pessac (Gironde), on the edge of Bordeaux', gps: [44.78747, -0.67593], fonti: ['ban'] },
      ],
      mangiare: [],
      dormire: 'Bordeaux city.',
    },
    {
      numero: 5,
      titolo: 'The Médoc',
      racconto:
        'The road of châteaux lined up along the left bank, with two visits to classified growths. You do not turn up at the great châteaux without an appointment: you will not get in.',
      tratte: [
        { da: 'Bordeaux', a: 'Margaux', km: 30, minuti: 41 },
        { da: 'Margaux', a: 'Pauillac', km: 23, minuti: 29 },
        { da: 'Pauillac', a: 'Bordeaux', km: 53, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Margaux', indirizzo: 'Margaux-Cantenac (Gironde)', gps: [45.03531, -0.66974], fonti: ['ban'] },
        { nome: 'Pauillac', indirizzo: 'Pauillac (Gironde)', gps: [45.19514, -0.76992], fonti: ['ban'] },
      ],
      mangiare: [],
      dormire: 'Bordeaux city.',
      nota: 'The classified growths have to be booked weeks in advance, directly on each château\'s website. During the harvest many estates cut back on visits.',
    },
    {
      numero: 6,
      titolo: 'Sauternes',
      paginaSito: '/esperienze/francia/sauternes-muffa-nobile',
      racconto:
        'A Sauternes estate, and the thing that stays with you most from the trip: bunches with noble rot that look fit only for the bin, picked by hand five or six times along the same row.',
      tratte: [
        { da: 'Bordeaux', a: 'Sauternes', km: 47, minuti: 46 },
        { da: 'Sauternes', a: 'Bordeaux', km: 54, minuti: 46 },
      ],
      luoghi: [
        { nome: 'Sauternes', indirizzo: 'Sauternes (Gironde)', gps: [44.5353, -0.34283], nota: 'The harvest in successive passes runs roughly from late September to November. An appointment is required.', fonti: ['ban'] },
      ],
      mangiare: [],
      dormire: 'Bordeaux city.',
    },
    {
      numero: 7,
      titolo: 'Arcachon Bay',
      paginaSito: '/esperienze/francia/dune-du-pilat',
      racconto:
        'The last day on the ocean. The train takes you to Arcachon, the Dune du Pilat is climbed at sunset and dinner was freshly opened oysters in a cabane on the jetty.',
      tratte: [{ da: 'Bordeaux', a: 'Dune du Pilat', km: 67, minuti: 58, nelMioViaggio: 'by train as far as Arcachon' }],
      luoghi: [
        {
          nome: 'Dune du Pilat',
          indirizzo: 'Route de Biscarrosse (RD 218), 33115 Pyla-sur-Mer',
          biglietto: 'The dune is free. Car park: from mid-February to All Saints\' Day (school holidays included) 4 hours €5 to €10, 12 hours €9 to €14 depending on the vehicle; the rest of the year €1-6. First 30 minutes free.',
          telefono: '+33 5 56 22 12 85 · information@ladunedupilat.com',
          web: 'ladunedupilat.com',
          gps: [44.57684, -1.22464],
          nota: 'Car park closed from 2:00 to 5:00 at night, with a €50 penalty for anyone who stays. Fires, bivouacs and taking sand are forbidden.',
          fonti: ['pilat', 'pilat-tarifs'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'In summer the sand is scorching: light shoes and water. Bordeaux Saint-Jean-Arcachon trains: timetables on sncf-connect.com.',
    },
  ],
  mappa: {
    percorso: ['Bordeaux', 'Saint-Émilion', 'Pomerol', 'Pessac', 'Bordeaux', 'Margaux', 'Pauillac', 'Bordeaux', 'Sauternes', 'Bordeaux', 'Dune'],
    acque: [
      {
        nome: 'Atlantic',
        etichetta: [44.95, -1.45],
        allinea: 'end',
        punti: [[45.6, -1.25], [45.2, -1.17], [44.8, -1.2], [44.66, -1.26], [44.55, -1.25], [44.4, -1.3], [44.4, -1.6], [45.6, -1.6]],
      },
    ],
    legenda: 'Solid line: the car trips from Bordeaux, all there and back in a day.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap): on the way out of Bordeaux the ring road jams at rush hour.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'When and how',
      righe: [
        { voce: 'Season', valore: 'September-October for the harvest, or May-June.' },
        { voce: 'Châteaux', valore: 'An appointment is always required for the great châteaux, to be booked weeks in advance.' },
        { voce: 'Wine and driving', valore: 'A designated driver who does not taste, a guided excursion, or spitting at tastings. Alcohol checks are frequent.', fonti: ['vs-fra'] },
        { voce: 'Base', valore: 'Bordeaux city: you get around on foot and all the vineyard areas are within an hour\'s drive.' },
      ],
    },
    ...primaDiPartireFrancia(true),
  ],
  emergenze: {
    numeri: numeriFrancia,
    ambasciata: [consolati.bordeaux, consolati.parigi, ambasciataParigi],
    ospedali: [
      {
        nome: 'CHU de Bordeaux, Hôpital Pellegrin',
        cosa: 'University hospital, adult A&E (emergency department)',
        indirizzo: 'Place Amélie Raba-Léon, 33000 Bordeaux',
        telefono: '+33 5 56 79 56 79 (switchboard)',
        web: 'chu-bordeaux.fr',
        gps: [44.83039, -0.60313],
        stato: 'ufficiale',
        fonti: ['chu-bordeaux', 'ban'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Tourist offices and sites',
      voci: [
        { nome: 'Office de tourisme de Bordeaux', cosa: 'Information, CityPass, guided tours', telefono: '+33 5 56 00 66 00', web: 'bordeaux-tourisme.com', stato: 'ufficiale', fonti: ['ot-bordeaux'] },
        { nome: 'Office de tourisme du Grand Saint-Émilionnais', cosa: 'Tickets for the monolithic church', telefono: '+33 5 57 55 28 28', web: 'saint-emilion-tourisme.com', stato: 'ufficiale', fonti: ['se-contatti'] },
        { nome: 'Médoc Atlantique Tourisme', cosa: 'Tourist office for the Médoc coast (Lacanau)', indirizzo: 'Place de l\'Europe, 33680 Lacanau Océan', telefono: '+33 5 56 03 21 01', web: 'medoc-atlantique.com', stato: 'ufficiale', fonti: ['medoc-atl'] },
        { nome: 'Dune du Pilat, visitor desk', cosa: 'Car park and visitor numbers in real time', telefono: '+33 5 56 22 12 85 · +33 7 86 79 45 34', web: 'ladunedupilat.com', stato: 'ufficiale', fonti: ['pilat'] },
        { nome: 'La Cité du Vin', cosa: 'Timed tickets', web: 'laciteduvin.com', stato: 'ufficiale', fonti: ['ot-bordeaux'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Car hire, 7 days' },
      { voce: 'Accommodation in Bordeaux, 6 nights' },
      { voce: 'Cité du Vin', nota: 'or CityPass, prices on the website' },
      { voce: 'Monolithic church', nota: 'price on the tourist office website' },
      { voce: 'Tastings', nota: 'from free at small estates to very expensive at the classified growths' },
      { voce: 'Dune du Pilat car park', costo: '€5-14', nota: 'high season, depending on duration and vehicle' },
      { voce: 'Food', nota: 'lunch set menus, oysters in the cabanes' },
    ],
    nota: 'Rates checked in November 2026. Fill in the empty lines yourself: there are no costs in my notes.',
  },
  valigia: [
    valigiaDocumentiFrancia,
    { gruppo: 'Clothes', voci: ['Comfortable shoes for the lanes of Saint-Émilion', 'Light shoes for the sand of the dune', 'A jacket for the cellars, cool even in summer'] },
    { gruppo: 'Car and wine', voci: ['Driving licence', 'Hi-vis vest and warning triangle', 'Crit\'Air sticker', 'Disposable breathalyser', 'Château appointments saved on your phone'] },
  ],
  lingua: linguaFrancese,
  frasario: frasarioFrancese,
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/bordeaux-e-vigneti' },
    { titolo: 'Bordeaux, overview', path: '/destinazioni/francia/bordeaux' },
    { titolo: 'Saint-Émilion', path: '/esperienze/francia/saint-emilion' },
    { titolo: 'Sauternes', path: '/esperienze/francia/sauternes-muffa-nobile' },
    { titolo: 'The Dune du Pilat', path: '/esperienze/francia/dune-du-pilat' },
    { titolo: 'Arcachon oysters', path: '/esperienze/francia/ostriche-arcachon' },
  ],
  nonVerificato: [
    'Opening hours and prices of the Cité du Vin (the official website would not open)',
    'Full price and times of the monolithic church tour',
    'Price of the Bordeaux CityPass',
    'Timetables and journey time of the TER Bordeaux-Arcachon',
    'Names of the châteaux visited, the accommodation and the restaurants: not noted down',
  ],
  consultate: 'Checked on 2 Nov 2026. Before paying, always check the official website.',
  fonti: [
    ...fontiFrancia,
    { id: 'ot-bordeaux', titolo: 'Office de tourisme de Bordeaux Métropole, contacts, opening hours and CityPass', url: 'https://www.bordeaux-tourisme.com/' },
    { id: 'se-contatti', titolo: 'Office de tourisme du Grand Saint-Émilionnais, contacts', url: 'https://www.saint-emilion-tourisme.com/fr/contact' },
    { id: 'se-souterrain', titolo: 'Saint-Émilion souterrain, tour details', url: 'https://boutique.saint-emilion-tourisme.com/fr/produit/saint-emilion-souterrain' },
    { id: 'medoc-atl', titolo: 'Médoc Atlantique Tourisme', url: 'https://www.medoc-atlantique.com/' },
    { id: 'pilat', titolo: 'Dune du Pilat, official website (visitor information and rules)', url: 'https://www.ladunedupilat.com/' },
    { id: 'pilat-tarifs', titolo: 'Dune du Pilat, car park rates', url: 'https://www.ladunedupilat.com/tarifs-et-abonnements' },
    { id: 'chu-bordeaux', titolo: 'CHU de Bordeaux', url: 'https://www.chu-bordeaux.fr/' },
  ],
}
