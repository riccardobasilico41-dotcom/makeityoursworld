import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from '@/content/guide/types'

/**
 * English translation of src/content/guide/messico-beach-life.ts.
 *
 * PDF guide «Mexico Beach Life». The story comes from
 * src/content/viaggi/13-messico-beach-life.md (Rick's diary, days 0-12):
 * here the days are numbered 1 to 13 (Day 1 = the site's «Day 0»).
 * Hotels, venues and recorded costs also come from src/content/viaggi-dati/messico-beach-life.ts.
 *
 * The country sections (entry, health, safety, embassy, phrasebook) are
 * exported below and reused by the «Mexico, Día de los Muertos» guide.
 * Main source: Viaggiare Sicuri, Mexico country page (updated 27 May 2026, still
 * in force on 2 Dec 2026). Site prices, Visitax, exchange rate and transport
 * checked again on the web on 2 Dec 2026 and referenced in the sources at the end of the file.
 * Distances and times: OSRM on OpenStreetMap data. Coordinates: OpenStreetMap
 * (Nominatim and Photon).
 */

/* ------------------------------------------------------------------ */
/* Sections shared by the Mexico guides                                */
/* ------------------------------------------------------------------ */

export const fontiMessico: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Mexico country page (updated 27 May 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MEX.json' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo (trip registration for Italians)', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'inm', titolo: 'Instituto Nacional de Migración', url: 'https://www.gob.mx/inm' },
  { id: 'cenapred', titolo: 'CENAPRED, Popocatépetl alert level', url: 'https://www.gob.mx/cenapred' },
  { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/MXN and USD/MXN on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/latest?from=EUR&to=MXN' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates, via Nominatim and Photon)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
]

/** Exchange rate used in both guides. */
export const cambioMessico =
  'Reference exchange rate: €1 = 21.29 MXN and 1 USD = 19.61 MXN (ECB, 2 Dec 2026). 100 MXN is about €4.70.'

export const ingressoMessico: RigaTabella[] = [
  { voce: 'Passport', valore: 'At least six months\' remaining validity on the day you arrive. For tourism Italian citizens need no visa for up to 180 days; the border officer decides how many days you get.', fonti: ['vs'] },
  { voce: 'At the border check', valore: 'Keep your accommodation booking (address and dates) and your flight out of Mexico at hand: border police may ask for them and anyone without them risks being turned back. If you are staying with private hosts, bring a letter of invitation.', fonti: ['vs'] },
  { voce: 'E-gates', valore: 'At Mexico City and Cancún airports, Italians with an electronic passport travelling for tourism only can use the automatic gates, which grant 180 days automatically.', fonti: ['vs'] },
  { voce: 'Entry slip', valore: 'At passport control you get a slip or receipt with the days granted: check it straight away and keep it until you leave. If you lose the form and the fee is not included in your ticket, the stated fine is 500 pesos.', fonti: ['vs'] },
  { voce: 'Non-resident fee', valore: 'There is an entry fee for foreigners, usually already included in an air ticket bought in Italy (item «UK»). If it is missing, you pay it at the airport when you leave.', fonti: ['vs', 'inm'] },
  { voce: 'Customs', valore: 'E-cigarettes and refill liquids are banned. Duty-free allowance of $500 in goods for those arriving by air; cash over $10,000 must be declared. Medicines in their original packaging, ideally with the prescription.', fonti: ['vs'] },
  { voce: 'Dove Siamo nel Mondo', valore: 'For Italian travellers: register your trip on the Farnesina website or with the Viaggiare Sicuri app before you leave.', fonti: ['vs', 'dsnm'] },
  { voce: 'Insurance', valore: 'Public hospitals do not treat foreigners and private clinics are very expensive: a health policy covering medical expenses and repatriation is essential.', fonti: ['vs'] },
]

export const saluteMessico: RigaTabella[] = [
  { voce: 'Vaccines', valore: 'None required. For hepatitis A and typhoid, recommended by vaccination centres for Mexico, ask your doctor.', fonti: ['vs'] },
  { voce: 'Mosquitoes', valore: 'Dengue rising sharply, chikungunya reported also in Yucatán, Quintana Roo, Campeche and Oaxaca, cases of Zika. Repellent and long sleeves in the evening.', fonti: ['vs'] },
  { voce: 'Water and food', valore: 'Bottled water only, no ice of doubtful origin, fruit and vegetables washed well. Bring an anti-diarrhoeal and a stomach protector.', fonti: ['vs'] },
  { voce: 'Drugs', valore: 'Even personal use is banned, magic mushrooms and peyote included: almost all Italians detained in Mexico are there for this.', fonti: ['vs'] },
  { voce: 'Drink-driving', valore: 'Frequent checks at night near bars and clubs; anyone over the limit spends 12 to 36 hours in a detention centre.', fonti: ['vs'] },
]

export const sicurezzaMessico: RigaTabella[] = [
  { voce: 'Taxis', valore: 'Never hail one in the street: only «de sitio» taxis, called by the hotel or restaurant, or based at the airport. Uber and DiDi are considered safer. In the car, do not give out personal information.', fonti: ['vs'] },
  { voce: 'Buses', valore: 'First-class buses only («de lujo»), such as ADO. No road travel at night.', fonti: ['vs'] },
  { voce: 'Phone scams', valore: 'Viaggiare Sicuri reports calls to hotels or mobiles with threats and demands for money, and «virtual kidnappings»: do not go along with them, call the police and the embassy.', fonti: ['vs'] },
  { voce: 'States to avoid', valore: 'Avoid Sinaloa and Guerrero; Michoacán, Sonora and Tamaulipas only for essential travel. None of the stops in this guide is in those states.', fonti: ['vs'] },
  { voce: 'Earthquakes and hurricanes', valore: 'A seismic country; hurricane season roughly from June to October on both coasts and in the Yucatán. Alerts on proteccioncivil.gob.mx.', fonti: ['vs'] },
]

export const praticoMessico: RigaTabella[] = [
  { voce: 'Currency', valore: 'Mexican peso (MXN). On 2 December 2026, €1 was worth 21.29 MXN.', fonti: ['vs', 'cambio'] },
  { voce: 'Withdrawals', valore: 'Use ATMs inside banks or shopping centres; street exchange desks pass fake notes and isolated ATMs may have skimmers.' },
  { voce: 'Dialling codes', valore: 'From Italy 0052; from Mexico to Italy 0039.', fonti: ['vs'] },
  { voce: 'Power', valore: '127 V, type A and B sockets (flat pins): Italian travellers need an adapter.' },
  { voce: 'Tipping', valore: '10-15% at restaurants and on boat trips.' },
]

export const ambasciataMessico: ContattoGuida = {
  nome: 'Embassy of Italy in Mexico City',
  cosa: 'Covers the whole country. Out of hours, for emergencies, the on-call mobile.',
  indirizzo: 'Av. de las Palmas 1994, Lomas de Chapultepec, 11000 Ciudad de México',
  telefono: '+52 55 5596 3655 · on call +52 55 5437 2596 · segreteria.messico@esteri.it',
  web: 'ambcittadelmessico.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs'],
}

