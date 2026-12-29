import type { Guida } from '@/content/guide/types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * English translation of src/content/guide/messico-cdmx-baja-california.ts.
 *
 * PDF guide «Mexico City and Baja California Sur». The story comes from
 * src/content/viaggi/67-messico-cdmx-baja-california.md (Rick's trip with
 * friends, confirmed on 6 Nov 2026; the markdown is written as a guide and
 * has no personal memories yet, so the first person stays only where the
 * trip uses it, with no added anecdotes). Areas, costs and coordinates also from
 * src/content/viaggi-dati/messico-cdmx-baja-california.ts and from the pages in
 * src/content/destinazioni/messico-centro-baja.ts.
 *
 * Entry, health, safety, embassy, exchange rate and basic phrasebook are
 * those of the «Mexico Beach Life» guide (Viaggiare Sicuri, updated 27 May 2026,
 * still in force on 2 Dec 2026; ECB exchange rate of 2 Dec 2026). La Paz
 * consulate, 2026-2027 whale shark season, Balandra, Casa Azul and
 * Los Cabos hospitals checked again on 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap data. Coordinates: OpenStreetMap.
 */

export const guidaMessicoCdmxBajaCalifornia: Guida = {
  slug: 'messico-cdmx-baja-california',
  tripSlug: 'messico-cdmx-baja-california',
  paese: 'Mexico',
  titolo: 'Mexico City and Baja California Sur',
  sottotitolo: "Sixteen days from the capital to the sea of the whales: five days in the city, then a road trip from La Paz to Los Cabos with whale sharks, grey whales and blue whales. Routes, seasons, rules and useful numbers.",
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "We did this trip in December 2025, with friends, independently: five days in Mexico City with the metro and apps, a two-hour flight to La Paz and then a hire car all the way to San José del Cabo. It is two Mexicos one after the other, the big city at 2,240 metres and the peninsula of desert and sea.",
    "The reason to go to Baja between February and March is the wildlife: grey whales with their calves in the Pacific lagoons, the whale shark in the bay of La Paz, the blue whale at Loreto and humpbacks at Los Cabos. The seasons open and close every year with precise rules: here you will find them day by day.",
    "I checked the information again in December 2026. Season openings, the Balandra time slots and boat trip prices change every year: always check the source before you book.",
  ],
  cosaInPiu: [
    'A page for each day with kilometres and driving times, GPS coordinates and QR codes',
    'The seasons of whale sharks, grey whales, blue whales and humpbacks, with the known official dates',
    'Playa Balandra time slots and booking, 2026 INAH fees, Casa Azul and trajineras',
    "Driving in Baja: compulsory insurance, petrol stations, checkpoints and why you do not drive at night",
    'The trip\'s two time zones: Baja California Sur is one hour behind the capital',
    'Honorary consulate in La Paz, embassy, hospitals in Mexico City, La Paz and Los Cabos',
    'Budget, packing list for a high-altitude city and boats, Spanish phrasebook',
  ],
  tappe: [
    { nome: 'Mexico City', gps: [19.43265, -99.1332], giorno: 'Days 1-5', etichetta: 'sotto' },
    { nome: 'Teotihuacán', gps: [19.69027, -98.87673], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'La Paz', gps: [24.16752, -110.3109], giorno: 'Days 6-8', etichetta: 'destra' },
    { nome: 'Bahía Magdalena', gps: [25.19278, -112.11056], giorno: 'Days 9-10', etichetta: 'sinistra' },
    { nome: 'Loreto', gps: [26.01043, -111.34336], giorno: 'Days 10-11', etichetta: 'destra' },
    { nome: 'Todos Santos', gps: [23.44978, -110.22557], giorno: 'Days 12-13', etichetta: 'sinistra' },
    { nome: 'Cabo San Lucas', gps: [22.88251, -109.9105], giorno: 'Day 14', etichetta: 'sotto' },
    { nome: 'San José del Cabo', gps: [23.06211, -109.6948], giorno: 'Days 15-16', etichetta: 'destra' },
    { nome: 'Cabo Pulmo', gps: [23.44667, -109.40667], giorno: 'Day 15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Mexico City',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "We landed at Benito Juárez airport and went by prepaid authorised taxi or app to Roma Norte or Condesa, our base for the days in the city. We kept the first afternoon light: between jet lag and altitude the body needs a day. In the evening, a walk in Parque México and our first tacos al pastor, sliced off the spit with a piece of pineapple on top.",
      tratte: [{ da: 'AICM Airport', a: 'Condesa', km: 13, minuti: 19, mezzo: 'authorised taxi or app', nelMioViaggio: '30-60 minutes depending on traffic' }],
      luoghi: [
        { nome: 'Benito Juárez International Airport (AICM)', gps: [19.43423, -99.07331], nota: "Authorised taxi paid at the desks inside arrivals, about 300-450 MXN to Roma and Condesa; Metrobús line 4 from terminals 1 and 2 to the historic centre, about 30 MXN with the rechargeable card or a contactless card; metro (Terminal Aérea) 5 MXN, awkward with luggage and best avoided in the evening. Since March 2026 Uber and DiDi do not pick up inside the terminal: check the pick-up areas on the spot. Never accept rides from people who approach you in arrivals.", fonti: ['vs', 'osm'] },
        { nome: 'Parque México', indirizzo: 'Condesa', gps: [19.41186, -99.16981], nota: "The heart of Condesa, with its oval of tree-lined avenues; around it, along Avenida Amsterdam, taquerías, cafés and bars to explore on foot.", fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Neighbourhood taquería in Condesa', cosa: 'Tacos al pastor on the first evening (name not recorded): where there is a queue of Mexicans you usually eat well', stato: 'usato', fonti: [] },
      ],
      dormire: "Roma Norte or Condesa, leafy, convenient and quiet neighbourhoods. Price ranges per night for a double in high season: hostels and private rooms 600-1,200 MXN, boutique hotels 1,800-3,500 MXN, design hotels or Polanco over 5,000 MXN.",
      nota: 'At 2,240 metres, for the first few days stairs are harder, you sleep worse and alcohol hits sooner. Bottled water always, even for brushing your teeth.',
    },
    {
      numero: 2,
      titolo: 'The Centro Histórico',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "The heart of the city is explored on foot: the Zócalo, the Metropolitan Cathedral, which leans because it was built on the bed of a drained lake, the Templo Mayor, rediscovered in 1978 during work on the metro, and the Palacio Nacional with Diego Rivera's murals. Then we walked the pedestrian Madero street to the Casa de los Azulejos and the Palacio de Bellas Artes. Sunset is watched from above, from the Torre Latinoamericana or the terraces over Bellas Artes; in the evening the centre empties and you go back to Roma or Condesa for dinner.",
      tratte: [],
      senzaStrada: 'In the centre on foot; from Condesa to the Zócalo by metro (5 MXN) or app, 15-25 minutes. No taxis hailed in the street.',
      luoghi: [
        { nome: 'Zócalo (Plaza de la Constitución)', gps: [19.43265, -99.1332], fonti: ['osm'] },
        { nome: 'Metropolitan Cathedral', gps: [19.43438, -99.13307], biglietto: 'Free entry', fonti: ['osm'] },
        { nome: 'Templo Mayor', orari: 'Tuesday to Sunday, closed on Mondays', biglietto: '210 MXN for foreigners (2026 INAH fee); free on Sundays only for Mexicans', web: 'lugares.inah.gob.mx', gps: [19.43506, -99.13143], fonti: ['chilango', 'osm'] },
        { nome: 'Palacio Nacional', gps: [19.43255, -99.13127], nota: 'Diego Rivera\'s murals on the history of the country. You go in with your passport; variable opening hours, queues at security, closures without notice on days of official events.', fonti: ['osm'] },
        { nome: 'Palacio de Bellas Artes', gps: [19.4355, -99.14126], nota: 'Murals by Rivera, Orozco and Siqueiros. Closed on Mondays.', fonti: ['osm'] },
        { nome: 'Torre Latinoamericana', gps: [19.43389, -99.14056], nota: 'Viewpoint at the top, tickets at the base of the tower (price not verified).', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte or Condesa.',
      nota: 'Metro: single ticket 5 MXN; at rush hour the front carriages are reserved for women and children. Backpack on your front and phone in a closed pocket.',
    },
    {
      numero: 3,
      titolo: 'Teotihuacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Teotihuacán, an hour by bus from the Terminal del Norte, was the largest city in the Americas around 500 AD. We walked along the Calzada de los Muertos, between the Pyramid of the Sun and the Pyramid of the Moon, with the Temple of the Feathered Serpent at the far end in the Ciudadela: from one end to the other it is a couple of kilometres, with no shade. Be at the gate at opening time, at 8, with water and a hat. On the way back you can stop at the Basilica of Guadalupe, the most visited Catholic shrine in the Americas.",
      tratte: [
        { da: 'Condesa', a: 'Terminal del Norte', km: 12, minuti: 13, mezzo: 'metro or app' },
        { da: 'Terminal del Norte', a: 'Teotihuacán', km: 45, minuti: 43, mezzo: 'Autobuses Teotihuacán bus', nelMioViaggio: 'about an hour' },
        { da: 'Teotihuacán', a: 'Basilica of Guadalupe', km: 42, minuti: 37 },
      ],
      luoghi: [
        { nome: 'Terminal Central de Autobuses del Norte', gps: [19.47933, -99.13927], nota: 'Direct buses to the pyramids, frequent departures.', fonti: ['osm'] },
        { nome: 'Teotihuacán archaeological zone', orari: 'Daily 8:00-17:00, last entry at 16:30', biglietto: '210 MXN for foreigners (2026 INAH fee)', web: 'lugares.inah.gob.mx', gps: [19.69027, -98.87673], nota: 'After the shooting of 20 April 2026 the site reopened on 22 April with tighter security and no climbing of the pyramids; in August the Pyramid of the Moon was closed until further notice. Ask at the ticket office what is open. Sundays are crowded: a weekday is better. At the gates they sell jaguar-shaped whistles: a polite no is enough.', fonti: ['inah-teoti', 'chilango', 'poresto-teoti', 'osm'] },
        { nome: 'Hot-air balloon flight at dawn', biglietto: 'Roughly 2,500-4,000 MXN per person', nota: 'Optional, to be booked a few days ahead.', fonti: [] },
        { nome: 'Basilica of Guadalupe', gps: [19.48444, -99.11722], biglietto: 'Free entry', nota: "Next to the modern basilica, round and from the 1970s, stands the old one, which leans like the Cathedral; the image of the Virgin is seen from a moving walkway beneath the altar.", fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte or Condesa.',
      costiNoti: ['Teotihuacán 210 MXN (foreigners, 2026)', 'Balloon 2,500-4,000 MXN (rough guide)'],
    },
    {
      numero: 4,
      titolo: 'Chapultepec, the Anthropology Museum and lucha libre',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "The Museo Nacional de Antropología is worth a morning on its own: the Aztec Sun Stone, the Olmec heads, the Maya rooms with the reconstruction of Pakal's tomb. Start with the Mexica room, in the middle, then choose the others according to your time: three hours are enough for the main ones. The museum is in Chapultepec forest, where Maximilian's castle stands on the hill. We spent the afternoon among cafés and galleries, in Polanco or back in Roma. On Tuesdays, Fridays and Sundays you can go to the Arena México in the evening for lucha libre.",
      tratte: [
        { da: 'Condesa', a: 'Anthropology Museum', km: 4, minuti: 6, mezzo: 'metro or app' },
        { da: 'Anthropology Museum', a: 'Arena México', km: 5, minuti: 8, mezzo: 'taxi or app' },
      ],
      luoghi: [
        { nome: 'Museo Nacional de Antropología', indirizzo: 'Bosque de Chapultepec', orari: 'Tuesday to Sunday 9-18, closed on Mondays', biglietto: '210 MXN for foreigners (2026 INAH fee)', web: 'lugares.inah.gob.mx', gps: [19.42615, -99.18665], nota: 'You need at least three hours.', fonti: ['chilango', 'osm'] },
        { nome: 'Castillo de Chapultepec', orari: 'Tuesday to Sunday, closed on Mondays', biglietto: '210 MXN for foreigners (2026 INAH fee)', gps: [19.42056, -99.18167], nota: 'From Chapultepec metro, about 15 minutes\' uphill walk through the park.', fonti: ['chilango', 'osm'] },
        { nome: 'Arena México (lucha libre)', indirizzo: 'Dr. Lavista 197, Doctores', web: 'cmll.com', gps: [19.42472, -99.15194], nota: 'CMLL nights on Tuesdays, Fridays and Sundays (2026 calendar); tickets at the box office or online. There and back by taxi or app, not on foot. Masks are sold at the stalls outside.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte or Condesa.',
    },
    {
      numero: 5,
      titolo: 'Coyoacán and Xochimilco',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Coyoacán is a colonial village swallowed up by the city: squares, churches, the market with seafood tostadas and Frida Kahlo's Casa Azul, booked online a few days ahead, with a fixed entry time you must stick to. A few blocks away is Trotsky's house museum. In the afternoon we went to Xochimilco, to the canals left from the ancient lake, on colourful trajineras with mariachis and vendors coming alongside by boat. The boat is priced by the hour and agreed at the landing before you get on; head back before evening.",
      tratte: [
        { da: 'Condesa', a: 'Casa Azul, Coyoacán', km: 7, minuti: 12, mezzo: 'app or metro' },
        { da: 'Coyoacán', a: 'Xochimilco', km: 16, minuti: 23, mezzo: 'app', nelMioViaggio: 'about 40 minutes' },
        { da: 'Xochimilco', a: 'Condesa', km: 24, minuti: 34, mezzo: 'app' },
      ],
      luoghi: [
        { nome: 'Museo Frida Kahlo (Casa Azul)', indirizzo: 'Londres 247, Coyoacán', orari: 'Tuesday and Thursday to Sunday 10-18, Wednesday 11-18; closed on Mondays, 1 January, 8 and 25 December', biglietto: '320 MXN general ticket; 160 MXN for residents of Mexico', web: 'museofridakahlo.org.mx', gps: [19.35514, -99.16236], nota: 'Online only, with a fixed time slot; weekend tickets sell out first.', fonti: ['frida', 'osm'] },
        { nome: 'Coyoacán centre and market', indirizzo: 'Jardín Centenario and Mercado de Coyoacán', gps: [19.34926, -99.16367], fonti: ['osm'] },
        { nome: 'Xochimilco, trajinera landings', gps: [19.25206, -99.09335], biglietto: 'Roughly 600-700 MXN an hour for the whole boat', nota: 'Hourly price to be agreed before getting on; mariachis and vendors are paid separately, ask first. At weekends it is one big party, on weekdays it is quieter. By metro: to Tasqueña, then the tren ligero.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Coyoacán market', cosa: 'Seafood tostadas for lunch, after the Casa Azul', stato: 'usato', fonti: [] },
      ],
      dormire: 'Roma Norte or Condesa.',
      costiNoti: ['Casa Azul 320 MXN', 'Trajinera 600-700 MXN an hour per boat (rough guide)'],
    },
    {
      numero: 6,
      titolo: 'Flight to La Paz and the Malecón',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "With the morning flight we reached La Paz in about two and a quarter hours, gaining an hour with the time difference. We picked up the car at the airport and settled near the Malecón, the five-kilometre seafront where families, cyclists and ice-cream sellers come out in the evening. La Paz is the state capital with the pace of a provincial town: the centre is explored on foot, between the cathedral, the markets and the taquerías serving fried tacos de pescado. The afternoon is for booking the trips for the following days, checking that the operators are authorised.",
      tratte: [
        { da: 'Mexico City', a: 'La Paz', km: 1180, minuti: 135, mezzo: 'flight', nelMioViaggio: 'about 2 hours 15; straight-line distance' },
        { da: 'La Paz Airport', a: 'Malecón', km: 13, minuti: 13 },
      ],
      luoghi: [
        { nome: 'Aeropuerto Internacional de La Paz (LAP)', gps: [24.0727, -110.3626], nota: "Flights from Mexico City with Aeroméxico, Volaris and Viva, roughly 1,500-3,500 MXN. Pick up the car straight away; airport taxis have high fixed fares. Approximate coordinates.", fonti: [] },
        { nome: 'La Paz Malecón', gps: [24.16752, -110.3109], biglietto: 'Free', nota: 'Sunset over the Sea of Cortez with the seafront sculptures silhouetted against the light.', fonti: ['osm'] },
        { nome: 'Cathedral and Jardín Velasco', gps: [24.16167, -110.31278], fonti: ['osm'] },
        { nome: 'Regional Museum of Anthropology and History', indirizzo: 'Altamirano and 5 de Mayo, La Paz', orari: 'Tuesday to Sunday 9-18, closed on Mondays', biglietto: '145 MXN for foreigners (2026)', gps: [24.15956, -110.30881], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Fish taquerías in the centre', cosa: 'Tacos de pescado and de camarón fried in batter, the Baja speciality (places not recorded)', stato: 'usato', fonti: [] },
      ],
      dormire: "On the Malecón or in the centre behind the seafront, all within walking distance: hostels and small hotels 700-1,200 MXN, seafront hotels 1,800-3,000 MXN, resorts towards Pichilingue and Costa Baja over 4,500 MXN.",
      nota: "When you pick up the car, check that the price includes Mexican third-party liability insurance, which is compulsory and often left out of the prices seen online. Photograph the bodywork from every side.",
    },
    {
      numero: 7,
      titolo: 'The whale shark and Playa Balandra',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "We spent the morning with the whale shark, the largest fish in the world, which in winter feeds on plankton in a refuge zone of the bay near El Mogote. You go out with an authorised operator and swim at the surface beside the animal, in small groups and in turns of a few minutes: no touching, minimum distance, no flash. In the afternoon, Playa Balandra, a bay of very shallow turquoise water between red hills, 25 minutes away by car, with entry in time slots that must be booked.",
      tratte: [
        { da: 'La Paz Malecón', a: 'Playa Balandra', km: 23, minuti: 26 },
      ],
      luoghi: [
        { nome: 'Whale shark, refuge zone in the bay of La Paz', gps: [24.163, -110.362], biglietto: 'Tour roughly 1,500-2,500 MXN per person, plus the sanctuary wristband (215 MXN for foreigners in the 2025-2026 season)', nota: "2026-2027 season announced from 19 November 2026 to 30 April 2027; in November the trips started late because there were few sharks, and CONANP suspends swimming when it counts too few of them in the refuge zone. Only with operators on the official list for the season. Water at 20-22 °C: a shorty wetsuit helps.", fonti: ['cronica-tb', 'zeta-tb', 'posta-operatori', 'osm'] },
        { nome: 'Playa Balandra', orari: 'Two slots, 8-12 and 13-17 (until 19 at Easter, in summer and in December), 450 people per slot', biglietto: '120 MXN per person per day, half for students; residents and children under 12 free', web: 'descubreanp.conanp.gob.mx', gps: [24.32068, -110.3229], nota: 'Book your slot on the CONANP protected areas portal. Nothing is sold on the beach: bring water and food, and take your rubbish back with you.', fonti: ['posta-balandra', 'meteored-balandra', 'osm'] },
        { nome: 'Playa El Tecolote', gps: [24.33622, -110.31625], biglietto: 'Free', nota: 'No time slots: the alternative if Balandra is full, with seafood restaurants on the sand.', fonti: ['osm'] },
        { nome: 'Playa Pichilingue', gps: [24.28417, -110.32861], biglietto: 'Free', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'La Paz, Malecón or centre.',
      costiNoti: ['Whale shark 1,500-2,500 MXN plus 215 MXN wristband (2025-2026 figure)', 'Balandra 120 MXN'],
    },
    {
      numero: 8,
      titolo: 'Isla Espíritu Santo and the sea lions of Los Islotes',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "We spent the whole day on a boat to the Parque Nacional Archipiélago Espíritu Santo, a UNESCO World Heritage Site: an uninhabited volcanic island with red cliffs, white-sand bays and clear water. The stop everyone waits for is Los Islotes, the rocks at the northern tip where a colony of sea lions lives: you snorkel while the young ones come close out of curiosity. The day usually includes lunch on the beach at Ensenada Grande and a few stops along the coast, sometimes with dolphins or mantas.",
      tratte: [{ da: 'La Paz', a: 'Pichilingue', km: 17, minuti: 17, nelMioViaggio: 'departures from the Malecón too; then a boat for the day' }],
      luoghi: [
        { nome: 'Isla Espíritu Santo', gps: [24.47139, -110.3325], biglietto: 'Tour roughly 2,500-3,500 MXN per person, plus the park fee if not included', nota: 'With strong north winds trips are cancelled: keep a spare day in La Paz.', fonti: ['osm'] },
        { nome: 'Los Islotes', nota: 'Get in the water where the operator tells you; no touching, keep your distance from females and adult males.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'La Paz, Malecón or centre.',
      nota: 'Reef-safe sunscreen, a hat and a sweatshirt for the boat; a seasickness tablet before you set off.',
    },
    {
      numero: 9,
      titolo: 'To Bahía Magdalena: the grey whales',
      paginaSito: '/destinazioni/messico/bahia-magdalena',
      racconto:
        "We headed for the Pacific across the cardón desert to Puerto Adolfo López Mateos or Puerto San Carlos, the two fishing villages on Bahía Magdalena, where every winter grey whales give birth to and nurse their calves after more than ten thousand kilometres from the Arctic. Trips are made in pangas with the local cooperatives; mothers often come close to the boats with their calf. The best trips are in the morning, with less wind: if you arrive in the afternoon, you do your first one the next day.",
      tratte: [
        { da: 'La Paz', a: 'Ciudad Constitución', km: 211, minuti: 154 },
        { da: 'Ciudad Constitución', a: 'Puerto Adolfo López Mateos', km: 64, minuti: 74, nelMioViaggio: 'about 3 hours from La Paz' },
      ],
      luoghi: [
        { nome: 'Ciudad Constitución', gps: [25.03222, -111.67028], nota: 'Fill up and withdraw cash here: in the villages on the bay there are few petrol stations and ATMs.', fonti: ['osm'] },
        { nome: 'Grey whales at Puerto Adolfo López Mateos', gps: [25.19278, -112.11056], biglietto: 'Panga roughly 1,500-2,000 MXN an hour for the whole boat, up to 6-8 people', nota: 'Official 2026 season from 1 January to 30 April (the 2027 date is still to be confirmed); the best period, with mothers and calves, is from mid-February to late March. The whales decide on contact: in the boat you stay seated. It pays to team up with other travellers at the pier.', fonti: ['posta-gris', 'osm'] },
        { nome: 'Puerto San Carlos', gps: [24.78958, -112.10768], nota: 'A 2025 offer quoted about 8,000 MXN for a boat of up to 8 people for six hours.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Adolfo López Mateos or Puerto San Carlos: simple lodgings and small motels 700-1,500 MXN, few of them, to be booked ahead. The tented camps on the islands of the bay are the upper range, sold as packages.',
      nota: 'Cash in pesos: in the villages cards hardly work.',
    },
    {
      numero: 10,
      titolo: 'Second lagoon trip and the road to Loreto',
      paginaSito: '/destinazioni/messico/loreto',
      racconto:
        "We went back to the lagoon at dawn, when it is flat. Then we crossed the peninsula again towards the Sea of Cortez: from Ciudad Constitución to Loreto the road climbs into the Sierra de la Giganta and comes down to the sea, with few petrol stations and some tight bends. Loreto is a Pueblo Mágico founded in 1697 by the Jesuits: the Misión de Nuestra Señora de Loreto was the first in the Californias. The centre is small and tidy, with a quiet malecón; in the evening you book tomorrow's trip at the harbour, where the lancheros have their stands.",
      tratte: [
        { da: 'Puerto Adolfo López Mateos', a: 'Ciudad Constitución', km: 64, minuti: 74 },
        { da: 'Ciudad Constitución', a: 'Loreto', km: 148, minuti: 107, nelMioViaggio: 'lagoon to Loreto 3 to 3½ hours with the fuel stop' },
      ],
      luoghi: [
        { nome: 'Misión de Nuestra Señora de Loreto', indirizzo: 'Calle Salvatierra, Loreto', biglietto: 'Free entry', gps: [26.01043, -111.34336], fonti: ['osm'] },
        { nome: 'Museo de las Misiones', orari: 'Tuesday to Saturday 9-15, closed on Sundays and Mondays', biglietto: '145 MXN for foreigners (2026)', gps: [26.01028, -111.34366], nota: 'Next to the church, on the history of the Jesuits in Baja California.', fonti: ['osm'] },
        { nome: 'Loreto Malecón', gps: [26.01059, -111.33909], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Loreto historic centre, near the mission and the malecón: mid-range 1,200-2,500 MXN; resorts at Nopoló for the upper range.',
      nota: 'Fill up in Ciudad Constitución. At night on Baja roads you meet cows and goats: drive only in daylight.',
    },
    {
      numero: 11,
      titolo: 'Loreto: blue whale and Isla Coronado',
      paginaSito: '/destinazioni/messico/loreto',
      racconto:
        "The Parque Nacional Bahía de Loreto is one of the places in the Sea of Cortez where the blue whale, the largest animal that has ever lived, feeds in winter, together with fin whales and dolphins. Trips leave early in the morning from the malecón with authorised lancheros and last about five hours; the boats keep their distance according to the park rules. A sighting is not guaranteed. If you prefer a quieter day, go to Isla Coronado, white sand and snorkelling, or drive up to the Misión de San Javier in the sierra, among canyons and palm oases.",
      tratte: [{ da: 'Loreto', a: 'Misión de San Javier', km: 38, minuti: 42, nelMioViaggio: 'about an hour and a half: mountain road' }],
      luoghi: [
        { nome: 'Blue whale, Parque Nacional Bahía de Loreto', gps: [25.86417, -111.12167], biglietto: 'From about 3,000 MXN per person, plus the park wristband if not included', nota: 'Season from mid-January to late March. Keep a second day to try again.', fonti: ['osm'] },
        { nome: 'Isla Coronado', gps: [26.11792, -111.27352], biglietto: 'About $70 per person (about 1,250 MXN), park wristband not included', nota: 'Half a day by boat.', fonti: ['osm'] },
        { nome: 'Misión de San Javier', gps: [25.8606, -111.5439], nota: "Eighteenth-century stone mission in a small village, with an ancient olive grove behind the church; paved road, there and back in half a day. Approximate coordinates.", fonti: [] },
      ],
      mangiare: [
        { nome: 'Seafood restaurants on the malecón', cosa: 'Almejas chocolatas and fish of the day (places not recorded)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Loreto, centre.',
      costiNoti: ['Blue whale from 3,000 MXN', 'Isla Coronado about $70'],
    },
    {
      numero: 12,
      titolo: 'From Loreto to Todos Santos',
      paginaSito: '/destinazioni/messico/todos-santos',
      racconto:
        "This is the long leg of the road trip, south on the Transpeninsular and past La Paz to Todos Santos, on the Pacific: we set off early to arrive in daylight. After La Paz the road crosses the desert and reaches the ocean right on the Tropic of Cancer. Along the way there are military checkpoints, quick ones, where you show your documents and sometimes the boot. Todos Santos is another Pueblo Mágico, with colonial houses, galleries and cafés; you can walk around it in an hour. In the evening we had dinner in the centre.",
      tratte: [
        { da: 'Loreto', a: 'La Paz', km: 358, minuti: 260 },
        { da: 'La Paz', a: 'Todos Santos', km: 85, minuti: 72, nelMioViaggio: 'about 5½ hours in all, plus stops' },
      ],
      luoghi: [
        { nome: 'Misión de Nuestra Señora del Pilar', biglietto: 'Free entry', gps: [23.44978, -110.22557], fonti: ['osm'] },
        { nome: 'Hotel California', indirizzo: 'Calle Juárez, Todos Santos', gps: [23.44892, -110.22568], nota: 'The link with the Eagles song exists only in legend.', fonti: ['osm'] },
        { nome: 'Playa La Pastora and Playa Las Palmas', gps: [23.38987, -110.21273], nota: 'For sunset, for looking only: currents and breakers make swimming dangerous.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Dinner in the centre of Todos Santos', cosa: 'Place not recorded', stato: 'usato', fonti: [] },
      ],
      dormire: 'Historic centre of Todos Santos: small boutique hotels 2,000-5,000 MXN and a few budget guesthouses; cheaper than Cabo.',
      nota: 'Fill up at every opportunity and keep water in the car: between towns there are long stretches without services. Documents at hand for the checkpoints.',
    },
    {
      numero: 13,
      titolo: 'Playa Cerritos and the turtles',
      paginaSito: '/destinazioni/messico/todos-santos',
      racconto:
        "In the morning we went to Playa Cerritos, 15 minutes south, the only beach in the area where you can swim reasonably safely and take surf lessons: the schools rent boards and wetsuits on the beach, and early in the morning the waves are better suited to beginners. At sunset, in the hatching seasons, the Todos Santos conservation projects release turtles born in their nurseries into the sea, for a small donation: the dates depend on the hatchings and you ask in town. The free afternoon is for galleries and cafés.",
      tratte: [{ da: 'Todos Santos', a: 'Playa Cerritos', km: 16, minuti: 20 }],
      luoghi: [
        { nome: 'Playa Cerritos', gps: [23.32964, -110.17617], nota: 'Parking on the beach. Swim near the lifeguards and away from the rocks, where the currents are stronger.', fonti: ['osm'] },
        { nome: 'Turtle release', biglietto: 'Small cash donation', nota: 'With local projects, such as Tortugueros Las Playitas north of town. Do not touch the hatchlings and let them reach the water on their own; no flash or torches.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Todos Santos, centre.',
    },
    {
      numero: 14,
      titolo: 'Cabo San Lucas: El Arco and the humpbacks',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "After an hour's drive we reached Cabo San Lucas, the tip of the peninsula. By water taxi from the Marina or from Médano beach you go to El Arco, where the Sea of Cortez meets the Pacific, to the sea lion colony and to Playa del Amor; to go ashore, ask the boatman to come back at a set time. From December to April the waters off Cabo are full of humpback whales, with trips of two to three hours. Cabo is the most touristy and expensive part of the trip, with the Marina's nightlife.",
      tratte: [{ da: 'Todos Santos', a: 'Cabo San Lucas', km: 78, minuti: 71 }],
      luoghi: [
        { nome: 'Cabo San Lucas Marina', gps: [22.88251, -109.9105], nota: 'Timeshare sellers offer «free» trips in exchange for a half-day presentation: keep walking.', fonti: ['osm'] },
        { nome: 'El Arco and Playa del Amor', gps: [22.87602, -109.89456], biglietto: 'Water taxi, price to be agreed beforehand', nota: 'A trip of under an hour. Swim only on the Sea of Cortez side: Playa del Divorcio, on the Pacific, has very strong waves and currents.', fonti: ['osm'] },
        { nome: 'Humpback whale watching', biglietto: '$80-130 per person on shared boats (about 1,570-2,550 MXN at the 2 Dec 2026 rate); private boat for eight people about $700', nota: 'From December to April, most numerous between January and March. Paying in pesos is better.', fonti: ['cambio'] },
      ],
      mangiare: [],
      dormire: 'Many prefer San José del Cabo (mid-range 1,800-3,500 MXN); the resorts on the Corridor between the two towns often over 7,000 MXN; Cabo San Lucas for those who want nightlife.',
    },
    {
      numero: 15,
      titolo: 'San José del Cabo or Cabo Pulmo',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "For the last day there are two options. San José del Cabo is the colonial, quiet side of Los Cabos, with Plaza Mijares, the mission and the gallery district; on Thursday evenings, from November to June, there is the Art Walk. If you have the energy, go to Cabo Pulmo, about two hours north-east with the last stretch unpaved: a national park with the only hard coral reef in the Gulf of California, protected since 1995 and full of fish again. Snorkelling and diving only with operators from the village, in authorised areas.",
      tratte: [
        { da: 'Cabo San Lucas', a: 'San José del Cabo', km: 34, minuti: 32 },
        { da: 'San José del Cabo', a: 'Cabo Pulmo', km: 99, minuti: 125, nelMioViaggio: 'about 2 hours, last stretch unpaved' },
      ],
      luoghi: [
        { nome: 'San José del Cabo centre and gallery district', gps: [23.06211, -109.6948], nota: 'Art Walk on Thursday evenings from November to June.', fonti: ['osm'] },
        { nome: 'Cabo Pulmo National Park', gps: [23.44667, -109.40667], nota: 'Park wristband and trips with the local operators. No ATM in the village: bring cash, water and food. The dirt road can be driven in an ordinary car when dry.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'San José del Cabo: the airport is about twenty minutes away.',
    },
    {
      numero: 16,
      titolo: 'Departure from San José del Cabo',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "We returned the car at San José del Cabo airport, from where you fly to Mexico City with a connection to Europe, or via the United States. Between the car check, check-in and the connection it is best to allow at least four hours between flights. If you have the morning free, have a last swim or a breakfast by the sea in San José.",
      tratte: [
        { da: 'San José del Cabo', a: 'SJD Airport', km: 14, minuti: 14 },
        { da: 'San José del Cabo', a: 'Mexico City', km: 1550, minuti: 150, mezzo: 'flight', nelMioViaggio: 'straight-line distance; approximate duration' },
      ],
      luoghi: [
        { nome: 'Aeropuerto Internacional de Los Cabos (SJD)', gps: [23.1518, -109.7211], nota: 'Several terminals: check beforehand which one your flight leaves from. In the arrivals area and at the exit, timeshare sellers: ignore them. Fill up before you get there, there are few petrol stations near the airport; photos of the bodywork and a receipt when you return the car. Approximate coordinates.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'On the plane.',
      nota: 'At the airport two to three hours before international flights; Viaggiare Sicuri recommends three.',
    },
  ],
  mappa: {
    percorso: ['Mexico City', 'La Paz', 'Bahía Magdalena', 'Loreto', 'Todos Santos', 'Cabo San Lucas', 'San José del Cabo'],
    ritorno: ['San José del Cabo', 'Mexico City'],
    legenda: 'Solid line: the capital, the flight to La Paz and the road trip in Baja California Sur (Loreto-Todos Santos passes through La Paz again). Dashed line: return flight. Teotihuacán and Cabo Pulmo are day trips.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap); flights are shown with the straight-line distance. In Mexico City traffic can double the times; in Baja, stops, checkpoints and the rule of driving only in daylight all count.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'When to go, animal by animal',
      righe: [
        { voce: 'Grey whales', valore: 'In the Pacific lagoons; at Bahía Magdalena, official 2026 season from 1 January to 30 April (the 2027 dates are published in the Diario Oficial). The best time, with mothers and calves, is from mid-February to late March.', fonti: ['posta-gris'] },
        { voce: 'Whale shark', valore: 'Bay of La Paz, 2026-2027 season from 19 November 2026 to 30 April 2027. Trips only run when there are enough sharks in the refuge zone: in November 2026 they started late, and in past seasons there have been suspensions.', fonti: ['cronica-tb', 'zeta-tb'] },
        { voce: 'Blue whale', valore: 'Parque Nacional Bahía de Loreto, from mid-January to late March.' },
        { voce: 'Humpback whales', valore: 'Los Cabos, from December to April, most numerous between January and March.' },
        { voce: 'Sea lions', valore: 'Los Islotes all year round; in the summer breeding season the swimming rules are stricter.' },
        { voce: 'Month by month', valore: 'December and January: whale sharks and humpbacks, few grey whales, water at 20-22 °C. February and March: the peak months. April: warmer water, the whales leave. From May to October intense heat and hurricanes (peak August-October), no whales.' },
      ],
    },
    {
      titolo: 'Documents and entry',
      righe: [
        ...ingressoMessico,
        { voce: 'Driving licence', valore: 'To hire a car, the Farnesina recommends that Italian citizens carry an International Driving Permit together with their Italian licence; foreign car insurance policies are not valid in Mexico.', fonti: ['vs'] },
        { voce: 'Visitax', valore: 'Does not apply to this trip: it is a Quintana Roo tax (Cancún, Tulum), not a Baja one.' },
      ],
    },
    {
      titolo: 'Arrival and transport',
      righe: [
        { voce: 'From AICM', valore: 'Prepaid authorised taxi at the arrivals desks, about 300-450 MXN to Roma and Condesa, 30-60 minutes; Metrobús line 4 to the historic centre about 30 MXN; metro 5 MXN. Since March 2026 Uber and DiDi do not pick up inside the terminal.', fonti: ['vs'] },
        { voce: 'In the city', valore: 'Metro at 5 MXN, Metrobús and apps. No taxis hailed in the street: taxis de sitio, called by the hotel, or apps.', fonti: ['vs'] },
        { voce: 'Domestic flight', valore: 'Mexico City-La Paz about 2 hours 15 with Aeroméxico, Volaris and Viva, roughly 1,500-3,500 MXN. Volaris and Viva use AICM Terminal 1, Aeroméxico Terminal 2.' },
        { voce: 'Car in Baja', valore: 'Almost essential: Águila buses link the towns but not the lagoons or the beaches. Pick-up at La Paz airport, drop-off at San José del Cabo (check the one-way drop-off fee).' },
        { voce: 'Insurance', valore: 'Mexican third-party liability insurance is compulsory and often not included in the price on online platforms: ask for the total with insurance before you book. Roughly 900-1,800 MXN a day all in.' },
        { voce: 'Roads', valore: 'Never at night: livestock, no lights, carriageways without a hard shoulder. Military checkpoints on the Transpeninsular, routine and quick. Fill up whenever you can between Ciudad Constitución and Loreto and between Loreto and La Paz. At petrol stations check that the pump starts from zero.', fonti: ['vs'] },
        { voce: 'Roadside assistance', valore: 'Ángeles Verdes, 078.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money, phone, time',
      righe: [
        ...praticoMessico,
        { voce: 'Dollars', valore: 'In Los Cabos and at Baja agencies many prices are in dollars: paying in pesos is almost always better. ECB rate of 2 Dec 2026: 1 USD = 19.61 MXN.', fonti: ['cambio'] },
        { voce: 'Cash', valore: 'For the lagoon pangas, the cooperatives, petrol stations, villages and Cabo Pulmo (no ATM). Withdraw in La Paz, Ciudad Constitución and Loreto.' },
        { voce: 'SIM', valore: 'Telcel has the best coverage on the empty stretches of Baja; buy it at the airport or at an OXXO with your passport. Or an eSIM activated before you leave. Download offline maps.' },
        { voce: 'Time zone', valore: 'Mexico City is UTC-6 all year: 7 hours behind Italy in winter, 8 during Italian summer time (in 2027 from 28 March). Baja California Sur is UTC-7: one hour behind the capital, 8 and 9 hours behind Italy. Mexico no longer uses daylight saving time. Make sure you read the right time on your domestic flight ticket.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate',
      righe: [
        { voce: 'Mexico City', valore: 'February and March dry and sunny, cool nights. In the dry season, from November to May, air pollution peaks are high: take care if you have heart or respiratory problems.', fonti: ['vs'] },
        { voce: 'Baja California Sur', valore: 'In winter warm days and strong sun, cool evenings, sea at 20-22 °C; a north wind that sometimes cancels boat trips. Hurricanes possible from June to October.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Mexico City', valore: 'Pickpocketing on the metro, in bus terminals and in markets. Avoid Tepito and Iztapalapa and, outside the city, Ecatepec, Naucalpan and Ciudad Nezahualcóyotl.', fonti: ['vs'] },
        { voce: 'Baja California Sur', valore: 'Not among the areas requiring particular caution. Viaggiare Sicuri advises the utmost care in the state of Baja California, to the north (Tijuana, Ensenada), outside this itinerary. Here the main risks are the road at night, the Pacific currents and the sun.', fonti: ['vs'] },
        { voce: 'Sea', valore: 'On the open Pacific beaches between Todos Santos and Cabo you do not swim, except at Cerritos and in the coves mentioned. In Cabo, swim only on the Sea of Cortez side.' },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Altitude', valore: 'At 2,240 metres for the first two days: slow pace, plenty of water, little alcohol.' },
        { voce: 'Sun and boats', valore: 'Reef-safe sunscreen, a hat and plenty of water even in winter; a seasickness tablet before boat trips.' },
      ],
    },
    {
      titolo: 'With the animals',
      righe: [
        { voce: 'Operators', valore: 'For the whale shark, only providers authorised by CONANP and DGVS, which publish the list of boats and permits every season. Unauthorised tours cost less but do not respect distances and times, and risk having the boat seized.', fonti: ['posta-operatori'] },
        { voce: 'Whale shark', valore: 'No touching, minimum distance, no flash, small groups in turns of a few minutes.' },
        { voce: 'Grey whales', valore: 'In the panga you stay seated; you do not chase them or seek them out: if a mother comes close, it is her choice.' },
        { voce: 'Turtles', valore: 'Do not touch them, no flash or torches, stay behind the line set by the volunteers.' },
      ],
    },
    {
      titolo: 'Scams and hassles',
      righe: [
        { voce: 'Taxis', valore: 'In Mexico City only prepaid airport taxis, taxis de sitio or apps.', fonti: ['vs'] },
        { voce: 'Petrol stations', valore: 'Pump starting from zero; cash, counting the change out loud, or card without letting it out of your sight.' },
        { voce: 'Timeshares', valore: 'At San José del Cabo airport and in the Cabo San Lucas Marina, uniformed sellers offer free tours or discounts in exchange for a half-day presentation: keep walking.' },
        { voce: 'Car hire', valore: '«Surprise» insurance at the desk: always ask for the final price before you book.' },
        { voce: 'Pickpockets', valore: 'On the metro and in markets: backpack on your front, phone in a closed pocket.' },
      ],
    },
    {
      titolo: 'Food and drink',
      righe: [
        { voce: 'Mexico City', valore: 'Tacos al pastor, de suadero and de canasta; tamales and atole in the morning; quesadillas, which here may come without cheese (you have to ask); churros with chocolate; the Coyoacán and San Juan markets; mezcalerías in Roma. The chef-led restaurants of Polanco and Roma are booked weeks ahead.' },
        { voce: 'La Paz and the Sea of Cortez', valore: 'Battered tacos de pescado and de camarón, ceviche, aguachile, grilled almejas chocolatas, pescado zarandeado.' },
        { voce: 'Bahía Magdalena and Loreto', valore: 'The fishermen\'s catch, grilled or as ceviche, in family restaurants.' },
        { voce: 'Todos Santos and Los Cabos', valore: 'More international and expensive cooking; the street tacos of San José remain the simplest option.' },
        { voce: 'To drink', valore: 'Damiana, the Baja herbal liqueur; wines from the Valle de Guadalupe; local craft beers.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '12 days, without Loreto', valore: 'Four days in Mexico City, four in La Paz (with Bahía Magdalena there and back, leaving at dawn), one in Todos Santos and two in Los Cabos. You miss the blue whale, but drive much less.' },
        { voce: 'Laguna San Ignacio', valore: 'In the El Vizcaíno Biosphere Reserve, the lagoon with the closest encounters with grey whales: about four hours north of Loreto, a 2-3 day extension. Further north, near Guerrero Negro, Ojo de Liebre.' },
        { voce: 'The whole Transpeninsular', valore: 'From Tijuana or Ensenada to Cabo, about 1,700 km in three weeks; Viaggiare Sicuri advises the utmost care in the state of Baja California. Alternatively, the Baja Ferries ferry from Pichilingue to Mazatlán or Topolobampo.', fonti: ['vs'] },
        { voce: 'Off season', valore: 'From May to October, sea, desert and snorkelling without cetaceans, with intense heat and possible hurricanes between August and October; the whale shark returns between October and November.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Italian honorary consulate in La Paz', cosa: 'States of Baja California and Baja California Sur', indirizzo: 'Calle Marcelo Rubio 2030, entre Allende y Rosales, Col. Centro, 23000 La Paz', telefono: '+52 612 122 5728 · crconsulgurgo@hotmail.com', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Centro Médico ABC, Campus Observatorio', cosa: 'Mexico City, private, open 24 hours', indirizzo: 'Sur 136 n. 116, Col. Las Américas, Álvaro Obregón, 01120 CDMX', telefono: '+52 55 5230 8000', web: 'centromedicoabc.com', stato: 'ufficiale', fonti: ['abc'] },
      { nome: 'Central de Especialidades Médicas (Hospital Fidepaz)', cosa: 'La Paz, private, open 24 hours', indirizzo: 'Delfines 110, Col. Fidepaz, 23090 La Paz', telefono: '+52 612 124 0400', stato: 'non-provato', avviso: 'Address and phone number from unofficial directories: confirm them.', fonti: ['sa-lapaz'] },
      { nome: 'Hospiten San José del Cabo', cosa: 'Los Cabos, private hospital', indirizzo: 'Paseo de Las Misiones 266, Campo de Golf Fonatur, 23400 San José del Cabo', telefono: '+52 624 105 8550', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-sjc'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Bookings and admissions',
      voci: [
        { nome: 'CONANP, Descubre ANP', cosa: 'Playa Balandra time slots and protected area wristbands', web: 'descubreanp.conanp.gob.mx', stato: 'ufficiale', fonti: ['posta-balandra'] },
        { nome: 'Museo Frida Kahlo', cosa: 'Timed online tickets', web: 'museofridakahlo.org.mx', stato: 'ufficiale', fonti: ['frida'] },
        { nome: 'INAH, Lugares', cosa: 'Opening hours and fees for Teotihuacán, Templo Mayor, Anthropology Museum', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-teoti'] },
        { nome: 'CMLL, Arena México', cosa: 'Lucha libre calendar and tickets', web: 'cmll.com', stato: 'usato', fonti: [] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Aeroméxico, Volaris, Viva', cosa: 'Mexico City-La Paz flight and return from San José del Cabo', stato: 'usato', fonti: [] },
        { nome: 'Ángeles Verdes', cosa: 'Free roadside assistance on federal highways', telefono: '078', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Baja Ferries', cosa: 'Ferries from Pichilingue to Mazatlán and Topolobampo (variation)', web: 'bajaferries.com', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Official information',
      voci: [
        { nome: 'Viaggiare Sicuri and Dove Siamo nel Mondo', cosa: 'Farnesina travel advice and trip registration for Italian citizens', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Mexico City' },
      { voce: 'Taxi AICM-Condesa', costo: '300-450 MXN' },
      { voce: 'Teotihuacán', costo: '210 MXN' },
      { voce: 'Anthropology Museum', costo: '210 MXN' },
      { voce: 'Casa Azul', costo: '320 MXN' },
      { voce: 'Trajinera at Xochimilco', costo: '600-700 MXN an hour', nota: 'per boat, rough guide' },
      { voce: 'Flight Mexico City-La Paz', costo: '1,500-3,500 MXN', nota: 'rough guide' },
      { voce: 'Car with compulsory insurance', costo: '900-1,800 MXN a day', nota: 'rough guide, plus petrol' },
      { voce: 'Whale shark', costo: '1,500-2,500 MXN', nota: 'plus wristband, 215 MXN in 2025-2026' },
      { voce: 'Balandra', costo: '120 MXN' },
      { voce: 'Espíritu Santo', costo: '2,500-3,500 MXN', nota: 'park fee if not included' },
      { voce: 'Panga for the grey whales', costo: '1,500-2,000 MXN an hour', nota: 'per boat, up to 6-8 people' },
      { voce: 'Blue whale', costo: 'from 3,000 MXN' },
      { voce: 'Humpbacks at Cabo', costo: '$80-130', nota: 'shared boats' },
      { voce: 'Hotels, 15 nights', nota: 'in high season; Los Cabos is the most expensive stop' },
      { voce: 'Daily spending per person', costo: '1,500-2,200 MXN budget · 3,000-4,500 mid-range · over 7,000 upmarket', nota: 'about €70-105 · €140-210 · over €330; shared double room, car split between two, flights excluded' },
    ],
    nota: 'INAH and Casa Azul fees are the official 2026 ones; Balandra from the 2026 local press; the other figures are estimates from the trip programme, to be checked again. In Baja it is hard to go below the budget range because of the car and the boats.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity', 'Printouts of accommodation and outbound flight', 'Italian driving licence and International Driving Permit', 'Credit card for the car deposit', 'Health insurance policy', 'Casa Azul and Balandra bookings', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Layers and a light jacket for the evenings in Mexico City', 'Sweatshirt or windbreaker for the boat', 'Swimsuit, towel and shorty wetsuit (or hire one)', 'Hat, sunglasses', 'Comfortable shoes for the city and water sandals'] },
    { gruppo: 'Sea and car', voci: ['Mask and snorkel', 'Reef-safe sunscreen', 'Waterproof phone pouch', 'Water bottle and a supply of water in the car', 'Offline maps', 'Cash in pesos in small notes'] },
    { gruppo: 'Health', voci: ['Seasickness remedies', 'Anti-diarrhoeal and stomach protector', 'Insect repellent', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'Fill it up, please', loc: 'lleno, por favor' },
        { it: 'Does the price include insurance?', loc: '¿el precio incluye el seguro?' },
        { it: 'What time does the boat leave?', loc: '¿a qué hora sale la lancha?' },
      ],
    },
    {
      gruppo: 'On the boat and at the beach',
      frasi: [
        { it: 'Grey whale', loc: 'ballena gris' },
        { it: 'Whale shark', loc: 'tiburón ballena' },
        { it: 'Sea lion', loc: 'lobo marino' },
        { it: 'Can you swim here?', loc: '¿se puede nadar aquí?' },
        { it: 'The park wristband', loc: 'el brazalete' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'Not too spicy', loc: 'que no pique mucho' },
        { it: 'No ice', loc: 'sin hielo' },
        { it: 'Fish tacos', loc: 'tacos de pescado' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Mexico City and Baja California Sur', path: '/viaggi/messico-cdmx-baja-california' },
    { titolo: 'Mexico City', path: '/destinazioni/messico/citta-del-messico' },
    { titolo: 'La Paz and Espíritu Santo', path: '/destinazioni/messico/la-paz-baja' },
    { titolo: 'Bahía Magdalena', path: '/destinazioni/messico/bahia-magdalena' },
    { titolo: 'Loreto', path: '/destinazioni/messico/loreto' },
    { titolo: 'Todos Santos', path: '/destinazioni/messico/todos-santos' },
    { titolo: 'Los Cabos', path: '/destinazioni/messico/los-cabos' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Wildlife seasons, Balandra time slots and boat trip prices change every year: check the official sources before you book.',
  nonVerificato: [
    'Official 2027 dates of the grey whale season at Bahía Magdalena (in 2026: 1 January-30 April)',
    '2026-2027 cost of the whale shark wristband (215 MXN is the 2025-2026 figure)',
    'CONANP fee for Espíritu Santo and the Parque Nacional Bahía de Loreto',
    'Boat trip prices (whale shark, Espíritu Santo, panga, blue whale, humpbacks): estimates from the trip and operators\' price lists',
    '2026 fees for the Torre Latinoamericana, Palacio de Bellas Artes and Arena México',
    'Whether climbing the pyramids at Teotihuacán is allowed at the end of 2026',
    'Cost of the hire car with insurance and the drop-off fee at San José del Cabo',
    'Phone number and address of the private hospital in La Paz (from unofficial directories)',
    'Coordinates of La Paz and San José del Cabo airports and of the Misión de San Javier: approximate, check them on the map',
    'Names of hotels and restaurants: not recorded on the trip',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'chilango', titolo: 'Chilango, 2026 INAH fees (7 Jan 2026)', url: 'https://www.chilango.com/que-hacer/arte-y-cultura/precios-de-entrada-museos-cdmx-zonas-arqueologicas-del-pais-2026/' },
    { id: 'inah-teoti', titolo: 'INAH, Lugares: Teotihuacán archaeological zone', url: 'https://lugares.inah.gob.mx/en/fut-cultura/6731' },
    { id: 'poresto-teoti', titolo: 'Por Esto, Teotihuacán reopens after the shooting, Pyramid of the Moon closed (22 Apr 2026)', url: 'https://www.poresto.com/mexico/2026/4/22/reabre-teotihuacan-tras-balacera-con-fuerte-operativo-filas-largas-baja-afluencia-y-cierre-en-la-piramide-de-la-luna.amp.html' },
    { id: 'frida', titolo: 'Museo Frida Kahlo, official tickets', url: 'https://boletos.museofridakahlo.org.mx/en/tickets/museo-frida-kahlo-cdmx' },
    { id: 'cronica-tb', titolo: 'Crónica, whale shark season opens in La Paz, 19 Nov 2026-30 Apr 2027 (22 Nov 2026)', url: 'https://www.cronica.com.mx/nacional/2026/11/22/arranca-temporada-del-tiburon-ballena-en-la-paz-baja-california/' },
    { id: 'zeta-tb', titolo: 'Zeta Tijuana, whale shark: trips postponed for lack of sharks (Nov 2026)', url: 'https://zetatijuana.com/2026/11/por-falta-de-ejemplares-retrasan-avistamiento-y-nado-con-el-tiburon-ballena/' },
    { id: 'posta-operatori', titolo: 'Posta BCS, how to recognise an authorised whale shark operator', url: 'https://www.posta.com.mx/bcs/como-saber-si-un-operador-esta-autorizado-para-tours-de-tiburon-ballena-en-la-paz/vl2128562' },
    { id: 'posta-balandra', titolo: 'Posta BCS, Playa Balandra: how much it costs and where to pay', url: 'https://www.posta.com.mx/bcs/playa-balandra-2025-cuanto-cuesta-entrar-y-donde-pagar-la-entrada/vl2108485' },
    { id: 'meteored-balandra', titolo: 'Meteored, how to visit Playa Balandra (2026)', url: 'https://www.meteored.com.ar/noticias/ocio/donde-queda-y-como-visitar-playa-balandra-la-unica-playa-de-america-latina-que-entro-al-top-10-mundial-de-playas.html' },
    { id: 'posta-gris', titolo: 'Posta BCS, 2026 grey whale festival and season', url: 'https://www.posta.com.mx/bcs/planeas-ver-ballenas-en-bcs-asi-sera-el-festival-de-la-ballena-gris-2026/vl2152244' },
    { id: 'abc', titolo: 'Centro Médico ABC, locations', url: 'https://centromedicoabc.com/en/foreign-patients' },
    { id: 'sa-lapaz', titolo: 'Sección Amarilla, hospitals and clinics in La Paz', url: 'https://www.seccionamarilla.com.mx/mapas/hospitales,-sanatorios-y-clínicas/baja-california-sur/la-paz/1' },
    { id: 'hospiten-sjc', titolo: 'Hospiten San José del Cabo', url: 'https://hospiten.com/en/hospitals/hospiten-san-jose-del-cabo' },
  ],
}
