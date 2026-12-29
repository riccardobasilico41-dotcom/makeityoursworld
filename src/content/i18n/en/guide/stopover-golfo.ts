import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/stopover-golfo.ts.
 *
 * PDF guide «The Gulf on a stopover». The story comes from
 * src/content/viaggi/21-stopover-golfo.md and the website pages (countries and
 * destinations of the Emirates, Qatar and Saudi Arabia, with the comparison of the
 * stopover programmes checked in September 2026). Emergencies, embassies, entry rules
 * and hospitals were rechecked on 2 Nov 2026 against the sources at the end.
 *
 * Distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Photon geocoder).
 */

export const guidaStopoverGolfo: Guida = {
  slug: 'stopover-golfo',
  tripSlug: 'stopover-golfo',
  paese: 'Emirates · Qatar · Saudi Arabia',
  titolo: 'The Gulf on a stopover',
  sottotitolo: 'Dubai, Sharjah, Abu Dhabi, Doha and Jeddah, in 24-48 hour blocks or all in a row. How to use the airlines\' programmes and what to see at each stop.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I saw these places on many stopovers in recent years, on the way to Asia, independently, using the stopovers of the Gulf airlines. It is not a classic itinerary: it is four separate blocks, each good for a 24 or 48-hour stopover, which put together make a week between November and March, the only season when you can be outdoors.',
    'Here you will find, for each day, the route from the airport, the places with address and coordinates, and then the rules that really matter in these three countries: who gives you the hotel and on what conditions, visas, alcohol, medicines, emergency numbers, embassies and consulates, hospitals.',
    'The conditions of the stopover programmes change often: the ones I give are the latest I checked on the airlines\' websites. Check them again there before booking.',
  ],
  cosaInPiu: [
    'The comparison between Dubai Connect, Etihad Stopover, Qatar Airways Stopover and the Saudi stopover visa, with the conditions that cancel the offer',
    'A page for each block with the route from the airport, kilometres, coordinates and opening hours of the places',
    'Entry rules, alcohol, controlled medicines, VoIP, dress: the differences between the three countries',
    'Emergency numbers for the three countries, Italian Embassies and Consulates with their on-call mobiles',
    'Hospitals in Dubai and Abu Dhabi from the British government list',
    'Packing list and Gulf Arabic phrasebook',
  ],
  tappe: [
    { nome: 'Dubai', gps: [25.26423, 55.30017], giorno: 'Day 1 · Day 2', etichetta: 'destra' },
    { nome: 'Sharjah', gps: [25.36489, 55.38926], giorno: 'Day 2', etichetta: 'sopra' },
    { nome: 'Abu Dhabi', gps: [24.47419, 54.34019], giorno: 'Day 3 · Day 4', etichetta: 'sotto' },
    { nome: 'Doha', gps: [25.29554, 51.53942], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Khor Al Adaid', gps: [24.7702, 51.48139], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Jeddah', gps: [21.48604, 39.1877], giorno: 'Day 7', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Dubai, the first 24 hours',
      paginaSito: '/destinazioni/emirati-arabi-uniti/dubai',
      racconto:
        'From the airport by metro to the centre. First stop Al Fahidi, the gypsum and coral houses with their wind towers, which you can walk round in an hour. Then across the creek by abra for one dirham, with the loaded dhows moored at Deira, and the spice and gold souqs. Dinner between Karama and Bur Dubai, Pakistani and Indian food for under ten euros. The Burj Khalifa at sunset only with a ticket bought days in advance.',
      tratte: [
        { da: 'DXB Airport', a: 'Al Fahidi (Bur Dubai)', km: 20, minuti: 32, mezzo: 'metro', nelMioViaggio: 'about 20 minutes by metro to the centre' },
      ],
      luoghi: [
        {
          nome: 'Al Fahidi, historic district',
          indirizzo: 'Al Fahidi Street, Bur Dubai',
          gps: [25.26423, 55.30017],
          nota: 'You can walk round it in an hour. The abra stations are on the creek a few minutes away.',
          fonti: ['osm', 'sito-dubai'],
        },
        {
          nome: 'Bur Dubai abra station',
          gps: [25.26442, 55.29271],
          biglietto: '1 AED per crossing (on my trip), in cash',
          fonti: ['osm'],
        },
        {
          nome: 'Burj Khalifa, At the Top',
          indirizzo: 'Downtown Dubai, entrance from the Dubai Mall',
          biglietto: 'From about 170 AED (price on my trip); sunset slots cost more and sell out first',
          gps: [25.19703, 55.27413],
          nota: 'Buy online days in advance. Up-to-date prices and opening hours only on the official website.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'With Dubai Connect the hotel is assigned and you cannot choose it. Outside the programme, Deira and Bur Dubai for low prices and the metro, Downtown to stay right below the Burj Khalifa.',
      nota: 'The time you really have is less than the layover: between getting off the plane, checks and going back three hours early, under ten hours it is not worth going out.',
      costiNoti: ['Abra: 1 AED', 'Dinner in Karama or Bur Dubai: under €10', 'Burj Khalifa: from about 170 AED'],
    },
    {
      numero: 2,
      titolo: 'Dubai, the second day',
      paginaSito: '/destinazioni/emirati-arabi-uniti/dubai',
      racconto:
        'In the morning Alserkal Avenue, the galleries in old warehouses, or the Museum of the Future with Arabic calligraphy on its façade. Afternoon and evening in the desert: a safari with dune bashing and dinner at the camp. Organised, on modest dunes half an hour from the city and with ten other 4x4s, but still a pleasant evening. From Dubai we also went to Sharjah, the neighbouring emirate: half a day for the Museum of Islamic Civilization and the restored old town. Alcohol is completely banned there and people dress more covered than in Dubai.',
      tratte: [
        { da: 'Al Fahidi (Dubai)', a: 'Museum of Islamic Civilization (Sharjah)', km: 21, minuti: 24, mezzo: 'taxi or bus E303', nelMioViaggio: 'at rush hour the traffic between the two cities doubles the time' },
      ],
      senzaStrada: 'Metro and taxis in the city. For the safari the operator picks you up at your hotel.',
      luoghi: [
        {
          nome: 'Alserkal Avenue',
          indirizzo: 'Al Quoz Industrial Area 1, Dubai',
          gps: [25.14122, 55.22566],
          nota: 'Gallery opening hours not verified: many close on Monday or Friday, check first.',
          fonti: ['osm'],
        },
        {
          nome: 'Museum of the Future',
          indirizzo: 'Sheikh Zayed Road, next to Emirates Towers metro station',
          gps: [25.21915, 55.28187],
          nota: 'Timed tickets online; price and opening hours not verified.',
          fonti: ['osm'],
        },
        {
          nome: 'Museum of Islamic Civilization, Sharjah',
          indirizzo: 'Corniche Street, Al Majarrah, Sharjah',
          gps: [25.36489, 55.38926],
          nota: 'In an old souq on the waterfront. Ticket about 10 AED, on Fridays open only in the afternoon: check the opening hours on the Sharjah Museums website. A few minutes\' walk away is the Heart of Sharjah, the restored old town.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Dubai.',
      costiNoti: ['Evening desert safari: 200-400 AED (prices from my trip, depending on the package)'],
      nota: 'The real desert is at Liwa, two hours from Abu Dhabi: see Day 4.',
    },
    {
      numero: 3,
      titolo: 'Abu Dhabi, the Grand Mosque',
      paginaSito: '/destinazioni/emirati-arabi-uniti/abu-dhabi',
      racconto:
        'We went to the Sheikh Zayed Grand Mosque in the late afternoon: the columns inlaid with mother-of-pearl, the largest hand-knotted carpet in the world, the marble that changes colour with the lights at night. In the evening the Corniche or the Al Mina fish market, where you choose at the counter and they cook the fish for you next door.',
      tratte: [{ da: 'Dubai, Al Fahidi', a: 'Sheikh Zayed Grand Mosque', km: 135, minuti: 88, mezzo: 'bus or taxi', nelMioViaggio: 'about 2 hours by bus' }],
      luoghi: [
        {
          nome: 'Sheikh Zayed Grand Mosque',
          indirizzo: 'Sheikh Rashid Bin Saeed Street, Abu Dhabi',
          biglietto: 'Free, with a timed booking',
          gps: [24.41245, 54.47427],
          nota: 'It is the only mosque in the Emirates open to non-Muslims, outside prayer times and not on Friday mornings. Arms and legs covered for everyone, head covered for women: arrive already dressed correctly.',
          fonti: ['vs-are', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Etihad stopover hotel (1-2 free nights, to be added while booking the flight). Outside the programme, the Corniche.',
    },
    {
      numero: 4,
      titolo: 'Abu Dhabi, the Louvre (and Liwa or Al Ain)',
      paginaSito: '/destinazioni/emirati-arabi-uniti/liwa-al-ain',
      racconto:
        'The Louvre Abu Dhabi on Saadiyat Island, where the building matters as much as the collection: under the dome of metal stars the light moves all day long. The collection is arranged by period, so the same room holds objects from cultures that never knew each other. With an extra day you can go to Liwa, two hours away, on the edge of the Rub\' al-Khali, or to the UNESCO oasis of Al Ain.',
      tratte: [{ da: 'Grand Mosque', a: 'Louvre Abu Dhabi (Saadiyat)', km: 23, minuti: 23, mezzo: 'taxi' }],
      luoghi: [
        {
          nome: 'Louvre Abu Dhabi',
          indirizzo: 'Saadiyat Cultural District, Abu Dhabi',
          biglietto: 'About 65 AED on my trip',
          gps: [24.53368, 54.39861],
          nota: 'Up-to-date opening hours and price on the official website (louvreabudhabi.ae): I could not verify them.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Abu Dhabi.',
      nota: 'The desert is not something to do on your own: Viaggiare Sicuri advises against trips without a guide and without equipment.',
    },
    {
      numero: 5,
      titolo: 'Doha, the fourteen-dollar stopover',
      paginaSito: '/destinazioni/qatar/doha',
      racconto:
        'The Qatar Airways stopover is booked on the Discover Qatar portal with your flight booking reference. Metro from the airport and first stop at Pei\'s Museum of Islamic Art, with the West Bay skyline from the steps at sunset. In the evening Souq Waqif: the falcon wing and the falcon hospital, where you can walk in and watch. Dinner in the souq and karak chai at the kiosks.',
      tratte: [{ da: 'Hamad Airport (DOH)', a: 'Museum of Islamic Art', km: 9, minuti: 14, mezzo: 'metro', nelMioViaggio: 'about 20 minutes' }],
      luoghi: [
        {
          nome: 'Museum of Islamic Art (MIA)',
          indirizzo: 'Off Al Corniche Street, Doha',
          orari: 'Sun, Mon, Tue and Sat 09:00-19:00; Thu 09:00-21:00; Fri 13:30-19:00; closed on Wednesdays. Also closed on Saturday 7 Nov 2026',
          telefono: '+974 4422 4444',
          web: 'mia.org.qa',
          gps: [25.29554, 51.53942],
          nota: 'The price is only shown on the Qatar Museums online ticket office. The MIA park is open 24 hours.',
          fonti: ['mia', 'osm'],
        },
        {
          nome: 'Souq Waqif',
          gps: [25.28615, 51.53274],
          fonti: ['osm'],
        },
        {
          nome: 'Souq Waqif Falcon Hospital',
          gps: [25.28881, 51.53098],
          biglietto: 'No ticket needed (on my trip)',
          nota: 'Opening hours not verified.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Qatar Airways stopover programme hotel: four stars from about 14 dollars per person per night, five stars from 20-30, from 1 to 4 nights.',
      costiNoti: ['4-star hotel with the stopover: from about $14 per person per night', 'Karak chai: a few cents'],
      nota: 'In Qatar dress in public is more conservative than in Dubai: shoulders and knees covered.',
    },
    {
      numero: 6,
      titolo: 'Khor Al Adaid, the sea inside the desert',
      paginaSito: '/destinazioni/qatar/qatar-deserto-nord',
      racconto:
        'An hour and a half from Doha, the last half hour on sand: the driver lets the tyres down and you go up and down the dunes until the sea appears below, an arm of the Gulf that reaches kilometres into the desert with Saudi Arabia on the far shore. We stayed until sunset; after dark the temperature drops a lot, even in winter. The alternative is the north: Al Zubarah, Al Jumail and Richard Serra\'s steel plates in the Brouq desert.',
      tratte: [
        { da: 'Doha, Souq Waqif', a: 'Sealine (end of the tarmac)', km: 54, minuti: 45, nelMioViaggio: 'to the inland sea about 1 hour and a half, the last half hour on sand by 4x4' },
      ],
      luoghi: [
        {
          nome: 'Khor Al Adaid (inland sea)',
          indirizzo: 'South-east Qatar, on the border with Saudi Arabia',
          gps: [24.7702, 51.48139],
          nota: 'Only by 4x4 with an experienced driver: in an ordinary car you get stuck in the sand. Viaggiare Sicuri recommends specialised agencies and a policy that covers passengers.',
          fonti: ['osm', 'vs-qat'],
        },
      ],
      mangiare: [],
      dormire: 'Doha, or a tented camp in the desert.',
      costiNoti: ['4x4 trip: 250-500 QAR depending on the package (prices from my trip)'],
    },
    {
      numero: 7,
      titolo: 'Jeddah, the Saudi stopover',
      paginaSito: '/destinazioni/arabia-saudita/jeddah',
      racconto:
        'Here you do not save on the hotel but on the visa: flying Saudia or flynas you apply online for the free stopover visa, up to 4 days. Al-Balad, the UNESCO old town of coral-stone tower houses with teak rawashin, is best seen in the last hour of light. In the evening the Corniche, which on Thursdays fills with families with carpets and barbecues until midnight.',
      tratte: [{ da: 'King Abdulaziz Airport (JED)', a: 'Al-Balad', km: 23, minuti: 24, mezzo: 'taxi or app' }],
      luoghi: [
        {
          nome: 'Al-Balad, historic Jeddah (UNESCO)',
          gps: [21.48604, 39.1877],
          nota: 'By day it is dusty and full of scaffolding: go in the last hour of light.',
          fonti: ['osm'],
        },
        {
          nome: 'Jeddah Corniche',
          gps: [21.62618, 39.10477],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Near Al-Balad for the historic part, or on the Corniche for the sea and restaurants.',
      nota: 'In Saudi Arabia there is no alcohol, in any hotel: bringing it in is a serious crime. Mecca is off limits to non-Muslims, and the road that leads there also has a compulsory exit.',
    },
  ],
  mappa: {
    percorso: ['Dubai', 'Abu Dhabi', 'Doha', 'Khor Al Adaid'],
    ritorno: ['Doha', 'Jeddah'],
    legenda: 'Solid line: the order of the blocks (Abu Dhabi-Doha by air). Dashed line: the flight to Jeddah. Coastlines not drawn.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). In Dubai and Doha at rush hour, count on double.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  pass: {
    nome: 'stopover programmes',
    titolo: 'Which stopover programme?',
    occhiello: 'The first decision',
    regola:
      'Dubai Connect is compensation, all the others are choices. Dubai Connect (Emirates) gives you a free hotel, meals, transfers and transit visa for layovers in Dubai of roughly 8 to 26 hours, but only if that is the shortest connection available, on a single Emirates ticket; the hotel is assigned. Etihad gives you one or two free nights in Abu Dhabi if you add a stop of at least 24 hours while booking a return trip. Qatar Airways sells four-star hotels from about 14 dollars per person per night (from 1 to 4 nights, layover between 12 and 96 hours) on Qatar, codeshare and oneworld tickets, to be booked on Discover Qatar with the flight reference. Saudia and flynas give a free stopover visa, a 4-day stay within 3 months.',
    scenari: [
      { situazione: 'You already have a long, unavoidable layover in Dubai with Emirates', scelta: 'Dubai Connect: ask for it, it is free' },
      { situazione: 'You chose a later flight yourself to stop in Dubai', scelta: 'Dubai Connect does not apply: compare the Dubai Stopover package with booking independently' },
      { situazione: 'You fly Etihad and want two real days of sightseeing', scelta: 'Abu Dhabi Stopover, to be added while booking' },
      { situazione: 'You fly Qatar Airways or oneworld and have at least 12 hours', scelta: 'Doha stopover on Discover Qatar: the best value for money' },
      { situazione: 'You want to see Jeddah or AlUla without a tourist visa', scelta: 'Saudia or flynas ticket and free stopover visa, applied for right after buying' },
    ],
    esito: 'The conditions change often and without notice: time thresholds, prices and portals must be checked again on the airlines\' official websites before booking.',
    fonti: ['sito-dubai', 'vs-sau'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' remaining validity on entry in all three countries. The Emirates also turn people away for damaged passports.', fonti: ['vs-are', 'vs-qat', 'vs-sau'] },
        { voce: 'Emirates', valore: 'No visa for EU citizens for up to 90 days in any 180.', fonti: ['vs-are'] },
        { voce: 'Qatar', valore: 'Tourist visa issued on arrival, usually 30 days, with a passport valid for 6 months and a confirmed return ticket; some airlines also ask for the hotel booking. Not needed for airport transit.', fonti: ['vs-qat'] },
        { voce: 'Saudi Arabia', valore: 'Tourist visa online at visa.visitsaudi.com, or a free electronic transit visa with a Saudia or flynas ticket: a 4-day stay within 3 months. Health insurance is also required.', fonti: ['vs-sau'] },
        { voce: 'Medicines', valore: 'The Emirates and Qatar treat some European over-the-counter medicines as narcotics. Bring the prescription and a medical certificate in English; in the Emirates controlled medicines must be authorised on the EDE portal or declared at customs.', fonti: ['vs-are', 'vs-qat'] },
      ],
    },
    {
      titolo: 'Money, phone, power',
      righe: [
        { voce: 'Currencies', valore: 'UAE dirham (AED), Qatari riyal (QAR), Saudi riyal (SAR), all pegged to the dollar. Cards, contactless included, are accepted almost everywhere.', fonti: ['vs-are', 'vs-qat', 'vs-sau'] },
        { voce: 'Calls', valore: 'In the Emirates and Qatar VoIP calls are restricted on local networks: WhatsApp sends messages but does not make calls. A foreign eSIM on roaming solves it.' },
        { voce: 'Plugs', valore: 'British type G in all three countries: the European adapter does not fit.' },
        { voce: 'Time zone', valore: 'Emirates UTC+4 (3 hours ahead of Italy in winter, 2 in summer). Qatar and Saudi Arabia UTC+3 (2 hours ahead in winter, 1 in summer).', fonti: ['vs-are', 'vs-qat', 'vs-sau'] },
      ],
    },
    {
      titolo: 'Alcohol, dress, photos',
      righe: [
        { voce: 'Emirates', valore: 'Alcohol only in licensed venues, from age 21; drinking in public places is banned; driving after even a little alcohol leads to prison. In the emirate of Sharjah alcohol is prohibited.', fonti: ['vs-are'] },
        { voce: 'Qatar', valore: 'Importing alcohol and pork is banned. Foreigners drink in hotels and private homes.', fonti: ['vs-qat'] },
        { voce: 'Saudi Arabia', valore: 'Alcohol, drugs and pornography are banned and punished very harshly. Covering, loose clothes, shoulders and knees covered; no criticism of religion or the royal family.', fonti: ['vs-sau'] },
        { voce: 'Photos', valore: 'In the Emirates photographing government buildings, police, military areas, embassies, oil facilities or airports, even by mistake in the background, can lead to arrest.', fonti: ['vs-are'] },
        { voce: 'Public affection', valore: 'To be avoided in all three countries. Homosexuality is a crime in Qatar and Saudi Arabia and can be punished in the Emirates.', fonti: ['vs-are', 'vs-qat', 'vs-sau'] },
      ],
    },
    {
      titolo: 'Safety and calendar (autumn 2026)',
      righe: [
        { voce: 'Overview', valore: 'Low crime in all three. Viaggiare Sicuri does not rule out hostile actions linked to the region\'s conflicts against infrastructure in the Emirates and Qatar: follow the instructions of the authorities and of the Italian Embassy.', fonti: ['vs-are', 'vs-qat'] },
        { voce: 'Saudi Arabia', valore: 'Avoid the provinces of Jazan, Najran and Aseer (Houthi attacks since July 2026) and the border areas with Yemen, Iraq and Bahrain. Follow the Civil Defence «early warning» alerts.', fonti: ['vs-sau'] },
        { voce: 'Climate', valore: 'From May to October temperatures go above 45-50 degrees with humidity up to 90%. Go between November and March.', fonti: ['vs-are', 'vs-qat'] },
        { voce: 'Ramadan', valore: 'In the Emirates, from dawn to sunset, non-Muslims too are banned from eating, drinking (water included) and smoking in public. In 2027 Ramadan is expected around 8 February-9 March.', fonti: ['vs-are', 'ramadan'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emirates: police · ambulance · fire brigade', valore: '999 · 998 · 997', fonti: ['uk-are'] },
      { voce: 'Qatar: single number', valore: '999', fonti: ['vs-qat', 'uk-qat'] },
      { voce: 'Saudi Arabia: single number', valore: '911 (112 without a Saudi SIM)', fonti: ['uk-sau'] },
      { voce: 'Saudi Arabia: police · fire brigade · ambulance', valore: '999 · 998 · 997', fonti: ['vs-sau'] },
      { voce: 'Emirates: Ministry of Health (medicines)', valore: '+971 800 11111', fonti: ['vs-are'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Abu Dhabi',
        cosa: 'Switchboard',
        indirizzo: 'Etihad Towers, Corniche Road, Tower 3, floors 28 and 19, Abu Dhabi',
        telefono: '+971 2 443 5622 · emergencies (emirate of Abu Dhabi) +971 50 818 0780 · italianembassy.abudhabi@esteri.it',
        web: 'ambabudhabi.esteri.it',
        stato: 'ufficiale',
        avviso: 'The emergency mobile answers Mon-Fri 16-22, public holidays 9-22.',
        fonti: ['vs-are'],
      },
      {
        nome: 'Consulate General of Italy in Dubai',
        cosa: 'Dubai and the northern emirates',
        indirizzo: 'World Trade Center, Dubai',
        telefono: '+971 4 331 4167 · emergencies +971 50 656 3375 · consular.dubai@esteri.it',
        web: 'consdubai.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs-are'],
      },
      {
        nome: 'Embassy of Italy in Doha',
        cosa: 'Switchboard',
        indirizzo: 'Alfardan Office Tower, 23rd floor, 61 Al Funduq Street, Doha',
        telefono: '+974 4483 1828 · emergencies +974 5551 3365 · doha.ambasciata@esteri.it',
        web: 'ambdoha.esteri.it',
        stato: 'ufficiale',
        avviso: 'The emergency mobile answers Mon-Thu from 14:00 to 8:30, Friday and Saturday 24 hours.',
        fonti: ['vs-qat'],
      },
      {
        nome: 'Consulate General of Italy in Jeddah',
        cosa: 'Covers Jeddah, Mecca, Medina and the south-west',
        indirizzo: 'Prince Faisal Bin Fahad Street, building 6535, Al Shati, Jeddah',
        telefono: '+966 12 642 1451 · emergencies +966 50 667 8310 · anagrafe.gedda@esteri.it',
        stato: 'ufficiale',
        avviso: 'Open to the public Sun-Thu 9:30-13:00. Italian citizens should report their presence by email with dates and address.',
        fonti: ['vs-sau'],
      },
      {
        nome: 'Embassy of Italy in Riyadh',
        cosa: 'Switchboard',
        indirizzo: '3639 Al Adamri Street, Diplomatic Quarter, Riyadh',
        telefono: '+966 11 488 1212 · emergencies +966 50 525 4792',
        web: 'ambriad.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs-sau'],
      },
    ],
    ospedali: [
      { nome: 'Rashid Hospital', cosa: 'Dubai, public', indirizzo: 'Umm Hurair Second, Dubai', telefono: '+971 4 219 1000', stato: 'ufficiale', avviso: 'British government list (March 2023).', fonti: ['uk-are-med'] },
      { nome: 'Mediclinic City Hospital', cosa: 'Dubai, private', indirizzo: 'Dubai Healthcare City', telefono: '+971 800 1999', stato: 'ufficiale', avviso: '2023 list.', fonti: ['uk-are-med'] },
      { nome: 'King\'s College Hospital London Dubai', cosa: 'Dubai, private', indirizzo: 'Dubai Hills, Al Khail Road', telefono: '+971 4 247 7777', stato: 'ufficiale', avviso: '2023 list.', fonti: ['uk-are-med'] },
      { nome: 'Sheikh Khalifa Medical City', cosa: 'Abu Dhabi, public', indirizzo: 'Karama Street, Al Tibbiya, Abu Dhabi', telefono: '+971 2 819 0000', stato: 'ufficiale', avviso: '2023 list.', fonti: ['uk-are-med'] },
      { nome: 'Mediclinic Airport Road Hospital', cosa: 'Abu Dhabi, private', indirizzo: 'Airport Road, next to Zayed Sports City', telefono: '+971 800 2000', stato: 'ufficiale', avviso: '2023 list.', fonti: ['uk-are-med'] },
      { nome: 'Doha and Jeddah', cosa: 'No hospital with a verified number', stato: 'ufficiale', avviso: 'Call 999 (Qatar) or 911 (Saudi Arabia), or ask your hotel. Saudi facilities are of Western standard, those in Qatar generally good.', fonti: ['vs-qat', 'vs-sau'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Stopover programmes and visas',
      nota: 'Conditions summarised on the «Which stopover programme?» page. The airlines\' websites cannot be read automatically: open them yourself before booking.',
      voci: [
        { nome: 'Emirates, Dubai Connect', cosa: 'Free hotel for long, unavoidable layovers in Dubai', web: 'emirates.com', stato: 'ufficiale', fonti: ['sito-dubai'] },
        { nome: 'Etihad, Abu Dhabi Stopover', cosa: '1-2 free nights with a stop of at least 24 hours', web: 'etihad.com', stato: 'ufficiale', fonti: ['sito-dubai'] },
        { nome: 'Discover Qatar', cosa: 'Qatar Airways stopover portal, you use your flight booking reference', web: 'discoverqatar.qa', stato: 'ufficiale', fonti: ['sito-dubai'] },
        { nome: 'Saudia · flynas', cosa: 'Free stopover visa for Saudi Arabia', web: 'saudia.com · flynas.com', stato: 'ufficiale', fonti: ['vs-sau'] },
        { nome: 'Visit Saudi, visas', cosa: 'Electronic tourist visa', web: 'visa.visitsaudi.com', stato: 'ufficiale', fonti: ['vs-sau'] },
        { nome: 'Embassy of Qatar in Rome', cosa: 'Entry to Qatar (for travellers from Italy)', telefono: '+39 06 4424 9450 · rome@mofa.gov.qa', stato: 'ufficiale', fonti: ['vs-qat'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights (with the Gulf stopovers)' },
      { voce: 'Hotel Dubai (Dubai Connect or independent booking)' },
      { voce: 'Abra on the creek', costo: '1 AED', nota: 'per crossing' },
      { voce: 'Dinner in Karama or Bur Dubai', costo: 'under €10' },
      { voce: 'Burj Khalifa', costo: 'from about 170 AED' },
      { voce: 'Evening desert safari', costo: '200-400 AED' },
      { voce: 'Hotel Abu Dhabi', costo: 'free', nota: 'Etihad stopover, 1-2 nights' },
      { voce: 'Louvre Abu Dhabi', costo: 'about 65 AED' },
      { voce: 'Hotel Doha', costo: 'from about $14', nota: 'per person per night, Qatar stopover' },
      { voce: 'Trip to Khor Al Adaid', costo: '250-500 QAR' },
      { voce: 'Saudi visa', costo: 'free', nota: 'Saudia or flynas stopover visa' },
      { voce: 'Hotel Jeddah' },
      { voce: 'Taxis and metro' },
      { voce: 'Roaming eSIM' },
      { voce: 'Meals' },
    ],
    nota: 'The figures are those from my trip and from the programme conditions checked in September 2026. You fill in the empty rows.',
  },
  valigia: [
    {
      gruppo: 'Documents',
      voci: ['Passport with 6 months\' validity and in good condition', 'Printed return ticket (Qatar)', 'Booking reference for Discover Qatar', 'Printed Saudi stopover visa', 'Health insurance valid in Saudi Arabia', 'Prescription and medical certificate in English for medicines', 'Contactless credit card'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Light long trousers', 'Tops with sleeves, not tight', 'Headscarf for women (mosque)', 'Sweatshirt for freezing planes, metro and museums', 'Warm layer for the desert in the evening', 'Comfortable shoes'],
    },
    {
      gruppo: 'Tech and backpack',
      voci: ['Type G adapter', 'Foreign roaming eSIM', 'Power bank', 'Water bottle', 'Sunscreen and sunglasses', 'Offline maps'],
    },
  ],
  lingua: {
    nome: 'Gulf Arabic, transliterated',
    pronuncia: 'In all three countries English is almost always enough. A few words of Arabic are appreciated. Simplified transcription, with vowels read as in Italian. «kh» like the Spanish jota (the «ch» in Scottish «loch»), «ʿ» is a throat sound.',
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
        { it: 'OK, fine', loc: 'zēn' },
        { it: 'God willing', loc: 'inshallah' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'wēn…?' },
        { it: 'How much is it?', loc: 'bikam?' },
        { it: 'Too expensive', loc: 'ghāli wāyed' },
        { it: 'That\'s enough', loc: 'bas' },
        { it: 'Let\'s go', loc: 'yalla' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'māy' },
        { it: 'Tea · Coffee', loc: 'chāy · gahwa' },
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
    { titolo: 'The full trip', path: '/viaggi/stopover-golfo' },
    { titolo: 'Dubai and the programme comparison', path: '/destinazioni/emirati-arabi-uniti/dubai' },
    { titolo: 'Doha', path: '/destinazioni/qatar/doha' },
    { titolo: 'Jeddah', path: '/destinazioni/arabia-saudita/jeddah' },
    { titolo: 'The creek by abra', path: '/esperienze/emirati-arabi-uniti/creek-souq-dubai' },
    { titolo: 'The Sheikh Zayed Grand Mosque', path: '/esperienze/emirati-arabi-uniti/moschea-sheikh-zayed' },
    { titolo: 'The Louvre Abu Dhabi', path: '/esperienze/emirati-arabi-uniti/louvre-abu-dhabi' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Stopover programmes change often: before booking, always look at the airline\'s website.',
  nonVerificato: [
    'Current conditions of the stopover programmes: the Emirates, Etihad, Qatar Airways, Discover Qatar and Saudia websites could not be read, I give the ones checked for the website in September 2026',
    'Up-to-date prices and opening hours of the Burj Khalifa, the Museum of the Future, the Louvre Abu Dhabi and the Museum of Islamic Art',
    'Opening hours of the Alserkal Avenue galleries and the falcon hospital',
    'Hospitals in Doha and Jeddah with a phone number',
    'Names of the hotels on the trip: not noted',
    'Prices of metro, taxis and eSIM',
  ],
  fonti: [
    { id: 'vs-are', titolo: 'Viaggiare Sicuri, United Arab Emirates page (updated 6 Jul 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/ARE.json' },
    { id: 'vs-qat', titolo: 'Viaggiare Sicuri, Qatar page (revised 29 Sep 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/QAT.json' },
    { id: 'vs-sau', titolo: 'Viaggiare Sicuri, Saudi Arabia page (updated 21 Sep 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/SAU.json' },
    { id: 'uk-are', titolo: 'UK Foreign Office, UAE: getting help', url: 'https://www.gov.uk/foreign-travel-advice/united-arab-emirates/getting-help' },
    { id: 'uk-qat', titolo: 'UK Foreign Office, Qatar: getting help', url: 'https://www.gov.uk/foreign-travel-advice/qatar/getting-help' },
    { id: 'uk-sau', titolo: 'UK Foreign Office, Saudi Arabia: getting help', url: 'https://www.gov.uk/foreign-travel-advice/saudi-arabia/getting-help' },
    { id: 'uk-are-med', titolo: 'UK Government, List of medical facilities in the UAE (10 Mar 2023)', url: 'https://www.gov.uk/government/publications/united-arab-emirates-list-of-medical-facilities/list-of-medical-facilities-in-the-uae' },
    { id: 'mia', titolo: 'Museum of Islamic Art, visit', url: 'https://mia.org.qa/en/visit/' },
    { id: 'sito-dubai', titolo: 'Make It Yours World, Dubai and the stopover programmes (checked in September 2026)', url: 'https://makeityoursworld.vercel.app/destinazioni/emirati-arabi-uniti/dubai' },
    { id: 'ramadan', titolo: 'Timeanddate, start of Ramadan 2027', url: 'https://timeanddate.com/holidays/morocco/ramadan-begins' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates, Photon geocoder)', url: 'https://photon.komoot.io' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
