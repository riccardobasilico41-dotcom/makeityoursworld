import type { Guida } from '@/content/guide/types'
import { indonesiaComune as id } from './indonesia-comune'

/**
 * English translation of src/content/guide/sumatra-mentawai.ts.
 *
 * PDF guide «Sumatra and the Mentawai». The story comes from src/content/viaggi/82-sumatra-mentawai.md
 * and src/content/viaggi-dati/sumatra-mentawai.ts. What is confirmed of Rick's trip is the stay
 * in the Siberut jungle with Mentawai Tribe (and his opinion of the places, conditions and beaches):
 * the first person stays only there. The trip was in August 2025 (Rick's answer, December 2026). The rest of the itinerary comes from the research of 4 Nov 2026
 * (docs/indonesia/ricerca-mentawai.md) and is written impersonally.
 *
 * The country parts (entry, health, emergency numbers, embassy, phrasebook) come from the
 * Indonesia guide (Viaggiare Sicuri, page updated 16 Oct 2026, rechecked on 2 Dec 2026), through its
 * English translation in indonesia-comune.ts, without the rows that only concern Bali, Flores and Sulawesi.
 *
 * Check of 2 December 2026:
 * - Official Mentawai Fast timetable in force since 11 April 2026 (image on the operator's website).
 * - Mentawai Tribe packages, rules and contacts on their website.
 * - Exchange rate: ECB, 2 Dec 2026 (1 € = 19,988.12 IDR).
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic (optimistic on these roads).
 * Ferries: straight-line distance, official timetables. Coordinates: OpenStreetMap (Overpass);
 * Lembah Anai and Maninjau from the Indonesian Wikipedia (Nominatim was not responding on the day of the check);
 * Muara Siberut, Tuapejat, HTs and the jungle area from the site's pages.
 */

const docIngresso = id.primaDiPartire.find((s) => s.titolo === 'Documents and entry')!
const prese = id.primaDiPartire
  .find((s) => s.titolo === 'Climate, time zone, phone, money')!
  .righe.find((r) => r.voce === 'Power')!
const sicurezzaId = id.primaDiPartire.find((s) => s.titolo === 'Safety along the route')!.righe
const salutaId = id.primaDiPartire.find((s) => s.titolo === 'Health')!.righe
const galateoId = id.primaDiPartire.find((s) => s.titolo === 'Etiquette')!.righe

