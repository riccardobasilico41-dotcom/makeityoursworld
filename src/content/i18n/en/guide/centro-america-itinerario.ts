import type { FonteGuida, Guida } from '@/content/guide/types'
import { frasiCentroAmerica, linguaCentroAmerica } from './costa-rica-itinerario'
import { ambasciataMessico, numeriSpagnolo } from './messico-beach-life'

/**
 * English translation of src/content/guide/centro-america-itinerario.ts.
 *
 * PDF guide «Central America in 32 days» (Guatemala and Belize overland,
 * Panama by air). The story comes from src/content/viaggi/51-centro-america-itinerario.md
 * and src/content/viaggi-dati/centro-america-itinerario.ts.
 *
 * The markdown is a draft built on the site's pages: the first-person passages
 * are not confirmed, and dates, accommodation and prices paid are missing.
 * So the story here is written impersonally. The author's only concrete
 * pointer is the agency for Acatenango (OX Expeditions).
 *
 * Three countries, three currencies (quetzal, Belize dollar, US dollar), two time
 * zones (Guatemala and Belize UTC-6, Panama UTC-5). Main source: Viaggiare Sicuri,
 * Guatemala (updated 25 Nov 2026), Belize (19 May 2026) and Panama (25 Nov 2026) pages.
 * Distances and times: OSRM on OpenStreetMap. Coordinates: OpenStreetMap, already
 * collected in the site's pages (src/content/destinazioni/*.ts).
 */

