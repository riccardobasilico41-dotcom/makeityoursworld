import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from '@/content/guide/types'
import { numeriSpagnolo } from './messico-beach-life'

/**
 * English translation of src/content/guide/costa-rica-itinerario.ts.
 *
 * PDF guide «Costa Rica in two weeks». The story comes from
 * src/content/viaggi/12-costa-rica-itinerario.md (Rick's diary, days 1-13,
 * author's notes of 5 Nov 2026) and from src/content/viaggi-dati/costa-rica-360.ts.
 * Trip of November 2024 (roughly 16 to 28). Confirmed by the author on
 * 3 Dec 2026: rafting on the Pacuaré («beautiful»), kayaking at dawn in Tortuguero
 * («beautiful»), Corcovado starting from Bahía Drake (Day 11); turtles and
 * whales not seen, because out of season. The birdwatching stays impersonal.
 * The phone numbers of guides and suppliers in the diary are not included.
 *
 * Fork at the end: option A, carry on to Panama (Paso Canoas from the Pacific,
 * or Sixaola-Bocas del Toro from the Caribbean, or by air from San José); option B,
 * go back to San José as on days 12-13. Rick went back to San José; his
 * friends went to Panama, some overland and one by air.
 *
 * Main source for entry, health, safety and embassy: Viaggiare
 * Sicuri, Costa Rica country page (general revision 22 Sep 2026, in force on
 * 2 Dec 2026). Distances and times: OSRM on OpenStreetMap. Coordinates: OpenStreetMap,
 * already collected in the site's pages (src/content/destinazioni/costa-rica.ts).
 */

/* ------------------------------------------------------------------ */
/* Country sections, reusable                                          */
/* ------------------------------------------------------------------ */

