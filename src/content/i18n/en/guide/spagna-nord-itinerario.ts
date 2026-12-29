import type { Guida } from '@/content/guide/types'

/**
 * PDF guide «Northern Spain in 8 days», English translation of
 * src/content/guide/spagna-nord-itinerario.ts. The story comes from
 * src/content/viaggi/65-spagna-nord-itinerario.md: a trip Rick made with
 * friends, by car; the markdown has no personal anecdotes yet, so the first
 * person is kept only for the facts of the route the text already tells.
 *
 * Entry, consulates and numbers checked on 2 Dec 2026 on Viaggiare Sicuri
 * (Spain country page) and on the consular network of the Consulate General in Madrid.
 * Prices and opening hours from the site's pages (src/content/destinazioni/spagna.ts,
 * November 2026), with the Guggenheim double-checked on its official website.
 *
 * Distances and times: OSRM on OpenStreetMap data, no traffic.
 * Coordinates: OpenStreetMap and the site's pages.
 */

export const guidaSpagnaNordItinerario: Guida = {
  slug: 'spagna-nord-itinerario',
  tripSlug: 'spagna-nord-itinerario',
  paese: 'Spain',
  titolo: 'Northern Spain',
  sottotitolo: 'Eight days by car along the Atlantic coast: San Sebastián, Bilbao, Santillana and Santander, the Costa Verde of Asturias and Santiago de Compostela. Roads, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'A green, cool and rainy Spain: the Basque Country, Cantabria, Asturias and Galicia, where the Ways of St James end. We did the trip by car, with friends, at the end of September 2022, from Bilbao to Santiago, about 750 km of coast, roughly following the Camino del Norte, the coastal route of the Camino.',
    'The thread is the coast and the food: the pintxos of San Sebastián and Bilbao, the cider of Asturias, pulpo á feira in Galicia. Here you will find the legs with kilometres and times, the addresses, opening hours and tickets of each place, the rules for driving and the numbers to keep in your pocket.',
    'The details were double-checked in December 2026. You land in Bilbao and fly home from Santiago: budget for the one-way supplement on the hire car.',
  ],
  cosaInPiu: [
    'A page for each day with legs, kilometres, times and GPS coordinates',
    'The bus from Bilbao airport, one-way car hire, toll motorways and the hi-vis vest',
    'Guggenheim €15, closed on most Mondays; Altamira closed on Mondays',
    'Playa de las Catedrales: low tide and free booking in high season',
    'Consulate General in Madrid and honorary consulates in Bilbao and Oviedo, hospitals along the route',
    'Budget, packing list, a Spanish phrasebook with the Basque and Galician words on the signs',
  ],
  tappe: [
    { nome: 'BIO airport', gps: [43.3011, -2.9106], giorno: 'Day 1', etichetta: 'sopra' },
    { nome: 'San Sebastián', gps: [43.32333, -1.985], giorno: 'Days 1-2', etichetta: 'destra' },
    { nome: 'Zumaia', gps: [43.299, -2.259], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Bilbao', gps: [43.25722, -2.9237], giorno: 'Days 3-4', etichetta: 'sotto' },
    { nome: 'Santillana del Mar', gps: [43.3897, -4.1063], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Santander', gps: [43.4623, -3.81], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Llanes', gps: [43.42, -4.755], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Gijón', gps: [43.5462, -5.663], giorno: 'Day 6', etichetta: 'sopra' },
    { nome: 'Cudillero', gps: [43.563, -6.146], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Playa de las Catedrales', gps: [43.553, -7.157], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Santiago de Compostela', gps: [42.88056, -8.54444], giorno: 'Days 7-8', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'San Sebastián: Parte Vieja, La Concha and Igueldo',
      paginaSito: '/destinazioni/spagna/san-sebastian',
      racconto:
        'We landed in Bilbao and were in San Sebastián in just over an hour. The first afternoon went to the Parte Vieja, between the harbour, the Urumea river and Monte Urgull: the Basilica of Santa María, the Plaza de la Constitución with the numbered balconies from the old bullfighting days, and those with the legs for it climb Urgull. In the evening the first pintxos round: one bar, one speciality, one glass, then move on. On the second day La Concha on foot as far as Ondarreta in the low light, the Igueldo funicular and Chillida\'s Peine del Viento. The afternoon free, or Getaria and Zarautz for grilled fish and txakoli.',
      tratte: [
        { da: 'Bilbao airport (BIO)', a: 'San Sebastián', km: 100, minuti: 75, mezzo: 'direct bus or car', nelMioViaggio: 'about 1 hour 20' },
        { da: 'San Sebastián', a: 'Getaria', km: 25, minuti: 25, nelMioViaggio: 'about half an hour, also by bus' },
      ],
      luoghi: [
        { nome: 'Parte Vieja and Plaza de la Constitución', indirizzo: 'Parte Vieja, Donostia-San Sebastián', biglietto: 'Free; pintxos from about €2-4 each', gps: [43.32361, -1.98489], nota: 'The bars fill up between 20:00 and 22:00. Ask for the house hot pintxo, which is made to order.', fonti: ['osm'] },
        { nome: 'Monte Urgull', indirizzo: 'Climb from the harbour or from the Parte Vieja', biglietto: 'Free', gps: [43.32472, -1.98889], nota: 'A 20-30 minute climb up to the Sacred Heart statue.', fonti: ['osm'] },
        { nome: 'Museo San Telmo', indirizzo: 'Plaza Zuloaga 1, Donostia', orari: 'Tue-Sun 10:00-19:00 from November to March, 10:00-20:00 from April to October; closed on Mondays, 1 and 20 January, 25 December', biglietto: '€10, reduced €4; free on Tuesdays', web: 'santelmomuseoa.eus', gps: [43.32477, -1.9853], nota: 'The refuge for rainy days.', fonti: ['santelmo', 'osm'] },
        { nome: 'Funicular and Monte Igueldo', indirizzo: 'Plaza del Funicular 4, Donostia', orari: 'Day-by-day calendar on the website; shorter hours out of season', biglietto: 'Return €5.50, one way €4', web: 'monteigueldo.es', gps: [43.3207, -2.0093], fonti: ['igueldo', 'osm'] },
        { nome: 'Peine del Viento', indirizzo: 'At the far end of Ondarreta beach', biglietto: 'Free', gps: [43.32177, -2.00567], nota: 'In rough seas the water shoots out of the holes in the paving: keep away from the lower platform.', fonti: ['osm'] },
        { nome: 'Playa de la Concha', indirizzo: 'Paseo de la Concha', biglietto: 'Free', gps: [43.3177, -1.98637], nota: 'At high tide the beach shrinks to a strip: tide times are posted around town.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'San Sebastián, two nights: the Parte Vieja is in the middle of the bars but noisy in the evening, Gros is quieter. The car goes in a garage: parking in town costs money.',
      nota: 'You pick up the pintxo with your hands, eat it standing at the bar and pay at the end, telling the barman what you had. One or two pieces per bar: piling up your plate as at a buffet is not done.',
      costiNoti: ['Bus from Bilbao airport to San Sebastián about €14-17', 'Igueldo funicular €5.50 return', 'A round of 4-5 pintxos with as many glasses about €25-35'],
    },
    {
      numero: 3,
      titolo: 'From the Basque coast to Bilbao: Zumaia and the Casco Viejo',
      paginaSito: '/destinazioni/spagna/bilbao',
      racconto:
        'On the motorway it is just over an hour and a quarter. If you have time, follow the coast to Zumaia, where Itzurun beach is enclosed by the layered cliffs of the flysch: the detour adds a couple of hours. In Bilbao we spent the afternoon in the Casco Viejo, the medieval Siete Calles with the Cathedral of Santiago, the Mercado de la Ribera on the river and, in the evening, the Plaza Nueva, the arcaded square full of bars.',
      tratte: [
        { da: 'San Sebastián', a: 'Zumaia', km: 35, minuti: 34 },
        { da: 'Zumaia', a: 'Bilbao, Casco Viejo', km: 75, minuti: 59 },
        { da: 'San Sebastián', a: 'Bilbao (motorway only)', km: 99, minuti: 76, nelMioViaggio: 'about 1 hour 20 on the toll motorway' },
      ],
      luoghi: [
        { nome: 'Itzurun beach and the flysch', indirizzo: 'Zumaia, Gipuzkoa', biglietto: 'Free', gps: [43.299, -2.259], nota: 'The rock slabs are best seen at low tide.', fonti: ['osm'] },
        { nome: 'Mercado de la Ribera', indirizzo: 'Erribera Kalea, Casco Viejo, Bilbao', orari: 'Stalls closed on Sundays', biglietto: 'Free entry', gps: [43.25552, -2.92299], nota: 'Fish on the ground floor and a pintxos area.', fonti: ['osm'] },
        { nome: 'Plaza Nueva', indirizzo: 'Casco Viejo, Bilbao', biglietto: 'Free', gps: [43.25901, -2.92497], nota: 'On Sunday mornings there is a stamp and coin market under the arcades.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Bilbao, two nights, in the Casco Viejo or the Ensanche. In the Casco Viejo the car goes in a staffed car park.',
    },
    {
      numero: 4,
      titolo: 'Bilbao: the Guggenheim, the Ensanche and the Puente de Vizcaya',
      paginaSito: '/destinazioni/spagna/bilbao',
      racconto:
        'In the morning Frank Gehry\'s Guggenheim on the Nervión: first a walk round the outside with Puppy, Jeff Koons\'s dog made of flowers, and Maman, Louise Bourgeois\'s spider; inside, Richard Serra\'s steel sculptures and the exhibitions, two or three hours. In the afternoon the Ensanche, the 19th-century Bilbao with the Gran Vía and Plaza Moyúa, and the Azkuna Zentroa, the former wine warehouse whose columns are all different. The metro takes you to Portugalete for the Puente de Vizcaya, the 1893 transporter bridge, a UNESCO World Heritage Site.',
      tratte: [{ da: 'Bilbao, centre', a: 'Puente de Vizcaya (Portugalete)', km: 14, minuti: 22, mezzo: 'metro line 2 or car', nelMioViaggio: 'about 20 minutes by metro' }],
      luoghi: [
        { nome: 'Guggenheim Museum Bilbao', indirizzo: 'Abandoibarra Etorbidea 2, Bilbao', orari: 'Tue-Sun 10:00-19:00. Closed on Mondays except some dates (Mondays from 15 June to 7 September, 7 and 28 December); closed on 25 December and 1 January', biglietto: '€15 adults, €7.50 students aged 18-26 and over-65s, free for under-18s. Combined ticket with the Museo de Bellas Artes €20', web: 'guggenheim-bilbao.eus', gps: [43.26883, -2.934], nota: 'The outside and the walk along the ría are free.', fonti: ['guggenheim', 'osm'] },
        { nome: 'Azkuna Zentroa (Alhóndiga)', indirizzo: 'Plaza Arriquíbar 4, Bilbao', biglietto: 'Atrium free', gps: [43.25969, -2.93712], fonti: ['osm'] },
        { nome: 'Puente de Vizcaya', indirizzo: 'Portugalete and Getxo, on the two banks', orari: 'Gondola running continuously; walkway 10:00-20:00 from Easter to October, 10:00-14:00 and 16:00-19:00 from November to Easter', biglietto: 'Gondola €0.60; walkway €11 return', web: 'puente-colgante.com', gps: [43.32306, -3.0169], nota: 'In late 2026 the walkway lift was running on reduced hours because of a fault: check the website.', fonti: ['puente', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in Bilbao.',
      nota: 'The Guggenheim is closed on most Mondays: if the fourth day falls on a Monday, swap it with the afternoon of the third. The Bilbao metro is the easiest way to get around.',
      costiNoti: ['Guggenheim €15', 'Puente de Vizcaya: gondola €0.60, walkway €11'],
    },
    {
      numero: 5,
      titolo: 'Cantabria: Santillana del Mar, Altamira and Santander',
      racconto:
        'First Santillana del Mar, in the morning, while its two cobbled streets are still quiet: at the end, the Romanesque Collegiate Church of Santa Juliana, with its cloister of carved capitals. Two kilometres away is the Altamira museum: the original cave is closed to protect it, and you visit the Neocueva, the replica of the bison ceiling made with Palaeolithic techniques. In the afternoon Santander: the Magdalena peninsula with the royal summer palace, the Sardinero beaches and Renzo Piano\'s Centro Botín on the harbour.',
      tratte: [
        { da: 'Bilbao', a: 'Santillana del Mar', km: 124, minuti: 95, nelMioViaggio: 'Bilbao-Santander about 1 hour 30 to 2 hours' },
        { da: 'Santillana del Mar', a: 'Santander', km: 31, minuti: 29 },
      ],
      luoghi: [
        { nome: 'Altamira Museum and Neocueva', indirizzo: 'Avenida Marcelino Sanz de Sautuola s/n, 39330 Santillana del Mar', orari: 'Closed on Mondays. From May to October Tue-Sat 9:30-20:00, from November to April Tue-Sat 9:30-18:00; Sundays and public holidays 9:30-15:00', biglietto: '€3, reduced €1.50; free for some categories and on some dates', web: 'cultura.gob.es/mnaltamira', gps: [43.3778, -4.1197], nota: 'Places in the Neocueva are limited: book online.', fonti: ['altamira', 'osm'] },
        { nome: 'Collegiate Church of Santa Juliana', indirizzo: 'Plaza de Abad Francisco Navarro, Santillana del Mar', gps: [43.3913, -4.1076], nota: 'The village is closed to cars: park at the entrance.', fonti: ['osm'] },
        { nome: 'Magdalena Peninsula', indirizzo: 'Avenida de la Reina Victoria, Santander', biglietto: 'Park free', gps: [43.4685, -3.7665], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Santander, near the Sardinero or in the centre.',
      nota: 'If the fifth day falls on a Monday Altamira is closed: see Santander first and leave the museum for the next morning.',
      costiNoti: ['Altamira Museum €3'],
    },
    {
      numero: 6,
      titolo: 'From Cantabria to the Costa Verde: Comillas, Llanes and Gijón',
      racconto:
        'We carried on along the Cantabrian coast towards Asturias, on the Autovía del Cantábrico with its exits to the sea: Comillas with Gaudí\'s Capricho and San Vicente de la Barquera, still in Cantabria, are short stops. Past the border, the Asturian Costa Verde begins at Llanes: the Paseo de San Pedro, the grassy path along the cliff, and at the harbour the Cubos de la Memoria, the breakwater blocks painted by Agustín Ibarrola. Then Gijón: the fishermen\'s quarter of Cimadevilla on the headland, Chillida\'s Elogio del Horizonte at the top and San Lorenzo beach. In the evening cider, poured from a height by the waiter, is drunk straight away.',
      tratte: [
        { da: 'Santander', a: 'Comillas', km: 54, minuti: 43 },
        { da: 'Comillas', a: 'San Vicente de la Barquera', km: 11, minuti: 13 },
        { da: 'San Vicente de la Barquera', a: 'Llanes', km: 35, minuti: 28, nelMioViaggio: 'Santander-Llanes about 1 hour 15 to 1 hour 30' },
        { da: 'Llanes', a: 'Gijón', km: 90, minuti: 68, nelMioViaggio: 'about 1 hour 15' },
      ],
      luoghi: [
        { nome: 'Cubos de la Memoria and Paseo de San Pedro', indirizzo: 'Llanes harbour', biglietto: 'Free', gps: [43.4205, -4.7509], fonti: ['osm'] },
        { nome: 'Cimadevilla and Elogio del Horizonte', indirizzo: 'Cerro de Santa Catalina, Gijón', biglietto: 'Free', gps: [43.5462, -5.663], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gijón, in the centre or near San Lorenzo (or Llanes, which is smaller).',
      nota: 'A possible detour to the Picos de Europa: at peak times the road to the Lakes of Covadonga is closed to private cars and you go up by shuttle bus.',
    },
    {
      numero: 7,
      titolo: 'From Asturias to Galicia: Cudillero, Playa de las Catedrales and Santiago',
      paginaSito: '/destinazioni/spagna/santiago-compostela-camino-del-norte',
      racconto:
        'The longest transfer, best broken up. Cudillero, with its colourful houses stepped above the harbour, is a one-hour stop. Just past the Galician border is the Playa de las Catedrales, with rock arches you can only see at low tide. If you want to walk a stretch of the Camino del Norte you can do it here: a day on foot is a taster, the Compostela requires the last 100 km. You reach Santiago in the evening, and the first walk is through the lit-up centre to the Cathedral square.',
      tratte: [
        { da: 'Gijón', a: 'Cudillero', km: 56, minuti: 42 },
        { da: 'Cudillero', a: 'Playa de las Catedrales', km: 91, minuti: 63 },
        { da: 'Playa de las Catedrales', a: 'Santiago de Compostela', km: 185, minuti: 133, nelMioViaggio: 'the whole transfer about 4-5 hours with stops' },
      ],
      luoghi: [
        { nome: 'Cudillero', indirizzo: 'Asturias, western coast', gps: [43.563, -6.146], nota: 'Park at the top, at the entrance to the village: the streets down to the harbour are narrow.', fonti: ['osm'] },
        { nome: 'Playa de las Catedrales (As Catedrais)', indirizzo: 'Ribadeo, Lugo', biglietto: 'Free; free booking compulsory during Holy Week and from July to September', gps: [43.553, -7.157], nota: 'You can only go down onto the sand at low tide: check the tide table the day before. During the booking periods they check the QR code at the entrance.', fonti: ['catedrales', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Santiago, two nights in the old town or just outside. The centre is pedestrianised: the car stays in a car park on the edge.',
    },
    {
      numero: 8,
      titolo: 'Santiago de Compostela and home',
      paginaSito: '/destinazioni/spagna/santiago-compostela-camino-del-norte',
      racconto:
        'Early on the Praza do Obradoiro, when the square is empty and the first pilgrims arrive with their rucksacks. The nave of the Cathedral is free to visit; the Pórtico da Gloria and the rooftops have timed tickets. Then the Mercado de Abastos, where some stalls cook the fish you have just bought, and the Alameda park for the view of the Cathedral. The flight home leaves from Rosalía de Castro airport.',
      tratte: [{ da: 'Santiago, centre', a: 'Santiago airport (SCQ)', km: 18, minuti: 29, mezzo: 'car (drop-off) or bus', nelMioViaggio: 'about twenty minutes by car; the bus from Praza de Galicia about 35 minutes' }],
      luoghi: [
        { nome: 'Santiago Cathedral', indirizzo: 'Praza do Obradoiro, Santiago de Compostela', orari: 'Basilica daily 7:00-21:00 (in summer until 20:30 on Saturdays); entrance through the Praterías door, no rucksacks', biglietto: 'Basilica free', web: 'catedraldesantiago.es', gps: [42.88056, -8.54444], nota: 'The botafumeiro does not swing at every Mass: the calendar is on the Cathedral\'s website.', fonti: ['catedral', 'osm'] },
        { nome: 'Cathedral Museum, Pórtico da Gloria and rooftops', indirizzo: 'Ticket office on Praza do Obradoiro', orari: 'Daily 10:00-20:00, ticket offices until half an hour before; closed 1 and 6 January and 25 July; on 24, 25 and 31 December last entry at 14:00', biglietto: 'Museum €9, Pórtico with audio guide €15, rooftops €15, full visit €23', web: 'visitas.catedraldesantiago.es', gps: [42.88099, -8.54516], nota: 'Timed tickets: book online.', fonti: ['visitas', 'osm'] },
        { nome: 'Mercado de Abastos', indirizzo: 'Rúa das Ameas, Santiago', orari: 'Mon-Sat 8:00-14:00, closed on Sundays', web: 'mercadodeabastosdesantiago.com', gps: [42.87998, -8.54121], fonti: ['abastos', 'osm'] },
        { nome: 'Pilgrim\'s Office', indirizzo: 'Rúa das Carretas 33, Santiago', orari: 'Daily 10:00-19:00; closed 25 December and 1 January', web: 'oficinadelperegrino.com', gps: [42.88207, -8.54689], nota: 'The Compostela is given to those who have walked at least the last 100 km (200 by bike) with a stamped credential.', fonti: ['peregrino', 'osm'] },
      ],
      mangiare: [],
      dormire: 'No overnight stay: flight home.',
      costiNoti: ['Pórtico da Gloria €15', 'Cathedral Museum €9'],
    },
  ],
  mappa: {
    percorso: ['San Sebastián', 'Zumaia', 'Bilbao', 'Santillana', 'Santander', 'Llanes', 'Gijón', 'Cudillero', 'Playa', 'Santiago'],
    legenda: 'Solid line: from San Sebastián to Santiago by car. On the way out you land in Bilbao and go to San Sebastián by bus or car.',
    notaTempi: 'Driving times without traffic (OSRM on OpenStreetMap), without stops. Off the motorway the coast has many bends: the transfers take longer than they look on the map.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: an ID card valid for travel abroad or a passport. Spain is in the EU and Schengen: no visa.', fonti: ['vs'] },
        { voce: 'EES and ETIAS', valore: 'They do not affect Italian citizens moving within Schengen.' },
        { voce: 'Registration', valore: 'Since 2 Dec 2024 accommodation and car hire companies must record the details of guests aged 14 and over, including phone, email and address (Real Decreto 933/2021): at check-in you will be asked for more information than usual.', fonti: ['vs'] },
        { voce: 'Camino', valore: 'If you want the Compostela, walk at least the last 100 km (200 by bike) with a credential stamped along the way.', fonti: ['peregrino'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'EHIC', valore: 'The European Health Insurance Card (EHIC, the Italian TEAM) gives access to the public health service.' },
        { voce: 'Insurance', valore: 'Viaggiare Sicuri recommends a policy covering medical expenses and repatriation.', fonti: ['vs'] },
        { voce: 'Vaccinations', valore: 'None compulsory.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money and phone',
      righe: [
        { voce: 'Currency', valore: 'Euro. Cards almost everywhere; a few coins come in handy in pintxos bars and village car parks.' },
        { voce: 'Pintxos', valore: 'You pay at the end of the round, saying what you had. A round of 4-5 pintxos with as many glasses costs about €25-35 in San Sebastián, a little less in Bilbao.' },
        { voce: 'SIM and eSIM', valore: 'For Italian SIMs, EU roaming works as in Italy: no need for a local SIM.' },
        { voce: 'Dialling codes', valore: 'Spain +34; from Spain to Italy +39.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'Licence and insurance', valore: 'For Italian drivers, the Italian licence is enough and Italian car insurance also covers you in Spain.', fonti: ['vs'] },
        { voce: 'One way', valore: 'Pick-up in Bilbao and drop-off in Santiago: ask for the one-way supplement in the quote. On the first two days in San Sebastián you do not need the car.' },
        { voce: 'Tolls', valore: 'Some motorways are tolled, with booths that take cash and cards: between San Sebastián and Bilbao you pay.', fonti: ['vs'] },
        { voce: 'Hi-vis vest', valore: 'If you get out of a car stopped on the carriageway outside built-up areas, wear the reflective vest.', fonti: ['vs'] },
        { voce: 'Fines and alcohol', valore: 'Motorway limit 120 km/h. If a non-resident does not pay a fine on the spot, the car is impounded until it is paid. Frequent breathalyser checks, especially at weekends: whoever drives does not drink.', fonti: ['vs'] },
        { voce: 'Theft', valore: 'Thefts from cars with foreign number plates are reported near rest areas and petrol stations: leave nothing in view.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate, time, power',
      righe: [
        { voce: 'When', valore: 'June to September, the driest window, with mild temperatures, rarely above 25-27 °C. Atlantic climate: it rains more than in the rest of Spain, in summer too.', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'Same time as Italy, with summer time on the same dates.', fonti: ['vs'] },
        { voce: 'Power', valore: '230 V, type C and F sockets, which take two-pin plugs as in Italy; the Italian three-pin plug (pins in a row) needs an adapter.', fonti: ['prese'] },
        { voce: 'Meal times', valore: 'Lunch from 13:00-14:00 and dinner from 20:00-21:00. Pintxos bars are full from 20:00.' },
      ],
    },
    {
      titolo: 'Safety and etiquette',
      righe: [
        { voce: 'Pickpocketing', valore: 'Petty crime in tourist areas and on public transport, as in other European cities.', fonti: ['vs'] },
        { voce: 'Demonstrations', valore: 'Viaggiare Sicuri advises keeping away from demonstrations, which in San Sebastián and Bilbao are sometimes organised at short notice.', fonti: ['vs'] },
        { voce: 'Languages', valore: 'In the Basque Country signs are in Spanish and Euskera (Basque), in Galicia in Spanish and Galician. Donostia is San Sebastián, A Coruña is La Coruña. Not every Basque likes being called «Spanish».' },
        { voce: 'Albergues', valore: 'If you walk a stretch of the Camino from June to September, book ahead: in small villages the beds run out.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'More Camino (+3-5 days)', valore: 'The stretch between San Sebastián and Bilbao and the Asturian one around Llanes are among the most scenic of the Camino del Norte.' },
        { voce: 'Picos de Europa (+1-2 days)', valore: 'The massif between Cantabria, Asturias and Castile and León, with the Lakes of Covadonga.' },
        { voce: 'Rías Baixas (+1-2 days)', valore: 'The inlets of south-western Galicia beyond Santiago, for the sea and seafood.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies of any kind (operators also speak Italian)', valore: '112', fonti: ['vs'] },
      { voce: 'Italian Consulate General in Madrid, emergency on-call number', valore: '+34 629 842 287 (daily 18:00-22:00; Fridays 16:00-22:00; Saturdays and Sundays 9:00-22:00)', fonti: ['vs'] },
      { voce: 'Italian Consulate General in Madrid, information', valore: '+34 646 437 890 (Mon-Thu 12:00-13:00)', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Consulate General of Italy in Madrid', cosa: 'In charge of the Basque Country, Cantabria, Asturias and Galicia: passports, emergency travel documents, assistance', indirizzo: 'Calle Agustín de Betancourt 3, 28003 Madrid', telefono: '+34 91 210 6912 · emergencies +34 629 842 287 · info.madrid@esteri.it', web: 'consmadrid.esteri.it', stato: 'ufficiale', fonti: ['vs', 'rete'] },
      { nome: 'Honorary Consulate of Italy in Bilbao', cosa: 'Álava, Gipuzkoa and Bizkaia (San Sebastián and Bilbao)', indirizzo: 'Calle Ercilla 14, 2nd floor A, 48009 Bilbao', telefono: 'bilbao.onorario@esteri.it', stato: 'ufficiale', avviso: 'Phone number not published.', fonti: ['rete'] },
      { nome: 'Honorary Vice Consulate of Italy in Oviedo', cosa: 'Asturias and Cantabria. By appointment only, by email, 10:00-13:00', indirizzo: 'Oficinas Municipales del Talud de la Eria, Calle Virgilio Palacio 1, 33013 Oviedo', telefono: 'oviedo.onorario@esteri.it', stato: 'ufficiale', avviso: 'Phone number not published.', fonti: ['rete'] },
      { nome: 'Honorary Vice Consulate of Italy in A Coruña', cosa: 'Galicia', stato: 'ufficiale', avviso: 'In December 2026 the office is listed as closed: for Galicia, write to or call Madrid.', fonti: ['rete'] },
      { nome: 'Embassy of Italy in Madrid', cosa: 'Switchboard; consular services are provided by the Consulate', indirizzo: 'Calle Lagasca 98, 28006 Madrid', telefono: '+34 91 423 3300', web: 'ambmadrid.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospital Universitario Donostia', cosa: 'San Sebastián, public (Osakidetza)', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Universitario Basurto', cosa: 'Bilbao, public (Osakidetza)', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Universitario Marqués de Valdecilla', cosa: 'Santander, public', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Universitario de Cabueñes', cosa: 'Gijón, public', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'Hospital Clínico Universitario de Santiago', cosa: 'Santiago de Compostela, public (Sergas)', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Museums and monuments',
      voci: [
        { nome: 'Museo Guggenheim Bilbao', cosa: 'Tickets and calendar of Monday openings', web: 'guggenheim-bilbao.eus', stato: 'ufficiale', fonti: ['guggenheim'] },
        { nome: 'Museo Nacional y Centro de Investigación de Altamira', cosa: 'Neocueva, bookings', web: 'cultura.gob.es/mnaltamira', stato: 'ufficiale', fonti: ['altamira'] },
        { nome: 'Santiago Cathedral, visits', cosa: 'Museum, Pórtico da Gloria, rooftops', web: 'visitas.catedraldesantiago.es', stato: 'ufficiale', fonti: ['visitas'] },
        { nome: 'Oficina del Peregrino', cosa: 'Compostela and credential', web: 'oficinadelperegrino.com', stato: 'ufficiale', fonti: ['peregrino'] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Pesa', cosa: 'Direct bus from Bilbao airport to San Sebastián', web: 'pesa.net', stato: 'non-provato', avviso: '2026 price not confirmed on the website.', fonti: ['pesa'] },
        { nome: 'Bizkaibus', cosa: 'Line A3247 from Bilbao airport to the centre', web: 'bizkaia.eus/bizkaibus', stato: 'ufficiale', fonti: ['bizkaibus'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Bilbao and Santiago-Italy' },
      { voce: 'Bus from Bilbao airport to San Sebastián', costo: 'about €14-17' },
      { voce: 'Hire car Bilbao-Santiago, about 6 days', nota: 'plus one-way supplement, fuel, tolls and parking' },
      { voce: 'Igueldo funicular', costo: '€5.50' },
      { voce: 'Museo San Telmo', costo: '€10', nota: 'free on Tuesdays' },
      { voce: 'Guggenheim Bilbao', costo: '€15' },
      { voce: 'Puente de Vizcaya', costo: '€0.60 gondola · €11 walkway' },
      { voce: 'Altamira Museum', costo: '€3' },
      { voce: 'Santiago Cathedral', costo: 'free', nota: 'Pórtico da Gloria €15, museum €9' },
      { voce: 'Pintxos, per evening', costo: 'about €25-35' },
      { voce: 'Accommodation, 7 nights', nota: 'San Sebastián is the most expensive stop' },
    ],
    nota: 'Official 2026 prices per adult, except the bus and pintxos, which are indicative. Where there is no figure, there is no checked data.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card or passport', 'European Health Insurance Card (EHIC) and insurance policy', 'Driver\'s licence and credit card', 'Pilgrim\'s credential, if you walk a stretch', 'Bookings for the Guggenheim, Altamira, Pórtico da Gloria and Playa de las Catedrales', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Light rain jacket, in every season', 'A warm layer for the evening', 'Comfortable shoes and a pair of hiking shoes for the coastal paths', 'Swimsuit for La Concha'] },
    { gruppo: 'Car and tech', voci: ['Reflective vest (usually already in the hire car)', 'Phone holder and offline maps', 'Tide app or tide table', 'Power bank'] },
  ],
  lingua: {
    nome: 'Spanish, with Basque and Galician words',
    pronuncia: 'It is read almost as it is written. «j», and «g» before e/i, are aspirated; «z», and «c» before e/i, are said with the tongue between the teeth, like the English «th». In Euskera (Basque) «tx» sounds like the English «ch» and «z» like an «s». The few pronunciations in the notes are spelled the Italian way: «ci» sounds like «ch», «sc» before i or e like «sh», vowels as in Italian, the accent marks the stress.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'buenos días' },
        { it: 'Good afternoon · Good evening', loc: 'buenas tardes · buenas noches' },
        { it: 'Thank you', loc: 'gracias' },
        { it: 'Please', loc: 'por favor' },
        { it: 'Excuse me', loc: 'perdone' },
        { it: 'Do you speak English?', loc: '¿habla inglés?' },
        { it: 'I don\'t understand', loc: 'no entiendo' },
      ],
    },
    {
      gruppo: 'At the pintxos bar',
      frasi: [
        { it: 'What is the house speciality?', loc: '¿cuál es la especialidad de la casa?' },
        { it: 'One of these, please', loc: 'un pintxo de esto, por favor', nota: 'pointing at the counter' },
        { it: 'A glass of txakoli', loc: 'un txakoli', nota: 'ciacolì, the sparkling white of the coast' },
        { it: 'A small draught beer', loc: 'una caña · un zurito', nota: 'zurito is the Basque small beer' },
        { it: 'A glass of cider', loc: 'un culín de sidra', nota: 'in Asturias, poured from a height' },
        { it: 'What do I owe you?', loc: '¿qué le debo?' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    {
      gruppo: 'By car',
      frasi: [
        { it: 'Fill it up, please', loc: 'lleno, por favor' },
        { it: 'Petrol · Diesel', loc: 'gasolina · gasóleo (diésel)' },
        { it: 'Car park', loc: 'aparcamiento · parking' },
        { it: 'Toll booth', loc: 'peaje' },
        { it: 'Where can I park?', loc: '¿dónde puedo aparcar?' },
      ],
    },
    {
      gruppo: 'Basque and Galician on the signs',
      frasi: [
        { it: 'Hi · Goodbye', loc: 'kaixo · agur', nota: 'càiscio, Basque' },
        { it: 'Thank you', loc: 'eskerrik asko', nota: 'eskérrik àsco, Basque' },
        { it: 'Beach', loc: 'hondartza (Basque) · praia (Galician)' },
        { it: 'Exit', loc: 'irteera (Basque) · saída (Galician)' },
        { it: 'Street · Square', loc: 'kalea · plaza (Basque) · rúa · praza (Galician)' },
        { it: 'Thank you', loc: 'grazas', nota: 'Galician' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: '¡socorro!' },
        { it: 'I need a doctor', loc: 'necesito un médico' },
        { it: 'Hospital · A&E (emergency department) · Pharmacy', loc: 'hospital · urgencias · farmacia' },
        { it: 'They have stolen my…', loc: 'me han robado…' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'uno' },
    { it: '2', loc: 'dos' },
    { it: '3', loc: 'tres' },
    { it: '4', loc: 'cuatro' },
    { it: '5', loc: 'cinco' },
    { it: '6', loc: 'seis' },
    { it: '7', loc: 'siete' },
    { it: '8', loc: 'ocho' },
    { it: '9', loc: 'nueve' },
    { it: '10', loc: 'diez' },
    { it: '15', loc: 'quince' },
    { it: '20', loc: 'veinte' },
    { it: '100', loc: 'cien' },
  ],
  pagineSito: [
    { titolo: 'The trip: Northern Spain in 8 days', path: '/viaggi/spagna-nord-itinerario' },
    { titolo: 'Spain, the country page', path: '/destinazioni/spagna' },
    { titolo: 'San Sebastián', path: '/destinazioni/spagna/san-sebastian' },
    { titolo: 'Bilbao', path: '/destinazioni/spagna/bilbao' },
    { titolo: 'Santiago and the Camino del Norte', path: '/destinazioni/spagna/santiago-compostela-camino-del-norte' },
  ],
  nonVerificato: [
    '2026 price of the Pesa bus from Bilbao airport to San Sebastián (€14-17 from the site\'s page; an aggregator gives €16.50)',
    '2026 dates and address of the booking portal for the Playa de las Catedrales (unofficial sources)',
    'Seasonal opening hours of the Altamira museum: the sources consulted do not fully agree',
    'Addresses and phone numbers of the hospitals in San Sebastián, Bilbao, Santander, Gijón and Santiago',
    'Prices of the Bilbao-Santiago one-way car hire and of the tolls',
    'Names of accommodation and restaurants: not noted down on the trip',
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices and opening hours change: before paying, always check the official source.',
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Spain country page (updated 20 Oct 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/ESP' },
    { id: 'rete', titolo: 'Consulate General of Italy in Madrid, consular network', url: 'https://consmadrid.esteri.it/it/chi-siamo/la-rete-consolare/' },
    { id: 'santelmo', titolo: 'San Telmo Museoa', url: 'https://www.santelmomuseoa.eus/' },
    { id: 'igueldo', titolo: 'Monte Igueldo, plan your visit', url: 'https://www.monteigueldo.es/organiza-tu-visita' },
    { id: 'guggenheim', titolo: 'Guggenheim Museum Bilbao, plan your visit', url: 'https://www.guggenheim-bilbao.eus/en/plan-your-visit' },
    { id: 'puente', titolo: 'Puente de Vizcaya', url: 'https://puente-colgante.com/' },
    { id: 'altamira', titolo: 'Spain.info, Museo Nacional y Centro de Investigación de Altamira', url: 'https://www.spain.info/es/lugares-interes/museo-nacional-centro-investigacion-altamira/' },
    { id: 'catedrales', titolo: 'Spain.info, As Catedrais beach', url: 'https://www.spain.info/es/playa/as-catedrais/' },
    { id: 'catedral', titolo: 'Catedral de Santiago', url: 'https://www.catedraldesantiago.es/' },
    { id: 'visitas', titolo: 'Catedral de Santiago, visits', url: 'https://visitas.catedraldesantiago.es/' },
    { id: 'abastos', titolo: 'Mercado de Abastos de Santiago', url: 'https://www.mercadodeabastosdesantiago.com/' },
    { id: 'peregrino', titolo: 'Oficina del Peregrino', url: 'https://oficinadelperegrino.com/' },
    { id: 'pesa', titolo: 'Pesa, Bilbao airport-San Sebastián bus', url: 'https://www.pesa.net/' },
    { id: 'bizkaibus', titolo: 'Bizkaibus', url: 'https://www.bizkaia.eus/bizkaibus' },
    { id: 'prese', titolo: 'WorldStandards, plugs and sockets in Spain', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/spain/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times)', url: 'https://router.project-osrm.org' },
  ],
}
