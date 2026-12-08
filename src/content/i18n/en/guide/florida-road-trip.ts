import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/florida-road-trip.ts.
 *
 * PDF guide «Florida in 10 days». The story comes from
 * src/content/viaggi/09-florida-road-trip.md; prices, opening hours and contacts were
 * checked on the web on 2 Nov 2026 and point to the sources at the end
 * (`fonti` field, by id). Where the trip reported outdated figures (Kennedy
 * Space Center, Everglades, Hemingway Home) this guide gives the official rate.
 *
 * Distances and times: OSRM on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Nominatim).
 */

export const guidaFlorida: Guida = {
  slug: 'florida-road-trip',
  tripSlug: 'florida-road-trip',
  paese: 'United States',
  titolo: 'Florida',
  sottotitolo: 'Ten days by car from Miami to the Keys, the Everglades, Orlando and Cape Canaveral. Roads, kilometres, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I toured Florida with friends in September 2024, right after New York, in ten days and almost 1,800 km, with a Sixt car picked up on the second day and returned in Miami. The route is a loop: down to Key West, up through the Everglades to Naples, the Gulf Coast, Orlando, the Space Center and back to Miami Beach.',
    'Here you will find the legs with kilometres, the addresses, opening hours and tickets of the places, tolls explained properly and the numbers to keep in your pocket. Some figures in the story on the website have changed: here you will find the updated ones.',
    'I rechecked everything in November 2026. Since 2026 national parks charge foreign visitors 100 $ more: it is the change that weighs most on the budget.',
  ],
  cosaInPiu: [
    'Every leg with kilometres and driving times, every place with address, opening hours, price and a QR code for Google Maps',
    'Corrected 2026 prices: Kennedy Space Center 77 $, Hemingway Home 19 $, surcharge for foreigners in the Everglades',
    'Tolls and car rental: how Toll-By-Plate and SunPass work with a Sixt car',
    'Consulate General of Italy in Miami with its emergency number, hospitals all along the route',
    'Budget, packing list for hot, humid weather, practical English phrasebook',
  ],
  tappe: [
    { nome: 'Miami Beach', gps: [25.79292, -80.1353], giorno: 'Day 1 · Days 7-9', etichetta: 'destra' },
    { nome: 'MIA Airport', gps: [25.79498, -80.28672], giorno: 'D1 · D10', etichetta: 'sinistra' },
    { nome: 'Key West', gps: [24.55919, -81.80675], giorno: 'Days 2-3', etichetta: 'sinistra' },
    { nome: 'Marathon', gps: [24.70977, -81.10172], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Everglades (Alligator Farm)', gps: [25.39335, -80.49981], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Shark Valley', gps: [25.75694, -80.76538], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Naples', gps: [26.13155, -81.80773], giorno: 'Day 4', etichetta: 'sinistra' },
    { nome: 'Clearwater Beach', gps: [27.97747, -82.82793], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Orlando', gps: [28.54397, -81.37043], giorno: 'Days 5-6', etichetta: 'sopra' },
    { nome: 'Kennedy Space Center', gps: [28.52428, -80.68186], giorno: 'Day 7', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Miami',
      paginaSito: '/destinazioni/florida/miami',
      racconto:
        'From the airport to the hotel it is a quarter of an hour by shuttle or Uber. In the afternoon the welcome meeting, in the evening Little Havana for Cuban food, then Cubaocho or Lincoln Road in Miami Beach.',
      tratte: [{ da: 'MIA Airport', a: 'Miami Beach', km: 24, minuti: 30, mezzo: 'Uber, Lyft or shuttle', nelMioViaggio: '30-40 $ by Uber' }],
      luoghi: [
        { nome: 'Little Havana, Calle Ocho', indirizzo: 'SW 8th St, Miami', gps: [25.76549, -80.21937], nota: 'Ten minutes by Uber from Downtown.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Doce Provisions', cosa: 'Cuban food in Little Havana', stato: 'usato', avviso: 'Contacts not verified: look it up on Maps.', fonti: [] },
        { nome: 'CVI.CHE 105', cosa: 'Peruvian ceviche in Downtown', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Garcia\'s', cosa: 'Seafood', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
      ],
      dormire: 'Generator Miami, a design hostel in Miami Beach with private rooms. Address and phone number not verified: get them from your booking.',
    },
    {
      numero: 2,
      titolo: 'Towards Key West',
      paginaSito: '/destinazioni/florida/key-west-marathon',
      racconto:
        'After picking up the car from Sixt, we drove down the Overseas Highway. The closer you get to the islands, the more beautiful the road becomes, and before and after the Seven Mile Bridge there are pull-outs where you can stop. The afternoon at Fort Zachary Taylor, sunset at Mallory Square, in the evening live music at the Green Parrot and on Duval Street.',
      tratte: [{ da: 'Miami', a: 'Key West', km: 256, minuti: 246, nelMioViaggio: '3.5-4 hours, not counting stops' }],
      luoghi: [
        { nome: 'Sixt, Miami International Airport', indirizzo: '3900 NW 25th St, Rental Car Center, Miami FL 33142', orari: 'Open 24 hours', web: 'sixt.com', nota: 'Minimum age 21, credit card in the driver\'s name. An Italian driving licence is valid for tourists.', fonti: ['sixt'] },
        { nome: 'Seven Mile Bridge', indirizzo: 'Overseas Highway (US-1), Marathon', gps: [24.6948, -81.18412], fonti: ['osm'] },
        { nome: 'Turtle Hospital', indirizzo: '2396 Overseas Hwy, Marathon (MM 48.5)', telefono: '+1 305 743 2552', web: 'turtlehospital.org', gps: [24.70977, -81.10172], nota: 'Guided tours by reservation. 2026 price not verified.', fonti: ['turtle', 'osm'] },
        { nome: 'Fort Zachary Taylor Historic State Park', indirizzo: 'Truman Annex, Key West', orari: 'From 08:00 until sunset; the fort closes at 17:00', biglietto: '6 $ per car plus 0.50 $ per person; on foot or by bike 2.50 $', gps: [24.54775, -81.81041], fonti: ['ftz', 'osm'] },
        { nome: 'Mallory Square', indirizzo: 'Mallory Square, Key West', gps: [24.55919, -81.80675], nota: 'Sunset with street performers. Free parking in the streets around Truman Ave.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Robbie\'s', cosa: 'Roadside stop, about two hours from Miami', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Blue Heaven', cosa: 'Key West, no reservations', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Green Parrot', cosa: 'Live music in the evening', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
      ],
      dormire: 'Hotel in Key West (name not noted).',
    },
    {
      numero: 3,
      titolo: 'Key West and Marathon',
      paginaSito: '/destinazioni/florida/key-west-marathon',
      racconto:
        'The morning on foot: Hemingway\'s house with the six-toed cats, the photo at the Southernmost Point, Mel Fisher\'s galleon museum. After collecting our bags, an hour\'s drive to Bahia Honda for the beach, kayaking or snorkelling. Sunset at the Sunset Grille in Marathon.',
      tratte: [
        { da: 'Key West', a: 'Bahia Honda State Park', km: 61, minuti: 64 },
        { da: 'Bahia Honda', a: 'Marathon', km: 17, minuti: 16 },
      ],
      luoghi: [
        { nome: 'Ernest Hemingway Home & Museum', indirizzo: '907 Whitehead St, Key West', orari: 'Daily 09:00-17:00; guided tours every 15 minutes from 09:15', biglietto: 'Adults 19 $, children 6-12 7 $; +3% by card. At the gate only, no reservations', telefono: '+1 305 294 1136', web: 'hemingwayhome.com', gps: [24.5512, -81.80061], fonti: ['hemingway', 'osm'] },
        { nome: 'Key West Butterfly & Nature Conservatory', indirizzo: '1316 Duval St', orari: '09:00-17:00, last entry 16:30', telefono: '+1 305 296 2988', web: 'keywestbutterfly.com', nota: '2026 price not verified.', fonti: ['butterfly'] },
        { nome: 'Mel Fisher Maritime Museum', indirizzo: '200 Greene St, Key West', orari: '10:00-16:00, every day of the year', web: 'melfisher.org', nota: 'In my plan it was listed as closed on Mondays: the website now says it is always open.', fonti: ['melfisher'] },
        { nome: 'Bahia Honda State Park', indirizzo: 'Overseas Hwy, MM 37, Big Pine Key', orari: 'From 08:00 until sunset', biglietto: '8 $ per car (2-8 people) plus 0.50 $ per person', web: 'floridastateparks.org', gps: [24.66473, -81.26152], nota: 'For snorkelling on the reef, book the afternoon tour and arrive by noon.', fonti: ['bahia', 'osm'] },
      ],
      mangiare: [
        { nome: 'Sunset Grille & Raw Bar', cosa: 'Sunset in Marathon', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Burdine\'s Waterfront', cosa: 'Beach bar in Marathon, closes early', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'La Nina', cosa: 'Cheap Cuban food in Marathon', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
      ],
      dormire: 'Hotel in Marathon (name not noted).',
    },
    {
      numero: 4,
      titolo: 'Everglades and Naples',
      paginaSito: '/destinazioni/florida/everglades-naples',
      racconto:
        'Early breakfast, before the heat. The airboat at the Everglades Alligator Farm with the GoCity Pass, then the Tamiami Trail westwards, with a stop at Shark Valley. Naples is elegant and expensive; in the evening a stroll along 5th Avenue.',
      tratte: [
        { da: 'Marathon', a: 'Everglades Alligator Farm (Homestead)', km: 134, minuti: 131 },
        { da: 'Alligator Farm', a: 'Shark Valley', km: 73, minuti: 74 },
        { da: 'Shark Valley', a: 'Naples', km: 119, minuti: 102, nelMioViaggio: 'about an hour and a half on Route 41' },
      ],
      luoghi: [
        { nome: 'Everglades Alligator Farm (airboat)', indirizzo: '40351 SW 192nd Ave, Homestead FL 33034', orari: '09:00-17:30; airboats every hour at :20, from 09:20 to 17:20', telefono: '+1 305 247 2628', gps: [25.39335, -80.49981], nota: 'With the GoCity Pass you go to the desk in the shop; arrive before 15:00.', fonti: ['gator', 'osm'] },
        { nome: 'Everglades National Park, Shark Valley entrance', indirizzo: 'Shark Valley Loop Rd, Miami FL 33194', biglietto: '35 $ per car for 7 days, plus 100 $ per person for non-residents aged 16 and over (from 1 Jan 2026). Card only', web: 'nps.gov/ever', gps: [25.75694, -80.76538], fonti: ['nps-ever', 'osm'] },
        { nome: 'Shark Valley Tram Tours', indirizzo: 'Shark Valley Visitor Center', orari: 'Until 18 Dec: departures 09:30, 11:00, 12:30, 14:00 (plus 16:00 at weekends); from 20 Dec to 30 Apr every hour 09:00-16:00', biglietto: 'Adults 36 $, over 62 27 $, children 3-12 19 $', telefono: '+1 305 221 8455', web: 'sharkvalleytramtours.com', nota: 'About two hours. In high season the parking lot closes when full.', fonti: ['tram'] },
        { nome: 'Naples Pier', indirizzo: '25 12th Ave S, Naples', gps: [26.13155, -81.80773], nota: 'Watch out for parking reserved for store customers.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Alberto\'s on 5th', cosa: 'Good pasta, the pizza less so', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Taqueria San Julian', cosa: 'Cheap Mexican', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
      ],
      dormire: 'Hilton Naples, 5111 Tamiami Trail North, Naples.',
      nota: 'Repellent, sunscreen, long trousers and a rain jacket: in the Everglades you need all four.',
    },
    {
      numero: 5,
      titolo: 'From Naples to Orlando along the Gulf',
      racconto:
        'The longest day at the wheel, with plenty of possible stops: Fort Myers, the Ringling museum in Sarasota, the Dalí Museum in St. Petersburg, the white beach of Clearwater. Then Orlando, dinner at Gringos Locos and a walk around Lake Eola.',
      tratte: [
        { da: 'Naples', a: 'Clearwater Beach', km: 280, minuti: 209 },
        { da: 'Clearwater Beach', a: 'Orlando', km: 176, minuti: 139, nelMioViaggio: 'about two hours' },
      ],
      luoghi: [
        { nome: 'The Ringling, Sarasota', orari: '10:00-17:00; Thursday 17:00-20:00 reduced admission to the art museum and gardens', web: 'ringling.org', nota: 'Closed on Thanksgiving, Christmas and New Year\'s Day. Price not verified.', fonti: ['ringling'] },
        { nome: 'The Dalí Museum', indirizzo: 'One Dalí Blvd, St. Petersburg FL 33701', orari: '10:00-18:00, Thursday until 20:00', web: 'thedali.org', gps: [27.76615, -82.63125], nota: 'Timed tickets, best bought in advance. Price not verified.', fonti: ['dali', 'osm'] },
        { nome: 'Clearwater Beach', gps: [27.97747, -82.82793], fonti: ['osm'] },
        { nome: 'Lake Eola Park, Orlando', gps: [28.54397, -81.37043], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Gringos Locos', cosa: 'Dinner in downtown Orlando', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] }],
      dormire: 'Private rental villa with a pool, Kissimmee-ChampionsGate area (name and address not noted). Two nights.',
    },
    {
      numero: 6,
      titolo: 'Orlando, theme park',
      paginaSito: '/destinazioni/florida/orlando',
      racconto:
        'The most intense day: arrive an hour before opening, stay until the evening show, a small backpack and the park app for the lines. We chose Universal: with the two-park ticket you also get the Hogwarts Express. Awesome, but expensive and chaotic: worth it if you like theme parks.',
      tratte: [],
      senzaStrada: 'From the Kissimmee area to Universal or Disney it is 20-30 minutes by car. Parking is paid: consider the shuttle if your accommodation offers one.',
      luoghi: [
        { nome: 'Universal Orlando Resort', indirizzo: '1000 Universal Studios Plaza, Orlando', gps: [28.47725, -81.46971], biglietto: '1 day, 1 park from about 119 $ + tax; Park-to-Park from about 174 $; Epic Universe from 139 $. Prices vary by date', nota: 'Parking about 25-26 $ (not confirmed by an official source). There is also the fifth park, Epic Universe.', fonti: ['universal', 'osm'] },
        { nome: 'Walt Disney World', biglietto: '1 day from about 119 $ to 209 $ on peak days; parking 35 $', nota: 'Four parks; you need a reservation for the date.', fonti: ['disney'] },
      ],
      mangiare: [{ nome: 'Mango\'s Tropical Café Orlando', cosa: 'Dinner with a show, set menu at 39 $ plus tax when I was there', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] }],
      dormire: 'Rental villa in Kissimmee.',
    },
    {
      numero: 7,
      titolo: 'Kennedy Space Center and back to Miami',
      paginaSito: '/destinazioni/florida/cape-canaveral',
      racconto:
        'Check-out at dawn and an hour\'s drive to Cape Canaveral. The Space Center needs at least half a day: the Rocket Garden, the Saturn V with the control room, the Space Shuttle Atlantis, the astronaut encounter. We did not see any launches, but it was wonderful all the same, and in the Atlantis building we did the simulator, the Shuttle Launch Experience. Then more than three hours on the Turnpike to Miami Beach.',
      tratte: [
        { da: 'Orlando', a: 'Kennedy Space Center', km: 75, minuti: 68 },
        { da: 'Kennedy Space Center', a: 'Miami Beach (Turnpike)', km: 347, minuti: 257, nelMioViaggio: 'about 3 hours and a quarter' },
      ],
      luoghi: [
        { nome: 'Kennedy Space Center Visitor Complex', indirizzo: 'Space Commerce Way, Merritt Island FL 32953', orari: '09:00-17:00', biglietto: 'Adults 77 $, children 3-11 67 $; parking extra', telefono: '+1 855 433 4210', web: 'kennedyspacecenter.com', gps: [28.52428, -80.68186], nota: 'In November 2026 the website said online tickets were temporarily unavailable: you buy them at the gate. Check whether there is a launch that day.', fonti: ['ksc', 'osm'] },
        { nome: 'Cocoa Beach', gps: [28.31841, -80.6095], nota: 'Lunch half an hour from the Space Center.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Keke\'s Breakfast Cafe', cosa: 'Breakfast before setting off', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] }],
      dormire: 'Generator Miami.',
      nota: 'The Turnpike is fully electronic, with no cash toll booths: with a rental car the toll is billed by licence plate through Sixt. The express lanes are only for drivers with a SunPass transponder.',
    },
    {
      numero: 8,
      titolo: 'Miami Beach',
      paginaSito: '/destinazioni/florida/miami',
      racconto:
        'Car returned on time, the morning at the beach in South Beach. I recommend the Art Deco Welcome Center walking tour, an hour and a half among the historic hotels. In the afternoon the Thriller speedboat with the GoCity Pass, in the evening Downtown.',
      tratte: [],
      senzaStrada: 'No car: on foot, by bike or by Uber (about 15 $ between Mid Beach and South Beach).',
      luoghi: [
        { nome: 'Thriller Miami Speedboat', indirizzo: 'Bayside Marketplace, 401 Biscayne Blvd, Miami', orari: 'First ride at 10:00, last between 17:00 and 19:45 depending on the season', biglietto: 'Up to 52 $ without a pass; included in the GoCity Pass', nota: 'Show up 45 minutes early, waiver required. Cancelled in thunderstorms.', fonti: ['thriller'] },
      ],
      mangiare: [
        { nome: 'Fratelli la Bufala', cosa: 'Pizza', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Santorini by Georgios', cosa: 'Greek food', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Fat Ronnie\'s', cosa: 'Burgers', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
      ],
      dormire: 'Generator Miami.',
      nota: 'Parking in Mid Beach: on the street 3 $ an hour, in garages about 2 $ an hour (prices from my trip).',
    },
    {
      numero: 9,
      titolo: 'Wynwood, Little Havana, Vizcaya',
      racconto:
        'Miami away from the beach: breakfast in Wynwood and murals, Calle 8 with Domino Park, the Vizcaya villa in Coconut Grove. The afternoon back at the beach, in the evening the salsa night with the GoCity Pass.',
      tratte: [],
      senzaStrada: 'By Uber: Wynwood is a quarter of an hour from Miami Beach, Little Havana and Coconut Grove 20-25 minutes.',
      luoghi: [
        { nome: 'Wynwood Walls', indirizzo: '2520 NW 2nd Ave, Miami', gps: [25.80114, -80.19966], fonti: ['osm'] },
        { nome: 'Domino Park (Máximo Gómez Park)', indirizzo: 'SW 8th St and SW 15th Ave, Little Havana', gps: [25.76549, -80.21937], fonti: ['osm'] },
        { nome: 'Vizcaya Museum & Gardens', indirizzo: '3251 S Miami Ave, Miami FL 33129', orari: '09:30-16:30, closed on Tuesdays', biglietto: 'Adults 25 $ during restoration (32 $ full price); children 6-12 10 $', telefono: '+1 305 250 9133', web: 'vizcaya.org', gps: [25.7447, -80.21158], fonti: ['vizcaya', 'osm'] },
      ],
      mangiare: [
        { nome: 'Zak the Baker', cosa: 'Breakfast in Wynwood', stato: 'usato', avviso: 'Contacts not verified.', fonti: [] },
        { nome: 'Salsa Mia (Salsa Night)', cosa: 'Salsa lesson and party, reservation required', telefono: '+1 305 458 4558', stato: 'usato', avviso: 'Number from my trip documents, not rechecked. Dress code «tropical glam».', fonti: [] },
      ],
      dormire: 'Generator Miami.',
    },
    {
      numero: 10,
      titolo: 'Heading home',
      racconto: 'Check-out and goodbyes.',
      tratte: [{ da: 'Miami Beach', a: 'MIA Airport', km: 24, minuti: 30 }],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['MIA', 'Key West', 'Marathon', 'Everglades', 'Shark Valley', 'Naples', 'Clearwater', 'Orlando', 'Kennedy'],
    ritorno: ['Kennedy', 'Miami Beach'],
    legenda: 'Solid line: outbound from the Keys to Cape Canaveral. Dashed line: return to Miami on the Turnpike.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). On the Overseas Highway and around Miami and Orlando add 20-30%.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and car',
      righe: [
        { voce: 'ESTA', valore: 'Required for Italian citizens. 40.62 $ from 16 October 2026, valid for 2 years or until the passport expires. Only on esta.cbp.dhs.gov.', fonti: ['esta'] },
        { voce: 'Driving licence', valore: 'An Italian licence is fine for driving as a tourist; bring your passport to the pickup too.' },
        { voce: 'Rental', valore: 'Sixt at the MIA Rental Car Center, open 24 hours. You need a credit card in the driver\'s name.', fonti: ['sixt'] },
        { voce: 'Tolls', valore: 'The Turnpike and many Miami roads are cashless: the toll is billed by licence plate (Toll-By-Plate) or through the rental company\'s toll program. Sixt adds a fee for each day of use, capped per rental. Express lanes accept SunPass only.', fonti: ['pedaggi', 'sixt-pedaggi'] },
        { voce: 'Insurance', valore: 'Essential: American healthcare is extremely expensive.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'US dollar. At the end of October 2026, 1 € ≈ 1.12 $.', fonti: ['bce'] },
        { voce: 'Real costs', valore: 'Fast food 20 $, simple restaurant 35 $, proper restaurant from 50 $, plus 7% tax and an 18-20% tip. Check whether the tip is already on the bill.' },
        { voce: 'National parks', valore: 'Since 2026 non-residents pay 100 $ more per person at the Everglades; the America the Beautiful annual pass for foreigners costs 250 $.', fonti: ['nps-ever', 'nps-yose'] },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Data', valore: 'eSIM or US SIM activated before you leave; wifi in hotels and parks.' },
        { voce: 'Power', valore: '120 V, type A and B sockets: Italian plugs need an adapter.', fonti: ['prese'] },
        { voce: 'Time zone', valore: 'Six hours behind Italian time.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Weather and safety',
      righe: [
        { voce: 'Hurricanes', valore: 'Season from June to November. Follow local alerts and keep the Keys leg flexible.', fonti: ['vs'] },
        { voce: 'Mosquitoes and sun', valore: 'Repellent and sunscreen at all times; in summer it rains almost every afternoon.' },
        { voce: 'Cities', valore: 'Viaggiare Sicuri reports rising crime in some urban areas in the evening: take an Uber back at night.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [{ voce: 'Emergencies (police, ambulance, fire)', valore: '911', fonti: ['vs'] }],
    ambasciata: [
      { nome: 'Consulate General of Italy in Miami', cosa: 'Covers Florida', indirizzo: '4000 Ponce de León Blvd, Suite 590, Coral Gables FL 33146', telefono: '+1 305 374 6322 · miami.urp@esteri.it', web: 'consmiami.esteri.it', stato: 'ufficiale', fonti: ['cg-miami'] },
      { nome: 'Miami Consulate, emergency number', cosa: 'Serious emergencies of Italian citizens only: Mon-Fri 18:00-22:00, Saturday, Sunday and public holidays 08:00-22:00', telefono: '+1 305 753 0532', stato: 'ufficiale', fonti: ['cg-miami'] },
      { nome: 'Embassy of Italy in Washington', cosa: 'Switchboard and emergency mobile', indirizzo: '3000 Whitehaven St NW, Washington DC 20008', telefono: '+1 202 612 4400 · emergencies +1 202 257 3753', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Mount Sinai Medical Center', cosa: 'Miami Beach, 24-hour emergency room', indirizzo: '4302 Alton Rd, Miami Beach', telefono: '+1 305 674 2121', stato: 'ufficiale', fonti: ['sinai-miami'] },
      { nome: 'Lower Keys Medical Center', cosa: 'Key West', indirizzo: '5900 College Rd, Key West FL 33040', telefono: '+1 305 294 5531', stato: 'ufficiale', fonti: ['lkmc'] },
      { nome: 'Fishermen\'s Community Hospital', cosa: 'Marathon', indirizzo: '3301 Overseas Hwy, Marathon FL 33050', telefono: '+1 305 743 5533', stato: 'ufficiale', fonti: ['fishermen'] },
      { nome: 'NCH Baker Hospital Downtown', cosa: 'Naples', indirizzo: '350 7th St N, Naples FL 34102', telefono: '+1 239 624 5000', stato: 'ufficiale', avviso: 'Another source gives +1 239 436 5000.', fonti: ['nch'] },
      { nome: 'AdventHealth Orlando', cosa: 'Orlando', indirizzo: '601 E Rollins St, Orlando FL 32803', telefono: '+1 407 303 5600', stato: 'ufficiale', fonti: ['advent'] },
      { nome: 'Health First Cape Canaveral Hospital', cosa: 'Cocoa Beach, 24-hour emergency room', indirizzo: '701 W Cocoa Beach Causeway, Cocoa Beach', telefono: '+1 321 799 7111', stato: 'ufficiale', fonti: ['hf'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parks and agencies',
      voci: [
        { nome: 'Everglades National Park', cosa: 'Fees, conditions, alerts', web: 'nps.gov/ever', stato: 'ufficiale', fonti: ['nps-ever'] },
        { nome: 'Florida State Parks', cosa: 'Bahia Honda, Fort Zachary Taylor', web: 'floridastateparks.org', stato: 'ufficiale', fonti: ['bahia', 'ftz'] },
        { nome: 'GoCity Miami', cosa: 'Pass with airboat, speedboat and Salsa Night: book each activity in advance', web: 'gocity.com', stato: 'usato', fonti: ['gator', 'thriller'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Miami' },
      { voce: 'ESTA', costo: '40.62 $' },
      { voce: 'Shared trip kitty (activities and car)', costo: '270 €', nota: 'per person' },
      { voce: 'Sixt rental and fuel' },
      { voce: 'Tolls and Sixt fee' },
      { voce: 'Fort Zachary Taylor', costo: '6 $ + 0.50 $', nota: 'per car + per person' },
      { voce: 'Hemingway Home', costo: '19 $' },
      { voce: 'Bahia Honda', costo: '8 $ + 0.50 $', nota: 'per car + per person' },
      { voce: 'Everglades, entry + foreigner surcharge', costo: '35 $ + 100 $', nota: 'car + per person' },
      { voce: 'Shark Valley tram', costo: '36 $' },
      { voce: 'Universal theme park, 1 day', costo: 'from 119 $ + tax' },
      { voce: 'Kennedy Space Center', costo: '77 $' },
      { voce: 'Vizcaya', costo: '25 $' },
      { voce: 'Personal spending for the rest of the trip', costo: '900-1,000 $', nota: 'per person, on my trip' },
    ],
    nota: 'The figures are the official rates of November 2026 or the ones I noted on the trip. The empty lines are yours to fill in.',
    cambio: 'Reference exchange rate: 1 € ≈ 1.12 $ (ECB, 30 Oct 2026).',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport and ESTA receipt', 'Italian driving licence', 'Driver\'s credit card', 'Health insurance policy', 'Sixt voucher and GoCity Pass', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Backpack or duffel bag, no wheeled suitcase', 'Swimsuit and towel', 'Sweatshirt for the air conditioning', 'Light rain jacket', 'Long trousers for the Everglades', 'Something smart for places with a dress code'] },
    { gruppo: 'Beach and sun', voci: ['Mosquito repellent', 'High-SPF sunscreen', 'Snorkelling mask', 'Sunglasses and hat'] },
    { gruppo: 'Tech', voci: ['Adapter for type A/B sockets', 'Phone mount for the car', 'USB cable for the car', 'Offline maps of the Keys'] },
  ],
  lingua: {
    nome: 'American English, for practical situations',
    pronuncia: 'Phrases in English; in Miami Spanish is very widespread and works almost everywhere.',
  },
  frasario: [
    {
      gruppo: 'In the car',
      frasi: [
        { it: 'Filling up the tank', loc: 'Fill it up, please', nota: 'almost everywhere you pay first at the pump' },
        { it: 'Looking for parking', loc: 'Where can I park?' },
        { it: 'Asking about tolls', loc: 'Are tolls included?' },
        { it: 'A flat tyre', loc: 'I have a flat tire' },
        { it: 'Returning the rental car', loc: 'I\'m returning the car' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'Is service included?', loc: 'Is the tip included?' },
        { it: 'Splitting the bill', loc: 'Separate checks, please' },
        { it: 'Takeaway', loc: 'To go' },
        { it: 'Asking for the bill', loc: 'The check, please' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Calling for help', loc: 'Help!' },
        { it: 'Asking for an ambulance', loc: 'Call an ambulance, please' },
        { it: 'Reporting an accident', loc: 'I\'ve had an accident' },
        { it: 'Insect sting', loc: 'I\'ve been stung' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'one' },
    { it: '2', loc: 'two' },
    { it: '5', loc: 'five' },
    { it: '10', loc: 'ten' },
    { it: '20', loc: 'twenty' },
    { it: '50', loc: 'fifty' },
    { it: '100', loc: 'one hundred' },
  ],
  pagineSito: [
    { titolo: 'The trip: Florida in 10 days', path: '/viaggi/florida-road-trip' },
    { titolo: 'Florida, the overview', path: '/destinazioni/florida' },
    { titolo: 'Airboat in the Everglades', path: '/esperienze/florida/everglades-airboat' },
    { titolo: 'Kennedy Space Center', path: '/esperienze/florida/kennedy-space-center' },
    { titolo: 'Hemingway\'s house', path: '/esperienze/florida/hemingway-home' },
    { titolo: 'Before Florida: New York in 6 days', path: '/viaggi/new-york-itinerario' },
  ],
  consultate: 'Consulted on 2 November 2026. Prices and opening hours change: before paying, always check the official source.',
  nonVerificato: [
    'Addresses and phone numbers of restaurants and bars (Doce Provisions, CVI.CHE 105, Garcia\'s, Robbie\'s, Blue Heaven, Burdine\'s, Sunset Grille, La Nina, Alberto\'s, Gringos Locos, Mango\'s, Keke\'s, Fratelli la Bufala, Santorini, Fat Ronnie\'s, Zak the Baker)',
    'Address and phone number of Generator Miami',
    'Prices of Turtle Hospital, Butterfly Conservatory, Mel Fisher, Dalí Museum, Ringling and Edison & Ford',
    'Amount of the Sixt toll fee in Florida and phone number of Sixt MIA',
    'Official airboat price without a pass and bike rental at Shark Valley',
    'Universal parking (25 or 26 $)',
    'Names of the hotels in Key West and Marathon and of the villa in Orlando: not noted in my documents and I do not remember them',
  ],
  fonti: [
    { id: 'esta', titolo: 'CBP, ESTA', url: 'https://esta.cbp.dhs.gov/' },
    { id: 'vs', titolo: 'Viaggiare Sicuri, United States page', url: 'https://www.viaggiaresicuri.it/find-country/country/USA' },
    { id: 'cg-miami', titolo: 'Consulate General of Italy in Miami, emergency numbers', url: 'https://consmiami.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'bce', titolo: 'ECB, EUR/USD reference rates', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html' },
    { id: 'prese', titolo: 'Remitly, electrical outlets', url: 'https://www.remitly.com/blog/technology/electrical-outlets-in-italy/' },
    { id: 'nps-ever', titolo: 'NPS, Everglades, fees', url: 'https://www.nps.gov/ever/planyourvisit/fees.htm' },
    { id: 'nps-yose', titolo: 'NPS, Yosemite, fees (America the Beautiful pass)', url: 'https://www.nps.gov/yose/planyourvisit/fees.htm' },
    { id: 'tram', titolo: 'Shark Valley Tram Tours', url: 'https://www.sharkvalleytramtours.com/?p=11400' },
    { id: 'gator', titolo: 'GoCity, Everglades Alligator Farm', url: 'https://gocity.com/en/miami/attractions/everglades-alligator-farm-and-airboat-ride' },
    { id: 'bahia', titolo: 'Florida State Parks, Bahia Honda', url: 'https://www.floridastateparks.org/parks-and-trails/bahia-honda-state-park/hours-fees' },
    { id: 'ftz', titolo: 'Florida State Parks, Fort Zachary Taylor', url: 'https://www.floridastateparks.org/parks-and-trails/fort-zachary-taylor-historic-state-park/hours-fees' },
    { id: 'ksc', titolo: 'Kennedy Space Center, tickets', url: 'https://www.kennedyspacecenter.com/info/tickets' },
    { id: 'hemingway', titolo: 'Hemingway Home, rates', url: 'https://www.hemingwayhome.com/rates-info' },
    { id: 'butterfly', titolo: 'Key West Butterfly & Nature Conservatory', url: 'https://www.keywestbutterfly.com/' },
    { id: 'melfisher', titolo: 'Mel Fisher Maritime Museum', url: 'https://www.melfisher.org/' },
    { id: 'turtle', titolo: 'The Turtle Hospital', url: 'https://www.turtlehospital.org/' },
    { id: 'vizcaya', titolo: 'Vizcaya, hours and admission', url: 'https://vizcaya.org/visit/hours-and-admission/' },
    { id: 'dali', titolo: 'The Dalí Museum', url: 'https://thedali.org/' },
    { id: 'ringling', titolo: 'The Ringling, visit', url: 'https://www.ringling.org/visit/' },
    { id: 'universal', titolo: 'Theme Park Shark, Universal 2026 prices', url: 'https://themeparkshark.com/2026/03/30/universal-orlando-ticket-prices-2026/' },
    { id: 'disney', titolo: 'ClickOrlando, Disney World prices', url: 'https://www.clickorlando.com/news/local/2025/10/08/disney-world-breaks-200-barrier-for-1-day-peak-ticket' },
    { id: 'thriller', titolo: 'GoCity, Thriller Miami Speedboat', url: 'https://gocity.com/en/miami/attractions/thriller-miami-speedboat-adventures' },
    { id: 'sixt', titolo: 'Sixt, Miami International Airport', url: 'https://www.sixt.com/car-rental/usa/miami-fl/miami-int-airport/' },
    { id: 'sixt-pedaggi', titolo: 'Sixt, toll help center', url: 'https://www.sixt.com/help-center/articles/tolls/' },
    { id: 'pedaggi', titolo: 'TollGuru, Florida toll roads', url: 'https://beta.tollguru.mapup.ai/florida-toll-roads-bridges-express-lanes-expressways-sunpass' },
    { id: 'sinai-miami', titolo: 'Mount Sinai Medical Center', url: 'https://www.msmc.com/location/mount-sinai-medical-center-main-campus-4302/' },
    { id: 'lkmc', titolo: 'Lower Keys Medical Center', url: 'https://lkmc.com/emergency-department' },
    { id: 'fishermen', titolo: 'Baptist Health, Fishermen\'s Community Hospital', url: 'https://baptisthealth.net/doctors/fishermen\'s-community-hospital/1999628' },
    { id: 'nch', titolo: 'NCH Baker Hospital', url: 'https://locations.nchmd.org/fl/naples/nch-ir-imaging-baker-hospital' },
    { id: 'advent', titolo: 'AdventHealth Orlando, phone directory', url: 'https://www.adventhealth.com/locations/hospitals/orlando/phone-directory' },
    { id: 'hf', titolo: 'Health First, hospitals (PDF)', url: 'https://www.hf.org/sites/default/files/2022-09/3_HF%20Hospitals%20r10142021_JC.pdf' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
  ],
}
