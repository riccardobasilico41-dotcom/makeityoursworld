import type { Guida } from '@/content/guide/types'
import { indonesiaComune } from './indonesia-comune'

/**
 * English translation of src/content/guide/indonesia-itinerario.ts.
 *
 * PDF guide «Indonesia in 35 days». The story comes from src/content/viaggi/48-indonesia-itinerario.md
 * (composite itinerary: the best of six trips to Indonesia made with friends, put in a row over 35 days).
 * In the markdown the first-person passages are still marked as a draft: here the days are told
 * impersonally, and the first person stays only where the trip is certain
 * (six trips with friends, Wale Adventure, the durian).
 *
 * The country sections (before you go, emergencies, contacts, budget, language, phrasebook, numbers,
 * sources) come from indonesia-comune.ts, the shared English translation also used by
 * giava-bali-gili.ts and sumatra-mentawai.ts. Packing list, site pages, unverified items and the days
 * are translated here. Other English guides import `guidaIndonesia` from this file.
 *
 * Check of 2 December 2026:
 * - Entry, emergencies, embassy, safety, volcanoes and health: Viaggiare Sicuri, Indonesia country page (updated 16 Oct 2026).
 * - Bali tax: lovebali.baliprov.go.id. Exchange rate: ECB, 2 Dec 2026.
 * - Parks: official Ijen website (AyoKeTamanNasional), ANTARA news and local press for Bromo, Rinjani,
 *   Komodo and Kelimutu (closures for fires and earthquake in 2026). Monkey Forest: official website.
 * - Hospitals: UK government list (updated 9 Jul 2026) and BIMC website.
 * Prices marked «from the trip» are the ones Rick noted down and could not find on an official source.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Flights, boats and ferries: straight line.
 * Coordinates: OpenStreetMap (Nominatim and Photon). Places without coordinates are listed in `nonVerificato`.
 */