export const guidaSumatraMentawai: Guida = {
  slug: 'sumatra-mentawai',
  tripSlug: 'sumatra-mentawai',
  paese: 'Indonesia',
  titolo: 'Sumatra and the Mentawai',
  sottotitolo:
    'The Bukittinggi highlands, a few days in an uma in the Siberut jungle, then the beaches and waves of Sipora. Fourteen days, with the ferry setting the calendar.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I went to the Mentawai in August 2025 with Mentawai Tribe, an operator from Padang that works with Mentawai guides from Siberut. We lived for a few days in the jungle with a family, in their home. These places are incredible, but not for everyone: mud everywhere, insects, no electricity, you sleep on a mat.',
    'This itinerary puts the jungle between two quieter parts: the Minangkabau highlands around Bukittinggi at the start, the sea of Sipora at the end. The parts on Sumatra and Sipora do not come from my trip but from research done in November 2026: they are written impersonally, and the prices should be taken as rough figures.',
    'The tricky point is the ferry. On 2 December 2026 I rechecked the official Mentawai Fast timetable, in force since 11 April 2026: the direct run to Siberut is only on Thursdays, and the one from Tuapejat to Padang on Wednesdays, Fridays and Sundays. That is why the trip leaves for Siberut on a Thursday, day 6, and comes back from Tuapejat the following Wednesday, day 12: you land in Padang on a Saturday and fly out on the Friday of the following week.',
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site\'s page',
    'The official 2026 Mentawai Fast timetable and how to fit the outward trip to Siberut and the return from Tuapejat together',
    'The ethical side of staying in an uma: the history of the repression of traditions and practical rules for guests',
    'Surf tax, reef and seasons: what is known and what to ask on the spot',
    'e-VOA and All Indonesia, malaria, Marapi volcano, earthquakes and tsunamis on the west coast',
    'Italian Embassy in Jakarta, emergency numbers, contacts for Mentawai Tribe and Mentawai Fast',
    'Indonesian phrasebook with phrases for the port and the jungle',
  ],
  tappe: [
    { nome: 'Bukittinggi', gps: [-0.3052, 100.36955], giorno: 'Days 1-4', etichetta: 'sopra' },
    { nome: 'Harau Valley', gps: [-0.1007, 100.67081], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Lake Maninjau', gps: [-0.26303, 100.24265], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Padang', gps: [-0.96542, 100.35232], giorno: 'Day 5 · Days 12-14', etichetta: 'destra' },
    { nome: 'Muara Siberut', gps: [-1.5968, 99.2138], giorno: 'Day 6 · Day 9', etichetta: 'destra' },
    { nome: 'Siberut jungle', gps: [-1.36667, 98.93333], giorno: 'Days 6-9', etichetta: 'sinistra' },
    { nome: 'Sipora · Tuapejat', gps: [-2.0308, 99.5867], giorno: 'Days 9-12', etichetta: 'sinistra' },
    { nome: 'Katiet · HTs', gps: [-2.37567, 99.85954], giorno: 'Day 11', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Padang and the road to Bukittinggi',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'You land at Minangkabau International (PDG), north of Padang, and head straight for Bukittinggi, on the Minangkabau highlands. The city is better seen at the end of the trip, on the way back from the islands. The main road climbs through the Lembah Anai gorge, with the waterfall right by the road, and passes through Padang Panjang. Bukittinggi sits at around 900 metres and the evenings are cool: after the humid heat of the coast you need a sweatshirt. To sleep, the area around the Jam Gadang, the clock tower, is good, handy for walking to dinner.',
      tratte: [
        { da: 'Minangkabau airport (PDG)', a: 'Bukittinggi (Jam Gadang)', km: 78, minuti: 58, nelMioViaggio: 'about 3 hours, up to 6 on the mountain road' },
      ],
      luoghi: [
        {
          nome: 'Minangkabau International Airport (PDG)',
          indirizzo: 'Ketaping, Batang Anai, Padang Pariaman',
          gps: [-0.78793, 100.28166],
          nota: 'Get cash and a SIM here already. Unlicensed drivers offer rides in arrivals: agree the price first, or use Grab and Gojek from the pick-up area.',
          fonti: ['osm'],
        },
        {
          nome: 'Lembah Anai Waterfall',
          indirizzo: 'Padang-Bukittinggi road, Singgalang, Tanah Datar',
          gps: [-0.48356, 100.33857],
          nota: 'It falls right by the road: you see it in a short stop.',
          fonti: ['idwiki'],
        },
        {
          nome: 'Jam Gadang',
          indirizzo: 'Benteng Pasa Ateh, Bukittinggi',
          gps: [-0.3052, 100.36955],
          nota: 'The clock tower with the horn-shaped Minangkabau roof, in the city centre.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi, near the Jam Gadang, four nights. The trip does not name a place to stay.',
      nota: 'If the flight arrives in the afternoon, set off straight away and avoid the bends in the dark. At weekends the road is slower.',
      costiNoti: [
        'Private car airport-Bukittinggi: about 500,000 IDR, about 25 € (rough figure)',
        'DAMRI bus plus local bus: about 65,000 IDR, with more time and more changes (rough figure)',
      ],
    },
    {
      numero: 2,
      titolo: 'The Harau Valley',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'A day trip beyond Payakumbuh, into the Harau Valley: a basin of rice fields closed in by vertical rock walls, with small waterfalls coming down the cliffs, the sarasah. The best known are Sarasah Bunta and Sarasah Murai, about ten minutes\' walk into the forest. Leave early, because the morning light on the walls is the best and in the afternoon clouds and rain often come in. The rest of the day you walk among the rice fields, and in the evening you go back to Bukittinggi.',
      tratte: [
        { da: 'Bukittinggi', a: 'Harau Valley (reserve)', km: 49, minuti: 52, nelMioViaggio: 'about 1.5-2 hours' },
      ],
      luoghi: [
        {
          nome: 'Cagar Alam Lembah Harau',
          indirizzo: 'Harau, Lima Puluh Kota, West Sumatra',
          gps: [-0.1007, 100.67081],
          biglietto: 'About 10,000-20,000 IDR per person, amounts vary from area to area (rough figure)',
          nota: 'At weekends and on Indonesian holidays the valley fills up with local day-trippers. With this calendar day 2 falls on a Sunday: better to swap it with day 4, which is a Tuesday.',
          fonti: ['osm'],
        },
        {
          nome: 'Air Terjun Sarasah Murai',
          gps: [-0.07238, 100.64099],
          nota: 'About ten minutes\' walk into the forest. Shoes that can get wet.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi. If you want more peace you can sleep in a homestay inside the valley.',
      costiNoti: ['Car with driver from Mentawai Tribe: 75 € a day for up to 4 people, 90 € for up to 9'],
    },
    {
      numero: 3,
      titolo: 'Lake Maninjau',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'Maninjau is a volcanic lake inside a caldera, and the best way to see it is from above. First go up to the Puncak Lawang viewpoint, in the morning, when the lake is still free of clouds. Then go down to the shore along the Kelok 44, the road with 44 tight hairpin bends, each one numbered. By the lake you have lunch with lake fish and wander around the villages before driving back up. For dinner, in Bukittinggi, nasi padang: lots of ready-made dishes in the window, you point at what you want and pay only for what you touch.',
      tratte: [
        { da: 'Bukittinggi', a: 'Puncak Lawang', km: 23, minuti: 31, nelMioViaggio: 'about 45 minutes' },
        { da: 'Puncak Lawang', a: 'Maninjau, lakeshore (Kelok 44)', km: 15, minuti: 24 },
        { da: 'Maninjau', a: 'Bukittinggi', km: 31, minuti: 42 },
      ],
      luoghi: [
        {
          nome: 'Puncak Lawang',
          indirizzo: 'Lawang, Matur, Agam',
          gps: [-0.26303, 100.24265],
          biglietto: 'About 10,000-25,000 IDR per person (rough figure)',
          fonti: ['osm'],
        },
        {
          nome: 'Lake Maninjau, Maninjau village',
          indirizzo: 'Tanjung Raya, Agam',
          gps: [-0.308, 100.231],
          nota: 'The shore is free to access. Narrow road: better with a local driver.',
          fonti: ['idwiki'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi.',
      nota: 'If you get carsick, take something before the hairpins.',
    },
    {
      numero: 4,
      titolo: 'Bukittinggi, spare day',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'A day with no fixed plan, because roads in West Sumatra can close: in June 2024 the main road to Padang was closed. If everything runs smoothly, explore the city on foot. From the Jam Gadang, which you can no longer climb, to the Pasar Atas market; then Panorama park on the edge of the Ngarai Sianok canyon and, under the same park, the Lobang Jepang, the tunnels dug during the Japanese occupation. Photography lovers can ask about Pacu Jawi, the West Sumatra bull race in the mud: it is held in the Tanah Datar area only after the rice harvest, on dates and in villages that change, and stops during Ramadan.',
      tratte: [],
      senzaStrada: 'On foot in town.',
      luoghi: [
        {
          nome: 'Taman Panorama and the Ngarai Sianok canyon',
          indirizzo: 'Jl. Panorama, Bukittinggi',
          gps: [-0.3083, 100.36381],
          biglietto: 'About 15,000 IDR (rough figure)',
          fonti: ['osm'],
        },
        {
          nome: 'Lobang Jepang',
          indirizzo: 'Inside Taman Panorama, Bukittinggi',
          gps: [-0.30796, 100.36575],
          orari: 'Roughly from 8 to late afternoon (rough figure)',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Bukittinggi, last night.',
      nota: 'Marapi, the volcano you see from Bukittinggi, erupted in December 2023: the authorities advise against going within 3 km of the crater. If the roads are closed, leave for Padang a day early.',
    },
    {
      numero: 5,
      titolo: 'Back to Padang',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'You go back to Padang in the morning, so you arrive with time to sort everything out before the offices close. The first stop is the port at the mouth of the Batang Arau, where you buy the Mentawai Fast ticket and ask about boarding time. Then an ATM: on the islands cash is the only safe way to pay. Keep the jungle backpack light, because the path to the uma is walked through mud carrying everything. The rest of your luggage stays in storage at the hotel until you come back.',
      tratte: [
        { da: 'Bukittinggi', a: 'Padang, Mentawai Fast port', km: 99, minuti: 74, nelMioViaggio: 'about 3 hours' },
      ],
      luoghi: [
        {
          nome: 'Mentawai Fast, ticket office and boarding',
          indirizzo: 'Jalan Batang Arau, Pelabuhan Muaro, Padang',
          orari: 'Ticket office on WhatsApp every day 07:00-17:00',
          telefono: 'Office (0751) 893489 · WhatsApp ticket office +62 813 7152 9887',
          web: 'mentawaifast.com',
          gps: [-0.96542, 100.35232],
          nota: 'The website has online booking; the price is not published. Surfboards pay a surcharge.',
          fonti: ['mf', 'mf-orari', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Padang, near the port. When booking, ask about luggage storage for the days on the islands.',
      costiNoti: ['Mentawai Fast: about 300,000-400,000 IDR one way, about 15-20 € (unofficial sources, 2024-2026)'],
      nota: 'To bring: cash for all the days on the islands, repellent, dry bag, power bank, rain jacket, shoes that can end up in the mud. Jewellery and expensive watches stay at the hotel.',
    },
    {
      numero: 6,
      titolo: 'Ferry to Siberut and up the river',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'I went to the Mentawai with Mentawai Tribe. According to their programme you leave the hotel at 6 and the ferry sails at 7. Once on Siberut you continue by minivan or pick-up to a village, then 1.5-2 hours by motorised canoe on the river and about 3.5 km on foot to the uma, the family\'s longhouse. The path is mud, roots and log bridges over swamps and rivers. The crossing can be rough even in the good season: if you get seasick, take a pill beforehand and sit in the middle of the boat. You reach the uma in the afternoon, dirty up to the knees.',
      tratte: [
        { da: 'Padang, Batang Arau port', a: 'Muara Siberut', km: 145, minuti: 240, mezzo: 'Mentawai Fast fast ferry (straight line)', nelMioViaggio: 'official Thursday timetable 07:00-11:00' },
      ],
      luoghi: [
        {
          nome: 'Muara Siberut',
          indirizzo: 'Siberut Selatan, Kepulauan Mentawai',
          gps: [-1.5968, 99.2138],
          nota: 'The main port of Siberut. After the port phone coverage becomes patchy: if you need to let someone know, do it before.',
          fonti: ['mf-orari'],
        },
        {
          nome: 'Mentawai Fast, Padang-Siberut',
          orari: 'Direct on Thursdays 07:00-11:00. Tuesdays and Saturdays via Sikabaluan: departure 07:00, in Siberut at 13:45',
          web: 'mentawaifast.com',
          nota: 'Timetable in force since 11 April 2026, «subject to change without notice». Mentawai Tribe gives the public ferry on Tuesdays, Thursdays and Saturdays.',
          fonti: ['mf-orari', 'mt'],
        },
      ],
      mangiare: [],
      dormire: 'In the uma of the host family, on a mat with a mosquito net. No electricity.',
      nota: 'Phone, documents and money in the dry bag as soon as you get off the ferry: in the canoe and on the logs you will definitely get wet. In the dry season the river can be too low for the canoe, and then you walk more.',
      costiNoti: ['Mentawai Tribe packages: from 200 € (3 days) to 550 € (8 days) per person, «from» prices for small groups'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'In the uma and the Siberut jungle',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'We lived for a few days with a family, in their home. The day follows their rhythm: food is gathered and prepared, sago is processed, the palm that gives the staple food, and you talk about their culture with the guide translating. It is hot, between 27 and 33 degrees, with very high humidity and lots of mosquitoes. You eat what the family cooks. This is where the ethical side comes up, and it should be faced honestly: it is not a human zoo, you are a guest in someone\'s home. Since 1954 the State has classified Arat Sabulungan, the animist religion of the Mentawai, as a mere belief. In the 1970s and 80s, under Suharto\'s New Order, the security forces searched the uma, burned ritual objects, arrested the sikerei, the shaman healers, and forcibly cut the men\'s long hair. Many families were moved to villages on the coast. Today only a small share still lives by tradition, mostly in southern Siberut.',
      tratte: [],
      senzaStrada: 'On foot around the uma, with the Mentawai guide.',
      luoghi: [
        {
          nome: 'Siberut jungle (approximate area)',
          indirizzo: 'Siberut, Kepulauan Mentawai',
          gps: [-1.36667, 98.93333],
          nota: 'The uma changes depending on the host family: the position is only approximate. Much of the jungle is a national park, home to primates that live only on these islands, such as Kloss\'s gibbon: you hear them more than you see them.',
          fonti: ['mongabay-primati'],
        },
      ],
      mangiare: [],
      dormire: 'In the uma, second and third nights.',
      nota: 'The rules: questions go through the guide; always ask before taking a photo and do not pay for poses or costumes; no tattoos or rituals requested as souvenirs (if the sikerei offers a ritual, it is his decision); gifts are agreed by the guide (the Mentawai Tribe package includes a gift for the clan); your rubbish goes back to Padang with you. Drink only boiled or filtered water and check your legs and feet every evening for scratches and bites.',
    },
    {
      numero: 9,
      titolo: 'From the jungle to the sea, towards Sipora',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'You leave early, because the way back retraces the way in: muddy path, canoe on the river and road to the coast, before you even get to the boat. The crossing to Sipora depends on the sea, and boats only sail with the go-ahead of the Syahbandar, the port authority. If the sea is rough, you wait. On Sipora there is Tuapejat, the capital of the Mentawai. Accommodation is scattered along the coast between Tuapejat and the south of the island: choose one with the boat transfer included. The first thing to do on arrival is a proper shower.',
      tratte: [],
      senzaStrada:
        'On foot and by canoe to the coast, then the operator\'s boat or a private boat to Sipora. In a straight line Muara Siberut-Tuapejat is about 64 km; how long it takes depends on the boat and the sea.',
      luoghi: [
        {
          nome: 'Tuapejat',
          indirizzo: 'Sipora Utara, Kepulauan Mentawai',
          gps: [-2.0308, 99.5867],
          nota: 'The capital of the Mentawai and the port for ferries to Padang.',
          fonti: ['mf'],
        },
      ],
      mangiare: [],
      dormire: 'Sipora, homestay or surf camp, four nights. The trip gives no names.',
      costiNoti: [
        'Mentawai Tribe Siberut + Sipora package, 6 days and 5 nights: from 480 € per person',
        'Private boat between the islands: about 1,500,000-3,000,000 IDR a day, about 75-150 € (rough figure)',
      ],
    },
    {
      numero: 10,
      titolo: 'Sipora: beaches and waves',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'After the jungle, the first day by the sea. The Mentawai beaches are beautiful, and if you do not surf you have the beach and no schedule. In the morning the sea is usually smoother and the wind weaker: that is the time to get in the water or snorkel on the reef in front of the beaches. For beginners there are the beach breaks, with lessons and board rental. In the middle of the day the sun is very strong even under a hazy sky. In the evening you almost always eat at your accommodation: outside the capital there are few restaurants.',
      tratte: [],
      senzaStrada: 'By scooter or with the accommodation\'s transfers; for the beaches near Tuapejat, by boat too.',
      luoghi: [],
      mangiare: [],
      dormire: 'Sipora.',
      nota: 'Coral cuts: even a small scratch must be cleaned and disinfected straight away, in the tropics it gets infected fast.',
      costiNoti: [
        'Surf lessons and rental: about 500,000-1,000,000 IDR a day, about 25-50 € (indonesia.travel)',
        'Homestay: about 700,000-1,500,000 IDR a night (35-75 €); resorts from about 4,000,000 IDR (200 €)',
      ],
    },
    {
      numero: 11,
      titolo: 'Sipora: the southern breaks',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'A day by boat to the south of Sipora. In Katiet bay there is Lance\'s Left, the most accessible left-hander in the area, which however gets serious with big swells. Nearby is HTs, or Lance\'s Right: a right-hander that is hard to read, with sharp reef on the inside, for experts. In the north of the island there is Telescopes, a long left with several barrel sections. The boat leaves early, when there is less wind and fewer boats. The spot is chosen in the morning with the boatman, depending on swell and tide: at low tide the reef is a few centimetres down. Non-surfers snorkel in calm water or stay on the boat and watch.',
      tratte: [],
      senzaStrada: 'By boat from your accommodation, to be arranged the evening before. Tuapejat-Katiet is about 49 km in a straight line.',
      luoghi: [
        {
          nome: 'Lance\'s Left and HTs (Lance\'s Right), Katiet bay',
          indirizzo: 'Sipora Selatan, Kepulauan Mentawai',
          gps: [-2.37567, 99.85954],
          nota: 'Reef waves: Lance\'s Left for intermediates, HTs for experts. Reef booties, never in the water alone.',
          fonti: ['perfectwave', 'surfertoday'],
        },
        {
          nome: 'Telescopes',
          indirizzo: 'Northern Sipora',
          nota: 'Long left with several barrel sections, for experienced surfers.',
          fonti: ['perfectwave'],
        },
      ],
      mangiare: [],
      dormire: 'Sipora.',
      nota: 'The surf tax is paid before you get in the water. I could not find the official amount currently in force: ask your accommodation when you book.',
      costiNoti: ['Surf tax: in May 2025 the regent announced a range between 500,000 and 2,000,000 IDR depending on duration and spot; the old amount was 1,000,000 IDR for 15 days'],
    },
    {
      numero: 12,
      titolo: 'Sipora, last morning and ferry to Padang',
      paginaSito: '/destinazioni/indonesia/mentawai',
      racconto:
        'With this calendar day 12 is a Wednesday, one of the three days the Mentawai Fast leaves Tuapejat for Padang. The morning is free: if the sea is good, surf again or have a last swim. On Pantai Jati beach, on Sipora, chef Max Mariola\'s project «The Sound of Love Mentawai» is on sale: villas under construction with a restaurant area, with building work announced from November 2026. It is not a place to eat today. Before leaving, pay for your accommodation in cash. Get to the port early: boarding is sometimes chaotic and boards pay a separate surcharge. On Indonesian holidays, such as Lebaran, the runs fill up and the ticket should be bought well in advance. On board it is cold because of the air conditioning. Once in Padang go straight to the hotel, ideally near the old town.',
      tratte: [
        { da: 'Tuapejat', a: 'Padang, Batang Arau port', km: 146, minuti: 210, mezzo: 'Mentawai Fast fast ferry (straight line)', nelMioViaggio: 'official Wednesday timetable 15:00-18:30' },
      ],
      luoghi: [
        {
          nome: 'Mentawai Fast, Tuapejat-Padang',
          orari: 'Wednesdays, Fridays and Sundays: departure 15:00, arrival 18:30',
          telefono: 'WhatsApp ticket office +62 813 7152 9887',
          web: 'mentawaifast.com',
          nota: 'In the timetable in force since 11 April 2026 there are no other runs from Tuapejat. In October 2026 one run was listed as suspended for maintenance.',
          fonti: ['mf-orari', 'jbh'],
        },
      ],
      mangiare: [],
      dormire: 'Padang, near the old town.',
      nota: 'Reconfirm the departure time the evening before with your accommodation or the ticket office.',
      costiNoti: ['Ferry: about 300,000-400,000 IDR, plus the surcharge for boards (rough figure)'],
    },
    {
      numero: 13,
      titolo: 'Spare day in Padang',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'If the ferry left on time, it is a quiet day in Padang. Padang can be seen in half a day. The old town along the Batang Arau has the old warehouses from the Dutch era, and the Siti Nurbaya bridge is the most beautiful spot at sunset. To the south is Air Manis beach, with the rock that legend says is Malin Kundang, the ungrateful son turned to stone. It is also the last chance for a good nasi padang and to buy packaged rendang.',
      tratte: [
        { da: 'Padang, old town', a: 'Batu Malin Kundang (Air Manis)', km: 7, minuti: 13 },
      ],
      luoghi: [
        {
          nome: 'Old town on the Batang Arau and Siti Nurbaya bridge',
          indirizzo: 'Batang Arau, Padang Selatan',
          gps: [-0.96586, 100.35952],
          fonti: ['osm'],
        },
        {
          nome: 'Batu Malin Kundang, Air Manis beach',
          indirizzo: 'Air Manis, Padang Selatan',
          gps: [-0.99434, 100.36411],
          nota: 'By car or Grab from the centre.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Padang.',
      nota: 'If the Wednesday run is cancelled, the next one from Tuapejat is on Friday, arriving in Padang at 18:30 on day 14: that is why a changeable return flight is a good idea, and the spare day should never be dropped.',
    },
    {
      numero: 14,
      titolo: 'Departure from Padang',
      paginaSito: '/destinazioni/indonesia/sumatra',
      racconto:
        'Last morning in Padang, then Minangkabau airport, north of the city. Leave for the airport with plenty of time: traffic out of the city is unpredictable.',
      tratte: [
        { da: 'Padang, old town', a: 'Minangkabau airport (PDG)', km: 31, minuti: 26, nelMioViaggio: 'time varies with traffic: leave with plenty of time' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Padang', 'Bukittinggi', 'Harau Valley', 'Bukittinggi', 'Lake Maninjau', 'Bukittinggi', 'Padang', 'Muara Siberut', 'Siberut jungle', 'Muara Siberut', 'Sipora', 'Katiet', 'Sipora', 'Padang'],
    legenda: 'Solid line: the order of the stops. Between Padang and the islands you travel by ferry or boat; the position of the uma in the jungle is approximate.',
    notaTempi:
      'Road: OSRM times without traffic, very optimistic on Sumatra; the right-hand column shows the times given in the trip. Ferries: straight-line distance and the official Mentawai Fast timetable in force since 11 April 2026.',
    notaTempiFonti: ['osrm', 'mf-orari'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Mentawai Fast',
    titolo: 'The ferry sets the calendar',
    occhiello: 'The first decision',
    regola:
      'Official timetable in force since 11 April 2026. From Padang to Siberut: direct on Thursdays (07:00-11:00); Tuesdays and Saturdays via Sikabaluan (07:00, in Siberut at 13:45). From Padang to Tuapejat: Wednesdays and Fridays at 07:00 (arrival 10:30), Sundays at 10:00 (arrival 13:30). From Tuapejat to Padang: Wednesdays, Fridays and Sundays at 15:00 (arrival 18:30). There are no runs on Mondays. In the trip the departure for Siberut is on day 6, a Thursday, with the direct run, and the return from Tuapejat on day 12, the following Wednesday. Day 13 is a spare day in Padang and the flight is on day 14, a Friday.',
    scenari: [
      { situazione: 'You follow the trip as it is', scelta: 'Arrival in Padang on a Saturday, day 6 on a Thursday with the direct run, return from Tuapejat the following Wednesday (day 12), day 13 spare in Padang and flight on Friday (day 14)' },
      { situazione: 'You want one more day on Sipora', scelta: 'Return from Tuapejat on Friday (it becomes day 14): the flight moves to day 15, which becomes the spare day' },
      { situazione: 'You leave for Siberut on a Tuesday or Saturday', scelta: 'Run via Sikabaluan, in Siberut at 13:45: you reach the uma late. Return from Tuapejat on the Wednesday or Sunday of the following week' },
      { situazione: 'You take Mentawai Tribe\'s Siberut + Sipora package', scelta: 'The operator sets the dates around the ferries: ask for them before buying your flights' },
    ],
    esito:
      'Before buying your flights, ask the Mentawai Fast ticket office (WhatsApp +62 813 7152 9887) for the timetable of the month you are travelling: the operator warns that it changes without notice, and when the Syahbandar raises the red flag no boat sails.',
    fonti: ['mf-orari', 'mt-trasporti', 'mt'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        ...docIngresso.righe.filter((r) => r.voce !== 'Bali tax' && r.voce !== 'Exit'),
        { voce: 'Length of stay', valore: 'The 14 days of the trip fit within the 30 of the e-VOA: no extension needed.', fonti: ['vs-id'] },
        { voce: 'Exit', valore: 'If you enter through a visa-on-arrival airport or port, you must leave through one on the same list. If you fly into or out of Padang internationally, check first that Minangkabau is on it.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Climate, time zone, phone, money',
      righe: [
        { voce: 'When to go', valore: 'From May to September. On Siberut the driest months run from May to early September; from November to January it rains a lot. For surfing the biggest swells arrive from May to September. June-August is also high season.', fonti: ['mt-10', 'perfectwave'] },
        { voce: 'Time zone', valore: 'Sumatra and the Mentawai are on WIB, UTC+7: 6 hours ahead of Italy when Italy is on standard time, 5 when it is on summer time. Indonesia does not change its clocks.', fonti: ['vs-id'] },
        prese,
        { voce: 'Dialling code', valore: '+62. Padang 0751.', fonti: ['mf'] },
        { voce: 'Currency', valore: 'Indonesian rupiah (IDR). ECB rate of 2 December 2026: 1 € = 19,988 IDR, so 100,000 IDR is about 5 €. Be careful not to mix up the 10,000 and 100,000 notes.', fonti: ['bce', 'vs-id'] },
        { voce: 'Cash', valore: 'Outside Sumatra\'s cities cards are of little use. Leave Padang with cash for all the days on the islands, accommodation and boats included.' },
        { voce: 'SIM', valore: 'You register it with your passport, at the airport. Telkomsel has the best coverage on remote islands. In the Siberut jungle there is no reliable signal.' },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'From the airport', valore: 'Minangkabau Ekspres train to Padang and Pulau Air station, near the port, in about 40 minutes for about 10,000 IDR, with few departures (timetable in the Access by KAI app). DAMRI bus about 25,000-30,000 IDR. Grab and Gojek from the pick-up area, about 100,000-150,000 IDR to the centre.', fonti: ['kai'] },
        { voce: 'Car with driver', valore: 'The simplest option for day trips from Bukittinggi. Mentawai Tribe offers it at 75 € a day for up to 4 people and 90 € for up to 9.', fonti: ['mt-trasporti'] },
        { voce: 'Ferries', valore: 'Mentawai Fast from the port at the mouth of the Batang Arau. Boats only sail with the go-ahead of the Syahbandar, the port authority: with a red flag or a notice to mariners nobody leaves.', fonti: ['mf-orari', 'mt-trasporti'] },
        { voce: 'Boats', valore: 'Safety standards are often inadequate: check life jackets and lifeboats and avoid crossings after sunset.', fonti: ['vs-id'] },
        { voce: 'Flights to the Mentawai', valore: 'The Mentawai airport (RKI) replaced Rokot in 2023, but there are no confirmed regular flights: better not to count on them.', fonti: ['jbh'] },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        ...salutaId.filter((r) => ['Vaccines', 'Dengue', 'Water', 'Insurance'].includes(r.voce)),
        { voce: 'Malaria', valore: 'The CDC indicates a risk in rural areas of Sumatra; Viaggiare Sicuri lists Sumatra among the endemic areas. Prophylaxis should be decided by a travel medicine clinic. Repellent, long sleeves and trousers from sunset.', fonti: ['cdc', 'vs-id'] },
        { voce: 'In the jungle', valore: 'Only boiled or filtered water, never river water. Disinfectant and plasters for scratches, which get infected fast in the humidity.' },
        { voce: 'Evacuation', valore: 'With Mentawai Tribe insurance is compulsory and must cover evacuation. If the return ferry is cancelled once the trip has started, the operator does not give refunds.', fonti: ['mt-10'] },
      ],
    },
    {
      titolo: 'Safety along the route',
      righe: [
        ...sicurezzaId.filter((r) => ['General', 'Methanol', 'Drugs and vapes', 'Sumatra', 'Register'].includes(r.voce)),
        { voce: 'Earthquakes and tsunamis', valore: 'Indonesia has very high seismic activity, and the west coast of Sumatra, that of Padang and the Mentawai, has been hit by tsunamis several times. In accommodation by the sea, ask where the escape routes are.', fonti: ['vs-id'] },
        { voce: 'Marapi volcano', valore: 'Near Bukittinggi. The authorities advise against any movement within 3 km of the crater; it erupted in December 2023. Alert levels on magma.esdm.go.id.', fonti: ['vs-id', 'magma'] },
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        ...galateoId.filter((r) => ['Hands', 'In public'].includes(r.voce)),
        { voce: 'West Sumatra', valore: 'The Minangkabau are Muslim: shoulders and knees covered in towns and villages, respect during Ramadan.' },
        { voce: 'In the uma', valore: 'Photos only with permission, no paid poses, gifts agreed with the guide, no judging of customs, rubbish taken away. Jewellery and expensive watches stay in Padang: they attract requests for gifts.', fonti: ['mt-10'] },
        { voce: 'The operator', valore: 'Mentawai Tribe states groups of at most 8 people and 25-40% of revenue going to the community, depending on group size. These are the operator\'s figures, not verified by others: with any operator, ask how much reaches the family and in what form.', fonti: ['mt'] },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Jungle only', valore: 'Mentawai Tribe offers uma stays from 3 days (from 200 €) to 8 days (from 550 €). With 8 days you drop Sipora.', fonti: ['mt'] },
        { voce: 'More surf', valore: 'The operator\'s 10-day package combines the uma and a surf camp in the Playgrounds area, in the north.', fonti: ['mt-10'] },
        { voce: 'Northern Sumatra', valore: 'Bukit Lawang and Lake Toba are in the north, near Medan: you can only add them with a Medan-Padang flight of about an hour. With the Mentawai ferries, it is not worth it in 14 days.', fonti: ['bl-sumatra'] },
      ],
    },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata.filter((a) => !a.nome.includes('Bali')),
    ospedali: [
      {
        nome: 'RSUP Dr. M. Djamil',
        cosa: 'Padang, the main public referral hospital for West Sumatra',
        indirizzo: 'Jl. Perintis Kemerdekaan, Padang',
        stato: 'ufficiale',
        avviso: 'Full address and phone number not verified: the hospital\'s website was not responding on the day of the check.',
        fonti: [],
      },
      ...id.emergenze.ospedali.filter((o) => o.nome === 'Medistra Hospital'),
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: id.contatti
        .find((c) => c.gruppo === 'Official websites')!
        .voci.filter((v) => ['e-Visa Imigrasi', 'All Indonesia', 'MAGMA Indonesia'].includes(v.nome)),
    },
    {
      gruppo: 'Getting around',
      voci: [
        {
          nome: 'Mentawai Fast (PT Mentawai Anugerah Sejahtera)',
          cosa: 'Fast ferry Padang-Siberut, Sikabaluan, Sikakap and Tuapejat; online booking',
          indirizzo: 'Jalan Batang Arau, Pelabuhan Muaro, Padang',
          telefono: 'Office (0751) 893489 · WhatsApp ticket office +62 813 7152 9887 · mentawaifast@gmail.com',
          web: 'mentawaifast.com',
          stato: 'ufficiale',
          fonti: ['mf', 'mf-orari'],
        },
        ...id.contatti.find((c) => c.gruppo === 'Transport')!.voci.filter((v) => v.nome.startsWith('KAI')),
        { nome: 'Grab and Gojek', cosa: 'Ride-hailing apps for cars with a driver, in Padang and from the airport', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Operator mentioned in the trip',
      nota: 'Rick did the stay in the Siberut jungle with Mentawai Tribe.',
      voci: [
        {
          nome: 'Mentawai Tribe (Mentawai Ethical Tours)',
          cosa: 'Stays in an uma on Siberut with Mentawai guides, packages with Sipora, cars with driver and speedboats. Mon-Sat 08:00-17:00',
          indirizzo: 'Jl. Nipah No. 2, Berok Nipah, Padang Barat, Padang 25119',
          telefono: 'WhatsApp +62 812 6151 3662 · mentawaitribe@gmail.com',
          web: 'mentawaitribe.com',
          stato: 'usato',
          fonti: ['mt-contatti'],
        },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Padang', nota: 'via Jakarta, Kuala Lumpur or Bali' },
      { voce: 'Flight to Padang from Jakarta or Bali', costo: '130-200 USD return', nota: 'indonesia.travel' },
      { voce: 'e-VOA', costo: '500,000 IDR', nota: 'about 25 €' },
      { voce: 'Car airport-Bukittinggi', costo: 'about 500,000 IDR', nota: 'about 25 €, rough figure' },
      { voce: 'Car with driver for day trips (2 days)', costo: '75-90 € a day', nota: 'Mentawai Tribe rate' },
      { voce: 'Entry to Harau, Puncak Lawang, Panorama', costo: '10,000-25,000 IDR each', nota: 'rough figure' },
      { voce: 'Mentawai Fast, two legs', costo: '300,000-400,000 IDR one way', nota: 'about 15-20 €, unofficial price' },
      { voce: 'Siberut stay with Mentawai Tribe', costo: 'from 200 € (3 days) to 550 € (8 days)', nota: 'Siberut + Sipora in 6 days from 480 €' },
      { voce: 'Private boat between the islands', costo: '1,500,000-3,000,000 IDR a day', nota: 'about 75-150 €' },
      { voce: 'Accommodation on Sipora (4 nights)', costo: '700,000-1,500,000 IDR a night', nota: 'homestay; resorts from 4,000,000 IDR' },
      { voce: 'Surf lessons and rental', costo: '500,000-1,000,000 IDR a day', nota: 'about 25-50 €' },
      { voce: 'Surf tax', nota: 'ask your accommodation for the amount' },
      { voce: 'Hotels in Bukittinggi and Padang (6 nights)' },
      { voce: 'Meals', nota: 'a few euros in warungs and with nasi padang' },
      { voce: 'Insurance with evacuation' },
    ],
    nota: 'Rough prices from the November 2026 research and the operators\' websites: the trip does not record the prices paid. You fill in the empty rows.',
    cambio: 'ECB rate of 2 December 2026: 1 € = 19,988 IDR. 100,000 IDR is about 5 €, 1,000,000 about 50 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Undamaged passport with 6 months\' validity and two blank pages', 'e-VOA receipt and All Indonesia declaration', 'Policy covering medical expenses, repatriation and evacuation', 'Copy of your passport to keep on you', 'Cash in rupiah for all the days on the islands'] },
    { gruppo: 'Jungle', voci: ['Shoes you do not mind ruining in the mud', 'Dry bag for phone, documents and money', 'Dry spare clothes in sealed bags', 'Light long sleeves and trousers', 'Strong repellent', 'Rain jacket', 'Head torch', 'Charged power bank: there is no charging in the uma', 'Filter bottle or water purification tablets'] },
    { gruppo: 'Sea and surf', voci: ['Water-resistant sunscreen', 'Rash vest', 'Reef booties', 'Your own mask', 'Kit for coral cuts'] },
    { gruppo: 'Health', voci: ['Antimalarial prophylaxis, if decided with your doctor', 'Disinfectant and plasters', 'Seasickness pills', 'Anti-diarrhoea tablets and rehydration salts', 'Spare supply of personal medicines'] },
    { gruppo: 'Other', voci: ['Sweatshirt for the evenings in Bukittinggi and the ferry\'s air conditioning', 'Clothes covering shoulders and knees for West Sumatra', 'Backpack instead of a suitcase: the rest stays in storage in Padang'] },
  ],
  lingua: id.lingua,
  frasario: [
    ...id.frasario,
    {
      gruppo: 'At the port and in the uma',
      frasi: [
        { it: 'The fast ferry', loc: 'kapal cepat' },
        { it: 'One ticket to Siberut', loc: 'satu tiket ke Siberut' },
        { it: 'What time does it leave?', loc: 'jam berapa berangkat?' },
        { it: 'Is the ferry leaving today?', loc: 'hari ini kapal berangkat?' },
        { it: 'May I take a photo?', loc: 'boleh saya foto?' },
        { it: 'Boiled water', loc: 'air masak' },
      ],
    },
  ],
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'The trip: Sumatra and the Mentawai in 14 days', path: '/viaggi/sumatra-mentawai' },
    { titolo: 'Indonesia, country page', path: '/destinazioni/indonesia' },
    { titolo: 'Sumatra', path: '/destinazioni/indonesia/sumatra' },
    { titolo: 'Mentawai', path: '/destinazioni/indonesia/mentawai' },
    { titolo: 'The long trip in Indonesia', path: '/viaggi/indonesia-itinerario' },
  ],
  nonVerificato: [
    'Mentawai Fast price: the official website does not publish it; the 300,000-400,000 IDR comes from 2024-2026 blogs and guides',
    'Current amount of the Mentawai surf tax: sources range from 1,000,000 IDR for 15 days to a range of 500,000-2,000,000 IDR announced in 2025',
    'Entry fees for the Harau Valley, Puncak Lawang, Panorama and Lobang Jepang, and whether you can still climb the Jam Gadang: no official source found',
    'Minangkabau Ekspres train timetable and DAMRI and Grab prices from the airport',
    'Whether Padang\'s Minangkabau airport is on the list of visa-on-arrival entry points',
    'Phone number and full address of the M. Djamil hospital in Padang; hospitals in Bukittinggi and on the Mentawai',
    'The 25-40% share for the community and the code of ethics cited by Mentawai Tribe: the text of the code is not published',
    'Duration and cost of the boat from Siberut to Sipora outside the operator\'s package',
    'Pacu Jawi dates: they change every year with the harvest',
    'Coordinates of Telescopes, Kelok 44, Pasar Atas and the Siti Nurbaya bridge; the position of the uma is approximate. Nominatim was not responding on the day of the check: some coordinates come from Overpass, Wikipedia or the site\'s pages',
    'Names of places to stay and prices paid: they are not in the trip',
  ],
  consultate: 'Checked on 2 December 2026. Ferry timetables, surf tax and prices change often: before paying, always check the official source.',
  fonti: [
    ...id.fonti.filter((f) => ['vs-id', 'evisa', 'allindonesia', 'magma', 'kai', 'ukgov-med', 'prese-id', 'osm', 'osrm'].includes(f.id)),
    { id: 'bce', titolo: 'European Central Bank, EUR/IDR rate of 2 Dec 2026 (19,988.12)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.IDR.EUR.SP00.A' },
    { id: 'mf', titolo: 'Mentawai Fast, official website and contacts', url: 'https://mentawaifast.com/' },
    { id: 'mf-orari', titolo: 'Mentawai Fast, daily timetable in force since 11 Apr 2026', url: 'https://mentawaifast.com/wp-content/uploads/2026/04/Design-Schedule-2026-Update-scaled.png' },
    { id: 'mt', titolo: 'Mentawai Tribe, ethical tourism and packages', url: 'https://www.mentawaitribe.com/ethical' },
    { id: 'mt-10', titolo: 'Mentawai Tribe, 10-day programme (conditions, rules, insurance)', url: 'https://www.mentawaitribe.com/blog/curated-journey/a-10-day-curated-journey-tribal-immersion-mentawai-surf-experience' },
    { id: 'mt-trasporti', titolo: 'Mentawai Tribe, transport, Syahbandar and car with driver', url: 'https://www.mentawaitribe.com/transportasi' },
    { id: 'mt-contatti', titolo: 'Mentawai Tribe, contacts', url: 'https://www.mentawaitribe.com/contact' },
    { id: 'jbh', titolo: 'Journey Beyond Horizon, how to get to the Mentawai (updated October 2026)', url: 'https://journeybeyondhorizon.com/how-to-get-to-the-mentawai-islands/' },
    { id: 'bl-sumatra', titolo: 'Bucketlistly, Sumatra in a month (updated 24 Oct 2026)', url: 'https://www.bucketlistly.blog/posts/sumatra-one-month-backpacking-itinerary' },
    { id: 'idtravel', titolo: 'Indonesia.travel, guide to the Mentawai', url: 'https://www.indonesia.travel/gb/en/travel-ideas/marine/guide-to-planning-a-trip-to-the-mentawai-islands-indonesias-surf-paradise/' },
    { id: 'perfectwave', titolo: 'Perfect Wave, Mentawai surf guide', url: 'https://www.perfectwavetravel.com/mentawai-surf-guide/' },
    { id: 'surfertoday', titolo: 'Surfer Today, the Mentawai breaks', url: 'https://www.surfertoday.com/surfing/the-best-surf-spots-of-the-mentawai-islands' },
    { id: 'rri-tassa', titolo: 'RRI, the Mentawai regency and the surf tax (12 May 2025)', url: 'https://rri.co.id/en/tourism/1511931/mentawai-islands-administration-to-take-direct-control-of-surfing-sites' },
    { id: 'mongabay-1954', titolo: 'Mongabay, when Mentawai beliefs were banned (28 Jan 2018)', url: 'https://mongabay.co.id/2018/01/28/cerita-kala-kepercayaan-adat-orang-mentawai-dilarang-dan-pindah-paksa-dari-hutan-bagian-1/' },
    { id: 'mongabay-primati', titolo: 'Mongabay, the primates of the Mentawai (May 2025)', url: 'https://news.mongabay.com/2025/05/indigenous-conservationists-lead-the-fight-to-save-mentawais-endangered-primates/' },
    { id: 'cdc', titolo: 'CDC, malaria in Indonesia', url: 'https://www.cdc.gov/malaria/travelers/country_table/i.html' },
    { id: 'soundoflove', titolo: 'The Sound of Love Mentawai, Max Mariola\'s project', url: 'https://soundoflovementawai.com' },
    { id: 'idwiki', titolo: 'Indonesian Wikipedia (coordinates of Lembah Anai and Maninjau)', url: 'https://id.wikipedia.org/wiki/Air_Terjun_Lembah_Anai' },
  ],
}
