import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/svizzera-alpi-van.ts.
 *
 * PDF guide «Switzerland by campervan: the Bernese Oberland from Interlaken to
 * the Matterhorn». The story comes from src/content/viaggi/52-svizzera-alpi-van.md
 * and viaggi-dati/svizzera-alpi-van.ts. The trip is modular: the seven «day»
 * cards are the seven zones of the article, in the same order as `giorni` in
 * viaggi-dati (the page pairs photo N with zone N). Rick made the trip
 * (confirmed by the author): the first person is used only for the memories the
 * markdown tells (the lakes, the Jungfrau, the passes and Zermatt); the rest is
 * impersonal.
 *
 * Vignette, customs, passes, lift prices and numbers checked on the web on
 * 2 Dec 2026 (FOCBS, Viaggiare Sicuri, Swiss Travel System, operators), with the
 * sources at the end. Driving distances and times: OSRM on OpenStreetMap,
 * free-flowing traffic. Coordinates: OpenStreetMap, taken from the site's
 * destination pages.
 */

export const guidaSvizzeraAlpiVan: Guida = {
  slug: 'svizzera-alpi-van',
  tripSlug: 'svizzera-alpi-van',
  paese: 'Switzerland',
  titolo: 'Switzerland by campervan',
  sottotitolo: 'The Bernese Oberland and the Valais, from Interlaken to the Matterhorn, in seven zones, to combine into a long weekend or a week. Vignette, customs, where to sleep legally, passes and 2026 prices.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Our campervan trip took in Interlaken and its two lakes, Lauterbrunnen, Grindelwald and the Jungfrau, then the Grimsel and Furka passes down to Zermatt, at the foot of the Matterhorn. It is not an itinerary with fixed days: in this guide each numbered card is a zone, not a calendar day.',
    'Switzerland is one of the most expensive countries in Europe and its rules for campervans are stricter than its neighbours\': an annual vignette, wild camping banned almost everywhere, real customs at the border, shops closed on Sundays. That is why the practical rules come before the zones, in the «Before you go» section.',
    'The two suggestions in the article still stand. Long weekend of 3-4 days: the lakes, Lauterbrunnen and Mürren, Grindelwald and First, and the Jungfraujoch if there is a fourth day. A week of 7 days: the same zones plus the Schilthorn, the pass road and Zermatt. The map follows the week.',
    'Prices, pass openings and parking rules change every season and from one municipality to the next: before you leave, check again on the official sites listed at the end.',
  ],
  cosaInPiu: [
    'Seven zone cards with driving kilometres and times, lifts with 2026 prices, coordinates and a QR code to the site page',
    'The CHF 40 vignette (sticker or e-vignette), what changes above 3.5 tonnes, the CHF 200 fine',
    'Customs: CHF 150 allowance entering Switzerland, €300 (€430 by air) on returning to Italy',
    'Swiss Travel Pass or Half Fare Card: the maths on this trip, with 2026 prices',
    'Grimsel and Furka closed from late October: the alternatives with the Lötschberg and Furka car-carrying trains',
    'Rescue you pay for, Rega, hospitals in Interlaken and Visp, consulates; Swiss German phrasebook',
  ],
  tappe: [
    { nome: 'Interlaken', gps: [46.68773, 7.86085], giorno: 'Z1', etichetta: 'sinistra' },
    { nome: 'Lauterbrunnen', gps: [46.58978, 7.90543], giorno: 'Z2', etichetta: 'sinistra' },
    { nome: 'Grindelwald · First', gps: [46.66033, 8.05301], giorno: 'Z3', etichetta: 'destra' },
    { nome: 'Jungfraujoch', gps: [46.5475, 7.985], giorno: 'Z4', etichetta: 'sotto' },
    { nome: 'Mürren · Schilthorn', gps: [46.5594, 7.8922], giorno: 'Z5', etichetta: 'sinistra' },
    { nome: 'Grimsel Pass', gps: [46.5615, 8.3377], giorno: 'Z6', etichetta: 'sopra' },
    { nome: 'Furka Pass', gps: [46.5727, 8.4152], giorno: 'Z6', etichetta: 'destra' },
    { nome: 'Täsch', gps: [46.0705, 7.7786], giorno: 'Z7', etichetta: 'destra' },
    { nome: 'Zermatt', gps: [46.02457, 7.74813], giorno: 'Z7', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Interlaken and Lakes Thun and Brienz',
      paginaSito: '/destinazioni/svizzera/interlaken',
      racconto:
        'Interlaken lies between the lakes, on a strip of land between Lake Thun and Lake Brienz, both a milky turquoise from glacial sediment. It is the hub of the region, with a station, supermarkets and rental shops, and the most practical base for a campervan, with several campsites a few kilometres away. It has no great monuments: it is the starting point for the valleys. A trip on the lake boats, some still steam-powered, shows the Bernese Alps from below for a fraction of the price of a cable car.',
      tratte: [{ da: 'Como', a: 'Interlaken', km: 216, minuti: 184, nelMioViaggio: 'depends on the crossing: St Gotthard or Simplon' }],
      luoghi: [
        { nome: 'Höheweg and Höhematte', gps: [46.68773, 7.86085], nota: 'The meadow in the centre, a 10-minute walk from Interlaken Ost.', fonti: ['osm'] },
        { nome: 'Boats on Lakes Thun and Brienz (BLS)', web: 'bls.ch', biglietto: 'About CHF 20-30 per leg; included in the Swiss Travel Pass', gps: [46.70559, 7.69144], fonti: ['dest-interlaken'] },
        { nome: 'Iseltwald', gps: [46.71046, 7.96346], biglietto: 'Paid jetty, CHF 5', fonti: ['dest-interlaken', 'osm'] },
        { nome: 'Schynige Platte', web: 'jungfrau.ch', biglietto: 'CHF 68 return', orari: 'From mid-June to late October', gps: [46.65226, 7.91117], nota: 'Cog railway from Wilderswil.', fonti: ['dest-interlaken'] },
      ],
      mangiare: [],
      dormire: 'Campsites on both lakes, for example TCS Camping Interlaken or TCS Bönigen on Lake Brienz (the names from the trip were not noted). Book in July and August.',
      nota: 'Do the big shop on Saturday: on Sunday the village Coop and Migros stores are closed. Shops in the large stations, Interlaken included, stay open.',
      costiNoti: ['Campervan pitch for two: about CHF 45-65 a night (2026 price lists, dearer in July-August); TCS Stop & Go offers in low season from about CHF 25'],
    },
    {
      numero: 2,
      titolo: 'Lauterbrunnen and the valley of waterfalls',
      paginaSito: '/destinazioni/svizzera/lauterbrunnen',
      racconto:
        'A glacial gorge with sheer walls and seventy-two recorded waterfalls in twelve kilometres. The Staubbach falls about 300 metres almost in the centre of the village. From here you go up to Mürren, Wengen and Gimmelwald, car-free villages. Inside the mountain the Trümmelbachfälle are ten glacial waterfalls you see from tunnels and lifts cut into the rock: the meltwater of the Jungfrau massif runs through them.',
      tratte: [
        { da: 'Interlaken Ost', a: 'Lauterbrunnen', km: 13, minuti: 15, nelMioViaggio: 'about 20 minutes' },
        { da: 'Lauterbrunnen', a: 'Stechelberg (Trümmelbach along the road)', km: 6, minuti: 10 },
      ],
      luoghi: [
        { nome: 'Staubbach Falls', gps: [46.58978, 7.90543], biglietto: 'Free', fonti: ['osm'] },
        { nome: 'Trümmelbachfälle', web: 'truemmelbachfaelle.ch', biglietto: 'Adults CHF 18, ages 6-15 CHF 8; 10% off with the Lauterbrunnen Guest Card', orari: 'From early April to early November; July-August 8:30-18:00, other months 9:00-17:00', gps: [46.57001, 7.91321], fonti: ['truemmelbach', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Equipped campsites on the valley floor (for example Camping Jungfrau in Lauterbrunnen). No overnight stays outside authorised areas.',
      nota: 'The municipality of Lauterbrunnen bans camping outside authorised areas and since 2019 has fined it CHF 200. Many car parks in the valley are daytime only.',
    },
    {
      numero: 3,
      titolo: 'Grindelwald and First',
      paginaSito: '/destinazioni/svizzera/grindelwald',
      racconto:
        'At the foot of the Eiger north face, Grindelwald is the postcard village of the region and the starting point of the gondola to First. Up there the Cliff Walk, a metal walkway hanging off the rock, gives one of the most photographed views of the Bernese Alps with no effort. The trail to the Bachalpsee also starts here: when the air is still, the lake reflects the Eiger, Mönch and Jungfrau.',
      tratte: [{ da: 'Interlaken Ost', a: 'Grindelwald Terminal', km: 20, minuti: 23, nelMioViaggio: 'about 20 minutes' }],
      luoghi: [
        { nome: 'First gondola and Cliff Walk', web: 'jungfrau.ch', biglietto: 'CHF 72-76 return according to the article (2026 price not confirmed); Cliff Walk included', gps: [46.66033, 8.05301], nota: 'The First Flyer and other activities are paid separately: 2026 Adventure Package from CHF 58.', fonti: ['first-adventure'] },
        { nome: 'Bachalpsee', gps: [46.66958, 8.02095], nota: 'From First, 2-3 hours there and back; trail open from June to October.', fonti: ['dest-grindelwald'] },
        { nome: 'Grindelwald Terminal', gps: [46.624, 8.0209], nota: 'Covered car park and departure of the Eiger Express to the Jungfraujoch.', fonti: ['dest-grindelwald'] },
      ],
      mangiare: [],
      dormire: 'Campsites in Grindelwald, or back to the Interlaken base.',
    },
    {
      numero: 4,
      titolo: 'Jungfraujoch, the Top of Europe',
      paginaSito: '/destinazioni/svizzera/jungfraujoch',
      racconto:
        'The highest railway station in Europe, at 3,454 metres, on a cog railway dug almost entirely inside the Eiger and the Mönch between 1896 and 1912. At the top: the Aletsch Glacier, an ice palace and, with a clear sky, a very long view. It is the most expensive ticket of the trip: treat it as the main day and take an early departure, before the afternoon clouds cover the peaks.',
      tratte: [{ da: 'Interlaken Ost', a: 'Jungfraujoch (via Eiger Express)', km: 36, minuti: 90, mezzo: 'BOB train, Eiger Express and Jungfraubahn', nelMioViaggio: 'about 2h20 with changes (via Kleine Scheidegg)' }],
      luoghi: [
        {
          nome: 'Jungfraujoch',
          web: 'jungfrau.ch',
          biglietto: 'Return from Interlaken Ost: over CHF 260 in summer 2026 plus CHF 10 for a reserved seat; about half with the Half Fare Card',
          orari: 'All year, with different timetables in summer and winter',
          gps: [46.5475, 7.985],
          nota: 'From 1 May to 31 October the reserved seat (CHF 10) is compulsory between Eigergletscher and Jungfraujoch. Discounted Good Morning Ticket on the first morning trains, from 1 May to 31 October. Leave the campervan at Grindelwald Terminal.',
          fonti: ['jungfrau', 'jungfrau-prezzi'],
        },
      ],
      mangiare: [],
      dormire: 'Interlaken or Grindelwald base.',
      nota: 'It is cold up there even in August: jacket, gloves, sunglasses. If altitude bothers you, take it slowly.',
      costiNoti: ['Reserved seat CHF 10 (1 May-31 Oct)', 'Jungfraujoch Connecting Ticket for pass holders: CHF 63'],
    },
    {
      numero: 5,
      titolo: 'Mürren and the Schilthorn',
      paginaSito: '/destinazioni/svizzera/muerren-schilthorn',
      racconto:
        'Mürren is one of the car-free villages above Lauterbrunnen, with an open view of the Eiger, Mönch and Jungfrau. Above the village the cable car climbs to the Schilthorn, where the Piz Gloria revolving restaurant, known from the James Bond film «On Her Majesty\'s Secret Service», turns through 360 degrees. From Mürren the via ferrata to Gimmelwald runs about 2.2 km downhill along the cliff face, with a 90-metre suspension bridge above the Mürrenbach waterfall.',
      tratte: [
        { da: 'Lauterbrunnen', a: 'Stechelberg (Schilthornbahn)', km: 6, minuti: 10 },
        { da: 'Stechelberg', a: 'Schilthorn', km: 7, minuti: 32, mezzo: 'cable car via Gimmelwald, Mürren and Birg' },
      ],
      luoghi: [
        { nome: 'Schilthorn and Piz Gloria', web: 'schilthorn.ch', biglietto: 'Return CHF 115 from Stechelberg, CHF 91.40 from Mürren; half price with the Half Fare Card (fares valid until 12 Dec 2026)', gps: [46.5572, 7.8353], fonti: ['schilthorn'] },
        { nome: 'Mürren', gps: [46.5594, 7.8922], biglietto: 'Stechelberg-Mürren cable car CHF 23.60 return', nota: 'The direct section is closed for its annual overhaul from 30 Nov to 11 Dec 2026: you go via Gimmelwald, with a departure every 15 minutes.', fonti: ['schilthorn'] },
        { nome: 'Stechelberg', gps: [46.5555, 7.9014], nota: 'Cable car car park for the campervan.', fonti: ['osm'] },
        { nome: 'Mürren-Gimmelwald via ferrata', nota: 'From June to late October, 2-3 hours, grade K3-K4, certified kit compulsory. The first time, go with a guide.', fonti: ['dest-muerren'] },
      ],
      mangiare: [],
      dormire: 'Campsites in Lauterbrunnen or Stechelberg.',
    },
    {
      numero: 6,
      titolo: 'Grimsel Pass and Furka Pass',
      paginaSito: '/destinazioni/svizzera/grimsel-furka',
      racconto:
        'The road from the Bernese Oberland to the Valais crosses the Grimsel Pass (2,164 m), among emerald-green reservoirs and polished granite, and leads below the Furka Pass (2,429 m), known for the chase in «Goldfinger» and overlooking the Rhône Glacier. It is the day of scenic driving, with few long stops: here the campervan is for crossing the Alps. For Zermatt the Furka is a detour: from Gletsch you drive up to the Belvédère and come back, then go down the Goms valley towards Brig and Visp.',
      tratte: [
        { da: 'Interlaken Ost', a: 'Grimsel Pass', km: 59, minuti: 61 },
        { da: 'Grimsel Pass', a: 'Furka Pass (outbound, via Gletsch)', km: 16, minuti: 17 },
        { da: 'Grimsel Pass', a: 'Täsch (via Gletsch, Brig, Visp)', km: 91, minuti: 99, nelMioViaggio: '2-3 hours with stops' },
      ],
      luoghi: [
        { nome: 'Grimsel Pass', gps: [46.5615, 8.3377], orari: 'Closed in winter. In 2026 it reopened on 29 May; in winter there is also a night closure from 18:00 to 8:00', nota: 'No toll.', fonti: ['passi-2026', 'osm'] },
        { nome: 'Furka Pass', gps: [46.5727, 8.4152], orari: 'Closed in winter; in 2026 it reopened on 29 May and closed on 28 October', nota: 'When it is closed, cars cross on the Realp-Oberwald car-carrying train (Furka Autoverlad).', fonti: ['passi-2026', 'osm'] },
        { nome: 'Rhône Glacier and Hotel Belvédère', gps: [46.5769, 8.388], nota: 'The hotel has been closed for years.', fonti: ['dest-grimsel'] },
        { nome: 'Gelmerbahn', web: 'grimselwelt.ch', biglietto: 'CHF 40 return', orari: 'June, September, October 9:00-16:00; July-August 8:36-16:48', gps: [46.6136, 8.3086], fonti: ['dest-grimsel'] },
      ],
      mangiare: [],
      dormire: 'Campsites in the Goms valley or in Täsch; check campervan stopovers beforehand on TCS or Park4Night.',
      nota: 'With the passes closed, from Interlaken you reach Täsch on the Lötschberg car-carrying train (Kandersteg-Goppenstein): Interlaken-Kandersteg 44 km, Goppenstein-Täsch 50 km.',
      costiNoti: ['Lötschberg car-carrying train, motorhomes up to 5 t: CHF 28 Mon-Thu, CHF 31 Fri-Sun', 'Furka Autoverlad, motorhomes up to 3.5 t: CHF 33 per crossing (source ADAC)'],
    },
    {
      numero: 7,
      titolo: 'Zermatt and the Matterhorn',
      paginaSito: '/destinazioni/svizzera/zermatt',
      racconto:
        'The southernmost point of the trip and the only one the campervan cannot reach: Zermatt is closed to private traffic, so you leave the vehicle in Täsch, five kilometres before, and go up on the shuttle train every twenty minutes. The Matterhorn, 4,478 metres, can be seen from the centre of the village and from many viewpoints, Gornergrat above all, with its open-air cog railway. Compared with the rest of the trip it adds a lot of driving, which is why it is only in the seven-day plan.',
      tratte: [
        { da: 'Täsch (Matterhorn Terminal)', a: 'Zermatt', km: 5, minuti: 12, mezzo: 'shuttle train, every 20 minutes' },
        { da: 'Täsch', a: 'Domodossola (return via the Simplon)', km: 101, minuti: 107 },
      ],
      luoghi: [
        { nome: 'Matterhorn Terminal Täsch', web: 'zermatt.swiss', gps: [46.0705, 7.7786], nota: 'About 2,100 covered spaces; ticket online or at the pay desk. 2026 rate not confirmed: the article gives from CHF 17 a day. Open-air alternative: Matterhorn-Inn car park, CHF 10 per 24 hours.', fonti: ['taesch'] },
        { nome: 'Gornergrat', web: 'gornergratbahn.ch', biglietto: 'Return CHF 132 from May to October 2026, CHF 102 from November to April; half price with the Half Fare Card or Swiss Travel Pass', gps: [45.98331, 7.78463], fonti: ['dest-zermatt'] },
        { nome: 'Zermatt village', gps: [46.02457, 7.74813], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campsite in Täsch, or head back into the Valais.',
      nota: 'Like Zermatt, Mürren and Wengen cannot be reached by car either.',
    },
  ],
  mappa: {
    percorso: ['Interlaken', 'Lauterbrunnen', 'Mürren', 'Jungfraujoch', 'Grindelwald', 'Grimsel Pass', 'Furka Pass', 'Täsch', 'Zermatt'],
    legenda: 'Solid line: the 7-day plan. The Jungfraujoch and Mürren are reached by train or cable car; Zermatt only by train from Täsch.',
    notaTempi: 'Driving times estimated without traffic (OSRM on OpenStreetMap). Trains and cable cars: operators\' times. In July and August the pass roads and the valley car parks add a lot of time.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  pass: {
    nome: 'Swiss Travel Pass · Half Fare Card',
    titolo: 'Swiss Travel Pass or Half Fare Card?',
    occhiello: '2026 adult prices, second class',
    regola:
      'If you travel by campervan you use few trains and buses: the Swiss Travel Pass (3 days CHF 254, 4 days 309, 8 days 439) is rarely worth it. The Swiss Half Fare Card (CHF 150, one month) instead halves cable cars and mountain railways, Schilthorn and Gornergrat included, and brings the Jungfraujoch down a lot. The Jungfraujoch Good Morning Ticket cannot be combined with discount cards.',
    scenari: [
      { situazione: '3-day weekend, no expensive lifts', scelta: 'No pass: single tickets' },
      { situazione: 'A week with the Jungfraujoch, Schilthorn and Gornergrat', scelta: 'Half Fare Card' },
      { situazione: 'No campervan, everything by train', scelta: 'Swiss Travel Pass, plus the Connecting Ticket for the Jungfraujoch (CHF 63)' },
    ],
    calcoloTitolo: 'The maths for the week, per person (CHF)',
    calcolo: [
      { voce: 'Jungfraujoch return from Interlaken Ost, with seat', senzaPass: 271, conPass: 141 },
      { voce: 'Schilthorn return from Stechelberg', senzaPass: 115, conPass: 58 },
      { voce: 'Gornergrat return (summer)', senzaPass: 132, conPass: 66 },
      { voce: 'Swiss Half Fare Card', senzaPass: 0, conPass: 150 },
    ],
    esito: 'With the three main lifts the Half Fare Card saves about CHF 100 each. With only one expensive lift it does not pay for itself.',
    fonti: ['stp-prezzi', 'schilthorn', 'jungfrau-prezzi', 'dest-zermatt'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and border',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: identity card valid for travel abroad, or passport. An expired Italian electronic ID card (CIE) extended on a separate sheet is not valid. No visa: Switzerland is in the Schengen area.', fonti: ['vs-che'] },
        { voce: 'Customs on entry', valore: 'Switzerland is not in the EU customs union. Value allowance of CHF 150 per person per day: above it, VAT is due on the whole value, and a single item over CHF 150 is always taxed. Food supplies count towards the total; meat, alcohol and tobacco also have quantity limits.', fonti: ['bazg-franchigia'] },
        { voce: 'Back into Italy', valore: 'EU allowance for purchases made in Switzerland: €300 per person by land, €430 by air, €150 under 15. Above the threshold you pay on the whole value.', fonti: ['adm'] },
        { voce: 'Cash', valore: 'Over €10,000 must be declared, on entry and on exit.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'The campervan in Switzerland',
      righe: [
        { voce: 'Vignette', valore: 'CHF 40, compulsory on motorways and expressways, valid for 14 months (the 2027 one from 1 Dec 2026 to 31 Jan 2028). Sticker at customs posts, post offices, petrol stations and, for those leaving from Italy, the ACI (Italian Automobile Club) office in Como; or an e-vignette linked to the number plate, only on via.admin.ch. Without one: CHF 200 fine plus the vignette.', fonti: ['vignetta', 'vs-che'] },
        { voce: 'Above 3.5 t', valore: 'Motorhomes over 3.5 tonnes do not use the vignette: they pay the flat-rate heavy vehicle charge (PSVA).', fonti: ['vs-che'] },
        { voce: 'Wild camping', valore: 'The rules are set by cantons and municipalities. Sleeping inside the campervan in a car park with no ban is often tolerated for one night, but a table and chairs outside are not. In Lauterbrunnen camping outside authorised areas is banned, CHF 200 fine.', fonti: ['tcs-wild', 'lauterbrunnen'] },
        { voce: 'Where to sleep', valore: 'Over 400 campsites and more than 200 motorhome stopovers; you find them on the TCS portal and on Park4Night. Choose the night\'s spot before you arrive.' },
        { voce: 'Highway code', valore: 'Alcohol limit 0.5 g/l (0.1 for new drivers). Lights on during the day too, and dipped headlights in tunnels. Warning triangle within reach, not in the boot. Unpaid fines can turn into detention on your next entry.', fonti: ['vs-che'] },
        { voce: 'Car-free', valore: 'Zermatt, Mürren and Wengen cannot be reached by car.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Opening hours and seasons',
      righe: [
        { voce: 'Sunday', valore: 'Shops closed by law, except those in large stations, airports and some motorway service areas. In villages they close around 18:30-19:00 and break for lunch.' },
        { voce: 'Passes', valore: 'Grimsel, Furka and Susten close between late October and early November and reopen between late May and June: in 2026 Grimsel and Furka reopened on 29 May, Furka and Susten closed on 28 October. Live status on the TCS website.', fonti: ['passi-2026'] },
        { voce: 'Lifts', valore: 'Precise seasons: Schynige Platte from mid-June to late October, Trümmelbach from April to early November, cable car overhauls in spring and autumn.', fonti: ['dest-interlaken', 'truemmelbach', 'schilthorn'] },
        { voce: 'Weather', valore: 'From June to September; July and August are the safest months for the passes. Frequent afternoon thunderstorms: go up high in the morning.' },
      ],
    },
    {
      titolo: 'Money, phone, power',
      righe: [
        { voce: 'Currency', valore: 'Swiss franc. On 2 Dec 2026 €1 was worth CHF 0.9223 (ECB). Cards and contactless almost everywhere; keep a few francs for stopovers and the pay machines of mountain car parks.', fonti: ['cambio', 'vs-che'] },
        { voce: 'Fuel', valore: 'Among the most expensive in Europe: if you come from Italy, fill up there before the border.' },
        { voce: 'Phone', valore: 'Switzerland is outside EU roaming: check your operator\'s option or buy an eSIM. Dialling code +41; to call Italy 0039.', fonti: ['vs-che'] },
        { voce: 'Power', valore: '230 V, type J sockets: the small Italian two-pin plug fits, the Schuko often does not. Bring an adapter, also for the campsite hook-up.' },
        { voce: 'Time zone', valore: 'Same time as Italy; summer time from the last Sunday of March to the last Sunday of October.', fonti: ['vs-che'] },
        { voce: 'Tipping', valore: 'Not compulsory: people round up or leave about 10%.' },
      ],
    },
    {
      titolo: 'Health and mountains',
      righe: [
        { voce: 'EHIC', valore: 'The European Health Insurance Card (TEAM in Italy) is valid, but with a deductible, an emergency-room charge and a daily hospital fee; ambulance or helicopter transport is covered at 50% only if life-saving. You often pay and then claim the refund from your local health authority (ASL, for Italian residents).', fonti: ['vs-che'] },
        { voce: 'Insurance', valore: 'Essential, with search and rescue: in Switzerland mountain rescue is run by private bodies (Rega, Air Zermatt, Air-Glaciers, Alpine Rescue) and can cost up to CHF 5,000 an hour.', fonti: ['vs-che'] },
        { voce: 'Rega', valore: 'Patron membership from CHF 40 a year: Rega may waive all or part of the cost of its missions in Switzerland, at its discretion and with no obligation.', fonti: ['rega'] },
        { voce: 'Ticks', valore: 'In woods up to about 1,000 metres.', fonti: ['vs-che'] },
        { voce: 'Weather and avalanches', valore: 'MeteoSwiss and, out of season, the White Risk bulletin.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Etiquette and alternatives',
      righe: [
        { voce: 'Greeting', valore: '«Grüezi» when entering shops and when passing people on trails.' },
        { voce: 'Quiet', valore: 'In campsites and villages, quiet in the evening and on Sundays is respected: no generators or music.' },
        { voce: 'Arriving by air', valore: 'From Zurich, train to Interlaken Ost in about 2 hours with a change in Bern (by car 132 km, 1h50). From Geneva about 3 hours by train.', fonti: ['osrm'] },
        { voce: 'Passes closed', valore: 'Kandersteg-Goppenstein car-carrying train (Lötschberg) all year; Furka Autoverlad Realp-Oberwald.', fonti: ['bls', 'furka'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'European emergency number', valore: '112', fonti: ['vs-che'] },
      { voce: 'Police', valore: '117', fonti: ['vs-che'] },
      { voce: 'Ambulance', valore: '144', fonti: ['vs-che'] },
      { voce: 'Fire brigade', valore: '118', fonti: ['vs-che'] },
      { voce: 'Breakdown service', valore: '140 (on motorways use the SOS phones)', fonti: ['vs-che'] },
      { voce: 'Rega, air rescue', valore: '1414 · from abroad +41 333 333 333', fonti: ['rega', 'vs-che'] },
      { voce: 'Air-Glaciers (Valais)', valore: '1415', fonti: ['vs-che'] },
      { voce: 'Road conditions, TCS', valore: '+41 22 417 24 24 (24 hours, Italian spoken too)', fonti: ['vs-che'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Bern, consular section', cosa: 'Passports, lost documents, assistance (canton of Bern, Interlaken included)', indirizzo: 'Willadingweg 23, 3006 Bern', telefono: '+41 31 390 10 10 · emergencies +41 79 670 79 31 · berna.consolare@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', avviso: 'Which office covers which canton is on the Embassy website.', fonti: ['vs-che'] },
      { nome: 'Consulate General of Italy in Geneva', cosa: 'French-speaking Switzerland; check on the website whether it covers the Valais (Zermatt)', indirizzo: 'Rue Charles Galland 14, 1206 Geneva', telefono: '+41 22 839 67 44 · emergencies +41 79 325 39 78 · consolato.ginevra@esteri.it', web: 'consginevra.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
      { nome: 'Embassy of Italy in Bern', cosa: 'Switchboard', indirizzo: 'Elfenstrasse 14, 3006 Bern', telefono: '+41 31 350 07 77 · ambasciata.berna@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
    ],
    ospedali: [
      { nome: 'Spital Interlaken (Spitäler fmi)', cosa: 'Interlaken and the Jungfrau valleys, A&E (emergency department)', indirizzo: 'Weissenaustrasse 27, 3800 Unterseen', telefono: '+41 33 826 26 26', stato: 'ufficiale', avviso: 'Number from health directories, not from the hospital website.', fonti: ['spital-interlaken'] },
      { nome: 'Spital Wallis, Spital Visp', cosa: 'Upper Valais: Zermatt, Täsch, Goms valley', indirizzo: 'Pflanzettastrasse 8, 3930 Visp', telefono: '+41 27 604 33 33', stato: 'ufficiale', avviso: 'Number from health directories; for emergencies 144.', fonti: ['spital-visp'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Road and campervan',
      voci: [
        { nome: 'FOCBS, electronic vignette', cosa: 'The only official site for the e-vignette: beware of sites that charge more', web: 'via.admin.ch', stato: 'ufficiale', fonti: ['vignetta'] },
        { nome: 'Touring Club Suisse (TCS)', cosa: 'Pass status, TCS campsites, road information', telefono: '+41 22 417 27 27', web: 'tcs.ch', stato: 'ufficiale', fonti: ['vs-che'] },
        { nome: 'BLS Autoverlad Lötschberg', cosa: 'Kandersteg-Goppenstein car-carrying train', web: 'bls.ch', stato: 'ufficiale', fonti: ['bls'] },
        { nome: 'Matterhorn Gotthard Bahn', cosa: 'Täsch-Zermatt shuttle and Furka Autoverlad; Furka bookings +41 27 927 76 76 (Realp), +41 27 927 76 66 (Oberwald)', web: 'matterhorngotthardbahn.ch', stato: 'ufficiale', fonti: ['furka'] },
      ],
    },
    {
      gruppo: 'Lifts',
      voci: [
        { nome: 'Jungfraubahnen', cosa: 'Jungfraujoch, First, Schynige Platte', web: 'jungfrau.ch', stato: 'non-provato', fonti: ['jungfrau'] },
        { nome: 'Schilthornbahn', cosa: 'Stechelberg-Mürren-Schilthorn', telefono: '+41 33 826 00 07', web: 'schilthorn.ch', stato: 'non-provato', fonti: ['schilthorn'] },
        { nome: 'Gornergrat Bahn', cosa: 'Zermatt-Gornergrat', web: 'gornergratbahn.ch', stato: 'non-provato', fonti: ['dest-zermatt'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Motorway vignette', costo: 'CHF 40', nota: 'once for the whole year' },
      { voce: 'Fuel', nota: 'petrol and diesel over CHF 2 a litre according to the article' },
      { voce: 'Campsite, campervan and two people', costo: 'CHF 45-65 a night', nota: 'depending on area and season' },
      { voce: 'Jungfraujoch return from Interlaken Ost', costo: 'over CHF 260 + 10 for the seat', nota: 'summer 2026' },
      { voce: 'Schilthorn return from Stechelberg', costo: 'CHF 115' },
      { voce: 'First return', costo: 'CHF 72-76', nota: 'from the article, not confirmed' },
      { voce: 'Trümmelbachfälle', costo: 'CHF 18' },
      { voce: 'Gornergrat return', costo: 'CHF 132', nota: 'summer 2026' },
      { voce: 'Parking in Täsch', nota: 'per day; 2026 rate to be checked' },
      { voce: 'Swiss Half Fare Card (optional)', costo: 'CHF 150' },
    ],
    nota: 'For two people in a campervan, with fuel, campsites, parking, groceries and a couple of trips up high, the article estimates at least CHF 150-200 a day, vignette excluded. A simple restaurant meal rarely costs less than CHF 25-30 each.',
    cambio: 'Reference exchange rate: €1 = CHF 0.9223 (ECB, 2 Dec 2026). CHF 100 is about €108.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Identity card valid for travel abroad, or passport', 'Campervan registration and insurance (letter of authorisation if it is not yours)', 'Vignette or registered e-vignette', 'Health card (EHIC) and a policy covering mountain rescue', 'Credit card and a few francs in cash', 'This guide, printed'] },
    { gruppo: 'In the campervan', voci: ['Warning triangle within reach', 'Type J adapter and extension lead for the hook-up', 'Chemical toilet cassette (many stopovers require one)', 'Food supplies for Sunday, within the allowance', 'TCS and Park4Night apps with the stopovers saved'] },
    { gruppo: 'Up high', voci: ['Warm waterproof jacket, even in August', 'Gloves and hat for the Jungfraujoch', 'Sunglasses and high-factor sunscreen', 'Hiking boots', 'Certified via ferrata kit if you do Mürren-Gimmelwald'] },
  ],
  lingua: {
    nome: 'German (and Swiss German), with pronunciation',
    pronuncia: 'In the Bernese Oberland and in Zermatt people write standard German and speak Swiss German; in the tourist areas English works. Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), the accent marks the stressed syllable, «ü» is like the French «u», «ö» sits between «e» and «o», «sc» before a vowel sounds like «sh» and «ç» (like «ch») is the breathy sound of «Bach».',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello (Swiss)', loc: 'grǜ-e-tsi', scritto: 'Grüezi', nota: 'to several people: Grüezi mitenand' },
        { it: 'Goodbye', loc: 'uf vì-der-luege', scritto: 'Uf Wiederluege', nota: 'standard German: Auf Wiedersehen' },
        { it: 'Thank you', loc: 'mer-sì / dàn-ke', scritto: 'Merci / Danke' },
        { it: 'Please · You\'re welcome', loc: 'bìt-te', scritto: 'Bitte' },
        { it: 'Excuse me', loc: 'ent-sciùl-di-gung', scritto: 'Entschuldigung' },
        { it: 'Yes · No', loc: 'ja · nain', scritto: 'Ja · Nein' },
        { it: 'Do you speak English / Italian?', loc: 'sprè-chen zi ènglisc / ita-liè-nisc?', scritto: 'Sprechen Sie Englisch / Italienisch?' },
      ],
    },
    {
      gruppo: 'Campervan and road',
      frasi: [
        { it: 'Can I sleep here with the campervan?', loc: 'darf iç hir mit dem vò-nmo-bil ü-ber-nàç-ten?', scritto: 'Darf ich hier mit dem Wohnmobil übernachten?' },
        { it: 'Motorhome stopover', loc: 'vòn-mo-bil-sctel-plats', scritto: 'Wohnmobilstellplatz' },
        { it: 'Campsite · pitch', loc: 'kèm-ping · sctel-plats', scritto: 'Camping · Stellplatz' },
        { it: 'No camping', loc: 'kèm-ping-fer-bot', scritto: 'Campingverbot' },
        { it: 'Pass closed', loc: 'pas ge-spèrt', scritto: 'Pass gesperrt' },
        { it: 'Fill it up, please', loc: 'fol-tàn-ken, bìt-te', scritto: 'Volltanken, bitte' },
        { it: 'Waste water disposal', loc: 'ent-zòr-gung', scritto: 'Entsorgung' },
      ],
    },
    {
      gruppo: 'Shopping and eating',
      frasi: [
        { it: 'How much is it?', loc: 'vi fìl kòs-tet das?', scritto: 'Wie viel kostet das?' },
        { it: 'Can I pay by card?', loc: 'kan iç mit kàr-te tsà-len?', scritto: 'Kann ich mit Karte zahlen?' },
        { it: 'The bill, please', loc: 'tsà-len, bìt-te', scritto: 'Zahlen, bitte' },
        { it: 'Tap water', loc: 'lai-tungs-vas-ser', scritto: 'Leitungswasser' },
        { it: 'Open · Closed', loc: 'ge-öf-net · ge-sclòs-sen', scritto: 'Geöffnet · Geschlossen' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'hìl-fe!', scritto: 'Hilfe!' },
        { it: 'Call an ambulance', loc: 'ru-fen zi ai-nen krànken-va-gen', scritto: 'Rufen Sie einen Krankenwagen' },
        { it: 'Hospital · Pharmacy', loc: 'scpi-tàl · a-po-tè-ke', scritto: 'Spital · Apotheke' },
        { it: 'I have hurt myself', loc: 'iç hab miç fer-lètst', scritto: 'Ich habe mich verletzt' },
        { it: 'I need a doctor', loc: 'iç brau-çe ai-nen àrtst', scritto: 'Ich brauche einen Arzt' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'ains', scritto: 'eins' },
    { it: '2', loc: 'tsvai', scritto: 'zwei' },
    { it: '3', loc: 'drai', scritto: 'drei' },
    { it: '4', loc: 'fir', scritto: 'vier' },
    { it: '5', loc: 'fünf', scritto: 'fünf' },
    { it: '6', loc: 'zeks', scritto: 'sechs' },
    { it: '7', loc: 'zì-ben', scritto: 'sieben' },
    { it: '8', loc: 'aht', scritto: 'acht' },
    { it: '9', loc: 'noin', scritto: 'neun' },
    { it: '10', loc: 'tsen', scritto: 'zehn' },
    { it: '20', loc: 'tsvàn-tsiç', scritto: 'zwanzig' },
    { it: '100', loc: 'hùn-dert', scritto: 'hundert' },
  ],
  pagineSito: [
    { titolo: 'The trip: Switzerland by campervan', path: '/viaggi/svizzera-alpi-van' },
    { titolo: 'Interlaken and the lakes', path: '/destinazioni/svizzera/interlaken' },
    { titolo: 'Lauterbrunnen', path: '/destinazioni/svizzera/lauterbrunnen' },
    { titolo: 'Jungfraujoch', path: '/destinazioni/svizzera/jungfraujoch' },
    { titolo: 'Zermatt and the Matterhorn', path: '/destinazioni/svizzera/zermatt' },
    { titolo: 'Mürren-Gimmelwald via ferrata', path: '/esperienze/svizzera/via-ferrata-muerren-gimmelwald' },
  ],
  nonVerificato: [
    'Official 2026 price of the Jungfraujoch from Interlaken Ost: the figures (CHF 261.20 + 10 for the seat; 130.60 + 10 with the Half Fare Card) come from unofficial sites; the jungfrau.ch calculator cannot be read automatically',
    'Percentage of the Good Morning Ticket discount (15% on the official page, 20% on third-party sites)',
    '2026 price of the First gondola',
    '2026 daily rate of the Matterhorn Terminal Täsch and price of the shuttle to Zermatt',
    '2026 campsite prices for a campervan and two people (price lists found only on unofficial portals, CHF 45-66)',
    'Current Lauterbrunnen municipal rules on overnight stays (CHF 200 fine announced in 2019)',
    'Fines for illegal camping of up to CHF 2,000 in the canton of Bern (figure from the article)',
    'Fuel prices in December 2026',
    'Exact consular jurisdiction for the Valais',
    'Coordinates of the Matterhorn Terminal in Täsch: approximate point on the OpenStreetMap map',
    'Reopening dates of the passes for 2027',
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices, passes and parking rules change every season: always check the official source before paying.',
  fonti: [
    { id: 'vs-che', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Switzerland country page (updated 19 Aug 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CHE.json' },
    { id: 'vignetta', titolo: 'FOCBS (Swiss customs), motorway vignette: two types', url: 'https://www.bazg.admin.ch/it/contrassegno-autostrade-svizzere-due-tipi' },
    { id: 'bazg-franchigia', titolo: 'FOCBS (Swiss customs), CHF 150 value allowance', url: 'https://www.bazg.admin.ch/it/imposta-sul-valore-aggiunto-limite-di-franchigia-secondo-il-valore-di-150-franchi' },
    { id: 'adm', titolo: 'Italian Customs and Monopolies Agency, traveller\'s customs charter', url: 'https://www.adm.gov.it/portale/carta-doganale-viaggiatore' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/CHF 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=CHF' },
    { id: 'stp-prezzi', titolo: 'Swiss Travel System (official reseller), 2026 prices', url: 'https://www.swiss-pass.ch/swiss-travel-pass/' },
    { id: 'jungfrau', titolo: 'Jungfraubahnen, Jungfraujoch Top of Europe', url: 'https://www.jungfrau.ch/en-gb/jungfraujoch-top-of-europe/' },
    { id: 'jungfrau-prezzi', titolo: 'Peak by Rail, Jungfraujoch prices 2026 (unofficial)', url: 'https://peakbyrail.com/en/jungfraujoch-prices/' },
    { id: 'first-adventure', titolo: 'Jungfraubahnen, First Adventure Package', url: 'https://www.jungfrau.ch/en-gb/grindelwaldfirst/adventure-package/' },
    { id: 'schilthorn', titolo: 'Schilthornbahn, timetable and fares', url: 'https://schilthorn.ch/de/Infos/Fahrplan__und__Tarife' },
    { id: 'truemmelbach', titolo: 'Jungfrau Region, Trümmelbach Falls', url: 'https://jungfrauregion.swiss/en/summer/see-and-do/excursions/trip-destinations/truemmelbach-waterfalls' },
    { id: 'taesch', titolo: 'Zermatt Tourismus, car parks in Täsch', url: 'https://www.zermatt.swiss/planen-buchen/anreise/parkplaetze-taesch' },
    { id: 'passi-2026', titolo: 'Plattform J, closure of the Furka and Susten (3 Nov 2026)', url: 'https://www.plattformj.ch/artikel/248174/' },
    { id: 'bls', titolo: 'BLS, Kandersteg-Goppenstein car-carrying train, prices', url: 'https://www.bls.ch/de/fahren/autoverlad/tickets/tickets-pkw-kandersteg-goppenstein' },
    { id: 'furka', titolo: 'Matterhorn Gotthard Bahn, Furka car-carrying train', url: 'https://www.matterhorngotthardbahn.ch/en/stories/autoverlad-furka' },
    { id: 'tcs-wild', titolo: 'TCS, wild camping in Switzerland', url: 'https://www.tcs.ch/de/camping-reisen/camping-insider/ratgeber/reisevorbereitung/wild-campen-in-der-schweiz.php' },
    { id: 'lauterbrunnen', titolo: 'Plattform J, camping ban in the Lauterbrunnen valley (2019)', url: 'https://www.plattformj.ch/artikel/176893/' },
    { id: 'rega', titolo: 'Rega, patron membership rules', url: 'https://www.rega.ch/fileadmin/seiteninhalt/3_Rega-Goenner/1_Goenner_werden/Rega_Goennerbestimmungen_2022_IT.pdf' },
    { id: 'spital-interlaken', titolo: 'Comparis, Spital Interlaken', url: 'https://www.comparis.ch/gesundheit/arzt/kanton-bern/unterseen/institution/spitaeler-fmi-ag-spital-interlaken/3eb497f3-c89d-4533-9ecf-5f5125f180cb' },
    { id: 'spital-visp', titolo: 'OneDoc, Spital Wallis Visp', url: 'https://www.onedoc.ch/en/hospital/visp/e0qn/spital-wallis-notfallstation' },
    { id: 'dest-interlaken', titolo: 'Make It Yours World, Interlaken page (operators\' sources)', url: 'https://www.jungfrau.ch/en-gb/schynige-platte/' },
    { id: 'dest-grindelwald', titolo: 'Jungfraubahnen, Grindelwald-First', url: 'https://www.jungfrau.ch/en-gb/grindelwaldfirst/' },
    { id: 'dest-muerren', titolo: 'Schilthornbahn, Mürren and the via ferrata', url: 'https://schilthorn.ch/' },
    { id: 'dest-grimsel', titolo: 'Grimselwelt, Gelmerbahn', url: 'https://www.grimselwelt.ch/en/railways/gelmerbahn/' },
    { id: 'dest-zermatt', titolo: 'Gornergrat Bahn', url: 'https://www.gornergratbahn.ch/' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates of places)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
