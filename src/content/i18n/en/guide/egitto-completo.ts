import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/egitto-completo.ts.
 *
 * PDF guide «Complete Egypt in 21 days». The story and prices come from
 * src/content/viaggi/72-egitto-completo.md, which checked them on 30 Oct 2026 against the
 * official ticket office egymonuments.com (GEM: announcements on the price from 1 Nov 2026).
 * The country sections (entry, emergencies, embassy, consulates, hospitals, phrasebook)
 * are copied from the egitto-mare-luxor-cairo guide: Viaggiare Sicuri (21 Jul 2026) and
 * the British Foreign Office, consulted on 2 Nov 2026.
 *
 * Distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Photon geocoder).
 */

export const guidaEgittoCompleto: Guida = {
  slug: 'egitto-completo',
  tripSlug: 'egitto-completo',
  paese: 'Egypt',
  titolo: 'Complete Egypt in 21 days',
  sottotitolo: 'The three pyramid necropolises, the Siwa oasis, Abu Simbel, three nights cruising the Nile, Luxor and diving at Marsa Alam. Day by day, with site prices and useful contacts.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'This is the long trip, done independently with friends: private drivers, a 4x4 with a licensed operator in Siwa, a domestic flight, three nights cruising from Aswan to Luxor on a dahabiya and a dive centre on the Red Sea. The order keeps backtracking to a minimum: first Cairo, then the Western Desert to Siwa and back, then Upper Egypt going down the Nile, and finally the sea, from where you fly back to Italy.',
    'Here you will find, for each day, roads and kilometres, site tickets at the official ticket office price, coordinates, then visa, desert permits, money, common scams, diving rules, emergency numbers, the Embassy in Cairo and the honorary consulates.',
    'Prices for foreign tourists in Egypt have changed several times since 2024. The ones you find here are from the end of October 2026: before you leave, recheck them on egymonuments.com.',
  ],
  cosaInPiu: [
    'A page per day with kilometres, driving times, tickets and GPS coordinates',
    'Site prices from the official ticket office, Siwa and Abu Simbel included',
    'How the checkpoints and the Great Sand Sea permit work',
    'Classic cruise ship or dahabiya, and the certifications you need for the dive sites',
    'The most common scams at Giza and Luxor and how to avoid them',
    'Emergency numbers, Embassy in Cairo, honorary consulates, Italian Hospital',
    'Packing list and Egyptian Arabic phrasebook',
  ],
  tappe: [
    { nome: 'Cairo · Giza', gps: [29.97916, 31.13421], giorno: 'Days 1-4 · Day 9', etichetta: 'destra' },
    { nome: 'Alexandria', gps: [31.20866, 29.90893], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Marsa Matruh', gps: [31.35286, 27.23953], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Siwa', gps: [29.20347, 25.51923], giorno: 'Days 6-8', etichetta: 'destra' },
    { nome: 'Aswan', gps: [24.09107, 32.89731], giorno: 'Days 10-12', etichetta: 'destra' },
    { nome: 'Abu Simbel', gps: [22.33712, 31.6258], giorno: 'Day 11', etichetta: 'sinistra' },
    { nome: 'Kom Ombo', gps: [24.45207, 32.92841], giorno: 'Day 13', etichetta: 'destra' },
    { nome: 'Edfu', gps: [24.97722, 32.87249], giorno: 'Day 13', etichetta: 'destra' },
    { nome: 'Luxor', gps: [25.69953, 32.63907], giorno: 'Days 14-17', etichetta: 'sinistra' },
    { nome: 'Marsa Alam', gps: [25.06999, 34.89382], giorno: 'Days 18-21', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Cairo, night in Giza',
      paginaSito: '/destinazioni/egitto/cairo',
      racconto:
        'We landed in Cairo, bought the visa at the counter before passport control (if you have the e-visa you skip this step) and took an Uber to Giza, the best place to sleep for the first three nights: you are a few minutes from the pyramids, the Grand Egyptian Museum and the road to Saqqara. In the evening there is the sound and light show in front of the Sphinx, which you can also see from many terraces.',
      tratte: [{ da: 'Cairo Airport (CAI)', a: 'Giza, pyramids', km: 42, minuti: 46, mezzo: 'Uber or transfer', nelMioViaggio: '45-75 minutes depending on traffic' }],
      luoghi: [
        {
          nome: 'Cairo International Airport (CAI)',
          gps: [30.11405, 31.42455],
          nota: 'Visa on arrival at the counter before passport control. SIM or eSIM in the arrivals hall, with your passport.',
          fonti: ['osm', 'articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Giza, nights 1-3. Indicative range from my article: guesthouse with a terrace overlooking the pyramids 30-50 €, boutique hotel near the GEM 70-120 €, Marriott Mena House for luxury.',
      costiNoti: ['Visa on arrival: 30 $'],
    },
    {
      numero: 2,
      titolo: 'Giza and the Grand Egyptian Museum',
      paginaSito: '/destinazioni/egitto/piramidi',
      racconto:
        'The plateau opens at 7 and that is the only time without groups and without heat. With the internal electric bus we did the Great Pyramid, the panoramic point of the nine pyramids and the Sphinx with Khafre\'s valley temple. The inside of Khufu\'s pyramid is paid separately and is worth it for the corridor and the Grand Gallery. The afternoon at the Grand Egyptian Museum, with Tutankhamun\'s entire burial treasure and the grand staircase of colossal statues: you need at least four hours.',
      tratte: [{ da: 'Giza Pyramids', a: 'Grand Egyptian Museum', km: 6, minuti: 9 }],
      luoghi: [
        {
          nome: 'Giza Plateau',
          orari: 'Opens at 07:00',
          biglietto: '700 EGP; inside the Great Pyramid about 1,500 EGP extra',
          web: 'egymonuments.com',
          gps: [29.97916, 31.13421],
          nota: 'There is no shade on the plateau: water, hat and sunscreen. For camels and horses agree the total price, duration and route beforehand, or use the internal bus.',
          fonti: ['egymon', 'osm'],
        },
        {
          nome: 'Grand Egyptian Museum (GEM)',
          biglietto: '1,830 EGP (about 35 $) from 1 November 2026, only with online booking for a time slot',
          gps: [29.99458, 31.11907],
          fonti: ['articolo', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Giza.',
      costiNoti: ['Giza: 700 EGP', 'Great Pyramid: about 1,500 EGP', 'GEM: 1,830 EGP'],
    },
    {
      numero: 3,
      titolo: 'Saqqara, Dahshur and Memphis',
      paginaSito: '/destinazioni/egitto/piramidi',
      racconto:
        'A day with a driver heading south. At Saqqara the Step Pyramid of Djoser, the first large stone building, and the Old Kingdom mastabas with scenes of hunting, fishing and markets; the Serapeum with the sarcophagi of the sacred bulls. At Dahshur, almost deserted, the Bent Pyramid with its change of angle and the Red Pyramid, where you go down a sixty-metre corridor. On the way back a short stop at Memphis, with the reclining colossus of Ramesses II.',
      tratte: [
        { da: 'Giza', a: 'Saqqara (Djoser)', km: 20, minuti: 30 },
        { da: 'Saqqara', a: 'Dahshur (Red Pyramid)', km: 11, minuti: 23 },
        { da: 'Dahshur', a: 'Memphis (Mit Rahina)', km: 10, minuti: 19 },
        { da: 'Memphis', a: 'Giza', km: 22, minuti: 29 },
      ],
      luoghi: [
        { nome: 'Saqqara, Pyramid of Djoser', biglietto: '600 EGP', gps: [29.8712, 31.21657], fonti: ['egymon', 'osm'] },
        { nome: 'Dahshur, Red Pyramid and Bent Pyramid', biglietto: '200 EGP', gps: [29.80855, 31.20624], fonti: ['egymon', 'osm'] },
        { nome: 'Memphis, colossus of Ramesses II', biglietto: '200 EGP', gps: [29.84943, 31.25435], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Giza.',
      costiNoti: ['Driver for the day: 30-50 $ per vehicle'],
      nota: 'Lunch is at one of the country restaurants on the road to Saqqara.',
    },
    {
      numero: 4,
      titolo: 'Islamic Cairo and the Egyptian Museum',
      paginaSito: '/destinazioni/egitto/cairo',
      racconto:
        'Here we changed base, to Zamalek or downtown. In the morning Islamic Cairo: the Citadel with the Mosque of Muhammad Ali, the Mosque of Ibn Tulun, the oldest intact one in the city, the Sultan Hassan complex and al-Muizz Street up to Khan el-Khalili. If you prefer Coptic Cairo, take the metro to Mar Girgis. The afternoon at the Egyptian Museum on Tahrir Square, still full of masterpieces after Tutankhamun moved out. In the evening tea at El Fishawy café.',
      tratte: [
        { da: 'Giza', a: 'Citadel', km: 17, minuti: 24 },
        { da: 'Citadel', a: 'Egyptian Museum (Tahrir)', km: 5, minuti: 8 },
      ],
      luoghi: [
        { nome: 'Citadel of Saladin', biglietto: '550 EGP', gps: [30.0293, 31.26158], nota: 'Shoulders and knees covered, headscarf for women in the mosques. Shoes off at the entrance, tip for the shoe keeper.', fonti: ['egymon', 'osm'] },
        { nome: 'Mosque of Ibn Tulun', gps: [30.02871, 31.25025], fonti: ['osm'] },
        { nome: 'Mosque-Madrasa of Sultan Hassan', gps: [30.03241, 31.25624], fonti: ['osm'] },
        { nome: 'Hanging Church (Coptic Cairo)', gps: [30.00526, 31.23003], nota: 'Metro to Mar Girgis.', fonti: ['osm', 'articolo'] },
        { nome: 'Egyptian Museum on Tahrir Square', biglietto: '550 EGP', gps: [30.04797, 31.23361], fonti: ['egymon', 'osm'] },
        { nome: 'Khan el-Khalili', gps: [30.04774, 31.26151], nota: 'Always haggle.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cairo: Downtown 30-50 €, Zamalek 70-120 €, big hotels on the Nile in Garden City for luxury.',
      costiNoti: ['Citadel: 550 EGP', 'Egyptian Museum: 550 EGP'],
      nota: 'Tomorrow you leave at dawn: pack your bag the night before.',
    },
    {
      numero: 5,
      titolo: 'Heading west: Alexandria and El Alamein',
      racconto:
        'First leg towards Siwa by car with a driver. Half a day in Alexandria: the Bibliotheca Alexandrina, the catacombs of Kom el-Shoqafa and the Citadel of Qaitbay on the site of the Lighthouse. Then the coastal road to El Alamein, with the war memorials and the battle museum, and Marsa Matruh in the evening. That is about eight hours with the stops. The direct night bus to Siwa would save a day, but it travels in the dark.',
      tratte: [
        { da: 'Cairo', a: 'Alexandria', km: 220, minuti: 145, nelMioViaggio: 'three hours' },
        { da: 'Alexandria', a: 'El Alamein', km: 114, minuti: 95 },
        { da: 'El Alamein', a: 'Marsa Matruh', km: 183, minuti: 147, nelMioViaggio: 'about 8 hours in all with the stops' },
      ],
      luoghi: [
        { nome: 'Bibliotheca Alexandrina', biglietto: 'About 200 EGP (not on the online ticket office)', gps: [31.20866, 29.90893], fonti: ['articolo', 'osm'] },
        { nome: 'Catacombs of Kom el-Shoqafa', biglietto: '200 EGP', gps: [31.17839, 29.89305], fonti: ['egymon', 'osm'] },
        { nome: 'Citadel of Qaitbay', gps: [31.21368, 29.88541], fonti: ['osm'] },
        { nome: 'El Alamein, military museum', gps: [30.84159, 28.94296], nota: 'The Italian war memorial is free to enter.', fonti: ['osm', 'articolo'] },
      ],
      mangiare: [],
      dormire: 'Marsa Matruh, hotel on the seafront (40-80 € in the range from my article).',
      costiNoti: ['Car with driver Cairo-Siwa and back: 250-400 $ in all'],
      nota: 'Viaggiare Sicuri recommends not travelling by road at night: that is why the journey is split over two days, always in daylight.',
    },
    {
      numero: 6,
      titolo: 'From Marsa Matruh to Siwa',
      paginaSito: '/destinazioni/egitto/siwa',
      racconto:
        'Another four hours south-west, through a flat, empty desert, with a couple of military checkpoints where you hand over your passports. We reached Siwa by lunchtime. In the afternoon we cycled through the palm groves and at sunset went up the Shali fortress, the old town built in kershef, a mix of mud and salt that the rains of 1926 partly dissolved. In the evening we gave our passports to the operator for the desert permit.',
      tratte: [{ da: 'Marsa Matruh', a: 'Siwa', km: 308, minuti: 226, nelMioViaggio: 'about 4 hours with the checkpoints' }],
      luoghi: [
        { nome: 'Shali fortress', biglietto: 'Cheap, no price on the online ticket office', gps: [29.20107, 25.51838], fonti: ['articolo', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Siwa, nights 6-8: small hotels in the centre 20-40 €, Siwan-style eco-lodges 60-120 €, Adrère Amellal for luxury, without electricity.',
      costiNoti: ['Bike hire: a few euros a day'],
      nota: 'Arrive with cash for your whole stay: in Siwa few places accept cards and there are few ATMs, sometimes empty.',
    },
    {
      numero: 7,
      titolo: 'Siwa: the Oracle, the mountain of the dead, the springs',
      paginaSito: '/destinazioni/egitto/siwa',
      racconto:
        'A day in the oasis. In the morning the Temple of the Oracle of Amun at Aghurmi, where in 331 BC Alexander the Great was recognised as the son of the god, and not far away the remains of Umm Ubayda. Then Gebel al-Mawta, with Ptolemaic and Roman tombs, some still painted. In the afternoon a swim in Cleopatra\'s Spring and at sunset the salt lakes, where you float like in the Dead Sea.',
      tratte: [],
      senzaStrada: 'Everything is within a few kilometres of the centre: tuk-tuk or donkey cart for the day, price to be agreed.',
      luoghi: [
        { nome: 'Temple of the Oracle, Aghurmi', biglietto: '120 EGP', gps: [29.20484, 25.54239], nota: 'Coordinates of Aghurmi village: the temple is on the village\'s rock.', fonti: ['egymon', 'osm'] },
        { nome: 'Gebel al-Mawta', biglietto: '120 EGP', gps: [29.21144, 25.52513], fonti: ['egymon', 'osm'] },
        { nome: 'Cleopatra\'s Spring', gps: [29.19699, 25.5502], nota: 'Siwa is conservative: you swim with a T-shirt and shorts over your swimsuit.', fonti: ['osm', 'articolo'] },
      ],
      mangiare: [],
      dormire: 'Siwa.',
    },
    {
      numero: 8,
      titolo: 'The Great Sand Sea',
      paginaSito: '/destinazioni/egitto/siwa',
      racconto:
        'The 4x4 trip is the reason you come all the way here. We left in the early afternoon with a licensed operator, among dunes tens of metres high, with stops at the hot and cold springs in the middle of the sand, sandboarding and sunset from the crest of a dune. If you want, you can sleep in a tented camp, with dinner and a fire.',
      tratte: [],
      senzaStrada: 'The operator\'s 4x4, with the permit obtained the night before.',
      luoghi: [],
      mangiare: [],
      dormire: 'Siwa or a tented camp in the desert.',
      costiNoti: ['Half day: 20-35 $ per person, permit included', 'Night in the desert: 50-90 $ per person with dinner and breakfast'],
      nota: 'Viaggiare Sicuri advises against excursions outside the tourist areas and in the areas near the Libyan border: go into the desert only with licensed operators and in daylight. In winter, at night it gets close to 0 °C.',
    },
    {
      numero: 9,
      titolo: 'Back to Cairo',
      paginaSito: '/destinazioni/egitto/cairo',
      racconto:
        'A transfer day, eight to ten hours on the road to Cairo, again via Marsa Matruh or on the more direct inland road, depending on the driver. We left early to arrive before dark and slept near the airport, handy for the morning flight.',
      tratte: [
        { da: 'Siwa', a: 'Marsa Matruh', km: 309, minuti: 227 },
        { da: 'Marsa Matruh', a: 'Cairo Airport', km: 477, minuti: 328, nelMioViaggio: '8-10 hours in all with the stops' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Cairo, Heliopolis or near the airport (50-90 € in the range from my article).',
    },
    {
      numero: 10,
      titolo: 'Flight to Aswan, felucca at sunset',
      paginaSito: '/destinazioni/egitto/assuan-abu-simbel',
      racconto:
        'Morning flight to Aswan, an hour and twenty-five minutes. Aswan is the calmest city in Upper Egypt, with the Nile squeezed between granite islands and dunes. In the afternoon the Nubian Museum and around 4 pm a felucca around Elephantine Island and Kitchener\'s Island, with the botanical garden, until sunset over the Tombs of the Nobles.',
      tratte: [
        { da: 'Cairo (CAI)', a: 'Aswan (ASW)', km: 680, minuti: 85, mezzo: 'EgyptAir flight', nelMioViaggio: '1 hour 25 minutes' },
        { da: 'Aswan Airport', a: 'Nubian Museum', km: 20, minuti: 23 },
      ],
      luoghi: [
        { nome: 'Nubian Museum', biglietto: '400 EGP', gps: [24.07949, 32.88915], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Aswan, nights 10-11: Nubian guesthouses on Elephantine Island 25-45 €, hotels on the Corniche 60-110 €, Old Cataract for luxury.',
      costiNoti: ['Flight Cairo-Aswan: 70-140 €', 'Felucca: 300-600 EGP an hour per boat, to be agreed beforehand'],
      nota: 'Alternative to flying: Abela Trains sleeper train with berths from Giza or Cairo Upper Egypt (Bashtil), 13-14 hours, 110-125 $ per person in a double, dinner and breakfast included (abelatrains.com).',
    },
    {
      numero: 11,
      titolo: 'Abu Simbel at dawn',
      paginaSito: '/destinazioni/egitto/assuan-abu-simbel',
      racconto:
        'Alarm at 3, minivan at 4 and three and a half hours of Nubian desert. The two temples, the great one of Ramesses II with the four colossal statues and the one of Nefertari, were cut into blocks and rebuilt 65 metres higher between 1964 and 1968, when the dam created Lake Nasser. Arriving early means morning light and none of the 9 o\'clock groups. Back in Aswan in the early afternoon.',
      tratte: [{ da: 'Aswan', a: 'Abu Simbel', km: 281, minuti: 203, mezzo: 'minivan', nelMioViaggio: '3-3.5 hours each way' }],
      luoghi: [
        { nome: 'Abu Simbel temples', biglietto: '822 EGP; 1,272 EGP on 22 February and 22 October, the days of the solar phenomenon', gps: [22.33712, 31.6258], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Aswan.',
      costiNoti: ['Shared minivan: 20-35 $ per person', 'Private car: 100-150 $ per vehicle'],
      nota: 'Packed breakfast from the hotel: there is only one rest stop along the road. If you do not want seven hours on the road, take the 45-minute EgyptAir flight.',
    },
    {
      numero: 12,
      titolo: 'Philae and boarding the cruise',
      paginaSito: '/destinazioni/egitto/assuan-abu-simbel',
      racconto:
        'In the morning the Temple of Philae, dedicated to Isis and also moved to a higher island; you get there by boat from the Shellal jetty. Along the way the High Dam and the Unfinished Obelisk, left in the quarry because it had cracked. In the early afternoon we boarded the dahabiya, the Nile sailing boat. I do not know its name. The first night you stay in Aswan.',
      tratte: [{ da: 'Unfinished Obelisk', a: 'Jetty for Philae', km: 7, minuti: 9 }],
      luoghi: [
        { nome: 'Temple of Philae', biglietto: '550 EGP plus the boat (300-500 EGP per boat)', gps: [24.02525, 32.88419], nota: 'Ticket office and boarding at the jetty.', fonti: ['egymon', 'articolo', 'osm'] },
        { nome: 'Unfinished Obelisk', gps: [24.07691, 32.89541], fonti: ['osm'] },
        { nome: 'Aswan High Dam', gps: [23.97041, 32.8749], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Dahabiya (I do not know its name), moored in Aswan.',
      costiNoti: ['Dahabiya: 250-500 $ per person per night', 'Classic ship Aswan-Luxor, 3 nights: 400-1,000 $ per person'],
      nota: 'Before booking, ask what is included: entrance fees, guide, drinks, tips. Last-minute offers from touts at the port often hide old boats or exclude entrance fees.',
    },
    {
      numero: 13,
      titolo: 'Cruise: Kom Ombo and Edfu',
      racconto:
        'We set sail northwards at dawn. Mid-morning Kom Ombo, the only double temple in Egypt, for Sobek, the crocodile god, and for Horus, with the small museum of crocodile mummies. In the afternoon Edfu, the Temple of Horus, the best preserved in the country. The big ships all dock at the same time: if you get there before them, you find fewer people.',
      tratte: [],
      senzaStrada: 'By dahabiya on the Nile: Aswan-Kom Ombo-Edfu, about 115 km (the same stretch by road is 114 km, an hour and a half).',
      luoghi: [
        { nome: 'Temple of Kom Ombo', biglietto: '450 EGP, often included in the package', gps: [24.45207, 32.92841], fonti: ['egymon', 'osm'] },
        { nome: 'Temple of Horus at Edfu', biglietto: '550 EGP, often included in the package', gps: [24.97722, 32.87249], nota: 'You go to the temple by horse-drawn carriage: price often set by the crew, tip extra.', fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Dahabiya.',
      nota: 'On deck it gets cool in the evening, even in October.',
    },
    {
      numero: 14,
      titolo: 'Esna, Karnak and Luxor Temple',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'We went through the Esna lock, where vendors sometimes throw tablecloths and galabiyas from their boats up onto the ships\' decks. We reached Luxor in the late morning. In the afternoon Karnak, with the hypostyle hall of 134 columns and the sacred lake, and at sunset Luxor Temple, linked to Karnak by the Avenue of Sphinxes, reopened in 2021.',
      tratte: [],
      senzaStrada: 'By dahabiya: Edfu-Esna-Luxor, about 125 km (by road 126 km, an hour and three quarters). In Luxor you get around on foot or by Uber.',
      luoghi: [
        { nome: 'Karnak', biglietto: '600 EGP', gps: [25.71969, 32.65273], fonti: ['egymon', 'osm'] },
        { nome: 'Luxor Temple', orari: 'Open until the evening, more beautiful when lit up', biglietto: '500 EGP', gps: [25.69953, 32.63907], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Dahabiya: last night on board.',
      costiNoti: ['Karnak: 600 EGP', 'Luxor Temple: 500 EGP'],
    },
    {
      numero: 15,
      titolo: 'West Bank: Valley of the Kings, Hatshepsut, Valley of the Queens',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'After disembarking, by dawn we were already on the West Bank. The Valley of the Kings with the basic three-tomb ticket, plus Tutankhamun or Seti I if you want to spend more; the terraced Temple of Hatshepsut beneath the mountain; and the Valley of the Queens, where the tomb of Nefertari has a separate ticket but in 2026 is often reported closed. We slept on the West Bank, among the sugar cane fields.',
      tratte: [{ da: 'Luxor Temple (East Bank)', a: 'Valley of the Kings', km: 17, minuti: 25, mezzo: 'car with driver' }],
      luoghi: [
        { nome: 'Valley of the Kings', biglietto: '750 EGP with 3 tombs; Tutankhamun about 700 EGP, Seti I about 2,000 EGP', gps: [25.74049, 32.60176], nota: 'Tickets for Tutankhamun and Seti I are bought at the valley entrance. A licensed guide knows which tombs are open that day.', fonti: ['egymon', 'articolo', 'osm'] },
        { nome: 'Temple of Hatshepsut (Deir el-Bahari)', biglietto: '440 EGP', gps: [25.73784, 32.60767], fonti: ['egymon', 'osm'] },
        { nome: 'Valley of the Queens', biglietto: '220 EGP; Nefertari extra, if open', gps: [25.72772, 32.59276], nota: 'Check locally or with a Luxor agency whether the tomb of Nefertari is open.', fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor, West Bank, nights 15-17: guesthouses among the fields 25-40 €, small hotels with a pool 50-90 €, Al Moudira for luxury.',
      costiNoti: ['Car with driver for the West Bank: 25-40 $'],
    },
    {
      numero: 16,
      titolo: 'Hot-air balloon, Medinet Habu, Deir el-Medina',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'At dawn the hot-air balloon flight, about forty minutes over temples and villages. Then the less crowded sites of the Theban necropolis: Medinet Habu, the temple of Ramesses III with reliefs still red and blue; Deir el-Medina, the village of the workers of the royal tombs, with their small painted tombs; the Ramesseum and the Tombs of the Nobles. Free afternoon by the pool.',
      tratte: [],
      senzaStrada: 'All on the West Bank, a few kilometres from where you stay: car with driver or bicycle.',
      luoghi: [
        { nome: 'Medinet Habu', biglietto: '220 EGP', gps: [25.71768, 32.60224], fonti: ['egymon', 'osm'] },
        { nome: 'Deir el-Medina', biglietto: 'About 200-300 EGP (not on the online ticket office)', gps: [25.72838, 32.60104], fonti: ['articolo', 'osm'] },
        { nome: 'Ramesseum', gps: [25.72805, 32.61], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor, West Bank.',
      costiNoti: ['Hot-air balloon: 50-100 $ per person'],
      nota: 'In strong wind balloon flights are cancelled: book it for the first available day. Choose a reputable company, not the cheapest.',
    },
    {
      numero: 17,
      titolo: 'Day trip to Dendera and Abydos',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'Last day in Luxor, with a trip north. Dendera, an hour and a half away, has the Temple of Hathor with its cleaned, brightly coloured astronomical ceiling and decorated crypts. Abydos has the Temple of Seti I, with the finest reliefs of the New Kingdom and the list of kings. With the whole day and a driver you can do both; in the evening we were back in Luxor.',
      tratte: [
        { da: 'Luxor', a: 'Dendera', km: 75, minuti: 58, nelMioViaggio: 'an hour and a half' },
        { da: 'Dendera', a: 'Abydos', km: 103, minuti: 87 },
        { da: 'Abydos', a: 'Luxor', km: 169, minuti: 131, nelMioViaggio: 'three hours' },
      ],
      luoghi: [
        { nome: 'Temple of Hathor at Dendera', biglietto: '300 EGP', gps: [26.14194, 32.67023], fonti: ['egymon', 'osm'] },
        { nome: 'Temple of Seti I at Abydos', biglietto: '260 EGP', gps: [26.18484, 31.91942], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor, West Bank.',
      costiNoti: ['Car with driver for both: 80-120 $'],
      nota: 'The road goes through checkpoints: keep your passport with you.',
    },
    {
      numero: 18,
      titolo: 'From Luxor to Marsa Alam',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'Transfer to the Red Sea: first along the Nile to Edfu, then the Eastern Desert. We reached Marsa Alam in the early afternoon and checked in at the dive centre with certifications, logbook and insurance; there was still time for a check dive or a first snorkel on the reef in front of the resort.',
      tratte: [
        { da: 'Luxor', a: 'Edfu', km: 111, minuti: 82 },
        { da: 'Edfu', a: 'Marsa Alam', km: 225, minuti: 247, nelMioViaggio: '4-4.5 hours in all' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Marsa Alam, nights 18-20: resort with a reef and in-house diving 70-130 €; for divers, eco-lodges such as Wadi Lahami.',
      costiNoti: ['Private car Luxor-Marsa Alam: 100-150 $ per vehicle'],
      nota: 'At the dive centre bring your certification, logbook, dive insurance and a medical certificate if required. Packages of 6-10 dives cost less than single dives.',
    },
    {
      numero: 19,
      titolo: 'Diving: Abu Dabbab and the coastal reefs',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'Two or three dives on the coastal reefs. Abu Dabbab is a sandy bay with green turtles and, with luck, the dugong on the seagrass beds; you can also do it from the shore and it suits every level. The boat trips go to the reefs around Marsa Alam and Port Ghalib, with hard coral walls, Napoleon wrasse and moray eels. With the Open Water you stay within 18 metres, and here you miss almost nothing.',
      tratte: [{ da: 'Marsa Alam', a: 'Abu Dabbab', km: 36, minuti: 29 }],
      luoghi: [
        { nome: 'Abu Dabbab Bay', gps: [25.34314, 34.79354], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Marsa Alam.',
      costiNoti: ['Single dive: 35-55 $', '10-dive package: 300-400 $', 'Full equipment: 20-30 $ a day', 'Nitrox: surcharge per dive'],
    },
    {
      numero: 20,
      titolo: 'Elphinstone or Dolphin House',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'For divers with an Advanced certification and experience, Elphinstone: a long, narrow reef in open sea, with currents, vertical walls and, from October to December, oceanic whitetip sharks. For those who do not dive, or want to respect the no-fly interval, Dolphin House (Samadai), the horseshoe reef of the spinner dolphins, with limited numbers. The last dives must be done by the morning.',
      tratte: [],
      senzaStrada: 'Boat trip from the harbour or from the dive centre\'s jetty.',
      luoghi: [],
      mangiare: [],
      dormire: 'Marsa Alam.',
      costiNoti: ['Dolphin House with lunch: 40-60 $'],
      nota: 'You need at least 18-24 hours between the last dive and the flight. Before diving, ask the dive centre where the nearest hyperbaric chamber is: Viaggiare Sicuri recommends it.',
    },
    {
      numero: 21,
      titolo: 'Going home',
      racconto: 'Transfer to Marsa Alam (or Hurghada) airport and flight to Italy.',
      tratte: [{ da: 'Marsa Alam', a: 'Marsa Alam Airport (RMF)', km: 68, minuti: 52 }],
      luoghi: [{ nome: 'Marsa Alam Airport (RMF)', gps: [25.55673, 34.58622], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Arrive 3 hours early: checks at the entrance and at the gate. Coral, shells and sand are confiscated, and genuine antiquities may not be exported. Spend your last pounds.',
    },
  ],
  mappa: {
    percorso: ['Cairo', 'Alexandria', 'Marsa Matruh', 'Siwa'],
    ritorno: ['Siwa', 'Cairo', 'Aswan', 'Abu Simbel', 'Aswan', 'Kom Ombo', 'Edfu', 'Luxor', 'Marsa Alam'],
    legenda: 'Solid line: outward journey through the Western Desert to Siwa. Dashed line: back to Cairo, flight to Aswan, Abu Simbel, the Nile by boat to Luxor and the road to Marsa Alam. Coastlines and the Nile not drawn.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). In Cairo traffic can double them; in the desert the checkpoints add time.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documents, entry and permits',
      righe: [
        { voce: 'ID document', valore: 'Passport with at least 6 months\' validity on arrival. For Italian citizens travelling as tourists, the electronic identity card (CIE) valid for travel abroad is also accepted, with more than 6 months remaining and two passport photos, but with checkpoints, Siwa and the cruise the passport is much more practical. A CIE extended with the paper slip (cedolino) and the ATe form are not accepted.', fonti: ['vs', 'articolo'] },
        { voce: 'Visa', valore: 'On arrival at the airport, 30 $ since 1 March 2026 (Viaggiare Sicuri still says 25 $), or an e-visa on the official portal visa2egypt.gov.eg. Watch out for sites that imitate it.', fonti: ['vs', 'articolo'] },
        { voce: 'Checkpoints', valore: 'On the road to Siwa, to Abu Simbel and in Upper Egypt there are checkpoints that record passports: always keep yours to hand.', fonti: ['articolo'] },
        { voce: 'Great Sand Sea', valore: 'To go out into the dunes and the areas towards the Libyan border you need a permit, obtained through a licensed local operator, usually within 24 hours: you hand over your passport the evening before.', fonti: ['articolo', 'vs'] },
        { voce: 'Customs', valore: 'At most 1 bottle of spirits and 1 carton of cigarettes (another 3 can be bought within 24 hours at authorised duty-free shops). Foreign currency unrestricted below 10,000 $; at most 5,000 EGP.', fonti: ['vs'] },
        { voce: 'Drones', valore: 'Only with authorisation from the Ministry of Defence: without it, they are confiscated.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Recommended, with medical expenses and repatriation; divers also need specific dive insurance (such as DAN).', fonti: ['vs', 'articolo'] },
      ],
    },
    {
      titolo: 'Money and tickets',
      righe: [
        { voce: 'Currency', valore: 'Egyptian pound (EGP), about 58-62 EGP to the euro in October 2026: 600 EGP is about 10 €. Cruises, drivers and diving are often priced in dollars or euros.', fonti: ['articolo'] },
        { voce: 'Tickets', valore: 'The ticket offices at state-run sites accept cards only; tickets can also be bought on egymonuments.com. Students with an ISIC card pay half.', fonti: ['articolo', 'egymon'] },
        { voce: 'Luxor Pass', valore: 'Standard about 130 $ (without Seti I and Nefertari), premium about 250 $ (with the two tombs). Sold only in Cairo or Luxor, with your passport and two photos, in cash in dollars or euros. Worth it only if you stay many days in Luxor and want the paid tombs.', fonti: ['articolo'] },
        { voce: 'Cash', valore: 'Small notes for taxis, tips, toilets and markets: the change is often «not available». In Siwa you need cash for your whole stay.', fonti: ['articolo'] },
        { voce: 'Tips', valore: 'Roughly 10-20 EGP for toilets and small services, 50-100 EGP a day for the driver, 100-200 EGP a day for a guide, 15-25 $ per person for the cruise crew (envelope at reception at the end), 5-10 % of the cost for diving.', fonti: ['articolo'] },
      ],
    },
    {
      titolo: 'When to go',
      righe: [
        { voce: 'October-November', valore: 'The best period for the whole trip: Upper Egypt at 30-35 °C, Siwa pleasant, sea at 25-28 °C, oceanic whitetip sharks at Elphinstone. On 22 October Abu Simbel is packed and costs more.', fonti: ['articolo'] },
        { voce: 'December-February', valore: 'Sites cool, but nights close to 0 °C in Siwa; sea at 22-23 °C with wind, you need a 5-7 mm wetsuit. Christmas and New Year are the most expensive period.', fonti: ['articolo'] },
        { voce: 'March-April', valore: 'A good compromise, with the risk of sandy winds (khamsin). Ramadan 2027 roughly from 8 February to 9 March.', fonti: ['articolo'] },
        { voce: 'May-September', valore: 'Aswan, Luxor and Abu Simbel often over 40-45 °C; Siwa in summer is not recommended.', fonti: ['articolo'] },
      ],
    },
    {
      titolo: 'Cruise and diving',
      righe: [
        { voce: 'Ship or dahabiya', valore: 'I did the dahabiya. The classic ship (60-150 cabins, group guide often included) is the easiest to fit in and costs less. The sailing dahabiya (6-12 cabins, 4-5 nights) moors where the ships do not stop, but costs about double: 250-500 $ per person per night.', fonti: ['articolo'] },
        { voce: 'Certifications', valore: 'With the Open Water (18 metres) you can do Abu Dabbab, the shore reefs and many boat trips. For Elphinstone and the southern liveaboards you normally need the Advanced; for Brothers and Daedalus also at least 50 logged dives.', fonti: ['articolo'] },
        { voce: 'Marine park rules', valore: 'Gloves forbidden, no touching the coral and no feeding the fish; at some sites time limits and no night dives.', fonti: ['articolo'] },
        { voce: 'Before flying', valore: 'At least 18-24 hours between the last dive and the flight: the itinerary leaves the last afternoon free.', fonti: ['articolo'] },
      ],
    },
    {
      titolo: 'Common scams',
      righe: [
        { voce: 'Camels at Giza', valore: 'A low price to get on, a much higher one to get back to the entrance: agree the total, currency, duration and route beforehand, and pay at the end.' },
        { voce: '«It\'s closed»', valore: 'Whoever stops your taxi before the entrance saying you cannot get in from there wants to take you elsewhere. The official entrances are the signposted ones.' },
        { voce: 'Fake guides', valore: 'Real guides have a Ministry badge: better to book them through hotels or agencies with reviews.' },
        { voce: 'Shops', valore: 'Papyrus, perfume, alabaster and carpets: say at the start of the day that you do not want to go into any shop.' },
        { voce: 'Feluccas and carriages', valore: 'The price «per person» becomes «per person per hour»: clarify everything beforehand.' },
        { voce: 'Change', valore: 'Banknotes from other countries or «I have no change»: count your money on the spot and keep small notes.' },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Overall picture', valore: 'Stable situation and little petty crime in the tourist areas, but high alert. No demonstrations, no political statements, including on social media.', fonti: ['vs'] },
        { voce: 'Photos', valore: 'Photographing soldiers, police and security installations is forbidden.', fonti: ['vs'] },
        { voce: 'Roads', valore: 'Do not travel by car or coach at night; only licensed drivers and operators. Seatbelt in the back too.', fonti: ['vs', 'articolo'] },
        { voce: 'Areas to avoid', valore: 'Sinai outside the Sharm resorts and Saint Catherine, the borders with Libya, Sudan and Gaza, the desert off the tourist routes.', fonti: ['vs'] },
        { voce: 'Health', valore: 'Hepatitis A and B, tetanus and typhoid after consulting your doctor. Bottled water only, no ice. Dengue reported in Upper Egypt and on the southern Red Sea coast: insect repellent.', fonti: ['vs'] },
        { voce: 'Clothing', valore: 'Shoulders and knees covered outside the resorts, headscarf for women in the mosques; in Siwa covered even at the springs.', fonti: ['articolo'] },
        { voce: 'Time zone', valore: 'One hour ahead of Italian time almost all year round: since 2023 Egypt also has daylight saving time, from late April to late October.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Police', valore: '122', fonti: ['vs', 'uk'] },
      { voce: 'Ambulance', valore: '123', fonti: ['uk'] },
      { voce: 'Tourist police', valore: '126', fonti: ['uk'] },
      { voce: 'Fire brigade', valore: '180', fonti: ['uk'] },
      { voce: 'EgyptAir, call centre from Egypt', valore: '1717 from an Egyptian mobile', fonti: ['vs'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Cairo',
        cosa: 'Switchboard open 24 hours',
        indirizzo: 'Nile City Towers, North Tower, 21st floor, 2005 Corniche El Nil, Boulaq, Cairo',
        telefono: '+20 2 2794 3194 · +20 2 2794 3195 · ambasciata.cairo@esteri.it',
        web: 'ambilcairo.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Consular chancery',
        cosa: 'Passports and documents',
        indirizzo: 'Nile City Towers, South Tower, 7th floor, Cairo',
        telefono: '+20 2 2461 9680 · emergencies +20 100 669 0079 · consolare.cairo@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Honorary Consulate in Hurghada',
        cosa: 'Covers the African Red Sea coast, Marsa Alam included',
        indirizzo: 'Intercontinental area no. 11, Paradise Village, Hurghada',
        telefono: '+20 65 346508 · emergencies +20 111 080 6166 · hurgada.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Consular correspondent in Luxor',
        cosa: 'Francis Amin, for emergencies',
        telefono: '+20 122 340 3381',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Ospedale Italiano Umberto I', cosa: 'Cairo', indirizzo: '17 El Sarayat Street, Abbassia, Cairo', telefono: '+20 2 2674 0088', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Abbassia Fever Hospital', cosa: 'Cairo, public, infectious diseases', indirizzo: 'El-Abaseya, Emtedad Ramses, Cairo', telefono: '+20 2 2342 4025', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Siwa, Aswan, Luxor and Marsa Alam', cosa: 'No hospital with a verified number', stato: 'ufficiale', avviso: 'Ask your hotel or call 123. For divers: check the nearest hyperbaric chamber in advance.', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Tickets, visas, transport',
      voci: [
        { nome: 'Egypt Monuments', cosa: 'Official online ticket office for the sites', web: 'egymonuments.com', stato: 'ufficiale', fonti: ['egymon'] },
        { nome: 'Visa2Egypt', cosa: 'Official e-visa portal', web: 'visa2egypt.gov.eg', stato: 'ufficiale', fonti: ['articolo'] },
        { nome: 'EgyptAir', cosa: 'Domestic flights Cairo-Aswan and Aswan-Abu Simbel. Cairo office', telefono: '+20 2 2393 0381 · +20 2 2393 2836', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Abela Trains', cosa: 'Sleeper train with berths from Giza and Cairo Upper Egypt (Bashtil)', web: 'abelatrains.com', stato: 'non-provato', fonti: ['articolo'] },
        { nome: 'Uber · Careem', cosa: 'App taxis in Cairo and Luxor', stato: 'usato', fonti: ['articolo'] },
      ],
    },
    {
      gruppo: 'To book in advance',
      nota: 'The names of the Siwa operator, the dahabiya and the dive centre were not noted on the trip: choose them on the basis of recent reviews and ask in writing what is included.',
      voci: [
        { nome: 'Grand Egyptian Museum', cosa: 'Timed-slot ticket, online only', stato: 'ufficiale', fonti: ['articolo'] },
        { nome: 'Licensed operator in Siwa', cosa: '4x4 and permit for the Great Sand Sea', stato: 'usato', avviso: 'Name not noted: ask the operator about permit times and costs.', fonti: ['articolo'] },
        { nome: 'Aswan-Luxor cruise', cosa: 'Three nights on a dahabiya (or classic ship); months in advance for October-November and Christmas', stato: 'usato', fonti: ['articolo'] },
        { nome: 'Dive centre in Marsa Alam', cosa: 'Package of 6-10 dives, Elphinstone only with Advanced', stato: 'usato', fonti: ['articolo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'International flights' },
      { voce: 'Visa', costo: '30 $' },
      { voce: 'Site tickets', costo: '180-240 €', nota: 'plus 55-60 € with Seti I and the inside of Khufu\'s pyramid; Nefertari extra, if open' },
      { voce: 'Flight Cairo-Aswan', costo: '70-140 €' },
      { voce: 'Drivers and transfers', costo: '300-450 €', nota: 'per person, for two' },
      { voce: 'Nile cruise, 3 nights', costo: '400-1,000 $', nota: 'classic ship; the dahabiya costs 250-500 $ per person per night' },
      { voce: 'Siwa and desert excursion', costo: '60-150 €' },
      { voce: 'Accommodation outside the cruise', costo: '40-100 €', nota: 'per room per night' },
      { voce: 'Diving', costo: '300-450 €', nota: '6-8 dives with equipment' },
      { voce: 'Meals', costo: '10-25 €', nota: 'per day, outside the cruise and resorts' },
      { voce: 'Tips', costo: '80-130 €', nota: 'whole trip' },
      { voce: 'SIM or eSIM' },
    ],
    nota: 'Indicative figures from October 2026, from my article. In total, 2,300-3,500 € per person for two travelling together, international flights excluded.',
    cambio: 'Reference exchange rate: 1 € ≈ 60 EGP (October 2026).',
    cambioFonti: ['articolo'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Passport with 6 months\' validity', '30 $ in cash for the visa', 'GEM ticket booked', 'Photocopy of your passport', 'Health and dive insurance', 'Certification card and logbook', 'Credit card', 'Cash for Siwa and small notes'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Long trousers and long-sleeved tops', 'Scarf for the mosques', 'Hat and sunglasses', 'Comfortable closed shoes', 'Warm jacket for the nights in the desert', 'Sweatshirt for the balloon and the ship\'s deck', 'Swimsuit, T-shirt and shorts for the Siwa springs', 'Shorty wetsuit, or 5-7 mm from December to March'],
    },
    {
      gruppo: 'Health and tech',
      voci: ['Mosquito repellent', 'Reef-safe sunscreen', 'Anti-diarrhoea tablets and rehydration salts', 'Mask and fins', 'Head torch', 'Power bank', 'No drone'],
    },
  ],
  lingua: {
    nome: 'Egyptian Arabic, transliterated',
    pronuncia: 'In Egyptian Arabic «g» is hard (gamal, camel) and «q» often becomes a pause. «kh» like the Spanish jota (the «ch» in Scottish «loch»). English is spoken in tourist places; in Siwa people also speak Siwi, a Berber language.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello', loc: 'as-salāmu ʿalaykum' },
        { it: 'Welcome', loc: 'ahlan wa sahlan' },
        { it: 'Thank you', loc: 'shukran' },
        { it: 'Please', loc: 'min faḍlak' },
        { it: 'Yes · No', loc: 'aywa · laʾ' },
        { it: 'OK', loc: 'māshi' },
        { it: 'God willing', loc: 'inshallah' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'How much is it?', loc: 'bikam?' },
        { it: 'Too expensive', loc: 'ghāli awi' },
        { it: 'No thank you', loc: 'laʾ shukran', nota: 'to be repeated calmly' },
        { it: 'That\'s enough', loc: 'khalāṣ' },
        { it: 'Where is…?', loc: 'fēn…?' },
        { it: 'Slowly, slowly', loc: 'shwaya shwaya' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'mayya' },
        { it: 'Tea', loc: 'shāy' },
        { it: 'The bill', loc: 'il-ḥisāb' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'ilḥaʾūni!' },
        { it: 'Doctor', loc: 'doktōr' },
        { it: 'Hospital', loc: 'mustashfa' },
        { it: 'Police', loc: 'bulīs' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'wāḥid' },
    { it: '2', loc: 'itnēn' },
    { it: '3', loc: 'talāta' },
    { it: '4', loc: 'arbaʿa' },
    { it: '5', loc: 'khamsa' },
    { it: '10', loc: 'ʿashara' },
    { it: '20', loc: 'ʿishrīn' },
    { it: '100', loc: 'miyya' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/egitto-completo' },
    { titolo: 'Egypt, the country page', path: '/destinazioni/egitto' },
    { titolo: 'Cairo', path: '/destinazioni/egitto/cairo' },
    { titolo: 'The pyramids', path: '/destinazioni/egitto/piramidi' },
    { titolo: 'Siwa', path: '/destinazioni/egitto/siwa' },
    { titolo: 'Aswan and Abu Simbel', path: '/destinazioni/egitto/assuan-abu-simbel' },
    { titolo: 'Luxor', path: '/destinazioni/egitto/luxor' },
    { titolo: 'The Red Sea', path: '/destinazioni/egitto/mar-rosso' },
  ],
  consultate: 'Site prices consulted on 30 October 2026; emergencies and entry rules on 2 November 2026. Before paying, always check the official source.',
  nonVerificato: [
    'Prices for Tutankhamun, Seti I and the inside of Khufu\'s pyramid: they are not on the online ticket office, figures from 2026 guidebooks',
    'Tomb of Nefertari: open or closed in 2026 depending on the source, no official price',
    'Luxor Pass: prices from guidebooks, not from a ministry source',
    'Cost of the e-visa (25 or 30 $, sources disagree)',
    'Prices of the Bibliotheca Alexandrina, Deir el-Medina and Shali: not on the online ticket office',
    'Times and costs of the Great Sand Sea permit',
    'Site opening hours other than the Giza opening time',
    'Hospitals with a phone number outside Cairo; location of the hyperbaric chambers',
    'Prices of drivers, cruises, balloons and diving: indicative',
    'Names of hotels, dahabiya, Siwa operator and dive centre: not noted',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Egypt country page (updated 21 Jul 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/EGY.json' },
    { id: 'uk', titolo: 'UK Foreign Office, Egypt: getting help', url: 'https://www.gov.uk/foreign-travel-advice/egypt/getting-help' },
    { id: 'egymon', titolo: 'Egypt Monuments, official ticket office (prices as of 30 Oct 2026)', url: 'https://egymonuments.com' },
    { id: 'articolo', titolo: 'Make It Yours World, Complete Egypt in 21 days (checks of 30 Oct 2026: GEM, visa, Abela Trains, Luxor Pass)', url: 'https://makeityoursworld.vercel.app/viaggi/egitto-completo' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates, Photon geocoder)', url: 'https://photon.komoot.io' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
