import type { Guida } from '@/content/guide/types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * English translation of src/content/guide/okinawa-estate.ts.
 *
 * PDF guide «Okinawa in summer». The route comes from src/content/viaggi/92-okinawa-estate.md
 * (13 days, main island, Kerama, Miyako, Yaeyama). The markdown contains no personal
 * memories: the guide is written impersonally.
 *
 * The country sections (entry, money, phone, health, embassy, phrasebook) come from the English
 * Japan guide (./giappone-itinerario.ts), without modifying it; here the rows that only apply to
 * Tokyo, Kyoto and the sakura are removed and the Okinawa ones are added.
 *
 * Road distances and times: OSRM on OpenStreetMap. Ferries and flights: straight-line distance,
 * times from the sources. Coordinates: OpenStreetMap, taken from src/content/destinazioni/giappone.ts.
 * Web checks on 2-3 Dec 2026.
 */

const fontiGiapponeUsate = [
  'vs', 'vjw', 'taxfree', 'taxfree-faq', 'jesta', 'tassa-partenza', 'mhlw', 'fcdo-salute',
  'jnto-tic', 'fcdo-ospedali', 'jnto-soldi', 'jnto-ic', 'pasmo', 'jnto-faq', 'jnto-wifi',
  'jnto-corrente', 'jnto-medici', 'safety-tips', 'jnto-emergenze', 'jnto-hotline', 'amb',
  'amb-emergenze', 'osm',
]

// Section titles of the English Japan guide (Italian: «Documenti e ingresso», «Soldi»,
// «Muoversi, telefono, corrente», «Salute», «Sicurezza (ottobre 2026)»).
const sezione = (titolo: string) => gp.primaDiPartire.find((s) => s.titolo === titolo)!

