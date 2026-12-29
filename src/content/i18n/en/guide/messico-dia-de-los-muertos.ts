import type { Guida } from '@/content/guide/types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * English translation of src/content/guide/messico-dia-de-los-muertos.ts.
 *
 * PDF guide «Mexico, Day of the Dead». The story comes from
 * src/content/viaggi/66-messico-dia-de-los-muertos.md (Rick's trip with
 * friends, confirmed on 6 Nov 2026; the markdown is written as a guide and
 * does not yet have personal memories, so here the first person stays only
 * where the trip uses it). Areas and costs from src/content/viaggi-dati/messico-dia-de-los-muertos.ts.
 *
 * Entry, health, safety, embassy and basic phrasebook are shared with the
 * English «Mexico Beach Life» guide (Viaggiare Sicuri, updated 27 May 2026,
 * still in force on 2 Dec 2026). 2026 INAH fees, 2026 dates of the procession
 * and the parade, Teotihuacán hours and exchange rate checked again on 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap data. Coordinates: OpenStreetMap.
 */

export const guidaMessicoDiaDeLosMuertos: Guida = {
  slug: 'messico-dia-de-los-muertos',
  tripSlug: 'messico-dia-de-los-muertos',
  paese: 'Mexico',
  titolo: 'Mexico, Day of the Dead',
  sottotitolo: 'Sixteen days from Mexico City to Oaxaca for the three nights of the Day of the Dead (Día de los Muertos), then the ocean at Puerto Escondido. Calendar, cemeteries, buses and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'We did this trip in 2025, with friends, independently, built so that the three nights of the festival would all fall in Oaxaca: first a few days in Mexico City and Puebla, afterwards the ocean at Puerto Escondido. We got around by ADO bus, colectivos and evening tours, with a domestic flight to get back.',
    'Here you will find the night-by-night calendar, the routes with kilometres and times, the 2026 INAH fees, cemetery etiquette, the variations with Janitzio and Mixquic, consulates and hospitals, and a Spanish phrasebook.',
    'I checked the information again in December 2026. The dates of the Catrinas procession, the parade and the Etla muerteada change every year: for 2027 check the official channels from September.',
  ],
  cosaInPiu: [
    'The calendar of the nights of 31 October, 1 and 2 November, with the cemeteries and the alternatives',
    'Every route with kilometres and times, every place with its 2026 ticket, coordinates and QR code',
    'The weekdays of the trip in 2026 and in 2027, with the Monday closures',
    'Italian honorary consulates in Puebla and Oaxaca, the embassy, hospitals in Mexico City, Puebla, Oaxaca and Puerto Escondido',
    'Why Michoacán (Janitzio) is left out, and how to fit it in if you want it',
    'Budget, packing list for cold nights and hot days, phrasebook',
  ],
  tappe: [
    { nome: 'Mexico City', gps: [19.43265, -99.1332], giorno: 'Days 1-4 · Day 16', etichetta: 'sopra' },
    { nome: 'Teotihuacán', gps: [19.69027, -98.87673], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Puebla', gps: [19.04286, -98.19838], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Cholula', gps: [19.05796, -98.30223], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Oaxaca', gps: [17.06562, -96.723], giorno: 'Days 7-11', etichetta: 'sinistra' },
    { nome: 'Mitla · Hierve el Agua', gps: [16.92083, -96.36167], giorno: 'Day 11', etichetta: 'destra' },
    { nome: 'Puerto Escondido', gps: [15.86933, -97.07264], giorno: 'Days 12-15', etichetta: 'sinistra' },
    { nome: 'Mazunte', gps: [15.66759, -96.55366], giorno: 'Day 15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Mexico City',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'We landed at Benito Juárez airport and left with an authorised prepaid taxi, bought at the desks inside the terminal, to Roma-Condesa, our base. We kept the first afternoon light: at 2,240 metres, after an intercontinental flight, you feel the tiredness. In the evening a walk in Parque México and the first tacos al pastor; the city was already dressing up for the festival, with sugar calaveras and pan de muerto in the shop windows.',
      tratte: [{ da: 'AICM airport', a: 'Condesa', km: 13, minuti: 16, mezzo: 'authorised taxi', nelMioViaggio: 'from half an hour to more than an hour, depending on traffic' }],
      luoghi: [
        { nome: 'Benito Juárez International Airport (AICM)', gps: [19.43423, -99.07331], nota: 'Authorised prepaid taxi at the desks in the terminal, about 400-450 MXN to Roma and Condesa; Uber and DiDi from the signposted pick-up areas, about 200-300 MXN; Metrobús line 4 from terminals 1 and 2 to the Centro Histórico, about 30 MXN with the card from the machines; metro (Terminal Aérea) 5 MXN, impractical with suitcases at rush hour. Never taxis hailed outside. Withdraw at an ATM inside the airport and buy your SIM there.', fonti: ['vs', 'osm'] },
        { nome: 'Parque México', indirizzo: 'Condesa', gps: [19.41186, -99.16981], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Neighbourhood taquería in Condesa', cosa: 'Tacos al pastor on the first evening (name not recorded)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Roma or Condesa, leafy neighbourhoods 20-30 minutes from the historic centre, to be booked well in advance for the festival weeks. Price bands per night for a double: hostels and private rooms 600-1,200 MXN, boutique hotels 1,800-3,500 MXN, design hotels over 5,000 MXN. The Centro Histórico is handy by day but empty in the evening.',
      nota: 'Because of the altitude, lots of water on the first evening, and save the mezcal for the following days.',
    },
    {
      numero: 2,
      titolo: 'Centro Histórico and the Catrinas procession',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'We spent the morning in the Centro Histórico: the Zócalo with the great public ofrenda, the Metropolitan Cathedral, the Templo Mayor, the Palacio Nacional with Diego Rivera\'s murals, and then calle Madero to Bellas Artes. Lunch at the market or in a historic cantina. The afternoon is the one of the Mega Procesión de Catrinas along Reforma, free and open to anyone with make-up on: around the Ángel there are street make-up artists.',
      tratte: [],
      senzaStrada: 'In the city on foot, by metro or with Uber and DiDi; no taxis hailed in the street. The procession goes on foot from the Ángel to the Zócalo along Reforma.',
      luoghi: [
        { nome: 'Zócalo (Plaza de la Constitución)', gps: [19.43265, -99.1332], nota: 'In late October it hosts the city\'s great public ofrenda.', fonti: ['osm'] },
        { nome: 'Metropolitan Cathedral', gps: [19.43438, -99.13307], fonti: ['osm'] },
        { nome: 'Templo Mayor', orari: 'Closed on Mondays', biglietto: 'INAH ticket, 2026 price not verified', gps: [19.43506, -99.13143], nota: 'The remains of the Aztec capital, Tenochtitlán.', fonti: ['osm'] },
        { nome: 'Palacio Nacional', gps: [19.43255, -99.13127], nota: 'Murals by Diego Rivera. Free entry only with your passport, variable hours and queues.', fonti: ['osm'] },
        { nome: 'Palacio de Bellas Artes', gps: [19.4355, -99.14126], nota: 'At the end of calle Madero, which is pedestrianised.', fonti: ['osm'] },
        { nome: 'Mega Procesión de Catrinas', orari: 'In 2026 Sunday 25 October from 18:00, until about 20:30', biglietto: 'Free; Catrina make-up in the street for a few hundred pesos', gps: [19.427, -99.16767], nota: 'From the Ángel de la Independencia along Reforma to the Zócalo. Arrive an hour early for a good spot, backpack on your front, phone in a closed pocket. The date changes every year.', fonti: ['nmas-catrinas', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Roma or Condesa.',
    },
    {
      numero: 3,
      titolo: 'Teotihuacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'We spent the day out of town at Teotihuacán, about an hour to the north-east: the Ciudadela with the Temple of the Feathered Serpent, the Avenue of the Dead, the Pyramid of the Sun and the Plaza of the Moon, a good couple of kilometres on foot. Arrive at opening time, at 8, when the light is soft and the groups are not there yet; in the middle of the day there is no shade. We were back in the early afternoon, with a free evening in Condesa.',
      tratte: [{ da: 'Condesa', a: 'Teotihuacán', km: 54, minuti: 50, mezzo: 'bus from the Terminal del Norte or a tour', nelMioViaggio: 'about an hour' }],
      luoghi: [
        { nome: 'Teotihuacán archaeological zone', orari: 'Daily 8:00-17:00, last entry at 16:30; museums 9:00-16:30', biglietto: '210 MXN for foreigners (2026 INAH fee)', web: 'lugares.inah.gob.mx', gps: [19.69027, -98.87673], nota: 'After the shooting on 20 April 2026 the site reopened on 22 April with tighter checks and without the climb up the Pyramid of the Moon and the Pyramid of the Sun: check beforehand what is open. Hat, sunscreen and a litre and a half of water each; small backpack, no drones.', fonti: ['inah-teoti', 'chilango', 'poresto-teoti', 'osm'] },
        { nome: 'Terminal Central de Autobuses del Norte', gps: [19.47933, -99.13927], nota: 'Direct buses to the pyramids, about an hour, a little over 100 MXN in the trip programme.', fonti: ['osm'] },
        { nome: 'Hot-air balloon flight at dawn', biglietto: 'Roughly 2,500-4,000 MXN per person', nota: 'Book a few days ahead; departure before dawn.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Roma or Condesa.',
    },
    {
      numero: 4,
      titolo: 'Anthropology, Chapultepec and Coyoacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'Three hours at the Museo Nacional de Antropología, in the Chapultepec woods: the key to the rest of the trip, from the Mexica gods of death to the Zapotecs and Mixtecs of Oaxaca. In the afternoon we went to Coyoacán: the colonial centre, the market with its tostadas and Frida Kahlo\'s Casa Azul, booked online days before. If you still have energy, stop by a flower market full of cempasúchil, or spend the evening in Plaza Garibaldi with the mariachis.',
      tratte: [
        { da: 'Anthropology Museum', a: 'Frida Kahlo Museum, Coyoacán', km: 12, minuti: 20, mezzo: 'Uber', nelMioViaggio: '30-45 minutes with traffic' },
      ],
      luoghi: [
        { nome: 'Museo Nacional de Antropología', indirizzo: 'Bosque de Chapultepec', orari: 'Closed on Mondays', biglietto: '210 MXN for foreigners (2026 INAH fee)', gps: [19.42615, -99.18665], nota: 'You need at least three hours.', fonti: ['chilango', 'osm'] },
        { nome: 'Museo Frida Kahlo (Casa Azul)', indirizzo: 'Londres 247, Coyoacán', orari: 'Closed on Mondays', biglietto: 'About 320 MXN general admission (2025 fee)', web: 'museofridakahlo.org.mx', gps: [19.35514, -99.16236], nota: 'Only with a timed online ticket, no large backpacks; in late October it sells out days in advance.', fonti: ['frida', 'osm'] },
        { nome: 'Coyoacán centre and market', indirizzo: 'Jardín Centenario and Mercado de Coyoacán', gps: [19.34926, -99.16367], nota: 'Tostadas at the market, a few blocks from the Casa Azul.', fonti: ['osm'] },
        { nome: 'Xochimilco and flower markets', nota: 'In late October the Xochimilco nurseries and the neighbourhood markets fill up with cempasúchil.', fonti: [] },
        { nome: 'Plaza Garibaldi', gps: [19.44071, -99.13896], nota: 'Mariachis and historic cantinas in the evening: there and back by taxi or app, not on foot.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma or Condesa.',
    },
    {
      numero: 5,
      titolo: 'Puebla',
      paginaSito: '/destinazioni/messico/puebla-cholula',
      racconto:
        'With the ADO bus from TAPO or the Terminal del Sur we reached Puebla in about two hours. The UNESCO-listed centre is easy on foot: the Zócalo and the Cathedral, the Biblioteca Palafoxiana next door, then up towards Santo Domingo with the Capilla del Rosario, all gilded stucco, and the afternoon for the workshops. At the table mole poblano, cemitas, chalupas and the sweets of the Calle de los Dulces; in the Zócalo and the Barrio del Artista there were altars in competition.',
      tratte: [{ da: 'Mexico City (TAPO)', a: 'Puebla (CAPU)', km: 132, minuti: 122, mezzo: 'ADO bus', nelMioViaggio: 'about 2 hours, 200-300 MXN' }],
      luoghi: [
        { nome: 'TAPO and Terminal del Sur, Mexico City', indirizzo: 'TAPO: Venustiano Carranza · Terminal Central del Sur: Taxqueña', gps: [19.43007, -99.11228], nota: 'The two bus stations for Puebla; frequent departures.', fonti: ['osm'] },
        { nome: 'Puebla Cathedral', gps: [19.04286, -98.19838], nota: 'The tallest towers in Mexico.', fonti: ['osm'] },
        { nome: 'Biblioteca Palafoxiana', indirizzo: '5 Oriente 5, Centro Histórico, Puebla', orari: 'Closed on Mondays', biglietto: 'About 40 MXN, free on Tuesdays (indicative)', gps: [19.04215, -98.19889], nota: 'The first public library in the Americas.', fonti: ['osm'] },
        { nome: 'Capilla del Rosario, Templo de Santo Domingo', indirizzo: 'Av. 5 de Mayo, Centro, Puebla', nota: 'Open to visitors outside Mass times.', fonti: [] },
        { nome: 'Calle de los Dulces', gps: [19.04616, -98.19617], nota: 'Camote sweets and tortitas de Santa Clara.', fonti: ['osm'] },
        { nome: 'Barrio del Artista', nota: 'Studios and, in these days, ofrendas in competition.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Poblano food in the centre', cosa: 'Mole poblano, cemitas, chalupas and molotes in the evening (places not recorded). Chiles en nogada are an August-September dish.', stato: 'usato', fonti: [] },
      ],
      dormire: 'Puebla historic centre, around the Zócalo, often in colonial buildings (mid-range 1,200-2,500 MXN a night), or straight in Cholula for the next day\'s stop.',
      nota: 'Genuine talavera has a designation of origin: buy it from certified workshops; the kind sold at stalls for a few pesos is almost always factory-made.',
    },
    {
      numero: 6,
      titolo: 'Cholula and Popocatépetl',
      paginaSito: '/destinazioni/messico/puebla-cholula',
      racconto:
        'Cholula is twenty minutes from Puebla and we slept there. The Great Pyramid, the largest in the world by volume, looks like a hill: you visit the archaeologists\' tunnels and the site at its foot, and on top stands the yellow sanctuary of the Virgen de los Remedios. On clear mornings, behind the church, you can see Popocatépetl smoking and Iztaccíhuatl; the best light is at dawn and sunset. In the afternoon the indigenous baroque churches of Tonantzintla and Acatepec.',
      tratte: [
        { da: 'Puebla', a: 'Cholula', km: 12, minuti: 17, nelMioViaggio: '20-30 minutes by Uber or taxi' },
        { da: 'Cholula', a: 'Tonantzintla', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Gran Pirámide de Cholula and Santuario de los Remedios', orari: 'Archaeological zone and tunnels closed on Mondays', biglietto: 'Cheap INAH ticket, 2026 price not verified; free climb to the sanctuary', gps: [19.05796, -98.30223], fonti: ['osm'] },
        { nome: 'Santa María Tonantzintla', gps: [19.02549, -98.31446], nota: 'An indigenous baroque church, a few minutes away by taxi. Acatepec is a little further south.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cholula, at the foot of the pyramid: hostels and small hotels from 700 MXN, a few hotels with a terrace looking at the volcano.',
      nota: 'Popocatépetl has a CENAPRED alert light (yellow, phase II in the latest Viaggiare Sicuri update); do not go within 12 km of the crater, and heavy ash can close the Puebla and Mexico City airports for hours.',
    },
    {
      numero: 7,
      titolo: 'To Oaxaca: markets and the first comparsas',
      paginaSito: '/destinazioni/messico/oaxaca',
      racconto:
        'The ADO bus from Puebla to Oaxaca takes about four and a half hours through the sierra, and needs to be booked days ahead because seats run out before the festival. We arrived in the early afternoon, with flower arches over the doors and altars in the shops. The afternoon at the Mercado 20 de Noviembre and the Benito Juárez, for pan de muerto, chocolate to melt in water, candles and sugar figurines; in the evening the first comparsas with their bands were going round the barrios of Jalatlaco and Xochimilco.',
      tratte: [{ da: 'Cholula', a: 'Oaxaca', km: 349, minuti: 246, mezzo: 'ADO bus from CAPU in Puebla', nelMioViaggio: 'about 4 and a half hours, 450-800 MXN depending on the class' }],
      luoghi: [
        { nome: 'CAPU, Central de Autobuses de Puebla', gps: [19.07128, -98.20221], nota: 'The ADO buses for Oaxaca leave from here.', fonti: ['osm'] },
        { nome: 'Mercado 20 de Noviembre', indirizzo: 'Oaxaca centre, south of the Zócalo', gps: [17.05799, -96.727], nota: 'The pasillo de humo: choose the raw meat and they grill it for you on the spot.', fonti: ['osm'] },
        { nome: 'Mercado Benito Juárez', indirizzo: 'Oaxaca centre, next to the 20 de Noviembre', gps: [17.05894, -96.72668], nota: 'Open every day; cash in small notes.', fonti: ['osm'] },
        { nome: 'Barrio de Jalatlaco', gps: [17.06748, -96.71609], nota: 'The barrio comparsas have no published times: you find them by asking at the hotel or following the music.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pasillo de humo, Mercado 20 de Noviembre', cosa: 'Grilled meat chosen at the stall', stato: 'usato', fonti: [] },
      ],
      dormire: 'Oaxaca centre, between Santo Domingo and Jalatlaco, everything on foot, to be booked 4-6 months ahead: on the festival nights prices go up two or three times. Hostels 400-800 MXN per bed, casas de huéspedes and small hotels 1,500-3,500 MXN, colonial houses with a patio over 5,000 MXN.',
    },
    {
      numero: 8,
      titolo: '31 October: Monte Albán and Xoxocotlán',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'In the morning we went up to Monte Albán, the Zapotec capital on a levelled mountaintop, early because of the heat; then rest, because the night is long. In the evening the cemetery of Santa Cruz Xoxocotlán: the Panteón Viejo around the roofless church, the most intimate, and the Panteón Nuevo, larger, with the fair outside. Families arrive after sunset and stay until late into the night among candles, flowers and bands.',
      tratte: [
        { da: 'Oaxaca', a: 'Monte Albán', km: 9, minuti: 15, nelMioViaggio: 'about 20 minutes' },
        { da: 'Oaxaca', a: 'Santa Cruz Xoxocotlán', km: 8, minuti: 10, nelMioViaggio: 'much longer with the festival traffic' },
      ],
      luoghi: [
        { nome: 'Monte Albán archaeological zone', biglietto: '210 MXN for foreigners (2026 INAH fee)', gps: [17.04567, -96.76832], nota: 'In the middle of the day, heat and no shade.', fonti: ['chilango', 'osm'] },
        { nome: 'Santa Cruz Xoxocotlán cemeteries', gps: [17.00971, -96.73764], nota: 'Panteón Viejo and Panteón Nuevo. Free entry: no tour sells «access». Evening tours from Oaxaca cost roughly 600-1,200 MXN with transport and often take in other cemeteries.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centre.',
      nota: 'With a taxi, agree on the return trip too: after midnight finding a free one is hard. Jacket, closed shoes for the uneven ground and a torch.',
      costiNoti: ['Evening cemetery tour 600-1,200 MXN (indicative)'],
    },
    {
      numero: 9,
      titolo: '1 November: Teotitlán and the Etla muerteada',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'After a slow morning we went into the Tlacolula valley: the Árbol del Tule, the cypress with one of the widest trunks in the world, and Teotitlán del Valle, the Zapotec village of wool rugs dyed with natural colours. The night is that of the muerteada of San Agustín Etla, the biggest comparsa in the Valles Centrales: hundreds of people in masks, bands, firecrackers and mezcal from one house to the next until morning. Noisy and very boozy: it is easier with a tour that brings you back to the city.',
      tratte: [
        { da: 'Oaxaca', a: 'Árbol del Tule', km: 11, minuti: 12, nelMioViaggio: 'about twenty minutes' },
        { da: 'Árbol del Tule', a: 'Teotitlán del Valle', km: 20, minuti: 23 },
        { da: 'Teotitlán del Valle', a: 'San Agustín Etla', km: 55, minuti: 79, nelMioViaggio: 'from Oaxaca about 40 minutes' },
      ],
      luoghi: [
        { nome: 'Árbol del Tule', indirizzo: 'Santa María del Tule', biglietto: 'A few pesos for the enclosure', gps: [17.04647, -96.63616], fonti: ['osm'] },
        { nome: 'Teotitlán del Valle', gps: [17.04994, -96.5028], nota: 'Weaving workshops. You enter home altars only if invited. 30-40 minutes by colectivo or taxi from Oaxaca.', fonti: ['osm'] },
        { nome: 'Tlacolula de Matamoros', gps: [16.93146, -96.46111], nota: 'Big weekly market on Sundays, on the same road: in 2026, 1 November fell on a Sunday.', fonti: ['osm'] },
        { nome: 'San Agustín Etla, muerteada', gps: [17.204, -96.71808], nota: 'In past years the procession set off around 22:00 and went on until morning. No official programme published for 2026: ask at the hotel or the operator. Cash, a jacket and earplugs.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centre.',
      nota: 'Anyone preferring a quieter night stays in the city for the Panteón General or goes to the smaller cemeteries in the valley with a tour.',
    },
    {
      numero: 10,
      titolo: '2 November: the Panteón General',
      paginaSito: '/destinazioni/messico/oaxaca',
      racconto:
        'After Etla you sleep in. In the afternoon we wandered around the centre among ofrendas and tapetes, the carpets of coloured sand in front of the churches, and the Templo de Santo Domingo with its ethnobotanical garden. In the evening the Panteón General, the monumental cemetery, with the graves lit by candles, a quarter of an hour\'s walk from the centre, and the last comparsas in the city. From the next day the altars are taken down.',
      tratte: [],
      senzaStrada: 'Everything on foot in the centre; the Panteón General is 15-20 minutes\' walk from Santo Domingo, with no need for a tour or taxi.',
      luoghi: [
        { nome: 'Templo de Santo Domingo and Jardín Etnobotánico', gps: [17.06562, -96.723], nota: 'Garden only on a guided visit at fixed times: in Spanish almost every day, in English on some days; ask about times and languages at the entrance the day before.', fonti: ['osm'] },
        { nome: 'Museo de las Culturas de Oaxaca', indirizzo: 'Former convent of Santo Domingo', orari: 'Closed on Mondays: in 2026, 2 November was a Monday, so it is better to go on the days before', biglietto: 'INAH ticket of about 100 MXN (not verified)', gps: [17.06562, -96.723], fonti: ['osm'] },
        { nome: 'Panteón General (San Miguel)', gps: [17.06443, -96.71262], nota: 'Free entry.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centre.',
      nota: 'Book the mezcal road tour by the evening.',
    },
    {
      numero: 11,
      titolo: 'The mezcal road: Matatlán, Mitla, Hierve el Agua',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'A full day east on Highway 190, on a tour or with a car and driver. Santiago Matatlán and its palenques, where the agave is cooked in underground ovens, crushed with a stone wheel pulled by a horse and distilled in copper or clay; tastings free or almost, with no obligation to buy. Then Mitla, with its stone mosaics laid without mortar, and Hierve el Agua, the petrified waterfalls with pools overlooking the drop.',
      tratte: [
        { da: 'Oaxaca', a: 'Santiago Matatlán', km: 47, minuti: 38 },
        { da: 'Santiago Matatlán', a: 'Mitla', km: 11, minuti: 11 },
        { da: 'Mitla', a: 'Hierve el Agua', km: 23, minuti: 25 },
        { da: 'Hierve el Agua', a: 'Oaxaca', km: 67, minuti: 57 },
      ],
      luoghi: [
        { nome: 'Santiago Matatlán and the palenques', gps: [16.86204, -96.37613], nota: 'It calls itself the «world capital of mezcal». Buy from the palenques or in mezcalerías with a label and batch number.', fonti: ['osm'] },
        { nome: 'Mitla archaeological zone', biglietto: 'INAH ticket, 2026 price not verified', gps: [16.92083, -96.36167], fonti: ['osm'] },
        { nome: 'Hierve el Agua', biglietto: 'Roughly 50-100 MXN between community fee and ticket, cash only', gps: [16.86783, -96.27638], nota: 'Disputed between San Lorenzo Albarradas and San Isidro Roaguía, it has had sudden closures, the longest from 2020 to October 2021. Check the week before at the hotel or with an operator.', fonti: ['osm'] },
        { nome: 'Yagul archaeological zone', nota: 'The fallback if Hierve el Agua is closed, on the same road. Price not verified.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centre.',
      nota: 'If you drive, no mezcal for whoever is at the wheel: there are checks.',
      costiNoti: ['Group tour from Oaxaca: 600-900 MXN per person, admissions excluded (indicative)'],
    },
    {
      numero: 12,
      titolo: 'From Oaxaca to Puerto Escondido',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'With the Barranca Larga-Ventanilla motorway, fully open in 2024, the drive down to the coast by van or bus takes about three hours, three and a half, where it used to take six or seven. From 1,550 metres to sea level: fifteen degrees warmer. Leave in the morning with a seat booked the day before. We watched the first sunset from Carrizalillo bay, going down about 160 steps; in the evening fish along the main street of Zicatela or at La Punta.',
      tratte: [{ da: 'Oaxaca', a: 'Puerto Escondido', km: 192, minuti: 167, mezzo: 'van or bus', nelMioViaggio: '3-3.5 hours, 300-500 MXN' }],
      luoghi: [
        { nome: 'Playa Carrizalillo', gps: [15.85955, -97.07851], nota: 'About 160 steps; gentle waves. The climb back up in the heat is tiring: comfortable shoes and water.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido: La Punta for hostels and budget places (rooms from 600 MXN), Zicatela for mid-range and nightlife (1,500-3,000 MXN), Carrizalillo and Rinconada quieter, with a few upmarket places.',
      nota: 'Before leaving, ask at the hotel whether there are bloqueos on the road. The motorway has two toll booths: the cost for buses is not published. Alternatively there is a flight of about 35 minutes on small planes.',
    },
    {
      numero: 13,
      titolo: 'Puerto Escondido: surfing and turtles',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'A morning in the water: at Zicatela the big wave, the «Mexican Pipeline», is for experts; lessons are held at Carrizalillo or La Punta. Manzanillo and Puerto Angelito are coves where you can swim and snorkel. At sunset, on Playa Bacocho, some conservation projects release into the sea the baby turtles born in their hatcheries, for a small donation: in late October and November the hatching season is in full swing.',
      tratte: [],
      senzaStrada: 'Between the beaches on foot or by taxi, a few minutes.',
      luoghi: [
        { nome: 'Playa Zicatela', gps: [15.87047, -97.08036], nota: 'Strong rip currents: it is not a swimming beach, and every year there are drownings.', fonti: ['osm'] },
        { nome: 'Playa Manzanillo and Puerto Angelito', gps: [15.85774, -97.07467], nota: 'Sheltered coves where you can swim and snorkel.', fonti: ['osm'] },
        { nome: 'Playa Bacocho, turtle release', biglietto: 'Donation', gps: [15.86618, -97.09354], nota: 'At sunset, ask about times on the day. Do not touch the hatchlings, no flash, stay behind the marked line.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido.',
      costiNoti: ['Group surf lesson: 600-900 MXN, best early in the morning (indicative)'],
    },
    {
      numero: 14,
      titolo: 'Manialtepec Lagoon',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'Manialtepec Lagoon, twenty minutes to the west, is worth two visits: at dawn by boat among the mangroves for the birds, herons, cormorants and kingfishers, and at night for the bioluminescence, the plankton that lights up when the water moves. In between, for us, beach, hammock and pescado a la talla in a palapa.',
      tratte: [{ da: 'Puerto Escondido', a: 'Manialtepec Lagoon', km: 18, minuti: 16, nelMioViaggio: 'about 20 minutes' }],
      luoghi: [
        { nome: 'Manialtepec Lagoon', gps: [15.94105, -97.19003], biglietto: 'Dawn and night tours roughly 500-900 MXN, almost always with hotel transfer', nota: 'The bioluminescence peaks between July and September; in November it is weaker and varies from one evening to the next: ask the operator how the previous nights went, and choose moonless nights. Better with operators who use kayaks or oars for the last stretch. No sunscreen or repellent if you swim. Crocodiles live in the lagoon: go in the water only where the guide says.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapa on the beach', cosa: 'Pescado a la talla (name not recorded)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Puerto Escondido.',
    },
    {
      numero: 15,
      titolo: 'Mazunte, Zipolite and Punta Cometa',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'A trip east along coastal Highway 200, by colectivo or shared taxi: Mazunte with the Centro Mexicano de la Tortuga, lunch in San Agustinillo and the afternoon in Zipolite, the historic free and nudist beach. We watched the sunset from Punta Cometa, the headland above Mazunte, up a short path through dry vegetation.',
      tratte: [
        { da: 'Puerto Escondido', a: 'Mazunte', km: 66, minuti: 65, mezzo: 'colectivo or shared taxi', nelMioViaggio: 'about an hour and a quarter' },
        { da: 'Mazunte', a: 'Huatulco Airport', km: 48, minuti: 44, nelMioViaggio: 'for those sleeping in Mazunte and flying home from there' },
      ],
      luoghi: [
        { nome: 'Centro Mexicano de la Tortuga', orari: 'Closed on Mondays and Tuesdays', biglietto: 'About 50 MXN (not verified)', gps: [15.66652, -96.55177], nota: 'Tanks and a trail about sea turtles.', fonti: ['osm'] },
        { nome: 'San Agustinillo', gps: [15.66611, -96.54464], fonti: ['osm'] },
        { nome: 'Zipolite', gps: [15.66423, -96.51974], nota: 'Strong currents, as at Zicatela: swim only when the sea is calm and close to the shore.', fonti: ['osm'] },
        { nome: 'Punta Cometa', gps: [15.66006, -96.55703], nota: 'For the way down, in the dark, you need a torch.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido, or two nights in Mazunte and flying home from Huatulco airport, about an hour away.',
      nota: 'After sunset colectivos thin out: agree on a taxi for the way back beforehand.',
    },
    {
      numero: 16,
      titolo: 'Home via Mexico City',
      racconto:
        'A direct flight from Puerto Escondido to Mexico City, about an hour, and the intercontinental connection. If the flight is in the early afternoon, the morning is free for a last swim at Carrizalillo. Allow at least four hours between the two flights: Puerto Escondido airport is small, domestic flights run late and at AICM you go through security again.',
      tratte: [{ da: 'Puerto Escondido', a: 'Mexico City', km: 448, minuti: 60, mezzo: 'direct flight', nelMioViaggio: 'about an hour; straight-line distance' }],
      luoghi: [
        { nome: 'Aeropuerto Internacional de Puerto Escondido', gps: [15.87631, -97.08862], nota: 'A few minutes by taxi from Zicatela and the centre: arrive at least an hour and a half early. Aeroméxico, Volaris and Viva flights.', fonti: ['osm'] },
        { nome: 'AICM, terminals', nota: 'Volaris and Viva use Terminal 1, Aeroméxico Terminal 2. Between the terminals the aerotrén, only with a boarding pass, or the shuttle buses: check the terminal on both bookings.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'On the plane.',
      nota: 'Mezcal from Matatlán goes in the hold, well packed: returning to the European Union the allowance is one litre of spirits per person. Viaggiare Sicuri advises arriving three hours early for international flights.',
    },
  ],
  mappa: {
    percorso: ['Mexico City', 'Puebla', 'Cholula', 'Oaxaca', 'Puerto Escondido'],
    ritorno: ['Puerto Escondido', 'Mexico City'],
    legenda: 'Solid line: Mexico City, Puebla and Cholula, Oaxaca and the coast. Dashed line: the flight home. Teotihuacán, Mitla and Mazunte are day trips.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap); the flight is shown with the straight-line distance. On the festival nights around Oaxaca traffic makes everything longer; bloqueos can stop a bus for hours.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'The festival calendar',
      righe: [
        { voce: '28 October', valore: 'In many areas those who died in accidents are remembered.' },
        { voce: '31 October and 1 November', valore: 'Dedicated to children, the angelitos. On this itinerary: the night of the 31st at Xoxocotlán, the night of the 1st at the Etla muerteada.' },
        { voce: '2 November', valore: 'The adult dead; evening at the Panteón General in Oaxaca. From the 3rd the altars are taken down.' },
        { voce: 'The trip dates', valore: 'The trip runs from 24 October to 8 November. In 2026: Day 1 Saturday 24, Catrinas procession Sunday 25, Teotihuacán Monday 26, 31 October Saturday, 1 November Sunday, 2 November Monday (INAH museums closed). In 2027 everything shifts by one day: 31 October falls on a Sunday, 1 November on a Monday, the 2nd on a Tuesday.' },
        { voce: 'Mexico City', valore: 'In 2026 the Mega Procesión de Catrinas was on Sunday 25 October at 18:00 (Ángel-Zócalo) and the Gran Desfile on Saturday 31 October at 14:00 along Reforma to the Zócalo, both free. The 2027 dates usually come out between September and October.', fonti: ['nmas-catrinas', 'cdmx-desfile'] },
        { voce: 'Booking', valore: 'First of all accommodation in Oaxaca, 4-6 months ahead; then the Casa Azul, the evening tours a few weeks ahead and the ADO buses to Oaxaca a few days ahead.' },
      ],
    },
    {
      titolo: 'Documents and entry',
      righe: ingressoMessico,
    },
    {
      titolo: 'Arrival and transport',
      righe: [
        { voce: 'From AICM', valore: 'Authorised prepaid taxi at the desks in the terminal, about 400-450 MXN to Roma and Condesa, 30-60 minutes; Uber and DiDi 200-300 MXN; Metrobús line 4 to the Centro Histórico about 30 MXN; metro 5 MXN.' },
        { voce: 'From Oaxaca (OAX)', valore: 'Official colectivo to the centre about 135 MXN per person, taxi about 490 MXN, ticket at the desk in arrivals; the airport is about ten kilometres from the centre.' },
        { voce: 'Buses', valore: 'ADO between cities: Mexico City-Puebla about 2 hours, 200-300 MXN; Puebla-Oaxaca about 4 and a half hours, 450-800 MXN depending on the class. Tickets on ado.com.mx or at the station.', fonti: ['ado'] },
        { voce: 'Oaxaca-coast', valore: 'Bus or van on the Barranca Larga-Ventanilla motorway, 3-3.5 hours, 300-500 MXN; or a flight of about 35 minutes on small planes.' },
        { voce: 'In the city', valore: 'The metro is cheap but crowded at rush hour; for Roma, Condesa and the centre, Uber and DiDi. On the festival nights taxis and apps almost disappear: take tours that include the return.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money, phone, time',
      righe: [
        ...praticoMessico,
        { voce: 'Cash', valore: 'Markets, colectivos, cemeteries, palenques and the villages of the Valles Centrales: pesos only, ideally in small notes. On the festival nights ATMs are far away and cards do not always work.' },
        { voce: 'SIM', valore: 'A local SIM (Telcel) can be bought at the airport, with your passport; or an eSIM activated before you leave.' },
        { voce: 'Time zone', valore: 'Mexico City, Puebla and Oaxaca are on UTC-6 all year round: 8 hours behind Italy during Italian summer time, 7 after the clocks go back (25 October 2026, 31 October 2027). Mexico no longer uses daylight saving time.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate',
      righe: [
        { voce: 'Highlands', valore: 'In late October the rainy season has just ended. Mexico City (2,240 m) and Oaxaca (1,550 m) have mild days and cool nights, below 10 °C in the cemeteries after midnight.', fonti: ['vs'] },
        { voce: 'Coast', valore: 'Hot and humid, around 30 °C; the Pacific hurricane season officially ends on 30 November.' },
        { voce: 'Air', valore: 'Mexico City has chronic pollution, worse in the dry season from November to May: caution for anyone with heart or breathing problems, also because of the altitude.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Oaxaca', valore: 'It is not among the areas calling for particular caution. Watch out for bloqueos, roadblocks by unions and communities: ask at the hotel before long journeys.', fonti: ['vs'] },
        { voce: 'Mexico City', valore: 'Thefts and robberies in crowded places (metro, bus terminals, markets, the procession). Avoid Tepito and Iztapalapa.', fonti: ['vs'] },
        { voce: 'Michoacán', valore: 'Pátzcuaro and Janitzio are in a state where Viaggiare Sicuri recommends avoiding non-essential travel: that is why they are not on the main route.', fonti: ['vs'] },
        { voce: 'Puebla', valore: 'Some rural areas of the state have seen clashes linked to fuel theft; the centre and Cholula are tourist areas.', fonti: ['vs'] },
        { voce: 'Popocatépetl', valore: 'CENAPRED alert light yellow, phase II; ash can close the Puebla and Mexico City airports for hours.', fonti: ['vs', 'cenapred'] },
        ...sicurezzaMessico.filter((r) => r.voce !== 'States to avoid'),
        ...saluteMessico,
        { voce: 'Altitude', valore: 'In Mexico City you feel the altitude in the first few days: take it easy and do not overdo the alcohol on arrival.' },
      ],
    },
    {
      titolo: 'In the cemeteries',
      righe: [
        { voce: 'Photos', valore: 'Ask before photographing people and altars; no flash from a few centimetres away.' },
        { voce: 'Behaviour', valore: 'Do not sit on the graves, keep quiet near people praying, enter home altars only when invited.' },
        { voce: 'A gesture', valore: 'A candle or a bunch of cempasúchil to leave is appreciated.' },
        { voce: 'Entry', valore: 'The panteones are free: a tour is paid for transport and a guide, not for «exclusive access».' },
        { voce: 'Cold and dark', valore: 'After midnight below 10 °C: jacket, closed shoes, torch.' },
      ],
    },
    {
      titolo: 'Scams and nuisances',
      righe: [
        { voce: 'Taxis', valore: 'Unlicensed taxis at the airport and bus stations: only prepaid desks or apps.', fonti: ['vs'] },
        { voce: 'Exchange', valore: 'No street money changers or isolated ATMs with skimmers: a bank or a casa de cambio.' },
        { voce: 'Mezcal', valore: '«Artisanal» mezcal in the centre at producer prices may be watered down or industrial: buy at the palenques or with a label and batch number.' },
        { voce: 'Markets', valore: 'On the festival nights flowers, candles and food have tourist prices: ask first.' },
        { voce: 'Pickpockets', valore: 'In the crowd at the procession, in markets and on the metro: backpack on your front, no phone in your back pocket.' },
      ],
    },
    {
      titolo: 'Food',
      righe: [
        { voce: 'Mexico City', valore: 'Tacos al pastor and de suadero, tamales and atole in the morning, churros with hot chocolate, chilaquiles for breakfast. The chef-driven restaurants of Roma and Polanco are booked weeks ahead.' },
        { voce: 'Puebla', valore: 'Mole poblano, cemitas, chalupas and molotes in the evening, camote sweets and tortitas de Santa Clara.' },
        { voce: 'Oaxaca', valore: 'The seven moles (the negro is the festive one), grilled tlayudas, quesillo, chapulines at the market, tejate of maize and cacao, chocolate made with water and pan de muerto.' },
        { voce: 'Mezcal', valore: 'Taste it in Matatlán with the producers and in the mezcalerías of Oaxaca, in small sips, not as shots.' },
        { voce: 'Puerto Escondido', valore: 'Pescado a la talla, ceviche and tiritas, fish tacos, fruit on the beach.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Janitzio', valore: 'The island in Lake Pátzcuaro (Michoacán), with its cemetery lit up on the night of 1 November. Pátzcuaro is 4-5 hours by bus from Mexico City and its night coincides with Etla. Anyone who chooses it goes against an explicit recommendation of the Farnesina (Italian Foreign Ministry).', fonti: ['vs'] },
        { voce: 'Michoacán and Mixquic', valore: '29-30 October Mexico City-Morelia-Pátzcuaro by bus (15D motorway); 31 October vigil at Tzintzuntzan; 1 November Janitzio by launch from the Muelle General, or the cemeteries of Ihuatzio and Jarácuaro; 2 November back (about 5 hours) and evening at the Alumbrada of San Andrés Mixquic, with buses from Taxqueña in 1 and a half to 2 hours; from the 3rd Puebla, Oaxaca after the festival and the coast.' },
        { voce: 'Parade', valore: 'For the Gran Desfile (31 October in 2026) stay in the capital on the 31st and fly to Oaxaca on 1 November, about an hour, missing Xoxocotlán.', fonti: ['cdmx-desfile'] },
        { voce: '10 days', valore: 'Three days in Mexico City, a flight to Oaxaca, five days in Oaxaca from 29 October to 2 November with the mezcal road on the 3rd, home via Mexico City. Puebla and the sea are cut.' },
        { voce: '3 weeks', valore: 'Two nights in Mazunte and a trip to the Chacahua Lagoon, a national park with a fishing village reached by boat; or, before Oaxaca, a night in Huaquechula (Puebla), with the monumental white and gold altars for those who died during the year.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Italian honorary consulate in Puebla', cosa: 'States of Puebla and Tlaxcala', indirizzo: 'Calzada Zavaleta 3920, local 2, Col. Sta. Cruz Buenavista, 72170 Puebla', telefono: '+52 222 283 4169 · puebla.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Italian honorary consulate in Oaxaca', cosa: 'State of Oaxaca (Puerto Escondido included)', telefono: 'mobile +52 951 119 8160 · oaxaca.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Italian honorary consular agency in Morelia', cosa: 'State of Michoacán, for those who choose the Janitzio variation', indirizzo: 'Calzada Fray Antonio de San Miguel 202, 58000 Morelia', telefono: 'consolatoitaliano.michoacan@gmail.com', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Centro Médico ABC, Campus Observatorio', cosa: 'Mexico City, private, open 24 hours', indirizzo: 'Sur 136 n. 116, Col. Las Américas, Álvaro Obregón, 01120 CDMX', telefono: '+52 55 5230 8000', web: 'centromedicoabc.com', stato: 'ufficiale', fonti: ['abc'] },
      { nome: 'Hospital Ángeles Puebla', cosa: 'Puebla, private', indirizzo: 'Av. Kepler 2143, Reserva Territorial Atlixcáyotl, 72190 Puebla', stato: 'non-provato', avviso: 'Address from a doctors\' directory; emergency phone number not found.', fonti: ['topdoctors-puebla'] },
      { nome: 'Hospital Reforma', cosa: 'Oaxaca, private, in the centre', indirizzo: 'Reforma 613, Centro, Oaxaca', telefono: '+52 951 516 0989', stato: 'non-provato', avviso: 'Phone number from a single unofficial source: confirm it again.', fonti: ['oax-library'] },
      { nome: 'Hospital General de Puerto Escondido', cosa: 'Puerto Escondido, public', indirizzo: 'Raúl Gonzáles s/n, Col. Jardines, 71980 San Pedro Mixtepec', stato: 'non-provato', avviso: 'A public hospital: foreigners usually go to a private clinic with their insurance.', fonti: ['angels-pe'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport and bookings',
      voci: [
        { nome: 'ADO', cosa: 'Buses Mexico City-Puebla-Oaxaca and towards the coast', web: 'ado.com.mx', stato: 'usato', fonti: ['ado'] },
        { nome: 'Museo Frida Kahlo', cosa: 'Timed online tickets', web: 'museofridakahlo.org.mx', stato: 'ufficiale', fonti: ['frida'] },
        { nome: 'INAH, Lugares', cosa: 'Hours and fees of Teotihuacán, Templo Mayor, Cholula, Monte Albán, Mitla', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-teoti'] },
        { nome: 'Aeroméxico, Volaris, Viva', cosa: 'Puerto Escondido-Mexico City flights (and Mexico City-Oaxaca in the variations)', stato: 'usato', fonti: [] },
      ],
    },
    {
      gruppo: 'Official information',
      voci: [
        { nome: 'Mexico City Government', cosa: 'Dates of the procession, the parade and the Zócalo ofrenda', web: 'mexicocity.cdmx.gob.mx', stato: 'ufficiale', fonti: ['cdmx-desfile'] },
        { nome: 'CENAPRED', cosa: 'Popocatépetl alert light', web: 'gob.mx/cenapred', stato: 'ufficiale', fonti: ['cenapred'] },
        { nome: 'Viaggiare Sicuri and Dove Siamo nel Mondo', cosa: 'Farnesina advisories and trip registration for Italian citizens', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Mexico City' },
      { voce: 'Taxi AICM-Condesa', costo: '400-450 MXN', nota: 'by app 200-300' },
      { voce: 'Teotihuacán', costo: '210 MXN' },
      { voce: 'Anthropology Museum', costo: '210 MXN' },
      { voce: 'Casa Azul', costo: 'about 320 MXN', nota: '2025 fee' },
      { voce: 'Monte Albán', costo: '210 MXN' },
      { voce: 'Bus Mexico City-Puebla', costo: '200-300 MXN', nota: 'indicative' },
      { voce: 'Bus Puebla-Oaxaca', costo: '450-800 MXN', nota: 'indicative' },
      { voce: 'Oaxaca-Puerto Escondido', costo: '300-500 MXN', nota: 'indicative' },
      { voce: 'Evening cemetery tour', costo: '600-1,200 MXN', nota: 'indicative' },
      { voce: 'Mezcal road tour', costo: '600-900 MXN', nota: 'admissions excluded' },
      { voce: 'Hierve el Agua', costo: '50-100 MXN', nota: 'cash, when open' },
      { voce: 'Surf lesson', costo: '600-900 MXN' },
      { voce: 'Manialtepec tour', costo: '500-900 MXN' },
      { voce: 'Hot-air balloon at Teotihuacán', costo: '2,500-4,000 MXN', nota: 'optional' },
      { voce: 'Flight Puerto Escondido-Mexico City', costo: '1,200-3,000 MXN', nota: 'booked in advance' },
      { voce: 'Hotels, 15 nights', nota: 'in Oaxaca on the festival nights double or triple' },
      { voce: 'Daily spend per person', costo: '1,200-1,800 MXN budget · 2,500-4,000 mid-range · over 6,000 upmarket', nota: 'flights excluded' },
    ],
    nota: 'INAH fees are the official 2026 rates; the other figures are estimates from the trip programme, to be checked again.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity', 'Printouts of accommodation and flight out', 'Health insurance policy', 'Credit card and a spare one', 'Casa Azul ticket', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Jacket and layers for the nights in the cemeteries', 'Closed shoes for uneven ground', 'Light clothes and swimsuit for the coast', 'Hat for Teotihuacán and Monte Albán', 'Catrina make-up or costume, if you want to join in'] },
    { gruppo: 'Festival nights', voci: ['Torch or head torch', 'Small notes', 'A candle or flowers to leave', 'Earplugs for Etla', 'Power bank'] },
    { gruppo: 'Health', voci: ['Repellent for the coast', 'Anti-diarrhoeal', 'Sunscreen (not in the lagoon)', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: 'In the cemeteries and at the festival',
      frasi: [
        { it: 'May I take a photo?', loc: '¿puedo tomar una foto?' },
        { it: 'My condolences', loc: 'mi más sentido pésame' },
        { it: 'What a beautiful altar', loc: 'qué bonita ofrenda' },
        { it: 'Flower of the dead', loc: 'cempasúchil' },
        { it: 'What time does the comparsa set off?', loc: '¿a qué hora sale la comparsa?' },
      ],
    },
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'Will you wait and take me back?', loc: '¿me espera y me regresa?', nota: 'to the taxi driver, on the festival nights' },
      ],
    },
    {
      gruppo: 'At the table and at the palenque',
      frasi: [
        { it: 'Not too spicy', loc: 'que no pique mucho' },
        { it: 'No ice', loc: 'sin hielo' },
        { it: 'A taste', loc: 'una probadita' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Mexico, Day of the Dead', path: '/viaggi/messico-dia-de-los-muertos' },
    { titolo: 'Mexico City', path: '/destinazioni/messico/citta-del-messico' },
    { titolo: 'Puebla and Cholula', path: '/destinazioni/messico/puebla-cholula' },
    { titolo: 'Oaxaca', path: '/destinazioni/messico/oaxaca' },
    { titolo: 'The Valles Centrales of Oaxaca', path: '/destinazioni/messico/valles-centrales-oaxaca' },
    { titolo: 'Puerto Escondido', path: '/destinazioni/messico/puerto-escondido' },
    { titolo: 'Pátzcuaro and Janitzio (variation)', path: '/destinazioni/messico/patzcuaro-janitzio' },
  ],
  consultate: 'Consulted on 2 December 2026. Event dates change every year: check the official channels before booking.',
  nonVerificato: [
    '2027 dates of the Mega Procesión de Catrinas and the Gran Desfile',
    'Programme of the San Agustín Etla muerteada (none published in 2026)',
    'Reopening of the climb up the Teotihuacán pyramids after April 2026',
    '2026 INAH prices of the Templo Mayor, Cholula, Mitla, Yagul and the Museo de las Culturas',
    '2026 prices of the Casa Azul, the Biblioteca Palafoxiana and the Centro Mexicano de la Tortuga',
    '2026 fares of ADO buses and Oaxaca airport transfers, and the Barranca Larga-Ventanilla toll',
    'State of Hierve el Agua at the end of 2026',
    'Phone numbers of the hospitals in Puebla and Puerto Escondido',
    'Names of hotels and restaurants: not recorded on the trip',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'chilango', titolo: 'Chilango, 2026 INAH fees (7 Jan 2026)', url: 'https://www.chilango.com/que-hacer/arte-y-cultura/precios-de-entrada-museos-cdmx-zonas-arqueologicas-del-pais-2026/' },
    { id: 'inah-teoti', titolo: 'INAH, Lugares: Teotihuacán archaeological zone', url: 'https://lugares.inah.gob.mx/en/fut-cultura/6731' },
    { id: 'poresto-teoti', titolo: 'Por Esto, Teotihuacán reopens after the shooting, Pyramid of the Moon closed (22 Apr 2026)', url: 'https://www.poresto.com/mexico/2026/4/22/reabre-teotihuacan-tras-balacera-con-fuerte-operativo-filas-largas-baja-afluencia-y-cierre-en-la-piramide-de-la-luna.amp.html' },
    { id: 'nmas-catrinas', titolo: 'N+, Mega Procesión de Catrinas on Sunday 25 Oct 2026', url: 'https://www.nmas.com.mx/ciudad-de-mexico/sociedad/a-que-hora-es-desfile-catrinas-por-donde-pasa-mega-procesion-cdmx-25-de-octubre-2026/' },
    { id: 'cdmx-desfile', titolo: 'Mexico City, Gran Desfile de Día de Muertos 2026', url: 'https://mexicocity.cdmx.gob.mx/?p=21852' },
    { id: 'frida', titolo: 'Museo Frida Kahlo, official tickets', url: 'https://boletos.museofridakahlo.org.mx/en/tickets/museo-frida-kahlo-cdmx' },
    { id: 'ado', titolo: 'ADO, buses', url: 'https://www.ado.com.mx/' },
    { id: 'abc', titolo: 'Centro Médico ABC, locations', url: 'https://centromedicoabc.com/en/foreign-patients' },
    { id: 'topdoctors-puebla', titolo: 'Topdoctors, Hospital Ángeles Puebla', url: 'https://www.topdoctors.mx/puebla-ciudad/centro/rosacea/gnp/' },
    { id: 'oax-library', titolo: 'Oaxaca Lending Library, emergency numbers', url: 'https://oaxlibrary.org/emergency-resources' },
    { id: 'angels-pe', titolo: 'Angels Initiative, Hospital General de Puerto Escondido', url: 'https://angels-initiative.com/content/hospital-general-de-puerto-escondido' },
  ],
}
