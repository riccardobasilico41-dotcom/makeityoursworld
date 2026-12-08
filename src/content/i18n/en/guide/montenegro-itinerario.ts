import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/montenegro-itinerario.ts.
 *
 * PDF guide «Montenegro in 10 days». The story comes from
 * src/content/viaggi/70-montenegro-itinerario.md. The trip is Rick's (confirmed),
 * but the text is in guide voice and the diary memories are not yet noted down:
 * here the days stay impersonal.
 *
 * Check of 2 Dec 2026:
 * - Entry, registration, tourist tax, driving, borders, health, emergencies and
 *   embassy: Viaggiare Sicuri, Montenegro page (updated 21 Aug 2026).
 * - National parks: official price lists on nparkovi.me (Durmitor, Skadar, Lovćen).
 * - Njegoš Mausoleum, Cetinje and Njeguši museums: National Museum (narodnimuzej.me).
 * - Hospitals: Czech Foreign Ministry (KCCG) and UK government list (updated 23 Jun 2025).
 * Prices of the Kotor walls, the Kamenari ferry, boats and rafting: only
 * unofficial sources, marked as indicative and listed in `nonVerificato`.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Coordinates: the site's
 * destination pages (OpenStreetMap data); Nominatim was not responding on the day of the check.
 */

export const guidaMontenegroItinerario: Guida = {
  slug: 'montenegro-itinerario',
  tripSlug: 'montenegro-itinerario',
  paese: 'Montenegro',
  titolo: 'Montenegro',
  sottotitolo: 'Ten days by car from the Bay of Kotor to the Durmitor: Kotor, Perast, Lovćen, Budva, Lake Skadar, Ostrog and the Tara canyon.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Montenegro is roughly the size of the Italian region of Abruzzo, and in ten days you cross it from the sea to the mountains without ever driving more than three hours in a row. This tour starts from the Bay of Kotor, climbs Lovćen, drops down to the Budva riviera, passes Lake Skadar and the Ostrog monastery and ends among the lakes of the Durmitor and the Tara canyon, with the flight home from Podgorica.',
    'Here you will find the legs with kilometres and times, the places with opening hours, tickets and coordinates, the driving and border rules, guest registration and the tourist tax, the emergency numbers, the embassy and the hospitals.',
    'Montenegro uses the euro but is neither in the European Union nor in the Schengen area: for travellers from Italy, roaming does not work as it does at home and the European health insurance card does not cover you. Rules and prices were rechecked on 2 Dec 2026; where a figure has no official source, we say so.',
  ],
  cosaInPiu: [
    'A page for every stop with kilometres, driving times, GPS coordinates and a QR code to the website page',
    'Passport or CIE (Italian electronic ID card): with the ID card you can stay 30 days at most. Guest registration, tourist tax and fines',
    'The official 2026 national park price lists: Lovćen 3 €, Skadar 5 €, Durmitor 5 €, with parking, boats and organised tours',
    'Croatian border: no EES registration for Italian citizens, but summer queues of 4 to 7 hours',
    'Rental car: green card, original registration document, mandatory equipment and what happens in an accident',
    'Embassy in Podgorica with the emergency mobile, hospitals and useful numbers',
    'Montenegrin phrasebook with pronunciation',
  ],
  tappe: [
    { nome: 'Kotor', gps: [42.4247, 18.7712], giorno: 'Days 1-3', etichetta: 'sinistra' },
    { nome: 'Perast', gps: [42.4869, 18.6992], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Cetinje · Lovćen', gps: [42.3894, 18.9247], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Budva · Petrovac', gps: [42.2783, 18.838], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Virpazar · Skadar', gps: [42.2444, 19.0903], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Ostrog', gps: [42.675, 19.0292], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Žabljak · Durmitor', gps: [43.1544, 19.1233], giorno: 'Days 7-8', etichetta: 'sinistra' },
    { nome: 'Tara bridge', gps: [43.1504, 19.2952], giorno: 'Day 9', etichetta: 'destra' },
    { nome: 'Podgorica', gps: [42.4411, 19.2636], giorno: 'Days 9-10', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Kotor: the old town and the walls',
      paginaSito: '/destinazioni/montenegro/bocche-di-cattaro',
      racconto:
        'You land at Tivat, ten minutes from Kotor, or at Podgorica, an hour and a half away, and pick up the car at the airport. The first evening is for the old town, enclosed within the Venetian walls: you enter through the Sea Gate and wander without a map as far as the Cathedral of St Tryphon, once the cruise ships have left. On the second day you climb the walls and the Fortress of St John early in the morning, before the heat: about 1,350 steps and 260 metres of ascent, with no shade. Late in the morning the churches of St Luke and St Nicholas, the Square of Arms and the Flour Square, the Maritime Museum; the afternoon at the sea in Dobrota, among the sea captains\' palaces.',
      tratte: [
        { da: 'Tivat Airport (TIV)', a: 'Kotor', km: 7, minuti: 9, nelMioViaggio: 'about 15 minutes' },
        { da: 'Podgorica Airport (TGD)', a: 'Kotor', km: 75, minuti: 95, nelMioViaggio: 'about 1 hour and a half' },
      ],
      luoghi: [
        { nome: 'Kotor old town', indirizzo: 'Main entrance through the Sea Gate (Morska vrata), Kotor', orari: 'Always open', biglietto: 'Free entry', gps: [42.4249, 18.7698], nota: 'UNESCO World Heritage Site. On days with the most cruise landings the alleys fill up around midday: better early in the morning or after 18:00.', fonti: ['coord'] },
        { nome: 'Walls and Fortress of St John', indirizzo: 'Climb from Kotor old town', orari: 'In season roughly 8:00-20:00 (April-October)', biglietto: 'About 15 € in season, cash', gps: [42.4236, 18.7719], nota: 'Enter only through the official entrances: in 2026 the municipality closed the unofficial gaps in the walls. Closed shoes and water. Price and hours from 2026 guidebooks, not from an official price list.', fonti: ['coord'] },
        { nome: 'Cathedral of St Tryphon', indirizzo: 'Trg Svetog Tripuna, Kotor old town', biglietto: 'About 4 €, cash', gps: [42.4243, 18.7714], nota: 'Consecrated in 1166. Upstairs, the treasury with the reliquaries.', fonti: ['coord'] },
        { nome: 'St Luke and St Nicholas', indirizzo: 'Trg Svetog Luke, Kotor old town', biglietto: 'Free entry', gps: [42.4255, 18.7712], fonti: ['coord'] },
        { nome: 'Dobrota', indirizzo: 'North shore of the bay, on foot from the old town', gps: [42.4542, 18.7683], nota: 'Eighteenth-century sea captains\' palaces, small beaches and jetties.', fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Konobas of the old town and the Dobrota seafront', cosa: 'Grilled fish, black risotto, Bay of Kotor mussels alla buzara, vranac red wine. Fish is often charged by the kilo: ask for the weight and price before ordering.', indirizzo: 'Kotor and Dobrota', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: [] },
      ],
      dormire: 'Kotor for two nights, or rather three with the tour of the bay: in the old town for the atmosphere but with no car and with bar noise in summer, in Dobrota, Muo or Prčanj for peace and quiet and parking. Roughly 40-70 € for a double in the budget range, 80-150 € in the mid range.',
      nota: 'Car parks around the walls are expensive and full in summer. Check the cruise ship calendar on the Port of Kotor website before fixing the days for Kotor and Perast.',
      costiNoti: ['Walls and fortress: about 15 € in season, cash', 'Cathedral of St Tryphon: about 4 €', 'Taxi Tivat-Kotor: about 15-20 €; Podgorica-Kotor 60-80 € (indicative, from the trip)'],
    },
    {
      numero: 3,
      titolo: 'Perast, Our Lady of the Rocks and the tour of the bay',
      paginaSito: '/destinazioni/montenegro/bocche-di-cattaro',
      racconto:
        'Twelve kilometres along the shore to Perast, a one-street baroque village built by the families of captains in the service of Venice. In front of it are two islets: St George, with the monastery among the cypresses, which you look at from the boat, and Our Lady of the Rocks, the artificial island made by throwing stones and sunken hulls into the sea, with the church full of sailors\' votive offerings. Boats leave from the seafront. In the afternoon you carry on by car: the Roman mosaics of Risan, the Verige narrows and the Kamenari-Lepetane ferry, a five-minute crossing, to Tivat and Porto Montenegro. Back to Kotor along the other shore.',
      tratte: [
        { da: 'Kotor', a: 'Perast', km: 14, minuti: 22 },
        { da: 'Perast', a: 'Risan', km: 4, minuti: 6 },
        { da: 'Risan', a: 'Kamenari (ferry)', km: 13, minuti: 23 },
        { da: 'Kamenari', a: 'Lepetane', km: 1, minuti: 5, mezzo: 'ferry (straight line)', nelMioViaggio: 'about a 5-minute crossing' },
        { da: 'Lepetane', a: 'Tivat', km: 5, minuti: 7 },
        { da: 'Tivat', a: 'Kotor', km: 12, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Perast', indirizzo: 'Perast, Kotor', gps: [42.4869, 18.6992], nota: 'Leave the car in the car parks at the entrance to the village.', fonti: ['coord'] },
        { nome: 'Our Lady of the Rocks (Gospa od Škrpjela)', indirizzo: 'Islet in front of Perast', biglietto: 'Boat about 5 € return; small donation for the church museum', gps: [42.4867, 18.6889], nota: 'Agree the boat price before getting on, outward and return together. Every 22 July the Fašinada brings more stones to the island.', fonti: ['coord'] },
        { nome: 'Roman mosaics of Risan', indirizzo: 'Risan, on the Kotor-Herceg Novi road', orari: 'Tuesday-Sunday 10:00-16:00; closed on Mondays, all of January, at Orthodox Easter, on 1 May and on 13-14 November', biglietto: '6 €, under 12s 4 €; combined ticket with the Perast Museum 12 €', web: 'muzejikotor.me', gps: [42.5147, 18.695], fonti: ['muzeji-kotor', 'coord'] },
        { nome: 'Kamenari-Lepetane ferry', indirizzo: 'Boarding at Kamenari (coast road) or at Lepetane (Tivat shore)', orari: 'Day and night', biglietto: 'About 5 € per car, foot passengers free, pay on board', gps: [42.4653, 18.6858], nota: 'Long queues on summer afternoons. Fare not published online by the operator.', fonti: ['coord'] },
        { nome: 'Tivat and Porto Montenegro', indirizzo: 'Tivat', gps: [42.4333, 18.6917], fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Kotor, Dobrota or Muo, third night.',
      costiNoti: ['Boat to Our Lady of the Rocks: about 5 € per person return', 'Kamenari ferry: about 5 € per car', 'Risan: 6 € (Kotor Museums)'],
    },
    {
      numero: 4,
      titolo: 'The Lovćen hairpins, Njeguši and Cetinje',
      paginaSito: '/destinazioni/montenegro/lovcen-cetinje',
      racconto:
        'From Kotor you climb towards Lovćen on the road of the twenty-five hairpin bends, narrow and cut into the rock face, with the bay getting ever smaller below. At the top is Njeguši, the village of smoked pršut and mountain cheese, to be tasted in one of the taverns along the road. You continue into the national park as far as the Njegoš Mausoleum on Jezerski vrh, at 1,657 metres: a tunnel and 461 steps, and from the terrace on clear days you can see the sea, Lake Skadar and Albania. Then you go down to Cetinje, the old royal capital, with King Nikola\'s palace, the nineteenth-century embassies and the still active monastery.',
      tratte: [
        { da: 'Kotor', a: 'Njeguši (hairpins)', km: 21, minuti: 28, nelMioViaggio: 'about 1 hour' },
        { da: 'Njeguši', a: 'Njegoš Mausoleum (car park)', km: 13, minuti: 16 },
        { da: 'Njegoš Mausoleum', a: 'Cetinje', km: 20, minuti: 34, nelMioViaggio: 'Njeguši-Cetinje about half an hour' },
      ],
      luoghi: [
        { nome: 'Lovćen National Park', biglietto: '3 € per person per day', web: 'nparkovi.me', fonti: ['np-lovcen'] },
        { nome: 'Njegoš Mausoleum', indirizzo: 'Jezerski vrh, Lovćen National Park', orari: 'From 11 April to 15 November every day 9:00-16:00, last entry half an hour before; closed from 16 November to 10 April', biglietto: '8 €, students 4 €, under 12s free; plus the park entrance', web: 'narodnimuzej.me', gps: [42.4, 18.8378], nota: 'In winter the road to the summit may be closed by snow.', fonti: ['nm-mauzolej', 'coord'] },
        { nome: 'Njeguši and Njegoš\'s birthplace', indirizzo: 'Njeguši, Cetinje', orari: 'Birthplace: from 11 April to 15 November every day 9:00-16:00', biglietto: 'Birthplace 3 €, included in the mausoleum ticket', gps: [42.4339, 18.8103], fonti: ['nm-njegusi', 'coord'] },
        { nome: 'King Nikola Museum', indirizzo: 'Main square, Cetinje', orari: 'From 11 April to 15 November every day 9:00-16:00; from 16 November to 10 April Monday-Friday 9:00-15:00', biglietto: '8 €, students 4 €; combined national museums ticket 20 €', web: 'narodnimuzej.me', gps: [42.3875, 18.9244], fonti: ['nm-kralj', 'coord'] },
        { nome: 'Cetinje Monastery', indirizzo: 'Cetinje centre', biglietto: 'Free entry', gps: [42.3877, 18.9214], nota: 'Shoulders and legs covered, in silence.', fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Taverns of Njeguši', cosa: 'Pršut, njeguški cheese, home-made bread and the njeguški steak, a steak stuffed with ham and cheese.', indirizzo: 'Njeguši, along the Lovćen road', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: [] },
      ],
      dormire: 'Cetinje, guesthouses and small hotels at low prices; alternatively you go down to the coast.',
      nota: 'On the hairpins you meet coaches and campervans: drive slowly and sound the horn on blind bends. Daylight only.',
      costiNoti: ['Lovćen park: 3 €', 'Njegoš Mausoleum: 8 €', 'King Nikola Museum: 8 €'],
    },
    {
      numero: 5,
      titolo: 'Budva, Sveti Stefan and the riviera',
      paginaSito: '/destinazioni/montenegro/budva-riviera',
      racconto:
        'From Cetinje it is forty minutes down to Budva. The old town, on a fortified peninsula, takes an hour to walk round before 10:00, while it is still quiet; the rest is a seafront of big hotels and crowded beaches. The most beautiful stretch is further south: Sveti Stefan, the islet-village turned into a resort, is seen from the viewpoint on the coast road or from the public beach next to it. The afternoon is for swimming in a bay between Budva and Petrovac, and the evening for the quiet seafront of Petrovac.',
      tratte: [
        { da: 'Cetinje', a: 'Budva', km: 31, minuti: 43, nelMioViaggio: 'about 40 minutes' },
        { da: 'Budva', a: 'Sveti Stefan (viewpoint)', km: 11, minuti: 22 },
        { da: 'Sveti Stefan', a: 'Petrovac', km: 11, minuti: 19 },
      ],
      luoghi: [
        { nome: 'Budva old town', indirizzo: 'Stari grad, Budva', orari: 'Always open', biglietto: 'Free entry', gps: [42.2783, 18.838], nota: 'The citadel on the sea has a separate ticket.', fonti: ['coord'] },
        { nome: 'Sveti Stefan', indirizzo: 'Coast road south of Budva', gps: [42.2561, 18.8914], nota: 'The island is open only to resort guests, when it is open: you look at it from the viewpoint and from the beaches on either side of the isthmus.', fonti: ['coord'] },
        { nome: 'Reževići Monastery', indirizzo: 'Coast road between Sveti Stefan and Petrovac', biglietto: 'Free entry', gps: [42.2149, 18.924], nota: 'Covering clothes.', fonti: ['coord'] },
        { nome: 'Petrovac', indirizzo: 'Petrovac na Moru', gps: [42.2056, 18.9425], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Petrovac seafront', cosa: 'Fish of the day and seafood; burek for breakfast.', indirizzo: 'Petrovac', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: [] },
      ],
      dormire: 'Petrovac or Pržno for a quiet sea, Budva for the nightlife. In July and August prices double.',
      nota: 'In summer the Budva-Petrovac road gets jammed in the afternoon: travel in the morning or after sunset.',
      costiNoti: ['Sunbeds and umbrella: 15-30 € a day in high season (indicative)'],
    },
    {
      numero: 6,
      titolo: 'Lake Skadar: Virpazar and Rijeka Crnojevića',
      paginaSito: '/destinazioni/montenegro/lago-di-scutari',
      racconto:
        'Lake Skadar, shared with Albania, is the largest in the Balkans and a national park with over 280 bird species, including the Dalmatian pelican. From Virpazar the boats set off among channels of water lilies, islets with monasteries and fishing villages. For lunch, carp and eel from the lake and the wines of Crmnica. In the afternoon you climb to the Pavlova Strana viewpoint, above the bend of the Crnojević river, and go down to the village of Rijeka Crnojevića with its stone bridge.',
      tratte: [
        { da: 'Petrovac', a: 'Virpazar', km: 25, minuti: 32 },
        { da: 'Virpazar', a: 'Rijeka Crnojevića (via Pavlova Strana)', km: 34, minuti: 53 },
      ],
      luoghi: [
        { nome: 'Lake Skadar National Park', indirizzo: 'Visitor centres at Vranjina and Virpazar', biglietto: '5 € per person per day (visitor centre included); park kayaks 3-5 € an hour; car parking 1 € an hour', web: 'nparkovi.me', fonti: ['np-skadar'] },
        { nome: 'Virpazar and boat trip', indirizzo: 'Virpazar pier', biglietto: 'Boat roughly 15-30 € per person for 2-3 hours, more for a private one', gps: [42.2444, 19.0903], fonti: ['coord'] },
        { nome: 'Pavlova Strana', indirizzo: 'Virpazar-Rijeka Crnojevića road', biglietto: 'Free', nota: 'Narrow mountain road, small lay-bys.', fonti: [] },
        { nome: 'Rijeka Crnojevića', indirizzo: 'Rijeka Crnojevića, Cetinje', gps: [42.35, 19.0333], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Konobas and wineries of Virpazar and Crmnica', cosa: 'Carp and eel from the lake, vranac and kratošija. Viaggiare Sicuri advises against home-made rakija.', indirizzo: 'Virpazar and surrounding villages', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: ['vs-mne'] },
      ],
      dormire: 'Guesthouses and farm stays in Virpazar and the surrounding villages, or Podgorica.',
      nota: 'Between Virpazar and Bar the Sozina tunnel is tolled (about 2.50 € per car, indicative).',
      costiNoti: ['National park: 5 € (official price list)', 'Boat: 15-30 € (indicative)'],
    },
    {
      numero: 7,
      titolo: 'Ostrog Monastery and the road to Žabljak',
      paginaSito: '/destinazioni/montenegro/ostrog',
      racconto:
        'Ostrog Monastery is the most important place of pilgrimage in Montenegro, visited by Orthodox Christians, Catholics and Muslims. The white upper monastery is wedged into a vertical cliff at 900 metres, with the relics of St Basil in the cave chapel. You drive up a steep road to the car park and do the last stretch on foot; you visit in silence, shoulders and legs covered. Then north through Nikšić and across the plateau to Žabljak, at 1,450 metres, in time for a first walk to the Black Lake.',
      tratte: [
        { da: 'Rijeka Crnojevića', a: 'Ostrog Monastery', km: 65, minuti: 89 },
        { da: 'Ostrog', a: 'Žabljak (via Nikšić)', km: 95, minuti: 129, nelMioViaggio: 'about 2 hours and a half' },
      ],
      luoghi: [
        { nome: 'Ostrog Monastery (upper)', indirizzo: 'Ostrog, Danilovgrad', biglietto: 'Free entry, donations', web: 'manastirostrog.com', gps: [42.675, 19.0292], nota: 'No photos in the chapels. Women are asked to wear a skirt, lent at the entrance. The last stretch of road is narrow with alternating one-way traffic; in mid-May, for St Basil\'s day, it is very crowded.', fonti: ['ostrog', 'coord'] },
        { nome: 'Black Lake (Crno jezero)', indirizzo: 'About 3 km from the centre of Žabljak', gps: [43.1433, 19.0875], nota: 'First walk in the fir forest; the park ticket is valid for the day.', fonti: ['np-durmitor', 'coord'] },
      ],
      mangiare: [
        { nome: 'Mountain taverns of Žabljak', cosa: 'Kačamak (polenta with cheese and sour cream), cicvara, lamb cooked under the bell, mountain-pasture cheeses and kajmak.', indirizzo: 'Žabljak', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: [] },
      ],
      dormire: 'Žabljak, two nights: guesthouses, wooden chalets and small mountain hotels, roughly 40-90 €; campsites around the Black Lake.',
      nota: 'In Žabljak the evenings are cool even in summer: you need a sweatshirt.',
    },
    {
      numero: 8,
      titolo: 'Durmitor: Black Lake, the panoramic road and Bobotov Kuk',
      paginaSito: '/destinazioni/montenegro/durmitor-tara',
      racconto:
        'The Durmitor, a UNESCO World Heritage Site, is a limestone massif with 48 peaks over 2,000 metres and eighteen glacial lakes, the «eyes of the mountain». In the morning the loop around the Black Lake, an hour and a half on foot in the forest. Then two options. Walkers climb Bobotov Kuk, 2,523 metres, from the Sedlo pass: 6-7 hours there and back, with no technical difficulty but with exposed stretches. Those who prefer the car take the Durmitor panoramic road, a loop of about 80 km, through canyons, passes and pastures, with stops at the Sedlo pass and above the Sušica canyon.',
      tratte: [{ da: 'Žabljak', a: 'Black Lake', km: 3, minuti: 6 }],
      luoghi: [
        { nome: 'Durmitor National Park', indirizzo: 'Entrance and visitor centre at the Black Lake, Žabljak', biglietto: '5 € per person per day; rowing boat 10 € an hour; car parking 1 € an hour; park-organised loop tour 20 € by minibus, 30 € by jeep; guide 40 € for 4 hours, 80 € for 8', web: 'nparkovi.me', gps: [43.1433, 19.0875], fonti: ['np-durmitor', 'coord'] },
        { nome: 'Bobotov Kuk', indirizzo: 'Start from the Sedlo pass', gps: [43.1281, 19.0347], nota: 'Set off early: in summer afternoon thunderstorms are frequent, with sudden fog.', fonti: ['coord'] },
        { nome: 'Durmitor panoramic road (P14)', indirizzo: 'Loop from Žabljak via Sedlo and the Sušica canyon', biglietto: 'Free by car', gps: [43.1853, 18.9995], nota: 'Open roughly from June to October, narrow and with no guardrail on many stretches.', fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Žabljak, second night.',
      nota: 'In winter the Durmitor is under snow from November to April and Žabljak becomes a ski resort: the panoramic road is closed.',
      costiNoti: ['Durmitor park: 5 €, parking 1 € an hour (official price list)'],
    },
    {
      numero: 9,
      titolo: 'The Tara bridge, rafting and the drive south',
      paginaSito: '/destinazioni/montenegro/durmitor-tara',
      racconto:
        'The Tara canyon is up to 1,300 metres deep. The Đurđevića Tara bridge, with its concrete arches from 1940, 150 metres above the river, is half an hour from Žabljak; the ziplines over the gorge start from here. Rafting is done on the most beautiful stretch, from Brštanovica to Šćepan Polje, near the border with Bosnia: 18 kilometres of moderate rapids in half a day, with lunch at the camps along the river. In the afternoon you head south through the Morača canyon, stopping at the thirteenth-century monastery, to Podgorica, or to the coast if you are flying from Tivat.',
      tratte: [
        { da: 'Žabljak', a: 'Đurđevića Tara bridge', km: 23, minuti: 32, nelMioViaggio: 'about half an hour' },
        { da: 'Žabljak', a: 'Šćepan Polje (rafting)', km: 72, minuti: 93 },
        { da: 'Đurđevića Tara bridge', a: 'Morača Monastery', km: 89, minuti: 109 },
        { da: 'Morača Monastery', a: 'Podgorica', km: 46, minuti: 61, nelMioViaggio: 'Žabljak-Podgorica about 3 hours' },
        { da: 'Šćepan Polje', a: 'Podgorica (via Plužine and Nikšić)', km: 140, minuti: 195 },
      ],
      luoghi: [
        { nome: 'Đurđevića Tara bridge', indirizzo: 'Žabljak-Pljevlja/Mojkovac road', biglietto: 'Bridge free; zipline roughly 20-30 €', gps: [43.1504, 19.2952], fonti: ['coord'] },
        { nome: 'Rafting on the Tara', indirizzo: 'Brštanovica-Šćepan Polje stretch', biglietto: 'Roughly 50-80 € per person with lunch', nota: 'Only licensed operators, with life jacket, helmet and trained guides. Many operators arrange the transfer from Žabljak.', fonti: [] },
        { nome: 'Morača Monastery', indirizzo: 'Kolašin-Podgorica main road', biglietto: 'Free entry', gps: [42.7681, 19.3917], nota: 'Covering clothes.', fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Podgorica, a city hotel for the last night; or the coast if you are flying from Tivat. With an extra day, the night in between at Žabljak or at a rafting camp with bungalows near Šćepan Polje.',
      nota: 'Bridge, rafting and Morača on the same day is too much. In a single day: the bridge in the morning, then Morača and Podgorica, without rafting (about 110 km from the bridge, three hours\' driving). Or rafting in the morning and Podgorica via Plužine and Nikšić (about 140 km, at least three and a half hours), without Morača. With an extra day: bridge and rafting on the first day, with a night at Žabljak or at a rafting camp, Morača and Podgorica on the second. The Šćepan Polje crossing leads into Bosnia (Foča, Sarajevo).',
      costiNoti: ['Rafting: 50-80 € with lunch (indicative)', 'Zipline: 20-30 € (indicative)', 'Smokovac-Mateševo motorway: about 3.50 € per car (indicative)'],
    },
    {
      numero: 10,
      titolo: 'Podgorica and departure',
      racconto:
        'Podgorica is a young capital, rebuilt after the war. With an afternoon flight the morning is enough: the Orthodox Cathedral of the Resurrection with its gold mosaics, the modern centre, the Millennium Bridge over the Morača, then the clock tower of Stara Varoš, the Ottoman quarter, and the ruins of the fortress at the confluence with the Ribnica. In summer it is often over 35 degrees: do the tour early, with your luggage already in the car. Return the car at the airport with a full tank.',
      tratte: [
        { da: 'Podgorica, centre', a: 'Podgorica Airport (TGD)', km: 11, minuti: 17, nelMioViaggio: 'about 15 minutes' },
        { da: 'Podgorica', a: 'Tivat Airport (TIV)', km: 80, minuti: 102, nelMioViaggio: 'about 1 hour and a half' },
      ],
      luoghi: [
        { nome: 'Podgorica Airport (TGD)', indirizzo: 'Golubovci', telefono: '+382 20 444 244', web: 'montenegroairports.com', gps: [42.3594, 19.2519], nota: 'There are no regular buses to the centre: taxi about 15-25 € (indicative). Uber and Bolt do not operate in the country.', fonti: ['vs-mne'] },
      ],
      mangiare: [
        { nome: 'Bars and taverns around Independence Square', cosa: 'A last lunch at lower prices than on the coast.', indirizzo: 'Trg nezavisnosti, Podgorica', stato: 'non-provato', avviso: 'Area suggestion from the trip: no specific restaurant checked.', fonti: [] },
      ],
      dormire: 'Flight home.',
      nota: 'There are few petrol stations near the airport: fill up in town.',
    },
  ],
  mappa: {
    percorso: ['Kotor', 'Perast', 'Cetinje', 'Budva', 'Virpazar', 'Ostrog', 'Žabljak', 'Tara bridge', 'Podgorica'],
    legenda: 'Solid line: the car route from Kotor to Podgorica, from the bay to the Durmitor and down through the Morača canyon.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). Mountain roads are narrow and slow, and in summer the coast road gets jammed: the column of times noted on the trip shows the more realistic ones. Ferry in a straight line.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: passport for tourist stays of up to 90 days, or an electronic ID card valid for travel abroad, which however is only valid for up to 30 days. Documents must be intact and legible. Problems have been reported with paper ID cards renewed with a stamp and with CIE cards extended by a municipal certificate: better to take the passport.', fonti: ['vs-mne'] },
        { voce: 'Visa', valore: 'Not needed for Italian citizens for up to 90 days.', fonti: ['vs-mne'] },
        { voce: 'Not EU, not Schengen', valore: 'Montenegro is outside the European Union and Schengen: at the border with Croatia there are document checks. EES biometric registration only applies to non-EU citizens: Italians do not do it. ETIAS is not yet active.' },
        { voce: 'Registration', valore: 'Hotels and campsites register guests with the police and pay the tourist tax; they often keep your document. If you stay in private accommodation you must register yourself with the police or the tourist board within 48 hours, and again each time you change town for more than 24 hours. Fines from 60 to 600 €. Tourist board call centre: +382 80 001 300.', fonti: ['vs-mne'] },
        { voce: 'Tourist tax', valore: 'It varies from municipality to municipality (roughly about 1 € per person per night). Children up to 12 are exempt, half price from 12 to 18.', fonti: ['vs-mne'] },
        { voce: 'Currency at customs', valore: 'Over 10,000 € must be declared; you cannot leave with more than 10,000 € in cash.', fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Car and borders',
      righe: [
        { voce: 'Driving licence', valore: 'The Italian driving licence is valid.', fonti: ['vs-mne'] },
        { voce: 'Registration document and green card', valore: 'Always carry the original vehicle registration document, even with a rental car: with a photocopy you are turned back. Green card valid for Montenegro (MNE box not crossed out). To cross into Croatia, Bosnia or Albania with a rental car you need the rental company\'s written authorisation, for a surcharge.', fonti: ['vs-mne'] },
        { voce: 'Equipment', valore: 'Warning triangle, first aid kit, reflective vest, spare bulbs. From 15 November to 31 March snow chains or winter tyres (tread over 4 mm).', fonti: ['vs-mne'] },
        { voce: 'Rules', valore: 'Dipped headlights on during the day too, seat belts, no phone while driving. Alcohol below 0.3 g/l, zero for new drivers. Fines are paid on the spot with a receipt.', fonti: ['vs-mne'] },
        { voce: 'Accident', valore: 'Do not move the car and wait for the police. Whoever is held responsible may be left without documents until the ruling of the magistrate. A friendly accident report is possible for damage under 500 € and with no injuries.', fonti: ['vs-mne'] },
        { voce: 'Border queues', valore: 'In summer from 4 up to 7 hours in extreme cases: water and food in the car, cross early in the morning. Webcams of the border crossings and toll booths on the government website.', fonti: ['vs-mne'] },
        { voce: 'From Italy by ship', valore: 'In summer 2026 there were no direct Italy-Montenegro ferries: those coming from Italy by car go through Croatia or via Durrës, in Albania.', fonti: ['vs-mne'] },
        { voce: 'Taxi', valore: 'Uber and Bolt do not operate: agree the price before getting in or use companies with a meter. Avoid the taxis waiting in front of arrivals.' },
      ],
    },
    {
      titolo: 'Money, phone, power, time',
      righe: [
        { voce: 'Currency', valore: 'Euro, adopted without being part of the eurozone. Cards widely accepted in the towns; cash for parking, the Kotor walls, boats, parks and mountain taverns.', fonti: ['vs-mne'] },
        { voce: 'Shops', valore: 'Closed on Sundays and public holidays, except petrol stations.', fonti: ['vs-mne'] },
        { voce: 'Phone', valore: 'Non-EU country: for travellers with an Italian SIM, EU «roam like at home» does not apply and data is expensive. Local SIMs with tourist deals, even for a few days, or an eSIM. Areas with no coverage in the Durmitor and the Tara canyon. Country code +382.', fonti: ['vs-mne'] },
        { voce: 'Power', valore: '230 V, type C and F sockets as in Italy.' },
        { voce: 'Time zone', valore: 'Same time as Italy all year round, with daylight saving time (in 2027 from 28 March).', fonti: ['vs-mne'] },
        { voce: 'Climate', valore: 'June and September are the best months. July and August over 35 °C on the coast and in Podgorica, with traffic and cruise ships. In winter the coast is very rainy and there is snow on the Durmitor from November to April; violent storms, landslides and power cuts are possible.', fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Health and safety',
      righe: [
        { voce: 'Insurance', valore: 'The European health insurance card (Italian TEAM) is not valid. You need a policy covering medical expenses and repatriation: public facilities are poorly equipped, you often pay in cash, and stretcher repatriations leave from Croatia or Albania.', fonti: ['vs-mne'] },
        { voce: 'Medicines', valore: 'Bring a supply of your usual medicines, even common ones. Medicines containing narcotics: a 30-day dose with a recent medical certificate.', fonti: ['vs-mne'] },
        { voce: 'Water and vaccines', valore: 'Tap water is generally drinkable. No mandatory vaccines. Ticks in the meadows of the Durmitor and Lovćen.', fonti: ['vs-mne'] },
        { voce: 'Safety', valore: 'Low risks; bag snatching and theft on the coast in summer, especially on the beach. Earthquake-prone country, wildfires in summer. Do not photograph military or police installations; always carry your passport.', fonti: ['vs-mne'] },
        { voce: 'Mountains', valore: 'On the Durmitor sudden thunderstorms and fog: set off early and leave word of your route. 112 also coordinates mountain rescue.', fonti: ['vs-mne'] },
        { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app.', fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Monasteries', valore: 'Shoulders and legs covered, silence, no photos in the chapels. At Ostrog women are lent a skirt.' },
        { voce: 'At the table', valore: 'Huge portions: order less than usual. Rakija at the end of the meal is a gesture of hospitality.' },
        { voce: '7 days', valore: 'Coast and lake only: Kotor, Perast and Lovćen, Budva, Skadar, Ostrog as a day trip. No Durmitor.' },
        { voce: '14 days', valore: 'With Dubrovnik (fly into Dubrovnik and return via Trebinje), with Bosnia (from Šćepan Polje to Sarajevo and Mostar) or with northern Albania (Shkodër and Theth after the lake). Check that the rental allows Albania.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Single emergency number (mountain rescue too)', valore: '112', fonti: ['vs-mne'] },
      { voce: 'Police', valore: '122', fonti: ['vs-mne'] },
      { voce: 'Fire brigade', valore: '123', fonti: ['vs-mne'] },
      { voce: 'Ambulance', valore: '124', fonti: ['vs-mne'] },
      { voce: 'AMSCG roadside assistance', valore: '19807', fonti: ['vs-mne'] },
      { voce: 'Road information', valore: '+382 20 234 999', fonti: ['vs-mne'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Montenegro', cosa: 'Embassy and consular section, covering the whole country', indirizzo: 'Bulevar Džordža Vašingtona 26, 81000 Podgorica', telefono: '+382 20 234 661 · +382 20 234 662 · segreteria.podgorica@esteri.it · consolare.podgorica@esteri.it', stato: 'ufficiale', fonti: ['vs-mne'] },
      { nome: 'Embassy, emergency mobile', cosa: 'Serious emergencies only, outside office hours', telefono: '+382 69 337 777', stato: 'ufficiale', fonti: ['vs-mne'] },
    ],
    ospedali: [
      { nome: 'Klinički centar Crne Gore (KCCG)', cosa: 'Podgorica, the country\'s main public hospital; emergency department (Urgentni centar) +382 20 412 267', indirizzo: 'Ljubljanska bb, 81000 Podgorica', telefono: '+382 20 412 412', web: 'kccg.me', stato: 'ufficiale', fonti: ['mzv-cz'] },
      { nome: 'Kotor General Hospital', cosa: 'Kotor and the bay; turned into the Kliničko-bolnički centar Kotor', indirizzo: 'Škaljari bb, Kotor', stato: 'ufficiale', avviso: 'Address from insurance company lists; phone number not found on an official source: in an emergency call 124 or 112.', fonti: ['generali-mne'] },
      { nome: 'Hospital Dr Medtim', cosa: 'Podgorica, private', indirizzo: 'Oktobarske revolucije 127, Podgorica', telefono: '+382 69 130 130', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'Codra Hospital', cosa: 'Podgorica, private', indirizzo: 'Radosava Burića, Podgorica', telefono: '+382 69 300 300', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'PZU Consilium', cosa: 'Budva, private', indirizzo: '13 ulica 28, Budva', telefono: '+382 67 217 123', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'Poliklinika Mansa Medica', cosa: 'Tivat, private', indirizzo: 'II Dalmatinske 4, Tivat', telefono: '+382 69 086 152', stato: 'non-provato', fonti: ['ukgov-mne'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies and transport',
      voci: [
        { nome: 'National Parks of Montenegro', cosa: 'Price lists, opening hours and visitor centres of Lovćen, Skadar and Durmitor', web: 'nparkovi.me', stato: 'ufficiale', fonti: ['np-durmitor', 'np-skadar', 'np-lovcen'] },
        { nome: 'National Museum of Montenegro', cosa: 'Njegoš Mausoleum, Cetinje museums, birthplace at Njeguši', web: 'narodnimuzej.me', stato: 'ufficiale', fonti: ['nm-mauzolej'] },
        { nome: 'National Tourism Organisation', cosa: 'Information and call centre for registration: +382 80 001 300', web: 'montenegro.travel', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Airports of Montenegro', cosa: 'Podgorica +382 20 444 244, Tivat +382 32 670 930', web: 'montenegroairports.com', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'AMSCG, Automobile Club of Montenegro', cosa: 'Roadside assistance 19807, information in Italian too', indirizzo: 'Rimski trg 60, Podgorica', telefono: '+382 63 239 987', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Montenegro Railways (ŽCG)', cosa: 'Trains Bar-Podgorica-north and to Belgrade', web: 'zcg-prevoz.me', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Kotor Museums', cosa: 'Risan mosaics and Perast Museum', web: 'muzejikotor.me', stato: 'ufficiale', fonti: ['muzeji-kotor'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Tivat or Podgorica', costo: '80-250 € return', nota: 'indicative, from the trip' },
      { voce: 'Rental car', costo: '30-60 € a day in summer', nota: 'indicative; leaving the country 30-60 € per rental, up to 100 € for Albania' },
      { voce: 'Kotor walls', costo: 'about 15 €' },
      { voce: 'National parks', costo: 'Lovćen 3 €, Skadar 5 €, Durmitor 5 €', nota: 'official price list' },
      { voce: 'Njegoš Mausoleum', costo: '8 €' },
      { voce: 'Kamenari ferry', costo: 'about 5 € per car' },
      { voce: 'Boats', costo: 'Our Lady of the Rocks about 5 €; Lake Skadar 15-30 €' },
      { voce: 'Rafting on the Tara', costo: '50-80 € with lunch' },
      { voce: 'Tolls', costo: 'Sozina tunnel about 2.50 €, Smokovac-Mateševo motorway about 3.50 €' },
      { voce: 'Accommodation', costo: '40-70 € for a budget double, 80-150 € mid range', nota: 'double in July-August on the coast' },
      { voce: 'Meals', costo: '15-30 € in a konoba' },
      { voce: 'Tourist tax', costo: 'about 1 € per person per night' },
    ],
    nota: 'Order of magnitude per person, flights excluded: 50-70 € a day in the budget range, 90-140 € in the mid range, from 200 € in resorts. Figures without an official source come from the trip and from 2026 guidebooks.',
    cambio: 'You pay in euros: no exchange needed.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (or CIE, Italian ID card, only up to 30 days)', 'Italian driving licence', 'The driver\'s credit card', 'Rental authorisation and green card to leave the country', 'Health insurance policy with repatriation', 'Cash in euros for parks, walls and boats'] },
    { gruppo: 'Clothes', voci: ['Sweatshirt or fleece for Žabljak, even in August', 'Waterproof jacket for the Durmitor thunderstorms', 'Hiking boots for the Kotor walls and Bobotov Kuk', 'Clothes covering shoulders and legs for the monasteries', 'Swimsuit and water shoes for the rocks'] },
    { gruppo: 'In the car', voci: ['Phone holder and cable', 'Offline maps (poor coverage in the mountains)', 'Water and food for the border queues'] },
    { gruppo: 'Health', voci: ['A supply of your usual medicines', 'Tick repellent', 'Sun cream and hat'] },
  ],
  lingua: {
    nome: 'Montenegrin, Latin alphabet',
    pronuncia: 'Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», o as in «not», u as in «rule»), and the accent marks the stressed syllable. Montenegrin is read as it is written, with the stress almost always on the first syllable. «c» sounds like the «ts» in «cats», «č» and «ć» like the «ch» in «church», «š» like the «sh» in «ship», «ž» like the «s» in «pleasure», «dž» and «đ» like the «j» in «jam», «j» like the «y» in «yes», «h» is breathy. On the coast English is almost always enough and Italian is often understood.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning', loc: 'dò-bar dan', scritto: 'Dobar dan' },
        { it: 'Good evening', loc: 'dò-bro vè-če', scritto: 'Dobro veče' },
        { it: 'Hello', loc: 'zdrà-vo', scritto: 'Zdravo' },
        { it: 'Thank you', loc: 'hvà-la', scritto: 'Hvala' },
        { it: 'Please · you\'re welcome', loc: 'mò-lim', scritto: 'Molim' },
        { it: 'Excuse me', loc: 'iz-vì-ni-te', scritto: 'Izvinite' },
        { it: 'Yes · No', loc: 'da · ne', scritto: 'Da · Ne' },
        { it: 'Do you speak English?', loc: 'gò-vo-ri-te li en-glè-ski?', scritto: 'Govorite li engleski?' },
      ],
    },
    {
      gruppo: 'Getting around and driving',
      frasi: [
        { it: 'Where is…?', loc: 'gdje je…?', scritto: 'Gdje je…?' },
        { it: 'How much is it?', loc: 'kò-li-ko kòš-ta?', scritto: 'Koliko košta?' },
        { it: 'Car park', loc: 'pàr-king', scritto: 'Parking' },
        { it: 'Petrol · diesel', loc: 'ben-zìn · dì-zel', scritto: 'Benzin · Dizel' },
        { it: 'Ferry', loc: 'tràj-ekt', scritto: 'Trajekt' },
        { it: 'Closed · open', loc: 'za-tvò-re-no · ot-vò-re-no', scritto: 'Zatvoreno · Otvoreno' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'The bill, please', loc: 'ra-čùn, mò-lim', scritto: 'Račun, molim' },
        { it: 'Water', loc: 'vò-da', scritto: 'Voda' },
        { it: 'Red wine', loc: 'cr-no vì-no', scritto: 'Crno vino', nota: 'red wine is called «black»' },
        { it: 'Fish · meat', loc: 'rì-ba · mè-so', scritto: 'Riba · Meso' },
        { it: 'Cheers!', loc: 'ži-vè-li!', scritto: 'Živjeli!' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'u-pò-moć!', scritto: 'Upomoć!' },
        { it: 'Call an ambulance', loc: 'zò-vi-te hìt-nu pò-moć', scritto: 'Zovite hitnu pomoć' },
        { it: 'Hospital', loc: 'bòl-ni-ca', scritto: 'Bolnica' },
        { it: 'Police', loc: 'po-lì-ci-ja', scritto: 'Policija' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'jè-dan', scritto: 'jedan' },
    { it: '2', loc: 'dva', scritto: 'dva' },
    { it: '3', loc: 'tri', scritto: 'tri' },
    { it: '4', loc: 'čè-ti-ri', scritto: 'četiri' },
    { it: '5', loc: 'pet', scritto: 'pet' },
    { it: '10', loc: 'dè-set', scritto: 'deset' },
    { it: '20', loc: 'dvà-de-set', scritto: 'dvadeset' },
    { it: '50', loc: 'pe-dè-set', scritto: 'pedeset' },
    { it: '100', loc: 'sto', scritto: 'sto' },
  ],
  pagineSito: [
    { titolo: 'The trip: Montenegro in 10 days', path: '/viaggi/montenegro-itinerario' },
    { titolo: 'Montenegro, the overview', path: '/destinazioni/montenegro' },
    { titolo: 'Bay of Kotor: Kotor and Perast', path: '/destinazioni/montenegro/bocche-di-cattaro' },
    { titolo: 'Lovćen and Cetinje', path: '/destinazioni/montenegro/lovcen-cetinje' },
    { titolo: 'Lake Skadar', path: '/destinazioni/montenegro/lago-di-scutari' },
    { titolo: 'Durmitor and the Tara canyon', path: '/destinazioni/montenegro/durmitor-tara' },
  ],
  nonVerificato: [
    '2026 price and opening hours of the Kotor walls (15 € in season): only recent guidebooks, no municipal price list; in low season some sources say it is reduced or free',
    'Car fare on the Kamenari-Lepetane ferry (about 5 €): the operator does not publish a price list online',
    'Tourist tax by municipality (about 1 € in Kotor, Budva and Tivat): no 2026 resolution found',
    'Prices of the Cathedral of St Tryphon, the Perast and lake boats, rafting, ziplines, the Sozina and Smokovac-Mateševo tolls, rentals and surcharges for leaving the country: from guidebooks and from the trip',
    'Phone number of Kotor hospital and health facilities in Žabljak and Cetinje: not found on official sources',
    '2027 opening dates of the Durmitor panoramic road',
    'Coordinates checked against the site\'s destination pages: Nominatim was not responding on 2 Dec 2026; Šćepan Polje and the rafting stretch are approximate',
    'Names of accommodation, restaurants, rental company and rafting operator: the trip does not record them',
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices of parks, boats and rentals change every season: before paying, always check the official source.',
  fonti: [
    { id: 'vs-mne', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Montenegro country page (updated 21 Aug 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MNE.json' },
    { id: 'np-durmitor', titolo: 'National Parks of Montenegro, Durmitor price list', url: 'https://nparkovi.me/sections/27/durmitor' },
    { id: 'np-skadar', titolo: 'National Parks of Montenegro, Lake Skadar price list', url: 'https://nparkovi.me/sections/30/skadarsko-jezero' },
    { id: 'np-lovcen', titolo: 'National Parks of Montenegro, Lovćen price list', url: 'https://nparkovi.me/sections/29/lovcen' },
    { id: 'nm-mauzolej', titolo: 'National Museum of Montenegro, Njegoš Mausoleum', url: 'https://en.narodnimuzej.me/posjeta-njegosev-mauzolej/' },
    { id: 'nm-njegusi', titolo: 'National Museum of Montenegro, Njegoš\'s birthplace', url: 'https://en.narodnimuzej.me/posjeta-njegoseva-rodna-kuca/' },
    { id: 'nm-kralj', titolo: 'National Museum of Montenegro, King Nikola Museum', url: 'https://en.narodnimuzej.me/posjeta-muzej-kralja-nikole/' },
    { id: 'muzeji-kotor', titolo: 'Kotor Museums, tickets', url: 'https://muzejikotor.me/en/admission-fees-and-renting/' },
    { id: 'ostrog', titolo: 'Ostrog Monastery', url: 'https://manastirostrog.com/' },
    { id: 'mzv-cz', titolo: 'Czech Ministry of Foreign Affairs, Montenegro: health care', url: 'https://mzv.gov.cz/jnp/cz/encyklopedie_statu/evropa/cerna_hora/cestovani/health_care.html' },
    { id: 'ukgov-mne', titolo: 'UK government, private medical facilities in Montenegro (updated 23 Jun 2025)', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-montenegro/list-of-private-medical-facilities-in-montenegro' },
    { id: 'generali-mne', titolo: 'Generali Osiguranje Srbija, list of medical facilities in Montenegro 2025', url: 'https://www.generali.rs/upload/documents/Spisak_lekarskih_ustanova/2025/2025_Crna_gora.pdf' },
    { id: 'coord', titolo: 'Coordinates: the site\'s destination pages, OpenStreetMap data', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
  ],
}
