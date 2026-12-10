import type { Guida } from '@/content/guide/types'
import { ambasciataItalia, fontiItalia, regoleItalia } from './italia-comune'

/**
 * English translation of src/content/guide/eolie-in-vela.ts.
 *
 * PDF guide «The Aeolian Islands by sailing boat». The story comes from the trip
 * src/content/viaggi/35-eolie-in-vela.md and from src/content/viaggi-dati/eolie-in-vela.ts;
 * ordinances, phone numbers, ticket offices and coordinates were checked on the web
 * between 1 and 2 Nov 2026 and point to the sources at the end of the file (`fonti` field, by id).
 *
 * Distances at sea: straight line between the anchorages (OpenStreetMap coordinates),
 * time estimated at 6 knots. The real route depends on the wind and the skipper.
 * Car: OSRM router on OpenStreetMap data, free-flowing traffic.
 *
 * Notes on the translation: the glossary keeps the Italian words seen on notices, tickets and
 * ordinances (`it`) with their meaning in English (`loc`). For readers from abroad the embassy
 * card, the last «Before you go» section and the last three sources come from ./italia-comune.
 */

export const guidaEolieInVela: Guida = {
  slug: 'eolie-in-vela',
  tripSlug: 'eolie-in-vela',
  paese: 'Italy',
  titolo: 'The Aeolian Islands by sailing boat',
  sottotitolo: 'Eight days on a skippered boat, from Milazzo back to Milazzo, seven islands and Stromboli at night from the sea. Day by day, with what you need to do it again.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'It is the classic Saturday-to-Saturday week: a sailing boat with a skipper, boarding in Milazzo, nights on board at anchor and a route that the wind rewrote more than once. I did it with friends, and it is the right formula precisely for a group sharing the boat.',
    'The story is on the website. Here is the practical part: for each day the miles between one anchorage and the next, the places ashore with addresses and coordinates, the rules in force on Stromboli and Vulcano, the hydrofoil ticket offices for those who prefer a base on land, the numbers to keep in your pocket.',
    'I rechecked ordinances and contacts in November 2026 on the official sources, listed at the end. On Stromboli and Vulcano the rules change with the activity of the volcanoes: look at them again the week before you leave.',
  ],
  cosaInPiu: [
    'A page for each day with the miles between anchorages, the places ashore, GPS coordinates and a QR code to the website page',
    'The climbing limits on Stromboli set by the latest ordinance of the Comune di Lipari, with times and rules for guided groups',
    'Liberty Lines and Caronte & Tourist (Siremar) ticket offices on every island, with the official phone numbers',
    'The ban on landing cars on the islands, with the 2026 dates island by island',
    'Emergency numbers at sea and ashore, Lipari hospital, out-of-hours doctor on the islands',
    'Glossary of the boat and the harbour, packing list for the soft bag, budget sheet',
    'Route map to print: at anchor your phone does not always get a signal',
  ],
  tappe: [
    { nome: 'Milazzo', gps: [38.21929, 15.24123], giorno: 'Day 1 · Day 8', etichetta: 'destra' },
    { nome: 'Vulcano', gps: [38.41341, 14.96203], giorno: 'Day 1 · Day 2', etichetta: 'sotto' },
    { nome: 'Lipari', gps: [38.46458, 14.95741], giorno: 'Day 2 · Day 3', etichetta: 'destra' },
    { nome: 'Salina', gps: [38.5583, 14.87165], giorno: 'Day 4', etichetta: 'sopra' },
    { nome: 'Panarea', gps: [38.63601, 15.06725], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Stromboli', gps: [38.80002, 15.23954], giorno: 'Day 5 · Day 6', etichetta: 'sinistra' },
    { nome: 'Filicudi', gps: [38.56054, 14.58179], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Alicudi', gps: [38.5339, 14.35987], giorno: 'Day 7', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Boarding in Milazzo and passage to Vulcano',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'We boarded in the afternoon: safety briefing, provisioning and settling into the bunks, as cramped as we expected. In the late afternoon we left for Vulcano, the island closest to Sicily: the smell of sulphur reaches you before the island does. Anchorage off Porto di Levante, first dinner on board and first night at anchor.',
      tratte: [
        { da: 'Catania Airport', a: 'Milazzo, harbour', km: 145, minuti: 111 },
        { da: 'Milazzo', a: 'Vulcano, Porto di Levante', km: 33, minuti: 176, mezzo: 'sailing boat (18 nautical miles, estimated at 6 knots)', nelMioViaggio: 'about an hour and a half' },
      ],
      luoghi: [
        {
          nome: 'Catania Fontanarossa Airport',
          indirizzo: 'Via Fontanarossa, Catania',
          gps: [37.46724, 15.06758],
          nota: 'To Milazzo there is the Giuntabus bus to the harbour, connecting with ferries and hydrofoils: timetables and prices on giuntabus.com.',
          fonti: ['osm', 'giuntabus'],
        },
        {
          nome: 'Milazzo harbour',
          indirizzo: 'Liberty Lines ticket office in Via Luigi Rizzo; Caronte & Tourist ticket office at Via dei Mille 26',
          gps: [38.21929, 15.24123],
          nota: 'Charter boats leave from the marina pontoons, not from the hydrofoil piers: ask the charter base for the exact spot and where to leave your car, if you have one.',
          fonti: ['osm', 'll-biglietterie', 'ct-biglietterie'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at anchor off Vulcano. If your flight lands the evening before, a night ashore in Milazzo is worth it: boarding is in the afternoon and there is no need to rush.',
      costiNoti: ['Provisions bought on the first day and shared among the crew'],
      nota: 'On the first day you buy the provisions for the whole week. Go light on water for washing and heavy on drinking water: on the islands part of the fresh water arrives by tanker ship.',
    },
    {
      numero: 2,
      titolo: 'Vulcano and the Sette Piaghe',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'Early in the morning, before eight, you climb the Gran Cratere: about an hour on volcanic sand with no shade, if the ordinance allows it. Then the warm waters near Porto di Levante, the Sabbie Nere black sand beach and, by boat, the Grotte del Cavallo and the Piscina di Venere. In the afternoon we sailed past the Sette Piaghe to Lipari.',
      tratte: [
        { da: 'Vulcano, Porto di Levante', a: 'Lipari, Marina Corta', km: 6, minuti: 31, mezzo: 'sailing boat (3 nautical miles in a straight line; the route past the Sette Piaghe is longer)' },
      ],
      luoghi: [
        {
          nome: 'Gran Cratere (La Fossa)',
          indirizzo: 'Path from the Porto di Levante road, Vulcano',
          gps: [38.40202, 14.96196],
          nota: 'Since the gas crisis of 2021 access has been closed and reopened several times by ordinance of the mayor of Lipari. Before climbing, look at the archive of ordinances on the INGV website and ask ashore. No official ticket: the prices you find online are those of private guides.',
          fonti: ['ingv-ord-vulcano', 'ingv-trek-vulcano', 'osm'],
        },
        {
          nome: 'Acque Calde beach and mud pool',
          indirizzo: 'Porto di Levante, Vulcano',
          gps: [38.41341, 14.96203],
          orari: 'Beach access 06:00-20:00, closed at night (ordinance no. 32 of 2023)',
          nota: 'The ordinance banned swimming in the stretch of water with the gas emissions and in front of the mud pool, entry for people with respiratory illnesses and lying down on the sand. It was valid until 31 Dec 2023: today\'s rules must be reconfirmed on the spot.',
          fonti: ['ingv-ord-vulcano', 'vulcano-ord32'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at Lipari.',
      nota: 'The Grotte del Cavallo and the Piscina di Venere are on the western side and can only be reached from the sea: it is a stop to make with the tender and in calm seas.',
    },
    {
      numero: 3,
      titolo: 'Lipari: the castle, the museum and the pumice',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'We spent the morning in the fortified citadel: the acropolis with excavations from the Neolithic to the Roman age and the Museo Archeologico Eoliano, with the Greek terracotta theatre masks. You go in for an hour and come out after three. The afternoon on the boat off the former pumice quarries between Canneto and Porticello, where the white seabed turns the water milky blue: that is where we dived in.',
      tratte: [
        { da: 'Lipari, Marina Corta', a: 'Porticello (former pumice quarries)', km: 6, minuti: 32, mezzo: 'sailing boat, north-east coast' },
      ],
      luoghi: [
        {
          nome: 'Museo Archeologico Regionale Eoliano «Luigi Bernabò Brea»',
          indirizzo: 'Via del Castello 2, 98055 Lipari',
          telefono: '+39 090 988 0174 · museo.arche.brea@regione.sicilia.it',
          biglietto: 'Full price €6, reduced €3 according to the Ministry\'s page; other sources give higher figures. Confirm at the ticket office.',
          gps: [38.4679, 14.95688],
          nota: 'The sources give different opening hours: phone first. The museum also has two separate sections, on Filicudi and Panarea, open in summer.',
          fonti: ['mic-museo', 'osm'],
        },
        {
          nome: 'Former pumice quarries',
          indirizzo: 'Coast between Canneto and Porticello, Lipari',
          gps: [38.51854, 14.95905],
          nota: 'Access to the abandoned works from land is forbidden and dangerous. From the sea you see everything.',
          fonti: ['osm'],
        },
        {
          nome: 'Belvedere di Quattrocchi',
          indirizzo: 'Provincial road between Lipari and Pianoconte',
          gps: [38.46501, 14.93008],
          nota: 'For those who stay ashore: sea stacks and Vulcano in the same frame.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at Lipari.',
      nota: 'Lipari has the only hospital in the archipelago, the ticket offices of all the companies and the best-stocked shops: it is the right day to restock the provisions.',
    },
    {
      numero: 4,
      titolo: 'Salina: the green island',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'A short crossing to Salina, the only island with spring water and green because of it. In the morning we climbed the Fossa delle Felci, the highest point of the Aeolian Islands, among ferns and chestnut trees. Then Pollara, the half crater collapsed into the sea where «Il Postino» was filmed, with the sunset watched from above. Salina is also the island of capers and Malvasia: the wineries can be visited by appointment.',
      tratte: [
        { da: 'Lipari', a: 'Salina, Santa Marina', km: 13, minuti: 69, mezzo: 'sailing boat (7 nautical miles, estimated at 6 knots)' },
      ],
      luoghi: [
        {
          nome: 'Monte Fossa delle Felci',
          indirizzo: 'Paths from Santa Marina, Leni or Valdichiesa, Salina',
          gps: [38.55683, 14.8457],
          nota: 'It is the highest point of the Aeolian Islands. Start early and carry water: above the woods the path is exposed to the sun.',
          fonti: ['osm'],
        },
        {
          nome: 'Pollara',
          indirizzo: 'Hamlet of Malfa, western side of Salina',
          gps: [38.57708, 14.80949],
          nota: 'The beach below the cliff has been restricted or closed because of the risk of rockfalls. I did not find a recent ordinance: ask the Comune di Malfa or in the village before going down. The sunset is watched from above.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at anchor off Santa Marina or Rinella.',
      nota: 'The Malvasia wineries are not shops: book the visit the day before, when you already know which harbour you will sleep in.',
    },
    {
      numero: 5,
      titolo: 'Panarea and the islets',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'By boat you come to Panarea for the islets to the east: Basiluzzo, Dattilo, Lisca Bianca and Bottaro. Between Lisca Bianca and Bottaro gas bubbles rise from the seabed and you swim above the fumaroles. Ashore we walked to Punta Milazzese, with the Bronze Age village overlooking Cala Junco. In the late afternoon we left for Stromboli, while it was still light.',
      tratte: [
        { da: 'Salina', a: 'Panarea', km: 19, minuti: 103, mezzo: 'sailing boat (10 nautical miles, estimated at 6 knots)' },
        { da: 'Panarea', a: 'Lisca Bianca and Bottaro', km: 4, minuti: 22, mezzo: 'sailing boat or tender' },
        { da: 'Panarea', a: 'Stromboli', km: 24, minuti: 127, mezzo: 'sailing boat (13 nautical miles, estimated at 6 knots)' },
      ],
      luoghi: [
        {
          nome: 'Lisca Bianca and Bottaro',
          indirizzo: 'Islets east of Panarea',
          gps: [38.63944, 15.11382],
          nota: 'Active underwater fumaroles: swim only in calm seas and away from boat traffic.',
          fonti: ['osm'],
        },
        {
          nome: 'Prehistoric village of Punta Milazzese and Cala Junco',
          indirizzo: 'Southern tip of Panarea, on foot from the village',
          gps: [38.62392, 15.06224],
          nota: 'About half an hour on foot from the village, or by tender. The finds are in the section of the Aeolian museum on Panarea, open in summer.',
          fonti: ['osm', 'mic-museo'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at Stromboli.',
      nota: 'On Panarea and Stromboli non-residents\' cars may not land from 1 May to 31 October (regional decree 2026): you get around on foot or with electric vehicles.',
    },
    {
      numero: 6,
      titolo: 'Stromboli: the Sciara del Fuoco',
      paginaSito: '/esperienze/italia/stromboli-notte',
      racconto:
        'By day the car-free village, the black beach and Ginostra, with the tiny harbour where only one boat fits at a time. In the late afternoon the climb, within the limits of the ordinance, towards Punta Labronzo, from where you can see the Sciara. But the real thing we did after dark, from the boat: deck lights off, engine stopped, and every few minutes the roar, the glow and the red-hot blocks rolling down to the sea.',
      tratte: [
        { da: 'Stromboli, Scari', a: 'Ginostra', km: 4, minuti: 24, mezzo: 'sailing boat (2 nautical miles, estimated at 6 knots)' },
      ],
      luoghi: [
        {
          nome: 'Climbing the volcano (rules of the Comune di Lipari)',
          indirizzo: 'Stromboli side: Strada vicinale Parroco and Mulattiera Salvatore di Losa',
          orari: 'Guided groups: from 11:00 to 24:00',
          nota: 'Ordinance no. 16 of 5 May 2025, the latest in the INGV archive in November 2026: free climbing up to 290 m; with authorised mountain or volcano guides up to 400 m; groups of no more than 25 people. On the Ginostra side free up to 130 m, with a guide up to 400 m along the Punta Corvi path. The limits change with the alert level: check again.',
          fonti: ['ingv-ord-stromboli', 'stromboli-ord16'],
        },
        {
          nome: 'Punta Labronzo (Osservatorio)',
          indirizzo: 'North coast of Stromboli, on foot from the village',
          gps: [38.81164, 15.21681],
          nota: 'About an hour on foot from the village. Head torch, closed shoes, windproof jacket.',
          fonti: ['osm'],
        },
        {
          nome: 'Ginostra',
          indirizzo: 'South-western side of Stromboli, by sea only',
          gps: [38.78659, 15.1911],
          nota: 'No road. In winter the Liberty Lines agency in Ginostra closes.',
          fonti: ['osm', 'll-biglietterie'],
        },
      ],
      mangiare: [],
      dormire: 'On board, close inshore at Stromboli. The island has little shelter: in a heavy sea the skipper may decide to spend the night elsewhere.',
      costiNoti: ['Guide compulsory above 290 m: the guides set the price, ask at the time'],
      nota: 'The alert level of the volcano is published by the Civil Protection together with INGV. If the alert rises, the limits come down and climbing may be banned: the Sciara from the sea is always the safe choice.',
    },
    {
      numero: 7,
      titolo: 'Filicudi or Alicudi: the islands at the end',
      paginaSito: '/destinazioni/italia/eolie',
      racconto:
        'Course west, to the two islands that are awkward to reach by ferry. On Filicudi the Grotta del Bue Marino by tender, the Scoglio della Canna, more than seventy metres high, the village of Capo Graziano and the mule track up to Zucco Grande. Alicudi is a cone with no roads and no cars, all stone steps and loads carried by mule: you climb to the highest houses and look at the sea. Last night at anchor.',
      tratte: [
        { da: 'Stromboli', a: 'Filicudi Porto', km: 63, minuti: 340, mezzo: 'sailing boat (34 nautical miles, the longest leg, estimated at 6 knots)' },
        { da: 'Filicudi', a: 'Alicudi', km: 20, minuti: 105, mezzo: 'sailing boat (10 nautical miles)' },
      ],
      luoghi: [
        {
          nome: 'Capo Graziano, prehistoric village',
          indirizzo: 'Headland south of Filicudi Porto',
          gps: [38.55691, 14.58835],
          nota: 'The section of the Aeolian museum on Filicudi is open in summer; in winter it can be visited by booking.',
          fonti: ['osm', 'mic-museo'],
        },
        {
          nome: 'Alicudi Porto',
          indirizzo: 'The island\'s only landing place',
          gps: [38.5339, 14.35987],
          nota: 'No roads for cars: you climb on foot along the steps. Non-residents\' cars may not land from 1 June to 31 October 2026.',
          fonti: ['osm', 'decreto-auto'],
        },
      ],
      mangiare: [],
      dormire: 'On board, at anchor off Filicudi or Alicudi.',
      nota: 'These are the islands with the fewest scheduled services, and in rough seas they can stay cut off for days. By boat it is the opposite: the skipper decides which of the two to visit according to the wind.',
    },
    {
      numero: 8,
      titolo: 'Return and disembarkation',
      paginaSito: '/viaggi/eolie-in-vela',
      racconto:
        'The return crossing is the longest and the most beautiful: you leave the archipelago and watch it recede all together, with Stromboli the last to disappear. We disembarked in the morning, then cleaning the boat and goodbyes.',
      tratte: [
        { da: 'Alicudi', a: 'Milazzo', km: 84, minuti: 456, mezzo: 'sailing boat (46 nautical miles in a straight line, estimated at 6 knots)' },
        { da: 'Milazzo, harbour', a: 'Catania Airport', km: 145, minuti: 111 },
      ],
      luoghi: [
        {
          nome: 'Milazzo harbour',
          gps: [38.21929, 15.24123],
          nota: 'The bus to Catania airport leaves from the harbour (Giuntabus). Do not book your flight for the early afternoon: with a headwind the return takes longer.',
          fonti: ['osm', 'giuntabus'],
        },
      ],
      mangiare: [],
      dormire: 'No night on board.',
      nota: 'If the last stop is Alicudi, the crossing to Milazzo is long: many boats spend the last night closer to Sicily, at Vulcano or Lipari.',
    },
  ],
  mappa: {
    percorso: ['Milazzo', 'Vulcano', 'Lipari', 'Salina', 'Panarea', 'Stromboli', 'Filicudi', 'Alicudi'],
    ritorno: ['Alicudi', 'Milazzo'],
    acque: [
      {
        nome: 'Tyrrhenian Sea',
        etichetta: [38.86, 14.62],
        punti: [
          [38.9, 14.25], [38.9, 15.35], [38.24, 15.35], [38.22, 15.27], [38.27, 15.235], [38.21, 15.22],
          [38.17, 15.1], [38.19, 14.93], [38.16, 14.75], [38.12, 14.6], [38.12, 14.25],
        ],
      },
    ],
    legenda: 'Solid line: the outward route from Milazzo heading west via Stromboli. Dashed line: return to Milazzo. Coastlines drawn by hand, not to scale.',
    notaTempi: 'Nautical miles in a straight line between the anchorages and times estimated at 6 knots: the real route is decided by the wind and the skipper, under engine you go faster. Car Catania-Milazzo: OSRM, free-flowing traffic.',
    notaTempiFonti: ['osm', 'osrm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'Bookings to make from home',
      righe: [
        { voce: 'Boat', valore: 'For June and September book months in advance; July and August fill up earlier. Ask in writing whether the price includes skipper, fuel, mooring fees and final cleaning: they are often extra.' },
        { voce: 'Flight', valore: 'Arrive in Catania. The Giuntabus bus links the airport to Milazzo harbour, connecting with ferries and hydrofoils: timetables and tickets on giuntabus.com, phone +39 090 673782.', fonti: ['giuntabus'] },
        { voce: 'Night in Milazzo', valore: 'If you land in the evening, sleep in Milazzo: boarding is in the afternoon of the following day.' },
        { voce: 'Salina wineries', valore: 'Visits by appointment: book them during the week, once the skipper has decided on the harbour.' },
      ],
    },
    {
      titolo: 'Volcanoes: the current rules',
      righe: [
        { voce: 'Stromboli', valore: 'Latest ordinance in the archive (no. 16 of 5 May 2025): free up to 290 m, with an authorised guide up to 400 m, groups of no more than 25, from 11:00 to 24:00. Nobody climbs above 400 m.', fonti: ['ingv-ord-stromboli', 'stromboli-ord16'] },
        { voce: 'Vulcano', valore: 'The La Fossa crater has been closed and reopened several times since 2021 because of gas emissions. Check the ordinance in force and the wind conditions: with the wrong wind the hikes are cancelled.', fonti: ['ingv-ord-vulcano', 'ingv-trek-vulcano'] },
        { voce: 'Where to look', valore: 'The archive of ordinances of the Comune di Lipari on the website of the INGV Aeolian monitoring centre (cme.ingv.it), divided by island.', fonti: ['ingv-ord-stromboli'] },
      ],
    },
    {
      titolo: 'Cars and ferries',
      righe: [
        { voce: 'Cars on the islands', valore: 'Regional decree of 17 Apr 2026: no landing or driving for non-residents\' cars on Panarea and Stromboli from 1 May to 31 October, on Alicudi from 1 June to 31 October, on Lipari, Vulcano and Filicudi from 1 June to 30 September. If you travel by boat you do not need one.', fonti: ['decreto-auto'] },
        { voce: 'Hydrofoils', valore: 'Liberty Lines: Milazzo ticket office in Via Luigi Rizzo, new hydrofoil terminal. It also sells via WhatsApp (+39 342 807 9408).', fonti: ['ll-biglietterie'] },
        { voce: 'Ferries', valore: 'Caronte & Tourist Isole Minori (formerly Siremar): Milazzo ticket office at Via dei Mille 26 and at the terminal at Via Tindaro La Rosa 90; departures from Molo Eolie Nord, Molo Eolie Sud and Banchina Dente XX Luglio.', fonti: ['ct-biglietterie'] },
        { voce: 'Rough seas', valore: 'In bad weather sailings are cancelled: the evening before, check the notices on the companies\' websites. Do not book your return flight on the same day you leave an island by hydrofoil.', fonti: ['ll-biglietterie'] },
      ],
    },
    {
      titolo: 'Season, sea and water',
      righe: [
        { voce: 'When', valore: 'June and September. The second half of September has warm water and few boats; July and August crowded anchorages and peak prices.' },
        { voce: 'Wind', valore: 'The itinerary gets rewritten as you go. Stromboli has very little shelter: in a heavy sea the stop is skipped or cut short.' },
        { voce: 'Fresh water', valore: 'On several islands it arrives by tanker ship: tanks used sparingly, short showers.' },
        { voce: 'Seasickness', valore: 'The crossings last two to four hours, but between Panarea and Stromboli the sea can be rough. Remedies must be taken before leaving harbour.' },
        { voce: 'Marine protected area', valore: 'In November 2026 the Aeolian marine protected area is still a proposal: the rules of the Coast Guard offices and of the Natura 2000 seabed sites apply.', fonti: ['zsc-fondali'] },
      ],
    },
    regoleItalia,
  ],
  emergenze: {
    numeri: [
      {
        voce: '112 · Single European emergency number',
        valore: 'Active in Sicily: the province of Messina, and therefore the Aeolian Islands, is answered by the single control room in Catania. It routes calls to police, Carabinieri, fire brigade and ambulance; 113, 115 and 118 still work and reach the same control room.',
        fonti: ['nue-catania', 'nue-regione'],
      },
      { voce: 'Coast Guard, emergencies at sea', valore: '1530 (free, 24 hours a day)', fonti: ['gc-1530'] },
      { voce: 'Medical emergencies', valore: '118', fonti: ['nue-catania'] },
      { voce: 'Fire brigade · Police', valore: '115 · 113', fonti: ['nue-catania'] },
    ],
    ambasciata: ambasciataItalia,
    ospedali: [
      {
        nome: 'Ospedale di Lipari (ASP Messina)',
        cosa: 'The only hospital in the archipelago, A&E (emergency department) open 24 hours. For serious cases the air ambulance flies to Sicily.',
        indirizzo: 'Via Sant\'Anna, Lipari',
        telefono: '+39 090 98851',
        stato: 'ufficiale',
        avviso: 'Number taken from a health portal, not from the ASP website: in an emergency call 118.',
        fonti: ['qsalute-lipari', 'asp-avviso-lipari'],
      },
      {
        nome: 'Out-of-hours doctor (guardia medica, continuità assistenziale) on the islands',
        cosa: 'The smaller islands have out-of-hours medical posts (guardia medica)',
        stato: 'ufficiale',
        avviso: 'For 2026 I did not find official addresses, opening hours and phone numbers for the posts on the individual islands: check on the ASP Messina website or ask at a pharmacy.',
        fonti: ['lasicilia-presidi', 'asp-messina'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Hydrofoils and ferries',
      nota: 'On the islands the agencies open according to the sailings: Caronte & Tourist guarantees the ticket office is open at least 90 minutes before each departure.',
      notaFonti: ['ct-biglietterie'],
      voci: [
        { nome: 'Liberty Lines, Milazzo ticket office', cosa: 'Hydrofoils Milazzo-Aeolian Islands', indirizzo: 'Via Luigi Rizzo, new hydrofoil terminal, Milazzo', telefono: '+39 340 902 3731 · +39 090 922 4193 · +39 090 928 4509', web: 'libertylines.it', stato: 'ufficiale', fonti: ['ll-biglietterie'] },
        { nome: 'Liberty Lines, general number', cosa: 'Information and bookings', telefono: '+39 0923 022022 · WhatsApp +39 342 807 9408', web: 'libertylines.it', stato: 'ufficiale', fonti: ['ll-biglietterie'] },
        { nome: 'Caronte & Tourist Isole Minori (Siremar), Milazzo', cosa: 'Ferries to the Aeolian Islands', indirizzo: 'Via dei Mille 26, 98057 Milazzo', telefono: '+39 090 923 6307 · milazzo@carontetourist.it', web: 'carontetourist.it', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, Milazzo ferry terminal', cosa: 'Second ticket office at the harbour', indirizzo: 'Via Tindaro La Rosa 90, Milazzo', telefono: '+39 090 923 6308', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, customer service', cosa: 'General number', telefono: '+39 090 5737000 · servizioclienti@carontetourist.it', stato: 'ufficiale', avviso: 'The website gives it as a temporary number because of problems with the usual line.', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, Lipari', cosa: 'Eol Travel agency, harbour station', telefono: '+39 327 075 8966 · lipari@carontetourist.it', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, Panarea', cosa: 'Salvatore Morelli agency, Via San Pietro; every day 07:30-12:15 and 14:30-19:00', telefono: '+39 090 983344 · +39 331 156 8633', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, Filicudi', cosa: 'Agency in Via Nino Santamaria, Porto', telefono: '+39 090 988 9948 · +39 327 882 7777', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
        { nome: 'Caronte & Tourist, Alicudi', cosa: 'Agency in Via Porto', telefono: '+39 328 655 9228', stato: 'ufficiale', fonti: ['ct-biglietterie'] },
      ],
    },
    {
      gruppo: 'Ashore',
      voci: [
        { nome: 'Giuntabus', cosa: 'Bus Catania airport - Milazzo harbour and Messina-Milazzo lines', indirizzo: 'Via Terranova 8, Messina', telefono: '+39 090 673782', web: 'giuntabus.com', stato: 'ufficiale', fonti: ['giuntabus'] },
        { nome: 'Trenitalia', cosa: 'Regional trains to Milazzo', telefono: '892021 (charged, 24 h)', web: 'trenitalia.com', stato: 'ufficiale', fonti: ['trenitalia'] },
        { nome: 'Museo Archeologico Regionale Eoliano', cosa: 'Lipari, Via del Castello 2', telefono: '+39 090 988 0174', stato: 'ufficiale', fonti: ['mic-museo'] },
      ],
    },
    {
      gruppo: 'Volcanoes and ordinances',
      voci: [
        { nome: 'INGV, Aeolian monitoring centre', cosa: 'Status of the volcanoes and archive of the ordinances of the Comune di Lipari', web: 'cme.ingv.it', stato: 'ufficiale', fonti: ['ingv-ord-stromboli'] },
        { nome: 'Mountain and volcano guides of Stromboli', cosa: 'Compulsory above 290 m: they must have the regional register card with the current year\'s stamp', stato: 'ufficiale', avviso: 'I do not print the names of individual guides: ask to see the card before setting off.', fonti: ['stromboli-ord16'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Skippered boat, share per person', nota: 'the main item' },
      { voce: 'Fuel, mooring fees, final cleaning', nota: 'ask whether they are included' },
      { voce: 'Provisions', nota: 'shared among the crew, dinner is almost always on board' },
      { voce: 'Bus Catania airport - Milazzo', nota: 'price on giuntabus.com' },
      { voce: 'Night in Milazzo before boarding' },
      { voce: 'Museo Archeologico Eoliano', costo: 'from €6' },
      { voce: 'Guide on Stromboli', nota: 'compulsory above 290 m' },
      { voce: 'Pane cunzato, granite, dinners ashore' },
      { voce: 'Malvasia and capers to take home' },
    ],
    nota: 'I did not note down any figures in the article: you fill in the empty lines. In high season, seven nights in a hotel on the islands cost more or less the same as a shared week on a boat.',
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Identity card', 'Health card (tessera sanitaria, for Italian citizens)', 'Boat licence, if you charter bareboat (without a skipper)', 'Boat charter contract and receipts', 'Cash for the kitty and small harbours', 'This guide, printed'],
    },
    {
      gruppo: 'On board',
      voci: ['Soft bag, never a hard suitcase', 'Deck shoes with light-coloured soles', 'Rain jacket and a warm sweatshirt for the night', 'Swimsuit and quick-drying towel', 'Mask and snorkel', 'Seasickness remedies', 'High-factor sun cream and hat'],
    },
    {
      gruppo: 'For the volcanoes',
      voci: ['Hiking boots already broken in', 'Head torch', 'Windproof jacket', 'Two litres of water per person', 'Bandana or face mask for dust and gas'],
    },
    {
      gruppo: 'Tech',
      voci: ['Power bank (there is little power on board)', 'USB cigarette-lighter socket adapter', 'Waterproof pouch for your phone', 'Offline maps of the islands'],
    },
  ],
  lingua: {
    nome: 'Italian words of the boat, the harbour and the volcano',
    pronuncia: 'These are the technical Italian words you meet on notices, tickets and ordinances, each with what it means in practice.',
  },
  frasario: [
    {
      gruppo: 'Sea and moorings',
      frasi: [
        { it: 'In rada · alla fonda', loc: 'At anchor: the boat anchored outside the harbour, with no quay' },
        { it: 'Gavitello · campo boe', loc: 'Mooring buoy (or mooring field) you tie up to instead of anchoring, almost always for a fee' },
        { it: 'Tender', loc: 'The rubber dinghy used to go ashore' },
        { it: 'Mare formato', loc: 'A sea with waves already high: some anchorages become unusable' },
        { it: 'Avviso di burrasca', loc: 'Gale warning: the skipper changes course or stays in harbour' },
        { it: 'Canale 16', loc: 'VHF channel 16, the distress channel, always monitored on board' },
      ],
    },
    {
      gruppo: 'Harbours and tickets',
      frasi: [
        { it: 'Aliscafo', loc: 'Hydrofoil, a fast passenger-only boat (Liberty Lines)' },
        { it: 'Nave · traghetto', loc: 'Ferry, slower, also carries vehicles (Caronte & Tourist, Siremar)' },
        { it: 'Corsa sospesa', loc: 'Sailing cancelled because of the sea: announced on the company\'s website' },
        { it: 'Divieto di sbarco', loc: 'Landing ban: non-residents\' cars not allowed on the island in that period' },
      ],
    },
    {
      gruppo: 'Volcanoes',
      frasi: [
        { it: 'Ordinanza sindacale', loc: 'Mayor\'s ordinance: the act of the Comune di Lipari that decides how high you may climb' },
        { it: 'Quota 290 · quota 400', loc: 'On Stromboli: free climbing up to 290 m, with a guide up to 400 m', nota: 'ordinance no. 16/2025' },
        { it: 'Guida vulcanologica', loc: 'Volcano guide listed in the regional register, with a card and the current year\'s stamp' },
        { it: 'Livello di allerta', loc: 'Alert level: the status of the volcano set by the Civil Protection; if it rises, the limits come down' },
        { it: 'Fumarola', loc: 'Fumarole, an outlet of hot gas from the ground or the seabed: do not breathe it in close up' },
      ],
    },
    {
      gruppo: 'Health',
      frasi: [
        { it: 'Guardia medica', loc: 'Out-of-hours doctor for nights and public holidays, for non-serious cases' },
        { it: 'Pronto soccorso', loc: 'A&E: on the Aeolian Islands only at Lipari hospital' },
        { it: 'Elisoccorso', loc: 'The 118 helicopter for serious cases, to Sicily' },
        { it: 'Farmacia di turno', loc: 'The pharmacy open at night: the list is on the door of the others' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergencies, single number' },
    { it: '1530', loc: 'Coast Guard, emergencies at sea' },
    { it: '118', loc: 'Ambulance and air ambulance' },
    { it: '115', loc: 'Fire brigade' },
    { it: '113', loc: 'Police' },
    { it: 'VHF 16', loc: 'Distress call by radio from the boat' },
    { it: '+39 090 98851', loc: 'Ospedale di Lipari', nota: 'to be reconfirmed' },
    { it: '+39 0923 022022', loc: 'Liberty Lines' },
    { it: '+39 090 923 6307', loc: 'Caronte & Tourist, Milazzo' },
    { it: '+39 090 673782', loc: 'Giuntabus' },
    { it: '+39 090 988 0174', loc: 'Museo Archeologico Eoliano' },
  ],
  pagineSito: [
    { titolo: 'The trip on the website', path: '/viaggi/eolie-in-vela' },
    { titolo: 'Italy, country page', path: '/destinazioni/italia' },
    { titolo: 'Aeolian Islands', path: '/destinazioni/italia/eolie' },
    { titolo: 'Stromboli erupting, seen from the sea', path: '/esperienze/italia/stromboli-notte' },
    { titolo: 'The Aeolian Islands by sailing boat', path: '/esperienze/italia/eolie-in-vela' },
  ],
  consultate: 'Consulted between 1 and 2 Nov 2026. Ordinances, opening hours and prices change: before you leave, always check the official source.',
  nonVerificato: [
    'Ordinance in force for the Vulcano crater: in the INGV archive the latest dates from 2023',
    'Any ordinances on Stromboli after 5 May 2025 (a new path was opened in August 2026)',
    'Current opening hours and price of the Museo Archeologico Eoliano: the sources do not match',
    'Prices and timetables of the Giuntabus Catania-Milazzo bus and of regional trains',
    'Phone number of Lipari hospital from the ASP website; 2026 tourist out-of-hours medical posts on the individual islands',
    'Landing fee of the Comune di Lipari for 2026 (often already included in the ticket price)',
    'Access status of Pollara beach',
    'Phone numbers of the Milazzo Harbour Office (Capitaneria di porto) and the Lipari district maritime office: the Coast Guard website does not show them',
    'Cost of the boat, the skipper and the Stromboli guides: not noted during the trip',
    'Coordinates of the Scoglio della Canna (not found on OpenStreetMap)',
  ],
  fonti: [
    { id: 'ingv-ord-stromboli', titolo: 'INGV, archive of ordinances of the Comune di Lipari: Stromboli', url: 'https://cme.ingv.it/statodi-attivita-dei-vulcani-eoliani/archivio-documenti-protezione-civile/ordinanze-sindacali-comune-di-lipari/stromboli' },
    { id: 'stromboli-ord16', titolo: 'Comune di Lipari, ordinance no. 16 of 5 May 2025 (climbing Stromboli)', url: 'https://cme.ingv.it/statodi-attivita-dei-vulcani-eoliani/archivio-documenti-protezione-civile/ordinanze-sindacali-comune-di-lipari/stromboli/2648-2025-05-05-ordinanza-sindaco-lipari-n-16/file' },
    { id: 'ingv-ord-vulcano', titolo: 'INGV, archive of ordinances of the Comune di Lipari: Vulcano', url: 'https://cme.ingv.it/statodi-attivita-dei-vulcani-eoliani/archivio-documenti-protezione-civile/ordinanze-sindacali-comune-di-lipari/vulcano' },
    { id: 'vulcano-ord32', titolo: 'Comune di Lipari, ordinance no. 32 of 30 Jun 2023 (Vulcano, Acque Calde)', url: 'https://cme.ingv.it/statodi-attivita-dei-vulcani-eoliani/archivio-documenti-protezione-civile/ordinanze-sindacali-comune-di-lipari/vulcano/2194-2023-06-30-ordinanza-sindaco-lipari-n32/file' },
    { id: 'ingv-trek-vulcano', titolo: 'INGV, trekking on Vulcano (hikes regulated by ordinance)', url: 'https://www.ingv.it/images/news/news/TREKKING_vulcano.pdf' },
    { id: 'decreto-auto', titolo: 'Sicilian Region, D.P. no. 85/A1/S.G. of 17 Apr 2026, landing restrictions on the Aeolian Islands (published by Caronte & Tourist)', url: 'https://cdn.carontetourist.it/sites/default/files/2026-04/limitazioni-di-sbarco-isole-eolie-2026.pdf' },
    { id: 'll-biglietterie', titolo: 'Liberty Lines, ticket offices and notices', url: 'https://www.libertylines.it/informazioni-di-viaggio/biglietterie/' },
    { id: 'ct-biglietterie', titolo: 'Caronte & Tourist Isole Minori, harbours and ticket offices', url: 'https://www.carontetourist.it/it/isole-sicilia/informazioni-viaggio/porti-biglietterie' },
    { id: 'giuntabus', titolo: 'Giuntabus, lines and contacts', url: 'https://www.giuntabus.com/contatti/' },
    { id: 'trenitalia', titolo: 'Trenitalia, contacts', url: 'https://www.trenitalia.com/it/informazioni/contatti.html' },
    { id: 'mic-museo', titolo: 'Ministry of Culture, Museo archeologico regionale eoliano «Luigi Bernabò Brea»', url: 'https://cultura.gov.it/luogo/museo-archeologico-regionale-eoliano-luigi-bernabo-brea' },
    { id: 'nue-catania', titolo: 'LiveUniversity, single 112 control room in Catania for eastern Sicily (30 Sep 2019)', url: 'https://catania.liveuniversity.it/2019/09/30/sicilia-numero-unico-emergenze-centrale-catania/' },
    { id: 'nue-regione', titolo: 'Sicilian Region, D.R.S. no. 855 of 26 Jun 2026 (NUE 112 service, Palermo and Catania control rooms)', url: 'https://regione.sicilia.it/istituzioni/servizi-informativi/decreti-e-direttive/drs-n855-26062026' },
    { id: 'gc-1530', titolo: 'Coast Guard, 1530 emergency number', url: 'https://www.guardiacostiera.gov.it' },
    { id: 'qsalute-lipari', titolo: 'QSalute, Ospedale di Lipari (address and phone)', url: 'https://www.qsalute.it/ospedale-di-lipari/' },
    { id: 'asp-avviso-lipari', titolo: 'ASP Messina, public notice for Lipari hospital (A&E open 24 hours)', url: 'https://concorsipubblici.com/sites/default/files/contest/2023-05/2-avviso-pubblico-medicina-interna-lipari.pdf' },
    { id: 'asp-messina', titolo: 'ASP Messina', url: 'https://www.asp.messina.it' },
    { id: 'lasicilia-presidi', titolo: 'La Sicilia, bad weather on the Aeolian Islands and doctors at the out-of-hours medical posts (February 2026)', url: 'https://www.lasicilia.it/news/cronaca/3012904/maltempo-isola-le-eolie-collegamenti-fermi-scorte-in-esaurimento.html' },
    { id: 'zsc-fondali', titolo: 'Sicilian Region, SAC ITA030041 Fondali dell\'arcipelago delle Isole Eolie (October 2026)', url: 'https://www.regione.sicilia.it/index%2Ephp/system/files/2026-10/ita030041_-_fondali_dellarcipelago_delle_isole_eolie.pdf' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (car distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
    ...fontiItalia,
  ],
}
