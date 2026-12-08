import type { FonteGuida, Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/lapponia-svedese-abisko.ts.
 *
 * PDF guide «Swedish Lapland, New Year under the aurora». The story comes from
 * src/content/viaggi/14-lapponia-svedese-abisko.md and from the overnight stays in
 * src/content/viaggi-dati/lapponia-svedese-abisko.ts. The itinerary was
 * rebuilt from the agency documents: first person only for the memories
 * confirmed by the author (New Year at the pub, the Aurora Sky Station, the cold
 * down to -25/-26 °C, the hotels, the snowmobile and the aurora seen on the evening of Day 4).
 * Trip from 30 Dec 2025 to 5 Jan 2026. He did not do the huskies:
 * they stay only as an alternative, as a guide entry (answers of 3 Dec 2026).
 *
 * Country sources: Viaggiare Sicuri, Sweden page (updated 11 Nov 2026). Prices
 * of Aurora Sky Station, LKAB mine, ICEHOTEL, trains and transport
 * rechecked on the web on 2 Dec 2026. Road distances: OSRM on
 * OpenStreetMap; coordinates: OpenStreetMap (Nominatim).
 */

const fonti: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Sweden country page (updated 11 Nov 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/SWE' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo (trip registration for Italian citizens)', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/SEK on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=SEK' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  { id: 'stf-night', titolo: 'STF, Aurora Sky Station Night Visit, 2026-27 season', url: 'https://www.swedishtouristassociation.com/activities/abisko-stf-aurora-sky-station-night-visit/' },
  { id: 'stf-dinner', titolo: 'STF, Aurora Sky Station Northern Light Dinner', url: 'https://www.swedishtouristassociation.com/activities/abisko-aurora-sky-station-northern-light-dinner/' },
  { id: 'ass', titolo: 'Aurora Sky Station, official website (winter chairlift)', url: 'https://auroraskystation.se/vinter/linbana-vinter/' },
  { id: 'stf-abisko', titolo: 'STF Abisko Mountain Station', url: 'https://www.swedishtouristassociation.com/facilities/stf-abisko-mountain-station/' },
  { id: 'lkab', titolo: 'Kiruna Lapland, LKAB mine tour', url: 'https://kirunalapland.se/en/mine-tour/' },
  { id: 'icehotel', titolo: 'ICEHOTEL, tickets and opening hours', url: 'https://www.icehotel.com/tickets-opening-hours' },
  { id: 'kl-treno', titolo: 'Kiruna Lapland, by train to Kiruna and Abisko', url: 'https://kirunalapland.se/en/travel-to-kiruna/train/' },
  { id: 'snalltaget', titolo: 'Snälltåget, aurora train (winter 2026-27)', url: 'https://boka.snalltaget.se/en/aurora' },
  { id: 'swedavia-bus', titolo: 'Swedavia, bus from Kiruna airport', url: 'https://www.swedavia.com/kiruna/to-from/bus/' },
  { id: 'arlanda-express', titolo: 'Arlanda Express, official website', url: 'https://www.arlandaexpress.com' },
  { id: 'hurbra', titolo: 'Hur bra, Arlanda Express: Early Bird at 199 SEK and full price 349 SEK', url: 'https://hurbra.se/arlanda-express-early-bird-2026/' },
  { id: 'kyrka', titolo: 'Svenska kyrkan, Kiruna parish', url: 'https://www.svenskakyrkan.se/kiruna' },
  { id: 'naturum', titolo: 'Länsstyrelsen Norrbotten, naturum Abisko', url: 'https://www.lansstyrelsen.se/norrbotten/besoksmal/naturum-i-norrbottens-lan/naturum-abisko.html' },
  { id: 'parco', titolo: 'Sveriges nationalparker, Abisko National Park', url: 'https://www.sverigesnationalparker.se/en/parks/abisko-national-park/' },
  { id: 'vasa', titolo: 'Vasamuseet', url: 'https://www.vasamuseet.se' },
  { id: '1177-kiruna', titolo: '1177, Akutmottagning Kiruna sjukhus', url: 'https://www.1177.se/hitta-vard/kontaktkort/Akutmottagning-och-IVAK-Kiruna-sjukhus/' },
  { id: '1177-sg', titolo: '1177, Akutmottagningen Capio S:t Görans sjukhus', url: 'https://www.1177.se/hitta-vard/kontaktkort/Akutmottagningen-Capio-St-Gorans-Sjukhus/' },
  { id: 'transportstyrelsen', titolo: 'Transportstyrelsen, winter tyres', url: 'https://www.transportstyrelsen.se/en/road/Vehicles/winter-tyres' },
]

export const guidaLapponiaSvedeseAbisko: Guida = {
  slug: 'lapponia-svedese-abisko',
  tripSlug: 'lapponia-svedese-abisko',
  paese: 'Sweden',
  titolo: 'Swedish Lapland, New Year under the aurora',
  sottotitolo: 'Seven days between Stockholm, Kiruna and Abisko: Aurora Sky Station and snowmobile. Flights, trains, 2026-27 season prices and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I wanted a New Year unlike any before: no big dinner, just darkness, real cold and the chance to see the aurora. I spent it in a well-known pub in Kiruna, between 2025 and 2026, then two nights in Abisko with the Aurora Sky Station chairlift and the snowmobile. The thermometer reached -25/-26 °C: a dry cold that, if you wrap up well, does not get into your bones. Your nose is another story.',
    'Here you will find the flights and trains of the trip, the 2026-27 season prices of the Aurora Sky Station, the LKAB mine and the ICEHOTEL, daylight hours, the embassy and hospitals, the budget in kronor and a Swedish phrasebook.',
    'The trip was organised by an agency and the prices in the quote are not today\'s: some have changed quite a lot. I rechecked them in December 2026. Before booking, always look at the source.',
  ],
  cosaInPiu: [
    'A page for each stop with flights, trains, GPS coordinates and QR codes',
    'Aurora Sky Station 2026-27: Night Visit, dinner at the top, times and what happens when it is windy',
    'Kiruna-Abisko trains: which stop, and what changes with the December 2026 timetable',
    'Kiruna church after its 2025 move, the LKAB mine and the ICEHOTEL with updated prices',
    'Embassy of Italy in Stockholm, honorary vice consulate in Luleå, hospitals in Kiruna and Stockholm',
    'Budget in kronor and euros, packing list for -25 °C, Swedish phrasebook',
  ],
  tappe: [
    { nome: 'Stockholm', gps: [59.33138, 18.05804], giorno: 'Day 1 · Days 6-7', etichetta: 'destra' },
    { nome: 'Kiruna', gps: [67.84956, 20.30609], giorno: 'Day 2 · Day 5', etichetta: 'destra' },
    { nome: 'Abisko', gps: [68.35738, 18.78247], giorno: 'Days 3-4', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Milan → Stockholm',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'Evening flight from Milan, landing at Stockholm Arlanda late in the evening. I slept at the Radisson Blu Royal Viking, next to the central station: a transit night before the next day\'s flight to Kiruna.',
      tratte: [
        { da: 'Milan', a: 'Stockholm Arlanda', km: 1650, minuti: 165, mezzo: 'flight' },
        { da: 'Arlanda', a: 'Stockholm Central', km: 42, minuti: 18, mezzo: 'Arlanda Express' },
      ],
      luoghi: [
        { nome: 'Arlanda Express', orari: 'Trains every 12-15 minutes; one ticket is valid on any departure', biglietto: 'Adults 349 SEK one way; Early Bird 199 SEK if bought at least five days in advance', web: 'arlandaexpress.com', nota: '18 minutes to the central station. Cheaper, slower alternatives: the commuter train with the airport supplement and the Flygbussarna buses. By taxi, the price is on the yellow sticker on the window: check it before getting in.', fonti: ['arlanda-express', 'hurbra'] },
        { nome: 'Radisson Blu Royal Viking', indirizzo: 'Vasagatan 1, Stockholm, opposite the central station', gps: [59.33138, 18.05804], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Radisson Blu Royal Viking, Vasagatan 1, next to the central station (GPS 59.33138, 18.05804). Handy if you arrive late and fly out again in the morning.',
      nota: 'In late December flights to Kiruna are few and full: the night in Stockholm means you will not miss the connection if the flight from Italy is late. Snow clothing in your hand luggage: in Kiruna you need it as soon as you land.',
    },
    {
      numero: 2,
      titolo: 'Kiruna, New Year',
      paginaSito: '/destinazioni/svezia/kiruna',
      racconto:
        'In the morning, the flight to Kiruna. In the afternoon, the first walk around town: the red wooden church and the centre, which is moving piece by piece because of the expansion of the LKAB iron mine. I spent New Year in town, in a well-known pub in the centre: I think it was called the Bishops Arms. The cold made itself felt right away. I slept at STF Malmfältens Folkhögskola.',
      tratte: [
        { da: 'Stockholm Arlanda', a: 'Kiruna (KRN)', km: 990, minuti: 95, mezzo: 'domestic flight' },
        { da: 'Kiruna Airport', a: 'Malmfältens Folkhögskola', km: 11, minuti: 13, mezzo: 'airport bus or taxi', nelMioViaggio: 'about 20 minutes by bus' },
      ],
      luoghi: [
        { nome: 'Kiruna Airport (KRN)', gps: [67.82006, 20.33308], nota: 'The bus to the centre is timed with the flights, about 20 minutes; ticket on board by card or cash, or with the Länstrafiken app. There is no cash machine at the airport.', fonti: ['swedavia-bus', 'osm'] },
        { nome: 'Kiruna Church (Kiruna kyrka)', indirizzo: 'New centre of Kiruna, between the cemetery and the new square', gps: [67.84959, 20.28885], orari: 'Interior closed for works until the reopening expected in 2027; the exterior can always be seen', biglietto: 'Free', web: 'svenskakyrkan.se/kiruna', nota: 'Wooden church from 1912. On 19 and 20 Aug 2025 it was moved in one piece about 5 km to the new centre. If you go today, you will find it there, not where earlier visitors saw it.', fonti: ['kyrka', 'osm'] },
        { nome: 'New centre and Kristallen town hall', gps: [67.849, 20.30277], nota: 'The 2018 town hall was the first building of the new centre, about three kilometres east of old Kiruna. A walk between the old and new centres tells the story of the move.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pub in central Kiruna, I think the Bishops Arms', cosa: 'New Year\'s Eve', stato: 'usato', fonti: [] },
      ],
      dormire: 'STF Malmfältens Folkhögskola, in the Högalid area, near Campingvägen (GPS 67.86149, 20.23546): simple accommodation in STF style, the Swedish Tourist Association.',
      nota: 'Around Christmas and New Year the sun does not rise in Kiruna: there is a blue light for a few hours in the middle of the day, and that is when to walk around town. At New Year many restaurants have reduced hours or close: book dinner.',
    },
    {
      numero: 3,
      titolo: 'Abisko and the Aurora Sky Station',
      paginaSito: '/esperienze/svezia/aurora-sky-station',
      racconto:
        'Train from Kiruna to Abisko, a good hour through ever barer landscape. I settled in at STF Abisko Turiststation, the mountain station inside the national park, where the Aurora Sky Station chairlift starts. The first evening I went up there, and it was wow: an experience hard to put into words.',
      tratte: [
        { da: 'Kiruna', a: 'Abisko Turiststation', km: 96, minuti: 75, mezzo: 'train', nelMioViaggio: 'a good hour' },
      ],
      luoghi: [
        { nome: 'Kiruna-Abisko train', orari: 'Until 12 Dec 2026, SJ train 98 leaves Kiruna at 9:29 for Abisko and Narvik, and train 99 returns to Kiruna at 17:53. From December 2026 the timetable changes: check it on sj.se. From 19 Dec 2026 to 10 Apr 2027 there is also Snälltåget, on Saturdays.', nota: 'Get off at Abisko Turiststation, in front of the STF station. Abisko Östra is the village, about 4 km further east.', web: 'sj.se', fonti: ['kl-treno', 'snalltaget'] },
        { nome: 'STF Abisko Turiststation', indirizzo: 'E10, 981 07 Abisko', gps: [68.35738, 18.78247], telefono: '+46 10 190 2360 (reception)', web: 'swedishtouristassociation.com', nota: 'The chairlift and the Kungsleden start here; you can rent equipment in the shop.', fonti: ['stf-abisko', 'ass', 'osm'] },
        { nome: 'Aurora Sky Station, Night Visit', indirizzo: 'Mount Nuolja, departing from STF Abisko Turiststation', gps: [68.36169, 18.72341], orari: '2026-27 season until 27 Mar 2027, from 20:30 to 1:00', biglietto: 'From 1,295 SEK per person (about 115 €), with guide, return chairlift, thermal overall and boots', web: 'auroraskystation.se', nota: 'Maximum 40 people, minimum age 12. Booking required. In strong wind the chairlift does not run and the evening moves to a Sami tent (lavvu) in the valley.', fonti: ['stf-night', 'osm'] },
        { nome: 'Aurora Sky Station, Northern Light Dinner', biglietto: 'From 2,395 SEK per person (about 213 €)', nota: 'Four-course dinner at the top; limited places, online booking with STF.', fonti: ['stf-dinner'] },
        { nome: 'Abiskojåkka canyon', gps: [68.36389, 18.7875], biglietto: 'Free access', nota: 'A few minutes\' walk from the station, with the frozen Torneträsk in the background. In winter, during the midday daylight hours, with microspikes.', fonti: ['parco', 'osm'] },
        { nome: 'Naturum Abisko', gps: [68.35812, 18.78489], orari: '1 Dec-13 Feb: Tuesday, Thursday and Saturday 14-17', biglietto: 'Free', nota: 'The park visitor centre, next to the STF station.', fonti: ['naturum', 'osm'] },
      ],
      mangiare: [
        { nome: 'STF Abisko Turiststation restaurant', cosa: 'Breakfast often included at STF facilities', stato: 'usato', fonti: [] },
      ],
      dormire: 'STF Abisko Turiststation, two nights, inside the national park (GPS 68.35738, 18.78247). Basic, with an atmosphere all of its own.',
      nota: 'Abisko has a dry microclimate, the «blue hole»: the surrounding mountains divert the clouds more often than in the rest of the region. At the top the wind makes the cold harsher: layers, balaclava, double gloves.',
      costiNoti: ['Chairlift from 260 SEK', 'Night Visit from 1,295 SEK', 'Dinner at the top from 2,395 SEK', 'The package with an overnight stay at the top is no longer on sale'],
    },
    {
      numero: 4,
      titolo: 'Abisko, snowmobile and aurora',
      paginaSito: '/esperienze/svezia/motoslitta-lago-ghiacciato',
      racconto:
        'A full day, with the snowmobile on the park\'s frozen lake: the most adrenaline-filled activity of the trip. No huskies: we chose the snowmobile. That evening the aurora showed up, though not for long. I slept again at STF Abisko Turiststation.',
      tratte: [],
      senzaStrada: 'No transfers: the excursions leave from the STF station or the village, with pick-up by the operator.',
      luoghi: [
        { nome: 'Snowmobile on the Torneträsk', gps: [68.367, 19.1], biglietto: 'In the trip quote: guided, riding in a towed sled, about 2 hours, 100-110 €; self-drive, half a day, 150-250 €', nota: 'For self-drive you need a driving licence. The operator provides overall, boots, gloves and helmet. The driver is liable for damage: ask about the excess and insurance.', fonti: [] },
        { nome: 'Husky sledding with aurora hunt (alternative, not done)', biglietto: '240 € per person in the trip quote; daytime versions from about 70 €', nota: 'Pick-up at STF Abisko Turiststation: be there 45 minutes early. In the passenger version you sit still for a long time and feel the cold more.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'STF Abisko Turiststation.',
      nota: 'The aurora is not guaranteed: check the forecasts and the sky, and if you have several evenings, put the most expensive outing on the one with the best weather. At New Year the snowmobile (and the huskies, if you want them) must be booked before you leave. Phone and camera batteries warm in your pocket.',
      costiNoti: ['Excursions in Abisko: 450-500 € per person for the three guided tours (trip quote)'],
    },
    {
      numero: 5,
      titolo: 'Abisko → Kiruna',
      paginaSito: '/destinazioni/svezia/kiruna',
      racconto:
        'Train back towards Kiruna and a night at the Elite Hotel Frost, with its spa: a clear change of pace after the basic nights at the mountain station.',
      tratte: [
        { da: 'Abisko Turiststation', a: 'Kiruna', km: 96, minuti: 75, mezzo: 'train' },
        { da: 'Kiruna', a: 'Jukkasjärvi (ICEHOTEL)', km: 14, minuti: 16, mezzo: 'bus 501 or car, optional' },
      ],
      luoghi: [
        { nome: 'LKAB mine, guided tour', indirizzo: 'Meeting point at Kiruna Tourist Center, Malmvägen 9B, 15 minutes early', biglietto: 'Adults 590 SEK (about 53 €), students and over-65s 490 SEK, children 6-15 190 SEK; transfer, guide and coffee included', orari: 'All year round, days and times depending on the season', web: 'kirunalapland.se', nota: 'Three hours, down to the visitor centre 540 metres underground. Minimum age 6 and height 110 cm. Limited places: book online. Not done on this trip.', fonti: ['lkab'] },
        { nome: 'ICEHOTEL, Jukkasjärvi', gps: [67.85021, 20.59642], orari: 'From December 2026 art exhibition 10-18, Icebar 11-20', biglietto: '325 SEK for adults', web: 'icehotel.com', nota: 'Card payments only: no cash anywhere on the premises. Not done on this trip.', fonti: ['icehotel', 'osm'] },
        { nome: 'Elite Hotel Frost, spa', indirizzo: 'Torggatan, new centre of Kiruna', gps: [67.84956, 20.30609], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Elite Hotel Frost - Hotel & Spa, Torggatan, new centre of Kiruna (GPS 67.84956, 20.30609), with an in-house spa.',
      nota: 'In extreme cold a train can be cancelled. That leaves the regional bus, with different times, or a taxi, which costs more on those days: keep some slack in the transport budget.',
    },
    {
      numero: 6,
      fino: 7,
      titolo: 'Kiruna → Stockholm and home',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'The afternoon flight, at 16:40, took me back to Stockholm, again to the Radisson Blu Royal Viking. The next day, the flight to Milan at 17:35, landing in the evening.',
      tratte: [
        { da: 'Elite Hotel Frost', a: 'Kiruna Airport', km: 5, minuti: 7, mezzo: 'airport bus or taxi' },
        { da: 'Kiruna', a: 'Stockholm Arlanda', km: 990, minuti: 95, mezzo: 'domestic flight' },
        { da: 'Arlanda', a: 'Stockholm Central', km: 42, minuti: 18, mezzo: 'Arlanda Express' },
        { da: 'Stockholm Arlanda', a: 'Milan', km: 1650, minuti: 165, mezzo: 'flight' },
      ],
      luoghi: [
        { nome: 'Gamla Stan', gps: [59.325, 18.07056], nota: 'The old town, about twenty minutes\' walk from the station. In early January the sun sets in Stockholm around 15:00: the walk is done under the evening lights.', fonti: ['vs', 'osm'] },
        { nome: 'Vasamuseet', indirizzo: 'Galärvarvsvägen 14, Djurgården', gps: [59.32807, 18.09139], orari: 'Off season 10-17, Wednesdays until 20', biglietto: '195 SEK in low season (2026)', web: 'vasamuseet.se', nota: 'The 1628 warship recovered from the harbour. Tram 7 from the centre; an hour and a half for the visit.', fonti: ['vasa', 'osm'] },
        { nome: 'Stadshuset', gps: [59.3275, 18.055], nota: 'The city hall on Lake Mälaren, a few minutes from the station; the interior only on a guided tour.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Radisson Blu Royal Viking, Vasagatan 1 (GPS 59.33138, 18.05804).',
      nota: 'The morning of the sixth day is free in Kiruna, for the new centre or the ICEHOTEL, with some slack for snow on the way to the airport. At Arlanda it is best to be there two hours before international flights. If you bought heavy gear, wear it on the flight.',
    },
  ],
  mappa: {
    percorso: ['Stockholm', 'Kiruna', 'Abisko'],
    ritorno: ['Abisko', 'Kiruna', 'Stockholm'],
    legenda: 'Solid line: Stockholm-Kiruna flight and train to Abisko. Dashed line: train back to Kiruna and flight to Stockholm.',
    notaTempi: 'Trains and flights with the times given by the operators; road legs estimated without traffic (OSRM on OpenStreetMap). With snow and ice it takes longer.',
    notaTempiFonti: ['kl-treno', 'arlanda-express', 'osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: passport or ID card valid for travel abroad, in date. No visa: Sweden is in the EU and in Schengen.', fonti: ['vs'] },
        { voce: 'Border checks', valore: 'Sweden has reintroduced border checks: keep your document and a copy of your tickets with you, on domestic flights too.', fonti: ['vs'] },
        { voce: 'EES and ETIAS', valore: 'The EES only registers non-EU citizens; ETIAS is not active yet. For Italians nothing changes.' },
        { voce: 'Customs', valore: 'No currency formalities for those arriving from the EU.', fonti: ['vs'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'Italian citizens can register their trip on the Farnesina (Italian Foreign Ministry) website or with the Viaggiare Sicuri app.', fonti: ['vs', 'dsnm'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'EHIC (TEAM)', valore: 'With the European Health Insurance Card you receive the necessary public healthcare. Long waits in A&E.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Viaggiare Sicuri recommends a policy covering medical expenses and repatriation. In the north, rescue services cover great distances: check that it covers snowmobiles and snow activities.', fonti: ['vs'] },
        { voce: 'Vaccinations', valore: 'None compulsory. For tick-borne encephalitis, talk to your doctor only if you are going to meadows and woods in summer.', fonti: ['vs'] },
        { voce: 'Medicines', valore: 'In Sweden many medicines are only sold with a prescription from a Swedish doctor: bring the ones you use from home.', fonti: ['vs'] },
        { voce: 'Cold', valore: 'At -20/-30 °C exposed parts (nose, cheeks, fingers) freeze quickly, especially on the snowmobile and at altitude. Take breaks in the warm and no cotton against the skin.' },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Swedish krona (SEK). On 2 December 2026, 1 € was worth 11.23 SEK.', fonti: ['vs', 'cambio'] },
        { voce: 'Cards', valore: 'You can pay by card almost everywhere and many places do not accept cash; the ICEHOTEL is entirely cashless. You need a chip-and-PIN card. No need to change money before you leave.', fonti: ['icehotel'] },
        { voce: 'Alcohol', valore: 'State monopoly: in Systembolaget shops, from age 20, with limited opening hours. In bars and restaurants you can drink from 18.', fonti: ['vs'] },
        { voce: 'Tips', valore: 'Not compulsory: round up or leave about 10% for excellent service.' },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'SIM', valore: 'EU roaming: with an Italian SIM you pay your Italian tariff, no local SIM needed. Good coverage in Kiruna and along the railway, patchier inside the park.' },
        { voce: 'Dialling codes', valore: 'From Italy 0046 (without the initial 0 of the number); from Sweden to Italy 0039.', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'Same time as Italy all year round, summer time included (in 2027 from 28 March to 31 October).', fonti: ['vs'] },
        { voce: 'Power', valore: '230 V, type C and F sockets: as in Italy, except for large Italian type L plugs.' },
      ],
    },
    {
      titolo: 'Transport',
      righe: [
        { voce: 'Arlanda-centre', valore: 'Arlanda Express in 18 minutes, 349 SEK (199 SEK Early Bird); commuter train and Flygbussarna buses slower and cheaper. Taxi: price on the yellow sticker, check it before getting in.', fonti: ['arlanda-express', 'hurbra'] },
        { voce: 'Kiruna Airport', valore: 'Bus timed with the flights, about 20 minutes, ticket on board; no cash machine at the airport.', fonti: ['swedavia-bus'] },
        { voce: 'Northern trains', valore: 'Kiruna-Abisko on the Narvik line; from December 2026 the contract for the northern trains changes and so do the timetables. In winter a train may be cancelled because of the cold: leave some slack before flights.', fonti: ['kl-treno'] },
        { voce: 'Driving', valore: 'Dipped headlights always on; winter tyres compulsory from 1 December to 31 March on snowy roads; alcohol limit 0.2 per mille.', fonti: ['vs', 'transportstyrelsen'] },
      ],
    },
    {
      titolo: 'Climate, light and season',
      righe: [
        { voce: 'Temperatures', valore: 'In the north, long winters with lows of -15/-20 °C, which drop further on some nights: on the trip -25/-26 °C. Dry cold.', fonti: ['vs'] },
        { voce: 'Light', valore: 'In Stockholm in December the sun rises around 8:30 and sets around 15:00. In Kiruna and Abisko, around New Year, the sun does not rise: a few hours of blue light in the middle of the day.', fonti: ['vs'] },
        { voce: 'Aurora', valore: 'Visible in the dark, from September to March. The Aurora Sky Station opens in the evening until 27 March 2027.', fonti: ['stf-night'] },
        { voce: 'When to go', valore: 'New Year is the most expensive period for flights and accommodation. In February-March the chances of aurora stay high, prices drop and there is more light.' },
      ],
    },
    {
      titolo: 'Safety and rules',
      righe: [
        { voce: 'Crime', valore: 'Low in the north. In Stockholm watch out for pickpockets on public transport and in bars; episodes of gang violence in the suburbs of the big cities, far from the tourist areas.', fonti: ['vs'] },
        { voce: 'Terrorism', valore: 'Threat level 3 out of 5; bags banned at major sports events and concerts.', fonti: ['vs'] },
        { voce: 'Police', valore: 'Very strict, including on drunken and disorderly behaviour: detention can last up to 72 hours. Pepper spray is banned.', fonti: ['vs'] },
        { voce: 'Remote areas', valore: 'The north is sparsely populated and very cold: rescue can take time. Outside guided activities, do not wander off alone in the evening.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        { voce: 'Shoes', valore: 'In homes and in many STF facilities you take your shoes off at the entrance.' },
        { voce: 'Aurora', valore: 'No torches or headlights pointed at people taking photos; flash off.' },
        { voce: 'Sled dogs', valore: 'Follow the musher\'s instructions: no feeding the dogs and no stroking without permission.' },
        { voce: 'Queues', valore: 'In many offices and shops you take a number (nummerlapp) and wait your turn.' },
      ],
    },
    {
      titolo: 'With a few more days',
      righe: [
        { voce: 'One more night in Abisko', valore: 'Three evenings instead of two raise your chances of aurora with the right sky.' },
        { voce: 'ICEHOTEL and Jukkasjärvi', valore: 'Half a day from Kiruna on bus 501: ice hotel, 18th-century church and Sami museum.', fonti: ['icehotel'] },
        { voce: 'Narvik', valore: 'By train from Abisko on the same line, just over an hour: from the frozen lake to the Norwegian fjords.', fonti: ['kl-treno'] },
        { voce: 'February-March', valore: 'Same itinerary, much lower prices and longer days.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (ambulance, police, fire brigade, mountain rescue)', valore: '112', fonti: ['vs'] },
      { voce: 'Police, non-urgent matters', valore: '114 14', fonti: ['vs'] },
      { voce: 'Health advice (nurse on the phone)', valore: '1177', fonti: ['1177-kiruna'] },
      { voce: 'Roadside assistance', valore: '020-912912', fonti: ['vs'] },
      { voce: 'Embassy of Italy, emergency mobile', valore: '+46 70 317 7132 (weekdays from closing time to 22:00, public holidays 8-22)', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Stockholm', cosa: 'Covers the whole of Sweden; by appointment, Monday-Friday 9-16', indirizzo: 'Djurgårdsvägen 174, 115 21 Stockholm (consular chancery at no. 176)', telefono: '+46 8 5456 7100 · info.stockholm@esteri.it · stoccolma.consolare@esteri.it', web: 'ambstoccolma.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Honorary Vice Consulate of Italy in Luleå', cosa: 'The nearest Italian office to Kiruna and Abisko; by appointment only', indirizzo: 'Stormvägen 293, 976 34 Luleå', telefono: '+46 70 370 50 35 · lulea.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Kiruna sjukhus, emergency department', cosa: 'Kiruna public hospital, also the nearest to Abisko', indirizzo: 'Thulegatan 29, 981 31 Kiruna', web: '1177.se', stato: 'ufficiale', avviso: 'No direct number published: for non-serious cases call 1177 first.', fonti: ['1177-kiruna'] },
      { nome: 'Capio S:t Görans sjukhus, emergency department', cosa: 'Stockholm, the emergency department closest to the centre (adults; no children, gynaecology or ENT)', indirizzo: 'Sankt Göransgatan 139, Stockholm', telefono: '+46 8 5870 2800', web: '1177.se', stato: 'ufficiale', fonti: ['1177-sg'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Accommodation and activities',
      voci: [
        { nome: 'STF Abisko Turiststation and Aurora Sky Station', cosa: 'Accommodation, chairlift, Night Visit and dinner at the top', telefono: '+46 10 190 2360', web: 'auroraskystation.se', stato: 'usato', fonti: ['ass', 'stf-abisko'] },
        { nome: 'STF Malmfältens Folkhögskola', cosa: 'Accommodation in Kiruna, first night', stato: 'usato', fonti: [] },
        { nome: 'Elite Hotel Frost', cosa: 'Hotel with spa in Kiruna, second night', stato: 'usato', fonti: [] },
        { nome: 'Radisson Blu Royal Viking', cosa: 'Transit hotel in Stockholm', stato: 'usato', fonti: [] },
        { nome: 'Kiruna Lapland', cosa: 'Tourist office: LKAB mine tour and transport information', indirizzo: 'Malmvägen 9B, Kiruna', web: 'kirunalapland.se', stato: 'ufficiale', fonti: ['lkab'] },
        { nome: 'ICEHOTEL', cosa: 'Day visit or overnight stay in Jukkasjärvi', web: 'icehotel.com', stato: 'non-provato', fonti: ['icehotel'] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Arlanda Express', cosa: 'Arlanda-Stockholm Central train', web: 'arlandaexpress.com', stato: 'ufficiale', fonti: ['arlanda-express'] },
        { nome: 'SJ', cosa: 'Kiruna-Abisko-Narvik trains', web: 'sj.se', stato: 'usato', fonti: ['kl-treno'] },
        { nome: 'Länstrafiken Norrbotten', cosa: 'Regional buses (Kiruna airport, line 501 to Jukkasjärvi, alternative to the train to Abisko)', web: 'ltnbd.se', stato: 'ufficiale', fonti: ['swedavia-bus'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Milan-Stockholm-Kiruna', costo: '600-645 €', nota: 'trip quote, at New Year' },
      { voce: 'Accommodation, 6 nights', costo: '400-600 €', nota: 'trip quote' },
      { voce: 'Arlanda Express', costo: '349 SEK one way', nota: 'about 31 €; 199 SEK with Early Bird' },
      { voce: 'Return train Kiruna-Abisko and airport transfers', costo: 'about 80 €', nota: 'trip quote' },
      { voce: 'Aurora Sky Station, chairlift only', costo: 'from 260 SEK', nota: 'about 23 €' },
      { voce: 'Aurora Sky Station Night Visit', costo: 'from 1,295 SEK', nota: 'about 115 €, 2026-27 season' },
      { voce: 'Dinner at the top', costo: 'from 2,395 SEK', nota: 'about 213 €' },
      { voce: 'Guided snowmobile, 2 hours', costo: '100-110 €', nota: 'trip quote' },
      { voce: 'Evening husky ride with aurora hunt', costo: '240 €', nota: 'alternative to the snowmobile, not done; trip quote' },
      { voce: 'LKAB mine', costo: '590 SEK', nota: 'about 53 €, optional' },
      { voce: 'ICEHOTEL, day visit', costo: '325 SEK', nota: 'about 29 €' },
      { voce: 'Meals', costo: '10-15 € a day for breakfasts, 30-50 € per meal', nota: 'breakfast often included at STF' },
      { voce: 'Approximate total per person', costo: '1,500-1,800 €', nota: 'agency quote, excluding actual spending on site' },
    ],
    nota: 'Euro figures without a source are those from the agency quote prepared for the trip: some rates have changed since. Almost everything is paid by card.',
    cambio: 'Reference exchange rate: 1 € = 11.23 SEK (ECB, 2 Dec 2026). For 100 SEK count about 8.90 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card or passport', 'European Health Insurance Card (EHIC/TEAM)', 'Policy covering medical expenses and snow activities', 'Driving licence, for the self-drive snowmobile', 'Chip-and-PIN card, plus a spare', 'Bookings for the Night Visit, snowmobile and huskies', 'This guide'] },
    { gruppo: 'Layers for -25 °C', voci: ['Merino wool thermal underwear, two sets', 'Fleece or light down jacket as a mid layer', 'Padded windproof jacket and trousers', 'Balaclava and neck gaiter', 'Double gloves: liners and mittens', 'Long wool socks, several pairs', 'Winter boots with a grippy sole', 'Microspikes for icy paths'] },
    { gruppo: 'Aurora and photos', voci: ['Light tripod', 'Spare batteries to keep in your pocket', 'Power bank', 'Head torch with red light', 'Disposable hand warmers'] },
    { gruppo: 'Miscellaneous', voci: ['Rich cream for face and lips', 'Thermal flask', 'Swimsuit for the Elite Hotel Frost spa and the sauna', 'Personal medicines, with the prescription'] },
  ],
  lingua: {
    nome: 'Swedish, with the pronunciation spelled the Italian way',
    pronuncia: 'The transcription is read as Italian: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), «sc» before e/i and «sci» sound like «sh», «c» before e/i like the «ch» in «church», «ü» like the French «u», and the accent marks the stressed syllable. «å» is an open «o», «ä» an open «e», «ö» like the «eu» in the French «peur». «sj», «skj» and «stj» sound like a breathy «sh»; «tj», and «k» before e, i, y, ä, ö, sound like the «ch» in «church». Almost everyone speaks English.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hi, hello', loc: 'hèi', scritto: 'hej' },
        { it: 'Good morning', loc: 'go-mò-ron', scritto: 'god morgon', nota: 'only in the morning; otherwise hej is enough' },
        { it: 'Thank you', loc: 'tak', scritto: 'tack' },
        { it: 'Thank you very much', loc: 'tak sò mü-ke', scritto: 'tack så mycket' },
        { it: 'Please', loc: 'snèl-la', scritto: 'snälla', nota: 'people often just say tack, even when asking' },
        { it: 'Excuse me', loc: 'ur-scèk-ta', scritto: 'ursäkta' },
        { it: 'Goodbye', loc: 'hèi dò', scritto: 'hej då' },
        { it: 'Happy New Year!', loc: 'got nüt òr', scritto: 'gott nytt år!' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'var lig-er…?', scritto: 'var ligger…?' },
        { it: 'How much is it?', loc: 'va kòs-tar de?', scritto: 'vad kostar det?' },
        { it: 'Can I pay by card?', loc: 'kan ja be-ta-la me kort?', scritto: 'kan jag betala med kort?' },
        { it: 'The train to Abisko', loc: 'tò-ge til à-bis-ko', scritto: 'tåget till Abisko' },
        { it: 'Station', loc: 'sta-sciù-n', scritto: 'station' },
        { it: 'I don\'t understand', loc: 'ja för-stòr in-te', scritto: 'jag förstår inte' },
      ],
    },
    {
      gruppo: 'Aurora and cold',
      frasi: [
        { it: 'Northern lights', loc: 'nòrr-scen', scritto: 'norrsken' },
        { it: 'It\'s very cold', loc: 'de èr mü-ke kalt', scritto: 'det är mycket kallt' },
        { it: 'Snow', loc: 'snö', scritto: 'snö' },
        { it: 'Frozen lake', loc: 'is-bèl-akt sciö', scritto: 'isbelagd sjö' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'The bill, please', loc: 'nò-tan, tak', scritto: 'notan, tack' },
        { it: 'Tap water', loc: 'kran-vat-ten', scritto: 'kranvatten', nota: 'it is good and usually free' },
        { it: 'Reindeer meat', loc: 'ren-cött', scritto: 'renkött' },
        { it: 'Coffee break with something sweet', loc: 'fì-ka', scritto: 'fika' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'yèlp!', scritto: 'hjälp!' },
        { it: 'I need a doctor', loc: 'ja be-hö-ver en lè-ka-re', scritto: 'jag behöver en läkare' },
        { it: 'Hospital', loc: 'scuk-hus', scritto: 'sjukhus' },
        { it: 'Emergency department', loc: 'a-kù-ten', scritto: 'akuten' },
        { it: 'Police', loc: 'po-li-sen', scritto: 'polisen' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'ett', scritto: 'ett' },
    { it: '2', loc: 'tvò', scritto: 'två' },
    { it: '3', loc: 'tre', scritto: 'tre' },
    { it: '4', loc: 'fü-ra', scritto: 'fyra' },
    { it: '5', loc: 'fem', scritto: 'fem' },
    { it: '10', loc: 'ti-u', scritto: 'tio' },
    { it: '20', loc: 'ciù-gu', scritto: 'tjugo' },
    { it: '50', loc: 'fem-ti', scritto: 'femtio' },
    { it: '100', loc: 'hun-dra', scritto: 'hundra' },
    { it: '200', loc: 'tvò-hun-dra', scritto: 'tvåhundra' },
    { it: '500', loc: 'fem-hun-dra', scritto: 'femhundra' },
    { it: '1000', loc: 'tu-sen', scritto: 'tusen' },
  ],
  pagineSito: [
    { titolo: 'The trip: Swedish Lapland', path: '/viaggi/lapponia-svedese-abisko' },
    { titolo: 'Sweden, the country page', path: '/destinazioni/svezia' },
    { titolo: 'Abisko', path: '/destinazioni/svezia/abisko' },
    { titolo: 'Kiruna', path: '/destinazioni/svezia/kiruna' },
    { titolo: 'Aurora Sky Station', path: '/esperienze/svezia/aurora-sky-station' },
    { titolo: 'Snowmobile on the frozen lake', path: '/esperienze/svezia/motoslitta-lago-ghiacciato' },
    { titolo: 'Husky sledding with aurora hunt (alternative)', path: '/esperienze/svezia/husky-sledding-caccia-aurora' },
  ],
  nonVerificato: [
    'Prices from the agency quote: some have changed today, recheck them at the source',
    'Start date of the 2026-27 Aurora Sky Station season (1 or 19 Oct 2026, depending on the STF page)',
    'Kiruna-Abisko train times after the December 2026 timetable change and the new SJ contract',
    '2026 fares of the Kiruna airport bus (about 100-110 SEK on the trip) and of Flygbussarna (about 120-130 SEK on the trip)',
    '2026-27 prices of snowmobile and huskies: they are those from the agency quote; operators not noted',
    '2027 Vasamuseet fare',
    'Name of the New Year pub: Rick remembers «King\'s something», the best-known pub in Kiruna is the Bishops Arms; restaurant names not noted',
  ],
  consultate: 'Consulted on 2 December 2026. Prices and opening hours in Lapland change from one season to the next: before booking, check the official source.',
  fonti,
}
