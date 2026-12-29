import type { Guida } from '@/content/guide/types'
import { guidaCinaClassica as cn } from './cina-classica'

/**
 * English translation of src/content/guide/cina-paesaggi.ts.
 *
 * PDF guide «Landscapes of China». The story comes from src/content/viaggi/17-cina-paesaggi.md
 * (18 days in May 2026 with a small group of friends, independently, domestic flights and high-speed trains).
 * The country sections (entry, money, health, embassy, phrasebook) are the same as in the
 * Classic China guide, from Viaggiare Sicuri (updated 8 Oct 2026); here the consulates
 * covering Chongqing, Sichuan, Yunnan, Hunan and Guangxi are added.
 * Park tickets and opening hours not checked: the guide points to the official websites.
 *
 * Road distances: OSRM on OpenStreetMap. Trains and flights: straight-line distance,
 * with the time from the diary. Coordinates: src/content/mappe/coordinate.ts (OpenStreetMap).
 */

export const guidaCinaPaesaggi: Guida = {
  ...cn,
  slug: 'cina-paesaggi',
  tripSlug: 'cina-paesaggi',
  titolo: 'Landscapes of China',
  sottotitolo: 'Chongqing, Zhangjiajie, Chengdu, Yunnan and the Li River: eighteen days of mountains, gorges and karst towers, with what you need to do them again.',
  intro: [
    'I did this trip in May 2026, with another small group of friends, independently, with domestic flights and fast trains booked in advance: eighteen days from Chongqing to Guilin by way of the pillars of Zhangjiajie, the pandas of Chengdu, Lijiang, Tiger Leaping Gorge and Yangshuo.',
    'It is a trip of altitudes and bookings: lifts, cable cars, shows and panda bases have time slots and daily quotas. This guide lines up times, distances, coordinates, the official contacts and the things to sort out before you leave.',
    'I rechecked the entry rules and contacts in December 2026. The websites of Chinese parks are hard to consult from abroad: where I could not check a price or an opening time I left it out.',
  ],
  cosaInPiu: [
    'A page for each day with distances, times, GPS coordinates and a QR code to the website page',
    'The quota bookings to make in advance: pandas, Tianmen Shan, Yulong Xueshan, Impression Lijiang',
    'Altitude and cold: what changes above 3,000 metres',
    'Visa exemption until 31 December 2028, online arrival card, payments and connection',
    'Italian Embassy in Beijing and Italian consulates in Chongqing and Guangzhou, emergency numbers',
    'Mandarin phrasebook with the characters to show',
  ],
  tappe: [
    { nome: 'Chongqing', gps: [29.56528, 106.57713], giorno: 'Days 1-2', etichetta: 'sinistra' },
    { nome: 'Furong Zhen', gps: [28.77307, 109.98191], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Wulingyuan · Zhangjiajie', gps: [29.36075, 110.42457], giorno: 'Days 4-6', etichetta: 'destra' },
    { nome: 'Tianmen Shan', gps: [29.04988, 110.47889], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Chengdu', gps: [30.65987, 104.06332], giorno: 'Days 8-9', etichetta: 'sopra' },
    { nome: 'Lijiang', gps: [26.85959, 100.22498], giorno: 'Days 10-11 · Day 14', etichetta: 'sinistra' },
    { nome: 'Tiger Leaping Gorge', gps: [27.25549, 100.16428], giorno: 'Days 12-13', etichetta: 'sinistra' },
    { nome: 'Shangri-La', gps: [27.8717, 99.83655], giorno: 'Days 13-14', etichetta: 'sopra' },
    { nome: 'Yangshuo', gps: [24.86303, 110.48718], giorno: 'Days 15-18', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Chongqing',
      paginaSito: '/destinazioni/cina/chongqing',
      racconto:
        'We landed at Chongqing Jiangbei (CKG), linked to the centre by metro, and settled on the Yuzhong peninsula. The first evening is for understanding that the city is built on several levels: one block on the map can mean a hundred metres of climb. For dinner, xiaomian, the spicy noodles eaten on the street.',
      tratte: [],
      senzaStrada: 'From the airport by metro.',
      luoghi: [],
      mangiare: [],
      dormire: 'Yuzhong peninsula, Chongqing.',
    },
    {
      numero: 2,
      titolo: 'Vertical Chongqing',
      paginaSito: '/esperienze/cina/hongya-dong-notte',
      racconto:
        'At Liziba the monorail runs through a residential building; then the old quarter of Ciqikou. In the late afternoon the cable car over the Yangtze, five minutes above the river. After dark Hongya Dong, but from the opposite bank of the Jialing: inside it is a shopping centre, from outside it is eleven illuminated floors reflected in the water. For dinner Chongqing hot pot, the original one.',
      tratte: [],
      senzaStrada: 'Metro, monorail and cable car.',
      luoghi: [
        {
          nome: 'Hongya Dong',
          indirizzo: 'Jialing riverbank, Yuzhong, Chongqing',
          gps: [29.56528, 106.57713],
          nota: 'Best seen from the opposite bank, after sunset.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Chongqing.',
    },
    {
      numero: 3,
      titolo: 'Furong Zhen, the village on the waterfall',
      paginaSito: '/destinazioni/cina/furong-zhen',
      racconto:
        'High-speed train Chongqing-Furong Zhen, three and a half to four and a half hours with a change at Zhangjiajie West. Furong Zhen is a Tujia village of wooden houses on stilts, with a waterfall running right through it. We arrived in the afternoon; around six the coaches leave, the lights come on and the village goes quiet again. Do not miss the walkway behind the falls. We slept in the village, in a guesthouse on the river.',
      tratte: [{ da: 'Chongqing', a: 'Furong Zhen', km: 342, minuti: 240, mezzo: 'high-speed train with a change (straight-line distance)', nelMioViaggio: 'between three and a half and four and a half hours' }],
      luoghi: [
        {
          nome: 'Furong Zhen',
          indirizzo: 'Yongshun County, Hunan',
          gps: [28.77307, 109.98191],
          nota: 'Village entrance ticket not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Guesthouse in the village, overlooking the river.',
    },
    {
      numero: 4,
      titolo: 'On to Zhangjiajie',
      paginaSito: '/destinazioni/cina/zhangjiajie',
      racconto:
        'Transfer to Wulingyuan, the town just outside the park\'s main entrance, about two hours. The afternoon was for getting organised: the park is huge, the ticket is valid for several days and the map has to be studied the evening before. Sleeping in Wulingyuan rather than in the city saves two hours a day.',
      tratte: [{ da: 'Furong Zhen', a: 'Wulingyuan', km: 130, minuti: 114, nelMioViaggio: 'about 2 hours' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Wulingyuan.',
    },
    {
      numero: 5,
      titolo: 'Yuanjiajie and the Bailong lift',
      paginaSito: '/esperienze/cina/avatar-yuanjiajie',
      racconto:
        'At the entrance at opening time, not a minute later: it is the difference between five minutes and an hour and a half of queueing for the Bailong lift, 326 metres up the cliff face in a glass cage. At the top, the Yuanjiajie viewpoints over the Hallelujah Pillar and the First Bridge Under Heaven. Walk on to the furthest platforms: five hundred metres from the famous one there are ten people. Fog helps: it makes the pillars look suspended.',
      tratte: [],
      senzaStrada: 'Park shuttle buses.',
      luoghi: [
        {
          nome: 'Zhangjiajie National Forest Park, Yuanjiajie',
          indirizzo: 'Wulingyuan, Zhangjiajie, Hunan',
          gps: [29.36075, 110.42457],
          nota: 'Park ticket, lift and opening hours not checked: check them before you leave.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Wulingyuan.',
    },
    {
      numero: 6,
      titolo: 'Tianzi Shan and the valley floor',
      paginaSito: '/destinazioni/cina/zhangjiajie',
      racconto:
        'Second day in the park. Tianzi Shan in the morning, for the view over the whole massif, and in the afternoon the walk down along the Golden Whip Stream (Jinbian Xi). Looking at the pillars from below is more striking than from above, and the coaches do not reach the valley floor.',
      tratte: [],
      senzaStrada: 'On foot and with the park shuttles.',
      luoghi: [],
      mangiare: [],
      dormire: 'Wulingyuan.',
    },
    {
      numero: 7,
      titolo: 'Tianmen Shan and the flight to Chengdu',
      paginaSito: '/esperienze/cina/tianmen-shan',
      racconto:
        'A day at Tianmen Shan with the cable car time slot booked: almost seven and a half kilometres, half an hour of climbing from the city centre above the road of 99 bends. At the top Heaven\'s Gate, a natural arch 131 metres high, with 999 steps or the escalators inside the mountain, and the glass-bottomed walkways. Evening flight to Chengdu.',
      tratte: [
        { da: 'Wulingyuan', a: 'Tianmen Shan (Zhangjiajie)', km: 110, minuti: 120 },
        { da: 'Zhangjiajie', a: 'Chengdu', km: 644, minuti: 110, mezzo: 'flight (straight-line distance)' },
      ],
      luoghi: [
        {
          nome: 'Tianmen Shan, cable car',
          indirizzo: 'Lower station in the centre of Zhangjiajie',
          gps: [29.04988, 110.47889],
          nota: 'You book a time slot. Price and opening hours not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Chengdu.',
    },
    {
      numero: 8,
      titolo: 'Chengdu: pandas, tea and hot pot',
      paginaSito: '/esperienze/cina/panda-chengdu',
      racconto:
        'At the giant panda base at 7:30, with the booking in our names made days before: at that hour they eat and climb, by eleven they are asleep. Do not skip the red pandas. The afternoon at Wenshu Monastery and the teahouse in People\'s Park, the evening Sichuan hot pot with the split broth.',
      tratte: [],
      senzaStrada: 'Metro or taxi to the panda base.',
      luoghi: [
        {
          nome: 'Chengdu Research Base of Giant Panda Breeding',
          indirizzo: 'Chenghua, Chengdu',
          gps: [30.74323, 104.13293],
          nota: 'Booking in your name with your passport. Price and opening hours not checked.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Chengdu.',
    },
    {
      numero: 9,
      titolo: 'Leshan, then the flight to Lijiang',
      paginaSito: '/destinazioni/cina/chengdu',
      racconto:
        'Day trip to the Leshan Giant Buddha, 71 metres carved into the rock where three rivers meet, about an hour by high-speed train. The alternative is Dujiangyan, but it is in the opposite direction. Evening flight to Lijiang, at 2,400 metres: the real altitude starts the next day.',
      tratte: [{ da: 'Chengdu', a: 'Lijiang', km: 564, minuti: 90, mezzo: 'flight (straight-line distance)' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Lijiang.',
    },
    {
      numero: 10,
      titolo: 'Lijiang at dawn and Baisha',
      paginaSito: '/destinazioni/cina/lijiang',
      racconto:
        'In Dayan old town at six in the morning, before the shops: wet alleys, canals, Naxi women sweeping. In the afternoon Baisha, ten kilometres north, the original Naxi village, by bike or taxi. In the evening «crossing the bridge» noodles and grilled goat\'s cheese.',
      tratte: [],
      senzaStrada: 'On foot in Dayan, bike or taxi to Baisha.',
      luoghi: [],
      mangiare: [],
      dormire: 'Lijiang.',
    },
    {
      numero: 11,
      titolo: 'Yulong Xueshan and Impression Lijiang',
      paginaSito: '/esperienze/cina/impression-lijiang',
      racconto:
        'A day at altitude, all booked. In the morning Impression Lijiang, Zhang Yimou\'s show with over five hundred performers in an amphitheatre at 3,100 metres: heavy layers even in summer. In the afternoon the glacier cable car up to 4,506 metres, only with clear skies. If it is overcast, the Spruce Meadow cable car at 3,200 metres costs half as much and has a shorter queue.',
      tratte: [],
      senzaStrada: 'Buses and shuttles of the Yulong Xueshan scenic area.',
      luoghi: [
        {
          nome: 'Impression Lijiang and Yulong Xueshan',
          indirizzo: 'Jade Dragon Snow Mountain scenic area, Lijiang',
          gps: [27.10889, 100.21214],
          nota: 'Daily quotas that sell out. Prices and opening hours not checked. At 4,500 metres you only walk a few steps: anyone with heart or breathing problems should see their doctor first.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lijiang.',
    },
    {
      numero: 12,
      titolo: 'Tiger Leaping Gorge, day one',
      paginaSito: '/esperienze/cina/gola-salto-tigre',
      racconto:
        'Transfer to Qiaotou, about two hours, and off on foot along the high trail. Big luggage stays in Lijiang or is carried by the guesthouse where you arrive. The hard part is the 28 bends, a good hour of switchbacks above 2,500 metres. Then the trail levels out and you hear the Yangtze before you see it. Five or six hours of walking and a night in a guesthouse on the trail, dinner all at the same table.',
      tratte: [{ da: 'Lijiang', a: 'Qiaotou (Tiger Leaping Gorge)', km: 102, minuti: 81, nelMioViaggio: 'about 2 hours' }],
      luoghi: [
        {
          nome: 'Tiger Leaping Gorge, high trail',
          indirizzo: 'Starting from Qiaotou, Yunnan',
          gps: [27.25549, 100.16428],
          nota: 'Gorge entrance ticket not checked. Hiking boots, water and cash for the guesthouses.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Guesthouse on the trail.',
    },
    {
      numero: 13,
      titolo: 'Walnut Garden and Shangri-La',
      paginaSito: '/destinazioni/cina/yulong-shangri-la',
      racconto:
        'Three or four hours to Walnut Garden and down to the valley floor; if you want, you can go down to the Tiger Leaping Stone on the river, with a steep flight of steps there and back. In the afternoon transfer to Shangri-La, about two hours: above 3,200 metres the landscape becomes Tibetan plateau and the nights are cold in every season.',
      tratte: [{ da: 'Tiger Leaping Gorge', a: 'Shangri-La', km: 123, minuti: 161, nelMioViaggio: 'about 2 hours' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Shangri-La.',
    },
    {
      numero: 14,
      titolo: 'Songzanlin and back to Lijiang',
      paginaSito: '/destinazioni/cina/yulong-shangri-la',
      racconto:
        'The morning at Songzanlin Monastery, the largest Tibetan Buddhist complex in Yunnan, and in the old town of Dukezong with the giant prayer wheel. Yak butter tea, dried yak meat, momos. Back to Lijiang in just over an hour by train.',
      tratte: [{ da: 'Shangri-La', a: 'Lijiang', km: 119, minuti: 70, mezzo: 'train (straight-line distance)', nelMioViaggio: 'just over an hour' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Lijiang.',
    },
    {
      numero: 15,
      titolo: 'Flight to Guilin and Yangshuo',
      paginaSito: '/destinazioni/cina/yangshuo',
      racconto:
        'Flight Lijiang-Guilin, then about an hour by bus to Yangshuo. The town is convenient but noisy around West Street; the countryside guesthouses along the Yulong River cost less and are the reason to come here. First evening, beer fish by the river.',
      tratte: [{ da: 'Lijiang', a: 'Yangshuo (via Guilin)', km: 1050, minuti: 190, mezzo: 'flight plus an hour by bus (straight-line distance)' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Guesthouse along the Yulong River.',
    },
    {
      numero: 16,
      titolo: 'Sunrise at Xianggong and a raft at Xingping',
      paginaSito: '/esperienze/cina/fiume-li-zattera',
      racconto:
        'Up before five and a climb in the dark up Xianggong Hill, for sunrise over the bend of the Li River. In the morning the bamboo raft between Xingping and Yangdi: an hour skimming the water among the karst towers, including the view on the 20 yuan banknote. The long cruise from Guilin takes four hours on a crowded boat; the raft only does the best stretch and costs a fraction.',
      tratte: [{ da: 'Yangshuo', a: 'Xingping', km: 19, minuti: 31 }],
      luoghi: [
        {
          nome: 'Li River, Xingping-Yangdi stretch',
          indirizzo: 'Xingping, Yangshuo County, Guangxi',
          gps: [24.91909, 110.52155],
          nota: 'Prices of the raft and of the Xianggong viewpoint not checked. Head torch for the climb at dawn.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Yangshuo.',
    },
    {
      numero: 17,
      titolo: 'Yangshuo by bike',
      paginaSito: '/destinazioni/cina/yangshuo',
      racconto:
        'The day with no plan: an electric bike along the Yulong River, five hours among rice paddies, water buffalo and stone bridges. Yangshuo is also a capital of limestone climbing, with schools and guides in town. In the evening Impression Liu Sanjie, on the river, with the karst towers lit up.',
      tratte: [],
      senzaStrada: 'Electric bike hired in town.',
      luoghi: [],
      mangiare: [],
      dormire: 'Yangshuo.',
    },
    {
      numero: 18,
      titolo: 'Guilin and departure',
      paginaSito: '/viaggi/cina-paesaggi',
      racconto:
        'Transfer to Guilin and departure. The Longji rice terraces are two and a half hours to the north: only worth it if you have a full day left.',
      tratte: [],
      senzaStrada: 'About an hour by bus from Yangshuo to Guilin.',
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Chongqing', 'Furong', 'Wulingyuan', 'Tianmen', 'Chengdu', 'Lijiang', 'Tiger', 'Shangri', 'Lijiang', 'Yangshuo'],
    legenda: 'Solid line: the route by fast train, domestic flight and road, from Chongqing to Yangshuo.',
    notaTempi: 'Trains and flights are shown with the straight-line distance and the time noted on the trip. Road legs are estimated without traffic (OSRM on OpenStreetMap): in the mountains allow more time.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  pass: {
    nome: 'No pass',
    titolo: 'Book the quotas',
    occhiello: 'The first decision',
    regola:
      'On top of the things to sort out at home for all of China (Alipay or WeChat Pay verified, eSIM or VPN, a 12306 account for trains that open 15 days before), on this trip many attractions have time slots or daily quotas. Bookings are made with your passport and often sell out days in advance.',
    scenari: [
      { situazione: 'Chengdu panda base', scelta: 'Book the earliest entry possible: at 7:30 the pandas are awake' },
      { situazione: 'Tianmen Shan', scelta: 'Book the cable car time slot' },
      { situazione: 'Yulong Xueshan and Impression Lijiang', scelta: 'Book in advance: the daily quotas sell out. Glacier only with clear skies' },
      { situazione: 'Bailong lift at Zhangjiajie', scelta: 'No booking on my trip, but arrive at opening time' },
      { situazione: 'You use a VPN', scelta: 'Turn it off before paying with Alipay or WeChat Pay' },
    ],
    esito: 'Avoid Golden Week (1-7 October), Chinese New Year and the first days of May. The best periods are April-May and September-October.',
    fonti: ['vs'],
  },
  primaDiPartire: [
    ...cn.primaDiPartire.map((sez) => ({ ...sez, righe: sez.righe.filter((r) => r.voce !== 'Hong Kong and Macao') })),
    {
      titolo: 'Altitude',
      righe: [
        { voce: 'Where', valore: 'Lijiang 2,400 m, Impression Lijiang 3,100 m, Shangri-La over 3,200 m, Yulong glacier 4,506 m (altitudes from the diary).' },
        { voce: 'How', valore: 'Keep the first day in Lijiang light. Above 4,000 metres only a few steps and no running. Warm layers in every season: the nights in Shangri-La are cold even in summer.' },
      ],
    },
  ],
  emergenze: {
    numeri: cn.emergenze.numeri.filter((n) => !n.voce.includes('Hong Kong')),
    ambasciata: [
      cn.emergenze.ambasciata[0],
      cn.emergenze.ambasciata[1],
      {
        nome: 'Consulate General of Italy in Chongqing',
        cosa: 'For Chongqing, Sichuan and Yunnan check which office is responsible on the website. Emergencies: +86 139 8325 7845 (weekdays 18:00-08:30, public holidays 24 hours)',
        indirizzo: 'World Financial Center, 49th floor, 188 Minzu Road, Yuzhong, 400010 Chongqing',
        telefono: '+86 23 6331 6592 (consular) · chongqing.consolare@esteri.it',
        web: 'conschongqing.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Consulate General of Italy in Guangzhou',
        cosa: 'Covers Hunan (Zhangjiajie) and Guangxi (Guilin, Yangshuo). Emergencies: +86 135 0000 6700',
        indirizzo: 'Unit 1403, International Finance Place, 8 Huaxia Road, Pearl River New City, 510623 Guangzhou',
        telefono: '+86 20 3839 6225 · consolato.canton@esteri.it',
        web: 'conscanton.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [],
  },
  contatti: [
    {
      gruppo: 'Official websites to use before you leave',
      voci: cn.contatti[0].voci.filter((v) => ['Arrival card for foreigners', 'China Railway 12306', 'Chinese Embassy in Italy'].includes(v.nome)),
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Chongqing and Guilin-Italy' },
      { voce: 'Train Chongqing-Furong Zhen' },
      { voce: 'Domestic flights Zhangjiajie-Chengdu, Chengdu-Lijiang, Lijiang-Guilin' },
      { voce: 'Zhangjiajie park and Bailong lift' },
      { voce: 'Tianmen Shan' },
      { voce: 'Panda base' },
      { voce: 'Impression Lijiang and Yulong cable car' },
      { voce: 'Guesthouses on Tiger Leaping Gorge' },
      { voce: 'Raft on the Li River' },
      { voce: 'Electric bike in Yangshuo' },
      { voce: 'eSIM or VPN' },
    ],
    nota: 'The diary has no record of the prices paid: fill in the rows yourself after checking the official websites.',
  },
  valigia: [
    { gruppo: 'Documents and phone', voci: ['Passport with 6 months\' validity', 'Arrival card filled in', 'Alipay or WeChat Pay already verified', 'Foreign eSIM or tested VPN', 'Active 12306 account', 'Bookings for the pandas, Tianmen Shan and Yulong', 'Hotel addresses in Chinese characters', 'Health insurance with repatriation'] },
    { gruppo: 'Clothes', voci: ['Broken-in hiking boots for the gorge', 'Light down jacket and hat for the altitude', 'Warm layers for Impression Lijiang', 'Rain jacket against spray and fog', 'Sandals for the raft'] },
    { gruppo: 'Daypack', voci: ['Head torch for sunrise at Xianggong', 'Water and snacks for the trek', 'Sun cream: at altitude you burn', 'Power bank', 'Offline maps and translator', 'Cash for guesthouses and rafts'] },
    { gruppo: 'Tech and health', voci: ['Universal adapter', 'Personal medicines', 'Blister plasters', 'No drone'] },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/cina-paesaggi' },
    { titolo: 'China, country page', path: '/destinazioni/cina' },
    { titolo: 'Chongqing', path: '/destinazioni/cina/chongqing' },
    { titolo: 'Zhangjiajie', path: '/destinazioni/cina/zhangjiajie' },
    { titolo: 'The pandas of Chengdu', path: '/esperienze/cina/panda-chengdu' },
    { titolo: 'Lijiang', path: '/destinazioni/cina/lijiang' },
    { titolo: 'Tiger Leaping Gorge', path: '/esperienze/cina/gola-salto-tigre' },
    { titolo: 'The Li River by raft', path: '/esperienze/cina/fiume-li-zattera' },
  ],
  nonVerificato: [
    'Tickets and opening hours of Furong Zhen, Zhangjiajie park and the Bailong lift, Tianmen Shan, the panda base, Leshan, Yulong Xueshan, Impression Lijiang, Tiger Leaping Gorge, the Xingping rafts: the official websites cannot be consulted from abroad',
    'Names and contacts of the guesthouses in Furong Zhen and on the gorge, of the hotels and restaurants',
    'Hospitals for foreigners in Chongqing, Chengdu, Lijiang and Guilin',
    'Train times Chongqing-Furong Zhen and Shangri-La-Lijiang: check them on 12306',
  ],
  fonti: cn.fonti.filter((f) => f.id !== 'dpm'),
}
