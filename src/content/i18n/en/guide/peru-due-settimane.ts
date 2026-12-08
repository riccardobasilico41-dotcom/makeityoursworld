import type { Guida, GiornoGuida, LuogoGuida } from '@/content/guide/types'
import { guidaPeru as pe } from './peru-itinerario'

/**
 * English translation of src/content/guide/peru-due-settimane.ts.
 *
 * PDF guide «Peru in two weeks». The story comes from src/content/viaggi/83-peru-due-settimane.md
 * and from src/content/viaggi-dati/peru-due-settimane.ts: it is the Andean part of Rick's long trip
 * (three trips, 2018, 2021, 2024), done from south to north to gain altitude gradually.
 * The first person stays only for what the trip confirms (Machu Picchu at dawn, Huayna Picchu,
 * Lima's food, Santa Catalina, the Cruz del Cóndor, the night on Amantaní, Assunta,
 * Rainbow Mountain and Humantay, the Amazon, Laguna 69).
 *
 * The country sections (entry, Machu Picchu, Boleto, safety, emergencies, phrasebook) and the places
 * already checked come from the Peru guide (checked on 30-31 Oct 2026; the Viaggiare Sicuri page
 * was still the one of 1 Oct 2026 on 2 Dec 2026). In addition, on 2 Dec 2026: official prices and
 * opening hours of Santa Catalina, timetables and fares of the Airport Express Lima, exchange rate of the day.
 *
 * Road: OSRM on OpenStreetMap, free-flowing traffic. Flights, train and boat: straight line.
 * Coordinates: OpenStreetMap (Nominatim), the same as in the Peru guide.
 *
 * The lookups below (g, luogo, the filters on titles and names) use the English strings of
 * ./peru-itinerario, the translation of the long Peru guide.
 */

const g = (n: number): GiornoGuida => pe.giorni.find((x) => x.numero === n)!
const luogo = (n: number, inizio: string): LuogoGuida => g(n).luoghi.find((l) => l.nome.startsWith(inizio))!

const santaCatalina: LuogoGuida = {
  nome: 'Santa Catalina Monastery',
  indirizzo: 'Santa Catalina 301, Cercado (two blocks from the Plaza de Armas)',
  orari: 'Every day 09:00-17:00; Tuesday and Wednesday until 20:00 (ticket office until 19:00). Closed on Good Friday, 25 December and 1 January',
  biglietto: 'Foreign adult 50 soles; ages 7-18 30; free under 7. You can pay by card',
  telefono: '+51 54 221213 · +51 54 221234',
  web: 'santacatalina.org.pe',
  gps: [-16.39519, -71.53656],
  nota: 'The monastery says a visit takes an hour with a guide, 1.5-2 hours on your own. Professional guide extra.',
  fonti: ['santacatalina-prezzi', 'osm'],
}

