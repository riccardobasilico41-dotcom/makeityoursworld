import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from '@/content/guide/types'

/**
 * English translation of src/content/guide/lofoten-estate-2025.ts.
 *
 * PDF guide «Lofoten in 7 days» (July 2025). The story comes from
 * src/content/viaggi/01-lofoten-estate-2025.md, a trip Rick made
 * from 6 to 13 July 2025: the first person is his.
 *
 * Documents, embassy, phone numbers, hospitals, prices and ferries checked on
 * the web on 2 Dec 2026 (Viaggiare Sicuri, official sites of museums and operators,
 * ferry price lists). ECB exchange rate of 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap, taken from the site's pages where available.
 *
 * The country sections (documents, money, emergencies, phrasebook) are exported
 * below and reused by the Tromsø guide.
 */

/* ------------------------------------------------------------------ */
/* Shared Norway sections (also used by tromso.ts)                     */
/* ------------------------------------------------------------------ */

export const fontiNorvegia: FonteGuida[] = [
  { id: 'vs-no', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Norway country page (updated 18 Aug 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/NOR.json' },
  { id: 'amb-oslo', titolo: 'Embassy of Italy in Oslo', url: 'https://amboslo.esteri.it/it/' },
  { id: 'bce', titolo: 'European Central Bank, reference exchange rates (2 Dec 2026)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'yr', titolo: 'Yr (Norwegian Meteorological Institute), forecasts', url: 'https://www.yr.no/' },
  { id: 'varsom', titolo: 'Varsom, avalanche bulletins and warnings', url: 'https://varsom.no/en/' },
  { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
]

export const documentiNorvegia: RigaTabella[] = [
  { voce: 'Document', valore: 'For Italian citizens: passport or Italian electronic ID card (CIE), valid for the whole stay. At a bank or for a bank transfer you may need the passport.', fonti: ['vs-no'] },
  { voce: 'Visa', valore: 'Not needed for Italian citizens. Norway is not in the EU but it is in the Schengen area.', fonti: ['vs-no'] },
  { voce: 'EES and ETIAS', valore: 'The EES system (fingerprints and photo at the border) is active but only registers non-EU citizens: for an Italian nothing changes. ETIAS is not active yet.' },
  { voce: 'Svalbard', valore: 'It is outside Schengen: anyone going there goes through border checks and must have health insurance, because the EHIC (TEAM) card is not valid there.', fonti: ['vs-no'] },
  { voce: 'Customs', valore: 'Cash up to 25,000 NOK without declaration. Duty-free goods up to 6,000 NOK. Alcohol very limited: 1 litre of spirits and 1.5 litres of wine, or the alternative allowances on toll.no.', fonti: ['vs-no'] },
]

export const saluteNorvegia: RigaTabella[] = [
  { voce: 'Healthcare', valore: 'Good-quality facilities. With the European Health Insurance Card (EHIC, TEAM in Italy) you get urgent care in the public system. A policy covering medical expenses and repatriation is still worth having.', fonti: ['vs-no'] },
  { voce: 'Vaccines', valore: 'None required or specifically recommended.', fonti: ['vs-no'] },
  { voce: 'Medicines', valore: 'The lists of prescription medicines differ from Italy\'s: bring a spare supply of whatever you take.', fonti: ['vs-no'] },
  { voce: 'Out-of-hours doctor', valore: 'For non-serious problems call 116 117 (legevakt): they tell you where to go.', fonti: ['vs-no'] },
]

export const soldiNorvegia: RigaTabella[] = [
  { voce: 'Currency', valore: 'Norwegian krone (NOK). On 2 December 2026, 1 € was worth 10.68 NOK: 100 NOK is about 9.40 €.', fonti: ['bce', 'vs-no'] },
  { voce: 'Cards', valore: 'An almost cashless country: you pay by card even for a coffee or the ferry. Visa and Mastercard accepted everywhere.', fonti: ['vs-no'] },
  { voce: 'Cash', valore: 'A few hundred kroner for the small places along the road that only take cash or Norwegian apps (Vipps).' },
  { voce: 'Alcohol', valore: 'Supermarkets only sell drinks up to 4.7%, with limited hours; wine and spirits only at the state-run Vinmonopolet shops. Drinking alcohol outdoors is generally forbidden.', fonti: ['vs-no'] },
  { voce: 'Tipping', valore: 'Not compulsory. For good service at a restaurant people round up or leave 5-10%.' },
]

export const telefonoNorvegia: RigaTabella[] = [
  { voce: 'Time zone', valore: 'Same time as Italy, daylight saving included (same dates).', fonti: ['vs-no'] },
  { voce: 'Roaming', valore: 'Norway is in the European Economic Area: with an Italian (EU) SIM, roaming works as it does in Italy, within the limits of your plan. No need for a local SIM.', fonti: ['vs-no'] },
  { voce: 'Dialling codes', valore: 'To call Norway +47 (0047); from Norway to Italy 0039.', fonti: ['vs-no'] },
  { voce: 'Power', valore: '230 V, type C and F sockets like Schuko: flat Italian plugs fit, for Italian plugs with three pins in a row (type L) you need an adapter.' },
  { voce: 'Weather', valore: 'Reliable forecasts are on yr.no (also an app).', fonti: ['yr', 'vs-no'] },
]

export const guidaNorvegia: RigaTabella[] = [
  { voce: 'Driving licence', valore: 'An Italian licence is enough.', fonti: ['vs-no'] },
  { voce: 'Drink-driving', valore: 'Limit 0.2 per mille: in practice zero. Arrest, licence withdrawal and very heavy fines.', fonti: ['vs-no'] },
  { voce: 'Speed', valore: 'Usually 30-50 km/h in towns, 60-80 outside, 80-100 on main roads. Frequent checks and fines up to about 1,000 €.', fonti: ['vs-no'] },
  { voce: 'Rules', valore: 'Dipped headlights on during the day too. Holding a phone is forbidden. Watch out for moose and reindeer signs: if you hit an animal, report it on 175.', fonti: ['vs-no'] },
  { voce: 'Diesel', valore: 'Do not fill up at the farm-diesel pumps: frequent checks and very high fines.', fonti: ['vs-no'] },
  { voce: 'Tolls', valore: 'Roads, tunnels and ferries are paid through AutoPASS: rental cars have the tag and the rental company charges the passages afterwards, often with a fee. Ask about it at pick-up.' },
  { voce: 'Road information', valore: '175, 24 hours a day.', fonti: ['vs-no'] },
]

export const sicurezzaNorvegia: RigaTabella[] = [
  { voce: 'Crime', valore: 'Very low. Normal care in stations, airports and crowded attractions.', fonti: ['vs-no'] },
  { voce: 'Mountains', valore: 'The real risks are weather and terrain. Before a hike check the forecast, tell your accommodation where you are going and when you will be back, and do not go alone to rough places.', fonti: ['vs-no'] },
  { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app.', fonti: ['vs-no'] },
  { voce: 'Laws to know', valore: 'Severe penalties for drugs, even for personal use. Any physical violence against children, even an «educational» slap, is a crime and gets reported.', fonti: ['vs-no'] },
]

export const numeriEmergenzaNorvegia: RigaTabella[] = [
  { voce: 'Police', valore: '112', fonti: ['vs-no'] },
  { voce: 'Fire brigade', valore: '110', fonti: ['vs-no'] },
  { voce: 'Ambulance, serious medical emergencies', valore: '113', fonti: ['vs-no'] },
  { voce: 'Out-of-hours doctor (legevakt), non-serious cases', valore: '116 117', fonti: ['vs-no'] },
  { voce: 'Road information', valore: '175', fonti: ['vs-no'] },
  { voce: 'NAF roadside assistance', valore: '08505', fonti: ['vs-no'] },
]

export const ambasciataOslo: ContattoGuida = {
  nome: 'Embassy of Italy in Oslo',
  cosa: 'Italian embassy and consular office for all of Norway',
  indirizzo: 'Inkognitogata 7, 0258 Oslo',
  telefono: '+47 23 08 49 00 · out-of-hours emergencies +47 92 42 42 70 · ambasciata.oslo@esteri.it · consolato.oslo@esteri.it',
  web: 'amboslo.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-no', 'amb-oslo'],
}

export const linguaNorvegia: Guida['lingua'] = {
  nome: 'Norwegian (bokmål)',
  pronuncia: 'Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), «sci» sounds like «sh», and the accent marks the stressed syllable. «å» is read like an open «o», «ø» like the French «eu», «æ» like an open «e», «y» like the French «u» (written «ü» here), «j» like the «y» in «yes». Almost everyone speaks excellent English.',
}

export const frasarioNorvegia: Guida['frasario'] = [
  {
    gruppo: 'Greetings and courtesy',
    frasi: [
      { it: 'Hi', loc: 'hài', scritto: 'Hei' },
      { it: 'Good morning', loc: 'gu mòrn', scritto: 'God morgen' },
      { it: 'Goodbye', loc: 'hà de', scritto: 'Ha det' },
      { it: 'Thank you · thanks a lot', loc: 'tak · tùsen tak', scritto: 'Takk · Tusen takk' },
      { it: 'Please', loc: 'vèr so snil', scritto: 'Vær så snill' },
      { it: 'Here you are (handing something over)', loc: 'vèr so gu', scritto: 'Vær så god' },
      { it: 'Excuse me', loc: 'ùn-sciül', scritto: 'Unnskyld' },
      { it: 'Yes · no', loc: 'ia · nài', scritto: 'Ja · Nei' },
      { it: 'Do you speak English?', loc: 'snàkker dü èngelsk?', scritto: 'Snakker du engelsk?' },
    ],
  },
  {
    gruppo: 'Getting around and driving',
    frasi: [
      { it: 'Where is…?', loc: 'vur ær…?', scritto: 'Hvor er…?' },
      { it: 'Ferry', loc: 'fèr-ie', scritto: 'ferje' },
      { it: 'Parking', loc: 'parkéring', scritto: 'parkering' },
      { it: 'Road closed', loc: 'stengt vài', scritto: 'stengt vei' },
      { it: 'Toilet', loc: 'tu-alètt', scritto: 'toalett' },
      { it: 'How much is it?', loc: 'va kòster de?', scritto: 'Hva koster det?' },
      { it: 'Can I pay by card?', loc: 'kan iài betàle me kort?', scritto: 'Kan jeg betale med kort?' },
    ],
  },
  {
    gruppo: 'At the table',
    frasi: [
      { it: 'The bill, please', loc: 'kan iài fo ràining-en?', scritto: 'Kan jeg få regningen?' },
      { it: 'Tap water', loc: 'van fra spring-en', scritto: 'vann fra springen', nota: 'good everywhere, often free at the table' },
      { it: 'Cheers!', loc: 'skol', scritto: 'Skål!' },
      { it: 'Fish · salmon · cod', loc: 'fisk · laks · tòshk', scritto: 'fisk · laks · torsk' },
      { it: 'Cinnamon roll', loc: 'kanéil-bolle', scritto: 'kanelbolle' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Help!', loc: 'ielp!', scritto: 'Hjelp!' },
      { it: 'Call an ambulance', loc: 'ring ètter ambulànse', scritto: 'Ring etter ambulanse' },
      { it: 'I need a doctor', loc: 'iài trènger lèghe', scritto: 'Jeg trenger lege' },
      { it: 'Hospital · out-of-hours doctor', loc: 'süke-hüs · lèghe-vakt', scritto: 'sykehus · legevakt' },
    ],
  },
]

export const numeriNorvegia: FraseGuida[] = [
  { it: '1', loc: 'en', scritto: 'en' },
  { it: '2', loc: 'tu', scritto: 'to' },
  { it: '3', loc: 'tre', scritto: 'tre' },
  { it: '4', loc: 'fìre', scritto: 'fire' },
  { it: '5', loc: 'fem', scritto: 'fem' },
  { it: '10', loc: 'ti', scritto: 'ti' },
  { it: '20', loc: 'ciùe', scritto: 'tjue' },
  { it: '50', loc: 'fèmti', scritto: 'femti' },
  { it: '100', loc: 'hùndre', scritto: 'hundre' },
  { it: '1,000', loc: 'tùsen', scritto: 'tusen' },
]

/* ------------------------------------------------------------------ */
/* Lofoten guide                                                       */
/* ------------------------------------------------------------------ */

export const guidaLofotenEstate2025: Guida = {
  slug: 'lofoten-estate-2025',
  tripSlug: 'lofoten-estate-2025',
  paese: 'Norway',
  titolo: 'Lofoten',
  sottotitolo: 'Seven days of polar summer from Oslo to the Lofoten: Trollfjord by RIB boat, Reinebringen, Bunes beach, Å and two fixed bases. Ferries, roads, prices and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I travelled around the Lofoten from 6 to 13 July 2025, with friends: a flight to Oslo, a domestic flight to Bodø, a rental car and a few ferries. Two fixed bases, Svolvær and a rorbu in Nesland, to head out from every day.',
    'What stayed with me most from that trip is the light: in July the midnight sun never sets. Then the roads between fjords and mountains, where I realised the real journey was behind the wheel. And the bay of Reine, where I could not find a better word than «wow».',
    'Here you will find the legs with kilometres and times, the ferries to book, addresses, opening hours and prices of the places, the numbers to keep in your pocket. I rechecked everything in December 2026: many summer timetables change every year, so check the websites before you leave.',
  ],
  cosaInPiu: [
    'Every leg with kilometres and times, every place with opening hours, ticket and a QR code for the map',
    'Bognes-Lødingen, Reine-Vindstad and Moskenes-Bodø ferries: what they cost, when to book, how early to arrive',
    'Checked prices: Trollfjord by RIB 1,195 NOK, Bodø-Moskenes 605 NOK plus 250 for the booking, Flytoget 276 NOK',
    'Italian Embassy in Oslo and Italian consular agency in Svolvær, out-of-hours doctors and hospitals from Oslo to Gravdal',
    'Budget, packing list for a cold July, Norwegian phrasebook with pronunciation',
  ],
  tappe: [
    { nome: 'Bodø', gps: [67.2877, 14.3677], giorno: 'Day 2 · Day 7', etichetta: 'sinistra' },
    { nome: 'Kjerringøy', gps: [67.5195, 14.7643], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Bognes', gps: [68.2482, 15.881], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Lødingen', gps: [68.4136, 15.9935], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Svolvær', gps: [68.23215, 14.57516], giorno: 'Days 2-3', etichetta: 'sotto' },
    { nome: 'Trollfjord', gps: [68.3628, 14.9361], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Henningsvær', gps: [68.1529, 14.2008], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Borg · Lofotr', gps: [68.24399, 13.75686], giorno: 'Day 4', etichetta: 'sopra' },
    { nome: 'Leknes', gps: [68.1477, 13.6116], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Nesland', gps: [68.0336, 13.3045], giorno: 'Days 4-6', etichetta: 'destra' },
    { nome: 'Ramberg', gps: [68.0962, 13.23793], giorno: 'Days 4-5', etichetta: 'sopra' },
    { nome: 'Bunes', gps: [67.97767, 12.96349], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Reine', gps: [67.9325, 13.0888], giorno: 'Days 4-5', etichetta: 'destra' },
    { nome: 'Å', gps: [67.8814, 12.9821], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Moskenes', gps: [67.8998, 13.0438], giorno: 'Day 7', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Oslo',
      paginaSito: '/destinazioni/norvegia/oslo',
      racconto:
        'We landed at Gardermoen around lunchtime and after about twenty minutes on the Flytoget we were in the centre; the Citybox is a five-minute walk from Oslo S. The afternoon was one long walk: the gardens of the Royal Palace, the Aker Brygge waterfront, Renzo Piano\'s Astrup Fearnley museum and finally the Opera House, where we climbed onto the roof to look at the city and the sea. At the café inside, a hot tea was very welcome, even in July. Dinner at Rorbua, in Aker Brygge: Norwegian food, generous portions, wood everywhere.',
      tratte: [
        { da: 'Oslo-Gardermoen Airport', a: 'Oslo S', km: 49, minuti: 19, mezzo: 'Flytoget train', nelMioViaggio: 'about twenty minutes' },
      ],
      luoghi: [
        { nome: 'Flytoget, the airport train', orari: 'A train every 10 minutes, about 19 minutes to the centre', biglietto: '276 NOK adults to Oslo S; under 16s free with an adult, students, 16-20 year olds and over 67s half price', web: 'flytoget.no', nota: 'You pay with the app or by tapping a contactless card on the reader at the station. Vy regional trains run the same route in a little more time and cost less: the typical mistake is paying for the Flytoget without realising it.', fonti: ['flytoget'] },
        { nome: 'Oslo Opera House, the roof', indirizzo: 'Kirsten Flagstads plass 1, Oslo', gps: [59.9075, 10.7522], nota: 'You can walk on the roof for free, at any time.', fonti: ['osm'] },
        { nome: 'Aker Brygge and Astrup Fearnley', gps: [59.90667, 10.72139], nota: 'Waterfront with restaurants; the museum is in Tjuvholmen, at the end of the pier.', fonti: ['osm'] },
        { nome: 'Royal Palace and gardens', gps: [59.91722, 10.7275], nota: 'The palace park is open and free.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Rorbua', cosa: 'Traditional Norwegian food, generous portions, average prices for Oslo. Book ahead in summer', indirizzo: 'Aker Brygge, Oslo', stato: 'usato', fonti: [] },
      ],
      dormire: 'Citybox Hotel Oslo, a 5-minute walk from Oslo S: automatic check-in, basic and clean rooms. Ask for a room on the inner side, the ones facing the street hear the tram.',
      costiNoti: ['Flytoget 276 NOK one way'],
    },
    {
      numero: 2,
      titolo: 'Oslo, Bodø and the road to Svolvær',
      paginaSito: '/destinazioni/norvegia/bodo',
      racconto:
        'We left before dawn on the first Flytoget, and the flight to Bodø landed in the morning. After picking up the car, a walk around the centre and the harbour; for a view from above there is Nyholms Fort, ten minutes away. We got lunch at Bryggerikaia, «mega-stuffed» sandwiches, and ate it at the viewpoint. Then three and a quarter hours of driving to Bognes, with two stops: the Kate Koisk Husflid café on the lake and the Mørsvikbotn service station. Ferry to Lødingen and an hour and forty minutes by car to Svolvær, arriving in the evening. Dinner at Bacalo, average.',
      tratte: [
        { da: 'Oslo S', a: 'Oslo-Gardermoen Airport', km: 49, minuti: 19, mezzo: 'Flytoget train' },
        { da: 'Oslo-Gardermoen', a: 'Bodø', km: 800, minuti: 90, mezzo: 'domestic flight', nelMioViaggio: 'in Bodø by mid-morning' },
        { da: 'Bodø Airport', a: 'Bognes', km: 226, minuti: 231, nelMioViaggio: 'about 3 and a quarter hours' },
        { da: 'Bognes', a: 'Lødingen', km: 20, minuti: 60, mezzo: 'ferry' },
        { da: 'Lødingen', a: 'Svolvær', km: 102, minuti: 101, nelMioViaggio: 'about an hour and forty minutes' },
      ],
      luoghi: [
        { nome: 'Bognes-Lødingen ferry (Torghatten Nord)', biglietto: 'Car up to 6 m 187 NOK (electric 131), passengers and foot passengers free (2026 price list)', web: 'torghatten.no', gps: [68.2482, 15.881], nota: 'About an hour\'s crossing. No booking: boarding is first come, first served and the fare goes through AutoPASS or is paid on board. Be at the pier 40 minutes early.', fonti: ['ferge-bognes', 'torghatten'] },
        { nome: 'Bodø Airport', gps: [67.2692, 14.3653], nota: 'Car rental is in the terminal; the centre is 1.5 km away.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Bryggerikaia', cosa: '«Mega-stuffed» takeaway sandwiches, opens mid-morning', indirizzo: 'Bodø, on the harbour', stato: 'usato', fonti: [] },
        { nome: 'Kate Koisk Husflid', cosa: 'Café with a view over a lake. Cash only (NOK or euros) or a Norwegian app, no toilet', stato: 'usato', fonti: [] },
        { nome: 'Mørsvikbotn Handel', cosa: 'Service station with a free toilet and a small lake in front', indirizzo: 'Mørsvikbotn', stato: 'usato', fonti: [] },
        { nome: 'Bacalo', cosa: 'Dinner in Svolvær, average', indirizzo: 'Svolvær', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nordis Apartment, Svolvær, two nights: apartment with a view of the harbour, big windows, terrace and kitchenette.',
      nota: 'This is the longest day of the trip. If your flight arrives late, break the journey in Bodø and take the ferry the next morning.',
      costiNoti: ['Bognes-Lødingen ferry 187 NOK for the car'],
    },
    {
      numero: 3,
      titolo: 'Trollfjord by RIB boat and Henningsvær',
      paginaSito: '/esperienze/norvegia/trollfjord-rib',
      racconto:
        'Breakfast at Kringla, an excellent bakery near the apartments. Then the first real thrill of the Lofoten: Lofoten Explorer\'s RIB boat to the Trollfjord, two hours in the crew\'s thermal suits, friendly guides and sea eagles a few metres from the boat. It is one of the best things of the whole trip. In the afternoon Henningsvær: lunch at Fiskekrogen on the canal, the famous football pitch (it looks much better from a drone than in person) and Festvågtind, more technical than Reinebringen. In the evening Paleo Arctic, the best restaurant of the whole trip.',
      tratte: [
        { da: 'Svolvær', a: 'Henningsvær', km: 25, minuti: 30, nelMioViaggio: 'half an hour' },
        { da: 'Henningsvær', a: 'Svolvær', km: 25, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Lofoten Explorer, Trollfjord & Sea Eagle Safari', indirizzo: 'Svolvær harbour', biglietto: '1,195 NOK adults, 950 NOK children', web: 'lofoten-explorer.no', gps: [68.23215, 14.57516], nota: 'About 2 hours. They provide a flotation suit, gloves, hat, life jacket, boots and goggles. In summer places sell out: book before you leave. I would add glove liners and a hat of your own.', fonti: ['lofex', 'osm'] },
        { nome: 'Henningsvær football pitch', gps: [68.1525, 14.19723], nota: 'Paid parking at the entrance to the village.', fonti: ['osm'] },
        { nome: 'Festvågtind', gps: [68.17806, 14.22527], nota: 'Start from the car park on the road before Henningsvær: about 3 km and 500 m of elevation gain, about 3 hours up and down. Rock and sandy ground: you need shoes with a sole that grips. After 40 minutes there is a small lake: to the right an easy viewpoint, to the left the summit.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kringla Bakeri & Konditori', cosa: 'Bakery for breakfast, near the apartments', indirizzo: 'Torget 21, 8300 Svolvær', stato: 'usato', fonti: [] },
        { nome: 'Fiskekrogen', cosa: 'Fish on the canal. Book and ask for a window table', indirizzo: 'Henningsvær', stato: 'usato', fonti: [] },
        { nome: 'Paleo Arctic', cosa: 'The best of the trip: a bit pricier than average, clearly superior quality. Book ahead', indirizzo: 'Svolvær', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nordis Apartment, Svolvær.',
      costiNoti: ['Trollfjord by RIB 1,195 NOK per person'],
    },
    {
      numero: 4,
      titolo: 'Lofotr, Reinebringen and Nesland',
      paginaSito: '/esperienze/norvegia/reinebringen',
      racconto:
        'A full tank of petrol and 55 minutes to the Viking Museum in Borg: an introductory film, a well-curated exhibition and the reconstructed longhouse. Outside you can try archery and axe throwing; I skipped it, between the cold and the queues. Lunch at DIGG in Leknes, simple and good. In the early afternoon Reine and Reinebringen: 1,978 stone steps laid by Nepalese Sherpas, 448 metres of elevation gain over 1.1 km. Easy but tiring: it took me an hour and fifty minutes in all, 45 minutes up, half an hour at the top and half an hour down. The view is worth it, but only with clear skies. My memory: we got really lucky, it was sunny with a very strong wind, and the next day the rain came. Dinner at Ramberg Resort and a walk on the beach.',
      tratte: [
        { da: 'Svolvær', a: 'Lofotr Viking Museum (Borg)', km: 56, minuti: 62, nelMioViaggio: '55 minutes' },
        { da: 'Borg', a: 'Leknes', km: 13, minuti: 17 },
        { da: 'Leknes', a: 'Reine', km: 57, minuti: 60 },
        { da: 'Reine', a: 'Ramberg', km: 26, minuti: 30 },
        { da: 'Ramberg', a: 'Nesland', km: 15, minuti: 18 },
      ],
      luoghi: [
        { nome: 'Lofotr Viking Museum', indirizzo: 'Prestegårdsveien 4, 8360 Bøstad', orari: 'Every day from 1 May to 15 September; from 1 November to 31 December 2026 Wednesday and Saturday 11-17', biglietto: '210 NOK adults from 16 September to 31 December 2026; in high season around 250 NOK (on my trip)', web: 'museumnord.no', gps: [68.24399, 13.75686], nota: 'Archery, axe throwing, horses and the boat are extra and must be booked.', fonti: ['lofotr', 'osm'] },
        { nome: 'Reinebringen', indirizzo: 'Start from the E10 just south of Reine', biglietto: 'Steps free; parking in Reine 200 NOK for 3 hours (on my trip)', gps: [67.9261, 13.07532], nota: 'Average time 2-4 hours. In the rain the rock at the top is slippery: postpone it. Go down slowly, the steps are high and crowded.', fonti: ['osm'] },
        { nome: 'Ramberg beach', gps: [68.0962, 13.23793], nota: 'White sand a stone\'s throw from the resort.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'DIGG Restaurant', cosa: 'Simple and good lunch, not memorable', indirizzo: 'Leknes', stato: 'usato', fonti: [] },
        { nome: 'Ramberg Resort', cosa: 'Dinner a stone\'s throw from Ramberg beach', indirizzo: 'Ramberg, Flakstad', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Flakstad, a private rorbu on the fjord in Nesland, three nights: the most isolated and quiet accommodation of the trip. Bring groceries and a torch. My memory: we saw the midnight sun from here, with the fjord in front of us and the sun skimming the sea. It was moving.',
      nota: 'Fill up in Leknes: further west there are few petrol stations.',
      costiNoti: ['Parking in Reine 200 NOK for 3 hours', 'Lofotr about 250 NOK in high season'],
    },
    {
      numero: 5,
      titolo: 'Bunes beach',
      paginaSito: '/esperienze/norvegia/spiaggia-di-bunes',
      racconto:
        'Sandwiches bought at the Coop Prix in Reine and the morning boat to Vindstad: forty minutes between rock walls, one of the most scenic stretches of the trip. In Vindstad our first stop was the little yellow house, a former school turned community café, with excellent cinnamon rolls. Then the trail, almost flat, past a small cemetery and over a hill, to Bunes: huge, open to the ocean, closed in by sheer rock walls. It was drizzling and windy, but the walk is not tiring. Packed lunch, herbal tea and cards at the little house while waiting for the boat. In the evening groceries in Ramberg and a barbecue at the rorbu.',
      tratte: [
        { da: 'Nesland', a: 'Reine', km: 41, minuti: 48 },
        { da: 'Reine', a: 'Vindstad', km: 5, minuti: 40, mezzo: 'Reinefjorden boat', nelMioViaggio: 'forty minutes' },
        { da: 'Vindstad', a: 'Bunes beach', km: 3, minuti: 50, mezzo: 'on foot', nelMioViaggio: '40-50 minutes' },
      ],
      luoghi: [
        { nome: 'Reine-Vindstad boat (Reinefjorden)', indirizzo: 'Reine boat pier, about 300 m from the petrol station', web: 'reisnordland.no', nota: 'Run by Charter i Nord, about 40 minutes. Few departures a day, more in summer: timetables and tickets in the Reis Nordland or Entur apps. Even with a booked seat, be at the pier half an hour early. Price to be checked.', fonti: ['reinefjord', 'bunes-vl'] },
        { nome: 'Bunes beach (Bunessanden)', gps: [67.97767, 12.96349], nota: 'About 2.8 km from the pier, easy trail. Camping is allowed, away from the Helvetestinden wall because of rockfalls; no fires that damage the vegetation, take your rubbish back with you. This is Lofotodden National Park: drones are banned. There are no shops in Vindstad.', fonti: ['bunes-vl', 'osm'] },
      ],
      mangiare: [
        { nome: 'The little yellow house in Vindstad', cosa: 'Former school turned community café, run by volunteers: cinnamon rolls, cakes, herbal teas. Not always open', indirizzo: 'Vindstad', stato: 'usato', fonti: [] },
        { nome: 'Ramberg supermarket', cosa: 'Better stocked and cheaper than the Coop in Reine; beer only, no wine or spirits', indirizzo: 'Ramberg', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Flakstad, Nesland.',
    },
    {
      numero: 6,
      titolo: 'Å and the trail towards Nusfjord',
      paginaSito: '/esperienze/norvegia/museo-dei-pescatori',
      racconto:
        'Fifty minutes by car to Å, the village with the shortest name in the world. First the historic bakery, few seats and excellent pastries, then the guided tour in English of the Fishing Village Museum: an hour that shows how the Lofoten communities used to live, interesting even in the rain. Lunch in Sakrisøy at Anita\'s Seafood, sandwiches, soups and sushi with a view of the fjord. In the afternoon, as soon as the sky cleared, the walk from Nesland towards Nusfjord: about 11 km there and back along the fjord, through woods and rock, with no difficulty. Dinner at the rorbu with the barbecue leftovers.',
      tratte: [
        { da: 'Nesland', a: 'Å', km: 50, minuti: 57, nelMioViaggio: 'fifty minutes' },
        { da: 'Å', a: 'Sakrisøy', km: 12, minuti: 16 },
        { da: 'Sakrisøy', a: 'Nesland', km: 40, minuti: 45 },
        { da: 'Nesland', a: 'Nusfjord and back', km: 11, minuti: 180, mezzo: 'on foot' },
      ],
      luoghi: [
        { nome: 'Fishing Village Museum (Norsk Fiskeværsmuseum)', indirizzo: 'Åvegen 21, 8392 Sørvågen (Å)', orari: 'From 1 November to 6 December 2026 every day 9-15, closed from 7 December to 2 January; longer hours in summer', biglietto: '125 NOK adults (autumn 2026)', web: 'museumnord.no', gps: [67.8808, 12.9818], nota: 'Guided tours almost every day: the times appear when you buy the ticket.', fonti: ['fiskevaer', 'osm'] },
        { nome: 'Nusfjord', gps: [68.0354, 13.3477], nota: 'In summer there is a ticket to enter the village (about 100 NOK in recent years). Anyone staying there or with a restaurant booking does not pay it.', fonti: ['nusfjord', 'osm'] },
      ],
      mangiare: [
        { nome: 'Historic bakery in Å', cosa: 'Few seats, excellent pastries', indirizzo: 'Å i Lofoten', stato: 'usato', fonti: [] },
        { nome: 'Anita\'s Seafood', cosa: 'Filled sandwiches, soups and sushi with a view of the fjord; you order at the counter. Open in summer', indirizzo: 'Sakrisøy', gps: [67.94109, 13.11064], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Casa Flakstad, Nesland, last night on the islands.',
    },
    {
      numero: 7,
      titolo: 'Moskenes, Bodø and back to Oslo',
      paginaSito: '/destinazioni/norvegia/bodo',
      racconto:
        'Up before dawn for the morning ferry from Moskenes to Bodø. Breakfast at Melkebaren, slow service. Then Mjelle beach, pleasant but forgettable after what we had seen, and the ten-minute ferry to Misten and Kjerringøy, staying in the car: Kjerringøy did not excite me, but it fills a few hours. Back on the early-afternoon ferry, a bit of beach, a full tank, car return and the flight to Oslo, landing in the evening. Last dinner at Café Sara, simple and open late.',
      tratte: [
        { da: 'Nesland', a: 'Moskenes', km: 46, minuti: 51 },
        { da: 'Moskenes', a: 'Bodø', km: 95, minuti: 195, mezzo: 'ferry', nelMioViaggio: 'about 3 and a quarter hours' },
        { da: 'Bodø', a: 'Mjelle beach', km: 22, minuti: 26 },
        { da: 'Bodø', a: 'Kjerringøy (including the Festvåg-Misten ferry)', km: 42, minuti: 69 },
        { da: 'Bodø, centre', a: 'Bodø Airport', km: 7, minuti: 12 },
        { da: 'Bodø', a: 'Oslo-Gardermoen', km: 800, minuti: 90, mezzo: 'domestic flight', nelMioViaggio: 'landed in the evening' },
      ],
      luoghi: [
        { nome: 'Moskenes-Bodø ferry (Torghatten Nord)', biglietto: 'Car up to 6 m 605 NOK (electric 424), plus 250 NOK booking fee; passengers and foot passengers free (2026 price list)', web: 'torghatten.no', gps: [67.8998, 13.0438], nota: 'About 3 and a quarter hours at sea. In summer the car space must be booked, without a booking you risk being left behind. Be at the port 40 minutes early.', fonti: ['ferge-bodo', 'torghatten', 'osm'] },
        { nome: 'Mjelle beach', gps: [67.4085, 14.6273], nota: 'Reddish sand beneath the mountains, north of Bodø.', fonti: ['osm'] },
        { nome: 'Kjerringøy', gps: [67.5195, 14.7643], nota: 'Old 19th-century trading post. From the Festvåg pier, a 10-minute ferry to Misten: be at the pier half an hour early.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Melkebaren', cosa: 'Breakfast in Bodø, slow service', indirizzo: 'Bodø', stato: 'usato', fonti: [] },
        { nome: 'Café Sara', cosa: 'Simple place open late, perfect after a flight. Book ahead at weekends', indirizzo: 'Oslo', stato: 'usato', fonti: [] },
      ],
      dormire: 'Citybox Hotel Oslo, before the flight home.',
      nota: 'If Bodø/Glimt is playing at home, at the Aspmyra Stadion: the fixtures are on the club\'s website.',
      costiNoti: ['Moskenes-Bodø 605 NOK for the car plus 250 for the booking'],
    },
  ],
  mappa: {
    percorso: ['Bodø', 'Bognes', 'Lødingen', 'Svolvær', 'Borg', 'Leknes', 'Ramberg', 'Nesland'],
    ritorno: ['Nesland', 'Moskenes', 'Bodø'],
    legenda: 'Solid line: from Bodø to Svolvær with the Bognes-Lødingen ferry, then along the E10 to Nesland. Dashed line: the Moskenes-Bodø ferry. Oslo, start and end of the trip, is 800 km further south, off the map.',
    notaTempi: 'Road times without traffic (OSRM on OpenStreetMap). In summer the E10 is slow because of campervans and photo stops; ferries use the timetable times, waiting at the pier comes on top.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    { titolo: 'Documents and entry', righe: documentiNorvegia },
    {
      titolo: 'What to book ahead',
      righe: [
        { voce: 'Trollfjord by RIB', valore: 'With Lofoten Explorer, 1,195 NOK: in summer places sell out. It is the top experience of the trip.', fonti: ['lofex'] },
        { voce: 'Moskenes-Bodø', valore: 'The car space on the Torghatten website, 250 NOK booking fee. Foot passengers board without one.', fonti: ['ferge-bodo', 'torghatten'] },
        { voce: 'Boat to Vindstad', valore: 'Few seats and few departures: Reis Nordland or Entur app.', fonti: ['bunes-vl'] },
        { voce: 'Restaurants', valore: 'Paleo Arctic and Fiskekrogen, Rorbua in Aker Brygge and Café Sara at weekends.' },
        { voce: 'Car and accommodation', valore: 'In July rental cars in Bodø and rorbu go quickly. With two fixed bases you avoid going back and forth.' },
      ],
    },
    { titolo: 'Driving in Norway', righe: guidaNorvegia },
    {
      titolo: 'Climate and light',
      righe: [
        { voce: 'July', valore: 'Daylight all day long: in early July the midnight sun does not set. But it is cold, with strong wind on beaches and ridges and weather that changes within a few hours.' },
        { voce: 'Bad weather', valore: 'In bad weather there is almost nothing to do in the Lofoten, apart from Svolvær and a couple of bigger villages. Leave some slack and keep the hikes for clear days.' },
        { voce: 'Forecasts', valore: 'yr.no, every evening for the next day.', fonti: ['yr'] },
        { voce: 'Sleep mask', valore: 'With constant daylight it helps you sleep.' },
      ],
    },
    { titolo: 'Money', righe: soldiNorvegia },
    { titolo: 'Phone, power, time', righe: telefonoNorvegia },
    { titolo: 'Health and insurance', righe: saluteNorvegia },
    { titolo: 'Safety', righe: sicurezzaNorvegia },
    {
      titolo: 'Etiquette and nature',
      righe: [
        { voce: 'Right to roam', valore: 'In Norway you can walk and camp freely in nature (allemannsretten), with respect: away from houses, no litter, no fires where they are banned.' },
        { voce: 'Private property', valore: 'The rorbu, piers and stockfish drying racks belong to someone: do not go in for a photo.' },
        { voce: 'Drones', valore: 'Banned in Lofotodden National Park, which includes Bunes.', fonti: ['bunes-vl'] },
        { voce: 'Shoes', valore: 'In homes and rorbu you take your shoes off at the door.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Campervan or van', valore: 'If I went again I would consider it: the roads are beautiful and there are plenty of equipped areas.' },
        { voce: 'Without the Oslo-Bodø flight', valore: 'You can also fly to Svolvær, Leknes or Evenes (Harstad/Narvik); from Evenes to Svolvær it is road all the way, no ferries.' },
        { voce: 'More time', valore: 'Kvalvika and Ryten from Fredvang, the Lofotmuseet and the Kabelvåg aquarium, Nusfjord inside the village.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaNorvegia,
    ambasciata: [
      ambasciataOslo,
      {
        nome: 'Italian consular agency in Svolvær',
        cosa: 'Honorary office for the Lofoten',
        indirizzo: 'Havnekvartalet, c/o Nordnorsk Revisjon AS, 8301 Svolvær',
        telefono: '+47 94 49 97 23',
        stato: 'ufficiale',
        avviso: 'Honorary office: for passports and serious cases, contact the Embassy.',
        fonti: ['vs-no'],
      },
    ],
    ospedali: [
      { nome: 'Oslo legevakt', cosa: 'Oslo, out-of-hours doctor and minor emergencies, open 24 hours', indirizzo: 'Trondheimsveien 233 (Aker hospital area), Oslo', telefono: '116 117 · +47 23 48 72 00', stato: 'ufficiale', avviso: 'Since 2023 it is no longer at Storgata 40: many sites still have the old address.', fonti: ['oslo-legevakt'] },
      { nome: 'Nordlandssykehuset Bodø', cosa: 'Bodø, the main hospital in Nordland', telefono: '+47 75 53 40 00 (switchboard)', web: 'nordlandssykehuset.no', stato: 'ufficiale', avviso: 'The English site also gives +47 75 59 60 00. For emergencies, 113 always applies.', fonti: ['nlsh'] },
      { nome: 'Nordlandssykehuset Lofoten', cosa: 'Gravdal, near Leknes: the Lofoten hospital', indirizzo: 'Sykehusbakken 23, 8372 Gravdal', telefono: '+47 75 59 63 00 (switchboard, 24 hours)', web: 'nordlandssykehuset.no', stato: 'ufficiale', fonti: ['nlsh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Flytoget', cosa: 'Oslo S-airport train; customer service +47 23 15 90 00 (Mon-Fri 8-18)', web: 'flytoget.no', stato: 'usato', fonti: ['flytoget'] },
        { nome: 'Torghatten Nord', cosa: 'Bognes-Lødingen and Moskenes-Bodø ferries, bookings', web: 'torghatten.no', stato: 'usato', fonti: ['torghatten'] },
        { nome: 'Reis Nordland', cosa: 'App and timetables for local boats (Reine-Vindstad) and Bodø buses', web: 'reisnordland.no', stato: 'usato', fonti: ['bunes-vl'] },
      ],
    },
    {
      gruppo: 'Activities and museums',
      voci: [
        { nome: 'Lofoten Explorer', cosa: 'RIB boat to the Trollfjord with sea eagles, from Svolvær', web: 'lofoten-explorer.no', stato: 'usato', fonti: ['lofex'] },
        { nome: 'Lofotr Viking Museum (Museum Nord)', cosa: 'Borg, bookings and activities', indirizzo: 'Prestegårdsveien 4, 8360 Bøstad', web: 'museumnord.no', stato: 'usato', fonti: ['lofotr'] },
        { nome: 'Norsk Fiskeværsmuseum (Museum Nord)', cosa: 'Fishing Village Museum in Å', indirizzo: 'Åvegen 21, 8392 Sørvågen', web: 'museumnord.no', stato: 'usato', fonti: ['fiskevaer'] },
        { nome: 'Visit Lofoten', cosa: 'Tourist board: trails, ferry timetables, park rules', web: 'visitlofoten.com', stato: 'ufficiale', fonti: ['bunes-vl'] },
      ],
    },
    {
      gruppo: 'Where I stayed',
      nota: 'Alternatives by price range are on the trip page.',
      voci: [
        { nome: 'Citybox Hotel Oslo', cosa: 'Oslo, outbound and return: budget, 5 minutes from Oslo S', stato: 'usato', fonti: [] },
        { nome: 'Nordis Apartment', cosa: 'Svolvær, two nights: harbour view, kitchenette', stato: 'usato', fonti: [] },
        { nome: 'Casa Flakstad', cosa: 'Nesland, three nights: rorbu on the fjord, isolated', stato: 'usato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flight Italy-Oslo' },
      { voce: 'Flights Oslo-Bodø and Bodø-Oslo' },
      { voce: 'Flytoget, three journeys', costo: '3 × 276 NOK', nota: 'about 78 €' },
      { voce: 'Rental car from Bodø, 6 days, and petrol' },
      { voce: 'Bognes-Lødingen ferry', costo: '187 NOK for the car', nota: 'about 17.50 €' },
      { voce: 'Moskenes-Bodø ferry', costo: '605 + 250 NOK', nota: 'car and booking, about 80 €' },
      { voce: 'Reine-Vindstad boat' },
      { voce: 'Trollfjord by RIB', costo: '1,195 NOK per person', nota: 'about 112 €' },
      { voce: 'Lofotr Viking Museum', costo: 'about 250 NOK', nota: 'high season, on my trip' },
      { voce: 'Fishing Village Museum in Å', costo: '125 NOK', nota: 'autumn 2026 rate' },
      { voce: 'Parking in Reine', costo: '200 NOK for 3 hours' },
      { voce: 'Accommodation, 7 nights', nota: 'Oslo, Svolvær, Nesland' },
      { voce: 'Meals', costo: '500-600 € per person', nota: 'what we spent, cooking some evenings' },
    ],
    nota: 'Rates are the official ones from late 2026 or those from my July 2025 trip. Cooking in the rorbu brings the bill down a lot: Ramberg is the best place for groceries.',
    cambio: 'Reference exchange rate: 1 € = 10.68 NOK (ECB, 2 Dec 2026). For 100 NOK count about 9.40 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Electronic ID card (Italian CIE) or passport', 'Driver\'s licence and credit card of the driver', 'Health insurance card (EHIC/TEAM) and travel insurance', 'Bookings for the Trollfjord, the Moskenes ferry and the car', 'A few hundred NOK in cash', 'This guide'] },
    { gruppo: 'Clothes (July, but cold)', voci: ['Waterproof and windproof jacket', 'Fleece or light down jacket', 'Thermal layer', 'Gloves and glove liners for the RIB boat', 'Beanie or cap', 'Hiking trousers and a dry spare pair'] },
    { gruppo: 'Hiking', voci: ['Shoes with a sole that grips on rock', 'Small backpack with water and lunch for Bunes', 'Bag to carry your rubbish back', 'Poles for the Reinebringen descent'] },
    { gruppo: 'Miscellaneous', voci: ['Sleep mask for the midnight sun', 'Phone holder and cable for the car', 'Offline maps of the Lofoten', 'Adapter if you have Italian plugs with three pins in a row'] },
  ],
  lingua: linguaNorvegia,
  frasario: frasarioNorvegia,
  numeri: numeriNorvegia,
  pagineSito: [
    { titolo: 'The trip: Lofoten in 7 days', path: '/viaggi/lofoten-estate-2025' },
    { titolo: 'Norway, the country page', path: '/destinazioni/norvegia' },
    { titolo: 'Svolvær', path: '/destinazioni/norvegia/svolvaer' },
    { titolo: 'Reine', path: '/destinazioni/norvegia/reine' },
    { titolo: 'Trollfjord by RIB boat', path: '/esperienze/norvegia/trollfjord-rib' },
    { titolo: 'Reinebringen', path: '/esperienze/norvegia/reinebringen' },
    { titolo: 'Bunes beach', path: '/esperienze/norvegia/spiaggia-di-bunes' },
  ],
  nonVerificato: [
    '2026 price and timetable of the Reine-Vindstad boat (the sources do not publish fares; summer timetables only in the apps)',
    '2026 summer opening hours and high-season prices of Lofotr and the Fishing Village Museum in Å (the websites only show autumn)',
    'Nusfjord entrance ticket in 2026 (about 100 NOK according to sources from previous years)',
    'Parking in Reine 200 NOK for 3 hours: figure from my trip',
    'Ferry prices: 2026 price list from fergeruter.info, the Torghatten website could not be reached by the automated checks',
    'Address of the Bodø hospital and which of the two switchboard numbers is the right one',
    'Coordinates of Bognes, Lødingen, Leknes and Nesland: approximate, the geocoder was not responding',
    'Addresses and opening hours of the restaurants from the trip',
  ],
  consultate: 'Consulted on 2 December 2026. Summer timetables, ferries and prices change every year: always check the official source before paying.',
  fonti: [
    ...fontiNorvegia,
    { id: 'flytoget', titolo: 'Flytoget, tickets and fares', url: 'https://flytoget.no/en/travel-information/tickets-and-fares/' },
    { id: 'torghatten', titolo: 'Torghatten, Bognes-Lødingen route', url: 'https://torghatten.no/en/our-routes/18-703' },
    { id: 'ferge-bognes', titolo: 'Fergeruter, Bognes-Lødingen prices 2026', url: 'https://www.fergeruter.info/prices/bognes-lodingen' },
    { id: 'ferge-bodo', titolo: 'Fergeruter, Bodø-Moskenes prices 2026', url: 'https://www.fergeruter.info/prices/bodo-moskenes' },
    { id: 'reinefjord', titolo: 'Fergeruter, Reine-Vindstad boat', url: 'https://www.fergeruter.info/boatroute/186/reine-vindstad' },
    { id: 'bunes-vl', titolo: 'Visit Lofoten, Bunes beach hiking trail', url: 'https://visitlofoten.com/en/guide/bunes-beach-hiking-trail-in-lofoten/' },
    { id: 'lofex', titolo: 'Lofoten Explorer, Sea Eagle & Trollfjord RIB Safari', url: 'https://lofoten-explorer.no/sea-eagle-safari-and-trollfjord' },
    { id: 'lofotr', titolo: 'Museum Nord, Lofotr Vikingmuseum', url: 'https://www.museumnord.no/vare-museer/lofotr-vikingmuseum/' },
    { id: 'fiskevaer', titolo: 'Museum Nord, Norsk Fiskeværsmuseum', url: 'https://www.museumnord.no/vare-museer/norsk-fiskevaersmuseum/' },
    { id: 'nusfjord', titolo: 'Nordnorge, Nusfjord (entrance ticket)', url: 'https://nordnorge.com/en/artikkel/nusfjord-in-lofoten-is-a-pearl-in-red-and-ochre/' },
    { id: 'oslo-legevakt', titolo: 'City of Oslo, Oslo legevakt', url: 'https://www.oslo.kommune.no/english/healthcare/emergency-room/oslo-accident-and-emergency-outpatient-clinic-legevakten-is-moving/' },
    { id: 'nlsh', titolo: 'Nordlandssykehuset, our hospitals (Lofoten)', url: 'https://www.nordlandssykehuset.no/en/our-hospitals/lofoten/' },
  ],
}