export const numeriEmergenzaMessico: RigaTabella[] = [
  { voce: 'Emergencies (police, ambulance, fire brigade)', valore: '911, nationwide', fonti: ['vs'] },
  { voce: 'Ángeles Verdes, roadside assistance', valore: '078', fonti: ['vs'] },
  { voce: 'Civil protection (earthquakes, hurricanes, volcano)', valore: '800 004 1300', fonti: ['vs'] },
  { voce: 'Embassy, on call', valore: '+52 55 5437 2596', fonti: ['vs'] },
]

export const linguaMessico = {
  nome: 'Mexican Spanish',
  pronuncia: 'It is read almost as it is written. The j, and the g before e and i, sound like a breathy h; ll and y like the «j» in «jam»; the x in México and Oaxaca like a j (me-hi-co, oa-HA-ca). Use «usted» with people you do not know.',
}

export const frasiBaseMessico: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Greetings and courtesy',
    frasi: [
      { it: 'Good morning', loc: 'buenos días' },
      { it: 'Good evening', loc: 'buenas tardes · buenas noches', nota: 'the first until sunset' },
      { it: 'Thank you', loc: 'gracias' },
      { it: 'You\'re welcome', loc: 'de nada · con gusto' },
      { it: 'Please', loc: 'por favor' },
      { it: 'Excuse me', loc: 'disculpe · con permiso', nota: 'the second to get past people' },
      { it: 'Sorry? Pardon?', loc: '¿mande?', nota: 'typically Mexican, when you have not understood' },
    ],
  },
  {
    gruppo: 'Getting around and shopping',
    frasi: [
      { it: 'Where is…?', loc: '¿dónde está…?' },
      { it: 'How much is it?', loc: '¿cuánto cuesta?' },
      { it: 'Do you take cards?', loc: '¿aceptan tarjeta?' },
      { it: 'A ticket to…', loc: 'un boleto para…' },
      { it: 'The ATM', loc: 'el cajero' },
      { it: 'I don\'t understand', loc: 'no entiendo' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Help!', loc: '¡ayuda!' },
      { it: 'I need a doctor', loc: 'necesito un médico' },
      { it: 'Hospital · A&E (emergency department)', loc: 'hospital · urgencias' },
      { it: 'Police', loc: 'policía' },
      { it: 'Someone stole my…', loc: 'me robaron…' },
    ],
  },
]

export const numeriSpagnolo: FraseGuida[] = [
  { it: '1', loc: 'uno' },
  { it: '2', loc: 'dos' },
  { it: '3', loc: 'tres' },
  { it: '4', loc: 'cuatro' },
  { it: '5', loc: 'cinco' },
  { it: '10', loc: 'diez' },
  { it: '20', loc: 'veinte' },
  { it: '50', loc: 'cincuenta' },
  { it: '100', loc: 'cien' },
  { it: '200', loc: 'doscientos' },
  { it: '500', loc: 'quinientos' },
  { it: '1,000', loc: 'mil' },
]

/* ------------------------------------------------------------------ */
/* Mexico Beach Life guide                                             */
/* ------------------------------------------------------------------ */

