import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/croazia-itinerario.ts.
 *
 * PDF guide «Croatia in 14 days». The story comes from
 * src/content/viaggi/69-croazia-itinerario.md; prices, opening hours and contacts
 * checked on the official websites on 2 Nov 2026 (sources at the end, by id).
 *
 * Road distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: src/content/mappe/coordinate.ts and OpenStreetMap (Nominatim).
 */

export const guidaCroazia: Guida = {
  slug: 'croazia-itinerario',
  tripSlug: 'croazia-itinerario',
  paese: 'Croatia',
  titolo: 'Croatia',
  sottotitolo: 'From Zagreb to Dubrovnik in fourteen days: by car as far as Split, then catamarans between Hvar and Korčula. Park tickets, opening hours, useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Two weeks with friends: Zagreb, the Plitvice Lakes, Zadar, Krka and Šibenik, Trogir and Split by car; then the car returned in Split and the catamarans to Hvar, Korčula and Dubrovnik, with a final day trip to Ston.',
    'The story is on the site. Here you will find the kilometres of each leg, the 2026 price lists for Plitvice and Krka with their time slots, Lokrum, the Italian consular offices along the coast and the numbers to call if something goes wrong.',
    'I rechecked the data in November 2026. The right time to go is still late May-June or September: in July and August the parks and old towns are packed and prices go up.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres, driving times and GPS coordinates',
    '2026 price lists for Plitvice and Krka, with the afternoon rates and the boat trip to Visovac',
    'Lokrum: ticket, ticket office at the old harbour and the reserve phone numbers',
    'Italian Embassy in Zagreb and Italian consular offices in Split, Hvar, Šibenik, Zadar and Dubrovnik',
    'Emergency numbers, old-town rules, packing list, budget and Croatian phrasebook',
  ],
  tappe: [
    { nome: 'Zagreb', gps: [45.8131, 15.97728], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Plitvice', gps: [44.87391, 15.62495], giorno: 'Days 2-3', etichetta: 'destra' },
    { nome: 'Zadar', gps: [44.11686, 15.23533], giorno: 'Days 3-4', etichetta: 'sinistra' },
    { nome: 'Skradin · Krka', gps: [43.81785, 15.92332], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Šibenik', gps: [43.73406, 15.89448], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Trogir', gps: [43.51641, 16.24972], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Split', gps: [43.51164, 16.43997], giorno: 'Days 6-7', etichetta: 'destra' },
    { nome: 'Hvar', gps: [43.17978, 16.44015], giorno: 'Days 8-9', etichetta: 'sinistra' },
    { nome: 'Korčula', gps: [42.95431, 17.16087], giorno: 'Day 10', etichetta: 'sotto' },
    { nome: 'Ston', gps: [42.83835, 17.69627], giorno: 'Day 13', etichetta: 'sopra' },
    { nome: 'Dubrovnik', gps: [42.6491, 18.09395], giorno: 'Days 11-14', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Zagreb',
      paginaSito: '/destinazioni/croazia/zagabria',
      racconto:
        'We arrived in Zagreb and walked around the Upper Town: St Mark\'s Church with its tiled roof, the Stone Gate, the Lotrščak Tower with its noon cannon. In the afternoon the Dolac market and the Museum of Broken Relationships, in the evening Tkalčićeva Street.',
      tratte: [{ da: 'Zagreb Airport', a: 'Zagreb, centre', km: 17, minuti: 27 }],
      luoghi: [
        { nome: 'Upper Town (Gornji Grad) and Jelačić Square', gps: [45.8131, 15.97728], fonti: ['osm'] },
        { nome: 'Croatian National Tourist Board', indirizzo: 'Iblerov trg 10/IV, Zagreb', telefono: '+385 1 4699 333 · info@htz.hr', web: 'htz.hr', fonti: ['vs'] },
      ],
      mangiare: [],
      dormire: 'Zagreb, Lower Town or near Jelačić Square (name not noted).',
      nota: 'Tourist tax in Zagreb: 1.86 € per person per night according to my article; it is often not included in the online price.',
    },
    {
      numero: 2,
      titolo: 'Towards Plitvice: the Lower Lakes',
      paginaSito: '/destinazioni/croazia/plitvice',
      racconto:
        'Two hours\' drive south to Plitvice. We slept near the park and in the afternoon, when the morning groups had gone, we did the Lower Lakes from Entrance 1 to Veliki slap, the highest waterfall, 78 metres.',
      tratte: [{ da: 'Zagreb', a: 'Mukinje (Plitvice)', km: 140, minuti: 141, nelMioViaggio: 'about two hours' }],
      luoghi: [
        {
          nome: 'Plitvice Lakes National Park',
          indirizzo: 'Entrance 1 and Entrance 2 on the D1 road; ticket offices also at the Flora auxiliary entrance',
          orari: 'Opening hours change with the season: timetable on the park website',
          biglietto: '2026, adults: 40 € from June to September (25 € after 16:00 in June-August, after 15:00 in September); 23 € in April, May and October; 10 € from November to March. Young people aged 7-18 15 € in summer. Two-day ticket 60 € in summer',
          telefono: '+385 53 751 014 · +385 53 751 015 · info@np-plitvicka-jezera.hr',
          web: 'np-plitvicka-jezera.hr',
          gps: [44.87391, 15.62495],
          nota: 'The ticket includes the electric boat and the panoramic train. You buy it online for the entrance of your choice and it must be validated there, within the time slot you bought. Swimming and leaving the boardwalks are forbidden.',
          fonti: ['plitvice', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Guesthouse near the entrances (Mukinje, Rastovača or Grabovac); name not noted.',
      costiNoti: ['Plitvice, afternoon in summer: 25 €'],
    },
    {
      numero: 3,
      titolo: 'Plitvice at opening time and on to Zadar',
      racconto:
        'We went in at opening time through Entrance 2 for the Upper Lakes: boat across Kozjak and boardwalks up to Prošćansko jezero. Before nine they were almost empty. You need 3-4 hours. Then down towards the coast, through Lika and the Velebit tunnel, to Zadar.',
      tratte: [{ da: 'Plitvice', a: 'Zadar', km: 131, minuti: 123, nelMioViaggio: 'about two hours' }],
      luoghi: [{ nome: 'Plitvice, Entrance 2 (Upper Lakes)', nota: 'A one-day ticket is not enough for two visits: for an afternoon and the following morning you need the two-day ticket (60 € in summer).', fonti: ['plitvice'] }],
      mangiare: [],
      dormire: 'Zadar, old town (name not noted).',
    },
    {
      numero: 4,
      titolo: 'Zadar: the Sea Organ and the Greeting to the Sun',
      paginaSito: '/destinazioni/croazia/zara-krka-sebenico',
      racconto:
        'A day on foot on the Zadar peninsula: the Roman forum, St Donatus, the bell tower of St Anastasia. At sunset on the waterfront, between Nikola Bašić\'s Sea Organ, which plays with the waves, and the circle of the Greeting to the Sun, which lights up when it gets dark.',
      tratte: [],
      senzaStrada: 'A day on foot in the old town. For Ugljan there is the ferry, about 25 minutes.',
      luoghi: [
        { nome: 'Sea Organ (Morske orgulje)', indirizzo: 'Obala kralja Petra Krešimira IV, Zadar', biglietto: 'Free', gps: [44.11704, 15.22], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Zadar, old town.',
      nota: 'Italian consular correspondent in Zadar: +385 98 655 521 (Italian mobile +39 351 320 6546).',
    },
    {
      numero: 5,
      titolo: 'The Krka waterfalls and Šibenik',
      racconto:
        'From Skradin we went up the river by boat to Skradinski buk, the stepped waterfall crossed by boardwalks. Swimming under the falls has been forbidden since 2021. In the afternoon Šibenik: the Cathedral of St James, built entirely of stone, with the seventy-one heads on the apses, and St Michael\'s Fortress.',
      tratte: [
        { da: 'Zadar', a: 'Skradin', km: 75, minuti: 59 },
        { da: 'Skradin', a: 'Šibenik', km: 20, minuti: 24 },
      ],
      luoghi: [
        {
          nome: 'Krka National Park, Skradinski buk',
          indirizzo: 'Entrance from Skradin (boat) or from Lozovac (shuttle bus)',
          orari: '2026 Skradinski buk: 08:00-20:00 from June to August, 08:00-19:00 in May and September, 08:00-18:00 in April and 1-15 October, 09:00-17:00 from 16 October, 09:00-16:00 in winter. Closed on 25 and 26 December',
          biglietto: '2026, all land sites, adults: 40 € from June to September (30 € after 15:00), 20 € in April, May and October, 7 € in winter; young people aged 7-18 15 € in summer',
          telefono: '+385 22 201 741 · info@npk.hr',
          web: 'npkrka.hr',
          gps: [43.80515, 15.964],
          nota: 'The ticket includes the Skradin-Skradinski buk boat and the shuttle bus from Lozovac, from 1 April to 31 October. The boat trip to Visovac (2 hours from Skradinski buk) is extra: 15 €.',
          fonti: ['krka-prezzi', 'krka-orari', 'krka', 'osm'],
        },
        { nome: 'Cathedral of St James, Šibenik', gps: [43.73406, 15.89448], nota: 'Italian consular correspondent in Šibenik: +385 22 215 933, mobile +385 98 759 841.', fonti: ['vs'] },
      ],
      mangiare: [],
      dormire: 'Šibenik (name not noted).',
      costiNoti: ['Krka in summer: 40 € (30 € after 15:00)', 'Boat to Visovac: 15 €'],
    },
    {
      numero: 6,
      titolo: 'Trogir and arrival in Split',
      paginaSito: '/destinazioni/croazia/spalato',
      racconto:
        'On the way to Split we stopped for a couple of hours in Trogir, the little island with its medieval centre and Radovan\'s portal on the cathedral. Once in Split we returned the car, and from then on we got around on foot and by catamaran. In the evening, the Riva.',
      tratte: [
        { da: 'Šibenik', a: 'Trogir', km: 54, minuti: 57 },
        { da: 'Trogir', a: 'Split', km: 28, minuti: 33 },
      ],
      luoghi: [{ nome: 'Trogir, old town', gps: [43.51641, 16.24972], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Split, inside or next to Diocletian\'s Palace (name not noted).',
      nota: 'For a one-way Zagreb-Split hire the rental company charges a supplement: have it stated in the quote.',
    },
    {
      numero: 7,
      titolo: 'Split: Diocletian\'s Palace and Marjan',
      racconto:
        'The centre of Split lies inside the palace Diocletian had built around 300 AD: the Peristyle, the Cathedral of St Domnius in the mausoleum, the bell tower, the cellars. In the afternoon up Marjan hill, or to Bačvice to watch picigin.',
      tratte: [],
      senzaStrada: 'A day on foot. Marjan can be reached on foot from the Riva.',
      luoghi: [
        { nome: 'Diocletian\'s Palace and cellars', gps: [43.5085, 16.44025], biglietto: 'Cellars: about 10 € according to my article; best to check at the ticket office', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Split, old town.',
      nota: 'In the centre of Split, swimwear, bare chests and drinking in the street are fined: 150 € according to my article.',
    },
    {
      numero: 8,
      titolo: 'By catamaran to Hvar',
      paginaSito: '/destinazioni/croazia/hvar',
      racconto:
        'An hour by catamaran from Split to Hvar town. St Stephen\'s Square, the Arsenal with its 1612 theatre and the Spanish Fortress above the town for sunset over the archipelago. If you want peace and quiet, sleep in Stari Grad or Jelsa.',
      tratte: [{ da: 'Split', a: 'Hvar town', km: 37, minuti: 60, mezzo: 'catamaran', nelMioViaggio: 'about an hour' }],
      luoghi: [
        { nome: 'Hvar town, St Stephen\'s Square', gps: [43.17978, 16.44015], fonti: ['osm'] },
        { nome: 'Italian consular correspondent in Hvar', indirizzo: 'Ulica Antifašizma 9, Hvar', telefono: '+385 91 506 9888', fonti: ['vs'] },
      ],
      mangiare: [],
      dormire: 'Hvar town or Stari Grad (name not noted).',
      nota: 'Hvar fines people who drink in the street, walk around in swimwear or sleep on the beach: from 400 to 700 € according to my article.',
    },
    {
      numero: 9,
      titolo: 'Hvar: the Pakleni Islands',
      racconto:
        'Taxi boat from the harbour to the Pakleni Islands, one every half hour in summer: the bays of Palmižana and Ždrilca on Sveti Klement, clear water and pine woods. Alternatively, the interior by scooter: Malo Grablje, the lavender (June-July) and the Stari Grad Plain.',
      tratte: [],
      senzaStrada: 'Taxi boat from Hvar harbour, ask the price on the quay (10-15 € return according to my article).',
      luoghi: [],
      mangiare: [],
      dormire: 'Hvar town or Stari Grad.',
    },
    {
      numero: 10,
      titolo: 'Korčula, the town of Marco Polo',
      paginaSito: '/destinazioni/croazia/curzola',
      racconto:
        'An hour and a half by catamaran to Korčula. The old town has a herringbone layout, with the side streets curved against the wind. Marco Polo\'s house, the walls, St Mark\'s Cathedral and the sunset from the tower. In summer the moreška sword dance is performed in the evening.',
      tratte: [{ da: 'Hvar', a: 'Korčula', km: 64, minuti: 90, mezzo: 'catamaran', nelMioViaggio: 'about an hour and a half' }],
      luoghi: [{ nome: 'Korčula, old town', gps: [42.95431, 17.16087], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Korčula old town or Lumbarda (name not noted).',
    },
    {
      numero: 11,
      titolo: 'From Korčula to Dubrovnik and the walls',
      paginaSito: '/destinazioni/croazia/dubrovnik',
      racconto:
        'About two hours by catamaran to Gruž harbour, then bus or taxi to the old town. In the afternoon on the walls: almost two kilometres of walkway between towers and bastions. We went up late, with the sun low and the cruise ships already gone.',
      tratte: [{ da: 'Korčula', a: 'Dubrovnik, Gruž harbour', km: 82, minuti: 120, mezzo: 'catamaran', nelMioViaggio: 'about two hours' }],
      luoghi: [
        {
          nome: 'Dubrovnik City Walls',
          indirizzo: 'Entrances at Pile Gate, Ploče Gate and near the Maritime Museum (St John\'s Fortress)',
          orari: 'According to the published calendar: 10:00-17:00 April-June, 08:00-19:30 July, 08:00-19:00 August, 08:00-18:00/18:30 September, 08:00-17:30 October, 09:00-15:00 from November to March; closed on 25 December',
          biglietto: 'Best to check on citywallsdubrovnik.hr (2026 sources give about 40 €)',
          telefono: '+385 20 638 800 · info@citywallsdubrovnik.hr',
          web: 'citywallsdubrovnik.hr',
          gps: [42.6491, 18.09395],
          nota: 'The walls are managed by the Society of Friends of Dubrovnik Antiquities. Beware of websites that resell the ticket with a commission.',
          fonti: ['mura', 'mura-orari'],
        },
      ],
      mangiare: [],
      dormire: 'Dubrovnik, Lapad or Gruž (name not noted).',
      nota: 'Tourist tax in Dubrovnik: 2.65 € per person per night from April to September according to my article.',
    },
    {
      numero: 12,
      titolo: 'Dubrovnik: Stradun, Lokrum and the cable car',
      racconto:
        'Early in the morning the Stradun, the Rector\'s Palace, the pharmacy of the Franciscan monastery, Orlando\'s Column. Then by boat to Lokrum, fifteen minutes from the old harbour: peacocks, a botanical garden, the monastery and the «Dead Sea». At sunset the cable car up Mount Srđ.',
      tratte: [],
      senzaStrada: 'On foot in town; boat to Lokrum from the old harbour, cable car above the walls.',
      luoghi: [
        {
          nome: 'Lokrum Reserve',
          indirizzo: 'Luža ticket office, Dubrovnik old harbour (08:00-16:00)',
          biglietto: '30 € per person, entry and return boat',
          telefono: 'Ticket office +385 99 476 5224 · reserve +385 20 311 738 · info@lokrum.hr',
          web: 'lokrum.hr',
          gps: [42.62757, 18.12066],
          nota: '2026 boat timetable in the PDF on the reserve website. According to my article young people aged 7-18 pay 5 €: the website does not say so, ask at the ticket office.',
          fonti: ['lokrum', 'osm'],
        },
        { nome: 'Dubrovnik Cable Car (Mount Srđ)', web: 'dubrovnikcablecar.com', nota: 'Closed in winter for maintenance, reopens on 1 April. Check prices on the website: the price page was not up to date.', fonti: ['funivia'] },
      ],
      mangiare: [],
      dormire: 'Dubrovnik.',
      costiNoti: ['Lokrum with boat: 30 €'],
    },
    {
      numero: 13,
      titolo: 'Ston and the Pelješac peninsula',
      racconto:
        'A day trip to Ston, on the Pelješac peninsula: the walls that climb the hill for more than five kilometres and the salt pans. In Mali Ston, raw oysters with a white wine. Further on, the vineyards of Dingač and Postup, where plavac mali is made.',
      tratte: [
        { da: 'Dubrovnik', a: 'Ston', km: 54, minuti: 64, nelMioViaggio: 'about an hour' },
        { da: 'Ston', a: 'Dubrovnik', km: 54, minuti: 63 },
      ],
      luoghi: [
        { nome: 'Walls of Ston', web: 'citywallsdubrovnik.hr', gps: [42.83835, 17.69627], nota: 'Managed by the same society as the Dubrovnik walls: ticket and opening hours on its website.', fonti: ['mura', 'osm'] },
        { nome: 'Mali Ston, oyster beds', gps: [42.84637, 17.70403], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Dubrovnik.',
      nota: 'Without a car you go by bus or with a car hired for a day in Dubrovnik. The Bay of Kotor is two hours away, across a Schengen external border: for a hire car you need the rental company\'s permission and a green card.',
    },
    {
      numero: 14,
      titolo: 'Home from Dubrovnik',
      racconto:
        'Čilipi airport is south of the city, with direct flights to Italy in season. At certain times of year there is also the Jadrolinija overnight ferry to Bari.',
      tratte: [{ da: 'Dubrovnik', a: 'Dubrovnik Airport (Čilipi)', km: 22, minuti: 29 }],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Zagreb', 'Plitvice', 'Zadar', 'Skradin', 'Šibenik', 'Trogir', 'Split', 'Hvar', 'Korčula', 'Dubrovnik'],
    ritorno: ['Dubrovnik', 'Ston'],
    legenda: 'Solid line: the order of the stages, by car as far as Split and then by catamaran. Dashed line: the day trip to Ston. Coastlines are not drawn.',
    notaTempi: 'Road times without traffic (OSRM on OpenStreetMap). In summer on the coast allow 30% more; for the catamarans the km are as the crow flies and the times are those from the trip, the exact timetables are published by the companies.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: electronic identity card (CIE) or passport, valid for the whole stay. Croatia has been in the EU, Schengen and the euro since 2023.', fonti: ['vs'] },
        { voce: 'Paper ID card', valore: 'From 3 August 2026 the old Italian paper identity card is no longer valid for travel abroad.' },
        { voce: 'Montenegro or Bosnia', valore: 'Outside Schengen: a valid document and, with a hire car, the rental company\'s authorisation and a green card.' },
        { voce: 'Health', valore: 'European Health Insurance Card (the Italian TEAM). Viaggiare Sicuri reports shortages of medicines: bring the leaflet of yours, for the active ingredient.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'Licence and insurance', valore: 'For Italian citizens, the Italian driving licence is enough and Italian car insurance is valid. For a car that is not yours you need a letter of authorisation from the owner.', fonti: ['vs'] },
        { voce: 'Rules', valore: 'Dipped headlights on even during the day, seat belts always. High fines and strict checks on the coast and on the Zagreb-Split motorway.', fonti: ['vs'] },
        { voce: 'Tolls', valore: 'Toll booths take card or cash; Zagreb-Split about 25-30 € according to my article. Barrier-free tolling is planned from 1 March 2027.' },
        { voce: 'Scooters and boats', valore: 'Above 50 cc you need an A2 licence; for any motorboat, inflatables included, a boating licence.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Book in advance',
      righe: [
        { voce: 'Plitvice', valore: 'Online, with entrance and time slot; in summer places run out.', fonti: ['plitvice'] },
        { voce: 'Catamarans', valore: 'Jadrolinija, TP Line and Krilo: in July and August sailings fill up.' },
        { voce: 'Car', valore: 'One-way Zagreb-Split, with the supplement written in the quote.' },
      ],
    },
    {
      titolo: 'Money, power, safety',
      righe: [
        { voce: 'Currency', valore: 'Euro. Cash is useful in island bars and in sobe (private rooms). Withdraw from bank ATMs and refuse conversion into your home currency.' },
        { voce: 'Power', valore: '230 V, type C and F sockets as in Italy (for the Italian three-pin in-line plug you need an adapter).', fonti: ['prese'] },
        { voce: 'Bills', valore: 'The Farnesina reports disputes over bills for food and drinks: ask the price first, fish is paid for by the kilo.', fonti: ['vs'] },
        { voce: 'Natural hazards', valore: 'Seismic zone; forest fires in summer. The bora wind can stop the catamarans. Sea urchins: water shoes.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Single emergency number', valore: '112', fonti: ['vs'] },
      { voce: 'Police', valore: '192', fonti: ['vs'] },
      { voce: 'Fire brigade', valore: '193', fonti: ['vs'] },
      { voce: 'Roadside assistance', valore: '1987', fonti: ['vs'] },
      { voce: 'Sea rescue', valore: '9155', fonti: ['vs'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Zagreb',
        cosa: 'Offices 09:00-18:00 on weekdays; consular section by appointment (+385 1 2369 250, Mon-Fri 14:00-16:00). Emergency mobile after closing: +385 98 417 660',
        indirizzo: 'Radnička cesta 50, 10000 Zagreb',
        telefono: '+385 1 4846 386 · consolare.ambzagabria@esteri.it',
        web: 'ambzagabria.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Honorary Vice Consulate of Italy in Split',
        cosa: 'Honorary office',
        indirizzo: 'Obala HNP 10, 21000 Split',
        telefono: '+385 21 347 376 · mobile +385 91 587 2468 · spalato.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Honorary Consulate of Italy in Dubrovnik',
        cosa: 'Honorary office',
        indirizzo: 'c/o Hotel Libertas Rixos, Liechtensteinov put 3, 20000 Dubrovnik',
        telefono: '+385 20 200 262 · mobile +385 98 941 4654 · ragusa.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'KBC Zagreb (Rebro)', cosa: 'Zagreb, university hospital', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'KBC Split', cosa: 'Split, university hospital', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Opća bolnica Dubrovnik', cosa: 'Dubrovnik, general hospital', stato: 'ufficiale', avviso: 'Phone number not checked: in an emergency call 112.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parks and sites',
      voci: [
        { nome: 'Plitvice Lakes National Park', cosa: 'Online tickets and information', web: 'np-plitvicka-jezera.hr', telefono: '+385 53 751 014 · info@np-plitvicka-jezera.hr', stato: 'ufficiale', fonti: ['plitvice'] },
        { nome: 'Krka National Park', cosa: 'Head office in Šibenik, Trg Ivana Pavla II 5', web: 'npkrka.hr', telefono: '+385 22 201 741 · info@npk.hr', stato: 'ufficiale', fonti: ['krka'] },
        { nome: 'Walls of Dubrovnik and Ston', cosa: 'Society of Friends of Dubrovnik Antiquities, Gundulićeva poljana 2', web: 'citywallsdubrovnik.hr', telefono: '+385 20 638 800 · info@citywallsdubrovnik.hr', stato: 'ufficiale', fonti: ['mura'] },
        { nome: 'Lokrum Reserve', cosa: 'Tickets and boats from the old harbour', web: 'lokrum.hr', telefono: '+385 20 311 738 · info@lokrum.hr', stato: 'ufficiale', fonti: ['lokrum'] },
      ],
    },
    {
      gruppo: 'Ferries and catamarans',
      nota: 'Timetables and prices change every season: check on the companies\' websites and buy there.',
      voci: [
        { nome: 'Jadrolinija', cosa: 'Split-Hvar-Korčula-Dubrovnik catamarans and the ferry to Bari', web: 'jadrolinija.hr', stato: 'non-provato', fonti: [] },
        { nome: 'TP Line', cosa: 'Catamarans in Dalmatia', web: 'tpline.hr', stato: 'non-provato', fonti: [] },
        { nome: 'Krilo', cosa: 'Split-Hvar-Korčula-Dubrovnik catamarans', web: 'krilo.hr', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights or travel to Zagreb and back from Dubrovnik' },
      { voce: 'Car Zagreb-Split, one way', nota: 'plus fuel and tolls' },
      { voce: 'Accommodation, 13 nights', nota: 'plus tourist tax' },
      { voce: 'Plitvice, two days (summer)', costo: '60 €' },
      { voce: 'Krka (summer)', costo: '40 €' },
      { voce: 'Boat to Visovac', costo: '15 €' },
      { voce: 'Catamarans Split-Hvar-Korčula-Dubrovnik' },
      { voce: 'Taxi boat to the Pakleni Islands' },
      { voce: 'Dubrovnik City Walls', nota: 'about 40 €, to be confirmed' },
      { voce: 'Lokrum with boat', costo: '30 €' },
      { voce: 'Srđ cable car' },
      { voce: 'Meals' },
    ],
    nota: 'The figures are the official 2026 price lists for one adult in high season. You fill in the rest.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Italian electronic ID card (CIE) or passport', 'European Health Insurance Card (TEAM)', 'Driving licence', 'Plitvice tickets printed or on your phone', 'Credit card and some cash', 'This guide, printed'] },
    { gruppo: 'Clothes', voci: ['Comfortable shoes for the boardwalks', 'Water shoes', 'Swimsuit and towel', 'Hat and sunglasses', 'A jumper or sweatshirt for the evening and the bora', 'Something to wear over your swimsuit in the old towns'] },
    { gruppo: 'Car', voci: ['Reflective vest, warning triangle and first-aid kit (check they are on board)'] },
    { gruppo: 'Day pack', voci: ['Water', 'Sun cream', 'Power bank', 'Offline maps'] },
  ],
  lingua: {
    nome: 'Croatian',
    pronuncia: 'Croatian is read as it is written, and the phrases below are given in their written form. «c» = «ts» as in «cats», «č» and «ć» = «ch» as in «church», «š» = «sh» as in «shop», «ž» = the French «j» (the «s» in «pleasure»), «j» = «y» as in «yes», «dž» and «đ» = «j» as in «jam». Vowels are as in Italian. The stress almost always falls on the first syllable.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning · good afternoon', loc: 'dobar dan' },
        { it: 'Hi', loc: 'bok' },
        { it: 'Thank you', loc: 'hvala' },
        { it: 'Please / you\'re welcome', loc: 'molim' },
        { it: 'Yes / no', loc: 'da / ne' },
        { it: 'Excuse me', loc: 'oprostite' },
        { it: 'Do you speak English?', loc: 'govorite li engleski?' },
      ],
    },
    {
      gruppo: 'Getting around',
      frasi: [
        { it: 'Where is…?', loc: 'gdje je…?' },
        { it: 'The harbour', loc: 'luka' },
        { it: 'The ferry', loc: 'trajekt' },
        { it: 'A ticket to Hvar', loc: 'jednu kartu za Hvar' },
        { it: 'How much is it?', loc: 'koliko košta?' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'The bill, please', loc: 'račun, molim' },
        { it: 'Water', loc: 'voda' },
        { it: 'White / red wine', loc: 'bijelo / crno vino' },
        { it: 'Fish', loc: 'riba' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'upomoć!' },
        { it: 'Call a doctor', loc: 'zovite liječnika' },
        { it: 'Hospital', loc: 'bolnica' },
        { it: 'Pharmacy', loc: 'ljekarna' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'jedan' },
    { it: '2', loc: 'dva' },
    { it: '3', loc: 'tri' },
    { it: '4', loc: 'četiri' },
    { it: '5', loc: 'pet' },
    { it: '10', loc: 'deset' },
    { it: '20', loc: 'dvadeset' },
    { it: '100', loc: 'sto' },
  ],
  pagineSito: [
    { titolo: 'The trip: Croatia in 14 days', path: '/viaggi/croazia-itinerario' },
    { titolo: 'Zagreb', path: '/destinazioni/croazia/zagabria' },
    { titolo: 'Plitvice Lakes', path: '/destinazioni/croazia/plitvice' },
    { titolo: 'Zadar, Krka and Šibenik', path: '/destinazioni/croazia/zara-krka-sebenico' },
    { titolo: 'Split', path: '/destinazioni/croazia/spalato' },
    { titolo: 'Hvar', path: '/destinazioni/croazia/hvar' },
    { titolo: 'Korčula', path: '/destinazioni/croazia/curzola' },
    { titolo: 'Dubrovnik', path: '/destinazioni/croazia/dubrovnik' },
  ],
  nonVerificato: [
    '2026 price of the Dubrovnik City Walls on the official website (the page does not give it)',
    'Prices of the Srđ cable car and of the cellars of Diocletian\'s Palace',
    'Timetables and prices of the catamarans and of the taxi boats to the Pakleni Islands',
    'Hospital phone numbers',
    'Tourist taxes and old-town fines (from my article, not confirmed on the municipalities\' websites)',
    'Names of accommodation and restaurants: not noted in my documents',
  ],
  consultate: 'Consulted on 2 November 2026. Prices and opening hours change: before paying, always check the official source.',
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Croatia country page', url: 'https://www.viaggiaresicuri.it/schede_paese/HRV.json' },
    { id: 'plitvice', titolo: 'Plitvice Lakes National Park, 2026 price list', url: 'https://np-plitvicka-jezera.hr/en/plan-your-visit/istrazite-jezera/price-list/' },
    { id: 'krka', titolo: 'Krka National Park', url: 'https://www.npkrka.hr/en/' },
    { id: 'krka-prezzi', titolo: 'Krka National Park, 2026 price list (PDF)', url: 'https://npkrka.hr/wp-content/uploads/Cjenik-2026.pdf' },
    { id: 'krka-orari', titolo: 'Krka National Park, opening hours', url: 'https://npkrka.hr/hr/posjeti/radno-vrijeme/' },
    { id: 'mura', titolo: 'City Walls Dubrovnik, contacts', url: 'https://citywallsdubrovnik.hr/contacts-en/?lang=en' },
    { id: 'mura-orari', titolo: 'Walls of Dubrovnik, opening hours', url: 'https://www.wallsofdubrovnik.com/info-ticket-prices-working-hours/' },
    { id: 'lokrum', titolo: 'Lokrum Reserve', url: 'https://www.lokrum.hr/en/' },
    { id: 'funivia', titolo: 'Dubrovnik Cable Car, prices and timetable', url: 'https://www.dubrovnikcablecar.com/timetable-and-prices' },
    { id: 'prese', titolo: 'WorldStandards, plugs and sockets in Croatia', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/croatia/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times)', url: 'https://router.project-osrm.org' },
  ],
}
