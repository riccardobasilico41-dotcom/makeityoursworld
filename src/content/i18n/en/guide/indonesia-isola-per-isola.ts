import type { Guida, RigaTabella } from '@/content/guide/types'
import { guidaIndonesia as id } from './indonesia-itinerario'
import { guidaBaliSulawesiRajaAmpat as bsr } from './bali-sulawesi-raja-ampat'

/**
 * English translation of src/content/guide/indonesia-isola-per-isola.ts.
 *
 * PDF guide «Indonesia island by island». The story comes from src/content/viaggi/86-indonesia-isola-per-isola.md.
 * It is not a day-by-day itinerary: each numbered page is a ZONE (an island or a group of islands), in the same order
 * as `giorni` in src/content/viaggi-dati/indonesia-isola-per-isola.ts (unitaGiorniLabel 'Zona'): the print page
 * pairs photo N with page N, so the order must not change.
 * First person only for the memories the markdown attributes to Rick (taken from the destination pages):
 * the Kecak, three nights on Nusa Penida, Rinjani, Ijen, Bukit Lawang, the Mentawai with Mentawai Tribe, Komodo,
 * Flores and Wae Rebo, Toraja, Bunaken, Wale Adventure, Raja Ampat in August. Indonesian Borneo is told impersonally.
 *
 * The country sections (documents, health, safety, emergencies, embassy, phrasebook, exchange rate) come from the
 * English Indonesia guide (indonesia-itinerario.ts, checked on 2 December 2026), imported and not modified; Raja Ampat
 * fees and permits and the Manado and Sorong hospitals from the English bali-sulawesi-raja-ampat guide.
 * The lookups below use the English section titles and row labels of those files.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Flights and boats: straight line.
 * The geocoders were not responding on the day of the check: coordinates from the site's pages and from the
 * Indonesia guide; those for Borneo are approximate and listed in `nonVerificato`.
 */

const riga = (sezione: string, voce: string): RigaTabella => {
  const r = id.primaDiPartire.find((s) => s.titolo === sezione)?.righe.find((x) => x.voce === voce)
  if (!r) throw new Error(`Row missing in the Indonesia guide: ${sezione} / ${voce}`)
  return r
}
const sezione = (titolo: string) => id.primaDiPartire.find((s) => s.titolo === titolo)!.righe

const fontiRajaAmpat = ['raja-ampat-tassa', 'raja-ampat-tassa-2', 'kkp-raja-ampat', 'garuda-soq', 'wikivoyage-sorong', 'ukgov-regioni', 'kandou', 'sorong-rs']

