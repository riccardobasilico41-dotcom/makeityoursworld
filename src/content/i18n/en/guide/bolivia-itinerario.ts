import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/bolivia-itinerario.ts.
 *
 * PDF guide «Bolivia in 19 days». The story comes from
 * src/content/viaggi/49-bolivia-itinerario.md and from the pages
 * src/content/destinazioni/bolivia.ts, src/content/esperienze/bolivia.ts.
 * In the markdown the first-person passages are still drafts to be confirmed:
 * here the text is impersonal and adds no memories.
 *
 * Documents, safety, embassy, emergency numbers, exchange rate and flights
 * checked on the web on 2 Dec 2026 (Viaggiare Sicuri, Foreign Office,
 * Banco Central de Bolivia, ECB). Site fees in bolivianos come from the
 * website's pages and the Bolivian press: since 29 Jun 2026 the boliviano
 * floats, so they need to be reconfirmed.
 *
 * Road: OSRM on OpenStreetMap data, free-flowing traffic. Flights: straight-line
 * distance. Coordinates: OpenStreetMap, taken from the website's pages.
 */

export const guidaBoliviaItinerario: Guida = {
  slug: 'bolivia-itinerario',
  tripSlug: 'bolivia-itinerario',
  paese: 'Bolivia',
  titolo: 'Bolivia',
  sottotitolo:
    'Nineteen days from La Paz to the Salar de Uyuni, Lake Titicaca, Potosí and Sucre, down to the pampas of the Amazon. Altitude, cash, road blockades: everything you need to know beforehand.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'This trip climbs in steps. You land at El Alto, at over 4,000 metres, spend two days in La Paz just getting used to the altitude, then Lake Titicaca, the Carretera de la Muerte, three days by 4x4 between the Salar de Uyuni and the lagoons of the Sud Lípez, the mines of Potosí, colonial Sucre. At the end a forty-minute flight drops down to the humid heat of the pampas of the Rio Yacuma.',
    'The day-by-day itinerary is on the website. Here you will find the legs with kilometres and times, the coordinates of the places, the known ticket prices, the rules for choosing an operator for the Uyuni tour and the Carretera, the numbers to keep in your pocket and what changed in 2026: the boliviano no longer has a fixed exchange rate, the government declared a state of emergency against road blockades, and only one airline flies the route to Rurrenabaque.',
    'The practical information was rechecked on 2 Dec 2026 against the sources listed at the end. In Bolivia prices, flights and road conditions change more than elsewhere: before paying for anything important, check the official source and ask locally.',
  ],
  cosaInPiu: [
    'A page for each stop with road kilometres and times, flight durations, GPS coordinates and a QR code to the website page',
    'Altitude explained stop by stop: where you sleep, how high, what to avoid in the first few days',
    'Money in 2026: the boliviano has floated since 29 June, €1 is worth about 13 bolivianos, you need clean dollars and cash for tours and admissions',
    'State of emergency, road blockades and fake police officers: what Viaggiare Sicuri and the Foreign Office say in December 2026',
    'Italian Embassy in La Paz with its emergency mobile, honorary consulate in Sucre, clinics in La Paz',
    'Budget, packing list for altitude and the Amazon, Spanish phrasebook with a few words of Aymara and Quechua',
  ],
  tappe: [
    { nome: 'La Paz', gps: [-16.49571, -68.13356], giorno: 'Days 1-2 · Days 5-7 · Day 15 · Day 19', etichetta: 'destra' },
    { nome: 'Tiwanaku', gps: [-16.55479, -68.67343], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Copacabana', gps: [-16.16658, -69.08564], giorno: 'Days 3-5', etichetta: 'sinistra' },
    { nome: 'Isla del Sol', gps: [-16.03871, -69.14526], giorno: 'Days 4-5', etichetta: 'sopra' },
    { nome: 'Carretera de la Muerte', gps: [-16.29204, -67.80457], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Uyuni', gps: [-20.46, -66.825], giorno: 'Day 8 · Days 10-11', etichetta: 'destra' },
    { nome: 'Isla Incahuasi', gps: [-20.24278, -67.62528], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Laguna Colorada', gps: [-22.19861, -67.78111], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Laguna Verde', gps: [-22.795, -67.825], giorno: 'Day 10', etichetta: 'sotto' },
    { nome: 'Potosí', gps: [-19.58891, -65.7535], giorno: 'Days 11-12', etichetta: 'destra' },
    { nome: 'Sucre', gps: [-19.04788, -65.25951], giorno: 'Days 13-15', etichetta: 'destra' },
    { nome: 'Rurrenabaque', gps: [-14.44222, -67.52833], giorno: 'Day 16 · Days 18-19', etichetta: 'sinistra' },
    { nome: 'Santa Rosa del Yacuma', gps: [-14.07968, -66.79241], giorno: 'Days 16-18', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'La Paz, two days for the altitude',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        'The plane lands at El Alto, above 4,000 metres, and in a few hours you go from sea level to the highest altitude of the first week. On the first day the plan is to rest: water, coca tea, a short walk and a light dinner. On the second day you get around more, but slowly: the cable cars of Mi Teleférico (red and yellow lines for the view over the basin), the Mercado de las Brujas near San Francisco, the Valle de la Luna by taxi in the afternoon. If you are in La Paz on a Sunday you can see the cholitas luchadoras in El Alto.',
      tratte: [
        { da: 'El Alto Airport (LPB)', a: 'Central La Paz (Plaza Murillo)', km: 11, minuti: 16, mezzo: 'taxi, 30-45 minutes with traffic' },
        { da: 'Central La Paz', a: 'Valle de la Luna', km: 12, minuti: 15, mezzo: 'taxi' },
      ],
      luoghi: [
        { nome: 'El Alto International Airport (LPB)', gps: [-16.5133, -68.1923], nota: 'Above 4,000 metres. Use an airport taxi with the price agreed before you get in, or the hotel transfer: Viaggiare Sicuri recommends only authorised, pre-booked taxis.', fonti: ['vs', 'osm'] },
        { nome: 'Mi Teleférico', orari: 'Every day; times for each line on the website', biglietto: '3 bolivianos for the first line, 2 for each change', web: 'miteleferico.bo', gps: [-16.49148, -68.14482], nota: 'A network of urban cable cars; red and yellow lines for the views. Going up to El Alto takes you above 4,000 metres.', fonti: ['eju-teleferico', 'osm'] },
        { nome: 'Plaza Murillo', gps: [-16.49571, -68.13356], nota: 'Government Palace, Parliament, cathedral. During demonstrations the police close the access roads.', fonti: ['osm'] },
        { nome: 'Basilica of San Francisco and Mercado de las Brujas', indirizzo: 'Plaza San Francisco, calle Linares and Sagárnaga', gps: [-16.49648, -68.13736], nota: 'The market is a few minutes uphill from the basilica. Ask before photographing people.', fonti: ['osm'] },
        { nome: 'Valle de la Luna', indirizzo: 'Mallasa, southern zone', biglietto: 'About 15 bolivianos', gps: [-16.56762, -68.09379], nota: 'About an hour for the visit.', fonti: ['osm'] },
        { nome: 'El Alto, cholitas luchadoras', gps: [-16.49783, -68.17063], nota: 'Usually on Sunday afternoons at the Multifuncional in El Alto, times vary. The feria 16 de Julio is on Thursdays and Sundays. Better not to walk around El Alto in the evening.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Sopocachi for restaurants and evenings out, San Pedro and the centre for prices and closeness to the agencies. The name of the accommodation was not noted on the trip.',
      nota: 'La Paz is at about 3,640 metres. No alcohol and no exertion for the first two days. Headache and shortness of breath are normal; vomiting, confusion or trouble walking straight are not: go down in altitude and see a doctor.',
      costiNoti: ['Cable car 3 bolivianos (about €0.23), 2 for each change of line', 'Valle de la Luna about 15 bolivianos (about €1.20)'],
    },
    {
      numero: 3,
      titolo: 'Tiwanaku and Copacabana',
      paginaSito: '/destinazioni/bolivia/titicaca-boliviano',
      racconto:
        'In the morning the ruins of Tiwanaku, capital of a civilisation older than the Incas: the semi-subterranean temple, the Kalasasaya with the Gate of the Sun, Puma Punku and the two museums, a couple of hours in all. Then on towards the lake, via the Strait of Tiquina: passengers cross in a small boat, the vehicle on a wooden barge. In Copacabana you climb Cerro Calvario for sunset, slowly, because you are at 3,800 metres. For dinner, trucha, the lake trout.',
      tratte: [
        { da: 'La Paz', a: 'Tiwanaku', km: 69, minuti: 71 },
        { da: 'Tiwanaku', a: 'Copacabana (Strait of Tiquina)', km: 172, minuti: 171, mezzo: 'including the Tiquina crossing' },
      ],
      luoghi: [
        { nome: 'Tiwanaku, site and museums', biglietto: 'Single ticket about 100 bolivianos for foreigners (15 for Bolivians), covering Kalasasaya, Puma Punku and the lítico and cerámico museums', web: 'tiwanaku.gob.bo', gps: [-16.55479, -68.67343], nota: 'Best in the morning. Tours from La Paz combining Tiwanaku with the transfer to the lake are the most convenient option.', fonti: ['lostiempos-tiwanaku', 'osm'] },
        { nome: 'Puma Punku', gps: [-16.56169, -68.67959], nota: 'Included in the single ticket.', fonti: ['lostiempos-tiwanaku', 'osm'] },
        { nome: 'Strait of Tiquina', gps: [-16.22172, -68.85297], biglietto: 'Small passenger boat: a few bolivianos', fonti: ['osm'] },
        { nome: 'Basilica of Copacabana', biglietto: 'Free entry', gps: [-16.16658, -69.08564], nota: 'At weekends, the blessing of the cars in front of the basilica.', fonti: ['osm'] },
        { nome: 'Cerro Calvario', gps: [-16.16169, -69.09129], nota: 'A steep 30-40 minute climb. Get there half an hour before sunset.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Copacabana, near the lakefront or the basilica. There are few cash machines in Copacabana: arrive with cash.',
      nota: 'Viaggiare Sicuri reports violent robberies and express kidnappings of foreigners around Lake Titicaca, and the Foreign Office recommends a direct bus between Copacabana and La Paz. If you enter or leave Peru at Kasani you must have the exit and entry stamps on both sides.',
      costiNoti: ['Tiwanaku about 100 bolivianos (about €7.70)'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: 'Isla del Sol and back to La Paz',
      paginaSito: '/destinazioni/bolivia/titicaca-boliviano',
      racconto:
        'The morning shared boat takes you to Isla del Sol, to Yumani or Challapampa. On the island you walk along the ridge, always at around 4,000 metres, among terraces, Chincana and the Roca Sagrada; each community charges a small toll. Spending a night there gives you the island without the day groups. The next morning the Inca Stairway at Yumani at dawn, then the boat to Copacabana and the bus to La Paz.',
      tratte: [
        { da: 'Copacabana', a: 'Isla del Sol (Yumani)', km: 15, minuti: 90, mezzo: 'shared boat, 1.5-2 hours' },
        { da: 'Copacabana', a: 'La Paz', km: 147, minuti: 153, mezzo: 'tourist bus, 3.5-4 hours including Tiquina' },
      ],
      luoghi: [
        { nome: 'Isla del Sol: Chincana and Roca Sagrada', gps: [-15.99028, -69.20278], biglietto: 'Community tolls, in cash', nota: 'Tensions between the communities have at times closed the northern part: ask locally before planning the whole ridge.', fonti: ['osm'] },
        { nome: 'Yumani, Inca Stairway and Fountain', gps: [-16.03871, -69.14526], fonti: ['osm'] },
        { nome: 'Challapampa Museum', gps: [-15.99737, -69.18305], fonti: ['osm'] },
        { nome: 'Pilko Kaina', gps: [-16.04867, -69.14421], biglietto: 'Small community toll', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'One night on the island in a simple place without heating: the nights are cold all year round. Then La Paz. On the island there are no cash machines and cards are not accepted.',
      nota: 'The Foreign Office warns that boats on Lake Titicaca are often very basic: check that there are life jackets. Leave your big bag at the hotel in Copacabana and take only your backpack to the island.',
    },
    {
      numero: 6,
      titolo: 'The Carretera de la Muerte by mountain bike',
      paginaSito: '/esperienze/bolivia/carretera-de-la-muerte',
      racconto:
        'The descent on the old Yungas road: about 64 km and more than 3,400 metres of drop, from the La Cumbre pass (4,650 m) to the forest at Yolosa (1,200 m). You start in the cold and arrive in humid heat. For this activity the price of the tour matters for safety: almost all reported accidents involve budget operators with poorly maintained bikes and large groups. Back to La Paz in the evening.',
      tratte: [
        { da: 'La Paz', a: 'La Cumbre (start)', km: 23, minuti: 24, mezzo: "operator's van" },
        { da: 'La Cumbre', a: 'Yolosa', km: 64, minuti: 300, mezzo: 'mountain bike, downhill with stops' },
      ],
      luoghi: [
        { nome: 'Carretera de la Muerte (Camino a los Yungas)', gps: [-16.29204, -67.80457], biglietto: 'Tour with bike and guide $80-170 depending on the operator; community toll about 50 bolivianos, often extra', nota: 'Ask beforehand which bike you will use, how many people per guide, whether there is full protective gear, a first-aid kit and a support vehicle. The Foreign Office recommends checking the bikes and safety equipment.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'La Paz.',
      nota: 'Only after the acclimatisation days and in the dry season. The Foreign Office also reports suspicion towards people taking photos in coca-growing areas such as the Yungas.',
      costiNoti: ['Premium operators $120-170, budget ones $80-100 (from the website\'s experience page)'],
    },
    {
      numero: 7,
      titolo: 'El Alto and the night bus to Uyuni',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        'A transit day. If it falls on a Thursday or Sunday, the El Alto market, one of the largest in South America, reached by cable car. Otherwise Calle Jaén and its museums, and a round of stocking up on cash, because over the following days cash machines become rare. A backpack for three days by 4x4 with heavy layers. In the evening the night bus to Uyuni; the BoA flight takes about an hour.',
      tratte: [
        { da: 'La Paz', a: 'Uyuni', km: 538, minuti: 600, mezzo: 'night bus, about 10 hours (about 1 hour by air)' },
      ],
      luoghi: [
        { nome: 'Calle Jaén', gps: [-16.49223, -68.13587], nota: 'The best-preserved colonial street, with small municipal museums.', fonti: ['osm'] },
        { nome: 'La Paz bus terminal', gps: [-16.49029, -68.14286], nota: 'Tourist bus companies to Uyuni also leave from their own offices in the centre: ask where when you book.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'On the night bus.',
      nota: 'Viaggiare Sicuri reports many thefts of money and documents at the stations and on the vehicles of the La Paz-Oruro-Uyuni route, and in general advises against intercity buses and minibuses because of accidents. If you take the bus, choose a tourist company with seat belts and keep your passport and money on you. A «condicionado» ticket means the company does not guarantee reaching the destination because of blockades.',
    },
    {
      numero: 8,
      fino: 10,
      titolo: 'Salar de Uyuni and Sud Lípez by 4x4',
      paginaSito: '/destinazioni/bolivia/salar-de-uyuni',
      racconto:
        'Arrival in Uyuni at dawn, the train cemetery on the outskirts, then the three-day tour. First day on the salar: over 10,000 km² of salt at 3,650 metres, the perspective photos, Isla Incahuasi with its giant cacti, sunset and the night in a salt hotel. Second day in the Sud Lípez, from lagoon to lagoon: the Árbol de Piedra, Laguna Colorada with its flamingos, the night in basic lodging above 4,000 metres. Third day, up at 4-5 am for the Sol de Mañana geysers, at almost 5,000 metres, the Polques hot springs and Laguna Verde beneath the Licancabur; then the long drive back to Uyuni.',
      tratte: [
        { da: 'Uyuni', a: 'Train cemetery', km: 3, minuti: 5 },
        { da: 'Uyuni', a: 'Isla Incahuasi', km: 97, minuti: 148, mezzo: '4x4 on the salar' },
        { da: 'Isla Incahuasi', a: 'Laguna Colorada', km: 274, minuti: 336, mezzo: '4x4, dirt tracks' },
        { da: 'Laguna Colorada', a: 'Laguna Verde (via Sol de Mañana)', km: 127, minuti: 240, mezzo: '4x4' },
        { da: 'Laguna Verde', a: 'Uyuni', km: 373, minuti: 510, mezzo: '4x4, most of the day' },
      ],
      luoghi: [
        { nome: 'Train cemetery', biglietto: 'Free', gps: [-20.48079, -66.83688], fonti: ['osm'] },
        { nome: 'Salar de Uyuni', gps: [-20.13377, -67.48913], nota: 'Fierce glare from the sun: proper sunglasses and high-factor sun cream from the very first minute.', fonti: ['osm'] },
        { nome: 'Isla Incahuasi', biglietto: 'About 30 bolivianos, in cash', gps: [-20.24278, -67.62528], fonti: ['osm'] },
        { nome: 'Árbol de Piedra', gps: [-22.05167, -67.88333], fonti: ['osm'] },
        { nome: 'Laguna Colorada (Reserva Eduardo Avaroa)', biglietto: 'Reserve entry about 150 bolivianos, in cash', gps: [-22.19861, -67.78111], nota: 'Paid at the park entrance and valid for the whole tour inside the reserve. 2026 fee to be reconfirmed with the agency.', fonti: ['osm'] },
        { nome: 'Sol de Mañana geysers and Polques hot springs', biglietto: 'Hot springs: a few bolivianos, extra', gps: [-22.42639, -67.75972], nota: 'Do not step beyond the marked limits: the ground around the pools can give way. Swimsuit in your day pack.', fonti: ['osm'] },
        { nome: 'Laguna Verde', gps: [-22.795, -67.825], nota: 'Anyone continuing to Chile gets off here for San Pedro de Atacama; this itinerary returns to Uyuni.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Night 1 in a salt hotel, night 2 in basic lodging in the Sud Lípez, often without heating, below freezing. Sleeping bag to rent from the agency if not included. Night 3 in Uyuni.',
      nota: 'Book the tour from La Paz or online with an agency you can check, not with the street agencies in Uyuni. Before setting off, check the seat belts and spare tyre of the 4x4 and ask whether the guide has a satellite phone: Viaggiare Sicuri recommends one for the Salar, where there is no mobile signal. Leave the agency\'s contact details at home. If you suffer from the altitude, tell the driver straight away.',
      costiNoti: ['Shared 3-day tour: $200-350 depending on the operator; admissions extra', 'Tip for the driver-cook at the end of the tour'],
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Potosí and the Cerro Rico mines',
      paginaSito: '/destinazioni/bolivia/sucre-potosi',
      racconto:
        'Four hours of paved altiplano to Potosí, at 4,000 metres, the city whose Cerro Rico silver financed the Spanish empire. On the first afternoon the Casa Nacional de la Moneda, the old mint, only with a guided tour. The next day the visit to the still-active tunnels with a former miner: helmet, lamp, boots, narrow, hot passages. It is a workplace: you bring a small gift bought at the miners\' market.',
      tratte: [{ da: 'Uyuni', a: 'Potosí', km: 205, minuti: 193, mezzo: 'scheduled bus, about 4 hours' }],
      luoghi: [
        { nome: 'Casa Nacional de la Moneda', indirizzo: 'Calle Ayacucho, Potosí', biglietto: 'About 40 bolivianos, only with a guide at fixed times', gps: [-19.58824, -65.75415], nota: 'Since 2026 the building has been under restoration: check the tour times and open rooms on site.', fonti: ['osm'] },
        { nome: 'Cerro Rico mines', biglietto: 'About 100-150 bolivianos with a Spanish-speaking guide, 150-250 with an English-speaking one, gear and transport included', gps: [-19.61944, -65.74978], nota: 'Half a day, a couple of hours underground. Not advisable if you suffer from claustrophobia or breathing or heart problems. Turn down dynamite demonstrations. Viaggiare Sicuri asks for particular caution in mining areas.', fonti: ['vs', 'osm'] },
        { nome: 'Plaza 10 de Noviembre', gps: [-19.58891, -65.7535], fonti: ['osm'] },
        { nome: 'Convent of Santa Teresa', gps: [-19.58891, -65.75716], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in the centre, near the Casa de la Moneda and the miners\' market.',
      nota: 'Old clothes and a dust mask. If you have heart problems or high blood pressure: Viaggiare Sicuri advises against visits at high altitude.',
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Sucre, the white city',
      paginaSito: '/destinazioni/bolivia/sucre-potosi',
      racconto:
        'Three hours on the road, dropping more than a thousand metres: at 2,800 metres breathing is easier. On the first afternoon Plaza 25 de Mayo with the cathedral, at sunset the Recoleta mirador. The next day the Casa de la Libertad, where independence was signed, the Mercado Central for juices and the almuerzo, the Parque Cretácico with its wall of dinosaur footprints. On a Sunday you can go to the Tarabuco textile market.',
      tratte: [
        { da: 'Potosí', a: 'Sucre', km: 155, minuti: 149, mezzo: 'bus or shared taxi, about 3 hours' },
        { da: 'Central Sucre', a: 'Parque Cretácico', km: 8, minuti: 12 },
        { da: 'Sucre', a: 'Tarabuco (Sundays only)', km: 63, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Plaza 25 de Mayo and cathedral', gps: [-19.04788, -65.25951], fonti: ['osm'] },
        { nome: 'Casa de la Libertad', indirizzo: 'Plaza 25 de Mayo', gps: [-19.04745, -65.26019], nota: 'Guided tour; ask about times on site.', fonti: ['osm'] },
        { nome: 'Recoleta mirador', gps: [-19.05528, -65.25363], nota: 'About 20 minutes uphill on foot from the square.', fonti: ['osm'] },
        { nome: 'Parque Cretácico (Cal Orck\'o)', biglietto: 'About 30 bolivianos with the guide', gps: [-19.00046, -65.23743], nota: 'Best in the morning, with the tourist bus from the centre.', fonti: ['osm'] },
        { nome: 'Mercado Central', gps: [-19.04508, -65.25913], nota: 'Juices in the morning, almuerzo at midday for a few bolivianos.', fonti: ['osm'] },
        { nome: 'Tarabuco market', gps: [-19.1824, -64.91499], nota: 'Sunday mornings only; Yampara textiles.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in the historic centre.',
      nota: 'In Sucre cash machines work better than elsewhere: a good moment to stock up. There is also an honorary Italian consulate here (see Emergencies).',
    },
    {
      numero: 15,
      titolo: 'Flight from Sucre to La Paz',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        'An hour\'s flight in the morning, with half a day in La Paz to withdraw cash and swap backpacks. The next day you go down to forest level: the down jacket and altitude gear can stay in storage at the hotel; for the pampas, light long-sleeved clothes, a hat and shoes that can get wet are enough.',
      tratte: [
        { da: 'Central Sucre', a: 'Alcantarí Airport (SRE)', km: 30, minuti: 31 },
        { da: 'Sucre (SRE)', a: 'La Paz (LPB)', km: 443, minuti: 60, mezzo: 'flight, straight line' },
      ],
      luoghi: [
        { nome: 'Alcantarí Airport (SRE)', gps: [-19.2468, -65.1496], nota: 'About 30 km from the city.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'La Paz, with a taxi already booked for El Alto the next morning.',
      nota: 'The day before, check that the flight to Rurrenabaque is confirmed. Strong repellent and sun cream are best bought in La Paz.',
    },
    {
      numero: 16,
      fino: 18,
      titolo: 'Rurrenabaque and the Yacuma pampas',
      paginaSito: '/destinazioni/bolivia/rurrenabaque-madidi',
      racconto:
        'Forty minutes of flying from 4,000 metres to the humid heat. From Rurrenabaque about three hours of dirt road to Santa Rosa del Yacuma, where you pay the entry fee to the protected area, then the boat to the lodge. Two days on the river: caimans, capybaras, monkeys, birds and pink dolphins, outings at dawn and in the late afternoon, piranha fishing, the night-time search for caimans by torchlight. On the third day you return to town.',
      tratte: [
        { da: 'La Paz (LPB)', a: 'Rurrenabaque (RBQ)', km: 244, minuti: 40, mezzo: 'EcoJet flight, straight line' },
        { da: 'Rurrenabaque', a: 'Santa Rosa del Yacuma', km: 101, minuti: 180, mezzo: 'dirt road, about 3 hours' },
      ],
      luoghi: [
        { nome: 'Rurrenabaque Airport (RBQ)', gps: [-14.42589, -67.50058], nota: 'A small runway: low cloud is enough to cancel the flight. Keep a spare day.', fonti: ['osm'] },
        { nome: 'Santa Rosa del Yacuma', biglietto: 'Pampas entry about 150 bolivianos, in cash, often not included in the tour', gps: [-14.07968, -66.79241], fonti: ['osm'] },
        { nome: 'Yacuma pampas', nota: 'If the guide offers to pull caimans out of the water or to look for anacondas to touch, ask to just watch.', fonti: [] },
        { nome: 'Riverfront and Mirador de la Cruz, Rurrenabaque', gps: [-14.44779, -67.52522], nota: 'At sunset, over the Beni river.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights at the lodge on the Rio Yacuma (included in the tour, mosquito nets), the third in Rurrenabaque.',
      nota: 'Viaggiare Sicuri recommends authorised guides for the Rurrenabaque and Madidi circuit, plenty of repellent and, after medical advice, antimalarial prophylaxis for the Amazon. The Foreign Office reports taxi robberies in Rurrenabaque too: use taxis called by the hotel or agency. Check that there are life jackets on the boat.',
      costiNoti: ['3-day pampas tour roughly $100-200, all inclusive except the entry fee'],
    },
    {
      numero: 19,
      titolo: 'Back to La Paz and departure',
      racconto:
        'The flight from Rurrenabaque carries the same risk of cancellation as the outbound one, which is why the spare day is best kept here, before the international flight. In La Paz, if there is time left, one last ride on the cable car, then El Alto.',
      tratte: [
        { da: 'Rurrenabaque (RBQ)', a: 'La Paz (LPB)', km: 244, minuti: 40, mezzo: 'EcoJet flight' },
        { da: 'Central La Paz', a: 'El Alto Airport', km: 11, minuti: 16, mezzo: 'taxi, 30-45 minutes with traffic' },
      ],
      luoghi: [
        { nome: 'El Alto International Airport (LPB)', gps: [-16.5133, -68.1923], nota: 'Three hours before the international flight. The Foreign Office warns that on departure luggage and passengers are searched by the anti-drugs police, with dogs.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'No night: return flight.',
      nota: 'No coca leaves or coca tea bags in your luggage: Viaggiare Sicuri reminds travellers that they cannot be exported. Spend your last bolivianos before leaving.',
    },
  ],
  mappa: {
    percorso: ['La Paz', 'Tiwanaku', 'Copacabana', 'Isla del Sol', 'Copacabana', 'La Paz', 'Carretera', 'La Paz', 'Uyuni', 'Isla Incahuasi', 'Laguna Colorada', 'Laguna Verde', 'Uyuni', 'Potosí', 'Sucre'],
    ritorno: ['Sucre', 'La Paz', 'Rurrenabaque', 'Santa Rosa'],
    legenda: 'Solid line: overland from La Paz to Lake Titicaca, Uyuni, the Sud Lípez, Potosí and Sucre. Dashed line: the Sucre-La Paz-Rurrenabaque flights and the road to the pampas.',
    notaTempi:
      'Road: OSRM on OpenStreetMap, free-flowing traffic; Bolivian buses take longer and blockades can stop them for days. The 4x4 tour legs are estimates on dirt tracks. Flights: straight-line distance, duration from flight-tracking websites.',
    notaTempiFonti: ['osrm', 'ecojet-rbq', 'boa-uyu'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' validity on entry, plus a return ticket or proof that you will leave the country.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'For Italian citizens, not needed for up to 90 days. At the border they usually stamp 30 days: if you are staying longer, say so on entry.', fonti: ['vs', 'fcdo-ingresso'] },
        { voce: 'Entry overland', valore: 'Get your passport stamped on both sides of the border (exit from Peru or Chile, entry into Bolivia).', fonti: ['fcdo-ingresso'] },
        { voce: 'Customs', valore: 'On arrival you fill in Formulario 250, the baggage declaration; more than $10,000 in cash must be declared.', fonti: ['vs'] },
        { voce: 'Medicines', valore: 'Strict rules: bring the prescription, a doctor\'s certificate with the doses and the purchase receipt, and only the quantities for the trip. Some medicines that are legal in Italy are controlled substances in Bolivia.', fonti: ['vs'] },
        { voce: 'ID when out and about', valore: 'Carry a copy of the photo page and of the entry stamp; the original in the safe.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Dove siamo nel mondo', valore: 'For Italian citizens: register the trip on dovesiamonelmondo.it or in the Viaggiare Sicuri app, and leave the contact details of hotels and agencies at home: on Lake Titicaca, on the Salar and in the Madidi there is often no phone signal.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Health and altitude',
      righe: [
        { voce: 'Altitude', valore: 'El Alto above 4,000 m, La Paz about 3,640, Copacabana and Isla del Sol 3,800-4,000, Salar 3,650, Sud Lípez up to almost 5,000, Potosí 4,000, Sucre 2,800, Rurrenabaque in the lowlands. Two quiet days in La Paz on arrival. People with heart conditions or high blood pressure: Viaggiare Sicuri advises against high altitude.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Yellow fever', valore: 'Compulsory only for those arriving from at-risk countries (not Italy) or who have had stopovers of more than 12 hours there. Strongly recommended for the departments of La Paz, Chuquisaca (Sucre), Beni (Rurrenabaque and the pampas) and others; checks of the yellow card have increased. It must be done at least 10 days before and is valid for life.', fonti: ['vs'] },
        { voce: 'Other diseases', valore: 'Dengue (especially Santa Cruz and Beni, peak December-March), chikungunya, Zika, malaria in the lowlands: for the Amazon, discuss antimalarial prophylaxis with your doctor.', fonti: ['vs'] },
        { voce: 'Water', valore: 'Bottled only, including for brushing your teeth. Raw fruit and vegetables well washed.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Essential in practice: public healthcare is poor, private facilities are good only in the big cities, complex treatment has to be done abroad. You need a policy with high limits and air repatriation.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Drinks', valore: 'Viaggiare Sicuri reports drinks being spiked in bars and clubs: do not let your glass out of sight.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Boliviano (BOB). Since 29 Jun 2026 the exchange rate is no longer fixed: on 2 Dec 2026 the Banco Central gave 11.96 bolivianos to the dollar, so about 13 to the euro.', fonti: ['bcb', 'bcb-regime', 'cambio'] },
        { voce: 'Effect on prices', valore: 'Many fees in bolivianos are still at the old values: for a European they cost about half what the 2025 guides say. They may, however, have gone up in the meantime: ask locally.' },
        { voce: 'Dollars', valore: 'The Foreign Office speaks of an economic crisis and a shortage of dollars. Bring dollars in cash, recent unmarked notes, for tours and the unexpected.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Cash', valore: 'Cards only in hotels and restaurants in the cities. Uyuni and pampas tours, admissions, community tolls, toilets and boats are paid in cash. Cash machines in Sucre and La Paz, rare or empty elsewhere.' },
      ],
    },
    {
      titolo: 'Safety (December 2026)',
      righe: [
        { voce: 'State of emergency', valore: 'Declared on 21 Jun 2026 against protests and blockades: police and armed forces can remove blockades and detain for up to 8 hours anyone who does not comply with the measures. The Foreign Office also reports a strike of intercity public transport.', fonti: ['fcdo', 'aljazeera'] },
        { voce: 'Road blockades', valore: 'Do not try to get past them. Keep spare days, water, food and cash. Road conditions are on the ABC website, which can only be accessed from Bolivia. With blockades, domestic flights are the alternative.', fonti: ['fcdo', 'fcdo-sicurezza'] },
        { voce: 'Fake police officers', valore: 'Never get into an unmarked car: the police cannot search you in the street without a written order from the public prosecutor. Viaggiare Sicuri asks Italian citizens to call the Embassy straight away on +591 71554805.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Express kidnappings', valore: 'A risk for solo travellers, especially at the crossings with Peru, Chile and Argentina and around Lake Titicaca. Only pre-booked or app taxis; do not resist.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Areas to avoid', valore: 'Chapare (Cochabamba), border areas away from official crossings (mines on the Chilean border), Muela del Diablo and Palca near La Paz. None of them is on this route.', fonti: ['vs', 'fcdo'] },
        { voce: 'Rainy season', valore: 'From November to April landslides and floods can close roads for days. From May to October fires in the south and east, with smoke reaching as far as La Paz.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Laws', valore: 'Drugs are punished with at least 8 years even for small amounts. Licensed bars close at 3 am; in unlicensed bars you risk being detained.', fonti: ['vs', 'fcdo-sicurezza'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Domestic flights', valore: 'La Paz-Uyuni: BoA, about an hour. La Paz-Rurrenabaque: only EcoJet in 2026, 2-3 flights a week according to flight-tracking websites, about 40 minutes; BoA stopped flying there in August 2025. Sucre-La Paz about an hour.', fonti: ['boa-uyu', 'ecojet-rbq'] },
        { voce: 'Buses', valore: 'Viaggiare Sicuri advises against intercity buses and minibuses because of accidents. If you take them, only tourist companies with seat belts; at night, documents in a money belt under your clothes.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Taxis', valore: 'Only authorised ones, called by the hotel or through an app showing the car and driver details.', fonti: ['vs'] },
        { voce: 'Driving licence', valore: 'To drive you need the international driving permit (1949 Geneva model); a 4x4 is better.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Phone, power, time, climate',
      righe: [
        { voce: 'SIM', valore: 'Entel, Tigo and Viva, with your passport. No signal on the Salar, in the Sud Lípez, patchy on Isla del Sol and none in the pampas.' },
        { voce: 'Dialling codes', valore: 'From Italy 00591 plus the area code (2 La Paz and Potosí, 3 Beni, 4 Sucre); to Italy 0039.', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'UTC-4 all year round: 5 hours behind Italian time in winter, 6 during Italian summer time.', fonti: ['vs'] },
        { voce: 'Power', valore: '220 V (110 V in some areas), type A and C sockets: two-pin Italian plugs almost always fit.' },
        { voce: 'Climate', valore: 'Dry season May-October, the one for this trip: sunny days and nights below freezing on the altiplano. Rain from November to April; between January and March the flooded salar becomes a mirror, but some stops on the tour are skipped.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Photos', valore: 'Ask before photographing people, in markets and in Aymara communities. In coca-growing areas a camera arouses suspicion.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Mines', valore: 'A gift for the miners (coca, soft drinks, gloves) is customary. It is a workplace, not a show.' },
        { voce: 'Chile variation', valore: 'The Sud Lípez tour can end in San Pedro de Atacama instead of returning to Uyuni.' },
        { voce: 'Peru variation', valore: 'From Copacabana you cross into Peru at Kasani-Yunguyo towards Puno: crossing times and procedures change, check close to departure.' },
        { voce: 'More time', valore: 'Two or three extra days in Madidi National Park, at a community lodge; a Spanish course in Sucre.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Police', valore: '110', fonti: ['fcdo-aiuto'] },
      { voce: 'Ambulance', valore: '118', fonti: ['fcdo-aiuto', 'fcdo-salute'] },
      { voce: 'Fire brigade', valore: '119', fonti: ['fcdo-aiuto'] },
    ],
    ambasciata: [
      {
        nome: 'Embassy of Italy in La Paz',
        cosa: 'Consular office for the whole of Bolivia',
        indirizzo: 'Av. Sánchez Bustamante 977, Edificio Torre Pacífico, piso 5, Calacoto, La Paz',
        telefono: '+591 2 2125430 / 2125432 · emergency mobile +591 71554805 · segreteria.lapaz@esteri.it',
        web: 'amblapaz.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Honorary Consulate of Italy in Sucre',
        cosa: 'Sucre and Potosí',
        indirizzo: 'Calle Padilla 502, Sucre',
        telefono: '+591 4 6433038 · consolatoitalianosucre@yahoo.it',
        stato: 'ufficiale',
        avviso: 'Honorary office: for passports and serious cases the Embassy remains responsible.',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Clínica Alemana', cosa: 'La Paz, private', indirizzo: 'Av. 6 de Agosto 2821, La Paz', telefono: '+591 2 2433676', stato: 'ufficiale', avviso: 'British government list updated in 2020: confirm the number.', fonti: ['uk-medici'] },
      { nome: 'Clínica del Sur', cosa: 'La Paz, private, southern zone', indirizzo: 'Av. Hernando Siles 3539, Obrajes, La Paz', telefono: '+591 2 2784001', stato: 'ufficiale', avviso: '2020 list.', fonti: ['uk-medici'] },
      { nome: 'Clínica Los Andes', cosa: 'La Paz, private', indirizzo: 'Av. José Aguirre Acha, Los Pinos, La Paz', telefono: '+591 2 2126006', stato: 'ufficiale', avviso: '2020 list.', fonti: ['uk-medici'] },
      { nome: 'Cemes Bolivia', cosa: 'La Paz, private', indirizzo: 'Av. 6 de Agosto 2281, La Paz', telefono: '+591 2 2430350', stato: 'ufficiale', avviso: '2020 list.', fonti: ['uk-medici'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Authorities and transport',
      voci: [
        { nome: 'Mi Teleférico', cosa: 'Urban cable cars of La Paz and El Alto', web: 'miteleferico.bo', stato: 'ufficiale', fonti: ['eju-teleferico'] },
        { nome: 'Tiwanaku', cosa: 'Archaeological site and museums', web: 'tiwanaku.gob.bo', stato: 'ufficiale', fonti: ['lostiempos-tiwanaku'] },
        { nome: 'Banco Central de Bolivia', cosa: 'Official exchange rate of the day', web: 'bcb.gob.bo', stato: 'ufficiale', fonti: ['bcb'] },
        { nome: 'Dirección General de Migración', cosa: 'Entry, stamps, extensions of stay', web: 'migracion.gob.bo', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Aduana Nacional', cosa: 'Formulario 250 and rules for travellers', web: 'aduana.gob.bo', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Boliviana de Aviación (BoA)', cosa: 'La Paz-Uyuni and Sucre-La Paz flights', web: 'boa.bo', stato: 'non-provato', fonti: ['boa-uyu'] },
        { nome: 'EcoJet', cosa: 'The only airline on La Paz-Rurrenabaque in 2026', web: 'ecojet.bo', stato: 'non-provato', fonti: ['ecojet-rbq'] },
      ],
    },
    {
      gruppo: 'Carretera de la Muerte',
      nota: 'The trip names Gravity Bolivia as the reference for the top end; the website\'s experience page also mentions Barracuda Biking and Vertigo Biking. Which operator was used is not noted.',
      voci: [
        { nome: 'Gravity Bolivia', cosa: 'Mountain bike descent since 1998, premium range', web: 'gravitybolivia.com', stato: 'non-provato', avviso: '2026 price not checked on the website.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-La Paz', nota: 'no direct flights from Italy: via Brazil, Argentina, Colombia, Peru or the United States (Viaggiare Sicuri)' },
      { voce: 'Domestic flights', nota: 'La Paz-Uyuni (or bus), Sucre-La Paz, La Paz-Rurrenabaque return' },
      { voce: 'Night bus La Paz-Uyuni' },
      { voce: 'Cable car', costo: '3 BOB', nota: '2 BOB for each change of line' },
      { voce: 'Valle de la Luna', costo: 'about 15 BOB' },
      { voce: 'Tiwanaku', costo: 'about 100 BOB' },
      { voce: 'Isla del Sol, boat and tolls' },
      { voce: 'Carretera de la Muerte', costo: '$120-170', nota: 'premium range, plus about 50 BOB toll' },
      { voce: 'Salar and Sud Lípez tour, 3 days', costo: '$200-350', nota: 'depending on the operator, admissions extra' },
      { voce: 'Isla Incahuasi', costo: 'about 30 BOB' },
      { voce: 'Reserva Eduardo Avaroa', costo: 'about 150 BOB' },
      { voce: 'Casa de la Moneda', costo: 'about 40 BOB' },
      { voce: 'Cerro Rico mines', costo: '100-250 BOB', nota: 'depending on the guide\'s language' },
      { voce: 'Parque Cretácico', costo: 'about 30 BOB' },
      { voce: 'Pampas tour, 3 days', costo: '$100-200' },
      { voce: 'Pampas entry fee', costo: 'about 150 BOB' },
      { voce: 'Accommodation, 18 nights (3 included in the tours)' },
      { voce: 'Meals, tips, SIM' },
    ],
    nota: 'Fees in bolivianos come from the website\'s pages and the Bolivian press; tours in dollars from the trip. Names and prices paid for accommodation and operators were not noted: you fill in the empty lines.',
    cambio: 'Exchange rate on 2 Dec 2026: €1 = $1.0856 (ECB) and $1 = 11.96 BOB (Banco Central de Bolivia), so €1 = about 12.98 BOB. 100 bolivianos are about €7.70.',
    cambioFonti: ['cambio', 'bcb'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport with 6 months\' validity and a copy', 'Printed return ticket', 'Health insurance policy with repatriation', 'Vaccination card (yellow fever)', 'Prescriptions and medical certificate for your medicines', 'Clean dollars in small and medium notes', 'Credit card and a spare one', 'This guide, printed'] },
    { gruppo: 'Altitude and cold', voci: ['Down jacket and fleece', 'Hat, gloves, neck warmer', 'Sleeping bag for below freezing (or rent one in Uyuni)', 'Proper sunglasses', 'High-factor sun cream and lip balm', 'Swimsuit for the Polques hot springs', 'Hiking shoes'] },
    { gruppo: 'Amazon', voci: ['Light long sleeves and long trousers', 'Strong repellent', 'Hat', 'Shoes that can get wet', 'Head torch', 'Binoculars', 'Dry bags'] },
    { gruppo: 'Health and tech', voci: ['Personal medicines in the quantities for the trip', 'Anti-diarrhoeal and rehydration salts', 'Dust mask (mines, fires)', 'Power bank and offline maps', 'Adapter for type A sockets', 'Old clothes for the mine'] },
  ],
  lingua: {
    nome: 'Bolivian Spanish, with a little Aymara and Quechua',
    pronuncia:
      'Spanish is read as it is written, with pure vowels as in Italian. «j», and «g» before e/i, are a throaty sound like the «ch» in Scottish «loch»; «ll» and «y» sound like the «y» in «yes»; «ñ» like the «ny» in «canyon»; «z», and «c» before e/i, like an «s»; «h» is silent. Aymara is spoken around La Paz and Lake Titicaca, Quechua in Potosí and Sucre.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'buenos días' },
        { it: 'Good afternoon · Good evening', loc: 'buenas tardes · buenas noches', nota: 'the first until sunset' },
        { it: 'Thank you', loc: 'gracias' },
        { it: 'Please', loc: 'por favor' },
        { it: 'Excuse me, may I get past', loc: 'disculpe · con permiso' },
        { it: 'Hello, how are you?', loc: 'kamisaraki?', nota: 'Aymara; answer: waliki, fine' },
        { it: 'Thank you', loc: 'yuspajara', nota: 'Aymara' },
        { it: 'Thank you', loc: 'yusulpayki', nota: 'Quechua, Potosí and Sucre' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: '¿dónde está…?' },
        { it: 'How much is it?', loc: '¿cuánto cuesta?' },
        { it: 'Do you have change?', loc: '¿tiene cambio?', nota: 'large notes are a problem everywhere' },
        { it: 'A ticket to Uyuni', loc: 'un pasaje a Uyuni' },
        { it: 'What time does it leave?', loc: '¿a qué hora sale?' },
        { it: 'Is the road blocked?', loc: '¿hay bloqueo?' },
        { it: 'Is the flight cancelled?', loc: '¿se canceló el vuelo?' },
        { it: 'I don\'t understand', loc: 'no entiendo' },
        { it: 'More slowly, please', loc: 'más despacio, por favor' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Still bottled water', loc: 'agua sin gas' },
        { it: 'The set lunch', loc: 'el almuerzo', nota: 'soup, main course and a drink at a fixed price' },
        { it: 'Mid-morning filled pastry', loc: 'salteña' },
        { it: 'Hot purple-corn drink', loc: 'api', nota: 'with pastel, the street breakfast' },
        { it: 'Not spicy', loc: 'sin picante' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    {
      gruppo: 'Emergencies and altitude',
      frasi: [
        { it: 'Help!', loc: '¡auxilio! · ¡ayuda!' },
        { it: 'I need a doctor', loc: 'necesito un médico' },
        { it: 'Altitude sickness', loc: 'soroche · mal de altura' },
        { it: 'I need oxygen', loc: 'necesito oxígeno' },
        { it: 'Hospital · Clinic', loc: 'hospital · clínica' },
        { it: 'Someone stole my…', loc: 'me robaron…' },
        { it: 'I am going to call my embassy', loc: 'voy a llamar a mi embajada' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'uno' },
    { it: '2', loc: 'dos' },
    { it: '3', loc: 'tres' },
    { it: '4', loc: 'cuatro' },
    { it: '5', loc: 'cinco' },
    { it: '10', loc: 'diez' },
    { it: '15', loc: 'quince' },
    { it: '20', loc: 'veinte' },
    { it: '30', loc: 'treinta' },
    { it: '50', loc: 'cincuenta' },
    { it: '100', loc: 'cien' },
    { it: '150', loc: 'ciento cincuenta' },
  ],
  pagineSito: [
    { titolo: 'The trip: Bolivia in 19 days', path: '/viaggi/bolivia-itinerario' },
    { titolo: 'Bolivia, the country page', path: '/destinazioni/bolivia' },
    { titolo: 'La Paz', path: '/destinazioni/bolivia/la-paz' },
    { titolo: 'Salar de Uyuni', path: '/destinazioni/bolivia/salar-de-uyuni' },
    { titolo: '3-day Uyuni and Sud Lípez tour', path: '/esperienze/bolivia/tour-uyuni-sud-lipez' },
    { titolo: 'Carretera de la Muerte', path: '/esperienze/bolivia/carretera-de-la-muerte' },
    { titolo: 'Cerro Rico mines', path: '/esperienze/bolivia/miniere-cerro-rico' },
    { titolo: 'Rurrenabaque and the Madidi', path: '/destinazioni/bolivia/rurrenabaque-madidi' },
  ],
  consultate: 'Consulted on 2 December 2026. In Bolivia prices, flights and roads change quickly: before paying, check the official source and ask locally.',
  nonVerificato: [
    '2026 fees in bolivianos for Tiwanaku, Valle de la Luna, Isla Incahuasi, Reserva Eduardo Avaroa, the pampas entry, Casa de la Moneda and Parque Cretácico: they come from the website\'s pages or from undated articles, and after the exchange rate was unpegged (29 Jun 2026) they may have gone up',
    'Mi Teleférico fare: 3 bolivianos from an undated article and 2026 guides, no official fare table found',
    '2026 prices for the Uyuni, pampas, mines and Carretera tours: figures from the trip and the website\'s pages, without official price lists',
    'Official BoA and EcoJet flight times and frequencies: only flight-tracking websites, which disagree',
    'Procedures at the Kasani-Yunguyo crossing and the online pre-registration mentioned in the trip',
    'Tourist police number (800 140081 on the website\'s country page): no official source found',
    'Hospitals and clinics in Uyuni, Potosí, Sucre and Rurrenabaque; the British list for La Paz dates from 2020',
    'Status of road blockades and of the transport strike at the time of departure',
    'Names of accommodation and agencies, and prices paid: not noted on the trip',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Bolivia country page (updated 30 Sep 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/BOL.json' },
    { id: 'fcdo', titolo: 'UK Foreign Office, Bolivia travel advice (updated 2 Dec 2026)', url: 'https://www.gov.uk/foreign-travel-advice/bolivia' },
    { id: 'fcdo-ingresso', titolo: 'UK Foreign Office, Bolivia: entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/entry-requirements' },
    { id: 'fcdo-sicurezza', titolo: 'UK Foreign Office, Bolivia: safety and security', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/safety-and-security' },
    { id: 'fcdo-salute', titolo: 'UK Foreign Office, Bolivia: health', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/health' },
    { id: 'fcdo-aiuto', titolo: 'UK Foreign Office, Bolivia: getting help', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/getting-help' },
    { id: 'uk-medici', titolo: 'UK Government, medical facilities in Bolivia (updated 23 Jun 2020)', url: 'https://www.gov.uk/government/publications/bolivia-medical-facilities-and-practitioners/list-of-medical-facilities-and-practitioners-in-bolivia' },
    { id: 'aljazeera', titolo: 'Al Jazeera, Bolivia declares a state of emergency over blockades (20 Jun 2026)', url: 'https://www.aljazeera.com/news/2026/6/20/bolivia-declares-state-of-emergency-amid-blockade-crisis' },
    { id: 'bcb', titolo: 'Banco Central de Bolivia, official exchange rate (valid from 2 Dec 2026)', url: 'https://www.bcb.gob.bo/bcb_tco_publico_ultima_cotizacion.php' },
    { id: 'bcb-regime', titolo: 'Banco Central de Bolivia, RD 88/2026 on the new exchange rate regime (26 Jun 2026)', url: 'https://www.bcb.gob.bo/webdocs/01_resoluciones/RD%20N%C2%B0%2088-2026%20%2826-06-2026%29%20%283%29.pdf' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/USD 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
    { id: 'eju-teleferico', titolo: 'eju.tv, Mi Teleférico fares', url: 'https://eju.tv/?p=5046710' },
    { id: 'lostiempos-tiwanaku', titolo: 'Los Tiempos, Tiwanaku: tickets and sites', url: 'https://www.lostiempos.com/oh/tendencias/20241209/tiwanaku-yacimiento-arqueologico-ayer-hoy' },
    { id: 'ecojet-rbq', titolo: 'FlightConnections, direct flights La Paz-Rurrenabaque', url: 'https://www.flightconnections.com/flights-from-lpb-to-rbq' },
    { id: 'boa-uyu', titolo: 'FlightConnections, direct flights La Paz-Uyuni', url: 'https://www.flightconnections.com/flights-from-lpb-to-uyu' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
