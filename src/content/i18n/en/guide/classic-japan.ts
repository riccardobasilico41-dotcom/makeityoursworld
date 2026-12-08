import type { FonteGuida, Guida, SezioneTesto } from '@/content/guide/types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * English translation of src/content/guide/classic-japan.ts.
 *
 * PDF guide «Classic Japan». The story comes from src/content/viaggi/91-classic-japan.md
 * (17 days, guide itinerary: the first-person memories are only those given by Rick
 * on 10 Nov 2026; the rest is in the guide's voice).
 *
 * The country sections (entry, money, health, safety, embassy, phrasebook) come from the
 * «Japan» guide (giappone-itinerario.ts, unchanged), with two corrections: the ECB
 * exchange rate of 2 Dec 2026 and displayed prices, which in Japan already include consumption tax.
 *
 * Web checks of 2-3 Dec 2026. Coordinates: OpenStreetMap (Nominatim).
 * Distances: buses and cars with OSRM on OpenStreetMap; trains with the line distance, rounded.
 */

const nuoveFonti: FonteGuida[] = [
  { id: 'bce-dic', titolo: 'ECB, reference exchange rates (2 Dec 2026: 1 € = 175.17 JPY)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'mof-prezzi', titolo: 'Japanese Ministry of Finance, obligation to display prices including tax (PDF)', url: 'https://www.mof.go.jp/english/tax_policy/tax_system/consumption/05_1.pdf' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap (road distances and times)', url: 'https://router.project-osrm.org' },
  { id: 'hakone-freepass', titolo: 'Hakone Navi (Odakyu), Hakone Freepass: prices from 1 Oct 2025', url: 'https://www.hakonenavi.jp/international/en/discount_passes/free_pass' },
  { id: 'nakasendo', titolo: 'Go Nagano, the Magome-Tsumago trail and the luggage service', url: 'https://www.go-nagano.net/en/theme/id=16492' },
  { id: 'matsumoto-castello', titolo: 'Matsumoto Castle, official website (address, e-ticket)', url: 'https://www.matsumoto-castle.jp/' },
  { id: 'matsumoto-prezzi', titolo: 'Hidden Japan Gems, Matsumoto Castle 2026 (unofficial source)', url: 'https://hiddenjapan-gems.com/matsumoto-castle-guide-2026/' },
  { id: 'kamikochi-stagione', titolo: 'Ministry of the Environment, Kamikochi opening 2026 (PDF)', url: 'https://chubu.env.go.jp/shinetsu/content/000386720.pdf' },
  { id: 'nohi-autostrade', titolo: 'Nohi Bus, express lines (Takayama-Shirakawa-go-Kanazawa, Matsumoto-Takayama)', url: 'https://www.nouhibus.co.jp/english/highwaybus/' },
  { id: 'nohi-shirakawa', titolo: 'Nohi Bus, Takayama-Shirakawa-go-Kanazawa timetable and fares', url: 'https://www.nouhibus.co.jp/route_bus/shirakawago_en/' },
  { id: 'jinya', titolo: 'Takayama Jinya, opening hours and fees', url: 'https://jinya.gifu.jp/en/guide/info' },
  { id: 'hida-sato', titolo: 'japan-guide.com, Hida Folk Village (unofficial source)', url: 'https://www.japan-guide.com/e/e5901.html' },
  { id: 'shirakawa', titolo: 'Shirakawa-go Tourist Association (2027 illuminations, UNESCO 1995)', url: 'https://shirakawa-go.gr.jp/en/' },
  { id: 'kenrokuen', titolo: 'Ishikawa Prefecture, Kenroku-en: opening hours, fees, free entry at dawn', url: 'https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html' },
  { id: 'kenrokuen-contatti', titolo: 'Ishikawa Prefecture, castle and Kenroku-en office', url: 'https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/' },
  { id: 'kanazawa21', titolo: '21st Century Museum of Contemporary Art, Kanazawa', url: 'https://www.kanazawa21.jp/en/' },
  { id: 'ryoanji', titolo: 'japan-guide.com, Ryoan-ji (unofficial source)', url: 'https://www.japan-guide.com/e/e3909.html' },
  { id: 'koya-ticket', titolo: 'japan-guide.com, Koyasan World Heritage Ticket 2026', url: 'https://www.japan-guide.com/e/e2358_012.html' },
  { id: 'nankai-koya', titolo: 'Nankai, Koyasan World Heritage Digital Ticket', url: 'https://www.nankai.co.jp/en_railway/ticket/koyasan' },
  { id: 'kongobuji', titolo: 'Japan Activity, Kongobu-ji (unofficial source)', url: 'https://japanactivity.com/attractions/koyasan/kongobu-ji' },
  { id: 'wiki-okunoin', titolo: 'Wikipedia, Okunoin', url: 'https://en.wikipedia.org/wiki/Okunoin' },
  { id: 'wiki-chuo', titolo: 'Wikipedia, Chuo Main Line (distances)', url: 'https://en.wikipedia.org/wiki/Ch%C5%AB%C5%8D_Main_Line' },
  { id: 'wiki-hokuriku', titolo: 'Wikipedia, Hokuriku Shinkansen (distances)', url: 'https://en.wikipedia.org/wiki/Hokuriku_Shinkansen' },
  { id: 'wiki-nankai', titolo: 'Wikipedia, Nankai Koya Line (distances)', url: 'https://en.wikipedia.org/wiki/Nankai_K%C5%8Dya_Line' },
]

/** Sezioni di Paese dalla guida Giappone, con cambio e prezzi aggiornati. */
const primaDiPartirePaese: SezioneTesto[] = gp.primaDiPartire
  .filter((sez) => sez.titolo !== 'Calendar and sakura')
  .map((sez) =>
    sez.titolo !== 'Money'
      ? sez
      : {
          ...sez,
          righe: sez.righe.map((r) => {
            if (r.voce === 'Exchange rate')
              return { voce: 'Exchange rate', valore: 'On 2 December 2026 the ECB gave 1 € = 175.17 yen: 1,000 yen is about 5.70 €, 10,000 yen about 57 €.', fonti: ['bce-dic'] }
            if (r.voce === 'At restaurants')
              return {
                voce: 'Prices and the bill',
                valore: "Prices displayed to the public (price tags, menus, price lists) must include consumption tax: what you read is what you pay. In places with table service you may get the otoshi, a small dish served without ordering it and charged as a cover charge. You do not leave a tip.",
                fonti: ['mof-prezzi'],
              }
            return r
          }),
        },
  )

const fontiTutte: FonteGuida[] = [...gp.fonti.filter((f) => f.id !== 'bce'), ...nuoveFonti]

const base: Omit<Guida, 'fonti'> = {
  slug: 'classic-japan',
  tripSlug: 'classic-japan',
  paese: 'Japan',
  titolo: 'Classic Japan',
  sottotitolo:
    "Tokyo, Hakone, the Nakasendō, Kamikochi, Takayama, Shirakawa-go, Kanazawa, Kyoto, Kōya-san and Miyajima: seventeen days of classic Japan and mountain Japan.",
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "The classic Japan loop runs along the Pacific coast: Tokyo, Mount Fuji, Kyoto, Osaka, Hiroshima. This itinerary keeps that backbone and adds the interior: the old Nakasendō road between Magome and Tsumago, the Japanese Alps at Kamikochi, Takayama, the gasshō houses of Shirakawa-go, Kanazawa and a night at a temple on Kōya-san.",
    "I found the classic loop packed with tourists everywhere, Kyoto above all. That is why here Tokyo, Kyoto and Osaka get the minimum number of days, and the nights go to ryokan, minshuku and shukubō. Anyone who wants the big cities in detail will find them in the sakura guide, which has the same country information.",
    "Prices, opening hours and rules were rechecked in December 2026 on the official sources, listed at the end. Where a figure comes only from an unofficial guide it says so next to it, and what could not be checked is in the final list.",
  ],
  cosaInPiu: [
    "A page for each stop with trains and buses (type, minutes, kilometres), addresses, opening hours, tickets and GPS coordinates, plus a QR code to the website page",
    "14-day JR Pass: what it covers and what it does not on this loop, with the mountain buses, the Odakyu and the Nankai to be paid separately",
    "The bookings to make as soon as you have your dates: Nohi bus to Shirakawa-go, Matsumoto-Takayama bus, ryokan, minshuku and shukubō",
    "Magome-Tsumago luggage service and takkyubin: how to travel with a small backpack",
    "Entry into Japan, tax free by refund, departure tax at 3,000 yen, emergency numbers, Italian Embassy in Tokyo and Italian Consulate in Osaka",
    "Budget with the ECB exchange rate of 2 December 2026, packing list, phrasebook with romaji and kana, including for ryokan and temples",
  ],
  tappe: [
    { nome: 'Tokyo', gps: [35.68262, 139.76658], giorno: 'Days 1-2', etichetta: 'destra' },
    { nome: 'Hakone', gps: [35.2332, 139.10347], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Magome', gps: [35.52684, 137.56772], giorno: 'Day 4', etichetta: 'sinistra' },
    { nome: 'Tsumago', gps: [35.57699, 137.59542], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Matsumoto', gps: [36.23864, 137.96887], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Kamikochi', gps: [36.24877, 137.63688], giorno: 'Day 6', etichetta: 'sopra' },
    { nome: 'Takayama', gps: [36.14113, 137.25128], giorno: 'Days 6-7', etichetta: 'sotto' },
    { nome: 'Shirakawa-go', gps: [36.25412, 136.90574], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Kanazawa', gps: [36.57824, 136.64641], giorno: 'Days 8-9', etichetta: 'sopra' },
    { nome: 'Kyoto', gps: [34.98619, 135.76006], giorno: 'Days 10-11', etichetta: 'sopra' },
    { nome: 'Nara', gps: [34.68496, 135.82605], giorno: 'Day 12', etichetta: 'destra' },
    { nome: 'Osaka', gps: [34.66718, 135.49778], giorno: 'Day 12 · Day 14', etichetta: 'sinistra' },
    { nome: 'Kōya-san', gps: [34.21388, 135.58369], giorno: 'Days 13-14', etichetta: 'sotto' },
    { nome: 'Hiroshima', gps: [34.39783, 132.47558], giorno: 'Day 15', etichetta: 'sopra' },
    { nome: 'Miyajima', gps: [34.29653, 132.31901], giorno: 'Days 15-16', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Tokyo: arrival and a single day',
      paginaSito: '/destinazioni/giappone/tokyo',
      racconto:
        "The first day is for arriving: IC card (Suica or PASMO) topped up, hotel in Shinjuku or near Tokyo Station, a simple dinner near the hotel and early to bed. On the second day you choose one side of the city. The old side: Senso-ji at seven in the morning, Ueno, the Ameyoko market and the lanes of Yanaka. The new side: Meiji Shrine in the woods, Harajuku and Omotesando, Shibuya, and in the evening Shinjuku with Omoide Yokocho and Golden Gai. Tokyo is shortchanged, and on purpose. My memory: Tokyo would deserve a holiday of its own.",
      tratte: [],
      senzaStrada:
        "From Narita: Narita Express to Tokyo Station in about an hour, or Skyliner to Ueno in about 40 minutes, both with a reserved seat (you cannot board with just an IC card). From Haneda: Keikyu to Shinagawa or the monorail to Hamamatsuchō, 15-20 minutes. Do not activate the JR Pass yet: these days you get around by metro.",
      luoghi: [
        {
          nome: 'Senso-ji',
          indirizzo: '2-3-1 Asakusa, Taito-ku',
          orari: 'Main hall 6:00-17:00 from April to September, 6:30-17:00 from October to March; the grounds are always open',
          biglietto: 'Free',
          telefono: '+81 3-3842-0181',
          web: 'senso-ji.jp',
          gps: [35.7134, 139.79553],
          nota: "At seven in the morning the Nakamise shopping street is still closed and the temple almost empty.",
          fonti: ['sensoji', 'osm'],
        },
        {
          nome: 'Meiji Jingu',
          indirizzo: '1-1 Yoyogi Kamizono-cho, Shibuya-ku',
          orari: "From sunrise to sunset: the hours change every month",
          biglietto: 'Free',
          telefono: '+81 3-3379-5511',
          web: 'meijijingu.or.jp',
          gps: [35.67484, 139.69963],
          fonti: ['meiji', 'osm'],
        },
        {
          nome: 'Ameyoko',
          indirizzo: 'Between Ueno and Okachimachi stations, Taito-ku',
          gps: [35.71002, 139.77454],
          nota: 'Opening hours vary from stall to stall. A quick lunch between Ueno and Yanaka.',
          fonti: ['ameyoko', 'osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Shinjuku (departure point of the Odakyu for Hakone, lively until late) or Tokyo Station (quieter, handy for the Shinkansen). Rooms are small: the big suitcase can be sent ahead with the takkyubin.",
      nota: "On the evening of Day 2 pack the small backpack for Hakone and send the suitcase ahead, if possible straight to Magome or Matsumoto (ask at the hotel whether the destination area is served and how many days it takes).",
    },
    {
      numero: 3,
      titolo: 'Hakone, the first ryokan',
      racconto:
        "From Shinjuku to Hakone-Yumoto on the Odakyu. The classic route is a loop to do early and in this order: mountain train to Gora, funicular to Sounzan, cable car over the fumaroles of Owakudani, boat across Lake Ashi from Togendai, bus back. Mount Fuji is only visible with clear skies. The evening is the reason for the stop: a ryokan with an onsen, a kaiseki dinner at a fixed time, yukata in the room, futon laid out while you are at dinner.",
      tratte: [
        { da: 'Shinjuku', a: 'Hakone-Yumoto', km: 89, minuti: 85, mezzo: 'Odakyu Romancecar, reserved seat for a supplement' },
      ],
      luoghi: [
        {
          nome: 'Hakone Freepass (Odakyu)',
          biglietto: 'From Shinjuku: 2 days 7,100 yen, 3 days 7,500 (adults, prices from 1 October 2025)',
          web: 'hakonenavi.jp',
          nota: "Covers the train from Shinjuku and almost all the transport on the loop (mountain train, funicular, cable car, boat, buses). It does not cover the Romancecar supplement.",
          fonti: ['hakone-freepass'],
        },
        {
          nome: 'Owakudani',
          indirizzo: 'Owakudani cable car station, Hakone',
          gps: [35.24741, 139.02421],
          nota: 'In strong winds or with volcanic emissions the cable car stops and replacement buses run: the loop takes longer.',
          fonti: ['osm'],
        },
        {
          nome: 'Hakone-Yumoto station',
          gps: [35.2332, 139.10347],
          nota: 'Left luggage and delivery to your hotel from the station.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Ryokan with an onsen in Hakone, to be booked months ahead for weekends and in autumn. Check-in in the afternoon, bath before dinner. With tattoos: ask first, or choose a room with a private bath or a private bath for hire (kashikiri).",
      costiNoti: ['Hakone Freepass 2 days from Shinjuku: 7,100 yen'],
    },
    {
      numero: 4,
      titolo: 'Towards the Nakasendō: Magome',
      paginaSito: '/destinazioni/giappone/magome-tsumago',
      racconto:
        "From Odawara the Shinkansen takes you to Nagoya, the Shinano limited express to Nakatsugawa and the bus to Magome. Today you activate the JR Pass. The journey takes up almost the whole morning. Magome is an Edo-period post town, built uphill along the road that linked Kyoto and Edo through the mountains: a steep paved street, wooden houses, water wheels, chestnut sweets. In the afternoon the day-trip groups leave.",
      tratte: [
        { da: 'Odawara', a: 'Nagoya', km: 282, minuti: 70, mezzo: 'Shinkansen Hikari (JR Pass)' },
        { da: 'Nagoya', a: 'Nakatsugawa', km: 80, minuti: 50, mezzo: 'Shinano limited express (JR Pass)' },
        { da: 'Nakatsugawa', a: 'Magome', km: 12, minuti: 30, mezzo: 'Local bus, not covered by the JR Pass' },
      ],
      luoghi: [
        {
          nome: 'Magome-juku',
          indirizzo: 'Magome, Nakatsugawa (Gifu)',
          gps: [35.52684, 137.56772],
          nota: 'The bus to Magome leaves from the forecourt of Nakatsugawa station, roughly one an hour: between train and bus you may have to wait.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Minshuku in Magome or Tsumago: dinner and breakfast at fixed times, shared bath, few places, book in good time. Cash for the bus, the minshuku and the shops.",
    },
    {
      numero: 5,
      titolo: 'On foot from Magome to Tsumago, then Matsumoto',
      paginaSito: '/destinazioni/giappone/magome-tsumago',
      racconto:
        "The most famous stretch of the Nakasendō: about 8 km, 2-3 hours through woods and waterfalls, with the Magome pass at 790 metres. From Magome you climb in the first part and descend towards Tsumago. Along the trail there are bells against bears: ring them as you pass. Tsumago is the village its residents restored and protected: visit it at leisure, have lunch, collect your luggage. Then from Nagiso station the Chuo line train takes you to Matsumoto, and if you arrive in time you can already see the castle today.",
      tratte: [
        { da: 'Magome', a: 'Tsumago', km: 8, minuti: 150, mezzo: 'On foot, Nakasendō trail' },
        { da: 'Tsumago', a: 'Nagiso (station)', km: 3, minuti: 10, mezzo: 'Bus or taxi (about an hour on foot)' },
        { da: 'Nagiso', a: 'Matsumoto', km: 96, minuti: 80, mezzo: 'Chuo line: few limited expresses stop at Nagiso, with local trains you need a change' },
      ],
      luoghi: [
        {
          nome: 'Magome-Tsumago luggage service',
          indirizzo: 'Tourist offices in Magome and Tsumago',
          orari: 'From late March to late November. Drop-off 8:30-11:30, collection after 13:00 in the village of arrival',
          biglietto: '1,000 yen per item',
          nota: 'Out of season there is no service: you walk with your backpack and the suitcase has to be sent ahead.',
          fonti: ['nakasendo'],
        },
        {
          nome: 'Tsumago-juku',
          indirizzo: 'Azuma, Nagiso (Nagano)',
          gps: [35.57699, 137.59542],
          fonti: ['osm'],
        },
        {
          nome: 'Matsumoto Castle',
          indirizzo: '4-1 Marunouchi, Matsumoto',
          orari: '8:30-17:00, last entry 16:30. Closed from 29 to 31 December',
          biglietto: '1,200 yen with the e-ticket (with an entry time), 1,300 at the ticket office',
          telefono: '+81 263-32-2902',
          web: 'matsumoto-castle.jp',
          gps: [36.23864, 137.96887],
          nota: "Original wooden keep, very steep inside stairs: comfortable shoes and hands free. The e-ticket cannot be changed or refunded. The figures come from an unofficial guide: the castle website does not publish them on its pages.",
          fonti: ['matsumoto-castello', 'matsumoto-prezzi', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Matsumoto, near the station: tomorrow you leave early for Kamikochi.',
      costiNoti: ['Luggage service: 1,000 yen per item', 'Matsumoto Castle: 1,200-1,300 yen'],
      nota: "Tonight at the hotel: suitcase sent to Takayama with the takkyubin and bus tickets for Kamikochi.",
    },
    {
      numero: 6,
      titolo: 'Kamikochi and the road to Takayama',
      paginaSito: '/destinazioni/giappone/matsumoto-kamikochi',
      racconto:
        "Kamikochi is a valley at about 1,500 metres in the Chubu Sangaku National Park, closed to private cars: you get there by bus or taxi. From Matsumoto take the Alpico train to Shin-Shimashima and then the bus, about an hour and a half in all. The basic walk goes from Taisho Pond to Kappa Bridge, flat, along the Azusa River with the Hotaka peaks ahead. Those with the legs for it continue to Myojin, an extra hour each way. In the afternoon the bus goes down to Hirayu Onsen and from there to Takayama.",
      tratte: [
        { da: 'Matsumoto', a: 'Kamikochi', km: 51, minuti: 95, mezzo: 'Alpico train to Shin-Shimashima, then bus' },
        { da: 'Kamikochi', a: 'Hirayu Onsen', km: 20, minuti: 30, mezzo: 'Bus' },
        { da: 'Hirayu Onsen', a: 'Takayama', km: 35, minuti: 60, mezzo: 'Nohi bus' },
      ],
      luoghi: [
        {
          nome: 'Kamikochi, Kappa Bridge',
          orari: '2026 season: from 17 April to 15 November. Private cars always banned',
          gps: [36.24877, 137.63688],
          nota: "The onward ticket is bought at the Kamikochi bus terminal. Bears and monkeys: do not leave food lying around. Warm layers even in summer.",
          fonti: ['kamikochi-stagione', 'osm'],
        },
        {
          nome: 'Taisho Pond',
          gps: [36.22873, 137.61865],
          nota: "Formed by the 1915 eruption of Mount Yake.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama.',
      nota: "From mid-November to mid-April Kamikochi is closed: take the direct Matsumoto-Takayama bus (about 2 hours 20, booking only) and gain half a day for the castle.",
    },
    {
      numero: 7,
      titolo: 'Takayama',
      paginaSito: '/destinazioni/giappone/takayama',
      racconto:
        "Start early with the morning markets, along the Miyagawa River and in front of Takayama Jinya: vegetables, pickles, miso, rice sweets, wooden objects. Then the Jinya, the old seat of local government, and the streets of Sanmachi Suji with the sake breweries, recognisable by the cedar balls hanging at the entrance. Before ten the streets are quiet. In the afternoon the Hida Folk Village, an open-air museum of mountain houses. For dinner, Hida beef.",
      tratte: [],
      senzaStrada: 'A day on foot; the Hida Folk Village is a few minutes by bus from the station.',
      luoghi: [
        {
          nome: 'Miyagawa Morning Market',
          orari: 'Roughly 7:00-12:00, from 8:00 in winter',
          gps: [36.14469, 137.25785],
          fonti: ['osm'],
        },
        {
          nome: 'Takayama Jinya',
          indirizzo: '1-5 Hachikenmachi, Takayama',
          orari: '1 April-31 October 8:45-17:00; 1 November-31 March 8:45-16:30. Ticket office until 30 minutes before closing. Closed from 29 December to 3 January',
          biglietto: '500 yen; free up to age 18',
          telefono: '+81 577-32-0643',
          web: 'jinya.gifu.jp',
          gps: [36.13983, 137.25908],
          fonti: ['jinya', 'osm'],
        },
        {
          nome: 'Hida Folk Village (Hida no Sato)',
          orari: 'Roughly 8:30-17:00',
          biglietto: '700 yen',
          gps: [36.13149, 137.2357],
          nota: 'Price from an unofficial source.',
          fonti: ['hida-sato', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama.',
      nota: "In Takayama restaurants close early: for dinner book or sit down before seven. Tonight: Nohi bus to Shirakawa-go booked and suitcase sent to Kanazawa.",
    },
    {
      numero: 8,
      titolo: 'Shirakawa-go and Kanazawa',
      paginaSito: '/destinazioni/giappone/shirakawa-go',
      racconto:
        "The Nohi bus takes you from Takayama to Shirakawa-go in about 50 minutes and continues to Kanazawa. Take a morning bus and leave again in the afternoon, with at least three or four hours in the village. Ogimachi village has been a UNESCO World Heritage Site since 1995 for its gasshō-zukuri houses, with thatched roofs like hands joined in prayer. The Shiroyama viewpoint gives the overall view, about twenty minutes on foot or by shuttle. These are lived-in houses: walk around discreetly, and only go into those open as museums, such as the Wada House.",
      tratte: [
        { da: 'Takayama', a: 'Shirakawa-go', km: 60, minuti: 50, mezzo: 'Nohi bus, some departures booking only' },
        { da: 'Shirakawa-go', a: 'Kanazawa', km: 65, minuti: 75, mezzo: 'Nohi bus' },
      ],
      luoghi: [
        {
          nome: 'Ogimachi, Shirakawa-go',
          gps: [36.25412, 136.90574],
          telefono: '+81 5769-6-1013 (tourist office, 9:00-17:00)',
          web: 'shirakawa-go.gr.jp',
          nota: "No rubbish left behind: take it with you. Winter illuminations 2027: 11, 17, 24 and 31 January, with car parks and accommodation already sold out in December 2026.",
          fonti: ['shirakawa', 'osm'],
        },
        {
          nome: 'Wada House',
          gps: [36.25992, 136.90763],
          nota: 'One of the largest gasshō houses, open as a museum for a small fee: a multi-storey interior and silkworm attics.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Kanazawa. Those who booked in time sleep in a gasshō house in Shirakawa-go and continue tomorrow: in the evening, once the last bus has gone, the village falls silent again.",
      costiNoti: ['Bus Takayama-Shirakawa-go 2,900 yen, Shirakawa-go-Kanazawa 2,900, Takayama-Kanazawa 4,400 (adults, one way)'],
      nota: "The bus is not covered by the JR Pass. Nohi warns that parking at Shirakawa-go, snow or motorway closures can cause delays of up to two hours.",
    },
    {
      numero: 9,
      titolo: 'Kanazawa',
      paginaSito: '/destinazioni/giappone/kanazawa',
      racconto:
        "Kanazawa was spared by the bombing and has kept much of the city of samurai and merchants. Kenroku-en should be seen early: at dawn you can enter free through two gates, then it opens with a ticket. Opposite is the castle park. Then the Higashi Chaya teahouse district, the Nagamachi samurai district and the 21st Century Museum, a circular glass building with a free area. For lunch, Omicho market: many stalls close in the early afternoon, and the best-known sushi places already have a queue at midday.",
      tratte: [],
      senzaStrada: 'Kanazawa is explored on foot and with the city-centre buses.',
      luoghi: [
        {
          nome: 'Kenroku-en',
          indirizzo: 'Kenrokumachi, Kanazawa (management office: 1-1 Marunouchi)',
          orari: '1 March-15 October 7:00-18:00; 16 October-end of February 8:00-17:00 (last entry 30 minutes before closing). Free entry at dawn through the Hasuike and Zuijinzaka gates, from 4:00-6:00 depending on the season',
          biglietto: '320 yen (adults)',
          telefono: '+81 76-234-3800',
          gps: [36.56243, 136.66235],
          nota: "Those who enter free at dawn must leave at least 15 minutes before the paid opening.",
          fonti: ['kenrokuen', 'kenrokuen-contatti', 'osm'],
        },
        {
          nome: '21st Century Museum of Contemporary Art',
          indirizzo: '1-2-1 Hirosaka, Kanazawa',
          web: 'kanazawa21.jp',
          gps: [36.56084, 136.65821],
          nota: "Free zone and paid exhibitions. Closing day and prices not read on the website: check before you go.",
          fonti: ['kanazawa21', 'osm'],
        },
        {
          nome: 'Omicho Market',
          gps: [36.57187, 136.65578],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kanazawa.',
      costiNoti: ['Kenroku-en: 320 yen'],
    },
    {
      numero: 10,
      fino: 11,
      titolo: 'Kyoto: Higashiyama, Fushimi Inari and the north-west',
      paginaSito: '/destinazioni/giappone/kyoto',
      racconto:
        "Hokuriku Shinkansen to Tsuruga and Thunderbird to Kyoto, all on the JR Pass. Arrive for lunch, and in the afternoon Higashiyama on foot: Kiyomizu-dera, Sannenzaka and Ninenzaka, Yasaka Shrine, Gion towards evening. The next day Fushimi Inari early, then Kinkaku-ji, Ryoan-ji and Arashiyama. My memory: I recommend exploring Kyoto early in the morning, for a more authentic feel. At Fushimi Inari, though, there are always people, at any hour; the higher you climb, the fewer there are. I went all the way to the top: the view is nothing special, but the experience is lovely.",
      tratte: [
        { da: 'Kanazawa', a: 'Kyoto', km: 219, minuti: 120, mezzo: 'Hokuriku Shinkansen to Tsuruga, then Thunderbird (JR Pass)' },
        { da: 'Kyoto', a: 'Inari (Fushimi Inari)', km: 3, minuti: 5, mezzo: 'JR Nara line' },
      ],
      luoghi: [
        {
          nome: 'Kiyomizu-dera',
          indirizzo: '1-294 Kiyomizu, Higashiyama-ku',
          orari: 'From 6:00; evening closing time changes with the season',
          telefono: '+81 75-551-1234',
          web: 'kiyomizudera.or.jp',
          gps: [34.9943, 135.78444],
          nota: 'Drones and tripods banned.',
          fonti: ['kiyomizu', 'kiyomizu-faq', 'osm'],
        },
        {
          nome: 'Fushimi Inari Taisha',
          indirizzo: '68 Fukakusa Yabunouchi-cho, Fushimi-ku',
          telefono: '+81 75-641-7331',
          web: 'inari.jp',
          gps: [34.96752, 135.77971],
          nota: "JR Inari station is in front of the shrine. The full loop of the mountain takes two or three hours. That the shrine is always open and free is stated only by unofficial sources.",
          fonti: ['inari', 'inari-regole', 'osm'],
        },
        {
          nome: 'Kinkaku-ji (Rokuon-ji)',
          indirizzo: '1 Kinkakuji-cho, Kita-ku',
          orari: '9:00-17:00, every day',
          biglietto: '500 yen',
          telefono: '+81 75-461-0013',
          gps: [35.03953, 135.72954],
          nota: 'In spring and autumn, arriving at opening time changes the visit.',
          fonti: ['kinkakuji', 'osm'],
        },
        {
          nome: 'Ryoan-ji',
          orari: 'March-November 8:00-17:00, December-February 8:30-16:30',
          biglietto: '600 yen',
          gps: [35.03346, 135.71809],
          nota: 'About twenty minutes on foot from Kinkaku-ji. Price and opening hours from an unofficial source.',
          fonti: ['ryoanji', 'osm'],
        },
        {
          nome: 'Tenryu-ji, Arashiyama',
          gps: [35.01622, 135.67294],
          nota: "The bamboo grove is packed in the middle of the day: better the Tenryu-ji garden and the riverbank. From Arashiyama you return by JR, covered by the pass.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kyoto, two nights.',
      nota: "In Gion some private alleys are closed to tourists, with signs announcing fines; geiko and maiko do not stop for photos. In Kyoto the buses are slow and crowded: walk, take the metro, and taxis if there are two or more of you.",
    },
    {
      numero: 12,
      titolo: 'Nara',
      paginaSito: '/destinazioni/giappone/nara',
      racconto:
        "From Kyoto on the JR Nara Line, early, to reach Todai-ji before the school groups. The Daibutsuden houses the bronze Great Buddha; from the temple a path through the woods leads to Kasuga Taisha, with thousands of lanterns. The deer come up to anyone with biscuits: they can push and bite, so keep maps in your pocket. In the evening on to Osaka, to be close to tomorrow's Nankai. My memory: in Nara I ate amazing tuna at Maguro Koya, delicious.",
      tratte: [
        { da: 'Kyoto', a: 'Nara', km: 42, minuti: 45, mezzo: 'JR Nara Line, Miyakoji rapid (JR Pass)' },
        { da: 'Nara', a: 'JR Namba (Osaka)', km: 41, minuti: 50, mezzo: 'JR Yamatoji (JR Pass)' },
      ],
      luoghi: [
        {
          nome: 'Todai-ji, Great Buddha Hall',
          indirizzo: '406-1 Zoshi-cho, Nara',
          orari: 'April-October 7:30-17:30, November-March 8:00-17:00',
          biglietto: '800 yen, cash only; 1,200 with the museum',
          telefono: '+81 742-22-5511',
          web: 'todaiji.or.jp',
          gps: [34.68824, 135.83976],
          fonti: ['todaiji', 'osm'],
        },
        {
          nome: 'Kasuga Taisha',
          indirizzo: '160 Kasugano-cho, Nara',
          biglietto: 'Worship area free; inner shrine 700 yen',
          telefono: '+81 742-22-7788',
          web: 'kasugataisha.or.jp',
          gps: [34.68051, 135.84607],
          fonti: ['kasuga', 'osm'],
        },
      ],
      mangiare: [
        {
          nome: 'Maguro Koya',
          cosa: 'Tuna and sashimi, 2 minutes from Kintetsu-Nara station',
          indirizzo: 'Matsuyama Bldg 1F, 21-1 Higashimuki-Kitamachi, Nara',
          telefono: '+81 742-23-3766',
          web: 'magurokoyanara.com',
          stato: 'usato',
          avviso: "The website gives 11:00-19:00 and closing when the tuna runs out; the phone number comes from an unofficial guide. According to recent reviews the owners have changed.",
          fonti: ['maguro', 'maguro-2'],
        },
      ],
      dormire: 'Osaka, Namba area: tomorrow the Nankai for Kōya-san leaves from there.',
      costiNoti: ['Todai-ji: 800 yen'],
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Kōya-san, the night at the temple, and Osaka',
      paginaSito: '/destinazioni/giappone/koya-san',
      racconto:
        "From Namba the Nankai climbs to Gokurakubashi, then funicular and bus take you up to the Kōya-san plateau, centre of Shingon Buddhism founded by Kūkai in the 9th century. You sleep in a shukubō: tatami, the monks' vegetarian cuisine, early dinner. Before dinner Kongobu-ji, with its rock garden, and the Danjo Garan with the great red pagoda. In the morning the monks' prayer at dawn, breakfast, and then Okunoin: about two kilometres among cedars and over two hundred thousand graves up to Kūkai's mausoleum. In the afternoon you go down to Osaka. My memory: the Dotonbori area is packed with people and my friends had mixed opinions, but I loved it.",
      tratte: [
        { da: 'Namba', a: 'Gokurakubashi', km: 64, minuti: 80, mezzo: 'Nankai, Koya limited express (reserved seat for a supplement), not covered by the JR Pass' },
        { da: 'Gokurakubashi', a: 'Kōya-san (station)', km: 1, minuti: 5, mezzo: 'Nankai funicular' },
        { da: 'Kōya-san', a: 'Namba', km: 65, minuti: 120, mezzo: 'Bus, funicular and Nankai' },
      ],
      luoghi: [
        {
          nome: 'Koyasan World Heritage Ticket (Nankai)',
          biglietto: 'From Namba: 3,980 yen digital, 4,210 paper; version with the limited express 4,910 digital, 5,200 paper',
          web: 'nankai.co.jp',
          nota: "Includes the return train, the funicular and two days of buses on the plateau. In 2026 the price went up a lot. Prices read on japan-guide: the official Nankai PDF was not readable.",
          fonti: ['koya-ticket', 'nankai-koya'],
        },
        {
          nome: 'Kongobu-ji',
          biglietto: '1,000 yen',
          gps: [34.21388, 135.58369],
          nota: 'Price from an unofficial source.',
          fonti: ['kongobuji', 'osm'],
        },
        {
          nome: 'Okunoin',
          biglietto: 'Free, also open in the evening',
          gps: [34.21878, 135.60537],
          nota: "You enter from Ichinohashi bridge. Beyond Gobyo bridge, in front of the lantern hall and the mausoleum, no photos and no eating.",
          fonti: ['wiki-okunoin', 'osm'],
        },
        {
          nome: 'Gokurakubashi station',
          gps: [34.234, 135.58227],
          nota: "Check the status of the funicular on the Nankai website: when it is closed for works, replacement buses run from Hashimoto. As of December 2026 no works have been announced for the winter.",
          fonti: ['nankai-koya', 'osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Night 13: shukubō on Kōya-san, to be booked in advance, with cash at hand; at 800 metres the evening is cool even in summer. Night 14: Osaka, in Namba or Umeda, ideally near a direct line to Shin-Osaka.",
      nota: "On the evening of Day 14 Dotonbori and Shinsekai, with okonomiyaki, takoyaki and kushikatsu.",
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Hiroshima and Miyajima',
      paginaSito: '/destinazioni/giappone/hiroshima-miyajima',
      racconto:
        "Shinkansen from Shin-Osaka to Hiroshima, with the JR Pass on the Sakura and Hikari. The Peace Park and Peace Museum for as long as they need, at least an hour and a half. Then JR train and ferry to Miyajima, where it is worth sleeping: in the evening the shrine and the torii in the water are a different place. On the morning of Day 16 Mount Misen, on foot from Daisho-in or by cable car, and then the Shinkansen towards Osaka or Tokyo. My memory: Hiroshima was at my limit, towards the end I had to speed up because emotionally it was «too much». I liked Miyajima, but I would not consider it essential, and the same goes for Hiroshima: if you have fewer days, in my view, you can cut this part.",
      tratte: [
        { da: 'Shin-Osaka', a: 'Hiroshima', km: 306, minuti: 90, mezzo: 'Shinkansen Sakura or Hikari (JR Pass)' },
        { da: 'Hiroshima', a: 'Miyajimaguchi', km: 22, minuti: 25, mezzo: 'JR Sanyo line' },
        { da: 'Miyajimaguchi', a: 'Miyajima', km: 2, minuti: 10, mezzo: 'JR ferry' },
      ],
      luoghi: [
        {
          nome: 'Hiroshima Peace Memorial Museum',
          indirizzo: '1-2 Nakajima-cho, Naka-ku, Hiroshima',
          orari: 'They change with the season: it opens early in the morning in the hottest months',
          biglietto: '200 yen; audio guide 500 yen',
          telefono: '+81 82-241-4004',
          web: 'hpmmuseum.jp',
          gps: [34.39181, 132.4521],
          fonti: ['hpmm', 'hpmm-visita'],
        },
        {
          nome: 'JR ferry to Miyajima',
          indirizzo: 'Miyajimaguchi pier, 1-11-5 Miyajimaguchi, Hatsukaichi',
          biglietto: '200 yen each way, covered by the JR Pass; plus the 100 yen visitor tax, paid separately',
          telefono: '+81 829-56-2045',
          web: 'jr-miyajimaferry.co.jp',
          gps: [34.31231, 132.30294],
          fonti: ['jr-ferry', 'jg-miyajima', 'tassa-miyajima', 'osm'],
        },
        {
          nome: 'Itsukushima Shrine',
          indirizzo: '1-1 Miyajima-cho, Hatsukaichi',
          biglietto: '300 yen; 500 with the treasure hall',
          telefono: '+81 829-44-2020 (9:00-16:00)',
          web: 'itsukushimajinja.jp',
          gps: [34.29653, 132.31901],
          nota: "Tide table on the tourist association website: at low tide you can walk to the torii, at high tide it seems to float.",
          fonti: ['itsukushima', 'maree', 'osm'],
        },
        {
          nome: 'Miyajima Ropeway (Mount Misen)',
          gps: [34.28856, 132.3275],
          nota: "Stops in strong winds. From the top station about twenty minutes on foot to the summit. On foot from Daisho-in the climb takes an hour and a half to two hours.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Night 15 in Miyajima: few places to stay, book early. Night 16 in Osaka or Kyoto (flight from Kansai) or in Tokyo.",
      costiNoti: ['Peace Museum 200 yen', 'Itsukushima 300 yen', 'Miyajima visitor tax 100 yen'],
      nota: "To Tokyo without the Nozomi the journey is longer and usually needs a change. Pass holders can buy the special ticket for the Nozomi: Hiroshima-Tokyo 6,500 yen.",
    },
    {
      numero: 17,
      titolo: 'Going home',
      racconto:
        "Departure from Kansai or Tokyo. From Kansai the Haruka takes you to the airport from Kyoto in about 75-80 minutes, from Shin-Osaka and Tennoji a little less. From Tokyo the Narita Express for Narita, or monorail and Keikyu for Haneda. IC cards with a remaining balance can be used up on last purchases.",
      tratte: [
        { da: 'Kyoto', a: 'Kansai Airport', km: 100, minuti: 78, mezzo: 'Haruka limited express (JR Pass)' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: "Three hours ahead for intercontinental flights. For tax free: passport, receipts and goods at hand for the customs check before check-in (see «Before you leave»).",
    },
  ],
  mappa: {
    percorso: ['Tokyo', 'Hakone', 'Magome', 'Tsumago', 'Matsumoto', 'Kamikochi', 'Takayama', 'Shirakawa', 'Kanazawa', 'Kyoto', 'Nara', 'Osaka', 'Kōya', 'Osaka', 'Hiroshima', 'Miyajima'],
    ritorno: ['Miyajima', 'Osaka'],
    legenda: "Solid line: from Tokyo towards the Japanese Alps, then Kanazawa, Kyoto, Kōya-san and Miyajima. Dashed line: the return towards Osaka for the flight from Kansai (if you fly home from Tokyo, continue by Shinkansen). Coastlines not drawn.",
    notaTempi:
      "Buses and road legs: OSRM kilometres on OpenStreetMap, times from the operators (Nohi) or from the trip. Trains: line distance rounded and indicative times of the fastest service of the type shown; Nagiso-Matsumoto and Nara-Namba are estimates to be rechecked against the timetable.",
    notaTempiFonti: ['osrm', 'nohi-shirakawa', 'nohi-autostrade', 'wiki-tokaido', 'wiki-sanyo', 'wiki-chuo', 'wiki-hokuriku', 'wiki-nankai', 'nakasendo'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Japan Rail Pass',
    titolo: '14-day JR Pass: is it worth it?',
    occhiello: 'The first decision',
    regola:
      "The ordinary 14-day Japan Rail Pass costs 80,000 yen on the official website, 84,000 from agencies abroad; the 7-day one 50,000. It can only be used by those entering as a «Temporary Visitor». On this loop it covers the Hikari, Kodama and Sakura Shinkansen, the Hokuriku Shinkansen, the Shinano and Thunderbird limited expresses, the JR Nara Line, the Haruka and the JR ferry to Miyajima. It does not cover the Nozomi (special ticket: Tokyo-Kyoto 4,960 yen, Hiroshima-Tokyo 6,500), the buses to Magome, Kamikochi and Shirakawa-go, the Odakyu to Hakone, the Nankai to Kōya-san, or the Miyajima tax. Seat reservations are free; once started it cannot be changed or refunded.",
    scenari: [
      { situazione: 'You do the full loop and return to Tokyo by Shinkansen on Day 16', scelta: '14-day pass activated on Day 4: it covers the whole long part' },
      { situazione: 'You fly home from Kansai and do not return to Tokyo', scelta: 'Do the sums: without Hiroshima-Tokyo, single tickets may cost less' },
      { situazione: 'You want the Nozomi to save time', scelta: 'With the pass you pay the special ticket on every leg' },
      { situazione: '14-day variant without Hakone and without Kōya-san or Hiroshima', scelta: 'Redo the sums leg by leg before buying' },
    ],
    esito:
      "The pass is worth it for convenience (no tickets, free seat reservations) and is good value if you close the loop with the return to Tokyo. The mountain buses, the Odakyu and the Nankai still have to be paid separately.",
    fonti: ['jrp-prezzi', 'jrp-validita', 'jrp-nozomi', 'jrp-uso', 'jrp-idoneita', 'jr-ferry', 'tassa-miyajima'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Season and bookings for this loop',
      righe: [
        { voce: 'When', valore: "From late April to early June and from October to mid-November. In 2026 Kamikochi was open from 17 April to 15 November. June-July is the rainy season, August is hot and humid; in winter Kamikochi is closed and the Nakasendō may have snow.", fonti: ['kamikochi-stagione'] },
        { voce: 'Golden Week 2027', valore: '29 April and 3-5 May: trains and accommodation full, high prices.', fonti: ['festivita'] },
        { voce: 'Buses to book', valore: "Nohi Takayama-Shirakawa-go-Kanazawa (many departures booking only) and Matsumoto-Takayama (always booking only). Tickets on sale until 15 minutes before departure, but it is best to book straight away; changes and cancellations only at the counter before departure.", fonti: ['nohi-autostrade', 'nohi-shirakawa'] },
        { voce: 'Accommodation', valore: "Ryokan in Hakone, minshuku on the Nakasendō, shukubō on Kōya-san, gasshō houses in Shirakawa-go (few, booked months ahead). In the mountain villages and the shukubō you need cash." },
        { voce: 'Luggage', valore: "Luggage service between Magome and Tsumago from late March to late November, 1,000 yen per item; for the rest, takkyubin from hotel to hotel, to be arranged the day before.", fonti: ['nakasendo', 'yamato'] },
        { voce: 'Onsen and tattoos', valore: "Many ryokan and onsen still ban tattoos in the shared baths. Rooms with a private bath or private baths for hire (kashikiri) solve the problem." },
      ],
    },
  ],
  emergenze: {
    numeri: gp.emergenze.numeri,
    ambasciata: gp.emergenze.ambasciata,
    ospedali: gp.emergenze.ospedali,
  },
  contatti: [
    gp.contatti[0],
    {
      gruppo: 'Trains, buses and luggage',
      voci: [
        ...gp.contatti[1].voci.filter((v) => v.nome !== 'Fujikyu Railway'),
        { nome: 'Nohi Bus', cosa: 'Buses Takayama-Shirakawa-go-Kanazawa, Matsumoto-Takayama, Hirayu-Kamikochi. Bookings on japanbusonline.com and highwaybus.com', web: 'nouhibus.co.jp', stato: 'ufficiale', fonti: ['nohi-autostrade', 'nohi-shirakawa'] },
        { nome: 'Odakyu, Hakone Navi', cosa: 'Romancecar and Hakone Freepass', web: 'hakonenavi.jp', stato: 'ufficiale', fonti: ['hakone-freepass'] },
        { nome: 'Nankai', cosa: 'Koya line, funicular, Koyasan World Heritage Ticket', web: 'nankai.co.jp', stato: 'ufficiale', fonti: ['nankai-koya'] },
      ],
    },
    {
      gruppo: 'Offices and sites along the route',
      voci: [
        { nome: 'Shirakawa-go Tourist Association', cosa: 'Information, winter illuminations, accommodation', telefono: '+81 5769-6-1013 (9:00-17:00)', web: 'shirakawa-go.gr.jp', stato: 'ufficiale', fonti: ['shirakawa'] },
        { nome: 'Matsumoto Castle, management office', cosa: 'Opening hours, tickets', indirizzo: '4-1 Marunouchi, Matsumoto', telefono: '+81 263-32-2902', web: 'matsumoto-castle.jp', stato: 'ufficiale', fonti: ['matsumoto-castello'] },
        { nome: 'Castle and Kenroku-en, management office', cosa: 'Kanazawa', indirizzo: '1-1 Marunouchi, Kanazawa', telefono: '+81 76-234-3800', stato: 'ufficiale', fonti: ['kenrokuen-contatti'] },
        { nome: 'Takayama Jinya', cosa: 'Takayama', telefono: '+81 577-32-0643', web: 'jinya.gifu.jp', stato: 'ufficiale', fonti: ['jinya'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-Japan', nota: '3,000 yen departure tax usually already included' },
      { voce: '14-day JR Pass', costo: '80,000 yen', nota: 'about 457 €; 84,000 from an agency' },
      { voce: 'Special Nozomi tickets (optional)', nota: 'Hiroshima-Tokyo 6,500 yen' },
      { voce: 'Hakone Freepass 2 days from Shinjuku', costo: '7,100 yen', nota: 'Romancecar extra' },
      { voce: 'Bus Nakatsugawa-Magome', nota: 'about 800 yen, not checked' },
      { voce: 'Magome-Tsumago luggage service', costo: '1,000 yen per item' },
      { voce: 'Train and bus Matsumoto-Kamikochi-Takayama', nota: 'fares not confirmed by official sources' },
      { voce: 'Nohi bus Takayama-Shirakawa-go-Kanazawa', costo: '4,400 yen', nota: '2,900 + 2,900 if you stop overnight in Shirakawa-go' },
      { voce: 'Koyasan World Heritage Ticket', costo: '3,980-5,200 yen', nota: 'depending on version and limited express supplement' },
      { voce: 'Admissions', costo: 'about 4,800 yen', nota: 'Matsumoto 1,300, Jinya 500, Hida no Sato 700, Kenroku-en 320, Kinkaku-ji 500, Ryoan-ji 600, Todai-ji 800, Kongobu-ji 1,000 (some from unofficial sources)' },
      { voce: 'Hiroshima and Miyajima', costo: '600-1,100 yen', nota: 'museum 200, audio guide 500, Itsukushima 300, tax 100' },
      { voce: 'Takkyubin', nota: 'official example: size 160 Kyoto-Tokyo 3,160 yen' },
      { voce: 'Accommodation (16 nights)', nota: 'ryokan, minshuku and shukubō cost more than city hotels' },
      { voce: 'Meals' },
      { voce: 'eSIM or pocket wifi' },
    ],
    nota:
      "The figures are official fares consulted in December 2026, except where the note says otherwise. The trip has no recorded costs: fill in the empty rows yourself.",
    cambio: 'ECB reference rate of 2 December 2026: 1 € = 175.17 yen. For 1,000 yen count about 5.70 €.',
    cambioFonti: ['bce-dic'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport, undamaged and readable', 'Return ticket', 'Visit Japan Web QR codes', 'JR Pass voucher', 'Nohi bus bookings', 'Insurance with medical expenses and repatriation', 'Physical credit card and a spare one', 'Cash in yen for minshuku, shukubō, markets and buses', 'This guide, printed'] },
    { gruppo: 'Clothes', voci: ['Layers: at Kamikochi and on Kōya-san it is cool even in summer', 'Waterproof jacket', 'Broken-in walking shoes for the Nakasendō', 'Clean socks without holes: you go barefoot in temples and ryokan', 'Shoes that are easy to take off'] },
    { gruppo: 'Daypack', voci: ['Small backpack for the days when the suitcase is sent ahead', 'Bag for your own rubbish', 'Small towel for onsen and toilets', 'Power bank', 'Offline maps and translator', 'Folding umbrella'] },
    { gruppo: 'Tech and health', voci: ['Adapter for type A sockets', 'Personal prescription medicines, within a month\'s supply', 'No decongestants with pseudoephedrine', 'Blister plasters', 'Soft holdall instead of a hard-shell trolley case'] },
  ],
  lingua: gp.lingua,
  frasario: [
    ...gp.frasario,
    {
      gruppo: 'Ryokan, temples and luggage',
      frasi: [
        { it: 'I have a reservation', loc: 'yoyaku shite imasu', scritto: '予約しています' },
        { it: 'What time is dinner?', loc: 'yūshoku wa nanji desu ka?', scritto: '夕食は何時ですか' },
        { it: 'I am vegetarian', loc: 'bejitarian desu', scritto: 'ベジタリアンです' },
        { it: 'I would like to send my luggage to…', loc: '… made nimotsu o okuritai desu', scritto: '…まで荷物を送りたいです' },
        { it: 'May I take a photo?', loc: 'shashin o totte mo ii desu ka?', scritto: '写真を撮ってもいいですか' },
        { it: 'Private hot-spring bath', loc: 'kashikiri-buro', scritto: '貸切風呂' },
        { it: 'Are tattoos a problem?', loc: 'tatū wa daijōbu desu ka?', scritto: 'タトゥーは大丈夫ですか' },
      ],
    },
  ],
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/classic-japan' },
    { titolo: 'Japan, the country page', path: '/destinazioni/giappone' },
    { titolo: 'Magome and Tsumago', path: '/destinazioni/giappone/magome-tsumago' },
    { titolo: 'Matsumoto and Kamikochi', path: '/destinazioni/giappone/matsumoto-kamikochi' },
    { titolo: 'Takayama', path: '/destinazioni/giappone/takayama' },
    { titolo: 'Shirakawa-go', path: '/destinazioni/giappone/shirakawa-go' },
    { titolo: 'Kanazawa', path: '/destinazioni/giappone/kanazawa' },
    { titolo: 'Kōya-san', path: '/destinazioni/giappone/koya-san' },
    { titolo: 'Fushimi Inari', path: '/esperienze/giappone/fushimi-inari' },
    { titolo: 'The torii of Miyajima', path: '/esperienze/giappone/torii-miyajima' },
    { titolo: 'The sakura trip (Tokyo and Kyoto in detail)', path: '/viaggi/giappone-itinerario' },
  ],
  nonVerificato: [
    "Times and fares of the trains Nagiso-Matsumoto, Kanazawa-Kyoto, Kyoto-Nara, Nara-Namba, Shin-Osaka-Hiroshima and Kyoto-Kansai Airport: the table shows estimates, check the timetable (Ekitan or Jorudan)",
    'Bus fares Nakatsugawa-Magome, Matsumoto-Kamikochi, Kamikochi-Hirayu and Hirayu-Takayama (the unofficial sources do not agree)',
    'Prices of Matsumoto Castle, the Hida Folk Village, Ryoan-ji and Kongobu-ji: only from unofficial sources',
    'Closing day and prices of the 21st Century Museum in Kanazawa; tickets for Kiyomizu-dera and the Wada House',
    "Supplement for the Romancecar and the Koya limited express, price of the Mount Misen ropeway",
    "Hospitals with English-speaking staff along the mountain section (Nagano, Gifu, Ishikawa, Wakayama): the British list does not include any",
    'Prices of eSIMs, SIMs and pocket wifi',
  ],
  consultate:
    'Consulted on 2 and 3 December 2026; the country sections taken from the Japan guide on 31 October 2026. Prices and opening hours change: before paying, always check the official source.',
}

const usate = JSON.stringify(base)

export const guidaClassicJapan: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
