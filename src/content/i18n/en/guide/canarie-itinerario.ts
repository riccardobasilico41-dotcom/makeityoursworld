import type { Guida } from '@/content/guide/types'

/**
 * PDF guide «The Canary Islands in 9 days», English translation of
 * src/content/guide/canarie-itinerario.ts. The story comes from
 * src/content/viaggi/62-canarie-itinerario.md; opening hours, prices and contacts
 * checked on the web on 2 Nov 2026 (sources at the end, by id).
 *
 * Road distances and times: OSRM router on OpenStreetMap data, no traffic.
 * Coordinates: OpenStreetMap (Nominatim).
 */

export const guidaCanarie: Guida = {
  slug: 'canarie-itinerario',
  tripSlug: 'canarie-itinerario',
  paese: 'Spain',
  titolo: 'The Canary Islands',
  sottotitolo: 'Tenerife, Gran Canaria and Lanzarote in nine days, with inter-island flights and a car on each island: opening hours, tickets, permits and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Nine days and eight nights on three islands, with friends: a hire car on each one and inter-island flights in between. Teide and Anaga on Tenerife, the dunes and the mountainous interior of Gran Canaria, Timanfaya and César Manrique on Lanzarote.',
    'The story is on the website. Here you will find the kilometres of the roads, the 2026 opening hours and prices of the Teide cable car and of the Lanzarote centres, how to apply for the summit permit and the numbers you need if something goes wrong.',
    'I double-checked everything in November 2026. The Canaries are one hour behind Italy and the rest of Spain: keep it in mind with flights and bookings.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres, driving times and GPS coordinates',
    'Teide cable car: 2026 seasonal opening hours and price; how to get the summit permit',
    'Timanfaya, Jameos del Agua, Cueva de los Verdes and Mirador del Río: 2026 opening hours and prices',
    'Emergency numbers, the Italian Vice Consulate in Arona, registration at accommodation',
    'Packing list, a budget to fill in and a Spanish phrasebook',
  ],
  tappe: [
    { nome: 'Puerto de la Cruz', gps: [28.4159, -16.5533], giorno: 'Day 1', etichetta: 'sopra' },
    { nome: 'Teide', gps: [28.26225, -16.63236], giorno: 'Day 2', etichetta: 'sotto' },
    { nome: 'Anaga · La Laguna', gps: [28.53101, -16.27989], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Las Palmas', gps: [28.09936, -15.41447], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Roque Nublo', gps: [27.97082, -15.6126], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Maspalomas', gps: [27.74388, -15.5829], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Arrecife', gps: [28.96397, -13.5499], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Timanfaya', gps: [29.00283, -13.75067], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Jameos del Agua', gps: [29.15749, -13.43168], giorno: 'Day 9', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival on Tenerife: Puerto de la Cruz',
      paginaSito: '/destinazioni/spagna/tenerife',
      racconto:
        'We landed on Tenerife and headed for the north coast. In the afternoon Puerto de la Cruz, with its botanical gardens and colonial old town: greener and less built-up than the south.',
      tratte: [{ da: 'Tenerife North airport (TFN)', a: 'Puerto de la Cruz', km: 28, minuti: 26, nelMioViaggio: 'from the South airport the drive is longer' }],
      luoghi: [{ nome: 'Puerto de la Cruz, centre', gps: [28.4159, -16.5533], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'North coast of Tenerife (name of the accommodation not noted down).',
    },
    {
      numero: 2,
      titolo: 'Teide National Park',
      paginaSito: '/esperienze/spagna/teide-vetta-permesso',
      racconto:
        'A whole day for Teide. The cable car climbs from 2,356 to 3,555 metres in about 8 minutes; with the permit you walk the last stretch to the crater, at 3,715. All around, the lunar landscape of Las Cañadas. In the evening, if the sky is clear, the stars.',
      tratte: [{ da: 'Puerto de la Cruz', a: 'Teide cable car, base station', km: 41, minuti: 51 }],
      luoghi: [
        {
          nome: 'Teide cable car',
          indirizzo: 'Base station on the TF-21, Teide National Park',
          orari: '2026: 09:00-17:00 from January to the end of March, from mid-April to June and from 25 October to December (last ascent 16:00); 09:00-18:40 at Easter and from July to September (last ascent 17:40); in-between hours in October',
          biglietto: 'Return, non-resident adults €43',
          web: 'volcanoteide.com',
          gps: [28.26225, -16.63236],
          nota: 'Wind often closes the cable car: check its status the same morning.',
          fonti: ['teide-orari', 'teide-funivia', 'osm'],
        },
        {
          nome: 'Summit permit (Telesforo Bravo trail)',
          biglietto: 'Free, must be requested online',
          telefono: 'Park: +34 922 922 371 · pnteide@tenerife.es',
          web: 'reservasparquesnacionales.es',
          nota: 'The official page refers applications to Tenerife ON (info.tenerifeon@gesplan.es). According to my article there are 200 places a day and you can apply up to 56 days ahead: apply as soon as you have your dates.',
          fonti: ['teide-permesso'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation on the north coast.',
      costiNoti: ['Cable car return: €43'],
      nota: 'At the summit it is much colder than down below, in every season. Anyone with heart or breathing problems should see a doctor before going above 3,500 metres.',
    },
    {
      numero: 3,
      titolo: 'Anaga and La Laguna',
      racconto:
        'We moved north-east, into Anaga Rural Park, a UNESCO biosphere reserve: laurel forest almost always in the mist. We walked from Cruz del Carmen towards Taganana and saw La Laguna, the old capital with its Renaissance street plan.',
      tratte: [
        { da: 'Puerto de la Cruz', a: 'La Laguna', km: 30, minuti: 25 },
        { da: 'La Laguna', a: 'Cruz del Carmen', km: 11, minuti: 14 },
        { da: 'Cruz del Carmen', a: 'Taganana', km: 18, minuti: 20 },
      ],
      luoghi: [
        { nome: 'Cruz del Carmen, trailhead', gps: [28.53101, -16.27989], nota: 'Trails often muddy: wear hiking boots.', fonti: ['osm'] },
        { nome: 'San Cristóbal de La Laguna, old town', gps: [28.48577, -16.31594], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Same accommodation on the north coast.',
    },
    {
      numero: 4,
      titolo: 'From Tenerife to Gran Canaria',
      paginaSito: '/destinazioni/spagna/gran-canaria',
      racconto:
        'Inter-island flight to Gran Canaria, 30-40 minutes. In the afternoon Las Palmas, between the old town of Vegueta and the city beach of Las Canteras.',
      tratte: [{ da: 'Gran Canaria airport (LPA)', a: 'Las Palmas, Vegueta', km: 21, minuti: 22 }],
      luoghi: [{ nome: 'Vegueta, old town of Las Palmas', gps: [28.09936, -15.41447], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Las Palmas (name not noted down).',
      nota: 'Inter-island flights are less frequent in low season: book them together with your flights from Italy.',
    },
    {
      numero: 5,
      titolo: 'The Maspalomas dunes',
      racconto:
        'We drove south to the Maspalomas Dunes, a sandy nature reserve that looks like the Sahara. They are best walked at sunset, when the heat drops. Then Puerto de Mogán, with its canals.',
      tratte: [
        { da: 'Las Palmas', a: 'Maspalomas Dunes', km: 54, minuti: 43 },
        { da: 'Maspalomas', a: 'Puerto de Mogán', km: 27, minuti: 28 },
      ],
      luoghi: [
        { nome: 'Maspalomas Dunes', gps: [27.74388, -15.5829], nota: 'Nature reserve: walk only on the marked paths.', fonti: ['osm'] },
        { nome: 'Puerto de Mogán', gps: [27.8174, -15.76522], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gran Canaria (name not noted down).',
    },
    {
      numero: 6,
      titolo: 'Roque Nublo and Barranco de Guayadeque',
      racconto:
        'We went up to the centre of the island, to Roque Nublo: on clear days you can see Teide. Then the Barranco de Guayadeque, the canyon with cave houses that are still lived in.',
      tratte: [
        { da: 'Las Palmas', a: 'Roque Nublo (car park)', km: 54, minuti: 68 },
        { da: 'Roque Nublo', a: 'Barranco de Guayadeque', km: 38, minuti: 58 },
      ],
      luoghi: [
        { nome: 'Roque Nublo', gps: [27.97082, -15.6126], nota: 'From the car park it is about 30-40 minutes on the trail; the car park is small and fills up early.', fonti: ['osm'] },
        { nome: 'Barranco de Guayadeque', gps: [27.93003, -15.46547], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gran Canaria (name not noted down).',
    },
    {
      numero: 7,
      titolo: 'From Gran Canaria to Lanzarote',
      paginaSito: '/destinazioni/spagna/lanzarote',
      racconto:
        'To Lanzarote there is the inter-island flight or the ferry. In the afternoon Arrecife and a first drive around La Geria, where the vines grow in hollows dug into the volcanic ash.',
      tratte: [
        { da: 'Lanzarote airport (ACE)', a: 'Arrecife', km: 7, minuti: 13 },
        { da: 'Arrecife', a: 'La Geria', km: 18, minuti: 21 },
      ],
      luoghi: [{ nome: 'La Geria, wine area', gps: [28.9899, -13.69718], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Lanzarote (name not noted down).',
    },
    {
      numero: 8,
      titolo: 'Timanfaya and La Geria',
      paginaSito: '/esperienze/spagna/timanfaya-ruta-volcanes',
      racconto:
        'In the morning Timanfaya National Park: the Ruta de los Volcanes by coach through the lava flows of 1730-1736 and the geothermal demonstrations at the Islote de Hilario. In the afternoon a tasting in La Geria, among vines sheltered by semicircular stone walls.',
      tratte: [
        { da: 'Arrecife', a: 'Montañas del Fuego (Islote de Hilario)', km: 33, minuti: 38 },
        { da: 'Islote de Hilario', a: 'La Geria', km: 16, minuti: 27 },
        { da: 'La Geria', a: 'Arrecife', km: 18, minuti: 21 },
      ],
      luoghi: [
        {
          nome: 'Montañas del Fuego (Timanfaya National Park)',
          indirizzo: 'Islote de Hilario, Tinajo',
          orari: '09:00-15:45',
          biglietto: '€30 (reduced prices for Canary Islands residents, at the ticket office only)',
          telefono: 'CACT Lanzarote +34 928 84 84 84',
          web: 'cactlanzarote.com',
          gps: [29.00283, -13.75067],
          nota: 'You cannot get off the coach: it is forbidden.',
          fonti: ['cact', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lanzarote (name not noted down).',
      costiNoti: ['Montañas del Fuego: €30'],
    },
    {
      numero: 9,
      titolo: 'César Manrique and home',
      racconto:
        'The last day went to César Manrique\'s works: the Jameos del Agua, a lava tube turned into an arts centre, the Cueva de los Verdes and the Mirador del Río, facing La Graciosa. Then the flight home.',
      tratte: [
        { da: 'Arrecife', a: 'Jameos del Agua', km: 27, minuti: 30 },
        { da: 'Jameos del Agua', a: 'Cueva de los Verdes', km: 1, minuti: 4 },
        { da: 'Cueva de los Verdes', a: 'Mirador del Río', km: 10, minuti: 12 },
        { da: 'Mirador del Río', a: 'Lanzarote airport', km: 40, minuti: 47 },
      ],
      luoghi: [
        { nome: 'Jameos del Agua', orari: '10:00-18:00', biglietto: 'From €17', web: 'cactlanzarote.com', gps: [29.15749, -13.43168], fonti: ['cact', 'osm'] },
        { nome: 'Cueva de los Verdes', orari: '09:30-16:45', biglietto: '€17', web: 'cactlanzarote.com', gps: [29.16042, -13.43937], fonti: ['cact', 'osm'] },
        { nome: 'Mirador del Río', orari: '10:00-17:00', biglietto: '€9', web: 'cactlanzarote.com', gps: [29.21442, -13.48137], fonti: ['cact', 'osm'] },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      costiNoti: ['Jameos del Agua from €17, Cueva de los Verdes €17, Mirador del Río €9'],
    },
  ],
  mappa: {
    percorso: ['Puerto', 'Teide', 'Anaga', 'Las Palmas', 'Maspalomas', 'Roque', 'Arrecife', 'Timanfaya', 'Jameos'],
    legenda: 'Solid line: the order of the stops, inter-island flights included. Coastlines are not drawn.',
    notaTempi: 'Road times without traffic (OSRM on OpenStreetMap). On mountain roads (Teide, Anaga, Roque Nublo) add at least 25%.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: a valid electronic ID card (CIE) or passport. The Canaries are Spain: EU and Schengen, no visa.', fonti: ['vs'] },
        { voce: 'Registration', valore: 'Since 2 Dec 2024 accommodation and car hire companies record guests\' details (Real Decreto 933/2021).', fonti: ['vs'] },
        { voce: 'Health', valore: 'European Health Insurance Card (EHIC, the Italian TEAM) and insurance covering medical expenses and repatriation.', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'One hour behind Italy and the rest of Spain.' },
      ],
    },
    {
      titolo: 'To book ahead',
      righe: [
        { voce: 'Teide summit', valore: 'Free permit but limited numbers: apply as soon as you have your dates.', fonti: ['teide-permesso'] },
        { voce: 'Cable car', valore: 'Timed ticket on the official website, €43 return.', fonti: ['teide-orari'] },
        { voce: 'Inter-island flights', valore: 'Fewer flights in low season: book them together with your flight from Italy.' },
        { voce: 'Lanzarote centres', valore: 'Tickets on the CACT website; resident reductions at the ticket office only.', fonti: ['cact'] },
      ],
    },
    {
      titolo: 'Climate, money, power',
      righe: [
        { voce: 'Climate', valore: 'Mild all year round. Viaggiare Sicuri warns about the calima, a hot sand-laden wind that cuts visibility and is hard on people with breathing problems.', fonti: ['vs'] },
        { voce: 'Currency', valore: 'Euro.' },
        { voce: 'Power', valore: '230 V, type C and F sockets: the Italian three-pin plug (pins in a row) needs an adapter.', fonti: ['prese'] },
        { voce: 'Safety', valore: 'Viaggiare Sicuri reports thefts in Playa de las Américas (Tenerife). Leave nothing in view in the parked car.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (single number, operators also speak Italian)', valore: '112', fonti: ['vs'] },
      { voce: 'Teide National Park', valore: '+34 922 922 371', fonti: ['teide-permesso'] },
    ],
    ambasciata: [
      {
        nome: 'Vice Consulate of Italy in Arona (Tenerife)',
        cosa: 'In charge of the Canary Islands. Phone Mon and Thu 14:00-16:00; visits by appointment only (Prenot@mi)',
        indirizzo: 'Av. Antonio Domínguez 5, Zentral Center, 5ª planta, office 8, 38660 Playa de Las Américas, Arona',
        telefono: '+34 822 124 070 · arona.consolare@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs', 'rete-madrid'],
      },
      {
        nome: 'Embassy of Italy in Madrid',
        cosa: 'Switchboard',
        indirizzo: 'Calle Lagasca 98, 28006 Madrid',
        telefono: '+34 91 423 3300',
        web: 'ambmadrid.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Hospital Universitario de Canarias', cosa: 'Tenerife, La Laguna, public', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Universitario de Gran Canaria Doctor Negrín', cosa: 'Las Palmas, public', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Doctor José Molina Orosa', cosa: 'Arrecife, public', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parks and centres',
      voci: [
        { nome: 'Volcano Teide (cable car)', cosa: 'Tickets and cable car status', web: 'volcanoteide.com', telefono: 'info@volcanoteide.com', stato: 'ufficiale', fonti: ['teide-funivia'] },
        { nome: 'Teide National Park', cosa: 'Summit permits (through Tenerife ON)', web: 'reservasparquesnacionales.es', telefono: '+34 922 922 371 · pnteide@tenerife.es', stato: 'ufficiale', fonti: ['teide-permesso'] },
        { nome: 'CACT Lanzarote', cosa: 'Timanfaya, Jameos, Cueva de los Verdes, Mirador del Río. Helpline Mon-Fri 08:00-15:00 on 901 200 300', web: 'cactlanzarote.com', telefono: '+34 928 84 84 84', stato: 'ufficiale', fonti: ['cact'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Tenerife and Lanzarote-Italy' },
      { voce: 'Inter-island flights (or ferry)' },
      { voce: 'Accommodation, 8 nights' },
      { voce: 'Three car hires', nota: 'plus fuel' },
      { voce: 'Teide cable car, return', costo: '€43' },
      { voce: 'Montañas del Fuego (Timanfaya)', costo: '€30' },
      { voce: 'Jameos del Agua', costo: 'from €17' },
      { voce: 'Cueva de los Verdes', costo: '€17' },
      { voce: 'Mirador del Río', costo: '€9' },
      { voce: 'Tasting in La Geria' },
      { voce: 'Meals' },
    ],
    nota: 'The figures are official 2026 prices. The rest is for you to fill in: accommodation and inter-island flights are not in my records.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card or passport', 'European Health Insurance Card (EHIC)', 'Driving licence', 'Teide summit permit (printed)', 'Credit card', 'This guide, printed'] },
    { gruppo: 'Clothes', voci: ['Light down jacket, hat and gloves for Teide', 'Waterproof jacket for Anaga', 'Hiking boots', 'Swimsuit', 'Hat and sunglasses'] },
    { gruppo: 'Day pack', voci: ['Water', 'High-factor sun cream (the sun burns at altitude)', 'Power bank', 'Offline maps of the three islands'] },
  ],
  lingua: {
    nome: 'Spanish (Canarian)',
    pronuncia: 'It is read almost as it is written; in the Canaries «z», and «c» before e/i, sound like an «s». «Guagua» is the bus.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'buenos días' },
        { it: 'Thank you', loc: 'gracias' },
        { it: 'Please', loc: 'por favor' },
        { it: 'Excuse me', loc: 'perdone' },
        { it: 'Do you speak English?', loc: '¿habla inglés?' },
      ],
    },
    {
      gruppo: 'Getting around',
      frasi: [
        { it: 'The bus', loc: 'la guagua', nota: 'as they say in the Canaries' },
        { it: 'Where is…?', loc: '¿dónde está…?' },
        { it: 'Is the cable car open?', loc: '¿está abierto el teleférico?' },
        { it: 'How much is it?', loc: '¿cuánto cuesta?' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Wrinkled potatoes with mojo sauce', loc: 'papas arrugadas con mojo', nota: 'small salt-crusted potatoes with red or green mojo' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
        { it: 'Still water', loc: 'agua sin gas' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: '¡socorro!' },
        { it: 'I need a doctor', loc: 'necesito un médico' },
        { it: 'I feel dizzy', loc: 'estoy mareado / mareada', nota: 'man / woman, useful at altitude' },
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
    { titolo: 'The trip: the Canary Islands', path: '/viaggi/canarie-itinerario' },
    { titolo: 'Tenerife', path: '/destinazioni/spagna/tenerife' },
    { titolo: 'Gran Canaria', path: '/destinazioni/spagna/gran-canaria' },
    { titolo: 'Lanzarote', path: '/destinazioni/spagna/lanzarote' },
    { titolo: 'Teide: the summit and the permit', path: '/esperienze/spagna/teide-vetta-permesso' },
    { titolo: 'Timanfaya, Ruta de los Volcanes', path: '/esperienze/spagna/timanfaya-ruta-volcanes' },
  ],
  nonVerificato: [
    'Number of daily permits and how far ahead to apply for the Teide summit, on the official source (the rules PDF could not be read)',
    'Phone numbers of the hospitals on the three islands',
    'Honorary consulates on Gran Canaria and Lanzarote (the Arona Vice Consulate page could not be reached)',
    'Prices of inter-island flights and ferries',
    'Names of accommodation, restaurants and the La Geria winery: not noted down in my records',
  ],
  consultate: 'Consulted on 2 Nov 2026. Prices and opening hours change: before paying, always check the official source.',
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Spain country page', url: 'https://www.viaggiaresicuri.it/schede_paese/ESP.json' },
    { id: 'rete-madrid', titolo: 'Embassy of Italy in Madrid, consular network', url: 'https://ambmadrid.esteri.it/it/chi-siamo/la-rete-consolare/' },
    { id: 'teide-funivia', titolo: 'Volcano Teide, cable car', url: 'https://www.volcanoteide.com/en/teide-cable-car' },
    { id: 'teide-orari', titolo: 'Volcano Teide, 2026 prices and opening times', url: 'https://www.volcanoteide.com/en/teide_cable_car/prices_and_opening_times' },
    { id: 'teide-permesso', titolo: 'Reservas Parques Nacionales, permit for the Telesforo Bravo trail', url: 'https://www.reservasparquesnacionales.es/real/parquesnac/usu/html/detalle-actividad-oapn.aspx?ii=7ENG&cen=2&act=1' },
    { id: 'cact', titolo: 'CACT Lanzarote, tourist centres', url: 'https://cactlanzarote.com/en/' },
    { id: 'prese', titolo: 'WorldStandards, plugs and sockets in Spain', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/spain/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times)', url: 'https://router.project-osrm.org' },
  ],
}
