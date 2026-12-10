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
 * Web checks of 2-3 Dec 2026; on 10 Dec 2026 Hiroshima and Miyajima left the route and the Tateyama
 * Kurobe Alpine Route came in (guide voice: we do not know whether Rick did it).
 * Coordinates: OpenStreetMap (Nominatim); those of the Alpine Route from Wikipedia.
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
  { id: 'alpen-stagione', titolo: 'Tateyama Kurobe Alpine Route, operating period (2026 and 2027: 15 April-30 November)', url: 'https://alpen-route.com/en/transport/opening.html' },
  { id: 'alpen-biglietti', titolo: 'Tateyama Kurobe Alpine Route, same-day tickets (fares and durations)', url: 'https://alpen-route.com/en/same-day-tickets/' },
  { id: 'alpen-bagagli', titolo: 'Tateyama Kurobe Alpine Route, baggage forwarding service 2026', url: 'https://www.alpen-route.com/en/baggage' },
  { id: 'alpen-sww', titolo: 'Tateyama Kurobe Alpine Route, Snow Wall Walk 2026', url: 'https://www.alpen-route.com/en/sww2026' },
  { id: 'jg-alpen', titolo: 'japan-guide.com, Tateyama Kurobe Alpine Route: transport, times and fares per section (unofficial source)', url: 'https://www.japan-guide.com/e/e7550.html' },
  { id: 'jg-alpen-accesso', titolo: 'japan-guide.com, getting to the Alpine Route (JR Ōito line, unofficial source)', url: 'https://www.japan-guide.com/e/e7551.html' },
  { id: 'jg-murodo', titolo: 'japan-guide.com, Murodō (altitude, lodging, 2026 snow walls; unofficial source)', url: 'https://www.japan-guide.com/e/e7553.html' },
  { id: 'kurobe-scarico', titolo: 'Kyodo (Kumamoto Nichinichi), Kurobe Dam sightseeing discharge 2026: 26 June-15 October', url: 'https://kumanichi.com/articles/2007042' },
  { id: 'omachi', titolo: 'Omachi Tourism Association, access to Ōgizawa', url: 'https://kanko-omachi.gr.jp/global/en/' },
  { id: 'jrc-takayama', titolo: 'JR Central, Takayama line: Sugihara-Inotani suspension (18 Mar 2026, PDF)', url: 'https://jr-central.co.jp/news/release/_pdf/000045020.pdf' },
  { id: 'nohi-hirayu', titolo: 'Nohi Bus, Takayama-Hirayu-Shin-Hotaka line: timetable and fares', url: 'https://www.nouhibus.co.jp/route_bus/shinhotaka-line-en/' },
  { id: 'nohi-linee', titolo: 'Nohi Bus, local lines (Hirayu and Kamikochi without reservation)', url: 'https://www.nouhibus.co.jp/english/routebus/' },
  { id: 'wiki-alpen', titolo: 'Wikipedia, Alpine Route stations and dam (coordinates)', url: 'https://en.wikipedia.org/wiki/Tateyama_Kurobe_Alpine_Route' },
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
              return { voce: 'Exchange rate', valore: 'On 2 December 2026 the ECB gave €1 = 175.17 yen: 1,000 yen is about €5.70, 10,000 yen about €57.', fonti: ['bce-dic'] }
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
    "Tokyo, Hakone, the Nakasendō, the Tateyama Kurobe Alpine Route, Takayama and Kamikochi, Shirakawa-go, Kanazawa, Kyoto, Kōya-san and Osaka: seventeen days of classic Japan and mountain Japan.",
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "The classic Japan loop runs along the Pacific coast: Tokyo, Mount Fuji, Kyoto, Osaka. This itinerary keeps that backbone and adds the interior: the old Nakasendō road between Magome and Tsumago, the crossing of the Northern Alps on the Tateyama Kurobe Alpine Route, Kamikochi, Takayama, the gasshō houses of Shirakawa-go, Kanazawa and a night at a temple on Kōya-san.",
    "I found the classic loop packed with tourists everywhere, Kyoto above all. That is why here Tokyo, Kyoto and Osaka get the minimum number of days, and the nights go to ryokan, minshuku and shukubō. Anyone who wants the big cities in detail will find them in the sakura guide, which has the same country information.",
    "Prices, opening hours and rules were rechecked in December 2026 on the official sources, listed at the end. Where a figure comes only from an unofficial guide it says so next to it, and what could not be checked is in the final list.",
  ],
  cosaInPiu: [
    "A page for each stop with trains and buses (type, minutes, kilometres), addresses, opening hours, tickets and GPS coordinates, plus a QR code to the website page",
    "7-day JR Pass or single tickets: the long JR legs fall between Day 4 and Day 11, and mountain buses, Alpine Route, Odakyu and Nankai are paid separately",
    "The bookings to make as soon as you have your dates: Nohi bus to Shirakawa-go, the Alpine Route ticket at peak times, ryokan, minshuku and shukubō",
    "Magome-Tsumago luggage service, the Alpine Route one between Shinano-Ōmachi and Toyama, and takkyubin: how to travel with a small backpack",
    "Entry into Japan, tax free by refund, departure tax at 3,000 yen, emergency numbers, Italian Embassy in Tokyo and Italian Consulate in Osaka",
    "Budget with the ECB exchange rate of 2 December 2026, packing list, phrasebook with romaji and kana, including for ryokan and temples",
  ],
  tappe: [
    { nome: 'Tokyo', gps: [35.68262, 139.76658], giorno: 'Days 1-2', etichetta: 'destra' },
    { nome: 'Hakone', gps: [35.2332, 139.10347], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Magome', gps: [35.52684, 137.56772], giorno: 'Day 4', etichetta: 'sinistra' },
    { nome: 'Tsumago', gps: [35.57699, 137.59542], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Matsumoto', gps: [36.23864, 137.96887], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Ōgizawa', gps: [36.55813, 137.72204], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Murodō', gps: [36.5773, 137.5955], giorno: 'Day 6', etichetta: 'sopra' },
    { nome: 'Toyama', gps: [36.70122, 137.21321], giorno: 'Days 6-7', etichetta: 'sopra' },
    { nome: 'Takayama', gps: [36.14113, 137.25128], giorno: 'Days 7-8', etichetta: 'sinistra' },
    { nome: 'Kamikochi', gps: [36.24877, 137.63688], giorno: 'Day 8', etichetta: 'destra' },
    { nome: 'Shirakawa-go', gps: [36.25412, 136.90574], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Kanazawa', gps: [36.57824, 136.64641], giorno: 'Days 9-10', etichetta: 'sopra' },
    { nome: 'Kyoto', gps: [34.98619, 135.76006], giorno: 'Days 11-12', etichetta: 'sopra' },
    { nome: 'Nara', gps: [34.68496, 135.82605], giorno: 'Day 13', etichetta: 'destra' },
    { nome: 'Osaka', gps: [34.66718, 135.49778], giorno: 'Day 13 · Days 15-16', etichetta: 'sinistra' },
    { nome: 'Kōya-san', gps: [34.21388, 135.58369], giorno: 'Days 14-15', etichetta: 'sotto' },
    { nome: 'Himeji', gps: [34.83944, 134.69389], giorno: 'Day 16 (optional)', etichetta: 'sinistra' },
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
        "From Odawara the Shinkansen takes you to Nagoya, the Shinano limited express to Nakatsugawa and the bus to Magome. Today you activate the 7-day JR Pass, if you chose one. The journey takes up almost the whole morning. Magome is an Edo-period post town, built uphill along the road that linked Kyoto and Edo through the mountains: a steep paved street, wooden houses, water wheels, chestnut sweets. In the afternoon the day-trip groups leave.",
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
      dormire: 'Matsumoto, near the station: tomorrow you leave early for the Alpine Route.',
      costiNoti: ['Luggage service: 1,000 yen per item', 'Matsumoto Castle: 1,200-1,300 yen'],
      nota: "Tomorrow the Alpine Route luggage service accepts bags at Shinano-Ōmachi station until 10:30: take an early morning train. Alternatively, tonight send the suitcase to Takayama with the takkyubin.",
    },
    {
      numero: 6,
      titolo: 'The Tateyama Kurobe Alpine Route, through to Toyama',
      racconto:
        "The Tateyama Kurobe Alpine Route crosses the Northern Alps from one side to the other: 37 kilometres between Nagano and Toyama, with six different kinds of transport and no private cars. From Matsumoto the JR Ōito line goes to Shinano-Ōmachi, the bus climbs to Ōgizawa, and from there the electric bus through the Kanden tunnel reaches Kurobe Dam, the tallest in Japan at 186 metres, which you cross on foot. Then the Kurobe cable car, the Tateyama ropeway and the trolley bus up to Murodō, at 2,450 metres: in spring the road runs between the snow walls of Yuki-no-Ōtani, and around the terminal easy trails lead to Mikurigaike pond. The highland bus goes down to Bijodaira, the cable car to Tateyama, and the Toyama Chihō Railway train reaches Toyama. You sleep in Toyama or, with an extra day, at Murodō.",
      tratte: [
        { da: 'Matsumoto', a: 'Shinano-Ōmachi', km: 35, minuti: 60, mezzo: 'JR Ōito line (JR Pass); some Azusa run direct' },
        { da: 'Shinano-Ōmachi', a: 'Ōgizawa', km: 18, minuti: 40, mezzo: 'Bus, not covered by the JR Pass' },
        { da: 'Ōgizawa', a: 'Kurobe Dam', km: 6, minuti: 15, mezzo: 'Electric bus through the Kanden tunnel' },
        { da: 'Kurobe Dam', a: 'Murodō', km: 7, minuti: 22, mezzo: 'Kurobe cable car, Tateyama ropeway and trolley bus (without waits)' },
        { da: 'Murodō', a: 'Tateyama', km: 24, minuti: 57, mezzo: 'Highland bus to Bijodaira, then Tateyama cable car' },
        { da: 'Tateyama', a: 'Dentetsu Toyama', km: 34, minuti: 60, mezzo: 'Toyama Chihō Railway, not covered by the JR Pass' },
      ],
      luoghi: [
        {
          nome: 'Crossing ticket',
          orari: 'Season from 15 April to 30 November (2026; same dates announced for 2027)',
          biglietto: 'Ōgizawa-Tateyama 10,940 yen (6-7 hours with stops), Ōgizawa-Dentetsu Toyama 12,360 yen (7-8 hours), adults, one way',
          web: 'alpen-route.com',
          nota: "Same-day tickets can only be bought on the day; with a night on the route they are valid for 5 days. In early May, mid-August and early October sales may be limited: the online ticket with a booked time is the safer choice.",
          fonti: ['alpen-stagione', 'alpen-biglietti'],
        },
        {
          nome: 'Luggage service (Alpine Porter)',
          indirizzo: 'JR Shinano-Ōmachi station → Dentetsu Toyama station',
          orari: '15 April to 8 November 2026. Drop-off at Shinano-Ōmachi 7:40-10:30, collection at Dentetsu Toyama 15:30-18:00',
          biglietto: '4,000 yen per item, cash only',
          nota: 'In bad weather delivery can slip to the next day. No valuables or fragile items.',
          fonti: ['alpen-bagagli'],
        },
        {
          nome: 'Kurobe Dam',
          gps: [36.56639, 137.66139],
          nota: "186 metres, the tallest dam in Japan. Water release for visitors in 2026 from 26 June to 15 October, suspended in bad weather.",
          fonti: ['jg-alpen', 'kurobe-scarico', 'wiki-alpen'],
        },
        {
          nome: 'Murodō',
          gps: [36.5773, 137.5955],
          nota: "2,450 metres, the highest point. Yuki-no-Ōtani snow walls on foot in 2026 from 15 April to 25 June. Jigokudani is seen from viewpoints: the trails are almost always closed because of the gases. Hotels and lodges a few hundred metres from the terminal.",
          fonti: ['jg-murodo', 'alpen-sww', 'wiki-alpen'],
        },
      ],
      mangiare: [],
      dormire: "Toyama, near the station (Dentetsu Toyama is next to the JR station). Or a night at Murodō, in a hotel or lodge, many with hot-spring baths.",
      costiNoti: ['Ōgizawa-Dentetsu Toyama: 12,360 yen', 'Luggage service: 4,000 yen per item'],
      nota: "The JR Pass covers only Matsumoto-Shinano-Ōmachi. At altitude it is cold even in June and the weather changes fast: layers, waterproof jacket, small backpack.",
    },
    {
      numero: 7,
      titolo: 'From Toyama to Takayama',
      paginaSito: '/destinazioni/giappone/takayama',
      racconto:
        "From Toyama the Hida limited express, on the JR Pass, reaches Takayama in about an hour and a half: few services a day, seat to reserve. In spring 2026 the line was closed for a few months between Sugihara and Inotani because of a bridge: check its status before you go. In the afternoon Takayama Jinya, the old seat of local government, and the streets of Sanmachi Suji with sake breweries recognisable by the cedar balls hanging at the entrance; alternatively Hida Folk Village, an open-air museum of mountain houses. Hida beef for dinner. The morning markets, along the Miyagawa and in front of the Jinya, are for tomorrow or the day after, before leaving.",
      tratte: [
        { da: 'Toyama', a: 'Takayama', km: 89, minuti: 90, mezzo: 'Hida limited express (JR Pass)' },
      ],
      luoghi: [
        {
          nome: 'Miyagawa market',
          orari: 'About 7:00-12:00, from 8:00 in winter',
          gps: [36.14469, 137.25785],
          fonti: ['osm'],
        },
        {
          nome: 'Takayama Jinya',
          indirizzo: '1-5 Hachikenmachi, Takayama',
          orari: '1 April-31 October 8:45-17:00; 1 November-31 March 8:45-16:30. Ticket office until 30 minutes before. Closed 29 December to 3 January',
          biglietto: '500 yen; free up to 18',
          telefono: '+81 577-32-0643',
          web: 'jinya.gifu.jp',
          gps: [36.13983, 137.25908],
          fonti: ['jinya', 'osm'],
        },
        {
          nome: 'Hida Folk Village (Hida no Sato)',
          orari: 'About 8:30-17:00',
          biglietto: '700 yen',
          gps: [36.13149, 137.2357],
          nota: 'Price from an unofficial source.',
          fonti: ['hida-sato', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama, two nights in the same hotel.',
      nota: "In Takayama restaurants close early: for dinner, book or sit down before seven.",
    },
    {
      numero: 8,
      titolo: 'Kamikochi as a day trip from Takayama',
      paginaSito: '/destinazioni/giappone/matsumoto-kamikochi',
      racconto:
        "Kamikochi is a valley at about 1,500 metres in the Chubu Sangaku National Park, closed to private cars. From Takayama the Nohi bus reaches Hirayu Onsen in just under an hour, and from there the Kamikochi bus climbs in half an hour: neither line takes reservations, so take one of the first buses. The basic walk goes from Taisho pond to Kappa Bridge, flat, along the Azusa river with the Hotaka peaks ahead. If you have the legs, continue to Myojin, an extra hour each way. In the afternoon you return to Takayama on the same buses, without moving your luggage.",
      tratte: [
        { da: 'Takayama', a: 'Hirayu Onsen', km: 35, minuti: 55, mezzo: 'Nohi bus, 1,600 yen, no reservation' },
        { da: 'Hirayu Onsen', a: 'Kamikochi', km: 20, minuti: 30, mezzo: 'Kamikochi bus, no reservation' },
      ],
      luoghi: [
        {
          nome: 'Kamikochi, Kappa Bridge',
          orari: '2026 season: 17 April to 15 November. Private cars always banned',
          gps: [36.24877, 137.63688],
          nota: "Bears and monkeys: do not leave food lying around. Warm layers even in summer.",
          fonti: ['kamikochi-stagione', 'osm'],
        },
        {
          nome: 'Taisho pond',
          gps: [36.22873, 137.61865],
          nota: "Formed by the 1915 eruption of Mount Yake.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama.',
      costiNoti: ['Takayama-Hirayu bus: 1,600 yen each way'],
      nota: "From mid-November to mid-April Kamikochi is closed: the day becomes a second day in Takayama. Tonight: Nohi bus to Shirakawa-go booked and suitcase sent to Kanazawa.",
    },
    {
      numero: 9,
      titolo: 'Shirakawa-go and Kanazawa',
      paginaSito: '/destinazioni/giappone/shirakawa-go',
      racconto:
        "In the morning the Miyagawa market, then the Nohi bus takes you from Takayama to Shirakawa-go in about 50 minutes and continues to Kanazawa. Take a morning bus and leave again in the afternoon, with at least three or four hours in the village. Ogimachi village has been a UNESCO World Heritage Site since 1995 for its gasshō-zukuri houses, with thatched roofs like hands joined in prayer. The Shiroyama viewpoint gives the overall view, about twenty minutes on foot or by shuttle. These are lived-in houses: walk around discreetly, and only go into those open as museums, such as the Wada House.",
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
      numero: 10,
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
      numero: 11,
      fino: 12,
      titolo: 'Kyoto: Higashiyama, Fushimi Inari and the north-west',
      paginaSito: '/destinazioni/giappone/kyoto',
      racconto:
        "Hokuriku Shinkansen to Tsuruga and Thunderbird to Kyoto, JR trains: on the 7-day pass if activated on Day 5. Arrive for lunch, and in the afternoon Higashiyama on foot: Kiyomizu-dera, Sannenzaka and Ninenzaka, Yasaka Shrine, Gion towards evening. The next day Fushimi Inari early, then Kinkaku-ji, Ryoan-ji and Arashiyama. My memory: I recommend exploring Kyoto early in the morning, for a more authentic feel. At Fushimi Inari, though, there are always people, at any hour; the higher you climb, the fewer there are. I went all the way to the top: the view is nothing special, but the experience is lovely.",
      tratte: [
        { da: 'Kanazawa', a: 'Kyoto', km: 219, minuti: 120, mezzo: 'Hokuriku Shinkansen to Tsuruga, then Thunderbird (JR)' },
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
          nota: "The bamboo grove is packed in the middle of the day: better the Tenryu-ji garden and the riverbank. From Arashiyama you return by JR, with the IC card.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kyoto, two nights.',
      nota: "In Gion some private alleys are closed to tourists, with signs announcing fines; geiko and maiko do not stop for photos. In Kyoto the buses are slow and crowded: walk, take the metro, and taxis if there are two or more of you.",
    },
    {
      numero: 13,
      titolo: 'Nara',
      paginaSito: '/destinazioni/giappone/nara',
      racconto:
        "From Kyoto on the JR Nara Line, early, to reach Todai-ji before the school groups. The Daibutsuden houses the bronze Great Buddha; from the temple a path through the woods leads to Kasuga Taisha, with thousands of lanterns. The deer come up to anyone with biscuits: they can push and bite, so keep maps in your pocket. In the evening on to Osaka, to be close to tomorrow's Nankai. My memory: in Nara I ate amazing tuna at Maguro Koya, delicious.",
      tratte: [
        { da: 'Kyoto', a: 'Nara', km: 42, minuti: 45, mezzo: 'JR Nara Line, Miyakoji rapid' },
        { da: 'Nara', a: 'JR Namba (Osaka)', km: 41, minuti: 50, mezzo: 'JR Yamatoji' },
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
      numero: 14,
      fino: 15,
      titolo: 'Kōya-san, the night at the temple, and Osaka',
      paginaSito: '/destinazioni/giappone/koya-san',
      racconto:
        "From Namba the Nankai climbs to Gokurakubashi, then funicular and bus take you up to the Kōya-san plateau, centre of Shingon Buddhism founded by Kūkai in the 9th century. You sleep in a shukubō: tatami, the monks' vegetarian cuisine, early dinner. Before dinner Kongobu-ji, with its rock garden, and the Danjo Garan with the great red pagoda. In the morning the monks' prayer at dawn, breakfast, and then Okunoin: about two kilometres among cedars and over two hundred thousand graves up to Kūkai's mausoleum. In the afternoon you go down to Osaka.",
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
        "Night 14: shukubō on Kōya-san, to be booked in advance, with cash at hand; at 800 metres the evening is cool even in summer. Nights 15 and 16: Osaka, in Namba (handy for Dotonbori and the Rapi:t to the airport) or Umeda.",
      nota: "On the evening of Day 15 eat near the hotel and rest: the next day is for Osaka.",
    },
    {
      numero: 16,
      titolo: 'Osaka, or Himeji for half a day',
      paginaSito: '/destinazioni/giappone/osaka',
      racconto:
        "The last full day is for Osaka. In the morning the castle in its park, with the city seen from the top floor of the keep; Kuromon market for lunch; in the afternoon Shinsekai around the Tsutenkaku tower, with kushikatsu, or the city from above at the Umeda Sky Building. In the evening Dotonbori, the street of neon signs on the canal, with okonomiyaki and takoyaki, and the Hozenji Yokocho alley. My memory: the Dotonbori area is packed with people and my friends had mixed opinions, but I loved it. Alternatively, in the morning Himeji Castle, half an hour by Shinkansen from Shin-Osaka, and Dotonbori again in the evening.",
      tratte: [
        { da: 'Shin-Osaka', a: 'Himeji', km: 91, minuti: 30, mezzo: 'Shinkansen Hikari or Sakura (optional)' },
      ],
      luoghi: [
        {
          nome: 'Osaka Castle',
          gps: [34.68718, 135.5254],
          nota: 'JR Loop Line to Osakajokoen or subway to Tanimachi 4-chome, then on foot through the park.',
          fonti: ['osm'],
        },
        {
          nome: 'Tsutenkaku tower, Shinsekai',
          orari: 'About 9:30-21:45, last entry 21:15',
          biglietto: '1,500 yen (2026)',
          gps: [34.65254, 135.50631],
          fonti: ['osm'],
        },
        {
          nome: 'Dotonbori',
          orari: 'Always open; the signs light up at sunset',
          gps: [34.66903, 135.50157],
          nota: 'At weekends the crowd is thick.',
          fonti: ['osm'],
        },
        {
          nome: 'Himeji Castle',
          orari: '9:00-17:00, last entry 16:00; closed 29 and 30 December',
          biglietto: '2,500 yen (adults), 2,600 with Kokoen garden; free under 18',
          gps: [34.83944, 134.69389],
          nota: 'About twenty minutes on foot from the station along Otemae avenue. Best in the morning, before the queues in front of the keep.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Osaka, second night.',
      costiNoti: ['Tsutenkaku 1,500 yen', 'Himeji Castle 2,500 yen (2,600 with Kokoen)'],
      nota: "In the evening pack your bags; the heavy one can be sent to the airport by takkyubin.",
    },
    {
      numero: 17,
      titolo: 'Return home',
      racconto:
        "Departure from Kansai. The Haruka takes you to the airport from Kyoto in about 75-80 minutes, from Shin-Osaka and Tennoji a little less; from Namba the Nankai Rapi:t takes about 35-40 minutes. If you fly from Tokyo, take the Shinkansen from Shin-Osaka (about 2 and a half hours on the Nozomi, 3 on the Hikari) and then the Narita Express, or the monorail and Keikyu for Haneda; with a morning flight, spend night 16 in Tokyo. IC cards with remaining credit can be used for last purchases.",
      tratte: [
        { da: 'Namba', a: 'Kansai Airport', km: 43, minuti: 38, mezzo: 'Nankai Rapi:t (about 1,500 yen)' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: "Three hours ahead for intercontinental flights. For tax free: passport, receipts and goods at hand for the customs check before check-in (see «Before you go»).",
    },
  ],
  mappa: {
    percorso: ['Tokyo', 'Hakone', 'Magome', 'Tsumago', 'Matsumoto', 'Ōgizawa', 'Murodō', 'Toyama', 'Takayama', 'Kamikochi', 'Takayama', 'Shirakawa', 'Kanazawa', 'Kyoto', 'Nara', 'Osaka', 'Kōya', 'Osaka'],
    ritorno: ['Osaka', 'Himeji'],
    legenda: "Solid line: from Tokyo towards the Japanese Alps, the Alpine Route crossing to Toyama, Takayama with the Kamikochi day trip, then Kanazawa, Kyoto, Kōya-san and Osaka. Dashed line: the optional half day in Himeji. Coastlines not drawn.",
    notaTempi:
      "Buses and road legs: OSRM kilometres on OpenStreetMap, times from the operators (Nohi) or from the trip. Trains: line distance rounded and indicative times of the fastest service of the type shown; Nagiso-Matsumoto and Nara-Namba are estimates to be rechecked against the timetable. Alpine Route: running times of each mode without waits, and approximate distances.",
    notaTempiFonti: ['osrm', 'nohi-shirakawa', 'nohi-autostrade', 'nohi-hirayu', 'wiki-tokaido', 'wiki-sanyo', 'wiki-chuo', 'wiki-hokuriku', 'wiki-nankai', 'nakasendo', 'jg-alpen', 'jg-alpen-accesso', 'omachi', 'jrc-takayama', 'wiki-alpen'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Japan Rail Pass',
    titolo: '7-day JR Pass or single tickets?',
    occhiello: 'The first decision',
    regola:
      "The ordinary 7-day Japan Rail Pass costs 50,000 yen on the official website, the 14-day one 80,000 (53,000 and 84,000 from agencies abroad). It can only be used by those entering as a «Temporary Visitor». On this loop the long JR legs all fall between Day 4 and Day 11: Odawara-Nagoya-Nakatsugawa, Nagiso-Matsumoto, Matsumoto-Shinano-Ōmachi, Toyama-Takayama and Kanazawa-Kyoto. After that only short trains and the Haruka are left. The pass does not cover the Nozomi (special ticket: Tokyo-Kyoto 4,960 yen), the Alpine Route, the Toyama Chihō Railway, the buses to Magome, Kamikochi and Shirakawa-go, the Odakyu to Hakone or the Nankai to Kōya-san. Seat reservations are free; once started it cannot be changed or refunded.",
    scenari: [
      { situazione: 'You do the loop as written', scelta: 'The 14-day pass no longer pays off: the long legs fit into 8 days' },
      { situazione: 'You want the pass for convenience', scelta: '7-day pass from Day 4 (pay Kanazawa-Kyoto separately) or from Day 5 (pay Day 4 separately)' },
      { situazione: 'You want to spend as little as possible', scelta: 'Add up the single tickets for the long legs with your real dates: it can come to less than 50,000 yen' },
      { situazione: '21-day variant with Hiroshima', scelta: 'Redo the sums: with the Shinkansen to Hiroshima and back the pass may pay off again' },
    ],
    esito:
      "The pass is worth it for convenience (no tickets, free seat reservations), but on this loop the saving is not a given: before buying it, compare it with the total of the single tickets. Mountain buses, Alpine Route, Odakyu and Nankai still have to be paid separately.",
    fonti: ['jrp-prezzi', 'jrp-validita', 'jrp-nozomi', 'jrp-uso', 'jrp-idoneita', 'jg-alpen-accesso'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Season and bookings for this loop',
      righe: [
        { voce: 'When', valore: "From late April to early June and from mid-September to early November. The Alpine Route is open from 15 April to 30 November (2026 and 2027); in 2026 Kamikochi was open from 17 April to 15 November. Snow walls at Murodō from mid-April to June, Kurobe Dam water release from late June to mid-October. June-July is the rainy season, August is hot and humid; in winter the Alpine Route and Kamikochi are closed and the Nakasendō may have snow.", fonti: ['kamikochi-stagione', 'alpen-stagione', 'alpen-sww', 'kurobe-scarico'] },
        { voce: 'Golden Week 2027', valore: '29 April and 3-5 May: trains and accommodation full, high prices.', fonti: ['festivita'] },
        { voce: 'Buses and tickets to book', valore: "Nohi Takayama-Shirakawa-go-Kanazawa (many departures booking only); the Takayama-Hirayu and Hirayu-Kamikochi buses cannot be booked. Tickets on sale until 15 minutes before departure, but it is best to book straight away; changes and cancellations only at the counter before departure. Alpine Route: online ticket with a booked time in early May, mid-August and early October.", fonti: ['nohi-autostrade', 'nohi-shirakawa', 'nohi-linee', 'alpen-biglietti'] },
        { voce: 'Accommodation', valore: "Ryokan in Hakone, minshuku on the Nakasendō, shukubō on Kōya-san, gasshō houses in Shirakawa-go (few, booked months ahead). In the mountain villages and the shukubō you need cash." },
        { voce: 'Luggage', valore: "Luggage service between Magome and Tsumago from late March to late November, 1,000 yen per item; on the Alpine Route from Shinano-Ōmachi to Toyama the same day, 4,000 yen per item, from 15 April to 8 November 2026; for the rest, takkyubin from hotel to hotel, to be arranged the day before.", fonti: ['nakasendo', 'alpen-bagagli', 'yamato'] },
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
        { nome: 'Nohi Bus', cosa: 'Buses Takayama-Shirakawa-go-Kanazawa, Takayama-Hirayu, Hirayu-Kamikochi. Bookings on japanbusonline.com and highwaybus.com', web: 'nouhibus.co.jp', stato: 'ufficiale', fonti: ['nohi-autostrade', 'nohi-shirakawa', 'nohi-hirayu'] },
        { nome: 'Tateyama Kurobe Alpine Route', cosa: 'Tickets, timetables, luggage service, snow walls', web: 'alpen-route.com', stato: 'ufficiale', fonti: ['alpen-stagione', 'alpen-biglietti', 'alpen-bagagli'] },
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
      { voce: '7-day JR Pass', costo: '50,000 yen', nota: 'about €285; 53,000 from an agency. To be compared with single tickets' },
      { voce: 'Hakone Freepass 2 days from Shinjuku', costo: '7,100 yen', nota: 'Romancecar extra' },
      { voce: 'Bus Nakatsugawa-Magome', nota: 'about 800 yen, not checked' },
      { voce: 'Magome-Tsumago luggage service', costo: '1,000 yen per item' },
      { voce: 'Tateyama Kurobe Alpine Route, Ōgizawa-Dentetsu Toyama', costo: '12,360 yen', nota: 'plus the Shinano-Ōmachi-Ōgizawa bus, fare not confirmed' },
      { voce: 'Alpine Route luggage service', costo: '4,000 yen per item', nota: 'cash only' },
      { voce: 'Bus Takayama-Hirayu-Kamikochi and back', costo: '3,200 yen + Hirayu-Kamikochi', nota: '1,600 yen each way to Hirayu; the Hirayu-Kamikochi fare is not confirmed' },
      { voce: 'Nohi bus Takayama-Shirakawa-go-Kanazawa', costo: '4,400 yen', nota: '2,900 + 2,900 if you stop overnight in Shirakawa-go' },
      { voce: 'Koyasan World Heritage Ticket', costo: '3,980-5,200 yen', nota: 'depending on version and limited express supplement' },
      { voce: 'Admissions', costo: 'about 7,200 yen', nota: 'Matsumoto 1,300, Jinya 500, Hida no Sato 700, Kenroku-en 320, Kinkaku-ji 500, Ryoan-ji 600, Todai-ji 800, Kongobu-ji 1,000, Tsutenkaku 1,500 (some from unofficial sources)' },
      { voce: 'Himeji Castle (optional)', costo: '2,500 yen', nota: '2,600 with Kokoen garden' },
      { voce: 'Takkyubin', nota: 'official example: size 160 Kyoto-Tokyo 3,160 yen' },
      { voce: 'Accommodation (16 nights)', nota: 'ryokan, minshuku and shukubō cost more than city hotels' },
      { voce: 'Meals' },
      { voce: 'eSIM or pocket wifi' },
    ],
    nota:
      "The figures are official fares consulted in December 2026, except where the note says otherwise. The trip has no recorded costs: fill in the empty rows yourself.",
    cambio: 'ECB reference rate of 2 December 2026: €1 = 175.17 yen. For 1,000 yen count about €5.70.',
    cambioFonti: ['bce-dic'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport, undamaged and readable', 'Return ticket', 'Visit Japan Web QR codes', 'JR Pass voucher', 'Nohi bus bookings and, at peak times, the Alpine Route', 'Insurance with medical expenses and repatriation', 'Physical credit card and a spare one', 'Cash in yen for minshuku, shukubō, markets and buses', 'This guide, printed'] },
    { gruppo: 'Clothes', voci: ['Layers: at Murodō (2,450 m), at Kamikochi and on Kōya-san it is cool even in summer', 'Waterproof jacket', 'Broken-in walking shoes for the Nakasendō', 'Clean socks without holes: you go barefoot in temples and ryokan', 'Shoes that are easy to take off'] },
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
    { titolo: 'Osaka', path: '/destinazioni/giappone/osaka' },
    { titolo: 'Himeji', path: '/destinazioni/giappone/himeji' },
    { titolo: 'Fushimi Inari', path: '/esperienze/giappone/fushimi-inari' },
    { titolo: 'The sakura trip (Tokyo and Kyoto in detail)', path: '/viaggi/giappone-itinerario' },
  ],
  nonVerificato: [
    "Times and fares of the trains Nagiso-Matsumoto, Kanazawa-Kyoto, Kyoto-Nara, Nara-Namba, Toyama-Takayama and Namba-Kansai Airport: the table shows estimates, check the timetable (Ekitan or Jorudan)",
    "Single JR fares for the long legs, for the comparison with the pass: not read on official sources",
    'Fares of the buses Nakatsugawa-Magome, Shinano-Ōmachi-Ōgizawa and Hirayu-Kamikochi, and of the Toyama Chihō Railway Tateyama-Toyama (the sources do not agree or do not publish them)',
    "Official reopening date of the JR Takayama line between Sugihara and Inotani (reopened in late May 2026 according to secondary sources) and Hida train times from Toyama",
    "Distances of the Alpine Route modes: approximate",
    'Prices of Matsumoto Castle, the Hida Folk Village, Ryoan-ji and Kongobu-ji: only from unofficial sources',
    'Closing day and prices of the 21st Century Museum in Kanazawa; tickets for Kiyomizu-dera and the Wada House',
    "Supplement for the Romancecar and the Koya limited express",
    "Hospitals with English-speaking staff along the mountain section (Nagano, Gifu, Ishikawa, Wakayama): the British list does not include any",
    'Prices of eSIMs, SIMs and pocket wifi',
  ],
  consultate:
    'Consulted on 2, 3 and 10 December 2026; the country sections taken from the Japan guide on 31 October 2026. Prices and opening hours change: before paying, always check the official source.',
}

const usate = JSON.stringify(base)

export const guidaClassicJapan: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
