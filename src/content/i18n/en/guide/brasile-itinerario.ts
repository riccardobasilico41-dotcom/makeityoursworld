import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/brasile-itinerario.ts.
 *
 * PDF guide «Brazil in 22 days». The story comes from
 * src/content/viaggi/68-brasile-itinerario.md and from the pages
 * src/content/destinazioni/brasile.ts. The trip on the website is written as
 * a guide, without personal memories: here the text is impersonal.
 *
 * Entry, safety, health, embassy, consulates, hospitals and exchange rate
 * checked on the web on 2 Dec 2026 (Viaggiare Sicuri, Foreign Office, ECB).
 * Prices for Christ the Redeemer, Pão de Açúcar and Iguazú come from the
 * Brazilian press and 2026 Brazilian guides (the official websites do not
 * publish readable price tables).
 *
 * Road: OSRM on OpenStreetMap data, free-flowing traffic. Flights: straight-line
 * distance, duration with stopover from the trip. Coordinates: OpenStreetMap,
 * taken from the website's pages.
 */

export const guidaBrasileItinerario: Guida = {
  slug: 'brasile-itinerario',
  tripSlug: 'brasile-itinerario',
  paese: 'Brazil',
  titolo: 'Brazil',
  sottotitolo:
    'Twenty-two days from Rio to the Lençóis Maranhenses, by way of Paraty, Ilha Grande, Iguazú, Salvador and the Chapada Diamantina. Flights, boats, admissions and the rules for getting around safely.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Brazil is as big as Europe and in three weeks you have to choose. This itinerary lines up six different landscapes with four domestic flights: Rio between granite and ocean, the Costa Verde of Paraty and Ilha Grande, the Iguazú falls from two countries, Salvador and Afro-Brazilian culture, the canyons and caves of the Chapada Diamantina, the lagoons among the dunes of the Lençóis Maranhenses, full only from June to September. At the end, two extensions: the Pantanal and the Amazon.',
    'The day-by-day itinerary is on the website. Here you will find the legs with kilometres and times, the 2026 tickets for Christ the Redeemer, Pão de Açúcar and Iguazú, the coordinates of the places, the entry rules, yellow fever area by area, the safety rules for Rio and Salvador, consulates and hospitals, and a Portuguese phrasebook with pronunciation.',
    'The practical information was rechecked on 2 Dec 2026 against the sources at the end. Park and boat prices in Brazil change every year: before paying, check the official source.',
  ],
  cosaInPiu: [
    'A page for each stop with road kilometres and times, flights with stopovers, boats, GPS coordinates and a QR code to the website page',
    '2026 entry rules for Italian citizens: no visa, 90 days in 180, passport valid for 6 months and a return ticket',
    'Yellow fever: where the Brazilian authorities recommend it along this route (Foz do Iguaçu, Maranhão, Pantanal, Amazon)',
    'Safety according to Viaggiare Sicuri and the Foreign Office: phones, fake ride-hailing drivers, favelas, beaches in the evening',
    'The responsible Italian embassy and consulates stop by stop, hospitals in Rio and Salvador, the 190-192-193 numbers',
    'Budget at the ECB exchange rate of 2 Dec 2026 (€1 = R$6.07), packing list, Portuguese phrasebook',
  ],
  tappe: [
    { nome: 'Rio de Janeiro', gps: [-22.97, -43.185], giorno: 'Days 1-4', etichetta: 'destra' },
    { nome: 'Paraty', gps: [-23.21907, -44.71335], giorno: 'Days 5-6', etichetta: 'sinistra' },
    { nome: 'Ilha Grande', gps: [-23.14026, -44.16841], giorno: 'Days 7-8', etichetta: 'sotto' },
    { nome: 'Foz do Iguaçu', gps: [-25.5469, -54.5882], giorno: 'Days 9-11', etichetta: 'sinistra' },
    { nome: 'Salvador', gps: [-12.97139, -38.50793], giorno: 'Days 12-14 · Day 18', etichetta: 'destra' },
    { nome: 'Lençóis (Chapada)', gps: [-12.5615, -41.3895], giorno: 'Days 15-17', etichetta: 'sinistra' },
    { nome: 'São Luís', gps: [-2.5309, -44.3057], giorno: 'Day 18 · Day 22', etichetta: 'sinistra' },
    { nome: 'Barreirinhas', gps: [-2.7541, -42.826], giorno: 'Days 19-21', etichetta: 'sotto' },
    { nome: 'Atins', gps: [-2.5717, -42.7428], giorno: 'Day 21', etichetta: 'destra' },
    { nome: 'Porto Jofre (Pantanal)', gps: [-17.3644, -56.7735], giorno: 'Extension A', etichetta: 'sinistra' },
    { nome: 'Manaus', gps: [-3.1303, -60.0234], giorno: 'Extension B', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Rio: arrival, Christ the Redeemer and Santa Teresa',
      paginaSito: '/destinazioni/brasile/rio-de-janeiro',
      racconto:
        'From Galeão to the South Zone, with a base in Ipanema, Leblon or Copacabana near the metro. On the first afternoon, beach and seafront, the first coconut, the practical things (SIM, ride-hailing apps, reais withdrawn in a shopping centre) and sunset from Pedra do Arpoador. On the second day Christ the Redeemer with the first ride of the morning, before the clouds and the crowds, then Santa Teresa with the bondinho and the walk down the Escadaria Selarón towards Lapa, in daylight. If Corcovado is under cloud, swap it with Pão de Açúcar.',
      tratte: [
        { da: 'Galeão Airport (GIG)', a: 'Ipanema', km: 25, minuti: 23, mezzo: 'taxi or app, 40-60 minutes with traffic' },
        { da: 'Ipanema', a: 'Christ the Redeemer (Paineiras)', km: 12, minuti: 25 },
      ],
      luoghi: [
        { nome: 'Galeão International Airport (GIG)', gps: [-22.81, -43.2506], nota: 'Taxis only from the official desks in arrivals, or an app from the designated pick-up point. Viaggiare Sicuri and the Foreign Office report fake ride-hailing drivers precisely at airports: check the number plate and name before getting in.', fonti: ['vs', 'fcdo-sicurezza', 'osm'] },
        { nome: 'Christ the Redeemer (Cristo Redentor)', biglietto: 'Official van from Paineiras about R$87; Corcovado train from Cosme Velho R$134 (R$107 for children aged 7-11)', web: 'tremdocorcovado.rio', gps: [-22.95194, -43.21056], nota: 'Tickets online with a time slot. Little shade at the top. The Foreign Office reports armed robberies on the footpath up Corcovado: go up by van or train.', fonti: ['trem-corcovado', 'viajenaviagem-cristo', 'fcdo-sicurezza', 'osm'] },
        { nome: 'Pedra do Arpoador', gps: [-22.99056, -43.19167], nota: 'Get there half an hour before sunset to find a spot on the rock.', fonti: ['osm'] },
        { nome: 'Santa Teresa and Escadaria Selarón', gps: [-22.91541, -43.17941], nota: 'In daylight; after sunset, go back by app. The Foreign Office lists Santa Teresa and Lapa among the areas with the most thefts from tourists.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Four nights in Ipanema, Leblon or Copacabana. Rough price range from the trip: hostels and rooms R$200-350, mid-range hotels near the sea R$450-800, on the seafront over R$1,200.',
      nota: 'On the sand and on the seafront your phone stays in your pocket, never left on the towel. The Foreign Office advises against city beaches after dark.',
      costiNoti: ['Official taxi Galeão-South Zone about R$122-126 by day, R$145-150 evenings and holidays (from the trip)', 'Christ the Redeemer by van about R$87 (about €14)'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Rio: Pão de Açúcar, beaches, the centre and Lapa',
      paginaSito: '/destinazioni/brasile/rio-de-janeiro',
      racconto:
        'In the morning Copacabana and Ipanema, with the lifeguard «postos» dividing up the beach. In the late afternoon the Pão de Açúcar cable car from Praia Vermelha, in two stages, for sunset over the bay. On the fourth day the centre, in daylight and on a weekday: Confeitaria Colombo, Theatro Municipal, the cone-shaped cathedral, the Real Gabinete Português de Leitura, praça Mauá with the Museu do Amanhã and the Boulevard Olímpico. In the evening samba in Lapa, there and back by app.',
      tratte: [
        { da: 'Ipanema', a: 'Pão de Açúcar (Praia Vermelha)', km: 9, minuti: 18 },
        { da: 'Ipanema', a: 'Centro (praça Mauá)', km: 15, minuti: 30, mezzo: 'metro, 20-30 minutes' },
      ],
      luoghi: [
        { nome: 'Bondinho Pão de Açúcar', indirizzo: 'Av. Pasteur 520, Praia Vermelha, Urca', biglietto: 'Full price R$205; R$160 for Brazilians only; ages 3-12 and over 60: R$102 (October 2026)', web: 'bondinho.com.br', gps: [-22.9494, -43.1567], nota: 'Go up at least an hour before sunset: the queue for the second stage gets longer. Path up Morro da Urca 30-40 minutes, in daylight only.', fonti: ['bondinho', 'osm'] },
        { nome: 'Museu do Amanhã and praça Mauá', web: 'museudoamanha.org.br', gps: [-22.89413, -43.1794], fonti: ['osm'] },
        { nome: 'Real Gabinete Português de Leitura', indirizzo: 'Rua Luís de Camões 30, Centro', web: 'realgabinete.com.br', gps: [-22.90544, -43.18219], fonti: ['osm'] },
        { nome: 'Lapa, the Arcos', gps: [-22.91259, -43.17985], nota: 'On Fridays and Saturdays the streets are packed. Bag-snatching in the crowds, especially late in the evening: in your pockets, only your phone and cash for the night.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Ipanema, Leblon or Copacabana.',
      nota: 'Many attractions in the centre close on Sundays and the district empties. Viaggiare Sicuri advises against any visit to the favelas, even «pacified» ones and with a guide; navigation apps do not flag them, so do not rely on GPS alone.',
      costiNoti: ['Pão de Açúcar R$205 (about €34)'],
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Paraty and its bay',
      paginaSito: '/destinazioni/brasile/costa-verde',
      racconto:
        'Morning bus from the Novo Rio rodoviária along the Costa Verde, sitting on the left to see the bays and islands. Paraty is the 18th-century colonial town of the gold port, a UNESCO World Heritage Site together with Ilha Grande since 2019: a car-free centre, white houses, big cobblestones that sometimes flood at high tide. The next day the bay by escuna, 4-5 hours with swimming stops, and in the afternoon the waterfalls on the Cunha road, such as the Cachoeira do Tobogã, and the cachaça alambiques.',
      tratte: [
        { da: 'Rio (Ipanema)', a: 'Paraty', km: 263, minuti: 252, mezzo: 'bus from the Novo Rio rodoviária, about 4.5 hours' },
        { da: 'Paraty', a: 'Cunha waterfalls and alambiques', km: 8, minuti: 15 },
        { da: 'Paraty', a: 'Trindade (optional)', km: 25, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Paraty historic centre', gps: [-23.21907, -44.71335], nota: 'You need thick-soled shoes on the cobblestones.', fonti: ['osm'] },
        { nome: 'Escuna pier', gps: [-23.21986, -44.71203], biglietto: 'Escuna about R$100-150 per person, lunch extra', nota: 'Compare a few agencies; private lanchas split well between 4-6 people.', fonti: ['osm'] },
        { nome: 'Cachoeira do Tobogã and alambiques', gps: [-23.21255, -44.79232], nota: 'The rock is smooth and wet: watch where the locals go down first.', fonti: ['osm'] },
        { nome: 'Trindade', gps: [-23.35073, -44.72569], nota: 'Wild beaches and the natural pool of Cachadaço, if you have an extra day.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in a pousada in or near the historic centre, roughly R$300-700 (hostels from R$120 per bed).',
      nota: 'Buy bus tickets a few days ahead at weekends.',
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Ilha Grande: Abraão and Lopes Mendes',
      paginaSito: '/destinazioni/brasile/costa-verde',
      racconto:
        'Van and boat from Paraty, about three hours, booked through your pousada or an agency. The island has no cars: forest trails and boats. On the first afternoon the aqueduct and the Cachoeira da Feiticeira. The next day Lopes Mendes, three kilometres of white sand: first morning boat to Pouso and a 20-minute walk, or three hours on the trail. Alternatively, the boat trip to Lagoa Azul and Lagoa Verde for snorkelling.',
      tratte: [
        { da: 'Paraty', a: 'Conceição de Jacareí (boarding point)', km: 96, minuti: 100, mezzo: 'van' },
        { da: 'Conceição de Jacareí', a: 'Vila do Abraão', km: 18, minuti: 50, mezzo: 'boat' },
      ],
      luoghi: [
        { nome: 'Vila do Abraão', gps: [-23.14026, -44.16841], nota: 'Few cash machines and not always working: arrive with cash for a few days.', fonti: ['osm'] },
        { nome: 'Cachoeira da Feiticeira', gps: [-23.12819, -44.18886], nota: 'About an hour on foot from Abraão, easy trail.', fonti: ['osm'] },
        { nome: 'Lopes Mendes', gps: [-23.16866, -44.13235], nota: 'No facilities: bring water and food. Open sea with waves and currents. On the way out, ask the time of the last boat from Pouso.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in Vila do Abraão, pousadas roughly R$250-600. Luggage is carried by hand from the pier: travel light.',
      nota: 'Repellent in the evening. The transfer to Rio airport must be booked in Abraão the day before.',
    },
    {
      numero: 9,
      fino: 11,
      titolo: 'Iguazú from both sides',
      paginaSito: '/destinazioni/brasile/foz-do-iguacu',
      racconto:
        'A transfer day: boat and van to Rio airport, then the flight to Foz do Iguaçu, almost always with a stopover in São Paulo. On the tenth day the Brazilian side, the overall view: a kilometre and a half of trail along the canyon to the walkway beneath the Garganta do Diabo, where you get soaked. Opposite the entrance, the Parque das Aves. On the eleventh day the Argentine side, all day on the walkways of the Superior and Inferior circuits and above the Garganta del Diablo, reached by a little train through the forest.',
      tratte: [
        { da: 'Vila do Abraão', a: 'Galeão Airport', km: 129, minuti: 210, mezzo: 'boat and van, 3-4 hours' },
        { da: 'Rio (GIG)', a: 'Foz do Iguaçu (IGU)', km: 1181, minuti: 300, mezzo: 'flight with stopover, straight line' },
        { da: 'IGU Airport', a: 'Central Foz do Iguaçu', km: 14, minuti: 15 },
        { da: 'Foz do Iguaçu', a: 'Falls, Brazilian side', km: 25, minuti: 26 },
        { da: 'Foz do Iguaçu', a: 'Parque Nacional Iguazú (Argentina)', km: 24, minuti: 25, mezzo: 'plus the border' },
      ],
      luoghi: [
        { nome: 'Parque Nacional do Iguaçu (Brazilian side)', biglietto: 'R$134 for foreigners, R$121 for Brazilians and Mercosur citizens (from 19 Dec 2025, adjusted every year); online only, with day and time', web: 'cataratasdoiguacu.com.br', gps: [-25.69005, -54.43823], nota: 'Arrive at opening time. Inside, you get around on the park buses. Rain poncho or swimsuit for the Garganta.', fonti: ['iguacu-br', 'osm'] },
        { nome: 'Parque das Aves', biglietto: 'R$120, the same for Brazilians and foreigners, fare valid until 30 Jun 2027', orari: 'Every day 8:30-16:30', web: 'parquedasaves.com.br', gps: [-25.61509, -54.48413], fonti: ['parque-aves', 'osm'] },
        { nome: 'Parque Nacional Iguazú (Argentine side)', biglietto: '60,000 Argentine pesos for non-resident foreigners from 1 Jun 2026, reduced on the second consecutive day', web: 'iguazuargentina.com', gps: [-25.68382, -54.44878], nota: 'Passport for the border, exit and entry stamps. The Garganta walkway fills up by mid-morning.', fonti: ['iguazu-ar', 'osm'] },
        { nome: 'Macuco Safari', biglietto: 'Roughly R$450-550', gps: [-25.65139, -54.43794], nota: 'Inflatable boat under the falls, separate from the park entry. Dry bag for your phone.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Three nights in Foz do Iguaçu, in the centre or on the road to the parks, mid-range R$300-600. The only hotel inside the Brazilian park is top end.',
      nota: 'In rough seas the boats from Ilha Grande leave late or are cancelled: take a flight from early afternoon onwards. The Brazilian authorities recommend yellow fever vaccination for western Paraná, where Foz do Iguaçu is.',
      costiNoti: ['Brazilian park R$134 (about €22)', 'Argentine park 60,000 ARS (about $40)'],
    },
    {
      numero: 12,
      fino: 14,
      titolo: 'Salvador de Bahia',
      paginaSito: '/destinazioni/brasile/salvador-de-bahia',
      racconto:
        'A flight with a stopover takes up almost the whole day; the first sunset at Farol da Barra. On the thirteenth day the Pelourinho in the morning, from Terreiro de Jesus to Largo do Pelourinho, then the Elevador Lacerda down to the Mercado Modelo in the lower city. On Tuesday evenings there is a party in the Pelourinho, with the drums of Olodum. On the fourteenth the Igreja do Senhor do Bonfim with its ribbons, the Solar do Unhão and the modern art museum by the sea, in the evening Rio Vermelho and the baianas\' acarajé.',
      tratte: [
        { da: 'Foz do Iguaçu (IGU)', a: 'Salvador (SSA)', km: 2203, minuti: 300, mezzo: 'flight with stopover, 4-6 hours in all, straight line' },
        { da: 'SSA Airport', a: 'Barra', km: 31, minuti: 38, mezzo: '30-50 minutes with traffic' },
        { da: 'Pelourinho', a: 'Senhor do Bonfim', km: 8, minuti: 11 },
      ],
      luoghi: [
        { nome: 'Farol da Barra', gps: [-13.01033, -38.53293], nota: 'Half an hour before sunset to find a spot.', fonti: ['osm'] },
        { nome: 'Pelourinho and Terreiro de Jesus', gps: [-12.9729, -38.51033], nota: 'Patrolled by day; in the evening the side streets empty early: stay on the main streets and go back by app.', fonti: ['osm'] },
        { nome: 'Igreja de São Francisco', gps: [-12.97139, -38.50793], nota: 'Closed for restoration since February 2025 after part of the ceiling collapsed, reopening expected around 2029: check first.', fonti: ['osm'] },
        { nome: 'Elevador Lacerda and Mercado Modelo', biglietto: 'Elevador about R$1 per ride', gps: [-12.97417, -38.51333], fonti: ['osm'] },
        { nome: 'Igreja do Senhor do Bonfim', gps: [-12.92375, -38.50812], nota: 'Best in the morning. Watch out for people who give you fitas and then insistently ask for money.', fonti: ['osm'] },
        { nome: 'Solar do Unhão and MAM Bahia', gps: [-12.98263, -38.52027], nota: 'Usually closed on Mondays.', fonti: ['osm'] },
        { nome: 'Rio Vermelho', gps: [-13.01006, -38.48996], nota: 'Acarajé «quente» if you want it spicy.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Three nights in the Pelourinho or Santo Antônio Além do Carmo for the atmosphere (pousadas R$250-600), or in Barra or Rio Vermelho for the sea and the evenings.',
      nota: 'Viaggiare Sicuri lists Salvador among the cities that call for caution because of thefts and robberies, even by day and near the beaches. In the evening, get around by app even for short distances.',
    },
    {
      numero: 15,
      fino: 17,
      titolo: 'Chapada Diamantina',
      paginaSito: '/destinazioni/brasile/chapada-diamantina',
      racconto:
        'Six to seven hours by bus to Lençóis, the diamond-rush town, base for the national park. On the first afternoon the Ribeirão do Meio, the rock slide on the river. On the sixteenth day the classic tour with a guide and car: snorkelling inside the Gruta da Pratinha, the Lapa Doce, the Poço do Diabo and sunset on Morro do Pai Inácio. On the seventeenth the Cachoeira da Fumaça from the Vale do Capão, about 340 metres, or the Poço Azul and Poço Encantado with the light shining into the cave.',
      tratte: [
        { da: 'Salvador', a: 'Lençóis', km: 416, minuti: 390, mezzo: 'bus, 6-7 hours' },
        { da: 'Lençóis', a: 'Gruta da Pratinha', km: 46, minuti: 56 },
        { da: 'Lençóis', a: 'Morro do Pai Inácio', km: 29, minuti: 32 },
        { da: 'Lençóis', a: 'Vale do Capão (Fumaça)', km: 74, minuti: 83 },
      ],
      luoghi: [
        { nome: 'Lençóis', gps: [-12.5615, -41.3895], nota: 'Agencies in the centre: arrange the guide and car the evening before.', fonti: ['osm'] },
        { nome: 'Ribeirão do Meio', gps: [-12.5875, -41.3893], nota: 'About 45 minutes on foot. Dark, deep pools: only go in where the locals do.', fonti: ['osm'] },
        { nome: 'Lapa Doce and Pratinha', biglietto: 'Paid admissions, usually not included in the tour price', gps: [-12.3339, -41.6048], fonti: ['osm'] },
        { nome: 'Morro do Pai Inácio', gps: [-12.4594, -41.4715], nota: 'A steep 20-30 minute climb; no railings at the top. Head torch for the way down.', fonti: ['osm'] },
        { nome: 'Cachoeira da Fumaça', gps: [-12.6007, -41.4551], nota: 'Trail of about 6 km return with a steep initial climb.', fonti: ['osm'] },
        { nome: 'Poço Azul and Poço Encantado', biglietto: 'Admission to both caves', gps: [-12.7821, -41.1492], nota: 'At Poço Encantado the light comes in roughly from April to September in the middle of the day; swimming is not allowed there.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Three nights in a pousada in Lençóis, roughly R$200-500. The Vale do Capão is the quieter alternative.',
      nota: 'Poorly marked trails and caves with guided access only: a local guide is always worth it. The Azul flight Salvador-Lençóis exists, with few departures and only in some periods.',
      costiNoti: ['Day tour R$150-300 plus guide and admissions (from the trip)'],
    },
    {
      numero: 18,
      titolo: 'From Lençóis to São Luís',
      paginaSito: '/destinazioni/brasile/lencois-maranhenses',
      racconto:
        'The longest transfer day: bus back to Salvador and flight to São Luís, almost always with a stopover. São Luís is the only Brazilian state capital founded by the French, in 1612, with the azulejo-covered houses of Praia Grande. If you arrive in time, take an evening walk around the historic centre.',
      tratte: [
        { da: 'Lençóis', a: 'Salvador', km: 416, minuti: 390, mezzo: 'bus, 6-7 hours' },
        { da: 'Salvador (SSA)', a: 'São Luís (SLZ)', km: 1319, minuti: 240, mezzo: 'flight with stopover, straight line' },
        { da: 'SLZ Airport', a: 'Historic centre', km: 12, minuti: 17 },
      ],
      luoghi: [
        { nome: 'São Luís historic centre (Praia Grande)', gps: [-2.5309, -44.3057], nota: 'In the evening stay on the lively streets and go back by app.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'São Luís, historic centre or the seafront districts. Book the van to Barreirinhas for the next morning.',
      nota: 'Take the bus from Lençóis the evening before or at dawn, so the afternoon flight is not a worry.',
    },
    {
      numero: 19,
      fino: 21,
      titolo: 'Lençóis Maranhenses',
      paginaSito: '/destinazioni/brasile/lencois-maranhenses',
      racconto:
        'Four hours by van to Barreirinhas on the Rio Preguiças. In the afternoon the first trip by jardineira, the 4x4 with benches that crosses the river on a raft: the Lagoa Azul circuit, warm rainwater among white dunes up to 40 metres high. On the twentieth day Lagoa Bonita, with the steep dune you climb with a rope, at dawn or sunset. On the twenty-first by boat on the Preguiças: the capuchin monkeys at Vassouras, the Mandacaru lighthouse, Caburé between river and ocean, and Atins at the far end of the park.',
      tratte: [
        { da: 'São Luís', a: 'Barreirinhas', km: 255, minuti: 234, mezzo: 'van, about 4 hours' },
        { da: 'Barreirinhas', a: 'Lagoa Azul circuit', km: 15, minuti: 45, mezzo: 'jardineira 4x4 with driver' },
        { da: 'Barreirinhas', a: 'Atins', km: 26, minuti: 90, mezzo: 'boat on the Rio Preguiças with stops' },
      ],
      luoghi: [
        { nome: 'Lagoa Azul circuit', biglietto: 'Park with no ticket; jardineira roughly R$100-150 per person per circuit, guide included', gps: [-2.6631, -42.8621], nota: 'There is nothing in the park: bring water and a hat from Barreirinhas. Driving is only allowed for authorised drivers.', fonti: ['osm'] },
        { nome: 'Lagoa Bonita', gps: [-2.6833, -42.938], nota: 'At midday the sand burns: go early or in the afternoon.', fonti: ['osm'] },
        { nome: 'Vassouras and Rio Preguiças', gps: [-2.6503, -42.689], fonti: ['osm'] },
        { nome: 'Mandacaru lighthouse', gps: [-2.5926, -42.7074], nota: 'Lots of steps, internal staircase.', fonti: ['osm'] },
        { nome: 'Atins', gps: [-2.5717, -42.7428], nota: 'Strong wind from August: kitesurfing season.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Barreirinhas (pousadas R$250-600); for the last night Atins, but if the return flight is early, Barreirinhas is better.',
      nota: 'Lagoons full from June to September, at their peak in July-August. The Brazilian authorities recommend yellow fever vaccination for the whole of Maranhão. Cash for boats, lunches and pousadas.',
      costiNoti: ['Jardineira R$100-150 per circuit (from the trip, not rechecked)'],
    },
    {
      numero: 22,
      titolo: 'Departure from São Luís',
      racconto:
        'Transfer at dawn from Barreirinhas (from Atins, first the boat or the 4x4) and return flight with a stopover in São Paulo, Brasília or Fortaleza, where connections to Europe usually leave in the evening.',
      tratte: [
        { da: 'Barreirinhas', a: 'São Luís Airport (SLZ)', km: 255, minuti: 240, mezzo: 'van, about 4 hours' },
      ],
      luoghi: [{ nome: 'São Luís Airport (SLZ)', gps: [-2.5854, -44.2341], nota: 'Two hours before for domestic flights; leave a few hours between the domestic and the intercontinental flight, especially on separate tickets.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'No night: return flight.',
      nota: 'On domestic flights checked luggage is often paid separately.',
    },
  ],
  mappa: {
    percorso: ['Rio de Janeiro', 'Paraty', 'Ilha Grande', 'Rio de Janeiro', 'Foz', 'Salvador', 'Lençóis', 'Salvador', 'São Luís', 'Barreirinhas', 'Atins'],
    ritorno: ['Atins', 'Barreirinhas', 'São Luís'],
    legenda: 'Solid line: the trip, domestic flights included (Rio-Foz, Foz-Salvador, Salvador-São Luís). Dashed line: return to São Luís. The Pantanal and Manaus are the two extensions, without a line.',
    notaTempi:
      'Road: OSRM on OpenStreetMap, free-flowing traffic; in Rio, Salvador and on the way out of cities, traffic matters a lot. Buses, boats and flights with stopovers: times from the trip, straight-line distance for flights.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry (2026)',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' validity from the date of entry.', fonti: ['vs', 'fcdo-ingresso'] },
        { voce: 'Visa', valore: 'For Italian citizens, not needed for tourism: the Federal Police stamp your entry and you can stay up to 90 days in every 180. The authorities ask for a return air ticket.', fonti: ['vs'] },
        { voce: 'Stamp', valore: 'Check that your passport is stamped on entry: without a stamp you risk a fine on exit. Overstaying the 90 days means a fine for each day.', fonti: ['fcdo-ingresso'] },
        { voce: 'What\'s new', valore: 'The electronic visa reintroduced for citizens of the United States, Canada and Australia does not apply to Italians. The digital temporary visa from September 2026 does not change the rules for visa-exempt tourists.', fonti: ['brasilturis-vitem'] },
        { voce: 'Argentina', valore: 'For the Argentine side of Iguazú you need your passport, with exit and entry stamps at the border.' },
        { voce: 'Cash', valore: 'More than $10,000 (or the equivalent) must be declared on entry.', fonti: ['vs'] },
        { voce: 'Dove siamo nel mondo', valore: 'For Italian citizens: register the trip on dovesiamonelmondo.it or in the Viaggiare Sicuri app.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Yellow fever', valore: 'The Brazilian authorities recommend the vaccine from 9 months of age for the whole of Maranhão (Lençóis Maranhenses), Mato Grosso (Pantanal), Amazonas (Manaus), western Paraná (Foz do Iguaçu) and western and southern Bahia. The Chapada is in central Bahia: ask at the vaccination centre. At least 10 days before departure.', fonti: ['vs'] },
        { voce: 'Mosquitoes', valore: 'Dengue all year round, peaking in April-May, chikungunya and Zika; malaria in the Amazon and Maranhão. Repellent and long sleeves at sunset. With fever and aches go to hospital and do not take aspirin.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Public hospitals treat emergencies for foreigners too but are crowded; private ones do not accept anyone who cannot show insurance or funds. A policy with unlimited medical expenses and repatriation.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Water and drinks', valore: 'Bottled water. The Foreign Office reports deaths from counterfeit spirits containing methanol, and spiked drinks: buy your own and do not let your glass out of sight.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Sea', valore: 'Strong currents on some beaches: check the flags and ask the lifeguards.', fonti: ['fcdo-sicurezza'] },
      ],
    },
    {
      titolo: 'Safety (December 2026)',
      righe: [
        { voce: 'Cities', valore: 'In Rio and Salvador thefts and robberies mainly target tourists, even by day, in the centre and near the seafront hotels. No jewellery and no phone in your hand; a small sum to hand over in case of robbery, without resisting.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Beaches', valore: 'Arrastões: groups sweeping across the beach grabbing everything. Bring only what you are prepared to lose; no city beaches after dark.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Taxis and apps', valore: 'Do not hail taxis in the street. With Uber and 99, wait at the official pick-up point, check the number plate and name, share your route. Fake drivers especially at airports.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Favelas', valore: 'Viaggiare Sicuri and the Foreign Office advise against any visit, including organised tours and venues or accommodation inside the favelas. GPS does not flag them.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Cards', valore: 'Card cloning at cash machines and in shops, scams on beach vendors\' card machines: check the amount before paying. Withdraw cash by day inside banks and shopping centres; notes with pink stains must be exchanged at a bank straight away.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Amazon', valore: 'The Foreign Office advises against all but essential travel along the Amazon west of Codajás and east of Belém do Solimões, that is, a good part of the Manaus-Tabatinga boat journey in extension B.', fonti: ['fcdo-regioni'] },
        { voce: 'Climate', valore: 'Viaggiare Sicuri forecasts an El Niño between late 2026 and early 2027: rain and landslides in the south, drought, heat and fires in the north and northeast.', fonti: ['vs'] },
        { voce: 'Laws', valore: 'Drugs are severely punished. Do not buy parrots, monkeys or other animals: you risk arrest for smuggling.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Real (BRL, R$). On 2 Dec 2026 €1 was worth R$6.07: R$100 is about €16.50.', fonti: ['cambio'] },
        { voce: 'Cards', valore: 'Cards and contactless almost everywhere, even on the beach. Pix requires a Brazilian bank account. Cash for Ilha Grande, boats, markets and small towns.' },
        { voce: 'Exchange', valore: 'Unrestricted, at bureaux de change, banks and large hotels.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Domestic flights', valore: 'LATAM, GOL and Azul; booked ahead they cost half, and almost all stop in São Paulo or Brasília. Checked luggage often extra.' },
        { voce: 'Buses', valore: 'Comfortable on Rio-Paraty and Salvador-Lençóis. The Foreign Office reports robberies on city buses in many cities.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Driving', valore: 'For Italian citizens: Italian driving licence plus the international driving permit (1968 Vienna model), for up to 180 days. Zero tolerance on alcohol. In the Lençóis Maranhenses you cannot drive yourself: only 4x4s with authorised drivers.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Phone, power, time, climate',
      righe: [
        { voce: 'SIM and eSIM', valore: 'Vivo, Claro and TIM; 4G in the cities, little or none in the Lençóis park, at Lopes Mendes and on the Chapada trails.' },
        { voce: 'Dialling codes', valore: 'From Italy 0055 plus the city code without the zero (21 Rio, 71 Salvador, 45 Foz, 98 São Luís).', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'Rio, Salvador, Foz and São Luís UTC-3, no daylight saving since 2019: 4 hours behind Italian time in winter, 5 during Italian summer time (July-August). Manaus and Cuiabá UTC-4, one hour further back.' },
        { voce: 'Power', valore: '127 V in Rio and Foz, 220 V in most of the Nordeste; type N sockets. An adapter is useful, 100-240 V chargers.' },
        { voce: 'Season', valore: 'July-August: lagoons full in the Lençóis, dry Chapada, mild winter in Rio (20-27 °C) and cool sea. December-March hot with rain; October-November lagoons almost empty.' },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Tips', valore: 'In restaurants the 10% service charge is often already on the bill («serviço»).' },
        { voce: 'Capoeira', valore: 'To watch a roda at a school in the Pelourinho, ask first and leave a donation.' },
        { voce: '15 days', valore: 'Rio (4), Ilha Grande (2), Iguazú (2), Lençóis Maranhenses (4), plus transfers: Paraty, Salvador and the Chapada are dropped.' },
        { voce: '3 weeks with the Pantanal', valore: 'Drop the Chapada and add the Pantanal after Iguazú (Foz-Cuiabá by air with a stopover).' },
        { voce: '4 weeks', valore: 'The full route plus one of the two extensions.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Police', valore: '190', fonti: ['fcdo-aiuto'] },
      { voce: 'Ambulance (SAMU)', valore: '192', fonti: ['fcdo-aiuto'] },
      { voce: 'Fire brigade', valore: '193', fonti: ['fcdo-aiuto'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Brasília', cosa: 'Switchboard and emergency mobile', indirizzo: 'SES Av. das Nações, Quadra 807, Lote 30, 70200-700 Brasília DF', telefono: '+55 61 3442 9900 · emergencies +55 61 9 8119 3426 · ambasciata.brasilia@esteri.it', web: 'ambbrasilia.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Consulate General of Italy in Rio de Janeiro', cosa: 'Rio, Paraty and Ilha Grande', indirizzo: 'Av. Presidente Antônio Carlos 40, 7th floor, 20020-010 Rio de Janeiro', telefono: '+55 21 3534 1315 · emergencies +55 21 9 8119 5631 · segreteria.riodejaneiro@esteri.it', web: 'consriodejaneiro.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Consulate General of Italy in Curitiba', cosa: 'Paraná, and therefore Foz do Iguaçu', indirizzo: 'Rua Vicente Machado 2100, 80420-020 Curitiba', telefono: '+55 41 3883 1750 · emergencies +55 41 99997 5058 · segreteria.curitiba@esteri.it', web: 'conscuritiba.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Consulate of Italy in Recife', cosa: 'Nordeste: Bahia (Salvador, Chapada) and Maranhão (São Luís, Lençóis Maranhenses)', indirizzo: 'Rua Padre Carapuceiro 706, 13th floor, Boa Viagem, 51010-020 Recife', telefono: '+55 81 3466 4200 · emergencies +55 81 9 9969 1661 · consolato.recife@esteri.it', web: 'consrecife.esteri.it', stato: 'ufficiale', avviso: 'In Salvador (Av. Sete de Setembro 1238) and São Luís (Av. dos Holandeses 14) there are honorary offices with limited functions.', fonti: ['vs', 'esteri-ldc'] },
    ],
    ospedali: [
      { nome: "Hospital Copa D'Or", cosa: 'Rio, private, Copacabana', indirizzo: 'Rua Figueiredo de Magalhães 875, Copacabana', telefono: '+55 21 2545 3600', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Clínica São Vicente', cosa: 'Rio, private, Gávea; emergency admissions', indirizzo: 'Rua João Borges 204, Gávea', telefono: '+55 21 2529 4422 · emergencies +55 21 2529 4513', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Municipal Miguel Couto', cosa: 'Rio, public, Leblon', indirizzo: 'Rua Mário Ribeiro 117, Leblon', telefono: '+55 21 3111 3844', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Português', cosa: 'Salvador, private, Barra', indirizzo: 'Av. Princesa Isabel 914, Barra, Salvador', telefono: '+55 71 3203 5555', stato: 'ufficiale', fonti: ['uk-medici'] },
      { nome: 'Hospital Santa Izabel', cosa: 'Salvador, Nazaré', indirizzo: 'Praça Conselheiro Almeida Couto 500, Nazaré, Salvador', telefono: '+55 71 2203 8444', stato: 'ufficiale', fonti: ['uk-medici'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Attractions and parks',
      voci: [
        { nome: 'Trem do Corcovado', cosa: 'Train from Cosme Velho to Christ the Redeemer', web: 'tremdocorcovado.rio', stato: 'ufficiale', fonti: ['viajenaviagem-cristo'] },
        { nome: 'Parque Bondinho Pão de Açúcar', cosa: 'Cable car, tickets online', web: 'bondinho.com.br', stato: 'ufficiale', fonti: ['bondinho'] },
        { nome: 'Urbia Cataratas', cosa: 'Tickets for the Parque Nacional do Iguaçu, Brazilian side', web: 'cataratasdoiguacu.com.br', stato: 'ufficiale', fonti: ['iguacu-br'] },
        { nome: 'Parque Nacional Iguazú', cosa: 'Argentine side', web: 'iguazuargentina.com', stato: 'ufficiale', fonti: ['iguazu-ar'] },
        { nome: 'Azul', cosa: 'Seasonal Salvador-Lençóis flight and domestic flights', web: 'voeazul.com.br', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Extension A: Pantanal (from the trip, not checked here)',
      nota: 'From July to October, best in August-September. Flight to Cuiabá, the Transpantaneira to Porto Jofre (147 km of dirt road), boats at dawn and in the afternoon for jaguars. Viaggiare Sicuri asks that the Pantanal always be visited with an experienced guide. Boat with piloteiro around R$1,400-1,600 a day for 4-6 people (forum figure from 2023); full packages R$9,000-13,000 per person for 3-4 nights.',
      notaFonti: ['vs'],
      voci: [],
    },
    {
      gruppo: 'Extension B: the Amazon from Manaus',
      nota: 'Lodges on the Rio Negro with full board from about R$800-1,500 per person per night. Continuing by boat Manaus-Tabatinga-Iquitos or Leticia goes through the stretch of the Solimões that the Foreign Office advises against (pirates and drug trafficking): the alternative is to fly Manaus-Tabatinga. At the borders the stamps are done before boarding, and the yellow fever certificate may be requested.',
      notaFonti: ['fcdo-regioni', 'vs'],
      voci: [
        { nome: 'Teatro Amazonas', cosa: 'Manaus, guided tours', web: 'cultura.am.gov.br', stato: 'ufficiale', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Rio, return from São Luís', nota: 'with stopover' },
      { voce: 'Domestic flights (Rio-Foz, Foz-Salvador, Salvador-São Luís)', costo: 'R$400-1,200 per leg', nota: 'booked in advance' },
      { voce: 'Christ the Redeemer by van', costo: 'about R$87' },
      { voce: 'Pão de Açúcar', costo: 'R$205' },
      { voce: 'Bus Rio-Paraty' },
      { voce: 'Escuna in Paraty', costo: 'R$100-150' },
      { voce: 'Van and boat Paraty-Ilha Grande and Ilha Grande-Rio' },
      { voce: 'Iguazú park, Brazilian side', costo: 'R$134' },
      { voce: 'Iguazú park, Argentine side', costo: '60,000 ARS', nota: 'about $40' },
      { voce: 'Parque das Aves', costo: 'R$120', nota: 'fare valid until 30 Jun 2027' },
      { voce: 'Macuco Safari (optional)', costo: 'R$450-550' },
      { voce: 'Bus Salvador-Lençóis, return' },
      { voce: 'Chapada, day tour', costo: 'R$150-300', nota: 'plus guide and admissions, for 2 days' },
      { voce: 'Van São Luís-Barreirinhas, return' },
      { voce: 'Jardineira in the Lençóis', costo: 'R$100-150', nota: 'per circuit' },
      { voce: 'Boat on the Rio Preguiças' },
      { voce: 'Accommodation, 21 nights' },
      { voce: 'Meals, taxis and apps, SIM' },
    ],
    nota: 'From the trip, per person in a double room, intercontinental flights excluded: budget R$350-500 a day, mid-range R$700-1,100, top end over R$1,800. Names and prices paid for accommodation and agencies were not noted.',
    cambio: 'Exchange rate on 2 Dec 2026: €1 = R$6.07 (ECB). R$100 is about €16.50; the R$205 for Pão de Açúcar about €34; the mid-range budget of R$700-1,100 about €115-180 a day.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport with 6 months\' validity and a copy', 'Return ticket', 'Policy with unlimited medical expenses', 'Vaccination card (yellow fever)', 'Credit card and a spare one kept separately', 'A small sum to hand over in case of robbery', 'Cash for islands and boats', 'This guide, printed'] },
    { gruppo: 'Sea and lagoons', voci: ['Swimsuit and light towel', 'Water shoes', 'High-factor sun cream, hat, sunglasses', 'Dry bag for phone and documents', 'Rain poncho for the Garganta', 'Water bottle'] },
    { gruppo: 'Chapada and trails', voci: ['Hiking shoes', 'Head torch', 'Snorkelling mask', 'Sweatshirt for the evenings (July in Rio and the Chapada)'] },
    { gruppo: 'Health and tech', voci: ['Strong repellent', 'Light long sleeves', 'Personal medicines', 'Anti-diarrhoeal and rehydration salts', 'Adapter for type N sockets', 'Power bank and offline maps'] },
  ],
  lingua: {
    nome: 'Brazilian Portuguese',
    pronuncia:
      'Under each phrase is the Portuguese spelling; above it, the pronunciation spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), «gi» like the «j» in «jam», «ci» like the «ch» in «church», «gn» like the «ny» in «canyon», «qu» before e/i like a hard «k», and the accent marks the stressed syllable. In Brazil a final «o» is read «u» and a final «e» «i»; «de» and «te» become «gi» and «ci»; «lh» sounds like the «lli» in «million», «nh» like the «ny» in «canyon»; an initial «r» and «rr» are a breathy sound from the throat, like an English «h»; «ão» is a nasal «aum».',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'bom gìa', scritto: 'bom dia' },
        { it: 'Good afternoon · Good evening', loc: 'bòa tàrgi · bòa nòici', scritto: 'boa tarde · boa noite' },
        { it: 'Hi · Bye', loc: 'òi · tciàu', scritto: 'oi · tchau', nota: 'the first to say hello, the second to say goodbye' },
        { it: 'Thank you', loc: 'obrigàdu · obrigàda', scritto: 'obrigado · obrigada', nota: 'masculine if a man says it, feminine if a woman does' },
        { it: 'You\'re welcome', loc: 'de nàda', scritto: 'de nada' },
        { it: 'Please', loc: 'por favòr', scritto: 'por favor' },
        { it: 'Excuse me', loc: 'gisculpi', scritto: 'desculpe' },
        { it: 'Do you speak English?', loc: 'vossê fàla inglês?', scritto: 'você fala inglês?' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'ondi fìca…?', scritto: 'onde fica…?' },
        { it: 'How much is it?', loc: 'quàntu custa?', scritto: 'quanto custa?' },
        { it: 'A ticket to…', loc: 'ũa passàgem pàra…', scritto: 'uma passagem para…' },
        { it: 'What time does the boat leave?', loc: 'a qui òras sài u bàrcu?', scritto: 'a que horas sai o barco?' },
        { it: 'The bill, please', loc: 'a cònta, por favòr', scritto: 'a conta, por favor' },
        { it: 'Can I pay by card?', loc: 'pòssu pagàr nu cartàum?', scritto: 'posso pagar no cartão?' },
        { it: 'I don\'t understand', loc: 'nàum entèndu', scritto: 'não entendo' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Still water', loc: 'àgua seim gàs', scritto: 'água sem gás' },
        { it: 'Not spicy', loc: 'seim pimèinta', scritto: 'sem pimenta' },
        { it: 'Spicy (for acarajé)', loc: 'quèinci', scritto: 'quente' },
        { it: 'Fresh coconut', loc: 'cocu jelàdu', scritto: 'coco gelado' },
        { it: 'Delicious', loc: 'deliciòzu', scritto: 'delicioso' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'socòrru!', scritto: 'socorro!' },
        { it: 'I need a doctor', loc: 'pressìzu gi um mèdicu', scritto: 'preciso de um médico' },
        { it: 'Hospital', loc: 'ospitàu', scritto: 'hospital' },
        { it: 'Police', loc: 'policìa', scritto: 'polícia' },
        { it: 'My phone has been stolen', loc: 'roubàram u meu celulàr', scritto: 'roubaram o meu celular' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'um', scritto: 'um' },
    { it: '2', loc: 'dôis', scritto: 'dois' },
    { it: '3', loc: 'trêis', scritto: 'três' },
    { it: '4', loc: 'quàtru', scritto: 'quatro' },
    { it: '5', loc: 'sìncu', scritto: 'cinco' },
    { it: '10', loc: 'gèis', scritto: 'dez' },
    { it: '20', loc: 'vìnci', scritto: 'vinte' },
    { it: '50', loc: 'sincuèinta', scritto: 'cinquenta' },
    { it: '100', loc: 'sèim', scritto: 'cem' },
    { it: '200', loc: 'duzèntus', scritto: 'duzentos' },
  ],
  pagineSito: [
    { titolo: 'The trip: Brazil in 22 days', path: '/viaggi/brasile-itinerario' },
    { titolo: 'Brazil, the country page', path: '/destinazioni/brasile' },
    { titolo: 'Rio de Janeiro', path: '/destinazioni/brasile/rio-de-janeiro' },
    { titolo: 'Paraty and Ilha Grande', path: '/destinazioni/brasile/costa-verde' },
    { titolo: 'Foz do Iguaçu', path: '/destinazioni/brasile/foz-do-iguacu' },
    { titolo: 'Salvador de Bahia', path: '/destinazioni/brasile/salvador-de-bahia' },
    { titolo: 'Chapada Diamantina', path: '/destinazioni/brasile/chapada-diamantina' },
    { titolo: 'Lençóis Maranhenses', path: '/destinazioni/brasile/lencois-maranhenses' },
    { titolo: 'Pantanal', path: '/destinazioni/brasile/pantanal' },
    { titolo: 'The Amazon from Manaus', path: '/destinazioni/brasile/amazzonia-manaus' },
  ],
  consultate: 'Consulted on 2 December 2026. Prices for parks, boats and flights change every year: before paying, always check the official source.',
  nonVerificato: [
    'Official 2026 price table for the Parque Nacional do Iguaçu: R$134 for foreigners comes from the local press (December 2025), a 2026 guide gives R$131',
    'Prices of escunas in Paraty, jardineiras in the Lençóis, Macuco Safari, Chapada tours and boats on the Rio Preguiças: from the trip, not rechecked',
    'Free entry to the Parque Nacional dos Lençóis Maranhenses: from the trip research of October 2026, no ICMBio page consulted here',
    'Fixed-fare taxis from Galeão (R$122-126) and the Ilha Grande-mainland boat timetable',
    '2026 frequency of the Azul Salvador-Lençóis flight',
    'Hospitals in Paraty, Foz do Iguaçu, Lençóis, Barreirinhas and São Luís: the British list only covers Rio and Salvador',
    'Address and phone number of the Rio tourist police (DEAT)',
    'Prices in the Pantanal and of boats on the Amazon (forums and conflicting sources)',
    'Names of accommodation, restaurants and agencies: not noted on the trip',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Brazil country page (updated 19 Nov 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/BRA.json' },
    { id: 'fcdo-ingresso', titolo: 'UK Foreign Office, Brazil: entry requirements (updated 17 Nov 2026)', url: 'https://www.gov.uk/foreign-travel-advice/brazil/entry-requirements' },
    { id: 'fcdo-sicurezza', titolo: 'UK Foreign Office, Brazil: safety and security', url: 'https://www.gov.uk/foreign-travel-advice/brazil/safety-and-security' },
    { id: 'fcdo-regioni', titolo: 'UK Foreign Office, Brazil: regional risks', url: 'https://www.gov.uk/foreign-travel-advice/brazil/regional-risks' },
    { id: 'fcdo-salute', titolo: 'UK Foreign Office, Brazil: health', url: 'https://www.gov.uk/foreign-travel-advice/brazil/health' },
    { id: 'fcdo-aiuto', titolo: 'UK Foreign Office, Brazil: getting help', url: 'https://www.gov.uk/foreign-travel-advice/brazil/getting-help' },
    { id: 'uk-medici', titolo: 'UK Government, medical facilities in Brazil (updated 19 Mar 2025)', url: 'https://www.gov.uk/government/publications/list-of-doctors--2/list-of-doctors-in-brazil' },
    { id: 'esteri-ldc', titolo: 'Italian Ministry of Foreign Affairs, list of honorary consular offices (July 2026)', url: 'https://www.esteri.it/wp-content/uploads/2026/07/LDC_200726.pdf' },
    { id: 'brasilturis-vitem', titolo: 'Brasilturis, digital temporary visas for visa-exempt foreigners (8 Sep 2026)', url: 'https://brasilturis.com.br/2026/09/08/brasil-digitaliza-emissao-de-vistos-temporarios-para-estrangeiros-isentos/' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/BRL 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=BRL' },
    { id: 'viajenaviagem-cristo', titolo: 'Viaje na Viagem, tickets for Christ the Redeemer (2026)', url: 'https://www.viajenaviagem.com/ingressos-para-o-cristo-como-comprar/' },
    { id: 'trem-corcovado', titolo: 'Trem do Corcovado, official website (2026)', url: 'https://www.tremdocorcovado.rio/' },
    { id: 'parque-aves', titolo: 'Parque das Aves, official website (2026)', url: 'https://www.parquedasaves.com.br/' },
    { id: 'bondinho', titolo: 'Travel.com.br, the Bondinho\'s 114 years and its prices (October 2026)', url: 'https://travel.com.br/novidades/bondinho-pao-de-acucar-114-anos/' },
    { id: 'iguacu-br', titolo: 'Urbia Cataratas, Parque Nacional do Iguaçu', url: 'https://cataratasdoiguacu.com.br/' },
    { id: 'iguazu-ar', titolo: 'Gazeta SP, new price for the Argentine park from June 2026', url: 'https://www.gazetasp.com.br/estilo-de-vida/ingresso-cataratas-argentina-reajuste-junho-2026/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
