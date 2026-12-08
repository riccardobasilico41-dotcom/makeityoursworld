import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/arabia-saudita-itinerario.ts.
 *
 * PDF guide «Saudi Arabia». The story comes from
 * src/content/viaggi/22-arabia-saudita-itinerario.md and the website pages.
 * Emergencies, embassy, consulate, entry rules and safety were
 * rechecked on 2 Nov 2026 on Viaggiare Sicuri and the British Foreign Office.
 * Note: since July 2026 Viaggiare Sicuri advises against the province of Aseer
 * (Days 9-11), and the guide says so at the start and on the pages of those days.
 *
 * Distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: src/content/mappe/coordinate.ts and OpenStreetMap (Photon).
 */

export const guidaArabiaSaudita: Guida = {
  slug: 'arabia-saudita-itinerario',
  tripSlug: 'arabia-saudita-itinerario',
  paese: 'Saudi Arabia',
  titolo: 'Saudi Arabia',
  sottotitolo: 'Jeddah, Hegra and AlUla, Riyadh and Diriyah, the Edge of the World and the Asir mountains. Twelve days with three domestic flights.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I did this trip with friends in March, on a tourist visa, in twelve days and with three domestic flights: Jeddah and its old town, AlUla with Hegra, Riyadh with Diriyah and the Edge of the World, then the Asir mountains.',
    'First of all, a warning that did not apply on my trip. Since July 2026 Viaggiare Sicuri, the Italian Foreign Ministry\'s travel advice service, recommends not going to the provinces of Jazan, Najran and Aseer, hit by Houthi attacks. Abha, Rijal Almaa and Habala (Days 9-11) are in the province of Aseer: today I would not do those three days again. Check the advice before you leave.',
    'Here you will find the roads and flights, the places with coordinates, the country\'s rules (visa, alcohol, dress, photos), the emergency numbers, and the Italian Consulate in Jeddah and Embassy in Riyadh. Saudi Arabia changes its rules faster than any guide: for Hegra and Diriyah, take prices and opening hours from the official website.',
  ],
  cosaInPiu: [
    'A page for each day with flights, roads, kilometres and coordinates',
    'The Viaggiare Sicuri warning on Asir and the border areas, updated to September 2026',
    'Tourist visa or free stopover visa: which one you need',
    'Rules on alcohol, Mecca, dress, photos and Ramadan',
    'Emergency numbers, the Italian Consulate General in Jeddah and Embassy in Riyadh with their on-call mobiles',
    'Packing list and Arabic phrasebook',
  ],
  tappe: [
    { nome: 'Jeddah', gps: [21.48604, 39.1877], giorno: 'Day 1 · Day 2', etichetta: 'sinistra' },
    { nome: 'AlUla · Hegra', gps: [26.62558, 37.91479], giorno: 'Days 3-5', etichetta: 'sinistra' },
    { nome: 'Riyadh', gps: [24.64714, 46.7107], giorno: 'Day 6 · Day 7', etichetta: 'destra' },
    { nome: 'Edge of the World', gps: [24.95004, 46.00264], giorno: 'Day 8', etichetta: 'sopra' },
    { nome: 'Abha · Asir', gps: [18.21643, 42.50436], giorno: 'Days 9-11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Jeddah',
      paginaSito: '/destinazioni/arabia-saudita/jeddah',
      racconto:
        'We landed at King Abdulaziz (JED). An easy evening on the Corniche, with the jet of King Fahd\'s Fountain, and a fish dinner. On Thursday evenings families spread carpets on the grass, light barbecues and stay until midnight.',
      tratte: [{ da: 'King Abdulaziz Airport (JED)', a: 'Al-Balad', km: 23, minuti: 24, mezzo: 'taxi, Uber or Careem' }],
      luoghi: [
        { nome: 'King Fahd\'s Fountain, Corniche', gps: [21.51566, 39.14505], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Near Al-Balad for the historic part, or on the Corniche for the sea. The city is spread out: location matters. Hotel name not noted.',
      nota: 'There is no alcohol in any hotel and bringing it in is a serious crime: do not pack any.',
    },
    {
      numero: 2,
      titolo: 'Al-Balad',
      paginaSito: '/destinazioni/arabia-saudita/jeddah',
      racconto:
        'Morning in the new districts or at the sea, afternoon in Al-Balad: coral-stone tower houses with rawashin, the carved teak façades that came from India on the pilgrims\' ships. By day it is dusty and full of scaffolding, then in the last hour of light everything changes. Worth seeing: Nassif House, with its ramp for camels, and the Al-Alawi souq.',
      tratte: [],
      senzaStrada: 'Al-Balad is explored on foot. To get there, taxi or app.',
      luoghi: [
        {
          nome: 'Al-Balad, historic Jeddah (UNESCO)',
          gps: [21.48604, 39.1877],
          biglietto: 'The district is free; the house-museums have modest tickets (prices not verified)',
          fonti: ['osm'],
        },
        {
          nome: 'Nassif House (Bayt Nassif)',
          gps: [21.48396, 39.18767],
          nota: 'Opening hours and ticket not verified: ask on site.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Jeddah.',
    },
    {
      numero: 3,
      titolo: 'Flight to AlUla',
      paginaSito: '/destinazioni/arabia-saudita/alula',
      racconto:
        'Domestic flight to AlUla (ULH), about an hour and a half; the alternative is seven hours by road. Afternoon in the mud-brick old town below the citadel and Elephant Rock at sunset, the evening gathering spot with fires lit and seats in the sand.',
      tratte: [
        { da: 'Jeddah (JED)', a: 'AlUla (ULH)', km: 547, minuti: 90, mezzo: 'flight', nelMioViaggio: 'about 1 hour and a half; by car about 7 hours' },
      ],
      luoghi: [
        { nome: 'AlUla Old Town', gps: [26.62558, 37.91479], fonti: ['osm'] },
        { nome: 'Elephant Rock (Jabal al-Fil)', gps: [26.68934, 37.98155], nota: 'Go at sunset.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'AlUla, to be booked well in advance: few places and expensive. Here you need a rental car, with an International Driving Permit.',
    },
    {
      numero: 4,
      titolo: 'Hegra',
      paginaSito: '/esperienze/arabia-saudita/hegra-alula',
      racconto:
        'The reason for the trip. You can only enter Hegra on a guided tour with limited places, on the site\'s buses with a rawi, a local storyteller. A hundred and eleven Nabataean tombs carved into the sandstone, with the inscriptions above the doorways still legible. Qasr al-Farid, left unfinished, shows that they carved from the top down.',
      tratte: [{ da: 'AlUla Airport', a: 'Hegra', km: 54, minuti: 69 }],
      luoghi: [
        {
          nome: 'Hegra (Al-Hijr), UNESCO',
          gps: [26.79136, 37.95989],
          biglietto: 'Guided tour only, to be booked online weeks in advance (price not verified)',
          nota: 'Book Hegra before the flights: the whole itinerary revolves around that date.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'AlUla.',
    },
    {
      numero: 5,
      titolo: 'Jabal Ikmah, Dadan and the oasis',
      paginaSito: '/destinazioni/arabia-saudita/alula',
      racconto:
        'Jabal Ikmah early in the morning, with low light on the hundreds of inscriptions in Dadanitic, Lihyanite, Nabataean and ancient Arabic. Then Dadan, a capital older than Hegra, with tombs cut high into the cliff face. The afternoon in the AlUla oasis, among the palms, buying dates from the growers.',
      tratte: [],
      senzaStrada: 'Short drives within the AlUla valley.',
      luoghi: [
        { nome: 'Jabal Ikmah', gps: [26.6856, 37.903], nota: 'Early in the morning. Access and opening hours not verified.', fonti: ['osm'] },
        { nome: 'Dadan', nota: 'Coordinates not verified: it is in the valley north of the old town.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'AlUla.',
    },
    {
      numero: 6,
      titolo: 'Flight to Riyadh, National Museum and Masmak',
      paginaSito: '/destinazioni/arabia-saudita/riyadh-diriyah',
      racconto:
        'AlUla-Riyadh flight, about two hours. We stayed in the centre, towards Olaya or King Fahd Road. The afternoon at the National Museum, to see before Diriyah, then Masmak, the mud fortress among the skyscrapers from which Ibn Saud\'s reconquest began in 1902.',
      tratte: [
        { da: 'AlUla (ULH)', a: 'Riyadh (RUH)', km: 877, minuti: 120, mezzo: 'flight', nelMioViaggio: 'about 2 hours' },
        { da: 'National Museum', a: 'Masmak', km: 3, minuti: 4 },
      ],
      luoghi: [
        { nome: 'National Museum of Saudi Arabia', gps: [24.64714, 46.7107], nota: 'Opening hours and ticket not verified.', fonti: ['osm'] },
        { nome: 'Masmak Fort', gps: [24.63125, 46.71333], nota: 'Opening hours not verified.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Riyadh, Olaya or King Fahd Road area. Without Uber or Careem you cannot get around: the city stretches for tens of kilometres.',
    },
    {
      numero: 7,
      titolo: 'Diriyah',
      paginaSito: '/destinazioni/arabia-saudita/riyadh-diriyah',
      racconto:
        'Free morning: the Al-Zal souq, Deira, the Kingdom Centre skybridge. Late afternoon in Diriyah, the first capital of the Saud family, all mud brick and straw, destroyed by the Ottomans in 1818 and a UNESCO World Heritage Site since 2010. In the last hour of light the mud turns from ochre to orange.',
      tratte: [
        { da: 'National Museum', a: 'Diriyah (At-Turaif)', km: 22, minuti: 22, mezzo: 'taxi or app' },
      ],
      luoghi: [
        { nome: 'Kingdom Centre, skybridge', gps: [24.71135, 46.67441], nota: 'Ticket and opening hours not verified.', fonti: ['osm'] },
        { nome: 'Diriyah, At-Turaif (UNESCO)', gps: [24.733, 46.57338], biglietto: 'Entry ticket including the museums inside (price not verified)', nota: 'Go in the late afternoon: at midday the mud reflects the glare.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Riyadh.',
    },
    {
      numero: 8,
      titolo: 'The Edge of the World',
      paginaSito: '/destinazioni/arabia-saudita/riyadh-diriyah',
      racconto:
        'An hour and a half from Riyadh, the last half hour on a dirt track, with a 4x4 and a driver. At the top of the Tuwaiq escarpment there is a three-hundred-metre drop and then the plain stretching into the haze: no railing, no ticket office. We went in the afternoon and stayed for sunset, knowing that the drive back on the track is done in the dark.',
      tratte: [{ da: 'Riyadh, centre', a: 'Edge of the World', km: 122, minuti: 234, mezzo: '4x4 with driver', nelMioViaggio: 'about 1 hour and a half, the last half hour on a dirt track' }],
      luoghi: [
        {
          nome: 'Edge of the World (Jebel Fihrayn)',
          gps: [24.95004, 46.00264],
          biglietto: 'Free',
          nota: 'The edge is crumbly rock with no protection. No signs, patchy signal: do not go alone.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Riyadh.',
      costiNoti: ['Trip with 4x4 and driver: 300-600 SAR per person (prices from my trip)'],
      nota: 'The OSRM time is long because it follows the tracks: rely on the driver\'s estimate.',
    },
    {
      numero: 9,
      titolo: 'Flight to Abha (advised against today)',
      paginaSito: '/destinazioni/arabia-saudita/abha-asir',
      racconto:
        'Flight to Abha (AHB), about an hour and a half. Above 2,000 metres: green mountains, mist, terraces. The afternoon among the painted houses and the market; qatt asiri, the colourful patterns painted by women on interior walls, is UNESCO intangible heritage.',
      tratte: [{ da: 'Riyadh (RUH)', a: 'Abha (AHB)', km: 856, minuti: 90, mezzo: 'flight', nelMioViaggio: 'about 1 hour and a half' }],
      luoghi: [{ nome: 'Abha Airport (AHB)', gps: [18.24166, 42.65377], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Abha, ordinary city accommodation and modest prices.',
      nota: 'Since July 2026 Viaggiare Sicuri recommends not going to the province of Aseer, where Abha is. Before booking these three days, check the updated advice.',
    },
    {
      numero: 10,
      titolo: 'Rijal Almaa and Habala (advised against today)',
      paginaSito: '/destinazioni/arabia-saudita/abha-asir',
      racconto:
        'A day at Rijal Almaa, the multi-storey village of stone and quartz with the museum in the restored houses. In the afternoon a drive round the mountain villages to Habala, on the escarpment, which once could only be reached by rope ladders.',
      tratte: [{ da: 'Abha', a: 'Rijal Almaa', km: 51, minuti: 49 }],
      luoghi: [
        { nome: 'Rijal Almaa', gps: [18.21249, 42.27334], nota: 'Museum opening hours not verified.', fonti: ['osm'] },
        { nome: 'Habala', gps: [18.03064, 42.85352], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Abha.',
      nota: 'Province of Aseer: the Viaggiare Sicuri warning on Day 9 applies.',
    },
    {
      numero: 11,
      titolo: 'The Asir mountains (advised against today)',
      paginaSito: '/destinazioni/arabia-saudita/abha-asir',
      racconto:
        'The slow day: the Asir cable car, the trails on Jebel Sawda, the highest point in the country, and the livestock and flower market, where the sellers wear garlands on their heads. Asir honey is expensive; areeka is bread with honey and clarified butter.',
      tratte: [],
      senzaStrada: 'A drive around Abha.',
      luoghi: [],
      mangiare: [],
      dormire: 'Abha.',
      nota: 'The border area with Yemen is to be avoided in any case.',
    },
    {
      numero: 12,
      titolo: 'Going home',
      racconto: 'Flight from Abha with a connection in Jeddah or Riyadh, and home. If you skip Asir, the flight home leaves directly from Riyadh.',
      tratte: [],
      senzaStrada: 'Flight with a connection.',
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Jeddah', 'AlUla', 'Riyadh', 'Edge'],
    ritorno: ['Riyadh', 'Abha'],
    legenda: 'Solid line: Jeddah, AlUla and Riyadh (domestic flights) with the trip to the Edge of the World. Dashed line: Asir, advised against today by Viaggiare Sicuri.',
    notaTempi: 'Flight legs show the straight-line kilometres between airports and the times noted on my trip. Road legs: OSRM on OpenStreetMap, without traffic.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' remaining validity.', fonti: ['vs'] },
        { voce: 'Tourist visa', valore: 'Online at visa.visitsaudi.com, to be done before leaving (there is also a visa on arrival at Riyadh and Jeddah for Schengen residents). On my trip it cost about 535 SAR, insurance included, valid for one year with multiple entries.', fonti: ['vs'] },
        { voce: 'Stopover visa', valore: 'Free with a Saudia or flynas ticket: 4 days within 3 months. Enough for Jeddah and AlUla, not for this trip.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Compulsory. The one offered with the visa may not cover a hospital stay: check your cover.', fonti: ['vs'] },
        { voce: 'Driving licence', valore: 'You need an International Driving Permit (Geneva 1949), also to rent a car.', fonti: ['vs'] },
        { voce: 'Items', valore: 'Symbols of other religions (crosses, Bibles) are usually stopped at the border; pornographic material is banned, catalogues included.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Rules that matter',
      righe: [
        { voce: 'Alcohol', valore: 'Importing, producing, possessing and drinking it is banned everywhere. Very harsh penalties.', fonti: ['vs'] },
        { voce: 'Mecca and Medina', valore: 'Mecca is off limits to non-Muslims, with compulsory exits on the road and checkpoints. In Medina the area of the Prophet\'s Mosque is off limits.', fonti: ['vs'] },
        { voce: 'Dress', valore: 'Foreigners are asked to dress respectfully: shoulders and knees covered, no tight clothes. Foreign women are not required to wear the abaya.', fonti: ['vs'] },
        { voce: 'Photos', valore: 'Always ask before photographing people, women in particular, and accept a no.' },
        { voce: 'Speech', valore: 'Criticism of Islam, the clergy and the royal family is not allowed.', fonti: ['vs'] },
        { voce: 'Ramadan', valore: 'Stricter than in the rest of the Gulf: during the day eating and drinking in public is banned for everyone. In 2027 it is expected to start around 8 February.', fonti: ['ramadan'] },
      ],
    },
    {
      titolo: 'Safety (Viaggiare Sicuri, September 2026)',
      righe: [
        { voce: 'Advised against', valore: 'The provinces of Jazan, Najran and Aseer (Abha) and the border with Yemen: since July 2026 Houthi attacks on energy facilities, with people injured.', fonti: ['vs'] },
        { voce: 'Other areas', valore: 'The borders with Iraq and Bahrain, the Qatif area. The 20 km strip along the northern border is off limits.', fonti: ['vs'] },
        { voce: 'In general', valore: 'Public order is under control, but the risk of terrorism cannot be ruled out: keep away from mosques on Fridays and during holidays, keep your phone on, follow the Civil Defence «early warning» alerts.', fonti: ['vs'] },
        { voce: 'Register', valore: 'For Italian citizens: tell the Consulate in Jeddah (anagrafe.gedda@esteri.it) you are there, with dates and address, and register on Dove siamo nel mondo.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money, phone, climate',
      righe: [
        { voce: 'Currency', valore: 'Saudi riyal (SAR). Cards and contactless everywhere in the cities, taxis included; cash for souqs and villages.', fonti: ['vs'] },
        { voce: 'Phone', valore: 'Good coverage along the main roads; WhatsApp calls work, unlike in the Emirates and Qatar.' },
        { voce: 'Time zone', valore: '2 hours ahead of Italy in winter, 1 in summer.', fonti: ['vs'] },
        { voce: 'Climate', valore: 'From November to March; in summer Riyadh goes above 50 degrees and Jeddah is extremely humid. We went in March and it was already hot during the day.', fonti: ['vs'] },
        { voce: 'Water', valore: 'Tap water is not drinkable.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (single number)', valore: '911', fonti: ['uk-sau'] },
      { voce: 'Without a Saudi SIM', valore: '112', fonti: ['uk-sau'] },
      { voce: 'Police · Fire brigade · Ambulance', valore: '999 · 998 · 997', fonti: ['vs'] },
    ],
    ambasciata: [
      {
        nome: 'Consulate General of Italy in Jeddah',
        cosa: 'Covers Jeddah, Mecca, Medina, Asir, Jazan, Najran and the north',
        indirizzo: 'Prince Faisal Bin Fahad Street, building 6535, Al Shati, Jeddah',
        telefono: '+966 12 642 1451 · emergencies +966 50 667 8310 · anagrafe.gedda@esteri.it',
        stato: 'ufficiale',
        avviso: 'Open to the public Sun-Thu 9:30-13:00. AlUla is in the Medina district, so it falls under Jeddah.',
        fonti: ['vs'],
      },
      {
        nome: 'Embassy of Italy in Riyadh',
        cosa: 'Covers Riyadh and the rest of the Kingdom',
        indirizzo: '3639 Al Adamri Street, Diplomatic Quarter, Riyadh 11693',
        telefono: '+966 11 488 1212 · emergencies +966 50 525 4792 · riad.consolare@esteri.it',
        web: 'ambriad.esteri.it',
        stato: 'ufficiale',
        avviso: 'Open to the public Sun-Thu 9:30-12:00.',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Hospitals', cosa: 'No hospital with a verified number', stato: 'ufficiale', avviso: 'Saudi facilities are of Western standard, with many private hospitals for foreigners where you pay. Call 911 or ask your hotel.', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Agencies and transport',
      voci: [
        { nome: 'Visit Saudi, visas', cosa: 'Electronic tourist visa', web: 'visa.visitsaudi.com', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Saudia · flynas', cosa: 'Domestic flights and free stopover visa', web: 'saudia.com · flynas.com', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Uber · Careem', cosa: 'App taxis in the cities', stato: 'ufficiale', avviso: 'Information from my trip.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Jeddah and back' },
      { voce: 'Tourist visa', costo: 'about 535 SAR', nota: 'on my trip, insurance included' },
      { voce: 'Domestic flights (3)' },
      { voce: 'Hotel Jeddah (2 nights)' },
      { voce: 'Hotel AlUla (3 nights)', nota: 'the most expensive' },
      { voce: 'Hegra, guided tour' },
      { voce: 'Rental car in AlUla' },
      { voce: 'Hotel Riyadh (3 nights)' },
      { voce: 'Diriyah, At-Turaif' },
      { voce: 'Edge of the World by 4x4', costo: '300-600 SAR', nota: 'per person' },
      { voce: 'Abha and Asir (if you go)' },
      { voce: 'Uber and Careem' },
      { voce: 'Meals' },
      { voce: 'Dates and honey' },
    ],
    nota: 'My notes only have the prices of the visa and the Edge of the World trip: you fill in the rest.',
  },
  valigia: [
    {
      gruppo: 'Documents',
      voci: ['Passport with 6 months\' validity', 'Printed visa', 'Health insurance', 'International Driving Permit', 'Hegra booking', 'Contactless credit card'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Light long trousers', 'Tops with sleeves, not tight', 'Warm layer for desert evenings', 'Jacket and layers for Asir (cold and mist in winter)', 'Comfortable closed shoes', 'Hat'],
    },
    {
      gruppo: 'Backpack and tech',
      voci: ['Water bottle', 'Sunscreen', 'Power bank', 'Offline maps', 'Universal adapter', 'Torch for the drive back from the Edge of the World', 'No alcohol and no religious items on show'],
    },
  ],
  lingua: {
    nome: 'Arabic, transliterated',
    pronuncia: 'English works in hotels, airports and with young people. Simplified transcription, with vowels read as in Italian. «kh» like the Spanish jota (the «ch» in Scottish «loch»), «ʿ» is a throat sound.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello', loc: 'as-salāmu ʿalaykum', nota: 'reply: wa ʿalaykum as-salām' },
        { it: 'Welcome', loc: 'ahlan wa sahlan' },
        { it: 'Thank you', loc: 'shukran' },
        { it: 'You\'re welcome', loc: 'ʿafwan' },
        { it: 'Please', loc: 'min faḍlak' },
        { it: 'Yes · No', loc: 'naʿam · lā' },
        { it: 'May I take a photo?', loc: 'mumkin ṣūra?' },
        { it: 'God willing', loc: 'inshallah' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'wēn…?' },
        { it: 'How much is it?', loc: 'bikam?' },
        { it: 'Dates', loc: 'tamr' },
        { it: 'That\'s enough', loc: 'bas' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'moya' },
        { it: 'Arabic coffee', loc: 'gahwa' },
        { it: 'The bill, please', loc: 'al-ḥisāb min faḍlak' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'sāʿidni!' },
        { it: 'Hospital', loc: 'mustashfa' },
        { it: 'Police', loc: 'shurṭa' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'wāḥid' },
    { it: '2', loc: 'ithnēn' },
    { it: '3', loc: 'thalātha' },
    { it: '4', loc: 'arbaʿa' },
    { it: '5', loc: 'khamsa' },
    { it: '10', loc: 'ʿashara' },
    { it: '100', loc: 'miya' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/arabia-saudita-itinerario' },
    { titolo: 'Saudi Arabia, the country page', path: '/destinazioni/arabia-saudita' },
    { titolo: 'Jeddah', path: '/destinazioni/arabia-saudita/jeddah' },
    { titolo: 'AlUla and Hegra', path: '/destinazioni/arabia-saudita/alula' },
    { titolo: 'Hegra, Petra without the queues', path: '/esperienze/arabia-saudita/hegra-alula' },
    { titolo: 'Riyadh and Diriyah', path: '/destinazioni/arabia-saudita/riyadh-diriyah' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Saudi Arabia changes its rules often: check Viaggiare Sicuri and the official websites before you leave.',
  nonVerificato: [
    'Prices and opening hours of Hegra, Diriyah, the National Museum, Masmak, Nassif House and the Kingdom Centre: the official websites could not be read',
    'Current cost of the tourist visa: the price is the one from my trip',
    'Coordinates of Dadan',
    'Hospitals with a phone number in Jeddah, AlUla, Riyadh and Abha',
    'Hotel names: not noted',
    'Length of the domestic flights: times from my trip; kilometres are straight-line distances',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri, Saudi Arabia page (updated 21 Sep 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/SAU.json' },
    { id: 'uk-sau', titolo: 'UK Foreign Office, Saudi Arabia: getting help', url: 'https://www.gov.uk/foreign-travel-advice/saudi-arabia/getting-help' },
    { id: 'ramadan', titolo: 'Timeanddate, start of Ramadan 2027', url: 'https://timeanddate.com/holidays/morocco/ramadan-begins' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates, Photon geocoder)', url: 'https://photon.komoot.io' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
