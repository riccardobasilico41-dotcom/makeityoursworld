import type { Guida } from '@/content/guide/types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  guidaMessicoBeachLife,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * English translation of src/content/guide/messico-island-hopping.ts.
 *
 * PDF guide «Mexico island hopping». The story comes from
 * src/content/viaggi/101-messico-island-hopping.md and the data in
 * src/content/viaggi-dati/messico-island-hopping.ts: a route combining several
 * of Rick's real trips. The first person stays only where the markdown has it
 * (Holbox, Naj Casa Holbox, Tulum, Caleta Tankah, the cenote near Dos Ojos,
 * El Paraíso, Chichén Itzá, Ik Kil, Valladolid, the Cancún restaurants, his
 * opinions on Isla Contoy and Cozumel); the rest is impersonal.
 *
 * Practical information checked on 22 Dec 2026 (see the markdown's «Nota su
 * questa bozza»): ferries to Holbox and Cozumel, Isla Contoy, Tulum, Visitax.
 * Entry, health, safety, embassy, exchange rate and basic phrasebook come from
 * the English «Mexico Beach Life» guide, unchanged; so do coordinates
 * (OpenStreetMap), the Holbox ferry contacts, hospitals and some sources.
 * Coordinates of Isla Contoy and San Miguel de Cozumel from the trip data
 * (Wikipedia). Road distances and times: OSRM on OpenStreetMap data; ferry
 * crossings as the crow flies.
 */

const fontiDaBeachLife = guidaMessicoBeachLife.fonti.filter((f) =>
  [
    'visitax',
    'rmn-visitax',
    'dy-chichen',
    'inah-chichen',
    'poresto-tulum',
    'inah-tulum',
    'poresto-bus',
    'tyuc-ferry',
    'ruptura-ferry',
    'ruptura-squalo',
    'ruptura-conanp',
    'ado',
    'hospiten-cancun',
    'hospiten-rm',
  ].includes(f.id),
)

