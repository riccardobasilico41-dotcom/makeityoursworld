import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/capitali-baltiche.ts.
 *
 * PDF guide «Baltic capitals in 9 days: Vilnius, Riga and Tallinn». The story comes from
 * src/content/viaggi/61-capitali-baltiche.md and src/content/viaggi-dati/capitali-baltiche.ts.
 * The markdown is still «in progress»: the trip has been done (with friends, on foot and by bus),
 * but dates, accommodation, restaurants and memories are missing. Here the days are told
 * impersonally, without anecdotes.
 *
 * Check of 2 December 2026:
 * - Entry, emergencies, embassies and safety: Viaggiare Sicuri, Lithuania (updated 24 Jun 2026),
 *   Latvia (18 Nov 2026) and Estonia (20 Nov 2026) country pages.
 * - Opening hours and prices from the official websites: Trakai museum, Tallinn City Museum (Kiek in de Kök),
 *   Kumu, Vilnius airport. Prices of Gediminas, St Peter's, Jūrmala and Lux Express from secondary sources
 *   or from the site's pages: listed in `nonVerificato`.
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic. Coordinates: OpenStreetMap,
 * taken from the site's destination pages.
 */

export const guidaCapitaliBaltiche: Guida = {
  slug: 'capitali-baltiche',
  tripSlug: 'capitali-baltiche',
  paese: 'Lithuania, Latvia and Estonia',
  titolo: 'Baltic capitals',
  sottotitolo: 'Vilnius, Riga and Tallinn in nine days, from south to north by bus: the island castle on the lake at Trakai, Riga\'s Art Nouveau, the beach at Jūrmala and Tallinn\'s medieval town.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Three capitals in a row on the map, from south to north, with the bus as the thread: Vilnius, Riga and Tallinn in nine days, with friends, on foot in every city. A day trip from each of the first two, to the island castle at Trakai and the beach at Jūrmala.',
    'Three countries in the euro and in Schengen, but three languages that are not mutually understandable: Lithuanian and Latvian are Baltic languages and distant relatives, Estonian is Finno-Ugric like Finnish. Here you will find the legs with their times, the places with address, opening hours and prices, the emergency numbers, which in Latvia are not all 112, and the embassies.',
    'I rechecked everything on 2 Dec 2026. Some prices found only on unofficial sources are flagged: check them before paying.',
  ],
  cosaInPiu: [
    'A page for each stop with km and times, places with address, opening hours, ticket and GPS coordinates',
    'The official month-by-month opening hours of Trakai Castle and the Kiek in de Kök, closed on Mondays in the low season',
    'From Vilnius airport by train for €0.90; in Tallinn the €2 hourly ticket paid by card',
    'Emergency numbers for the three countries and Italian embassies with their on-call mobiles',
    'The border areas with Russia and Belarus, off the route',
    'Lithuanian, Latvian and Estonian phrasebook',
  ],
  tappe: [
    { nome: 'Vilnius', gps: [54.6867, 25.2907], giorno: 'Days 1-3', etichetta: 'destra' },
    { nome: 'Trakai', gps: [54.6525, 24.93306], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Riga', gps: [56.94714, 24.10692], giorno: 'Days 4-6', etichetta: 'destra' },
    { nome: 'Jūrmala', gps: [56.97927, 23.81217], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Tallinn', gps: [59.43735, 24.74521], giorno: 'Days 7-9', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Vilnius: the Old Town, Gediminas and the Palace of the Grand Dukes',
      paginaSito: '/destinazioni/lituania/vilnius',
      racconto:
        'From the airport by train or bus to the Old Town, Baroque and a UNESCO World Heritage Site since 1994. On the first afternoon, Pilies Street up to the Gate of Dawn, the only gate left from the walls, with the chapel of the Black Madonna, and Literatų gatvė, the street of writers. On the second day the Cathedral, the climb to Gediminas Tower, the Palace of the Grand Dukes at the foot of the hill, the courtyards of the University and the Gothic churches of St Anne and the Bernardines.',
      tratte: [
        { da: 'Vilnius Airport (VNO)', a: 'Vilnius railway station', km: 6, minuti: 8, mezzo: 'LTG Link train', nelMioViaggio: '10-20 minutes by train or bus' },
      ],
      luoghi: [
        { nome: 'Gate of Dawn (Aušros Vartai)', indirizzo: 'Aušros Vartų g. 12, Vilnius', biglietto: 'Free', gps: [54.67431, 25.28956], nota: 'The chapel is a place of prayer: go up in silence and modestly dressed.', fonti: ['osm'] },
        { nome: 'Vilnius Cathedral', indirizzo: 'Katedros a. 1, Vilnius', biglietto: 'Free; crypts only on a guided tour', gps: [54.68589, 25.28779], fonti: ['osm'] },
        { nome: 'Gediminas Tower', indirizzo: 'Arsenalo g. 5, Vilnius', biglietto: 'Tower €8 and funicular €2 one way, €3 return on the trip; the National Museum website gives €5 on an undated page', web: 'lnm.lt', gps: [54.6867, 25.2907], nota: 'You walk up in a few minutes or take the funicular: the highest viewpoint over the centre.', fonti: ['lnm', 'osm'] },
        { nome: 'Palace of the Grand Dukes of Lithuania', indirizzo: 'Katedros a. 4, Vilnius', orari: 'In summer Mon-Wed and Sun 10-18, Thu-Sat 10-20; shorter hours the rest of the year, usually closed on Mondays', biglietto: 'Full ticket €16, single routes €4-10 (site page)', web: 'valdovurumai.lt', gps: [54.68621, 25.28944], fonti: ['osm'] },
        { nome: 'Vilnius University, the courtyards', indirizzo: 'Universiteto g. 3, Vilnius', orari: 'Mon-Sat 9-18', biglietto: 'A few euros', web: 'vu.lt', gps: [54.68282, 25.28783], nota: 'Founded in 1579, thirteen connected courtyards, with the bell tower of St John\'s.', fonti: ['osm'] },
        { nome: 'St Anne\'s and Bernardine churches', indirizzo: 'Maironio g. 8, Vilnius', biglietto: 'Free', gps: [54.68302, 25.29321], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cepelinai', cosa: 'Large potato dumplings stuffed with meat, the Lithuanian dish: better at lunch than at dinner. In summer šaltibarščiai, cold beetroot soup', stato: 'usato', fonti: [] },
        { nome: 'Halės covered market', cosa: 'Stalls of local produce five minutes from the Gate of Dawn, best in the morning', indirizzo: 'Pylimo g. 58, Vilnius', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Vilnius, three nights in the Old Town or just outside it (hotel not noted): from there you can do everything on foot.',
      nota: 'In Lithuania city bus tickets are bought with the Trafi or m.Ticket apps; there are inspections on board.',
      costiNoti: ['Airport-station train: €0.90', 'Gediminas Tower: €8 plus the funicular (from the trip)'],
    },
    {
      numero: 3,
      titolo: 'Užupis and the island castle at Trakai',
      paginaSito: '/destinazioni/lituania/trakai',
      racconto:
        'In the morning Užupis, the district that declared itself an independent republic in 1997, with its 41-article constitution engraved on plaques in dozens of languages in Paupio Street. In the early afternoon the train or bus to Trakai, the old capital of the Grand Duchy: the red-brick Gothic castle on the island in Lake Galvė, the wooden bridge, the museum and the tower. In good weather a rowing boat to see it from the water, then Karaim kibinai in Karaimų Street and back to Vilnius in the evening.',
      tratte: [
        { da: 'Vilnius', a: 'Trakai', km: 29, minuti: 33, mezzo: 'regional train or bus', nelMioViaggio: 'about 35 minutes' },
      ],
      luoghi: [
        { nome: 'Užupis Constitution wall', indirizzo: 'Paupio g., Vilnius', biglietto: 'Free', gps: [54.68063, 25.29543], nota: 'On 1 April the district celebrates its «independence».', fonti: ['osm'] },
        { nome: 'Trakai Island Castle', indirizzo: 'Kęstučio g. 4, Trakai (museum)', orari: 'May-September daily 10-19; March, April, October and November 10-18, closed on Mondays; December-February 10-18, closed on Mondays and Tuesdays', biglietto: '€14 from April to September, €12 from October to March; combined ticket with the Peninsula Castle €17 (site page)', telefono: '+370 528 55297', web: 'trakaimuziejus.lt', gps: [54.6525, 24.93306], nota: 'Last entry half an hour before closing. You need half a day, transport included.', fonti: ['trakai', 'osm'] },
        { nome: 'Karaim quarter and kenesa', indirizzo: 'Karaimų g., Trakai', biglietto: 'Free', gps: [54.64733, 24.93374], nota: 'The Karaims were brought here by Grand Duke Vytautas in the 14th century. The kenesa, at number 30, is usually seen from outside.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kibinai', cosa: 'Karaim pastries filled with meat, in the eateries on Karaimų Street', indirizzo: 'Karaimų g., Trakai', stato: 'usato', fonti: [] },
      ],
      dormire: 'Back to Vilnius.',
      nota: 'Out of season the castle has shorter hours and two closing days: check the calendar before you go. On the lake it is windy even in summer.',
      costiNoti: ['Island castle: €12-14 depending on the season', 'Rowing boat: €8-15 an hour (from the trip)'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: 'By bus to Riga: Old Town, Art Nouveau and the Central Market',
      paginaSito: '/destinazioni/lettonia/riga',
      racconto:
        'Four hours by bus to Riga, the last one along the Gulf. The bus station is next to the Central Market, a few minutes from the Old Town. In the afternoon Cathedral Square, the House of the Blackheads, the Swedish Gate, the Cat House and, beyond the canal, the Freedom Monument. The next day the Art Nouveau district along Alberta iela and Elizabetes iela, with the museum at number 12, then the pavilions of the Central Market, built from airship hangars, and in the evening the tower of St Peter\'s Church.',
      tratte: [
        { da: 'Vilnius, bus station', a: 'Riga, international bus station', km: 300, minuti: 240, mezzo: 'Lux Express bus or similar company', nelMioViaggio: 'about 4 hours' },
      ],
      luoghi: [
        { nome: 'House of the Blackheads', indirizzo: 'Rātslaukums 7, Riga', orari: 'Daily 10-17, closed on some dates', biglietto: '€10 (site page)', web: 'melngalvjunams.lv', gps: [56.94714, 24.10692], fonti: ['osm'] },
        { nome: 'Cathedral and Cathedral Square', indirizzo: 'Doma laukums 1, Riga', web: 'doms.lv', gps: [56.94911, 24.10474], nota: 'Organ concert programme on the website.', fonti: ['osm'] },
        { nome: 'St Peter\'s Church, the tower', indirizzo: 'Reformācijas laukums 1, Riga', biglietto: '€9, tickets on sale until 17:00', gps: [56.9475, 24.10944], nota: 'Lift up to the platform, over the Old Town and the Daugava.', fonti: ['osm'] },
        { nome: 'Art Nouveau Museum', indirizzo: 'Alberta iela 12, Riga', orari: '10-18, closed on Mondays', biglietto: '€9, interiors only €6 (site page)', web: 'jugendstils.riga.lv', gps: [56.95961, 24.10852], nota: 'A period middle-class apartment. The façades on the street are by Mikhail Eisenstein, father of the film director Eisenstein.', fonti: ['osm'] },
        { nome: 'Central Market (Centrāltirgus)', indirizzo: 'Nēģu iela 7, Riga', biglietto: 'Free', gps: [56.94433, 24.11321], nota: 'Open every day, best in the morning: smoked Baltic fish, cheeses and black rye bread.', fonti: ['osm'] },
        { nome: 'Freedom Monument', indirizzo: 'Brīvības bulvāris, Riga', biglietto: 'Free', gps: [56.95151, 24.11338], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Central Market stalls', cosa: 'Smoked fish, rupjmaize (black rye bread), cheeses', indirizzo: 'Nēģu iela 7', stato: 'usato', fonti: [] },
        { nome: 'Riga Black Balsam', cosa: 'Herbal liqueur: better in a cocktail or in hot tea than neat', stato: 'usato', fonti: [] },
      ],
      dormire: 'Riga, three nights in the Old Town (hotel not noted); alternatively the Art Nouveau district, just outside the walls.',
      nota: 'Viaggiare Sicuri reports past robberies and assaults in some nightclubs in the Old Town: take care in the evening, and always check the bill.',
      costiNoti: ['Bus Vilnius-Riga: €15-25 (from the trip)', 'St Peter\'s tower: €9'],
    },
    {
      numero: 6,
      titolo: 'Jūrmala and a last walk around Riga',
      paginaSito: '/destinazioni/lettonia/jurmala',
      racconto:
        'By train to Majori, the centre of Jūrmala: 32 km of white sand on the Gulf of Riga, a holiday resort for the tsars and later for Soviet officials, with Art Nouveau and Art Deco wooden villas in the streets behind Jomas iela. Swimming only from June to August. In the late afternoon back to Riga, for the Three Brothers on Mazā Pils Street.',
      tratte: [
        { da: 'Riga, central station', a: 'Majori (Jūrmala)', km: 22, minuti: 32, mezzo: 'Vivi train', nelMioViaggio: '30-35 minutes' },
      ],
      luoghi: [
        { nome: 'Majori beach', indirizzo: 'Jūrmala, Majori', biglietto: 'Free', gps: [56.97927, 23.81217], nota: 'Cars entering Jūrmala pay a toll; the train avoids the problem. At summer weekends the beaches fill up.', fonti: ['osm'] },
        { nome: 'Jomas iela', indirizzo: 'Jomas iela, Jūrmala', gps: [56.97366, 23.80492], nota: 'The pedestrian street of Majori: the cafés in the side streets cost less.', fonti: ['osm'] },
        { nome: 'The Three Brothers (Trīs brāļi)', indirizzo: 'Mazā Pils iela 17-21, Riga', biglietto: 'Façades free; inside is the Museum of Architecture', gps: [56.95035, 24.10429], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Riga.',
      nota: 'Trains to Jūrmala leave at least every half hour; in the evening check the last train back on the Vivi app.',
      costiNoti: ['Train Riga-Majori: €1.50 at the ticket office, €1.43 online'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'By bus to Tallinn: the Old Town and Toompea',
      paginaSito: '/destinazioni/estonia/tallinn',
      racconto:
        'Four and a half hours by bus to Tallinn, then the tram or a half-hour walk to the Viru Gate. In the evening Town Hall Square, with the town hall of 1404 and the Raeapteek, among the oldest pharmacies in Europe still open; in summer it gets dark around ten. The next day Toompea, the upper town: the castle that houses the parliament, the Alexander Nevsky Cathedral, the Kohtuotsa and Patkuli viewing platforms. In the afternoon the walls and towers, with the Kiek in de Kök, and St Olaf\'s Church.',
      tratte: [
        { da: 'Riga, international bus station', a: 'Tallinn, bus station', km: 312, minuti: 270, mezzo: 'Lux Express bus or similar company', nelMioViaggio: '4-4h30' },
      ],
      luoghi: [
        { nome: 'Town Hall Square (Raekoja plats)', indirizzo: 'Raekoja plats 1, Tallinn', orari: 'From September to May the town hall by appointment only and the tower closed; open in summer', biglietto: 'Square free; town hall €7, town hall and tower €12 (site page)', web: 'raekoda.tallinn.ee', gps: [59.43735, 24.74521], fonti: ['osm'] },
        { nome: 'Town Hall Pharmacy (Raeapteek)', indirizzo: 'Raekoja plats 11, Tallinn', orari: 'Mon-Sat 10-18, break 13:30-14:00', biglietto: 'Free for independent visitors', web: 'raeapteek.ee', gps: [59.43773, 24.74594], fonti: ['osm'] },
        { nome: 'Alexander Nevsky Cathedral', indirizzo: 'Lossi plats 10, Tallinn', biglietto: 'Free, modest dress', gps: [59.43575, 24.73932], fonti: ['osm'] },
        { nome: 'Kohtuotsa and Patkuli viewing platforms', indirizzo: 'Kohtu 12 and Patkuli trepid, Toompea', biglietto: 'Free', gps: [59.43773, 24.74221], nota: 'Kohtuotsa is often crowded, Patkuli quieter.', fonti: ['osm'] },
        { nome: 'Kiek in de Kök and the towers', indirizzo: 'Komandandi tee 2, Tallinn', orari: 'October-April Tue-Sun 11-18, closed on Mondays; May-September daily 11-18', biglietto: 'Full museum €16; four towers (Kiek in de Kök, Maiden Tower, Marstal, Gate Tower) €12; bastion passages €10', telefono: '+372 5386 8873', web: 'linnamuuseum.ee', gps: [59.4347, 24.74127], fonti: ['kiek', 'osm'] },
        { nome: 'St Olaf\'s Church (Oleviste)', indirizzo: 'Lai 50, Tallinn', orari: 'Viewing platform from April to the end of October, closed in winter', web: 'oleviste.ee', gps: [59.44132, 24.7479], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kiluvõileib', cosa: 'Black bread with marinated sprats, the Estonian snack. In winter verivorst, blood sausage with lingonberries', stato: 'usato', fonti: [] },
      ],
      dormire: 'Tallinn, two nights inside the walls or near the Viru Gate (hotel not noted). Kalamaja is the more residential alternative.',
      nota: 'The restaurants on Town Hall Square cost more than those in the side streets. On cruise ship days the upper town fills up in the morning.',
      costiNoti: ['Bus Riga-Tallinn: €15-25 (from the trip)', 'Four towers: €12'],
    },
    {
      numero: 9,
      titolo: 'Kadriorg, Telliskivi and departure',
      paginaSito: '/esperienze/estonia/tallinn-kadriorg-kumu',
      racconto:
        'In the morning Kadriorg Park, commissioned in 1718 by Peter the Great for Catherine I and designed by Niccolò Michetti, with the Baroque palace and the Kumu, the Estonian art museum. In the early afternoon Telliskivi Creative City, the former industrial and railway area behind Balti jaam station, with shops, street art and breweries. Then the tram to the airport, one of the closest to a city centre in Europe.',
      tratte: [
        { da: 'Old Town', a: 'Kadriorg', km: 3, minuti: 10, mezzo: 'tram 1 or 3' },
        { da: 'Tallinn centre', a: 'Tallinn Airport (TLL)', km: 7, minuti: 20, mezzo: 'tram 4', nelMioViaggio: '15-20 minutes' },
      ],
      luoghi: [
        { nome: 'Kumu, art museum', indirizzo: 'Weizenbergi 34 / Valge 1, 10127 Tallinn', orari: 'Tue, Wed and Fri-Sun 10-18, Thursday 10-20, closed on Mondays; ticket office until half an hour before closing. Closed on 24, 25 and 31 December', biglietto: '€16 (site page)', web: 'kumu.ekm.ee', gps: [59.43847, 24.79102], nota: 'Kadriorg Palace is also closed on Mondays; the park is always open.', fonti: ['kumu', 'osm'] },
        { nome: 'Telliskivi Creative City', indirizzo: 'Telliskivi 60a, Tallinn', biglietto: 'Free', gps: [59.43893, 24.72873], nota: 'Shops and venues keep their own hours; Saturday is the liveliest day.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Telliskivi', cosa: 'Street food and craft breweries in the old sheds', indirizzo: 'Telliskivi 60a', stato: 'usato', fonti: [] },
      ],
      dormire: 'No overnight stay.',
      nota: 'Since May 2026 on Tallinn\'s public transport you pay by card or phone at every door: €2 an hour, never more than €5.50 a day.',
      costiNoti: ['Kumu: €16', 'Tram to the airport: €2'],
    },
  ],
  mappa: {
    percorso: ['Vilnius', 'Riga', 'Tallinn'],
    legenda: 'Solid line: from Vilnius to Tallinn by bus, with the half-day trips to Trakai and Jūrmala.',
    notaTempi: 'Road kilometres estimated without traffic (OSRM on OpenStreetMap). Buses and trains: times noted on the trip and the companies\' 2026 timetables.',
    notaTempiFonti: ['osrm', 'lux'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'ID document', valore: 'For Italian citizens: an identity card valid for travel abroad or a passport, valid for the whole length of the stay. No visa.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'EU and Schengen', valore: 'All three countries are in the EU, in Schengen and in the euro: no checks between Lithuania, Latvia and Estonia.' },
        { voce: 'EES and ETIAS', valore: 'The EES system only registers non-EU citizens: for Italian citizens nothing changes. ETIAS is not yet active.' },
        { voce: 'Medicines', valore: 'In Estonia the rules on medicines are stricter: for particular drugs, such as sleeping pills, bring the original packaging and the prescription translated into English, with the active ingredient.', fonti: ['vs-ee'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'Health card', valore: 'With the European Health Insurance Card (EHIC, the Italian TEAM) urgent treatment is covered as for residents, apart from the patient\'s contribution.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Facilities', valore: 'Good in Estonia, adequate in Lithuania; in Latvia public hospitals are below the EU average. The Italian Embassy in Riga publishes a list of facilities.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Insurance', valore: 'A policy with medical expenses and repatriation is recommended, for private clinics.' },
        { voce: 'Vaccinations', valore: 'None compulsory. If you spend a lot of time in the woods, ask your doctor about tick-borne encephalitis.' },
      ],
    },
    {
      titolo: 'Money, phone, power, time',
      righe: [
        { voce: 'Currency', valore: 'Euro in all three countries: Estonia since 2011, Latvia since 2014, Lithuania since 2015.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Cards', valore: 'Cards and contactless almost everywhere, public transport included; cash only for the smallest market stalls.' },
        { voce: 'SIM', valore: 'For Italian SIMs, EU roaming is included in the tariff: you do not need a local SIM.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Dialling codes', valore: 'Lithuania +370, Latvia +371, Estonia +372.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Time zone', valore: 'One hour ahead of Italy all year round, daylight saving time included.', fonti: ['vs-lt', 'vs-lv'] },
        { voce: 'Power', valore: '230 V, type C and F sockets: Italian plugs with two thin pins fit, Italian three-pin in-line plugs need an adapter.' },
      ],
    },
    {
      titolo: 'Climate and season',
      righe: [
        { voce: 'When to go', valore: 'May-September, the period of the trip. June-August is the warmest, with up to 17-19 hours of daylight, but also the most expensive. Swimming at Jūrmala only in summer.' },
        { voce: 'Winter', valore: 'In Lithuania an average of -4 °C with lows of -20; in Estonia very harsh winters with snow and ice. The cities hold up, with the Christmas markets, but the days are very short and some museums close one extra day.', fonti: ['vs-lt', 'vs-ee'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Between the capitals', valore: 'Lux Express, Ecolines and other companies\' buses: Vilnius-Riga about 4 hours, Riga-Tallinn 4-4h35, several departures a day, comfortable seats, sockets and Wi-Fi. Cheaper online in advance.', fonti: ['lux'] },
        { voce: 'Vilnius', valore: 'Train from the airport to the station, €0.90, with the LTG Link app, online or at the machines; departures from the airport between 7:10 and 19:20, not frequent. Buses 3G and 88 with the city ticket. Bolt for taxis.', fonti: ['vno'] },
        { voce: 'Riga', valore: 'Vivi trains to Jūrmala from the central station, at least every half hour.', fonti: ['jurmala'] },
        { voce: 'Tallinn', valore: '€2 hourly ticket paying by card at every door, daily cap €5.50. Tram 4 goes to the airport.', fonti: ['tallinn-bus'] },
        { voce: 'Car', valore: 'Not needed at any stop. Cars entering Jūrmala pay a toll.' },
      ],
    },
    {
      titolo: 'Safety',
      righe: [
        { voce: 'In general', valore: 'Three safe countries by European standards. Pickpockets in the old towns, at the station and in the markets, especially in Tallinn.', fonti: ['vs-lt', 'vs-ee'] },
        { voce: 'Nightlife', valore: 'In Riga be careful in the bars and clubs of the Old Town; in Tallinn there are reports of drinks being spiked: do not leave your glass unattended.', fonti: ['vs-lv', 'vs-ee'] },
        { voce: 'Borders', valore: 'Caution near the borders with Russia and Belarus; in Latvia the state of emergency applies in the border districts. This itinerary does not go there.', fonti: ['vs-lt', 'vs-lv', 'vs-ee'] },
        { voce: 'Alert apps', valore: 'In Lithuania the LT72 app, in Latvia 112 Latvija, with information on emergencies.', fonti: ['vs-lt', 'vs-lv'] },
        { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app.' },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Churches', valore: 'Shoulders and legs covered in Orthodox churches and at the Gate of Dawn; in Orthodox churches a headscarf for women is appreciated.' },
        { voce: 'Languages', valore: 'Do not greet people in Russian: it is widely spoken, but for many it is a sensitive matter. English works everywhere, especially with younger people.' },
        { voce: 'Flowers', valore: 'If you bring someone flowers, bring an odd number: even numbers are for funerals.' },
        { voce: 'Variations', valore: 'From Tallinn, Helsinki is two hours away by ferry; from Vilnius, Kaunas by train; from Riga, Sigulda and Gauja National Park.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Lithuania, emergencies', valore: '112 (police, ambulance, fire brigade)', fonti: ['vs-lt'] },
      { voce: 'Latvia, emergencies', valore: '112 · ambulance 113 · police 110', fonti: ['vs-lv'] },
      { voce: 'Latvia, tourist police', valore: '+371 6718 1818 (English and Russian)', fonti: ['vs-lv'] },
      { voce: 'Estonia, emergencies', valore: '112', fonti: ['vs-ee'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Vilnius', cosa: 'Out-of-hours emergency mobile +370 682 62006', indirizzo: 'Žvejų g. 14A, LT-09310 Vilnius', telefono: '+370 5 212 0620 · ambasciata.vilnius@esteri.it · consolare.vilnius@esteri.it', stato: 'ufficiale', fonti: ['vs-lt'] },
      { nome: 'Embassy of Italy in Riga', cosa: 'Emergency mobile +371 2927 3027', indirizzo: 'Teātra iela 9, LV-1050 Riga', telefono: '+371 6721 6069 · consolare.riga@esteri.it', web: 'ambriga.esteri.it', stato: 'ufficiale', fonti: ['vs-lv'] },
      { nome: 'Embassy of Italy in Tallinn', cosa: 'Out-of-hours on-call mobile +372 516 5723', indirizzo: 'Vene 2, 15075 Tallinn', telefono: '+372 627 6160 · consolare.tallinn@esteri.it', web: 'ambtallinn.esteri.it', stato: 'ufficiale', fonti: ['vs-ee'] },
    ],
    ospedali: [
      { nome: 'Santaros klinikos university hospital', cosa: 'Vilnius, the large university hospital with an emergency department', indirizzo: 'Santariškių g. 2, Vilnius', stato: 'ufficiale', avviso: 'Known address, not rechecked on the hospital\'s website.', fonti: [] },
      { nome: 'Pauls Stradiņš university hospital', cosa: 'Riga, emergency department', indirizzo: 'Pilsoņu iela 13, Riga', stato: 'ufficiale', avviso: 'Known address, not rechecked. The Italian Embassy in Riga publishes a list of facilities on its website.', fonti: ['vs-lv'] },
      { nome: 'North Estonia Medical Centre (PERH)', cosa: 'Tallinn, emergency department', indirizzo: 'J. Sütiste tee 19, Tallinn', stato: 'ufficiale', avviso: 'Known address, not rechecked on the hospital\'s website.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Lux Express', cosa: 'Buses Vilnius-Riga-Tallinn, tickets online', web: 'luxexpress.eu', stato: 'non-provato', fonti: ['lux'] },
        { nome: 'LTG Link', cosa: 'Lithuanian trains: Vilnius airport and Trakai', web: 'ltglink.lt', stato: 'ufficiale', fonti: ['vno'] },
        { nome: 'Vivi', cosa: 'Latvian trains, Riga-Jūrmala line', web: 'vivi.lv', stato: 'ufficiale', fonti: ['jurmala'] },
        { nome: 'Tallinn public transport', cosa: 'Tickets and fares for tourists', web: 'tallinn.ee', stato: 'ufficiale', fonti: ['tallinn-bus'] },
      ],
    },
    {
      gruppo: 'Museums and information',
      voci: [
        { nome: 'Trakai History Museum', cosa: 'Island and Peninsula castles, Karaim museum', telefono: '+370 528 55297', web: 'trakaimuziejus.lt', stato: 'ufficiale', fonti: ['trakai'] },
        { nome: 'Tallinn City Museum', cosa: 'Kiek in de Kök, towers and bastions', telefono: '+372 5386 8873', web: 'linnamuuseum.ee', stato: 'ufficiale', fonti: ['kiek'] },
        { nome: 'Tallinn tourist information centre', cosa: 'Niguliste 2, Old Town', telefono: '+372 645 7777', web: 'visittallinn.ee', stato: 'ufficiale', fonti: ['vs-ee'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight from Italy to Vilnius and back from Tallinn' },
      { voce: 'Bus Vilnius-Riga', costo: '€15-25', nota: 'from the trip, depending on how far ahead you book' },
      { voce: 'Bus Riga-Tallinn', costo: '€15-25', nota: 'from the trip' },
      { voce: 'Vilnius airport train', costo: '€0.90' },
      { voce: 'Gediminas Tower and funicular', costo: '€8 + €2-3', nota: 'from the trip' },
      { voce: 'Trakai Castle', costo: '€12-14' },
      { voce: 'Trains to Trakai and Jūrmala', costo: 'a few euros each way', nota: 'Jūrmala €1.43-1.50' },
      { voce: 'St Peter\'s tower in Riga', costo: '€9' },
      { voce: 'Tallinn\'s four towers', costo: '€12' },
      { voce: 'Kumu', costo: '€16' },
      { voce: 'Meals', nota: 'normal meal €8-18 per person (from the trip); Tallinn the most expensive of the three' },
      { voce: 'Accommodation, 8 nights', nota: 'June-August the most expensive period in the old towns' },
    ],
    nota: 'You pay in euros in all three countries. Prices «from the trip» are those noted on the trip; the others come from the official websites or from the site\'s pages updated to 2026.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card valid for travel abroad or passport', 'European Health Insurance Card (EHIC)', 'Policy with medical expenses', 'Bus tickets between the capitals', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Layers and a windproof jacket even in summer, for the lake at Trakai and the beach', 'Comfortable shoes for the cobbles of Toompea and the Old Town', 'Swimsuit, if you go between June and August', 'Clothes covering shoulders and legs for the churches', 'In winter a down jacket, hat, gloves and non-slip shoes'] },
    { gruppo: 'Tech', voci: ['Adapter for C/F sockets', 'Power bank', 'Apps: Lux Express, LTG Link, Vivi, Bolt'] },
  ],
  lingua: {
    nome: 'Lithuanian, Latvian and Estonian',
    pronuncia: 'Three different languages: each phrase is written in Lithuanian · Latvian · Estonian. They are read almost as they are written. «š» is the «sh» of «shop», «ž» the «s» of «pleasure» (the French «j»), «č» the «ch» of «church»; in Latvian the line over a vowel lengthens it; in Estonian «õ» is a vowel between «o» and «e» and the stress always falls on the first syllable. In the capitals English is enough.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hi, hello', loc: 'labas · sveiki · tere' },
        { it: 'Good day', loc: 'laba diena · labdien · tere päevast' },
        { it: 'Thank you', loc: 'ačiū · paldies · aitäh' },
        { it: 'Please, you\'re welcome', loc: 'prašau · lūdzu · palun' },
        { it: 'Excuse me', loc: 'atsiprašau · atvainojiet · vabandage' },
        { it: 'Yes · No', loc: 'taip/ne · jā/nē · jah/ei' },
        { it: 'Goodbye', loc: 'viso gero · uz redzēšanos · head aega' },
      ],
    },
    {
      gruppo: 'Getting around',
      frasi: [
        { it: 'How much is it?', loc: 'kiek kainuoja? · cik maksā? · kui palju maksab?' },
        { it: 'Bus station', loc: 'autobusų stotis · autoosta · bussijaam' },
        { it: 'Railway station', loc: 'geležinkelio stotis · dzelzceļa stacija · raudteejaam' },
        { it: 'Old Town', loc: 'Senamiestis · Vecrīga · Vanalinn' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'The bill, please', loc: 'sąskaitą, prašau · rēķinu, lūdzu · arve, palun' },
        { it: 'Water', loc: 'vanduo · ūdens · vesi' },
        { it: 'Beer', loc: 'alus · alus · õlu' },
        { it: 'Cheers!', loc: 'į sveikatą! · priekā! · terviseks!' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'padėkite! · palīgā! · appi!' },
        { it: 'Hospital', loc: 'ligoninė · slimnīca · haigla' },
        { it: 'Pharmacy', loc: 'vaistinė · aptieka · apteek' },
        { it: 'Police', loc: 'policija · policija · politsei' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'vienas · viens · üks' },
    { it: '2', loc: 'du · divi · kaks' },
    { it: '3', loc: 'trys · trīs · kolm' },
    { it: '4', loc: 'keturi · četri · neli' },
    { it: '5', loc: 'penki · pieci · viis' },
    { it: '10', loc: 'dešimt · desmit · kümme' },
    { it: '20', loc: 'dvidešimt · divdesmit · kakskümmend' },
    { it: '100', loc: 'šimtas · simts · sada' },
  ],
  pagineSito: [
    { titolo: 'The trip: Baltic capitals in 9 days', path: '/viaggi/capitali-baltiche' },
    { titolo: 'Vilnius', path: '/destinazioni/lituania/vilnius' },
    { titolo: 'Trakai', path: '/destinazioni/lituania/trakai' },
    { titolo: 'Riga', path: '/destinazioni/lettonia/riga' },
    { titolo: 'Jūrmala', path: '/destinazioni/lettonia/jurmala' },
    { titolo: 'Tallinn', path: '/destinazioni/estonia/tallinn' },
  ],
  nonVerificato: [
    '2026 price of Gediminas Tower and the funicular: the trip says €8 plus €2-3, an undated page of the National Museum says €5',
    '2026 prices of Trakai Castle and the combined ticket: the official PDF price list could not be read; the figures from the site\'s page apply (€14/12, combined €17). Month-by-month opening hours checked on the website',
    'Lux Express timetables and prices: only from online resellers, times 4-4h35, prices from about €15-25',
    'St Peter\'s tower in Riga (€9), train to Jūrmala (€1.43-1.50): only from tourist sources',
    'Prices of the Palace of the Grand Dukes, the House of the Blackheads, the Art Nouveau Museum, Tallinn town hall and the Kumu: from the site\'s pages updated to 2026, not rechecked',
    'Vilnius-Trakai train: price and timetable not found, to be checked on the LTG Link app',
    'Addresses of the emergency departments in Vilnius, Riga and Tallinn: known, not rechecked on the hospitals\' websites',
    'Dates of the trip, hotels and restaurants used: not noted',
  ],
  consultate: 'Consulted on 2 Dec 2026. Bus prices and timetables change often: before paying, always check the official source.',
  fonti: [
    { id: 'vs-lt', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Lithuania country page (updated 24 Jun 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/LTU.json' },
    { id: 'vs-lv', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Latvia country page (updated 18 Nov 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/LVA.json' },
    { id: 'vs-ee', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Estonia country page (updated 20 Nov 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/EST.json' },
    { id: 'vno', titolo: 'Vilnius Airport, train to the city', url: 'https://vilnius-airport.lt/en/?p=7242' },
    { id: 'lnm', titolo: 'National Museum of Lithuania, admission', url: 'https://lnm.lt/senasvetaine/en/admission/' },
    { id: 'trakai', titolo: 'Trakai History Museum, opening hours', url: 'https://trakaimuziejus.lt/en/' },
    { id: 'lux', titolo: 'Omio, Lux Express buses Riga-Tallinn (timetables and prices)', url: 'https://www.omio.com/buses/riga/tallinn' },
    { id: 'jurmala', titolo: 'Live Riga, visiting Jūrmala from Riga', url: 'https://www.liveriga.com/en/14947-visiting-jurmala-from-riga' },
    { id: 'kiek', titolo: 'Tallinn City Museum, Kiek in de Kök: visitor information', url: 'https://linnamuuseum.ee/en/kiek-in-de-kok/visitor-info/' },
    { id: 'kumu', titolo: 'Kumu Art Museum', url: 'https://kumu.ekm.ee/en/' },
    { id: 'tallinn-bus', titolo: 'City of Tallinn, ticket information for tourists', url: 'https://www.tallinn.ee/est/pilet/Ticket-information-for-tourists' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
