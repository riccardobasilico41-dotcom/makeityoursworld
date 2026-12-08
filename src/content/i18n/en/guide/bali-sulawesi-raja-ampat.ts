import type { Guida, RigaTabella } from '@/content/guide/types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * English translation of src/content/guide/bali-sulawesi-raja-ampat.ts.
 *
 * PDF guide «Bali, Sulawesi and Raja Ampat in 12 days». The story comes from
 * src/content/viaggi/85-bali-sulawesi-raja-ampat.md and the data in src/content/viaggi-dati/bali-sulawesi-raja-ampat.ts.
 * First person only for what the «Note on this draft» attributes to Rick: Villa Jacques, Pande Wirta,
 * the Kecak, Wale Adventure (Tomohon and Tangkoko), Paparisa, Tanjung Mefiyai and Reno, Raja Ampat in August 2026
 * with the wind and no rain, the advice on homestays.
 *
 * The country sections (documents, health, emergencies, embassy, phrasebook, exchange rate) come from the English
 * Indonesia guide (indonesia-itinerario.ts, checked on 2 December 2026), imported and not modified: the lookups
 * below use its English section titles and row labels.
 *
 * Check of 2 December 2026:
 * - Raja Ampat: district entry fee 1,000,000 IDR (Perda Raja Ampat 34/2025, TTG Asia 20 Jan 2026),
 *   marine park fee on top, bought online on kkprajaampat.id (amount not shown without an order).
 * - Garuda flight Denpasar-Sorong: reinstated from 25 Oct 2026 to March 2027 (ANTARA via BCA Sekuritas, 8 Oct 2026).
 * - Papua: Viaggiare Sicuri (16 Oct 2026) and gov.uk, regional risks. Manado hospital: Ministry of Health profile.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Flights and boats: straight line.
 * The geocoders (Nominatim, Photon, Overpass) were not responding on the day of the check: the coordinates are the
 * ones already used on the site and in the Indonesia guide; those of Sorong, Waisai, Manado and the airports are
 * approximate and listed in `nonVerificato`.
 */

const riga = (sezione: string, voce: string): RigaTabella => {
  const r = id.primaDiPartire.find((s) => s.titolo === sezione)?.righe.find((x) => x.voce === voce)
  if (!r) throw new Error(`Row missing in the Indonesia guide: ${sezione} / ${voce}`)
  return r
}

const fontiUsate = ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'monkeyforest', 'wale', 'ukgov-med', 'bimc', 'prese-id', 'osm', 'osrm']

