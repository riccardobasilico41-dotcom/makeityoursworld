import type { Guida } from '@/content/guide/types'
import { indonesiaComune as id } from './indonesia-comune'

/**
 * English translation of src/content/guide/giava-bali-gili.ts.
 *
 * PDF guide «Java, Bali and the Gili in two weeks». The story comes from
 * src/content/viaggi/81-giava-bali-gili.md (14 days, with friends, independently).
 * The markdown is a work in progress: the first person stays only for the memories confirmed in the
 * «Note on this draft» (Ijen, Bromo, Borobudur climbed onto the terraces, Sidemen, the Kecak dance, all three Gili,
 * the drone photos, six trips to Indonesia: Rick's answers, December 2026). He does not remember the accommodation
 * and jeeps for Bromo and Ijen; the rest is told impersonally.
 *
 * The country parts (entry, health, safety, emergencies, phrasebook, exchange rate) come from the
 * Indonesia guide (indonesia-itinerario.ts, checked on 2 December 2026), through its English
 * translation in indonesia-comune.ts, imported and not modified.
 * Bromo, Ijen, Monkey Forest and Ulun Danu Beratan: same data and sources as that guide.
 * Jatiluwih: official 2024 fee (Bali Discovery); the 75,000 IDR from the trip has no source.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Flights, trains, ferries and boats: straight line.
 * Coordinates: OpenStreetMap (Nominatim) and the coordinates already used in the Indonesia guide and on the site's pages.
 */

const fontiUsate = [
  'vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'injourney', 'kraton', 'tnbts', 'bromo-tariffa',
  'bromo-incendio', 'ijen', 'ijen-tariffa', 'monkeyforest', 'templi-bali', 'kai', 'ferizy', 'ukgov-med', 'bimc',
  'prese-id', 'osm', 'osrm',
]

const vociUfficiali = [
  'e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'InJourney Destination', 'Bromo Tengger Semeru',
  'AyoKeTamanNasional', 'MAGMA Indonesia', 'Kraton Yogyakarta', 'Sacred Monkey Forest Sanctuary',
]