export const guidaMessicoIslandHopping: Guida = {
  slug: 'messico-island-hopping',
  tripSlug: 'messico-island-hopping',
  paese: 'Mexico',
  titolo: 'Mexico island hopping',
  sottotitolo:
    'Fourteen days without a car from Cancún: Isla Contoy, Holbox and the whale sharks, Chichén Itzá at opening time, Tulum, a cave cenote and snorkelling in Cozumel. Ferries, tours, 2026 admissions and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'The idea is simple: the sea, and no stress inland. Three islands, Holbox, Isla Contoy and Cozumel, two bases on the Riviera, Cancún and Tulum, and only the land trips I wouldn\'t skip: Chichén Itzá with a cenote next door, the Tulum ruins with Playa Paraíso, and a closed cenote in the Dos Ojos area.',
    'Holbox, Tulum, the cenotes and Chichén Itzá come from my Mexico Beach Life trip; Isla Contoy and Cozumel from my other trips to Mexico. No rental car: you get around by ferry, ADO bus and a few tours. The only night inland is in Valladolid, to get into Chichén Itzá at opening time.',
    'I checked ferries, park fees and admissions again on 22 December 2026. Prices change often, especially for the ferries: here you will always find the source.',
  ],
  cosaInPiu: [
    'A page for each day with routes, times, GPS coordinates and QR codes',
    'Ferries to Holbox and Cozumel: companies, 2026 fares, last sailings',
    'Isla Contoy: park rules, 2026 fee and a spare day',
    'Whale sharks, bioluminescence and seasons: when it makes sense to go',
    '2026 admissions for Chichén Itzá and Tulum with the Parque del Jaguar',
    'The Quintana Roo Visitax and the Yucatán time zone, one hour behind',
    'Italian honorary consulates in Cancún and Playa del Carmen, the embassy, hospitals',
    'Budget, packing list for boats and cenotes, phrasebook',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'Days 1-2 · 13-14', etichetta: 'destra' },
    { nome: 'Isla Contoy', gps: [21.50639, -86.79833], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Chiquilá', gps: [21.42777, -87.33934], giorno: 'Day 3 · Day 6', etichetta: 'sotto' },
    { nome: 'Holbox', gps: [21.52213, -87.37831], giorno: 'Days 3-5', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'Days 6-7', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Tulum', gps: [20.21457, -87.42946], giorno: 'Days 8-10', etichetta: 'sinistra' },
    { nome: 'Dos Ojos', gps: [20.32473, -87.39061], giorno: 'Day 10', etichetta: 'sinistra' },
    { nome: 'Playa del Carmen', gps: [20.64628, -87.08079], giorno: 'Day 11 · Day 13', etichetta: 'sinistra' },
    { nome: 'Cozumel', gps: [20.51044, -86.94925], giorno: 'Days 11-12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'You land in Cancún and sleep in town. Downtown, near the ADO terminal, is cheaper and handy for the buses of the following days; the hotel zone has the beaches, but Cancún is expensive, especially there. On the first evening a walk to Parque las Palapas is enough, with the street food around the square. It\'s worth withdrawing plenty of cash here, at an ATM inside a bank, and buying a SIM: Holbox, Contoy and Cozumel are largely paid in cash.',
      tratte: [
        { da: 'Cancún airport', a: 'ADO Cancún Centro terminal', km: 20, minuti: 25, mezzo: 'ADO bus', nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Cancún International Airport (CUN)', gps: [21.0407, -86.88176], nota: 'ADO bus from the arrivals desk to the downtown terminal, about 140 MXN; it also goes to Playa del Carmen and Tulum. Official fixed-fare taxis at the desk inside the terminal, dearer for the hotel zone. In the arrivals hall many "transport staff" are selling timeshares: keep walking to the exit.', fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'ADO Cancún Centro terminal', gps: [21.16433, -86.82664], web: 'ado.com.mx', nota: 'Buses to Chiquilá, Valladolid, Tulum and Playa del Carmen leave from here.', fonti: ['ado', 'osm'] },
        { nome: 'Parque de las Palapas', gps: [21.16121, -86.8276], nota: 'In the evening, stalls and street food around the square.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Street food at Parque de las Palapas', cosa: 'Stalls around the square, in the evening', stato: 'usato', fonti: [] },
      ],
      dormire: 'Downtown Cancún, near the ADO terminal, to spend less and catch the buses; the hotel zone to be on the beach, but it\'s expensive.',
      nota: 'Visitax paid online before leaving, only on visitax.gob.mx. Cash for Contoy and Holbox.',
    },
    {
      numero: 2,
      titolo: 'Isla Contoy, a day on the boat',
      paginaSito: '/consigli/holbox-cozumel-isla-mujeres-o-contoy',
      racconto:
        'Isla Contoy is a small protected island north of Isla Mujeres, home mostly to seabirds. You go by boat for the day, with a snorkelling stop. For me it\'s worth it: it has the desert-island feel of a reality show, with the white beach and nothing else around. Boat trips cost around 100-150 dollars per person when I did them, and the big hotels in Cancún sell them too; today they start at about 140-180 dollars, plus the park fee. You stay a few hours on the island. In the evening, back in Cancún, there\'s Navíos, my favourite: you dine on the pier and there\'s often a crocodile staring at you from the water.',
      tratte: [],
      senzaStrada: 'A day on the tour operator\'s boat: departure point, times and length of the crossing depend on the tour you choose.',
      luoghi: [
        { nome: 'Isla Contoy National Park', gps: [21.50639, -86.79833], biglietto: 'Park fee 225 MXN per person (2026), often collected in cash at the pier; shared tour from about 140-180 USD', nota: 'There are no ferries: you can only go with authorised operators, up to 200 visitors a day, so book ahead. Swim only on the beach the guide shows you, no single-use plastic, no drones. In strong wind the harbour master closes the port and the trip is cancelled.', fonti: ['poresto-contoy', 'cti-contoy', 'wiki-contoy'] },
      ],
      mangiare: [
        { nome: 'Navíos, Cancún hotel zone', cosa: 'My favourite: you dine on the pier, often with a crocodile watching from the water', stato: 'usato', fonti: [] },
      ],
      dormire: 'Cancún, downtown or hotel zone.',
      nota: 'Put it at the start of the trip: if the port is closed, the trip moves to day 13. A long-sleeved top instead of sunscreen.',
      costiNoti: ['Shared tour from about 140-180 USD per person', 'Park fee 225 MXN (2026)'],
    },
    {
      numero: 3,
      titolo: 'From Cancún to Holbox',
      paginaSito: '/destinazioni/messico/holbox',
      racconto:
        'From the ADO terminal in Cancún you take the bus to Chiquilá, about three to three and a half hours. At the port you take the ferry: about twenty minutes and you\'re on Holbox. There are no cars on the island: you get around on foot, by bike or with the golf carts that work as taxis, and the streets are sand. In the afternoon you go to Punta Mosquito, a spit of sand east of the village that you reach by walking through the shallow water. In the evening, in the right season, the bioluminescence: for me one of the most beautiful moments of the trip. The mosquitoes are merciless, though. I stayed at Naj Casa Holbox, in the village, a few minutes\' walk from the beach and the pier.',
      tratte: [
        { da: 'Cancún', a: 'Chiquilá', km: 147, minuti: 133, mezzo: 'ADO bus', nelMioViaggio: 'about 3-3.5 hours by bus' },
        { da: 'Chiquilá', a: 'Holbox', km: 11, minuti: 25, mezzo: 'ferry', nelMioViaggio: '20-25 minutes\' crossing' },
      ],
      luoghi: [
        { nome: 'Chiquilá port', gps: [21.42777, -87.33934], fonti: ['osm'] },
        { nome: 'Chiquilá-Holbox ferry', orari: 'Frequent sailings from about 6 am until 9-9.30 pm', biglietto: 'About 330 MXN one way for an adult (2026)', nota: 'Two companies, 9 Hermanos and Holbox Express. Tickets at the port: in high season it\'s worth arriving a little early.', fonti: ['cti-holbox', 'ferryscanner', 'directferries'] },
        { nome: 'Punta Mosquito', gps: [21.54307, -87.35312], nota: 'On foot through the shallow water from the village. The bioluminescence is best from May to September, on moonless nights. Plenty of repellent.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox, in the village, a few minutes\' walk from the beach and the pier (where I stayed). Outside the village the hotels are more isolated.',
      nota: 'Golf-cart taxis: agree the price before you get on. Holbox has very few ATMs: arrive with cash for all your days on the island.',
      costiNoti: ['Ferry about 330 MXN one way'],
    },
    {
      numero: 4,
      titolo: 'Holbox: the whale sharks',
      paginaSito: '/esperienze/messico/squalo-balena-holbox',
      racconto:
        'The trip to swim with whale sharks takes the whole day, about eight hours. It costs a lot, but it\'s worth every peso: if I had to recommend just one activity on the whole trip, it would be this. The boats leave early and head out to sea, where the sharks feed on plankton. You get in the water in turns of two or three people with the guide, without touching them and keeping your distance. We saw a couple. Out of season this day becomes Cabo Catoche, the northern tip of the peninsula, with snorkelling on the shallow reef.',
      tratte: [],
      senzaStrada: 'A day on the boat from the Holbox pier: departure around 7-8 am, back in the early afternoon.',
      luoghi: [
        { nome: 'Whale shark trip', biglietto: 'The price changes with season and operator: ask whether the park wristband is included', nota: 'Season from about mid-May to mid-September, with July and August the best months; early on, sightings are not guaranteed. Authorised operators only. No touching, no flash.', fonti: ['ruptura-squalo', 'ruptura-conanp'] },
        { nome: 'Cabo Catoche (out of season)', nota: 'The northern tip of the peninsula, with snorkelling on the shallow reef; tours organised in the village.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox.',
      nota: 'If you get seasick, take your remedy before boarding. Biodegradable sunscreen, a long-sleeved top, water.',
    },
    {
      numero: 5,
      titolo: 'Holbox: the 3 Islas and the beach',
      paginaSito: '/esperienze/messico/tour-3-islas-holbox',
      racconto:
        'A slow day. In the morning the 3 Islas tour, about three hours by boat between Isla Pájaros, the Yalahau cenote and Isla Pasión, with flamingos, mangroves and birds. For me it\'s nice but a bit repetitive if you\'ve already seen similar things on the trip; still better than a day stuck on the beach. In the afternoon you stay on the beach in front of the village, with shallow, calm water, and in the evening you watch the sunset from the west side. It\'s the last evening on the island: check you have cash for the next days.',
      tratte: [],
      senzaStrada: 'A boat tour of about 3 hours from the village, then everything on foot or by bike.',
      luoghi: [
        { nome: '3 Islas tour (Isla Pájaros, Yalahau cenote, Isla Pasión)', gps: [21.50159, -87.38835], nota: 'Shared tour booked in the village. Entry to the Yalahau cenote is extra, in cash.', fonti: ['osm'] },
        { nome: 'The beach in front of the village', nota: 'Shallow, calm water; the beach clubs often ask for a minimum spend. Sunset from the west side.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Places in the village', cosa: 'Fish and simple food', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Naj Casa Holbox.',
      nota: 'Rent a bike to get around the village.',
    },
    {
      numero: 6,
      titolo: 'From Holbox to Valladolid',
      paginaSito: '/destinazioni/messico/valladolid',
      racconto:
        'Ferry to Chiquilá in the morning and then on to Valladolid, inland. Without a car there are two ways: a transfer booked from Chiquilá, the easiest, or the ADO bus via Cancún, which takes longer. You arrive in the afternoon, with time for a walk around the main square and a swim at the Zací cenote, right in the centre. Valladolid is a quiet colonial town, and in the evening it\'s easy to get around on foot. The food is Yucatecan: at Conato 1910, despite the name, the food is good; Ix Cat Ik does typical but touristy Maya cooking, which after a while I\'d had enough of.',
      tratte: [
        { da: 'Holbox', a: 'Chiquilá', km: 11, minuti: 25, mezzo: 'ferry' },
        { da: 'Chiquilá', a: 'Valladolid', km: 161, minuti: 141, mezzo: 'booked transfer (or ADO via Cancún, longer)' },
      ],
      luoghi: [
        { nome: 'Valladolid centre and the convent of San Bernardino', gps: [20.68579, -88.20993], fonti: ['osm'] },
        { nome: 'Zací cenote', gps: [20.69167, -88.19736], nota: 'Right in the centre.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Conato 1910, Valladolid', cosa: 'Yucatecan food: despite the name, the food is good', stato: 'usato', fonti: [] },
        { nome: 'Ix Cat Ik, Valladolid', cosa: 'Typical but touristy Maya cooking', stato: 'usato', fonti: [] },
      ],
      dormire: 'Valladolid, the historic centre around the square.',
      nota: 'Entering Yucatán state, the clock goes back one hour compared with Holbox.',
    },
    {
      numero: 7,
      titolo: 'Chichén Itzá at opening time and the Ik Kil cenote',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        'From Valladolid you go to Chichén Itzá early, by colectivo, bus or taxi, to get in at 8, before the coaches from Cancún and the heat. I\'ve been there four times; on the Mexico Beach Life visit I stayed about two hours. I paid by card at the ticket desk and, in the office behind the entrance, had the free stamp put in my passport. After the visit you go to the Ik Kil cenote, a few minutes away: an open, deep cenote with vines hanging down to the water. I had a late lunch there and paid by card at the till. In the afternoon you head back to Valladolid; if you want one more stop near the town, there\'s the Mayapán agave distillery.',
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45, mezzo: 'colectivo, bus or taxi' },
        { da: 'Chichén Itzá', a: 'Ik Kil cenote', km: 3, minuti: 5, mezzo: 'taxi' },
        { da: 'Ik Kil cenote', a: 'Valladolid', km: 40, minuti: 43, mezzo: 'colectivo, bus or taxi' },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Every day 8 am-4 pm, last entry at 3 pm', biglietto: '697 MXN for foreigners with the single ticket in force since 27 March 2026', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'You pay by card at the ticket desk. Free passport stamp at the office behind the entrance. On Sundays Mexicans get in free, and it\'s the most crowded day.', fonti: ['inah-chichen', 'dy-chichen', 'osm'] },
        { nome: 'Ik Kil cenote', gps: [20.66113, -88.5505], orari: 'Closes at 5 pm', biglietto: '320 MXN on my trip, paid by card', nota: 'An open, deep cenote with vines down to the water. Groups arrive between late morning and early afternoon.', fonti: ['osm'] },
        { nome: 'Mayapán agave distillery', nota: 'Near Valladolid. Guided tours of about half an hour with a tasting.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Lunch at the Ik Kil cenote', cosa: 'Late lunch after the swim', stato: 'usato', fonti: [] },
      ],
      dormire: 'Valladolid, historic centre.',
      costiNoti: ['Chichén Itzá 697 MXN (2026 single ticket)', 'Ik Kil 320 MXN on my trip'],
    },
    {
      numero: 8,
      titolo: 'From Valladolid to Tulum, an afternoon at the sea',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        'ADO bus in the morning from Valladolid to Tulum, about two hours, and you\'re back in the Quintana Roo time zone. Tulum is the base for three nights. The town is inland, the beaches and the hotels on the coast are a few kilometres away: you get around by bike, colectivo or taxi, with the price agreed first. The afternoon is for the sea. In Tulum many beach clubs are expensive and so-so: choose carefully where to sit and where to eat. North of the town there\'s Caleta Tankah, with a cenote inside the cove, very pretty. I went in when the sea wasn\'t inviting, then the sun came out and the day changed. In Tulum I stayed in a villa.',
      tratte: [
        { da: 'Valladolid', a: 'Tulum', km: 104, minuti: 95, mezzo: 'ADO bus', nelMioViaggio: 'about 2 hours by bus' },
        { da: 'Tulum', a: 'Caleta Tankah', km: 3, minuti: 6, mezzo: 'bike, colectivo or taxi' },
      ],
      luoghi: [
        { nome: 'Caleta Tankah', gps: [20.23168, -87.4181], biglietto: '300 MXN per person on my trip, cash only', nota: 'No refund in any case, not even after a few minutes: think before you pay.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tulum: the town to spend less, the coast to be near the sea. I stayed in a villa.',
      nota: 'Beach club loungers for a fee or with a minimum spend. Taxis: agree the price before you get in.',
      costiNoti: ['Caleta Tankah 300 MXN, cash only, no refund'],
    },
    {
      numero: 9,
      titolo: 'The Tulum ruins and Playa Paraíso',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        'You get into the Tulum archaeological site at 8, on the cliff above the Caribbean, before the heat and the groups. The site is small and takes an hour or a little more; from the viewpoint you see El Castillo above the sea. The ruins are very beautiful, but between the park and the archaeological zone the bill adds up: you enter through the Parque del Jaguar, which charges a fee, with an electric shuttle to the entrance. Then you go down to Playa Paraíso, one of the most beautiful beaches I\'ve seen in Mexico; access is also through the Parque del Jaguar, and in good weather it\'s worth it. I stopped at El Paraíso Hotel Tulum, the second beach club on the right as you enter the beach.',
      tratte: [
        { da: 'Tulum, archaeological zone', a: 'Playa Paraíso', km: 9, minuti: 16 },
      ],
      luoghi: [
        { nome: 'Tulum archaeological zone and Parque del Jaguar', orari: '8 am-5 pm, last entry at 3.30 pm', biglietto: '165 MXN for foreigners for the national park and archaeological zone, plus 100 MXN for the Parque del Jaguar (2026)', gps: [20.21457, -87.42946], nota: 'You enter through the Parque del Jaguar, with an electric shuttle to the entrance. Bring cash: cards are not always accepted at the ticket desk.', fonti: ['dy-tulum', 'poresto-tulum', 'inah-tulum', 'osm'] },
        { nome: 'Playa Paraíso', gps: [20.20404, -87.43127], nota: 'Access through the Parque del Jaguar. El Paraíso Hotel Tulum is the second beach club on the right as you enter the beach, with loungers for a fee.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'El Paraíso Hotel Tulum beach club', cosa: 'Lunch and afternoon at Playa Paraíso, loungers for a fee', stato: 'usato', fonti: [] },
      ],
      dormire: 'Tulum, a villa (on my trip).',
      costiNoti: ['Tulum 165 MXN plus 100 MXN for the Parque del Jaguar (foreigners, 2026)'],
    },
    {
      numero: 10,
      titolo: 'A closed cenote in the Dos Ojos area',
      paginaSito: '/consigli/quali-cenote-scegliere',
      racconto:
        'Cenotes come in three types, open, semi-open and closed, and it\'s worth trying all three. Ik Kil is open; today it\'s a closed one, which for me are the most beautiful. The area is between Tulum and Puerto Aventuras, with Dos Ojos and the other cenotes of the Sac Actun system: they\'re all stunning. I swam in a cenote near Dos Ojos: you go down into a real cave, with stalactites and crystal-clear water. In Puerto Aventuras there\'s also Río Secreto, very beautiful, but the cenotes in this area cost about a third and are very similar. If you like, in the afternoon you can stop at Akumal for snorkelling with turtles: nice, but crowded and nothing exceptional.',
      tratte: [
        { da: 'Tulum', a: 'Dos Ojos cenote', km: 20, minuti: 26, mezzo: 'colectivo on the highway or taxi' },
      ],
      luoghi: [
        { nome: 'Cenote near Dos Ojos (Sac Actun system)', gps: [20.32473, -87.39061], nota: 'A cave cenote, with stalactites. Separate admissions, often cash only; check the price on the spot. By colectivo you get off at the cenote entrance. A torch and mask are useful.', fonti: ['osm'] },
        { nome: 'Río Secreto, Puerto Aventuras', nota: 'Very beautiful, but it costs about three times as much as the cenotes in the area.', fonti: [] },
        { nome: 'Akumal', nota: 'Snorkelling with turtles from the beach; access to the bay is regulated. Nice, but crowded.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Tulum, a villa (on my trip).',
      nota: 'In cenotes normal sunscreen is often not allowed: a long-sleeved rash guard or biodegradable sunscreen.',
    },
    {
      numero: 11,
      titolo: 'From Tulum to Cozumel, via Playa del Carmen',
      paginaSito: '/destinazioni/messico/playa-del-carmen',
      racconto:
        'ADO bus from Tulum to Playa del Carmen, about 45 minutes, then the ferry to Cozumel. For me Playa del Carmen isn\'t worth a stop: you only pass through, from the terminal to the pier. On Cozumel you sleep two nights in San Miguel, the town facing the ferry dock. The afternoon is free: a walk along the seafront, a swim at one of the beaches south of town, and in the evening the sunset over the sea towards the coast. It\'s worth booking the next day\'s snorkelling trip here and asking about the sea.',
      tratte: [
        { da: 'Tulum', a: 'Playa del Carmen', km: 63, minuti: 52, mezzo: 'ADO bus', nelMioViaggio: 'about 45 minutes' },
        { da: 'Playa del Carmen', a: 'Cozumel', km: 18, minuti: 40, mezzo: 'ferry (as the crow flies)', nelMioViaggio: '35-45 minutes\' crossing' },
      ],
      luoghi: [
        { nome: 'Playa del Carmen-Cozumel ferry', biglietto: 'Ultramar about 420 MXN one way plus a small municipal fee (since 26 November 2026); Xcaret Xailing about 415 MXN', nota: 'Two companies, Ultramar and Xcaret Xailing. A return ticket is only valid with the same company. The last ferries from Cozumel leave between 8 and 8.30 pm. There\'s no direct ferry from Cancún to Cozumel.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { nome: 'San Miguel de Cozumel', gps: [20.51044, -86.94925], nota: 'The town facing the ferry dock, with the seafront.', fonti: ['wiki-cozumel'] },
      ],
      mangiare: [],
      dormire: 'Cozumel, San Miguel, near the ferry dock, two nights.',
      costiNoti: ['Ferry about 420 MXN (Ultramar) or 415 MXN (Xcaret Xailing) one way'],
    },
    {
      numero: 12,
      titolo: 'Cozumel: snorkelling at El Cielo and El Cielito',
      paginaSito: '/consigli/holbox-cozumel-isla-mujeres-o-contoy',
      racconto:
        'The snorkelling boat trip is done with an authorised operator of the Arrecifes de Cozumel National Park. Snorkelling on Cozumel is nice, nothing extraordinary, except El Cielo and El Cielito: in good weather they\'re the best. El Cielo is a white sandy bottom with shallow, clear water; tours usually combine it with a couple of reef spots. With rough seas or cloudy skies the water loses a lot: if you can, choose the day by the forecast, swapping day 12 with day 11.',
      tratte: [],
      senzaStrada: 'A half-day boat trip from town.',
      luoghi: [
        { nome: 'Arrecifes de Cozumel National Park: El Cielo and El Cielito', biglietto: 'Marine park wristband usually extra, in cash: ask the operator for the amount', nota: 'Authorised operators only. Don\'t touch the coral and don\'t feed the fish.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Cozumel, San Miguel.',
      nota: 'Biodegradable sunscreen or a long-sleeved top.',
    },
    {
      numero: 13,
      titolo: 'From Cozumel to Cancún',
      paginaSito: '/consigli/dove-mangiare-a-cancun',
      racconto:
        'Ferry to Playa del Carmen in the morning and then the ADO bus to Cancún, about an hour. The afternoon is for the beach in the hotel zone, which has the best beaches in the city, or downtown. It\'s also the spare day for Isla Contoy, if the port was closed on day 2. On the last evening it\'s tacos: downtown at El Socio Naiz, some of the best I ate in Mexico, a nice place with high prices, or at Taquería Coapenitos, even better and more basic. If you want mariachis, go to La Parrilla, next to Coco Bongo: the food is ordinary but the place is very Mexican.',
      tratte: [
        { da: 'Cozumel', a: 'Playa del Carmen', km: 18, minuti: 40, mezzo: 'ferry (as the crow flies)' },
        { da: 'Playa del Carmen', a: 'Cancún', km: 69, minuti: 60, mezzo: 'ADO bus', nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        { nome: 'Playa Marlín, hotel zone', gps: [21.10387, -86.76283], nota: 'Free public beach; loungers and umbrellas for a fee. In summer check the sargassum reports.', fonti: ['osm'] },
        { nome: 'R1 bus', nota: 'Runs along Boulevard Kukulcán to the hotel-zone beaches; pay on board in cash.', fonti: [] },
      ],
      mangiare: [
        { nome: 'El Socio Naiz, downtown Cancún', cosa: 'Some of the best tacos in Mexico; nice place, high prices', stato: 'usato', fonti: [] },
        { nome: 'Taquería Coapenitos, downtown Cancún', cosa: 'Even better tacos, more basic place; good for lunch', stato: 'usato', fonti: [] },
        { nome: 'La Parrilla, next to Coco Bongo', cosa: 'Ordinary food, very Mexican place with mariachis', stato: 'usato', fonti: [] },
      ],
      dormire: 'Cancún, downtown or hotel zone.',
    },
    {
      numero: 14,
      titolo: 'Departure',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'From downtown Cancún there are ADO buses to the airport; from the hotel zone the airport is about twenty minutes away. Arrive at least three hours before an international flight, and spend your leftover pesos before security. With an evening flight you can spend the morning on the beach; with an early-morning flight, sleep downtown or near the airport the night before.',
      tratte: [
        { da: 'ADO Cancún Centro terminal', a: 'Cancún airport', km: 20, minuti: 25, mezzo: 'ADO bus' },
        { da: 'Hotel zone', a: 'Cancún airport', km: 24, minuti: 31, mezzo: 'taxi' },
      ],
      luoghi: [
        { nome: 'Cancún International Airport (CUN)', gps: [21.0407, -86.88176], nota: 'At least three hours before international flights. Keep a few pesos for the bus.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'On the plane.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Chiquilá', 'Holbox', 'Valladolid', 'Chichén', 'Tulum', 'Playa', 'Cozumel'],
    ritorno: ['Cozumel', 'Playa', 'Cancún'],
    legenda:
      'Solid line: from Cancún to Holbox, inland as far as Chichén Itzá, then down the Riviera to Tulum and by ferry to Cozumel. Dashed: back to Cancún via Playa del Carmen. Isla Contoy and the Dos Ojos cenote are day trips from Cancún and Tulum.',
    notaTempi:
      'Road times estimated without traffic (OSRM on OpenStreetMap): on ADO buses add stops and waiting, as the trip times show. Ferry crossings are measured as the crow flies.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'Quintana Roo tax (Cancún, Holbox, Tulum, Cozumel) for every foreign tourist: about 285 MXN per person in 2026 (2.5 UMA), online only on the official portal visitax.gob.mx. Through intermediaries you can pay up to double.', fonti: ['poresto-visitax', 'dy-visitax', 'visitax', 'rmn-visitax'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Without a car', valore: 'First-class ADO buses between Cancún, Chiquilá, Valladolid, Tulum and Playa del Carmen; ferries to Holbox and Cozumel; organised tours for Isla Contoy, the whale sharks and snorkelling in Cozumel; colectivos and taxis in Tulum.' },
        { voce: 'ADO buses', valore: 'Timetables and tickets on ado.com.mx or at the terminal. Viaggiare Sicuri recommends first-class buses only.', fonti: ['ado', 'vs'] },
        { voce: 'From CUN', valore: 'ADO bus to the downtown terminal in about half an hour, about 140 MXN; official fixed-fare taxis at the desk inside the terminal.', fonti: ['ado', 'poresto-bus'] },
        { voce: 'Ferry to Holbox', valore: 'From Chiquilá, with 9 Hermanos or Holbox Express: about 330 MXN one way for an adult, 20-25 minutes, frequent sailings from about 6 am until 9-9.30 pm.', fonti: ['cti-holbox', 'ferryscanner', 'directferries'] },
        { voce: 'Ferry to Cozumel', valore: 'From Playa del Carmen, with Ultramar (about 420 MXN one way plus a small municipal fee) or Xcaret Xailing (about 415 MXN), 35-45 minutes. Last departures from Cozumel between 8 and 8.30 pm. Return tickets only with the same company. No direct ferry from Cancún.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { voce: 'Isla Contoy', valore: 'No ferry: authorised operators only, up to 200 visitors a day. Park fee 225 MXN per person (2026).', fonti: ['poresto-contoy', 'cti-contoy'] },
        { voce: 'Luggage', valore: 'A soft backpack, not a hard suitcase: with ferries, boats and sand streets it makes a big difference.' },
      ],
    },
    {
      titolo: 'Money, phone, time',
      righe: [
        ...praticoMessico,
        { voce: 'Cash', valore: 'For boats, park fees, cenotes and colectivos. Holbox has very few ATMs: arrive with cash for all your days on the island. At Chichén Itzá and Ik Kil you pay by card; in Tulum cards are not always accepted.' },
        { voce: 'SIM', valore: 'Telcel at OXXO or 7-Eleven, with your passport, or an eSIM. Best bought in Cancún on the first day.' },
        { voce: 'Time zone', valore: 'Quintana Roo (Cancún, Holbox, Tulum, Cozumel) UTC-5: 6 hours behind Italy in winter, 7 during Italian summer time (in 2027 from 28 March). Yucatán state (Valladolid, Chichén Itzá) is one hour behind: it matters for bus times and admissions on day 7.' },
      ],
    },
    {
      titolo: 'When to go',
      righe: [
        { voce: 'May-September', valore: 'Whale sharks at Holbox, from about mid-May to mid-September, with July and August the best months. But it\'s very hot, sargassum can reach the beaches and from June it\'s Atlantic hurricane season.', fonti: ['ruptura-squalo'] },
        { voce: 'December-April', valore: 'Drier weather, but no whale sharks; with the north wind (the "nortes") boat trips to Contoy and Cozumel can be cancelled.' },
        { voce: 'Bioluminescence', valore: 'On Holbox it\'s best from May to September, on moonless nights.' },
      ],
    },
    {
      titolo: 'Sea, parks and cenotes',
      righe: [
        { voce: 'Sunscreen', valore: 'Biodegradable, or better a long-sleeved rash guard: in many cenotes and marine parks normal creams are not allowed.' },
        { voce: 'Isla Contoy', valore: 'Swim only on the beach the guide shows you, no single-use plastic, no drones.' },
        { voce: 'Whale sharks', valore: 'In the water in turns of two or three with the guide, without touching them and keeping your distance.', fonti: ['ruptura-squalo'] },
        { voce: 'Cozumel', valore: 'Don\'t touch the coral and don\'t feed the fish. The marine park wristband is usually extra.' },
        { voce: 'Wind', valore: 'In strong wind the harbour master closes the port and trips are cancelled: that\'s why Contoy is on day 2, with day 13 as a spare.' },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Riviera Maya', valore: 'It isn\'t among the areas advised against, but Viaggiare Sicuri and the Foreign Office report thefts of money and documents in tourist centres. Authorised taxis at night, watch your drink in the bars of Playa del Carmen and Tulum.', fonti: ['vs', 'fcdo'] },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Holbox', valore: 'Strong repellent, especially in the evening at Punta Mosquito.' },
      ],
    },
    {
      titolo: 'Scams and annoyances',
      righe: [
        { voce: 'Timeshares', valore: 'In the Cancún arrivals hall: keep walking to the exit.' },
        { voce: 'Money exchange', valore: 'No street money changers in the tourist areas: better to withdraw at a bank.' },
        { voce: 'Visitax', valore: 'Intermediaries asking up to double the official amount: pay only on the portal.', fonti: ['poresto-visitax'] },
        { voce: 'Isla Contoy', valore: 'Unauthorised tours: only operators with a park permit can land.' },
        { voce: 'Caleta Tankah', valore: 'No refund, not even after a few minutes.' },
      ],
    },
    {
      titolo: 'Food',
      righe: [
        { voce: 'Yucatán and Quintana Roo', valore: 'Cochinita pibil, panuchos, sopa de lima, ceviche and fresh fish on the coast.' },
        { voce: 'Cancún', valore: 'High prices, especially in the hotel zone. Navíos on the pier, the tacos at El Socio Naiz and Taquería Coapenitos, La Parrilla with mariachis, the street food at Parque las Palapas.' },
        { voce: 'Valladolid', valore: 'Conato 1910; Ix Cat Ik for Maya cooking, typical but touristy.' },
        { voce: 'Tulum', valore: 'Many beach clubs are expensive and so-so: choose carefully.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Base in Playa del Carmen', valore: 'Sleep in Playa del Carmen and visit Cozumel for the day: one hotel change fewer, but for me Playa isn\'t worth a stop, and the last ferries from Cozumel leave around 8 pm.' },
        { voce: 'Isla Mujeres', valore: 'From the port of Cancún, for half a day on day 13, for those who want a fourth island. For me you can leave it out.' },
        { voce: 'Chichén Itzá from Cancún', valore: 'With a day tour, without sleeping in Valladolid; but you arrive mid-morning, with the heat and the crowds. The Tren Maya has a station at Chichén Itzá: timetables and prices show up when you choose the date.' },
        { voce: 'More sea', valore: 'Drop Valladolid and Chichén Itzá and add a night on Holbox and one on Cozumel.' },
        { voce: 'Out of season', valore: 'From October to mid-May day 4 becomes Cabo Catoche, or an extra day on the beach on Holbox.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Italian honorary consulate in Cancún', cosa: 'State of Yucatán and the municipalities of Benito Juárez (Cancún) and Isla Mujeres', indirizzo: 'Av. Bonampak 45, Local 1, SM 3, 77500 Cancún', telefono: '+52 998 251 3522 · cancun.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Italian honorary consulate in Playa del Carmen', cosa: 'Riviera Maya', indirizzo: 'Calle Sur entre Diagonal 85 y 80, Ejido Sur, 77710 Playa del Carmen', telefono: 'playacarmen.onorario@esteri.it · consolatoplaya@gmail.com', stato: 'ufficiale', avviso: 'The phone number published by Viaggiare Sicuri has one digit too many: write, or call the embassy.', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospiten Cancún', cosa: 'Cancún, private hospital', indirizzo: 'Av. Bonampak 10, SM 10, Mza. 2 Lte. 7-A, Cancún', telefono: '+52 998 881 3700', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-cancun'] },
      { nome: 'Hospiten Riviera Maya', cosa: 'Playa del Carmen, private hospital (also the nearest to Tulum)', indirizzo: 'Av. Balamcanché Lote 1, Mza. 30, 77710 Playa del Carmen', telefono: '+52 984 159 2200', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-rm'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'ADO', cosa: 'Buses from Cancún airport and between Cancún, Chiquilá, Valladolid, Tulum and Playa del Carmen', web: 'ado.com.mx', stato: 'ufficiale', fonti: ['ado'] },
        { nome: 'Holbox Express', cosa: 'Chiquilá-Holbox ferry', telefono: '+52 984 187 3326', web: 'holboxexpress.com', stato: 'non-provato', avviso: 'Phone number from a 2023 article: confirm it again.', fonti: ['ruptura-ferry'] },
        { nome: '9 Hermanos', cosa: 'Chiquilá-Holbox ferry', telefono: '+52 984 108 7514', stato: 'non-provato', avviso: 'Phone number from a 2023 article: confirm it again.', fonti: ['ruptura-ferry'] },
        { nome: 'Ultramar', cosa: 'Playa del Carmen-Cozumel ferry', stato: 'non-provato', avviso: 'Official website unreachable on 22 Dec 2026: tickets at the pier.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { nome: 'Xcaret Xailing', cosa: 'Playa del Carmen-Cozumel ferry', stato: 'non-provato', avviso: 'Contacts not verified: tickets at the pier.', fonti: ['cti-cozumel'] },
      ],
    },
    {
      gruppo: 'Admissions and taxes',
      voci: [
        { nome: 'INAH, Lugares', cosa: 'Hours and fees for Chichén Itzá and Tulum', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
        { nome: 'Visitax', cosa: 'Online payment of the Quintana Roo tourist tax', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Official information',
      voci: [
        { nome: 'Viaggiare Sicuri and Dove Siamo nel Mondo', cosa: 'Farnesina advisories and trip registration for Italian citizens', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
        { nome: 'UK Foreign Office', cosa: 'Up-to-date travel advice on Mexico', web: 'gov.uk/foreign-travel-advice/mexico', stato: 'ufficiale', fonti: ['fcdo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Cancún' },
      { voce: 'Isla Contoy', costo: 'from about 140-180 USD', nota: 'shared tour, plus 225 MXN park fee' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: '2026 single ticket, foreigners' },
      { voce: 'Ik Kil cenote', costo: '320 MXN', nota: 'on my trip' },
      { voce: 'Tulum', costo: '165 + 100 MXN', nota: 'archaeological zone and Parque del Jaguar, foreigners' },
      { voce: 'Caleta Tankah', costo: '300 MXN', nota: 'on my trip, cash only' },
      { voce: 'Chiquilá-Holbox ferry', costo: 'about 330 MXN', nota: 'one way, two crossings' },
      { voce: 'Playa del Carmen-Cozumel ferry', costo: 'about 415-420 MXN', nota: 'one way, two crossings, same company' },
      { voce: 'Visitax', costo: 'about 285 MXN', nota: '2.5 UMA in 2026, online only' },
      { voce: 'Whale sharks', nota: 'varies with season and operator' },
      { voce: 'Snorkelling in Cozumel', nota: 'plus the marine park wristband' },
      { voce: 'ADO buses', nota: 'prices on the website or at the terminal' },
      { voce: 'Accommodation, 13 nights', nota: 'the Riviera and the islands cost more than the interior' },
    ],
    nota: 'Boat trips are the biggest expense. Admissions and ferries are those checked in December 2026; whale sharks, snorkelling and accommodation show their price only at the time of booking.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity', 'Printouts of accommodation and return flight', 'Visitax receipt', 'Health insurance policy', 'Isla Contoy booking', 'This guide'] },
    { gruppo: 'Sea and boat', voci: ['Long-sleeved rash guard', 'Biodegradable sunscreen', 'Snorkel mask', 'Water shoes for Punta Mosquito', 'Light towel', 'Dry bag for phone and documents', 'Seasickness remedy'] },
    { gruppo: 'Clothes', voci: ['Light long-sleeved clothes for sun and mosquitoes', 'Hat and sunglasses', 'Comfortable shoes for Chichén Itzá and Tulum', 'Soft backpack instead of a suitcase'] },
    { gruppo: 'Health and extras', voci: ['Strong repellent, tropical formula', 'Anti-diarrhoeal and stomach protector', 'Torch for the cave cenotes', 'Cash in pesos for Holbox and the parks', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'What time is the last ferry?', loc: '¿a qué hora sale el último ferry?' },
        { it: 'Return ticket', loc: 'ida y vuelta' },
        { it: 'Is the park wristband included?', loc: '¿está incluido el brazalete del parque?' },
        { it: 'Is the port closed?', loc: '¿está cerrado el puerto?' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Bottled water', loc: 'agua embotellada' },
        { it: 'No ice', loc: 'sin hielo' },
        { it: 'Not too spicy', loc: 'que no pique mucho' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Mexico island hopping', path: '/viaggi/messico-island-hopping' },
    { titolo: 'Which island to choose', path: '/consigli/holbox-cozumel-isla-mujeres-o-contoy' },
    { titolo: 'Which cenotes to choose', path: '/consigli/quali-cenote-scegliere' },
    { titolo: 'Holbox', path: '/destinazioni/messico/holbox' },
    { titolo: 'Whale sharks on Holbox', path: '/esperienze/messico/squalo-balena-holbox' },
    { titolo: 'Tulum', path: '/destinazioni/messico/tulum' },
    { titolo: 'Where to eat in Cancún', path: '/consigli/dove-mangiare-a-cancun' },
  ],
  consultate:
    'Ferries, Isla Contoy, Tulum and Visitax consulted on 22 December 2026; Chichén Itzá, advisories, consulates and hospitals as in the Mexico Beach Life guide (2 December 2026). Ferry fares change often: check the source before you go.',
  nonVerificato: [
    '2026 fee for the Arrecifes de Cozumel National Park wristband: no official source found, ask the operator',
    'Ultramar official website: unreachable on 22 Dec 2026',
    'ADO timetables and prices for Cancún-Chiquilá, Valladolid-Tulum and Tulum-Playa del Carmen: indicative durations from guides and aggregators',
    'Chiquilá-Valladolid transfer: private services exist, duration and price not verified',
    'Official 2026 whale shark season dates (press sources: 15 May-17 September) and trip prices',
    'Current prices of Ik Kil, the Sac Actun cenotes, the 3 Islas tour and the El Cielo trip',
    'Number of ATMs on Holbox',
    'Hospitals on Holbox and Cozumel: no reliable data collected (in an emergency, 911)',
  ],
  fonti: [
    ...fontiMessico,
    ...fontiDaBeachLife,
    { id: 'cti-holbox', titolo: 'Cancun Trip Insider, Chiquilá-Holbox ferries and ADO Cancún-Chiquilá bus (updated 24 Nov 2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'cti-cozumel', titolo: 'Cancun Trip Insider, Playa del Carmen-Cozumel ferries (updated 14 Oct 2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'cti-contoy', titolo: 'Cancun Trip Insider, Isla Contoy tours (26 Oct 2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'ferryscanner', titolo: 'Ferryscanner, Chiquilá-Holbox ferries', url: 'https://www.ferryscanner.com/' },
    { id: 'directferries', titolo: 'Direct Ferries, Chiquilá-Holbox ferries', url: 'https://www.directferries.com/' },
    { id: 'poresto-ultramar', titolo: 'Por Esto, Ultramar Playa del Carmen-Cozumel at 420 MXN from 26 Nov 2026', url: 'https://www.poresto.com/' },
    { id: 'poresto-contoy', titolo: 'Por Esto, Isla Contoy: 200 visitors a day and park fee (10 Mar 2026 and 16 Oct 2023)', url: 'https://www.poresto.com/' },
    { id: 'dy-tulum', titolo: 'Diario de Yucatán, Tulum and Parque del Jaguar fees (4 Aug 2026)', url: 'https://www.yucatan.com.mx/' },
    { id: 'poresto-visitax', titolo: 'Por Esto, 2026 Visitax and intermediaries (22 Aug 2026)', url: 'https://www.poresto.com/' },
    { id: 'dy-visitax', titolo: 'Diario de Yucatán, Visitax (8 Nov 2026)', url: 'https://www.yucatan.com.mx/' },
    { id: 'wiki-contoy', titolo: 'Wikipedia, Isla Contoy (coordinates)', url: 'https://en.wikipedia.org/wiki/Isla_Contoy' },
    { id: 'wiki-cozumel', titolo: 'Wikipedia, San Miguel de Cozumel (coordinates)', url: 'https://en.wikipedia.org/wiki/San_Miguel_de_Cozumel' },
    { id: 'fcdo', titolo: 'UK Foreign Office, Mexico travel advice', url: 'https://www.gov.uk/foreign-travel-advice/mexico' },
  ],
}