export const guidaIndonesiaIsolaPerIsola: Guida = {
  slug: 'indonesia-isola-per-isola',
  tripSlug: 'indonesia-isola-per-isola',
  paese: 'Indonesia',
  titolo: 'Indonesia island by island',
  sottotitolo: 'Bali, the Nusa islands, Lombok and the Gili, Java, Sumatra, the Mentawai, Komodo and Flores, Sulawesi, Raja Ampat and Borneo: ten zones to choose according to the month, at least a week each.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "You cannot see Indonesia all in one go. There are more than seventeen thousand islands, and the ones I have seen feel like different countries. Two things I will say straight away: every island deserves at least a week, and the destinations are interchangeable. There is no right order and no must-see island: you choose according to the month, because the seasons change from one island to the next and Raja Ampat runs the opposite way to the rest.",
    "That is why this guide is not divided into days. Each numbered page is a zone: what to do, how to get there and get around, when to go, how many days you need, with the main legs, the places with addresses and coordinates and a QR code to the site's page. The island calendar and the combinations that work are among the things to know before you go.",
    "I checked rules, fees, parks and contacts again on 2 December 2026. In 2026 Bromo, Ijen and Rinjani closed because of fires, Kelimutu because of an earthquake, and Raja Ampat raised its entry fee: before you leave, look at the official websites. Where a price cannot be found on an official source I say so, and tell you where to check it.",
  ],
  cosaInPiu: [
    'A page for every zone with the main legs, the places with GPS coordinates and a QR code to the site\'s page',
    'The island calendar: when to go and when to avoid them, month by month',
    'Fees and bookings island by island: Bali, Komodo, Rinjani, Borobudur, Bromo, Ijen, Raja Ampat',
    'The 2026 park closures and the areas where the Farnesina (Italian Foreign Ministry) advises caution, Papua included',
    'Italian Embassy, honorary consulate in Bali, hospitals from Jakarta to Sorong, emergency numbers',
    'Basic Indonesian phrasebook',
  ],
  tappe: [
    { nome: 'Sumatra · Bukit Lawang', gps: [3.54803, 98.12717], giorno: 'Z5', etichetta: 'sopra' },
    { nome: 'Lake Toba', gps: [2.67057, 98.86082], giorno: 'Z5', etichetta: 'destra' },
    { nome: 'Mentawai · Siberut', gps: [-1.5968, 99.2138], giorno: 'Z6', etichetta: 'sinistra' },
    { nome: 'Java · Yogyakarta', gps: [-7.81915, 110.37064], giorno: 'Z4', etichetta: 'sotto' },
    { nome: 'Bromo', gps: [-7.94207, 112.95298], giorno: 'Z4', etichetta: 'sopra' },
    { nome: 'Bali · Ubud', gps: [-8.5069, 115.2625], giorno: 'Z1', etichetta: 'sopra' },
    { nome: 'Nusa Penida', gps: [-8.75126, 115.47313], giorno: 'Z2', etichetta: 'sotto' },
    { nome: 'Lombok · Rinjani', gps: [-8.41022, 116.39723], giorno: 'Z3', etichetta: 'sopra' },
    { nome: 'Labuan Bajo · Komodo', gps: [-8.48993, 119.87646], giorno: 'Z7', etichetta: 'sotto' },
    { nome: 'Kelimutu', gps: [-8.76551, 121.79834], giorno: 'Z7', etichetta: 'destra' },
    { nome: 'Tana Toraja', gps: [-2.97046, 119.89872], giorno: 'Z8', etichetta: 'sinistra' },
    { nome: 'Manado · Bunaken', gps: [1.61432, 124.77546], giorno: 'Z8', etichetta: 'sopra' },
    { nome: 'Raja Ampat', gps: [-0.56083, 130.6779], giorno: 'Z9', etichetta: 'sopra' },
    { nome: 'Tanjung Puting', gps: [-2.76, 111.95], giorno: 'Z10', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Bali',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "The rice terraces of Tegalalang, Jatiluwih and Sidemen, Ubud with the Monkey Forest and the temples, sunrise on Gunung Batur, the north with the Munduk waterfalls and Lake Beratan, the Uluwatu coast with the temple on the cliff, the sea at Amed. Bali is two different islands depending on where you sleep: the south between Canggu and Seminyak is concrete, traffic and bars, but twenty kilometres inland is enough to find the flower offerings in front of the houses again. What stayed with me most from my Bali is the Kecak dance: seventy men sitting in a circle making all the music with their voices. You need at least a week, sleeping in two bases: one inland, Ubud or Munduk, and one on the coast, Uluwatu.",
      tratte: [
        { da: 'Denpasar Airport (DPS)', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: 'an hour and a half or more' },
        { da: 'Ubud', a: 'Tegalalang', km: 10, minuti: 11 },
        { da: 'Ubud', a: 'Gunung Batur (trek start)', km: 45, minuti: 38 },
        { da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 52, nelMioViaggio: '1.5-2 hours depending on traffic' },
      ],
      luoghi: [
        { nome: 'Tegalalang rice terraces', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'About 25,000 IDR, plus small offerings along the paths (from the trip)', fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Every day 9-18, last entry at 17', biglietto: 'Adults 130,000 IDR, children 100,000 IDR', nota: 'There is rabies on Bali: no contact with the monkeys.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'For sunrise you set off around 3-4 with a local guide.', fonti: ['osm'] },
        { nome: 'Pura Ulun Danu Beratan', indirizzo: 'Candikuning, Baturiti, Tabanan', gps: [-8.27551, 115.16626], biglietto: 'Foreigners 100,000 IDR from 1 Jul 2026 (local press)', fonti: ['osm', 'templi-bali'] },
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Kecak at sunset with a separate ticket, about 150,000 IDR (from the trip): arrive an hour early to get a seat. The monkeys steal glasses and hats.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Babi guling and bebek betutu', cosa: 'Spit-roasted suckling pig and duck slow-cooked for hours in spices, in the places around Ubud', indirizzo: 'Ubud', stato: 'usato', fonti: [] }],
      dormire: 'Two bases: Ubud or Munduk inland, Uluwatu on the coast.',
      nota: 'When to go: April-October. At Nyepi, the Balinese New Year in March, the island stops for 24 hours, airport included. Get around with a private driver, Grab or Gojek; scooter only with real experience and an international driving permit.',
      costiNoti: ['Bali tourist tax: 150,000 IDR per person, online on lovebali.baliprov.go.id'],
    },
    {
      numero: 2,
      titolo: 'Nusa Penida and Nusa Lembongan',
      paginaSito: '/esperienze/indonesia/giornata-nusa-penida',
      racconto:
        "On Nusa Penida, Kelingking Beach, Broken Beach, Angel's Billabong, Diamond Beach and snorkelling with the mantas at Manta Point. On Nusa Lembongan, the mangroves, Devil's Tear and the Yellow Bridge to Nusa Ceningan. Nusa Penida is a victim of its own success: at midday Kelingking is a queue of people on a steep path. A day trip from Bali is possible, but with the queues. On Penida I spent three nights and explored all of it at a relaxed pace: that is the rhythm I recommend, because sleeping on the islands you reach the viewpoints before the boats from Sanur.",
      tratte: [
        { da: 'Sanur harbour', a: 'Nusa Penida', km: 24, minuti: 40, mezzo: 'fast boat (straight line)', nelMioViaggio: '30-45 minutes' },
        { da: 'Nusa Lembongan', a: 'Nusa Penida', km: 10, minuti: 20, mezzo: 'local boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Sanur harbour', indirizzo: 'Sanur, Denpasar', gps: [-8.66962, 115.26088], nota: 'Several sailings a day. Tickets at the pier or from a well-known operator.', fonti: ['osm'] },
        { nome: 'Kelingking Beach', indirizzo: 'Bunga Mekar, Nusa Penida', gps: [-8.75126, 115.47313], nota: 'Best to be there by 8. The descent to the beach is steep and without continuous railings: closed shoes, and if you are not confident, stay at the viewpoint.', fonti: ['osm'] },
        { nome: 'Angel\'s Billabong', indirizzo: 'Sakti, Nusa Penida', gps: [-8.73353, 115.44899], nota: 'Only when the sea is calm: the waves surge into the pool without warning. Broken Beach is a few minutes\' walk away.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'On the islands, three nights (name not noted down).',
      nota: 'When to go: like Bali, April-October, with a calmer sea for the crossings. On the islands the roads are narrow and steep: better a driver. On arrival you pay a local tax, separate from the Bali one. Cash in rupiah.',
    },
    {
      numero: 3,
      titolo: 'Lombok and the Gili',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        "The trek up Gunung Rinjani to the crater rim above Lake Segara Anak, the Senaru waterfalls, the southern beaches between Kuta, Tanjung Aan and Selong Belanak, and the three Gili without cars or scooters. Rinjani is the hardest trek I have done in Indonesia: the climb ends on volcanic sand where for every three steps you slide back one. Waking up above the lake with the clouds below makes up for everything. On the Gili you can see turtles swimming out from the beach; Trawangan is more of a party island in the evening than you would expect, Meno is the opposite. You need a week: three days for Rinjani, the rest between the Gili and the south.",
      tratte: [
        { da: 'Bali', a: 'Lombok (LOP)', km: 122, minuti: 40, mezzo: 'flight (straight line)', nelMioViaggio: 'just under an hour' },
        { da: 'Lombok airport', a: 'Senaru', km: 111, minuti: 101, nelMioViaggio: 'about 3 hours' },
        { da: 'Bangsal', a: 'Gili Trawangan', km: 9, minuti: 30, mezzo: 'public boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Gunung Rinjani National Park', indirizzo: 'Starts from Senaru or Sembalun, Lombok', gps: [-8.41022, 116.39723], biglietto: 'Foreigners 250,000 IDR a day on the main routes, from 3 Nov 2025', nota: 'Guide and licensed operator compulsory; booking on the official eRinjani app, usually through the agency. Closed in the rainy months (in 2026 from 1 Jan to 31 Mar). Since 1 Sep 2026 open on a limited basis because of fire risk, with online bookings suspended. The erinjani.id website now redirects to a private agency, not to the park.', fonti: ['osm', 'rinjani-tariffa', 'rinjani-2026', 'rinjani-chiusura'] },
        { nome: 'Bangsal harbour', indirizzo: 'Pemenang, Lombok Utara', gps: [-8.39455, 116.09993], nota: 'Public boat tickets at the official counter; touts inflate the prices.', fonti: ['osm'] },
        { nome: 'Gili Air', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35771, 116.08116], nota: 'No motor vehicles: on foot, by bike or by cidomo, the horse-drawn carts.', fonti: ['osm'] },
        { nome: 'Padang Bai harbour', indirizzo: 'Padangbai, Manggis, Karangasem, Bali', gps: [-8.5313, 115.50891], nota: 'Fast boats to Lombok and the Gili, about two hours, cancelled in rough seas.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Ayam taliwang', cosa: 'Grilled chicken in chilli sauce, the dish of Lombok', indirizzo: 'Lombok', stato: 'usato', fonti: [] }],
      dormire: 'Senaru or Sembalun before the trek; Gili Air or Meno for quiet nights, Trawangan for the evenings.',
      nota: 'When to go: dry season, April-October. Even in the dry season the park can close single trails because of bad weather or accidents. Cash for Gili Meno and Gili Air, where ATMs are few.',
      costiNoti: ['Rinjani with guide, porters and camp: €150-250 per person (from the trip)'],
    },
    {
      numero: 4,
      titolo: 'Java',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        "Borobudur at dawn and Prambanan at sunset, the kraton and the batik workshops of Yogyakarta, sunrise on Bromo and the blue fire of Kawah Ijen. Java is the part of Indonesia that feels least like a holiday and leaves the sharpest memory. At Ijen we climbed in the dark with gas masks, and next to us the miners walked past with eighty-kilo baskets of sulphur on their shoulders. At Bromo the sunrise is spectacular, but you share it with hundreds of jeeps. You fly into Jakarta, Yogyakarta or Surabaya; between the cities you go by train, to Bromo by minivan and jeep, to Ijen by car with a driver. A week between Yogyakarta, Bromo and Ijen.",
      tratte: [
        { da: 'Yogyakarta', a: 'Punthuk Setumbu (Borobudur)', km: 47, minuti: 45, nelMioViaggio: 'about an hour and a half' },
        { da: 'Yogyakarta', a: 'Surabaya Gubeng', km: 270, minuti: 270, mezzo: 'train (straight line)', nelMioViaggio: '4-5 hours' },
        { da: 'Probolinggo station', a: 'Cemoro Lawang (Bromo)', km: 41, minuti: 43, mezzo: 'public minivan', nelMioViaggio: 'about an hour and a half' },
        { da: 'Licin', a: 'Paltuding (Ijen)', km: 18, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Candi Borobudur', indirizzo: 'Borobudur, Magelang, Central Java', web: 'ticket.injourneydestination.id', gps: [-7.60641, 110.20454], nota: 'Access to the structure is limited and sells out early: «Temple Structure» ticket online, days in advance.', fonti: ['osm', 'injourney'] },
        { nome: 'Bromo Tengger Semeru National Park', indirizzo: 'Penanjakan viewpoint and Sea of Sand', web: 'bromotenggersemeru.org', gps: [-7.90373, 112.95214], biglietto: 'Foreigners 255,000 IDR a day, online only', nota: 'Closed for fires in August-September 2026, reopened on 19 Sep. Before dawn it is cold: heavy layers.', fonti: ['osm', 'tnbts', 'bromo-tariffa', 'bromo-incendio'] },
        { nome: 'Kawah Ijen', indirizzo: 'Paltuding, Banyuwangi-Bondowoso, East Java', web: 'ayoketamannasional.kehutanan.go.id', gps: [-8.05792, 114.24171], orari: 'Trail gate open from 2 to 12', biglietto: 'Foreigners 150,000 IDR, cashless only', nota: 'You set off around one in the morning with a guide and a gas mask. Closed on the first Friday of the month and whenever gas, weather or fires require it; the website asks for a recent medical certificate.', fonti: ['osm', 'ijen', 'ijen-tariffa'] },
      ],
      mangiare: [{ nome: 'The gudeg places on Jl. Wijilan', cosa: 'Gudeg, the sweet jackfruit stew of Yogyakarta', indirizzo: 'Jl. Wijilan, Panembahan, Kraton, Yogyakarta', gps: [-7.80453, 110.36677], stato: 'usato', fonti: ['osm'] }],
      dormire: 'Yogyakarta, Cemoro Lawang for Bromo, Licin or Banyuwangi for Ijen.',
      nota: 'When to go: May-September, with the clearest skies for the sunrises. Book trains with the official Access by KAI app. In Probolinggo the touts say the minivans have already left: ignore them. For Bali take the Ketapang-Gilimanuk ferry.',
      costiNoti: ['Shared jeep for Bromo: 700,000-900,000 IDR per vehicle (from the trip)'],
    },
    {
      numero: 5,
      titolo: 'Sumatra',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        "The orangutans in the jungle of Bukit Lawang, Lake Toba and Samosir island with the Batak villages, the volcanoes of Berastagi. Further south the Bukittinggi highlands, with the Harau valley and Lake Maninjau. At Bukit Lawang we climbed through the mud clinging to roots, and after three hours of seeing nothing an orangutan came down onto a branch a few metres away. Some guides lure the animals with food: say no explicitly when you book. You fly into Medan for the north and Padang for Bukittinggi and the Mentawai; then a car with driver or a bus, on mountain roads much slower than they look. At least a week for the north.",
      tratte: [
        { da: 'Medan', a: 'Bukit Lawang', km: 89, minuti: 88, nelMioViaggio: '3-4 hours' },
        { da: 'Bukit Lawang', a: 'Berastagi', km: 98, minuti: 110, nelMioViaggio: '5-8 hours with stops' },
        { da: 'Parapat', a: 'Tuktuk (Samosir)', km: 9, minuti: 45, mezzo: 'passenger ferry (straight line)', nelMioViaggio: 'under an hour' },
        { da: 'Padang', a: 'Bukittinggi', km: 101, minuti: 77 },
      ],
      luoghi: [
        { nome: 'Kualanamu International Airport (KNO)', indirizzo: 'Jl. Bandar Udara Kualanamu, Beringin, Deli Serdang', gps: [3.6313, 98.87475], nota: 'Medan\'s airport. Withdraw cash here: in Bukit Lawang ATMs are few.', fonti: ['osm'] },
        { nome: 'Gunung Leuser National Park', indirizzo: 'Entrance from Bukit Lawang, Langkat, North Sumatra', gps: [3.54803, 98.12717], nota: 'UNESCO World Heritage Site. Only with a certified guide, as a day trip or with one or two nights in the jungle. The park permit is usually included in the price: ask for it in writing.', fonti: ['osm'] },
        { nome: 'Parapat harbour', indirizzo: 'Parapat, Girsang Sipangan Bolon, Simalungun', gps: [2.66176, 98.93918], nota: 'Passenger ferry to Tuktuk, frequent sailings during the day.', fonti: ['osm'] },
        { nome: 'Gunung Sinabung', indirizzo: 'Karo, North Sumatra', nota: 'The authorities forbid movement within 5 km of the crater: alerts on magma.esdm.go.id.', fonti: ['vs-id', 'magma'] },
      ],
      mangiare: [{ nome: 'Sumatran coffee', cosa: 'In the warungs along the mountain roads', stato: 'usato', fonti: [] }],
      dormire: 'Bukit Lawang, Berastagi and Samosir, simple guesthouses and homestays.',
      nota: 'When to go: June-September, the driest season for trekking; with the rains the trails turn to mud. In the dry season smoke from the fires can disrupt flights. Cash for the villages.',
      costiNoti: ['Guided half-day trek at Bukit Lawang: €25-40 (from the trip)'],
    },
    {
      numero: 6,
      titolo: 'The Mentawai',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        "A few days in the Siberut jungle with a Mentawai family, accompanied by Mentawai guides, then the beaches and the surf of Sipora. I went with Mentawai Tribe, and the places are incredible. It is not for everyone: mud everywhere, insects, no electricity, you sleep on a mat. And there is an ethical side to face honestly: you are a guest in someone's home, not at a show. From Padang the Mentawai Fast ferry goes to Siberut and to Tuapejat, on Sipora; on Siberut you get around by motorised canoe and on foot. A week: three or four days in the jungle, the rest on Sipora.",
      tratte: [
        { da: 'Padang', a: 'Muara Siberut', km: 145, minuti: 240, mezzo: 'Mentawai Fast (straight line)', nelMioViaggio: 'a few hours' },
      ],
      luoghi: [
        { nome: 'Muara Siberut', indirizzo: 'Siberut Selatan, Kepulauan Mentawai', gps: [-1.5968, 99.2138], nota: 'Where the ferry arrives and you set off for the jungle. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Tuapejat and Sipora', indirizzo: 'Sipora Utara, Kepulauan Mentawai', gps: [-2.0308, 99.5867], nota: 'Beaches and surf. Surfers pay a local surf tax. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'In the uma of a Mentawai family on Siberut, then a guesthouse or surf camp on Sipora.',
      nota: 'When to go: May-September; from November to January it rains a lot. Ferry times and prices change often and must be reconfirmed the day before, and in rough seas the boats do not sail: you need days of margin. Strong repellent, mud shoes, cash for the whole stay and a visit to a travel medicine clinic before you leave.',
      costiNoti: ['Mentawai Fast: about 300,000-400,000 IDR per person, plus the surcharge for boards (site\'s page, 2026)'],
    },
    {
      numero: 7,
      titolo: 'Komodo and Flores',
      paginaSito: '/destinazioni/indonesia/komodo',
      racconto:
        "The dragons on Rinca and Komodo island, Padar at dawn, Pink Beach and snorkelling between Kanawa, Kelor and Manta Point. On Flores, the Trans-Flores highway, the villages of Bena and Wae Rebo, sunrise over the three lakes of Kelimutu. The dragons hardly ever move: what impresses you is their size, and the ranger holding nothing but a forked stick. Rinca is wilder and less crowded than Komodo, and you have to ask for it specifically. Flores is the part of Indonesia that has been left behind, and that is what makes it the most interesting for me. Wae Rebo is the most powerful thing on the island: three hours' climb through the forest, then seven conical houses in a clearing among the mountains. Three or four days for Komodo, a week if you add Flores.",
      tratte: [
        { da: 'Denpasar', a: 'Labuan Bajo (LBJ)', km: 520, minuti: 75, mezzo: 'flight (straight line)' },
        { da: 'Labuan Bajo', a: 'Padar', km: 40, minuti: 150, mezzo: 'boat (straight line)' },
        { da: 'Labuan Bajo', a: 'Ruteng', km: 126, minuti: 90, nelMioViaggio: 'on the Trans-Flores two hundred kilometres can take a whole day' },
      ],
      luoghi: [
        { nome: 'Komodo Island', indirizzo: 'Komodo National Park', web: 'komodonationalpark.org', gps: [-8.58919, 119.46241], biglietto: 'Foreigners 250,000 IDR per person since 30 Oct 2024, with trekking and snorkelling; the park has asked to raise it to 350,000 IDR, with no date', nota: 'Since 1 Apr 2026 a maximum of 1,000 visitors a day: the operator books for you.', fonti: ['osm', 'komodo', 'komodo-tariffa', 'komodo-quota'] },
        { nome: 'Pulau Padar', indirizzo: 'Komodo National Park', gps: [-8.6627, 119.55574], nota: 'For sunrise the boat leaves Labuan Bajo before 5, or you sleep on board.', fonti: ['osm', 'komodo'] },
        { nome: 'Rinca Island', indirizzo: 'Komodo National Park', gps: [-8.70696, 119.68671], fonti: ['osm'] },
        { nome: 'Kampung Adat Bena', indirizzo: 'Tiworiwu, Jerebuu, Ngada', gps: [-8.87716, 120.98608], biglietto: 'Offering recorded at the entrance', fonti: ['osm'] },
        { nome: 'Kelimutu National Park', indirizzo: 'Koanara, Kelimutu, Ende', gps: [-8.76551, 121.79834], nota: 'After the earthquake of 15 Aug 2026 it reopened on 25 Aug with limited routes; the Tiwu Atapolo viewpoint remains closed. Ask at your guesthouse whether sunrise visits have resumed.', fonti: ['osm', 'kelimutu-2026'] },
        { nome: 'Wae Rebo', indirizzo: 'Satar Lenda, Manggarai', gps: [-8.76932, 120.28398], nota: 'You sleep in the village, after the climb on foot from the village of Denge. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Kampung Ujung night market', cosa: 'Catch of the day on the grill', indirizzo: 'Labuan Bajo seafront', stato: 'usato', fonti: [] }],
      dormire: 'On board for multi-day tours; on Flores, Bajawa, Moni and the village of Wae Rebo.',
      nota: 'When to go: April-December for Komodo, May-October for Flores. Licensed operators and life jackets on board. For eastern Flores fly into Ende or Maumere. The Farnesina reports harassment of women travelling alone in Labuan Bajo and Flores.',
    },
    {
      numero: 8,
      titolo: 'Sulawesi',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "In the south Tana Toraja, with the tongkonan villages, the rock tombs and the funerals, and Makassar with Fort Rotterdam. In the north Manado, the Tangkoko reserve with the tarsiers, the Tomohon plateau and the walls of Bunaken. Tana Toraja is the most different thing I have seen in Indonesia: a funeral lasts days, gathers hundreds of people and includes the sacrifice of buffaloes in front of everyone. Bunaken is the other side: coral walls dropping sheer, where you turn onto your back and there is no bottom below. To organise the island I recommend Wale Adventure, based in Tomohon: private tours in the north and to Toraja. For transparency: I built their website. A week for Toraja and the north.",
      tratte: [
        { da: 'Makassar', a: 'Rantepao', km: 300, minuti: 221, mezzo: 'night bus (by road)', nelMioViaggio: '8-10 hours' },
        { da: 'Makassar (UPG)', a: 'Manado (MDC)', km: 947, minuti: 120, mezzo: 'flight (straight line)' },
        { da: 'Manado airport', a: 'Tomohon', km: 36, minuti: 33, nelMioViaggio: '1-1.5 hours' },
        { da: 'Manado pier', a: 'Bunaken', km: 15, minuti: 45, mezzo: 'boat (straight line)', nelMioViaggio: 'under an hour' },
      ],
      luoghi: [
        { nome: 'Ke\'te Kesu', indirizzo: 'Kesu, Toraja Utara', gps: [-2.99664, 119.91026], nota: 'Small entrance fee.', fonti: ['osm'] },
        { nome: 'Fort Rotterdam and La Galigo Museum', indirizzo: 'Jl. Ujung Pandang, Makassar', gps: [-5.13389, 119.40552], fonti: ['osm'] },
        { nome: 'Tangkoko Nature Reserve', indirizzo: 'Batuputih, Ranowulu, Bitung', gps: [1.51667, 125.18333], biglietto: 'About 100,000 IDR a day for foreigners, compulsory guide extra (site\'s page, not confirmed)', nota: 'The tarsiers are seen at sunset, with the guide. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Bunaken National Marine Park', indirizzo: 'Bunaken Island, Manado', gps: [1.61432, 124.77546], nota: 'Daily ticket for foreigners, often included in tours (amount to be checked).', fonti: [] },
      ],
      mangiare: [
        { nome: 'Pa\'piong', cosa: 'Meat cooked in bamboo, to be ordered hours in advance', indirizzo: 'Rantepao', stato: 'usato', fonti: [] },
        { nome: 'Coto makassar', cosa: 'Beef soup, for breakfast', indirizzo: 'Makassar', stato: 'usato', fonti: [] },
      ],
      dormire: 'Rantepao for Toraja; Tomohon and Manado for the north.',
      nota: 'When to go: May-October; the big funerals are often concentrated in summer. Go to funerals with a local guide and a small gift for the family. The Farnesina considers South Sulawesi an area at risk from terrorist groups: check the country page before you go.',
      costiNoti: ['Day trip to Tangkoko or Bunaken with Wale Adventure: €62 per person, minimum 2 people (price list on their website)', 'Night bus Makassar-Rantepao: 200,000-350,000 IDR (from the trip)'],
    },
    {
      numero: 9,
      titolo: 'Raja Ampat',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Snorkelling and diving between Kri, Arborek, Cape Kri and the Fam Islands, the Piaynemo viewpoint, the homestay villages. Further south Misool, on a liveaboard. It is the most beautiful place I have seen underwater, and also the hardest to reach. If you want to stay on Arborek, you will find the homestays on the stayrajaampat.com portal, for example Worisun and Adefiro. Staying in homestays rather than resorts is the right choice, because that model keeps the park's protection going. We were there in August: the sea was stunning all the same, ten days without rain, but the wind made itself felt, and in summer you see fewer large pelagics. A week at the very least: with less you spend more time travelling than in the water.",
      tratte: [
        { da: 'Manado (MDC)', a: 'Sorong (SOQ)', km: 758, minuti: 90, mezzo: 'flight (straight line)' },
        { da: 'Sorong', a: 'Waisai', km: 70, minuti: 120, mezzo: 'fast ferry (straight line)', nelMioViaggio: 'about 2 hours' },
        { da: 'Waisai', a: 'Kri', km: 21, minuti: 45, mezzo: 'homestay boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Waisai port', indirizzo: 'Waisai, Waigeo, Raja Ampat', nota: 'Check of the district entry fee with your passport. Ferry to Sorong with one departure in the early afternoon and, not every day, one in the morning.', fonti: ['raja-ampat-tassa-2', 'wikivoyage-sorong'] },
        { nome: 'Kri and Cape Kri', indirizzo: 'Dampier Strait, Raja Ampat', gps: [-0.56083, 130.6779], nota: 'Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Arborek', indirizzo: 'Meos Mansar, Raja Ampat', gps: [-0.56506, 130.51758], nota: 'Schools of fish under the jetty. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Piaynemo', indirizzo: 'Fam Islands, Raja Ampat', gps: [-0.56417, 130.2706], nota: 'About three hundred steps up to the viewpoint. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Homestay cooking', cosa: 'Usually full board: fish, rice and vegetables', stato: 'usato', fonti: [] }],
      dormire: 'Homestays on Kri, Arborek or the Fam Islands, to be booked in advance; liveaboards for Misool and Wayag.',
      nota: "When to go: October-April, with a calmer sea, mantas and large pelagics; from May to September the south-east winds make the transfers longer. You fly into Sorong from Jakarta, Makassar and Manado, or from Bali with the direct Garuda flight from 25 Oct 2026 to March 2027. There are no ATMs on the islands: withdraw in Sorong. WIT time zone, UTC+9. The Farnesina advises against travel to the Papua region without distinguishing between the provinces: read the country page and check your insurance.",
      costiNoti: [
        'District entry fee: 1,000,000 IDR per person for foreigners, children under 12 exempt',
        'Marine park fee: separate, on kkprajaampat.id (amount to be checked); total estimated by TTG Asia at about 1,700,000 IDR',
      ],
    },
    {
      numero: 10,
      titolo: 'Indonesian Borneo',
      paginaSito: '/viaggi/indonesia-isola-per-isola',
      racconto:
        "Kalimantan is the Indonesian part of Borneo. The best-known place is Tanjung Puting National Park, in Central Kalimantan: you go up the river on a klotok, the wooden boat where you eat and sleep, to Camp Leakey, the research centre opened in 1971 where rescued and orphaned orangutans have been studied and released back into the forest. You fly into Pangkalan Bun, with connections from Jakarta or Surabaya, then a few minutes by road to the port of Kumai, where the klotoks leave from. Tours are organised with local operators, usually three days and two nights with meals and a guide. Three or four days on the river, a week with the journey. If you want Borneo with more facilities, look at the Malaysian side, with Sepilok and the Kinabatangan river.",
      tratte: [
        { da: 'Jakarta (CGK)', a: 'Pangkalan Bun (PKN)', km: 674, minuti: 90, mezzo: 'flight (straight line)' },
        { da: 'Pangkalan Bun airport', a: 'Kumai port', km: 14, minuti: 12 },
        { da: 'Kumai', a: 'Camp Leakey', km: 25, minuti: 300, mezzo: 'klotok on the river (straight line)', nelMioViaggio: 'the trip upriver is done slowly, over several days' },
      ],
      luoghi: [
        { nome: 'Tanjung Puting National Park', indirizzo: 'Kotawaringin Barat, Central Kalimantan', nota: 'You go to the orangutan feeding points at the times set by the rangers. Ask the operator whether the park permit is included.', fonti: ['tanjung-puting'] },
        { nome: 'Kumai port', indirizzo: 'Kumai, Kotawaringin Barat', nota: 'Departure point of the klotoks.', fonti: [] },
      ],
      mangiare: [{ nome: 'Klotok cooking', cosa: 'Meals prepared on board, usually included in the tour', stato: 'non-provato', fonti: [] }],
      dormire: 'On board the klotok.',
      nota: 'When to go: broadly the driest season, from May to September; it rains a lot outside the season too. Repellent and long sleeves for the evenings on the river. WIB time zone, UTC+7.',
    },
  ],
  mappa: {
    percorso: ['Sumatra', 'Java', 'Bromo', 'Bali', 'Lombok', 'Labuan Bajo', 'Kelimutu'],
    ritorno: ['Tana Toraja', 'Manado', 'Raja Ampat'],
    legenda: 'This is not a route: the zones are interchangeable. The solid line joins the western arc from Sumatra to Flores, the dashed line the eastern one from Sulawesi to Raja Ampat. The Mentawai, Nusa Penida and Borneo are outside the lines. The codes Z1-Z10 are the zones of the pages.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): in Indonesia it almost always takes longer, and the column of noted times says so. Flights, trains and boats are in a straight line, with the times from the trip.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  pass: {
    nome: 'Fees and bookings',
    titolo: 'What to pay and book, island by island',
    occhiello: 'Before choosing the islands',
    regola:
      "To enter you need the e-VOA (500,000 IDR, 30 days, renewable once) and the All Indonesia declaration, to be filled in within the three days before each entry, on the official websites only. Then each zone has its own fees: Bali charges 150,000 IDR to every foreign tourist, Komodo 250,000 IDR, Rinjani 250,000 IDR a day, Raja Ampat 1,000,000 IDR of district fee plus the marine park fee. Nusa Penida and the Mentawai (only for surfers) have local taxes to be paid on the spot. Some things must be booked early: the climb onto Borobudur, Bromo and Ijen (online only), Rinjani, the Komodo tour, which has a daily visitor quota.",
    scenari: [
      { situazione: 'A trip of more than 30 days', scelta: 'e-VOA plus an online extension at least 7 days before it expires, or a longer visa applied for before you leave' },
      { situazione: 'You pass through Bali, even just in transit to other islands', scelta: 'Bali tax on lovebali.baliprov.go.id: it applies to every foreign tourist, even arriving from other islands' },
      { situazione: 'You want to climb Borobudur', scelta: '«Temple Structure» ticket on the official InJourney website: the time slots sell out early' },
      { situazione: 'Bromo and Ijen', scelta: 'Tickets online only on the park websites, non-refundable: check for closures before buying' },
      { situazione: 'Rinjani', scelta: 'A licensed operator who registers you on the official eRinjani app; avoid January-March and check the park\'s status' },
      { situazione: 'Raja Ampat', scelta: 'District fee and park fee online before you leave, receipts to be kept until the end of the trip' },
    ],
    esito: 'Every day you overstay your visa costs a 1,000,000 IDR fine, with the risk of deportation. And be wary of websites that charge for the All Indonesia declaration: it is free.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'injourney', 'tnbts', 'ijen', 'rinjani-tariffa', 'rinjani-2026', 'komodo', 'komodo-quota', 'raja-ampat-tassa', 'kkp-raja-ampat'],
  },
  primaDiPartire: [
    { titolo: 'Documents and entry', righe: [...sezione('Documents and entry'), bsr.primaDiPartire[0].righe.find((r) => r.voce === 'Papua')!] },
    {
      titolo: 'The island calendar',
      righe: [
        { voce: 'Bali and the Nusa islands', valore: 'April-October. Nyepi in March; rains from November to March.' },
        { voce: 'Lombok and the Gili', valore: 'Dry season, April-October. Rinjani closes in the first months of the year (in 2026 from 1 Jan to 31 Mar).', fonti: ['rinjani-chiusura'] },
        { voce: 'Java', valore: 'May-September, with the clearest skies for sunrise at Bromo.' },
        { voce: 'Sumatra', valore: 'June-September; with the rains, muddy trails.' },
        { voce: 'Mentawai', valore: 'May-September; from November to January it rains a lot.' },
        { voce: 'Komodo', valore: 'April-December; rougher sea in the rainy months.' },
        { voce: 'Flores', valore: 'May-October; muddy roads and trails with the rains.' },
        { voce: 'Sulawesi', valore: 'May-October; long roads to Toraja in every season.' },
        { voce: 'Raja Ampat', valore: 'October-April; from May to September more wind, but fewer people.' },
        { voce: 'Indonesian Borneo', valore: 'Broadly May-September, the driest season; it rains a lot outside the season too.' },
        { voce: 'In practice', valore: 'Between July and August Bali, the Nusa islands, Komodo, Sulawesi, Sumatra and the Mentawai all work. In October you can combine Sulawesi or Komodo with Raja Ampat. Between December and March, if you want the sea, the safest choice is Raja Ampat.' },
      ],
    },
    {
      titolo: 'How to combine them',
      righe: [
        { voce: 'How many islands', valore: 'With two weeks, two islands is the most you can do without rushing. With three or four weeks you can add one or two.' },
        { voce: 'The air hubs', valore: 'From Bali you fly to Labuan Bajo and Lombok, and to Manado and Sorong direct or with a stop depending on the season; from Makassar to Toraja, Manado and Sorong; from Jakarta to Yogyakarta, Medan and Padang.' },
        { voce: 'Ready-made itineraries', valore: 'Java, Bali and the Gili (two weeks, May-September) · Bali, Nusa and Komodo (two weeks, April-October) · Bali, Sulawesi and Raja Ampat (twelve days) · Sumatra and the Mentawai (two weeks, May-September) · Indonesia in 35 days, from Sumatra to Sulawesi. They are all on the site.' },
        { voce: 'What works less well', valore: 'Raja Ampat with the western islands in the depths of winter, when it rains on Bali and Java. Toraja and Raja Ampat together in a few days, because the road to Toraja eats up two days. Rinjani between January and March, when it is closed.' },
      ],
    },
    {
      titolo: 'Climate, time zone, phone, money',
      righe: [
        { voce: 'Time zone', valore: 'Three time zones. WIB (UTC+7) for Sumatra, the Mentawai, Java and western and central Borneo; WITA (UTC+8) for Bali, Lombok, Komodo, Flores and Sulawesi; WIT (UTC+9) for Raja Ampat and Papua. Compared with Italian standard time (late October to late March) +6, +7 and +8 hours; when Italy is on summer time, one hour less. Indonesia does not change its clocks.', fonti: ['vs-id'] },
        ...sezione('Climate, time zone, phone, money').filter((r) => !['When to go', 'Time zone', 'Cards and cash'].includes(r.voce)),
        { voce: 'Cards and cash', valore: 'Cards accepted on Bali, in the cities of Java and in resorts. Elsewhere you need cash, and ATMs are rare: on Flores, the Mentawai and the Raja Ampat islands do not count on them.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        ...sezione('Getting around'),
        { voce: 'From Jakarta airport', valore: 'The airport train goes to BNI City and Manggarai in 45-55 minutes, about 70,000 IDR (from the trip), with tickets from the machines or on the Access by KAI app. Blue Bird taxis from the official rank, with meter and tolls.', fonti: ['kai'] },
      ],
    },
    { titolo: 'Health', righe: sezione('Health') },
    {
      titolo: 'Safety',
      righe: [
        ...sezione('Safety along the route'),
        bsr.primaDiPartire.find((s) => s.titolo === 'Safety along the route')!.righe.find((r) => r.voce === 'Papua and Raja Ampat')!,
      ],
    },
    { titolo: 'Etiquette', righe: sezione('Etiquette') },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: [...id.emergenze.ospedali, ...bsr.emergenze.ospedali.filter((o) => !o.nome.startsWith('BIMC'))],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        ...id.contatti[0].voci,
        bsr.contatti[0].voci.find((v) => v.nome === 'Raja Ampat marine areas authority')!,
      ],
    },
    id.contatti[1],
    {
      gruppo: 'Operators mentioned in the trip',
      nota: 'For Sulawesi I recommend Wale Adventure: «they are kind and good at what they do». For transparency: I built their website. To the Mentawai I went with Mentawai Tribe.',
      voci: [
        id.contatti[2].voci[0],
        { nome: 'Mentawai Tribe', cosa: 'Stays in the Siberut jungle with Mentawai guides', stato: 'usato', avviso: 'No public contact in the trip.', fonti: [] },
        { nome: 'Mentawai Fast', cosa: 'Fast ferry from Padang to Siberut and Tuapejat', web: 'mentawaifast.com', stato: 'non-provato', fonti: [] },
        { nome: 'Stay Raja Ampat', cosa: 'Portal of the local homestays in Raja Ampat', web: 'stayrajaampat.com', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Visa and arrival declaration', costo: '500,000 IDR', nota: 'All Indonesia is free' },
      { voce: 'Bali tax', costo: '150,000 IDR per person' },
      { voce: 'Komodo National Park', costo: '250,000 IDR per person', nota: 'possible increase to 350,000 IDR' },
      { voce: 'Rinjani', costo: '250,000 IDR a day', nota: 'plus guide, porters and camp: €150-250 on the trip' },
      { voce: 'Bromo and Ijen', costo: '255,000 + 150,000 IDR' },
      { voce: 'Raja Ampat', costo: '1,000,000 IDR', nota: 'district fee; marine park fee on top' },
      { voce: 'Ubud Monkey Forest', costo: '130,000 IDR' },
      { voce: 'Domestic flights', nota: 'the biggest item: more islands, more flights' },
      { voce: 'Accommodation', nota: 'cheap on Sumatra, Flores and the Mentawai, mid-range on Bali, Lombok and Sulawesi, more expensive in Raja Ampat' },
      { voce: 'Meals', nota: 'a few euros a dish in warungs' },
    ],
    nota: 'Park fees change often, and almost always upwards: check them on the official websites before you leave. Prices marked «from the trip» are not confirmed by official sources.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    ...id.valigia.filter((v) => v.gruppo !== 'Documents'),
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity and two blank pages', 'e-VOA receipt and All Indonesia declaration', 'Bali tax voucher', 'Receipts for the Raja Ampat fees, if you go', 'International driving permit valid for motorbikes', 'Policy covering medical expenses, evacuation and diving', 'Copy of your passport to keep on you at all times', 'Recent medical certificate for Ijen'] },
  ],
  lingua: id.lingua,
  frasario: id.frasario,
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'The full guide on the site', path: '/viaggi/indonesia-isola-per-isola' },
    { titolo: 'Indonesia, country page', path: '/destinazioni/indonesia' },
    { titolo: 'Java, Bali and the Gili in 14 days', path: '/viaggi/giava-bali-gili' },
    { titolo: 'Bali, Nusa and Komodo in 14 days', path: '/viaggi/bali-nusa-komodo' },
    { titolo: 'Bali, Sulawesi and Raja Ampat', path: '/viaggi/bali-sulawesi-raja-ampat' },
    { titolo: 'Sumatra and the Mentawai', path: '/viaggi/sumatra-mentawai' },
    { titolo: 'Indonesia in 35 days', path: '/viaggi/indonesia-itinerario' },
  ],
  nonVerificato: [
    'Nusa Penida and Lembongan local tax for 2026: Klungkung changed the regulation in July 2026, the amount in force for foreigners was not found',
    'Mentawai surf tax: amount not found on official sources',
    'Amount of the Raja Ampat marine park fee: kkprajaampat.id shows it only during the order',
    'Status of Rinjani in December 2026: eRinjani bookings suspended since 1 September, no news of reopening; the early-2027 closure has not yet been announced',
    'Entry to Tangkoko, Bunaken, Gunung Leuser and Tanjung Puting: no official 2026 fee found',
    'Foreigners\' fees for Borobudur and Prambanan: the InJourney website shows them only at the purchase stage',
    'Times and prices of Mentawai Fast, of the boats to Nusa Penida, Lombok and the Gili and of the Sorong-Waisai ferry',
    'Coordinates of Tanjung Puting and Kumai port: approximate, because the geocoding services were not responding on the day of the check. The others come from the Indonesia guide and the site\'s pages',
    'Contacts for Mentawai Tribe: the trip gives none',
  ],
  consultate: 'Consulted on 2 Dec 2026. Local taxes, park closures and domestic flight routes change often: before paying, always check the official source.',
  fonti: [
    ...id.fonti,
    ...bsr.fonti.filter((f) => fontiRajaAmpat.includes(f.id)),
    { id: 'tanjung-puting', titolo: 'Wikipedia, Tanjung Puting National Park', url: 'https://en.wikipedia.org/wiki/Tanjung_Puting_National_Park' },
  ],
}
