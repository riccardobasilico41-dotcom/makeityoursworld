import type { Guida } from '@/content/guide/types'
import { ambasciataItalia, fontiItalia, regoleItalia } from './italia-comune'

/**
 * English translation of src/content/guide/settimana-bianca.ts.
 *
 * PDF guide «A ski week in the Dolomites». The story comes from
 * src/content/viaggi/24-settimana-bianca.md and src/content/viaggi-dati/settimana-bianca.ts.
 * The trip is built on «a Dolomite ski area as an example» and the first-person passages are
 * drafts: the cards are impersonal. Only two facts are confirmed by the author: he has been on
 * ski weeks since he was a child, and his typical day on skis (closing and tips). As an example
 * base the guide uses Corvara in Alta Badia, on the Sellaronda circuit, because nearly all the
 * trip's photos are from there: the reader is told so.
 *
 * Prices and rules checked on the web on 2 Dec 2026, sources at the end. Distances: OSRM on
 * OpenStreetMap. Coordinates: Nominatim and Italian Wikipedia; those of the passes are the same
 * as in dolomiti-roadtrip.ts. Pass names follow dolomiti-roadtrip.ts («Pordoi Pass»).
 * Italy blocks for readers from abroad (embassy card, «Italy: the rules every Italian knows»,
 * three sources) come from ./italia-comune.ts.
 *
 * The glossary keeps the German, Ladin and Italian words seen on signs, menus and in the law,
 * with their meaning in English.
 */

