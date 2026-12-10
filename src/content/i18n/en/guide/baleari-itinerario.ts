import type { Guida } from '@/content/guide/types'

/**
 * PDF guide «The Balearics in 8 days», English translation of
 * src/content/guide/baleari-itinerario.ts. The story comes from
 * src/content/viaggi/63-baleari-itinerario.md; opening hours, prices and contacts
 * checked on the web on 2 Nov 2026 (sources at the end, by id).
 *
 * Road distances and times: OSRM router on OpenStreetMap data, no traffic.
 * Ferry legs: straight-line kilometres between the ports, times from the trip.
 * Coordinates: OpenStreetMap (Nominatim).
 */

export const guidaBaleari: Guida = {
  slug: 'baleari-itinerario',
  tripSlug: 'baleari-itinerario',
  paese: 'Spain',
  titolo: 'The Balearic Islands',
  sottotitolo: 'Mallorca, Ibiza and Menorca in eight days, by ferry and with a car on each island, with addresses, opening hours and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Eight days and seven nights across three islands, with friends: a hire car on each one and ferries in between. Palma and the Serra de Tramuntana, then Ibiza between Dalt Vila and the rural north, and finally Menorca with Ciutadella, the coves and Mahón.',
    'The story is on the website. Here you will find the roads with their kilometres, the addresses, the Sóller train with its timetable and prices, the honorary consulates of Italy on all three islands and the emergency numbers.',
    'I double-checked the details in November 2026. Ferries between the islands change timetables and frequency with the season: check them on the operators\' websites before you book your nights.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres, driving times and GPS coordinates',
    'The Sóller train: 2026 prices and contacts',
    'The three honorary consulates of Italy (Palma, Ibiza, Menorca) with addresses and opening hours',
    'Emergency numbers, compulsory registration at accommodation, safety',
    'Packing list, a budget to fill in and a Spanish and Catalan phrasebook',
  ],
  tappe: [
    { nome: 'Palma', gps: [39.56747, 2.64817], giorno: 'Days 1-3', etichetta: 'sotto' },
    { nome: 'Valldemossa', gps: [39.71085, 2.62303], giorno: 'Day 2', etichetta: 'sinistra' },
    { nome: 'Sóller', gps: [39.7663, 2.71505], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Ibiza, Dalt Vila', gps: [38.90739, 1.43579], giorno: 'Days 3-4', etichetta: 'sotto' },
    { nome: 'North Ibiza', gps: [39.09851, 1.49637], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Ciutadella', gps: [39.99208, 3.89785], giorno: 'Days 6-7', etichetta: 'sopra' },
    { nome: 'Torre d\'en Galmés', gps: [39.90199, 4.11424], giorno: 'Day 8', etichetta: 'sotto' },
    { nome: 'Mahón', gps: [39.88949, 4.26621], giorno: 'Day 8', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Palma',
      paginaSito: '/destinazioni/spagna/mallorca',
      racconto:
        'We landed in Palma and went into the centre. In the afternoon the Cathedral, La Seu, Gothic and right on the sea, with Gaudí\'s work inside. In the evening the Barrio Gótico, its backstreets and the Almudaina Palace.',
      tratte: [{ da: 'Palma airport (PMI)', a: 'Cathedral', km: 12, minuti: 19 }],
      luoghi: [
        {
          nome: 'Palma Cathedral (La Seu)',
          indirizzo: 'Plaça de la Seu, Palma',
          web: 'catedraldemallorca.org',
          gps: [39.56747, 2.64817],
          nota: 'Opening hours and price not checked: the official website blocks automated reading. Check them there before you go.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Palma, centre (name of the accommodation not noted down). The alternative is Sóller as a base for the Serra.',
      nota: 'Viaggiare Sicuri reports pickpocketing in Palma\'s old town in the evening.',
    },
    {
      numero: 2,
      titolo: 'Serra de Tramuntana: Valldemossa and Sóller',
      paginaSito: '/esperienze/spagna/serra-tramuntana-trekking',
      racconto:
        'A day in the Serra de Tramuntana, a UNESCO World Heritage Site. First Valldemossa, the stone village of Chopin and George Sand, then Sóller, which you can also reach on the 1912 train. In the afternoon Port de Sóller.',
      tratte: [
        { da: 'Palma', a: 'Valldemossa', km: 20, minuti: 28 },
        { da: 'Valldemossa', a: 'Sóller', km: 24, minuti: 30, nelMioViaggio: 'winding road with hairpin bends, slower than expected' },
        { da: 'Sóller', a: 'Port de Sóller', km: 5, minuti: 9 },
      ],
      luoghi: [
        {
          nome: 'Tren de Sóller',
          indirizzo: 'Palma station (ticket office at the station) and Sóller station',
          biglietto: 'Palma-Sóller single €23; return €30',
          telefono: '+34 971 752 028',
          web: 'trendesoller.com',
          nota: 'The timetable changes with the season: see the table on the website. Instead of driving, it is the easiest way to get to Sóller.',
          fonti: ['soller'],
        },
        {
          nome: 'Valldemossa',
          gps: [39.71085, 2.62303],
          nota: 'Pay car parks at the entrance to the village; in summer they fill up by mid-morning.',
          fonti: ['osm'],
        },
        { nome: 'Port de Sóller', gps: [39.79776, 2.69642], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Palma or Sóller (name not noted down).',
      costiNoti: ['Tren de Sóller: €23 single, €30 return'],
      nota: 'If you want to walk, the stretches of the GR221 are on the experience page of the website.',
    },
    {
      numero: 3,
      titolo: 'From Mallorca to Ibiza',
      racconto:
        'A free morning in Palma. In the afternoon the ferry to Ibiza: from just over two hours to more than four, depending on the ship. In the evening the centre of Ibiza Town.',
      tratte: [{ da: 'Palma port', a: 'Ibiza port', km: 125, minuti: 135, mezzo: 'ferry', nelMioViaggio: 'from 2¼ to 4¼ hours' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Ibiza Town, near Dalt Vila (name not noted down). The quiet alternative is Santa Gertrudis or Sant Joan.',
      nota: 'If you return the car in Palma and pick up another in Ibiza, allow time for the two hire desks.',
    },
    {
      numero: 4,
      titolo: 'Ibiza Town and Dalt Vila',
      paginaSito: '/destinazioni/spagna/ibiza',
      racconto:
        'The day went to Dalt Vila, the fortified upper town, a UNESCO World Heritage Site, with its Renaissance walls. A free afternoon between the harbour and the nearby beaches; if you want the club nights, book ahead in high season.',
      tratte: [],
      senzaStrada: 'On foot: you walk up to Dalt Vila through the Portal de ses Taules, above the harbour.',
      luoghi: [
        {
          nome: 'Dalt Vila',
          indirizzo: 'Upper town of Eivissa, entrance through the Portal de ses Taules',
          gps: [38.90739, 1.43579],
          nota: 'You can walk the walls and streets freely; opening hours of the museums and the cathedral not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation in Ibiza.',
      nota: 'Viaggiare Sicuri reports incidents of aggression in some of Ibiza\'s nightclubs.',
    },
    {
      numero: 5,
      titolo: 'North Ibiza: coves and markets',
      paginaSito: '/esperienze/spagna/ibiza-nord-calette',
      racconto:
        'A day in the rural north: Santa Gertrudis with its cafés, the coves of Cala Xarraca and Cala Sant Vicent and, if the day is right, the Saturday market in Sant Joan or the one at Las Dalias. On Sundays people go to Benirràs for sunset with the drums.',
      tratte: [
        { da: 'Ibiza Town', a: 'Santa Gertrudis', km: 11, minuti: 16 },
        { da: 'Santa Gertrudis', a: 'Cala Xarraca', km: 18, minuti: 24 },
        { da: 'Cala Xarraca', a: 'Cala de Sant Vicent', km: 13, minuti: 18 },
      ],
      luoghi: [
        { nome: 'Santa Gertrudis de Fruitera', gps: [38.99823, 1.42847], fonti: ['osm'] },
        { nome: 'Cala Xarraca', gps: [39.09851, 1.49637], fonti: ['osm'] },
        { nome: 'Cala de Sant Vicent', gps: [39.07567, 1.59033], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Same accommodation in Ibiza.',
      nota: 'Market days and times not checked: ask at your accommodation.',
    },
    {
      numero: 6,
      titolo: 'From Ibiza to Menorca',
      paginaSito: '/destinazioni/spagna/minorca',
      racconto:
        'Ferry to Menorca, often with a change or a stop in Mallorca depending on the sailings available. In the afternoon Ciutadella, the former capital, with the old harbour and the cathedral inside the walls.',
      tratte: [],
      senzaStrada: 'A day on the ferry: there are few direct sailings between Ibiza and Menorca, and you often go via Palma. Check the season\'s timetable before booking your nights.',
      luoghi: [{ nome: 'Ciutadella, old harbour', gps: [39.99208, 3.89785], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Ciutadella (name not noted down).',
    },
    {
      numero: 7,
      titolo: 'Ciutadella and the Camí de Cavalls',
      racconto:
        'In the morning a stretch of the Camí de Cavalls, the path that goes all the way round the island: near Ciutadella there are easy sections. In the afternoon Cala Macarelleta and Cala Turqueta, among the least built-up coves in the Balearics.',
      tratte: [{ da: 'Ciutadella', a: 'Cala Macarelleta (car park and path)', km: 20, minuti: 59 }],
      luoghi: [
        {
          nome: 'Cala Macarelleta',
          gps: [39.93616, 3.93484],
          nota: 'You reach it on foot from nearby Cala Macarella. In summer the nearby car park fills up early and car access may be restricted: ask at your accommodation.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation in Ciutadella.',
      nota: 'Bring water and closed shoes: the Camí is stony and in summer has almost no shade.',
    },
    {
      numero: 8,
      titolo: 'Mahón and home',
      racconto:
        'We moved towards Mahón, today\'s capital, with one of the deepest natural harbours in the Mediterranean. On the way a Talayotic site, Torre d\'en Galmés, the remains of a prehistoric civilisation found only here. Then the flight from Mahón airport.',
      tratte: [
        { da: 'Ciutadella', a: 'Torre d\'en Galmés', km: 33, minuti: 45 },
        { da: 'Torre d\'en Galmés', a: 'Mahón', km: 18, minuti: 28 },
        { da: 'Mahón', a: 'Menorca airport (MAH)', km: 8, minuti: 13 },
      ],
      luoghi: [
        {
          nome: 'Torre d\'en Galmés',
          indirizzo: 'Near Cala en Porter, Alaior',
          gps: [39.90199, 4.11424],
          nota: 'Opening hours and price not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Palma', 'Valldemossa', 'Sóller', 'Palma', 'Ibiza', 'North', 'Ibiza', 'Ciutadella', 'Torre', 'Mahón'],
    legenda: 'Solid line: the order of the stops, ferries included. Coastlines are not drawn.',
    notaTempi: 'Road times without traffic (OSRM on OpenStreetMap); for the ferries, straight-line kilometres and the times of my trip.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: a valid electronic ID card (CIE) or passport. Spain is in the EU and Schengen: no visa.', fonti: ['vs'] },
        { voce: 'Registration', valore: 'Since 2 Dec 2024 accommodation and car hire companies must record guests\' details (Real Decreto 933/2021): at check-in you will be asked for more information than usual.', fonti: ['vs'] },
        { voce: 'Health', valore: 'European Health Insurance Card (EHIC, the Italian TEAM) and, as Viaggiare Sicuri recommends, insurance covering medical expenses and repatriation.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Ferries and cars',
      righe: [
        { voce: 'Ferries', valore: 'For July and August book early. Out of season sailings drop sharply, and between Ibiza and Menorca you often change in Palma.' },
        { voce: 'Car', valore: 'You need one on all three islands, Menorca included: without it many coves are out of reach. In the Serra de Tramuntana the roads are winding and slow.' },
        { voce: 'Driving', valore: 'Strict breathalyser checks, especially at weekends.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate, money, power',
      righe: [
        { voce: 'When', valore: 'May-June and September: the sea is already good and there are fewer people than in high season.' },
        { voce: 'Currency', valore: 'Euro.' },
        { voce: 'Power', valore: '230 V, type C and F sockets, which take Italian two-pin plugs; the Italian three-pin plug (pins in a row) needs an adapter.', fonti: ['prese'] },
        { voce: 'Fires', valore: 'In summer the risk is high: no fires, and put cigarettes out properly.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (single number, operators also speak Italian)', valore: '112', fonti: ['vs'] },
      { voce: 'Italian Consulate General in Barcelona, out-of-hours on-call number', valore: '+34 659 790 266', fonti: ['vs'] },
    ],
    ambasciata: [
      {
        nome: 'Consulate General of Italy in Barcelona',
        cosa: 'In charge of the Balearic Islands. Information Mon-Fri 09:30-11:30',
        indirizzo: 'Calle Aribau 185, 08021 Barcelona',
        telefono: '+34 93 033 8000 · barcellona.info@esteri.it',
        web: 'consbarcellona.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs', 'rete-bcn'],
      },
      {
        nome: 'Honorary Consulate of Italy in Palma de Mallorca',
        cosa: 'Island of Mallorca. Closed for holidays from 10 to 30 August',
        indirizzo: 'Plaza de España 10, 2nd floor, 07002 Palma',
        telefono: 'maiorca.onorario@esteri.it',
        stato: 'ufficiale',
        avviso: 'Phone number not published.',
        fonti: ['rete-bcn'],
      },
      {
        nome: 'Honorary Vice Consulate of Italy in Ibiza',
        cosa: 'Ibiza and Formentera. By appointment Tue-Thu 14:00-18:00',
        indirizzo: 'Paseo Vara del Rey 22, floor -1, 07800 Ibiza',
        telefono: '+34 628 582 775 (also WhatsApp) · ibiza.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['rete-bcn'],
      },
      {
        nome: 'Honorary Vice Consulate of Italy in Menorca',
        cosa: 'By appointment Mon, Tue and Thu 10:00-13:00',
        indirizzo: 'Carretera Sant Felip 35, 07720 Es Castell',
        telefono: '+34 871 941 109 · minorca.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['rete-bcn'],
      },
    ],
    ospedali: [
      { nome: 'Hospital Universitari Son Espases', cosa: 'Palma, the main public hospital of the Balearic Islands', telefono: '+34 871 205 000', gps: [39.60701, 2.64475], stato: 'ufficiale', fonti: ['sonespases', 'osm'] },
      { nome: 'Hospital Can Misses', cosa: 'Ibiza, public', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Mateu Orfila', cosa: 'Mahón, public', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      nota: 'Ferry operators change routes and timetables with the season: compare their websites before booking.',
      voci: [
        { nome: 'Tren de Sóller', cosa: 'Historic Palma-Sóller train', web: 'trendesoller.com', telefono: '+34 971 752 028', stato: 'ufficiale', fonti: ['soller'] },
        { nome: 'Baleària', cosa: 'Ferries between the islands', web: 'balearia.com', stato: 'non-provato', fonti: [] },
        { nome: 'Trasmed', cosa: 'Ferries between the islands', web: 'trasmed.com', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Palma and Mahón-Italy' },
      { voce: 'Accommodation, 7 nights' },
      { voce: 'Ferry Palma-Ibiza' },
      { voce: 'Ferry Ibiza-Menorca' },
      { voce: 'Three car hires', nota: 'plus fuel and parking' },
      { voce: 'Tren de Sóller, return', costo: '€30' },
      { voce: 'Palma Cathedral' },
      { voce: 'Clubs in Ibiza (optional)' },
      { voce: 'Meals' },
    ],
    nota: 'The figures are official 2026 prices. The rest is for you to fill in: accommodation and ferries are not in my records.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card or passport', 'European Health Insurance Card (EHIC)', 'Driving licence', 'Ferry bookings', 'Credit card', 'This guide, printed'] },
    { gruppo: 'Sea and trails', voci: ['Swimsuit and towel', 'Closed shoes for the Camí de Cavalls', 'Hat and sun cream', 'Snorkelling mask', 'Dry bag'] },
    { gruppo: 'Other', voci: ['Water bottle', 'Power bank', 'A layer for the evening on the ferry', 'Offline maps of the three islands'] },
  ],
  lingua: {
    nome: 'Spanish and Catalan',
    pronuncia: 'On the islands people speak Spanish and Catalan (in their local varieties): signs and place names are often in Catalan. Spanish is read almost as it is written.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'buenos días', nota: 'Catalan: bon dia' },
        { it: 'Thank you', loc: 'gracias', nota: 'Catalan: gràcies' },
        { it: 'Please', loc: 'por favor', nota: 'Catalan: si us plau' },
        { it: 'Excuse me', loc: 'perdone' },
        { it: 'Do you speak English?', loc: '¿habla inglés?' },
      ],
    },
    {
      gruppo: 'Getting around',
      frasi: [
        { it: 'Where is the port?', loc: '¿dónde está el puerto?' },
        { it: 'What time does the ferry leave?', loc: '¿a qué hora sale el ferry?' },
        { it: 'How much is it?', loc: '¿cuánto cuesta?' },
        { it: 'Beach · Cove', loc: 'playa · cala' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'A table for four', loc: 'una mesa para cuatro' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
        { it: 'Still water', loc: 'agua sin gas' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: '¡socorro!' },
        { it: 'I need a doctor', loc: 'necesito un médico' },
        { it: 'Hospital · Pharmacy', loc: 'hospital · farmacia' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'uno' },
    { it: '2', loc: 'dos' },
    { it: '3', loc: 'tres' },
    { it: '4', loc: 'cuatro' },
    { it: '5', loc: 'cinco' },
    { it: '10', loc: 'diez' },
    { it: '20', loc: 'veinte' },
    { it: '100', loc: 'cien' },
  ],
  pagineSito: [
    { titolo: 'The trip: the Balearic Islands', path: '/viaggi/baleari-itinerario' },
    { titolo: 'Mallorca', path: '/destinazioni/spagna/mallorca' },
    { titolo: 'Ibiza', path: '/destinazioni/spagna/ibiza' },
    { titolo: 'Menorca', path: '/destinazioni/spagna/minorca' },
    { titolo: 'Hiking in the Serra de Tramuntana', path: '/esperienze/spagna/serra-tramuntana-trekking' },
    { titolo: 'North Ibiza and its coves', path: '/esperienze/spagna/ibiza-nord-calette' },
  ],
  nonVerificato: [
    'Opening hours and prices of Palma Cathedral (website not readable automatically)',
    'Opening hours and prices of Torre d\'en Galmés and the Dalt Vila museums',
    'Ferry timetables and prices, and which operators sail Ibiza-Menorca in your season',
    'Phone numbers of the hospitals in Ibiza and Mahón',
    'Market days in Sant Joan and at Las Dalias',
    'Names of accommodation and restaurants: not noted down in my records',
  ],
  consultate: 'Consulted on 2 Nov 2026. Prices and opening hours change: before paying, always check the official source.',
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Spain country page', url: 'https://www.viaggiaresicuri.it/schede_paese/ESP.json' },
    { id: 'rete-bcn', titolo: 'Consulate General of Italy in Barcelona, consular network', url: 'https://consbarcellona.esteri.it/it/chi-siamo/la-rete-consolare/' },
    { id: 'soller', titolo: 'Tren de Sóller', url: 'https://trendesoller.com/en/' },
    { id: 'sonespases', titolo: 'Hospital Universitari Son Espases', url: 'https://www.hospitalsonespases.es/' },
    { id: 'prese', titolo: 'WorldStandards, plugs and sockets in Spain', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/spain/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times)', url: 'https://router.project-osrm.org' },
  ],
}
