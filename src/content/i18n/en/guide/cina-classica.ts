import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/cina-classica.ts.
 *
 * PDF guide «Classic China». The story comes from src/content/viaggi/16-cina-classica.md
 * (15 days in August 2024 with a small group of friends, independently, high-speed trains).
 * Entry, emergencies, embassy and consulates, health: Viaggiare Sicuri (updated 1 Dec 2026).
 * Forbidden City: official Palace Museum website (consulted on 2 Nov 2026).
 * Simatai and Gubei Water Town (evening visit): TravelChinaGuide, updated 30 Nov 2026; the official site wtown.com
 * does not publish prices and opening hours in a readable form (consulted on 3 Dec 2026).
 * Tickets and opening hours of the other sites have not been checked: the guide points to the official websites.
 *
 * Road distances: OSRM on OpenStreetMap. Trains, flights and ferries: straight-line distance,
 * with the time noted in the diary. Coordinates: src/content/mappe/coordinate.ts (OpenStreetMap).
 */

export const guidaCinaClassica: Guida = {
  slug: 'cina-classica',
  tripSlug: 'cina-classica',
  paese: 'China',
  titolo: 'Classic China',
  sottotitolo: 'Beijing, Xi\'an, Shanghai, Hong Kong and Macao in fifteen days of fast trains, with everything you need to sort out before you leave.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I did this trip in August 2024, with a small group of friends, independently, and it was ferociously hot: fifteen days from Beijing to Hong Kong on high-speed trains booked from Italy, and Macao as a day trip.',
    'In China almost nothing works the way it does elsewhere: credit cards, maps, tickets bought on the spot. This guide is mainly for sorting out in advance the four things that make or break the trip (payments, connection, trains, museum bookings), and then for keeping times, distances, coordinates and emergency numbers in your pocket.',
    'I rechecked the entry rules and contacts in December 2026. Many Chinese websites cannot be accessed from abroad: where I could not check a price or an opening time I left it out, and I tell you where to check it.',
  ],
  cosaInPiu: [
    'A page for each day with distances, times, GPS coordinates and a QR code to the website page',
    'The list of things to do at home: Alipay or WeChat Pay, eSIM or VPN, 12306 account, bookings in your name',
    'Forbidden City with official opening hours and tickets',
    'Visa exemption until 31 December 2028, online arrival card, Hong Kong and Macao borders',
    'Italian Embassy in Beijing, Italian consulates in Shanghai and Hong Kong, emergency numbers',
    'Mandarin phrasebook with the characters to show',
  ],
  tappe: [
    { nome: 'Beijing', gps: [39.90571, 116.3913], giorno: 'Days 1-4', etichetta: 'sinistra' },
    { nome: 'Gubei and Simatai', gps: [40.64891, 117.26699], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Xi\'an', gps: [34.261, 108.94234], giorno: 'Days 5-6', etichetta: 'sinistra' },
    { nome: 'Terracotta Army', gps: [34.40709, 109.22929], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Shanghai', gps: [31.23127, 121.47002], giorno: 'Days 7-10', etichetta: 'destra' },
    { nome: 'Suzhou', gps: [31.32635, 120.62471], giorno: 'Day 9', etichetta: 'sopra' },
    { nome: 'Zhujiajiao', gps: [31.10565, 121.04156], giorno: 'Day 10', etichetta: 'sotto' },
    { nome: 'Hong Kong', gps: [22.28183, 114.15828], giorno: 'Days 11-15', etichetta: 'destra' },
    { nome: 'Macao', gps: [22.17576, 113.55141], giorno: 'Day 13', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Beijing',
      paginaSito: '/destinazioni/cina/pechino',
      racconto:
        'You land at Capital (PEK) or Daxing (PKX): check which one before booking the transfer, because Daxing is much further out. Both are connected to the centre by metro or express trains. We kept the first day light because of the time difference: hutongs around the Drum Tower and Houhai lake, a first dinner in a neighbourhood restaurant to try the camera translator on the menu, and a test payment with Alipay in a shop.',
      tratte: [],
      senzaStrada: 'From the airport by metro or by the airport express train.',
      luoghi: [
        {
          nome: 'Houhai hutongs and the Drum Tower',
          indirizzo: 'Xicheng-Dongcheng district, Beijing',
          nota: 'Around Houhai it is now mostly bars and shops: real life is in the alleys two blocks further on.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Dongcheng, between Wangfujing and the Houhai hutongs. Choose by metro stop: the city is huge and above ground the traffic is heavy.',
    },
    {
      numero: 2,
      titolo: 'Forbidden City, Jingshan and Tiananmen',
      paginaSito: '/esperienze/cina/citta-proibita',
      racconto:
        'We entered the Forbidden City at opening time, with the booking made weeks earlier and passport in hand. The route goes from south to north: leave the central axis early and slip into the courtyards to the east, small and almost empty. Out of the north gate, ten minutes uphill on Jingshan hill and you see the whole palace from above. The afternoon in Tiananmen Square, with security checks and passport, and in the evening Peking duck in a specialist restaurant.',
      tratte: [],
      senzaStrada: 'All on foot between the Forbidden City, Jingshan and Tiananmen.',
      luoghi: [
        {
          nome: 'Forbidden City (Palace Museum)',
          indirizzo: 'Entrance through the Meridian Gate (Wumen), Dongcheng, Beijing',
          orari: '1 April-31 October 08:30-17:00, last entry 16:00. 1 November-31 March 08:30-16:30, last entry 15:30. Closed on Mondays, except public holidays',
          biglietto: '60 CNY from April to October, 40 CNY from November to March. Treasure Gallery and Clock Gallery 10 CNY each',
          web: 'intl.dpm.org.cn',
          gps: [39.91728, 116.39077],
          nota: 'No same-day tickets: you book online with your passport number. Maximum 40,000 visitors a day.',
          fonti: ['dpm'],
        },
      ],
      mangiare: [],
      dormire: 'Beijing, same area.',
    },
    {
      numero: 3,
      titolo: 'The Great Wall at Simatai and Gubei Water Town',
      paginaSito: '/destinazioni/cina/pechino',
      racconto:
        'The stretch of the Wall we did is Simatai, above Gubei Water Town, a rebuilt water village at the foot of the walls. We got there with a transfer arranged by our Beijing hotel and slept in the village; you can also book a car with DiDi. Simatai is the only stretch near Beijing that is also open in the evening, with the towers lit up: in the evening you go up and down only by cable car, and you walk between the fifth and sixth east towers. If you have a full day and want a less restored stretch, there is Jinshanling; Mutianyu takes half a day.',
      tratte: [{ da: 'Beijing', a: 'Gubei Water Town', km: 133, minuti: 98, nelMioViaggio: 'transfer arranged by the hotel' }],
      luoghi: [
        {
          nome: 'Gubei Water Town and the Simatai Great Wall',
          indirizzo: 'Gubeikou, Miyun district, Beijing',
          orari: 'Evening visit to the Wall: May-October 18:30-21:40; November-April 17:30-20:10, Friday and Saturday until 20:40',
          biglietto: 'Evening visit only as a package: village, Wall and return cable car 280 CNY adults. Guests of the village hotels: village free, Wall and cable car 120 CNY',
          web: 'wtown.com',
          gps: [40.64891, 117.26699],
          nota: 'Book at least a day ahead on the official Gubei Water Town WeChat account or through an agency. In the evening only the stretch between the fifth and sixth east towers is open, with the cable car compulsory; about 15 minutes on foot from the top station. For sunset go up 30-60 minutes early; from November to January the sun sets before the evening opening.',
          fonti: ['tcg-simatai', 'wtown', 'osm'],
        },
        {
          nome: 'Jinshanling Great Wall (alternative)',
          indirizzo: 'Luanping County, Hebei',
          gps: [40.68474, 117.23675],
          nota: 'We did not do it: a full day from Beijing, about 2 and a half hours each way and 3-4 hours of walking with no shade or places to eat. Ticket and opening hours not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Gubei Water Town, in one of the village hotels: that way entry to the village is included.',
    },
    {
      numero: 4,
      titolo: 'Temple of Heaven and Summer Palace',
      paginaSito: '/destinazioni/cina/pechino',
      racconto:
        'Day 4 starts with the transfer from Gubei: we left the village early and went straight to the Temple of Heaven, about two hours on the road. You go for the park more than the temple: every morning hundreds of retirees dance, sing, play cards and practise with swords. By ten it is all over. The afternoon at the Summer Palace, on Kunming lake, nicer to walk around than the Forbidden City. Last evening in the hutongs.',
      tratte: [{ da: 'Gubei Water Town', a: 'Temple of Heaven', km: 131, minuti: 101, nelMioViaggio: 'early-morning transfer, about 2 hours' }],
      senzaStrada: 'By metro: the Temple of Heaven and the Summer Palace are on opposite sides of the city.',
      luoghi: [
        {
          nome: 'Temple of Heaven (Tiantan)',
          indirizzo: 'Dongcheng, Beijing',
          nota: 'Ticket and opening hours not checked. The park opens long before the halls: go by 8.',
          fonti: [],
        },
        {
          nome: 'Summer Palace (Yiheyuan)',
          indirizzo: 'Haidian, Beijing',
          nota: 'Ticket and opening hours not checked. Do not put the Forbidden City, the Temple of Heaven and the Summer Palace on the same day.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Beijing.',
    },
    {
      numero: 5,
      titolo: 'Train to Xi\'an and the walls by bike',
      paginaSito: '/esperienze/cina/mura-xian-bicicletta',
      racconto:
        'High-speed train Beijing-Xi\'an, about four and a half hours. At the station you need 30-40 minutes of margin: the checks are serious and the stations are as big as airports. From Xi\'an North by metro to the centre, inside the walls. In the late afternoon a ride around the Ming walls by bike, fourteen kilometres, in the last hour of light when the lanterns come on. Dinner in stages in the Muslim Quarter: lamb skewers with cumin, roujiamo, biang biang noodles.',
      tratte: [{ da: 'Beijing', a: 'Xi\'an', km: 911, minuti: 270, mezzo: 'high-speed train (straight-line distance)', nelMioViaggio: 'about 4 and a half hours' }],
      luoghi: [
        {
          nome: 'Xi\'an Ming city walls',
          indirizzo: 'South Gate (Yongningmen), Xi\'an',
          gps: [34.26512, 108.92076],
          nota: 'Ticket, bike rental and opening hours not checked: check on the spot.',
          fonti: ['osm'],
        },
      ],
      mangiare: [
      ],
      dormire: 'Xi\'an, inside the walls near the Bell Tower: everything on foot.',
    },
    {
      numero: 6,
      titolo: 'The Terracotta Army',
      paginaSito: '/esperienze/cina/esercito-terracotta',
      racconto:
        'The morning at the Emperor Qin Shi Huang\'s Mausoleum museum, 40 minutes from the centre. Booking in your name with your passport; sales open only 7 days before. Public bus 5 (306) leaves from the railway station, cheap and direct; the «tourist buses» on the forecourt go to minor mausoleums, and that is the most common rip-off in the city. Some people visit the pits in reverse, from three to one. Do not skip the bronze chariots museum. In the afternoon the Big Wild Goose Pagoda or the Shaanxi History Museum, free but with quotas that run out in a few minutes.',
      tratte: [{ da: 'Xi\'an', a: 'Terracotta Army', km: 36, minuti: 30, nelMioViaggio: 'about 40 minutes by bus' }],
      luoghi: [
        {
          nome: 'Emperor Qin Shi Huang\'s Mausoleum Site Museum (Terracotta Army)',
          indirizzo: 'Lintong, Xi\'an',
          web: 'bmy.com.cn',
          gps: [34.40709, 109.22929],
          nota: 'Physical ticket offices closed: entry only with an online booking. Price and opening hours not checked, check on the official website.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Xi\'an.',
    },
    {
      numero: 7,
      titolo: 'Train to Shanghai and the Bund',
      paginaSito: '/esperienze/cina/bund-pudong',
      racconto:
        'High-speed train Xi\'an-Shanghai, about six hours: it is the longest leg, best in the morning. We settled in the former French Concession and our first outing was to the Bund at blue hour. The public ferry across the river costs a few yuan and shows you the colonial buildings and the skyscrapers together.',
      tratte: [{ da: 'Xi\'an', a: 'Shanghai', km: 1218, minuti: 360, mezzo: 'high-speed train (straight-line distance)', nelMioViaggio: 'about 6 hours' }],
      luoghi: [
        {
          nome: 'The Bund and the Huangpu ferry',
          indirizzo: 'Zhongshan Dong Yi Lu, Huangpu, Shanghai',
          gps: [31.23534, 121.48763],
          nota: 'The public ferry costs a few yuan: fare and timetable to be checked at the pier.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Shanghai, former French Concession.',
    },
    {
      numero: 8,
      titolo: 'French Concession, Yuyuan and Pudong',
      paginaSito: '/destinazioni/cina/shanghai',
      racconto:
        'The morning on foot in the former French Concession, among plane trees and low houses. The afternoon at Yuyuan Garden and the old town bazaar, early or late because of the crowds, then a viewpoint in Pudong: the Shanghai Tower or a rooftop bar, which costs as much as a cocktail. On Nanjing Road the tea scam is more widespread than elsewhere.',
      tratte: [],
      senzaStrada: 'On foot and by metro.',
      luoghi: [
        {
          nome: 'Yuyuan Garden',
          indirizzo: 'Old town, Huangpu, Shanghai',
          gps: [31.22893, 121.48798],
          nota: 'Ticket and opening hours not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Shanghai.',
    },
    {
      numero: 9,
      titolo: 'Suzhou and the classical gardens',
      paginaSito: '/esperienze/cina/giardini-suzhou',
      racconto:
        'A day in Suzhou, 25 minutes by high-speed train from Shanghai, on a weekday: at the weekend the crowds wipe everything out. Two or three gardens are enough. The Humble Administrator\'s Garden is the most famous and must be booked online with your passport; the Master of the Nets Garden is the smallest, the least visited and perhaps the most beautiful.',
      tratte: [{ da: 'Shanghai', a: 'Suzhou', km: 81, minuti: 25, mezzo: 'high-speed train (straight-line distance)' }],
      luoghi: [
        {
          nome: 'Humble Administrator\'s Garden (Zhuozheng Yuan)',
          indirizzo: 'Dongbei Jie, Gusu, Suzhou',
          gps: [31.32635, 120.62471],
          nota: 'Online booking with your passport. Price and opening hours not checked.',
          fonti: ['osm'],
        },
        {
          nome: 'Master of the Nets Garden (Wangshi Yuan)',
          indirizzo: 'Gusu, Suzhou',
          gps: [31.30042, 120.6298],
          nota: 'Price and opening hours not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Shanghai.',
    },
    {
      numero: 10,
      titolo: 'A water town',
      paginaSito: '/destinazioni/cina/shanghai',
      racconto:
        'As our water town we chose Suzhou, with its canals. If you want a proper village, there are the ones on the canals around Shanghai. Zhujiajiao is an hour away by metro, the most convenient and the most commercial. Tongli goes well with Suzhou, Wuzhen is the most polished and photogenic (the west section at night), Nanxun the least visited and still partly lived in. If you only want to see a canal, take Zhujiajiao; if you have a night to spend, sleep in Wuzhen.',
      tratte: [{ da: 'Shanghai', a: 'Zhujiajiao', km: 47, minuti: 34, nelMioViaggio: 'about an hour by metro' }],
      luoghi: [
        {
          nome: 'Zhujiajiao',
          indirizzo: 'Qingpu district, Shanghai',
          gps: [31.10565, 121.04156],
          nota: 'Reachable on the Shanghai metro.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Shanghai.',
    },
    {
      numero: 11,
      titolo: 'On to Hong Kong',
      paginaSito: '/destinazioni/cina/hong-kong',
      racconto:
        'High-speed train Shanghai-Hong Kong West Kowloon, about eight hours, or a two-and-a-half-hour flight: over this distance the flight saves you half a day. Either way there is a real border, with passport control on leaving mainland China and on entering Hong Kong. The first evening on the Tsim Sha Tsui waterfront and the first cha chaan teng, the Anglo-Cantonese diners.',
      tratte: [{ da: 'Shanghai', a: 'Hong Kong', km: 1231, minuti: 150, mezzo: 'flight, or a train of about 8 hours (straight-line distance)' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Hong Kong: Causeway Bay or Wan Chai on the island, Tsim Sha Tsui in Kowloon. Small, expensive rooms.',
      nota: 'In Hong Kong Alipay is not a given: you pay with the Octopus Card, international cards or cash in Hong Kong dollars.',
    },
    {
      numero: 12,
      titolo: 'Victoria Peak, Star Ferry and markets',
      paginaSito: '/esperienze/cina/star-ferry-victoria-peak',
      racconto:
        'We went up the Peak with a clear sky. The historic tram has more than an hour\'s queue in the late afternoon; bus 15 leaves right away and costs a fraction. At the top, skip the paid terrace and walk Lugard Road, the flat path around the summit: same view, free. Afternoon between Sheung Wan and the longest outdoor escalators in the world, evening in the Mong Kok markets as far as Temple Street. And a crossing on the Star Ferry: ten minutes, less than half a euro.',
      tratte: [],
      senzaStrada: 'MTR, buses, trams and the Star Ferry: all with the Octopus Card.',
      luoghi: [
        {
          nome: 'Star Ferry, Tsim Sha Tsui pier',
          indirizzo: 'Star Ferry Pier, Tsim Sha Tsui, Kowloon',
          web: 'starferry.com.hk',
          gps: [22.29354, 114.16799],
          nota: 'Up-to-date fares and timetables on the official website.',
          fonti: ['osm'],
        },
        {
          nome: 'Victoria Peak and Lugard Road',
          indirizzo: 'The Peak, Hong Kong Island',
          gps: [22.27604, 114.14546],
          nota: 'Peak Tram: check fares and timetables beforehand. Bus 15 is the queue-free alternative.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Hong Kong.',
    },
    {
      numero: 13,
      titolo: 'Macao in a day',
      paginaSito: '/destinazioni/cina/macao',
      racconto:
        'Fast ferry from Hong Kong, about an hour, with passport control on the way out and on the way back. The morning in the historic centre, on foot: Ruins of St. Paul\'s, Largo do Senado, Fortaleza do Monte, A-Ma Temple. Macanese lunch in Taipa Village, on Rua do Cunha. The afternoon on Cotai with the free casino shuttles. In the evening back to Hong Kong.',
      tratte: [
        { da: 'Hong Kong (Hong Kong-Macau Ferry Terminal)', a: 'Macao', km: 64, minuti: 60, mezzo: 'fast ferry (straight-line distance)', nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        {
          nome: 'Hong Kong-Macau Ferry Terminal',
          indirizzo: 'Shun Tak Centre, Sheung Wan, Hong Kong',
          web: 'turbojet.com.hk',
          gps: [22.28867, 114.15244],
          nota: 'Timetables and fares on the operator\'s website.',
          fonti: ['osm'],
        },
        {
          nome: 'Ruins of St. Paul\'s',
          indirizzo: 'Historic centre of Macao',
          gps: [22.19746, 113.54086],
          nota: 'Macao uses the pataca, but Hong Kong dollars are accepted at par.',
          fonti: ['osm'],
        },
      ],
      mangiare: [
      ],
      dormire: 'Hong Kong.',
    },
    {
      numero: 14,
      titolo: 'Lantau or Dragon\'s Back',
      paginaSito: '/destinazioni/cina/hong-kong',
      racconto:
        'The morning on Lantau island: Ngong Ping cable car, the Big Buddha and the stilt-house village of Tai O. Alternatively the Dragon\'s Back, a scenic trail on the south coast half an hour from the centre by metro and bus. Last dinner with Cantonese roast goose, one of the best things of the trip.',
      tratte: [],
      senzaStrada: 'MTR to Tung Chung, then the Ngong Ping 360 cable car.',
      luoghi: [
        {
          nome: 'Ngong Ping 360 and the Big Buddha',
          indirizzo: 'Tung Chung, Lantau',
          web: 'np360.com.hk',
          nota: 'Cable car fares and opening hours on the official website.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Hong Kong.',
    },
    {
      numero: 15,
      titolo: 'Departure',
      paginaSito: '/viaggi/cina-classica',
      racconto: 'Airport Express from Hong Kong Central to the airport in 24 minutes. With an afternoon flight there is time for a last dim sum and a last crossing on the Star Ferry.',
      tratte: [{ da: 'Hong Kong Central', a: 'Hong Kong Airport', km: 33, minuti: 24, mezzo: 'Airport Express (straight-line distance)' }],
      luoghi: [
        {
          nome: 'Hong Kong International Airport (HKG)',
          indirizzo: 'Chek Lap Kok, Lantau',
          web: 'mtr.com.hk',
          gps: [22.3126, 113.9173],
          nota: 'Airport Express fares on the MTR website.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Beijing', 'Xi\'an', 'Shanghai', 'Hong Kong'],
    ritorno: ['Hong Kong', 'Macao'],
    legenda: 'Solid line: the main high-speed train transfers (and the flight or train to Hong Kong). Dashed line: Macao as a day trip, there and back by ferry.',
    notaTempi: 'Trains, flights and ferries are shown with the straight-line distance and the time noted on the trip. Car and bus legs are estimated without traffic (OSRM on OpenStreetMap).',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  pass: {
    nome: 'No pass',
    titolo: 'The four things to do at home',
    occhiello: 'The first decision',
    regola:
      'China has no combined ticket. What makes or breaks the trip is done before you leave. Payments: Alipay or WeChat Pay installed, verified and linked to a Visa or Mastercard, with your passport at hand. Connection: the block on Google, WhatsApp, Instagram and YouTube can be got around with a foreign eSIM on roaming, or with a local SIM and a VPN installed and tested at home. Trains: sales open 15 days before departure, at the time the 12306 app shows for each station. Museums: Forbidden City and Terracotta Army only with a booking in your name.',
    scenari: [
      { situazione: 'You want train tickets without thinking about it', scelta: 'Trip.com: you book up to two months ahead and it converts the request when sales open, for a fee' },
      { situazione: 'You want to spend as little as possible on trains', scelta: 'The official 12306 app in English: registration with passport and foreign card, to be verified well in advance' },
      { situazione: 'You use a VPN', scelta: 'Turn it off before paying: the anti-fraud system blocks the transaction and sometimes the account' },
      { situazione: 'A «student» or someone stops you for a tea', scelta: 'Do not follow anyone into a bar or tea house: it is the most widespread scam, Viaggiare Sicuri flags it too' },
    ],
    esito: 'Calendar: avoid Golden Week (1-7 October), Chinese New Year and the first days of May. The best periods are April-May and September-October.',
    fonti: ['vs'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months of remaining validity.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'Until 31 December 2028 Italian citizens with an ordinary passport enter without a visa for tourism, for up to 30 days, and so do UK and most EU citizens; anyone travelling after 2028 must check again whether the exemption has been extended. US citizens need a visa, unless they use the 240-hour visa-free transit to a third country. No visas are issued at the border.', fonti: ['vs'] },
        { voce: 'Arrival card', valore: 'Since 20 November 2025 it is filled in online before arrival, on the National Immigration Administration website (s.nia.gov.cn) or with the «Immigration Bureau 12367» app.', fonti: ['vs'] },
        { voce: 'Registration', valore: 'Within 24 hours of arrival: in a hotel the reception does it; anyone staying in a private home goes to the local police station.', fonti: ['vs'] },
        { voce: 'Hong Kong and Macao', valore: 'Real borders, with passport control on entry and exit. Every re-entry into mainland China starts a new 30-day period.' },
        { voce: 'Customs', valore: 'From 15 September 2026 stricter checks are possible, including on electronic devices. Over 5,000 USD it is best to declare it.', fonti: ['vs'] },
        { voce: 'Drones', valore: 'Strongly discouraged. Since 1 May 2026 you cannot enter or transit Beijing with a drone.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Recommended, with medical expenses and repatriation: for foreigners a hospital stay in Beijing can cost up to €500 a day.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Yuan renminbi (CNY). In Hong Kong the Hong Kong dollar, in Macao the pataca.', fonti: ['vs'] },
        { voce: 'Payments', valore: 'Almost everything with Alipay or WeChat Pay. Physical cards work mainly in upmarket hotels. By law cash cannot be refused, but there is often no change: keep some in reserve.' },
        { voce: 'Scams', valore: 'Viaggiare Sicuri reports invitations to tea, KTV or exhibitions that end with huge bills paid under threat.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Internet', valore: 'Google, WhatsApp, Instagram, Facebook and YouTube are blocked. A foreign eSIM on roaming, or a local SIM with a VPN installed beforehand. Download offline maps, a camera translator and Amap.' },
        { voce: 'Power', valore: '230 V, 50 Hz. Type A and I sockets, often in a single combined socket: bring a universal adapter.', fonti: ['prese-cn'] },
        { voce: 'Time zone', valore: 'Seven hours ahead of Italian time, six when Italy is on daylight saving time. Hong Kong and Macao have the same time.', fonti: ['vs'] },
        { voce: 'Driving licence', valore: 'Neither the Italian licence nor the international one is recognised: you need a temporary local licence.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Health and air',
      righe: [
        { voce: 'Vaccines', valore: 'Yellow fever only if you arrive from an at-risk country, even with just a stopover. For the others ask your doctor.', fonti: ['vs'] },
        { voce: 'Hospitals', valore: 'Competent staff only in the big cities, with little English. Outside the cities facilities are poor.', fonti: ['vs'] },
        { voce: 'Pollution', valore: 'Beijing and Shanghai have days with very high fine particulate levels: check the index on aqicn.org and, at the peaks, wear a mask with a filter.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies and police', valore: '110', fonti: ['vs'] },
      { voce: 'Ambulance', valore: '120 throughout China (in Beijing 999 also answers)' },
      { voce: 'Fire brigade', valore: '119' },
      { voce: 'Emergencies in Hong Kong and Macao', valore: 'Check the local number before you leave on the consulates\' websites' },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in Beijing',
        cosa: 'Also covers Shaanxi (Xi\'an)',
        indirizzo: 'San Li Tun, 2 Dong Er Jie, 100600 Beijing',
        telefono: '+86 10 8532 7600 · ambasciata.pechino@esteri.it',
        web: 'ambpechino.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      { nome: 'Italian Embassy, emergency mobile', cosa: 'Emergencies only', telefono: '+86 139 0103 2957', stato: 'ufficiale', fonti: ['vs'] },
      {
        nome: 'Consulate General of Italy in Shanghai',
        cosa: 'Shanghai, Jiangsu (Suzhou), Zhejiang, Anhui. Emergencies: +86 139 0199 3054',
        indirizzo: 'The Center, 19th floor, 989 Chang Le Road, 200031 Shanghai',
        telefono: '+86 21 6596 5900 · info.shanghai@esteri.it',
        web: 'consshanghai.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Consulate General of Italy in Hong Kong',
        cosa: 'Hong Kong and Macao. Out-of-hours emergencies: +852 9131 5535',
        indirizzo: 'Suite 3201, 32/F Central Plaza, 18 Harbour Road, Wan Chai, Hong Kong',
        telefono: '+852 2522 0033 · segreteria.hongkong@esteri.it',
        web: 'conshongkong.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [],
  },
  contatti: [
    {
      gruppo: 'Official websites to use before you leave',
      voci: [
        { nome: 'Arrival card for foreigners', cosa: 'Fill it in online before arrival', web: 's.nia.gov.cn/ArrivalCardFillingPC', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'China Railway 12306', cosa: 'Train tickets; sales open 15 days before', web: '12306.cn', stato: 'ufficiale', fonti: [] },
        { nome: 'Palace Museum', cosa: 'Forbidden City booking with your passport', web: 'intl.dpm.org.cn', stato: 'ufficiale', fonti: ['dpm'] },
        { nome: 'Emperor Qin Shi Huang\'s Mausoleum Site Museum', cosa: 'Terracotta Army booking, 7 days before', web: 'bmy.com.cn', stato: 'ufficiale', fonti: [] },
        { nome: 'MTR Hong Kong', cosa: 'Metro and Airport Express', web: 'mtr.com.hk', stato: 'ufficiale', fonti: [] },
        { nome: 'TurboJET', cosa: 'Hong Kong-Macao ferries', web: 'turbojet.com.hk', stato: 'ufficiale', fonti: [] },
        { nome: 'Star Ferry', cosa: 'Crossing Hong Kong harbour', web: 'starferry.com.hk', stato: 'ufficiale', fonti: [] },
        { nome: 'Chinese Embassy in Italy', cosa: 'Up-to-date entry rules (for Italian travellers)', web: 'it.china-embassy.gov.cn', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Beijing and Hong Kong-Italy' },
      { voce: 'Train Beijing-Xi\'an', costo: '€40-90', nota: 'rough figure per leg, from the diary' },
      { voce: 'Train Xi\'an-Shanghai', costo: '€40-90' },
      { voce: 'Shanghai-Hong Kong', nota: 'flight or train' },
      { voce: 'Hotels up to Shanghai', costo: '€40-70', nota: 'per night, good standard' },
      { voce: 'Hotels in Hong Kong', nota: 'the most expensive item of the trip' },
      { voce: 'Meals in mainland China', costo: '€4-10' },
      { voce: 'Forbidden City', costo: '60 CNY', nota: '40 CNY from November to March' },
      { voce: 'Simatai and Gubei Water Town', costo: '120-280 CNY', nota: '120 CNY Wall and cable car if you sleep in the village, 280 CNY the full evening package; plus transfer and hotel' },
      { voce: 'Terracotta Army' },
      { voce: 'Suzhou gardens' },
      { voce: 'Ferries to Macao' },
      { voce: 'eSIM or VPN' },
    ],
    nota: 'The euro figures are the rough amounts noted in the diary, not prices paid. Fill in the empty rows yourself after checking the official websites.',
  },
  valigia: [
    { gruppo: 'Documents and phone', voci: ['Passport with 6 months of validity', 'Arrival card filled in', 'Alipay or WeChat Pay already verified', 'Foreign eSIM or tested VPN', 'Active 12306 account', 'Forbidden City and Terracotta Army bookings', 'Hotel address in Chinese characters', 'Health insurance with repatriation'] },
    { gruppo: 'Clothes', voci: ['Shoes with a good sole for the Wall', 'Hat', 'Layers for the air-conditioned stations', 'Light rain jacket'] },
    { gruppo: 'Daypack', voci: ['Warm layers for the Wall in the evening', 'Power bank', 'Offline maps and translator downloaded', 'A little cash in yuan', 'Mask with a filter for smoggy days'] },
    { gruppo: 'Tech', voci: ['Universal adapter', 'Chargers', 'No drone'] },
  ],
  lingua: {
    nome: 'Mandarin Chinese, in pinyin',
    pronuncia: 'Pinyin transcription without tones. «x» is read like a soft «sh», «q» like the «ch» in «cheese», «zh» like a hard «j» as in «jar», «c» like the «ts» in «cats», «j» like the «j» in «jeep». Outside hotels there is almost no English: show the characters. In Hong Kong and Macao people speak Cantonese, but English is enough.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello, good morning', loc: 'ni hao', scritto: '你好' },
        { it: 'Thank you', loc: 'xiexie', scritto: '谢谢' },
        { it: 'You\'re welcome', loc: 'bu keqi', scritto: '不客气' },
        { it: 'Sorry', loc: 'duibuqi', scritto: '对不起' },
        { it: 'Goodbye', loc: 'zaijian', scritto: '再见' },
        { it: 'Yes, right', loc: 'dui', scritto: '对' },
        { it: 'No, I don\'t want it', loc: 'bu yao', scritto: '不要' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'I don\'t understand', loc: 'wo ting bu dong', scritto: '我听不懂' },
        { it: 'Where is the toilet?', loc: 'cesuo zai nar?', scritto: '厕所在哪儿？' },
        { it: 'How much is it?', loc: 'duoshao qian?', scritto: '多少钱？' },
        { it: 'Too expensive', loc: 'tai gui le', scritto: '太贵了' },
        { it: 'Railway station', loc: 'huochezhan', scritto: '火车站' },
        { it: 'Metro', loc: 'ditie', scritto: '地铁' },
        { it: 'Airport', loc: 'jichang', scritto: '机场' },
        { it: 'Take me here, please', loc: 'qing dai wo qu zheli', scritto: '请带我去这里' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Water', loc: 'shui', scritto: '水' },
        { it: 'Not spicy', loc: 'bu yao la', scritto: '不要辣' },
        { it: 'The bill, please', loc: 'maidan', scritto: '买单' },
        { it: 'Delicious', loc: 'hen haochi', scritto: '很好吃' },
        { it: 'Beer', loc: 'pijiu', scritto: '啤酒' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'jiuming!', scritto: '救命！' },
        { it: 'Police', loc: 'jingcha', scritto: '警察' },
        { it: 'Hospital', loc: 'yiyuan', scritto: '医院' },
        { it: 'I need a doctor', loc: 'wo xuyao yisheng', scritto: '我需要医生' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'yi', scritto: '一' },
    { it: '2', loc: 'er', scritto: '二' },
    { it: '3', loc: 'san', scritto: '三' },
    { it: '4', loc: 'si', scritto: '四' },
    { it: '5', loc: 'wu', scritto: '五' },
    { it: '6', loc: 'liu', scritto: '六' },
    { it: '7', loc: 'qi', scritto: '七' },
    { it: '8', loc: 'ba', scritto: '八' },
    { it: '9', loc: 'jiu', scritto: '九' },
    { it: '10', loc: 'shi', scritto: '十' },
    { it: '20', loc: 'ershi', scritto: '二十' },
    { it: '100', loc: 'yibai', scritto: '一百' },
    { it: '1,000', loc: 'yiqian', scritto: '一千' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/cina-classica' },
    { titolo: 'China, the country page', path: '/destinazioni/cina' },
    { titolo: 'Beijing', path: '/destinazioni/cina/pechino' },
    { titolo: 'The Wall at Jinshanling (alternative)', path: '/esperienze/cina/muraglia-jinshanling' },
    { titolo: 'Terracotta Army', path: '/esperienze/cina/esercito-terracotta' },
    { titolo: 'Shanghai', path: '/destinazioni/cina/shanghai' },
    { titolo: 'Hong Kong', path: '/destinazioni/cina/hong-kong' },
    { titolo: 'Macao', path: '/destinazioni/cina/macao' },
  ],
  consultate: 'Consulted on 2 November 2026. Prices and opening hours change: always check the official source before paying.',
  nonVerificato: [
    'Prices and opening hours of Simatai and Gubei Water Town: the official website does not publish them in a readable form, the source is TravelChinaGuide',
    'Tickets and opening hours of Jinshanling, the Temple of Heaven, the Summer Palace, the Xi\'an walls, the Terracotta Army, Yuyuan and the Suzhou gardens: the official websites cannot be accessed from abroad or do not publish fares in a readable form',
    'Fares and timetables of the Peak Tram, Star Ferry, Airport Express, TurboJET and Ngong Ping 360: check on their official websites',
    'Emergency numbers in Hong Kong and Macao',
    'Hospitals for foreigners in Beijing, Xi\'an, Shanghai and Hong Kong',
    'Names of hotels and restaurants: the diary only has the areas',
    'Up-to-date euro-yuan exchange rate',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), China country page (updated 1 Dec 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CHN.json' },
    { id: 'dpm', titolo: 'Palace Museum, visitor information', url: 'https://intl.dpm.org.cn/visit.html?l=en' },
    { id: 'prese-cn', titolo: 'WorldStandards, power sockets in China', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/china/' },
    { id: 'tcg-simatai', titolo: 'TravelChinaGuide, Simatai at night: tickets and opening hours (updated 30 Nov 2026)', url: 'https://www.travelchinaguide.com/simatai-great-wall-at-night.htm' },
    { id: 'wtown', titolo: 'Gubei Water Town, official website', url: 'https://www.wtown.com/' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