export const guidaBaliSulawesiRajaAmpat: Guida = {
  slug: 'bali-sulawesi-raja-ampat',
  tripSlug: 'bali-sulawesi-raja-ampat',
  paese: 'Indonesia',
  titolo: 'Bali, Sulawesi and Raja Ampat',
  sottotitolo: 'From the rice terraces of Ubud to the tarsiers of Tangkoko, from the walls of Bunaken to the reefs of Kri and the Fam Islands. Twelve days, three islands, three domestic flights.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "Raja Ampat is the most beautiful place I have seen underwater, and also the hardest to reach. This route puts it after Bali and northern Sulawesi: from Manado there is a direct flight to Sorong, and from Sorong you head back towards Bali. That way three very distant islands fit into twelve days without doubling back. I was there in August 2026: wind yes, rain no.",
    "Twelve days for three islands is not much, and each island would deserve at least a week. That is why at the end, among the things to know before you go, there are also the two versions with a single island besides Bali: Raja Ampat only from October to April, Sulawesi only from May to October.",
    "Here you will find the legs with distances and times, the places with addresses and coordinates, the documents to fill in before entering, the Raja Ampat fees and permits, the Farnesina's (Italian Foreign Ministry's) warnings on Papua, hospitals, embassy and contacts. I checked everything again on 2 December 2026. Where a price cannot be found on an official source I say so, and tell you where to check it.",
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site\'s page',
    'Raja Ampat: the district entry fee (1,000,000 IDR) and the marine park fee, where to pay them and what to keep',
    'e-VOA, All Indonesia and the Bali tax: what to fill in, when and where',
    'The Garuda flight Sorong-Denpasar: in which months it runs and what to do when it does not',
    'What the Farnesina and the British government say about Papua, and why it matters for your insurance',
    'Italian Embassy, honorary consulate in Bali, hospitals in Bali and Manado, emergency numbers',
    'Basic Indonesian phrasebook',
  ],
  tappe: [
    { nome: 'Denpasar (airport)', gps: [-8.7482, 115.1672], giorno: 'Day 1 · Day 12', etichetta: 'sotto' },
    { nome: 'Ubud', gps: [-8.5069, 115.2625], giorno: 'Days 1-2', etichetta: 'sopra' },
    { nome: 'Sidemen', gps: [-8.48443, 115.43867], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Manado · Bunaken', gps: [1.61432, 124.77546], giorno: 'Day 4 · Day 6', etichetta: 'sinistra' },
    { nome: 'Tomohon', gps: [1.27078, 124.82648], giorno: 'Days 4-5', etichetta: 'sotto' },
    { nome: 'Tangkoko', gps: [1.51667, 125.18333], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Sorong', gps: [-0.8762, 131.2558], giorno: 'Day 7 · Day 11', etichetta: 'destra' },
    { nome: 'Waisai', gps: [-0.425, 130.814], giorno: 'Day 7 · Day 11', etichetta: 'sopra' },
    { nome: 'Kri · Arborek', gps: [-0.56083, 130.6779], giorno: 'Days 7-8', etichetta: 'sotto' },
    { nome: 'Fam Islands · Piaynemo', gps: [-0.66054, 130.29064], giorno: 'Days 9-10', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Bali and the road to Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "You land in Denpasar and head to Ubud, inland. It pays to have the Bali tourist tax already paid online: keep the receipt on your phone, because they may ask for it on arrival. Outside arrivals you need a transfer already booked with the hotel, a trusted driver or an app like Grab, rather than haggling with whoever approaches you at the exit. On paper the road is short, but the traffic of the south makes it much longer, especially in the late afternoon. The first day is for getting over the jet lag: Ubud is explored on foot between the Royal Palace, the market and the little streets with the family temples, and the evening, when the heat drops, is the best time to go out. In Ubud I stayed at Villa Jacques, and it was beautiful.",
      tratte: [{ da: 'Denpasar Airport (DPS)', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: '1-1.5 hours, more with traffic' }],
      luoghi: [
        { nome: 'I Gusti Ngurah Rai International Airport (DPS)', indirizzo: 'Tuban, Kuta, Badung, Bali', nota: 'No trains. Taxis from the official arrivals desk at fixed fares by zone, or Grab and Gojek from the pick-up area shown in the app. Never the drivers who approach you just outside customs. Change money only inside banks.', fonti: [] },
        { nome: 'Puri Saren Agung (Ubud Palace)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Tickets for the evening Balinese dance on sale in the centre on the day.', fonti: ['osm'] },
        { nome: 'Pasar Ubud (market)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50781, 115.26346], fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Daily 9-18, last entry at 17', biglietto: 'Adults 130,000 IDR, children 100,000 IDR', nota: 'Optional, a ten-minute walk from the centre. There is rabies on Bali: no contact with the monkeys.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
      ],
      mangiare: [],
      dormire: 'Ubud, Villa Jacques (where I stayed).',
      nota: "If you want an Italian-speaking guide, you can write to Pande Wirta, to be contacted before you leave to arrange the days by car on days 2 and 3. Cash: withdraw at the airport or in Ubud, preferably at the ATMs inside banks.",
      costiNoti: [
        'Bali tourist tax: 150,000 IDR per person, to be paid on lovebali.baliprov.go.id',
        'Official taxi airport-Ubud: about 300,000-500,000 IDR; Grab or Gojek about 200,000-300,000 IDR (from the trip)',
      ],
    },
    {
      numero: 2,
      titolo: 'Ubud, the rice terraces and Sidemen',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "The Tegalalang rice terraces, about twenty minutes north of Ubud, are best seen at dawn: the light is soft, it is cooler and the paths between the terraces are almost empty. From ten o'clock the groups arrive, with the swings and the queues for photos. Along the paths the farmers ask for small offerings at their booths: this is normal, and you need small notes. Then on to Sidemen, at the foot of Gunung Agung, where the terraces are less touristy and the coaches hardly ever get there. You walk among the rice fields with a village guide, have lunch in a warung overlooking the valley and get back to Ubud in the afternoon, before the traffic jams up.",
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 10, minuti: 11 },
        { da: 'Ubud', a: 'Sidemen', km: 32, minuti: 33, nelMioViaggio: '1-1.5 hours' },
      ],
      luoghi: [
        { nome: 'Tegalalang rice terraces', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'About 25,000 IDR, plus small offerings along the paths (from the trip)', fonti: ['osm'] },
        { nome: 'Sidemen Valley', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], nota: 'Walks among the rice fields with a village guide; workshops of songket, the cloth woven with gold thread, with no obligation to buy.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warung overlooking the Sidemen valley', cosa: 'Lunch with a view of the terraces and Agung', indirizzo: 'Sidemen', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud, Villa Jacques.',
      nota: "In temples you need a sarong and covered shoulders: they are often lent at the entrance. Gunung Agung is active and can close the airport at short notice: the alert level is on magma.esdm.go.id.",
      costiNoti: ['Driver by the day: agree price and times beforehand; the Ubud-Sidemen leg alone roughly 350,000 IDR (from the Indonesia guide, from the trip)'],
    },
    {
      numero: 3,
      titolo: 'Uluwatu and the Kecak dance at sunset',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "You head south towards Uluwatu, all cliffs and beaches at the bottom of steps cut into the rock. You leave Ubud in the late morning, after checking out, and spend the afternoon at Padang Padang or Bingin, reached on foot down steep steps. The tide changes the beach a lot: at high water the sand shrinks to a strip. At sunset, in the temple on the cliff, there is the Kecak dance: dozens of men sitting in a circle make all the music with their voices. Of Bali, it stayed with me more than any rice terrace. The temple monkeys steal glasses, hats and phones: everything in a closed backpack. You sleep in the south, near the airport, for the morning flight.",
      tratte: [
        { da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 52, nelMioViaggio: '1.5-2 hours' },
        { da: 'Uluwatu', a: 'Padang Padang Beach', km: 4, minuti: 6 },
        { da: 'Uluwatu', a: 'Jimbaran', km: 14, minuti: 21, nelMioViaggio: 'slow when leaving the show' },
      ],
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], biglietto: 'Temple about 50,000 IDR, Kecak about 150,000 IDR, separate tickets (from the trip)', nota: 'Show around 18: you get the best seats by arriving well in advance.', fonti: ['osm'] },
        { nome: 'Padang Padang Beach', indirizzo: 'Pecatu, Kuta Selatan', nota: 'Narrow stairway between the rocks. The Farnesina warns of strong currents on the Indian Ocean beaches: swim only where there are lifeguards.', fonti: ['vs-id'] },
        { nome: 'Bingin Beach', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Clifftop warung', cosa: 'Warung perched above the surf beaches', indirizzo: 'Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Jimbaran or the Bukit, near the airport (name not noted down).',
      nota: 'Leaving the Kecak the traffic is slow: keep your driver waiting, or book a car with Grab beforehand.',
    },
    {
      numero: 4,
      titolo: 'Flight to Manado and up to Tomohon',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "Morning flight from Denpasar to Manado, in northern Sulawesi, direct when the route is running or with a stop in Makassar. You arrive with enough daylight left to drive up to Tomohon, on the plateau between the Lokon and Mahawu volcanoes, cooler than the coast. Northern Sulawesi has a different language, a different main religion and a different cuisine from Bali, and you notice it already at the airport. To organise northern Sulawesi I recommend Wale Adventure: ask for Alvaro. I did Tomohon and Tangkoko with them: they are kind and good at what they do, they are based in Tomohon, run private tours and have a vanilla farm you can visit. For transparency: I built their website. In the afternoon, weather permitting, Lake Linow.",
      tratte: [
        { da: 'Denpasar (DPS)', a: 'Manado (MDC)', km: 1575, minuti: 150, mezzo: 'flight (straight line)', nelMioViaggio: 'direct about 2.5 hours; via Makassar 4-5 hours' },
        { da: 'Manado airport', a: 'Tomohon', km: 36, minuti: 33, nelMioViaggio: '1-1.5 hours' },
        { da: 'Tomohon', a: 'Lake Linow', km: 8, minuti: 9 },
      ],
      luoghi: [
        { nome: 'Sam Ratulangi Airport (MDC)', indirizzo: 'Mapanget, Manado, North Sulawesi', nota: 'Grab works; central Manado is about half an hour away. Transfer to Tomohon to be arranged with the operator.', fonti: [] },
        { nome: 'Lake Linow', indirizzo: 'Lahendong, Tomohon Selatan', gps: [1.27078, 124.82648], nota: 'Volcanic lake with fumaroles on the shores: the water changes colour with the sulphur and the light. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Mahawu volcano', indirizzo: 'Tomohon', gps: [1.358, 124.858], nota: 'By car almost to the top, then a short climb to the crater rim. Best early in the morning. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Rica-rica', cosa: 'The dish of northern Sulawesi, with plenty of chilli: say «tidak pedas» if you want it not spicy', indirizzo: 'Tomohon and Manado', stato: 'non-provato', fonti: [] }],
      dormire: 'Tomohon (name not noted down). You need a sweatshirt in the evening.',
      nota: 'Before booking the flight check whether the direct Denpasar-Manado is running on your dates: domestic routes change often. Lokon, above Tomohon, is an active volcano: alert level on magma.esdm.go.id.',
      costiNoti: ['Tomohon tour with Wale Adventure: €42 per person, minimum 2 people (price list on their website)'],
    },
    {
      numero: 5,
      titolo: 'Tangkoko, the forest of the tarsiers',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "A day in the Tangkoko reserve, near Bitung, on the north-eastern tip of Sulawesi: a lowland forest below Mount Tangkoko. You walk with a local guide looking for tarsiers, tiny primates with huge eyes, and crested black macaques. Timing matters: early morning is the time for the macaques and the birds, such as hornbills; the tarsiers are seen at sunset, when they come out of the hollow trees where they sleep. Wale Adventure offers the outing as a day trip or with a night in Batuputih, the village at the entrance, which lets you do both outings without driving in the dark. Tarsiers must not be lit with a torch or a flash.",
      tratte: [
        { da: 'Tomohon', a: 'Tangkoko (Batuputih)', km: 67, minuti: 58, nelMioViaggio: '2-2.5 hours' },
        { da: 'Tangkoko', a: 'Manado', km: 56, minuti: 51 },
      ],
      luoghi: [
        { nome: 'Tangkoko Nature Reserve', indirizzo: 'Batuputih, Ranowulu, Bitung, North Sulawesi', gps: [1.51667, 125.18333], biglietto: 'About 100,000 IDR a day for foreigners, more at weekends; local guide compulsory and paid separately (site\'s page, not confirmed)', nota: 'Outings of 2-3 hours. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Batuputih, near the reserve, or Manado (name not noted down).',
      nota: 'Closed shoes, long trousers and repellent: in the forest there is no shortage of mosquitoes and tiny mites.',
      costiNoti: ['Day trip to Tangkoko with Wale Adventure: €62 per person, minimum 2 people (price list on their website)'],
    },
    {
      numero: 6,
      titolo: 'Bunaken and the walls dropping into the blue',
      paginaSito: '/esperienze/indonesia/diving-bunaken-national-park',
      racconto:
        "By boat from the Manado pier to Bunaken marine park. The crossing is short and you leave in the morning, when the sea is usually calmer. The coral walls drop sheer into the blue: you turn onto your back and there is no bottom below. Turtles, schools of fish and soft corals are a few metres from the surface, so it works for snorkelling too. For diving, compare operators by looking at safety, small groups and the condition of the equipment more than at the price. Snorkellers should ask to be taken to the more sheltered walls, because in the middle of the channel the current can be strong. Lunch on the island or on the boat, back in Manado in the afternoon.",
      tratte: [{ da: 'Manado pier', a: 'Bunaken', km: 15, minuti: 45, mezzo: 'boat (straight line)', nelMioViaggio: '30-60 minutes' }],
      luoghi: [
        { nome: 'Bunaken National Marine Park', indirizzo: 'Bunaken Island, Manado', gps: [1.61432, 124.77546], biglietto: 'About 150,000 IDR per person for foreigners, often included in tours (2026)', nota: 'Coordinates already used on the site for the Bunaken experience.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Manado, near the airport (name not noted down).',
      nota: "The next day you fly: divers must respect the safety interval between the last dive and take-off. The Farnesina points out that hyperbaric chambers are only on Java and Bali, and asks you to avoid boat trips near Philippine waters. Reef-safe sunscreen and a UV shirt.",
      costiNoti: ['Day trip to Bunaken with Wale Adventure: €62 per person, minimum 2 people, dives extra (price list on their website)'],
    },
    {
      numero: 7,
      titolo: 'Flight to Sorong, ferry to Waisai and Kri',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Morning flight from Manado to Sorong: barely an hour and a half, but flying east you lose an hour to the time difference. From the airport to Sorong port is just a few minutes by taxi. You arrive with a margin, buy tickets for the 14:00 ferry and make your last withdrawal, because there are no ATMs on the islands. The ferry takes about two hours to Waisai, on Waigeo island, where the entry fee is checked and the homestay boat takes you to Kri. On Kri we stayed at Paparisa Homestay, the right mix of comfort and local stay: prices are above the average of the other homestays, but dolphins and dugongs often swim in front of the beach. You arrive in the late afternoon, in time for a first swim off the jetty.",
      tratte: [
        { da: 'Manado (MDC)', a: 'Sorong (SOQ)', km: 758, minuti: 90, mezzo: 'flight (straight line)', nelMioViaggio: 'about 1.5 hours, with Lion Air or TransNusa' },
        { da: 'Sorong airport', a: 'Sorong port', km: 7, minuti: 9, nelMioViaggio: '10-15 minutes, agree the taxi fare beforehand' },
        { da: 'Sorong', a: 'Waisai', km: 70, minuti: 120, mezzo: 'fast ferry (straight line)', nelMioViaggio: 'about 2 hours, departure at 14:00' },
        { da: 'Waisai', a: 'Kri', km: 21, minuti: 45, mezzo: 'homestay boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Domine Eduard Osok Airport (SOQ)', indirizzo: 'Sorong, Papua Barat Daya', nota: 'Direct flights from Manado, Makassar and Jakarta; from Bali with the direct Garuda flight in the months when it runs.', fonti: [] },
        { nome: 'Ferry port for Waisai', indirizzo: 'Sorong, Papua Barat Daya', nota: 'Fast ferries in economy or VIP (air conditioning and toilet). The 14:00 departure usually runs every day, the morning one not always. Tickets at the port: ask about times and prices on the spot.', fonti: ['wikivoyage-sorong'] },
        { nome: 'Waisai port', indirizzo: 'Waisai, Waigeo, Raja Ampat', nota: 'Here you show the district entry fee with your passport; if you have not paid online you can pay at the counter. Office of the marine protected areas authority in Jl. Yos Sudarso, Mon-Fri 8-16.', fonti: ['raja-ampat-tassa', 'kkp-raja-ampat'] },
        { nome: 'Kri and Cape Kri', indirizzo: 'Dampier Strait, Raja Ampat', gps: [-0.56083, 130.6779], nota: 'Many reefs can be reached from the jetty. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Homestay cooking', cosa: 'In homestays you eat what the family cooks, three times a day: fish, rice and vegetables. Buy snacks and water in Sorong or Waisai', stato: 'usato', fonti: [] }],
      dormire: 'Kri, Paparisa Homestay (where we stayed).',
      nota: "Stay in homestays rather than resorts: that model keeps the park's protection going and gets the money to the families. Sorong and Raja Ampat are in the WIT time zone, UTC+9: one hour ahead of Bali and Manado.",
      costiNoti: [
        'Raja Ampat district entry fee: 1,000,000 IDR per person for foreigners, once per visit; children under 12 exempt',
        'Marine park fee: separate, to be bought on kkprajaampat.id (amount to be checked)',
        'Sorong-Waisai ferry: ticket at the port, price to be checked on the spot',
      ],
    },
    {
      numero: 8,
      titolo: 'Kri and the Arborek reef',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "A day of snorkelling. The reefs around Kri are among the richest in species in the world, and many can be reached from the jetty or with short boat trips. The best time is the morning, with the sun high and the sea often flatter; the middle hours are spent in the shade. By boat you also go to Arborek, an island with a village and several homestays, known for the schools of fish under the jetty. If you want to stay there, you will find them on the local homestay portal, stayrajaampat.com: for example Worisun and Adefiro, with bungalows over the water. Divers go out with Soul Scuba Divers, on Kri island. The currents are strong: you get into the water when the guide says so. Never touch the corals, never rest your fins on the bottom.",
      tratte: [{ da: 'Kri', a: 'Arborek', km: 18, minuti: 40, mezzo: 'boat (straight line)' }],
      luoghi: [
        { nome: 'Arborek', indirizzo: 'Meos Mansar, Raja Ampat', gps: [-0.56506, 130.51758], nota: 'In the village always ask permission before photographing people. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Yenbuba jetty', indirizzo: 'Mansuar Island, Raja Ampat', gps: [-0.57107, 130.65374], nota: 'More snorkelling near Kri. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Homestay cooking', cosa: 'Full board at Paparisa', stato: 'usato', fonti: [] }],
      dormire: 'Kri, Paparisa Homestay.',
      nota: 'Boat trips are arranged with the homestay the day before, with a per-boat price to be split. In high season book your dives in advance. Cash in rupiah for everything.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'The Fam Islands: Piaynemo, Rufas and the Fam Wall',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Transfer by boat to the Fam Islands, further north-west: limestone islets covered in forest, turquoise lagoons and very few places to stay. The crossing from Kri takes a few hours and longer with the wind, so you leave in the morning with phones and documents in a dry bag. We stayed at Tanjung Mefiyai Homestay: very simple facilities, but in a beautiful spot. Reno is super kind and helpful, and he looked after us during the trips and transfers. In the afternoon you climb Piaynemo, about three hundred steps with resting platforms, a quarter of an hour at an easy pace. The next day you go out by boat with Reno between Rufas, a bay of shallow, clear water, and the Fam Wall, a wall of soft corals and sea fans dropping towards the blue. The order of the stops depends on the tide. In August the wind made us skip an outing to a more exposed area: keep the day flexible.",
      tratte: [
        { da: 'Kri', a: 'Fam Islands', km: 44, minuti: 120, mezzo: 'homestay boat (straight line)', nelMioViaggio: 'a few hours, more with the wind' },
        { da: 'Fam Islands', a: 'Piaynemo', km: 11, minuti: 20, mezzo: 'boat (straight line)' },
      ],
      luoghi: [
        { nome: 'Piaynemo', indirizzo: 'Fam Islands, Raja Ampat', gps: [-0.56417, 130.2706], biglietto: 'Covered by the Raja Ampat permits; the village may ask for a small contribution per boat', nota: 'At sunset the platform is crowded. Shoes with soles for the wet steps. Coordinates from the site\'s page.', fonti: [] },
        { nome: 'Telaga Bintang', indirizzo: 'Fam Islands, Raja Ampat', gps: [-0.56887, 130.27073], nota: 'Star-shaped lagoon seen from a small viewpoint, almost always combined with Piaynemo.', fonti: [] },
        { nome: 'Rufas and the Fam Wall', indirizzo: 'Fam Islands, Raja Ampat', gps: [-0.66054, 130.29064], nota: 'Snorkelling with the homestay boat, at the right tide times. Coordinates from the site\'s page.', fonti: [] },
      ],
      mangiare: [{ nome: 'Homestay cooking', cosa: 'Meals included at Tanjung Mefiyai', stato: 'usato', fonti: [] }],
      dormire: 'Fam Islands, Tanjung Mefiyai Homestay (where we stayed), two nights.',
      nota: "In the Fam homestays there is often power only in the evening and there are no ATMs. Bring your own mask and fins: the ones lent are not always in good condition. Water and a hat on the boat. On the evening of day 10, agree with the homestay on the time of the boat to Waisai.",
      costiNoti: ['Boat Kri-Fam and the day-10 outing: price to be agreed beforehand with the homestay, in cash'],
    },
    {
      numero: 11,
      titolo: 'Back to Sorong and flight to Bali',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Boat at dawn from the Fam Islands to Waisai, when the sea is often calmer, then the ferry to Sorong and the flight to Denpasar: direct with Garuda in the months when the route runs, otherwise with a stop in Makassar or Jakarta. It is a whole day of travelling, and with the wind the boat can take longer. In Waisai the morning ferry does not run every day: ask about the time on the spot before buying the flight. If you can, keep a night in Sorong and fly the next day: that way a delayed boat does not cost you the intercontinental flight. Flying west you get back the hour of time difference.",
      tratte: [
        { da: 'Fam Islands', a: 'Waisai', km: 64, minuti: 150, mezzo: 'homestay boat (straight line)' },
        { da: 'Waisai', a: 'Sorong', km: 70, minuti: 120, mezzo: 'fast ferry (straight line)', nelMioViaggio: 'about 2 hours' },
        { da: 'Sorong (SOQ)', a: 'Denpasar (DPS)', km: 1987, minuti: 180, mezzo: 'direct Garuda flight (straight line), when running' },
      ],
      luoghi: [
        { nome: 'Garuda flight Sorong-Denpasar', nota: 'Suspended from April 2026, reinstated from 25 Oct 2026 until March 2027. Outside these months you go via Makassar (UPG) or Jakarta (CGK).', fonti: ['garuda-soq'] },
      ],
      mangiare: [],
      dormire: 'Bali, near the airport, or Sorong (name not noted down).',
      nota: 'Keep the receipts for the fee and the park until you leave Waisai: they may be checked at several points.',
    },
    {
      numero: 12,
      titolo: 'Departure',
      paginaSito: '/viaggi/bali-sulawesi-raja-ampat',
      racconto:
        "Last day in Bali or Jakarta, depending on the intercontinental flight. With Indonesian domestic flights it is better not to have tight connections on the day you fly home. If you leave in the evening, leave your luggage at the hotel and spend the morning in Jimbaran or Sanur, without going too far because of the traffic. It is the time to sort out the last things: rupiah to spend, permit receipts, boarding passes downloaded to your phone. For international flights from Denpasar be at the airport at least three hours before: at peak times the queues at check-in and security are long.",
      tratte: [{ da: 'Jimbaran', a: 'Denpasar airport', km: 10, minuti: 15 }],
      luoghi: [{ nome: 'Jimbaran Beach', indirizzo: 'Jimbaran, Kuta Selatan, Badung', nota: 'The handiest beach before the flight.', fonti: [] }],
      mangiare: [],
      dormire: 'No overnight stay. Hotel with luggage storage or day use near the airport.',
    },
  ],
  mappa: {
    percorso: ['Denpasar', 'Ubud', 'Uluwatu', 'Manado', 'Tomohon', 'Tangkoko', 'Manado', 'Sorong', 'Waisai', 'Kri', 'Fam Islands'],
    ritorno: ['Fam Islands', 'Waisai', 'Sorong', 'Denpasar'],
    legenda: 'Solid line: the outward route, from Bali to northern Sulawesi and Raja Ampat. Dashed line: the return from Raja Ampat to Bali, direct only in the months of the Garuda flight. Between the islands you travel by plane, ferry or boat.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): on Bali, in the south, it almost always takes longer, and the column of noted times says so. Flights, ferries and boats are in a straight line, with the times from the trip; with the wind the Raja Ampat boats take longer.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  pass: {
    nome: 'Fees and permits',
    titolo: 'Raja Ampat: what you pay and where',
    occhiello: 'Before boarding the ferry',
    regola:
      "In Raja Ampat you pay two different things. The first is the district entry fee: since 2026 it costs 1,000,000 IDR per person for foreigners (previously 300,000), once per visit, and it is free under 12. You pay it online on the district's registration system and show it with your passport at Waisai port; there is a counter at the port, but it is plan B. The second is the marine park fee, managed by the marine protected areas authority: you buy it on the kkprajaampat.id website, which however shows the amount only during the order. According to TTG Asia, counting the provincial and national fees too, a foreigner reaches about 1,700,000 IDR. Dive resorts and liveaboards often include them: ask in writing.",
    scenari: [
      { situazione: 'You travel independently with homestays, as in this guide', scelta: 'Pay the district fee and the park fee online before you leave, and keep the receipts on your phone and on paper' },
      { situazione: 'You are going to a dive resort or on a liveaboard', scelta: 'Ask in writing which fees are included and what the total per person is on your dates' },
      { situazione: 'You are travelling with children under 12', scelta: 'They are exempt from the district fee; for the park fee ask the authority' },
      { situazione: 'You have not paid online', scelta: 'At the counter at Waisai port, in cash: withdraw beforehand in Sorong' },
      { situazione: 'Doubts about the amount or a refund', scelta: 'Raja Ampat marine areas authority: environmentalfee.r4@gmail.com, WhatsApp +62 821 3405 9338, Mon-Fri 8-16' },
    ],
    esito: 'Be wary of anyone selling permits in the street or on the ferry: they are paid only online on the official systems or at the counters in Waisai, and the receipt must be kept until the end of the trip.',
    fonti: ['raja-ampat-tassa', 'raja-ampat-tassa-2', 'kkp-raja-ampat'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        riga('Documents and entry', 'Passport'),
        { voce: 'Visa', valore: 'e-VOA, the visa on arrival for tourism: 500,000 IDR, 30 days. Apply on evisa.imigrasi.go.id at least a week ahead, or on arrival at the authorised airports. You need a return or onward ticket. Twelve days fit easily within the 30.', fonti: ['vs-id', 'evisa'] },
        riga('Documents and entry', 'All Indonesia'),
        riga('Documents and entry', 'Bali tax'),
        { voce: 'Raja Ampat', valore: 'District entry fee 1,000,000 IDR per person for foreigners, plus the marine park fee. Details on the «Fees and permits» page.', fonti: ['raja-ampat-tassa', 'kkp-raja-ampat'] },
        { voce: 'Papua', valore: 'The Farnesina writes that special authorisations are needed to visit some regions, such as Papua. For Raja Ampat in practice the fee and the park fee are enough, but ask the homestay or the operator for confirmation before you leave.', fonti: ['vs-id'] },
        riga('Documents and entry', 'ID on you'),
      ],
    },
    {
      titolo: 'Climate, time zone, phone, money',
      righe: [
        { voce: 'When to go', valore: 'Bali is dry from April to October, Sulawesi from May to October. In Raja Ampat the best window is October-April, with a calmer sea, mantas and large pelagics; from May to September the south-east winds blow, transfers take longer and outings to exposed areas may be cancelled. The month that suits all three is October. Summer works all the same, if you accept the wind: I went in August.' },
        { voce: 'Time zone', valore: 'Bali and Sulawesi are on WITA (UTC+8), Raja Ampat on WIT (UTC+9). Compared with Italian standard time (late October to late March) +7 and +8 hours, when Italy is on summer time +6 and +7. Indonesia does not change its clocks. Flying to Sorong you lose an hour.', fonti: ['vs-id'] },
        riga('Climate, time zone, phone, money', 'Nyepi'),
        riga('Climate, time zone, phone, money', 'Power'),
        riga('Climate, time zone, phone, money', 'Currency'),
        { voce: 'Cash', valore: 'Cards accepted on Bali and in Manado hotels. In Raja Ampat there are no ATMs on the islands: withdraw in Sorong or Waisai everything you need for homestays, boats and permits paid on the spot, with a margin.', fonti: ['vs-id'] },
        { voce: 'SIM', valore: 'You register it with your passport. Telkomsel has the best coverage on remote islands. In Raja Ampat there is signal in Waisai and on some of the islands, often weak or absent at the homestays (from the trip).' },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Domestic flights', valore: 'Denpasar-Manado direct when the route is running, otherwise via Makassar. Manado-Sorong direct, about 1.5 hours. Sorong-Denpasar direct with Garuda from 25 Oct 2026 to March 2027, suspended from April 2026; in the other months via Makassar or Jakarta. No tight connections: routes change often.', fonti: ['garuda-soq'] },
        { voce: 'Sorong-Waisai ferry', valore: 'About 2 hours. The 14:00 sailing usually runs every day, the morning one not always. Ticket at the port, in economy or VIP. In Waisai you are picked up by the homestay boat.', fonti: ['wikivoyage-sorong'] },
        { voce: 'Boats in Raja Ampat', valore: 'Only homestay boats, private boats or liveaboards, with a per-boat price agreed beforehand. With the wind you leave at dawn.' },
        riga('Getting around', 'Taxis and apps'),
        riga('Getting around', 'Boats'),
        riga('Getting around', 'From Bali airport'),
      ],
    },
    {
      titolo: 'Health',
      righe: [
        riga('Health', 'Vaccines'),
        { voce: 'Malaria', valore: 'Endemic areas on Sulawesi and in the eastern provinces, Papua included: visit a travel medicine clinic and consider prophylaxis for Raja Ampat.', fonti: ['vs-id'] },
        riga('Health', 'Dengue'),
        riga('Health', 'Rabies'),
        riga('Health', 'Water'),
        { voce: 'Diving', valore: 'Hyperbaric chambers only on Java and Bali: an accident at Bunaken or Raja Ampat means a long transfer. Your policy must cover diving, and the safety interval between the last dive and the flight must be respected.', fonti: ['vs-id'] },
        { voce: 'Papua', valore: 'The British government writes that there are few hospitals in the region and that for urgent care you are evacuated, probably to Darwin, in Australia.', fonti: ['ukgov-regioni'] },
        { voce: 'Insurance', valore: 'Essential, with medical expenses, repatriation, evacuation and diving. Check that it covers Papua: many policies exclude the areas the Farnesina advises against.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Safety along the route',
      righe: [
        riga('Safety along the route', 'General'),
        riga('Safety along the route', 'Bali and Lombok'),
        riga('Safety along the route', 'Methanol'),
        { voce: 'Sulawesi', valore: 'The Farnesina reports the risk of terrorist groups on Sulawesi and asks you to avoid boat trips near Philippine waters. The Ruang volcano, in the north, has an exclusion zone of 7 km from the crater.', fonti: ['vs-id'] },
        { voce: 'Papua and Raja Ampat', valore: 'The Farnesina, under «Papua (formerly Irian Jaya)», reports armed separatist groups and violence increasing since 2018 and advises against travel to the area, without distinguishing between the provinces. The British government places the armed clashes mainly in Highland Papua and Central Papua, far from Raja Ampat, which is in Papua Barat Daya. Read the updated country page before you leave and check that your insurance covers you.', fonti: ['vs-id', 'ukgov-regioni'] },
        { voce: 'At sea', valore: 'The currents of Raja Ampat and the Bunaken channel are strong: some spots are only done at the right times, with the guide.' },
        riga('Safety along the route', 'Drugs and vapes'),
        riga('Safety along the route', 'Register'),
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        riga('Etiquette', 'Temples'),
        riga('Etiquette', 'Hands'),
        { voce: 'Villages', valore: 'In Arborek and the other Raja Ampat villages, ask before photographing people. In homestays you eat what the family cooks.' },
        { voce: 'Reef', valore: 'Never touch the corals or rest your fins on the bottom. Reef-safe sunscreen. Buying or exporting corals and protected animals is forbidden.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'The versions with a single island',
      righe: [
        { voce: 'Bali + Raja Ampat (October-April)', valore: 'Three days on Bali, then a Denpasar-Sorong flight and eight days between Kri, Arborek and the Fam Islands, with more time for diving and for the slow transfers. Mantas and large pelagics come mainly in the winter months. For Misool, in the south, you need a liveaboard or an extra week.' },
        { voce: 'Bali + Sulawesi (May-October)', valore: 'Three days on Bali, a flight to Makassar and the road to Tana Toraja: 8-10 hours by car or bus, overnight too; flights to Toraja are few and can be cancelled. Three days among tongkonan villages, rock tombs and, if it happens, a funeral, with a local guide and a gift for the family. Then a Makassar-Manado flight for Tangkoko and Bunaken, and back to Bali. Funeral season is mainly July-August. Toraja can also be organised with Wale Adventure.' },
        { voce: 'Toraja with Raja Ampat', valore: 'You go via Makassar, which has flights to Sorong. But the road to Toraja eats up two days: in twelve days there is little left for the rest. The Farnesina considers South Sulawesi an area at risk from terrorist groups.', fonti: ['vs-id'] },
      ],
    },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: [
      ...id.emergenze.ospedali.filter((o) => o.nome.startsWith('BIMC')),
      { nome: 'RSUP Prof. Dr. R. D. Kandou', cosa: 'Manado, the main public referral hospital of northern Sulawesi', indirizzo: 'Jl. Raya Tanawangko No. 56, Malalayang, Manado', telefono: '+62 431 838203', web: 'rsupkandou.com', stato: 'ufficiale', avviso: 'Number from the Ministry of Health profile; other sources give 0431 834203. No direct emergency department number found.', fonti: ['kandou'] },
      { nome: 'RSUD Sele Be Solu', cosa: 'Sorong, public hospital (class C)', indirizzo: 'Jl. Selebesolu II No. 1, Km 12, Klawalu, Kota Sorong', telefono: '+62 951 335955', stato: 'ufficiale', avviso: 'Basic facility: for serious cases you are evacuated.', fonti: ['sorong-rs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        ...id.contatti[0].voci.filter((v) => ['e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'MAGMA Indonesia', 'Sacred Monkey Forest Sanctuary'].includes(v.nome)),
        { nome: 'Raja Ampat marine areas authority', cosa: 'Marine park fee, online purchase and refunds; WhatsApp +62 821 3405 9338, environmentalfee.r4@gmail.com', indirizzo: 'Jl. Yos Sudarso, Waisai, Raja Ampat (Mon-Fri 8-16)', web: 'kkprajaampat.id', stato: 'ufficiale', fonti: ['kkp-raja-ampat'] },
        { nome: 'Garuda Indonesia', cosa: 'Schedules of the direct Sorong-Denpasar flight', web: 'garuda-indonesia.com', stato: 'ufficiale', fonti: ['garuda-soq'] },
      ],
    },
    {
      gruppo: 'Operators and accommodation mentioned in the trip',
      nota: 'For Sulawesi I recommend Wale Adventure: «they are kind and good at what they do». For transparency: I built their website. I chose the Raja Ampat homestays myself; for Pande Wirta, Paparisa, Tanjung Mefiyai and Soul Scuba Divers the trip gives no public contacts.',
      voci: [
        id.contatti.flatMap((g) => g.voci).find((v) => v.nome === 'Wale Adventure')!,
        { nome: 'Villa Jacques', cosa: 'Where I stayed in Ubud', indirizzo: 'Ubud, Bali', stato: 'usato', fonti: [] },
        { nome: 'Pande Wirta', cosa: 'Italian-speaking guide on Bali, to be contacted before you leave', stato: 'usato', avviso: 'No public contact in the trip.', fonti: [] },
        { nome: 'Paparisa Homestay', cosa: 'Kri: where we stayed; dolphins and dugongs in front of the beach', indirizzo: 'Kri, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Tanjung Mefiyai Homestay', cosa: 'Fam Islands: where we stayed; trips and transfers with Reno', indirizzo: 'Fam Islands, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Soul Scuba Divers', cosa: 'Dive centre on Kri island', indirizzo: 'Kri, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Stay Raja Ampat', cosa: 'Portal of the local homestays (Worisun and Adefiro on Arborek, among others)', web: 'stayrajaampat.com', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [{ nome: 'Grab and Gojek', cosa: 'Apps for cars with a driver, on Bali and in Manado', stato: 'usato', fonti: [] }],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Bali and back' },
      { voce: 'Domestic flights', nota: 'Denpasar-Manado, Manado-Sorong, Sorong-Denpasar: check prices when you book' },
      { voce: 'Visa and Bali tax', costo: '500,000 IDR + 150,000 IDR', nota: 'Viaggiare Sicuri and Love Bali' },
      { voce: 'Raja Ampat entry fee', costo: '1,000,000 IDR per person', nota: 'children under 12 exempt; marine park fee on top' },
      { voce: 'Total fees to enter Raja Ampat', costo: 'about 1,700,000 IDR', nota: 'TTG Asia estimate including the provincial and national fees' },
      { voce: 'Tours in northern Sulawesi with Wale Adventure', costo: 'Tangkoko or Bunaken €62, Tomohon €42 per person', nota: 'minimum 2 people, price list on their website; dives extra' },
      { voce: 'Driver on Bali', costo: 'roughly 350,000 IDR per short leg', nota: 'rough figure, from the Indonesia guide' },
      { voce: 'Uluwatu and Kecak', costo: 'about 50,000 + 150,000 IDR', nota: 'from the trip' },
      { voce: 'Sorong-Waisai ferry', nota: 'at the port, economy or VIP: price to be checked' },
      { voce: 'Homestays in Raja Ampat', nota: 'usually full board; boats and trips extra, in cash' },
    ],
    nota: '«Rough» prices are the ones from the trip or from the site\'s page: check them before paying. In Raja Ampat almost everything is paid in cash: do your sums before leaving Sorong.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity', 'e-VOA receipt and All Indonesia declaration', 'Bali tax voucher', 'Receipts for the Raja Ampat fee and the park fee', 'Policy covering medical expenses, evacuation and diving', 'Diving certification and logbook, if you dive', 'Copy of your passport to keep on you at all times'] },
    { gruppo: 'Sea', voci: ['Your own mask and fins', 'Reef-safe sunscreen', 'UV shirt', 'Dry bag for phone and documents', 'Water shoes for the wet steps at Piaynemo', 'Hat and water bottle for the hours on the boat'] },
    { gruppo: 'Forest and mountains', voci: ['Closed shoes and long trousers for Tangkoko', 'Sweatshirt for the evenings in Tomohon', 'Head torch (in the homestays the power comes and goes)'] },
    { gruppo: 'Health', voci: ['Repellent', 'Spare supply of personal medicines', 'Anti-diarrhoea tablets and rehydration salts', 'Antimalarial prophylaxis, if decided with your doctor'] },
    { gruppo: 'Temples', voci: ['Sarong or light long trousers', 'Small notes for the offerings'] },
  ],
  lingua: id.lingua,
  frasario: id.frasario,
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/bali-sulawesi-raja-ampat' },
    { titolo: 'Raja Ampat, the page', path: '/destinazioni/indonesia/raja-ampat' },
    { titolo: 'Sulawesi, the page', path: '/destinazioni/indonesia/sulawesi' },
    { titolo: 'Bali, the page', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Diving at Bunaken', path: '/esperienze/indonesia/diving-bunaken-national-park' },
    { titolo: 'Liveaboard in Raja Ampat', path: '/esperienze/indonesia/diving-liveaboard-raja-ampat' },
    { titolo: 'Indonesia island by island', path: '/viaggi/indonesia-isola-per-isola' },
  ],
  nonVerificato: [
    'Amount of the Raja Ampat marine park fee for foreigners: kkprajaampat.id shows it only during the order; the total of about 1,700,000 IDR with the district fee is a TTG Asia estimate',
    'How long the district entry fee and the park fee are valid: the sources say «per visit» without giving the number of days',
    'Whether Raja Ampat needs a special authorisation on top of the fees: the Farnesina speaks generically of permits for Papua',
    'Times and prices of the Sorong-Waisai ferry: the sources do not agree; the morning sailing is not daily',
    'Direct Denpasar-Manado: running only in some periods, no official schedule found',
    'Entry to Tangkoko (about 100,000 IDR) and Bunaken (about 150,000 IDR): figures from the site\'s pages, no official 2026 fee found',
    'Prices of Uluwatu temple, the Kecak and Tegalalang: only from the trip',
    'Direct number of the Manado emergency department: not found',
    'Coordinates of Sorong, Waisai and Denpasar airport on the map: approximate, because the geocoding services were not responding on the day of the check. The coordinates of Raja Ampat and northern Sulawesi are those from the site\'s pages',
    'Contacts for Villa Jacques, Pande Wirta, Paparisa, Tanjung Mefiyai and Soul Scuba Divers: the trip gives none',
  ],
  consultate: 'Consulted on 2 Dec 2026. Raja Ampat fees, domestic flight routes and ferry times change often: before paying, always check the official source.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'raja-ampat-tassa', titolo: 'TTG Asia, Raja Ampat raises tourism fees (20 Jan 2026)', url: 'https://www.ttgasia.com/2026/01/20/raja-ampat-raises-tourism-fees-to-support-conservation-and-communities/' },
    { id: 'raja-ampat-tassa-2', titolo: 'Raja Ampat Biodiversity, entry fee and marine park permit (updated 17 Sep 2026)', url: 'https://rajaampatbiodiversity.com/marine-park-permit/' },
    { id: 'kkp-raja-ampat', titolo: 'Raja Ampat marine protected areas authority, park fee', url: 'https://kkprajaampat.id/en/layanan/marine-park-fee/' },
    { id: 'garuda-soq', titolo: 'ANTARA via BCA Sekuritas, Garuda reinstates Denpasar-Sorong until March 2027 (8 Oct 2026)', url: 'https://bcasekuritas.co.id/en/latest-news/news/garuda-indonesia-aktifkan-rute-denpasar-sorong-hingga-maret-2027' },
    { id: 'wikivoyage-sorong', titolo: 'Wikivoyage, Sorong (ferries to Waisai)', url: 'https://en.wikivoyage.org/wiki/Sorong' },
    { id: 'ukgov-regioni', titolo: 'GOV.UK, Indonesia: regional risks', url: 'https://www.gov.uk/foreign-travel-advice/indonesia/regional-risks' },
    { id: 'kandou', titolo: 'Indonesian Ministry of Health, RSUP Prof. Dr. R. D. Kandou', url: 'https://keslan.kemkes.go.id/uptkami/detail/13' },
    { id: 'sorong-rs', titolo: 'Indonesian Ministry of Health, RSUD Sele Be Solu profile', url: 'https://keslan.kemkes.go.id/rumahsakit/profile/VGlSSjdZc1h5Y0RvS24vTFBmSGtGZz09' },
  ],
}