export const guidaSettimanaBianca: Guida = {
  slug: 'settimana-bianca',
  tripSlug: 'settimana-bianca',
  paese: 'Italy',
  titolo: 'A ski week in the Dolomites',
  sottotitolo: 'Seven days on skis around the Sella: how to choose the dates and the altitude, the Sellaronda, a day without lifts. With 2026/27 lift passes, legal requirements, rescue and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I have been going on ski weeks since I was a child, at weekends and for longer stays. I have been many times: the Sellaronda in both directions, the Great War Ski Tour, practically everything. That is why there are more criteria than places here: altitude before fame, and the week chosen by looking at the calendar, not out of habit.',
    'The trip is built on a Dolomite ski area as an example. In this guide the base is Corvara, in Alta Badia, on the Sellaronda circuit: if you stay in Val Gardena, Val di Fassa or Arabba, you follow the same programme starting from another valley. The cards are the seven days of the article.',
    'Compared with the site, here you will find the Dolomiti Superski prices for the 2026/27 season with the high-season dates, the rules of the law on the pistes (compulsory third-party liability insurance, helmet under 18, avalanche transceiver, shovel and probe off-piste), winter tyres, shuttles from the airports, hospitals and numbers. Check lift prices and opening hours again before you leave: they change every season.',
  ],
  cosaInPiu: [
    'Dolomiti Superski lift pass 2026/27: €89 for a day in high season, €453 for 6 days, with the exact dates of the two seasons',
    'The maths: when the 6-day pass pays off and when to buy online (5% discount)',
    'The law on the pistes on one page: compulsory third-party insurance with a fine and confiscation of the lift pass, helmet up to 18, avalanche transceiver, shovel and probe, alcohol',
    'The Sellaronda in practice: direction, colour of the signs, cut-off time to complete the circuit',
    'Emergency numbers: 112 in South Tyrol and Trentino, 118 in Arabba, which is in Veneto',
    'Hospitals and tourist medical clinics around the Sella, avalanche bulletin, FlySki shuttles',
    'The day on skis I always recommend, budget, packing list, German and Ladin words of the pistes',
  ],
  tappe: [
    { nome: 'Verona airport', gps: [45.39639, 10.88805], giorno: 'arrival', etichetta: 'destra' },
    { nome: 'Bolzano', gps: [46.49811, 11.35478], giorno: 'train and bus', etichetta: 'sinistra' },
    { nome: 'Selva di Val Gardena', gps: [46.55575, 11.76056], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Gardena Pass', gps: [46.5498, 11.8084], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Corvara in Badia', gps: [46.54957, 11.87403], giorno: 'base', etichetta: 'destra' },
    { nome: 'Campolongo Pass', gps: [46.51303, 11.87624], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Arabba', gps: [46.4975, 11.87944], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Pordoi Pass', gps: [46.4847, 11.8361], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Canazei', gps: [46.47688, 11.77107], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Sella Pass', gps: [46.5084, 11.7667], giorno: 'Day 3', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival and picking up the gear',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'You arrive in the afternoon and pick up the lift pass and the rental gear, booked online: it costs less and you skip the queue on the first day. Drive up the valley in daylight, because the last hairpin bends are the iciest. Try the boots on calmly, wearing ski socks: a boot that hurts in the shop will hurt twice as much after three hours. The first evening is light: shopping for breakfast, the ski area map, the lifts app, the weather and the avalanche bulletin.',
      tratte: [
        { da: 'Verona airport', a: 'Corvara in Badia', km: 217, minuti: 182 },
        { da: 'Bolzano', a: 'Corvara in Badia', km: 63, minuti: 76 },
      ],
      luoghi: [
        {
          nome: 'FlySki Shuttle (to Val di Fassa)',
          orari: 'Saturdays and Sundays from 19 Dec 2026 to 29 Mar 2027',
          biglietto: '€50 each way for adults; free under 8, half price 8-12; €29 from Trento station',
          web: 'fassa.com/it/come-arrivare/fly-ski-shuttle',
          nota: 'From Verona, Bergamo and (according to the English page) Milan, Treviso and Venice. Online booking compulsory by 8:00 on Friday, payment by card.',
          fonti: ['flyski'],
        },
        {
          nome: 'To Val Gardena and Alta Badia',
          nota: 'From Verona airport there are direct AltoAdigeBus buses, or the train to Bolzano (about 1h30) and then bus 350, a transfer or a taxi. If you rent a car, ask for winter tyres or chains.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Example base Corvara, on the pistes if possible: half an hour on the shuttle in ski boots twice a day is a burden. Name of the accommodation not noted on the trip.',
      nota: 'To check straight away: what the insurance sold with the lift pass covers and whether your third-party liability insurance covers skiing on the pistes. Without it you risk a fine of €100-150 and the confiscation of your lift pass.',
      costiNoti: ['Full set rental: €25-45 a day (article\'s estimate)', 'FlySki Shuttle: €50 each way'],
    },
    {
      numero: 2,
      titolo: 'Warm-up and scouting',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'The day to get to know the ski area: blue and red pistes near your accommodation, where the sun shines at different times, which lifts are slow, where the mountain huts are. Pistes groomed overnight are at their best in the first hours. The east-facing side is skied in the morning, the west-facing side in the afternoon. Lunch at a hut early, around midday, or after half past one. Stop before your legs give out: many falls come at the end of the day, with tiredness and flat light.',
      tratte: [],
      senzaStrada: 'On skis within the ski area. Many places to stay give a guest card with the valley ski buses.',
      luoghi: [
        {
          nome: 'Dolomiti Superski lift pass',
          biglietto: '2026/27, adults: day pass €89 in high season, €80 in regular season; junior (born 2009-2018) €62/56; senior (born in 1961 or earlier) €80/72',
          web: 'dolomitisuperski.com',
          nota: 'Online at least two days in advance: 5% discount. The operator publishes open lifts and pistes in real time on the app and the website.',
          fonti: ['money-skipass', 'dss-comunicato'],
        },
      ],
      mangiare: [],
      dormire: 'Same base.',
      nota: 'Helmet compulsory by law up to 18. In the evening, a light backpack, water and sunscreen for the next day.',
      costiNoti: ['High-season day pass: €89', 'Lunch at a mountain hut: a few tens of euros per person (article\'s estimate)'],
    },
    {
      numero: 3,
      titolo: 'The Sellaronda circuit',
      paginaSito: '/esperienze/italia/sellaronda',
      racconto:
        'The full circuit around the Sella massif: four passes (Gardena, Campolongo, Pordoi, Sella) and four valleys (Val Gardena, Alta Badia, Arabba, Val di Fassa), about 26 kilometres of descents and as many on lifts. Pistes almost all blue and red; it is the length that tires you. Start at nine, in the direction you prefer: I have done it many times both ways, and either is fine. Lunch halfway round on a pass, without making it long. By mid-afternoon you check the time at every lift: if you are late, you cut it short.',
      tratte: [
        { da: 'Corvara', a: 'Sellaronda circuit (on skis)', km: 26, minuti: 360, mezzo: 'skis and lifts, 26 km of descents', nelMioViaggio: 'the whole day' },
        { da: 'Corvara', a: 'Arabba (by car, if you need picking up)', km: 10, minuti: 14 },
      ],
      luoghi: [
        {
          nome: 'Sellaronda, direction and times',
          gps: [46.5084, 11.7667],
          nota: 'Green signs anticlockwise, orange signs clockwise; green is considered a little easier. According to the Val Gardena tourist office, to complete the green circuit you must be at the Gardena Pass by 16:00 and have passed the last section by 15:30. You need the Dolomiti Superski pass: a single-valley pass is not enough.',
          fonti: ['valgardena-sellaronda', 'valgardena-verde', 'articolo'],
        },
        { nome: 'Campolongo Pass', gps: [46.51303, 11.87624], fonti: ['wiki-coord'] },
        {
          nome: 'Alternatively: the Great War Ski Tour (Giro della Grande Guerra)',
          gps: [46.5285, 12.0091],
          nota: 'The other loop, which I have done too: about 80 km around the Col di Lana between Alta Badia, Arabba, the Falzarego Pass, Lagazuoi and Armentarola, with the 12 km descent from the Lagazuoi. Anticlockwise there is a section towed by horses. Taxi, ski bus and tow are paid separately, not covered by the lift pass. Coordinates: Rifugio Lagazuoi.',
          fonti: ['dss-grande-guerra', 'wiki-coord'],
        },
        { nome: 'Arabba', gps: [46.4975, 11.87944], nota: 'It is in the province of Belluno (Veneto): here you call 118 for an ambulance and rescue.', fonti: ['nue', 'wiki-coord'] },
        { nome: 'Pordoi Pass', gps: [46.4847, 11.8361], fonti: ['wiki-coord'] },
        { nome: 'Sella Pass', gps: [46.5084, 11.7667], fonti: ['wiki-coord'] },
        { nome: 'Gardena Pass', gps: [46.5498, 11.8084], fonti: ['wiki-coord'] },
      ],
      mangiare: [],
      dormire: 'Same base.',
      nota: 'To check the evening before: the wind, which closes the lifts on the passes. Getting back by taxi from the wrong valley is expensive; the valley buses take two hours.',
    },
    {
      numero: 4,
      titolo: 'Technical day or active rest',
      paginaSito: '/esperienze/italia/scialpinismo-ciaspole',
      racconto:
        'By midweek your legs feel it. Good skiers choose a demanding sector, with the blacks in the morning and the long reds in the afternoon, and perhaps a bit of off-piste with a mountain guide, who decides based on the bulletin and the snow: sometimes the answer is to stay on the piste. Seeing others leave the groomed runs says nothing about how safe the slope is. If you want a break, go snowshoeing or cross-country skiing, or spend a morning at the spa, and take your skis in for a service.',
      tratte: [],
      senzaStrada: 'Within the ski area or on foot in the valley. Cross-country loops almost always start from the valley floor.',
      luoghi: [
        {
          nome: 'Euregio avalanche bulletin',
          web: 'avalanche.report',
          nota: 'South Tyrol, Tyrol and Trentino, every day, scale from 1 to 5 with the most dangerous aspects and altitudes. For Arabba and the Belluno area the ARPA Veneto bulletin applies.',
          fonti: ['euregio', 'arpav'],
        },
      ],
      mangiare: [],
      dormire: 'Same base.',
      nota: 'Outside the controlled pistes the law requires an avalanche transceiver (ARTVA), shovel and probe for off-piste skiing, ski touring or snowshoeing where there is avalanche risk. Book a guide or instructor the day before; cross-country trails often have a separate ticket.',
    },
    {
      numero: 5,
      titolo: 'Ski touring, or the mountain without lifts',
      paginaSito: '/esperienze/italia/scialpinismo-ciaspole',
      racconto:
        'You climb with skins under your skis for a couple of hours, then take the skins off and ski down on snow nobody has touched. You start early, with the snow hard and cold, and get back by early afternoon, before the sun warms it. The first time you go with a mountain guide, after a self-rescue course: transceiver, shovel and probe are useless if you do not know how to use them. A risk-free alternative: a waymarked snowshoe route.',
      tratte: [],
      senzaStrada: 'Start from the valley floor or from a lift, depending on the route chosen by the guide.',
      luoghi: [
        {
          nome: 'Mountain guides',
          nota: 'The cost of the outing is split among the participants: ask when you book. Skis, bindings and skins can be rented in specialist shops (€30-50 a day according to the article); the guide often provides the self-rescue kit.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Same base.',
      nota: 'Read the bulletin the evening before and check it again in the morning. Thermos, spare gloves, a dry layer for the descent.',
      costiNoti: ['Ski touring gear rental: €30-50 a day (article\'s estimate); mountain guide extra'],
    },
    {
      numero: 6,
      titolo: 'The long day',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'The day I always recommend: up as soon as the lifts open, to be among the first on the freshly groomed pistes, a quick snack mid-morning, then keep going until two or half past. At that point you stop at a mountain hut and call it a day. You have lunch when there are fewer people, and in the afternoon, when the pistes are more cut up, you have already had your fill. It is the day for a long lunch at a booked hut; if you still have energy in the evening, there is night skiing where it exists.',
      tratte: [],
      senzaStrada: 'On skis, from the first run.',
      luoghi: [
        {
          nome: 'Mountain hut on the pistes',
          nota: 'In high season the best ones are booked even for lunch, by phone the day before, asking for a table in the sun. Canederli, polenta, goulash, casunziei.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Same base. In the evening settle the extras with your accommodation so you can leave more easily.',
      nota: 'Night skiing is only available in some resorts and on some evenings, with a separate ticket: ask at the tourist office.',
    },
    {
      numero: 7,
      titolo: 'Last morning and journey home',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'Half a day on skis, returning the rental gear and leaving. First the luggage in the car or in the hotel storage room, then a few runs near the village. The last morning is not the one to try the black you avoided all week: with tired legs and your mind on the road, that is when people get hurt. Around midday you return skis and boots and get back the deposit on the lift pass card. On Saturdays there is always traffic going home: leave very early or in the afternoon.',
      tratte: [{ da: 'Corvara in Badia', a: 'Verona airport', km: 217, minuti: 182 }],
      luoghi: [
        {
          nome: 'Roads and chains',
          nota: 'Before you leave, check traffic and requirements on the apps and websites of the motorways (A22 Brenner) and the provincial roads bulletin.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Journey home.',
      nota: 'Check whether your lift pass package already covers the last day before buying a half-day pass.',
    },
  ],
  mappa: {
    percorso: ['Gardena Pass', 'Corvara', 'Campolongo Pass', 'Arabba', 'Pordoi Pass', 'Canazei', 'Sella Pass', 'Selva', 'Gardena Pass'],
    ritorno: ['Verona airport', 'Bolzano', 'Corvara'],
    legenda: 'Solid line: the Sellaronda circuit on skis, anticlockwise (green), starting from Corvara. Dashed line: arrival by car from Verona via Bolzano. Corvara is the example base of the guide.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). In winter, with snow and Saturday traffic, they can double. The Sellaronda time is the article\'s.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  pass: {
    nome: 'Dolomiti Superski',
    titolo: 'Dolomiti Superski: which lift pass',
    occhiello: '2026/27 season, adults, ticket office prices',
    regola: 'For the Sellaronda you need the Dolomiti Superski lift pass: a single-valley pass is not enough. Over six days the multi-day pass costs less than six day passes; online, at least two days in advance, there is a 5% discount. High season: 20 Dec 2026-9 Jan 2027 and 31 Jan-20 Mar 2027. Regular season: 28 Nov-19 Dec 2026, 10-30 Jan 2027 and from 21 Mar to the end of the season.',
    scenari: [
      { situazione: 'Six days on skis, all across several valleys', scelta: '6-day Dolomiti Superski: €453 in high season, €407 in regular season' },
      { situazione: 'The week after Epiphany (10-30 January)', scelta: 'Regular season: €80 for a day, €407 for 6 days. It is the window the article recommends' },
      { situazione: 'Two or three days skiing, the others snowshoeing or ski touring', scelta: 'Day passes, bought online two days in advance (about €84.55 in high season)' },
      { situazione: 'Package with accommodation', scelta: 'Compare with the list price: according to the article, lift pass and accommodation together save money' },
    ],
    calcolo: [
      { voce: 'Six days, high season', senzaPass: 534, conPass: 453 },
      { voce: 'Six days, regular season', senzaPass: 480, conPass: 407 },
    ],
    calcoloTitolo: 'Six days: day passes against a multi-day pass (€, adult)',
    esito: 'Over a full week of skiing the 6-day pass saves €73-81 per person. Moving the week to January after Epiphany saves another €46.',
    fonti: ['money-skipass', 'dss-comunicato'],
  },
  primaDiPartire: [
    {
      titolo: 'When and where',
      righe: [
        { voce: 'Christmas and New Year', valore: 'The two most expensive weeks of the year, up to 40% more than January according to the article. Crowded pistes and bookings months ahead.' },
        { voce: 'January after Epiphany', valore: 'The best window for value for money: for Dolomiti Superski it is regular season from 10 to 30 Jan 2027.', fonti: ['money-skipass'] },
        { voce: 'February', valore: 'Snow on average more reliable, but there are school holidays and queues in the middle of the day.' },
        { voce: 'March and early April', valore: 'Long days, sun, falling prices; hard snow in the morning and slush in the afternoon. You need high altitude.' },
        { voce: 'Altitude', valore: 'With a base above 2,000 metres you ski with reasonable certainty; below 1,800 you depend on artificial snow. Choose altitude before fame.' },
        { voce: 'Other ski areas 2026/27', valore: 'Adult day pass: Cervinia €64, Cervino with Zermatt €88, Livigno €66-74.50, Vialattea €54-62, Madonna di Campiglio €75-89.', fonti: ['money-skipass'] },
      ],
    },
    {
      titolo: 'The law on the pistes (Legislative Decree 40/2021)',
      righe: [
        { voce: 'Third-party liability insurance (RC)', valore: 'Since 1 Jan 2022 anyone skiing on the pistes must have a third-party liability policy for damage to others. You can also buy it at the ticket office with the lift pass. Without it: a fine of €100 to €150 and confiscation of the lift pass.', fonti: ['dlgs40', 'skytg24-rc'] },
        { voce: 'Helmet', valore: 'Compulsory up to 18.', fonti: ['dlgs40'] },
        { voce: 'Avalanche transceiver (ARTVA), shovel and probe', valore: 'Compulsory for off-piste skiing, ski touring or snowshoeing in snowy terrain where there is avalanche risk.', fonti: ['dlgs40', 'ildolomiti-artva'] },
        { voce: 'Alcohol and drugs', valore: 'Skiing under their influence is forbidden: fines from €250 to €1,000.', fonti: ['dlgs40'] },
        { voce: 'What the lift pass insurance covers', valore: 'Read the conditions: third-party liability, rescue on the pistes, lift pass refund and medical expenses are different covers.' },
      ],
    },
    {
      titolo: 'Rescue and health',
      righe: [
        { voce: 'You pay for rescue', valore: 'In Trentino the helicopter costs a €36.15 charge if the call-out is justified; €750 if you are unhurt but stuck and do not go to hospital; an unjustified call-out is paid in full, €98-140 per minute of flight. South Tyrol and Veneto have their own rules.', fonti: ['elisoccorso-tn'] },
        { voce: 'CAI membership (Italian Alpine Club)', valore: 'Includes accident insurance with mountain rescue for members; renewal expires on 31 March.', fonti: ['cai-assicurazioni'] },
        { voce: 'Health card (Italian residents)', valore: 'For Italian residents: you are in Italy, so the emergency department and the out-of-hours doctor (guardia medica) work with your tessera sanitaria.' },
        { voce: 'Tourist medical clinics', valore: 'In Val di Fassa there is the tourist medical clinic in Canazei (access by calling the operations centre).', fonti: ['asuit-canazei'] },
      ],
    },
    {
      titolo: 'Getting there, cars and public transport',
      righe: [
        { voce: 'Airports', valore: 'Verona (VRN), Venice (VCE), Treviso (TSF), then Bergamo (BGY) and Innsbruck (INN).' },
        { voce: 'FlySki Shuttle', valore: 'Val di Fassa, Saturdays and Sundays from 19 Dec 2026 to 29 Mar 2027: €50 each way, booking by 8:00 on Friday.', fonti: ['flyski'] },
        { voce: 'Winter tyres or chains', valore: 'National requirement from 15 November to 15 April on the roads marked by signs, even without snow; the dates can change by local order. Fines from €41 to €168 in towns and from €84 to €335 outside (amounts reported by the press).', fonti: ['gomme'] },
        { voce: 'South Tyrol Mobilcard', valore: 'South Tyrol buses and regional trains: €22 for 1 day, €32 for 3, €52 for 7 (2026 prices). Many places to stay give a guest card with the ski buses.', fonti: ['mobilcard'] },
        { voce: 'Breakdown service', valore: 'ACI Global 803.116 for members.', fonti: ['aci'] },
      ],
    },
    {
      titolo: 'Off-piste and weather',
      righe: [
        { voce: 'Avalanche bulletin', valore: 'avalanche.report (Euregio: South Tyrol, Trentino, Tyrol); for the Belluno area ARPA Veneto. Scale from 1 to 5.', fonti: ['euregio', 'arpav'] },
        { voce: 'Weather', valore: 'meteo.provincia.bz.it, meteotrentino.it, arpa.veneto.it.', fonti: ['meteo-bz', 'meteo-tn', 'arpav'] },
        { voce: 'Rule', valore: 'Off the groomed pistes you go with a guide, after reading the bulletin, with transceiver, shovel and probe and knowing how to use them.' },
      ],
    },
    regoleItalia,
  ],
  emergenze: {
    numeri: [
      { voce: '112, South Tyrol and Trentino (Corvara, Selva, Canazei)', valore: 'Single European number, active: routes calls to police, Carabinieri, fire brigade, ambulance, mountain rescue and piste rescue.', fonti: ['nue'] },
      { voce: '118, Arabba and the Veneto side of the Pordoi Pass (province of Belluno)', valore: 'In Veneto the single 112 service was not yet active in November 2026: 112 is answered by the Carabinieri. For an ambulance and mountain rescue call 118.', fonti: ['nue', 'ulss1'] },
      { voce: 'Police · Fire brigade (where 112 is not active)', valore: '113 · 115', fonti: ['nue'] },
      { voce: 'Out-of-hours doctor (guardia medica), non-urgent care', valore: '116117', fonti: ['ulss1', 'asuit'] },
      { voce: 'ACI breakdown service (members)', valore: '803.116', fonti: ['aci'] },
      { voce: 'On the pistes', valore: 'Every ski area has piste rescue: the number is on the back of the lift pass and on the map. If in doubt, 112 or 118.' },
    ],
    ambasciata: ambasciataItalia,
    ospedali: [
      { nome: 'Ospedale di Brunico', cosa: 'Emergency department, the closest to Alta Badia', indirizzo: 'Via Ospedale 11, Brunico', telefono: '+39 0474 581 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Bressanone', cosa: 'For Val Gardena', indirizzo: 'Via Dante 51, Bressanone', telefono: '+39 0472 812 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Bolzano', cosa: 'Main hospital of South Tyrol', indirizzo: 'Via Lorenz Böhler 5, Bolzano', telefono: '+39 0471 438 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Agordo', cosa: 'ULSS 1 Dolomiti, emergency department: Arabba side', indirizzo: 'Via Fontana 36, Agordo (BL)', telefono: '0437 645111', stato: 'ufficiale', fonti: ['ulss1-agordo'] },
      { nome: 'Tourist medical clinic, Canazei', cosa: 'Medical assistance for tourists in Val di Fassa', indirizzo: 'Streda de Cercenà 18, c/o municipal clinic, Canazei', stato: 'ufficiale', avviso: 'Access by calling the integrated operations centre; periods and hours to be checked on the health authority website.', fonti: ['asuit-canazei'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Skiing and lifts',
      voci: [
        { nome: 'Dolomiti Superski', cosa: 'Lift passes, prices, open lifts and pistes in real time', web: 'dolomitisuperski.com', stato: 'ufficiale', fonti: ['dss-comunicato'] },
        { nome: 'Alta Badia', cosa: 'Tourist office, lifts open', web: 'altabadia.org', stato: 'ufficiale', fonti: ['altabadia'] },
        { nome: 'Dolomites Val Gardena', cosa: 'Tourist office, Sellaronda', web: 'valgardena.it', telefono: '+39 0471 777777', stato: 'ufficiale', fonti: ['valgardena'] },
        { nome: 'ApT Val di Fassa', cosa: 'Tourist office and FlySki Shuttle', web: 'fassa.com', stato: 'ufficiale', fonti: ['flyski'] },
      ],
    },
    {
      gruppo: 'Safety and transport',
      voci: [
        { nome: 'Euregio, avalanche bulletin', cosa: 'South Tyrol, Trentino, Tyrol', web: 'avalanche.report', stato: 'ufficiale', fonti: ['euregio'] },
        { nome: 'Südtirolmobil', cosa: 'South Tyrol buses and trains, Mobilcard', web: 'suedtirolmobil.info', telefono: '+39 0471 220880', stato: 'ufficiale', fonti: ['mobilcard'] },
        { nome: 'ACI Global', cosa: 'Breakdown service for ACI members', web: 'aciglobal.it', telefono: '803.116', stato: 'ufficiale', fonti: ['aci'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Dolomiti Superski 6-day lift pass', costo: '€453 high · €407 regular', nota: 'adult, 2026/27' },
      { voce: 'Day pass', costo: '€89 high · €80 regular', nota: '5% less online' },
      { voce: 'Full set rental', costo: '€25-45 a day', nota: 'article\'s estimate, less by the week' },
      { voce: 'Ski third-party liability insurance', nota: 'compulsory; you can also buy it at the ticket office' },
      { voce: 'Accommodation, 6 nights', nota: 'half board or apartment; compare packages with lift pass' },
      { voce: 'Lunches at mountain huts', nota: 'a few tens of euros per person a day' },
      { voce: 'Mountain guide and ski touring rental', costo: '€30-50 a day for rental', nota: 'guide extra' },
      { voce: 'Snowshoes', costo: '€10-15 a day', nota: 'estimate from the site page' },
      { voce: 'FlySki Shuttle', costo: '€50 each way' },
      { voce: 'Fuel, A22 motorway, parking' },
      { voce: 'Tourist tax', nota: 'paid at the accommodation' },
    ],
    nota: 'Lift pass and shuttle prices for the 2026/27 season, the other figures are the article\'s estimates. The trip did not note dates, accommodation or prices paid: you fill in the empty rows. The article gave €86 and €77 for the day pass: those were the 2025/26 prices.',
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Identity document and health card', 'Ski third-party liability policy (or buy it with the lift pass)', 'CAI membership card if you have one', 'Bookings for lift pass, rental, huts and guide', 'Cash for huts without a signal', 'This guide, printed'],
    },
    {
      gruppo: 'On the snow',
      voci: ['Helmet (compulsory under 18)', 'Goggles and sunglasses', 'Ski socks, two pairs', 'Thermal base layer, fleece, waterproof jacket and trousers', 'Gloves and spare gloves', 'Neck warmer and helmet liner', 'High-factor sunscreen and lip balm'],
    },
    {
      gruppo: 'Daypack',
      voci: ['Water bottle or thermos', 'An extra layer for the passes', 'Charged phone and power bank', 'Ski area map and lifts app', 'Snacks for the mid-morning break'],
    },
    {
      gruppo: 'Off-piste and car',
      voci: ['Transceiver, shovel and probe (if you leave the groomed pistes)', 'Chains or winter tyres', 'Ice scraper', 'Boot dryer or newspaper to dry them'],
    },
  ],
  lingua: {
    nome: 'Piste words in German, Ladin and Italian',
    pronuncia: 'This is a glossary rather than a phrasebook. In South Tyrol signs, lifts and pistes are in German as well as Italian, and in Val Badia and Val Gardena also in Ladin: here are the words you meet on skis and on menus, and the abbreviations used in the law, each with its meaning.',
  },
  frasario: [
    {
      gruppo: 'Lifts and pistes',
      frasi: [
        { it: 'Seilbahn · Kabinenbahn · Sessellift', loc: 'Cable car · gondola · chairlift' },
        { it: 'Bergstation · Talstation', loc: 'Top station · bottom station' },
        { it: 'Talabfahrt', loc: 'Run back down to the valley' },
        { it: 'Geschlossen · Offen', loc: 'Closed · open' },
        { it: 'Letzte Fahrt', loc: 'Last ride' },
        { it: 'Joch · Jouf', loc: 'Pass (German · Ladin)', nota: 'Grödner Joch = Passo Gardena, the Gardena Pass' },
      ],
    },
    {
      gruppo: 'Colours and abbreviations',
      frasi: [
        { it: 'Blu · rossa · nera', loc: 'Blue · red · black: easy · intermediate · difficult piste' },
        { it: 'Cartello verde · arancione', loc: 'Green · orange sign: Sellaronda anticlockwise · clockwise' },
        { it: 'ARTVA', loc: 'Avalanche transceiver: compulsory off-piste' },
        { it: 'Grado di pericolo 1-5', loc: 'Danger level, the avalanche bulletin scale: 1 low, 2 moderate, 3 considerable, 4 high, 5 very high' },
        { it: 'RC', loc: 'Third-party liability: compulsory insurance on the pistes' },
      ],
    },
    {
      gruppo: 'At the mountain hut',
      frasi: [
        { it: 'Hütte · Alm · Ütia', loc: 'Mountain hut · mountain pasture with a farm (malga) · hut in Ladin' },
        { it: 'Knödel · canederli', loc: 'Bread dumplings, in broth or with butter' },
        { it: 'Casunziei', loc: 'Half-moon stuffed pasta (beetroot or spinach), typical of Cortina and the Ladin valleys' },
        { it: 'Kaiserschmarrn', loc: 'Shredded sweet pancake with lingonberry jam' },
        { it: 'Tisch reservieren', loc: 'To book a table' },
      ],
    },
    {
      gruppo: 'Health and rescue',
      frasi: [
        { it: 'Pistenrettung · Bergrettung', loc: 'Piste rescue · mountain rescue' },
        { it: 'Erste Hilfe · Notaufnahme', loc: 'Emergency department' },
        { it: 'Apotheke', loc: 'Pharmacy' },
        { it: 'Guardia medica · 116117', loc: 'Doctor for non-urgent problems' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergencies in South Tyrol and Trentino, single number' },
    { it: '118', loc: 'Ambulance and rescue in Arabba and the Belluno area' },
    { it: '113', loc: 'Police, where 112 is not active' },
    { it: '115', loc: 'Fire brigade, where 112 is not active' },
    { it: '116117', loc: 'Out-of-hours doctor and non-urgent care' },
    { it: '803.116', loc: 'ACI breakdown service for members' },
    { it: '+39 0474 581 111', loc: 'Ospedale di Brunico (hospital)' },
    { it: '+39 0472 812 111', loc: 'Ospedale di Bressanone (hospital)' },
    { it: '0437 645111', loc: 'Ospedale di Agordo (hospital)' },
    { it: '+39 0471 777777', loc: 'Val Gardena tourist office' },
  ],
  pagineSito: [
    { titolo: 'The trip: A ski week in Italy', path: '/viaggi/settimana-bianca' },
    { titolo: 'Italy, country page', path: '/destinazioni/italia' },
    { titolo: 'Skiing in Italy', path: '/destinazioni/italia/sciare-in-italia' },
    { titolo: 'Dolomites', path: '/destinazioni/italia/dolomiti' },
    { titolo: 'Sellaronda', path: '/esperienze/italia/sellaronda' },
    { titolo: 'Ski touring and snowshoeing', path: '/esperienze/italia/scialpinismo-ciaspole' },
  ],
  nonVerificato: [
    'Dolomiti Superski 2026/27 prices read on Money.it, which reports the operator\'s press release: the PDF and the official site did not open',
    'Price of the season pass (the article says about €970)',
    'Opening hours of the Sellaronda lifts: the cut-off time comes from the Val Gardena tourist office, not from the operators',
    'Helicopter rescue costs in South Tyrol and Veneto',
    'Exact amount of the winter tyre fines (press sources disagree) and dates of any provincial orders',
    'Whether there is a winter tourist out-of-hours doctor in Alta Badia and Val Gardena, and its hours; periods of the Canazei clinic',
    'Ospedale di Cavalese for Val di Fassa: address and phone not checked',
    'AltoAdigeBus bus from Verona, bus 350 from Bolzano: the article\'s data, 2026/27 timetables not rechecked',
    'Rental, lunches at huts, snowshoes, ski touring: the article\'s estimates',
    'Base, accommodation, dates and prices paid: the trip does not note them (Corvara is an example base chosen for the guide)',
  ],
  consultate: 'Consulted on 2 Dec 2026. Lift passes, lift opening hours and winter driving rules change every season: always check the official source before paying.',
  fonti: [
    { id: 'articolo', titolo: 'Make It Yours World, A ski week in Italy (information checked in September 2026)', url: 'https://makeityoursworld.vercel.app/viaggi/settimana-bianca' },
    { id: 'money-skipass', titolo: 'Money.it, lift passes 2026/2027: what skiing costs this winter', url: 'https://www.money.it/skipass-2026-2027-quanto-costa-sciare-quest-inverno' },
    { id: 'dss-comunicato', titolo: 'Dolomiti Superski, winter 2026/27 press release: news and prices', url: 'https://www.dolomitisuperski.com/dam/jcr:92f51c2d-ec03-4c05-9a48-8cf67db8e301/Dolomiti_Superski_Comunicato_Stampa_Inverno_2026_27_Novita_Prezzi.pdf' },
    { id: 'valgardena-sellaronda', titolo: 'Val Gardena, the Sellaronda', url: 'https://www.val-gardena.com/it/inverno/sellaronda/' },
    { id: 'dss-grande-guerra', titolo: 'Dolomiti Superski, the Great War Ski Tour', url: 'https://www.dolomitisuperski.com/it/esperienze/attivita-invernali-dolomitisuperski/giri-sciistici/grande-guerra' },
    { id: 'valgardena-verde', titolo: 'Val Gardena, green Sellaronda anticlockwise', url: 'https://www.val-gardena.com/it/escursioni/dettaglio/sellaronda-verde-in-senso-antiorario/' },
    { id: 'flyski', titolo: 'ApT Val di Fassa, FlySki Shuttle 2026/27', url: 'https://www.fassa.com/it/come-arrivare/fly-ski-shuttle' },
    { id: 'dlgs40', titolo: 'Legislative Decree no. 40 of 28 February 2021 (safety in winter sports)', url: 'https://www.fiscoetasse.com/files/11947/dlgs-del-28022021-40.pdf' },
    { id: 'skytg24-rc', titolo: 'Sky TG24, skiing: insurance compulsory for everyone from 2022', url: 'https://tg24.sky.it/economia/2021/11/08/piste-da-sci-polizza-regole' },
    { id: 'ildolomiti-artva', titolo: 'il Dolomiti, transceiver, shovel and probe compulsory; helmet up to 18', url: 'https://www.ildolomiti.it/montagna/2021/dal-2022-anche-i-ciaspolatori-dovranno-dotarsi-di-artva-pala-e-sonda-sulle-piste-da-sci-obbligo-del-casco-spostato-fino-ai-18-anni' },
    { id: 'gomme', titolo: 'Sky TG24, winter tyres: when the requirement applies and fines', url: 'https://tg24.sky.it/economia/2022/11/07/obbligo-gomme-invernali' },
    { id: 'euregio', titolo: 'Euregio, avalanche bulletin', url: 'https://avalanche.report/' },
    { id: 'arpav', titolo: 'ARPA Veneto, Dolomites weather and avalanches', url: 'https://www.arpa.veneto.it/' },
    { id: 'meteo-bz', titolo: 'Province of Bolzano weather service', url: 'https://meteo.provincia.bz.it/it' },
    { id: 'meteo-tn', titolo: 'Meteotrentino', url: 'https://www.meteotrentino.it/' },
    { id: 'elisoccorso-tn', titolo: 'ASUIT, helicopter rescue charge', url: 'https://www.asuit.tn.it/servizi/ticket-elisoccorso' },
    { id: 'cai-assicurazioni', titolo: 'CAI (Italian Alpine Club), members\' insurance (mountain rescue)', url: 'https://www.cai.it/assicurazioni/' },
    { id: 'mobilcard', titolo: 'Südtirolmobil, Mobilcard', url: 'https://www.suedtirolmobil.info/it/ticket/mobilcard' },
    { id: 'aci', titolo: 'ACI Global, breakdown service 803.116', url: 'https://www.aciglobal.it/' },
    { id: 'nue', titolo: 'NUE 112, service status by region (Trentino-South Tyrol active, Veneto in progress)', url: 'https://www.112.gov.it/' },
    { id: 'ulss1', titolo: 'ULSS 1 Dolomiti, useful numbers and switchboards', url: 'https://www.aulss1.veneto.it/centralini' },
    { id: 'ulss1-agordo', titolo: 'ULSS 1 Dolomiti, Ospedale di Agordo', url: 'https://www.aulss1.veneto.it/ospedale-di-agordo' },
    { id: 'asdaa', titolo: 'South Tyrol health authority, hospitals', url: 'https://www.asdaa.it/it/ospedali' },
    { id: 'asuit', titolo: 'Trentino integrated university health authority (ASUIT)', url: 'https://www.asuit.tn.it/' },
    { id: 'asuit-canazei', titolo: 'ASUIT, tourist medical clinic in Canazei', url: 'https://www.asuit.tn.it/strutture/ambulatorio-assistenza-medica-ai-turisti-canazei' },
    { id: 'cie', titolo: 'Italian Ministry of the Interior, electronic identity card (CIE, for Italian citizens)', url: 'https://www.cartaidentita.interno.gov.it/' },
    { id: 'altabadia', titolo: 'Alta Badia, lifts', url: 'https://www.altabadia.org/it/' },
    { id: 'valgardena', titolo: 'Dolomites Val Gardena, contacts', url: 'https://www.valgardena.it/it/' },
    { id: 'wiki-coord', titolo: 'Italian Wikipedia, coordinates of the entries', url: 'https://it.wikipedia.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
    ...fontiItalia,
  ],
}