export const guidaPeruDueSettimane: Guida = {
  ...pe,
  slug: 'peru-due-settimane',
  tripSlug: 'peru-due-settimane',
  titolo: 'Peru in two weeks',
  sottotitolo:
    'Lima, Arequipa and the Colca, Titicaca, Cusco, the Sacred Valley and Machu Picchu: fourteen days gaining altitude one step at a time.',
  verificatoAl: 'December 2026',
  intro: [
    'I have been to Peru three times, in 2018, 2021 and 2024. The full tour takes a month; here I keep the Andean part, the one almost everyone does on their first trip, and which I did twice, in 2018 and 2021, both times in August. Compared with the long trip I reversed the direction: you start in the south and climb gradually, first Arequipa at 2,300 metres, then the Colca, Puno at 3,812 and finally Cusco. Machu Picchu comes at the end, when your body has got used to the altitude.',
    'For each day you will find the legs with kilometres and times, the addresses, the opening hours and tickets of the sites, the coordinates to open on your phone. At the end, the 2026 rules for Machu Picchu, the maths of the Boleto Turístico, the useful numbers and two 3-4 day extensions: the Amazon and Huaraz. The places I stayed have no name because I did not write them down.',
    'I checked the entry rules, Machu Picchu and the Boleto at the end of October 2026; on 2 December I rechecked the Viaggiare Sicuri page, Santa Catalina and the Lima airport bus. Before paying for anything expensive, check the official website.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres and times, PeruRail timetables, GPS coordinates and a QR code to the website page',
    'The climb in altitude day by day: 2,300, over 4,800 at the Colca pass, 3,812, 3,400',
    'The Cusco Boleto Turístico: full or partial, with the maths on this itinerary',
    'Machu Picchu with the 2026 rules: circuits, prices for foreigners, named tickets',
    'Documents, money, altitude, safety and protests from Viaggiare Sicuri and the Foreign Office',
    'Emergency numbers, Italian Embassy and honorary consulate in Cusco, clinics in Cusco and Arequipa',
    'Budget sheet, packing list, Spanish phrasebook with a little Quechua',
  ],
  tappe: [
    { nome: 'Lima', gps: [-12.12178, -77.03042], giorno: 'Days 1-2 · Day 14', etichetta: 'sotto' },
    { nome: 'Arequipa', gps: [-16.39883, -71.53697], giorno: 'Day 3 · Day 5', etichetta: 'sotto' },
    { nome: 'Chivay · Colca', gps: [-15.64168, -71.57306], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Cruz del Cóndor', gps: [-15.61115, -71.90644], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Puno', gps: [-15.84091, -70.02896], giorno: 'Day 6 · Day 8', etichetta: 'sotto' },
    { nome: 'Amantaní', gps: [-15.65722, -69.7182], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Cusco', gps: [-13.51677, -71.97878], giorno: 'Days 9-10 · Day 13', etichetta: 'sotto' },
    { nome: 'Pisac', gps: [-13.42099, -71.85048], giorno: 'Day 11', etichetta: 'destra' },
    { nome: 'Moray · Maras', gps: [-13.32986, -72.19582], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Ollantaytambo', gps: [-13.25867, -72.26364], giorno: 'Days 11-12', etichetta: 'sopra' },
    { nome: 'Machu Picchu', gps: [-13.16434, -72.54501], giorno: 'Days 12-13', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Lima: arrival, historic centre, Miraflores and Barranco',
      paginaSito: '/destinazioni/peru/lima',
      racconto:
        'You land at Jorge Chávez and only take a pre-booked taxi, an app or the official bus: the fake taxi drivers at arrivals are the most concrete risk of the trip. The first evening, a walk along the Malecón in Miraflores, around the Parque del Amor, and early to bed. The next day the historic centre, a UNESCO World Heritage Site, between the Plaza Mayor and the convent of San Francisco with its catacombs. For lunch, the first ceviche at a neighbourhood cevichería: Peruvian food is one of the things I remember most from these trips, and I found it better in Lima than anywhere else. In the afternoon Huaca Pucllana, the pre-Inca pyramid in the middle of Miraflores, and sunset on the Puente de los Suspiros in Barranco. From June to September Lima\'s sky is often covered by a grey haze.',
      tratte: g(1).tratte.filter((t) => !t.a.startsWith('Museo Larco')),
      luoghi: [
        {
          nome: 'Airport Express Lima',
          orari: 'From the airport every hour from 07:00 to 22:00, to Miraflores; luggage included',
          biglietto: 'From 15 soles (about 4 dollars); buy online or at the desk after baggage claim',
          telefono: 'WhatsApp +51 967 761 111',
          web: 'airportexpresslima.com',
          nota: 'To get back to the airport the company recommends leaving at least 4 hours before a domestic flight and 6 before an international one.',
          fonti: ['aelima', 'aelima-orari'],
        },
        ...g(1).luoghi.filter((l) => !l.nome.startsWith('Museo Larco')),
      ],
      mangiare: [],
      dormire: 'Miraflores or Barranco, two nights. Viaggiare Sicuri recommends San Isidro or Miraflores and avoiding the historic centre and Callao in the evening. Hotel name not noted.',
      nota: g(1).nota,
      costiNoti: ['Huaca Pucllana: about 15 soles, closed on Tuesdays (figure from the trip, not checked)'],
    },
    {
      numero: 3,
      titolo: 'Flight to Arequipa, the white city',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        'A morning flight and you land at 2,300 metres, the first step up in altitude: keep the morning light, with plenty of water. The city is built of sillar, the pale volcanic stone, with El Misti in the background. In the afternoon the Santa Catalina Monastery, a small walled city with blue and orange alleys, founded in 1579 and closed to the world for almost four centuries. I did not expect it to be so big, and it is the place in Arequipa that stuck with me most. In the evening the Plaza de Armas with the lit-up cathedral and Arequipa cooking, rocoto relleno and chupe de camarones. The most traditional picanterías often open only at lunchtime.',
      tratte: [
        { da: 'Lima (LIM)', a: 'Arequipa (AQP)', km: 767, minuti: 90, mezzo: 'flight', nelMioViaggio: 'about an hour and a half' },
        { da: 'Arequipa Airport', a: 'Plaza de Armas', km: 9, minuti: 19 },
      ],
      luoghi: [
        luogo(17, 'Alfredo Rodríguez'),
        santaCatalina,
        luogo(13, 'Plaza de Armas'),
      ],
      mangiare: [],
      dormire: 'Arequipa, historic centre around the square. Name not noted.',
      nota: 'This is the evening to book the two-day Colca tour, comparing prices and reviews from several agencies.',
      costiNoti: ['Santa Catalina: 50 soles for foreign adults (about 13 €)'],
    },
    {
      numero: 4,
      titolo: 'Towards the Colca Canyon',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        'You leave for the Colca on a two-day tour or on the scheduled bus to Chivay. It is the first real jump in altitude: the road crosses the Salinas y Aguada Blanca reserve, among vicuñas and alpacas, and at the Patapampa viewpoint, the Mirador de los Andes, it goes over 4,800 metres. At the pass some people get a headache: it usually goes away on the way down to Chivay. A stop at the La Calera hot springs, then the valley with its colonial villages and pre-Inca terraces still under cultivation. You sleep in Chivay, which has more services, or in Cabanaconde, closer to the Cruz del Cóndor. The evenings are cold even in summer.',
      tratte: [{ da: 'Arequipa', a: 'Chivay', km: 151, minuti: 196, nelMioViaggio: 'about 3-4 hours' }],
      luoghi: [luogo(15, 'La Calera')],
      mangiare: [],
      dormire: 'Chivay or Cabanaconde, depending on the tour. Name not noted.',
      nota: 'The day tour from Arequipa costs less, but you leave at 3 in the morning and spend almost all the time on a coach. The Colca tourist ticket is checked along the road and paid in cash.',
      costiNoti: ['Colca tourist ticket: about 70 soles for foreigners (figure from the trip, not checked against an official source)'],
    },
    {
      numero: 5,
      titolo: 'The Cruz del Cóndor and back to Arequipa',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        'An early start for the Cruz del Cóndor: the condors rise on the morning thermals, usually between 8 and 10. It is not guaranteed and the viewing platform is crowded, but when it happens, watching them glide a few metres away is worth the dawn alarm. Along the edge of the canyon there are other viewpoints a few minutes\' walk away, less crowded. On the way back the tours stop at Maca and Yanque, with their colonial stone churches. Back to Arequipa in the afternoon; if there is time, the Museo Santuarios Andinos with the Juanita mummy, an Inca girl sacrificed on Ampato and found in 1995. In the evening, the picantería you skipped two days earlier.',
      tratte: g(15).tratte.filter((t) => t.da !== 'Arequipa'),
      luoghi: [luogo(15, 'Mirador Cruz'), luogo(13, 'Museo Santuarios')],
      mangiare: [],
      dormire: 'Arequipa, historic centre.',
      costiNoti: ['Museo Santuarios Andinos: about 20-30 soles with a compulsory guide (figure from the trip)'],
    },
    {
      numero: 6,
      titolo: 'From Arequipa to Puno, on Titicaca',
      paginaSito: '/destinazioni/peru/lago-titicaca',
      racconto:
        'About six hours by bus with one of the main companies. The road crosses the altiplano between high-altitude lagoons and herds of alpacas and climbs above 4,000 metres before dropping towards the lake. Puno is at 3,812 metres, the highest place you sleep on the whole tour, and altitude sickness is more likely here than in Cusco, even after the Colca. Take the afternoon easy: the Plaza de Armas, the pedestrian Jirón Lima, a coca tea, an early dinner. It is also the evening to confirm the lake tour and withdraw cash: on the islands you need cash in small notes.',
      tratte: [{ da: 'Arequipa', a: 'Puno', km: 272, minuti: 333, mezzo: 'bus', nelMioViaggio: 'about 6 hours' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Puno. Name not noted.',
      nota: 'Viaggiare Sicuri reports recurring protests in the Puno region with road and railway blockades: ask your agency or hotel the day before. I could not find bus timetables and companies on official websites.',
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Titicaca: Uros, Taquile and the night on Amantaní',
      paginaSito: '/esperienze/peru/homestay-amantani',
      racconto:
        'By boat from the port of Puno to the Uros, the floating islands of totora reeds. To be honest: it is a tourist show, an interesting half hour and not much more. Then Taquile, on the UNESCO list for its weaving, with lunch and the view over the Bolivian side of the lake; at almost 4,000 metres take the path slowly. On Amantaní we slept in a family\'s home, we had dinner with them, whatever the family usually cooks for guests, and we climbed to the temple of Pachatata for the sunset. With no heating the night is freezing. The next morning, back on the boat towards Puno: it is the moment on the lake that stuck with me most. In the afternoon, if you have the energy, go to the funerary towers of Sillustani on Lake Umayo.',
      tratte: [{ da: 'Puno', a: 'Sillustani (day 8, optional)', km: 33, minuti: 38 }],
      luoghi: g(11).luoghi,
      mangiare: [],
      dormire: 'Amantaní in a family home (day 7), then Puno (day 8).',
      nota: 'A small useful gift for the household, such as fruit, rice or exercise books for the children, is always welcome. Entry fees to the islands and the totora boat are paid in cash: ask whether they are included. A torch for coming down from Pachatata. The bus to Cusco leaves around 7: have an early dinner.',
      costiNoti: ['Two-day tour with boat, meals and a night with a family: about 65-120 dollars depending on the operator'],
    },
    {
      numero: 9,
      titolo: 'From Puno to Cusco across the altiplano',
      paginaSito: '/destinazioni/peru/cusco',
      racconto:
        'A travel day on the tourist bus instead of the flight from Juliaca. The bus leaves early and stops along the way: the Pukará museum, the La Raya pass over 4,300 metres, the temple of Wiracocha at Raqchi and the church of Andahuaylillas, the «Sistine Chapel of the Andes». Halfway, a buffet lunch, usually included. You reach Cusco, 3,400 metres, in the evening: after Puno the altitude is a little lower and your body copes with it better than arriving by plane from Lima. Take the first evening slowly even if you feel fine.',
      tratte: [
        { da: 'Puno', a: 'Abra La Raya', km: 212, minuti: 250, mezzo: 'tourist bus' },
        { da: 'Abra La Raya', a: 'Raqchi', km: 60, minuti: 67, mezzo: 'tourist bus' },
        { da: 'Raqchi', a: 'Andahuaylillas', km: 80, minuti: 95, mezzo: 'tourist bus' },
        { da: 'Andahuaylillas', a: 'Cusco', km: 41, minuti: 48, mezzo: 'tourist bus', nelMioViaggio: '7-10 hours in all, with the stops' },
      ],
      luoghi: [luogo(10, 'Abra La Raya'), luogo(10, 'Parque Arqueológico de Raqchi'), luogo(10, 'Andahuaylillas')],
      mangiare: [],
      dormire: 'Cusco, historic centre or San Blas, two nights. San Blas is nicer but it is all uphill: with luggage, get the taxi to drop you at the door.',
      costiNoti: ['Puno-Cusco tourist bus: about 45-60 dollars with lunch, to be booked the day before (figure from the trip)'],
      nota: 'Entrance fees along the way are often paid separately: keep a few tens of soles in cash.',
    },
    {
      numero: 10,
      titolo: 'Cusco: Qorikancha, Sacsayhuamán and San Blas',
      paginaSito: '/destinazioni/peru/cusco',
      racconto:
        'The day for the city. The Qorikancha, the temple of the sun on which the conquistadors built Santo Domingo, with the Inca walls still inside the cloister. Then Sacsayhuamán, the fortress above the city with its blocks fitted together without mortar: on foot from the Plaza de Armas it is half an hour of steep climbing, which you feel at this altitude. Today you buy the Boleto Turístico. Lunch at the San Pedro market, between juices at the counter and soups for a few soles; the afternoon in San Blas, the artisans\' quarter. For souvenirs I go to Assunta. In the evening the Plaza de Armas with the cathedral and the Compañía lit up.',
      tratte: g(4).tratte,
      luoghi: [...g(4).luoghi, luogo(3, 'San Blas')],
      mangiare: g(4).mangiare,
      dormire: 'Cusco, second night.',
      nota: 'Give no money to street money changers: they hand out counterfeit notes. If you want to add Rainbow Mountain or Humantay Lake (I did both), book the tour today and fit it in between this day and the next: coming from Puno you are already acclimatised.',
      costiNoti: ['Full Cusco Boleto Turístico: 130 soles (about 34 €), valid for 10 days'],
    },
    {
      numero: 11,
      titolo: 'Sacred Valley: Pisac, Maras and Moray',
      paginaSito: '/destinazioni/peru/valle-sacra',
      racconto:
        'You go down into the Sacred Valley, 500-600 metres lower than Cusco: from here on you sleep better. A car with a driver for the day, with the price agreed the day before. In the morning Pisac: the market and the site on the hill, with the terraces and the ceremonial sector at the top. It is worth driving up to the upper entrance and walking down to the village, where the driver waits. Then the Maras salt pans, thousands of pools used by the same families for generations: for a few years now you look at them from the paths and viewpoints, you can no longer walk between the pools. Not far away, Moray, the circular terraces the Incas used as an agricultural laboratory. You sleep in Ollantaytambo.',
      tratte: [
        { da: 'Cusco', a: 'Pisac', km: 31, minuti: 35 },
        { da: 'Pisac', a: 'Maras salt pans', km: 56, minuti: 73 },
        { da: 'Maras salt pans', a: 'Moray', km: 17, minuti: 29 },
        { da: 'Moray', a: 'Ollantaytambo', km: 23, minuti: 34 },
      ],
      luoghi: [
        luogo(6, 'Parque Arqueológico de Pisaq'),
        luogo(6, 'Pisac market'),
        luogo(7, 'Salineras'),
        luogo(7, 'Conjunto Arqueológico de Moray'),
      ],
      mangiare: [],
      dormire: 'Ollantaytambo, near the station. Name not noted.',
      costiNoti: ['Maras salt pans: about 10-20 soles in cash (figure from the trip)'],
      nota: 'If you have time, add Chinchero, with a weaving workshop run by a women\'s cooperative: it is included in the Boleto.',
    },
    {
      numero: 12,
      titolo: 'Ollantaytambo and the train to Aguas Calientes',
      paginaSito: '/destinazioni/peru/machu-picchu',
      racconto:
        'In the morning, the terraced fortress above Ollantaytambo, the Inca settlement still lived in according to its original layout. It is worth going up early, before the groups from Cusco, and then wandering the lanes where the Inca channels still run along the walls. In the afternoon, the train to Aguas Calientes, about an hour and a half along the Urubamba, with the valley narrowing. I have reached Machu Picchu in three ways: on a five-day trek, by minibus to Hidroeléctrica and then on foot, and by train in economy class. On the Andean tour I reached Aguas Calientes on foot from Hidroeléctrica. Aguas Calientes is a transit town: early dinner, tomorrow the alarm goes off in the dark.',
      tratte: g(8).tratte,
      luoghi: [luogo(6, 'Parque Arqueológico de Ollantaytambo'), ...g(8).luoghi],
      mangiare: [],
      dormire: 'Aguas Calientes, one night. Name not noted.',
      costiNoti: ['Train: 70-500 dollars one way depending on the class (figures from the website)'],
      nota: 'On the train, a small backpack: the rest stays at your hotel in Cusco or in the station left-luggage room. Tickets for the bus to the citadel are bought in town the evening before.',
    },
    {
      numero: 13,
      titolo: 'Machu Picchu at opening time',
      paginaSito: '/esperienze/peru/huayna-picchu',
      racconto:
        'Queue for the first shuttle bus, 25 minutes, or walk up in an hour and a half to two hours on a steep stairway through the woods. The advice that matters more than any other: enter in the first slot. The light is better, and there are forty minutes when the site is almost silent, before the groups. It is the moment I carry with me from Peru. The circuit assigned with the ticket is one-way: take the photos from the high points at the start. I also did Huayna Picchu and it is beautiful, but it has to be booked months ahead and anyone who suffers from vertigo should think hard about it. In the afternoon, the train to Ollantaytambo and the road to Cusco.',
      tratte: g(9).tratte,
      luoghi: g(9).luoghi,
      mangiare: [],
      dormire: 'Cusco, historic centre or San Blas.',
      costiNoti: [
        'Entry: 163 soles for foreign adults (about 43 €), i.e. 152 plus 11 for the SERNANP fee from 1 May 2026; about 211 with Huayna Picchu or Montaña',
        'Shuttle bus: about 24 dollars return (figure from the trip)',
      ],
      nota: 'In 2025 the bus service changed operator: check price and point of sale again on the spot. You cannot go in with tripods, drones or large bags, and you cannot eat inside.',
    },
    {
      numero: 14,
      titolo: 'Flight to Lima and home',
      paginaSito: '/destinazioni/peru/lima',
      racconto:
        'Cusco-Lima flight and connection with the intercontinental flight. Better to take the morning domestic flight and leave a few hours of margin: in Cusco weather delays are not rare. With an evening flight you have a few hours in Lima: the Museo Larco, the country\'s most important collection of pre-Columbian art, is in Pueblo Libre, closer to the airport than Miraflores, and you can see it in a couple of hours. If you have more days, you do not leave from here: the extensions are the Amazon, flying from Cusco to Puerto Maldonado, and Huaraz by night bus from Lima.',
      tratte: [
        { da: 'Cusco (CUZ)', a: 'Lima (LIM)', km: 587, minuti: 84, mezzo: 'flight', nelMioViaggio: 'about an hour and twenty minutes' },
        { da: 'Jorge Chávez Airport', a: 'Museo Larco', km: 11, minuti: 17 },
        { da: 'Museo Larco', a: 'Jorge Chávez Airport', km: 10, minuti: 15 },
      ],
      luoghi: [luogo(3, 'Alejandro Velasco'), luogo(1, 'Museo Larco')],
      mangiare: [],
      dormire: 'Flight home.',
      nota: 'Lima\'s rush-hour traffic makes journeys much longer: leave early for the airport. If you have a domestic flight connecting at Jorge Chávez, check the TUUA, the airport tax that the Foreign Office says is not included in the ticket.',
    },
  ],
  mappa: {
    ...pe.mappa,
    percorso: ['Lima', 'Arequipa', 'Chivay', 'Cruz del', 'Arequipa', 'Puno', 'Amantaní', 'Puno', 'Cusco', 'Pisac', 'Moray', 'Ollantaytambo', 'Machu Picchu', 'Ollantaytambo', 'Cusco'],
    ritorno: ['Cusco', 'Lima'],
    legenda: 'Solid line: the tour from south to north, by road, by boat and by train. Dashed line: the Cusco-Lima flight home. The Lima-Arequipa flight on day 3 opens the tour. Lake outline approximate.',
    notaTempi:
      'Road: OSRM times without traffic, optimistic in the mountains (add 25-40%). Train: PeruRail timetables. Flights: durations given in the trip and by flight search engines. For train, flights and boats the km are as the crow flies.',
    notaTempiFonti: ['osrm', 'perurail-orari', 'kayak-lim-cuz', 'cleartrip-aqp-lim'],
  },
  pass: {
    ...pe.pass!,
    scenari: [
      { situazione: 'You do as in this itinerary: Cusco on day 10, Sacred Valley on days 11 and 12', scelta: 'Full ticket, bought in Cusco on day 10: it covers Sacsayhuamán, Pisac, Moray and Ollantaytambo' },
      { situazione: 'You are not interested in the Cusco museums', scelta: 'Partial Circuito I (Sacsayhuamán) plus partial Circuito III (Sacred Valley, 2 days): 140 soles, more than the full ticket' },
      { situazione: 'You are only interested in the Sacred Valley', scelta: 'Partial Circuito III (70 soles), valid for 2 days: just right for days 11 and 12' },
      { situazione: 'You are a student under 26 with a student card', scelta: 'Full student ticket at 70 soles' },
    ],
  },
  primaDiPartire: [
    ...pe.primaDiPartire.map((s) =>
      s.titolo === 'Money'
        ? {
            ...s,
            righe: s.righe.map((r) =>
              r.voce === 'Currency'
                ? { voce: 'Currency', valore: 'Sol (PEN). The ECB does not publish the sol: crossing the ECB euro-dollar rate of 2 December 2026 (1.0856) with the dollar-sol rate of the same day (about 3.48), 1 € is worth about 3.78 soles. 100 soles is about 26 €.', fonti: ['bce-usd', 'fx-usd-pen'] }
                : r,
            ),
          }
        : s,
    ),
    {
      titolo: 'Altitude day by day',
      righe: [
        { voce: 'Days 1-2', valore: 'Lima, sea level.' },
        { voce: 'Day 3', valore: 'Arequipa, 2,300 metres: an easy morning, plenty of water.' },
        { voce: 'Day 4', valore: 'Patapampa pass over 4,800 metres, night in Chivay. The first real jump.' },
        { voce: 'Day 6', valore: 'Puno, 3,812 metres: the highest night of the tour, a day without exertion.' },
        { voce: 'Day 9', valore: 'La Raya over 4,300 metres by bus, night in Cusco, 3,400.' },
        { voce: 'Days 11-13', valore: 'Sacred Valley and Machu Picchu, lower down: here you sleep better.' },
        { voce: 'If it gets worse', valore: 'A headache and shortness of breath in the first hours are normal. If they get worse, rest; if they do not go away, see a doctor. Viaggiare Sicuri warns that altitude may require oxygen.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'If you have 3-4 more days',
      righe: [
        { voce: 'Amazon', valore: 'After Machu Picchu, a Cusco-Puerto Maldonado flight, a boat to a lodge in the Tambopata reserve, three days with the canopy walkway, Lake Sandoval and dawn at the collpa. Lodge roughly 300-600 dollars for 3 nights all inclusive, plus the SERNANP entry fee. Yellow fever vaccine recommended.', fonti: ['sernanp-tambopata', 'vs'] },
        { voce: 'Huaraz', valore: 'From Lima, the night bus to Huaraz (about 8 hours, main companies), an easy day, Laguna Churup and Laguna 69, which since February 2026 can only be done with SERNANP-authorised agencies. Huascarán Park: 60 soles for 2-3 days.', fonti: ['cds-lima-huaraz', 'gestion-l69', 'sernanp-huascaran'] },
      ],
    },
  ],
  contatti: pe.contatti.map((c) =>
    c.gruppo === 'Getting around'
      ? {
          ...c,
          voci: [
            { nome: 'Airport Express Lima', cosa: 'Official bus Jorge Chávez airport-Miraflores, departures every hour 07:00-22:00', telefono: 'WhatsApp +51 967 761 111', web: 'airportexpresslima.com', stato: 'non-provato', fonti: ['aelima', 'aelima-orari'] },
            { nome: 'Santa Catalina Monastery', cosa: 'Online tickets and professional guide', telefono: '+51 54 221213 · +51 54 221234 · +51 54 221235', web: 'santacatalina.org.pe', stato: 'ufficiale', fonti: ['santacatalina-prezzi'] },
            ...c.voci.filter((v) => !v.nome.startsWith('Cruz del Sur')),
          ],
        }
      : c,
  ),
  budget: {
    righe: [
      { voce: 'Return flights Italy-Lima', nota: 'no direct flights, 18-24 hours with stopovers' },
      { voce: 'Domestic flights Lima-Arequipa and Cusco-Lima', nota: 'cheap if booked in advance' },
      { voce: 'Airport Express Lima', costo: 'from 15 soles one way' },
      { voce: 'Santa Catalina', costo: '50 soles' },
      { voce: '2-day Colca tour' },
      { voce: 'Colca tourist ticket', costo: 'about 70 soles', nota: 'figure from the trip' },
      { voce: 'Museo Santuarios Andinos', costo: 'about 20-30 soles', nota: 'figure from the trip' },
      { voce: 'Arequipa-Puno bus' },
      { voce: 'Titicaca tour with a night on Amantaní', costo: '65-120 dollars', nota: 'depending on the operator' },
      { voce: 'Sillustani', costo: '15 soles' },
      { voce: 'Puno-Cusco tourist bus', costo: 'about 45-60 dollars', nota: 'with lunch, entrance fees extra' },
      { voce: 'Raqchi', costo: '20 soles' },
      { voce: 'Full Cusco Boleto Turístico', costo: '130 soles' },
      { voce: 'Maras salt pans', costo: 'about 10-20 soles' },
      { voce: 'Car with driver in the Sacred Valley', nota: 'price to be agreed' },
      { voce: 'Train to Machu Picchu', costo: '70-500 dollars one way', nota: 'depending on the class' },
      { voce: 'Machu Picchu shuttle bus', costo: 'about 24 dollars return' },
      { voce: 'Machu Picchu, citadel', costo: '163 soles', nota: 'about 211 with Huayna Picchu or Montaña' },
      { voce: 'Museo Larco', costo: '50 soles', nota: 'online discount' },
      { voce: 'Hotels (13 nights)' },
      { voce: 'Meals' },
      { voce: 'SIM, tips and souvenirs (Assunta in Cusco)' },
    ],
    nota: 'The figures are the official fees found between October and December 2026 or those given in the trip, marked as such. You fill in the empty rows: my notes do not have the prices of flights, accommodation and agencies.',
    cambio: 'Exchange rate of 2 December 2026: 1 € ≈ 3.78 soles (ECB euro-dollar 1.0856 times dollar-sol 3.48). 100 soles is about 26 €; the 163 for Machu Picchu about 43 €.',
    cambioFonti: ['bce-usd', 'fx-usd-pen'],
  },
  pagineSito: [
    { titolo: 'The trip: Peru in 14 days', path: '/viaggi/peru-due-settimane' },
    { titolo: 'Peru, the country page', path: '/destinazioni/peru' },
    { titolo: 'Arequipa and the Colca', path: '/destinazioni/peru/arequipa-colca' },
    { titolo: 'Lake Titicaca', path: '/destinazioni/peru/lago-titicaca' },
    { titolo: 'Cusco', path: '/destinazioni/peru/cusco' },
    { titolo: 'Machu Picchu: how to get there', path: '/destinazioni/peru/machu-picchu' },
    { titolo: 'A night with a family on Amantaní', path: '/esperienze/peru/homestay-amantani' },
    { titolo: 'The long trip: Peru in 31 days', path: '/viaggi/peru-itinerario' },
  ],
  consultate:
    'Consulted between 30 October and 2 December 2026. Prices and timetables change: before paying, always check the official source.',
  nonVerificato: [
    'Huaca Pucllana (15 soles, closed on Tuesdays), Colca ticket (70 soles), Museo Santuarios Andinos (20-30 soles), Maras salt pans: figures from the trip, no official source reachable',
    'Official opening hours of the Boleto Turístico sites (COSITUC does not publish them)',
    'Price and timetable of the Machu Picchu shuttle bus after the change of operator',
    'Timetables and prices of the Arequipa-Puno and Puno-Cusco buses and of the Colca and Titicaca tours: the companies only show them when you book',
    'Coordinates of Patapampa, Maca, Yanque, Pukará and the port of Puno: the geocoding services were not responding on 2 December',
    'The euro-sol exchange rate: the ECB does not publish the sol, the value is a cross with a market rate',
    '2026 fees for Raqchi and Sillustani: I used the Ministry of Culture\'s 2025 table',
    'Address and phone number of Assunta in Cusco; names of accommodation and agencies: not in my notes',
  ],
  fonti: [
    ...pe.fonti,
    { id: 'santacatalina-prezzi', titolo: 'Santa Catalina Monastery, opening hours and prices', url: 'https://santacatalina.org.pe/horarios-y-precios' },
    { id: 'aelima', titolo: 'Airport Express Lima, official website', url: 'https://www.airportexpresslima.com/' },
    { id: 'aelima-orari', titolo: 'Airport Express Lima, timetables', url: 'https://www.airportexpresslima.com/timetables/' },
    { id: 'bce-usd', titolo: 'European Central Bank, EUR/USD exchange rate of 2 Dec 2026 (1.0856)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A' },
    { id: 'fx-usd-pen', titolo: 'Currency API (fawazahmed0), USD/PEN exchange rate of 2 Dec 2026', url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026-12-02/v1/currencies/usd.json' },
  ],
}