export const guidaGiavaBaliGili: Guida = {
  ...id,
  slug: 'giava-bali-gili',
  tripSlug: 'giava-bali-gili',
  paese: 'Indonesia',
  titolo: 'Java, Bali and the Gili',
  sottotitolo: 'Borobudur at dawn, Bromo and the blue fire of Ijen, northern Bali, the rice terraces, the Kecak dance and three engine-free days on the Gili. Two weeks.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I have been to Indonesia six times. This is the stretch I did in the first half of the long trip, from Yogyakarta to the Gili, with friends. Here it is squeezed into fourteen days, the time almost anyone leaving from Italy has.',
    'The first week is hard: three alarms in the middle of the night for Borobudur, Bromo and Ijen, a whole day of trains, and the longest day of the trip between the crater, the ferry and northern Bali. Then Bali away from the beach clubs of the south, and the Gili to wind down slowly.',
    'Entry rules, parks and contacts are the ones checked on 2 December 2026 for the full Indonesia guide. In 2026 Bromo and Ijen closed for weeks because of fires: check the park websites before you leave. Where a price cannot be found on an official source, I say so.',
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site\'s page',
    'e-VOA, All Indonesia and the Bali tax: what to fill in before you leave',
    'Bromo and Ijen: online-only tickets, the 2026 closures, the first Friday of the month at Ijen, the medical certificate',
    'The Probolinggo scams and reference prices for the minivan and the jeep',
    'Italian Embassy in Jakarta, Italian honorary consulate in Bali, hospitals in Yogyakarta, Bali and Lombok',
    'Basic Indonesian phrasebook',
  ],
  tappe: [
    { nome: 'Jakarta', gps: [-6.12556, 106.65583], giorno: 'Day 1', etichetta: 'sopra' },
    { nome: 'Yogyakarta', gps: [-7.81915, 110.37064], giorno: 'Days 1-3', etichetta: 'sotto' },
    { nome: 'Bromo · Cemoro Lawang', gps: [-7.94207, 112.95298], giorno: 'Days 4-5', etichetta: 'sopra' },
    { nome: 'Ijen', gps: [-8.05792, 114.24171], giorno: 'Days 5-6', etichetta: 'sopra' },
    { nome: 'Munduk', gps: [-8.26837, 115.07771], giorno: 'Days 6-7', etichetta: 'sopra' },
    { nome: 'Ubud', gps: [-8.50672, 115.26271], giorno: 'Days 8-10', etichetta: 'destra' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Gili', gps: [-8.35034, 116.03626], giorno: 'Days 12-13', etichetta: 'destra' },
    { nome: 'Denpasar airport', gps: [-8.74652, 115.16737], giorno: 'Day 14', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Jakarta and flight to Yogyakarta',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'From Italy you usually land at Jakarta Soekarno-Hatta, and a domestic flight of just under an hour and a half takes you to Yogyakarta, the cultural heart of Java. Leave a few hours\' margin for the connection: delays on the intercontinental flight and queues at immigration are common. Yogyakarta airport (YIA) is on the coast, far from the city: the airport train reaches Tugu station in about 40 minutes. The base is Prawirotaman, quieter than Malioboro and close to everything. The first day is for arriving and booking the car with driver for sunrise at Borobudur. The six-hour time difference hits hard: early dinner and bed.',
      tratte: [
        { da: 'Jakarta (CGK)', a: 'Yogyakarta (YIA)', km: 424, minuti: 80, mezzo: 'flight (straight line)', nelMioViaggio: 'just under an hour and a half' },
        { da: 'YIA airport', a: 'Prawirotaman', km: 45, minuti: 37, nelMioViaggio: 'train to Tugu about 40 minutes, by car an hour or a little more' },
      ],
      luoghi: [
        { nome: 'Soekarno-Hatta Airport (CGK)', nota: 'The free Skytrain links the terminals. For immigration you need the e-VOA and the All Indonesia declaration already filled in.', fonti: ['vs-id', 'allindonesia'] },
        { nome: 'Yogyakarta Airport (YIA)', indirizzo: 'Temon, Kulon Progo', web: 'kai.id', gps: [-7.90047, 110.05197], nota: 'Airport train to Tugu: tickets at the station or with the Access by KAI app. Grab, Gojek and taxis take over an hour.', fonti: ['osm', 'kai'] },
        { nome: 'Prawirotaman', indirizzo: 'Jl. Prawirotaman, Brontokusuman, Mergangsan, Yogyakarta', gps: [-7.81915, 110.37064], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Yogyakarta, Prawirotaman area (name not noted).',
      nota: 'If the ticket to climb Borobudur is not bought yet, do it today on the official InJourney website: the time slots have limited places.',
      costiNoti: ['YIA-Tugu train about 20,000 IDR, about 50,000 for the fastest (from the trip)', 'Grab or taxi YIA-city about 250,000-350,000 IDR (from the trip)'],
    },
    {
      numero: 2,
      titolo: 'Sunrise at Borobudur, sunset at Prambanan',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Wake up in the dark for sunrise at Borobudur, the largest Buddhist temple in the world. Climbing the structure is done in time slots, with a local guide and the fibre sandals handed out at the entrance, and places are limited: buy it before you leave. If you cannot get a place, watch the sun rise from Punthuk Setumbu hill, with the temple in the haze, and then go in with the first slot. My memory: I climbed onto the terraces. In the hot hours you head back to Yogyakarta. In the afternoon Prambanan, the largest Hindu complex in Indonesia, with the temples of Shiva, Vishnu and Brahma and nearby Sewu in the same park. At sunset the stone spires turn golden.',
      tratte: [
        { da: 'Yogyakarta', a: 'Punthuk Setumbu', km: 47, minuti: 45, nelMioViaggio: 'about an hour and a half' },
        { da: 'Yogyakarta', a: 'Prambanan', km: 19, minuti: 19, nelMioViaggio: 'about 40 minutes' },
      ],
      luoghi: [
        { nome: 'Candi Borobudur', indirizzo: 'Borobudur, Magelang, Central Java', web: 'ticket.injourneydestination.id', gps: [-7.60641, 110.20454], nota: 'Two tickets: courtyard only (Temple Ground) or with the climb (Temple Structure). Sunrise and Sunset are separate packages, 100 places a day each. Foreigners\' fees are only shown during purchase.', fonti: ['osm', 'injourney'] },
        { nome: 'Punthuk Setumbu', indirizzo: 'Kembanglimus, Borobudur, Magelang', gps: [-7.60719, 110.17763], fonti: ['osm'] },
        { nome: 'Candi Prambanan', indirizzo: 'Jl. Raya Solo-Yogyakarta, Bokoharjo, Sleman', web: 'ticket.injourneydestination.id', gps: [-7.75223, 110.49153], nota: 'Same operator as Borobudur, there is a combined ticket. Go in at least an hour and a half before closing.', fonti: ['osm', 'injourney'] },
        { nome: 'Candi Sewu', indirizzo: 'Bugisan, Prambanan, Klaten', gps: [-7.74434, 110.49289], nota: 'In the same park as Prambanan, included in the ticket.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Yogyakarta, Prawirotaman.',
      nota: 'Shoulders and legs covered. The trip notes that on Mondays the temple area may be closed for maintenance: check on the website when you buy. Tickets only on InJourney (call centre WhatsApp +62 811 2688 000).',
      costiNoti: ['Prambanan about 25 dollars for foreigners (from the trip, not confirmed)'],
    },
    {
      numero: 3,
      titolo: 'Yogyakarta: kraton, batik and Malioboro',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'In the morning the kraton, the sultan\'s palace, still in use: it closes in the early afternoon, and in the morning there is often gamelan and dance in the pavilions. A few minutes\' walk away is Taman Sari, the court\'s old water garden, with its pools and underground passages. Then a batik workshop, to see wax and dyes applied by hand. Around the kraton touts talk about a «students\' batik exhibition, today only»: it is the classic way to lead tourists into a shop with inflated prices. The afternoon is free, or for the silver workshops of Kotagede. In the evening Malioboro and gudeg, the sweet jackfruit stew. Before bed, pack the bag for two days in the mountains.',
      tratte: [
        { da: 'Prawirotaman', a: 'Kraton', km: 4, minuti: 6 },
        { da: 'Prawirotaman', a: 'Kotagede', km: 3, minuti: 4 },
      ],
      senzaStrada: 'On foot, with Grab or Gojek.',
      luoghi: [
        { nome: 'Kraton Ngayogyakarta Hadiningrat', indirizzo: 'Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.8088, 110.36273], orari: 'From the trip: mornings, closed on Mondays and during court ceremonies. The official website does not publish opening hours.', biglietto: 'About 25,000 IDR for foreigners (from the trip)', fonti: ['osm', 'kraton'] },
        { nome: 'Taman Sari', indirizzo: 'Patehan, Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.81005, 110.35921], biglietto: 'Separate, about 25,000 IDR for foreigners (from the trip)', fonti: ['osm', 'kraton'] },
        { nome: 'Kotagede', indirizzo: 'Kotagede, Yogyakarta', gps: [-7.81786, 110.39541], nota: 'The oldest part of the city, with the silver workshops.', fonti: ['osm'] },
        { nome: 'Jalan Malioboro', indirizzo: 'Malioboro, Yogyakarta', nota: 'Evening stroll and street food.', fonti: [] },
      ],
      mangiare: [{ nome: 'The gudeg places on Jalan Wijilan', cosa: 'Gudeg, the city\'s signature dish', indirizzo: 'Jl. Wijilan, Panembahan, Kraton, Yogyakarta', gps: [-7.80453, 110.36677], stato: 'non-provato', fonti: ['osm'] }],
      dormire: 'Yogyakarta, Prawirotaman.',
      nota: 'Tomorrow\'s train tickets are bought with the Access by KAI app or at the station, a few days ahead during holidays.',
    },
    {
      numero: 4,
      titolo: 'By train to Probolinggo and Cemoro Lawang',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'A transfer day. The train from Yogyakarta to Surabaya Gubeng takes 4-5 hours: the first morning departure is best, to have a margin for the connection and reach the mountains in daylight. From Surabaya a second train of about 2 hours reaches Probolinggo, the Bromo station. Touts wait at the exit: they say the public minivans have already left or are full and offer private rides at inflated prices. The public minivan does exist, it leaves from the Bayuangga terminal when it is full, and a group can pay for the empty seats. The climb takes about an hour and a half, through potato and cabbage fields. In Cemoro Lawang, on the rim of the caldera, the temperature drops below ten degrees in the evening. Book the jeep for sunrise and go to bed early.',
      tratte: [
        { da: 'Yogyakarta', a: 'Surabaya Gubeng', km: 270, minuti: 270, mezzo: 'train (straight line)', nelMioViaggio: '4-5 hours' },
        { da: 'Surabaya Gubeng', a: 'Probolinggo', km: 99, minuti: 120, mezzo: 'train (road distance)', nelMioViaggio: 'about 2 hours' },
        { da: 'Probolinggo station', a: 'Cemoro Lawang', km: 41, minuti: 43, mezzo: 'public minivan', nelMioViaggio: 'about an hour and a half uphill' },
      ],
      luoghi: [
        { nome: 'Stasiun Surabaya Gubeng', indirizzo: 'Jl. Gubeng Masjid, Surabaya', web: 'kai.id', gps: [-7.26531, 112.75264], nota: 'Tickets on the website or the Access by KAI app.', fonti: ['osm', 'kai'] },
        { nome: 'Stasiun Probolinggo', indirizzo: 'Jl. Lumba-Lumba, Mayangan, Probolinggo', gps: [-7.74271, 113.21598], nota: 'The public minivan to Cemoro Lawang leaves when it is full.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Cemoro Lawang guesthouses', cosa: 'Very little choice: you have dinner at the guesthouse', indirizzo: 'Cemoro Lawang', stato: 'non-provato', fonti: [] }],
      dormire: 'Cemoro Lawang, simple guesthouse (name not noted): hot water often only at set times. Few places to stay, book ahead.',
      costiNoti: ['Yogyakarta-Surabaya train 75,000-285,000 IDR depending on class (from the trip)', 'Public minivan Probolinggo-Cemoro Lawang about 35,000 IDR per person (from the trip)'],
    },
    {
      numero: 5,
      titolo: 'Sunrise at Bromo and on to Ijen',
      paginaSito: '/esperienze/indonesia/alba-bromo-jeep',
      racconto:
        'Departure around 3 by 4x4 jeep for the Penanjakan viewpoint. Sunrise with Bromo smoking and Semeru behind it is spectacular, even though I shared it with hundreds of jeeps and rows of raised phones. Then you drive down into the Sea of Sand and walk up to the crater rim: the last stretch is a staircase of about 250 steps, often covered in sand. From the bottom you can ride up on horseback, agreeing the price first. Breakfast in Cemoro Lawang around 8-9. If you still have energy, take a detour to Madakaripura waterfall, at the end of a canyon, where you get soaked. In the afternoon, a long private-car transfer to Licin or Banyuwangi, the bases for Ijen.',
      tratte: [
        { da: 'Cemoro Lawang', a: 'Madakaripura', km: 36, minuti: 44, nelMioViaggio: 'about 45 minutes' },
        { da: 'Madakaripura', a: 'Licin (Banyuwangi)', km: 184, minuti: 165, nelMioViaggio: 'Cemoro Lawang-Banyuwangi 5-6 hours' },
      ],
      luoghi: [
        {
          nome: 'Bromo Tengger Semeru National Park',
          indirizzo: 'Penanjakan viewpoint and Sea of Sand',
          web: 'bromotenggersemeru.org',
          gps: [-7.90373, 112.95214],
          biglietto: 'Foreigners 255,000 IDR per day, insurance included, same on weekdays and weekends. Online only, on the park portal.',
          nota: 'In August-September 2026 the park was closed because of fires and reopened on 19 September: tickets cannot be refunded or changed. Semeru is at the highest alert level: no activity within 5 km of its crater.',
          fonti: ['osm', 'tnbts', 'bromo-tariffa', 'bromo-incendio', 'magma'],
        },
        { nome: 'Madakaripura Waterfall', indirizzo: 'Sapih, Lumbang, Probolinggo', gps: [-7.84472, 113.0175], nota: 'Sandals and a waterproof pouch for your phone. Coordinates from the site\'s Java page.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Licin or Banyuwangi (name not noted).',
      nota: 'Heavy layers: at altitude the nights are very cold. The easiest transfer is a private car booked in Cemoro Lawang.',
      costiNoti: ['Shared jeep 700,000-900,000 IDR per vehicle, split between 4-6 (from the trip). Anyone asking double at dawn is taking advantage of the rush'],
    },
    {
      numero: 6,
      titolo: 'The blue fire of Ijen and the ferry to Bali',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Departure around one in the morning. At Ijen we climbed in the dark wearing gas masks, and miners passed next to us with baskets of sulphur on their shoulders. From the Paltuding car park to the crater rim it is about 3 km of steady climbing, an hour and a half or two, then a steep descent among the rocks to the blue fire, smaller than it looks in photos. With daylight you see the turquoise acid lake. The wind can push the fumes onto the path: anyone with asthma or breathing problems should not go down into the crater. Around 8-9 you head to Ketapang port, take the ferry to Gilimanuk and drive on to northern Bali. It is the longest day of the trip.',
      tratte: [
        { da: 'Licin', a: 'Paltuding (Ijen car park)', km: 18, minuti: 17 },
        { da: 'Paltuding', a: 'Ketapang port', km: 43, minuti: 39 },
        { da: 'Ketapang', a: 'Gilimanuk', km: 5, minuti: 45, mezzo: 'ferry (straight line)', nelMioViaggio: '30-60 minutes plus loading and unloading' },
        { da: 'Gilimanuk', a: 'Munduk', km: 94, minuti: 92, nelMioViaggio: 'Gilimanuk-Lovina 2-2.5 hours' },
      ],
      luoghi: [
        {
          nome: 'Kawah Ijen (Taman Wisata Alam)',
          indirizzo: 'Paltuding, Banyuwangi-Bondowoso, East Java',
          web: 'ayoketamannasional.kehutanan.go.id',
          gps: [-8.05792, 114.24171],
          orari: 'Trail gate open from 2 to 12 (Java time)',
          biglietto: 'Foreigners 150,000 IDR, same on weekdays and holidays, cashless only. Online tickets cannot be refunded or changed.',
          nota: 'Closed for cleaning on the first Friday of the month and whenever the volcano, weather or fires require it (from 4 to 28 September 2026 because of a fire). The website asks for a medical certificate issued no more than 3 days before and booking details matching your passport.',
          fonti: ['osm', 'ijen', 'ijen-tariffa'],
        },
        { nome: 'Ketapang port', indirizzo: 'Ketapang, Kalipuro, Banyuwangi', web: 'ferizy.com', gps: [-8.14264, 114.40045], nota: 'ASDP ferries every quarter of an hour, day and night; tickets on Ferizy.', fonti: ['osm', 'ferizy'] },
        { nome: 'Gilimanuk port', indirizzo: 'Gilimanuk, Melaya, Jembrana, Bali', gps: [-8.162, 114.4374], nota: 'Coordinates of the village. The driver for the north must be booked in advance.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Munduk or Lovina (name not noted).',
      nota: 'Masks and head torches are often included in tours, otherwise you can rent them at the car park. Bali charges every foreign tourist 150,000 IDR even when arriving from Java: pay on lovebali.baliprov.go.id. On Bali you switch to WITA time, one hour ahead.',
      costiNoti: ['Passenger ferry: a few euros, the current fare is shown on Ferizy', 'Bali tax 150,000 IDR per person'],
    },
    {
      numero: 7,
      titolo: 'Northern Bali: Munduk, Lake Beratan and the Handara gate',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Northern Bali is a highland of coffee, cocoa and waterfalls. In Munduk a few minutes on a forest trail take you to Munduk waterfall and nearby Melanting, on wet and slippery ground. Mornings are best: after lunch the clouds roll in almost every day. Then Lake Beratan with Pura Ulun Danu Beratan, the temple on the water, quieter in the early hours. Not far away is the Handara gate, the stone portal in front of an avenue through the lawns, which I photographed from above with the drone: at the resort entrance you usually pay a small fee for photos, and in the middle of the day there is a queue. Munduk is cool in the evening.',
      tratte: [
        { da: 'Munduk', a: 'Pura Ulun Danu Beratan', km: 16, minuti: 26 },
        { da: 'Ulun Danu Beratan', a: 'Handara gate', km: 3, minuti: 3 },
      ],
      luoghi: [
        { nome: 'Munduk Waterfall', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.25366, 115.07938], nota: 'Small cash tickets at the start of the trail.', fonti: ['osm'] },
        { nome: 'Melanting Waterfall', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.26106, 115.06177], fonti: ['osm'] },
        { nome: 'Pura Ulun Danu Beratan', indirizzo: 'Candikuning, Baturiti, Tabanan', gps: [-8.27551, 115.16626], biglietto: 'Foreigners 100,000 IDR from 1 July 2026 (local press)', fonti: ['osm', 'templi-bali'] },
        { nome: 'Handara gate', indirizzo: 'Pancasari, Sukasada, Buleleng', gps: [-8.25307, 115.15832], nota: 'Entrance to a private resort: ask about the photo fee on the spot.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Munduk, guesthouse or small lodge with a view over the valley (name not noted).',
      nota: 'If you sleep in Lovina you can add the dolphin boat trip at dawn: very touristy, with lots of boats in the same patch of sea.',
    },
    {
      numero: 8,
      titolo: 'The Jatiluwih rice terraces and arrival in Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'A morning among the Jatiluwih rice terraces, which cover the hills for kilometres. They are part of the subak landscape, the irrigation system shared between villages and recognised by UNESCO. The marked trails take from half an hour to a few hours; the best views come as you move away from the road and the restaurants with terraces. The colour changes with the rice cycle, green while growing, gold near harvest, mud and water afterwards: no month is guaranteed. Along the way you can stop at Batukaru temple, on the slopes of the volcano. In the afternoon you go down to Ubud, the base for the following days. A private driver is the best option for this day.',
      tratte: [
        { da: 'Munduk', a: 'Jatiluwih', km: 39, minuti: 49, nelMioViaggio: 'about an hour and a half' },
        { da: 'Jatiluwih', a: 'Pura Luhur Batukaru', km: 10, minuti: 17 },
        { da: 'Jatiluwih', a: 'Ubud', km: 47, minuti: 50, nelMioViaggio: '1h30-2 hours depending on traffic' },
      ],
      luoghi: [
        { nome: 'Jatiluwih rice terraces', indirizzo: 'Jatiluwih, Penebel, Tabanan', gps: [-8.3574, 115.11879], biglietto: '50,000 IDR for foreign adults from 1 April 2024 (latest official fee found); 75,000 IDR in the trip', nota: 'Cash at the ticket office.', fonti: ['osm', 'jatiluwih-2024'] },
        { nome: 'Pura Luhur Batukaru', indirizzo: 'Jatiluwih, Penebel, Tabanan', gps: [-8.37265, 115.10275], nota: 'Sarong and waist sash, often lent at the entrance.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ubud, off the main road, in the green areas around the centre (name not noted).',
    },
    {
      numero: 9,
      titolo: 'Ubud and the Tegalalang rice terraces',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'The Tegalalang rice terraces are the most famous and the busiest: before 8 the light is soft and the groups have not arrived yet. Along the paths the farmers sometimes ask for a small offering, and swings and photo frames cost extra. If you want a challenge, climb Gunung Batur for sunrise, leaving at night with about two hours of climbing with a guide. If you prefer a slow day, stay in the centre: Ubud palace, the Saraswati temple with its water lilies and the Monkey Forest, where the macaques steal glasses, hats and food. In front of the houses the flower offerings are renewed every morning. In the evening, Balinese dance at the palace or in the temples of the centre.',
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 14, minuti: 17 },
        { da: 'Ubud', a: 'Gunung Batur (trek start)', km: 45, minuti: 38 },
      ],
      luoghi: [
        { nome: 'Tegalalang rice terraces', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'Small entry ticket, about 25,000 IDR (from the trip)', fonti: ['osm'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Hotel pick-up between 2 and 3. A guide is compulsory in practice.', fonti: ['osm'] },
        { nome: 'Puri Saren Agung (Ubud Palace)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Tickets for the evening dances on sale in the afternoon.', fonti: ['osm'] },
        { nome: 'Pura Taman Saraswati', indirizzo: 'Jl. Kajeng, Ubud', gps: [-8.50586, 115.26152], fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Every day 9-18, last entry at 17', biglietto: 'Adults 130,000 IDR, children 100,000 IDR', nota: 'Bag closed and nothing in your hands. There is rabies on Bali: no contact with the monkeys.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
      ],
      mangiare: [{ nome: 'Babi guling and bebek betutu places', cosa: 'Spit-roast suckling pig and duck slow-cooked for hours in spices', indirizzo: 'Ubud', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud.',
      costiNoti: ['Batur: permit about 100,000 IDR per person plus the guide (from the trip)'],
    },
    {
      numero: 10,
      titolo: 'Sidemen and the Gunung Agung valley',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'A day trip to Sidemen, at the foot of Gunung Agung, Bali\'s highest and most sacred volcano, best seen in the morning before the clouds cover it. The terraces are less touristy than Tegalalang and the coaches hardly get here. You walk among the rice fields, pass through villages where songket is woven with gold and silver threads, and stop at a warung with a view of the volcano. The paths are not signposted and cross private land: a village guide for a couple of hours sorts it out. On the way back the driver can stop at Tirta Gangga, the water garden of the old king of Karangasem, or at Klungkung, with the painted ceilings of Kerta Gosa. My memory: I did Sidemen too.',
      tratte: [
        { da: 'Ubud', a: 'Kerta Gosa (Klungkung)', km: 22, minuti: 17 },
        { da: 'Klungkung', a: 'Sidemen', km: 10, minuti: 16, nelMioViaggio: 'Ubud-Sidemen 1h15-1h30' },
        { da: 'Sidemen', a: 'Tirta Gangga', km: 30, minuti: 40 },
        { da: 'Tirta Gangga', a: 'Ubud', km: 64, minuti: 48 },
      ],
      luoghi: [
        { nome: 'Sidemen valley', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], fonti: ['osm'] },
        { nome: 'Kerta Gosa', indirizzo: 'Semarapura, Klungkung', gps: [-8.5355, 115.4039], biglietto: 'Modest ticket', nota: 'Coordinates from the site\'s Bali page.', fonti: [] },
        { nome: 'Tirta Gangga', indirizzo: 'Ababi, Abang, Karangasem', gps: [-8.412, 115.587], biglietto: 'Small entry ticket', nota: 'Coordinates from the site\'s Bali page.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ubud. Sidemen is a quiet place to spend a night, if the schedule allows.',
      nota: 'Temples require a sarong and waist sash. The Farnesina (Italian Foreign Ministry) points out that Gunung Agung is still active and can close Bali airport at short notice.',
      costiNoti: ['Driver from Ubud about 350,000 IDR return, more if he stays all day (from the trip)'],
    },
    {
      numero: 11,
      titolo: 'Uluwatu and the Kecak dance at sunset',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Down to Uluwatu, all cliffs and beaches at the bottom of staircases cut into the rock: Padang Padang, Bingin, Suluban with the bar in the cave. Reef-break waves for those who already surf, but the schools also teach beginners. Leave in the morning and spend the day on the beach, ideally at low tide. In the late afternoon you go up to the clifftop temple and at sunset there is the Kecak dance: seventy men sitting in a circle make all the music with their voices. Of everything on Bali, it stayed with me more than any rice terrace. Be at the temple around 17 to get a seat. The temple monkeys steal glasses, hats and phones.',
      tratte: [{ da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 53, nelMioViaggio: '1h30-2 hours, more at rush hour' }],
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Separate tickets for the temple and the Kecak. Kecak about 150,000 IDR, around 18 (from the trip); limited seats in the peak months.', fonti: ['osm'] },
        { nome: 'Padang Padang beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.84388, 115.18928], nota: 'About 15,000 IDR for foreigners, cash (site\'s Bali page).', fonti: ['osm'] },
        { nome: 'Suluban beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.81555, 115.08832], fonti: ['osm'] },
        { nome: 'Bingin beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warungs on the Bingin cliff', cosa: 'Dinner watching the sunset over the ocean', indirizzo: 'Bingin, Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Uluwatu or Sanur, depending on the port tomorrow\'s boat leaves from (name not noted).',
      nota: 'The Farnesina (Italian Foreign Ministry) warns of strong currents on the Indian Ocean beaches: swim only where there are lifeguards. No arak or spirits of doubtful origin: there have been fatal cases of methanol poisoning.',
    },
    {
      numero: 12,
      titolo: 'By fast boat to the Gili',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'The fast boat to the Gili leaves from Padang Bai or Sanur. Take the first departure, when the sea is calmer. From Padang Bai the crossing is the shortest, an hour and a half or two; from Sanur and Serangan usually a couple of hours more. Almost all companies include the hotel transfer, and on arrival you step off into shallow water: backpack held high and phone in a bag. On the Gili there are no cars or scooters, only cidomo, the horse-drawn carts, and bicycles. Air and Meno can be explored on foot; Trawangan, the largest, by bike in under an hour. The afternoon is for settling in and the first swim.',
      tratte: [
        { da: 'Uluwatu', a: 'Padang Bai port', km: 73, minuti: 63, nelMioViaggio: 'about 2 hours' },
        { da: 'Padang Bai', a: 'Gili Trawangan', km: 61, minuti: 105, mezzo: 'fast boat (straight line)', nelMioViaggio: '1h30-2 hours' },
      ],
      luoghi: [
        { nome: 'Padang Bai port', indirizzo: 'Padangbai, Manggis, Karangasem', gps: [-8.5313, 115.50891], nota: 'Tickets from the company or well-known platforms, not from the sellers at the port. In rough seas departures are cancelled or delayed.', fonti: ['osm'] },
        { nome: 'Gili Trawangan', indirizzo: 'Gili Indah, Pemenang, North Lombok', gps: [-8.35034, 116.03626], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Gili Trawangan night market', cosa: 'Fish displayed on ice and grilled to order', indirizzo: 'Near Gili Trawangan harbour', stato: 'non-provato', fonti: [] }],
      dormire: 'Gili Trawangan, Air or Meno (name not noted).',
      nota: 'Few ATMs, sometimes empty: arrive with cash for the first few days. The Farnesina (Italian Foreign Ministry) reports cases of spiked drinks on Bali, Lombok and the Gili.',
      costiNoti: ['Fast boat Padang Bai-Gili about 350,000-475,000 IDR one way, more expensive from Sanur (from the trip)'],
    },
    {
      numero: 13,
      titolo: 'Gili: turtles, bicycles and sunset',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'Snorkelling with turtles is done from the beach, without a boat or a guide: the turtles stay on the seagrass beds close to shore, on the east side of Trawangan and around Gili Meno. Masks and fins can be rented everywhere. The three islands have different characters: in the evening Trawangan is more of a party place than you would expect, Air sits halfway between services and calm, Meno is the quietest. With the morning public boat you can spend a day on another island and come back in the afternoon. My memory: I went round all three, Meno, Air and Trawangan. Watch the sunset from the west coast. The Gili are mostly Muslim: away from the beach, cover up a bit.',
      tratte: [{ da: 'Gili Trawangan', a: 'Gili Air', km: 5, minuti: 20, mezzo: 'public boat between the islands (straight line)' }],
      luoghi: [
        { nome: 'Gili Meno', indirizzo: 'Gili Indah, Pemenang, North Lombok', gps: [-8.35056, 116.05696], fonti: ['osm'] },
        { nome: 'Gili Air', indirizzo: 'Gili Indah, Pemenang, North Lombok', gps: [-8.35771, 116.08116], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gili, same accommodation. If tomorrow\'s flight leaves early, better to leave the Gili today and sleep near Bali airport.',
      nota: 'Strong currents in the channels between the islands: stay close to the coast and do not try to swim across. During Ramadan check the opening hours of bars and restaurants.',
      costiNoti: ['Bike about 50,000 IDR a day, mask and fins a few euros (from the trip)'],
    },
    {
      numero: 14,
      titolo: 'Back to Bali and departure',
      paginaSito: '/viaggi/giava-bali-gili',
      racconto:
        'Fast boat back to Bali and transfer to Denpasar airport. The crossing depends on the sea: with the morning boat and the transfer, an intercontinental flight before 17 is a risk, and you should be at the airport at least three hours early. Many boat companies include the transfer to the airport or the Kuta area. If you have a few hours free, have lunch in Sanur, on the seafront. Flights to Europe usually make one stop, in Singapore, Doha, Dubai or Istanbul.',
      tratte: [
        { da: 'Gili Trawangan', a: 'Padang Bai', km: 61, minuti: 105, mezzo: 'fast boat (straight line)', nelMioViaggio: '1h30-2 hours' },
        { da: 'Padang Bai', a: 'Denpasar airport', km: 56, minuti: 47, nelMioViaggio: 'about an hour and a half, often more' },
      ],
      luoghi: [{ nome: 'Ngurah Rai Airport (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Large luggage: check limits and surcharges with the boat company.',
    },
  ],
  mappa: {
    percorso: ['Jakarta', 'Yogyakarta', 'Bromo', 'Ijen', 'Munduk', 'Ubud', 'Uluwatu', 'Gili'],
    ritorno: ['Gili', 'Denpasar airport'],
    legenda: 'Solid line: the order of the stops, from Java to the Gili. Dashed line: the boat back to Bali and the airport.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): on Java and Bali it almost always takes longer, and the column of times noted on the trip says so. Flights, trains, ferries and boats are straight-line distances, with the times from the trip.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Documents and bookings',
    titolo: 'What to fill in and book in advance',
    occhiello: 'The first decision',
    regola:
      'To enter you need the visa on arrival (e-VOA, 500,000 IDR, 30 days: enough for two weeks) and the All Indonesia declaration, to be filled in within the three days before arrival. On Bali you pay the tourist tax, even arriving from Java. Book early: Borobudur with the climb, Bromo and Ijen (online only, non-refundable), the Yogyakarta-Surabaya-Probolinggo trains during holidays.',
    scenari: [
      { situazione: 'You want to climb Borobudur', scelta: '«Temple Structure» ticket on the official InJourney website as soon as you have your dates: the slots sell out fast' },
      { situazione: 'You want sunrise on top of the temple', scelta: 'Sunrise package, 100 places a day; otherwise sunrise from Punthuk Setumbu and the first slot' },
      { situazione: 'Bromo and Ijen', scelta: 'Online tickets on the park websites a few days ahead, after checking closures and the first Friday of the month at Ijen' },
      { situazione: 'You are staying more than 30 days', scelta: 'Extend the e-VOA at least 7 days before it expires, or apply for a longer visa in advance' },
    ],
    esito: 'Day 6 depends on everything: if Ijen is closed, go straight to the ferry and gain half a day on Bali. Keep the Bali tax voucher on your phone.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'tnbts', 'ijen', 'injourney'],
  },
  primaDiPartire: id.primaDiPartire.map((sez) => ({
    ...sez,
    righe: sez.righe
      .filter((r) => !['Exit', 'Nyepi', 'Flores and Labuan Bajo', 'Sulawesi', 'Sumatra', 'Diving', 'Villages'].includes(r.voce))
      .map((r) => {
        if (r.voce === 'When to go') return { ...r, valore: 'For Java from May to September, when the sky at dawn is clearest; on Bali and the Gili the dry season runs from April to October. Rains from October to April, with possible landslides and floods on Java. At Bromo and Ijen the nights are cold.' }
        if (r.voce === 'Time zone') return { ...r, valore: 'Compared with Italian standard time (late October to late March): Java (WIB) +6 hours, Bali and the Gili (WITA) +7. When Italy is on summer time, one hour less. Indonesia does not change its clocks. You switch from WIB to WITA on the ferry to Bali.' }
        if (r.voce === 'Cards and cash') return { ...r, valore: 'In Yogyakarta and on Bali cards work almost everywhere, but do not lose sight of them while paying. At Bromo, at Ijen (where, however, the ticket is cashless only) and on the Gili you need cash: on the Gili there are few ATMs.' }
        if (r.voce === 'Malaria') return { ...r, valore: 'Lombok, and so the Gili too, is among the endemic areas: discuss prophylaxis with your doctor. Java and Bali are not listed by the Farnesina (Italian Foreign Ministry).' }
        if (r.voce === 'Domestic flights') return { ...r, valore: 'Just one flight, Jakarta-Yogyakarta: keep a few hours\' margin after the intercontinental flight. Eruptions can close airports at short notice.' }
        return r
      }),
  })).concat([
    {
      titolo: 'Nyepi and variations',
      righe: [
        { voce: 'Nyepi', valore: 'The Balinese New Year, in March on a date that changes: Bali stops for 24 hours, the airport closes and you cannot leave your accommodation. If it falls on your dates, move the Bali part.' },
        { voce: 'With one more day', valore: 'A night in Sidemen or a second night in the north (Lovina, dolphins at dawn).' },
        { voce: 'With one day less', valore: 'Skip Sidemen and go from Ubud to Uluwatu.' },
        { voce: 'Without Java', valore: 'Fly straight into Bali and the trip becomes a week between Bali and the Gili: see the Bali, Nusa and Komodo trip on the site.' },
      ],
    },
  ]),
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: id.emergenze.ospedali.filter((o) => o.nome !== 'Medistra Hospital'),
  },
  contatti: [
    { gruppo: 'Official websites', voci: id.contatti[0].voci.filter((v) => vociUfficiali.includes(v.nome)) },
    { gruppo: 'Transport', voci: id.contatti[1].voci },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Jakarta and back from Denpasar' },
      { voce: 'Jakarta-Yogyakarta flight' },
      { voce: 'Visa and Bali tax', costo: '500,000 IDR + 150,000 IDR', nota: 'Viaggiare Sicuri and Love Bali' },
      { voce: 'Yogyakarta-Surabaya-Probolinggo trains', costo: '75,000-285,000 IDR for the first leg', nota: 'rough figure, from the trip' },
      { voce: 'Minivan to Cemoro Lawang', costo: 'about 35,000 IDR per person', nota: 'rough figure, from the trip' },
      { voce: 'Bromo: entry and jeep', costo: '255,000 IDR per person + 700,000-900,000 IDR per jeep', nota: 'entry from the park, jeep from the trip' },
      { voce: 'Kawah Ijen', costo: '150,000 IDR' },
      { voce: 'Private drivers on Bali', costo: '300,000-600,000 IDR per leg', nota: 'rough figure, from the trip' },
      { voce: 'Monkey Forest', costo: '130,000 IDR' },
      { voce: 'Ulun Danu Beratan', costo: '100,000 IDR' },
      { voce: 'Kecak at Uluwatu', costo: 'about 150,000 IDR', nota: 'rough figure, from the trip' },
      { voce: 'Fast boat Padang Bai-Gili', costo: '350,000-475,000 IDR one way', nota: 'rough figure, from the trip' },
      { voce: 'Accommodation', nota: 'cheap on Java and around the volcanoes, mid-range on Bali and the Gili' },
      { voce: 'Meals', nota: 'a few euros a dish in warungs, more in Bali\'s tourist places' },
    ],
    nota: '«Rough» prices are the ones noted during the trip: check them before paying.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity and two blank pages', 'e-VOA receipt and All Indonesia declaration', 'Bali tax voucher', 'Borobudur, Bromo and Ijen tickets on your phone', 'Recent medical certificate for Ijen', 'International driving permit valid for motorbikes, if you ride a scooter', 'Policy covering medical expenses and repatriation'] },
    { gruppo: 'Volcanoes', voci: ['Fleece, gloves and windproof jacket for Bromo and Ijen', 'Shoes with a good sole', 'Head torch', 'Gas mask, if the guide does not provide one', 'Bandana for the Bromo sand'] },
    { gruppo: 'Sea and temples', voci: ['Your own mask', 'Reef-safe sunscreen', 'Dry bag', 'Water sandals for Madakaripura', 'Sarong or light long trousers'] },
    { gruppo: 'Health', voci: ['Repellent', 'Spare supply of personal medicines', 'Anti-diarrhoea tablets and rehydration salts'] },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/giava-bali-gili' },
    { titolo: 'Java', path: '/destinazioni/indonesia/giava' },
    { titolo: 'Bali', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Lombok and the Gili', path: '/destinazioni/indonesia/lombok-gili' },
    { titolo: 'Sunrise at Bromo', path: '/esperienze/indonesia/alba-bromo-jeep' },
  ],
  nonVerificato: [
    'Foreigners\' fees for Borobudur and Prambanan: the InJourney website only shows them during purchase; the 25 dollars for Prambanan from the trip is not confirmed. The Monday maintenance closure is not confirmed by an official source',
    'Jatiluwih entry: latest official fee found 50,000 IDR (April 2024), 75,000 IDR in the trip',
    'Prices at Uluwatu (temple and Kecak), Tegalalang, Padang Padang and for the Batur permit: only from the trip and the press, no official website',
    'Opening hours and tickets of the kraton and Taman Sari: the official website does not publish them',
    'Fares for the Yogyakarta airport train and the trains to Surabaya and Probolinggo: from the trip, not rechecked on KAI',
    'Timetables and prices of the Padang Bai-Gili fast boats',
    'Photo fee at the Handara gate',
    'Coordinates from the site, not from OpenStreetMap: Madakaripura, Kerta Gosa and Tirta Gangga. Those for Cemoro Lawang (Bromo is used instead), Malioboro and the Bayuangga terminal are missing: geocoding was not responding on the day of the check',
    'Names and contacts of guesthouses, drivers and boats: they are not in the trip',
  ],
  consultate: 'Checked on 2 December 2026. Prices, park closures and entry rules change often: before paying, always check the official source.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'jatiluwih-2024', titolo: 'Bali Discovery, new Jatiluwih fees from 1 April 2024', url: 'https://balidiscovery.com/price-hike-for-jatiluwih-terrace-visitors' },
  ],
}