export const guidaMessicoBeachLife: Guida = {
  slug: 'messico-beach-life',
  tripSlug: 'messico-beach-life',
  paese: 'Mexico',
  titolo: 'Mexico Beach Life',
  sottotitolo: 'Thirteen days in the Yucatán, from Cancún to Holbox: Maya sites, cenotes, Bacalar, Tulum and the whale shark. Routes, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'We crossed the Yucatán over New Year 2024-25, with a good-sized group of friends, from one coast to the other, in a minibus with a driver. On my earlier trips to Mexico we had our own rental car. The driver, Manuel, booked guides and lunches along the way: without him some of the tightly packed days would not have been possible. I have been to Mexico several times, in summer and in winter: the whale shark, though, has to be looked for in its season, from mid-May to mid-September.',
    'Here you will find the routes with kilometres and times, the 2026 opening hours and prices of the archaeological sites, the ferry to Holbox, the Visitax, the peninsula\'s two time zones, consulates and hospitals, and a Spanish phrasebook. The days are numbered 1 to 13: on the website the first one is «Day 0».',
    'I checked the information again in December 2026. Prices at the Yucatán sites changed several times in 2026 (Chichén Itzá got a single ticket, Tulum the Parque del Jaguar): always check the source before you go.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres, driving times, GPS coordinates and QR codes',
    '2026 prices for Chichén Itzá, Ek Balam, Uxmal and Tulum with the Parque del Jaguar',
    'Quintana Roo Visitax, the entry slip and the peninsula\'s two time zones',
    'Italian honorary consulates in Cancún and Playa del Carmen, the embassy, hospitals in Cancún, Playa del Carmen and Mérida',
    'Whale shark and bioluminescence seasons on Holbox',
    'The hotels from the trip with addresses, and alternatives for each stop',
    'Budget, packing list, Spanish phrasebook with a few Maya words',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'Days 1-2 · Day 13', etichetta: 'destra' },
    { nome: 'Río Lagartos', gps: [21.5205, -88.13315], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Mérida', gps: [20.96708, -89.62374], giorno: 'Days 4-5', etichetta: 'sinistra' },
    { nome: 'Uxmal', gps: [20.36029, -89.77056], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Campeche', gps: [19.84368, -90.53675], giorno: 'Days 6-7', etichetta: 'sinistra' },
    { nome: 'Mahahual', gps: [18.72573, -87.70723], giorno: 'Days 7-8', etichetta: 'destra' },
    { nome: 'Bacalar', gps: [18.6783, -88.395], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Tulum', gps: [20.21457, -87.42946], giorno: 'Days 9-10', etichetta: 'sinistra' },
    { nome: 'Playa del Carmen', gps: [20.64628, -87.08079], giorno: 'Day 10', etichetta: 'destra' },
    { nome: 'Holbox', gps: [21.52213, -87.37831], giorno: 'Days 11-12', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'After landing in Cancún, I took the ADO bus to the downtown terminal, with a ticket bought at the airport by card. Two nights at Selina Downtown, about 200 metres from the terminal; I got my Telcel SIM at the 7-Eleven nearby. The first evening, street food at Parque de las Palapas. On the second day, with no transfer, beach at Playa Marlín or Playa Gaviota with the R1 bus, then the Palapas again and dinner at a la Parrilla.',
      tratte: [
        { da: 'Cancún Airport', a: 'ADO Cancún Centro terminal', km: 20, minuti: 25, mezzo: 'ADO bus', nelMioViaggio: 'about half an hour' },
        { da: 'Cancún Centro', a: 'Playa Gaviota Azul', km: 11, minuti: 15, mezzo: 'R1 bus along Boulevard Kukulcán' },
      ],
      luoghi: [
        { nome: 'Cancún International Airport (CUN)', gps: [21.0407, -86.88176], nota: 'On the way out, in the corridor of sellers, those offering a «transfer» are often selling timeshares: keep walking. The airport exchange rate is poor, a bank ATM is better. Uber at the airport is opposed by the taxi drivers.', fonti: ['osm'] },
        { nome: 'ADO airport-downtown bus', gps: [21.16433, -86.82664], biglietto: 'About 140 MXN per person (2026)', web: 'ado.com.mx', nota: 'Tickets at the ADO desk in arrivals, by card, or online. It also goes to Playa del Carmen and Tulum. The official fixed-fare taxi to downtown costs about $30-35, more to the Zona Hotelera.', fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'Parque de las Palapas', indirizzo: 'Downtown Cancún, a few blocks from the ADO terminal', nota: 'In the evening, stalls selling marquesitas, elotes and tacos; local families gather here.', fonti: [] },
        { nome: 'Playa Marlín', indirizzo: 'Zona Hotelera, Boulevard Kukulcán', gps: [21.10387, -86.76283], nota: 'Free public beach; sunbeds and umbrellas for a fee. In summer sargassum may arrive.', fonti: ['osm'] },
        { nome: 'Playa Gaviota Azul', indirizzo: 'Zona Hotelera, Boulevard Kukulcán', gps: [21.13232, -86.74637], nota: 'Nearby there is a very touristy souvenir market.', fonti: ['osm'] },
        { nome: 'R1 bus', nota: 'Red, it runs along Boulevard Kukulcán every few minutes; you pay on board in cash.', fonti: [] },
      ],
      mangiare: [
        { nome: 'a la Parrilla, Cancún', cosa: 'Mexican food; they split the bill and offer a final chupito. With more than ten people at the table they often add an extra service charge.', stato: 'usato', fonti: [] },
        { nome: 'Street food at Parque de las Palapas', cosa: 'Street-food aperitivo and dinner, both evenings', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hostel Selina Cancún Downtown, about 200 metres from the ADO terminal, two nights, breakfast by the pool (GPS 21.16315, -86.82624). Downtown alternatives mentioned in the trip: Eco-Hotel El Rey del Caribe and One Cancún Centro (budget), Ramada by Wyndham Cancún City and Suites Malecón Cancún (mid-range), Kabah Boutique Hotel and Casa Blanca Boutique and Organic (upmarket).',
      nota: 'On the first day withdraw plenty of cash, at a bank, and stock up on water and snacks: on the van days stops are few. Telcel SIMs in convenience stores, with your passport.',
    },
    {
      numero: 3,
      titolo: 'Río Lagartos, Ek Balam and Valladolid',
      paginaSito: '/destinazioni/messico/valladolid',
      racconto:
        'The day we met Manuel, our driver. An early start for Río Lagartos, with a stop at the harbour bar, then Ek Balam with a guide he had booked, and the Xcanché cenote, not far away: I ate empanadas at a little palapa next to the cenote, straight out of the water. In the evening, Valladolid, the Waye hotel, and a walk around the centre after dinner.',
      tratte: [
        { da: 'Cancún', a: 'Río Lagartos', km: 246, minuti: 199, nelMioViaggio: 'about 3 hours' },
        { da: 'Río Lagartos', a: 'Ek Balam', km: 83, minuti: 79, nelMioViaggio: 'about an hour' },
        { da: 'Ek Balam', a: 'Valladolid', km: 27, minuti: 34, nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Río Lagartos', gps: [21.5205, -88.13315], nota: 'Biosphere reserve with flamingos; at the harbour there is a bar for a break.', fonti: ['osm'] },
        { nome: 'Ek Balam archaeological zone', biglietto: '691 MXN for foreigners in 2026 (federal and state fee together), plus parking', gps: [20.89324, -88.1454], nota: 'One of the most expensive sites in the Yucatán. With a guide.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Cenote Xcanché', gps: [20.88828, -88.12041], nota: 'A short distance from Ek Balam, separate admission (price not verified). Swimsuit and towel in your backpack.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapa at the Xcanché cenote', cosa: 'Freshly made empanadas, booked by the driver', stato: 'usato', fonti: [] },
        { nome: 'Harbour bar in Río Lagartos', cosa: 'Mid-morning stop', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Waye, Calle 41 n. 253, Centro, Valladolid, a short walk from the main square, with a pool (GPS 20.69031, -88.21112). Central alternatives mentioned in the trip: Hotel Casa Hípil and Quinta Marciala (budget), Hotel Kookay and Hotel Posada San Juan (mid-range), Le Muuch Hotel and Mayan Majesty Boutique Hotel (upmarket).',
    },
    {
      numero: 4,
      titolo: 'Chichén Itzá, Izamal and Ik Kil',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        'An early start for Chichén Itzá, in during the morning with about two hours for a full visit. A stop in Izamal for the pyramid and the convent, with a break at the OXXO near the convent. A late lunch at the Ik Kil cenote and arrival in Mérida before dinner, at the Ontico hotel; dinner at the Mezcalería. At the Ontico I also used the laundry service: halfway through the trip it comes in handy.',
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45 },
        { da: 'Chichén Itzá', a: 'Izamal', km: 74, minuti: 65 },
        { da: 'Izamal', a: 'Cenote Ik Kil', km: 75, minuti: 65 },
        { da: 'Cenote Ik Kil', a: 'Mérida', km: 127, minuti: 102, nelMioViaggio: 'about 2 hours' },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Daily 8:00-16:00, last entry at 15:00 (INAH hours)', biglietto: '697 MXN for foreigners with the single ticket in force since 27 March 2026 (before, INAH and the State were paid separately: 105 + 571). 63 MXN extra to film with a video camera.', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'Arrive at opening time, before the coaches from Cancún. At the ticket office you pay by card. At the office behind the entrance there is a free passport stamp. On Sundays free entry is only for Mexicans and residents.', fonti: ['inah-chichen', 'dy-chichen', 'poresto-2026', 'osm'] },
        { nome: 'Izamal', gps: [20.93337, -89.01827], nota: 'The convent of San Antonio de Padua and the pyramid. An expensive town for souvenirs: better not to spend too much time there.', fonti: ['osm'] },
        { nome: 'Cenote Ik Kil', orari: 'About 9:00-17:00; closes at 17', biglietto: '2026 price not officially published; 320 MXN in the trip\'s recorded costs', gps: [20.66113, -88.5505], nota: 'You pay by card at the ticket office. Shower compulsory before going in the water. Groups arrive between late morning and early afternoon.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Lunch at the Ik Kil cenote', cosa: 'Late lunch after the swim', stato: 'usato', fonti: [] },
        { nome: 'Mezcalería, Mérida', cosa: 'A big place, no need to book', stato: 'usato', fonti: [] },
      ],
      dormire: 'Ontico Urban Design Hotel, Calle 54 n. 474, Mérida historic centre, two nights, with laundry service (GPS 20.97034, -89.6183). Historic-centre alternatives mentioned in the trip: Hotel Marionetas and La Casa del Balam (budget), Casa Lecanda and Hotel Medio Mundo (mid-range), Villa Mérida Luxury Mansion and Rosas & Xocolate on Paseo de Montejo (upmarket).',
      costiNoti: ['In the trip\'s recorded costs: Chichén Itzá 614 MXN per person, Ik Kil cenote 320 MXN'],
    },
    {
      numero: 5,
      titolo: 'Mérida and Playa Progreso',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        'A day with no transfer. In the morning Progreso, on the gulf: at the El Adiós beach club I asked for Ana and with a drink the sunbeds were free. Progreso also has the meteorite museum. Back in the late afternoon, I stopped by La Negrita to book, because it closes at 22:00, and got dropped off at the municipal market for an afternoon of shopping. In the evening La Negrita and then the Mezcalería again.',
      tratte: [
        { da: 'Mérida', a: 'Progreso', km: 37, minuti: 35, nelMioViaggio: 'about 40 minutes' },
        { da: 'Progreso', a: 'Mérida', km: 37, minuti: 35 },
      ],
      luoghi: [
        { nome: 'Progreso', gps: [21.28221, -89.66366], nota: 'Beach on the gulf with a very long pier. Little shade: sunscreen and water.', fonti: ['osm'] },
        { nome: 'Museo del Meteorito, Progreso', indirizzo: 'Carretera Mérida-Progreso, Progreso', gps: [21.28842, -89.65603], nota: 'About the Chicxulub meteorite. Hours and prices not verified.', fonti: ['osm'] },
        { nome: 'Beach «Isla C. Olimpios»', nota: 'Mentioned in the trip as a quiet alternative beach near Progreso; the name needs checking on the spot.', fonti: [] },
        { nome: 'Playa de los Cerditos (pig beach)', nota: 'Swimming with piglets somewhere near Mérida, recommended by a friend: not part of the trip I did. Ask locally for location and prices.', fonti: [] },
        { nome: 'Mercado municipal Lucas de Gálvez', indirizzo: 'Calle 56 A, Centro, Mérida', gps: [20.96369, -89.62076], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'El Adiós beach club, Progreso', cosa: 'Free sunbeds with a drink (ask for Ana before sitting down)', stato: 'usato', fonti: [] },
        { nome: 'La Negrita, Mérida', cosa: 'Cantina with music; closes at 22:00, at weekends it is worth booking', stato: 'usato', fonti: [] },
        { nome: 'Mezcalería, Mérida', cosa: 'To carry on the evening', stato: 'usato', fonti: [] },
      ],
      dormire: 'Ontico Urban Design Hotel, Mérida.',
    },
    {
      numero: 6,
      titolo: 'Uxmal, Becal, Pomuch and the temazcal',
      paginaSito: '/destinazioni/messico/campeche',
      racconto:
        'Tightly packed stops to get to the temazcal on time. Uxmal in the morning with the guide booked by the driver, lunch with meat cooked underground at Po\' Pol Chac. In the early afternoon Becal, where they weave sombreros (the basic model cost about 800 MXN), and the skull cemetery of Pomuch. In the late afternoon the Yax Ha temazcal, about 450 MXN with dinner included, and arrival in Campeche, at the Francis Drake hotel, having already eaten.',
      tratte: [
        { da: 'Mérida', a: 'Uxmal', km: 80, minuti: 75, nelMioViaggio: 'about an hour' },
        { da: 'Uxmal', a: 'Becal', km: 48, minuti: 51 },
        { da: 'Becal', a: 'Pomuch', km: 41, minuti: 30 },
        { da: 'Pomuch', a: 'Campeche', km: 53, minuti: 43, nelMioViaggio: 'from Uxmal to Campeche 2 and a half hours with the stops' },
      ],
      luoghi: [
        { nome: 'Uxmal archaeological zone', biglietto: '566 MXN for foreigners in 2026 (105 INAH ticket plus 461 state fee)', orari: 'Daily 8:00-16:00, last entry at 15:00', gps: [20.36029, -89.77056], nota: 'With a guide. Near the site there is an ATM and the chocolate museum (Choco-Story), if there is time left.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Becal', gps: [20.4421, -90.02738], nota: 'Hand-woven jipi sombreros; the basic model cost about 800 MXN.', fonti: ['osm'] },
        { nome: 'Pomuch', gps: [20.13683, -90.17517], nota: 'A cemetery where the bones of the dead are cleaned and kept in display boxes.', fonti: ['osm'] },
        { nome: 'Temazcal Yax Ha', biglietto: 'About 450 MXN on my trip, dinner included', nota: 'A ceremony in the jungle, with a pool for those who do not want to go into the temazcal. Bring a swimsuit and a dry change of clothes. Not advised for people with blood-pressure or heart problems, or in pregnancy: ask whoever leads it.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Po\' Pol Chac, near Uxmal', cosa: 'Traditional lunch, meat cooked underground', stato: 'usato', fonti: [] },
        { nome: 'Dinner at the Yax Ha temazcal', cosa: 'Included in the price of the ceremony', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Francis Drake, Calle 12 n. 207, Campeche historic centre, near Fort San Carlos; no lift (GPS 19.84294, -90.53984). Historic-centre alternatives mentioned in the trip: Casa Rosanna and Casa Lilia (budget), Gamma Campeche Malecón and Misión Campeche América Centro Histórico (mid-range), Hacienda Puerta Campeche and Casa Don Gustavo Boutique Hotel (upmarket).',
      costiNoti: ['Yax Ha temazcal 450 MXN with dinner', 'Basic sombrero in Becal about 800 MXN'],
    },
    {
      numero: 7,
      titolo: 'From Campeche to Mahahual',
      paginaSito: '/destinazioni/messico/mahahual',
      racconto:
        'The longest transfer, from one coast to the other and with a change of time zone. The driver dropped me in the Cathedral square, beautifully kept and with shoeshiners, and from there I walked past the Puerta del Mar to the seafront, where he picked me up. Then an hour and a half by van to the Miguel Colorado cenote, which you have to leave by late morning, a stop at the Balamkú site and arrival in Mahahual in the evening.',
      tratte: [
        { da: 'Campeche', a: 'Cenote Miguel Colorado', km: 133, minuti: 116, nelMioViaggio: 'an hour and a half' },
        { da: 'Cenote Miguel Colorado', a: 'Balamkú', km: 129, minuti: 123 },
        { da: 'Balamkú', a: 'Mahahual', km: 280, minuti: 257 },
      ],
      luoghi: [
        { nome: 'Campeche Cathedral', indirizzo: 'Calle 10, Centro, Campeche', gps: [19.84619, -90.53606], fonti: ['osm'] },
        { nome: 'Puerta del Mar, Campeche', gps: [19.84368, -90.53675], nota: 'One of the gates in the city walls; from there, the seafront.', fonti: ['osm'] },
        { nome: 'Cenote Miguel Colorado', gps: [18.81223, -90.64592], nota: 'In the Campeche hinterland. Price and hours not verified.', fonti: ['osm'] },
        { nome: 'Balamkú archaeological zone', gps: [18.54084, -89.92219], nota: 'Along the Escárcega-Chetumal highway. 2026 price not verified.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Malecón in Mahahual', cosa: 'Dinner on the seafront', stato: 'usato', fonti: [] },
      ],
      dormire: 'Mahahual, two nights in eco cabañas in the middle of nowhere, simple but incredible; I do not remember the name. Seafront alternatives mentioned in the trip: Hotel Machos and Blue Reef Hotel Mahahual (budget), 40 Cañones and Aquastar Boutique Hotel (mid-range), Hayhu Eco-Luxury Beach Club and Inkanto Luxury Hotel (upmarket).',
      nota: 'Over 500 km, 6-7 hours on the road without stops. Entering Quintana Roo the clock goes forward an hour. Along the way few petrol stations and little signal: fill up and download offline maps.',
    },
    {
      numero: 8,
      titolo: 'Bacalar, the turtles and the second temazcal',
      paginaSito: '/esperienze/messico/tour-barca-bacalar',
      racconto:
        'In the morning two hours by boat on the Bacalar lagoon, with an hour of kayaking afterwards: in the morning the water is calmer and there are fewer boats. In the early afternoon snorkelling among the turtles in Mahahual: we saw five or six, close to the beach. In the evening the second temazcal: as well as the ritual with the shaman, it is a long sauna in the dark, and anyone with claustrophobia should know beforehand.',
      tratte: [
        { da: 'Mahahual', a: 'Bacalar', km: 143, minuti: 181, nelMioViaggio: 'about an hour and a half' },
        { da: 'Bacalar', a: 'Mahahual', km: 143, minuti: 181 },
      ],
      luoghi: [
        { nome: 'Bacalar lagoon', gps: [18.6783, -88.395], nota: 'A 2-hour boat tour plus an hour of kayaking, paid on the spot and to be booked the day before; it takes in the cenotes in the lagoon, the pirates\' channel and the white shallows. Biodegradable sunscreen only; do not walk on the stromatolites, which are protected.', fonti: ['osm'] },
        { nome: 'Snorkelling with turtles, Mahahual', gps: [18.72573, -87.70723], nota: 'Gear and life jacket included in the tours, paid on the spot.', fonti: ['osm'] },
        { nome: 'Mahahual temazcal', nota: 'Ritual with the shaman and a long sauna in the dark. Bring a swimsuit, towel and water. Operator\'s name not recorded.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Mahahual. If you want a night on the lagoon (on the trip Bacalar was only a day out), there are: Mayan Beach Club (budget), CasaBakal and Khaban (mid-range), MÍA Bacalar Luxury Resort & Spa and Our Habitas Bacalar (upmarket).',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Tulum and Playa del Carmen',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        'The first day at Caleta Tankah: at first the sea did not look inviting and I was about to leave, but there is no refund even after a few minutes; then the sun came out and the cenote inside the cove was worth the ticket. A swim also in a cenote near Dos Ojos, inside a cave. In the evening at Straw Hat. The next day the Tulum site on the cliff, an afternoon on Playa Paraíso at the El Paraíso Hotel beach club and the evening in Playa del Carmen, at Clandestino.',
      tratte: [
        { da: 'Mahahual', a: 'Caleta Tankah', km: 231, minuti: 192 },
        { da: 'Caleta Tankah', a: 'Cenote Dos Ojos', km: 17, minuti: 23 },
        { da: 'Tulum archaeological zone', a: 'Playa Paraíso', km: 9, minuti: 16 },
        { da: 'Tulum', a: 'Playa del Carmen', km: 63, minuti: 52, nelMioViaggio: 'about 45 minutes' },
      ],
      luoghi: [
        { nome: 'Caleta Tankah', biglietto: '300 MXN per person on my trip, cash only, no refunds', gps: [20.23168, -87.4181], nota: 'Think it over before paying: there is no refund under any circumstances.', fonti: ['osm'] },
        { nome: 'Cenote near Dos Ojos (Sac Actun system)', gps: [20.32473, -87.39061], nota: 'A cave cenote, with stalactites. Separate admissions, often cash only; check the price on the spot. A torch and a mask are useful.', fonti: ['osm'] },
        { nome: 'Tulum archaeological zone', orari: '8:00-17:00, last entry at 15:30', biglietto: '165 MXN for foreigners plus 100 MXN for the Parque del Jaguar, 265 MXN in total (2026); optional electric cart 20 MXN', gps: [20.21457, -87.42946], nota: 'You enter through the Parque del Jaguar. The site is small, an hour or a little more; from the viewpoint you see El Castillo perched above the sea. Bring cash, cards are not always accepted. A new single price of 265 MXN for foreigners has been announced: check at the ticket office.', fonti: ['poresto-tulum', 'inah-tulum', 'osm'] },
        { nome: 'Playa Paraíso', gps: [20.20404, -87.43127], nota: 'El Paraíso Hotel Tulum is the second beach club on the right as you enter the beach; sunbeds for a fee or with a minimum spend.', fonti: ['osm'] },
        { nome: 'Quinta Avenida, Playa del Carmen', gps: [20.62374, -87.07599], nota: 'The pedestrian street parallel to the sea where the evening happens. Keep an eye on your glass and go back by licensed taxi.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Straw Hat, Tulum', cosa: 'An evening with group games', stato: 'usato', fonti: [] },
        { nome: 'El Paraíso Hotel Tulum beach club', cosa: 'Lunch and afternoon on Playa Paraíso', stato: 'usato', fonti: [] },
        { nome: 'Clandestino, Playa del Carmen', cosa: 'Evening drinks', stato: 'usato', fonti: [] },
      ],
      dormire: 'A villa in Tulum, two nights. Tulum alternatives mentioned in the trip: Huaya Camp (glamping) and Latino Hotel Boutique (budget), La Zebra Tulum and Sueños Tulum (mid-range), Hotel Ma\'xanab and Hotel Bardo (upmarket). In Playa del Carmen, for those using it as a base: Barrio Latino Hotel and Aqualuna Boutique Hotel, The Marquee Playa Hotel and Antera, Serenity Hotel Boutique and The Fives Downtown.',
      nota: 'Viaggiare Sicuri reports frequent accidents on the Cancún-Tulum coast road, with lorries and poor lighting: better not to drive at night. In Tulum, bike or taxi at a price agreed beforehand.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Holbox',
      paginaSito: '/destinazioni/messico/holbox',
      racconto:
        'We left before dawn to get to Chiquilá and catch the ferry in time for the 3 Islas tour, among flamingos and mangroves: nice, a bit repetitive if you have already seen similar things. Lunch and afternoon at Punta Mosquito. The bioluminescence, with the mosquitoes on the attack, and the eight hours on a boat to swim with the whale shark (we saw a couple) I did on another trip to Mexico, in summer: at New Year it is not the season. It costs quite a lot, and it is the activity I would recommend to anyone, in its season.',
      tratte: [
        { da: 'Tulum', a: 'Chiquilá', km: 185, minuti: 161 },
        { da: 'Chiquilá', a: 'Holbox', km: 11, minuti: 25, mezzo: 'ferry', nelMioViaggio: '20-30 minutes crossing' },
      ],
      luoghi: [
        { nome: 'Chiquilá harbour', gps: [21.42777, -87.33934], nota: 'You leave your vehicle in the guarded car parks at the harbour, for a fee.', fonti: ['osm'] },
        { nome: 'Chiquilá-Holbox ferry', orari: 'On my trip every 30 minutes from 6:30 to 20:30', biglietto: 'About 330 MXN each way for adults (2026, unofficial fare)', nota: 'Two companies, 9 Hermanos and Holbox Express. No booking: get to the harbour 30-45 minutes early, especially in high season.', fonti: ['tyuc-ferry', 'ruptura-ferry'] },
        { nome: '3 Islas tour (Isla Pasión, flamingos, mangroves)', gps: [21.50159, -87.38835], nota: 'Flamingos, mangroves and birds in the late morning; paid on the spot, price not recorded.', fonti: ['osm'] },
        { nome: 'Punta Mosquito', gps: [21.54307, -87.35312], nota: 'A sand spit east of the village, reached on foot through the shallows at low tide; at sunset flamingos and herons. Bioluminescence on moonless nights, from May to September and especially between June and August; kayak or walking tours organised in the village. Repellent and water shoes.', fonti: ['osm'] },
        { nome: 'Whale shark', biglietto: 'Between $180 and $200 per person (3,000-4,000 MXN in the trip programme), sometimes plus the park wristband', nota: 'Season from about mid-May to mid-September, peak in July and August; in 2025 the CONANP permits expired on 17 September. Departure at 7-8, back in the early afternoon; in the water in turns of two or three with the guide, no touching and no flash. Licensed operators only.', fonti: ['ruptura-squalo', 'ruptura-conanp'] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox, two nights: a boutique hotel on Calle Hernán Cortés, in the village, with an outdoor pool, a few minutes\' walk from the beach and the ferry pier. Island alternatives mentioned in the trip: Villas Palmar Holbox and Tribu Hostel (budget), Villas HM Paraíso del Mar and Hotel Siesta Holbox (mid-range), Casa Las Tortugas (upmarket).',
      nota: 'Holbox has only one ATM: arrive with cash. No cars on the island, only bikes and golf-cart taxis at a price to be agreed; sand roads. The open sea can be rough: if you get seasick, take your remedies beforehand.',
    },
    {
      numero: 13,
      titolo: 'Back to Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'We left Holbox in the morning and were in Cancún for lunch. An afternoon on the public beach in front of Coco Bongo, at the beach party, and in the evening Coco Bongo to end the trip where it had begun.',
      tratte: [
        { da: 'Holbox', a: 'Chiquilá', km: 11, minuti: 25, mezzo: 'ferry' },
        { da: 'Chiquilá', a: 'Cancún', km: 147, minuti: 133, nelMioViaggio: 'about 2 and a half hours' },
        { da: 'Zona Hotelera', a: 'Cancún Airport', km: 24, minuti: 31 },
      ],
      luoghi: [
        { nome: 'Coco Bongo Beach Party', indirizzo: 'Public beach in front of Coco Bongo, Zona Hotelera', nota: 'Afternoon party on the beach; ask about entry conditions.', fonti: [] },
        { nome: 'Coco Bongo Cancún', indirizzo: 'Boulevard Kukulcán km 9.5, Zona Hotelera', web: 'cocobongo.com', gps: [21.1329, -86.74721], biglietto: 'With open bar roughly from $90 up, depending on the night', nota: 'A show-cum-nightclub with acrobats and live music, until dawn. ID required, no flip-flops or swimwear. Book on the official website.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cancún or the flight home (not recorded). The Zona Hotelera has the best beaches but higher prices; Downtown costs much less.',
      nota: 'The airport is about half an hour from the Zona Hotelera. Viaggiare Sicuri advises arriving three hours early for international flights. Before you leave, pay the Visitax if you have not done so already.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Río Lagartos', 'Valladolid', 'Chichén', 'Mérida', 'Uxmal', 'Campeche', 'Bacalar', 'Mahahual', 'Tulum', 'Playa del Carmen', 'Holbox'],
    ritorno: ['Holbox', 'Cancún'],
    legenda: 'Solid line: the loop from Cancún to the gulf, then south to Mahahual and up the Riviera Maya to Holbox. Dashed line: back to Cancún.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). By van with stops it takes longer; topes, the speed bumps in villages, slow you down everywhere.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'A Quintana Roo tax (Cancún, Tulum, Holbox, Mahahual) for every foreign tourist, children included, to be paid online only at visitax.gob.mx before you leave. In 2026 it is 2.5 UMA, a little under 300 MXN; Viaggiare Sicuri still gives $20.99. Checks are sporadic, but it must be paid. Watch out for fake sites asking for $30-40.', fonti: ['vs', 'visitax', 'rmn-visitax'] },
      ],
    },
    {
      titolo: 'Arriving in Cancún',
      righe: [
        { voce: 'ADO bus', valore: 'From the ADO desk in arrivals to the downtown terminal in 30-40 minutes, about 140 MXN; services until late evening, also to Playa del Carmen and Tulum.', fonti: ['ado', 'poresto-bus'] },
        { voce: 'Taxi', valore: 'Official fixed-fare taxis and vans, about $30-35 to Downtown, more to the Zona Hotelera. Do not take Uber at the airport for granted.' },
        { voce: 'Cash', valore: 'The airport exchange rate is poor: withdraw from a bank ATM.' },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        ...praticoMessico.filter((r) => r.voce !== 'Power' && r.voce !== 'Dialling codes'),
        { voce: 'Cards', valore: 'Accepted in tourist places, sometimes with fees of up to 10%. Chichén Itzá and Ik Kil take cards; Caleta Tankah, the Sac Actun cenotes, the boat tours and Holbox are almost cash only.' },
        { voce: 'Holbox', valore: 'Only one ATM on the whole island: arrive with pesos.' },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Time zone', valore: 'Quintana Roo (Cancún, Tulum, Holbox, Mahahual, Bacalar) UTC-5: 6 hours behind Italian time in winter, 7 during Italian summer time (in 2027 from 28 March to 31 October). Yucatán and Campeche (Valladolid, Mérida, Campeche) UTC-6: one hour more, 7 and 8. Mexico no longer uses daylight saving time.' },
        { voce: 'SIM', valore: 'Telcel at kiosks, OXXO or 7-Eleven, with your passport: on the trip about 150 MXN plus 200 of credit. Alternatively an eSIM (Airalo, Holafly) activated before you leave.' },
        ...praticoMessico.filter((r) => r.voce === 'Power' || r.voce === 'Dialling codes'),
      ],
    },
    {
      titolo: 'Climate and when to go',
      righe: [
        { voce: 'Climate', valore: 'Tropical, hot and humid all year round, with rain possible especially on the Caribbean coast.', fonti: ['vs'] },
        { voce: 'Hurricanes', valore: 'Roughly from June to October: check the weather and civil protection alerts before you go.', fonti: ['vs'] },
        { voce: 'Sargassum', valore: 'In summer it may reach the Caribbean beaches: check the local bulletins.' },
        { voce: 'Nature seasons', valore: 'Whale shark from mid-May to mid-September; bioluminescence on Holbox on moonless nights, from May to September and especially between June and August; turtle hatching from April to October (for example at Xcacel, near Tulum).', fonti: ['ruptura-squalo'] },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Riviera Maya', valore: 'In Cancún, Playa del Carmen and Tulum thefts of money and documents are frequent; the Cancún-Tulum coast road has many accidents, especially at night.', fonti: ['vs'] },
        ...sicurezzaMessico,
        ...saluteMessico,
      ],
    },
    {
      titolo: 'Etiquette and good practice',
      righe: [
        { voce: 'Cenotes and lagoon', valore: 'Shower before going in, biodegradable sunscreen only or none at all, do not touch the formations; in Bacalar do not walk on the stromatolites.' },
        { voce: 'Whale shark', valore: 'No touching, minimum distance, no flash, life jacket compulsory: the reserve rules require it.' },
        { voce: 'Temazcal', valore: 'It is a ritual, not a spa: follow whoever leads it. Not advised for people with heart or blood-pressure problems, or in pregnancy.' },
        { voce: 'Beach clubs', valore: 'Before sitting down, ask whether the sunbeds are paid or come with a minimum spend.' },
      ],
    },
    {
      titolo: 'With a few more days',
      righe: [
        { voce: 'Cozumel', valore: 'A day trip by ferry from Playa del Carmen, for the coral reef.' },
        { voce: 'Akumal', valore: 'Guided snorkelling with turtles straight from the beach, between Playa del Carmen and Tulum.' },
        { voce: 'Bacalar', valore: 'A night on the lagoon: on the trip it was only a day out, and I would slow it down.' },
        { voce: 'Hanal Pixán', valore: 'Between late October and early November some Yucatán communities celebrate the Maya version of the Día de los Muertos, with altars and a traditional dinner.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Italian honorary consulate in Cancún', cosa: 'State of Yucatán and the municipalities of Benito Juárez (Cancún) and Isla Mujeres', indirizzo: 'Av. Bonampak 45, Local 1, SM 3, 77500 Cancún', telefono: '+52 998 251 3522 · cancun.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Italian honorary consulate in Playa del Carmen', cosa: 'Riviera Maya', indirizzo: 'Calle Sur entre Diagonal 85 y 80, Ejido Sur, 77710 Playa del Carmen', telefono: 'playacarmen.onorario@esteri.it · consolatoplaya@gmail.com', stato: 'ufficiale', avviso: 'The phone number published by Viaggiare Sicuri has one digit too many: write, or call the embassy.', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospiten Cancún', cosa: 'Cancún, private hospital', indirizzo: 'Av. Bonampak 10, SM 10, Mza. 2 Lte. 7-A, Cancún', telefono: '+52 998 881 3700', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-cancun'] },
      { nome: 'Hospiten Riviera Maya', cosa: 'Playa del Carmen, private hospital (also the nearest to Tulum)', indirizzo: 'Av. Balamcanché Lote 1, Mza. 30, 77710 Playa del Carmen', telefono: '+52 984 159 2200', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-rm'] },
      { nome: 'Hospital Star Médica Mérida', cosa: 'Mérida, private hospital', indirizzo: 'Calle 26 n. 199, Col. Altabrisa, 97133 Mérida', telefono: '+52 999 930 2880 (option 1 for emergencies)', web: 'starmedica.com', stato: 'ufficiale', fonti: ['starmedica'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'ADO', cosa: 'Buses from Cancún airport and between cities', web: 'ado.com.mx', stato: 'usato', fonti: ['ado'] },
        { nome: 'Holbox Express', cosa: 'Chiquilá-Holbox ferry', telefono: '+52 984 187 3326', web: 'holboxexpress.com', stato: 'non-provato', avviso: 'Phone number from a 2023 article: confirm it again.', fonti: ['ruptura-ferry'] },
        { nome: '9 Hermanos', cosa: 'Chiquilá-Holbox ferry', telefono: '+52 984 108 7514', stato: 'non-provato', avviso: 'Phone number from a 2023 article: confirm it again.', fonti: ['ruptura-ferry'] },
        { nome: 'Minibus with driver', cosa: 'All the transfers from Cancún to Holbox; the driver booked guides and lunches', stato: 'usato', avviso: 'Contact details not published in the trip.', fonti: [] },
      ],
    },
    {
      gruppo: 'Admissions and taxes',
      voci: [
        { nome: 'Visitax', cosa: 'Online payment of the Quintana Roo tourist tax', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'INAH, Lugares', cosa: 'Hours and fees of the federal archaeological zones (Chichén Itzá, Uxmal, Ek Balam, Tulum)', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Cancún' },
      { voce: 'Minibus with driver', nota: 'price not recorded' },
      { voce: 'ADO airport-downtown bus', costo: 'about 140 MXN' },
      { voce: 'Visitax', costo: 'a little under 300 MXN', nota: '2.5 UMA in 2026' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: '2026 single ticket' },
      { voce: 'Ek Balam', costo: '691 MXN', nota: 'plus parking' },
      { voce: 'Uxmal', costo: '566 MXN' },
      { voce: 'Tulum with the Parque del Jaguar', costo: '265 MXN' },
      { voce: 'Cenote Ik Kil', costo: '320 MXN', nota: 'cost recorded on the trip' },
      { voce: 'Temazcal Yax Ha', costo: '450 MXN', nota: 'on my trip, dinner included' },
      { voce: 'Caleta Tankah', costo: '300 MXN', nota: 'on my trip' },
      { voce: 'Becal sombrero', costo: 'from about 800 MXN' },
      { voce: 'Telcel SIM', costo: 'about 150 MXN plus 200 of credit' },
      { voce: 'Ferry to Holbox', costo: 'about 330 MXN each way' },
      { voce: 'Whale shark', costo: '$180-200', nota: '3,000-4,000 MXN' },
      { voce: 'Coco Bongo', costo: 'from about $90', nota: 'with open bar' },
      { voce: '3 Islas, Bacalar, snorkelling, second temazcal', nota: 'paid on the spot, prices not recorded' },
      { voce: 'Hotels, 12 nights' },
      { voce: 'Meals, bars and tips', nota: 'tips 10-15%' },
    ],
    nota: 'The figures are published 2026 rates or those paid and recorded on the trip. Sea activities are almost always paid in cash.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity', 'Printouts of hotels and return flight', 'Visitax receipt', 'Health insurance policy', 'Credit card and a spare one', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Soft backpack or 40-60 litre holdall, no hard-shell suitcase', 'Swimsuits and beach towel', 'Comfortable shoes for the sites', 'Hat and sunglasses', 'Light long-sleeved top for mosquitoes and boats', 'Closed shoes, no flip-flops, for Coco Bongo'] },
    { gruppo: 'Sea and cenotes', voci: ['Mask and snorkel', 'Biodegradable sunscreen', 'Waterproof phone pouch', 'Water shoes for Punta Mosquito', 'Head torch for the bioluminescence and the temazcal', 'Dry change of clothes for the temazcal'] },
    { gruppo: 'Health', voci: ['Strong repellent, tropical formula', 'Anti-diarrhoeal and stomach protector', 'Seasickness remedies', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaMessico,
  frasario: [
    {
      gruppo: frasiBaseMessico[0].gruppo,
      frasi: [...frasiBaseMessico[0].frasi, { it: 'Thank you, in Maya', loc: 'dios bo\'otik', nota: 'you hear it in Yucatán villages' }],
    },
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'What time does the ferry leave?', loc: '¿a qué hora sale el ferry?' },
        { it: 'How much is the sunbed?', loc: '¿cuánto cuesta el camastro?' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Bottled water', loc: 'agua embotellada' },
        { it: 'No ice', loc: 'sin hielo' },
        { it: 'Not too spicy', loc: 'que no pique mucho' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
        { it: 'Separate bills', loc: 'cuentas separadas' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Mexico Beach Life', path: '/viaggi/messico-beach-life' },
    { titolo: 'Mexico, the country page', path: '/destinazioni/messico' },
    { titolo: 'Chichén Itzá', path: '/esperienze/messico/chichen-itza' },
    { titolo: 'The whale shark on Holbox', path: '/esperienze/messico/squalo-balena-holbox' },
    { titolo: 'Bioluminescence on Holbox', path: '/esperienze/messico/bioluminescenza-holbox' },
    { titolo: 'The temazcal', path: '/esperienze/messico/temazcal' },
  ],
  consultate: 'Consulted on 2 December 2026. Prices at the archaeological sites of Yucatán and Quintana Roo change even during the year: check the official source before you pay.',
  nonVerificato: [
    'Single Tulum price announced at 265 MXN (Plan Tulum Renace): start date not published',
    'Official prices of Ik Kil, Xcanché, Dos Ojos, Miguel Colorado, Balamkú and the meteorite museum',
    '2026 fare of the Holbox ferry (unofficial source) and prices of the 3 Islas and Bacalar tours',
    'Official dates of the 2026-2027 whale shark season and cost of the park wristband',
    'Exact Visitax amount in pesos for 2026 (it depends on the value of the UMA)',
    'Name and location of the «Isla C. Olimpios» beach and of Playa de los Cerditos',
    'Addresses and contacts of restaurants, bars and temazcals: not recorded on the trip',
    'Accommodation for the last night in Cancún, name of the Mahahual eco cabañas and of the Tulum villa: not remembered',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'visitax', titolo: 'Por Esto, Visitax at 2.5 UMA (31 Dec 2025)', url: 'https://www.poresto.com/quintana-roo/cancun/2025/12/31/extranjeros-reprochan-presunto-cobro-abusivo-en-impuestos-del-visitax-en-cancun.amp.html' },
    { id: 'rmn-visitax', titolo: 'Riviera Maya News, Visitax 2026 unchanged at 2.5 UMA (3 Dec 2025)', url: 'https://www.rivieramayanews.mx/quintana-roo-government-aims-for-super-record-visitax-revenue-in-2026-without-increasing-tourist-fee' },
    { id: 'poresto-2026', titolo: 'Por Esto, 2026 fees for Chichén Itzá, Uxmal and Ek Balam (7 Jan 2026)', url: 'https://www.poresto.com/yucatan/2026/1/7/acceso-a-zonas-arqueologicas-de-yucatan-sube-en-2026-cuanto-cuesta-entrar-a-chichen-itza-uxmal-y-ek-balam.html' },
    { id: 'dy-chichen', titolo: 'Diario de Yucatán, single ticket at Chichén Itzá from 27 Mar 2026', url: 'https://www.yucatan.com.mx/yucatan/2026/03/24/eliminan-el-doble-pago-para-entrar-a-chichen-itza-aplicaran-boleto-unico.html' },
    { id: 'inah-chichen', titolo: 'INAH, Lugares: Chichén Itzá archaeological zone', url: 'https://lugares.inah.gob.mx/es/node/4335' },
    { id: 'poresto-tulum', titolo: 'Por Esto, Parque del Jaguar and Tulum archaeological zone, fees (20 Jul 2026)', url: 'https://www.poresto.com/quintana-roo/riviera-maya/2026/7/20/parque-del-jaguar-en-tulum-cuanto-cuesta-ahora-una-visita-completa-para-nacionales-y-extranjeros.html' },
    { id: 'inah-tulum', titolo: 'INAH, bulletin 81/2025: hours of Tulum and the Parque del Jaguar', url: 'https://inah.gob.mx/images/boletines/2025/81/Boletin%2081.pdf' },
    { id: 'poresto-bus', titolo: 'Por Esto, cheap transport in Cancún, ADO bus from the airport (4 Mar 2026)', url: 'https://www.poresto.com/quintana-roo/cancun/2026/3/4/cuales-son-las-mejores-opciones-de-transporte-economico-si-vistas-cancun-en-spring-break.html' },
    { id: 'tyuc-ferry', titolo: 'Travel Yucatán, ferry to Holbox', url: 'https://travelyucatan.com/holbox-ferry/' },
    { id: 'ruptura-ferry', titolo: 'Ruptura360, ferries to Holbox (Dec 2023)', url: 'https://ruptura360.mx/periodismo-de-servicio/ferry-a-holbox-precios/' },
    { id: 'ruptura-squalo', titolo: 'Ruptura360, whale shark season on Holbox', url: 'https://ruptura360.mx/el-estado/temporada-del-tiburon-ballena-en-holbox/' },
    { id: 'ruptura-conanp', titolo: 'Ruptura360, end of the CONANP permits in Chiquilá and Holbox', url: 'https://ruptura360.mx/el-estado/avistamiento-del-tiburon-ballena/' },
    { id: 'ado', titolo: 'ADO, buses', url: 'https://www.ado.com.mx/' },
    { id: 'hospiten-cancun', titolo: 'Hospiten Cancún', url: 'https://hospiten.com/en/hospitals/hospiten-cancun' },
    { id: 'hospiten-rm', titolo: 'Hospiten Riviera Maya', url: 'https://hospiten.com/en/hospitals/hospiten-riviera-maya' },
    { id: 'starmedica', titolo: 'Star Médica Mérida', url: 'https://www.starmedica.com/s/merida' },
  ],
}
