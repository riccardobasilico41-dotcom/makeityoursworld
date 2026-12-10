import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/california-road-trip.ts.
 *
 * PDF guide «California in 19 days». The story comes from
 * src/content/viaggi/75-california-road-trip.md; park fees, road conditions,
 * opening hours and contacts were checked on the web on 2 Nov 2026
 * (nps.gov, Caltrans, museum websites) and point to the sources at the end.
 *
 * The cards group several days in the same place (`fino` field).
 * Distances and times: OSRM on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Nominatim).
 */

export const guidaCalifornia: Guida = {
  slug: 'california-road-trip',
  tripSlug: 'california-road-trip',
  paese: 'United States',
  titolo: 'California',
  sottotitolo: 'Nineteen days by car on a loop from San Francisco: Yosemite, Sequoia, Death Valley, Joshua Tree, Los Angeles and Big Sur. Roads, parks, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'It is a loop of about 2,900 km that starts and ends in San Francisco: the Sierra Nevada with Yosemite and the sequoias, the desert of Death Valley and Joshua Tree, Los Angeles and the coast on Highway 1. We did it with friends, with a car picked up in San Francisco on the fourth day.',
    'In this guide you will find the legs with kilometres and times, the park fees (which changed a lot in 2026 for those who do not live in the United States), road conditions, museum opening hours and the numbers to keep with you.',
    'I rechecked everything in November 2026. Mountain roads and Highway 1 change from week to week: before each leg check nps.gov and Caltrans QuickMap.',
  ],
  cosaInPiu: [
    'Every leg with kilometres and driving times, every place with opening hours, ticket and a QR code for Google Maps',
    'The maths of the annual pass for non-residents, with the $100 surcharge introduced in 2026',
    'Status of Tioga Road, Glacier Point, Generals Highway and Highway 1 in early November 2026',
    'Consulates of Italy in San Francisco and Los Angeles with their emergency numbers, hospitals along the route',
    'Budget, packing list for mountains and desert, English phrasebook for the road',
  ],
  tappe: [
    { nome: 'San Francisco', gps: [37.78794, -122.40752], giorno: 'Days 1-3 · Days 18-19', etichetta: 'sinistra' },
    { nome: 'Yosemite Valley', gps: [37.74326, -119.59842], giorno: 'Days 4-6', etichetta: 'destra' },
    { nome: 'Oakhurst', gps: [37.33318, -119.65724], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Sequoia (Giant Forest)', gps: [36.58165, -118.75144], giorno: 'Days 7-8', etichetta: 'sopra' },
    { nome: 'Death Valley', gps: [36.46138, -116.86704], giorno: 'Days 9-10', etichetta: 'sotto' },
    { nome: 'Joshua Tree', gps: [34.13569, -116.05435], giorno: 'Days 11-12', etichetta: 'destra' },
    { nome: 'Palm Springs', gps: [33.82507, -116.62624], giorno: 'Day 13', etichetta: 'sotto' },
    { nome: 'Los Angeles', gps: [34.0089, -118.4974], giorno: 'Days 13-15', etichetta: 'sinistra' },
    { nome: 'Santa Barbara', gps: [34.40995, -119.6858], giorno: 'Day 16', etichetta: 'sinistra' },
    { nome: 'Cambria', gps: [35.55136, -121.08729], giorno: 'Day 16', etichetta: 'sinistra' },
    { nome: 'Big Sur', gps: [36.15782, -121.6724], giorno: 'Day 17', etichetta: 'sinistra' },
    { nome: 'Monterey', gps: [36.61809, -121.90167], giorno: 'Days 17-18', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 3,
      titolo: 'San Francisco without a car',
      paginaSito: '/destinazioni/california/san-francisco',
      racconto:
        'From the airport to the centre by BART, in half an hour. On the second day the Golden Gate on foot or by bike from the Presidio to Sausalito, back by ferry, and Alcatraz in the afternoon. On the third Muir Woods, then the Mission, Alamo Square, the Castro, the Powell-Hyde cable car and sunset at Lands End. We only picked up the car on the day we left for Yosemite.',
      tratte: [{ da: 'SFO Airport', a: 'Union Square', km: 23, minuti: 21, mezzo: 'BART', nelMioViaggio: 'about 30 minutes, $10-12' }],
      luoghi: [
        { nome: 'Golden Gate Bridge', gps: [37.81829, -122.47838], nota: 'Free on foot and by bike. By car the toll is only charged when entering the city, i.e. southbound: from 1 Jul 2026 $10.25 with FasTrak, $10.50 with an account linked to the licence plate, $11.25 by invoice. Rental cars charge it afterwards.', fonti: ['gg-pedaggio', 'osm'] },
        { nome: 'Alcatraz City Cruises, Pier 33', indirizzo: 'Pier 33, The Embarcadero', web: 'alcatrazcitycruises.com', gps: [37.8079, -122.40459], nota: 'The only authorised operator. Tickets sell out weeks ahead; refund if you cancel at least 72 hours before. Price to be checked when booking.', fonti: ['alcatraz', 'osm'] },
        { nome: 'Muir Woods National Monument', indirizzo: 'Mill Valley, Marin County', biglietto: '$15 from age 16 (covered by the annual pass), plus a compulsory parking or shuttle reservation on gomuirwoods.com', web: 'nps.gov/muwo', gps: [37.89639, -122.58022], fonti: ['muir', 'osm'] },
        { nome: 'Muni, cable cars and buses', biglietto: 'Cable car $9 per ride; bus $2.85 with Clipper, $3 in cash; day pass $5.70', web: 'sfmta.com', fonti: ['muni'] },
      ],
      mangiare: [],
      dormire: 'San Francisco, around Union Square, Nob Hill or North Beach. The hotel name is not in my documents.',
      nota: 'Viaggiare Sicuri (the Italian Foreign Ministry travel advisory) warns of break-ins in parked cars, especially in San Francisco: nothing on show, ever.',
    },
    {
      numero: 4,
      fino: 6,
      titolo: 'Yosemite',
      paginaSito: '/destinazioni/california/yosemite',
      racconto:
        'Car picked up, three and a half to four hours east to Big Oak Flat and the arrival at the Tunnel View viewpoint. The next day the Mist Trail up to Vernal Fall, starting before 8 for the car park, and the afternoon in the valley meadows. On the sixth day Glacier Point, if the road is open, and the sequoias of Mariposa Grove, then out of the park to the south, to Oakhurst.',
      tratte: [
        { da: 'San Francisco', a: 'Yosemite Valley', km: 300, minuti: 270, nelMioViaggio: '3.5-4 hours, heavy outbound traffic on Fridays' },
        { da: 'Yosemite Valley', a: 'Mariposa Grove', km: 58, minuti: 71 },
        { da: 'Mariposa Grove', a: 'Oakhurst', km: 30, minuti: 32 },
      ],
      luoghi: [
        { nome: 'Yosemite National Park', biglietto: '$35 per car for 7 days; plus $100 per person for non-residents from age 16, unless they have the annual pass. Card only', telefono: 'Information +1 209 372 0200', web: 'nps.gov/yose', nota: 'In 2026 the park no longer uses timed entry reservations.', fonti: ['yose-fee', 'yose-res', 'yose-cond'] },
        { nome: 'Yosemite Valley Lodge', indirizzo: '9004 Yosemite Lodge Dr', telefono: 'Travel Yosemite reservations +1 888 413 8869', web: 'travelyosemite.com', gps: [37.74326, -119.59842], nota: 'Also Curry Village and The Ahwahnee. The Wawona Hotel is listed as closed.', fonti: ['yose-lodge', 'osm'] },
        { nome: 'Glacier Point', gps: [37.73067, -119.57367], nota: 'Road usually open from late May to November. On 30 Oct 2026 it was already closed for snow, like Tioga Road.', fonti: ['yose-cond', 'osm'] },
        { nome: 'Mariposa Grove', gps: [37.50902, -119.60185], nota: 'Road reserved for vehicles with a disabled permit; for everyone else a free shuttle from the Welcome Plaza (roughly late April to November).', fonti: ['yose-cond', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in the valley or just outside (Mariposa, El Portal, Groveland), then Oakhurst or Fish Camp. Book months ahead.',
      nota: 'Food and toiletries in the bear lockers, never left in the car overnight. Do your grocery shopping outside the park.',
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Kings Canyon and Sequoia',
      paginaSito: '/destinazioni/california/sequoia',
      racconto:
        'South through Fresno, where you fill up, to General Grant Grove. On the eighth day the Giant Forest: the General Sherman, the Congress Trail among dozens of giant sequoias, the 350 steps of Moro Rock. In the afternoon down the Generals Highway, all hairpin bends, to Three Rivers.',
      tratte: [
        { da: 'Oakhurst', a: 'General Grant Grove', km: 161, minuti: 142 },
        { da: 'Grant Grove', a: 'General Sherman (Giant Forest)', km: 47, minuti: 55 },
        { da: 'Giant Forest', a: 'Three Rivers (Generals Highway)', km: 49, minuti: 94, nelMioViaggio: 'about an hour and a half of hairpin bends' },
      ],
      luoghi: [
        { nome: 'Sequoia & Kings Canyon National Parks', biglietto: '$35 per car for 7 days; plus $100 per person for non-residents from age 16', telefono: 'Information +1 559 565 3341', web: 'nps.gov/seki', nota: 'Ash Mountain and Big Stump entrances card only. The road to Cedar Grove closes for winter on 13 Nov 2026. Roadworks on the Generals Highway with waits of up to 30 minutes.', fonti: ['seki-fee', 'seki-cond'] },
        { nome: 'General Grant Tree', gps: [36.74806, -118.97111], fonti: ['osm'] },
        { nome: 'General Sherman Tree', gps: [36.58165, -118.75144], fonti: ['osm'] },
        { nome: 'Wuksachi Lodge · John Muir Lodge', telefono: 'Reservations +1 866 807 3598', web: 'visitsequoia.com', nota: 'The lodges inside the parks.', fonti: ['seki-lodge'] },
      ],
      mangiare: [],
      dormire: 'One night in the park lodges (Wuksachi or John Muir), one in Three Rivers.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Death Valley',
      paginaSito: '/destinazioni/california/death-valley',
      racconto:
        'Five to six hours skirting the Sierra from the south, via Lake Isabella and Ridgecrest, to Stovepipe Wells for sunset on the Mesquite Flat dunes. The next day sunrise at Zabriskie Point, Golden Canyon in the cool hours, Artists Drive, Badwater at 86 metres below sea level, and sunset from Dante\'s View.',
      tratte: [
        { da: 'Three Rivers', a: 'Stovepipe Wells', km: 439, minuti: 390, nelMioViaggio: '5-6 hours' },
        { da: 'Stovepipe Wells', a: 'Furnace Creek', km: 39, minuti: 34 },
      ],
      luoghi: [
        { nome: 'Death Valley National Park', biglietto: '$30 per car for 7 days, no surcharge for non-residents. Cashless: online on recreation.gov, at the visitor centre or at the machines', telefono: '+1 760 786 3200', web: 'nps.gov/deva', nota: 'On 1 Nov 2026 Darwin Falls Road and Beatty Cutoff were closed; Badwater, Artists Drive, Dante\'s View, Zabriskie and CA-190 were open.', fonti: ['deva-fee', 'deva-cond'] },
        { nome: 'Furnace Creek Visitor Center', gps: [36.46138, -116.86704], fonti: ['osm'] },
        { nome: 'Badwater Basin', gps: [36.22969, -116.76792], fonti: ['osm'] },
        { nome: 'The Inn and The Ranch at Death Valley', indirizzo: 'Furnace Creek, Death Valley CA 92328', telefono: '+1 800 236 7916', web: 'oasisatdeathvalley.com', fonti: ['oasis'] },
      ],
      mangiare: [],
      dormire: 'Stovepipe Wells or Furnace Creek, two nights.',
      nota: 'Fill up in Ridgecrest and carry 4 litres of water each in the car. From May to September no walks after 10.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Route 66 and Joshua Tree',
      paginaSito: '/destinazioni/california/joshua-tree',
      racconto:
        'The Mojave heading south-east: Shoshone, Baker, a stretch of Route 66 with the old motel in Amboy, then Twentynine Palms. On the twelfth day the park from north to south: Hidden Valley, Skull Rock, Keys View over the Coachella Valley, the Cholla Cactus Garden at sunset, and the stars at night.',
      tratte: [{ da: 'Furnace Creek', a: 'Twentynine Palms', km: 382, minuti: 340, nelMioViaggio: '4.5-5 hours via Amboy' }],
      luoghi: [
        { nome: 'Joshua Tree National Park', biglietto: '$30 per car for 7 days, no surcharge for non-residents', web: 'nps.gov/jotr', nota: 'North and West entrances card only. Print or save the pass beforehand: there is no phone signal in the park.', fonti: ['jotr-fee'] },
        { nome: 'Keys View', gps: [33.9264, -116.18723], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in Twentynine Palms, Joshua Tree or Yucca Valley.',
      nota: 'On Route 66 there are very few petrol stations: fill up in Baker. Keep away from the cholla: the spines come off at the slightest touch.',
    },
    {
      numero: 13,
      fino: 15,
      titolo: 'Palm Springs and Los Angeles',
      paginaSito: '/destinazioni/california/los-angeles',
      racconto:
        'The Palm Springs cable car climbs from the desert to the pines of San Jacinto in ten minutes; then the motorway to Los Angeles. On the fourteenth day the Getty Center, Hollywood and sunset at Griffith Observatory. On the fifteenth the seaside: Santa Monica, by bike to Venice, then the Pacific Coast Highway to Malibu and El Matador Beach.',
      tratte: [
        { da: 'Twentynine Palms', a: 'Palm Springs Aerial Tramway', km: 82, minuti: 81 },
        { da: 'Palm Springs', a: 'Santa Monica', km: 201, minuti: 153, nelMioViaggio: '2-3 hours, avoid the afternoon' },
      ],
      luoghi: [
        { nome: 'Palm Springs Aerial Tramway', indirizzo: '1 Tram Way, Palm Springs 92262', biglietto: 'Adults $36.95, children 3-10 $20.95, over 65 $33.95 (including a $2 online fee)', telefono: '+1 888 515 8726', web: 'pstramway.com', gps: [33.82507, -116.62624], fonti: ['tram-ps', 'osm'] },
        { nome: 'Getty Center', indirizzo: '1200 Getty Center Dr, Los Angeles 90049', orari: 'Tue-Fri and Sun 10:00-18:30, Sat 10:00-21:00, closed on Mondays', biglietto: 'Free with a compulsory timed reservation; parking $25 ($15 after 15:00, $10 after 18:00), card only', telefono: '+1 310 440 7300', web: 'getty.edu', gps: [34.07702, -118.47401], fonti: ['getty', 'osm'] },
        { nome: 'Griffith Observatory', indirizzo: '2800 E Observatory Rd, Los Angeles 90027', orari: 'Tue-Fri 12:00-22:00, Sat-Sun 10:00-22:00, closed on Mondays', biglietto: 'Free; paid parking, often full at sunset', telefono: '+1 213 473 0800', gps: [34.11822, -118.30029], fonti: ['griffith', 'osm'] },
        { nome: 'Getty Villa', indirizzo: '17985 Pacific Coast Hwy, Pacific Palisades', orari: '10:00-17:00, closed on Tuesdays', biglietto: 'Free with a timed reservation; parking $25', fonti: ['getty-villa'] },
        { nome: 'Warner Bros. Studio Tour', indirizzo: '3400 Warner Blvd, Burbank 91505', telefono: '+1 818 977 8687', web: 'wbstudiotour.com', nota: 'Price not verified.', fonti: ['wb'] },
        { nome: 'Santa Monica Pier', gps: [34.0089, -118.4974], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Grand Central Market', cosa: 'Covered market in Downtown, lots of stalls', indirizzo: '317 S Broadway, Los Angeles 90013', web: 'grandcentralmarket.com', stato: 'non-provato', avviso: 'Open 08:00-21:00; each stall has its own hours.', fonti: ['gcm'] },
      ],
      dormire: 'Three nights between Santa Monica and West Hollywood. Hotel parking $35-60 a night.',
      nota: 'In beach car parks leave nothing on show.',
    },
    {
      numero: 16,
      titolo: 'Santa Barbara and the coast to Cambria',
      racconto:
        'Santa Barbara, white with red roofs: the Spanish mission and the Stearns Wharf pier. Then Highway 101 and Highway 1 to San Simeon, with Hearst Castle and the Piedras Blancas elephant seal colony, which you can watch for free from a boardwalk.',
      tratte: [
        { da: 'Santa Monica', a: 'Santa Barbara', km: 150, minuti: 114 },
        { da: 'Santa Barbara', a: 'Hearst Castle (San Simeon)', km: 228, minuti: 211 },
        { da: 'Hearst Castle', a: 'Cambria', km: 24, minuti: 47 },
      ],
      luoghi: [
        { nome: 'Stearns Wharf', gps: [34.40995, -119.6858], fonti: ['osm'] },
        { nome: 'Hearst Castle', indirizzo: '750 Hearst Castle Rd, San Simeon CA 93452', telefono: 'Reservations +1 800 444 4445 (ReserveCalifornia)', web: 'hearstcastle.org', gps: [35.68493, -121.16987], nota: 'Grand Rooms Tour to be booked; price to be checked.', fonti: ['hearst', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Cambria or San Simeon.',
    },
    {
      numero: 17,
      titolo: 'Big Sur on Highway 1',
      paginaSito: '/destinazioni/california/big-sur',
      racconto:
        'About 150 km of cliffs above the ocean to take slowly, six to seven hours with the stops: Ragged Point, McWay Falls in Julia Pfeiffer Burns, the purple sand of Pfeiffer Beach, the Bixby Creek bridge and Point Lobos with seals and otters.',
      tratte: [
        { da: 'Cambria', a: 'Point Lobos', km: 157, minuti: 147, nelMioViaggio: '6-7 hours with the stops' },
        { da: 'Point Lobos', a: 'Monterey', km: 15, minuti: 22 },
      ],
      luoghi: [
        { nome: 'Highway 1, road conditions', nota: 'On 2 Nov 2026 no full closures, but alternating one-way traffic at Mud Creek (weekdays 06:30-12:00, until 13 Nov), between Point Sur and Big Sur (24 hours, until 31 Dec) and at Rocky Creek Bridge (24 hours, until 30 Nov). Check Caltrans QuickMap in the morning.', fonti: ['hwy1'] },
        { nome: 'McWay Falls', gps: [36.15782, -121.6724], fonti: ['osm'] },
        { nome: 'Bixby Creek Bridge', gps: [36.37159, -121.90193], nota: 'Stop only in the marked turnouts, never on a bend.', fonti: ['osm'] },
        { nome: 'Point Lobos State Natural Reserve', indirizzo: 'Route 1, 3 miles south of Carmel', orari: '08:00-19:00, last entry 18:30', biglietto: '$10 per car', telefono: '+1 831 624 4909', gps: [36.51473, -121.94279], fonti: ['lobos', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Monterey or Carmel. In Big Sur the few lodges cost over $300-400.',
      nota: 'Fill up in Cambria: along Big Sur petrol stations are few and expensive.',
    },
    {
      numero: 18,
      fino: 19,
      titolo: 'Monterey, Carmel and the way back',
      racconto:
        'In the morning the Monterey Bay Aquarium, with the kelp forest and the otters. Then Carmel-by-the-Sea and the 17-Mile Drive. In the afternoon a good two hours to San Francisco: car returned at the airport and a night near SFO. The next day the flight.',
      tratte: [{ da: 'Monterey', a: 'SFO Airport', km: 165, minuti: 129 }],
      luoghi: [
        { nome: 'Monterey Bay Aquarium', indirizzo: '886 Cannery Row, Monterey', biglietto: 'Adults 18-69 $65, ages 5-17 $50, under 5 free', telefono: '+1 831 648 4800', web: 'montereybayaquarium.org', gps: [36.61809, -121.90167], fonti: ['aquarium', 'osm'] },
        { nome: '17-Mile Drive', nota: 'Toll per car ($12.50 on my trip, not rechecked).', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Near SFO airport on the last night.',
      nota: 'Fill up before returning the car and check the tolls charged. For international flights be at the airport three hours before.',
    },
  ],
  mappa: {
    percorso: ['San Francisco', 'Yosemite', 'Oakhurst', 'Sequoia', 'Death Valley', 'Joshua Tree', 'Palm Springs', 'Los Angeles', 'Santa Barbara', 'Cambria', 'Big Sur', 'Monterey'],
    ritorno: ['Monterey', 'San Francisco'],
    legenda: 'Solid line: the loop, clockwise. Dashed: back to San Francisco.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). In the mountains, on Highway 1 and around Los Angeles add 25-30% plus the stops.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'America the Beautiful',
    titolo: 'Annual pass: is it worth it?',
    occhiello: 'The first decision',
    calcoloTitolo: 'The maths for one car with two foreign adults ($)',
    esito: 'With two adults the pass costs $250 against $560 in single tickets: it pays for itself with Yosemite and Sequoia alone.',
    regola:
      'Since 2026 Yosemite and Sequoia-Kings Canyon charge $100 extra to every non-resident visitor from age 16, on top of the car entry. The America the Beautiful annual pass for non-residents costs $250 and cancels the surcharge; the one for residents costs $80. Death Valley and Joshua Tree have no surcharge. Muir Woods ($15) is covered by the pass.',
    scenari: [
      { situazione: 'You visit Yosemite and Sequoia', scelta: 'Annual pass: these two alone pay for it' },
      { situazione: 'You skip the Sierra and only do desert and coast', scelta: 'Single tickets: Death Valley and Joshua Tree cost $30 per car' },
      { situazione: 'You add Zion or the Grand Canyon', scelta: 'Annual pass, all the more so' },
    ],
    calcolo: [
      { voce: 'Yosemite, car', senzaPass: 35, conPass: 0 },
      { voce: 'Yosemite, surcharge for 2 people', senzaPass: 200, conPass: 0 },
      { voce: 'Sequoia, car', senzaPass: 35, conPass: 0 },
      { voce: 'Sequoia, surcharge for 2 people', senzaPass: 200, conPass: 0 },
      { voce: 'Death Valley', senzaPass: 30, conPass: 0 },
      { voce: 'Joshua Tree', senzaPass: 30, conPass: 0 },
      { voce: 'Muir Woods, 2 people', senzaPass: 30, conPass: 0 },
      { voce: 'Non-resident pass', senzaPass: 0, conPass: 250 },
    ],
    fonti: ['yose-fee', 'seki-fee', 'deva-fee', 'jotr-fee', 'muir'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and car',
      righe: [
        { voce: 'ESTA', valore: 'Required for Italian citizens. $40.62 from 16 Oct 2026, valid for 2 years or until the passport expires. Only on esta.cbp.dhs.gov.', fonti: ['esta'] },
        { voce: 'Car', valore: 'Pick it up only when you leave San Francisco: in the city it costs you in parking and break-in risk. Full insurance and the driver\'s credit card.' },
        { voce: 'Health insurance', valore: 'Essential: healthcare is excellent but very expensive.', fonti: ['vs'] },
        { voce: 'Roads', valore: 'Before each leg: nps.gov for the parks, Caltrans QuickMap for Highway 1, Tioga and mountain passes.', fonti: ['hwy1', 'tioga'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'US dollar. At the end of October 2026 €1 ≈ $1.12.', fonti: ['bce'] },
        { voce: 'Cashless', valore: 'Park entrances accept almost only cards and phone payments.', fonti: ['yose-fee', 'deva-fee'] },
        { voce: 'Taxes and tips', valore: 'Allow 25-30% extra on almost every bill.' },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Coverage', valore: 'None on many stretches of the Sierra, the desert and Big Sur: offline maps and park passes saved beforehand.' },
        { voce: 'Power', valore: '120 V, type A and B sockets: Italian plugs need an adapter.', fonti: ['prese'] },
        { voce: 'Time zone', valore: 'Nine hours behind Italian time.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety and nature',
      righe: [
        { voce: 'Car break-ins', valore: 'Frequent, especially in San Francisco and in viewpoint car parks.', fonti: ['vs'] },
        { voce: 'Wildfires', valore: 'From August to November on the West Coast: they can close roads and parks.', fonti: ['vs'] },
        { voce: 'Bears', valore: 'In Yosemite and Sequoia food goes in the bear lockers.' },
        { voce: 'Heat', valore: 'In Death Valley water in the car and walks only at dawn.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (police, ambulance, fire brigade)', valore: '911', fonti: ['vs'] },
      { voce: 'Yosemite, information', valore: '+1 209 372 0200', fonti: ['yose-cond'] },
      { voce: 'Sequoia & Kings Canyon, information', valore: '+1 559 565 3341', fonti: ['seki-cond'] },
      { voce: 'Death Valley, information', valore: '+1 760 786 3200', fonti: ['deva-fee'] },
    ],
    ambasciata: [
      { nome: 'Consulate General of Italy in San Francisco', cosa: 'Northern California (San Francisco, Yosemite)', indirizzo: '2590 Webster St, San Francisco CA 94115', telefono: '+1 415 292 9200 · it.sanfrancisco@esteri.it', stato: 'ufficiale', fonti: ['cg-sf'] },
      { nome: 'San Francisco Consulate, emergency number', cosa: 'Serious emergencies of Italian citizens only', telefono: '+1 415 999 0094', stato: 'ufficiale', fonti: ['cg-sf'] },
      { nome: 'Consulate General of Italy in Los Angeles', cosa: 'Southern California', indirizzo: '12424 Wilshire Blvd, Suite 1400, Los Angeles CA 90025', telefono: '+1 310 820 0622 · emergencies +1 310 433 5422 · consolato.losangeles@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Zuckerberg San Francisco General Hospital', cosa: 'San Francisco, trauma centre', indirizzo: '1001 Potrero Ave, San Francisco CA 94110', telefono: '+1 628 206 8000', stato: 'ufficiale', fonti: ['zsfg'] },
      { nome: 'Kaweah Health Medical Center', cosa: 'Visalia, the closest to Sequoia', telefono: '+1 559 624 2000', stato: 'ufficiale', avviso: 'Address not verified.', fonti: ['kaweah'] },
      { nome: 'Southern Inyo Hospital', cosa: 'Lone Pine, west side of Death Valley; 24-hour A&E (emergency department)', indirizzo: '501 E Locust St, Lone Pine CA 93545', telefono: '+1 760 876 5501', stato: 'ufficiale', fonti: ['sihd'] },
      { nome: 'Desert Regional Medical Center', cosa: 'Palm Springs, trauma centre', indirizzo: '1150 N Indian Canyon Dr, Palm Springs', stato: 'ufficiale', avviso: 'Phone number not verified.', fonti: ['desert'] },
      { nome: 'Cedars-Sinai Medical Center', cosa: 'Los Angeles, trauma centre', indirizzo: '8700 Beverly Blvd, Los Angeles', stato: 'ufficiale', avviso: 'Phone number not verified.', fonti: ['cedars'] },
      { nome: 'Community Hospital of the Monterey Peninsula', cosa: 'Monterey', indirizzo: '23625 Holman Hwy, Monterey', stato: 'ufficiale', avviso: 'Phone number not verified.', fonti: ['chomp'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parks and roads',
      voci: [
        { nome: 'National Park Service', cosa: 'Fees, conditions and closures for all parks', web: 'nps.gov', stato: 'ufficiale', fonti: ['yose-fee'] },
        { nome: 'Caltrans QuickMap', cosa: 'State highway conditions (Highway 1, 120, 190)', web: 'quickmap.dot.ca.gov · roads.dot.ca.gov', stato: 'ufficiale', fonti: ['hwy1', 'tioga'] },
        { nome: 'Recreation.gov', cosa: 'Digital passes and campgrounds', web: 'recreation.gov', stato: 'ufficiale', fonti: ['deva-fee'] },
        { nome: 'Travel Yosemite (Aramark)', cosa: 'Accommodation inside Yosemite', telefono: '+1 888 413 8869', web: 'travelyosemite.com', stato: 'ufficiale', fonti: ['yose-lodge'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-San Francisco' },
      { voce: 'ESTA', costo: '$40.62' },
      { voce: 'Car for 16 days with insurance', costo: '$450-750', nota: 'each, for two' },
      { voce: 'Fuel, about 2,900 km', costo: '$200-280', nota: 'each, for two' },
      { voce: 'Non-resident annual pass', costo: '$250', nota: 'per car' },
      { voce: 'Accommodation', costo: '$160-300', nota: 'per room per night' },
      { voce: 'Meals', costo: '$60-100', nota: 'per person per day' },
      { voce: 'Palm Springs cable car', costo: '$36.95' },
      { voce: 'Monterey Bay Aquarium', costo: '$65' },
      { voce: 'Point Lobos', costo: '$10', nota: 'per car' },
      { voce: 'Getty parking', costo: '$25' },
      { voce: 'Alcatraz, Hearst Castle, Warner Bros.' },
      { voce: 'City parking', costo: '$100-200', nota: 'each' },
    ],
    nota: 'Rough cost of the trip: €3,200-5,400 per person for two travelling together, flights excluded. Fees are the official ones of November 2026.',
    cambio: 'Reference exchange rate: €1 ≈ $1.12 (ECB, 30 Oct 2026).',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport and ESTA receipt', 'Italian driving licence', 'Driver\'s credit card', 'Park pass printed or saved', 'Health insurance policy', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Layers: you go from zero degrees at altitude to over thirty in the desert', 'Waterproof jacket for the Mist Trail', 'Hiking boots with a good sole', 'Wide-brimmed hat', 'Sweatshirt for the coastal fog'] },
    { gruppo: 'In the car', voci: ['4 litres of water each for the desert', 'Cool bag for groceries', 'Offline maps of the whole route', 'Phone cable and mount', 'Binoculars for climbers and otters'] },
    { gruppo: 'Tech and health', voci: ['Adapter for type A/B sockets', 'Sunscreen and lip balm', 'Head torch for the stars at Joshua Tree', 'Personal medicines'] },
  ],
  lingua: {
    nome: 'American English, for the road',
    pronuncia: 'Phrases in American English for practical situations, with the situation they are for on the left.',
  },
  frasario: [
    {
      gruppo: 'In the car and in the parks',
      frasi: [
        { it: 'Asking if the road is open', loc: 'Is the road open?' },
        { it: 'Looking for fuel', loc: 'Where\'s the nearest gas station?' },
        { it: 'Filling up the tank', loc: 'Fill it up, please' },
        { it: 'Showing your annual pass', loc: 'I have the annual pass' },
        { it: 'Asking about a trail', loc: 'Is the trail hard?' },
        { it: 'Looking for the bear lockers', loc: 'Where are the bear lockers?' },
      ],
    },
    {
      gruppo: 'Lodging and eating out',
      frasi: [
        { it: 'Checking in', loc: 'I have a reservation' },
        { it: 'Asking about parking', loc: 'Is parking included?' },
        { it: 'Asking for the bill', loc: 'The check, please' },
        { it: 'Is service included?', loc: 'Is the tip included?' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Calling for help', loc: 'Help!' },
        { it: 'Asking for an ambulance', loc: 'Call an ambulance, please' },
        { it: 'Reporting a car break-in', loc: 'Someone broke into my car' },
        { it: 'Lost on a trail', loc: 'I\'m lost on the trail' },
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
    { titolo: 'The trip: California in 19 days', path: '/viaggi/california-road-trip' },
    { titolo: 'California, the overview', path: '/destinazioni/california' },
    { titolo: 'Yosemite', path: '/destinazioni/california/yosemite' },
    { titolo: 'Death Valley', path: '/destinazioni/california/death-valley' },
    { titolo: 'Big Sur', path: '/destinazioni/california/big-sur' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Mountain roads and Highway 1 change from one day to the next: check nps.gov and Caltrans before setting off.',
  nonVerificato: [
    'Prices of Alcatraz, Hearst Castle (Grand Rooms Tour), Warner Bros. Studio Tour and 17-Mile Drive',
    'Opening hours of the park visitor centres',
    'Hospitals in Mariposa and Pahrump; phone numbers of Desert Regional, Cedars-Sinai and Community Hospital in Monterey; address of Kaweah',
    'Griffith Observatory parking rate and Muir Woods reservation fee',
    'Hotel names: they are not in my documents',
  ],
  fonti: [
    { id: 'esta', titolo: 'CBP, ESTA', url: 'https://esta.cbp.dhs.gov/' },
    { id: 'vs', titolo: 'Viaggiare Sicuri (Italian Foreign Ministry), United States page', url: 'https://www.viaggiaresicuri.it/find-country/country/USA' },
    { id: 'cg-sf', titolo: 'Consulate General of Italy in San Francisco, emergency numbers', url: 'https://conssanfrancisco.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'bce', titolo: 'ECB, EUR/USD reference rates', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html' },
    { id: 'prese', titolo: 'Remitly, electrical sockets', url: 'https://www.remitly.com/blog/technology/electrical-outlets-in-italy/' },
    { id: 'yose-fee', titolo: 'NPS, Yosemite, fees', url: 'https://www.nps.gov/yose/planyourvisit/fees.htm' },
    { id: 'yose-res', titolo: 'NPS, Yosemite, 2026 reservations', url: 'https://www.nps.gov/yose/planyourvisit/reservations.htm' },
    { id: 'yose-cond', titolo: 'NPS, Yosemite, road conditions', url: 'https://www.nps.gov/yose/planyourvisit/conditions.htm' },
    { id: 'yose-lodge', titolo: 'Travel Yosemite, lodging', url: 'https://www.travelyosemite.com/lodging/' },
    { id: 'tioga', titolo: 'Caltrans, Highway 120', url: 'https://roads.dot.ca.gov/roadscell.php?roadnumber=120' },
    { id: 'seki-fee', titolo: 'NPS, Sequoia & Kings Canyon, fees', url: 'https://www.nps.gov/seki/planyourvisit/fees.htm' },
    { id: 'seki-cond', titolo: 'NPS, Sequoia & Kings Canyon, conditions', url: 'https://www.nps.gov/seki/planyourvisit/conditions.htm' },
    { id: 'seki-lodge', titolo: 'Visit Sequoia, lodges', url: 'https://www.visitsequoia.com/' },
    { id: 'deva-fee', titolo: 'NPS, Death Valley, fees', url: 'https://www.nps.gov/deva/planyourvisit/fees.htm' },
    { id: 'deva-cond', titolo: 'NPS, Death Valley, conditions', url: 'https://www.nps.gov/deva/planyourvisit/conditions.htm' },
    { id: 'jotr-fee', titolo: 'NPS, Joshua Tree, fees', url: 'https://www.nps.gov/jotr/planyourvisit/fees.htm' },
    { id: 'muir', titolo: 'NPS, Muir Woods, fees', url: 'https://www.nps.gov/muwo/planyourvisit/fees.htm' },
    { id: 'gg-pedaggio', titolo: 'Golden Gate Bridge, tolls from 1 Jul 2026', url: 'https://www.goldengate.org/golden-gate-bridge-toll-rates-increase-july-1-2026/' },
    { id: 'muni', titolo: 'SFMTA, Muni fares', url: 'https://www.sfmta.com/getting-around/muni/fares' },
    { id: 'alcatraz', titolo: 'Alcatraz City Cruises', url: 'https://alcatrazcitycruises.com/tickets/' },
    { id: 'tram-ps', titolo: 'Palm Springs Aerial Tramway, tickets', url: 'https://pstramway.com/tickets/' },
    { id: 'getty', titolo: 'Getty Center, visit', url: 'https://www.getty.edu/visit/center/' },
    { id: 'getty-villa', titolo: 'Getty Villa, visit', url: 'https://www.getty.edu/visit/villa/' },
    { id: 'griffith', titolo: 'Griffith Observatory, visit', url: 'https://griffithobservatory.lacity.gov/visit/' },
    { id: 'wb', titolo: 'Warner Bros. Studio Tour Hollywood', url: 'https://www.wbstudiotour.com/' },
    { id: 'gcm', titolo: 'Grand Central Market', url: 'https://www.grandcentralmarket.com/' },
    { id: 'hearst', titolo: 'Hearst Castle, Grand Rooms Tour', url: 'https://hearstcastle.org/tours/grand-rooms-tour/' },
    { id: 'hwy1', titolo: 'Caltrans, Highway 1', url: 'https://roads.dot.ca.gov/roadscell.php?roadnumber=1' },
    { id: 'lobos', titolo: 'California State Parks, Point Lobos', url: 'https://www.parks.ca.gov/?page_id=571' },
    { id: 'aquarium', titolo: 'Monterey Bay Aquarium, visit', url: 'https://www.montereybayaquarium.org/visit' },
    { id: 'oasis', titolo: 'The Oasis at Death Valley', url: 'https://www.oasisatdeathvalley.com/' },
    { id: 'zsfg', titolo: 'Zuckerberg San Francisco General', url: 'https://zuckerbergsanfranciscogeneral.org/' },
    { id: 'kaweah', titolo: 'Kaweah Health', url: 'https://www.kaweahhealth.org/' },
    { id: 'sihd', titolo: 'Southern Inyo Healthcare District', url: 'https://www.sihd.org/' },
    { id: 'desert', titolo: 'Wikipedia, Desert Regional Medical Center', url: 'https://en.wikipedia.org/wiki/Desert_Regional_Medical_Center' },
    { id: 'cedars', titolo: 'Wikipedia, Cedars-Sinai Medical Center', url: 'https://en.wikipedia.org/wiki/Cedars-Sinai_Medical_Center' },
    { id: 'chomp', titolo: 'Wikipedia, Community Hospital of the Monterey Peninsula', url: 'https://en.wikipedia.org/wiki/Community_Hospital_of_the_Monterey_Peninsula' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
  ],
}
