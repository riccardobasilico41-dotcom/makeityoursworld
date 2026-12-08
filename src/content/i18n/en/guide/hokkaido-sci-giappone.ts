import type { FonteGuida, Guida, SezioneTesto } from '@/content/guide/types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * English translation of src/content/guide/hokkaido-sci-giappone.ts.
 *
 * PDF guide «Hokkaido and skiing in Japan». The story comes from
 * src/content/viaggi/93-hokkaido-sci-giappone.md (11 days, a sample itinerary with no personal
 * memories: all in guide voice).
 *
 * The country sections (entry, money, health, safety, embassy, phrasebook) come from the English
 * «Japan» guide (./giappone-itinerario.ts, not modified), with the ECB rate of 2 Dec 2026,
 * displayed prices including consumption tax and the Sapporo useful numbers instead of the
 * Tokyo ones. Hokkaido falls under the Italian Embassy in Tokyo.
 *
 * Ski passes, off-piste rules, buses and hospitals checked on the web on 2-3 Dec 2026.
 * Coordinates: OpenStreetMap (Nominatim); Kiroro, Rusutsu and Asahikawa airport
 * are approximate (see nonVerificato). Road distances: OSRM on OpenStreetMap.
 */

const nuoveFonti: FonteGuida[] = [
  { id: 'bce-dic', titolo: 'ECB, reference exchange rates (2 Dec 2026: €1 = 175.17 JPY)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'mof-prezzi', titolo: 'Japanese Ministry of Finance, requirement to display prices including tax (PDF)', url: 'https://www.mof.go.jp/english/tax_policy/tax_system/consumption/05_1.pdf' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap (road distances and times)', url: 'https://router.project-osrm.org' },
  { id: 'niseko-lift', titolo: 'Niseko United, All Mountain lift pass 2026-27, opening dates, night skiing', url: 'https://www.niseko.ne.jp/en/lift/' },
  { id: 'niseko-rules', titolo: 'Niseko United, Niseko Rules', url: 'https://www.niseko.ne.jp/en/niseko/niseko-rules/' },
  { id: 'niseko-nadare', titolo: 'Niseko Avalanche Institute, Niseko avalanche report', url: 'http://niseko.nadare.info/' },
  { id: 'niseko-ta', titolo: 'Niseko Resort Tourist Association', url: 'https://www.niseko-ta.jp/en/' },
  { id: 'rusutsu-lift', titolo: 'Rusutsu Resort, lift passes 2026-27', url: 'https://rusutsu.com/en/winter-lift-tickets/' },
  { id: 'rusutsu-bus', titolo: 'Rusutsu Resort, Bigruns bus New Chitose-Rusutsu 2026-27', url: 'https://rusutsu.com/en/access-shuttle-bus-new-chitose-airport/' },
  { id: 'kiroro-accesso', titolo: 'Kiroro Resort, how to get there in winter 2026-27', url: 'https://www.kiroro.co.jp/access-winter/' },
  { id: 'asahidake', titolo: 'Mt. Resort Asahidake, ropeway', url: 'https://www.asahidake.hokkaido.jp/' },
  { id: 'asahidake-2026', titolo: 'Watabi, Asahidake ropeway 2026-27 (unofficial source, 21 Oct 2026)', url: 'https://watabi.org/articles/asahidake-ropeway-2026-27' },
  { id: 'yuki-matsuri', titolo: 'Sapporo Travel, Sapporo Snow Festival 2027', url: 'https://www.sapporo.travel/en/event/event-list/sapporo_snow_festival/' },
  { id: 'sapporo-emergenze', titolo: 'Sapporo Travel, useful numbers for visitors', url: 'https://www.sapporo.travel/en/info/about/in-case-of-emergency/' },
  { id: 'kutchan-ospedale', titolo: 'Kutchan Kosei General Hospital, English website', url: 'https://www.dou-kouseiren.com/byouin/kutchan/english/index.html' },
  { id: 'sapporo-ospedale', titolo: 'City of Sapporo, hospitals office (Sapporo City General Hospital)', url: 'https://www.city.sapporo.jp/org/address/hospital.html' },
  { id: 'furano-ospedale', titolo: 'QLife, Furano Kyokai Hospital (unofficial source)', url: 'https://www.qlife.jp/hospital_detail_4162' },
  { id: 'hakuba-pass', titolo: 'Hakuba Valley, lift passes', url: 'https://www.hakubavalley.com/en/ticket_en/' },
  { id: 'hakuba-accesso', titolo: 'Hakuba Valley, how to get there', url: 'https://www.hakubavalley.com/en/access_en/' },
  { id: 'jnto-tatuaggi', titolo: 'JNTO, onsen and tattoos', url: 'https://www.japan.travel/en/blog/japanese-Onsen-and-ink-the-tattoo-taboo/' },
  { id: 'wiki-cts', titolo: 'Wikipedia, New Chitose Airport (Rapid Airport)', url: 'https://en.wikipedia.org/wiki/New_Chitose_Airport' },
  { id: 'wiki-hakodate', titolo: 'Wikipedia, Hakodate Main Line (distances)', url: 'https://en.wikipedia.org/wiki/Hakodate_Main_Line' },
  { id: 'wiki-nemuro', titolo: 'Wikipedia, Nemuro Main Line (distances)', url: 'https://en.wikipedia.org/wiki/Nemuro_Main_Line' },
]

// Same selection as the Italian file: all the Japan sections except «Calendar and sakura»;
// in «Money» the exchange rate is updated and «At restaurants» becomes «Prices and the bill».
const primaDiPartirePaese: SezioneTesto[] = gp.primaDiPartire
  .filter((sez) => sez.titolo !== 'Calendar and sakura')
  .map((sez) =>
    sez.titolo !== 'Money'
      ? sez
      : {
          ...sez,
          righe: sez.righe.map((r) => {
            if (r.voce === 'Exchange rate')
              return { voce: 'Exchange rate', valore: 'On 2 Dec 2026 the ECB gave €1 = 175.17 yen: 1,000 yen is about €5.70, 10,000 yen about €57.', fonti: ['bce-dic'] }
            if (r.voce === 'At restaurants')
              return {
                voce: 'Prices and the bill',
                valore: "Prices displayed to the public (price tags, menus, lift pass price lists) must include consumption tax: what you read is what you pay. In izakaya you may get the otoshi, a small appetiser served without ordering it and charged as a cover charge. You do not leave a tip.",
                fonti: ['mof-prezzi'],
              }
            return r
          }),
        },
  )

const fontiTutte: FonteGuida[] = [...gp.fonti.filter((f) => f.id !== 'bce'), ...nuoveFonti]

const base: Omit<Guida, 'fonti'> = {
  slug: 'hokkaido-sci-giappone',
  tripSlug: 'hokkaido-sci-giappone',
  paese: 'Japan',
  titolo: 'Hokkaido and skiing',
  sottotitolo:
    'Sapporo, Kiroro, Niseko, Rusutsu and Furano: eleven days on powder snow, with lift passes, buses, off-piste rules, onsen and a comparison with Hakuba.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "In winter the cold winds from Siberia cross the Sea of Japan, pick up moisture and drop it on the mountains of Hokkaido as light, dry snow, the «Japow». It snows often, sometimes for days on end, and you ski among the trees.",
    "This is a sample itinerary of eleven days: two in Sapporo, a day at Kiroro, five nights in Niseko with a day at Rusutsu, two in Furano. The guide lines up lift passes and dates for the 2026-27 season, buses from the airport, off-piste rules, the avalanche report, rescue, onsen and tattoos.",
    "Prices and dates were rechecked in December 2026 on the websites of the resorts and operators, listed at the end. Where a resort has not yet published its 2026-27 prices, or the page could not be read, the figure is missing and is flagged in the final list.",
  ],
  cosaInPiu: [
    'A page for each stop with transfers (type, minutes, kilometres), lifts, prices and GPS coordinates, plus a QR code to the website page',
    'Niseko United and Rusutsu 2026-27 lift passes with the dates of the price bands, and the sum between day passes and multi-day passes',
    'The Niseko Rules on off-piste skiing, the avalanche report, the cost of rescue and what to ask your insurer',
    'Onsen and tattoos: how it works and how to choose',
    'Sapporo useful numbers, the Italian Embassy in Tokyo, hospitals in Sapporo, Kutchan (Niseko) and Furano',
    'Budget with the ECB exchange rate of 2 Dec 2026, packing list for the cold, phrasebook for the slopes and the onsen',
  ],
  tappe: [
    { nome: 'New Chitose', gps: [42.78679, 141.68296], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Sapporo', gps: [43.06866, 141.35079], giorno: 'Days 1-3 · Day 9', etichetta: 'destra' },
    { nome: 'Otaru', gps: [43.20202, 141.0006], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Kiroro', gps: [43.0786, 140.9871], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Niseko', gps: [42.8619, 140.69854], giorno: 'Days 4-8', etichetta: 'sinistra' },
    { nome: 'Rusutsu', gps: [42.7487, 140.896], giorno: 'Day 8', etichetta: 'sotto' },
    { nome: 'Furano', gps: [43.34231, 142.3835], giorno: 'Days 9-10', etichetta: 'destra' },
    { nome: 'Asahikawa (airport)', gps: [43.6708, 142.4475], giorno: 'Day 11', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Sapporo and the Yuki Matsuri',
      paginaSito: '/destinazioni/giappone/sapporo',
      racconto:
        "You land at New Chitose, often after a domestic flight from Tokyo or Osaka. The Rapid Airport leaves from the station under the terminal and reaches Sapporo in just over half an hour. In Sapporo it pays to stay near the station or Odori: the buses to the slopes leave from the centre. The first evening in Susukino, with miso ramen or jingisukan, lamb on the griddle. The next day the Nijo market early, then Odori Park. In early February this is the day for the Yuki Matsuri: snow sculptures in Odori, ice sculptures in Susukino, slides at Tsudome. Outside the festival: the TV Tower, the beer museum, Mount Moiwa at sunset.",
      tratte: [
        { da: 'New Chitose', a: 'Sapporo', km: 47, minuti: 37, mezzo: 'JR Rapid Airport (the fastest 33 minutes)' },
      ],
      luoghi: [
        {
          nome: 'Nijo Market',
          indirizzo: 'Minami 2-jo Higashi 1, Chuo-ku, Sapporo',
          orari: 'Many stalls open early and close in the early afternoon',
          gps: [43.05825, 141.35846],
          nota: 'Crab is sold by weight and can cost a lot: ask the price first.',
          fonti: ['osm'],
        },
        {
          nome: 'Odori Park',
          gps: [43.0599, 141.34751],
          nota: 'Yuki Matsuri 2027: from 4 to 11 Feb, in Odori, Susukino and Tsudome. Opening hours of the individual sites not yet published in December 2026. Book hotels well in advance.',
          fonti: ['yuki-matsuri', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Sapporo, near the station or Odori, two nights (three with the return on day 3).',
      nota: "Icy roads are slippery: shoes with soles that grip, or the snow cleats sold in konbini. Between Sapporo station, Odori and Susukino you can also walk in the underground passages. In heavy snow even the airport trains slow down.",
    },
    {
      numero: 3,
      titolo: 'Kiroro and Otaru',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "First day on skis without changing hotel. The Ski Bus or the Powder Express take you from Sapporo to Kiroro, with packages that include lift pass and rental: you avoid hunting for rental on site and queuing at the ticket office. Kiroro gets a lot of snow and has slopes on two mountains, with stretches among the trees. In the evening, if your legs allow, Otaru with its canal and lit-up stone warehouses, and the local train back to Sapporo.",
      tratte: [
        { da: 'Sapporo', a: 'Kiroro', km: 57, minuti: 75, mezzo: 'Kiroro Ski Bus or Powder Express' },
        { da: 'Kiroro', a: 'Otaru', km: 28, minuti: 40, mezzo: 'Taxi (to be booked) or resort bus' },
        { da: 'Otaru', a: 'Sapporo', km: 34, minuti: 35, mezzo: 'JR train, Hakodate line' },
      ],
      luoghi: [
        {
          nome: 'Kiroro Resort',
          indirizzo: '128-1 Aza-Tokiwa, Akaigawa-mura, Yoichi-gun',
          orari: 'Ski Bus from Sapporo from 10 Dec 2026 to 11 Apr 2027; Powder Express from 19 Dec to 28 Feb, with gondola access at 8:45, before the 9:00 opening',
          web: 'kiroro.co.jp',
          gps: [43.0786, 140.9871],
          nota: 'Packages with a 6-hour lift pass, rental or clothing. Bus fares and times are on the detail pages, not read. There is no car rental at the resort.',
          fonti: ['kiroro-accesso'],
        },
        {
          nome: 'Otaru Canal',
          gps: [43.20202, 141.0006],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Sapporo.',
      costiNoti: ['Taxi Otaru-Kiroro: from 12,000 yen each way, about 40 minutes (Otaru Tsubame Taxi)'],
      nota: "At Kiroro there are no taxis waiting: book the return in advance. If you are tired, leave Otaru for the journey on day 4, changing trains there.",
    },
    {
      numero: 4,
      titolo: 'Transfer to Niseko',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "From Sapporo to Niseko by bus, which drops you right in the villages, or by train to Kutchan changing at Otaru: from Otaru the line is single-track and local trains are infrequent, and from Kutchan you need a taxi or bus. You arrive for lunch: check-in, pick-up of the rental gear and first runs on the groomed slopes below the village of Grand Hirafu, to get the measure of the snow. In the evening night skiing under the floodlights.",
      tratte: [
        { da: 'Sapporo', a: 'Niseko (Grand Hirafu)', km: 100, minuti: 150, mezzo: 'Bus, or JR train via Otaru to Kutchan and taxi' },
      ],
      luoghi: [
        {
          nome: 'Grand Hirafu',
          gps: [42.8619, 140.69854],
          orari: 'Season 2026-27 from 28 Nov to 5 May. Night skiing from 12 Dec to 22 Mar',
          web: 'niseko.ne.jp',
          fonti: ['niseko-lift', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko, five nights. Grand Hirafu has more accommodation and restaurants, Hanazono and Niseko Village are quieter. In the holiday weeks many places require a minimum number of nights.',
      nota: 'If you booked your rental online, pick it up on arrival: better early, on Saturday afternoons the village shops are full.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Niseko United: the four resorts',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "One day between Hanazono and Grand Hirafu, one day between Niseko Village and Annupuri. Hanazono, the easternmost side, has the gentlest slopes lower down and birch woods at the sides. Grand Hirafu is the biggest. Niseko Village is compact, Annupuri has long, wide slopes and fewer queues. With the All Mountain pass you move from one to the other up high, when the upper lifts are open, or with the shuttles between the bases. If it snowed overnight, be at the first chairlift: the best powder gets tracked in the first two hours. On a clear day, from the top you can see Mount Yotei.",
      tratte: [],
      senzaStrada: 'Lifts and shuttles between the four bases, timetables on the Niseko United website.',
      luoghi: [
        {
          nome: 'Niseko United, All Mountain Pass 2026-27 (adults)',
          orari: 'Annupuri and Grand Hirafu until 5 May 2027, Hanazono until 11 Apr, Niseko Village until 4 Apr',
          biglietto: '1 day: 8,800 yen at the start of the season (28 Nov-11 Dec) and in spring (23 Mar-4 Apr); 12,600 in regular season (12-23 Dec and 1-22 Mar); 13,500 in high season (24 Dec 2026-28 Feb 2027). 7 days in high season 91,500',
          web: 'niseko.ne.jp',
          nota: 'Teenagers 13-15 11,500 and children 4-12 8,100 a day in high season. The early-season pass is not sold online. Opening hours and openings may change.',
          fonti: ['niseko-lift'],
        },
        {
          nome: 'Niseko Hanazono',
          gps: [42.8999, 140.6906],
          fonti: ['osm'],
        },
        {
          nome: 'Niseko Village',
          gps: [42.84744, 140.67552],
          fonti: ['osm'],
        },
        {
          nome: 'Niseko Annupuri',
          gps: [42.875, 140.65884],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko.',
      costiNoti: ['All Mountain lift pass 1 day: 13,500 yen in high season'],
      nota: "In strong wind the highest lifts stop, sometimes for the whole day: the morning report on the Niseko United website says what is open. In peak weeks restaurants are booked days ahead.",
    },
    {
      numero: 7,
      titolo: 'Niseko: off-piste with a guide',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "In Niseko off-piste skiing is only allowed through the open gates, according to the Niseko Rules. If you do not know the mountain, go with a certified guide, with transceiver, shovel and probe: the guide chooses the gate based on the day's avalanche report. Guides are booked in advance and usually rent avalanche gear to those who do not have it. It is also the natural rest day: if your legs are tired, take a snowshoe walk in the lower woods or a long onsen.",
      tratte: [],
      senzaStrada: 'You start from the gates up high indicated by the guide or the patrol.',
      luoghi: [
        {
          nome: 'Niseko Rules',
          nota: "Enter only through the gates. Never go under the ropes. When the gates are closed, off-piste skiing is forbidden. Never enter the closed areas. Off-piste, helmet and transceiver are compulsory, shovel and probe strongly recommended. Primary school children only with an adult. Anyone breaking the rules may have their lift pass withdrawn and renewal refused.",
          telefono: '+81 136-44-2121 (Niseko Town, commerce and tourism office)',
          web: 'niseko.ne.jp/en/niseko/niseko-rules',
          fonti: ['niseko-rules'],
        },
        {
          nome: 'Niseko avalanche report',
          web: 'niseko.nadare.info',
          orari: 'Every morning in season, with observations from 6:00',
          nota: "Published by the Niseko Avalanche Institute in Japanese and English. It advises staying away from gullies and valley floors, cornices and cracks, never going out alone and without a transceiver, and following the patrol's instructions. Closed areas mentioned: Harunotaki, Yunosawa, Anbetsu valley, Mizunosawa.",
          fonti: ['niseko-nadare'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko.',
      costiNoti: ['Off-piste rescue: at least 100,000 yen, paid by the person rescued'],
      nota: "Your insurance must cover skiing, off-piste within the gates and mountain rescue: check the clause before you leave. In case of an accident: 119, and alert the patrol.",
    },
    {
      numero: 8,
      titolo: 'Rusutsu',
      racconto:
        "A day at Rusutsu: three mountains, many routes among the trees and often fewer people than in Niseko even in peak weeks. It is a single resort with lifts linking the mountains and the hotels at the base; lunch is at the resort restaurants. Many slopes are wide with sparse woods at the sides, skiable even by those who are not experts in deep snow. Take the first morning service from Niseko and come back in the evening.",
      tratte: [
        { da: 'Niseko (Grand Hirafu)', a: 'Rusutsu', km: 42, minuti: 50, mezzo: 'Niseko-Rusutsu bus, shuttle or taxi' },
        { da: 'Rusutsu', a: 'Niseko (Grand Hirafu)', km: 42, minuti: 50, mezzo: 'Bus, shuttle or taxi' },
      ],
      luoghi: [
        {
          nome: 'Rusutsu Resort, lift passes 2026-27 (adults 19-64)',
          orari: 'Season from 28 Nov 2026 to 31 Mar 2027. Night skiing from mid-December to 30 Mar, 16:00-20:00 (last lift 19:45). Main ticket office 8:15-16:45',
          biglietto: '1 day in regular season (19 Dec 2026-14 Mar 2027): 16,700 yen at the ticket office, 13,200 online. 7,900 from 28 Nov to 11 Dec and 10,500 from 12 to 18 Dec, ticket office only; 10,500 in spring (15-31 Mar)',
          web: 'rusutsu.com',
          gps: [42.7487, 140.896],
          nota: "Online purchase goes through the Rusutsu app. The lifts open on 28 Nov; the 1 Dec date on the website is the winter opening of the Westin, the resort hotel.",
          fonti: ['rusutsu-lift'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko. If you prefer, you can stay at Rusutsu, but almost only in the resort and at resort prices.',
      costiNoti: ['Rusutsu lift pass 1 day: 13,200 yen online, 16,700 at the ticket office (regular season)'],
      nota: "Timetables and bookings for the Niseko-Rusutsu bus are on a separate page of the Rusutsu website: check them the day before.",
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Furano',
      paginaSito: '/destinazioni/giappone/furano',
      racconto:
        "Day 9 goes almost entirely on the transfer: bus or train to Sapporo, limited express to Takikawa and local train on the Nemuro line, which runs only a few times a day. Luggage is sent ahead with takkyubin. Furano is a real small town, with the slopes a few minutes from the centre; in the evening Furano curry or an izakaya. Day 10 is on the slopes: the dry cold of the centre of the island often gives the lightest snow of the trip, and queues are short. Experts can go with a guide to Asahidake, the highest volcano in Hokkaido, where the ropeway takes you up for ungroomed off-piste runs.",
      tratte: [
        { da: 'Niseko', a: 'Sapporo', km: 100, minuti: 150, mezzo: 'Bus, or train via Kutchan and Otaru' },
        { da: 'Sapporo', a: 'Takikawa', km: 84, minuti: 55, mezzo: 'JR limited express' },
        { da: 'Takikawa', a: 'Furano', km: 55, minuti: 75, mezzo: 'JR local train, Nemuro line, few services' },
      ],
      luoghi: [
        {
          nome: 'Furano Ski Resort',
          telefono: '+81 167-22-1111',
          web: 'princehotels.com/en/ski/furano',
          gps: [43.34231, 142.3835],
          nota: "Two zones linked by the ropeway that goes up from the base near the town. The 2026-27 prices could not be read on the official website: unofficial guides give 7,500 yen at the start of the season and about 9,000 in full season for one day, with figures that do not agree.",
          fonti: ['osm'],
        },
        {
          nome: 'Asahidake Ropeway',
          orari: 'Closed for maintenance from 16 Nov to 10 Dec 2026; then first ride up at 9:00, last ride down at 15:40, every 20 minutes',
          web: 'asahidake.hokkaido.jp',
          nota: "It stops in strong wind or storms: the status is on the website. It is not a place to go alone: no marked runs, deep snow, weather that changes fast. Go with a guide and avalanche gear, by car or on an organised trip.",
          fonti: ['asahidake', 'asahidake-2026'],
        },
      ],
      mangiare: [],
      dormire: 'Furano, two nights.',
      nota: "In winter there is no seasonal direct train Sapporo-Furano. In heavy snowfall trains and buses slow down: do not fill the transfer day with anything else.",
    },
    {
      numero: 11,
      titolo: 'Going home',
      racconto:
        "From Furano, Asahikawa airport is the closest, with a direct bus and flights to Tokyo. New Chitose has more flights and more times, but from Furano it takes half a day of trains via Takikawa and Sapporo. Rental gear is returned the evening before.",
      tratte: [
        { da: 'Furano', a: 'Asahikawa Airport', km: 46, minuti: 60, mezzo: 'Bus' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay in Hokkaido.',
      nota: "With a long-haul flight on the same day, a snowfall can cancel the domestic flight: if you can, spend the last night in Tokyo or Osaka. Skis and snowboards travel as special baggage: rules and booking with the airline.",
    },
  ],
  mappa: {
    percorso: ['New Chitose', 'Sapporo', 'Kiroro', 'Otaru', 'Sapporo', 'Niseko', 'Rusutsu', 'Niseko', 'Sapporo', 'Furano'],
    ritorno: ['Furano', 'Asahikawa'],
    legenda: "Solid line: from the airport to Sapporo, the day at Kiroro, Niseko with Rusutsu, Furano. Dashed: the bus to Asahikawa airport. Coastlines not drawn.",
    notaTempi:
      "Road kilometres: OSRM on OpenStreetMap. Times: those of the operators where published (Rapid Airport, Otaru-Kiroro taxi, Bigruns), otherwise winter estimates longer than the road calculation. Trains: line distance, rounded. In heavy snow everything takes longer.",
    notaTempiFonti: ['osrm', 'wiki-cts', 'kiroro-accesso', 'wiki-hakodate', 'wiki-nemuro'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Niseko United All Mountain lift pass',
    titolo: 'Lift passes: day passes or multi-day?',
    occhiello: 'The first decision',
    calcoloTitolo: 'Four days in Niseko in high season (yen, adult)',
    regola:
      "In Niseko the All Mountain Pass covers the four resorts on Mount Annupuri (Grand Hirafu, Hanazono, Niseko Village, Annupuri). The price changes with the period: 8,800 yen a day at the start of the season and in spring, 12,600 in regular season, 13,500 in high season from 24 Dec to 28 Feb. The multi-day pass costs a little less than the day passes. Rusutsu and Kiroro have their own lift passes: at Rusutsu buying online pays off, at Kiroro the bus packages include lift pass and rental.",
    scenari: [
      { situazione: 'Four full days in Niseko, as on this trip', scelta: '4-day multi-day pass: you save little, but you do not queue every morning' },
      { situazione: 'You spend day 7 with a guide or on snowshoes', scelta: 'Buy 3 days and decide on the fourth when the time comes' },
      { situazione: 'You travel from 12 to 23 Dec or in March', scelta: 'Regular season: 12,600 a day, 48,900 for 4 days' },
      { situazione: 'Day at Rusutsu', scelta: 'Buy online with the app: 13,200 instead of 16,700 at the ticket office' },
    ],
    calcolo: [
      { voce: '4 All Mountain day passes', senzaPass: 54000, conPass: 0 },
      { voce: 'All Mountain 4 days', senzaPass: 0, conPass: 52500 },
      { voce: 'Rusutsu 1 day (ticket office / online)', senzaPass: 16700, conPass: 13200 },
    ],
    esito:
      "The Niseko multi-day pass saves 1,500 yen over four days; at Rusutsu buying online saves 3,500 in a single day. The biggest expense remains accommodation in the holiday weeks.",
    fonti: ['niseko-lift', 'rusutsu-lift', 'kiroro-accesso'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Season and bookings',
      righe: [
        { voce: 'Season 2026-27', valore: "Niseko United opens on 28 Nov 2026; Grand Hirafu and Annupuri stay open until 5 May, Hanazono until 11 Apr, Niseko Village until 4 Apr. Rusutsu from 28 Nov to 31 Mar. The most reliable powder is between the second half of December and February.", fonti: ['niseko-lift', 'rusutsu-lift'] },
        { voce: 'Yuki Matsuri', valore: 'From 4 to 11 Feb 2027: Sapporo hotels full and more expensive.', fonti: ['yuki-matsuri'] },
        { voce: 'Accommodation', valore: "In Niseko for Christmas, New Year and Chinese New Year you book many months ahead, often with a minimum number of nights. It is the item that sells out first." },
        { voce: 'Bus from the airport', valore: "Bigruns New Chitose-Rusutsu: from 28 Nov 2026 to 30 Mar 2027, about 120 minutes, 5,000 yen each way online (booking by midnight seven days before) or 5,500 otherwise; children from 4 pay for their seat. For Niseko there is the Hokkaido Resort Liner: 2026-27 prices from the airport not yet published in December 2026.", fonti: ['rusutsu-bus'] },
        { voce: 'Cancelling the Bigruns', valore: '40% the day before, 100% if you do not show up.', fonti: ['rusutsu-bus'] },
      ],
    },
    {
      titolo: 'On the mountain: rental, off-piste, rescue',
      righe: [
        { voce: 'Rental', valore: "Book online before you leave, with the right size. At Kiroro the bus packages from Sapporo include lift pass and rental.", fonti: ['kiroro-accesso'] },
        { voce: 'Off-piste in Niseko', valore: 'Only through the open gates, never under the ropes, never in the closed areas. Helmet and transceiver compulsory, shovel and probe strongly recommended. Anyone breaking the rules loses their lift pass.', fonti: ['niseko-rules'] },
        { voce: 'Avalanche report', valore: 'niseko.nadare.info, every morning in season, in Japanese and English. Read it before going up.', fonti: ['niseko-nadare', 'niseko-rules'] },
        { voce: 'Rescue', valore: 'Off-piste it costs at least 100,000 yen, paid by the person rescued. Emergency: 119; on the slopes also alert the patrol.', fonti: ['niseko-rules', 'vs'] },
        { voce: 'Insurance', valore: "It must cover medical expenses, repatriation, skiing and snowboarding, off-piste within the gates, and search and rescue. Healthcare in Japan has to be paid for and is very expensive.", fonti: ['vs', 'niseko-rules'] },
        { voce: 'Cold', valore: "In January up high it is often well below zero and many chairlifts are open: goggles, helmet liner, warm gloves and an extra layer." },
      ],
    },
    {
      titolo: 'Hakuba, the comparison',
      righe: [
        { voce: 'What it is', valore: 'Hakuba Valley, in Nagano prefecture: ten resorts with a single lift pass. Higher and steeper mountains than Hokkaido, alpine views, plenty of snow but on average less dry.', fonti: ['hakuba-pass'] },
        { voce: 'Lift pass', valore: '1 day 11,100 yen, 7 days 74,500 (to be used within 12 days).', fonti: ['hakuba-pass'] },
        { voce: 'Getting there', valore: 'From Tokyo at least 2 hours 50 with the Hokuriku Shinkansen and express bus; from Kanazawa at least 2 hours 40; from Osaka at least 4 hours 50 by train. No domestic flight.', fonti: ['hakuba-accesso'] },
        { voce: 'In short', valore: 'Hokkaido for those looking for powder snow who accept a domestic flight. Hakuba for those who want high mountains and a trip that combines skiing and cities.' },
      ],
    },
    {
      titolo: 'Onsen and tattoos',
      righe: [
        { voce: 'How it works', valore: "Wash carefully at the stools before getting into the shared bath. Naked, no swimsuit. The small towel does not go in the water. Long hair tied up." },
        { voce: 'Tattoos', valore: "More and more places accept them, but many still ban them. Some accept small tattoos covered with a plaster. Ask first, or choose a private bath (kashikiri).", fonti: ['jnto-tatuaggi'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      // Same selection as the Italian file: the Japan numbers without the two Tokyo-only lines
      // («Tokyo Police, English line» and «Tokyo medical information»).
      ...gp.emergenze.numeri.filter((n) => !n.voce.includes('Tokyo')),
      { voce: 'Sapporo Citizen Contact Center, also in English (8:00-21:00)', valore: '011-222-4894', fonti: ['sapporo-emergenze'] },
      { voce: 'Sapporo 24-hour medical advice line, with interpreters', valore: '#7119 · 011-272-7119', fonti: ['sapporo-emergenze'] },
    ],
    // The Italian file keeps the entries starting with «Ambasciata»: the Embassy of Italy in Tokyo
    // and its emergency number (not the Osaka consulate or the Hiroshima correspondent).
    ambasciata: gp.emergenze.ambasciata.filter((a) => a.nome.includes('Embassy')),
    ospedali: [
      {
        nome: 'Sapporo Higashi Tokushukai Hospital',
        cosa: 'Sapporo. English and other languages; nights and public holidays for foreigners. Phone before going',
        indirizzo: '3-1 Kita 33 Higashi 14, Higashi-ku, Sapporo',
        telefono: '+81 11-722-1110',
        stato: 'ufficiale',
        fonti: ['fcdo-ospedali', 'sapporo-emergenze'],
      },
      {
        nome: 'Sapporo City General Hospital',
        cosa: 'Sapporo, public hospital. Volunteer interpreters at limited times: phone first',
        indirizzo: '1-1 Kita 11 Nishi 13, Chuo-ku, Sapporo',
        telefono: '+81 11-726-2211',
        stato: 'ufficiale',
        avviso: 'Details from search results and from the City page: confirm them.',
        fonti: ['sapporo-ospedale'],
      },
      {
        nome: 'Kutchan Kosei General Hospital',
        cosa: 'Reference hospital for Niseko. Outside hours phone first. Outpatient clinics closed on Saturdays, Sundays, public holidays and from 30 Dec to 3 Jan',
        indirizzo: 'Kita 4-jo Higashi 1-2, Kutchan-cho, Abuta-gun',
        telefono: '+81 136-22-1141',
        web: 'dou-kouseiren.com/byouin/kutchan/english',
        stato: 'ufficiale',
        fonti: ['kutchan-ospedale'],
      },
      {
        nome: 'Furano Kyokai Hospital',
        cosa: 'Furano, 5 minutes on foot from the station',
        indirizzo: '1-30 Sumiyoshi-cho, Furano',
        telefono: '+81 167-23-2181',
        stato: 'ufficiale',
        avviso: 'Unofficial source; it is not known whether there are English-speaking staff.',
        fonti: ['furano-ospedale'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies',
      voci: gp.contatti[0].voci.filter((v) => v.nome !== 'Japan Rail Pass'),
    },
    {
      gruppo: 'Ski resorts',
      voci: [
        { nome: 'Niseko United', cosa: 'Lift passes, open lifts, shuttles, Niseko Rules', web: 'niseko.ne.jp', stato: 'ufficiale', fonti: ['niseko-lift', 'niseko-rules'] },
        { nome: 'Niseko Town, commerce and tourism', cosa: 'Office named for the Niseko Rules', telefono: '+81 136-44-2121', stato: 'ufficiale', fonti: ['niseko-rules'] },
        { nome: 'Niseko Resort Tourist Association', cosa: 'Information, medical facilities with assistance for foreigners', telefono: '+81 136-44-2468', web: 'niseko-ta.jp', stato: 'ufficiale', fonti: ['niseko-ta'] },
        { nome: 'Rusutsu Resort', cosa: 'Online lift passes with the app, Bigruns and Niseko-Rusutsu buses', web: 'rusutsu.com', stato: 'ufficiale', fonti: ['rusutsu-lift', 'rusutsu-bus'] },
        { nome: 'Kiroro Resort', cosa: 'Ski Bus, Powder Express and packages from Sapporo', web: 'kiroro.co.jp', stato: 'ufficiale', fonti: ['kiroro-accesso'] },
        { nome: 'Furano Ski Resort', cosa: 'Lift passes and lifts', telefono: '+81 167-22-1111', web: 'princehotels.com/en/ski/furano', stato: 'ufficiale', avviso: 'Number read in search results.', fonti: ['osm'] },
        { nome: 'Mt. Resort Asahidake', cosa: 'Ropeway, service status', web: 'asahidake.hokkaido.jp', stato: 'ufficiale', fonti: ['asahidake'] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Otaru Tsubame Taxi', cosa: 'Taxi Otaru-Kiroro, book the return too', telefono: '+81 134-27-2111', stato: 'non-provato', fonti: ['kiroro-accesso'] },
        ...gp.contatti[1].voci.filter((v) => v.nome.startsWith('Yamato')),
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Japan and domestic flight to New Chitose', nota: '3,000 yen departure tax usually already included' },
      { voce: 'Rapid Airport New Chitose-Sapporo', nota: 'about 1,230 yen, to be rechecked' },
      { voce: 'Kiroro, bus package with lift pass', nota: 'prices on the Kiroro pages' },
      { voce: 'Niseko United lift pass 4 days, high season', costo: '52,500 yen', nota: 'about €300' },
      { voce: 'Rusutsu lift pass 1 day, online', costo: '13,200 yen', nota: '16,700 at the ticket office' },
      { voce: 'Furano lift pass 1 day', nota: '2026-27 price not confirmed' },
      { voce: 'Off-piste guide', nota: 'half day or full day, to be booked' },
      { voce: 'Gear rental (7 days)' },
      { voce: 'Bigruns bus New Chitose-Rusutsu (if you go there directly)', costo: '5,000 yen', nota: 'online, each way' },
      { voce: 'Transfers Sapporo-Niseko and Niseko-Sapporo-Furano' },
      { voce: 'Accommodation (10 nights)', nota: 'Niseko at holiday time among the most expensive in Japan' },
      { voce: 'Onsen and meals' },
      { voce: 'Insurance with skiing and rescue' },
    ],
    nota: "The figures are the official 2026-27 rates consulted in December 2026. The trip has no recorded costs: you fill in the empty rows.",
    cambio: 'ECB reference rate of 2 Dec 2026: €1 = 175.17 yen. For 10,000 yen count about €57.',
    cambioFonti: ['bce-dic'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport', 'Return ticket and domestic flight', 'Visit Japan Web QR codes', 'Insurance policy with skiing, off-piste and rescue', 'Bookings for bus, rental and guide', 'Physical credit card and a spare one', 'Yen in cash', 'This guide, printed'] },
    { gruppo: 'On the slopes', voci: ['Helmet (compulsory off-piste)', 'Ski goggles and sunglasses', 'Helmet liner and neck warmer', 'Warm gloves and a spare pair', 'Thermal layer, fleece, waterproof jacket', 'Transceiver, shovel and probe if you go off-piste (or rental with the guide)', 'Sun cream and lip balm'] },
    { gruppo: 'In town', voci: ['Shoes with soles that grip on ice, or snow cleats', 'Hat and gloves for Sapporo', 'Clean socks: in many places and lodgings you take your shoes off'] },
    { gruppo: 'Tech and health', voci: ['Adapter for type A sockets', 'Power bank: batteries drain in the cold', 'Personal medicines with prescription, up to a month\'s supply', 'No decongestants with pseudoephedrine', 'Small towel for the onsen', 'Plasters to cover tattoos'] },
  ],
  lingua: gp.lingua,
  frasario: [
    ...gp.frasario,
    {
      gruppo: 'Slopes and onsen',
      frasi: [
        { it: 'Lift pass', loc: 'rifuto-ken', scritto: 'リフト券' },
        { it: 'Rental', loc: 'rentaru', scritto: 'レンタル' },
        { it: 'Off-piste', loc: 'bakkukantorī', scritto: 'バックカントリー' },
        { it: 'Avalanche', loc: 'nadare', scritto: '雪崩' },
        { it: 'Patrol', loc: 'patorōru', scritto: 'パトロール' },
        { it: 'I have hurt myself', loc: 'kega o shimashita', scritto: '怪我をしました' },
        { it: 'Outdoor hot spring bath', loc: 'rotenburo', scritto: '露天風呂' },
        { it: 'Private hot spring bath', loc: 'kashikiri-buro', scritto: '貸切風呂' },
        { it: 'Are tattoos a problem?', loc: 'tatū wa daijōbu desu ka?', scritto: 'タトゥーは大丈夫ですか' },
      ],
    },
  ],
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/hokkaido-sci-giappone' },
    { titolo: 'Japan, the country page', path: '/destinazioni/giappone' },
    { titolo: 'Sapporo', path: '/destinazioni/giappone/sapporo' },
    { titolo: 'Niseko, Rusutsu and Kiroro', path: '/destinazioni/giappone/niseko' },
    { titolo: 'Furano', path: '/destinazioni/giappone/furano' },
    { titolo: 'Hakuba, the comparison', path: '/destinazioni/giappone/hakuba' },
  ],
  nonVerificato: [
    '2026-27 lift pass prices for Kiroro and Furano and the bus package for Kiroro: official pages not readable or not published',
    "2026-27 prices of the Hokkaido Resort Liner from New Chitose to Niseko and of the Niseko-Rusutsu bus",
    "Rapid Airport fare (about 1,230 yen) and reserved seat; train and bus times Sapporo-Niseko, Niseko-Sapporo, Takikawa-Furano and Furano-Asahikawa: the table shows estimates",
    "Winter price of the Asahidake Ropeway and maintenance dates (only from an unofficial source)",
    "Coordinates of Kiroro, Rusutsu and Asahikawa airport: approximate, the geocoder did not respond",
    'Costs of accommodation, rental, off-piste guides and snowshoes',
    'Address and phone number of Sapporo City General Hospital and Furano Kyokai Hospital to be confirmed on the hospitals\' websites',
    'Opening hours of the individual Yuki Matsuri 2027 sites',
  ],
  consultate:
    'Consulted on 2 and 3 Dec 2026; the country sections taken from the Japan guide on 31 Oct 2026. Prices and opening hours change every season: always check the official source before paying.',
}

const usate = JSON.stringify(base)

export const guidaHokkaidoSciGiappone: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
