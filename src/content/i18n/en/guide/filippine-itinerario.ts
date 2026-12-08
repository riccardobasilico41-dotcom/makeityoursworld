import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/filippine-itinerario.ts.
 *
 * PDF guide «Philippines». The route comes from src/content/viaggi/74-filippine-itinerario.md
 * (18 days: Manila, El Nido, Coron, Moalboal, Bohol, Siargao). Trip made by Rick (confirmed
 * by the author): the guide stays in guide voice and adds no memories the markdown does not tell.
 *
 * Entry rules, embassy and health: Viaggiare Sicuri (page updated 24 Mar 2026), read on 3 Dec 2026.
 * Prices of tours, ferries and vans: indicative, from the site's pages (October 2026), except where
 * there is a source. Road distances and times: OSRM on OpenStreetMap (optimistic: see notaTempi).
 * Flights and ferries: straight-line distance and times from the trip. Coordinates: OpenStreetMap,
 * taken from src/content/destinazioni/filippine.ts.
 */

export const guidaFilippineItinerario: Guida = {
  slug: 'filippine-itinerario',
  tripSlug: 'filippine-itinerario',
  paese: 'Philippines',
  titolo: 'Philippines',
  sottotitolo:
    'El Nido, Coron, Moalboal, Bohol and Siargao: eighteen days of islands, boats and short flights, with everything you need to do it again.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'The Philippines is travelled from one island to the next. This tour links five of them without doubling back: Palawan with the lagoons of El Nido and the lakes and wrecks of Coron, the Visayas with the sardines of Moalboal and the hills of Bohol, and finally Siargao, the surfers\' island on the Pacific.',
    'It is a sea trip: almost every day there is a boat, some snorkelling or a dive. It asks you to accept a few surprises, because ferries and flights stop with the sea and the weather. This guide lines up legs, times, coordinates, indicative prices, official contacts and the things to sort out before you leave.',
    'Entry, safety and contacts were rechecked in December 2026. Prices of tours, boats and ferries change from operator to operator and from one month to the next: they are marked as indicative, and what could not be verified is on the «To be checked» page.',
  ],
  cosaInPiu: [
    'A page for every stop with flights, ferries, vans and roads, minutes and kilometres, GPS coordinates and a QR code to the website page',
    'eTravel: the free arrival form, to be done only on the official website',
    'The 2026 changes to domestic flights: the propeller planes for El Nido, Coron and Siargao now leave from Clark, no longer from Manila',
    'Typhoons and seasons month by month, with a spare day where it is needed',
    'Environmental fees, lagoon entrance fees and what to ask before paying for a tour',
    'Emergency numbers, the Embassy in Taguig, hospitals in Manila, Cebu, Palawan and Bohol',
    'Budget sheet in pesos at the ECB rate, packing list, Filipino phrasebook with pronunciation',
  ],
  tappe: [
    { nome: 'Manila', gps: [14.5547, 121.0244], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Puerto Princesa', gps: [9.742, 118.759], giorno: 'Day 2', etichetta: 'sinistra' },
    { nome: 'El Nido', gps: [11.18, 119.393], giorno: 'Days 2-4', etichetta: 'sinistra' },
    { nome: 'Coron', gps: [12.0051, 120.2047], giorno: 'Days 5-7', etichetta: 'sopra' },
    { nome: 'Cebu', gps: [10.2939, 123.9014], giorno: 'Day 8 · Day 11', etichetta: 'destra' },
    { nome: 'Moalboal', gps: [9.9466, 123.3662], giorno: 'Days 8-10', etichetta: 'sinistra' },
    { nome: 'Bohol · Panglao', gps: [9.5485, 123.7734], giorno: 'Days 11-13', etichetta: 'sotto' },
    { nome: 'Siargao', gps: [9.786, 126.158], giorno: 'Days 14-18', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Manila',
      racconto:
        'You land at Manila\'s Ninoy Aquino airport. With an evening arrival it is best to sleep near the airport, in Pasay, or in Makati, and set off the next day on the first domestic flight. On a sea trip Manila is a transit stop; if you arrive in the morning you can spend a few hours in Intramuros, the fortified Spanish quarter, with the San Agustín church, a UNESCO World Heritage Site, and Fort Santiago. Before leaving the airport you sort out three things: a SIM or eSIM, a few thousand pesos from a bank ATM, and the terminal for the next day\'s flight.',
      tratte: [],
      senzaStrada:
        'From the airport: Grab from the signposted pick-up area, about 300-500 PHP to Makati; yellow airport taxis with a meter, about 400-600 PHP; UBE Express bus to Pasay and Makati, 150-200 PHP. Pasay is 15-30 minutes away, Makati 30-60, more in traffic. Avoid the white taxis without a meter and the «fixed-price rides» offered in arrivals.',
      luoghi: [
        {
          nome: 'Intramuros and San Agustín church',
          indirizzo: 'General Luna St., Intramuros, Manila',
          gps: [14.5889, 120.9752],
          nota: 'You get around on foot or by calesa. Shoulders and knees covered in church.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Pasay near the airport or Makati, mid-range hotels 50-90 € (trip page).',
      nota: 'Manila\'s terminals are far apart in the traffic: check which one the flight to Puerto Princesa leaves from.',
    },
    {
      numero: 2,
      titolo: 'Flight to Puerto Princesa and van to El Nido',
      paginaSito: '/destinazioni/filippine/el-nido',
      racconto:
        'With the morning flight you reach Puerto Princesa, the capital of Palawan, and from there a shared van heads north: five to six hours among rice fields and mountains, with a lunch stop. Vans are booked online or at the airport exit; better one that leaves early, so as not to arrive in the dark. You reach El Nido in the late afternoon, in time for sunset over Bacuit Bay from Corong-Corong. In town you pay the environmental fee and book the tours for the following days.',
      tratte: [
        { da: 'Manila', a: 'Puerto Princesa', km: 590, minuti: 80, mezzo: 'flight' },
        { da: 'Puerto Princesa Airport', a: 'El Nido', km: 268, minuti: 250, mezzo: 'shared van', nelMioViaggio: '5-6 hours with the stop' },
      ],
      luoghi: [
        {
          nome: 'El Nido environmental fee (ETDF)',
          biglietto: '400 PHP per person, valid 10 days, cash only',
          nota: 'It is not included in tours booked online. Keep the receipt: they ask for it on every boat trip.',
          fonti: ['wikivoyage-elnido', 'suroy-elnido'],
        },
        {
          nome: 'Corong-Corong',
          gps: [11.16515, 119.39849],
          nota: '5-10 minutes by tricycle from town, the quietest area, facing the sunset.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'El Nido town, handy for tours and restaurants but noisy (guesthouses 20-40 €), or Corong-Corong, calmer (hotels 60-110 €).',
      nota: 'The last stretch of road is full of bends: if you get car sick, sit at the front. Since 29 Mar 2026 the direct flights to El Nido (Lio airport) no longer leave from Manila but from Clark, Cebu and other airports.',
      costiNoti: ['Manila-Puerto Princesa flight roughly 40-90 €', 'Van to El Nido roughly 600-800 PHP', 'ETDF 400 PHP'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'El Nido: the lagoons and the hidden beaches',
      paginaSito: '/destinazioni/filippine/el-nido',
      racconto:
        'On the first day Tour A, the one with the lagoons of Miniloc island: you cross the Big Lagoon by kayak between limestone walls, you reach the Secret Lagoon through a gap in the rock, lunch is cooked on board and eaten on a beach. On the second day Tour C, further out: Hidden Beach, Secret Beach and the Matinloc shrine, with snorkelling around Helicopter Island. In the afternoon, by tricycle or scooter, Nacpan: four kilometres of pale sand and palm trees for the last sunset. Tour C is the first to be cancelled in rough seas; in that case you fall back on B or D.',
      tratte: [
        { da: 'El Nido', a: 'Nacpan Beach', km: 20, minuti: 45, mezzo: 'tricycle or scooter' },
      ],
      luoghi: [
        {
          nome: 'Tour A: Big Lagoon and Secret Lagoon (Miniloc)',
          orari: 'Departure mid-morning, back in the late afternoon. Big Lagoon in time slots from 7:00 to 16:00, with limited numbers',
          biglietto: 'Tour roughly 1,200-1,800 PHP with lunch; Big Lagoon entrance 200 PHP and kayak extra',
          gps: [11.15474, 119.32087],
          nota: 'Agencies book the slot: fix the tour the day before. Since 2018 the Small Lagoon has been part of Tour D, and is not visited on the same day as the Big Lagoon.',
          fonti: ['wikivoyage-elnido', 'rappler-lagune', 'osm'],
        },
        {
          nome: 'Tour C: Hidden Beach, Secret Beach and Matinloc',
          biglietto: 'Roughly 1,400-1,800 PHP with lunch',
          gps: [11.18984, 119.28221],
          nota: 'You swim into Secret Beach through an opening in the rock: only in calm seas and following the guide.',
          fonti: ['osm'],
        },
        {
          nome: 'Nacpan Beach',
          biglietto: 'Free; return tricycle to be agreed, 1,000-1,500 PHP',
          gps: [11.32215, 119.42838],
          nota: 'Ask the tricycle to wait: on the way back it is hard to find one. Head back before dark.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'El Nido or Corong-Corong.',
      nota: 'Water shoes, your own mask, a dry bag. The tour price usually does not include entrance fees and kayaks: ask what is included before paying.',
      costiNoti: ['Tours A and C roughly 2,600-3,600 PHP in total, plus entrance fees'],
    },
    {
      numero: 5,
      titolo: 'Ferry to Coron',
      paginaSito: '/destinazioni/filippine/coron',
      racconto:
        'With the morning fast ferry, in three and a half to four hours, you reach Coron, among the islands of northern Palawan. Departures are cancelled in rough seas, more frequent between July and October and on days with a north-east wind. Coron Town, on Busuanga island, is a port town. In the late afternoon you climb Mount Tapyas, about seven hundred steps for the sunset over the bay, then go down by tricycle to the Maquinit hot springs, salt water at 40 °C among the mangroves.',
      tratte: [
        { da: 'El Nido', a: 'Coron', km: 150, minuti: 225, mezzo: 'fast ferry' },
      ],
      luoghi: [
        {
          nome: 'Mount Tapyas and Maquinit springs',
          biglietto: 'Tapyas free; Maquinit about 300 PHP; tricycle to be agreed',
          gps: [12.00511, 120.20466],
          nota: 'Take water up Tapyas: the steps are in the sun and crowded towards sunset.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Coron Town: guesthouses 20-40 €, hotels with a pool 50-90 € (trip page).',
      nota: 'Buy the ticket a few days ahead. At El Nido port you pay a small terminal fee and your luggage is weighed. Seasickness tablets.',
      costiNoti: ['El Nido-Coron ferry roughly 1,800-3,500 PHP depending on company and class'],
    },
    {
      numero: 6,
      fino: 7,
      titolo: 'Coron: the lakes, the lagoons and the wrecks',
      paginaSito: '/destinazioni/filippine/coron',
      racconto:
        'On the first day the classic trip: Kayangan Lake, with the viewpoint over the bay halfway up the stairs, Barracuda Lake, with fresh water on top of salt water, and the Twin Lagoon, which you cross by swimming under a rock or over a ladder. Kayangan is on Coron island, land of the Tagbanua, who manage access with strict rules. On the second day, for those with a diving certification, two dives on the Japanese ships sunk in September 1944; snorkellers stop at the Skeleton Wreck, a few metres down. Alternatively, the sand islands of Malcapuya, Banana and Bulog Dos.',
      tratte: [],
      senzaStrada: 'Days on the boat from Coron Town. Leave early to reach Kayangan before the other boats.',
      luoghi: [
        {
          nome: 'Kayangan Lake',
          biglietto: 'About 300 PHP, cash, separate from the tour',
          gps: [11.95381, 120.22312],
          nota: 'A life jacket is mandatory in the water. Go easy on sun cream before getting in.',
          fonti: ['osm'],
        },
        {
          nome: 'Barracuda Lake',
          biglietto: 'About 200-250 PHP',
          gps: [11.95637, 120.21684],
          fonti: ['osm'],
        },
        {
          nome: 'Twin Lagoon',
          biglietto: 'About 200 PHP',
          gps: [11.94775, 120.20956],
          fonti: ['osm'],
        },
        {
          nome: 'Japanese wrecks of Coron Bay',
          biglietto: 'Two dives roughly 4,000-5,500 PHP with equipment',
          gps: [11.94129, 120.19193],
          nota: 'For the deep wrecks you need at least the Advanced certification, penetrations only with training. Ask about the guide-to-diver ratio and bring your certification logbook.',
          fonti: ['osm'],
        },
        {
          nome: 'Malcapuya island',
          biglietto: 'Sand islands tour roughly 2,000-2,800 PHP, entrance fees extra',
          gps: [11.79065, 120.11484],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Coron Town.',
      nota: 'No flying in the 24 hours after diving, and on day 8 you fly: the dives go on day 7, not on the morning of departure. The Philippines has no hyperbaric chambers outside Manila: get specific diving insurance.',
      costiNoti: ['Lakes tour roughly 1,500-2,500 PHP plus about 700-750 PHP of entrance fees'],
    },
    {
      numero: 8,
      titolo: 'Flight to Cebu and transfer to Moalboal',
      paginaSito: '/destinazioni/filippine/cebu-moalboal',
      racconto:
        'From Busuanga airport, about forty minutes by van from Coron Town, you fly to Cebu, the big city of the Visayas. Then by car or bus south-west to Moalboal, on the coast. At Panagsama Beach the reef starts right below the seafront restaurants, and the first snorkel is done by climbing down the ladder. White Beach, further north, is the sandy beach.',
      tratte: [
        { da: 'Coron (Busuanga)', a: 'Cebu', km: 470, minuti: 75, mezzo: 'flight' },
        { da: 'Cebu-Mactan Airport', a: 'Moalboal', km: 107, minuti: 110, mezzo: 'private car', nelMioViaggio: 'about 3 hours by car, 4 by bus' },
      ],
      luoghi: [
        {
          nome: 'Panagsama Beach',
          gps: [9.94663, 123.36615],
          nota: 'Guesthouses, restaurants and dive centres on the sea; mask and fins for hire along the road.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panagsama for the reef (guesthouses 20-35 €, resorts with diving 45-80 €) or White Beach for the beach.',
      nota: 'The Ceres bus leaves from Cebu South Bus Terminal, less than 250 PHP. A private car costs roughly 3,000-4,000 PHP and is more convenient with luggage.',
      costiNoti: ['Busuanga-Cebu flight roughly 50-110 €'],
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Moalboal: the sardines and Kawasan canyoneering',
      paginaSito: '/destinazioni/filippine/cebu-moalboal',
      racconto:
        'A few metres off the shore of Panagsama lives a shoal of millions of sardines, moving like a cloud: you swim into it with mask and fins, no boat needed, early in the morning. Along the same reef you often meet turtles. In the afternoon the boat to Pescador Island, with a coral wall. The next day is the most active of the trip: Kawasan canyoneering goes down the Matutinao river for a few hours, with jumps of 3 to 10 metres, all of them optional, slides and swimming stretches in turquoise water, all the way to the falls. It is done with a guide, helmet and life jacket.',
      tratte: [
        { da: 'Moalboal', a: 'Badian (Kawasan canyoneering)', km: 25, minuti: 35 },
      ],
      luoghi: [
        {
          nome: 'Panagsama sardine run',
          biglietto: 'Free, you pay for equipment hire',
          gps: [9.94663, 123.36615],
          nota: 'The middle of the day is crowded: early or in the late afternoon. Do not touch or chase the turtles.',
          fonti: ['osm'],
        },
        {
          nome: 'Pescador Island',
          biglietto: 'Boat roughly 1,500-2,500 PHP per boat',
          gps: [9.92303, 123.34346],
          fonti: ['osm'],
        },
        {
          nome: 'Kawasan Falls canyoneering',
          biglietto: 'Roughly 1,500-2,500 PHP with guide and transfer',
          gps: [9.802, 123.37394],
          nota: 'Closed water shoes, no valuables, a waterproof case for your phone. Leave early in the morning to avoid the crowds.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Moalboal.',
      nota: 'This itinerary does not include Oslob: there the whale sharks are fed to keep them close to the shore, a practice criticised by marine biologists.',
    },
    {
      numero: 11,
      titolo: 'From Moalboal to Bohol',
      paginaSito: '/destinazioni/filippine/bohol',
      racconto:
        'A transfer day. You go back to Cebu by car or bus and take the OceanJet fast ferry to Tagbilaran, on Bohol island: two hours at sea. From Tagbilaran it is half an hour to Panglao, the island linked by a bridge. There are no direct boats from Moalboal to Bohol; if you want to avoid Cebu city you go down to Oslob and take the bangka to Panglao, one departure a day in the late morning. On Panglao the liveliest area is Alona Beach.',
      tratte: [
        { da: 'Moalboal', a: 'Cebu (port)', km: 93, minuti: 120, mezzo: 'car or bus', nelMioViaggio: '3-4 hours' },
        { da: 'Cebu', a: 'Tagbilaran', km: 75, minuti: 120, mezzo: 'OceanJet fast ferry' },
        { da: 'Tagbilaran (port)', a: 'Alona Beach (Panglao)', km: 17, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'OceanJet Cebu-Tagbilaran',
          biglietto: 'Roughly 900-1,000 PHP in tourist class, 1,400-1,550 in business; fares changed several times in 2026 because of the fuel surcharge',
          web: 'oceanjet.net',
          nota: 'Ticket online or at the port a few days ahead. At the Cebu terminal the port fee and luggage over the allowance are paid separately.',
          fonti: [],
        },
        {
          nome: 'Alona Beach',
          gps: [9.54845, 123.77339],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panglao: guesthouses at Alona 25-40 €, resorts in the Dumaluan and Doljo bays 60-120 €.',
      costiNoti: ['Oslob-Panglao bangka about 1,000 PHP'],
    },
    {
      numero: 12,
      fino: 13,
      titolo: 'Bohol: Chocolate Hills, tarsiers and Balicasag',
      paginaSito: '/destinazioni/filippine/bohol',
      racconto:
        'On the first day the interior with a driver: the colonial churches of Baclayon and Loboc, restored after the 2013 earthquake, the Corella tarsier sanctuary, lunch on the Loboc river boats and, in the afternoon, the Chocolate Hills from the Carmen viewpoint, over a thousand conical limestone hills. The tarsier is nocturnal and sensitive: speak quietly and no flash. On the second day you head out by boat from Alona at dawn: in the channel you often see dolphins, then Balicasag, a small marine sanctuary with a coral wall and lots of turtles, and on the way back the sandbar of Virgin Island.',
      tratte: [
        { da: 'Alona Beach', a: 'Chocolate Hills (Carmen)', km: 69, minuti: 90, mezzo: 'car with driver' },
      ],
      luoghi: [
        {
          nome: 'Chocolate Hills, Carmen viewpoint',
          biglietto: 'Cash, at the ticket office: the increase to 150 PHP planned by the municipality has been suspended since September 2025',
          gps: [9.79877, 124.16734],
          nota: '214 steps up to the viewpoint.',
          fonti: ['osm'],
        },
        {
          nome: 'Philippine Tarsier Sanctuary, Corella',
          biglietto: 'At the ticket office',
          gps: [9.69153, 123.95256],
          nota: 'Run by a foundation. Avoid the roadside «sanctuaries» with caged tarsiers.',
          fonti: ['osm'],
        },
        {
          nome: 'Loboc river and colonial churches',
          gps: [9.63642, 124.03094],
          nota: 'Shoulders and knees covered in church. The Loboc lunch cruise is paid separately.',
          fonti: ['osm'],
        },
        {
          nome: 'Balicasag and Virgin Island',
          biglietto: 'Boat roughly 1,500-2,500 PHP per boat; extra, in cash, the sanctuary fee and the landing fee at Virgin Island',
          gps: [9.51729, 123.68438],
          nota: 'Boats leave Alona before six. They must not chase or surround the dolphins. At Balicasag you stay in the marked areas and do not walk on the coral.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panglao.',
      costiNoti: ['Car with driver for the day roughly 2,500-3,500 PHP', 'Two dives at Balicasag roughly 3,000-4,000 PHP'],
    },
    {
      numero: 14,
      titolo: 'Flight to Siargao',
      paginaSito: '/destinazioni/filippine/siargao',
      racconto:
        'There are no direct flights from Panglao to Siargao: you fly via Cebu, from where flights to Sayak airport take about an hour. From Sayak to General Luna, the surfers\' town, it takes about three quarters of an hour. In the evening, by scooter, a first ride out to the Cloud 9 boardwalk, the wave that made the island famous, for the sunset.',
      tratte: [
        { da: 'Bohol (Panglao)', a: 'Cebu', km: 90, minuti: 40, mezzo: 'flight, or ferry to Cebu' },
        { da: 'Cebu', a: 'Siargao (Sayak)', km: 260, minuti: 60, mezzo: 'flight' },
        { da: 'Sayak Airport', a: 'General Luna', km: 30, minuti: 45, mezzo: 'shared van' },
      ],
      luoghi: [
        {
          nome: 'Cloud 9',
          gps: [9.81333, 126.1644],
          nota: 'The spot for experienced surfers, with the wooden boardwalk over the reef: the place for sunset.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'General Luna: hostels and guesthouses 20-40 €, bungalows on Tourism Road 50-100 €.',
      nota: 'Leave a generous margin for the connection in Cebu: the flights to Siargao are small and affected by the weather. Scooter: photograph it before setting off, always wear a helmet, and no riding out of town in the evening.',
      costiNoti: ['Cebu-Siargao flight roughly 50-120 €', 'Van from the airport roughly 300-400 PHP', 'Scooter 350-500 PHP a day'],
    },
    {
      numero: 15,
      fino: 17,
      titolo: 'Siargao: islands, lagoon and surf',
      paginaSito: '/destinazioni/filippine/siargao',
      racconto:
        'On the first day island hopping half an hour from General Luna: Naked Island, a sandbar without a single tree, best at low tide; Daku, with the fishing village and a lunch of grilled fish; Guyam, a round islet with palm trees. On the second day north-west to Del Carmen, where the boat crosses the mangroves to Sugba Lagoon, then at low tide the Magpupungko rock pools, in Pilar: at high tide they disappear. On the last day a surf lesson on a beginners\' wave, at Jacking Horse or Pacifico depending on conditions, or else the road through the palm groves.',
      tratte: [
        { da: 'General Luna', a: 'Del Carmen (Sugba Lagoon)', km: 39, minuti: 60, mezzo: 'scooter or van' },
        { da: 'Del Carmen', a: 'Magpupungko (Pilar)', km: 45, minuti: 60, mezzo: 'scooter or van' },
      ],
      luoghi: [
        {
          nome: 'Naked, Daku and Guyam',
          biglietto: 'Shared tour roughly 1,500-2,200 PHP with lunch; island fees extra, a few dozen PHP',
          gps: [9.73486, 126.12593],
          nota: 'There is no shade on Naked Island: sun cream and hat.',
          fonti: ['osm'],
        },
        {
          nome: 'Sugba Lagoon',
          biglietto: 'Boat roughly 1,600-2,500 PHP per boat, plus the entrance fee',
          gps: [9.90631, 125.90029],
          nota: 'Access sometimes closes for maintenance: ask before setting off.',
          fonti: ['osm'],
        },
        {
          nome: 'Magpupungko rock pools',
          biglietto: 'Small entrance fee',
          gps: [9.87573, 126.1202],
          nota: 'Only at low tide: check the tide table. The rocks are slippery; no diving in where you cannot see the bottom.',
          fonti: ['osm'],
        },
        {
          nome: 'Jacking Horse',
          biglietto: 'Lesson with instructor and board roughly 500-1,000 PHP an hour',
          gps: [9.81469, 126.16336],
          nota: 'The reef under the waves is shallow and sharp: reef shoes or a shorty wetsuit, and fall flat. Cloud 9 and the reef waves are for experienced surfers.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'General Luna.',
      nota: 'The Sugba and Magpupungko loop by scooter is long: leave early and be back before dark, or take a van with a driver. On the last evening you pack and return the scooter.',
    },
    {
      numero: 18,
      titolo: 'Return from Siargao',
      racconto:
        'Morning flight from Siargao to Cebu and connection to Europe. There are no longer direct flights from Manila to Siargao: if you are leaving from Manila you go via Cebu or Clark. Between the arrival of the domestic flight and the international departure it is best to leave at least four to five hours, and if the ticket allows it, better to spend a night in Cebu or Manila.',
      tratte: [
        { da: 'General Luna', a: 'Sayak Airport', km: 30, minuti: 45, mezzo: 'van' },
        { da: 'Siargao', a: 'Cebu', km: 260, minuti: 60, mezzo: 'flight' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay, or one night in Cebu or Manila before the intercontinental flight.',
      nota: 'Van to the airport booked the day before, leaving an hour before check-in. Domestic flight baggage allowances are low: mask, fins and souvenirs can take you over the limit, and at the airport the excess costs more.',
    },
  ],
  mappa: {
    percorso: ['Manila', 'Puerto Princesa', 'El Nido', 'Coron', 'Cebu', 'Moalboal', 'Cebu', 'Bohol', 'Cebu', 'Siargao'],
    ritorno: ['Siargao', 'Cebu'],
    legenda: 'Solid line: flights, vans and ferries from Manila to Siargao, with the passages through Cebu. Dashed line: the return flight to Cebu. Coastlines not drawn.',
    notaTempi:
      'Roads: OSRM distances on OpenStreetMap; times are rounded up because OSRM does not account for traffic, tricycles and stops (on the trip, Puerto Princesa-El Nido 5-6 hours, Cebu-Moalboal 3-4 hours). Flights and ferries: straight-line distance and the companies\' indicative times, to be rechecked against the timetables on the day.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least six months\' remaining validity from the day of arrival.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'Not needed by Italian citizens for tourism up to 30 days: you get the stamp on arrival by showing your return ticket or onward ticket to another country. Airlines already check it at boarding in Italy. Eighteen days are within the limit.', fonti: ['vs'] },
        { voce: 'eTravel', valore: 'The electronic arrival form on the etravel.gov.ph website is mandatory, to be filled in within the 72 hours before departure. It gives you a QR code that they ask for at boarding and on arrival. It is free: the websites that charge for it are not needed.', fonti: ['vs', 'etravel'] },
        { voce: 'Currency', valore: 'You can bring up to 50,000 PHP and the equivalent of 10,000 dollars in foreign currency without declaring them.', fonti: ['vs'] },
        { voce: 'Medicines', valore: 'Only the quantity for the length of the trip, with a doctor\'s prescription in English stating the reason for the treatment.', fonti: ['vs'] },
        { voce: 'Drugs', valore: 'Very severe penalties even for minimal quantities, up to life imprisonment.', fonti: ['vs'] },
        { voce: 'Smoking', valore: 'Banned in most public places, outdoors too; vaping is also banned in many spaces.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'Vaccines', valore: 'None mandatory arriving from Italy; yellow fever only if arriving from or transiting through at-risk countries. Viaggiare Sicuri recommends polio (including a booster) and, after consulting your doctor, hepatitis A and B, typhoid and rabies.', fonti: ['vs'] },
        { voce: 'Dengue', valore: 'Present throughout the country, more so in the rainy season. The mosquito bites during the day, especially at dawn and dusk: always use repellent and wear long sleeves. With a fever, no aspirin before seeing a doctor.', fonti: ['vs'] },
        { voce: 'Water', valore: 'Only from sealed bottles, no ice of uncertain origin.', fonti: ['vs'] },
        { voce: 'Hospitals', valore: 'Public facilities are inadequate, private ones better but expensive, and they ask for a payment guarantee before treating you.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Essential, with medical expenses and medical repatriation, and with diving included if you dive: hyperbaric chambers only exist in private clinics in Manila.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Exchange rate', valore: 'On 2 Dec 2026 the ECB gave 1 € = 69.47 pesos. For 1,000 PHP count about 14.40 €.', fonti: ['bce'] },
        { voce: 'Cash', valore: 'On the islands you need it for boats, tricycles, environmental fees and entrance fees. In El Nido, Coron and Siargao ATMs are few, sometimes empty at weekends, and charge 250-500 PHP in fees: withdraw in Manila or Cebu.' },
        { voce: 'Cards', valore: 'Accepted in hotels, resorts and city restaurants.' },
        { voce: 'Money changers', valore: 'Avoid the street ones: better bank ATMs or exchange offices in shopping malls.' },
        { voce: 'Tours', valore: 'The displayed price often does not include environmental fees and entrance fees: ask what is included before paying.' },
      ],
    },
    {
      titolo: 'Getting around, phone, power',
      righe: [
        { voce: 'Domestic flights', valore: 'Cebu Pacific and Philippine Airlines; checked baggage often extra, more expensive at the airport than online. Low-cost airlines often change schedules: check your email the day before.' },
        { voce: 'Clark', valore: 'Since 29 Mar 2026 the propeller-plane flights to El Nido, Coron, Siargao and other smaller airports have moved from Manila airport to Clark airport.', fonti: ['suroy-elnido'] },
        { voce: 'Cities', valore: 'In Manila and Cebu there is Grab, for cars and taxis. Viaggiare Sicuri advises against urban public transport.', fonti: ['vs'] },
        { voce: 'On the islands', valore: 'Tricycles at a price to be agreed, scooters 350-500 PHP a day, tour boats.' },
        { voce: 'Driving licence', valore: 'The international driving permit (Vienna Convention model) is recognised. For a scooter you still need experience: it is the most common cause of accidents among tourists.', fonti: ['vs'] },
        { voce: 'SIM', valore: 'Smart, Globe and DITO at the airport, to be registered with your passport; eSIMs are common. On the islands and on boats the signal comes and goes.' },
        { voce: 'Power', valore: '220 V, 60 Hz, type A, B and C sockets: bring a universal adapter.' },
        { voce: 'Time zone', valore: 'UTC+8 all year round: 7 hours ahead of Italy in winter, 6 during Italian summer time.', fonti: ['vs'] },
        { voce: 'Dialling codes', valore: 'To call the Philippines from Italy 0063; to call Italy 0039.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate and typhoons',
      righe: [
        { voce: 'December-February', valore: 'Dry in Palawan and the Visayas, sea sometimes rough because of the north-east wind. Siargao is in its rainiest period. Christmas and New Year are the most expensive period.' },
        { voce: 'March-May', valore: 'The best period for this tour: dry everywhere, calm sea. April and May are the hottest months. Holy Week fills everything up.' },
        { voce: 'June-November', valore: 'Rainy and typhoon season, peaking between August and October. Viaggiare Sicuri reports frequent storms and typhoons from June to December. Boats and ferries stop, flights are cancelled.', fonti: ['vs'] },
        { voce: 'During a typhoon', valore: 'Follow PAGASA, the national weather agency, and the warning signals; the coast guard suspends departures. Keep a spare day before the international flight.', fonti: ['vs', 'pagasa'] },
        { voce: 'Volcanoes and earthquakes', valore: 'The country is on the Ring of Fire: for alerts there is PHIVOLCS.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety (December 2026)',
      righe: [
        { voce: 'Mindanao', valore: 'Viaggiare Sicuri advises against travel throughout Mindanao, with the exception of Siargao, which currently presents no concerns. Avoid the Sulu archipelago and the sea between southern Palawan and Sulu.', fonti: ['vs'] },
        { voce: 'Areas of caution', valore: 'The southern Visayas and north-east Luzon. In crowded places in the cities and the best-known tourist spots, including southern Cebu and Bohol, avoid large gatherings.', fonti: ['vs'] },
        { voce: 'Petty crime', valore: 'Pickpocketing and bag snatching, especially in some areas of Metro Manila: when out, carry a photocopy of your passport and the day\'s cash.', fonti: ['vs'] },
        { voce: 'The sea', valore: 'It is the real risk: currents, overloaded boats, departures with worsening weather. Only board boats with life jackets on board and give up when the coast guard suspends trips.' },
        { voce: 'Behaviour', valore: 'Never lose your temper or raise your voice; no political demonstrations; be wary of offers from taxi drivers and strangers.', fonti: ['vs'] },
        { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        { voce: 'Po', valore: '«Po» at the end of a sentence is a form of respect: «salamat po», thank you. It is used with older people or with those serving you.' },
        { voce: 'Churches', valore: 'Shoulders and knees covered; during mass visit in silence.' },
        { voce: 'Animals', valore: 'Turtles, dolphins and tarsiers are not to be touched or chased; no Oslob.' },
        { voce: 'Tips', valore: 'Not mandatory but appreciated by tour guides and boatmen.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '12 days', valore: 'Palawan and Bohol only: Manila, El Nido (3 nights), Coron (3 nights), flight to Bohol (3 nights), return.' },
        { voce: '14 days', valore: 'Up to day 13, returning from Bohol or Cebu. It is the version for December-February, when Siargao is rainy.' },
        { voce: 'Boat expedition', valore: 'Instead of the El Nido-Coron ferry, a 3-5 day expedition among the islands with nights in beach camps: it costs much more.' },
        { voce: 'For divers', valore: 'Two more days in Coron and, instead of Siargao, Malapascua (thresher sharks) or Anilao, near Manila, for macro.' },
        { voce: 'Port Barton', valore: 'One or two nights between Puerto Princesa and El Nido, quieter and cheaper.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (police, ambulance, fire brigade)', valore: '911', fonti: ['911'] },
      { voce: 'Philippine Red Cross', valore: '143', fonti: ['911'] },
      { voce: 'Embassy of Italy, out-of-hours emergency mobile', valore: '+63 917 537 5071', fonti: ['vs'] },
      { voce: 'Farnesina Crisis Unit (Italian Foreign Ministry)', valore: '+39 06 36225' },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Manila',
        cosa: 'Mon-Thu 8:00-16:30, Fri 8:00-14:30. Emergency mobile when closed: weekdays until 22:00, Saturdays, Sundays and public holidays 8:00-22:00',
        indirizzo: '5th floor, Tower B, 1 Campus Place, McKinley Hill, Taguig (Metro Manila)',
        telefono: '+63 2 8892 4531 · consolare.manila@esteri.it',
        web: 'ambmanila.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Makati Medical Center', cosa: 'Manila, Makati. Also recommended by Viaggiare Sicuri', indirizzo: '2 Amorsolo Street, Legaspi Village, Makati City', telefono: '+63 2 8888 8999', stato: 'ufficiale', fonti: ['fcdo-ospedali', 'vs'] },
      { nome: "St. Luke's Medical Center BGC", cosa: 'Manila, Taguig', indirizzo: '32nd Street corner Rizal Drive, Bonifacio Global City, Taguig', telefono: '+63 2 8789 7700', stato: 'ufficiale', fonti: ['fcdo-ospedali', 'vs'] },
      { nome: 'Chong Hua Hospital', cosa: 'Cebu city, private hospital with an international patient service', indirizzo: 'Don Mariano Cui St. corner J. Llorente St., Cebu City', telefono: '+63 32 255 8000', web: 'chonghua.com.ph', stato: 'ufficiale', fonti: ['chonghua'] },
      { nome: 'Adventist Hospital Palawan', cosa: 'Puerto Princesa, the nearest reference for El Nido and Coron', indirizzo: 'Junction 2, San Pedro, Puerto Princesa City', telefono: '+63 48 433 2156', stato: 'non-provato', avviso: 'Number taken from the city\'s emergency list; other sources give +63 48 433 1247.', fonti: ['puerto-emergenze'] },
      { nome: 'Ramiro Community Hospital', cosa: 'Bohol, Tagbilaran', indirizzo: '0139 Gallares Street, Poblacion II, Tagbilaran City', telefono: '+63 38 411 3515', stato: 'non-provato', avviso: 'Data from news sources and directories, not from an official website.', fonti: ['ramiro'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        { nome: 'eTravel', cosa: 'Electronic arrival form, free', web: 'etravel.gov.ph', stato: 'ufficiale', fonti: ['etravel'] },
        { nome: 'Bureau of Immigration', cosa: 'Entry and extensions of stay', indirizzo: 'Magallanes Drive, Intramuros, Manila', web: 'immigration.gov.ph', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'PAGASA', cosa: 'Typhoon forecasts and alerts', web: 'pagasa.dost.gov.ph', stato: 'ufficiale', fonti: ['pagasa'] },
        { nome: 'PHIVOLCS', cosa: 'Volcano and earthquake alerts', web: 'phivolcs.dost.gov.ph', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Viaggiare Sicuri', cosa: 'Up-to-date Philippines page (Italian Foreign Ministry)', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Transport',
      nota: 'Companies mentioned in the trip. Schedules and fares change often: check their websites close to departure.',
      voci: [
        { nome: 'Cebu Pacific', cosa: 'Domestic flights, including Cebu-Siargao and Busuanga', web: 'cebupacificair.com', stato: 'non-provato', fonti: [] },
        { nome: 'Philippine Airlines', cosa: 'Domestic and international flights', web: 'philippineairlines.com', stato: 'non-provato', fonti: [] },
        { nome: 'OceanJet', cosa: 'Cebu-Tagbilaran fast ferry', web: 'oceanjet.net', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Manila and Cebu-Italy', nota: 'no direct flights from Italy' },
      { voce: 'Domestic flights (4 legs)', costo: '200-400 €', nota: 'indicative, checked baggage extra' },
      { voce: 'Puerto Princesa-El Nido van', costo: '600-800 PHP' },
      { voce: 'El Nido environmental fee', costo: '400 PHP' },
      { voce: 'Tours A and C in El Nido', costo: '2,600-3,600 PHP', nota: 'plus entrance fees and kayaks' },
      { voce: 'El Nido-Coron ferry', costo: '1,800-3,500 PHP' },
      { voce: 'Coron lakes tour with entrance fees', costo: '2,200-3,250 PHP' },
      { voce: 'Two wreck dives (optional)', costo: '4,000-5,500 PHP' },
      { voce: 'Car Cebu-Moalboal', costo: '3,000-4,000 PHP', nota: 'per vehicle; bus less than 250 PHP' },
      { voce: 'Kawasan canyoneering', costo: '1,500-2,500 PHP' },
      { voce: 'OceanJet Cebu-Tagbilaran', costo: '900-1,000 PHP' },
      { voce: 'Driver in Bohol and boat to Balicasag', costo: '4,000-6,000 PHP', nota: 'per vehicle/boat, to be shared' },
      { voce: 'Island hopping and Sugba Lagoon in Siargao', costo: '3,100-4,700 PHP' },
      { voce: 'Surf lesson', costo: '500-1,000 PHP an hour' },
      { voce: 'Scooter (6-8 days)', costo: '350-500 PHP a day' },
      { voce: 'Accommodation (17 nights)', nota: '40-100 € a night per room in the mid range' },
      { voce: 'Meals', nota: '15-30 € a day; carinderias 2-4 €' },
      { voce: 'eSIM or SIM' },
    ],
    nota: 'Indicative prices from the trip pages (October 2026), to be rechecked. The trip estimates 1,600-2,600 € per person for two people over 18 days, international flights excluded.',
    cambio: 'ECB reference rate of 2 Dec 2026: 1 € = 69.47 PHP. For 1,000 PHP count about 14.40 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Passport with 6 months\' validity', 'Ticket out of the Philippines', 'eTravel QR code', 'Policy with medical expenses, repatriation and diving', 'Diving certification and logbook', 'Prescription in English for your medicines', 'Credit card and a spare one', 'Pesos withdrawn in Manila or Cebu', 'Photocopy of your passport', 'This guide, printed'],
    },
    {
      gruppo: 'Sea',
      voci: ['Your own mask', 'Water shoes', 'Dry bag', 'Waterproof phone case', 'Shorty wetsuit or rash guard', 'Reef-safe sun cream', 'Hat and sunglasses'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Light clothes', 'Long sleeves for sunset (mosquitoes)', 'Light rain jacket', 'Something covering shoulders and knees for churches', 'Sandals'],
    },
    {
      gruppo: 'Tech and health',
      voci: ['Universal adapter', 'Power bank', 'Offline maps', 'Repellent', 'Seasickness tablets', 'Personal medicines and first aid kit', 'Soft bag: domestic flight baggage allowances are low'],
    },
  ],
  lingua: {
    nome: 'Filipino (Tagalog), with pronunciation',
    pronuncia:
      'Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», o as in «not», u as in «rule»), «sci» sounds like «sh», and the accent marks the stressed syllable. Filipino is read almost as it is written. «ng» is nasal as in «sing», «mga» is read «manga». English is spoken almost everywhere; in the Visayas and on Siargao the home language is Cebuano, but Filipino is understood.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'ma-gan-dàng u-mà-ga', scritto: 'Magandang umaga' },
        { it: 'Good evening', loc: 'ma-gan-dàng ga-bì', scritto: 'Magandang gabi' },
        { it: 'Thank you', loc: 'sa-là-mat po', scritto: 'Salamat po', nota: 'in Cebuano «salamat» works just as well' },
        { it: 'You\'re welcome', loc: 'wa-làng a-nù-man', scritto: 'Walang anuman' },
        { it: 'Yes · No', loc: 'o-ò · hin-dì', scritto: 'Oo · Hindi' },
        { it: 'Excuse me', loc: 'pa-sèn-scia na po', scritto: 'Pasensya na po' },
        { it: 'Goodbye', loc: 'pa-àa-lam', scritto: 'Paalam' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'na-sà-an ang…?', scritto: 'Nasaan ang…?' },
        { it: 'The toilet', loc: 'ban-yo · si-àr', scritto: 'Banyo · CR', nota: 'CR, «comfort room», is the most common word' },
        { it: 'How much is it?', loc: 'mag-kà-no po?', scritto: 'Magkano po?' },
        { it: 'It\'s too expensive', loc: 'ma-hàl na-màn', scritto: 'Mahal naman' },
        { it: 'Do you speak English?', loc: 'ma-rù-nong ka bang mag-in-glès?', scritto: 'Marunong ka bang mag-Ingles?' },
        { it: 'I don\'t understand', loc: 'hin-dì ko na-ìin-tin-di-hàn', scritto: 'Hindi ko naiintindihan' },
        { it: 'Stop here, please', loc: 'pa-ra po', scritto: 'Para po', nota: 'to get off a tricycle or jeepney' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'tù-big', scritto: 'Tubig' },
        { it: 'No ice', loc: 'wa-làng ye-lo', scritto: 'Walang yelo' },
        { it: 'Delicious', loc: 'ma-sa-ràp', scritto: 'Masarap' },
        { it: 'The bill, please', loc: 'bil po', scritto: 'Bill po' },
        { it: 'Not spicy', loc: 'hin-dì ma-an-hàng', scritto: 'Hindi maanghang' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'tù-long!', scritto: 'Tulong!' },
        { it: 'Call a doctor', loc: 'tu-mà-waag ka ng dok-tòr', scritto: 'Tumawag ka ng doktor' },
        { it: 'Hospital', loc: 'o-spi-tàl', scritto: 'Ospital' },
        { it: 'Police', loc: 'pu-lìs', scritto: 'Pulis' },
        { it: 'I feel ill', loc: 'mas-sà-ma ang pa-kiràm-dam ko', scritto: 'Masama ang pakiramdam ko' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'i-sà', scritto: 'isa' },
    { it: '2', loc: 'da-la-wà', scritto: 'dalawa' },
    { it: '3', loc: 'tat-lò', scritto: 'tatlo' },
    { it: '4', loc: 'à-pat', scritto: 'apat' },
    { it: '5', loc: 'li-mà', scritto: 'lima' },
    { it: '6', loc: 'a-nìm', scritto: 'anim' },
    { it: '7', loc: 'pi-tò', scritto: 'pito' },
    { it: '8', loc: 'wa-lò', scritto: 'walo' },
    { it: '9', loc: 'si-yàm', scritto: 'siyam' },
    { it: '10', loc: 'sam-pù', scritto: 'sampu' },
    { it: '100', loc: 'san-dà-an', scritto: 'sandaan' },
    { it: '1,000', loc: 'san-li-bò', scritto: 'sanlibo', nota: 'for prices and times English or Spanish numbers are often used' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/filippine-itinerario' },
    { titolo: 'Philippines, the country overview', path: '/destinazioni/filippine' },
    { titolo: 'El Nido', path: '/destinazioni/filippine/el-nido' },
    { titolo: 'Coron', path: '/destinazioni/filippine/coron' },
    { titolo: 'Cebu and Moalboal', path: '/destinazioni/filippine/cebu-moalboal' },
    { titolo: 'Bohol and Panglao', path: '/destinazioni/filippine/bohol' },
    { titolo: 'Siargao', path: '/destinazioni/filippine/siargao' },
  ],
  consultate: 'Consulted on 3 Dec 2026. Prices, schedules and departures change: before paying, always check the official source.',
  nonVerificato: [
    'All prices of tours, boats, vans, El Nido-Coron and OceanJet ferries, dives, canyoneering and surf lessons: indicative, from the site\'s pages (October 2026), with no official price list',
    'Entrance fees for Kayangan, Barracuda and Twin Lagoon, set by the municipality and the Tagbanua: reported only by operators and blogs',
    'Fees for the Chocolate Hills and the tarsier sanctuary; schedule of the Oslob-Panglao bangka',
    'Domestic flight routes after the move to Clark on 29 Mar 2026: which airline flies to El Nido today and whether a Manila-Busuanga flight remains',
    'Phone numbers of the Adventist Hospital Palawan (two different numbers) and the Ramiro Community Hospital; hospitals in El Nido, Coron, Moalboal and Siargao',
    'Philippine Coast Guard numbers: differing and outdated sources',
    'Real road times: OSRM underestimates, the times in the table are rounded using those from the trip',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Philippines country page (updated 24 Mar 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PHL' },
    { id: 'etravel', titolo: 'eTravel, official portal', url: 'https://etravel.gov.ph/' },
    { id: 'bce', titolo: 'ECB, EUR/PHP reference exchange rate (2 Dec 2026)', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-php.en.html' },
    { id: 'pagasa', titolo: 'PAGASA, Philippine weather agency', url: 'https://www.pagasa.dost.gov.ph/' },
    { id: '911', titolo: 'Philstar, «Emergency? Just dial 911» (12 Sep 2025)', url: 'https://www.philstar.com/nation/2025/09/12/2472212/emergency-just-dial-911-dilg' },
    { id: 'fcdo-ospedali', titolo: 'UK Government, doctors and medical facilities in the Philippines (updated 5 Feb 2024)', url: 'https://www.gov.uk/government/publications/philippines-list-of-medical-facilities/philippines-medical-facilities' },
    { id: 'chonghua', titolo: 'Chong Hua Hospital, contacts', url: 'https://chonghua.com.ph/contact/' },
    { id: 'puerto-emergenze', titolo: 'City of Puerto Princesa, emergency numbers', url: 'https://puertoprincesa.ph/city-emergency-contacts/' },
    { id: 'ramiro', titolo: 'Bohol Chronicle, Ramiro Community Hospital', url: 'https://boholchronicle.com.ph/?p=84348' },
    { id: 'wikivoyage-elnido', titolo: 'Wikivoyage, El Nido (ETDF fee)', url: 'https://en.wikivoyage.org/wiki/El_Nido' },
    { id: 'suroy-elnido', titolo: 'Suroy, El Nido guide 2026 and flights moved to Clark', url: 'https://suroy.ph/el-nido-travel-guide/' },
    { id: 'rappler-lagune', titolo: 'Rappler, limited numbers in the El Nido lagoons (2018)', url: 'https://www.rappler.com/nation/218436-el-nido-palawan-carrying-capacity-policy-takes-effect-december-2018' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM, road routes on OpenStreetMap', url: 'https://project-osrm.org' },
  ],
}
