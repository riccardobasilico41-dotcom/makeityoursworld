import type { Guida } from '@/content/guide/types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * English translation of src/content/guide/bali-nusa-komodo.ts.
 *
 * PDF guide «Bali, Nusa and Komodo in two weeks». The story comes from
 * src/content/viaggi/84-bali-nusa-komodo.md (14 days, independently).
 * The markdown is a work in progress: the first person stays only for what the «Note on this draft»
 * attributes to Rick (Kecak, three nights on Penida, Padar at dawn, Rinca and the dragons, the contacts
 * Villa Jacques, Pande Wirta, Feby Yastika, Hendra, Kanha Loka). The rest is impersonal.
 * The phone numbers of private contacts (guides, rentals) are not given: they are on the site's Bali page.
 *
 * The country parts (entry, health, safety, emergencies, phrasebook, exchange rate) come from the
 * Indonesia guide (indonesia-itinerario.ts, checked on 2 December 2026), through its English
 * translation, imported and not modified; the filters below use its English strings.
 * Komodo: 250,000 IDR fee, quota of 1,000 visitors a day from 1 Apr 2026 and possible increase,
 * from that guide's sources. Nusa tax: «One Gate One Destination» system from 1 Sep 2026
 * (Klungkung regional regulation 4/2026), amounts reported by the press and not by an official source.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Flights and boats: straight line.
 * Coordinates: OpenStreetMap and the coordinates already used in the Indonesia guide and on the site's pages.
 */

const fontiUsate = [
  'vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'monkeyforest', 'komodo', 'komodo-tariffa',
  'komodo-quota', 'ukgov-med', 'bimc', 'prese-id', 'osm', 'osrm',
]