export const guidaIndonesia: Guida = {
  slug: 'indonesia-itinerario',
  tripSlug: 'indonesia-itinerario',
  paese: 'Indonesia',
  titolo: 'Indonesia',
  sottotitolo: 'From Sumatra to Sulawesi, island by island: orangutans, volcanoes, Bali, Rinjani, Komodo, Flores and Tana Toraja. Thirty-five days.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I have been to Indonesia six times, always with friends. This route puts the best of those trips in a row over thirty-five days: seven islands, from the orangutans of Sumatra to the tongkonan houses of Sulawesi. Raja Ampat stays out, because its best season is the opposite of the rest of the route.',
    'It also works split in two: Part 1 (Sumatra, Java and Bali, 20 days) and Part 2 (Lombok, Komodo, Flores and Sulawesi, 15 days). Here you will find the legs with distances and times, the places with address and coordinates, the documents to fill in before entering, the areas where the Farnesina (Italian Foreign Ministry) asks for caution, hospitals, the embassy and official contacts.',
    'I rechecked rules, parks and contacts on 2 December 2026. In 2026 Bromo, Ijen and Rinjani closed because of fires and Kelimutu because of an earthquake: check the park websites before you leave. Where a ticket price cannot be found on an official source I say so, and tell you where to check it.',
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site\'s page',
    'e-VOA, All Indonesia and the Bali tax: what to fill in, when and where. The visa lasts 30 days, the trip 35',
    'The 2026 park closures: Bromo and Ijen for the fires, Rinjani, Kelimutu after the earthquake, the daily quota at Komodo',
    'The Farnesina\'s (Italian Foreign Ministry) caution areas along the route and the volcanoes to stay away from',
    'Italian Embassy in Jakarta, Italian honorary consulate in Bali, reference hospitals, emergency numbers',
    'The Probolinggo and Bromo scams, with the reference prices noted on the trip',
    'Basic Indonesian phrasebook',
  ],
  tappe: [
    { nome: 'Bukit Lawang', gps: [3.54803, 98.12717], giorno: 'Days 1-2', etichetta: 'sinistra' },
    { nome: 'Berastagi', gps: [3.19287, 98.50918], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Lake Toba · Samosir', gps: [2.67057, 98.86082], giorno: 'Days 4-5', etichetta: 'sotto' },
    { nome: 'Jakarta', gps: [-6.1754, 106.82717], giorno: 'Day 6', etichetta: 'sopra' },
    { nome: 'Yogyakarta', gps: [-7.81915, 110.37064], giorno: 'Days 6-8', etichetta: 'sotto' },
    { nome: 'Bromo', gps: [-7.94207, 112.95298], giorno: 'Days 9-10', etichetta: 'sopra' },
    { nome: 'Ijen', gps: [-8.05792, 114.24171], giorno: 'Days 10-11', etichetta: 'sopra' },
    { nome: 'Bali · Ubud', gps: [-8.51702, 115.25505], giorno: 'Days 12-20', etichetta: 'sotto' },
    { nome: 'Rinjani · Gili', gps: [-8.41022, 116.39723], giorno: 'Days 21-25', etichetta: 'sopra' },
    { nome: 'Labuan Bajo · Komodo', gps: [-8.48993, 119.87646], giorno: 'Days 26-28', etichetta: 'sotto' },
    { nome: 'Bajawa', gps: [-8.7851, 120.97521], giorno: 'Day 29', etichetta: 'sotto' },
    { nome: 'Kelimutu · Ende', gps: [-8.76551, 121.79834], giorno: 'Days 30-31', etichetta: 'destra' },
    { nome: 'Makassar', gps: [-5.13389, 119.40552], giorno: 'Day 32 · Day 35', etichetta: 'sinistra' },
    { nome: 'Tana Toraja', gps: [-2.97046, 119.89872], giorno: 'Days 32-34', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Medan and transfer to Bukit Lawang',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'You land at Kualanamu International, Medan\'s airport, and go to Bukit Lawang by private car: a good three hours on roads that get worse as you approach the park. There is no direct public transport from the airport, so almost everyone has the guesthouse send a car, and the guesthouse often organises the trekking too. Many guesthouses on the Bohorok river can only be reached on foot, along paths and small bridges: a backpack is better than a wheeled suitcase. In the evening you go over the trekking rules: a certified guide, no food to lure the animals, no city shoes.',
      tratte: [{ da: 'Kualanamu Airport (KNO)', a: 'Bukit Lawang', km: 115, minuti: 107, nelMioViaggio: '3-4 hours' }],
      luoghi: [
        { nome: 'Kualanamu International Airport (KNO)', indirizzo: 'Jl. Bandar Udara Kualanamu, Beringin, Deli Serdang', gps: [3.6313, 98.87475], nota: 'For Medan city there is the Railink train (35-45 minutes) or a taxi from the official desk. Withdraw cash here: there are few ATMs in Bukit Lawang.', fonti: ['osm'] },
        { nome: 'Bukit Lawang', indirizzo: 'Bahorok, Langkat, North Sumatra', gps: [3.54803, 98.12717], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warungs on the Bohorok river', cosa: 'Simple dinner in the warungs overlooking the river, in the village', indirizzo: 'Bukit Lawang', stato: 'usato', fonti: [] }],
      dormire: 'Bukit Lawang, guesthouse along the Bohorok river (name not noted). It pays to book accommodation, transfer and trekking together.',
      nota: 'Choose flights that land by early afternoon: the road to Bukit Lawang, with potholes, lorries and little lighting, is best avoided at night.',
      costiNoti: ['Private car airport-Bukit Lawang: roughly 650,000-700,000 IDR (from the trip)'],
    },
    {
      numero: 2,
      titolo: 'Trekking among the orangutans of Gunung Leuser',
      paginaSito: '/esperienze/indonesia/trekking-oranghi-bukit-lawang',
      racconto:
        'Trekking in the jungle of Gunung Leuser National Park: you climb through the mud holding on to roots, in a humid heat that takes your breath away, and a couple of hours can go by without seeing anything. Then a Sumatran orangutan, a critically endangered species different from the Bornean one, may come down onto a branch a few metres away. Some guides lure the animals with food to guarantee a sighting: refuse this when you book, choosing only certified guides registered at the park visitor centre. Back in Bukit Lawang in the afternoon.',
      tratte: [],
      senzaStrada: 'On foot in the park with the guide.',
      luoghi: [
        {
          nome: 'Gunung Leuser National Park',
          indirizzo: 'Entrance from Bukit Lawang, Langkat, North Sumatra',
          gps: [3.54803, 98.12717],
          nota: 'UNESCO World Heritage Site. Only with a certified guide. The park permit is usually included in the trekking price: ask for it in writing. Half a day or 1-2 days with a night in the jungle; many guides offer the return by tubing on the river.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukit Lawang, same guesthouse.',
      nota: 'Long trousers and long sleeves, repellent, shoes with a good sole.',
      costiNoti: ['Half-day guided trek: roughly 25-40 €, more for multi-day treks (from the trip)'],
    },
    {
      numero: 3,
      titolo: 'Berastagi, the Sibayak and Sinabung volcanoes',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'Transfer to the Berastagi plateau, beneath the cones of Sibayak and Sinabung. Here comes the question that returns all over Sumatra: scooter or driver? The mountain roads are narrow, winding and in poor condition, and with stops they take 5-8 hours. By scooter it is an experience for those who already ride confidently; the driver costs more but removes the risk of an accident or a breakdown on an isolated stretch. Those who want to can climb Sibayak, with the crater steaming up close; for everyone, a soak in the hot springs at the foot of the volcano. Along the road, Sumatran coffee in the warungs.',
      tratte: [{ da: 'Bukit Lawang', a: 'Berastagi', km: 98, minuti: 110, nelMioViaggio: '5-8 hours with stops' }],
      luoghi: [
        { nome: 'Gunung Sibayak', indirizzo: 'Berastagi, Karo, North Sumatra', nota: 'Climb with a guide recommended, leaving at dawn before the clouds and rain. Hot springs at the foot of the volcano, entry a few euros.', fonti: [] },
        { nome: 'Gunung Sinabung', indirizzo: 'Karo, North Sumatra', nota: 'The authorities advise against any movement within 5 km of the crater. Before going, check the alert level on magma.esdm.go.id.', fonti: ['vs-id', 'magma'] },
      ],
      mangiare: [],
      dormire: 'Berastagi (name not noted).',
      nota: 'By scooter only with real experience of mountain riding. The Farnesina (Italian Foreign Ministry) requires an international driving permit also valid for motorbikes and a helmet at all times.',
      costiNoti: ['Private driver for the leg: roughly 800,000-900,000 IDR, about 40-45 € at the December 2026 rate (from the trip)'],
    },
    {
      numero: 4,
      titolo: 'To Lake Toba and Samosir island',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'Road to Parapat, the port on Lake Toba, the largest volcanic lake in the world. Many drivers stop at the Sipiso-piso waterfall, which drops more than a hundred metres at the northern end of the lake. From Parapat the passenger ferry goes to Tuktuk, on Samosir island in the middle of the crater, where the homestays and restaurants are; the car ferry instead leaves from Ajibata and arrives in Tomok. The afternoon is free on the lake, and it is the first real rest of the trip.',
      tratte: [
        { da: 'Berastagi', a: 'Sipiso-piso waterfall', km: 38, minuti: 30 },
        { da: 'Sipiso-piso', a: 'Parapat', km: 80, minuti: 62, nelMioViaggio: 'Berastagi-Parapat about 3 hours' },
        { da: 'Parapat', a: 'Tuktuk (Samosir)', km: 9, minuti: 45, mezzo: 'passenger ferry (straight line)', nelMioViaggio: 'about 45 minutes' },
      ],
      luoghi: [
        { nome: 'Sipiso-piso waterfall', indirizzo: 'Pangambatan, Merek, Karo', gps: [2.91687, 98.51928], fonti: ['osm'] },
        { nome: 'Parapat port', indirizzo: 'Parapat, Girsang Sipangan Bolon, Simalungun', gps: [2.66176, 98.93918], nota: 'Passenger ferry to Tuktuk, frequent sailings during the day: ask at the pier for the time of the last one. Many guesthouses have their own jetty and the boat stops there if you ask when boarding.', fonti: ['osm'] },
        { nome: 'Ajibata port', indirizzo: 'Ajibata, Toba', gps: [2.653, 98.93336], nota: 'Car ferry, arrives in Tomok.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Samosir island, homestay in Tuktuk (name not noted).',
      nota: 'Leave Berastagi in the morning to have a margin on the last ferries. There are few ATMs on the island: arrive with cash.',
      costiNoti: ['Private driver Berastagi-Parapat: roughly 700,000-800,000 IDR (from the trip)'],
    },
    {
      numero: 5,
      titolo: 'Samosir and the Batak villages',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'A day for Batak culture, a largely Christian people: villages with saddle-roofed houses, steep and curved like the prow of a ship, the stone tombs of the ancestors and, at the times set for visitors, the Sigale-gale dances with life-size wooden puppets. These houses are different from the boat-roofed Toraja houses you see at the end of the trip. Here pork appears on the menus. Between the scattered villages a scooter is the most practical way to get around, and the roads are quieter than on the mainland.',
      tratte: [
        { da: 'Tuktuk', a: 'Huta Siallagan (Ambarita)', km: 6, minuti: 10 },
        { da: 'Ambarita', a: 'Simanindo', km: 7, minuti: 9 },
      ],
      luoghi: [
        { nome: 'Tomok', indirizzo: 'Simanindo, Samosir', gps: [2.6509, 98.86346], nota: 'Stone tombs of the Batak kings, landing of the ferry from Ajibata.', fonti: ['osm'] },
        { nome: 'Huta Siallagan', indirizzo: 'Jl. Lumban Nangka, Ambarita, Simanindo, Samosir', gps: [2.67891, 98.83647], nota: 'Batak village with the stone chairs of King Siallagan.', fonti: ['osm'] },
        { nome: 'Simanindo', indirizzo: 'Simanindo, Samosir', gps: [2.64203, 98.85611], nota: 'The Sigale-gale dances have fixed times for visitors: ask at the homestay.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Samosir, same homestay.',
      nota: 'Tomorrow you leave early: between the ferry and the road it takes many hours.',
      costiNoti: ['Scooter hire: 70,000-100,000 IDR a day, also for half a day (from the trip)'],
    },
    {
      numero: 6,
      titolo: 'Jakarta and the flight to Yogyakarta',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'From Samosir you head back to Kualanamu airport leaving at dawn, and a flight takes you to Jakarta, the capital and the country\'s air hub, with a clear limit: one day, no more. With little time you walk around Kota Tua, the old Dutch Batavia with Fatahillah square and the museums in colonial buildings, and Monas, the golden obelisk of the national monument. In the late afternoon a flight to Yogyakarta, with a base in the Prawirotaman area, quieter than Malioboro and within walking distance of everything.',
      tratte: [
        { da: 'Parapat', a: 'Kualanamu Airport', km: 164, minuti: 120, nelMioViaggio: '4-5 hours' },
        { da: 'Medan', a: 'Jakarta', km: 1387, minuti: 150, mezzo: 'flight (straight line)' },
        { da: 'Kota Tua', a: 'Monas', km: 9, minuti: 11, mezzo: 'Grab or Gojek' },
        { da: 'Jakarta', a: 'Yogyakarta (YIA)', km: 451, minuti: 80, mezzo: 'flight (straight line)', nelMioViaggio: 'just under an hour and a half' },
      ],
      luoghi: [
        { nome: 'Silangit Airport (alternative)', indirizzo: 'Siborong-Borong, Tapanuli Utara', gps: [2.2607, 98.97855], nota: 'About an hour and a half from Parapat, with direct flights to Jakarta.', fonti: ['osm'] },
        { nome: 'Kota Tua · Jakarta History Museum (Fatahillah)', indirizzo: 'Taman Fatahillah, Pinangsia, Taman Sari, Jakarta Barat', gps: [-6.13515, 106.81329], nota: 'According to the local press the museum is closed on Mondays: check the opening hours.', fonti: ['osm'] },
        { nome: 'Monas (Monumen Nasional)', indirizzo: 'Medan Merdeka, Gambir, Jakarta Pusat', gps: [-6.1754, 106.82717], nota: 'Going up to the top needs a separate ticket and places are limited.', fonti: ['osm'] },
        { nome: 'Soekarno-Hatta Airport (CGK)', nota: 'The airport train goes to BNI City and Manggarai in 45-55 minutes (about 70,000 IDR on the trip), tickets from the machines or with the Access by KAI app. Blue Bird taxis from the official rank.', fonti: ['vs-id'] },
        { nome: 'Yogyakarta Airport (YIA)', indirizzo: 'Temon, Kulon Progo', gps: [-7.89742, 110.0613], nota: 'On the coast, about an hour from the city.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Food carts around Kota Tua', cosa: 'Nasi uduk and soto from the street carts', indirizzo: 'Kota Tua, Jakarta', stato: 'usato', fonti: [] }],
      dormire: 'Yogyakarta, Prawirotaman area (name not noted).',
      nota: 'The Farnesina (Italian Foreign Ministry) asks travellers to avoid protests and demonstrations, which can suddenly turn violent. In Jakarta use only taxis from registered companies such as Blue Bird, or the apps.',
    },
    {
      numero: 7,
      titolo: 'Sunrise at Borobudur, sunset at Prambanan',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Wake up in the dark, leave around 3:30-4 for sunrise at Borobudur, the largest Buddhist temple in the world. Climbing the structure is done in time slots with a guide and with the sandals handed out at the entrance, and places are limited: book before you leave. Sunrise above the temple depends on special packages; if you cannot get a place, watch it from Punthuk Setumbu hill, with the temple rising out of the mist, and then go in with the first slot. The middle of the day is spent in the shade. In the late afternoon Prambanan, the largest Hindu complex in Indonesia, with the Sewu temple, almost always empty, in the same park.',
      tratte: [
        { da: 'Yogyakarta', a: 'Punthuk Setumbu', km: 47, minuti: 45, nelMioViaggio: 'about an hour and a half' },
        { da: 'Yogyakarta', a: 'Prambanan', km: 19, minuti: 19, nelMioViaggio: 'about 40 minutes' },
      ],
      luoghi: [
        { nome: 'Candi Borobudur', indirizzo: 'Borobudur, Magelang, Central Java', web: 'ticket.injourneydestination.id', gps: [-7.60641, 110.20454], nota: 'Two tickets: courtyard only (Temple Ground) or with the climb onto the structure (Temple Structure). Sunrise and Sunset are separate packages, 100 places a day each. Foreigners\' fees on the official website cannot be seen without buying.', fonti: ['osm', 'injourney'] },
        { nome: 'Punthuk Setumbu', indirizzo: 'Kembanglimus, Borobudur, Magelang', gps: [-7.60719, 110.17763], fonti: ['osm'] },
        { nome: 'Candi Prambanan', indirizzo: 'Jl. Raya Solo-Yogyakarta, Bokoharjo, Sleman', web: 'ticket.injourneydestination.id', gps: [-7.75223, 110.49153], nota: 'Same operator as Borobudur. Go in a couple of hours before closing; last entry about an hour before. There is a combined ticket with Borobudur.', fonti: ['osm', 'injourney'] },
        { nome: 'Candi Sewu', indirizzo: 'Bugisan, Prambanan, Klaten', gps: [-7.74434, 110.49289], nota: 'In the same park as Prambanan, included in the ticket.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Yogyakarta, Prawirotaman.',
      nota: 'The simplest way is a car with driver for the day. Tickets only on the official InJourney website (call centre WhatsApp +62 811 2688 000).',
      costiNoti: ['Foreigners\' entry: about $25 for each site, the Borobudur climb extra (from the trip, not confirmed)'],
    },
    {
      numero: 8,
      titolo: 'Yogyakarta: kraton, batik and Malioboro',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'A day in the city: the kraton, the sultan\'s palace, still in use and open only in the morning; Taman Sari, the sultan\'s water castle, a few minutes\' walk away; a batik workshop to see wax and dyes applied by hand; in the evening Malioboro, the street for shopping and street food. Try gudeg, the sweet jackfruit stew that divides those who taste it. Here a scooter is handy only for those who can ride in Indonesian traffic, dense and without the unwritten European rules; for everyone else there are Grab and Gojek.',
      tratte: [{ da: 'Prawirotaman', a: 'Kraton', km: 4, minuti: 6 }],
      senzaStrada: 'On foot, by scooter or with Grab and Gojek.',
      luoghi: [
        { nome: 'Kraton Ngayogyakarta Hadiningrat', indirizzo: 'Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.8088, 110.36273], orari: 'From the trip: Tuesday-Sunday 9-14, closed on Mondays. The official website does not publish opening hours.', biglietto: 'About 25,000 IDR for foreigners (from the trip)', fonti: ['osm', 'kraton'] },
        { nome: 'Taman Sari', indirizzo: 'Patehan, Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.81005, 110.35921], nota: 'Separate ticket, from the ticket office or on the kraton website.', fonti: ['osm', 'kraton'] },
        { nome: 'Jalan Malioboro', indirizzo: 'Malioboro, Yogyakarta', nota: 'Evening stroll and street food.', fonti: [] },
      ],
      mangiare: [{ nome: 'The gudeg places on Jalan Wijilan', cosa: 'Gudeg, the city\'s signature dish', indirizzo: 'Jl. Wijilan, Panembahan, Kraton, Yogyakarta', gps: [-7.80453, 110.36677], stato: 'usato', fonti: ['osm'] }],
      dormire: 'Yogyakarta, Prawirotaman.',
      costiNoti: ['Scooter hire 70,000-100,000 IDR a day, with an international driving permit valid for motorbikes (from the trip)'],
    },
    {
      numero: 9,
      titolo: 'By train to Surabaya and transfer to Cemoro Lawang',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Train from Yogyakarta to Surabaya Gubeng, 4-5 hours, then a train of about 2 hours to Probolinggo, the station closest to Bromo. Here you need to be on your guard: at the exit of the station and the bus terminal, touts say the public minivans have already left or are full, or that certain roads are closed, and offer private cars at up to three times the price. The defence is to ignore them, look for the public minivan or an agency with verifiable reviews, and not let yourself be rushed. Arrival in Cemoro Lawang, on the rim of the caldera, in the late afternoon: light dinner and early to bed.',
      tratte: [
        { da: 'Yogyakarta', a: 'Surabaya Gubeng', km: 270, minuti: 270, mezzo: 'train (straight line)', nelMioViaggio: '4-5 hours' },
        { da: 'Surabaya Gubeng', a: 'Probolinggo', km: 99, minuti: 120, mezzo: 'train (road distance)', nelMioViaggio: 'about 2 hours' },
        { da: 'Probolinggo station', a: 'Cemoro Lawang', km: 41, minuti: 43, mezzo: 'public minivan', nelMioViaggio: 'about an hour and a half uphill' },
      ],
      luoghi: [
        { nome: 'Stasiun Surabaya Gubeng', indirizzo: 'Jl. Gubeng Masjid, Surabaya', web: 'kai.id', gps: [-7.26531, 112.75264], nota: 'Tickets on the railway website or app (Access by KAI), to be bought a few days ahead. There are night trains too.', fonti: ['osm', 'kai'] },
        { nome: 'Stasiun Probolinggo', indirizzo: 'Probolinggo, East Java', gps: [-7.7429, 113.21597], nota: 'The public minivan to Cemoro Lawang leaves when it is full.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Cemoro Lawang guesthouses', cosa: 'Around Bromo and Ijen there is very little choice: you eat at the guesthouse', indirizzo: 'Cemoro Lawang', stato: 'usato', fonti: [] }],
      dormire: 'Cemoro Lawang, simple guesthouse (name not noted): hot water is not a given.',
      costiNoti: ['Train Yogyakarta-Surabaya: 75,000-285,000 IDR depending on the class (from the trip)', 'Public minivan Probolinggo-Cemoro Lawang: about 35,000 IDR per person (from the trip)'],
    },
    {
      numero: 10,
      titolo: 'Sunrise at Gunung Bromo and the Madakaripura waterfall',
      paginaSito: '/esperienze/indonesia/alba-bromo-jeep',
      racconto:
        'Departure around three in the morning in a shared jeep for the Penanjakan viewpoint. Sunrise with Bromo smoking in the foreground and Semeru in the background is spectacular, but you should know beforehand that it is also a car park with hundreds of jeeps and rows of raised phones. Then you go down to the foot of the volcano and walk up to the rim of the crater across the Sea of Sand. You need heavy layers. For the rest of the day the Madakaripura waterfall, the highest on Java, at the end of a canyon: a kilometre along the river and another five hundred metres wading beneath four smaller falls. In the late afternoon a long transfer to Licin or Banyuwangi.',
      tratte: [
        { da: 'Cemoro Lawang', a: 'Madakaripura', km: 36, minuti: 44, nelMioViaggio: 'about 45 minutes' },
        { da: 'Madakaripura', a: 'Licin (Banyuwangi)', km: 184, minuti: 165, nelMioViaggio: '5-6 hours' },
      ],
      luoghi: [
        {
          nome: 'Bromo Tengger Semeru National Park',
          indirizzo: 'Penanjakan viewpoint and Sea of Sand',
          web: 'bromotenggersemeru.org',
          gps: [-7.90373, 112.95214],
          biglietto: 'Foreigners 255,000 IDR a day, insurance included, the same on weekdays and at weekends. Online only, on the park\'s booking portal.',
          nota: 'In August-September 2026 the park was closed because of fires and reopened on 19 September: tickets cannot be refunded or changed. It also closes for some Tengger festivals: check the news on the website.',
          fonti: ['osm', 'tnbts', 'bromo-tariffa', 'bromo-incendio'],
        },
        { nome: 'Madakaripura waterfall', indirizzo: 'Sapih, Lumbang, Probolinggo', nota: 'You get wet: a dry bag for phone and documents. A private driver is the simplest way, there is almost no public transport.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Licin or Banyuwangi (name not noted).',
      nota: 'Semeru, in the background, is at the highest alert level (level 4): the authorities forbid any activity within 5 km of the crater. Bromo can be visited, but check magma.esdm.go.id before going.',
      costiNoti: ['Shared jeep: 700,000-900,000 IDR per vehicle, split among 4-6 people (from the trip). Be wary of anyone asking double'],
    },
    {
      numero: 11,
      titolo: 'The blue fire of Kawah Ijen',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Departure around one in the morning from the Paltuding car park: about 3 km of steady climbing to the rim of the crater, then the descent among the rocks to the bottom, where the blue fire burns. You climb in the dark with a gas mask, because the sulphur fumes are genuinely dangerous. In person the flames are smaller than in the photos; it is everything else that is huge. Along the same path the sulphur miners pass with eighty-kilo baskets on their shoulders. On some nights the wind pushes the fumes onto the descent path: the guides decide on the spot, and their decision must be respected. On the way back, in daylight, the turquoise acid lake, and the rest of the day to rest.',
      tratte: [{ da: 'Licin', a: 'Paltuding (Ijen car park)', km: 18, minuti: 17 }],
      luoghi: [
        {
          nome: 'Kawah Ijen (Taman Wisata Alam)',
          indirizzo: 'Paltuding, Banyuwangi-Bondowoso, East Java',
          web: 'ayoketamannasional.kehutanan.go.id',
          gps: [-8.05792, 114.24171],
          orari: 'Trail gate open from 2 to 12 (Java time)',
          biglietto: 'Foreigners 150,000 IDR, the same on weekdays and public holidays, cashless only. Online tickets cannot be refunded or changed.',
          nota: 'Closed for cleaning on the first Friday of the month (the next one is 4 Dec 2026) and whenever the volcano, the weather or fires require it: from 4 to 28 Sep 2026 it stayed closed because of a fire. The website asks for a medical certificate issued no more than 3 days before and booking details matching the passport. Not recommended for people with asthma or heart problems.',
          fonti: ['osm', 'ijen', 'ijen-tariffa'],
        },
      ],
      mangiare: [],
      dormire: 'Licin or Banyuwangi, same accommodation.',
      nota: 'Shoes with a good sole, a head torch and a warm layer for the wait at the top. Mask and head torch are often included in tours, otherwise for hire at the car park. The climb to the rim takes about 1h30-2 hours.',
    },
    {
      numero: 12,
      titolo: 'The ferry to Bali and arrival in Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'A short transfer to Ketapang port and the ferry to Gilimanuk, on the western tip of Bali: 30-60 minutes of crossing, a little more with loading and unloading, departures every quarter of an hour day and night. From Gilimanuk three and a half or four hours of road to Ubud, the base for the central part of the island. A few kilometres from the port you see the flower offerings in front of the houses again. The generic beach-club south around Seminyak gets no dedicated day on this route.',
      tratte: [
        { da: 'Licin', a: 'Ketapang port', km: 25, minuti: 22 },
        { da: 'Ketapang', a: 'Gilimanuk', km: 5, minuti: 45, mezzo: 'ferry (straight line)', nelMioViaggio: '30-60 minutes plus loading and unloading' },
        { da: 'Gilimanuk', a: 'Ubud', km: 129, minuti: 100, nelMioViaggio: '3h30-4 hours' },
      ],
      luoghi: [
        { nome: 'Ketapang port', indirizzo: 'Ketapang, Kalipuro, Banyuwangi', web: 'ferizy.com', gps: [-8.14264, 114.40045], nota: 'ASDP ferry tickets on the Ferizy app or website.', fonti: ['osm', 'ferizy'] },
        { nome: 'Gilimanuk port', indirizzo: 'Gilimanuk, Melaya, Jembrana, Bali', nota: 'Book the driver to Ubud in advance.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ubud, in the lanes towards the rice fields, away from the main road (name not noted).',
      nota: 'Bali charges every foreign tourist a tax of 150,000 IDR, even when arriving from other Indonesian islands: pay it online on lovebali.baliprov.go.id (bank transfer, virtual account or QRIS) and the voucher arrives by email. You switch to WITA time, one hour ahead of Java.',
      costiNoti: ['Passenger ferry: about 10,600 IDR on the trip; the current fare is shown on Ferizy'],
    },
    {
      numero: 13,
      titolo: 'Ubud and the Tegalalang rice terraces',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'The Tegalalang rice terraces, rolling down the hillside in waves. Those who want extra effort do the sunrise trek on Gunung Batur: you climb for about two hours in the dark with a head torch, tours pick you up at the hotel between 2 and 3, and on clear mornings you see the sun rise next to Lombok\'s Rinjani. On the way back, around 9, Tegalalang is on the road, before the coaches. Those who choose the slow day start early at Ubud market, then Ubud Palace and the Saraswati temple with its lotus pond, in the afternoon the Monkey Forest, at the end of the day the Campuhan Ridge Walk and in the evening a Balinese dance performance.',
      tratte: [
        { da: 'Ubud', a: 'Gunung Batur (trek start)', km: 45, minuti: 38 },
        { da: 'Ubud', a: 'Tegalalang', km: 14, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Organised tour with transfer and guide.', fonti: ['osm'] },
        { nome: 'Tegalalang rice terraces', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'About 25,000 IDR, plus small donations along the paths (from the trip)', fonti: ['osm'] },
        { nome: 'Pasar Ubud (market)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50781, 115.26346], fonti: ['osm'] },
        { nome: 'Puri Saren Agung (Ubud Palace)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Tickets for the evening Balinese dance on sale during the day in the centre.', fonti: ['osm'] },
        { nome: 'Pura Taman Saraswati', indirizzo: 'Jl. Kajeng, Ubud', gps: [-8.50586, 115.26152], fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Every day 9-18, last entry at 17', biglietto: 'Adults 130,000 IDR, children 100,000 IDR', nota: 'Glasses, hats and food zipped away in your backpack. There is rabies on Bali: no contact with the monkeys.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
        { nome: 'Campuhan Ridge Walk', indirizzo: 'Kelusa, Ubud', gps: [-8.49902, 115.25516], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Babi guling and bebek betutu places around Ubud', cosa: 'Spit-roast suckling pig and duck slow-cooked for hours in spices', indirizzo: 'Ubud', stato: 'usato', fonti: [] }],
      dormire: 'Ubud.',
      costiNoti: ['Private Batur trek: roughly $70-75, less in a group (from the trip)'],
    },
    {
      numero: 14,
      titolo: 'Sidemen, the peace of the rice fields',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Trip to the Sidemen valley, at the foot of Gunung Agung: terraces less touristy than Tegalalang, almost no coaches, and a pace that makes many consider it the real Bali of the rice fields. There is no monument to tick off. You walk among the terraces, pass through the villages of the songket weavers, the cloth woven with gold and silver threads, and stop at a warung overlooking the valley and the volcano. By scooter it is doable for those who have already got used to Balinese traffic.',
      tratte: [{ da: 'Ubud', a: 'Sidemen', km: 36, minuti: 39, nelMioViaggio: '1h15-1h30' }],
      luoghi: [{ nome: 'Sidemen valley', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], nota: 'Free walks among the rice fields; a local guide knows the best paths. The songket workshops can be visited with no obligation to buy.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Ubud. Those who want to stay a night will find guesthouses overlooking the valley.',
      nota: 'The Farnesina (Italian Foreign Ministry) points out that Gunung Agung is still active and can close Bali airport at short notice.',
      costiNoti: ['Private driver, the leg only: roughly 350,000 IDR, more if they stay with you all day (from the trip)'],
    },
    {
      numero: 15,
      titolo: 'Amed and the sea in the east',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Trip to Amed, on the north-east coast: black volcanic sand, fishing boats and a village pace. About ten kilometres further north, at Tulamben, the wreck of the USAT Liberty, beached in 1942 and dragged into the water by the 1963 eruption of Agung, can be reached by snorkelling from the pebble beach; in the morning there is more light and fewer divers. The afternoon in the bays of Jemeluk or Lipah, with coral close to the shore. For those who will reach the Gili and Komodo later it is a day to decompress, not the beach stop of the trip.',
      tratte: [
        { da: 'Ubud', a: 'Amed', km: 81, minuti: 66, nelMioViaggio: 'about 2 hours' },
        { da: 'Amed', a: 'Tulamben', km: 12, minuti: 12 },
      ],
      luoghi: [
        { nome: 'USAT Liberty wreck', indirizzo: 'Tulamben, Kubu, Karangasem', gps: [-8.29488, 115.59419], nota: 'Free access from the beach; guides and masks for hire on the spot. Coordinates of the village.', fonti: ['osm'] },
        { nome: 'Jemeluk bay', indirizzo: 'Purwa Kerthi, Abang, Karangasem', gps: [-8.33881, 115.65998], fonti: ['osm'] },
        { nome: 'Lipah beach', indirizzo: 'Bunutan, Abang, Karangasem', gps: [-8.35328, 115.68947], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warungs in the Amed bays', cosa: 'Lunch, and snorkelling gear for hire for a few euros', indirizzo: 'Jemeluk and Lipah', stato: 'usato', fonti: [] }],
      dormire: 'Ubud, or a night in Amed so as not to drive two hours back.',
      nota: 'Water shoes are useful on the pebbles and the black sand.',
      costiNoti: ['Private driver there and back: roughly 500,000 IDR (from the trip)'],
    },
    {
      numero: 16,
      titolo: 'Munduk and the waterfalls, on to Lovina',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Leave Ubud in the morning and stop at the Pura Ulun Danu Beratan temple before 10, when the groups arrive. Then the scenic road above lakes Buyan and Tamblingan to Munduk, land of coffee and cocoa, for lunch. In the early afternoon the Munduk and Melanting waterfalls, with a short walk in the forest on damp, slippery paths: you need shoes with a sole, not flip-flops. Up in the hills fog often arrives in the afternoon, so you go down to Lovina, on the north coast, in daylight.',
      tratte: [
        { da: 'Ubud', a: 'Pura Ulun Danu Beratan', km: 44, minuti: 41 },
        { da: 'Ulun Danu Beratan', a: 'Munduk', km: 16, minuti: 26, nelMioViaggio: 'Ubud-Munduk about 2h30' },
        { da: 'Munduk', a: 'Lovina', km: 41, minuti: 46, nelMioViaggio: 'about 1 hour' },
      ],
      luoghi: [
        { nome: 'Pura Ulun Danu Beratan', indirizzo: 'Candikuning, Baturiti, Tabanan', gps: [-8.27551, 115.16626], biglietto: 'Foreigners 100,000 IDR from 1 Jul 2026', nota: 'Price reported by the local press, consistent with the trip.', fonti: ['osm', 'templi-bali'] },
        { nome: 'Munduk waterfall', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.25366, 115.07938], nota: 'Small cash tickets at the start of the path.', fonti: ['osm'] },
        { nome: 'Melanting waterfall', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.26106, 115.06177], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Lovina (name not noted). Book the dolphin boat the same evening.',
      nota: 'By scooter it is doable, but it means hours of mountain roads: only with solid riding experience.',
      costiNoti: ['Private driver for the main leg: roughly 500,000-600,000 IDR (from the trip)'],
    },
    {
      numero: 17,
      titolo: 'Lovina and the dolphins at dawn',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'A boat trip before dawn to look for the dolphins that come close to the coast every morning. It is a fully touristy activity: dozens of motorboats go out into the same stretch of sea and often chase the same pods. Still, seeing the dolphins jump while the sea is flat makes up for the early alarm. Back on shore, breakfast and a swim, then the road to Ubud, with a stop at the Banjar hot springs or the Gitgit waterfall.',
      tratte: [
        { da: 'Lovina', a: 'Banjar hot springs', km: 11, minuti: 11 },
        { da: 'Lovina', a: 'Ubud', km: 79, minuti: 68, nelMioViaggio: '2h30-3 hours with the driver' },
      ],
      luoghi: [
        { nome: 'Lovina beach', indirizzo: 'Kalibukbuk, Buleleng', gps: [-8.15931, 115.0256], nota: 'Departure around 6, back around 8. Agree the price before getting on.', fonti: ['osm'] },
        { nome: 'Banjar hot springs (Air Panas Banjar)', indirizzo: 'Banjar, Buleleng', gps: [-8.20613, 114.96388], orari: 'Every day from about 8 to 18 (from the trip)', biglietto: 'About 45,000 IDR for foreigners (from the trip)', fonti: ['osm'] },
        { nome: 'Gitgit waterfall', indirizzo: 'Gitgit, Sukasada, Buleleng', gps: [-8.19356, 115.13508], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ubud.',
      costiNoti: ['Shared boat: a few hundred thousand rupiah per boat, to be agreed (from the trip)'],
    },
    {
      numero: 18,
      titolo: 'Uluwatu: surf, beaches and the Kecak dance at sunset',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'In the south, Uluwatu: sheer cliffs and beaches at the bottom of staircases cut into the rock, Padang Padang, Suluban with its bar in the cave, Bingin, each with a different atmosphere. Reef-break waves, better suited to those who already surf, although the schools cover all levels. In the late afternoon the Uluwatu temple, perched on the cliff, and at sunset the Kecak dance: seventy men sitting in a circle who make all the music with their voices, without instruments.',
      tratte: [{ da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 53, nelMioViaggio: '1h30-2 hours depending on traffic' }],
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Separate tickets for the temple and the Kecak. Kecak about 150,000 IDR, shows at 18 and 19 (from the trip): arrive 30-45 minutes early. The temple monkeys steal glasses and hats.', fonti: ['osm'] },
        { nome: 'Padang Padang beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.8112, 115.1036], fonti: ['osm'] },
        { nome: 'Suluban beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.81555, 115.08832], fonti: ['osm'] },
        { nome: 'Bingin beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Clifftop warungs', cosa: 'Warungs perched above the surf beaches', indirizzo: 'Uluwatu', stato: 'usato', fonti: [] }],
      dormire: 'Uluwatu (name not noted).',
      nota: 'You reach the beaches down long staircases, best at low tide. The Farnesina (Italian Foreign Ministry) warns of strong currents on the Indian Ocean beaches: swim only where there are lifeguards.',
    },
    {
      numero: 19,
      titolo: 'Canggu and Bali\'s nightlife',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Transfer to Canggu, party Bali: beach clubs, live music, surfers and digital nomads. By day the beaches of Batu Bolong and Echo Beach, to watch the surfers or take a lesson on waves gentler than Uluwatu\'s, and the cafés of Berawa. In the late afternoon Tanah Lot, the temple on a rock surrounded by the tide: arrive an hour before sunset, because the car park and paths fill up. In the evening back to Canggu for dinner and bars.',
      tratte: [
        { da: 'Uluwatu', a: 'Canggu (Echo Beach)', km: 38, minuti: 43, nelMioViaggio: '1-1h30 depending on traffic' },
        { da: 'Canggu', a: 'Tanah Lot', km: 10, minuti: 14, nelMioViaggio: '30-40 minutes' },
      ],
      luoghi: [
        { nome: 'Echo Beach', indirizzo: 'Canggu, Kuta Utara, Badung', gps: [-8.65481, 115.12489], fonti: ['osm'] },
        { nome: 'Batu Bolong beach', indirizzo: 'Canggu, Kuta Utara, Badung', nota: 'Surf lessons for beginners, boards for hire on the spot.', fonti: [] },
        { nome: 'Tanah Lot', indirizzo: 'Beraban, Kediri, Tabanan', gps: [-8.62123, 115.08688], biglietto: 'Foreign adults 100,000 IDR from 1 Apr 2026', fonti: ['osm', 'templi-bali'] },
      ],
      mangiare: [{ nome: 'Canggu restaurants', cosa: 'Healthy food and international cuisine', indirizzo: 'Canggu, Berawa', stato: 'usato', fonti: [] }],
      dormire: 'Canggu (name not noted).',
      nota: 'Traffic between Canggu and Seminyak is among the worst on the island: in the evening Grab and Gojek are better, and after drinking a scooter is out of the question. No spirits of doubtful origin and no arak in cocktails: the Farnesina (Italian Foreign Ministry) reports fatal cases of methanol poisoning. For tomorrow: boat to Nusa Penida booked and transfer to Sanur at dawn.',
    },
    {
      numero: 20,
      titolo: 'A day on Nusa Penida',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        'Fast boat from Sanur at 6:30, 30-45 minutes of crossing, and at Banjar Nyuh harbour a driver with a car booked for the day. The roads are narrow and in poor condition, and an hour can pass between one spot and the next: the sensible tour stays on the west coast, with Kelingking Beach in the morning, the T-Rex-shaped bay, then Broken Beach and Angel\'s Billabong in the afternoon and, for those who add it, snorkelling with the manta rays at Manta Point. The first boat is better: by midday the Kelingking path is a queue. Those with three weeks end the trip here.',
      tratte: [
        { da: 'Canggu', a: 'Sanur port', km: 21, minuti: 22 },
        { da: 'Sanur', a: 'Nusa Penida', km: 24, minuti: 45, mezzo: 'fast boat (straight line)', nelMioViaggio: '30-45 minutes' },
      ],
      luoghi: [
        { nome: 'Sanur port', indirizzo: 'Sanur, Denpasar', gps: [-8.66962, 115.26088], nota: 'First departure around 6:30, last return around 17 (from the trip).', fonti: ['osm'] },
        { nome: 'Kelingking Beach', indirizzo: 'Bunga Mekar, Nusa Penida', gps: [-8.75126, 115.47313], nota: 'Steep descent with minimal railings: those who are not sure-footed stay at the viewpoint.', fonti: ['osm'] },
        { nome: 'Angel\'s Billabong', indirizzo: 'Sakti, Nusa Penida', gps: [-8.73353, 115.44899], nota: 'Only when the sea is calm: waves suddenly sweep into the pool.', fonti: ['osm'] },
        { nome: 'Broken Beach', indirizzo: 'Sakti, Nusa Penida', nota: 'A few minutes\' walk from Angel\'s Billabong.', fonti: [] },
        { nome: 'Manta Point', indirizzo: 'South-west coast of Nusa Penida', nota: 'On an organised trip, only in good sea conditions.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Canggu. Spending a night on Nusa Penida saves the double crossing in one day.',
      nota: 'Small entry or parking tickets at the viewpoints.',
      costiNoti: ['Day tour: 30-50 € per person, manta rays extra (from the trip)'],
    },
    {
      numero: 21,
      titolo: 'From Bali to Lombok, on to Senaru',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'Part 2 begins: less infrastructure, more boats and roads. You reach Lombok by fast boat from Padang Bai or Sanur, a couple of hours and hard going in rough seas, or by flight from Denpasar, under an hour plus transfers. The slow public ferry Padang Bai-Lembar is cheap but takes four or five hours or more, with uncertain timetables. From the airport three hours of road to Senaru or Sembalun, the villages where the Rinjani treks start, usually with the agency\'s transfer, which holds the briefing in the evening and checks the gear.',
      tratte: [
        { da: 'Bali', a: 'Lombok', km: 122, minuti: 40, mezzo: 'flight (straight line)', nelMioViaggio: 'just under an hour' },
        { da: 'Lombok airport', a: 'Senaru', km: 111, minuti: 101, nelMioViaggio: 'about 3 hours' },
      ],
      luoghi: [
        { nome: 'Padang Bai port', indirizzo: 'Padangbai, Manggis, Karangasem', gps: [-8.5313, 115.50891], nota: 'Fast boats to Lombok and the Gili in 1h30-2h30. Tickets from the company, not from the sellers at the port.', fonti: ['osm'] },
        { nome: 'Lembar port', indirizzo: 'Lembar, Lombok Barat', gps: [-8.695, 116.07961], nota: 'Arrival of the slow public ferry from Padang Bai.', fonti: ['osm'] },
        { nome: 'Senaru', indirizzo: 'Bayan, Lombok Utara', gps: [-8.30286, 116.40074], fonti: ['osm'] },
        { nome: 'Sembalun Lawang', indirizzo: 'Sembalun, Lombok Timur', gps: [-8.36545, 116.5349], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Ayam taliwang', cosa: 'Grilled chicken in chilli sauce, Lombok\'s signature dish', indirizzo: 'Lombok', stato: 'usato', fonti: [] }],
      dormire: 'Senaru or Sembalun (name not noted).',
      nota: 'On Lombok the Farnesina (Italian Foreign Ministry) reports robberies, armed ones too, and demands for undue money to take down police reports: be careful in the evening and in poorly lit areas.',
    },
    {
      numero: 22,
      titolo: 'Start of the Gunung Rinjani trek',
      paginaSito: '/esperienze/indonesia/trekking-gunung-rinjani',
      racconto:
        'The Rinjani trek begins, 3,726 metres, the second highest volcano in Indonesia, with a guide required by law. You set off after breakfast and climb almost all day, through forest and high-altitude savannah, to the camp on the crater rim at around 2,600-2,700 metres: between 1,500 and 2,000 metres of ascent depending on the starting point, with lunch cooked by the porters. At the camp the wind never lets up and you sleep little at night. The sunset on the rim, with the lake below and the small cone of Barujari smoking, makes up for much of the effort. It is the hardest trek of the trip.',
      tratte: [],
      senzaStrada: 'On foot, with guide and porters.',
      luoghi: [
        {
          nome: 'Gunung Rinjani National Park',
          indirizzo: 'Starts from Senaru or Sembalun, Lombok',
          gps: [-8.41022, 116.39723],
          biglietto: 'Foreigners 250,000 IDR a day on the main routes (Sembalun, Senaru, Torean), from 3 Nov 2025. Booking and payment on the eRinjani app, usually through the agency.',
          nota: 'Closed every year from January to March (in 2026 from 1 January to 31 March). Since 1 Sep 2026 open on a limited basis because of fire risk, with online bookings suspended; at the end of September a fire closed the Senaru route for a few days. Only with authorised guides, as the Farnesina (Italian Foreign Ministry) recommends.',
          fonti: ['osm', 'rinjani-tariffa', 'rinjani-2026', 'rinjani-chiusura', 'vs-id'],
        },
      ],
      mangiare: [],
      dormire: 'Tent camp on the crater rim.',
      nota: 'At the camp the temperature drops close to zero: check the agency\'s sleeping bag before leaving. Trekking poles, gloves and a thermal layer. The park rules require insurance.',
      costiNoti: ['Package with guide, porters, tents and meals: from 150-250 € per person depending on the length, 2 days and 1 night or 3 days and 2 nights (from the trip)'],
    },
    {
      numero: 23,
      titolo: 'Segara Anak lake and the descent from Rinjani',
      paginaSito: '/esperienze/indonesia/trekking-gunung-rinjani',
      racconto:
        'You wake up above the crater lake Segara Anak, with the clouds below. The descent from the rim to the lake takes a couple of hours on rock and gravel, with passages where you use your hands; a few minutes from the shore are the hot springs, where people are happiest to stop. The climb back up is just as demanding, and the final stretch in the forest, with dust or mud and legs already tired, is where you slip the most. At the bottom the transfer takes you to your accommodation in Senaru or towards the coast.',
      tratte: [],
      senzaStrada: 'On foot.',
      luoghi: [{ nome: 'Segara Anak lake', indirizzo: 'Rinjani caldera', gps: [-8.41022, 116.39723], nota: 'Coordinates of the volcano.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Senaru or Sembalun, accommodation with hot water.',
      nota: 'Tips for the guide and porters at the end of the trek are customary and expected. Keep a spare day in the plan for bad weather.',
    },
    {
      numero: 24,
      titolo: 'To the Gili Islands',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'An hour and a half or two of road to Bangsal, the port of the public boats for the three islands, then half an hour of crossing. The public boats leave when they fill up, so arrive by the morning. On the Gili there are no motor vehicles, only cidomo, the horse-drawn carts, and bicycles, and on foot you go from one end to the other in under an hour. From the pier to your accommodation on foot, by bike or by cidomo, and the afternoon is already free.',
      tratte: [
        { da: 'Senaru', a: 'Bangsal', km: 61, minuti: 55, nelMioViaggio: '1h30-2 hours' },
        { da: 'Bangsal', a: 'Gili Trawangan', km: 9, minuti: 30, mezzo: 'public boat (straight line)', nelMioViaggio: 'about 30 minutes' },
      ],
      luoghi: [{ nome: 'Bangsal port', indirizzo: 'Pemenang, Lombok Utara', gps: [-8.39455, 116.09993], nota: 'Public boat tickets at the official counter. Touts offer tickets, carts and porters at inflated prices: you can carry your own luggage.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Gili Trawangan for the evenings, Gili Air or Gili Meno for a quiet sleep (name not noted).',
      nota: 'Bring enough cash: on the Gili there are few ATMs and they are not always reliable. The Farnesina (Italian Foreign Ministry) reports cases of spiked drinks on Bali, Lombok and the Gili: never leave your glass unattended.',
    },
    {
      numero: 25,
      titolo: 'Gili Trawangan and Gili Air, engine-free',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'Snorkelling with turtles straight from the beach, with no boat or guide, especially in the morning when the water is calm. Those who want more join the boat trip around the three islands, with the underwater statues off Gili Meno. Gili Trawangan is the party island; Gili Air strikes a better balance between services and calm. At sunset the west coast of Trawangan fills with people sitting on the beach, with the outline of Bali\'s Agung in the background. A slow day after Rinjani.',
      tratte: [{ da: 'Gili Trawangan', a: 'Gili Air', km: 5, minuti: 20, mezzo: 'boat between the islands (straight line)' }],
      luoghi: [
        { nome: 'Gili Trawangan', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', nota: 'Bicycles for hire for about 50,000 IDR a day (from the trip).', fonti: [] },
        { nome: 'Gili Meno, underwater statues', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', nota: 'On the shared snorkelling trip around the three islands.', fonti: [] },
        { nome: 'Gili Air', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35771, 116.08116], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Gili Trawangan night market', cosa: 'Fish displayed on ice, chosen and grilled to order', indirizzo: 'Near Gili Trawangan harbour', stato: 'usato', fonti: [] }],
      dormire: 'Gili Trawangan or Gili Air.',
      nota: 'Strong currents in the channels between the islands: stay close to the beach and do not swim across. Boats between the islands run only a few times a day: timetables at the pier.',
    },
    {
      numero: 26,
      titolo: 'Labuan Bajo and the start of the Komodo National Park tour',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'From the Gili you go back to Lombok or Bali, so the day starts early, and a flight of just over an hour takes you to Labuan Bajo, on the western tip of Flores, where all the Komodo National Park tours start. You board a multi-day tour with nights on board, the only way to be on Padar at dawn. Choosing the boat is the most important decision of this part: from shared boats with mattresses on deck to private phinisi with cabins. Before dinner the sunset from Bukit Sylvia, then the Kampung Ujung night market, with fish grilled to order.',
      tratte: [{ da: 'Lombok', a: 'Labuan Bajo (LBJ)', km: 397, minuti: 75, mezzo: 'flight (straight line)', nelMioViaggio: 'just over an hour' }],
      luoghi: [
        { nome: 'Komodo Airport (LBJ)', indirizzo: 'Labuan Bajo, Manggarai Barat', nota: 'Direct flights from Bali, less frequent from Lombok.', fonti: [] },
        { nome: 'Bukit Sylvia', indirizzo: 'Labuan Bajo', nota: 'Hill above the port for the sunset over the islands.', fonti: [] },
      ],
      mangiare: [{ nome: 'Kampung Ujung night market', cosa: 'Catch of the day grilled, much cheaper than the restaurants on the harbour', indirizzo: 'Labuan Bajo seafront', stato: 'usato', fonti: [] }],
      dormire: 'On board the boat.',
      nota: 'Before booking, ask in writing what is included and whether the park ticket is covered, and check recent reviews and the life jackets. The Farnesina (Italian Foreign Ministry) reports harassment and assaults on women travelling alone in Labuan Bajo and Flores, and asks travellers to avoid crossings after sunset.',
      costiNoti: ['Tour of 2-4 nights: price varies with the boat and the length (from the trip)'],
    },
    {
      numero: 27,
      titolo: 'Padar Island at dawn and Pink Beach',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        'The boat drops anchor off Padar while it is still dark, and you land around 5 to be at the top for sunrise: about thirty minutes of steps and path, with a steep final stretch, up to the ridge from which you see three bays with three different sands. From eight o\'clock the queue is continuous and the heat gets serious. Breakfast on board, then Pink Beach, rosy sand made of coral fragments, and often Manta Point and Taka Makassar, a white sandbank in the middle of the sea.',
      tratte: [{ da: 'Labuan Bajo', a: 'Padar', km: 40, minuti: 150, mezzo: 'boat (straight line)' }],
      luoghi: [
        { nome: 'Pulau Padar', indirizzo: 'Komodo National Park', web: 'komodonationalpark.org', gps: [-8.6627, 119.55574], nota: 'Climb 30-40 minutes, closed shoes and water.', fonti: ['osm', 'komodo'] },
        { nome: 'Pink Beach', indirizzo: 'Komodo National Park', fonti: [] },
        { nome: 'Manta Point and Taka Makassar', indirizzo: 'Komodo National Park', nota: 'Manta rays are never guaranteed. Currents can be strong: in the water with a life jacket or next to the guide, while the boat follows.', fonti: [] },
      ],
      mangiare: [{ nome: 'Onboard cooking', cosa: 'Rice, fish and vegetables cooked by the crew', stato: 'usato', fonti: [] }],
      dormire: 'On board the boat.',
      nota: 'Sunscreen and a T-shirt for snorkelling: there is little shade on deck.',
    },
    {
      numero: 28,
      titolo: 'The Komodo dragons and snorkelling at Kanawa',
      paginaSito: '/esperienze/indonesia/trekking-draghi-komodo',
      racconto:
        'Landing on Komodo or on Rinca, wilder and less crowded, to be requested explicitly from the operator. A morning trek with the ranger to the dragons: they almost always stay still and are striking for their size, with the ranger holding only a forked stick. The short routes take about an hour, the long ones a few hours. Never approach without a guide. In the afternoon snorkelling at Kanawa, an islet with the reef a few metres from the shore, and back to Labuan Bajo.',
      tratte: [
        { da: 'Padar', a: 'Komodo', km: 13, minuti: 45, mezzo: 'boat (straight line)' },
        { da: 'Komodo', a: 'Kanawa', km: 34, minuti: 120, mezzo: 'boat (straight line)' },
        { da: 'Kanawa', a: 'Labuan Bajo', km: 13, minuti: 50, mezzo: 'boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Komodo island', indirizzo: 'Komodo National Park', web: 'komodonationalpark.org', gps: [-8.58919, 119.46241], biglietto: 'Park entry for foreigners 250,000 IDR per person a day, ranger extra. The park has asked to raise it to as much as 350,000 IDR, with no date.', nota: 'Since 1 Apr 2026 the park admits at most 1,000 visitors a day: the operator books for you.', fonti: ['osm', 'komodo', 'komodo-tariffa', 'komodo-quota'] },
        { nome: 'Rinca island', indirizzo: 'Komodo National Park', gps: [-8.70696, 119.68671], fonti: ['osm'] },
        { nome: 'Kanawa island', indirizzo: 'Komodo National Park', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Labuan Bajo, preferably near the road out of town (name not noted).',
      nota: 'Anyone with their period or open wounds should tell the ranger before setting off. Closed shoes and light trousers. Tips for the ranger and crew at the end of the tour. Book the car with driver for the Trans-Flores while still in Labuan Bajo.',
      costiNoti: ['Park entry plus ranger: roughly 15-25 € per person (from the trip)'],
    },
    {
      numero: 29,
      titolo: 'Trans-Flores to Bajawa and the village of Bena',
      paginaSito: '/destinazioni/indonesia/flores',
      racconto:
        'First stage of the Trans-Flores, the road that crosses the island from west to east: scenic, winding and slower than it looks on the map. You leave at dawn. Near Ruteng, in the highlands, the stop for the spider-web rice fields of Cancar, fields divided into wedges that you look at from above. In the afternoon Bena, about twenty kilometres past Bajawa, at the foot of the Inerie volcano: houses with conical roofs in rows around the ceremonial centre. The village is inhabited: you sign the register, leave an offering and ask before photographing people.',
      tratte: [
        { da: 'Labuan Bajo', a: 'Ruteng (Cancar)', km: 125, minuti: 88 },
        { da: 'Ruteng', a: 'Bajawa', km: 136, minuti: 99, nelMioViaggio: 'Labuan Bajo-Bajawa 9-10 hours with stops' },
        { da: 'Bajawa', a: 'Bena', km: 15, minuti: 21 },
      ],
      luoghi: [
        { nome: 'Cancar spider-web rice fields (Lingko)', indirizzo: 'Cancar, Ruteng, Manggarai', nota: 'Paid viewpoint on the hill.', fonti: [] },
        { nome: 'Kampung Adat Bena', indirizzo: 'Tiworiwu, Jerebuu, Ngada', gps: [-8.87716, 120.98608], biglietto: 'Offering recorded at the entrance', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Village warungs on the Trans-Flores', cosa: 'Rice, fish or chicken; se\'i, the smoked meat of the eastern islands, and home-roasted Flores coffee', indirizzo: 'Flores', stato: 'usato', fonti: [] }],
      dormire: 'Bajawa (name not noted). The evenings are cool: you need a sweatshirt.',
      nota: 'At night the Flores roads are dark and full of bends: get to Bajawa before sunset. The car with driver is paid by the day and is better value taken for several days.',
    },
    {
      numero: 30,
      titolo: 'From Bajawa to Moni',
      paginaSito: '/destinazioni/indonesia/flores',
      racconto:
        'Second stage on the Trans-Flores to Moni, the village from which you leave at night for Kelimutu, among rice terraces and villages that still live off farming. The road goes down towards the south coast: before Ende the Penggajawa beach, covered in blue and green pebbles that the locals collect and sell; in Ende the house where Sukarno was exiled in the 1930s. From Ende to Moni an hour and a half of climbing through the valleys. Dinner early, agree the departure time with the driver and go to sleep.',
      tratte: [
        { da: 'Bajawa', a: 'Ende', km: 127, minuti: 91, nelMioViaggio: 'about 5 hours with stops' },
        { da: 'Ende', a: 'Moni', km: 52, minuti: 38, nelMioViaggio: 'about an hour and a half' },
      ],
      luoghi: [
        { nome: 'Penggajawa beach', indirizzo: 'Nangapanda, Ende', fonti: [] },
        { nome: 'Sukarno\'s house of exile (Rumah Pengasingan Bung Karno)', indirizzo: 'Jl. Perwira, Ende', orari: 'Monday-Friday from 9, closed at weekends (from the trip)', biglietto: 'Donation or small ticket (from the trip)', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Moni, simple guesthouse along the road (name not noted), to be booked in high season.',
      nota: 'There are no ATMs in Moni; there are in Ende.',
    },
    {
      numero: 31,
      titolo: 'Sunrise at Kelimutu',
      paginaSito: '/esperienze/indonesia/alba-kelimutu',
      racconto:
        'Departure around four: from the village to the park car park half an hour by car or motorbike, then about twenty minutes on an easy path with steps to the highest viewpoint, above the three crater lakes, usually turquoise, dark green and almost black. The colours change over time and you never know beforehand what you will find. Before dawn it is cold, and clouds can cover everything for the first hour and then suddenly open up. On the way back a swim at the Murundao waterfall, just outside Moni, then the transfer to Ende or Maumere for the flight to Sulawesi.',
      tratte: [
        { da: 'Moni', a: 'Kelimutu (car park)', km: 12, minuti: 9, nelMioViaggio: 'about 30 minutes, plus the walk up' },
        { da: 'Moni', a: 'Ende', km: 52, minuti: 38, nelMioViaggio: '1h30-2 hours' },
        { da: 'Moni', a: 'Maumere', km: 96, minuti: 69, nelMioViaggio: '3-4 hours' },
      ],
      luoghi: [
        {
          nome: 'Kelimutu National Park',
          indirizzo: 'Koanara, Kelimutu, Ende',
          gps: [-8.76551, 121.79834],
          nota: 'After the earthquake of 15 Aug 2026 the park reopened on 25 August with limited routes: the Tiwu Atapolo viewpoint remains closed because of landslide risk and you must not go past the barriers. According to the reopening news, the ticket office is open from 7 to 12: ask at the guesthouse whether sunrise entry is allowed again. In July 2026 the geological service asked visitors to keep away from the crater edges.',
          fonti: ['osm', 'kelimutu-2026'],
        },
        { nome: 'Murundao waterfall', indirizzo: 'Moni, Kelimutu, Ende', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ende or Maumere (name not noted).',
      nota: 'A jacket and something on your head for sunrise. Flights from Ende and Maumere are few and change times: book them early. The Farnesina (Italian Foreign Ministry) reports disruption to flights between Bali and Flores because of Lewotobi Laki-Laki, at the highest alert level east of Maumere.',
      costiNoti: ['Foreigners\' entry: about 150,000 IDR on weekdays, more at weekends, in cash (from the trip, not confirmed)'],
    },
    {
      numero: 32,
      titolo: 'To Makassar and Tana Toraja',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        'Flight to Makassar, the hub of Sulawesi, often with a stop from Flores, and from there to Rantepao, in the heart of Tana Toraja. There are two options: the night bus from the Daya terminal, about nine or ten hours, with reclining seats and strong air conditioning, or the flight to Toraja airport, about 55 minutes but with limited schedules. Those who arrive by plane have the evening to arrange a local guide; those who take the bus arrive at dawn the next day and should rest for a few hours.',
      tratte: [
        { da: 'Ende', a: 'Makassar', km: 464, minuti: 90, mezzo: 'flight (straight line)' },
        { da: 'Makassar', a: 'Rantepao', km: 300, minuti: 221, mezzo: 'night bus (by road)', nelMioViaggio: '9-10 hours' },
      ],
      luoghi: [
        { nome: 'Sultan Hasanuddin Airport (UPG)', indirizzo: 'Maros, South Sulawesi', nota: 'About 30-45 minutes from the centre, more at rush hour.', fonti: [] },
        { nome: 'Daya bus terminal', indirizzo: 'Daya, Biringkanaya, Makassar', nota: 'Evening departures for Rantepao.', fonti: [] },
        { nome: 'Toraja Airport (Buntu Kunik)', indirizzo: 'Mengkendek, Tana Toraja', nota: 'Few flights from Makassar, they can be cancelled.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Rantepao, simple guesthouse in the centre (name not noted).',
      nota: 'The Farnesina (Italian Foreign Ministry) considers South Sulawesi, where Makassar and Tana Toraja are, an area at risk from terrorist groups: in 2021 there was an attack on Makassar cathedral. Check the country page before you leave and move around with well-known guides and accommodation.',
      costiNoti: ['Night bus Makassar-Rantepao: roughly 200,000-350,000 IDR depending on the class (from the trip)'],
    },
    {
      numero: 33,
      titolo: 'Tana Toraja: tongkonan villages and rock tombs',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        'A day among the tongkonan villages with their boat-roofed houses, different from the Batak houses of Samosir, and the tombs carved into the rock, watched over by the tau tau, the wooden effigies of the dead. With a guide and at the right time of year you can attend part of a Toraja funeral ceremony: it lasts days, involves hundreds of people and includes the sacrifice of buffaloes in front of everyone. It is an extremely expensive celebration, for which families save for years. As a guest you bring a small gift, usually sugar or cigarettes, and stand where the guide tells you.',
      tratte: [
        { da: 'Rantepao', a: 'Ke\'te Kesu', km: 4, minuti: 4 },
        { da: 'Rantepao', a: 'Lemo', km: 6, minuti: 7 },
        { da: 'Rantepao', a: 'Londa', km: 14, minuti: 15 },
      ],
      luoghi: [
        { nome: 'Ke\'te Kesu', indirizzo: 'Kesu, Toraja Utara', gps: [-2.99664, 119.91026], nota: 'Small entry ticket.', fonti: ['osm'] },
        { nome: 'Londa', indirizzo: 'Sandan Uai, Sanggalangi, Toraja Utara', nota: 'Cave tombs. Small entry ticket.', fonti: [] },
        { nome: 'Lemo', indirizzo: 'Makale Utara, Tana Toraja', nota: 'Cliff of tombs with the tau tau. Small entry ticket.', fonti: [] },
      ],
      mangiare: [{ nome: 'Pa\'piong', cosa: 'Meat cooked in a bamboo tube, to be ordered hours in advance; in Toraja pork and buffalo appear', indirizzo: 'Rantepao', stato: 'usato', fonti: [] }],
      dormire: 'Rantepao.',
      nota: 'Ceremonies are more frequent in the dry season, especially in summer: ask your guide. To get around between the villages, a scooter or a car with driver.',
    },
    {
      numero: 34,
      titolo: 'Trekking among the mountain villages of Rantepao',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        'A day\'s trek among terraced rice fields and isolated tongkonan houses: a slower way to see the same culture, without the setting of a ceremony. The most popular route starts from Batutumonga, on the slopes of Mount Sesean, with a view over the whole plain, and goes down on foot for a few hours through fields and villages, with stops for a Toraja coffee. The path runs along field banks and private land: walk where the guide shows you and ask before entering courtyards. Back to Rantepao and then towards Makassar for the last night.',
      tratte: [
        { da: 'Rantepao', a: 'Batutumonga', km: 12, minuti: 15 },
        { da: 'Rantepao', a: 'Makassar', km: 299, minuti: 221, nelMioViaggio: 'night bus, arriving in the morning' },
      ],
      luoghi: [{ nome: 'Batutumonga', indirizzo: 'Sesean Suloara, Toraja Utara', nota: 'Guide to be arranged in Rantepao, by the day.', fonti: [] }],
      mangiare: [],
      dormire: 'Makassar, or on the night bus (name not noted).',
      nota: 'Shoes with a sole: after rain the field banks are muddy. Check that the times of the bus or flight from Toraja leave a margin for your departure flight.',
    },
    {
      numero: 35,
      titolo: 'Makassar and departure',
      paginaSito: '/viaggi/indonesia-itinerario',
      racconto:
        'Last morning in Makassar. Fort Rotterdam, the Dutch fort on the seafront, can be seen in an hour among bastions and colonial buildings, with the La Galigo museum inside. Then Paotere harbour, where the pinisi are moored, the large wooden boats of the Bugis. Coto makassar, the beef soup, is eaten here for breakfast in the specialist places in the centre. Pisang epe, flattened grilled banana with palm sugar syrup, is sold on the Losari seafront, which however only comes alive in the evening. Departure the same day: thirty-five days, seven islands, two time zones.',
      tratte: [{ da: 'Fort Rotterdam', a: 'Sultan Hasanuddin Airport', km: 23, minuti: 18, nelMioViaggio: '30-45 minutes, more at rush hour' }],
      luoghi: [
        { nome: 'Fort Rotterdam and La Galigo Museum', indirizzo: 'Jl. Ujung Pandang, Makassar', gps: [-5.13389, 119.40552], nota: 'Cheap entry, daytime opening hours (from the trip).', fonti: ['osm'] },
        { nome: 'Paotere harbour', indirizzo: 'Gusung, Ujung Tanah, Makassar', fonti: [] },
        { nome: 'Pantai Losari', indirizzo: 'Makassar seafront', fonti: [] },
      ],
      mangiare: [
        { nome: 'Coto makassar places', cosa: 'Beef soup, open from the morning', indirizzo: 'Central Makassar', stato: 'usato', fonti: [] },
        { nome: 'Pisang epe stalls', cosa: 'Grilled banana with palm sugar, especially in the evening', indirizzo: 'Pantai Losari', stato: 'usato', fonti: [] },
        { nome: 'Durian', cosa: 'You find it everywhere, and some people adore it. I find it truly disgusting', stato: 'usato', fonti: [] },
      ],
      dormire: 'No overnight stay.',
      nota: 'Grab and Gojek work well in the city. Almost all international flights go through Jakarta, Bali, Kuala Lumpur or Singapore.',
    },
  ],
  mappa: {
    percorso: ['Bukit Lawang', 'Berastagi', 'Lake Toba', 'Jakarta', 'Yogyakarta', 'Bromo', 'Ijen', 'Bali', 'Rinjani', 'Labuan Bajo', 'Bajawa', 'Kelimutu', 'Makassar', 'Tana Toraja'],
    legenda: 'Solid line: the order of the stops, from Sumatra to Sulawesi. Between the islands you travel by plane or ferry.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): in Indonesia it almost always takes longer, and the column of times noted on the trip says so. Flights, trains and boats are straight-line distances, with the times from the trip.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  pass: {
    nome: 'Documents and bookings',
    titolo: 'What to fill in and book in advance',
    occhiello: 'The first decision',
    regola:
      'To enter you need the visa on arrival (e-VOA, 500,000 IDR, 30 days, renewable once for another 30) and the All Indonesia declaration, to be filled in within the three days before arrival. The trip lasts 35 days: the visa must be extended at least a week before it expires, online or at the immigration office, or you apply in advance for a longer visa at the Indonesian embassy. On Bali you pay the tourist tax. Book early: Borobudur with the climb, Bromo (online only), the Rinjani trek, the Komodo tour, which has a daily quota.',
    scenari: [
      { situazione: 'You do all 35 days', scelta: 'e-VOA plus online extension at least 7 days before it expires: immigration then calls you in to their office. Alternatively a longer visa applied for before you leave' },
      { situazione: 'You only do Part 1 or Part 2', scelta: 'The 30-day e-VOA is enough' },
      { situazione: 'You want to climb Borobudur', scelta: '«Temple Structure» ticket on the official InJourney website: the slots sell out early' },
      { situazione: 'You want to go to Bromo and Ijen', scelta: 'Online-only tickets on the park websites, non-refundable: check closures and the first Friday of the month at Ijen' },
      { situazione: 'You want to do Rinjani', scelta: 'An authorised agency that registers you on eRinjani; avoid January-March' },
    ],
    esito: 'Every day beyond the visa costs a 1,000,000 IDR fine, with a risk of expulsion and a ban on re-entry: note the expiry date and be wary of agencies promising extensions.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'tnbts', 'ijen', 'injourney', 'komodo-quota', 'rinjani-chiusura'],
  },
  primaDiPartire: indonesiaComune.primaDiPartire,
  emergenze: indonesiaComune.emergenze,
  contatti: indonesiaComune.contatti,
  budget: indonesiaComune.budget,
  valigia: [
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity and two blank pages', 'e-VOA receipt and All Indonesia declaration', 'Bali tax voucher', 'International driving permit valid for motorbikes', 'Policy covering medical expenses, repatriation and diving', 'Copy of your passport to keep on you at all times', 'Recent medical certificate for Ijen'] },
    { gruppo: 'Volcanoes and trekking', voci: ['Broken-in hiking boots', 'Head torch', 'Thermal layer, gloves and windproof jacket for Bromo, Rinjani and Kelimutu', 'Gas mask for Ijen, if the guide does not provide one', 'Trekking poles', 'Long trousers and long sleeves for the jungle'] },
    { gruppo: 'Sea', voci: ['Your own mask', 'Reef-safe sunscreen', 'Dry bag', 'Water shoes', 'Life jackets for children, if needed'] },
    { gruppo: 'Health', voci: ['Repellent', 'Spare supply of personal medicines', 'Anti-diarrhoea tablets and rehydration salts', 'Malaria prophylaxis, if decided with your doctor'] },
    { gruppo: 'Temples and travel', voci: ['Sarong or light long trousers', 'Sweatshirt for the night bus and the evenings at altitude', 'Backpack instead of a wheeled suitcase'] },
  ],
  lingua: indonesiaComune.lingua,
  frasario: indonesiaComune.frasario,
  numeri: indonesiaComune.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/indonesia-itinerario' },
    { titolo: 'Indonesia, country page', path: '/destinazioni/indonesia' },
    { titolo: 'Orangutans at Bukit Lawang', path: '/esperienze/indonesia/trekking-oranghi-bukit-lawang' },
    { titolo: 'Sunrise at Bromo', path: '/esperienze/indonesia/alba-bromo-jeep' },
    { titolo: 'Trekking on Rinjani', path: '/esperienze/indonesia/trekking-gunung-rinjani' },
    { titolo: 'The Komodo dragons', path: '/esperienze/indonesia/trekking-draghi-komodo' },
  ],
  nonVerificato: [
    'Foreigners\' fees for Borobudur (courtyard and climb) and Prambanan: the official InJourney website only shows them during purchase; the $25 from the trip is not confirmed',
    'Entry to Gunung Leuser, Kelimutu (150,000 IDR on the trip) and the Sibayak hot springs: no official 2026 fee found',
    'Whether sunrise entry at Kelimutu is allowed again: after the reopening on 25 Aug 2026 the ticket office was reported open from 7 to 12',
    'Status of Rinjani in December 2026: eRinjani bookings suspended since 1 September, no news of a reopening found; the January-March 2027 closure has not been announced yet',
    'Fare for the Ketapang-Gilimanuk ferry: 10,600 IDR on the trip, the press reports about 22,700 IDR as the standard fare since 2023; the current one is shown on Ferizy',
    'Prices of Bali\'s temples (Uluwatu, Kecak, Tanah Lot, Ulun Danu Beratan) and of Tegalalang: only local press and the trip, no official website',
    'Opening hours and tickets of the kraton, Taman Sari, Monas and the Fatahillah Museum: the official websites do not publish them',
    'Timetables and prices of the fast boats to Nusa Penida, Lombok and the Gili, and of domestic flights',
    'The medical certificate for Ijen is on the official website, but it is not clear how strictly it is checked',
    'Missing coordinates for Madakaripura, Gilimanuk, Batu Bolong, Broken Beach, Gili Trawangan and Meno, the Labuan Bajo, Makassar and Toraja airports, Bukit Sylvia, Pink Beach, Kanawa, Cancar, Penggajawa, Sukarno\'s house, Murundao, Londa, Lemo, Batutumonga, Paotere and Losari: geocoding services were down on the day of the check',
    'Names and contacts of guesthouses, drivers, guides and boats: they are not in the trip',
    'Hospitals in Medan, Labuan Bajo and Makassar: the British list does not include any',
  ],
  consultate: 'Checked on 2 December 2026. Prices, park closures and entry rules change often: before paying, always check the official source.',
  fonti: indonesiaComune.fonti,
}
