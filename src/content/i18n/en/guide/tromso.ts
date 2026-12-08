import type { Guida } from '@/content/guide/types'
import {
  ambasciataOslo,
  documentiNorvegia,
  fontiNorvegia,
  frasarioNorvegia,
  guidaNorvegia,
  linguaNorvegia,
  numeriEmergenzaNorvegia,
  numeriNorvegia,
  saluteNorvegia,
  sicurezzaNorvegia,
  soldiNorvegia,
  telefonoNorvegia,
} from './lofoten-estate-2025'

/**
 * English translation of src/content/guide/tromso.ts.
 *
 * PDF guide «Tromsø: the Arctic capital». The story comes from
 * src/content/viaggi/15-tromso.md: a trip Rick made in January 2026, of which
 * few direct memories remain. The first person is only for the confirmed ones
 * (the two aurora outings, his opinion of the dog sledding, the activities
 * done); the rest is written impersonally.
 *
 * The country sections (documents, money, emergencies, phrasebook) come from
 * the Lofoten guide (English version). Prices and opening hours checked on
 * 2 Dec 2026 on the websites of Visit Tromsø, the museums and the cable car.
 * ECB exchange rate of 2 Dec 2026. Distances: OSRM on OpenStreetMap.
 * Coordinates: OpenStreetMap, from the site's Tromsø page.
 */