const vociUfficiali = ['e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'Komodo National Park', 'MAGMA Indonesia', 'Sacred Monkey Forest Sanctuary']

export const guidaBaliNusaKomodo: Guida = {
  ...id,
  slug: 'bali-nusa-komodo',
  tripSlug: 'bali-nusa-komodo',
  titolo: 'Bali, Nusa and Komodo',
  sottotitolo: 'Ubud and the rice terraces, three days between Nusa Lembongan and Nusa Penida, two nights on a boat in Komodo National Park and the Kecak dance at Uluwatu. Two weeks.',
  intro: [
    'Bali, the two Nusa islands and Komodo go well together: the Nusa are half an hour by boat from Sanur, Labuan Bajo a short direct flight from Denpasar. In two weeks you string together rice terraces, cliffs and dragons without spending more time travelling than staying put.',
    'What stayed with me most from Bali was the Kecak dance at Uluwatu at sunset, more than any rice terrace or beach: that is why the trip ends there. On Nusa Penida I spent three nights, and in Komodo I slept on a boat to be on Padar at dawn.',
    'Entry rules, Komodo National Park and contacts are the ones checked on 2 December 2026 for the full Indonesia guide. Timetables and prices of the boats to the Nusa and the islands\' tax change often: where I did not find an official source, I say so.',
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site\'s page',
    'e-VOA, All Indonesia, the Bali tax and the Nusa tax: what to pay and where',
    'Komodo National Park: fee, quota of 1,000 visitors a day and what to ask the boat operator',
    'Safety rules at sea with currents, manta rays and dragons',
    'Italian Embassy, Italian honorary consulate in Bali, Bali hospitals, emergency numbers',
    'Basic Indonesian phrasebook',
  ],
  tappe: [
    { nome: 'Denpasar airport', gps: [-8.74652, 115.16737], giorno: 'Day 1 · Day 7 · Day 12 · Day 14', etichetta: 'sinistra' },
    { nome: 'Ubud', gps: [-8.50672, 115.26271], giorno: 'Days 1-3', etichetta: 'sopra' },
    { nome: 'Nusa Lembongan', gps: [-8.69076, 115.42929], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Nusa Penida', gps: [-8.74559, 115.53468], giorno: 'Days 5-7', etichetta: 'destra' },
    { nome: 'Labuan Bajo', gps: [-8.48993, 119.87646], giorno: 'Day 7 · Days 10-12', etichetta: 'destra' },
    { nome: 'Padar · Komodo National Park', gps: [-8.6627, 119.55574], giorno: 'Days 8-10', etichetta: 'sotto' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'Days 12-14', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Bali and the road to Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'You land in Denpasar and head up to Ubud, the base for the first three days. With the Bali tax, the e-VOA and the All Indonesia declaration already done online, you get through the checks faster. From the airport to Ubud it is about forty kilometres, but with the traffic in the south it takes one to two hours: the accommodation\'s transfer, a booked driver or an app, checking the pick-up point. In Ubud I stayed at Villa Jacques, and it was beautiful. If you have energy left, a stroll between Jalan Monkey Forest and Ubud Palace, where there are often Balinese dances in the evening. Dinner in a warung with a nasi campur and early to bed.',
      tratte: [{ da: 'Denpasar airport', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: '1-2 hours depending on traffic' }],
      luoghi: [
        { nome: 'Ngurah Rai Airport (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], nota: 'No trains. Fixed-fare taxis from the official desk (Ubud about 300,000-450,000 IDR on the trip) or Grab and Gojek from the app\'s pick-up point. The drivers who approach you in arrivals ask for more.', fonti: ['osm'] },
        { nome: 'Puri Saren Agung (Ubud Palace)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Tickets for the evening dances on sale on the spot.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Ubud warungs', cosa: 'Nasi campur, rice with small portions of meat and vegetables', indirizzo: 'Ubud', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud, Villa Jacques (booked through villa rental platforms).',
      nota: 'Time difference with Italy: +7 hours in winter, +6 in summer. Rupiah from the ATM at the airport or in Ubud. Arrange the driver and guide for days 2 and 3 today.',
      costiNoti: ['Bali tourist tax 150,000 IDR per person, online on Love Bali'],
    },
    {
      numero: 2,
      titolo: 'Ubud and the Tegalalang rice terraces',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'The Tegalalang rice terraces are best seen before eight, with low light on the terraces and the groups not yet arrived. You go down on dirt paths and small bamboo bridges; in some places the farmers ask for a small donation to pass. Swings and nests for photos are private paid attractions. Those who climb Gunung Batur for sunrise see Tegalalang on the way back. Then the Monkey Forest, a park with three temples among huge trees and hundreds of macaques: bag closed, the monkeys are not to be touched or fed. On foot, Pura Taman Saraswati with its lotus pond, and the market. The hot afternoon is for a break.',
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 14, minuti: 17, nelMioViaggio: 'about half an hour' },
        { da: 'Ubud', a: 'Gunung Batur (trek start)', km: 45, minuti: 38 },
      ],
      luoghi: [
        { nome: 'Tegalalang rice terraces', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'About 25,000 IDR, varies with the access point (from the trip)', fonti: ['osm'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Hotel pick-up between 2 and 3, about two hours of climbing, with an agency or your accommodation.', fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Every day 9-18, last entry at 17', biglietto: 'Adults 130,000 IDR, children 100,000 IDR', nota: 'There is rabies on Bali: no contact with the monkeys.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
        { nome: 'Pura Taman Saraswati', indirizzo: 'Jl. Kajeng, Ubud', gps: [-8.50586, 115.26152], fonti: ['osm'] },
        { nome: 'Pasar Ubud (market)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50781, 115.26346], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ubud, Villa Jacques.',
      nota: 'In temples shoulders and legs covered; the sarong is lent or rented at the entrance. For scooter hire in Ubud Rick recommends Feby Yastika, but only for those who can already ride well.',
    },
    {
      numero: 3,
      titolo: 'Sidemen and the Gunung Agung valley',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Trip to Sidemen, at the foot of Gunung Agung. The terraces are less touristy than Tegalalang and the coaches hardly ever arrive. The road goes down towards Klungkung and climbs back up into the valley with many bends. It is worth leaving early: the summit of Agung, Bali\'s sacred volcano, is best seen in the morning. You walk among the rice fields and stop at a warung overlooking the volcano; the paths are not marked, and a village guide keeps you from ending up in people\'s courtyards. In Klungkung the Kerta Gosa, the kingdom\'s old hall of justice, with ceilings painted in the Kamasan style. In the valley, the songket workshops. Back before dark.',
      tratte: [
        { da: 'Ubud', a: 'Kerta Gosa (Klungkung)', km: 22, minuti: 17 },
        { da: 'Klungkung', a: 'Sidemen', km: 10, minuti: 16, nelMioViaggio: 'Ubud-Sidemen 1-1.5 hours' },
      ],
      luoghi: [
        { nome: 'Sidemen valley', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], fonti: ['osm'] },
        { nome: 'Kerta Gosa', indirizzo: 'Semarapura, Klungkung', gps: [-8.5355, 115.4039], biglietto: 'Modest ticket', nota: 'Coordinates from the site\'s Bali page.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ubud. Those who want to slow down will find guesthouses among the Sidemen rice fields.',
      nota: 'Few ATMs in the valley. With the driver, ask beforehand whether fuel and parking are included. The Farnesina (Italian Foreign Ministry) points out that Agung is still active and can close the airport at short notice.',
    },
    {
      numero: 4,
      titolo: 'By fast boat from Sanur to Nusa Lembongan',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'To Sanur port with a driver, leaving early: in the morning the traffic towards the coast converges right there, and inside the port the apps do not load. Check in at the company desk at least half an hour before. In about half an hour by boat you reach Nusa Lembongan, the quietest of the Nusa; you often land on the beach with your feet in the water. In the afternoon the mangroves of the north-east coast, by small boat when the tide is high, and Devil\'s Tear, the cliff where the waves explode against the rock: stay behind the higher rocks. At sunset the Yellow Bridge to Nusa Ceningan and the Blue Lagoon. Jump from the cliff only when the sea is calm and never alone.',
      tratte: [
        { da: 'Ubud', a: 'Sanur port', km: 20, minuti: 20, nelMioViaggio: '45 minutes-1 hour in the morning' },
        { da: 'Sanur', a: 'Nusa Lembongan', km: 19, minuti: 30, mezzo: 'fast boat (straight line)', nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Sanur port', indirizzo: 'Sanur, Denpasar', gps: [-8.66962, 115.26088], nota: 'Several companies and several sailings a day; timetables and prices change. Book the day before.', fonti: ['osm'] },
        { nome: 'Devil\'s Tear', indirizzo: 'Jungutbatu, Nusa Lembongan', gps: [-8.69076, 115.42929], nota: 'Big waves arrive without warning.', fonti: ['osm'] },
        { nome: 'Lembongan mangroves', indirizzo: 'North-east coast of Nusa Lembongan', nota: 'Tour of about an hour, price to be agreed on the spot.', fonti: [] },
        { nome: 'Yellow Bridge and Blue Lagoon', indirizzo: 'Between Nusa Lembongan and Nusa Ceningan', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Lembongan (name not noted).',
      nota: 'On the Nusa foreign tourists pay a tax on arrival, separate from Bali\'s: since 1 Sep 2026 the «One Gate One Destination» system collects it at the port, plus a ticket for each main site, which can also be bought before leaving with a QR code. The boat company gives you the amounts.',
      costiNoti: ['Nusa tax about 25,000 IDR for foreign adults (from the trip and the press, not confirmed)'],
    },
    {
      numero: 5,
      titolo: 'From Lembongan to Nusa Penida: snorkelling with manta rays',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        'In the morning a local boat, arranged with your accommodation, takes you to Nusa Penida in a few minutes. A day at sea: the snorkelling trip to Manta Point usually also stops at Crystal Bay, Gamat Bay and the Toyapakeh wall. Trips leave in the morning, when the sea is calmer, and the crew decides whether to go. The manta rays are often there, but not always; they are not to be touched and are watched from a few metres away. At Manta Point there is often swell and the water is cooler than expected: if you are not confident, ask for a life jacket. The afternoon is for settling in, on the north coast between Toyapakeh and Ped or on the west side. On Penida I spent three nights and I recommend it that way: here there are two, to stay within 14 days.',
      tratte: [{ da: 'Nusa Lembongan', a: 'Nusa Penida (Toyapakeh)', km: 4, minuti: 15, mezzo: 'local boat (estimate)', nelMioViaggio: 'a few minutes' }],
      luoghi: [
        { nome: 'Crystal Bay', indirizzo: 'Sakti, Nusa Penida', gps: [-8.71552, 115.45749], nota: 'Sunset and snorkelling close to shore.', fonti: ['osm'] },
        { nome: 'Manta Point', indirizzo: 'South-west coast of Nusa Penida', nota: 'Only on an organised trip, in good sea conditions. Ask whether mask, fins and life jacket are included.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Penida, north coast or west side (name not noted).',
      nota: 'Few ATMs, on the north coast: arrive with cash. In the evening book the driver for tomorrow, leaving before dawn.',
    },
    {
      numero: 6,
      titolo: 'Nusa Penida: Kelingking, Broken Beach and Angel\'s Billabong',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        'Departure around six for Kelingking Beach, the T-Rex-shaped bay: by midday it is a queue of people on a steep path, at dawn the viewpoint is almost empty. The descent to the beach takes 30-45 minutes over steps, rocks and bamboo handrails, and the climb back up is harder. In the rain you do not go down, and on the beach you only get your feet wet because of the currents. Then Broken Beach, the rock arch over the sea, and Angel\'s Billabong, the natural pool on the cliff: swim only at low tide with a calm sea, because the waves wash over the edge. Those who prefer the east coast go to Diamond Beach and Atuh: both coasts on the same day are too much.',
      tratte: [{ da: 'Toyapakeh', a: 'Kelingking', km: 14, minuti: 18, nelMioViaggio: 'slow roads: even a few km take a long time' }],
      luoghi: [
        { nome: 'Kelingking Beach', indirizzo: 'Bunga Mekar, Nusa Penida', gps: [-8.75126, 115.47313], nota: 'Closed shoes and water: there is no shade on the path.', fonti: ['osm'] },
        { nome: 'Angel\'s Billabong', indirizzo: 'Sakti, Nusa Penida', gps: [-8.73353, 115.44899], nota: 'If the waves are breaking, just look.', fonti: ['osm'] },
        { nome: 'Broken Beach', indirizzo: 'Sakti, Nusa Penida', nota: 'A few minutes\' walk from Angel\'s Billabong.', fonti: [] },
        { nome: 'Diamond Beach and Atuh', indirizzo: 'Pejukutan, east coast of Nusa Penida', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Nusa Penida, same accommodation.',
      nota: 'Narrow, steep roads full of potholes: a driver with a car takes away a lot of worries, with the list of stops agreed beforehand. Small entry and parking fees at the viewpoints, in cash or by QR code under the new system.',
      costiNoti: ['Ticket per main site about 25,000 IDR for foreigners, from 2026 (press, not confirmed)'],
    },
    {
      numero: 7,
      titolo: 'Back to Sanur and flight to Labuan Bajo',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'Morning boat from Penida to Sanur and then straight to Denpasar airport for the flight to Labuan Bajo. In rough seas the boats are delayed: an early-afternoon flight is better, and be at the airport an hour and a half or two before. On domestic flights the checked baggage allowance can be lower: check it if you travel with mask, fins and gear. The direct flight takes just over an hour, and Labuan Bajo airport is a few minutes from the centre. Stop by the boat operator to confirm the time and what is included. In the evening the Kampung Ujung night market on the seafront: you choose the fish at the stall, pay by weight and ask the price before it goes on the grill.',
      tratte: [
        { da: 'Nusa Penida', a: 'Sanur', km: 25, minuti: 40, mezzo: 'fast boat (straight line)', nelMioViaggio: '30-45 minutes' },
        { da: 'Sanur', a: 'Denpasar airport', km: 18, minuti: 19, nelMioViaggio: '30-60 minutes' },
        { da: 'Denpasar', a: 'Labuan Bajo (LBJ)', km: 520, minuti: 75, mezzo: 'flight (straight line)', nelMioViaggio: 'about 1 hour 15' },
      ],
      luoghi: [
        { nome: 'Komodo Airport (LBJ)', indirizzo: 'Labuan Bajo, Manggarai Barat', nota: 'A few minutes from the port and the hotels; almost all of them arrange a pick-up.', fonti: [] },
      ],
      mangiare: [{ nome: 'Kampung Ujung night market', cosa: 'Catch of the day grilled, much cheaper than the restaurants on the harbour', indirizzo: 'Labuan Bajo seafront', stato: 'non-provato', fonti: [] }],
      dormire: 'Labuan Bajo, near the port (name not noted).',
      nota: 'The Farnesina (Italian Foreign Ministry) reports harassment and assaults on female tourists in Labuan Bajo and Flores: be careful in the evening in poorly lit areas.',
    },
    {
      numero: 8,
      fino: 10,
      titolo: 'Three days on a boat in Komodo National Park',
      paginaSito: '/esperienze/indonesia/trekking-draghi-komodo',
      racconto:
        'Three days and two nights on board: sleeping on the boat is the only way to be on Padar at dawn, before the groups. I did the liveaboard with Kanha Loka, and I recommend it. On the first day Kelor, with a short climb and a swim, then Rinca, wilder than Komodo, to be requested specifically: an hour on foot with the ranger, who holds only a forked stick. The dragons almost always stay still, but their size is impressive. At sunset the boat stops off Kalong, from which the flying foxes take off. On the second day you land on Padar in the dark: half an hour of steps to the ridge, with three bays and three different sands below. Then Pink Beach, where the snorkelling is worth more than the beach, and in the afternoon Komodo island from Loh Liang, with a short, medium or long route behind the ranger. On the third day, if currents and season allow, Manta Point, where you snorkel with the guide letting the current carry you while the boat follows, then Taka Makassar, the sandbank that emerges at low tide, and Kanawa, with the reef close to shore. Back in Labuan Bajo in the afternoon.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Rinca (Loh Buaya)', km: 26, minuti: 120, mezzo: 'boat (straight line, via Kelor)' },
        { da: 'Rinca', a: 'Padar', km: 19, minuti: 90, mezzo: 'boat (straight line, via Kalong)' },
        { da: 'Padar', a: 'Pink Beach', km: 8, minuti: 40, mezzo: 'boat (straight line)' },
        { da: 'Pink Beach', a: 'Komodo (Loh Liang)', km: 4, minuti: 20, mezzo: 'boat (straight line)' },
        { da: 'Komodo', a: 'Kanawa', km: 29, minuti: 120, mezzo: 'boat (straight line, via Manta Point and Taka Makassar)' },
        { da: 'Kanawa', a: 'Labuan Bajo', km: 14, minuti: 50, mezzo: 'boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Komodo National Park', indirizzo: 'Manggarai Barat, East Nusa Tenggara', web: 'komodonationalpark.org', gps: [-8.58919, 119.46241], biglietto: 'Foreigners 250,000 IDR per person a day, trekking, wildlife watching and snorkelling included; diving 25,000 IDR per activity. The park has asked to raise it to 350,000 IDR, with no date.', nota: 'Since 1 Apr 2026 at most 1,000 visitors a day: the operator books for you, including the Padar time slots.', fonti: ['komodo', 'komodo-tariffa', 'komodo-quota'] },
        { nome: 'Rinca island (Loh Buaya)', indirizzo: 'Komodo National Park', gps: [-8.65927, 119.7256], nota: 'Only with the ranger. Anyone with open wounds or their period should say so beforehand. Coordinates from the site\'s Komodo page.', fonti: [] },
        { nome: 'Pulau Padar', indirizzo: 'Komodo National Park', gps: [-8.6627, 119.55574], nota: 'Climb about 30 minutes, steep: head torch, closed shoes and water.', fonti: ['osm'] },
        { nome: 'Pink Beach', indirizzo: 'Komodo National Park', gps: [-8.60137, 119.52052], nota: 'Get into the water where the crew tells you. Coordinates from the site\'s Komodo page.', fonti: [] },
        { nome: 'Komodo island (Loh Liang)', indirizzo: 'Komodo National Park', gps: [-8.56831, 119.5069], nota: 'In single file behind the ranger, no getting closer for photos. Coordinates from the site\'s Komodo page.', fonti: [] },
        { nome: 'Manta Point and Taka Makassar', indirizzo: 'Komodo National Park', nota: 'Manta rays are not to be chased or touched; with fins on you stay above the coral, never resting on it.', fonti: [] },
        { nome: 'Kelor, Kalong and Kanawa', indirizzo: 'Komodo National Park', nota: 'Spots and times depend on the tides: the crew decides.', fonti: [] },
      ],
      mangiare: [{ nome: 'Onboard cooking', cosa: 'Rice, fish and vegetables cooked by the crew', stato: 'non-provato', fonti: [] }],
      dormire: 'Two nights on board, then Labuan Bajo (accommodation to be booked before boarding).',
      nota: 'Before paying, ask what the cabin is like, whether snorkelling gear is included and who pays the park tickets, and check the life jackets. The Farnesina (Italian Foreign Ministry) asks travellers to avoid crossings after sunset. Cash for tips for the crew and the rangers.',
      costiNoti: ['3-day, 2-night tour: price varies with the boat and cabin (from the trip)'],
    },
    {
      numero: 11,
      titolo: 'Labuan Bajo, a spare day',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'A day kept free on purpose. If the weather cancelled a trip, you make it up here. If everything went smoothly, it is the day for a dive with a dive centre in town, with your certification card and logbook: trips leave early in the morning, with two or three dives and back in the afternoon. Between the last dive and the flight, the most widely used guidelines require at least 18 hours after multiple dives: with tomorrow\'s flight you dive only in the morning and only if the flight is in the afternoon. Those who do not dive go to the Batu Cermin cave, a few kilometres from the centre, or to Cunca Wulang, a canyon with pools about an hour\'s drive away.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Batu Cermin cave', km: 4, minuti: 5 },
        { da: 'Labuan Bajo', a: 'Cunca Wulang', km: 30, minuti: 60, nelMioViaggio: 'about an hour (estimate from the trip)' },
      ],
      luoghi: [
        { nome: 'Batu Cermin cave', indirizzo: 'Labuan Bajo, Komodo, Manggarai Barat', gps: [-8.48374, 119.89796], nota: 'Inside with a local guide and a helmet. Coordinates from the site\'s Komodo page.', fonti: [] },
        { nome: 'Cunca Wulang waterfall', indirizzo: 'Labuan Bajo hinterland', nota: 'Swimming in the pools in the dry season, with a guide or driver.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Labuan Bajo (name not noted).',
      costiNoti: ['Diving: park fee 25,000 IDR per activity, plus the dive centre'],
    },
    {
      numero: 12,
      titolo: 'Flight to Bali and arrival in Uluwatu',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Midday flight from Labuan Bajo to Denpasar and the road to Uluwatu, on the southern tip of Bali, close to the airport. The distances between beaches, temple and accommodation cannot be covered on foot: you need a driver, the apps or, for experienced riders, a scooter. The south around Seminyak and Canggu is concrete and traffic; Uluwatu has the same coast with more character. To sleep, the area between Bingin, Padang Padang and Suluban. The afternoon is for resting after the days on the boat, the evening for a warung on the Bingin cliffs at sunset.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Denpasar', km: 520, minuti: 75, mezzo: 'flight (straight line)', nelMioViaggio: 'about 1 hour 15' },
        { da: 'Denpasar airport', a: 'Uluwatu', km: 21, minuti: 29, nelMioViaggio: '45 minutes-1 hour' },
      ],
      luoghi: [{ nome: 'Bingin beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] }],
      mangiare: [{ nome: 'Warungs on the Bingin cliff', cosa: 'Dinner watching the sun go down over the ocean', indirizzo: 'Bingin, Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Uluwatu, between Bingin, Padang Padang and Suluban (name not noted).',
      nota: 'Find out today about times and tickets for tomorrow\'s Kecak.',
    },
    {
      numero: 13,
      titolo: 'Uluwatu: beaches and the Kecak dance at sunset',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'The Uluwatu beaches lie at the bottom of staircases in the rock: Padang Padang, Bingin, Suluban with its bar in the cave. Go in the morning, with the stairs in the shade and the tide low, because at Suluban and Bingin the sand almost disappears at high tide. The reef is sharp and close to the surface: get in where the others get in. For a surf lesson Rick recommends Hendra, who teaches in Kuta. In the late afternoon Pura Luhur Uluwatu, on the edge of a cliff dropping sheer into the ocean, with the sarong handed out at the entrance and the path along the cliff. At sunset the Kecak dance, dozens of men in a circle making all the music with their voices: of everything on Bali, it is what stayed with me most. Arrive an hour early.',
      tratte: [],
      senzaStrada: 'Driver, apps or scooter between the beaches and the temple.',
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Temple entry and Kecak are separate. Kecak about 150,000 IDR, around 18 (from the trip). The monkeys steal glasses, phones and hats.', fonti: ['osm'] },
        { nome: 'Padang Padang beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.84388, 115.18928], biglietto: 'About 15,000 IDR for foreigners, in cash (from the trip)', fonti: ['osm'] },
        { nome: 'Suluban beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.81555, 115.08832], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Uluwatu.',
      nota: 'The Farnesina (Italian Foreign Ministry) warns of strong currents on the Indian Ocean beaches and of fatal methanol cases from counterfeit spirits and arak: sealed bottles and licensed venues.',
    },
    {
      numero: 14,
      titolo: 'Departure from Denpasar',
      paginaSito: '/viaggi/bali-nusa-komodo',
      racconto:
        'From Uluwatu to the airport the road is short, but traffic in the south is unpredictable: for international flights be at the airport at least three hours early. If the flight leaves in the evening there is a morning left for the sea, with a late check-out for a shower after the last swim. Those with a free afternoon stop at Jimbaran, on the way to the airport, for grilled fish on the beach at sunset. Spend your leftover rupiah before security.',
      tratte: [{ da: 'Uluwatu', a: 'Denpasar airport', km: 21, minuti: 29, nelMioViaggio: '30 minutes-1 hour' }],
      luoghi: [{ nome: 'Ngurah Rai Airport (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], fonti: ['osm'] }],
      mangiare: [{ nome: 'Restaurants on Jimbaran beach', cosa: 'Grilled fish at sunset', indirizzo: 'Jimbaran', stato: 'non-provato', fonti: [] }],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Denpasar airport', 'Ubud', 'Nusa Lembongan', 'Nusa Penida', 'Labuan Bajo', 'Padar'],
    ritorno: ['Padar', 'Labuan Bajo', 'Uluwatu'],
    legenda: 'Solid line: Bali, the Nusa and the flight to Labuan Bajo. Dashed line: the boat tour in the park and the return flight to Uluwatu.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): in southern Bali it almost always takes longer, and the column of times noted on the trip says so. Flights and boats are straight-line distances, with the times from the trip or estimated.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Documents, taxes and bookings',
    titolo: 'What to fill in, pay and book in advance',
    occhiello: 'The first decision',
    regola:
      'To enter you need the visa on arrival (e-VOA, 500,000 IDR, 30 days: enough for two weeks) and the All Indonesia declaration, within the three days before arrival. On Bali you pay 150,000 IDR of tourist tax online, on the Nusa a local tax at the port and the site tickets. Komodo National Park has a quota of 1,000 visitors a day: book the boat with nights on board early, with the Padar time slots already set by the operator.',
    scenari: [
      { situazione: 'Boat to the Nusa', scelta: 'Book the day before, with the company; get to Sanur port half an hour early with a driver' },
      { situazione: 'Liveaboard in Komodo', scelta: 'Book before you leave and ask in writing what is included: cabin, gear, park tickets, Padar time slots' },
      { situazione: 'Diving', scelta: 'Dive centre booked in advance; park fee 25,000 IDR per activity; at least 18 hours before the flight' },
      { situazione: 'Flight to Labuan Bajo', scelta: 'Early afternoon on day 7, to have a margin on the boat from Penida' },
    ],
    esito: 'Day 11 in Labuan Bajo is the trip\'s buffer: do not fill it before you know how the sea has behaved.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'komodo-quota', 'komodo-tariffa', 'nusa-onegate'],
  },
  primaDiPartire: id.primaDiPartire.map((sez) => ({
    ...sez,
    righe: sez.righe
      .filter((r) => !['Exit', 'Nyepi', 'Sulawesi', 'Sumatra', 'Villages'].includes(r.voce))
      .map((r) => {
        if (r.voce === 'When to go') return { ...r, valore: 'From April to October, the dry season on Bali and the Nusa; in Komodo it lasts until December. For the crossings the sea matters more than the rain: in rough seas the boats are delayed or do not sail. Rains from October to April.' }
        if (r.voce === 'Time zone') return { ...r, valore: 'Bali, the Nusa and Flores are all on WITA: +7 hours compared with Italian standard time (late October to late March), +6 when Italy is on summer time. Indonesia does not change its clocks.' }
        if (r.voce === 'Cards and cash') return { ...r, valore: 'On Bali cards are accepted almost everywhere, but do not lose sight of them while paying. On the Nusa and in Labuan Bajo you need cash: on Penida there are few ATMs, on the north coast. Cash for the tips on the boat too.' }
        if (r.voce === 'Malaria') return { ...r, valore: 'Flores and Komodo National Park are in the eastern provinces listed as endemic: discuss prophylaxis with your doctor. Bali is not listed by the Farnesina (Italian Foreign Ministry).' }
        if (r.voce === 'Domestic flights') return { ...r, valore: 'Two flights, Denpasar-Labuan Bajo and back, direct with several airlines that change: check the routes when you book. Eruptions can close airports at short notice.' }
        return r
      }),
  })).concat([
    {
      titolo: 'Sea, Nyepi and variations',
      righe: [
        { voce: 'Currents', valore: 'Strong between the Komodo islands and around Penida: swim only where the crew says, never alone, and check the life jackets before boarding.', fonti: ['vs-id'] },
        { voce: 'Nusa tax', valore: 'Since 1 Sep 2026 foreign tourists pay the island entry and a ticket for each main site at the port, also online with a QR code before leaving Bali. Amounts to be confirmed with the boat company.', fonti: ['nusa-onegate', 'nusa-tassa'] },
        { voce: 'Nyepi', valore: 'The Balinese New Year, in March on a date that changes: Bali stops for 24 hours and the airport closes. If it falls on your dates, move the flights to Labuan Bajo.' },
        { voce: 'With one more day', valore: 'A third night on Nusa Penida, for the other coast.' },
        { voce: 'With one day less', valore: 'Skip Sidemen; it is worth keeping the spare day in Labuan Bajo.' },
      ],
    },
  ]),
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: id.emergenze.ospedali.filter((o) => o.nome.startsWith('BIMC')),
  },
  contatti: [
    { gruppo: 'Official websites', voci: id.contatti[0].voci.filter((v) => vociUfficiali.includes(v.nome)) },
    { gruppo: 'Transport', voci: id.contatti[1].voci.filter((v) => v.nome !== 'KAI and the Access by KAI app') },
    {
      gruppo: 'Contacts mentioned in the trip',
      nota: 'These are the contacts Rick recommends. The numbers of guides and private individuals are not in this guide: you will find them on the site\'s Bali page.',
      voci: [
        { nome: 'Villa Jacques', cosa: 'Ubud, where Rick stayed: «it was beautiful». Booked through villa rental platforms', indirizzo: 'Ubud', stato: 'usato', fonti: [] },
        { nome: 'Pande Wirta', cosa: 'Italian-speaking guide on Bali: «good and professional»', stato: 'usato', fonti: [] },
        { nome: 'Feby Yastika', cosa: 'Scooter hire in Ubud', stato: 'usato', fonti: [] },
        { nome: 'Hendra', cosa: 'Surf lessons in Kuta', stato: 'usato', fonti: [] },
        { nome: 'Kanha Loka', cosa: 'Liveaboard in Komodo National Park, recommended by Rick', indirizzo: 'Labuan Bajo', stato: 'usato', avviso: 'Contacts not given in the trip: look for them on the operator\'s official channels.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Denpasar and back' },
      { voce: 'Flights Denpasar-Labuan Bajo and back' },
      { voce: 'Visa and Bali tax', costo: '500,000 IDR + 150,000 IDR', nota: 'Viaggiare Sicuri and Love Bali' },
      { voce: 'Nusa tax and site tickets', costo: 'about 25,000 IDR each', nota: 'press, not confirmed' },
      { voce: 'Fast boats Sanur-Lembongan and Penida-Sanur', nota: 'varies with the company and season' },
      { voce: 'Monkey Forest', costo: '130,000 IDR' },
      { voce: 'Komodo National Park', costo: '250,000 IDR a day', nota: 'diving 25,000 IDR per activity; possible increase to 350,000 IDR' },
      { voce: 'Boat with 2 nights on board', nota: 'varies with the boat and cabin' },
      { voce: 'Drivers on Bali', costo: '300,000-600,000 IDR per leg', nota: 'rough figure, from the Java-Bali-Gili trip' },
      { voce: 'Kecak at Uluwatu', costo: 'about 150,000 IDR', nota: 'rough figure, from the trip' },
      { voce: 'Accommodation', nota: 'mid-range on Bali and the Nusa, wide choice in Labuan Bajo' },
      { voce: 'Meals', nota: 'a few euros in warungs and at the night market, more in tourist places' },
    ],
    nota: '«Rough» prices are the ones noted during the trip: check them before paying. Boats and Nusa taxes change often.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity and two blank pages', 'e-VOA receipt and All Indonesia declaration', 'Bali tax voucher', 'Certification card and logbook, if you dive', 'International driving permit valid for motorbikes, if you ride a scooter', 'Policy covering medical expenses, repatriation and diving'] },
    { gruppo: 'Sea and boat', voci: ['Your own mask', 'Reef-safe sunscreen', 'T-shirt for snorkelling', 'Dry bag', 'Water shoes', 'Hat', 'Cash for tips'] },
    { gruppo: 'Walks', voci: ['Closed shoes with good grip for Kelingking and Padar', 'Head torch', 'Water bottle'] },
    { gruppo: 'Temples and health', voci: ['Sarong or light long trousers', 'Repellent', 'Personal medicines and anti-diarrhoea tablets', 'Malaria prophylaxis, if decided with your doctor'] },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/bali-nusa-komodo' },
    { titolo: 'Bali', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Komodo', path: '/destinazioni/indonesia/komodo' },
    { titolo: 'A day on Nusa Penida', path: '/esperienze/indonesia/giornata-nusa-penida' },
    { titolo: 'The Komodo dragons', path: '/esperienze/indonesia/trekking-draghi-komodo' },
  ],
  nonVerificato: [
    'Amounts of the Nusa tax and the site tickets: about 25,000 IDR according to the trip and the press, no official text of Klungkung Regency consulted',
    'Timetables and prices of the Sanur-Lembongan and Penida-Sanur fast boats, and of the snorkelling trips',
    'Routes and airlines of the Denpasar-Labuan Bajo flights',
    'Prices of Tegalalang, Padang Padang, Kerta Gosa and the Uluwatu Kecak: only the trip and the press',
    'Hospitals on Nusa Penida and in Labuan Bajo: the UK government list does not include any',
    'Coordinates from the site, not from OpenStreetMap: Kerta Gosa, Rinca, Pink Beach, Loh Liang, Batu Cermin. Missing: Yellow Bridge, Blue Lagoon, the mangroves, Toyapakeh, Broken Beach, Diamond Beach, Manta Point, Kelor, Kalong, Taka Makassar, Kanawa, Cunca Wulang, Labuan Bajo airport, Kampung Ujung and Jimbaran: geocoding was not responding on the day of the check. Nusa Lembongan is marked on Devil\'s Tear',
    'Boat legs in the park: straight-line distances between approximate coordinates, estimated times',
    'Kanha Loka contacts: they are not in the trip or on the tips page',
  ],
  consultate: 'Checked on 2 December 2026. Prices, local taxes and park rules change often: before paying, always check the official source.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'nusa-onegate', titolo: 'Bali.live, the «One Gate One Destination» system on Nusa Penida (1 Sep 2026)', url: 'https://bali.live/p/jams-of-cars-and-people-a-new-tourist-fee-system-is-up-and-running-on-nusa-penida' },
    { id: 'nusa-tassa', titolo: 'Stamped Nomad, Nusa Penida: 25,000 IDR per site from 1 Aug 2026', url: 'https://www.stampednomad.com/updates/indonesia-charges-tourists-idr-25000-per-stop-in-nusa-penida-as-of-aug-1' },
  ],
}