export const guidaOkinawaEstate: Guida = {
  slug: 'okinawa-estate',
  tripSlug: 'okinawa-estate',
  paese: 'Japan',
  titolo: 'Okinawa in summer',
  sottotitolo:
    "Naha and Shuri, the Kerama Islands, Churaumi and Yanbaru, Miyako, Ishigaki with Iriomote and Taketomi. Thirteen days of islands, with everything you need to do them again.",
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "Okinawa is the Japan of the tropical sea: coral reef, mangroves and the culture of a kingdom, the Ryukyu, that for centuries stood on its own. The trip lasts thirteen days with four bases: Naha, Zamami in the Kerama Islands, the Motobu Peninsula, Miyako and Ishigaki.",
    "The website has the route day by day. Here is what you need in your pocket: times and kilometres of each leg, ferries and flights, addresses, opening hours and tickets, coordinates to open on your phone, useful numbers and the work to do before you leave.",
    "Prices and rules were rechecked in December 2026 on the official sources, listed at the end. In Japan displayed prices already include tax. Where a detail could not be checked, it is marked on the «To be checked» page.",
  ],
  cosaInPiu: [
    'A page for each stop with legs by car, ferry and plane, minutes and kilometres, GPS coordinates and a QR code to the website page',
    "Shuri Castle after the reopening of the Seiden (23 Nov 2026): 1,000 yen ticket and timed entry",
    'Ferries to Zamami with the village fares, and what to do when the sea stops them',
    'Rainy season, typhoons and jellyfish: when to go and how to keep a margin',
    "Driving in Okinawa: international driving permit, driving on the left, insurance",
    "Emergency numbers, Okinawa's multilingual medical centre, the Italian Embassy in Tokyo and the Italian consular correspondent in Naha, hospitals along the route",
    'Budget sheet with costs in yen at the ECB rate, packing list, Japanese phrasebook with romaji and kana',
  ],
  tappe: [
    { nome: 'Naha', gps: [26.216, 127.6873], giorno: 'Days 1-2 · Day 5 · Day 7', etichetta: 'destra' },
    { nome: 'Zamami', gps: [26.229, 127.3035], giorno: 'Days 3-4', etichetta: 'sinistra' },
    { nome: 'Motobu · Churaumi', gps: [26.6944, 127.8779], giorno: 'Days 5-6', etichetta: 'sinistra' },
    { nome: 'Cape Hedo', gps: [26.8728, 128.2639], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Miyako', gps: [24.8055, 125.2811], giorno: 'Days 8-9', etichetta: 'sopra' },
    { nome: 'Ishigaki', gps: [24.338, 124.156], giorno: 'Days 10-13', etichetta: 'destra' },
    { nome: 'Iriomote', gps: [24.34, 123.81], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Taketomi', gps: [24.3297, 124.0867], giorno: 'Day 12', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Naha',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "You usually arrive in Naha in the afternoon, on a domestic flight from Tokyo or Osaka. The Yui Rail monorail leaves from the station connected to the terminal and in a quarter of an hour reaches Kencho-mae or Makishi, at the two ends of Kokusai-dori. You do not need the car yet. The first evening is on Kokusai-dori and in the covered streets such as Heiwa-dori, with an izakaya where they play the sanshin, the island's three-stringed lute, and the first Okinawan dishes: goya champuru, soki soba, rafute. To drink, Orion beer or awamori with water and ice.",
      tratte: [
        { da: 'Naha Airport', a: 'Kokusai-dori', km: 6, minuti: 15, mezzo: 'Yui Rail' },
      ],
      luoghi: [
        {
          nome: 'Kokusai-dori',
          indirizzo: 'Between the Kencho-mae and Makishi Yui Rail stations, Naha',
          biglietto: 'Free',
          gps: [26.21597, 127.68728],
          nota: "About a kilometre and a half. If you feel like walking, get off at Makishi and walk it to Kencho-mae.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "To stay, the area between Kencho-mae and Makishi is the most convenient: walking distance from bars and restaurants and close to the Yui Rail and Tomari port (€60-140 a night according to the website page).",
      nota: "On summer weekends places with live music need booking. The rental car is picked up on day 5, booked from home for July and August.",
      costiNoti: ['Yui Rail airport-Kencho-mae about 290 yen, Makishi about 320 yen; the JR Pass is not valid'],
    },
    {
      numero: 2,
      titolo: 'Naha: Shuri, the market and history',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "In the morning Shuri Castle, seat of the Ryukyu kings and a UNESCO World Heritage Site together with the island's other gusuku sites. The Seiden, the main hall that burned down in 2019, reopened on 23 Nov 2026: to go inside you need a ticket with a date and time. Take the Yui Rail to Shuri and then walk, uphill, about fifteen minutes. For lunch the Makishi public market: you choose the fish on the ground floor and have it cooked upstairs. The afternoon is for the Battle of Okinawa of 1945: the Peace Memorial Park in Itoman, with the prefectural museum and the stones bearing the names of all the dead, and nearby the Himeyuri memorial, dedicated to the student nurses.",
      tratte: [
        { da: 'Kokusai-dori', a: 'Shuri', km: 5, minuti: 30, mezzo: 'Yui Rail and 15 minutes on foot' },
        { da: 'Naha', a: 'Peace Memorial Park (Itoman)', km: 17, minuti: 31, mezzo: 'taxi or car' },
      ],
      luoghi: [
        {
          nome: 'Shuri Castle (Shurijo)',
          indirizzo: '1-2 Kinjo-cho, Shuri, Naha 903-0815',
          orari: "From the website page: 8:30-19:00, until 18:00 from December to March, last entry half an hour before. Check the park website before going.",
          biglietto: "Paid area 1,000 yen for adults from 23 Nov 2026 (previously 400). Inside the Seiden only with a booking for a date and time, at no extra charge",
          telefono: '+81 98-886-2020',
          web: 'oki-park.jp/shurijo/en',
          gps: [26.21703, 127.71948],
          nota: "In the first weeks after the reopening the time slots sell out: book before going up. Without a booking you see the Seiden from outside.",
          fonti: ['shuri', 'shuri-2026', 'shuri-tariffe', 'osm'],
        },
        {
          nome: 'Makishi Public Market',
          indirizzo: 'In the covered streets leading off Kokusai-dori, Naha',
          biglietto: 'Free entry; cooking upstairs is paid separately, per person',
          gps: [26.21453, 127.68828],
          fonti: ['osm'],
        },
        {
          nome: 'Peace Memorial Park and prefectural peace museum',
          indirizzo: 'Mabuni, Itoman',
          orari: 'Museum 9:00-17:00, last entry 16:30; closed from 29 Dec to 3 Jan (from the website page)',
          biglietto: 'Park free; museum about 300 yen',
          gps: [26.095, 127.72356],
          nota: '23 June, Irei no Hi, is the day of remembrance for those who died in the battle.',
          fonti: ['osm'],
        },
        {
          nome: 'Himeyuri Memorial',
          indirizzo: 'Ihara, Itoman',
          orari: '9:00-17:25, last entry 17:00 (from the website page)',
          biglietto: 'About 450 yen',
          gps: [26.09635, 127.69033],
          nota: 'Visit in silence.',
          fonti: ['osm'],
        },
      ],
      mangiare: [
        {
          nome: 'Makishi Public Market',
          cosa: 'Fish lunch chosen at the counter and cooked upstairs',
          gps: [26.21453, 127.68828],
          stato: 'usato',
          avviso: 'You pay for the fish at the counter and the cooking at the restaurant: ask the price first.',
          fonti: ['osm'],
        },
      ],
      dormire: 'Naha, Kokusai-dori area.',
      nota: "The bus to Itoman is slow: for half a day a taxi or a car by the hour is better.",
      costiNoti: ['Shuri Castle 1,000 yen', 'Peace museum about 300 yen · Himeyuri about 450 yen'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Zamami, Kerama Islands',
      paginaSito: '/destinazioni/giappone/isole-kerama',
      racconto:
        "From Tomari port leave the Ferry Zamami, about two hours, and the fast Queen Zamami, about an hour. The Kerama Islands are a national park, famous for the sea that here they call Kerama blue. Zamami has a single village around the port: you drop off your bags and in the afternoon go to Furuzamami, with snorkelling from the shore, about twenty minutes on foot. The next day, at dawn, Ama beach: sea turtles graze on the seagrass close to the shore and are watched from a distance, without touching or chasing them. Then a boat to the uninhabited islets and, in the evening, the sunset from the Kaminohama viewpoint.",
      tratte: [
        { da: 'Naha (Tomari port)', a: 'Zamami', km: 40, minuti: 60, mezzo: 'Queen Zamami, fast (Ferry Zamami about 120 minutes)' },
      ],
      luoghi: [
        {
          nome: 'Tomari port, ferry ticket office for Zamami',
          indirizzo: 'Tomari Port, Naha',
          biglietto: 'Ferry Zamami 2,900 yen, Queen Zamami 3,950 yen each way, plus a 100 yen tax for those landing at Zamami',
          telefono: '+81 98-868-4567 (bookings, Naha office, 10:00-17:00)',
          web: 'vill.zamami.okinawa.jp',
          gps: [26.2296, 127.6838],
          nota: "Online booking on the village website, also in English. The fast boat sells out in summer. Every year it stops for a few weeks in autumn for maintenance (in 2026 from 20 Oct to 3 Dec). Get to the port half an hour early to collect your tickets.",
          fonti: ['zamami-tariffe', 'zamami', 'osm'],
        },
        {
          nome: 'Furuzamami beach',
          biglietto: 'Free; rental of mask, fins and umbrellas, and showers, for a fee',
          gps: [26.22375, 127.30871],
          nota: 'The coral starts a few steps from the shore: at low tide swim slowly, without putting your feet down.',
          fonti: ['osm'],
        },
        {
          nome: 'Ama beach',
          biglietto: 'Free',
          gps: [26.2269, 127.29197],
          nota: 'Best early in the morning, before the day-trip groups from Naha. Do not kick your fins near the bottom.',
          fonti: ['osm'],
        },
        {
          nome: 'Kaminohama viewpoint',
          biglietto: 'Free',
          gps: [26.22841, 127.28306],
          nota: 'It looks west over the other Kerama Islands: it is the sunset spot. By bike or rental scooter from the port.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Guesthouses and small hotels in Zamami village, around the port. Few restaurants: book dinner. Cash for the small places.",
      nota: "On the evening of day 4 check the return ferry: in rough seas the fast services are cancelled. Phone for information on the boats: +81 98-987-2614.",
      costiNoti: ['Queen Zamami return 7,900 yen plus 100 yen tax', 'Ferry Zamami return 5,800 yen plus 100 yen tax'],
    },
    {
      numero: 5,
      titolo: 'Back to Naha and north: Churaumi',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Morning ferry to Naha, car pick-up and about two hours' drive to the Motobu Peninsula, on the Okinawa Expressway to Nago and then the national road along the coast. The Okinawa Churaumi Aquarium, inside Ocean Expo Park, has the Kuroshio tank with whale sharks and manta rays. The best time is late afternoon, when the tour groups have left. The park also has Emerald beach and the free dolphin shows.",
      tratte: [
        { da: 'Zamami', a: 'Naha (Tomari port)', km: 40, minuti: 60, mezzo: 'Queen Zamami' },
        { da: 'Naha', a: 'Churaumi (Motobu)', km: 89, minuti: 110 },
      ],
      luoghi: [
        {
          nome: 'Okinawa Churaumi Aquarium',
          indirizzo: '424 Ishikawa, Motobu-cho, Kunigami-gun 905-0206',
          orari: "Usually 8:30-18:30, last entry 17:30; later in some summer weeks, with dates that change every year",
          biglietto: '2,180 yen adults',
          telefono: '+81 980-48-3748',
          web: 'churaumi.okinawa/en',
          gps: [26.69439, 127.87794],
          fonti: ['churaumi', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Guesthouses and small hotels in Motobu or Nakijin, to be booked for July and August (€90-200 according to the website page). Restaurants close early.',
      nota: "Rental agencies often have their offices outside the city, with a shuttle: choose one on the road north. The expressway is tolled; with the car's ETC card you go through without stopping.",
      costiNoti: ['Churaumi 2,180 yen'],
    },
    {
      numero: 6,
      titolo: 'Motobu: Kouri, Bise and Nakijin',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Early in the morning the Kouri Bridge, almost two kilometres over shallow, clear water, free: park on the islet of Yagaji or on Kouri Island and look at the sea from the shore. Then Bise, with its avenues of fukugi trees planted against the typhoon winds: walk or cycle round, in the shade, during the hot hours. In the afternoon the curved walls of Nakijin Castle, a UNESCO gusuku site, with views along the coast as far as Kouri.",
      tratte: [
        { da: 'Motobu (Churaumi)', a: 'Kouri Island', km: 19, minuti: 35 },
        { da: 'Kouri Island', a: 'Nakijin Castle', km: 15, minuti: 25 },
      ],
      luoghi: [
        {
          nome: 'Kouri Bridge and Island',
          biglietto: 'Free',
          gps: [26.68598, 128.01694],
          fonti: ['osm'],
        },
        {
          nome: 'Bise fukugi tree avenues',
          biglietto: 'Free',
          gps: [26.70304, 127.88439],
          nota: 'The houses are lived in: walk quietly and do not go into the courtyards.',
          fonti: ['osm'],
        },
        {
          nome: 'Nakijin Castle',
          indirizzo: 'Imadomari, Nakijin',
          orari: "8:00-19:00, until 18:00 from September to April; last entry half an hour before (from the website page)",
          biglietto: 'About 1,000 yen',
          gps: [26.69083, 127.93028],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Motobu or Nakijin.',
      nota: 'Bise and Churaumi are close together: if you were late the day before, combine them. Water and a hat, the afternoon is hot.',
    },
    {
      numero: 7,
      titolo: 'Yanbaru, the northern forest',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Leave early for Yanbaru, the subtropical forest of the north, a national park and since 2021 a UNESCO Natural World Heritage Site together with Amami, Tokunoshima and Iriomote. This is home to the Okinawa rail, a bird found nowhere else. To walk, choose a maintained trail or a local guide. You reach Cape Hedo, the northern tip, with its sheer cliffs; on clear days you can see Yoron island. In the afternoon head back to Naha, return the car and take the evening flight to Miyako.",
      tratte: [
        { da: 'Motobu', a: 'Cape Hedo', km: 63, minuti: 102 },
        { da: 'Cape Hedo', a: 'Naha Airport', km: 123, minuti: 155 },
        { da: 'Naha', a: 'Miyako', km: 290, minuti: 50, mezzo: 'flight' },
      ],
      luoghi: [
        {
          nome: 'Cape Hedo',
          biglietto: 'Free',
          gps: [26.87278, 128.26389],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Miyako, Hirara area (business hotels and hotels €70-150 according to the website page).',
      nota: "North of Nago petrol stations and restaurants are few: fill up before. At night protected animals cross the road, drive slowly. For returning the car and the shuttle to the airport allow an extra hour, plus the traffic coming into Naha.",
    },
    {
      numero: 8,
      titolo: 'Miyako: Irabu Bridge and Shimoji',
      paginaSito: '/destinazioni/giappone/miyako',
      racconto:
        "In Miyako you need a car again, buses are few. The Irabu Bridge, 3,540 metres, links the main island to Irabu and Shimoji: cross it in the morning with the sun behind you, after a stop at the lay-by at the start. On Shimoji, next to the runway, is the stretch of sea called 17END, with its white seabed: at low tide the sandbars appear. The afternoon at Yonaha Maehama, a long white beach with showers and rentals, and towards evening the light on the Kurima Bridge.",
      tratte: [
        { da: 'Miyako Airport', a: 'Irabu Bridge', km: 8, minuti: 10 },
        { da: 'Irabu Bridge', a: 'Shimoji (17END)', km: 12, minuti: 17 },
        { da: 'Shimoji', a: 'Yonaha Maehama', km: 25, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'Irabu Bridge',
          biglietto: 'Free',
          gps: [24.79917, 125.23333],
          fonti: ['osm'],
        },
        {
          nome: 'The sea at Shimoji (17END)',
          biglietto: 'Free',
          gps: [24.82667, 125.14472],
          nota: "It is an airport zone: do not go near the runway and do not fly drones. Check the tide times first.",
          fonti: ['osm'],
        },
        {
          nome: 'Yonaha Maehama',
          biglietto: 'Free; rentals and showers for a fee',
          gps: [24.73611, 125.26111],
          nota: "Lifeguards in summer.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Hirara, the centre, or near the southern beaches (resorts €200-450 according to the website page).',
    },
    {
      numero: 9,
      titolo: 'Miyako: snorkelling and the eastern tip',
      paginaSito: '/destinazioni/giappone/miyako',
      racconto:
        "Early in the morning snorkelling at Yoshino beach or Shinjo beach, on the south-east coast, where the coral starts a few metres from the shore. Go in where the lifeguards indicate and stay in the protected area: beyond the reef the currents are strong. Then Higashi-Hennazaki, the strip of land stretching east with the lighthouse at the end: from the car park you walk to the tip with the sea on both sides. In the evening the flight to Ishigaki.",
      tratte: [
        { da: 'Yonaha Maehama', a: 'Yoshino beach', km: 23, minuti: 21 },
        { da: 'Yoshino beach', a: 'Higashi-Hennazaki', km: 5, minuti: 7 },
        { da: 'Higashi-Hennazaki', a: 'Miyako Airport', km: 22, minuti: 22 },
        { da: 'Miyako', a: 'Ishigaki', km: 125, minuti: 35, mezzo: 'flight' },
      ],
      luoghi: [
        {
          nome: 'Yoshino beach',
          biglietto: 'Free; rentals for a fee',
          gps: [24.7453, 125.4441],
          nota: 'No feet on the coral. Wetsuit or rash guard, reef-safe sun cream.',
          fonti: ['osm'],
        },
        {
          nome: 'Higashi-Hennazaki and the lighthouse',
          biglietto: 'Cape free; lighthouse about 300 yen',
          gps: [24.71889, 125.46889],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki, centre near the port, convenient for the ferries on days 11 and 12.',
      nota: "Flights between the islands are few each day: with a delay there is not always an alternative that evening. Return the car at Miyako airport before the flight.",
    },
    {
      numero: 10,
      titolo: 'Ishigaki: Kabira Bay',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Kabira, the most photographed bay on Ishigaki, is seen from above or from the glass-bottom boats, suitable even for non-swimmers. Go in the morning, with the sun high. Boats pass through the bay and black pearls are farmed there: for swimming, ask on site which nearby beaches have lifeguards, such as Yonehara. The afternoon the north coast by car or rest in town; in the evening Ishigaki beef and awamori.",
      tratte: [
        { da: 'Ishigaki (port)', a: 'Kabira Bay', km: 19, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'Kabira Bay',
          biglietto: 'Free; glass-bottom boats about 1,300-1,700 yen depending on the company',
          gps: [24.45139, 124.14444],
          fonti: ['osm'],
        },
        {
          nome: 'Yonehara beach',
          biglietto: 'Free; rentals for a fee',
          gps: [24.45564, 124.18742],
          nota: 'Beyond the reef the currents are strong: stay close to the shore.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki centre, near the ferry terminal (€70-160 according to the website page).',
      nota: "From the airport to the port terminal: 15 km, 30-45 minutes by bus, about 550 yen. Ishigaki beef restaurants need booking in summer.",
    },
    {
      numero: 11,
      titolo: 'Iriomote, the jungle',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Take the first ferry from Ishigaki to Iriomote, to Uehara port in the north-east or Ohara port in the south-east: less than an hour. The island is almost all jungle and mangroves, and it is home to the Iriomote cat, a wild cat that lives only here. Visit with a guide: kayaking on the Urauchi or Nakama river and a walk to a waterfall. Some areas, such as the Pinaisara falls, have limited numbers with an entry permit: the guides take care of it. You can sleep on the island or go back in the evening.",
      tratte: [
        { da: 'Ishigaki (port)', a: 'Iriomote (Uehara)', km: 32, minuti: 45, mezzo: 'fast ferry' },
      ],
      luoghi: [
        {
          nome: 'Ishigaki ferry terminal (Ishigaki Port Ritō Terminal)',
          biglietto: "To Iriomote, Anei Kanko: 3,290 yen to Uehara and 2,520 to Ohara each way, fuel surcharge included (2026). Yaeyama Kanko has similar fares",
          gps: [24.338, 124.156],
          nota: "In rough seas the services to Uehara are the first to be cancelled and you are landed at Ohara, with a shuttle to the north: ask the evening before. The companies also sell multi-day passes.",
          fonti: ['anei-tariffe', 'osm'],
        },
        {
          nome: 'Urauchi River',
          gps: [24.3583, 123.851],
          nota: 'From Uehara port, with the guides or with the river boats. Half-day or full-day trips, often with lunch and pick-up at the port.',
          fonti: ['osm'],
        },
        {
          nome: 'Pinaisara Falls',
          gps: [24.38189, 123.82039],
          nota: "Only with a guide, who handles the entry permit.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki, or a guesthouse on Iriomote near Uehara or Ohara ports.',
      nota: 'Water shoes, insect repellent and a dry change of clothes. Kayak trips in July and August are booked in advance.',
    },
    {
      numero: 12,
      titolo: 'Taketomi, the village',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "A quarter of an hour by ferry and you reach Taketomi, a flat island with a village of low houses with red tiled roofs, coral walls and white sand streets. At the port the bike rentals have a shuttle to the village. Get around by bike or on the water buffalo cart, about half an hour. Kondoi beach has shallow, calm water; at Kaiji you look for star-shaped sand. In the middle of the day stop in the shade. Back to Ishigaki for the last evening.",
      tratte: [
        { da: 'Ishigaki (port)', a: 'Taketomi', km: 6, minuti: 15, mezzo: 'ferry' },
      ],
      luoghi: [
        {
          nome: 'Ferry to Taketomi',
          biglietto: 'Anei Kanko 970 yen each way, fuel surcharge included (2026)',
          nota: 'Frequent services: take the first ones, before the groups.',
          fonti: ['anei-tariffe'],
        },
        {
          nome: 'Kondoi beach',
          biglietto: 'Free',
          gps: [24.32528, 124.07753],
          nota: 'Little shade: bring an umbrella and water.',
          fonti: ['osm'],
        },
        {
          nome: 'Kaiji beach',
          biglietto: 'Free',
          gps: [24.32023, 124.07726],
          nota: 'Star sand is not to be taken away.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki.',
      nota: 'The village is inhabited and protected: stay on the streets, without going into the courtyards.',
    },
    {
      numero: 13,
      titolo: 'Going home',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Flight from Ishigaki to Tokyo, Osaka or Naha, and the connection to Europe. With a typhoon on the way this is the day you need the margin: better not to have the long-haul flight on the same day. If you leave in the afternoon, spend the morning at the market in the centre of Ishigaki for a last lunch and for salt, awamori and island products.",
      tratte: [
        { da: 'Ishigaki (port)', a: 'Ishigaki Airport', km: 15, minuti: 30, mezzo: 'bus or taxi' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: "Bottled awamori goes in checked luggage: at security for the flight to Europe the liquid limits apply. On peak summer days the queues at the bag drop are long.",
    },
  ],
  mappa: {
    percorso: ['Naha', 'Zamami', 'Naha', 'Motobu', 'Cape Hedo', 'Naha', 'Miyako', 'Ishigaki', 'Iriomote', 'Ishigaki', 'Taketomi', 'Ishigaki'],
    legenda: "Solid line: the trip from Naha, with the ferry to Zamami, the north by car, the flights to Miyako and Ishigaki and the ferries to Iriomote and Taketomi. Coastlines not drawn.",
    notaTempi:
      "Roads: OSRM distances and times on OpenStreetMap, without traffic; in Naha at rush hour allow much more. Ferries to Zamami: times from Zamami village. Yaeyama flights and ferries: straight-line distance and indicative time, to be checked against the day's timetables.",
    notaTempiFonti: ['osrm', 'zamami'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: sezione('Documents and entry').righe,
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Exchange rate', valore: 'On 2 Dec 2026 the ECB gave €1 = 175.17 yen. For 1,000 yen count about €5.70.', fonti: ['bce'] },
        ...sezione('Money').righe.filter((r) => ['Cash and cards', 'ATMs', 'Tax free'].includes(r.voce)),
        { voce: 'Prices', valore: "Prices displayed in Japan already include consumption tax." },
        { voce: 'On the smaller islands', valore: "On Zamami, Iriomote and Taketomi the small places want cash: withdraw in Naha or Ishigaki." },
      ],
    },
    {
      titolo: 'Getting around, phone, power',
      righe: [
        ...sezione('Getting around, phone, power').righe.filter((r) => ['IC card', 'Internet', 'Time zone', 'Calling Italy'].includes(r.voce)),
        { voce: 'Power', valore: '100 V, 60 Hz. Type A sockets, with flat pins: Italian plugs need an adapter.', fonti: ['jnto-corrente'] },
        { voce: 'Yui Rail', valore: "Naha's monorail runs from the airport to Shuri and beyond, from about 6:00 to 23:30. You pay with a ticket or IC card. The JR Pass is not valid: there are no JR trains in Okinawa." },
        { voce: 'Domestic flights', valore: "Naha-Miyako and Miyako-Ishigaki are flown: there are no ferries between these islands. There are direct flights from Tokyo and Osaka to Miyako and Ishigaki, useful for getting home without going back through Naha." },
      ],
    },
    {
      titolo: 'Driving in Okinawa',
      righe: [
        { voce: 'Licence', valore: "For Italian citizens: you need your Italian driving licence and the international driving permit issued in Italy under the 1949 Geneva Convention. It is valid for one year from entry.", fonti: ['vs'] },
        { voce: 'Rules', valore: 'Drive on the left, seat belts compulsory, child seat for children up to six. Hitchhiking not allowed.', fonti: ['vs'] },
        { voce: 'Insurance', valore: "Foreign policies are not valid: the rental car has the compulsory Japanese insurance; it is worth adding the optional cover.", fonti: ['vs'] },
        { voce: 'Where you need it', valore: "On the main island from day 5 to day 7, on Miyako on days 8-9, on Ishigaki optional. Not in Naha: you pay for parking and the Yui Rail is enough." },
      ],
    },
    {
      titolo: 'Season, typhoons and the sea',
      righe: [
        { voce: 'Rains', valore: 'In Okinawa the rainy season runs on average from 10 May to 21 June (1991-2020 averages). In 2026 it lasted from about 4 May to 29 June.', fonti: ['jma-baiu'] },
        { voce: 'Best period', valore: 'Late June to mid-July: just after the rains and before the typhoon peak.' },
        { voce: 'Typhoons', valore: "On average 1.5 approach Okinawa and Amami in July, 2.3 in August, 2.0 in September and 1.1 in October. Ferries and flights stop, even for days: two free days in two weeks, the last night near the departure airport, changeable bookings.", fonti: ['jma-tifoni', 'vs'] },
        { voce: 'Forecasts', valore: "On the Japan Meteorological Agency website and in the Safety Tips app.", fonti: ['jma-tifoni', 'safety-tips'] },
        { voce: 'Jellyfish', valore: "In summer there is the habu jellyfish, which is dangerous: swim at beaches with lifeguards, inside the nets, in a wetsuit or rash guard." },
        { voce: 'Sun and currents', valore: 'The sun burns even when the sky is overcast. Beyond the reef the currents are strong: swim where you can stand or where the lifeguards indicate.' },
        { voce: 'Coral', valore: 'Do not touch it or walk on it. Reef-safe sun cream; shells and star sand stay where they are.' },
      ],
    },
    {
      titolo: 'Health and safety',
      righe: [
        ...sezione('Health').righe,
        ...sezione('Safety (October 2026)').righe.filter((r) => ['Overall picture', 'Earthquakes', 'Drugs', 'Register your trip'].includes(r.voce)),
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '10 days', valore: "The main island with a night in the Kerama Islands, then Miyako or Ishigaki. Ishigaki is more varied thanks to Iriomote and Taketomi; Miyako is all sea." },
        { voce: '14 days or more', valore: "A night on Iriomote for the jungle at dawn, Hateruma (the southernmost inhabited island in Japan) by ferry from Ishigaki, a second night in the north of the main island." },
        { voce: 'Outside summer', valore: "In winter and early spring you can see humpback whales from Zamami. Cooler sea, no typhoons, lower prices." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      // Same selection as the Italian file: the Japan numbers without the two Tokyo-only lines.
      ...gp.emergenze.numeri.filter((n) => !n.voce.includes('Tokyo')),
      { voce: 'Okinawa, medical assistance for tourists in 18 languages, 24 hours', valore: '0570-050-235', fonti: ['okinawa-medico'] },
    ],
    ambasciata: [
      gp.emergenze.ambasciata[0],
      gp.emergenze.ambasciata[1],
      {
        nome: 'Italian consular correspondent in Okinawa',
        cosa: 'Italian consular contact on the island, listed by Viaggiare Sicuri (Italian Foreign Ministry)',
        indirizzo: 'Matsugawa 275-4-402, Naha',
        telefono: '+81 98-987-1388',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'University of the Ryukyus Hospital', cosa: "Main island, Nishihara, east of Naha. On the British list of facilities with English-speaking staff", indirizzo: '207 Uehara, Nishihara-cho, Nakagami-gun 903-0215', telefono: '+81 98-895-1331', stato: 'ufficiale', fonti: ['fcdo-ospedali'] },
      { nome: 'Okinawa Prefectural Chubu Hospital', cosa: 'Main island, Uruma. Public hospital with A&E; call ahead for an English-speaking doctor', indirizzo: '281 Miyazato, Uruma', telefono: '+81 98-973-4111', stato: 'ufficiale', avviso: "Details from a list by OIST university, not from an official health source.", fonti: ['oist-ospedali'] },
      { nome: 'Okinawa Prefectural Yaeyama Hospital', cosa: 'Ishigaki, public hospital of the Yaeyama Islands', indirizzo: '584-1 Maezato, Ishigaki 907-0002', telefono: '+81 980-87-5557', web: 'yaeyamaweb.hosp.pref.okinawa.jp', stato: 'ufficiale', avviso: 'It is not certain the staff speak English: use the multilingual medical line.', fonti: ['yaeyama-ospedale'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies',
      voci: [
        ...gp.contatti[0].voci.filter((v) => v.nome !== 'Japan Rail Pass'),
        { nome: 'Okinawa, multilingual medical support centre', cosa: 'Medical advice and interpreting for tourists, 24 hours, 18 languages', telefono: '0570-050-235', stato: 'ufficiale', fonti: ['okinawa-medico'] },
        { nome: 'Japan Meteorological Agency', cosa: 'Forecasts and typhoon tracks', web: 'jma.go.jp', stato: 'ufficiale', fonti: ['jma-tifoni'] },
      ],
    },
    {
      gruppo: 'Transport and attractions',
      voci: [
        { nome: 'Zamami village, ferries', cosa: 'Ferry Zamami and Queen Zamami: bookings online or by phone 10:00-17:00', telefono: '+81 98-868-4567 · +81 98-987-2614', web: 'vill.zamami.okinawa.jp', stato: 'ufficiale', fonti: ['zamami'] },
        { nome: 'Shuri Castle', cosa: 'Tickets and booking for inside the Seiden', telefono: '+81 98-886-2020', web: 'oki-park.jp/shurijo/en', stato: 'ufficiale', fonti: ['shuri'] },
        { nome: 'Okinawa Churaumi Aquarium', cosa: 'Opening hours of the day, summer evening openings', telefono: '+81 980-48-3748', web: 'churaumi.okinawa/en', stato: 'ufficiale', fonti: ['churaumi'] },
        { nome: 'Anei Kanko', cosa: 'Ferries from Ishigaki to Taketomi, Iriomote and the other Yaeyama Islands', web: 'aneikankou.co.jp', stato: 'non-provato', avviso: 'The fuel surcharge changes every month: check the fare on the company website before you leave.', fonti: ['anei-tariffe'] },
        { nome: 'Yaeyama Kanko Ferry', cosa: 'Ferries from Ishigaki to Taketomi and Iriomote', web: 'yaeyama.co.jp', stato: 'non-provato', avviso: 'The website could not be consulted: fares not checked.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-Tokyo or Osaka', nota: '3,000 yen departure tax usually already included' },
      { voce: 'Domestic flights (arrival in Naha, Naha-Miyako, Miyako-Ishigaki, Ishigaki-home)' },
      { voce: 'Yui Rail', costo: '290-320 yen', nota: 'each way from the airport' },
      { voce: 'Shuri Castle', costo: '1,000 yen' },
      { voce: 'Peace museum and Himeyuri', costo: 'about 750 yen' },
      { voce: 'Ferries Naha-Zamami return', costo: '5,900-8,000 yen', nota: 'slow or fast, with the 100 yen tax' },
      { voce: 'Churaumi', costo: '2,180 yen' },
      { voce: 'Nakijin Castle', costo: 'about 1,000 yen' },
      { voce: 'Rental car (main island and Miyako)', nota: 'plus tolls, petrol and parking' },
      { voce: 'Glass-bottom boat at Kabira', costo: '1,300-1,700 yen' },
      { voce: 'Ferries to Iriomote and Taketomi return', costo: 'about 7,000-8,500 yen', nota: 'fuel surcharge included' },
      { voce: 'Guided kayak on Iriomote' },
      { voce: 'Hotels (12 nights)', nota: 'Naha €60-140, Zamami €80-180, Motobu €90-200, Miyako and Ishigaki €70-160 in the centre' },
      { voce: 'Restaurants and izakaya' },
      { voce: 'eSIM or pocket wifi' },
    ],
    nota: "The figures are the official rates checked in December 2026 or those from the website pages (marked «about»). You fill in the empty rows: the trip does not record the costs paid.",
    cambio: 'ECB reference rate of 2 Dec 2026: €1 = 175.17 yen. For 1,000 yen count about €5.70.',
    cambioFonti: ['bce'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Undamaged passport', 'Return ticket', 'Visit Japan Web QR codes', 'Italian driving licence and international permit', 'Insurance policy with medical expenses, repatriation and delays', 'Bookings for Shuri, Queen Zamami and the car', 'Physical credit card and a spare one', 'Yen in cash for the smaller islands', 'This guide, printed'],
    },
    {
      gruppo: 'Sea',
      voci: ['Your own mask', 'Shorty wetsuit or long-sleeved rash guard', 'Reef-safe sun cream', 'Water shoes', 'Waterproof pouch for your phone', 'Hat and sunglasses'],
    },
    {
      gruppo: 'Clothes (summer)',
      voci: ['Light, breathable clothes', 'Rain jacket for the downpours', 'Clean socks (you go barefoot in many places)', 'Sandals and closed shoes for the jungle', 'A dry change of clothes for the boat days'],
    },
    {
      gruppo: 'Tech and health',
      voci: ['Adapter for type A sockets', 'Power bank', 'Offline maps and translator', 'Insect repellent for Iriomote and Yanbaru', 'Personal medicines, up to a month\'s supply', 'No decongestants with pseudoephedrine'],
    },
  ],
  lingua: gp.lingua,
  frasario: gp.frasario,
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/okinawa-estate' },
    { titolo: 'Japan, the country page', path: '/destinazioni/giappone' },
    { titolo: 'Okinawa: Naha, Motobu and Yanbaru', path: '/destinazioni/giappone/okinawa-naha' },
    { titolo: 'Kerama Islands', path: '/destinazioni/giappone/isole-kerama' },
    { titolo: 'Miyako', path: '/destinazioni/giappone/miyako' },
    { titolo: 'Ishigaki and the Yaeyama Islands', path: '/destinazioni/giappone/ishigaki-yaeyama' },
  ],
  consultate: 'Consulted on 2 and 3 Dec 2026. Prices, opening hours and timetables change: always check the official source before paying.',
  nonVerificato: [
    "Shuri Castle opening hours after the reopening and length of the time slots for inside the Seiden: the park website does not show them clearly",
    "Tickets and opening hours of Nakijin, the peace museum, Himeyuri and the Higashi-Hennazaki lighthouse: taken from the website pages, not rechecked",
    'Churaumi opening hours (only the ticket was checked) and dates of the summer evening openings',
    "Flight times Naha-Miyako and Miyako-Ishigaki, Yui Rail prices, Ishigaki airport bus and Kabira boats",
    "Entry permit for Pinaisara and the other limited-access areas of Iriomote: no official page found",
    'Habu jellyfish season and net rules: no specific official source',
    "Address and phone number of the Miyako hospital; languages spoken in Okinawa hospitals",
    'Consular jurisdiction over Okinawa (Embassy in Tokyo or Consulate in Osaka): check on the Italian Embassy website',
  ],
  fonti: [
    ...gp.fonti.filter((f) => fontiGiapponeUsate.includes(f.id)),
    { id: 'shuri', titolo: 'Shurijo Castle Park, official website', url: 'https://oki-park.jp/shurijo/en/' },
    { id: 'shuri-2026', titolo: 'Visit Okinawa Japan, Seiden reopening and booking', url: 'https://visitokinawajapan.com/?p=18945' },
    { id: 'shuri-tariffe', titolo: 'Traicy, Shurijo: new fares and booking from 23 Nov 2026 (14 Aug 2026)', url: 'https://www.traicy.com/posts/20260814379116/' },
    { id: 'churaumi', titolo: 'Okinawa Churaumi Aquarium, information and fares', url: 'https://churaumi.okinawa/en/guide/info/' },
    { id: 'zamami', titolo: 'Zamami village, ferries and bookings', url: 'https://www.vill.zamami.okinawa.jp/' },
    { id: 'zamami-tariffe', titolo: 'Zamami village, boat fares (25 Nov 2025)', url: 'https://www.vill.zamami.okinawa.jp/sempaku/ryokin_jikoku/' },
    { id: 'anei-tariffe', titolo: 'Anei Kanko, ferry fares from Ishigaki (official website, 2026)', url: 'https://aneikankou.co.jp/' },
    { id: 'jma-baiu', titolo: 'Japan Meteorological Agency, rainy season', url: 'https://www.data.jma.go.jp/cpd/baiu/kako_baiu01.html' },
    { id: 'jma-tifoni', titolo: 'Japan Meteorological Agency, typhoon averages 1991-2020', url: 'https://www.data.jma.go.jp/yoho/typhoon/statistics/average/average.html' },
    { id: 'okinawa-medico', titolo: 'Okinawa Prefecture, multilingual medical support centre', url: 'https://www.pref.okinawa.jp/site/bunka-sports/kankoshinko/ukeire/iryoutuyakukorusentar.html' },
    { id: 'oist-ospedali', titolo: 'OIST, list of emergency departments in Okinawa', url: 'https://groups.oist.jp/node/6247' },
    { id: 'yaeyama-ospedale', titolo: 'Okinawa Prefectural Yaeyama Hospital', url: 'https://yaeyamaweb.hosp.pref.okinawa.jp/en/' },
    { id: 'bce', titolo: 'ECB, EUR/JPY reference rate (2 Dec 2026)', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-jpy.en.html' },
    { id: 'osrm', titolo: 'OSRM, road routes on OpenStreetMap', url: 'https://project-osrm.org' },
  ],
}