export const guidaTromso: Guida = {
  slug: 'tromso',
  tripSlug: 'tromso',
  paese: 'Norway',
  titolo: 'Tromsø',
  sottotitolo: 'Five winter days in the Arctic capital: aurora chasing by minibus, huskies, reindeer with a Sami guide, the Arctic Cathedral and the cable car. Prices, opening hours and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I went to Tromsø in January 2026, with friends, for five days with a single base in the centre. What I have left of that trip is more flashes than a diary: the biting cold as soon as we got off the plane, the darkness of the polar night broken by the city lights, the aurora seen moving across the sky for the first time.',
    'The activities, though, I remember well: aurora chasing, husky sledding, half a day with reindeer and a Sami guide. Here are the prices, opening hours and addresses to organise them, plus the city to see between one outing and the next.',
    'I rechecked everything in December 2026. Excursion prices change during the season: the figures are «from» prices, so always check the operator\'s website.',
  ],
  cosaInPiu: [
    'Checked 2026 prices: cable car 645 NOK, Polaria 395, Polar Museum 130, Arctic Cathedral 90',
    'Aurora, huskies and reindeer: what they really cost in 2026, where they leave from, what is included',
    'Tromsø Pass: is it worth it on this itinerary?',
    'Winter driving, polar night, clothing: what to know before you go',
    'Embassy of Italy, honorary vice consulate in Tromsø, hospital and out-of-hours doctor',
  ],
  tappe: [
    { nome: 'Tromsø Airport', gps: [69.6833, 18.9189], giorno: 'Day 1 · Day 5', etichetta: 'sinistra' },
    { nome: 'Storgata', gps: [69.64874, 18.95676], giorno: 'Days 1-5', etichetta: 'sinistra' },
    { nome: 'Polar Museum', gps: [69.65221, 18.96343], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Polaria', gps: [69.6437, 18.9501], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Arctic Cathedral', gps: [69.6482, 18.9871], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Fjellheisen', gps: [69.64096, 18.98724], giorno: 'Day 1', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival, the Arctic Cathedral and the cable car',
      paginaSito: '/destinazioni/norvegia/tromso',
      racconto:
        'Once we landed, we settled in the centre. The first walk is on foot between Storgata, the pedestrian street of shops, bars and restaurants, and the harbour. Then the bridge to the Arctic Cathedral, the symbol of the city: white, shaped like an iceberg, with one of the largest mosaic windows in Europe, lit up in the evening. If you still have time and energy, the cable car up Mount Storsteinen makes a good first evening: from the top, with a clear sky, you can already try for the aurora without leaving the city.',
      tratte: [
        { da: 'Tromsø-Langnes Airport', a: 'Centre (Storgata)', km: 6, minuti: 10, mezzo: 'Flybussen or taxi' },
        { da: 'Centre', a: 'Arctic Cathedral (across the bridge)', km: 2, minuti: 5 },
      ],
      luoghi: [
        { nome: 'Arctic Cathedral (Ishavskatedralen)', indirizzo: 'Hans Nilsens veg 41, 9020 Tromsdalen', orari: 'From 16 Aug to 31 Dec and from 1 Jan to 30 May 10-17, Sunday 13-17, closed Wednesday 13-14; from 1 Jun to 15 Aug 9-18. On many days the hours are shortened for events', biglietto: '90 NOK adults, free up to age 12', web: 'ishavskatedralen.no', gps: [69.6482, 18.9871], nota: 'Concerts are extra: the «Aurora tunes» organ concerts from 250 NOK.', fonti: ['katedral-orari', 'katedral-vt', 'osm'] },
        { nome: 'Fjellheisen, Storsteinen cable car', indirizzo: 'Solliveien 12, 9020 Tromsdalen', orari: 'Every day 9-24, one cabin every half hour (on the hour and half past)', biglietto: 'Return 645 NOK adults, 310 NOK ages 3-15; one way 415 NOK', web: 'fjellheisen.no', gps: [69.64096, 18.98724], nota: 'At the top, on Mount Storsteinen, a viewpoint over the city and the fjords. Up there it is much colder than in town.', fonti: ['fjellheisen', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In the centre, harbour and Storgata area (hotel name not noted): within walking distance of everything and of the meeting point for almost all excursions. A double room in a central hotel in high season is around 140-170 € a night.',
      nota: 'Shoe microspikes: icy pavements are the city\'s first danger.',
      costiNoti: ['Fjellheisen 645 NOK return', 'Arctic Cathedral 90 NOK'],
    },
    {
      numero: 2,
      titolo: 'Aurora chasing by minibus',
      paginaSito: '/esperienze/norvegia/aurora-chase-minibus-tromso',
      racconto:
        'The evening is for the aurora, with a guide and a minibus. You leave the city to get away from the lights and chase the clear sky, sometimes along the coast, sometimes inland, on some evenings as far as Finland: the guides decide the departure and destination at the last minute, based on the weather and the aurora index. We went out twice. The first time we stayed just outside the city, the second we had to go much further, practically towards Sweden. That is where I saw the aurora moving across the sky for the first time.',
      tratte: [],
      senzaStrada: 'The guide decides the route that same evening: from a few kilometres outside the city up to the border with Sweden or Finland. You leave in the evening and get back after midnight, 6-8 hours in all.',
      luoghi: [
        { nome: 'Aurora chasing by minibus', indirizzo: 'Meeting point in the centre, usually outside a hotel or at the Prostneset terminal', biglietto: 'About 1,200-2,200 NOK per person depending on the operator, i.e. 110-210 € (Polar Adventures, Arctic Circle Tours, Aurora by Gole, Arctic Explorers and others)', web: 'visittromso.no', nota: 'Groups of 8-16 people. Many tours include a thermal suit, campfire, hot drink and photos. Pick a date at the start of your stay: if it goes badly, there is time to try again.', fonti: ['aurora-vt'] },
      ],
      mangiare: [],
      dormire: 'In the centre, same base.',
      nota: 'In the cold, batteries drain quickly: spares in your pocket, close to your body. The aurora is never guaranteed: you need a clear sky and some solar activity.',
      costiNoti: ['Aurora chasing about 110-210 € per person'],
    },
    {
      numero: 3,
      titolo: 'Huskies and sledding',
      paginaSito: '/esperienze/norvegia/husky-sledding-tromso',
      racconto:
        'A day in the snowy landscapes outside the city, on a sled pulled by huskies. Tromsø Villmarkssenter, on the island of Kvaløya, is reached by minibus from the centre; you are given a thermal suit and boots, then you set off with a musher who drives, or with the options where you drive the sled yourself. After the ride, a visit to the kennels and the puppies. For me it was nice, but I would not do it again: it felt a bit so-so to me. But I am sensitive about animals, so that only counts so much: it is still a very beautiful experience.',
      tratte: [],
      senzaStrada: 'Minibus transfer from the centre to Kvaløya, 25-35 minutes each way, included in the price.',
      luoghi: [
        { nome: 'Tromsø Villmarkssenter, Husky Sled Ride', indirizzo: 'Meeting point at the Radisson Blu, Sjøgata 7; departures at 7:30, 8:30, 9:30 or 10:30', biglietto: '3,390 NOK adults, 1,695 NOK ages 3-12, free under 2', web: 'villmarkssenter.no', nota: 'About 4 and a quarter hours, 45 minutes of which on the sled, two or three people per sled with the musher. Included: transfer, suit and boots, visit to the dogs and puppies, hot lunch (bidos, Sami reindeer stew, or vegetarian on request), cake and coffee.', fonti: ['husky-vt'] },
      ],
      mangiare: [],
      dormire: 'In the centre, same base.',
      nota: 'Sunglasses and sun cream: the glare off the snow is strong even with little light.',
      costiNoti: ['Husky Sled Ride 3,390 NOK per person (2026)'],
    },
    {
      numero: 4,
      titolo: 'Reindeer and Sami culture',
      paginaSito: '/esperienze/norvegia/sami-renne-lavvu-tromso',
      racconto:
        'Half a day with a Sami guide. The meeting point is the harbour bus terminal, Prostneset. You hand-feed the grazing reindeer and, in the longer versions, take a ride on a reindeer-drawn sled. Then the traditional tent, the lavvu, warmed by the fire in the middle: stories about Sami culture, a typical dish and often a joik, the traditional song, sung by the guides.',
      tratte: [],
      senzaStrada: 'Bus transfer from the Prostneset terminal to the reindeer camp, included.',
      luoghi: [
        { nome: 'Tromsø Arctic Reindeer', indirizzo: 'Meeting point at the Prostneset bus terminal, Samuel Arnesens gate 5, 15 minutes early', biglietto: 'With the reindeer sled from about 1,900 NOK per person (short version), up to 2,350 NOK for the long sled ride. The express version, just reindeer feeding and Sami culture, from 990 NOK', web: 'visittromso.no', nota: 'The staff wear blue jackets with the logo. Dinner or a meal is included in the longer versions: mention allergies and diets in advance.', fonti: ['renne-express', 'renne-long'] },
      ],
      mangiare: [],
      dormire: 'In the centre, same base.',
      nota: 'Only photograph people after asking permission.',
      costiNoti: ['Reindeer with sled from about 1,900 NOK per person'],
    },
    {
      numero: 5,
      titolo: 'Polaria, Polar Museum and departure',
      paginaSito: '/destinazioni/norvegia/tromso',
      racconto:
        'The last morning is free before the flight. If the flight is in the afternoon, you can do both Polaria and the Polar Museum: start with Polaria at opening time, when the seal pool is less crowded, and finish with the museum of polar expeditions. Lunch between Storgata and the harbour. Check the flight before going out: with heavy snow or wind, times can change. Luggage can be left at the hotel after check-out.',
      tratte: [
        { da: 'Polaria', a: 'Polar Museum', km: 1, minuti: 15, mezzo: 'on foot' },
        { da: 'Centre (Storgata)', a: 'Tromsø-Langnes Airport', km: 6, minuti: 10, mezzo: 'Flybussen or taxi' },
      ],
      luoghi: [
        { nome: 'Polaria', indirizzo: 'Hjalmar Johansens gate 12, 9007 Tromsø', orari: '10-17; seal feeding and training at 10:30 and 12:30', biglietto: '395 NOK adults, 220 NOK ages 3-15, free under 3', web: 'polaria.no', gps: [69.6437, 18.9501], nota: 'Arctic aquariums, seal pool and panoramic cinema.', fonti: ['polaria', 'polaria-vt', 'osm'] },
        { nome: 'Polar Museum (Polarmuseet)', indirizzo: 'Søndre Tollbodgate 11, 9008 Tromsø', orari: 'Every day 10-18; closed 1 and 17 May', biglietto: '130 NOK adults, free under 18 (2026)', web: 'uit.no/tmu/polarmuseet', gps: [69.65221, 18.96343], nota: 'History of Norwegian polar expeditions and Arctic hunting.', fonti: ['polarmuseet', 'osm'] },
      ],
      mangiare: [],
      dormire: 'No overnight stay: return flight.',
      nota: 'The margin before the flight is the usual one for European flights, but with snow the traffic to the airport slows down.',
      costiNoti: ['Polaria 395 NOK', 'Polar Museum 130 NOK'],
    },
  ],
  mappa: {
    percorso: ['Tromsø Airport', 'Storgata', 'Arctic Cathedral', 'Fjellheisen'],
    legenda: 'The city: the airport on the island of Tromsøya, the centre with Storgata, the harbour and the museums, the Arctic Cathedral and the cable car across the bridge. The excursions (aurora, huskies, reindeer) leave from the centre by minibus and go off the map.',
    notaTempi: 'Road times without traffic (OSRM on OpenStreetMap). With snow and ice, count on double; excursion transfer times are those stated by the operators.',
    notaTempiFonti: ['osrm'],
    scalaKm: 2,
  },
  pass: {
    nome: 'Tromsø Pass',
    titolo: 'Tromsø Pass: is it worth it?',
    occhiello: 'The city with a single ticket',
    regola:
      'The Tromsø Pass is not a timed card: it is a bundle of tickets, one per attraction, that do not expire (the cable car is valid for 90 days). The Classic version, 1,351 NOK, includes the return cable car, Polar Museum, Tromsø Museum (the university\'s Arctic museum), Polaria, Science Centre and Arctic Cathedral. It does not include buses or excursions.',
    scenari: [
      { situazione: 'You do the four things on this trip: cable car, Cathedral, Polaria, Polar Museum', scelta: 'Single tickets: 1,260 NOK against 1,351' },
      { situazione: 'You add the Tromsø Museum or the Science Centre', scelta: 'The Classic starts to pay off' },
      { situazione: 'You are short of time: just the cable car and the Cathedral', scelta: 'Cruise pass, 662 NOK against 735 for the two tickets' },
      { situazione: 'Travelling with children', scelta: 'Do the maths: Polar Museum free under 18, Cathedral free up to 12. The Family pass does not include the Cathedral' },
    ],
    calcoloTitolo: 'The sums on this itinerary (NOK, one adult)',
    calcolo: [
      { voce: 'Fjellheisen return', senzaPass: 645, conPass: 0 },
      { voce: 'Polaria', senzaPass: 395, conPass: 0 },
      { voce: 'Polar Museum', senzaPass: 130, conPass: 0 },
      { voce: 'Arctic Cathedral', senzaPass: 90, conPass: 0 },
      { voce: 'Tromsø Pass Classic', senzaPass: 0, conPass: 1351 },
    ],
    esito: 'On this itinerary the pass is narrowly not worth it: it only pays off if you add another included museum.',
    fonti: ['tromso-pass', 'fjellheisen', 'polaria-vt', 'polarmuseet', 'katedral-vt'],
  },
  primaDiPartire: [
    { titolo: 'Documents and entry', righe: documentiNorvegia },
    {
      titolo: 'Polar night and aurora',
      righe: [
        { voce: 'Aurora season', valore: 'From late September to late March, when the sky is dark. You need a clear sky and some solar activity: keep two or three evenings free.' },
        { voce: 'Polar night', valore: 'Roughly from late November to mid-January the sun does not rise: at midday there are only a few hours of blue light. Museums and the Cathedral are for the daytime, cable car and aurora for the dark.' },
        { voce: 'Forecasts', valore: 'Weather and cloud cover on yr.no: for the aurora a clear sky matters more than the index.', fonti: ['yr'] },
        { voce: 'What to book', valore: 'Aurora, huskies and reindeer a few days ahead, especially from November to March. Pick 2-3 activities: Norway is expensive and the bill climbs fast.' },
      ],
    },
    {
      titolo: 'Cold and clothing',
      righe: [
        { voce: 'Layers', valore: 'Wool thermal layer, fleece, down jacket or windproof jacket. The wind on the waterfront and on the sled is felt more than the temperature.' },
        { voce: 'Hands, head, feet', valore: 'Gloves plus liners, beanie, neck gaiter, wool socks and waterproof shoes with a sole that grips. Many tours lend suits and boots.' },
        { voce: 'Ice', valore: 'Shoe microspikes for the pavements; you can also buy them in town.' },
        { voce: 'Avalanches', valore: 'If you go into the mountains alone in winter, check the bulletin on varsom.no.', fonti: ['varsom', 'vs-no'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'From the airport', valore: 'Tromsø-Langnes Airport is about 5 km from the centre. Flybussen with departures timed to arrivals, city buses 40 and 42 slower and infrequent in the evening, taxi in about ten minutes.' },
        { voce: 'In town', valore: 'The centre is walkable. The bridge to the Cathedral and the cable car can be crossed on foot or by bus.' },
        { voce: 'Bus tickets', valore: 'With the Troms Mobillett app or at the machine at the stop.' },
        { voce: 'Car in winter', valore: 'Not needed: the excursions include the transfer. If you drive you will find snow and ice; in the north studded tyres are allowed from 16 October to 30 April.', fonti: ['vs-no'] },
      ],
    },
    { titolo: 'Driving in Norway', righe: guidaNorvegia },
    { titolo: 'Money', righe: soldiNorvegia },
    { titolo: 'Phone, power, time', righe: telefonoNorvegia },
    { titolo: 'Health and insurance', righe: saluteNorvegia },
    { titolo: 'Safety', righe: sicurezzaNorvegia },
    {
      titolo: 'Etiquette and Sami culture',
      righe: [
        { voce: 'Photos', valore: 'Only photograph people, Sami guides and their clothing after asking.' },
        { voce: 'Reindeer', valore: 'They are farmed animals: only touch and feed them when the guide says so.' },
        { voce: 'Shoes', valore: 'In homes you take your shoes off at the door.' },
        { voce: 'Aurora', valore: 'Outside the city, at stopping places, switch off headlights and flash: they spoil the view for others.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Whales', valore: 'Whale watching towards Skjervøy, from mid-October to late January, full day. I did not do it: the quality of the boat and the guide makes a big difference to the experience.' },
        { voce: 'Glass igloos', valore: 'A night with Lyngen North on the Lyngenfjord, 1 and a half to 2 hours from Tromsø, to be booked well in advance. Not done by me.' },
        { voce: 'Harbour sauna', valore: 'The Pust floating saunas, with a plunge into the Arctic sea, for an evening without excursions.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaNorvegia,
    ambasciata: [
      ambasciataOslo,
      {
        nome: 'Honorary Vice Consulate of Italy in Tromsø',
        cosa: 'Honorary office for northern Norway',
        indirizzo: 'Øvre Markveg 11, 9011 Tromsø',
        telefono: '+47 95 49 32 81 (emergencies only) · tromsoe.onorario@esteri.it',
        stato: 'ufficiale',
        avviso: 'Use the number only in an emergency; for documents, the Embassy in Oslo remains the reference.',
        fonti: ['vs-no'],
      },
    ],
    ospedali: [
      { nome: 'UNN Tromsø (Universitetssykehuset Nord-Norge)', cosa: 'University hospital, about 4 km from the centre; main entrance open 24 hours', indirizzo: 'Hansine Hansens veg 67, Breivika, Tromsø', telefono: '+47 77 62 60 00 (switchboard)', web: 'unn.no', stato: 'ufficiale', fonti: ['unn'] },
      { nome: 'Tromsø legevakt', cosa: 'Municipal out-of-hours doctor, next to the hospital', indirizzo: 'Sykehusvegen 30, 9019 Tromsø', telefono: '116 117', stato: 'ufficiale', fonti: ['legevakt-tromso', 'unn'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Attractions',
      voci: [
        { nome: 'Fjellheisen', cosa: 'Storsteinen cable car', indirizzo: 'Solliveien 12, 9020 Tromsdalen', web: 'fjellheisen.no', stato: 'ufficiale', fonti: ['fjellheisen'] },
        { nome: 'Ishavskatedralen', cosa: 'Arctic Cathedral, visits and concerts; booking@ishavskatedralen.no', indirizzo: 'Hans Nilsens veg 41, 9020 Tromsdalen', web: 'ishavskatedralen.no', stato: 'ufficiale', fonti: ['katedral-orari'] },
        { nome: 'Polaria', cosa: 'Arctic centre and aquariums; booking@polaria.no', indirizzo: 'Hjalmar Johansens gate 12, 9007 Tromsø', telefono: '+47 77 75 01 00', web: 'polaria.no', stato: 'ufficiale', fonti: ['polaria'] },
        { nome: 'Polar Museum (UiT)', cosa: 'Museum of polar expeditions', indirizzo: 'Søndre Tollbodgate 11, 9008 Tromsø', web: 'uit.no/tmu/polarmuseet', stato: 'ufficiale', fonti: ['polarmuseet'] },
        { nome: 'Visit Tromsø', cosa: 'Tourist board: excursions, Tromsø Pass, information', web: 'visittromso.no', stato: 'ufficiale', fonti: ['tromso-pass'] },
      ],
    },
    {
      gruppo: 'Excursions',
      nota: 'The trip mentions Chasing Lights and Tromsø Friluftsenter for the aurora: I could not find their 2026 prices. The figures below are those published on Visit Tromsø.',
      voci: [
        { nome: 'Tromsø Villmarkssenter', cosa: 'Huskies on Kvaløya: sled with musher, «drive it yourself» options, expeditions', web: 'villmarkssenter.no', stato: 'usato', fonti: ['husky-vt'] },
        { nome: 'Tromsø Arctic Reindeer', cosa: 'Reindeer and Sami culture, meeting point at Prostneset', web: 'visittromso.no', stato: 'usato', fonti: ['renne-express'] },
        { nome: 'Aurora chasing operators', cosa: 'Minibuses for 8-16 people: compare price, suit included, duration', web: 'visittromso.no', stato: 'non-provato', fonti: ['aurora-vt'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flight Italy-Tromsø', nota: 'usually with a stop in Oslo' },
      { voce: 'Hotel in the centre, 4 nights', costo: '140-170 € a night for a double', nota: 'indicative, high season' },
      { voce: 'Flybussen or taxi from the airport' },
      { voce: 'Fjellheisen', costo: '645 NOK', nota: 'about 60 €' },
      { voce: 'Arctic Cathedral', costo: '90 NOK', nota: 'about 8.50 €' },
      { voce: 'Aurora chasing', costo: 'about 1,200-2,200 NOK', nota: 'about 110-210 €' },
      { voce: 'Husky Sled Ride', costo: '3,390 NOK', nota: 'about 317 €' },
      { voce: 'Reindeer and Sami culture with sled', costo: 'from about 1,900 NOK', nota: 'about 180 €; express version without sled from 990 NOK' },
      { voce: 'Polaria and Polar Museum', costo: '395 + 130 NOK', nota: 'about 49 €' },
      { voce: 'Meals', nota: 'king crab and stockfish in the Storgata restaurants; supermarkets save money' },
    ],
    nota: '2026 prices per person, adults. Excursions are «from» prices and change during the season.',
    cambio: 'Reference exchange rate: 1 € = 10.68 NOK (ECB, 2 Dec 2026). For 1,000 NOK count about 94 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Electronic ID card (Italian CIE) or passport', 'Health insurance card (EHIC/TEAM) and travel insurance', 'Confirmations for aurora, huskies and reindeer', 'Credit card (you hardly need cash)', 'This guide'] },
    { gruppo: 'Against the cold', voci: ['Wool thermal underwear', 'Fleece and down jacket', 'Windproof jacket and trousers', 'Gloves and glove liners', 'Beanie and neck gaiter', 'Wool socks', 'Waterproof shoes with a sole that grips', 'Shoe microspikes'] },
    { gruppo: 'For the aurora', voci: ['Spare batteries and power bank', 'Small tripod', 'Head torch with red light', 'Thermos'] },
    { gruppo: 'Miscellaneous', voci: ['Sunglasses for the glare off the snow', 'Sun cream and lip balm', 'Swimsuit for the harbour sauna'] },
  ],
  lingua: {
    nome: linguaNorvegia.nome,
    pronuncia: `${linguaNorvegia.pronuncia} Around Tromsø, Northern Sami is also spoken: two words at the end of the phrasebook.`,
  },
  frasario: [
    ...frasarioNorvegia,
    {
      gruppo: 'Winter and aurora',
      frasi: [
        { it: 'Northern lights', loc: 'nùrd-lüs', scritto: 'nordlys' },
        { it: 'Snow · ice', loc: 'snø · is', scritto: 'snø · is', nota: '«ø» like the French «eu»' },
        { it: 'It\'s cold', loc: 'de er kalt', scritto: 'Det er kaldt' },
        { it: 'Reindeer', loc: 'rèin', scritto: 'rein' },
      ],
    },
    {
      gruppo: 'Northern Sami',
      frasi: [
        { it: 'Good morning', loc: 'bùorre bèaivi', scritto: 'Buorre beaivi' },
        { it: 'Thank you', loc: 'ghìitu', scritto: 'Giitu' },
      ],
    },
  ],
  numeri: numeriNorvegia,
  pagineSito: [
    { titolo: 'The trip: Tromsø, the Arctic capital', path: '/viaggi/tromso' },
    { titolo: 'Tromsø, the destination page', path: '/destinazioni/norvegia/tromso' },
    { titolo: 'Aurora chasing by minibus', path: '/esperienze/norvegia/aurora-chase-minibus-tromso' },
    { titolo: 'Huskies in Tromsø', path: '/esperienze/norvegia/husky-sledding-tromso' },
    { titolo: 'Reindeer and Sami culture', path: '/esperienze/norvegia/sami-renne-lavvu-tromso' },
    { titolo: 'Whale watching', path: '/esperienze/norvegia/whale-watching-tromso' },
    { titolo: 'Glass igloos in Lyngen', path: '/esperienze/norvegia/glass-igloo-lyngen' },
  ],
  nonVerificato: [
    '2026 price of the Tromsø Flybussen (125 NOK, 200 return on the trip) and of city buses 40 and 42',
    '2026 prices of Chasing Lights and Tromsø Friluftsenter, mentioned in the trip',
    'Tromsø Pass prices: the English Visit Tromsø page gives Classic 1,351 NOK, the Norwegian version different figures (Cruise 527, Kultur 1,874)',
    '2026 prices and dates of whale watching towards Skjervøy and of the Lyngen North igloos',
    'Direct phone number of the Tromsø out-of-hours doctor (116 117 applies)',
    'Coordinates of the Prostneset terminal and of the Villmarkssenter: not on the map',
    'Exact dates of the trip, names of hotels and restaurants: not noted',
  ],
  consultate: 'Consulted on 2 December 2026. Excursion prices change during the season: before paying, always check the operator\'s website.',
  fonti: [
    ...fontiNorvegia,
    { id: 'fjellheisen', titolo: 'Fjellheisen, prices and opening hours', url: 'https://www.fjellheisen.no/en/' },
    { id: 'katedral-orari', titolo: 'Ishavskatedralen, opening hours', url: 'https://ishavskatedralen.no/en/besok/apningstider/' },
    { id: 'katedral-vt', titolo: 'Visit Tromsø, Arctic Cathedral', url: 'https://visittromso.no/arctic-cathedral' },
    { id: 'polaria', titolo: 'Polaria, practical information', url: 'https://polaria.no/en/' },
    { id: 'polaria-vt', titolo: 'Visit Tromsø, Polaria ticket', url: 'https://www.visittromso.no/entrance-ticket-polaria' },
    { id: 'polarmuseet', titolo: 'UiT, Polar Museum: plan your visit', url: 'https://en.uit.no/tmu/polarmuseet/planlegg' },
    { id: 'tromso-pass', titolo: 'Visit Tromsø, Tromsø Pass', url: 'https://www.visittromso.no/about-visit-tromso/tromso-pass' },
    { id: 'aurora-vt', titolo: 'Visit Tromsø, Northern Lights Chase by Minibus', url: 'https://www.visittromso.no/northern-lights-chase-minibus' },
    { id: 'husky-vt', titolo: 'Visit Tromsø, Husky Sled Ride (Tromsø Villmarkssenter)', url: 'https://visittromso.no/husky-sled-ride' },
    { id: 'renne-express', titolo: 'Visit Tromsø, Express Reindeer Feeding & Sámi Cultural Experience', url: 'https://www.visittromso.no/express-reindeer-feeding-sami-cultural-experience' },
    { id: 'renne-long', titolo: 'Visit Tromsø, Long Reindeer Sledding, Reindeer Feeding and Sami Culture', url: 'https://www.visittromso.no/long-reindeer-sledding-reindeer-feeding-and-sami-culture' },
    { id: 'unn', titolo: 'UNN, Tromsø hospital', url: 'https://unn.no/steder/unn-tromso' },
    { id: 'legevakt-tromso', titolo: 'Visit Tromsø, doctors and pharmacies', url: 'https://www.visittromso.no/no/lege-og-apotek' },
  ],
}
