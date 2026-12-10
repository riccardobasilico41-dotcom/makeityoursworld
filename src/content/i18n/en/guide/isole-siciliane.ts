import type { Guida } from '@/content/guide/types'
import { ambasciataItalia, fontiItalia, regoleItalia } from './italia-comune'

/**
 * English translation of src/content/guide/isole-siciliane.ts.
 *
 * PDF guide «The Sicilian islands in 12 days». The story comes from the trip
 * src/content/viaggi/38-isole-siciliane.md (with the data in
 * src/content/viaggi-dati/isole-siciliane.ts); opening hours, prices and contacts were
 * checked online on 2 Nov 2026 and point to the sources at the end (`fonti` field, by id).
 *
 * Road distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Sea and air legs: straight-line distance, duration given by the operators.
 * Coordinates: OpenStreetMap (Nominatim).
 *
 * Notes on the translation: the glossary keeps the Italian words seen at ports, at sea and on
 * the islands (`it`) with their meaning in English (`loc`). For readers from abroad the embassy
 * card, the last «Before you go» section and the last three sources come from ./italia-comune.
 * The Trapani airport stop is named «Birgi airport (Trapani)» so that the map entry «Trapani»
 * still points to the town.
 */

export const guidaIsoleSiciliane: Guida = {
  slug: 'isole-siciliane',
  tripSlug: 'isole-siciliane',
  paese: 'Italy',
  titolo: 'The Sicilian islands',
  sottotitolo: 'The Egadi Islands, Pantelleria and Lampedusa in twelve days: three archipelagos with no links between them, by hydrofoil, plane, bike and scooter.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I did this trip with friends, on our own: twelve days and eleven nights between the Egadi Islands, Pantelleria and Lampedusa, with hydrofoils, domestic flights, a bike and a scooter. They are three separate worlds, hundreds of kilometres apart, and Pantelleria and Lampedusa are not connected: in between there is a transit day you have to allow for.',
    'The story is on the website. Here are the things to have in your pocket: for each day the transport and times, the addresses, prices and contacts of the places you book, the coordinates to open on your phone, the useful numbers and the work to do before you leave.',
    'I double-checked prices, opening hours and rules at the start of November 2026 on the official sources, listed at the end. On these islands the wind decides: sailings and flights get cancelled, and the rules of the Spiaggia dei Conigli change every season.',
  ],
  cosaInPiu: [
    'A page for each day with transport, times, addresses, prices, GPS coordinates and a QR code that opens the spot in Google Maps',
    'Prices and booking rules of the Grotta del Genovese on Levanzo',
    'The rules of the Lampedusa reserve for the Spiaggia dei Conigli: time slots, places, what you cannot bring',
    'Liberty Lines ticket offices and numbers for the Egadi and Pelagie Islands, Siremar ferries for Pantelleria and Lampedusa',
    'Emergency numbers, hospitals and health centres on the islands',
    'Budget sheet, packing list and a glossary of signs and sea words',
    'Route map to print',
  ],
  tappe: [
    { nome: 'Birgi airport (Trapani)', gps: [37.91301, 12.49262], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Trapani', gps: [38.0137, 12.51157], giorno: 'Day 1 · Day 4', etichetta: 'destra' },
    { nome: 'Favignana', gps: [37.9314, 12.32743], giorno: 'Days 1-4', etichetta: 'sotto' },
    { nome: 'Levanzo', gps: [38.00264, 12.33183], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Marettimo', gps: [37.96912, 12.05874], giorno: 'Day 4', etichetta: 'sinistra' },
    { nome: 'Pantelleria', gps: [36.83146, 11.94504], giorno: 'Days 5-9', etichetta: 'sinistra' },
    { nome: 'Palermo airport', gps: [38.17652, 13.09164], giorno: 'Day 9', etichetta: 'destra' },
    { nome: 'Lampedusa', gps: [35.51113, 12.59629], giorno: 'Days 9-12', etichetta: 'destra' },
    { nome: 'Linosa', gps: [35.86516, 12.86753], giorno: 'Day 11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Trapani and landing on Favignana',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'We landed at Trapani-Birgi and took the hydrofoil to Favignana, about twenty minutes. The island is shaped like a butterfly, with the town on the isthmus and Monte Santa Caterina above it. It is made of calcarenite, which here they call tufo, and for centuries it was an open-air quarry: the former quarries, dug vertically, have become sunken gardens sheltered from the wind. The first evening in town, with tuna.',
      tratte: [
        { da: 'Trapani-Birgi airport', a: 'Trapani, hydrofoil pier', km: 17, minuti: 34 },
        { da: 'Trapani', a: 'Favignana', km: 19, minuti: 20, mezzo: 'hydrofoil' },
      ],
      luoghi: [
        {
          nome: 'Liberty Lines hydrofoil ticket office, Trapani',
          indirizzo: 'Hydrofoil boarding pier, Via Ammiraglio Staiti 23, Trapani',
          telefono: '+39 0923 022 022 (customer care, every day 08:00-20:00)',
          web: 'libertylines.it',
          gps: [38.0137, 12.51157],
          nota: 'In summer seats sell out: buy online a few days before, especially for Levanzo and Marettimo.',
          fonti: ['ll-biglietterie', 'll-carta', 'osm'],
        },
        {
          nome: 'Trapani-Birgi airport (TPS)',
          indirizzo: 'Strada Trapani-Marsala, Misiliscemi (TP)',
          gps: [37.91301, 12.49262],
          nota: 'Alternatively you can land in Palermo: from Falcone e Borsellino airport to the Trapani pier it is 91 km, about an hour and a half.',
          fonti: ['osm', 'osrm'],
        },
        {
          nome: 'Favignana, town and port',
          gps: [37.9314, 12.32743],
          nota: 'Liberty Lines ticket office on the San Leonardo pier, same number as Trapani. The bike rentals are around the port.',
          fonti: ['ll-biglietterie', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Favignana, in town, to be within walking distance of the port and the bike rentals. The name of the accommodation is not in my notes.',
      nota: 'The Egadi Islands are the largest marine protected area in Europe: fishing, anchoring and sailing have different zones and rules.',
    },
    {
      numero: 2,
      titolo: 'Favignana by bike',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'We went round by bike, like everyone. On the eastern wing Cala Rossa, with its cut white rock and turquoise water, then Bue Marino, a former quarry that runs down into the water, Cala Azzurra and Lido Burrone, the only sandy ones. The western wing is higher and emptier: Cala Rotonda, Cala Grande, the Faraglione. In town we visited the former Stabilimento Florio, the 19th-century tuna fishery that tells the story of the mattanza.',
      tratte: [],
      senzaStrada: 'A day by bike on the island: the distances are all under six kilometres and the eastern wing is flat.',
      luoghi: [
        {
          nome: 'Cala Rossa',
          indirizzo: 'Discesa Bue Marino, Favignana',
          gps: [37.92131, 12.36217],
          nota: 'You go down over cut rock, often with a small jump into the water: you need rubber shoes.',
          fonti: ['osm'],
        },
        {
          nome: 'Former Stabilimento Florio delle tonnare di Favignana e Formica',
          indirizzo: 'Via Roma 29, Favignana',
          gps: [37.93035, 12.32268],
          nota: '2026 opening hours and prices are not published on an official page: press sources give summer openings in the morning and evening and a ticket between €6 and €8. Ask in town or at the tourist office.',
          fonti: ['fai-florio', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Favignana, as the night before.',
      nota: 'Almost none of Favignana\'s coves are sandy. Anyone looking for a classic beach will be disappointed.',
    },
    {
      numero: 3,
      titolo: 'Levanzo and the Grotta del Genovese',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'A short crossing and we reached Levanzo, a single village of white houses and the rest rock and scrub. You come here for the Grotta del Genovese, with Upper Palaeolithic engravings of animals and black Neolithic paintings on the same wall. We got there with the guided transfer we had booked. The rest of the island on foot, as far as Cala Minnola with its pine wood.',
      tratte: [{ da: 'Favignana', a: 'Levanzo', km: 8, minuti: 10, mezzo: 'hydrofoil', nelMioViaggio: 'short crossing' }],
      luoghi: [
        {
          nome: 'Grotta del Genovese',
          indirizzo: 'Office at Via Calvario 27, Levanzo; the cave is 4 km from the village',
          orari: 'Visits in the morning only, by booking',
          biglietto: 'Guided tour with transport by boat or off-road vehicle: €44 adults, €37 ages 6-11. Entry and guide only (you walk there, about an hour): €22 and €17. Free up to age 5',
          telefono: '+39 331 1330259 · +39 339 7418800 · info@grottadelgenovese.it',
          web: 'grottadelgenovese.it',
          gps: [38.00188, 12.32189],
          nota: 'Booking is compulsory at least 48 hours in advance. The staff choose the transport (boat or off-road vehicle) depending on the sea. Book the hydrofoil too: in summer, last-minute seats are rare.',
          fonti: ['genovese-prezzi', 'osm'],
        },
        {
          nome: 'Liberty Lines ticket office, Levanzo',
          indirizzo: 'Levanzo port',
          telefono: '+39 0923 022 022 · +39 348 8042681',
          fonti: ['ll-biglietterie'],
        },
      ],
      mangiare: [],
      dormire: 'Favignana. Levanzo has very few places to stay, almost all of them small.',
      costiNoti: ['Grotta del Genovese, visit with transport: €44'],
    },
    {
      numero: 4,
      titolo: 'Marettimo',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'The furthest and highest of the Egadi Islands, with no cars: the village, the port and the footpaths. The trails climb to Pizzo Falcone, 686 metres, and pass the Case Romane, with a small Byzantine church. From the sea we did the tour of the caves, the Cammello, the Presepe and the Perciata. In the evening we went back to Trapani.',
      tratte: [
        { da: 'Favignana', a: 'Marettimo', km: 24, minuti: 40, mezzo: 'hydrofoil' },
        { da: 'Marettimo', a: 'Trapani', km: 40, minuti: 60, mezzo: 'hydrofoil', nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        {
          nome: 'Marettimo, village and port',
          gps: [37.96912, 12.05874],
          nota: 'Very few beds and almost no services in the evening. The cave tour is done on the fishermen\'s boats in the port: prices and names not recorded.',
          fonti: ['osm'],
        },
        {
          nome: 'Trail to Pizzo Falcone and the Case Romane',
          nota: 'It starts from the village. Water and a hat: on the ridge there is no shade and no fountain. Trail map not checked against an official source.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Trapani, for the next day\'s flight or ferry.',
      nota: 'The journey time of the hydrofoils to Marettimo changes with the intermediate stops: check the timetable of your sailing on libertylines.it.',
    },
    {
      numero: 5,
      titolo: 'Transfer to Pantelleria and a first tour',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'To Pantelleria there is the flight or the ferry; on arrival we picked up the vehicle we had booked. The island is black, a volcano with dry-stone walls of lava rock and no sandy beaches. The first tour helped us get our bearings: the coast at Scauri, the Balata dei Turchi high above the sea on the south side, and the Arco dell\'Elefante, the trunk-shaped rock that is the symbol of the island.',
      tratte: [
        { da: 'Trapani', a: 'Pantelleria', km: 131, minuti: 40, mezzo: 'flight', nelMioViaggio: 'alternatively Siremar ferry, 5:30-7:30' },
        { da: 'Pantelleria airport', a: 'Scauri', km: 7, minuti: 13 },
        { da: 'Scauri', a: 'Balata dei Turchi', km: 13, minuti: 22 },
        { da: 'Balata dei Turchi', a: 'Arco dell\'Elefante', km: 10, minuti: 20 },
      ],
      luoghi: [
        {
          nome: 'Pantelleria airport (PNL)',
          indirizzo: 'Via Zinedi, Pantelleria',
          gps: [36.814, 11.96242],
          nota: 'Flights from Palermo, Trapani and Catania under the public service scheme (continuità territoriale), plus seasonal ones from the mainland. The ferry from Trapani is often cancelled in rough seas.',
          fonti: ['osm'],
        },
        {
          nome: 'Balata dei Turchi',
          gps: [36.73438, 12.02349],
          nota: 'Dirt road on the last stretch: take it slowly on a scooter.',
          fonti: ['osm'],
        },
        {
          nome: 'Arco dell\'Elefante',
          indirizzo: 'Contrada Khamma, east coast',
          gps: [36.79299, 12.05368],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'In a dammuso, the Pantelleria house with lava-stone walls and a domed roof that collects rainwater. The most convenient areas are the south-east side and Scauri.',
      nota: 'Cars and scooters must be booked before you leave: in season there are few vehicles available.',
    },
    {
      numero: 6,
      titolo: 'Specchio di Venere, Benikulà and Montagna Grande',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'The hot springs day. Lake Specchio di Venere lies in a caldera, with warm water where the springs rise and white mud on the shores. Then the natural sauna of Benikulà, a cave on the side of the mountain where steam comes out of the rock: it is free and you stay in for a few minutes. In the afternoon we went up Montagna Grande, 836 metres, with the favare along the road and Tunisia on the horizon on clear days.',
      tratte: [
        { da: 'Pantelleria airport', a: 'Lake Specchio di Venere', km: 6, minuti: 12 },
        { da: 'Specchio di Venere', a: 'Benikulà (Sibà)', km: 10, minuti: 19 },
        { da: 'Benikulà', a: 'East coast (Arco dell\'Elefante), passing below Montagna Grande', km: 18, minuti: 28 },
      ],
      luoghi: [
        {
          nome: 'Lake Specchio di Venere',
          indirizzo: 'Contrada Bugeber, Pantelleria',
          gps: [36.81597, 11.98673],
          nota: 'The lake is inside the Parco nazionale Isola di Pantelleria: respect the bans posted on the shores.',
          fonti: ['osm'],
        },
        {
          nome: 'Benikulà natural sauna (Bagno asciutto)',
          indirizzo: 'Via Grotta di Benikulà, Sibà',
          biglietto: 'Free',
          gps: [36.78143, 11.97953],
          nota: 'Short path from the car park. Anyone with blood pressure or heart problems should be careful with the heat.',
          fonti: ['osm'],
        },
        {
          nome: 'Montagna Grande',
          gps: [36.78066, 12.00498],
          nota: 'The highest point of the island, 836 m, with the pine wood.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'The dammuso.',
    },
    {
      numero: 7,
      titolo: 'Vineyards, capers and Passito',
      paginaSito: '/esperienze/italia/passito-pantelleria',
      racconto:
        'The day that explains the island. The Pantelleria head-trained bush vine (vite ad alberello) is kept very low inside a hollow dug into the ground, so the wind passes over it: since 2014 it has been UNESCO intangible heritage. Next to the vines are the Pantelleria gardens, circular lava-stone walls around a single citrus tree. The grape is Zibibbo, dried in the sun for Passito: we visited a winery by appointment. Late afternoon at Gadir, with the hot pools by the sea.',
      tratte: [{ da: 'Specchio di Venere', a: 'Gadir', km: 6, minuti: 10 }],
      luoghi: [
        {
          nome: 'Passito wineries',
          nota: 'Visits by appointment only: write or phone one or two weeks before. The name of the winery is not in my notes.',
          fonti: ['unesco-alberello'],
        },
        {
          nome: 'Gadir, hot pools',
          indirizzo: 'Contrada Gadir, north-east coast',
          gps: [36.8123, 12.02536],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'The dammuso.',
      nota: 'Cala Levante and Cala Tramontana take turns: here you choose the cove according to the day\'s wind.',
    },
    {
      numero: 8,
      titolo: 'Pantelleria from the sea',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'The boat trip round the island is the only way to see the coast that cannot be reached by land: the caves, the lava flows running into the water, the underwater hot springs where the sea suddenly turns warm, and the cliffs in the south. We ended the last evening with ravioli amari and Passito.',
      tratte: [],
      senzaStrada: 'A day on a boat from Pantelleria port; alternatively the inland trails or Cala Cinque Denti on the north-east side.',
      luoghi: [
        {
          nome: 'Pantelleria port',
          gps: [36.83146, 11.94504],
          nota: 'The boats for the island tour leave from here. The name of the operator is not in my notes: in strong wind trips are cancelled.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'The dammuso, last night.',
    },
    {
      numero: 9,
      titolo: 'Transit day to Lampedusa',
      paginaSito: '/viaggi/isole-siciliane',
      racconto:
        'This is the honest day of the itinerary: Pantelleria and Lampedusa are not connected, so you go back to Sicily and set off again. A flight to Palermo or Catania and a connection to Lampedusa, or a stopover night in Sicily. A cancellation due to wind on Pantelleria makes you miss the connection: do not buy non-changeable tickets a few hours apart.',
      tratte: [
        { da: 'Pantelleria', a: 'Palermo', km: 181, minuti: 55, mezzo: 'flight' },
        { da: 'Palermo', a: 'Lampedusa', km: 300, minuti: 60, mezzo: 'flight' },
      ],
      luoghi: [
        {
          nome: 'Palermo Falcone e Borsellino airport (PMO)',
          gps: [38.17652, 13.09164],
          nota: 'With a long layover, Monreale is about twenty minutes away in the direction of the city.',
          fonti: ['osm'],
        },
        {
          nome: 'Lampedusa airport (LMP)',
          indirizzo: 'Piazza Castello, Lampedusa',
          gps: [35.49854, 12.62235],
          nota: 'Next to the town. Alternatively there is the Siremar ship from Porto Empedocle, between 8 and 10 hours depending on the sailing.',
          fonti: ['osm', 'ct-isole'],
        },
      ],
      mangiare: [],
      dormire: 'Lampedusa, in town or along the road to the coves: outside town you need a scooter or a car.',
      nota: 'Flight durations: approximate flying times, without waiting. Actual timetables change with the season.',
    },
    {
      numero: 10,
      titolo: 'Lampedusa and the Spiaggia dei Conigli',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'Lampedusa sits on the African continental shelf: limestone and white like Tunisia, which faces it. We went to the Spiaggia dei Conigli, the bay with the islet joined to it by very shallow water, inside a reserve with entry in time slots. Late in the afternoon the Porta d\'Europa, the 2008 monument to those who died crossing this sea: five minutes looking south.',
      tratte: [
        { da: 'Lampedusa, airport and town', a: 'Spiaggia dei Conigli', km: 9, minuti: 26 },
        { da: 'Spiaggia dei Conigli', a: 'Porta d\'Europa', km: 9, minuti: 24 },
      ],
      luoghi: [
        {
          nome: 'Spiaggia dei Conigli (Riserva naturale orientata Isola di Lampedusa)',
          orari: '2025 season: from 9 Jun to 12 Oct, two slots 08:30-13:30 and 14:30-19:30. At the end of the slot you leave the reserve',
          biglietto: 'Free, compulsory booking on prenotazionespiaggiaconigli.it: 550 people per slot, 415 of them online; another 100 places per slot on a list at the entrance',
          telefono: 'Reserve office 0922 971611 · lampedusa@legambienteriserve.it',
          web: 'legambienteriserve.it',
          gps: [35.51308, 12.55754],
          nota: 'Maximum 2 people and one slot per booking, one booking a week. Arrive by 09:30 (or 15:30) or you lose your place. 800 m path over rock: no flip-flops. Chairs, sunloungers, sunshades and inflatables, dogs, smoking and drones are banned. There are no lifeguards, toilets or water. These are the 2025 rules: the 2026 ones come out in spring.',
          fonti: ['conigli', 'osm'],
        },
        {
          nome: 'Porta d\'Europa',
          indirizzo: 'Via Cala Francese, Lampedusa',
          gps: [35.49343, 12.60555],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lampedusa.',
      nota: 'The loggerhead turtle (Caretta caretta) nests here: fenced areas and signs must be respected even outside the reserve\'s opening hours.',
    },
    {
      numero: 11,
      titolo: 'By boat round the island, or Linosa',
      paginaSito: '/destinazioni/italia/isole-siciliane',
      racconto:
        'Two options. The boat trip round Lampedusa, with the caves of the south coast and the Tabaccara, where the water is so clear that the boats seem to float in mid-air: you cannot land there and anchoring is regulated. Or Linosa, an hour to the north: a black volcanic island, with houses painted in bold colours, three cones to climb on foot and the Pozzolana di Ponente, also a nesting site.',
      tratte: [{ da: 'Lampedusa', a: 'Linosa', km: 46, minuti: 60, mezzo: 'hydrofoil', nelMioViaggio: 'about an hour' }],
      luoghi: [
        {
          nome: 'Tabaccara',
          gps: [35.5093, 12.57302],
          nota: 'It can only be seen from a boat. The boats for the tour leave from the port: operator not recorded.',
          fonti: ['osm'],
        },
        {
          nome: 'Linosa',
          gps: [35.86516, 12.86753],
          nota: 'Liberty Lines hydrofoils from Lampedusa: timetables on libertylines.it, in rough seas sailings are cancelled.',
          fonti: ['ll-biglietterie', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lampedusa.',
    },
    {
      numero: 12,
      titolo: 'Departure',
      paginaSito: '/viaggi/isole-siciliane',
      racconto: 'The last morning, then the flight. With time to spare, because here the wind has the last word.',
      tratte: [{ da: 'Lampedusa, town', a: 'Lampedusa airport', km: 1, minuti: 3 }],
      luoghi: [
        {
          nome: 'Lampedusa airport (LMP)',
          gps: [35.49854, 12.62235],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Birgi airport', 'Trapani', 'Favignana', 'Levanzo', 'Favignana', 'Marettimo', 'Trapani', 'Pantelleria', 'Palermo', 'Lampedusa', 'Linosa', 'Lampedusa'],
    legenda: 'Line: the order of the stops, almost all by sea or by plane. The coastlines are not drawn.',
    notaTempi: 'By road, OSRM times without traffic. Hydrofoils, ferries and flights: straight-line distance and approximate duration from the operators, which changes with the stops and the season.',
    notaTempiFonti: ['osrm', 'll-carta'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Bookings to make at home',
      righe: [
        { voce: 'Egadi hydrofoils', valore: 'Liberty Lines, online or at the ticket office. In summer seats for Levanzo and Marettimo sell out: buy a few days before.', fonti: ['ll-biglietterie'] },
        { voce: 'Grotta del Genovese', valore: 'Compulsory, at least 48 hours before, on grottadelgenovese.it or on +39 339 7418800. Payment from home by PayPal, card or bank transfer.', fonti: ['genovese-prezzi'] },
        { voce: 'Vehicle on Pantelleria', valore: 'Car or scooter to book well in advance: there are few vehicles and they run out.' },
        { voce: 'Pantelleria and Lampedusa flights', valore: 'Public service routes (continuità territoriale) from Palermo, Trapani and Catania. Between the flight from Pantelleria and the one to Lampedusa leave hours to spare, or a night in Sicily.' },
        { voce: 'Spiaggia dei Conigli', valore: 'Free booking on prenotazionespiaggiaconigli.it, which opens in stages from late May and from early July.', fonti: ['conigli'] },
        { voce: 'Passito wineries', valore: 'By appointment only.' },
      ],
    },
    {
      titolo: 'Sea, wind and ferries',
      righe: [
        { voce: 'The wind decides', valore: 'Scirocco and maestrale cancel sailings and close the exposed coves. Do not book a return flight on the same day as the last ferry.' },
        { voce: 'Siremar ferries', valore: 'Trapani-Pantelleria and Porto Empedocle-Lampedusa are part of Caronte & Tourist Isole Minori. Crossings take between 5:30 and 7:30 to Pantelleria, between 8 and 10 hours to Lampedusa depending on the sailing.', fonti: ['ct-isole'] },
        { voce: 'Egadi marine protected area', valore: 'Zones with different levels of protection for fishing, anchoring and sailing: rules on ampisoleegadi.it.', fonti: ['amp-egadi'] },
        { voce: 'Strikes', valore: 'The calendar is on scioperi.mit.gov.it.', fonti: ['scioperi'] },
      ],
    },
    {
      titolo: 'On the islands',
      righe: [
        { voce: 'Favignana', valore: 'By bike: it is small and the east wing is flat.' },
        { voce: 'Pantelleria', valore: 'Car or scooter: about 83 km², mountainous, with real distances.' },
        { voce: 'Lampedusa', valore: 'Scooter or car: the beaches are at the far ends.' },
        { voce: 'Fresh water', valore: 'On Pantelleria, Lampedusa and the smaller Egadi Islands it comes from desalination plants and cisterns: use it sparingly.' },
        { voce: 'When to go', valore: 'Late May, June and September. July and August are crowded, expensive and windy. In winter almost everything closes.' },
        { voce: 'Tourist tax', valore: 'Many municipalities charge it: you pay it at your accommodation.' },
      ],
    },
    regoleItalia,
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies, single number', valore: '112. It routes calls to police, Carabinieri, fire brigade and ambulance. In Sicily the service is listed as active.', fonti: ['nue', 'nue-servizio'] },
      { voce: 'Ambulance · Police · Fire brigade', valore: '118 · 113 · 115', fonti: ['nue-servizio'] },
      { voce: 'Emergencies at sea, Coast Guard', valore: '1530', fonti: ['gc'] },
      { voce: 'If you cannot speak', valore: 'Where Are U app: sends your position to the emergency centre and lets you write', fonti: ['nue'] },
      { voce: 'Lampedusa reserve, office', valore: '0922 971611', fonti: ['conigli'] },
    ],
    ambasciata: ambasciataItalia,
    ospedali: [
      { nome: 'Ospedale Sant\'Antonio Abate (ASP Trapani)', cosa: 'Trapani, A&E (emergency department), the reference hospital for the Egadi Islands', gps: [38.02796, 12.54987], web: 'asptrapani.it', stato: 'ufficiale', avviso: 'Phone number not checked against an official source.', fonti: ['asp-tp', 'osm'] },
      { nome: 'Ospedale Bernardo Nagar (ASP Trapani)', cosa: 'Pantelleria, A&E', indirizzo: 'Piazzale Nicolò Almanza 21, Pantelleria', telefono: '0923 910111', stato: 'ufficiale', avviso: 'Number from a healthcare directory, not from the ASP website: double-check it.', fonti: ['nagar'] },
      { nome: 'Poliambulatorio di Lampedusa (ASP Palermo)', cosa: 'Lampedusa: there is no hospital on the island, serious cases are taken by air ambulance', web: 'asppalermo.org', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 118.', fonti: ['asp-pa'] },
      { nome: 'Favignana, Levanzo, Marettimo', cosa: 'There are no hospitals on the Egadi Islands: in an emergency call 118, which arranges the transfer to Trapani', stato: 'ufficiale', avviso: 'Addresses and opening hours of the out-of-hours doctor (guardia medica) on the islands not checked.', fonti: ['asp-tp'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Sea and air',
      voci: [
        { nome: 'Liberty Lines', cosa: 'Hydrofoils Trapani-Egadi and Lampedusa-Linosa', indirizzo: 'Hydrofoil pier, Via Ammiraglio Staiti 23, Trapani', telefono: '+39 0923 022 022 (08:00-20:00)', web: 'libertylines.it · relazioniclientela@libertylines.it', stato: 'ufficiale', fonti: ['ll-biglietterie', 'll-carta'] },
        { nome: 'Siremar (Caronte & Tourist Isole Minori)', cosa: 'Ferries Trapani-Pantelleria and Porto Empedocle-Lampedusa', web: 'carontetourist.it', stato: 'ufficiale', avviso: 'Call centre not checked.', fonti: ['ct-isole'] },
        { nome: 'Trapani-Birgi airport', cosa: 'Flights to Pantelleria and from the mainland', web: 'airgest.it', stato: 'ufficiale', avviso: 'Website not opened during the check.', fonti: ['osm'] },
        { nome: 'Palermo airport', cosa: 'Connections to Pantelleria and Lampedusa', web: 'aeroportodipalermo.it', stato: 'ufficiale', avviso: 'Website not opened during the check.', fonti: ['osm'] },
      ],
    },
    {
      gruppo: 'Sites and protected areas',
      voci: [
        { nome: 'Grotta del Genovese', cosa: 'Guided tours by booking', indirizzo: 'Via Calvario 27, Levanzo', telefono: '+39 331 1330259 · +39 339 7418800', web: 'grottadelgenovese.it', stato: 'ufficiale', fonti: ['genovese-prezzi'] },
        { nome: 'Riserva naturale orientata Isola di Lampedusa (Legambiente)', cosa: 'Spiaggia dei Conigli, rules and bookings', indirizzo: 'Via Vittorio Emanuele 25, Lampedusa', telefono: '0922 971611 · lampedusa@legambienteriserve.it', web: 'prenotazionespiaggiaconigli.it', stato: 'ufficiale', fonti: ['conigli'] },
        { nome: 'Area marina protetta Isole Egadi', cosa: 'Rules for swimmers, boats and diving', indirizzo: 'Piazza Europa 3, Favignana', telefono: '0923 921659 · info@ampisoleegadi.it', web: 'ampisoleegadi.it', stato: 'ufficiale', avviso: 'Contact details from 2020-2021 documents: double-check them.', fonti: ['amp-egadi'] },
        { nome: 'Ex Stabilimento Florio', cosa: 'Tuna fishery museum', indirizzo: 'Via Roma 29, Favignana', stato: 'ufficiale', avviso: 'Opening hours, prices and phone number not checked.', fonti: ['fai-florio'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight from mainland Italy to Trapani or Palermo' },
      { voce: 'Egadi hydrofoils (4-5 legs)' },
      { voce: 'Bike rental on Favignana' },
      { voce: 'Grotta del Genovese with transport', costo: '€44', nota: 'entry only €22' },
      { voce: 'Cave tour at Marettimo' },
      { voce: 'Flight or ferry Trapani-Pantelleria' },
      { voce: 'Car or scooter on Pantelleria (4 days)', nota: 'book early' },
      { voce: 'Winery visit with tasting' },
      { voce: 'Boat trip round Pantelleria' },
      { voce: 'Flights Pantelleria-Palermo-Lampedusa' },
      { voce: 'Scooter on Lampedusa' },
      { voce: 'Spiaggia dei Conigli', costo: '€0', nota: 'free booking' },
      { voce: 'Boat trip or hydrofoil to Linosa' },
      { voce: 'Return flight from Lampedusa' },
      { voce: 'Accommodation (11 nights)', nota: 'in August prices rise steeply' },
      { voce: 'Tourist tax' },
      { voce: 'Dinners and shopping: tuna, capers, Passito' },
    ],
    nota: 'The figures are the official prices for one adult, checked in November 2026. The empty rows are for you to fill in: my notes have neither the dates nor the costs of transport and accommodation.',
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Identity card', 'Driving licence for the scooter or car', 'Health card (tessera sanitaria, for Italian citizens)', 'Confirmations for hydrofoils, flights, Grotta del Genovese and Spiaggia dei Conigli', 'Cash for boats and small shops', 'This guide, printed'],
    },
    {
      gruppo: 'Sea',
      voci: ['Rubber shoes: almost no cove is sandy', 'Mask and snorkel', 'Small beach umbrella and towel (no sunloungers at the Spiaggia dei Conigli)', 'Spare swimsuit', 'Sun cream'],
    },
    {
      gruppo: 'Land and wind',
      voci: ['Closed shoes for the trails on Marettimo and Montagna Grande', 'Light windproof jacket', 'Hat and water bottle', 'Power bank', 'Offline maps downloaded'],
    },
    {
      gruppo: 'Health',
      voci: ['Personal medicines and prescriptions: there are few pharmacies on the islands', 'Seasickness tablets', 'Plasters', 'After-sun'],
    },
  ],
  lingua: {
    nome: 'Italian words and signs to recognise',
    pronuncia: 'These are the Italian words you meet on this trip: at the port, at sea and on the islands. Each one comes with its meaning.',
  },
  frasario: [
    {
      gruppo: 'Ports and sea',
      frasi: [
        { it: 'Aliscafo · traghetto', loc: 'Hydrofoil, fast, foot passengers only · ferry, slow, with cars and motorbikes' },
        { it: 'Corsa soppressa per avverse condizioni meteomarine', loc: 'The sailing is cancelled because of the sea: ask at the ticket office how your ticket will be rebooked' },
        { it: 'Continuità territoriale', loc: 'Flights and ferries to the smaller islands with regulated fares' },
        { it: 'Scirocco · Maestrale', loc: 'South-east wind · north-west wind: it decides which cove is sheltered' },
        { it: 'Zona A · B · C', loc: 'The zones of the marine protected area, from the most restricted to the most open' },
      ],
    },
    {
      gruppo: 'On the islands',
      frasi: [
        { it: 'Dammuso', loc: 'The Pantelleria house with lava-stone walls and a domed roof' },
        { it: 'Favara', loc: 'Fumarole: the steam that comes out of the ground on Pantelleria' },
        { it: 'Giardino pantesco', loc: 'Circular stone wall around a single citrus tree' },
        { it: 'Tufo', loc: 'On Favignana, the calcarenite of the quarries' },
        { it: 'Mattanza', loc: 'Tuna fishing with fixed nets divided into chambers, no longer practised' },
      ],
    },
    {
      gruppo: 'Health',
      frasi: [
        { it: 'Guardia medica', loc: 'Out-of-hours doctor for nights and public holidays, for non-serious problems' },
        { it: 'Guardia medica turistica', loc: 'Summer clinic for non-residents' },
        { it: 'Elisoccorso', loc: 'Air ambulance transfer by helicopter to the hospitals in Sicily' },
        { it: 'Farmacia di turno', loc: 'The pharmacy open at night or on public holidays: the list is on the door' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergencies, single number' },
    { it: '118', loc: 'Ambulance' },
    { it: '113', loc: 'Police' },
    { it: '115', loc: 'Fire brigade' },
    { it: '1530', loc: 'Emergencies at sea, Coast Guard' },
    { it: '+39 0923 022 022', loc: 'Liberty Lines, customer care' },
    { it: '+39 339 7418800', loc: 'Grotta del Genovese' },
    { it: '0922 971611', loc: 'Lampedusa reserve' },
    { it: '0923 921659', loc: 'Egadi marine protected area' },
    { it: '0923 910111', loc: 'Pantelleria hospital' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/isole-siciliane' },
    { titolo: 'Italy, country page', path: '/destinazioni/italia' },
    { titolo: 'The Sicilian islands', path: '/destinazioni/italia/isole-siciliane' },
    { titolo: 'Passito di Pantelleria', path: '/esperienze/italia/passito-pantelleria' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Prices and opening hours change: before paying, always check the official source.',
  nonVerificato: [
    '2026 opening hours, prices and phone number of the former Stabilimento Florio on Favignana',
    '2026 rules of the Spiaggia dei Conigli: those in this guide are from the 2025 season',
    'Siremar call centre and ferry timetables for Pantelleria and Lampedusa',
    'Phone numbers of the Trapani hospital, the Lampedusa health centre and the medical posts on the Egadi Islands',
    'Boat trip operators on Marettimo, Pantelleria and Lampedusa',
    'Exact hydrofoil journey times to Levanzo, Marettimo and Linosa: they depend on the stops',
    'Names of accommodation, rentals and wineries: not in my notes',
  ],
  fonti: [
    { id: 'nue', titolo: 'Italian Ministry of the Interior, 112 single European emergency number', url: 'https://www.112.gov.it/' },
    { id: 'nue-servizio', titolo: '112.gov.it, the service', url: 'https://www.112.gov.it/il-servizio' },
    { id: 'gc', titolo: 'Italian Coast Guard, 1530 emergencies at sea', url: 'https://www.guardiacostiera.gov.it/' },
    { id: 'cie', titolo: 'Italian Ministry of the Interior, electronic identity card (CIE, for Italian citizens)', url: 'https://www.cartaidentita.interno.gov.it/' },
    { id: 'll-biglietterie', titolo: 'Liberty Lines, ticket offices', url: 'https://www.libertylines.it/informazioni-di-viaggio/biglietterie/' },
    { id: 'll-carta', titolo: 'Liberty Lines, service charter (rev. 10 of 3 Mar 2026)', url: 'https://www.libertylines.it/wp-content/uploads/2026/03/Carta-dei-Servizi-em-02-rev-10-del-03.03.26-ITA.pdf' },
    { id: 'ct-isole', titolo: 'Caronte & Tourist Isole Minori (Siremar), service charter', url: 'https://static.carontetourist.it/sites/default/files/page/attachments/ct-isole-minori-carta-dei-servizi-rev-5.pdf' },
    { id: 'genovese-prezzi', titolo: 'Grotta del Genovese, prices and bookings', url: 'https://grottadelgenovese.it/eng/prezzi.asp' },
    { id: 'fai-florio', titolo: 'FAI, former Stabilimento Florio delle tonnare di Favignana e Formica', url: 'https://fondoambiente.it/luoghi/ex-stabilimento-florio' },
    { id: 'conigli', titolo: 'Legambiente, visiting the Lampedusa reserve (2025 season)', url: 'https://www.legambienteriserve.it/island-of-lampedusa/visiting-lampedusa-reserve/' },
    { id: 'amp-egadi', titolo: 'Area marina protetta Isole Egadi (Egadi Islands marine protected area)', url: 'https://www.ampisoleegadi.it/' },
    { id: 'unesco-alberello', titolo: 'UNESCO, traditional agricultural practice of cultivating the vite ad alberello of Pantelleria (2014)', url: 'https://ich.unesco.org/en/RL/traditional-agricultural-practice-of-cultivating-the-vite-ad-alberello-head-trained-bush-vines-of-the-community-of-pantelleria-00720' },
    { id: 'asp-tp', titolo: 'ASP Trapani (local health authority)', url: 'https://www.asptrapani.it/' },
    { id: 'nagar', titolo: 'QSalute, Pantelleria hospital (directory)', url: 'https://www.qsalute.it/ospedale-di-pantelleria/' },
    { id: 'asp-pa', titolo: 'ASP Palermo, health centres', url: 'https://www.asppalermo.org/' },
    { id: 'scioperi', titolo: 'Italian Ministry of Infrastructure, strike calendar', url: 'https://scioperi.mit.gov.it/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
    ...fontiItalia,
  ],
}