export const fontiCostaRica: FonteGuida[] = [
  { id: 'vs-cri', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Costa Rica country page (revised 22 Sep 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/CRI' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'sinac', titolo: 'SINAC, online sale of national park tickets', url: 'https://serviciosenlinea.sinac.go.cr/' },
  { id: 'ict-parchi', titolo: 'Visit Costa Rica (ICT), national park hours and fees', url: 'https://visitcostarica.com/blog/find-out-about-admission-feesand-hours-operation-costa-ricas-national-parks' },
  { id: 'ict-ma', titolo: 'Visit Costa Rica (ICT), Parque Nacional Manuel Antonio', url: 'https://www.visitcostarica.com/llms/attractions/manuel-antonio-national-park.md' },
  { id: 'bcr-uscita', titolo: 'Delfino.cr, land exit tax at BCR (Mar 2025)', url: 'https://delfino.cr/2025/03/en-el-bcr-se-paga-el-impuesto-de-salida-terrestre-para-personas-y-se-gestiona-la-tarjeta-digital-de-circulacion-de-salida-de-vehiculos' },
  { id: 'tico-uscita', titolo: 'Tico Times, exit tax at land borders (10 Aug 2026)', url: 'https://ticotimes.net/2026/08/10/costa-rica-land-border-exit-tax' },
  { id: 'govuk-cr', titolo: 'GOV.UK, Costa Rica: medical facilities', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-costa-rica/costa-rica-list-of-medical-facilities' },
  { id: 'ccss', titolo: 'CCSS, public hospitals of Costa Rica', url: 'https://www.ccss.sa.cr/hospitales' },
  { id: 'cambio-usd', titolo: 'Frankfurter (ECB data), EUR/USD on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
  { id: 'cambio-crc', titolo: 'ValutaFX, USD/CRC exchange rate (1 Dec 2026)', url: 'https://www.valutafx.com/history/usd-crc-2026-12-01' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  { id: 'balene-uvita', titolo: 'Rough Guides, whale watching in Uvita (humpback seasons)', url: 'https://www.roughguides.com/costa-rica/uvita-whale-watching/' },
  { id: 'corcovado-drake', titolo: 'Capture the Atlas, Corcovado from Bahía Drake (boats, stations, guide)', url: 'https://capturetheatlas.com/corcovado-costa-rica/' },
]

export const cambioCostaRica =
  'Reference exchange rate: 1 € = 1.0856 USD (ECB, 2 Dec 2026) and 1 USD = 444 CRC (1 Dec 2026), so 1 € ≈ 482 colones. 10,000 CRC is about 21 €, 50 USD about 46 €.'

export const ingressoCostaRica: RigaTabella[] = [
  { voce: 'Passport', valore: 'At least 90 days\' remaining validity from entry, in good condition: torn or stained documents, or ones with missing pages, are often refused. The diary suggests six months, to be on the safe side.', fonti: ['vs-cri'] },
  { voce: 'Visa', valore: 'Italian citizens need none for tourism for up to 180 days. The border officer decides how many days you get.', fonti: ['vs-cri'] },
  { voce: 'Onward ticket', valore: 'You need a return flight (or at least a ticket out of the country): airlines already check it at boarding.', fonti: ['vs-cri'] },
  { voce: 'Customs', valore: 'Bringing in food is banned. Duty-free allowance of 3 litres of wine or spirits and 500 g of cigarettes or cigars.', fonti: ['vs-cri'] },
  { voce: 'Yellow fever', valore: 'The certificate is only needed by those arriving from at-risk countries (over 9 months of age). Not from Italy; take care if you pass through at-risk South American countries first.', fonti: ['vs-cri'] },
  { voce: 'Dove Siamo nel Mondo', valore: 'For Italian travellers: register your trip on the Farnesina website or with the Viaggiare Sicuri app.', fonti: ['vs-cri', 'dsnm'] },
  { voce: 'Insurance', valore: 'Public and private hospitals ask you to pay first, even large sums, and accept a credit card as a guarantee: get a policy covering medical expenses and medical repatriation.', fonti: ['vs-cri'] },
  { voce: 'Stolen passport', valore: 'The Italian embassy issues a free temporary travel document, which however is not valid for transiting through the United States: anyone going home via the USA has to wait for a new passport, possibly for weeks.', fonti: ['vs-cri'] },
]

export const sicurezzaCostaRica: RigaTabella[] = [
  { voce: 'The overall picture', valore: 'Viaggiare Sicuri reports a sharp rise in thefts, robberies and scams, including in tourist areas, and about 1,500 cases in 2025 against foreign tourists, many of them Italian.', fonti: ['vs-cri'] },
  { voce: 'Areas flagged', valore: 'Among the districts with the most crimes against tourists are Cahuita, La Fortuna, Bahía Ballena (Uvita) and Quepos (Manuel Antonio), all stops on this trip: never leave anything in the car, keep your backpack on you at all times.', fonti: ['vs-cri'] },
  { voce: 'San José', valore: 'Avoid the centre in the evening; be careful too at the «La Coca Cola» bus terminal. Stay in Barrio Escalante or La California and get around by Uber.', fonti: ['vs-cri'] },
  { voce: 'Women', valore: 'Attacks on female tourists are reported to be rising, particularly on the Caribbean coast (Puerto Viejo). In the evening, better in a group.', fonti: ['vs-cri'] },
  { voce: 'Taxis', valore: 'Only licensed red taxis, orange ones to and from the airport, or Uber. Never accept rides from strangers.', fonti: ['vs-cri'] },
  { voce: 'Parks', valore: 'In a group and with licensed guides: there have been armed attacks on Italian tourists inside the parks.', fonti: ['vs-cri'] },
  { voce: 'Sea', valore: 'Strong currents and almost no lifeguards (among the few patrolled stretches are Bahía Ballena and Manuel Antonio). No swimming near river mouths: crocodiles.', fonti: ['vs-cri'] },
  { voce: 'Documents', valore: 'Passport and valuables in the safe, a photocopy with you when out (the authorities accept it). If you are robbed, do not resist, and report it to the OIJ, then to the embassy.', fonti: ['vs-cri'] },
  { voce: 'Drugs', valore: '8 to 20 years in prison for possession and dealing.', fonti: ['vs-cri'] },
]

export const saluteCostaRica: RigaTabella[] = [
  { voce: 'Mosquitoes', valore: 'Dengue rising in 2026 (+34% on 2025), present in all provinces; cases of chikungunya and Zika; sporadic malaria, mainly in Limón province. Strong repellent, long sleeves in the evening.', fonti: ['vs-cri'] },
  { voce: 'Water and food', valore: 'Bottled water, raw vegetables washed well. Beware of spirits of doubtful origin: they may contain methanol.', fonti: ['vs-cri'] },
  { voce: 'Vaccines', valore: 'None required when coming from Italy. Hepatitis A and B and typhoid: ask your doctor or a vaccination centre.', fonti: ['vs-cri'] },
  { voce: 'Caves', valore: 'In caves (for example Venado, in San Carlos) there is a risk of histoplasmosis: FFP2 mask.', fonti: ['vs-cri'] },
]

export const ambasciataCostaRica: ContattoGuida = {
  nome: 'Embassy of Italy in San José',
  cosa: 'Covers the whole country. Emergencies 24 hours a day on the on-call mobile.',
  indirizzo: '5a entrada Barrio Los Yoses, San José',
  telefono: '+506 2224 6467 · emergencies +506 8828 6286 · consolare.sanjose@esteri.it',
  web: 'ambsanjose.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-cri'],
}

export const linguaCentroAmerica = {
  nome: 'Central American Spanish',
  pronuncia: 'It is read as it is written. The j, and the g before e and i, are a breathy h; ll and y sound like the «j» in «jam»; z, and c before e and i, like an s. The stress falls where there is a written accent, otherwise on the second-to-last syllable. Use «usted» with people you do not know.',
}

export const frasiCentroAmerica: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Greetings and courtesy',
    frasi: [
      { it: 'Good morning', loc: 'buenos días' },
      { it: 'Good afternoon · Good evening', loc: 'buenas tardes · buenas noches' },
      { it: 'Bye (when leaving)', loc: 'adiós', nota: 'in Costa Rica also when you pass someone in the street' },
      { it: 'Thank you', loc: 'gracias' },
      { it: 'You\'re welcome', loc: 'con gusto', nota: 'more common than «de nada»' },
      { it: 'Please', loc: 'por favor' },
      { it: 'Excuse me · May I get past', loc: 'disculpe · con permiso' },
    ],
  },
  {
    gruppo: 'Getting around and shopping',
    frasi: [
      { it: 'Where is…?', loc: '¿dónde está…?' },
      { it: 'How much is it?', loc: '¿cuánto cuesta?' },
      { it: 'Do you take cards?', loc: '¿aceptan tarjeta?' },
      { it: 'Can I pay in dollars?', loc: '¿puedo pagar en dólares?' },
      { it: 'Could I have…? (to ask for something)', loc: '¿me regala…?', nota: 'the polite way to ask, it does not mean for free' },
      { it: 'The change', loc: 'el vuelto' },
      { it: 'The ATM', loc: 'el cajero' },
      { it: 'What time does the boat leave?', loc: '¿a qué hora sale la lancha?' },
      { it: 'I don\'t understand', loc: 'no entiendo' },
    ],
  },
  {
    gruppo: 'At the table',
    frasi: [
      { it: 'The dish of the day', loc: 'el casado · el plato del día' },
      { it: 'Not spicy', loc: 'sin picante · no spicy' },
      { it: 'Bottled water', loc: 'agua embotellada' },
      { it: 'No ice', loc: 'sin hielo' },
      { it: 'The bill, please', loc: 'la cuenta, por favor' },
      { it: 'Packed lunch', loc: 'almuerzo para llevar' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Help!', loc: '¡ayuda!' },
      { it: 'I need a doctor', loc: 'necesito un médico' },
      { it: 'Hospital · Emergency room', loc: 'hospital · emergencias' },
      { it: 'Police', loc: 'policía' },
      { it: 'Someone stole my…', loc: 'me robaron…' },
      { it: 'I am allergic to…', loc: 'soy alérgico a…' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Costa Rica guide                                                    */
/* ------------------------------------------------------------------ */

export const guidaCostaRicaItinerario: Guida = {
  slug: 'costa-rica-itinerario',
  tripSlug: 'costa-rica-itinerario',
  paese: 'Costa Rica',
  titolo: 'Costa Rica in two weeks',
  sottotitolo: 'Thirteen days from the Caribbean to the Pacific: Puerto Viejo, Cahuita, Tortuguero, Sarapiquí, Arenal, Monteverde, Uvita and Manuel Antonio. Routes, parks, prices and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I crossed Costa Rica with a small group of friends, who each arrived in San José on their own flight, and a van with a driver for almost all the transfers, plus the boats for Tortuguero. Thirteen days from one coast to the other, in mid-to-late November 2024: it is the most packed of the trips I write about.',
    'The country is beautiful, with nature, surf and animals everywhere. Activities, though, are expensive and almost always paid in dollars. In this guide you will find the routes with kilometres and times, the parks with their entry rules, the recorded costs, the land exit tax, hospitals and embassy, and a phrasebook.',
    'I checked the information again in December 2026. SINAC park fees and activity prices change often: check the source before you go. The diary has the phone numbers of local guides and suppliers: I do not include them here, you can find them by asking locally or at the hotel.',
  ],
  cosaInPiu: [
    'A page for each stop with kilometres, driving and boat times, coordinates and QR codes',
    'The rules of Manuel Antonio and the other SINAC parks, with online booking',
    'Viaggiare Sicuri\'s 2026 warnings, stop by stop',
    'Land exit tax and crossing into Panama at Paso Canoas or Sixaola',
    'Embassy of Italy and hospitals in San José and along the route',
    'The hotels from the trip and alternatives for each stop',
    'Budget with the recorded prices, packing list, Spanish phrasebook',
  ],
  tappe: [
    { nome: 'San José', gps: [9.93474, -84.08201], giorno: 'Day 1 · Days 12-13', etichetta: 'sinistra' },
    { nome: 'Puerto Viejo', gps: [9.65725, -82.75421], giorno: 'Days 2-3', etichetta: 'destra' },
    { nome: 'Cahuita', gps: [9.73214, -82.84006], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Moín', gps: [10.0005, -83.085], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Tortuguero', gps: [10.54225, -83.50175], giorno: 'Days 4-5', etichetta: 'destra' },
    { nome: 'Sarapiquí', gps: [10.32396, -84.17823], giorno: 'Days 5-6', etichetta: 'sopra' },
    { nome: 'La Fortuna', gps: [10.47144, -84.64472], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Monteverde', gps: [10.3175, -84.8241], giorno: 'Days 8-9', etichetta: 'sinistra' },
    { nome: 'Tárcoles', gps: [9.80087, -84.60611], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Manuel Antonio', gps: [9.39898, -84.1596], giorno: 'Day 12', etichetta: 'sinistra' },
    { nome: 'Uvita', gps: [9.164, -83.743], giorno: 'Days 9-11', etichetta: 'destra' },
    { nome: 'Bahía Drake', gps: [8.6946, -83.6683], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Sixaola', gps: [9.5579, -82.66978], giorno: 'variation', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'San José',
      paginaSito: '/destinazioni/costa-rica/san-jose',
      racconto:
        'We arrived in dribs and drabs, each on our own flight, and on the first day we had nothing planned: Uber from the airport to the centre, about 14 dollars. San José is only worth a stop on the way through: the Mercado Central is nice, good for a first traditional lunch too, and so is the National Museum, the history one. The first dinner at Jardín de Lolita, among the food trucks, to get everyone together; then the boozy ice creams at Booze and Scoops and the evening at La Concha, in the La California neighbourhood.',
      tratte: [
        { da: 'Juan Santamaría Airport (SJO)', a: 'Barrio Escalante', km: 22, minuti: 26, mezzo: 'Uber', nelMioViaggio: 'half an hour to an hour, about 14 $' },
      ],
      luoghi: [
        { nome: 'Juan Santamaría International Airport (SJO)', indirizzo: 'Alajuela, about 20 km from the centre', gps: [9.99386, -84.20884], nota: 'Uber about 15-25 $ from the pick-up point in the app; orange Taxi Aeropuerto cabs on the meter, about 25-35 $; TUASA bus to San José in front of the terminal, about 700 colones. Ignore anyone offering rides at the exit. Viaggiare Sicuri reports luggage thefts in arrivals.', fonti: ['vs-cri', 'osm'] },
        { nome: 'Mercado Central', indirizzo: 'Avenida Central, between Calle 6 and Calle 8, San José', gps: [9.93474, -84.08201], nota: 'Sodas for your first casado; coffee beans and Lizano sauce to take home. Backpack on your front.', fonti: ['osm'] },
        { nome: 'Museo Nacional de Costa Rica', indirizzo: 'Cuartel Bellavista, Calle 17, San José', orari: 'In the diary: Tuesday-Saturday 8:30-16:30, Sunday 9-16:30, closed on Mondays', biglietto: 'About 11 $ for foreigners', gps: [9.93283, -84.07174], fonti: ['osm'] },
        { nome: 'Museo del Oro Precolombino', indirizzo: 'Under the Plaza de la Cultura, San José', biglietto: '8,800 colones in the site\'s pages', gps: [9.9335, -84.07668], nota: 'An alternative if there is time left, like the colonial neighbourhood of Barrio Amón.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Jardín de Lolita', cosa: 'Food trucks in a garden, the first dinner all together', stato: 'usato', fonti: [] },
        { nome: 'Colonia Arepas y Bar', cosa: 'Venezuelan and Costa Rican food', stato: 'usato', fonti: [] },
        { nome: 'Costa Rica Beer Factory', cosa: 'Craft beer; we came back on the last evening', stato: 'usato', fonti: [] },
        { nome: 'Booze and Scoops · La Concha', cosa: 'Boozy ice creams and dancing, La California neighbourhood', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Boutique Las Orquídeas, San José, mid-range; I stayed there both on arrival and on the last night. Alternatives mentioned in the trip: Selina San José and Costa Rica Backpackers Hostel (budget), Hotel Presidente and Hotel Kekoldi in Barrio Amón (mid-range), Hotel Grano de Oro and Xandari Resort & Spa in Alajuela, near the airport (upmarket).',
      nota: 'SIM cards at the airport or in Kölbi and Claro shops: in the diary 5 GB for about 5 $ (3,000 colones), cash only, better in colones. In the evening, get around the centre by Uber.',
    },
    {
      numero: 2,
      fino: 3,
      titolo: 'Puerto Viejo and Cahuita National Park',
      paginaSito: '/destinazioni/costa-rica/puerto-viejo',
      racconto:
        'Four hours, four and a half, by van to Puerto Viejo, with sandwiches from the Panaderia Francesa. On arrival, bikes from Rasta Lion and the coast by pedal power: Punta Uva for a swim, then Playa Chiquita and Cocles for sunset, with howler monkeys overhead. The next day the Cahuita tour with José, a local guide, 50 $ in cash: an hour in the park, a swim on an inner beach, and we saw a nurse shark, rays, several sloths and monkeys of every kind. Then the Bribri community with the chocolate workshop and a waterfall. It is a cultural experience, not something authentic deep in the jungle: it is not like the Mentawai.',
      tratte: [
        { da: 'San José', a: 'Puerto Viejo de Talamanca', km: 216, minuti: 206, nelMioViaggio: '4 to 4 and a half hours' },
        { da: 'Puerto Viejo', a: 'Punta Uva', km: 9, minuti: 15, mezzo: 'bike', nelMioViaggio: 'about 40 minutes of pedalling' },
        { da: 'Puerto Viejo', a: 'Cahuita', km: 16, minuti: 22 },
      ],
      luoghi: [
        { nome: 'Punta Uva and Playa Chiquita', gps: [9.64354, -82.68501], nota: 'The best beach for swimming on this coast. Currents change: swim where others are swimming.', fonti: ['osm'] },
        { nome: 'Playa Cocles', gps: [9.6478, -82.7322], nota: 'Happy hour at sunset. A beach with strong currents.', fonti: ['osm'] },
        { nome: 'Rasta Lion bike hire, Puerto Viejo', biglietto: 'In the diary about 6 $, return by late afternoon', nota: 'Tuk tuks for short hops, about 4 $ per person, three at most.', fonti: [] },
        { nome: 'Parque Nacional Cahuita', orari: 'Playa Blanca sector 6:00-17:00; Puerto Vargas sector 8:00-16:00, closed on the first Monday of the month', biglietto: 'Playa Blanca by donation; Puerto Vargas fixed fee (ICT gives 5 $, undated figure)', gps: [9.73214, -82.84006], nota: 'Guided tour booked at least a week ahead, 50 $ per person in cash including admission, the Bribri community, chocolate and the waterfall (150 steep metres). Viaggiare Sicuri recommends visiting the parks only in a group and with a licensed guide.', fonti: ['ict-parchi', 'vs-cri', 'osm'] },
        { nome: 'Jaguar Rescue Center', indirizzo: 'Playa Chiquita, Puerto Viejo', orari: 'Guided visits at 9:30 and 11:30, Monday-Saturday; closed on Sundays', biglietto: '22 $ per person on the official website, free under 10', web: 'jaguarrescue.foundation', gps: [9.6428, -82.72347], nota: 'A rescue centre for monkeys, sloths, birds and reptiles; entry is only with the visit, to be booked online.', fonti: ['jrc', 'osm'] },
      ],
      mangiare: [
        { nome: 'Madre Tierra', cosa: 'Dinner on the first evening', stato: 'usato', fonti: [] },
        { nome: 'Koki Beach Restaurant', cosa: 'Smarter and pricier; in the evening there may be a sloth on the roof', stato: 'usato', fonti: [] },
        { nome: 'Amimodo', cosa: 'Pizza', stato: 'usato', fonti: [] },
        { nome: 'Beach Break, Tasty Waves, Hot Rocks, Selina', cosa: 'Alternatives for dinner and the evening mentioned in the trip', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Escape Caribeño, Puerto Viejo, beachfront bungalows with a pool, mid-to-upper range, two nights. Alternatives mentioned in the trip: Cabinas Guaraná and Rocking J\'s (budget), Coco Loco Lodge (mid-range), Le Cameleon Boutique Hotel and Cariblue Beach & Jungle Resort (upmarket).',
      nota: 'At night in Puerto Viejo, stay in company. If you want to raft the Pacuaré (about 112 $, a full day, to be arranged a week ahead) you can do it on the way from San José. We did it, and it was beautiful. The Sarapiquí, later on, is gentler.',
      costiNoti: ['Cahuita tour with guide 50 $ in cash', 'Bike about 6 $', 'Tuk tuk about 4 $ per person'],
    },
    {
      numero: 4,
      titolo: 'To Tortuguero, between river and jungle',
      paginaSito: '/destinazioni/costa-rica/tortuguero',
      racconto:
        'An hour and a half by van to the port of Moín, then three hours by boat through the canals, with crocodiles, caimans, birds and monkeys on the banks and a casado eaten on board. Tortuguero is beautiful, it looks a lot like the Amazon. The village has no roads and you get around on foot. In the afternoon you can climb Cerro Tortuguero for the view over the whole area. Dinner included at the hotel.',
      tratte: [
        { da: 'Puerto Viejo', a: 'Moín', km: 68, minuti: 84, nelMioViaggio: 'an hour and a half' },
        { da: 'Moín', a: 'Tortuguero', km: 80, minuti: 180, mezzo: 'boat through the canals', nelMioViaggio: 'three hours' },
      ],
      luoghi: [
        { nome: 'Tortuguero canals', gps: [10.4232, -83.4967], nota: 'The boat transfer is already an excursion: keep your camera at hand.', fonti: ['osm'] },
        { nome: 'Parque Nacional Tortuguero', orari: '6:00-16:00 (ICT, Cuatro Esquinas sector)', biglietto: 'About 15 $; tickets online on the SINAC portal', web: 'serviciosenlinea.sinac.go.cr', nota: 'The Canales and Cerro Tortuguero sectors are bought online.', fonti: ['sinac', 'ict-parchi'] },
        { nome: 'Cerro Tortuguero', gps: [10.5851, -83.5278], biglietto: 'In the diary 6 $ for the boat plus 3 $ admission', nota: 'A short climb through the jungle to a panoramic hill, on your own.', fonti: ['osm'] },
        { nome: 'Turtle nesting', nota: 'Usually between July and October. At the end of November we did not see any: it was not nesting season. Evening outing with a certified guide (in the diary about 40 $), dark clothes, no flash or white torches.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Dinner at the hotel', cosa: 'Included', stato: 'usato', fonti: [] },
        { nome: 'Taylor\'s Place · Mi Niño', cosa: 'Restaurants in the village', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Icaco Tortuguero, facing the park beach, basic rooms, lower-mid range. Alternatives mentioned in the trip: La Casona de Tortuguero and Cabinas Miss Junie (budget), Aracari Garden Hotel (mid-range), Tortuga Lodge & Gardens and Manatus Hotel (upmarket).',
      nota: 'There are no roads in Tortuguero: big luggage is awkward, a soft backpack helps. In front of the pier there is a small supermarket and a free drinking-water tank.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Kayaking at dawn, then Sarapiquí and rafting',
      paginaSito: '/destinazioni/costa-rica/sarapiqui',
      racconto:
        'Up before dawn for two hours of kayaking through the canals, included, at the best time for wildlife: it was beautiful. Back for breakfast. In the late morning an hour and a half by boat and two and a half hours by van to the Epic Adventure Lodge, in the middle of the forest. In the evening the cooking class, included: the empanadas become dinner. The next day rafting on the Sarapiquí, already paid for, with stops for water and fruit until midday: a gentle river, suitable even for those who have never done it. In the afternoon, weather permitting, the Bajos del Toro waterfalls.',
      tratte: [
        { da: 'Tortuguero', a: 'landing on the mainland', km: 25, minuti: 90, mezzo: 'boat', nelMioViaggio: 'an hour and a half' },
        { da: 'Landing (La Pavona area)', a: 'Epic Adventure Lodge, Sarapiquí', km: 110, minuti: 143, nelMioViaggio: 'two and a half hours' },
        { da: 'Lodge', a: 'Catarata del Toro', km: 22, minuti: 40, nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        { nome: 'Rafting on the Río Sarapiquí', nota: 'Included in the lodge package, morning. Closed shoes you do not mind getting wet. Viaggiare Sicuri advises against river activities in the rainy season.', fonti: ['vs-cri'] },
        { nome: 'Catarata del Toro and Bajos del Toro', gps: [10.25324, -84.27259], biglietto: '15 $ for the Catarata del Toro in the site\'s pages', nota: 'The «waterfall capital». Get there by early afternoon: it closes in the late afternoon. Packed lunch to be ordered at the lodge the day before (about 12 $).', fonti: ['osm'] },
        { nome: 'Puerto Viejo de Sarapiquí', gps: [10.45414, -84.00825], nota: 'The main town of the area: supermarkets for drinks before you reach the lodge.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cooking class at the Epic Adventure Lodge', cosa: 'Included, it becomes dinner; vegetarians and vegans should say so beforehand', stato: 'usato', fonti: [] },
        { nome: 'Restaurante Mirador Tinamú', cosa: 'A restaurant in the area', stato: 'usato', fonti: [] },
      ],
      dormire: 'Epic Adventure Lodge, in the forest near the river, mid-range, two nights; no mosquito nets or hooks in the rooms. Alternatives mentioned in the trip: Hotel El Bambú and Perla Verde Hostel (budget), La Quinta de Sarapiquí Lodge (mid-range), Sueño Azul Resort and Islas del Río (upmarket).',
      nota: 'The mainland landing is not recorded in the diary: it depends on the boat operator. Boat kilometres are estimates.',
      costiNoti: ['Packed lunch about 12 $'],
    },
    {
      numero: 7,
      titolo: 'Arenal: waterfall, volcano and hot river',
      paginaSito: '/destinazioni/costa-rica/arenal',
      racconto:
        'An hour and twenty minutes on the road to La Fortuna, at the foot of the Arenal volcano, with the minivan at our disposal all day. La Fortuna is nice but a bit overtouristy; the activities are expensive, but really, really good. First the Cascada de La Fortuna, with the natural pool at its base. In the late afternoon the free hot river, with river shoes, swimsuit and a head torch. We did canyoning in the Lost Canyon, and it is the activity I recommend most in La Fortuna.',
      tratte: [
        { da: 'Sarapiquí (lodge)', a: 'La Fortuna', km: 70, minuti: 79, nelMioViaggio: 'an hour and twenty minutes' },
        { da: 'La Fortuna', a: 'Cascada de La Fortuna', km: 6, minuti: 12 },
        { da: 'La Fortuna', a: 'El Chollín, hot river', km: 11, minuti: 14 },
      ],
      luoghi: [
        { nome: 'Cascada de La Fortuna', gps: [10.43919, -84.66933], biglietto: 'About 18-20 $', nota: 'A long, steep staircase down, a tiring climb back up. Swim in the pool at the base.', fonti: ['osm'] },
        { nome: 'El Chollín (Choyín) hot river', gps: [10.49145, -84.72491], biglietto: 'Free', nota: 'A natural stretch of the Tabacón river with warm water. No changing rooms: river shoes, swimsuit, head torch in a dry bag, no towels. The site\'s pages distinguish the free river from a paid complex with a similar name: ask locally which one you are heading to.', fonti: ['osm'] },
        { nome: 'Canyoning in the Lost Canyon', biglietto: 'In the diary 115-119 $', nota: 'Morning of day 8 with lunch included, or early afternoon of day 7; it has its own transport.', fonti: [] },
        { nome: 'La Fortuna combo tour', biglietto: 'In the diary 90 $ (waterfall, Mirador El Silencio, hot springs) or 120 $ with the hanging bridges', nota: 'It is worth comparing combos: activities here are expensive.', fonti: [] },
        { nome: 'Parque Nacional Volcán Arenal', orari: '8:00-16:00 (ICT)', biglietto: 'About 15 $ (ICT, undated figure)', gps: [10.46306, -84.70306], fonti: ['ict-parchi', 'osm'] },
      ],
      mangiare: [
        { nome: 'Nanku Restaurant', cosa: 'Live music', stato: 'usato', fonti: [] },
        { nome: 'Soda Víquez', cosa: 'Traditional and cheap', stato: 'usato', fonti: [] },
        { nome: 'Spectacular Cantina · Selina · Lava Lounge', cosa: 'Mexican food and places for the evening, mentioned in the trip', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hotel Campos Arenal, volcano view from the pool, near the centre, mid-range; unpaved driveway, slippery in the rain. Alternatives mentioned in the trip: Arenal Backpackers Resort and Gringo Pete\'s (budget), Volcano Lodge & Springs (mid-range), Nayara Springs and Tabacón Thermal Resort & Spa (upmarket).',
      nota: 'Viaggiare Sicuri lists La Fortuna among the areas with the most thefts from tourists: nothing in the car, ever.',
      costiNoti: ['Lost Canyon canyoning 115-119 $', 'Cascada de La Fortuna 18-20 $', 'Combo 90 or 120 $'],
    },
    {
      numero: 8,
      titolo: 'Monteverde, in the cloud forest',
      paginaSito: '/destinazioni/costa-rica/monteverde',
      racconto:
        'An early start. First the hanging bridges near La Fortuna, a bit below expectations for some of us; then three hours, three and a half, of bends to Monteverde, with lunch at a soda along the road. In the early afternoon a coffee plantation, two hours with a tasting. In the evening the night walk in the forest: not everyone liked it equally, mainly because of how long it was.',
      tratte: [
        { da: 'La Fortuna', a: 'Mistico Hanging Bridges', km: 20, minuti: 28 },
        { da: 'Mistico Hanging Bridges', a: 'Santa Elena (Monteverde)', km: 95, minuti: 138, nelMioViaggio: 'three to three and a half hours' },
      ],
      luoghi: [
        { nome: 'Mistico Arenal Hanging Bridges', gps: [10.48805, -84.75378], biglietto: 'In the diary about 30 $', fonti: ['osm'] },
        { nome: 'Coffee plantation', nota: 'Two hours with a tasting; book the early-afternoon slot. Alternatively a tour with chocolate and sugar cane.', fonti: [] },
        { nome: 'Night walk (Kinkajou Night Walk)', biglietto: 'In the diary 28 $', nota: 'Torch and closed shoes. If possible, ask to keep it between an hour and a quarter and an hour and a half.', fonti: [] },
        { nome: 'Reserva Biológica Bosque Nuboso Monteverde', gps: [10.30345, -84.78771], nota: 'For those with an extra morning; price to be checked.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Tree House', cosa: 'Dinner; supermarket next door for drinks', stato: 'usato', fonti: [] },
        { nome: 'Tico y Rico', cosa: 'Traditional food', stato: 'usato', fonti: [] },
        { nome: 'The Green Restaurant · Sabor Tico', cosa: 'Alternatives mentioned in the trip', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hotel Jardines de Monteverde, gardens with wildlife, friendly staff, rooms a bit dated, lower-mid range. Alternatives mentioned in the trip: Pensión Santa Elena and Monteverde Backpackers (budget), Cloud Forest Lodge (mid-range), Hotel Belmar and Monteverde Lodge & Gardens (upmarket).',
      nota: 'The road to Monteverde is slow and full of bends: travel-sickness remedies. In the evening it is cool up there, you need a sweatshirt.',
      costiNoti: ['Night walk 28 $', 'Hanging bridges about 30 $'],
    },
    {
      numero: 9,
      titolo: 'Zip line in Monteverde, then the Pacific',
      paginaSito: '/esperienze/costa-rica/zipline-monteverde',
      racconto:
        'In the morning the zip lines, longer than the ones in La Fortuna: there is the giant zip line, and it is awesome. After lunch up to four hours on the road to Uvita, with the obligatory stop at the Tárcoles bridge, where big crocodiles gather below. Dinner at the Uvita Gastro Park.',
      tratte: [
        { da: 'Monteverde', a: 'Tárcoles bridge', km: 92, minuti: 123 },
        { da: 'Tárcoles bridge', a: 'Uvita', km: 150, minuti: 175, nelMioViaggio: 'up to 4 hours in total from Monteverde' },
      ],
      luoghi: [
        { nome: 'Monteverde zip line', biglietto: 'In the diary about 60 $; the site\'s pages give 100% Aventura from 72 $ (2026)', nota: 'Two slots, at dawn and in the late morning, about three hours. 100% Aventura claims the longest cable in the country, 1,590 metres. If you stop after the third line you get a 75% refund.', fonti: [] },
        { nome: 'Bridge over the Tárcoles river', gps: [9.80087, -84.60611], nota: 'On the Costanera Sur. You watch from the bridge footpath; in the car leave nothing in sight.', fonti: ['osm'] },
        { nome: 'Birdwatching at dawn', biglietto: 'About 50 $ per person', nota: 'Suggested in the programme with a local guide, before the zip lines; not confirmed on the trip.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Gastro Park, Uvita', cosa: 'Food park; if you let them know beforehand there is often a 10% discount', stato: 'usato', fonti: [] },
      ],
      dormire: 'El Tecal, Uvita, good location and friendly staff, rooms not always well kept, budget-to-mid range, three nights. Alternatives mentioned in the trip: Flutterby House and Cascada Verde Hostel (budget), Eden Tica Lodge and Hotel Por Qué No? (mid-range), La Cusinga Lodge and Oxygen Jungle Villas (upmarket).',
      nota: 'Better to reach Uvita before evening: the side roads are poorly lit.',
    },
    {
      numero: 10,
      titolo: 'Uvita: whales, surf and horses',
      paginaSito: '/destinazioni/costa-rica/uvita',
      racconto:
        'Whale-watching day, with Uvita Ballena Jorobada: three and a half to four hours, 70 $ with water and fruit. We did not see the whales: at the end of November it was not the season. The afternoon at everyone\'s own pace: I went surfing with Ariel, a local instructor, and on the sunset horse ride with Rancho La Merced, two hours, about 52 $. I fell off, because I am not an experienced rider, but it is beautiful; the animals are well treated and docile. Highly recommended. Alternatively sunset yoga, or the beach out to the Cola de la Ballena, the whale-tail-shaped sandbar you can see at low tide.',
      tratte: [
        { da: 'Uvita', a: 'Parque Nacional Marino Ballena', km: 2, minuti: 5 },
        { da: 'Uvita', a: 'Rancho La Merced', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Whale watching, Uvita Ballena Jorobada', biglietto: 'In the diary 70 $ with water and fruit', nota: 'Morning outings, when the sea is calmer. Humpbacks pass from July to October (peak in August and September) and from December to March (peak in January and February): November is out of season. Avoid improvised operators and always ask about insurance.', fonti: ['balene-uvita'] },
        { nome: 'Parque Nacional Marino Ballena and Cola de la Ballena', orari: '7:00-16:00 (ICT)', biglietto: 'About 6 $ per sector (ICT, undated figure)', gps: [9.14689, -83.76133], nota: 'At low tide you can walk to the tip of the tail. Bahía Ballena is one of the few beaches with lifeguards; it is also among the areas flagged for thefts.', fonti: ['ict-parchi', 'vs-cri', 'osm'] },
        { nome: 'Rancho La Merced', gps: [9.18241, -83.75978], biglietto: 'In the diary about 52 $ for two hours on horseback', nota: 'Book ahead.', fonti: ['osm'] },
        { nome: 'Surfing and board hire', biglietto: 'At Nomadic Surf about 70 $ a day for four boards', nota: 'Lesson with a local instructor: ask at the hotel.', fonti: [] },
        { nome: 'Sunset yoga', biglietto: 'About 10 $, ten people at most', nota: 'One hour on a deck with a view.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Dinner at the hotel', cosa: 'The evening of the whale watching', stato: 'usato', fonti: [] },
      ],
      dormire: 'El Tecal, Uvita.',
      costiNoti: ['Whale watching 70 $', 'Horse riding about 52 $', 'Surfboards about 70 $ a day for four', 'Yoga about 10 $'],
    },
    {
      numero: 11,
      titolo: 'Bahía Drake and Corcovado',
      paginaSito: '/destinazioni/costa-rica/uvita',
      racconto:
        'We did Corcovado starting from Bahía Drake, and it is amazing. It is the wildest park in the country, on the Osa peninsula: primary forest, deserted beaches, tapirs, peccaries and scarlet macaws. From Uvita you leave before dawn: in under an hour you reach Sierpe, then the boat goes down the river through the mangroves and out to sea to Bahía Drake. From there the tour boats enter the park, with the guide. In the evening you return to Uvita the same way.',
      tratte: [
        { da: 'Uvita', a: 'Sierpe', km: 59, minuti: 50 },
        { da: 'Sierpe', a: 'Bahía Drake', km: 40, minuti: 90, mezzo: 'boat on the river and at sea' },
        { da: 'Bahía Drake', a: 'San Pedrillo station', km: 15, minuti: 40, mezzo: 'boat' },
        { da: 'Bahía Drake', a: 'Sirena station', km: 35, minuti: 60, mezzo: 'boat' },
      ],
      luoghi: [
        { nome: 'Sierpe', gps: [8.8578, -83.4719], nota: 'The river town where the boats leave for Bahía Drake and the park.', fonti: ['osm'] },
        { nome: 'Bahía Drake', gps: [8.6946, -83.6683], nota: 'The handiest base for Corcovado: lodges and small hotels, reached mainly by boat.', fonti: ['osm'] },
        { nome: 'Parque Nacional Corcovado', orari: 'Daily 7-16; the Sirena sector is closed in October', biglietto: 'About 15 $ for foreigners, plus the compulsory guide', nota: 'Entry only with a licensed guide and a booking, months in advance (reservaciones.pnc@sinac.go.cr). San Pedrillo is the station nearest Drake, Sirena the richest in wildlife. Shoes that can get wet, repellent and water.', fonti: ['sinac', 'corcovado-drake'] },
      ],
      mangiare: [],
      dormire: 'El Tecal, Uvita. With an extra night it is worth sleeping in Bahía Drake.',
      nota: 'From Uvita it is a very long day, leaving before dawn. Boat times change with the sea; boat kilometres are estimates.',
      costiNoti: ['Corcovado admission about 15 $ plus the guide'],
    },
    {
      numero: 12,
      titolo: 'Manuel Antonio and back to San José',
      paginaSito: '/destinazioni/costa-rica/manuel-antonio',
      racconto:
        'A pre-dawn start for an hour and a half on the road to Manuel Antonio National Park. The guided visit, included, lasts one or two hours: the guide helps you spot sloths, monkeys, iguanas and hummingbirds, then there is time for one of the park\'s beaches. It is nice, but with so many people it almost feels like going to the zoo. Then the last long transfer to San José, with a stop for souvenirs, and the farewell dinner at the Costa Rica Beer Factory.',
      tratte: [
        { da: 'Uvita', a: 'Manuel Antonio', km: 67, minuti: 84, nelMioViaggio: 'an hour and a half' },
        { da: 'Manuel Antonio', a: 'San José', km: 105, minuti: 188, nelMioViaggio: 'three and a half to four hours' },
      ],
      luoghi: [
        { nome: 'Parque Nacional Manuel Antonio', orari: '7:00-16:00, closed on Tuesdays', biglietto: 'About 18 $ for foreigners; online only on the SINAC portal, with a time slot, no tickets at the entrance', web: 'serviciosenlinea.sinac.go.cr', gps: [9.37556, -84.13583], nota: 'Alcohol, outside food, single-use plastic, drones and speakers are banned; backpacks are checked. If day 12 falls on a Tuesday, move the visit to day 10.', fonti: ['ict-ma', 'sinac', 'osm'] },
        { nome: 'Playa Manuel Antonio and Playa Espadilla Sur', gps: [9.38088, -84.1456], nota: 'Inside the park; beach patrolled by lifeguards.', fonti: ['vs-cri', 'osm'] },
      ],
      mangiare: [
        { nome: 'Costa Rica Beer Factory, San José', cosa: 'Farewell dinner', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Boutique Las Orquídeas, San José.',
      nota: 'Quepos, the town for Manuel Antonio, is among the areas flagged by Viaggiare Sicuri for thefts from cars. This is where the route forks: I went back to San José, my friends went to Panama, some overland and one by air (see «Variations»).',
    },
    {
      numero: 13,
      titolo: 'Check-out and home',
      paginaSito: '/destinazioni/costa-rica/san-jose',
      racconto:
        'Goodbyes and departures, each on their own flight. If you leave in the evening, you have the morning for last-minute shopping at the Mercado Central (coffee beans, Lizano sauce, crafts) or a gallo pinto at a soda in the centre.',
      tratte: [
        { da: 'Barrio Escalante', a: 'Juan Santamaría Airport', km: 22, minuti: 27, mezzo: 'Uber or taxi', nelMioViaggio: '30 minutes to an hour' },
      ],
      luoghi: [
        { nome: 'Mercado Central', gps: [9.93474, -84.08201], nota: 'Coffee costs less here and in supermarkets than at the airport.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Flight home.',
      nota: 'Be at the airport three hours early for international flights. The air exit tax is usually already in your ticket: check with the airline. Spend your last colones before security.',
    },
  ],
  mappa: {
    percorso: ['San José', 'Puerto Viejo', 'Cahuita', 'Moín', 'Tortuguero', 'Sarapiquí', 'La Fortuna', 'Monteverde', 'Tárcoles', 'Uvita', 'Manuel Antonio'],
    ritorno: ['Manuel Antonio', 'San José'],
    legenda: 'Solid line: from San José to the Caribbean, up by boat to Tortuguero, then towards the centre and down to the Pacific. Dashed line: back to San José. Sixaola is the border with Panama for the variation.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap); by van, with stops and San José traffic, it almost always takes longer: in the diary Google Maps turned out to be unreliable. Kilometres for the boat legs are estimates.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    { titolo: 'Documents and entry', righe: ingressoCostaRica },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Costa Rican colón (CRC). The US dollar circulates alongside the colón and activities are almost always paid in dollars. On 2 December 2026, 1 € was worth about 482 colones (the diary says 600: an old rate).', fonti: ['cambio-usd', 'cambio-crc'] },
        { voce: 'Exchange', valore: 'Banks (Banco Nacional, Banco de Costa Rica) change euros but at a poor rate: better to bring dollars from Italy, withdraw cash or use cards. Never change money in the street: fake notes.', fonti: ['vs-cri'] },
        { voce: 'Cards', valore: 'Accepted almost everywhere in tourist areas, often with fees. Viaggiare Sicuri reports a rise in card cloning: withdraw from ATMs inside banks.', fonti: ['vs-cri'] },
        { voce: 'Cash', valore: 'Needed for local guides, tuk tuks, bikes, SIM cards and small purchases.' },
        { voce: 'Tipping', valore: 'At restaurants the 10% service charge is already on the bill. In the diary: 5-10 $ per person to guides, about 25 $ each to the driver at the end of the trip.' },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Time zone', valore: 'UTC-6 all year round: 7 hours behind Italian time in winter, 8 during Italian summer time (in 2027 from 28 March to 31 October).', fonti: ['vs-cri'] },
        { voce: 'SIM', valore: 'Kölbi or Claro, also at the airport, with your passport: in the diary 5 GB for about 5 $. Alternatively an eSIM activated before you leave.' },
        { voce: 'Dialling codes', valore: 'From Italy 00506; from Costa Rica to Italy 0039.', fonti: ['vs-cri'] },
        { voce: 'Power', valore: '120 V, type A and B sockets (flat American pins): Italian travellers need an adapter.' },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Van with driver', valore: 'On the trip, a private van for all transfers, from early morning to evening, also usable around the hotels.' },
        { voce: 'Uber', valore: 'In San José and for the airport it costs about a third less than taxis, and you can check the number plate.', fonti: ['vs-cri'] },
        { voce: 'Roads', valore: 'Slow, with bends and landslides in the rainy season. Road conditions on transito.go.cr. No driving at night.', fonti: ['vs-cri'] },
        { voce: 'Boats', valore: 'Moín-Tortuguero and back by boat only: the village has no roads.' },
        { voce: 'Parks', valore: 'Manuel Antonio, Tortuguero and other parks are bought online on the SINAC portal, with a time slot. Not Corcovado: booking by email to reservaciones.pnc@sinac.go.cr.', fonti: ['sinac'] },
      ],
    },
    {
      titolo: 'Climate and when to go',
      righe: [
        { voce: 'Seasons', valore: 'Dry from December to April in the highlands and on the Pacific; rainy from May to November, while on the Caribbean it rains most between October and January. In the rainy season landslides and road closures are frequent.', fonti: ['vs-cri'] },
        { voce: 'November', valore: 'The month of the trip: good overall, less so for the whales in Uvita (better January-March or July-October) and for the Tortuguero turtles (usually July-October).' },
        { voce: 'Humidity', valore: 'Constant: clothes hung out do not always dry, bring a few extra items.' },
      ],
    },
    { titolo: 'Safety', righe: sicurezzaCostaRica },
    { titolo: 'Health', righe: saluteCostaRica },
    {
      titolo: 'Etiquette and good practice',
      righe: [
        { voce: 'Pura vida', valore: 'Used to say hello, to thank someone, to say all is well. The pace is slow, in restaurants too: at lunch a lunch box or a menu ordered in advance is better.' },
        { voce: 'Animals', valore: 'Do not feed monkeys or raccoons, do not touch sloths, no flash with turtles.' },
        { voce: 'Bribri community', valore: 'Only photograph people after asking.' },
        { voce: 'Guides', valore: 'Only licensed guides and operators: «street» tours often have no insurance.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'The final fork', valore: 'Option A: after Manuel Antonio, instead of going back to San José, carry on to Panama. From the Pacific the nearest crossing is Paso Canoas; the Caribbean one, Sixaola-Guabito, suits those finishing the loop on the Caribbean coast, because from Uvita to Puerto Viejo it is a long day on the road via San José. Option B: back to San José for the flight, as on days 12-13; from San José there are also flights to Panama City. I went back to San José; my friends went to Panama, some overland and one by air.' },
        { voce: 'Panama via Paso Canoas', valore: 'From Uvita about two hours by car along the Costanera and the Pan-American Highway; Costa Rican rental cars usually cannot cross the border. Land exit tax of 8 $ here too, then about an hour by bus to David, from where you go on to Boquete or fly to Panama City. In 2026 truckers\' blockades closed the crossing for days: check the news before you set off.' },
        { voce: 'Panama via Sixaola', valore: 'From the Cahuita coast take the bus to Sixaola (an hour to an hour and a half), pay the 8 $ land exit tax (online on the Banco de Costa Rica website or at the BCR kiosks at the border) and walk across the 2021 binational bridge. In Guabito you enter Panama, then bus or shared taxi to Almirante and water taxi to Bocas Town (about half an hour). Leave early: the offices close in the afternoon.', fonti: ['bcr-uscita', 'tico-uscita'] },
        { voce: 'Panama, what you need', valore: 'Passport with at least 90 days\' validity, a ticket out of the country; Panama is one hour ahead (UTC-5). They may ask for proof of funds. On 16 Nov 2026 the Panamanian Ministry of Health declared a national malaria alert: repellent and long sleeves.', fonti: ['vs-pan'] },
        { voce: 'Corcovado with an extra night', valore: 'On Day 11 Corcovado is done as a day trip from Uvita, and it is a long one. With an extra night you sleep in Bahía Drake or Puerto Jiménez; from the La Leona sector you can also enter on foot.', fonti: ['sinac'] },
        { voce: 'Pacuaré', valore: 'A one-day rafting trip on one of the best-known rivers in the country, about 112 $, to be arranged a week ahead; long if you are a beginner. We did it: beautiful.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (police, ambulance, fire brigade)', valore: '911', fonti: ['vs-cri'] },
      { voce: 'Embassy, emergencies 24/7', valore: '+506 8828 6286', fonti: ['vs-cri'] },
      { voce: 'Reporting theft or robbery', valore: 'OIJ (judicial police), then the embassy', fonti: ['vs-cri'] },
    ],
    ambasciata: [
      ambasciataCostaRica,
      { nome: 'Embassy of Italy in Panama', cosa: 'For the Sixaola-Bocas del Toro variation', indirizzo: 'P.H. Plaza 58, offices 601-603, Calle 58 Este and Avenida Ricardo Arango, Obarrio, Ciudad de Panamá', telefono: '+507 225 8948 · on call +507 6942 7852', web: 'ambpanama.esteri.it', stato: 'ufficiale', fonti: ['vs-pan'] },
    ],
    ospedali: [
      { nome: 'Hospital Clínica Bíblica', cosa: 'San José, private, 24-hour emergency room', indirizzo: 'Avenida 14, between Calle Central and Calle 1, San José', telefono: '+506 2522 1000', web: 'clinicabiblica.com', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital CIMA', cosa: 'San José-Escazú, private', indirizzo: 'Autopista Próspero Fernández (Ruta 27), Escazú', telefono: '+506 2208 1000', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital Metropolitano', cosa: 'San José, private, branches throughout the country', indirizzo: 'Calle 14, Avenida 8, 300 m south of Parque La Merced, San José', telefono: '+506 2521 9595', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital Dr. Tony Facio Castro', cosa: 'Limón, public (CCSS): the nearest to Puerto Viejo, Cahuita and Tortuguero', stato: 'ufficiale', avviso: 'Public emergency room; foreigners pay. Phone number not verified.', fonti: ['ccss'] },
      { nome: 'Hospital Dr. Max Terán Valls', cosa: 'Quepos, public (CCSS): for Manuel Antonio and Uvita', stato: 'ufficiale', avviso: 'Phone number not verified.', fonti: ['ccss'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parks and admissions',
      voci: [
        { nome: 'SINAC, Servicios en línea', cosa: 'Online tickets for Manuel Antonio, Tortuguero and other parks', web: 'serviciosenlinea.sinac.go.cr', stato: 'ufficiale', fonti: ['sinac'] },
        { nome: 'Jaguar Rescue Center', cosa: 'Guided visits 9:30 and 11:30, Monday-Saturday', web: 'jaguarrescue.foundation', stato: 'usato', fonti: ['jrc'] },
        { nome: 'Banco de Costa Rica', cosa: 'Land exit tax, online or at the border kiosks', web: 'bancobcr.com', stato: 'ufficiale', fonti: ['bcr-uscita'] },
        { nome: 'Instituto Costarricense de Turismo', cosa: 'Official information on parks and rules', web: 'visitcostarica.com', stato: 'ufficiale', fonti: ['vs-cri'] },
      ],
    },
    {
      gruppo: 'Activities from the trip',
      nota: 'The diary has the direct phone numbers of guides and suppliers: I do not include them. Contact them through your hotel or on the spot.',
      voci: [
        { nome: 'Cahuita tour with a local guide', cosa: 'Park, Bribri community, chocolate, waterfall; 50 $', stato: 'usato', fonti: [] },
        { nome: 'Rasta Lion, Puerto Viejo', cosa: 'Bike hire', stato: 'usato', fonti: [] },
        { nome: 'Lost Canyon, La Fortuna', cosa: 'Canyoning', stato: 'usato', fonti: [] },
        { nome: 'Uvita Ballena Jorobada', cosa: 'Whale watching', stato: 'usato', fonti: [] },
        { nome: 'Rancho La Merced, Uvita', cosa: 'Horse ride on the beach', stato: 'usato', fonti: [] },
        { nome: 'Van with driver', cosa: 'All the main transfers', stato: 'usato', avviso: 'Operator not named in the trip.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-San José', nota: 'no direct flights from Italy' },
      { voce: 'Van with driver and boats', nota: 'package, price not recorded' },
      { voce: 'Uber airport-centre', costo: 'about 14-25 $' },
      { voce: 'Museo Nacional', costo: 'about 11 $' },
      { voce: 'Cahuita tour', costo: '50 $' },
      { voce: 'Jaguar Rescue Center', costo: '22 $' },
      { voce: 'Cerro Tortuguero', costo: '6 $ for the boat + 3 $' },
      { voce: 'Cascada de La Fortuna', costo: '18-20 $' },
      { voce: 'Lost Canyon canyoning', costo: '115-119 $' },
      { voce: 'Monteverde night walk', costo: '28 $' },
      { voce: 'Monteverde zip line', costo: '60-72 $' },
      { voce: 'Whale watching', costo: '70 $' },
      { voce: 'Horse riding in Uvita', costo: 'about 52 $' },
      { voce: 'Manuel Antonio', costo: 'about 18 $', nota: 'online' },
      { voce: 'SIM 5 GB', costo: 'about 5 $' },
      { voce: 'Tips for guides and driver', costo: '5-10 $ per tour, about 25 $ for the driver' },
      { voce: 'Hotels, 12 nights' },
      { voce: 'Total extra activities', costo: 'about 250 € each', nota: 'estimate from the trip' },
    ],
    nota: 'The figures are those paid and recorded on the trip or published by the official bodies; activities are expensive and almost always paid in dollars.',
    cambio: cambioCostaRica,
    cambioFonti: ['cambio-usd', 'cambio-crc'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport in good condition', 'Printed flight out of the country', 'SINAC tickets for Manuel Antonio', 'Health insurance policy', 'Credit card and a spare one', 'Photocopy of your passport', 'This guide'] },
    { gruppo: 'Clothes', voci: ['40-60 litre backpack or holdall, no wheeled suitcase', 'Daypack', 'Rain jacket or poncho', 'Comfortable shoes and reef shoes', 'Sweatshirt for Monteverde', 'Dark clothes for the turtles', 'A few extra items: the humidity means nothing dries'] },
    { gruppo: 'Water and nature', voci: ['Swimsuit and towel', 'Dry bag', 'Head torch for El Chollín and the night walk', 'Binoculars', 'Sunscreen from home (it is very expensive locally)'] },
    { gruppo: 'Health', voci: ['High-protection repellent', 'Anti-diarrhoeal', 'Travel-sickness remedies', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaCentroAmerica,
  frasario: [
    ...frasiCentroAmerica.slice(0, 3),
    {
      gruppo: 'Costa Rican words',
      frasi: [
        { it: 'All good · thanks · hi', loc: 'pura vida' },
        { it: 'Cool, great', loc: 'tuanis' },
        { it: 'Mate, dude (among young people)', loc: 'mae' },
        { it: 'Costa Rican', loc: 'tico · tica' },
        { it: 'Cheap local eatery', loc: 'soda' },
        { it: 'Rice and beans for breakfast', loc: 'gallo pinto' },
      ],
    },
    frasiCentroAmerica[3],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Costa Rica in two weeks', path: '/viaggi/costa-rica-itinerario' },
    { titolo: 'Costa Rica, the country page', path: '/destinazioni/costa-rica' },
    { titolo: 'The Cahuita tour', path: '/esperienze/costa-rica/tour-cahuita' },
    { titolo: 'By boat to Tortuguero', path: '/esperienze/costa-rica/barca-tortuguero' },
    { titolo: 'La Fortuna waterfall and hot springs', path: '/esperienze/costa-rica/cascata-fortuna-termales' },
    { titolo: 'Whale watching in Uvita', path: '/esperienze/costa-rica/whale-watching-uvita' },
    { titolo: 'Manuel Antonio National Park', path: '/esperienze/costa-rica/parco-manuel-antonio' },
  ],
  consultate: 'Consulted on 2 December 2026. SINAC fees and activity prices change often: check the source before you pay.',
  nonVerificato: [
    '2026 SINAC park fees: Manuel Antonio about 18 $ (ICT); Tortuguero, Cahuita Puerto Vargas, Marino Ballena and Arenal come from an undated ICT page',
    'Manuel Antonio closing day: the ICT FAQ says Tuesday, but another part of the same page speaks of opening «Tuesday to Sunday»',
    'Hours and price of the Museo Nacional and the Museo del Oro (figures from the diary and the site\'s pages)',
    'Prices of Cascada de La Fortuna, Catarata del Toro, zip line, canyoning and tours: costs recorded on the trip',
    'Exact name of the free hot river (El Chollín or El Choyín) and how it differs from a paid complex with the same name',
    'Landing point and boat time from Tortuguero on day 5; kilometres of the boat legs estimated',
    '2026 prices for turtle nesting, Pacuaré and birdwatching (birdwatching not confirmed on the trip)',
    'Boat times Sierpe-Bahía Drake and Drake-San Pedrillo/Sirena: operators\' websites, not official sources; Corcovado admission 15 $ from the site\'s pages',
    'Requirement of 1,000 $ or a credit card on entering Panama, and closing times of the Sixaola border',
    'Phone numbers of the public hospitals in Limón and Quepos',
    'Addresses and contacts of restaurants, bars and hotels: not recorded on the trip',
  ],
  fonti: [
    ...fontiCostaRica,
    { id: 'jrc', titolo: 'Jaguar Rescue Center, visits for agencies and tour operators', url: 'https://jaguarrescue.foundation/en-us/ForTravelAgencyandTourOperator' },
    { id: 'vs-pan', titolo: 'Viaggiare Sicuri, Panama country page (updated 25 Nov 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PAN' },
  ],
}