const fonti: FonteGuida[] = [
  { id: 'vs-gtm', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Guatemala page (updated 25 Nov 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/GTM' },
  { id: 'vs-blz', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Belize page (updated 19 May 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/BLZ' },
  { id: 'vs-pan', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Panama page (updated 25 Nov 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PAN' },
  { id: 'vs', titolo: 'Viaggiare Sicuri, Mexico page (the Italian embassy responsible for Belize)', url: 'https://www.viaggiaresicuri.it/find-country/country/MEX' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo (trip registration for Italians)', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'sat-gt', titolo: 'SAT Guatemala, traveller declaration', url: 'https://cdn.c.sat.gob.gt/declaDelViajeroGt-web/pages/public/declaracionJuradaDelViajero.html' },
  { id: 'bz-forms', titolo: 'Immigration Belize, digital entry forms', url: 'https://belizetravel.immigration.gov.bz/Belize_Digital_Forms/' },
  { id: 'ana-pa', titolo: 'ANA Panamá, traveller customs declaration', url: 'https://declaraciondeviajero.ana.gob.pa/Declaracion/' },
  { id: 'tikal', titolo: 'Living in Guatemala, Tikal admission and sunrise ticket (MCD fees, Oct 2026)', url: 'https://livinginguatemala.com/es/tramites/conap-acceso-tikal-peten/' },
  { id: 'acatenango', titolo: 'Living in Guatemala, Acatenango (fee for foreigners, 2026)', url: 'https://livinginguatemala.com/hiking/acatenango/' },
  { id: 'semuc', titolo: 'AGN, CONAP and admission to Semuc Champey (28 Oct 2023)', url: 'https://agn.gt/conap-recuerda-que-entradas-para-semuc-champey-pueden-pagarse-por-anticipado/' },
  { id: 'nich', titolo: 'Belize, SI No. 13/2025, NICH site fees and opening hours', url: 'https://nationalassembly.gov.bz/wp-content/uploads/2025/01/SI-No.-13-of-2025-National-Institute-of-Culture-and-History-Admission-Fees-and-Opening-Hours-Rules-2025.pdf' },
  { id: 'holchan', titolo: 'San Pedro Sun, new Hol Chan fee (Aug 2024)', url: 'https://www.sanpedrosun.com/environment/2024/08/01/new-park-fee-go-into-effect-at-hol-chan-marine-reserve/' },
  { id: 'copa', titolo: 'Copa Airlines, Belize City-Panama flights', url: 'https://www.copaair.com/en/flights-from-belize-city-to-panama-city' },
  { id: 'miraflores', titolo: 'Visit Canal de Panamá, Miraflores Visitor Center', url: 'https://visitcanaldepanama.com/en/miraflores-visitor-center' },
  { id: 'gunayala', titolo: 'Panamá América, Guna Yala (entry fee)', url: 'https://www.panamaamerica.com.pa/variedades/guna-yala-un-lugar-paradisiaco-1117117/amp' },
  { id: 'gt-numeri', titolo: 'GOV.UK, Guatemala: getting help (numbers and PROATUR)', url: 'https://gov.uk/foreign-travel-advice/guatemala/getting-help' },
  { id: 'govuk-gt', titolo: 'GOV.UK, Guatemala: medical facilities (updated 29 Dec 2025)', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-guatemala-city/guatemala-medical-facilities' },
  { id: 'govuk-bz', titolo: 'GOV.UK, Belize: medical facilities', url: 'https://www.gov.uk/government/publications/belize-list-of-medical-facilities/belize-medical-facilities' },
  { id: 'govuk-pa', titolo: 'GOV.UK, Panama: medical facilities', url: 'https://gov.uk/government/publications/panama-list-of-lawyers/list-of-medical-facilitiespractitioners-in-panama-city' },
  { id: 'cambio-usd', titolo: 'Frankfurter (ECB data), EUR/USD on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
  { id: 'cambio-gtq', titolo: 'ValutaFX, EUR/GTQ rate (1 Dec 2026)', url: 'https://www.valutafx.com/history/eur-gtq-2026-12-01' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
]

export const guidaCentroAmericaItinerario: Guida = {
  slug: 'centro-america-itinerario',
  tripSlug: 'centro-america-itinerario',
  paese: 'Guatemala, Belize and Panama',
  titolo: 'Central America in 32 days',
  sottotitolo: 'Guatemala and Belize overland, then Panama by air: Antigua, Acatenango, Atitlán, Semuc Champey, Tikal, the ATM cave, the islands of Belize, the Canal, San Blas, Boquete and Bocas del Toro. Borders, currencies, legs and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Two trips stitched together by a plane ticket. The first part, twenty-two days, is an overland loop through Guatemala and Belize: volcanoes, Lake Atitlán, Semuc Champey, Tikal, the ATM cave and the barrier reef. The second, ten days, is Panama: the Canal, the Guna islands of San Blas, the coffee of Boquete, the Caribbean of Bocas del Toro. In between lie Honduras, El Salvador, Nicaragua and Costa Rica: between Belize City and Panama you fly.',
    'The itinerary is built on the site\'s pages and is not yet a diary: dates, accommodation and prices paid are missing, so this guide is written impersonally. You will find the borders with the entry rules of the three countries, three currencies and two time zones, the legs with kilometres and times, parks and sites with verified prices, embassies, hospitals and a phrasebook.',
    'I rechecked the data in December 2026. Flight schedules, park fees and the situation at the borders change often: check the source before you leave. The Panama part also works as a trip on its own.',
  ],
  cosaInPiu: [
    'One card per stop with kilometres, times, coordinates and QR codes',
    'The three borders: Melchor de Mencos overland, the BZE-PTY flights, the digital forms of the three countries',
    'Three currencies and two time zones in one table, with the ECB rate of 2 Dec 2026',
    'Tikal at sunrise, Acatenango, the ATM cave, Hol Chan, Miraflores and San Blas: rules and prices',
    'The 2026 warnings from Viaggiare Sicuri (the Italian Foreign Ministry\'s travel advice), including Panama\'s malaria alert',
    'Italian embassies (the one for Belize is in Mexico City), consular correspondents and hospitals',
    'Budget, packing list for volcanoes and sea, Spanish phrasebook with a little Belizean English',
  ],
  tappe: [
    { nome: 'Antigua', gps: [14.55683, -90.73373], giorno: 'Days 1-4', etichetta: 'sinistra' },
    { nome: 'Acatenango', gps: [14.50083, -90.87583], giorno: 'Days 3-4', etichetta: 'sotto' },
    { nome: 'Chichicastenango', gps: [14.94281, -91.11177], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Lake Atitlán', gps: [14.74176, -91.15842], giorno: 'Days 5-8', etichetta: 'sinistra' },
    { nome: 'Lanquín', gps: [15.57498, -89.98076], giorno: 'Days 9-10', etichetta: 'sinistra' },
    { nome: 'Flores', gps: [16.93333, -89.88333], giorno: 'Days 11-12', etichetta: 'sinistra' },
    { nome: 'Tikal', gps: [17.22222, -89.62417], giorno: 'Day 12', etichetta: 'sopra' },
    { nome: 'San Ignacio', gps: [17.1586, -89.0697], giorno: 'Days 13-15', etichetta: 'destra' },
    { nome: 'Placencia', gps: [16.5156, -88.3672], giorno: 'Days 16-17', etichetta: 'destra' },
    { nome: 'Hopkins', gps: [16.8604, -88.2845], giorno: 'Day 18', etichetta: 'destra' },
    { nome: 'Belize City', gps: [17.4953, -88.1862], giorno: 'Day 19 · Day 22', etichetta: 'sinistra' },
    { nome: 'Caye Caulker', gps: [17.7427, -88.0242], giorno: 'Days 19-20', etichetta: 'destra' },
    { nome: 'Ambergris Caye', gps: [17.9214, -87.9611], giorno: 'Days 21-22', etichetta: 'destra' },
    { nome: 'Panama City', gps: [8.9525, -79.5347], giorno: 'Days 23-24 · Day 27', etichetta: 'sotto' },
    { nome: 'San Blas', gps: [9.5582, -78.8761], giorno: 'Days 25-26', etichetta: 'destra' },
    { nome: 'Boquete', gps: [8.7765, -82.4323], giorno: 'Days 27-29', etichetta: 'sotto' },
    { nome: 'Bocas del Toro', gps: [9.3386, -82.2404], giorno: 'Days 30-32', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Antigua Guatemala',
      paginaSito: '/destinazioni/guatemala/antigua-guatemala',
      racconto:
        'You land at La Aurora, in Guatemala City, and head straight to Antigua, the base for almost the whole country: this is where treks and shuttles are booked. The first afternoon is for practical things: quetzales from an ATM inside a bank, a local SIM, confirming the trek. The second day is for the historic centre: the Arco de Santa Catalina with the Agua volcano behind it, best before eight, the ruins of Santa Clara and La Merced, Cerro de la Cruz for the view over the town and the volcanoes, the municipal market. A light dinner: the next day you climb.',
      tratte: [
        { da: 'La Aurora Airport (GUA)', a: 'Antigua', km: 35, minuti: 48, mezzo: 'shuttle or transfer', nelMioViaggio: 'one to one and a half hours with traffic' },
      ],
      luoghi: [
        { nome: 'La Aurora International Airport (GUA)', gps: [14.5833, -90.5275], nota: 'Shared shuttle to Antigua about $18-20 per person or private transfer about $65-85 per vehicle, to be booked; Uber works. Viaggiare Sicuri recommends Uber and tracked apps, not ordinary taxis. No road travel at night.', fonti: ['vs-gtm', 'osm'] },
        { nome: 'Arco de Santa Catalina', gps: [14.55961, -90.73414], nota: 'The most photographed image in the country; empty only early in the morning.', fonti: ['osm'] },
        { nome: 'Santa Clara convent and La Merced', gps: [14.55506, -90.73094], biglietto: 'Ruins with admission of around 40 GTQ each, often cash only', fonti: ['osm'] },
        { nome: 'Cerro de la Cruz', gps: [14.56453, -90.73173], nota: '15-20 minutes\' climb from the centre. In a group or during the hours patrolled by the tourist police, never alone.', fonti: ['osm'] },
        { nome: 'Municipal market', gps: [14.55848, -90.73923], nota: 'Next to the bus station. Wallet in your front pocket; haggle politely.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pepián', cosa: 'The national stew with a toasted-seed sauce, in comedores and in restaurants set in colonial courtyards', stato: 'non-provato', fonti: [] },
        { nome: 'Menú del día at the market', cosa: 'A few quetzales', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Antigua, historic centre, a few blocks from the Parque Central (accommodation not recorded). The night before the trek the big backpack stays at the hotel.',
      nota: 'Withdraw cash only from ATMs inside banks or shopping centres. If you land in the evening you can sleep near the airport: the road to Antigua is slow in the dark and in traffic.',
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Acatenango volcano and Fuego',
      paginaSito: '/esperienze/guatemala/trekking-acatenango',
      racconto:
        'Two days of guided trekking. You climb for 5-6 hours through maize fields and pine forest, over 1,500 metres of ascent on volcanic sand, to the camp above the clouds facing Fuego, one of the most active volcanoes in the world, which erupts at regular intervals even at night. Those with the legs for it add the hike to the base of Fuego. At dawn you can go up to the summit; then 3-4 hours of descent and back to Antigua for lunch, a shower and laundry. For the agency, the trip\'s pointer is OX Expeditions, in Antigua.',
      tratte: [],
      senzaStrada: 'From Antigua about an hour of organised transfer to the trailhead; then everything on foot.',
      luoghi: [
        { nome: 'Acatenango volcano (3,976 m)', gps: [14.50083, -90.87583], biglietto: 'Park admission around 100 GTQ for foreigners, in cash at the starting point', nota: 'Nights close to zero: proper thermal layers, gloves, hat, light down jacket, 3-4 litres of water, head torch. Poles and jackets can be rented at the trailhead. Local porters for your pack, paid separately. Ask the agency about the supplement for the base of Fuego.', fonti: ['acatenango', 'osm'] },
      ],
      mangiare: [
        { nome: 'Dinner at camp', cosa: 'Usually included in the trek', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'One night in a tent or hut at the high camp, then back in Antigua.',
      nota: 'Viaggiare Sicuri recommends volcano hikes only with a professional guide and in a group; bulletins on conred.gob.gt. The dry season, from November to April, gives a better chance of seeing Fuego without clouds. Book the shuttle to Chichicastenango in advance.',
    },
    {
      numero: 5,
      titolo: 'Chichicastenango and Lake Atitlán',
      paginaSito: '/destinazioni/guatemala/chichicastenango',
      racconto:
        'Three hours by shuttle to Chichicastenango, which has to be timed for market day: Thursday and Sunday only. Textiles, masks, ceramics and, in the side streets, the food section where you eat standing up. On the steps of Santo Tomás copal and offerings are still burned according to K\'iche\' rites: watch with respect, without photographing people or rituals without permission. In the late afternoon an hour and a half to Panajachel, on Lake Atitlán.',
      tratte: [
        { da: 'Antigua', a: 'Chichicastenango', km: 105, minuti: 110, mezzo: 'shuttle', nelMioViaggio: 'about three hours' },
        { da: 'Chichicastenango', a: 'Panajachel', km: 38, minuti: 40, mezzo: 'shuttle', nelMioViaggio: 'an hour and a half' },
      ],
      luoghi: [
        { nome: 'Chichicastenango market', gps: [14.94281, -91.11177], orari: 'Thursday and Sunday', nota: 'Arrive mid-morning, before the coaches. Small quetzal notes; prices drop towards evening.', fonti: ['osm'] },
        { nome: 'Church of Santo Tomás', gps: [14.94211, -91.11121], nota: 'K\'iche\' rites on the steps: no photos without permission.', fonti: ['osm'] },
        { nome: 'Pascual Abaj and the cemetery', gps: [14.93673, -91.11481], nota: 'Hilltop shrine: visit discreetly.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Market stalls', cosa: 'You eat standing up in the food section', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Panajachel (accommodation not recorded).',
      nota: 'Viaggiare Sicuri asks travellers not to photograph people and children in rural areas without explicit consent.',
    },
    {
      numero: 6,
      fino: 8,
      titolo: 'Lake Atitlán: Panajachel, the villages, Indian Nose',
      paginaSito: '/destinazioni/guatemala/lago-atitlan',
      racconto:
        'The lake sits in a caldera ringed by three volcanoes and a dozen Maya villages, each different from the next. Panajachel is the transport hub, with Calle Santander, but stopping only there is the most common mistake. The lancha tour takes in San Juan la Laguna with its weaving cooperatives, San Marcos with the Cerro Tzankujil platform, San Pedro with Spanish classes and cheap restaurants. On the last day a four o\'clock alarm for sunrise from Indian Nose, if the sky is clear, then Santiago Atitlán with its market and the house of Maximón. From early afternoon the Xocomil wind picks up: crossings are made in the morning.',
      tratte: [
        { da: 'Panajachel', a: 'San Juan la Laguna', km: 13, minuti: 30, mezzo: 'public lancha', nelMioViaggio: 'ten to forty minutes between villages' },
        { da: 'San Pedro la Laguna', a: 'Santiago Atitlán', km: 7, minuti: 30, mezzo: 'lancha', nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Panajachel and Calle Santander', gps: [14.74176, -91.15842], nota: 'Bank ATMs and the main pier. Stock up on cash here: there are few ATMs in the villages.', fonti: ['osm'] },
        { nome: 'San Juan la Laguna', gps: [14.7, -91.28333], nota: 'Weavers\' cooperatives with natural dyes; free visits, no obligation to buy.', fonti: ['osm'] },
        { nome: 'San Marcos la Laguna and Cerro Tzankujil', gps: [14.72483, -91.25888], biglietto: 'Small entry fee to the reserve', fonti: ['osm'] },
        { nome: 'San Pedro la Laguna', gps: [14.69177, -91.273], fonti: ['osm'] },
        { nome: 'Indian Nose (Rostro Maya)', gps: [14.69921, -91.28988], biglietto: 'Local guide with a price to agree the day before, plus a small fee to the community at the top', nota: 'Departure around 4 from San Juan or Santa Clara, an hour of steep climbing in the dark. Only with a clear sky.', fonti: ['osm'] },
        { nome: 'Santiago Atitlán', gps: [14.63855, -91.22992], nota: 'Church of Santiago Apóstol. The house of Maximón moves every year: ask in town; an offering of a few quetzales to go in and take photos.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'San Pedro restaurants', cosa: 'The widest and cheapest choice on the lake', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Panajachel for convenience; San Juan and San Marcos are quieter (accommodation not recorded).',
      nota: 'Public lanchas every 20-30 minutes in the morning, fewer in the afternoon, fixed fare per leg to ask before boarding; private ones cost much more. The last lancha is early: be back by 16:00-17:00. In Panajachel there is an Italian consular correspondent (see Emergencies).',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Lanquín and Semuc Champey',
      paginaSito: '/destinazioni/guatemala/semuc-champey',
      racconto:
        'The longest transfer of the trip: 7-9 hours by shuttle from Panajachel to Alta Verapaz, with the last stretch on a dirt road to Lanquín. The next day the pick-up, standing in the back, to Semuc Champey: first the 30-45 minute climb to the Mirador, then a swim in the turquoise pools above the rock bridge where the Cahabón disappears. In the afternoon the K\'anba caves, candle in hand, with stretches of swimming in the dark.',
      tratte: [
        { da: 'Panajachel', a: 'Lanquín', km: 282, minuti: 280, mezzo: 'shuttle', nelMioViaggio: '7-9 hours' },
        { da: 'Lanquín', a: 'Semuc Champey', km: 10, minuti: 29, mezzo: 'pick-up', nelMioViaggio: '30-45 minutes' },
      ],
      luoghi: [
        { nome: 'Monumento Natural Semuc Champey', gps: [15.53376, -89.95811], biglietto: '50 GTQ for foreigners according to CONAP (2023); later sources give higher figures', nota: 'Bring water and snacks from outside, there is almost nothing inside. Closes in the late afternoon.', fonti: ['semuc', 'osm'] },
        { nome: 'The Mirador', gps: [15.53346, -89.95752], nota: 'Early in the morning, before the heat.', fonti: ['osm'] },
        { nome: 'K\'anba caves', nota: 'You swim in the dark: no phone, documents in a dry bag or at your lodging. Avoid if you are truly claustrophobic. Often combined with tubing on the Cahabón.', fonti: [] },
        { nome: 'Lanquín', gps: [15.57498, -89.98076], nota: 'Many lodgings are along the river, reachable by pick-up: let them know when you are arriving.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Lanquín comedores and hostel kitchens', cosa: 'There is very little on offer in town', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lanquín, two nights (accommodation not recorded).',
      nota: 'Bank ATMs are almost non-existent: arrive with cash for all the days. Viaggiare Sicuri advises caution in Alta Verapaz and reports malaria in the north of the country (Petén, Alta Verapaz): repellent and mosquito net, prophylaxis to discuss with your doctor.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Flores and Tikal at sunrise',
      paginaSito: '/esperienze/guatemala/alba-tikal',
      racconto:
        'Another day on the road, 9-12 hours by shuttle to Flores, the island on Lake Petén Itzá linked to the mainland by a causeway. The next day you leave around 3 for Tikal: with the sunrise ticket you walk in the dark to Temple IV, with a guide. Sunrise is often hazy, but you hear the howler monkeys and birds waking up before the coaches arrive. Then the Gran Plaza, Temples I and II, Mundo Perdido, for kilometres under the forest, and back to Flores in the early afternoon.',
      tratte: [
        { da: 'Lanquín', a: 'Flores', km: 255, minuti: 302, mezzo: 'shuttle', nelMioViaggio: '9-12 hours' },
        { da: 'Flores', a: 'Tikal', km: 66, minuti: 119, mezzo: 'shuttle', nelMioViaggio: '45 minutes to an hour' },
      ],
      luoghi: [
        { nome: 'Parque Nacional Tikal', gps: [17.22222, -89.62417], orari: 'Sunrise ticket: entry from 4:00 to 6:00, with a licensed guide', biglietto: '150 GTQ daily admission for foreigners plus 100 GTQ for sunrise: 250 GTQ. The sunrise ticket is only valid with the same day\'s admission. Also sold online (boletos.culturaguate.com).', nota: 'Plenty of water, repellent, closed shoes. Do not feed the coatis and monkeys.', fonti: ['tikal', 'osm'] },
        { nome: 'Temple IV', gps: [17.22369, -89.62991], nota: 'The tallest on the site, the sunrise spot.', fonti: ['osm'] },
        { nome: 'Flores island', gps: [16.93333, -89.88333], nota: 'Bank ATMs and agencies for Tikal; the lakefront at sunset for dinner.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Petén Itzá white fish', cosa: 'On the Flores lakefront', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Flores island, two nights (accommodation not recorded).',
      nota: 'On the shuttle keep documents, money and valuables on you at all times: there are stories of luggage left on the roof unattended.',
      costiNoti: ['Tikal with sunrise 250 GTQ, about €30'],
    },
    {
      numero: 13,
      titolo: 'The Melchor de Mencos border and San Ignacio',
      paginaSito: '/destinazioni/belize/san-ignacio-cayo',
      racconto:
        'Last day in Guatemala. Shuttle or colectivo to the Melchor de Mencos border, then on foot between the two checkpoints. This is where to be most on your guard: unofficial money changers and taxi drivers swearing that the colectivo stop is far away. Change money only at official counters and take the green-plated colectivo taxis to San Ignacio, in Belize. First contact with English and with higher prices.',
      tratte: [
        { da: 'Flores', a: 'Melchor de Mencos (border)', km: 96, minuti: 172, mezzo: 'shuttle or colectivo', nelMioViaggio: 'about two hours' },
        { da: 'Border', a: 'San Ignacio', km: 17, minuti: 25, mezzo: 'colectivo taxi', nelMioViaggio: 'about a quarter of an hour' },
      ],
      luoghi: [
        { nome: 'Melchor de Mencos-Benque Viejo border', gps: [17.0675, -89.1525], orari: 'Given on the trip as open every day 6:00-22:00', nota: 'When leaving Guatemala you fill in the online traveller declaration (SAT). For Italian citizens, Belize entry is with a passport valid for six months, up to 30 days without a visa; they may ask for an onward ticket and proof of funds for the stay.', fonti: ['vs-gtm', 'vs-blz', 'sat-gt'] },
        { nome: 'San Ignacio', gps: [17.1586, -89.0697], nota: 'Compact centre with a market, restaurants along Burns Avenue and Cayo District agencies.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'San Ignacio, three nights (accommodation not recorded).',
      nota: 'Viaggiare Sicuri advises caution in the Petén towards the Belize border and advises against the areas right along the border on the Belizean side: pass through, do not stop. Arrive with few quetzales left over: only worth changing small amounts. Book the ATM tour at least a day ahead.',
    },
    {
      numero: 14,
      fino: 15,
      titolo: 'The ATM cave, Xunantunich and Mountain Pine Ridge',
      paginaSito: '/esperienze/belize/grotta-atm',
      racconto:
        'The ATM cave, Actun Tunichil Muknal: a jungle walk with three river crossings, then you swim into an underground river and carry on for hours in cold water. In the upper chamber you walk in socks among ceramics and human remains left by the Maya, including the «Crystal Maiden». No photos: phones and cameras are banned. The next day is lighter: Xunantunich, across the Mopan river on a small hand-cranked ferry, and in the afternoon the Rio On pools in the Mountain Pine Ridge.',
      tratte: [
        { da: 'San Ignacio', a: 'ATM cave car park', km: 39, minuti: 76, nelMioViaggio: 'about an hour' },
        { da: 'San Ignacio', a: 'Xunantunich', km: 12, minuti: 17 },
        { da: 'San Ignacio', a: 'Rio On Pools', km: 40, minuti: 63 },
      ],
      luoghi: [
        { nome: 'Actun Tunichil Muknal (ATM)', gps: [17.13, -88.8658], orari: '8:00-17:00', biglietto: 'NICH admission $60 for non-residents (2025 regulations; to be checked whether USD or BZD); day tour with guide, lunch and gear over 100 USD', nota: 'Only with licensed guides and limited groups: book ahead. Closed shoes you can get wet, socks for the upper chamber, dry clothes in the minibus.', fonti: ['nich', 'osm'] },
        { nome: 'Xunantunich', gps: [17.0891, -89.1414], biglietto: 'Free ferry; admission of a few dollars, usually in cash', nota: 'From the El Castillo pyramid you can see Guatemala. Best in the morning.', fonti: ['osm'] },
        { nome: 'Rio On Pools and Mountain Pine Ridge', gps: [16.9896, -88.9782], nota: 'Dirt roads: organised tour or a high-clearance car; after heavy rain ask at the agency.', fonti: ['osm'] },
        { nome: 'Caracol', gps: [16.7612, -89.1185], nota: 'Optional: the largest Maya site in Belize, a full separate day with a tour.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'San Ignacio market', cosa: 'On Saturday mornings, among the cheapest places to eat in Belize', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'San Ignacio.',
      costiNoti: ['ATM tour: over 100 USD per person'],
    },
    {
      numero: 16,
      fino: 17,
      titolo: 'Placencia and Laughing Bird Caye',
      paginaSito: '/destinazioni/belize/placencia-hopkins',
      racconto:
        'From the Hummingbird Highway to the Southern Highway, 4-5 hours to Placencia, a sand peninsula crossed on foot by the Sidewalk: it is the first place on the trip with the postcard Caribbean beach. The next day the boat trip to Laughing Bird Caye, an island national park with nearby reefs, snorkelling and lunch. Between March and June, around the full moon, Gladden Spit offers a chance, never guaranteed, of whale sharks.',
      tratte: [
        { da: 'San Ignacio', a: 'Placencia', km: 188, minuti: 228, mezzo: 'shuttle', nelMioViaggio: '4-5 hours, longer by bus with a change in Dangriga' },
        { da: 'Placencia', a: 'Laughing Bird Caye', km: 20, minuti: 60, mezzo: 'boat', nelMioViaggio: 'about an hour\'s sailing' },
      ],
      luoghi: [
        { nome: 'Placencia Sidewalk', gps: [16.5156, -88.3672], nota: 'You get around the village on foot or by bike. In high season (December-April) book accommodation.', fonti: ['osm'] },
        { nome: 'Laughing Bird Caye National Park', gps: [16.4438, -88.1964], nota: 'Day trip with lunch and gear; ask whether the park fee is included. Do not touch the coral; use reef-safe sunscreen.', fonti: ['osm'] },
        { nome: 'Cockscomb Basin Wildlife Sanctuary', gps: [16.7801, -88.4574], nota: 'Optional: the jaguar reserve, half a day of trekking, admission on arrival.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Grilled fish and conch ceviche', cosa: 'On the Sidewalk; the back streets are cheaper than the beachfront', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Placencia village, near the Sidewalk (accommodation not recorded).',
      nota: 'At sunset there are sandflies on the beach: repellent and long sleeves. The Italian consular correspondent for Belize is in Placencia (see Emergencies). Domestic flights from Belize City in about half an hour.',
    },
    {
      numero: 18,
      titolo: 'Hopkins and Garifuna culture',
      paginaSito: '/destinazioni/belize/placencia-hopkins',
      racconto:
        'Less than an hour and a half to Hopkins, a Garifuna village on the coast: Garifuna language, music and dance are UNESCO heritage. A drumming lesson with a village master, hudut (fish in coconut milk with mashed green plantain) in a family restaurant, and for the rest beach and bike. It is the day meant for slowing down.',
      tratte: [
        { da: 'Placencia', a: 'Hopkins', km: 65, minuti: 88, nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        { nome: 'Hopkins', gps: [16.8604, -88.2845], nota: 'Drumming lessons to book in the village, an hour or a little more, price to agree. Bikes often free at the lodgings.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Garifuna hudut', cosa: 'In family restaurants, sometimes to order the day before', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hopkins (accommodation not recorded).',
    },
    {
      numero: 19,
      fino: 20,
      titolo: 'Caye Caulker: Hol Chan and Shark Ray Alley',
      paginaSito: '/destinazioni/belize/caye-caulker',
      racconto:
        'Three hours to Belize City, a taxi straight to the terminal and the water taxi to Caye Caulker, about 45 minutes. No cars on the island, only golf carts and bikes, and the motto Go Slow. The next day the boat trip to Hol Chan, where the reef opens up and fish, turtles and barracuda gather, and to Shark Ray Alley, in the water a metre from nurse sharks and rays. The island\'s shore is mangroves and jetties, not beach: you swim offshore, or at The Split at sunset.',
      tratte: [
        { da: 'Hopkins', a: 'Belize City', km: 133, minuti: 149, nelMioViaggio: 'about three hours' },
        { da: 'Belize City', a: 'Caye Caulker', km: 33, minuti: 45, mezzo: 'water taxi', nelMioViaggio: 'about 45 minutes' },
      ],
      luoghi: [
        { nome: 'Hol Chan Marine Reserve and Shark Ray Alley', gps: [17.8628, -87.9772], biglietto: 'Reserve fee around 15 USD, under review in 2026: ask the agency whether it is included', nota: 'Strong current in the channel. Choose operators that do not feed the sharks and rays.', fonti: ['holchan', 'osm'] },
        { nome: 'The Split', gps: [17.7496, -88.0239], nota: 'The channel opened by a hurricane: swimming and sunset; free entry, you only pay at the bar.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Lobster and conch ceviche', cosa: 'Lobster in season from mid-June to February', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Caye Caulker, two nights (accommodation not recorded). On the island almost everything is paid in cash and there are few ATMs.',
      nota: 'Viaggiare Sicuri reports petty crime especially in Belize City and Dangriga: in Belize City only taxis between bus and terminal, no walking around with luggage. On the water taxi keep your backpack in a waterproof bag.',
    },
    {
      numero: 21,
      fino: 22,
      titolo: 'Ambergris Caye, the Blue Hole and Belize City',
      paginaSito: '/destinazioni/belize/ambergris-caye',
      racconto:
        'Half an hour by water taxi to San Pedro, on Ambergris Caye, the largest and most developed island. It is Great Blue Hole day: the dive (three dives, 300-400 USD, advanced certification often required) shows a blue wall with few fish, while the circle in the famous photo can only be seen from above, on a scenic flight that costs much less. Alternatively Secret Beach, very shallow water. The next morning a last swim, then the quarter-hour flight or the water taxi to Belize City and the night near the airport.',
      tratte: [
        { da: 'Caye Caulker', a: 'San Pedro (Ambergris Caye)', km: 20, minuti: 30, mezzo: 'water taxi' },
        { da: 'San Pedro', a: 'Belize City', km: 58, minuti: 15, mezzo: 'Tropic Air or Maya Island Air flight', nelMioViaggio: 'about an hour and a half by water taxi' },
        { da: 'Belize City', a: 'Philip S. W. Goldson Airport (BZE)', km: 18, minuti: 24 },
      ],
      luoghi: [
        { nome: 'Great Blue Hole', gps: [17.3153, -87.5344], nota: 'Scenic flight from San Pedro or Caye Caulker; the dive only with suitable certification and a booking.', fonti: ['osm'] },
        { nome: 'Secret Beach', gps: [17.9731, -87.972], nota: 'Dirt road, full of puddles after rain: take the golf cart slowly; you need a driving licence.', fonti: ['osm'] },
        { nome: 'San Pedro town centre', gps: [17.9214, -87.9611], nota: 'Evening market and fish stalls cheaper than the seafront.', fonti: ['osm'] },
        { nome: 'Philip S. W. Goldson Airport (BZE)', gps: [17.5391, -88.3082], nota: 'Before arrival and departure you fill in the digital immigration and customs form. Exit tax usually already in the ticket.', fonti: ['vs-blz', 'bz-forms'] },
      ],
      mangiare: [],
      dormire: 'San Pedro, then a night near Belize City airport, to book in advance: the area has little choice.',
      costiNoti: ['Blue Hole dive 300-400 USD'],
    },
    {
      numero: 23,
      fino: 24,
      titolo: 'Flight to Panama City: Casco Viejo and the Canal',
      paginaSito: '/destinazioni/panama/panama-city',
      racconto:
        'Copa Airlines links Belize City to Panama-Tocumen non-stop in about 2.5 hours, only twice a week: the dates of the hinge have to be fitted to those flights, or you go via San Salvador or Guatemala City. In Panama the clock goes forward an hour and you pay in dollars. The next day the Miraflores locks, at the time of a transit: a container ship squeezing in with a few centimetres to spare on each side justifies the detour. In the afternoon the ruins of Panamá Viejo and the Casco Viejo, with ceviche in a cup at the Mercado de Mariscos.',
      tratte: [
        { da: 'Belize City (BZE)', a: 'Panama-Tocumen (PTY)', km: 1600, minuti: 150, mezzo: 'Copa Airlines flight' },
        { da: 'Tocumen', a: 'Casco Viejo', km: 27, minuti: 30, mezzo: 'taxi, Uber or metro', nelMioViaggio: '30-45 minutes, longer in the evening' },
        { da: 'Casco Viejo', a: 'Miraflores locks', km: 11, minuti: 18 },
        { da: 'Casco Viejo', a: 'Panamá Viejo', km: 10, minuti: 12 },
      ],
      luoghi: [
        { nome: 'Tocumen Airport (PTY)', gps: [9.0714, -79.3835], nota: 'You fill in the customs declaration online. For Italian citizens, visa-free entry for up to 90 days, with a passport valid for at least 90 days and an onward ticket. Metro line 2 from the airport with the rechargeable card, Uber about $15-25 to the Casco, official taxi about $30 agreed at the desk.', fonti: ['vs-pan', 'ana-pa', 'osm'] },
        { nome: 'Miraflores Visitor Center', gps: [8.9957, -79.5905], orari: 'Every day from 8 (closing at 17:00 or 18:00, to be checked)', biglietto: '17.22 USD for non-resident adults', web: 'visitcanaldepanama.com', nota: 'Terraces, canal museum. Check the transit times on the day.', fonti: ['miraflores', 'osm'] },
        { nome: 'Panamá Viejo', gps: [9.0072, -79.4884], nota: 'The city destroyed by pirates in 1671; separate ticket, closed one day a week.', fonti: ['osm'] },
        { nome: 'Casco Viejo', gps: [8.9525, -79.5347], nota: 'The restored areas are fine to walk in the evening too; the neighbouring districts (El Chorrillo, Curundú) are not.', fonti: ['vs-pan', 'osm'] },
        { nome: 'Mercado de Mariscos', gps: [8.9583, -79.539], nota: 'Ceviche in a cup for a couple of dollars, a few minutes\' walk from the Casco.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Mercado de Mariscos', cosa: 'Ceviche, lunch', stato: 'non-provato', fonti: [] },
        { nome: 'Casco Viejo rooftops', cosa: 'Dinner on the first evening', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Casco Viejo, Panama City (accommodation not recorded).',
      nota: 'Panama is UTC-5: 6 hours behind Italian time in winter, 7 during Italian summer time. Taxi or Uber between sights in the hot hours. For San Blas you leave before dawn: the big bag stays in the city.',
    },
    {
      numero: 25,
      fino: 26,
      titolo: 'San Blas, Guna Yala',
      paginaSito: '/destinazioni/panama/san-blas',
      racconto:
        'Alarm around 5 for 2.5-3 hours by 4x4 on a steep mountain road to the port of Cartí, with a checkpoint where you show your passport, then the boat to the islands. It is indigenous territory self-governed by the Guna people: basic cabañas run by families, electricity at set hours, rationed fresh water, meals included. The full day is spent by boat between Isla Perro with its wreck, Isla Aguja, the Cayos Holandeses and the natural pools in open sea. Molas, the hand-sewn textiles, are bought from the women who make them.',
      tratte: [
        { da: 'Panama City', a: 'Port of Cartí', km: 117, minuti: 122, mezzo: '4x4', nelMioViaggio: '2.5-3 hours' },
      ],
      luoghi: [
        { nome: 'Comarca Guna Yala (San Blas)', biglietto: 'Community fee for foreigners around 20 USD, plus 2-5 USD at the port and sometimes a surcharge per island: cash only', nota: 'No ATMs or cards anywhere in the archipelago. Photos of people and houses only after asking; do not take away coconuts or natural objects. Scuba diving is banned by the Sailas: snorkelling only.', fonti: ['gunayala'] },
        { nome: 'Isla Perro and the wreck', gps: [9.5582, -78.8761], nota: 'Snorkelling on the wreck a few metres from the shore.', fonti: ['osm'] },
        { nome: 'Cayos Limones', gps: [9.5667, -78.861], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Meals at the cabaña', cosa: 'Fish, and lobster in season, included in the package', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Cabaña run by a Guna family, package to book through an agency in Panama City (island and family not recorded).',
      nota: 'The Panamanian authorities recommend the yellow fever vaccine for visitors to the Comarca Guna Yala: discuss it with a vaccination centre. The Guna Congress can suspend transport and tourism in strong winds and rough seas. You get wet on the boat: dry bag.',
    },
    {
      numero: 27,
      fino: 29,
      titolo: 'Boquete: coffee, Sendero Los Quetzales and Volcán Barú',
      paginaSito: '/destinazioni/panama/boquete',
      racconto:
        'Back by boat and 4x4 to Panama City, then the Air Panama flight from Albrook to David, about an hour, and 40 minutes to Boquete. After the islands you sleep with the window open. On the first full day a coffee finca with Geisha, and for walkers the Sendero Los Quetzales with a local guide. Around midnight the departure for Volcán Barú: from the summit, on a clear day, you can see both the Pacific and the Caribbean Sea. Descent and rest.',
      tratte: [
        { da: 'Port of Cartí', a: 'Albrook Airport', km: 118, minuti: 124, mezzo: '4x4' },
        { da: 'Albrook', a: 'David', km: 350, minuti: 60, mezzo: 'Air Panama flight' },
        { da: 'David', a: 'Boquete', km: 41, minuti: 48, mezzo: 'bus or taxi', nelMioViaggio: 'about 40 minutes' },
      ],
      luoghi: [
        { nome: 'Boquete coffee fincas', biglietto: '2-3 hour tour about 35-45 USD, by reservation', fonti: [] },
        { nome: 'Sendero Los Quetzales', gps: [8.8465, -82.4897], nota: 'Easier downhill with transport to the start. Frequent rain in the afternoon.', fonti: ['osm'] },
        { nome: 'Volcán Barú (3,475 m)', gps: [8.8089, -82.5424], biglietto: 'Registration and a small fee at the park entrance', nota: 'About 13 km of track each way: 5-6 hours up, 4 down, or a 4x4 with a guide to near the summit. Wind and close to zero degrees before dawn: thermal layers, a powerful head torch, 3 litres of water. Tell your lodging when you expect to be back.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Boquete cafés', cosa: 'Coffee roasted on site, Geisha included', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Boquete town, three nights (accommodation not recorded).',
      nota: 'Domestic flights leave from Albrook, in the city, not from Tocumen: leave a few hours\' margin after coming back from San Blas. Book Barú with a guide or 4x4 the day before.',
    },
    {
      numero: 30,
      fino: 32,
      titolo: 'Bocas del Toro and the way home',
      paginaSito: '/destinazioni/panama/bocas-del-toro',
      racconto:
        'From Boquete you cross the Cordillera to Almirante and take the water taxi to Bocas Town, on Isla Colón: stilt houses, hostels, bars over the water. The next day the boat tour: Cayo Zapatilla, Starfish Beach with starfish in a metre of water, snorkelling at Cayo Coral and, sea permitting, dolphins. On the last morning a stroll to the fish market or a wave at Playa Bluff, then the flight to Panama City.',
      tratte: [
        { da: 'Boquete', a: 'Almirante', km: 152, minuti: 201, mezzo: 'shuttle', nelMioViaggio: 'a few hours, water taxi often included' },
        { da: 'Almirante', a: 'Bocas Town', km: 12, minuti: 30, mezzo: 'water taxi' },
        { da: 'Bocas del Toro', a: 'Panama-Albrook', km: 430, minuti: 60, mezzo: 'Air Panama flight' },
        { da: 'Albrook', a: 'Tocumen', km: 29, minuti: 28, mezzo: 'taxi', nelMioViaggio: '30-60 minutes with traffic' },
      ],
      luoghi: [
        { nome: 'Bocas Town, Isla Colón', gps: [9.3386, -82.2404], nota: 'There are bank ATMs, but it is better to arrive with cash. Lodgings over the water are the nicest and the noisiest.', fonti: ['osm'] },
        { nome: 'Cayo Zapatilla', gps: [9.2655, -82.0552], biglietto: 'Isla Bastimentos marine park fee about 10 USD in cash, if not included; day tour about 50-55 USD, lunch extra', nota: 'Trips to the outer cayos are cancelled in rough seas: keep a spare day.', fonti: ['osm'] },
        { nome: 'Starfish Beach', gps: [9.4048, -82.3255], nota: 'Do not take the starfish out of the water.', fonti: ['osm'] },
        { nome: 'Playa Bluff', gps: [9.3991, -82.2453], nota: 'Surf beach: strong currents, swim only when the sea is calm.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Caribbean cooking in Bocas Town', cosa: 'Fish and coconut chicken, patacones', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Bocas Town, two nights (accommodation not recorded).',
      nota: 'On the sand there are chitras, biting midges you do not feel: proper repellent. Bocas has its own microclimate, often sunnier in September-October and February-March. When leaving Panama the 40 USD departure tax is usually in the ticket. Leave a day\'s margin before the intercontinental flight.',
    },
  ],
  mappa: {
    percorso: ['Antigua', 'Chichicastenango', 'Lake Atitlán', 'Lanquín', 'Flores', 'Tikal', 'Flores', 'San Ignacio', 'Placencia', 'Hopkins', 'Belize City', 'Caye Caulker', 'Ambergris Caye', 'Belize City'],
    ritorno: ['Belize City', 'Panama City', 'San Blas', 'Panama City', 'Boquete', 'Bocas del Toro', 'Panama City'],
    legenda: 'Solid line: Part 1, overland through Guatemala and Belize. Dashed: the Belize City-Panama City flight and Part 2 in Panama, with the domestic flights to David and from Bocas del Toro.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). Shuttles and the dirt roads of Alta Verapaz and Petén almost always take longer: in brackets the times given on the trip. Boat and air legs are estimates.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documents, country by country',
      righe: [
        { voce: 'Guatemala', valore: 'For Italian citizens: passport with at least six months\' validity; no visa for up to 90 days. Online traveller declaration (SAT) compulsory both on entry and on exit. Over 10,000 USD in cash must be declared: strict checks and heavy penalties. On departure, besides the tax in the ticket, 20 GTQ at the airport.', fonti: ['vs-gtm', 'sat-gt'] },
        { voce: 'Belize', valore: 'For Italian citizens: passport with at least six months\' validity; no visa for up to 30 days, with an onward ticket and proof of funds for the stay. At Philip Goldson airport you fill in the digital immigration and customs form.', fonti: ['vs-blz', 'bz-forms'] },
        { voce: 'Panama', valore: 'For Italian citizens: passport with at least 90 days\' validity; no visa for up to 90 days, with an onward ticket (to another country is fine too). Online customs declaration. Departure tax 40 USD, usually in the ticket.', fonti: ['vs-pan', 'ana-pa'] },
        { voce: 'Yellow fever', valore: 'None of the three requires it from travellers arriving from Italy. Panama recommends it for visitors to the Comarca Guna Yala (San Blas) and the Darién: ask a vaccination centre.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'For Italian travellers: register the trip and turn on notifications in the Viaggiare Sicuri app for all three countries.', fonti: ['dsnm'] },
        { voce: 'Insurance', valore: 'Essential: in Guatemala public healthcare is among the most precarious in the region, in Belize facilities are few, in Panama you pay up front. A policy with medical expenses and repatriation.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Three currencies',
      righe: [
        { voce: 'Guatemala', valore: 'Quetzal (GTQ): on 2 Dec 2026 €1 was worth about 8.31 GTQ. Euros are hard to change: US dollars or withdrawals. Cash for lanchas, tuk-tuks, markets and shuttles.', fonti: ['vs-gtm', 'cambio-gtq'] },
        { voce: 'Belize', valore: 'Belize dollar (BZD), fixed at 2 to 1 US dollar: €1 ≈ 2.17 BZD. You can also pay in USD, with change in BZD.', fonti: ['cambio-usd'] },
        { voce: 'Panama', valore: 'US dollar (the balboa only exists as coins, at par). Bring 20 and 50 notes: 100s are accepted reluctantly. Banks hardly ever change euros.', fonti: ['vs-pan'] },
        { voce: 'San Blas', valore: 'Dollars in cash only: no ATMs or cards on any of the islands.', fonti: ['gunayala'] },
        { voce: 'Street money changers', valore: 'Never, not even at the Melchor de Mencos border: only official counters, banks or hotels.', fonti: ['vs-blz'] },
      ],
    },
    {
      titolo: 'Two time zones, phone, power',
      righe: [
        { voce: 'Guatemala and Belize', valore: 'UTC-6 all year: 7 hours behind Italian time in winter, 8 during Italian summer time (in 2027 from 28 March to 31 October).', fonti: ['vs-gtm', 'vs-blz'] },
        { voce: 'Panama', valore: 'UTC-5: 6 hours behind Italian time in winter, 7 during summer time. The flight from Belize City loses you an hour.', fonti: ['vs-pan'] },
        { voce: 'SIM', valore: 'Tigo or Claro in Guatemala, Digi or Smart in Belize, Tigo, Claro, Digicel or +Móvil in Panama. A regional eSIM saves registering a SIM at every border. Little or no signal in San Blas.', fonti: ['vs-gtm', 'vs-pan'] },
        { voce: 'Dialling codes', valore: 'Guatemala +502, Belize +501, Panama +507; for Italy 0039.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Power', valore: '110-120 V, type A and B sockets in all three countries: one adapter for Italian plugs for the whole trip.', fonti: ['vs-pan'] },
      ],
    },
    {
      titolo: 'Borders and flights',
      righe: [
        { voce: 'Melchor de Mencos', valore: 'The only overland crossing of the trip, Guatemala-Belize. Exit with the SAT declaration, then on foot to the Belizean checkpoint; green-plated colectivo taxi to San Ignacio.', fonti: ['sat-gt'] },
        { voce: 'Belize City-Panama', valore: 'Copa Airlines flies BZE-PTY non-stop twice a week (on the trip Tuesday and Friday): check the days before fixing your dates. Alternatively a stopover in San Salvador or Guatemala City.', fonti: ['copa'] },
        { voce: 'Domestic flights', valore: 'Belize: Tropic Air and Maya Island Air. Panama: Air Panama from Albrook, the city airport; Copa and international flights from Tocumen.', fonti: ['vs-pan'] },
        { voce: 'Roads', valore: 'Tourist shuttles by day, never night transfers. Viaggiare Sicuri reports armed hold-ups of vehicles on the Ruta al Pacífico and Ruta Nacional 14 in Guatemala too, and in Panama advises against intercity buses outside the Metro and Metrobus.', fonti: ['vs-gtm', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Climate and timing',
      righe: [
        { voce: 'Dry season', valore: 'December to April for almost every stop. In Guatemala it rains from June to November; in Belize cyclones are more frequent from June to November; in Panama the wet season runs from late April to late December, heaviest in October-November.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'At altitude', valore: 'Acatenango and Barú close to zero at night; Antigua cool in December-January.', fonti: ['vs-gtm'] },
        { voce: 'Bocas del Toro', valore: 'A microclimate of its own, often sunnier in September-October and February-March.' },
        { voce: 'Festivals', valore: 'Semana Santa in Antigua (March-April) with sky-high prices and crowds; Garifuna Settlement Day on 19 November in Belize; Panama Carnival in February or March.' },
      ],
    },
    {
      titolo: 'Safety',
      righe: [
        { voce: 'Guatemala', valore: 'Widespread crime in the capital and the cities. Avoid the border areas with Mexico; caution in Alta Verapaz, Izabal and in the Petén towards Mexico and Belize. General elections in 2027: stay away from crowds. If robbed, do not resist.', fonti: ['vs-gtm'] },
        { voce: 'Tourist police', valore: 'PROATUR, tourist assistance: 1500 from within Guatemala or +502 2290 2810.', fonti: ['vs-gtm', 'gt-numeri'] },
        { voce: 'Belize', valore: 'Petty crime especially in Belize City and Dangriga; the areas right along the border with Guatemala, where there have been shootings, are strongly advised against.', fonti: ['vs-blz'] },
        { voce: 'Panama', valore: 'Avoid the working-class districts of the capital (Curundú, El Chorrillo, San Miguelito) and the city of Colón; eastern Darién is advised against. There are sometimes local curfews: check.', fonti: ['vs-pan'] },
        { voce: 'Taxis', valore: 'In Guatemala Uber or tracked apps; in Belize and Panama only licensed taxis or radio taxis.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Mosquitoes', valore: 'Dengue throughout the region; malaria in northern Guatemala (Petén, Alta Verapaz) and in Belize. On 16 Nov 2026 Panama declared a national malaria alert, including the capital. Repellent, long sleeves, mosquito nets; prophylaxis to discuss with your doctor.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Vaccinations', valore: 'Hepatitis A and B recommended by vaccination centres; yellow fever for San Blas (recommended by the Panamanian authorities).', fonti: ['vs-gtm', 'vs-pan'] },
        { voce: 'Water', valore: 'Bottled in Guatemala and Belize, no ice of doubtful origin. In Panama City tap water is drinkable, but Viaggiare Sicuri still recommends bottled water.', fonti: ['vs-gtm', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Etiquette and good practice',
      righe: [
        { voce: 'Certified guides', valore: 'For Acatenango, the ATM cave and San Blas: they are not a formality, they are safety and local rules.' },
        { voce: 'Photos', valore: 'People, Maya rituals and Guna houses only with permission.' },
        { voce: 'Markets', valore: 'Haggle politely; on Guna molas, which take weeks of work, haggling too hard is rude.' },
        { voce: 'Sea', valore: 'Do not touch the coral, do not feed the sharks and rays, starfish stay in the water.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Part 1 only', valore: 'Twenty-two days in Guatemala and Belize make a complete trip: fly home from Belize City or Guatemala City.' },
        { voce: 'Part 2 only', valore: 'The ten days in Panama also work on their own, arriving at and leaving from Tocumen.' },
        { voce: 'Caracol and Cockscomb', valore: 'Two extra days in the Cayo and on the south coast for those with time.' },
        { voce: 'Whale sharks', valore: 'At Gladden Spit between March and June, around the full moon, with licensed operators: a bonus, not a goal.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Guatemala: police (PNC)', valore: '110', fonti: ['gt-numeri'] },
      { voce: 'Guatemala: fire brigade and ambulances', valore: '122 · 123', fonti: ['gt-numeri'] },
      { voce: 'Guatemala: PROATUR, tourist assistance', valore: '1500 · +502 2290 2810', fonti: ['vs-gtm', 'gt-numeri'] },
      { voce: 'Belize: emergencies', valore: '911', fonti: ['vs-blz'] },
      { voce: 'Panama: emergencies', valore: '911 · police 104 · ambulances 107', fonti: ['vs-pan'] },
      { voce: 'Panama: tourist police', valore: '+507 511 6511', fonti: ['vs-pan'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Guatemala City', cosa: 'Covers Guatemala', indirizzo: '12 Calle 6-49, Zona 14, Ciudad de Guatemala', telefono: '+502 2213 3000 · emergencies +502 5205 9079 · consolato.guatemala@esteri.it', web: 'ambguatemala.esteri.it', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { nome: 'Italian consular correspondent in Panajachel', cosa: 'Lake Atitlán', indirizzo: 'Calle Principal 6-39, Zona 1, Barrio Norte, Panajachel', telefono: '+502 4061 9306', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { nome: 'Italian consular correspondent for Alta and Baja Verapaz', cosa: 'Cobán and Lanquín area', indirizzo: '2a Calle 2-93, Zona 7, Colonia Santo Domingo, Alta Verapaz', telefono: '+502 4739 6060', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { ...ambasciataMessico, cosa: 'Also covers Belize, where there is no Italian embassy.', fonti: ['vs-blz'] },
      { nome: 'Italian consular correspondent in Belize', cosa: 'In Placencia, southern Belize', telefono: '+501 610 0488', stato: 'ufficiale', fonti: ['vs-blz'] },
      { nome: 'Embassy of Italy in Panama', cosa: 'Covers Panama; landline Monday-Friday 8:00-15:30, out of hours the on-call mobile', indirizzo: 'P.H. Plaza 58, uffici 601-603, Calle 58 Este e Avenida Ricardo Arango, Obarrio, Ciudad de Panamá', telefono: '+507 225 8948 · on call +507 6942 7852 · ambpana.mail@esteri.it', web: 'ambpanama.esteri.it', stato: 'ufficiale', fonti: ['vs-pan'] },
    ],
    ospedali: [
      { nome: 'Hospital Privado Hermano Pedro', cosa: 'Antigua, private', indirizzo: 'Avenida La Recolección 4, Antigua Guatemala', telefono: '+502 7790 2000', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'Hospital Nacional de Sololá', cosa: 'Lake Atitlán, public', indirizzo: 'Calle final Calzada Venancio Barrios, Sololá', telefono: '+502 7762 4121', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'Hospital Centro Médico Maya', cosa: 'Flores-Santa Elena, private (for Tikal)', indirizzo: '4a Avenida e 2a Calle, Zona 1, Santa Elena, Flores', telefono: '+502 7926 0180', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'La Loma Luz Adventist Hospital', cosa: 'Santa Elena-San Ignacio, Belize', indirizzo: 'George Price Highway, Mile 67, Santa Elena (Cayo)', telefono: '+501 824 2087', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'Belize Medical Associates', cosa: 'Belize City, private', indirizzo: '5791 St Thomas Street, Kings Park, Belize City', telefono: '+501 223 0302', web: 'belizemedical.com', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'San Pedro Polyclinic II', cosa: 'Ambergris Caye', indirizzo: 'Manta Ray Street, San Pedro', telefono: '+501 226 2536', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'Hospital Punta Pacífica', cosa: 'Panama City, private', indirizzo: 'Boulevard Punta Pacífica and Vía Punta Darién, San Francisco, Ciudad de Panamá', telefono: '+507 204 8000 · A&E (emergency department) +507 204 8184', stato: 'ufficiale', fonti: ['govuk-pa'] },
      { nome: 'Hospital Chiriquí', cosa: 'David, private (for Boquete)', indirizzo: 'Avenida 3a and Calle Central, David', telefono: '+507 774 0128', stato: 'ufficiale', fonti: ['govuk-pa'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Forms and online tickets',
      voci: [
        { nome: 'SAT Guatemala', cosa: 'Traveller declaration, on entry and on exit', web: 'cdn.c.sat.gob.gt', stato: 'ufficiale', fonti: ['sat-gt'] },
        { nome: 'Immigration Belize', cosa: 'Digital entry and customs forms', web: 'belizetravel.immigration.gov.bz', stato: 'ufficiale', fonti: ['bz-forms'] },
        { nome: 'ANA Panamá', cosa: 'Traveller customs declaration', web: 'declaraciondeviajero.ana.gob.pa', stato: 'ufficiale', fonti: ['ana-pa'] },
        { nome: 'Boletos Cultura Guatemala', cosa: 'Online tickets for Tikal, sunrise included', web: 'boletos.culturaguate.com', stato: 'ufficiale', fonti: ['tikal'] },
        { nome: 'Visit Canal de Panamá', cosa: 'Tickets for the Miraflores Visitor Center', web: 'visitcanaldepanama.com', stato: 'ufficiale', fonti: ['miraflores'] },
      ],
    },
    {
      gruppo: 'Transport and operators',
      voci: [
        { nome: 'OX Expeditions, Antigua', cosa: 'Acatenango trek, the agency named on the trip', stato: 'non-provato', avviso: 'Contacts to look up locally or online: not recorded.', fonti: [] },
        { nome: 'Copa Airlines', cosa: 'Direct Belize City-Panama flight, twice a week', web: 'copaair.com', stato: 'ufficiale', fonti: ['copa'] },
        { nome: 'Tropic Air · Maya Island Air', cosa: 'Domestic flights in Belize (San Pedro, Caye Caulker, Placencia)', stato: 'non-provato', fonti: [] },
        { nome: 'Air Panama', cosa: 'Domestic flights from Albrook to David and Bocas del Toro', stato: 'non-provato', fonti: ['vs-pan'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Guatemala City, returning from Panama', nota: 'open jaw, no direct flights from Italy' },
      { voce: 'Belize City-Panama flight', nota: 'Copa, fare to be checked' },
      { voce: 'Airport-Antigua shuttle', costo: '$18-20 per person', nota: 'private transfer $65-85 per vehicle' },
      { voce: 'Acatenango admission', costo: 'about 100 GTQ', nota: 'plus the trek with an agency' },
      { voce: 'Semuc Champey', costo: 'from 50 GTQ' },
      { voce: 'Tikal with sunrise', costo: '250 GTQ', nota: 'about €30' },
      { voce: 'ATM cave with tour', costo: 'over 100 USD' },
      { voce: 'Hol Chan', costo: 'about 15 USD', nota: 'fee, plus the boat trip' },
      { voce: 'Blue Hole dive', costo: '300-400 USD', nota: 'the scenic flight costs less' },
      { voce: 'Miraflores', costo: '17.22 USD' },
      { voce: 'Guna Yala fees', costo: 'about 20 USD plus 2-5 at the port', nota: 'plus the package with 4x4, boat and meals' },
      { voce: 'Coffee finca in Boquete', costo: '35-45 USD' },
      { voce: 'Bocas del Toro tour', costo: '50-55 USD', nota: 'plus about 10 USD for Cayo Zapatilla' },
      { voce: 'Air Panama domestic flights', nota: 'Albrook-David and Bocas-Albrook, to be booked' },
      { voce: 'Hotels, 31 nights', nota: 'Belize costs almost twice as much as Guatemala' },
    ],
    nota: 'The trip has no recorded prices paid: here you have published fees and estimates from the site\'s pages. Belize is the most expensive part, especially diving and domestic flights.',
    cambio: 'Reference exchange rate: €1 = 1.0856 USD (ECB, 2 Dec 2026); €1 ≈ 8.31 GTQ (1 Dec 2026); €1 ≈ 2.17 BZD (BZD fixed at 2 to 1 USD). For 100 GTQ count about €12, for 100 BZD about €46.',
    cambioFonti: ['cambio-usd', 'cambio-gtq'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity (Guatemala and Belize require it)', 'Onward tickets out of each country', 'Receipts for the SAT, Belize and Panama forms', 'Health insurance policy', 'US dollars in 20 and 50 notes', 'Two payment cards', 'This guide'] },
    { gruppo: 'Volcanoes', voci: ['Thermal layers and a light down jacket', 'Gloves and hat', 'Head torch with spare batteries', 'Hiking boots', '3-litre water bottle'] },
    { gruppo: 'Water and sea', voci: ['Shoes you can get wet (ATM, Semuc)', 'Spare socks for the ATM cave', 'Dry bag', 'Mask and snorkel', 'Reef-safe sunscreen'] },
    { gruppo: 'Health', voci: ['Strong repellent, also for sandflies and chitras', 'Anti-diarrhoea tablets', 'Travel sickness remedies (shuttles and the road to Cartí)', 'Personal medicines for the whole trip', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaCentroAmerica,
  frasario: [
    ...frasiCentroAmerica.slice(0, 3),
    {
      gruppo: 'Belize, in English',
      frasi: [
        { it: 'Asking the water taxi fare', loc: 'how much is the water taxi?' },
        { it: 'Paying in US dollars', loc: 'do you take US dollars?' },
        { it: 'Getting change in Belize dollars', loc: 'change in Belize dollars' },
        { it: 'Take it easy (the Caye Caulker motto)', loc: 'go slow' },
      ],
    },
    frasiCentroAmerica[3],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Central America in 32 days', path: '/viaggi/centro-america-itinerario' },
    { titolo: 'Guatemala, the country page', path: '/destinazioni/guatemala' },
    { titolo: 'Belize, the country page', path: '/destinazioni/belize' },
    { titolo: 'Panama, the country page', path: '/destinazioni/panama' },
    { titolo: 'The Acatenango trek', path: '/esperienze/guatemala/trekking-acatenango' },
    { titolo: 'The ATM cave', path: '/esperienze/belize/grotta-atm' },
    { titolo: 'A night on a San Blas island', path: '/esperienze/panama/notte-isola-san-blas' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Flights, park fees and border rules change often: check the source before you leave.',
  nonVerificato: [
    'Days of the Copa Belize City-Panama flights: Copa confirms two flights a week; the days (Tuesday and Friday) come from the trip',
    'Guna Yala entry fee (20 USD from an undated article) and the port and per-island fees',
    '2026 price of Semuc Champey (the CONAP figure is from 2023) and of Acatenango (unofficial sources agree on 100 GTQ)',
    'Currency of the NICH fee of 60 for the ATM cave and tour prices',
    'Hol Chan fee: 15 USD since 2024, increase under discussion in 2026',
    'Closing time of Miraflores (17:00 or 18:00) and closing day of Panamá Viejo',
    'Opening hours of the Melchor de Mencos border (6:00-22:00 on the trip)',
    'Prices of Xunantunich, Laughing Bird Caye, Cockscomb, Volcán Barú, Cayo Zapatilla and the Bocas and Boquete tours',
    'Boat and air legs: kilometres and minutes are estimates',
    'Accommodation, restaurants and prices paid: not recorded on the trip, which is still a draft',
    'Contacts for OX Expeditions, Tropic Air, Maya Island Air and Air Panama',
  ],
  fonti: [...fonti],
}
