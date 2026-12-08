import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/capitali-nordiche.ts.
 *
 * PDF guide «Nordic capitals: Copenhagen, Stockholm and Oslo in 9 days». The story comes from
 * src/content/viaggi/60-capitali-nordiche.md and src/content/viaggi-dati/capitali-nordiche.ts.
 * The markdown is still «in progress»: the trip was made (three days per capital, with friends),
 * but dates, accommodation, restaurants and memories are missing. Here the days are told
 * impersonally, without anecdotes.
 *
 * Checked on 2 Dec 2026:
 * - Entry, emergencies, embassies and safety: Viaggiare Sicuri, Denmark (updated 5 Oct 2026),
 *   Sweden (11 Nov 2026) and Norway (18 Aug 2026) pages.
 * - Exchange rates: ECB, 2 Dec 2026.
 * - Prices from the official websites: Tivoli, Vor Frelsers Kirke, Copenhagen Metro, Vasamuseet (2026 price list),
 *   Arlanda Express, Fram, Kon-Tiki, MUNCH, Flytoget, Visit Oslo (Oslo Pass).
 * - Oslo's Viking museum: reopening postponed to 2028 (vikingtidsmuseet.no, news of 23 Nov 2026).
 * - Healthcare: Region Hovedstaden (1813), 1177 Stockholm, City of Oslo (Legevakten).
 * Trains and flights: road km (OSRM) as a reference, times from the timetables noted on the trip.
 * Coordinates: OpenStreetMap, taken from the site's destination pages.
 *
 * The Norway sections of the Lofoten guide (lofoten-estate-2025.ts) are not reused: here every
 * row covers all three countries at once, as in the Italian original.
 */

export const guidaCapitaliNordiche: Guida = {
  slug: 'capitali-nordiche',
  tripSlug: 'capitali-nordiche',
  paese: 'Denmark, Sweden and Norway',
  titolo: 'Nordic capitals',
  sottotitolo: 'Copenhagen, Stockholm and Oslo in nine days, three each: canals, islands and fjord, with the train and the plane as the links between them. Tickets, opening hours and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Three capitals in nine days, three days each, with friends. Copenhagen is explored by bike and by boat along the canals, Stockholm sits on fourteen islands with the archipelago on its doorstep, Oslo looks out on the fjord. Between one and the next, a train or a one-hour flight.',
    'Three countries, three languages and three different crowns, none of them the euro. They are also three of the most expensive cities in Europe: here you will find the official 2026 admission prices, the airport transfers, the emergency numbers and what to do before turning up at an emergency department, which in Denmark and Sweden works differently from Italy.',
    'I rechecked everything on 2 Dec 2026. Two changes since the trip: Oslo\'s new Viking museum will not open before 2028, and the direct Copenhagen-Stockholm trains were suspended for long periods in 2026. Before booking, always check the official websites.',
  ],
  cosaInPiu: [
    'A page for each stop with transfer times, places with address, opening hours, ticket and GPS coordinates',
    '2026 prices from the official websites: Tivoli 210 DKK, Vasamuseet 195-240 SEK, Fram and Kon-Tiki 325 NOK together, MUNCH 220 NOK',
    'From the airports to the centre: Kastrup metro, Arlanda Express, Flytoget',
    'Copenhagen\'s 1813 and Stockholm\'s 1177: who to call before going to hospital',
    'Italian embassies in Copenhagen, Stockholm and Oslo with their emergency mobiles',
    'Oslo Pass: when it is worth it',
    'Phrasebook in Danish, Swedish and Norwegian',
  ],
  tappe: [
    { nome: 'Copenhagen', gps: [55.67991, 12.59029], giorno: 'Days 1-3', etichetta: 'sotto' },
    { nome: 'Stockholm', gps: [59.325, 18.07056], giorno: 'Days 3-6', etichetta: 'destra' },
    { nome: 'Stockholm archipelago', gps: [59.38778, 18.73581], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Oslo', gps: [59.9075, 10.7522], giorno: 'Days 6-9', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Copenhagen: Nyhavn, the canals, Tivoli and the Little Mermaid',
      paginaSito: '/destinazioni/danimarca/copenaghen',
      racconto:
        'From Kastrup airport by metro to the centre, then Nyhavn, the 17th-century canal of colourful houses, and Strøget as far as Kongens Nytorv. In the afternoon an hour by boat on the canals from Nyhavn and in the evening Torvehallerne, the covered market at Nørreport, for the first smørrebrød. On the second day Tivoli, if it is in season, and the Langelinie waterfront to the Little Mermaid, with a ride on a rented bike.',
      tratte: [
        { da: 'Kastrup Airport (CPH)', a: 'Kongens Nytorv', km: 8, minuti: 15, mezzo: 'metro M2', nelMioViaggio: 'about 20 minutes' },
      ],
      luoghi: [
        { nome: 'Nyhavn', indirizzo: 'Nyhavn, 1051 København K', orari: 'Quay always accessible', biglietto: 'Free', gps: [55.67991, 12.59029], nota: 'The canal boat tours leave from here, about an hour, with frequent departures in summer and fewer in winter. The boats are open: bring a jacket.', fonti: ['osm'] },
        { nome: 'Tivoli Gardens', indirizzo: 'Vesterbrogade 3, 1630 København V', biglietto: 'Adult entry from 210 DKK; Ride Pass for the rides 219-229 DKK. The price changes with the day', web: 'tivoli.dk', gps: [55.67361, 12.56833], nota: 'Open only in seasons: summer, Halloween and Christmas. The 2026 Christmas season runs from 13 Nov 2026 to 3 Jan 2027, closed on 24 and 25 Dec; then it closes until spring.', fonti: ['tivoli', 'tivoli-natale', 'osm'] },
        { nome: 'Little Mermaid (Den Lille Havfrue)', indirizzo: 'Langelinie, 2100 København Ø', biglietto: 'Free', gps: [55.69278, 12.59917], nota: 'Half an hour on foot from Nyhavn along the waterfront, with the Kastellet just behind. Early in the morning, before the coaches.', fonti: ['osm'] },
        { nome: 'Torvehallerne', indirizzo: 'Frederiksborggade 21, 1360 København K', gps: [55.68387, 12.56955], nota: 'Two glass halls with stalls selling fish, bread and smørrebrød, two minutes from Nørreport station.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Torvehallerne', cosa: 'Smørrebrød and market stalls, the simplest meal if you do not want restaurant prices', indirizzo: 'Frederiksborggade 21', stato: 'usato', fonti: [] },
        { nome: 'Reffen', cosa: 'Street food on the Refshaleøen waterfront, open from spring to autumn', stato: 'non-provato', avviso: 'Season and opening hours to be checked on the website.', fonti: [] },
      ],
      dormire: 'Two nights in Copenhagen (hotel not noted). Indre By, the centre, to do everything on foot; Vesterbro, near the central station, to spend a little less.',
      nota: 'The cycle lanes are as busy as the roads: do not stop on them to look at your phone. In Denmark almost everything is paid by card, and some places do not accept cash.',
      costiNoti: ['Metro airport-centre: 30 DKK (3 zones)', 'Tivoli: entry from 210 DKK, rides extra'],
    },
    {
      numero: 3,
      titolo: 'Christianshavn, Christiania and the train to Stockholm',
      paginaSito: '/esperienze/danimarca/christiania-visita',
      racconto:
        'In the morning Christianshavn, the neighbourhood of the smaller canals and the houseboats, with the climb up the spire of Vor Frelsers Kirke: best done first, while the weather holds. Then Christiania, the self-governing community founded in 1971, respecting the rules posted at the entrances. In the early afternoon the transfer to Stockholm, by train across the Øresund Bridge or by plane, and in the evening dinner between Gamla Stan and Södermalm.',
      tratte: [
        { da: 'Copenhagen H', a: 'Stockholm C', km: 656, minuti: 315, mezzo: 'SJ train (direct or changing in Malmö)', nelMioViaggio: '5-5.5 hours by train' },
        { da: 'Copenhagen', a: 'Stockholm Arlanda', km: 520, minuti: 70, mezzo: 'flight, as an alternative', nelMioViaggio: 'about an hour' },
        { da: 'Arlanda', a: 'Stockholm C', km: 43, minuti: 18, mezzo: 'Arlanda Express' },
      ],
      luoghi: [
        { nome: 'Vor Frelsers Kirke, the spiral spire', indirizzo: 'Sankt Annæ Gade 29, 1416 København K', orari: 'Tower every day 9-20, last entry half an hour before; closed all January and on 24 and 25 Dec; on 31 Dec until 15:30', biglietto: 'Adults 70 DKK, children 20 DKK (2026)', web: 'vorfrelserskirke.dk', gps: [55.67292, 12.59403], nota: 'It closes for a while in rain, snow or strong wind: the copper steps become slippery. The last steps are outdoors and narrow towards the top, not recommended if you suffer from vertigo.', fonti: ['vorfrelser', 'osm'] },
        { nome: 'Christiania', indirizzo: 'Prinsessegade, 1440 København K', biglietto: 'Free', web: 'christiania.org', gps: [55.67361, 12.59972], nota: 'No photos on the former Pusher Street, closed by the authorities in 2024, nor of residents without permission. Selling drugs remains illegal throughout Denmark. Viaggiare Sicuri reports pickpocketing here too: keep an eye on your belongings.', fonti: ['vs-dk', 'osm'] },
        { nome: 'Copenhagen H, the central station', indirizzo: 'Bernstorffsgade 16-22, 1577 København V', web: 'sj.se', gps: [55.6727, 12.565], nota: 'In 2026 SJ suspended the direct X2000 Copenhagen-Stockholm trains for long periods because of a lack of trains: you often change in Malmö. Check the timetable for your day on sj.se and book weeks ahead, as the price rises a lot close to departure.', fonti: ['seat61', 'osm'] },
      ],
      mangiare: [],
      dormire: 'First night in Stockholm (hotel not noted). Gamla Stan and Norrmalm, near the station, are the most convenient areas on foot; Södermalm is often cheaper and a few minutes away by metro.',
      costiNoti: ['Vor Frelsers Kirke tower: 70 DKK', 'Arlanda Express: 349 SEK flexible, 199 SEK early bird bought at least 5 days ahead'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: 'Stockholm: Gamla Stan, the Stadshuset, the Vasa and ABBA',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'Gamla Stan in the morning, before Västerlånggatan fills up: Stortorget with the Nobel Prize Museum, the Royal Palace and the changing of the guard around noon. In the afternoon the Stadshuset, the City Hall of the Nobel banquet, which can only be visited with a guide, and in the evening the view of Gamla Stan from the Monteliusvägen walk, in Södermalm. The next day the island of Djurgården: the Vasamuseet at opening time, ABBA The Museum in the afternoon and, with whatever energy is left, Skansen.',
      tratte: [
        { da: 'Gamla Stan', a: 'Vasamuseet (Djurgården)', km: 2, minuti: 7, mezzo: 'tram 7 or ferry from Slussen' },
      ],
      luoghi: [
        { nome: 'Royal Palace and Gamla Stan', indirizzo: 'Slottsbacken 1, 111 30 Stockholm', biglietto: 'Royal Palace 220 SEK, 240 SEK from May to September (2026)', web: 'kungligaslotten.se', gps: [59.325, 18.07056], nota: 'Times of the changing of the guard on the royal court\'s website: they change on Sundays and in winter.', fonti: ['osm'] },
        { nome: 'Stadshuset, the City Hall', indirizzo: 'Hantverkargatan 1, 111 52 Stockholm', web: 'stadshuset.stockholm', gps: [59.3275, 18.055], nota: 'Interiors only with a guided tour of about 45 minutes, at set times. The tower is open only in the warmer months, with a separate ticket. Prices on the website, where you buy.', fonti: ['stadshuset', 'osm'] },
        { nome: 'Vasamuseet', indirizzo: 'Galärvarvsvägen 14, 115 21 Stockholm', orari: 'June-August 8:30-18; September-May 10-17, Wednesdays until 20. Closed on 24 and 25 Dec, 31 Dec 10-15', biglietto: 'Adults 195 SEK (January-April and October-December), 240 SEK (May-September); free up to age 18', web: 'vasamuseet.se', gps: [59.32807, 18.09139], nota: 'The ship sank in 1628 on her maiden voyage and was raised in 1961. From the upper floors you can see the deck.', fonti: ['vasa', 'osm'] },
        { nome: 'ABBA The Museum', indirizzo: 'Djurgårdsvägen 68, 115 21 Stockholm', biglietto: 'Price varies with the day and time, entry in 30-minute slots', web: 'abbathemuseum.com', gps: [59.325, 18.09639], nota: 'Online it costs less and you choose the time: at weekends and in summer the slots sell out.', fonti: ['osm'] },
        { nome: 'Monteliusvägen', indirizzo: 'Monteliusvägen, Södermalm', biglietto: 'Free', gps: [59.32072, 18.06031], nota: 'A path above the water with the view of Gamla Stan and the Stadshuset at sunset.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Östermalms Saluhall', cosa: 'Historic covered market with stalls and restaurants, good for lunch', indirizzo: 'Östermalmstorg, 114 39 Stockholm', web: 'ostermalmshallen.se', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Stockholm, three nights in all (hotel not noted).',
      nota: 'The SL public transport ticket is valid on the metro, trams, buses and city ferries, including the one to Djurgården. Many metro stations, especially on the blue line, are decorated like art galleries.',
      costiNoti: ['Vasamuseet: 195-240 SEK', 'ABBA The Museum: variable price, buy online'],
    },
    {
      numero: 6,
      titolo: 'The Stockholm archipelago and the train to Oslo',
      paginaSito: '/esperienze/svezia/arcipelago-stoccolma-in-barca',
      racconto:
        'A morning by boat in the archipelago, more than thirty thousand islands east of the city: a two-hour guided trip or the Waxholmsbolaget scheduled boats to the nearest islands. With only one morning, stay in the inner archipelago. In the early afternoon the transfer to Oslo, by train among the lakes of western Sweden or by plane, with your bags already packed and a quick lunch near the station.',
      tratte: [
        { da: 'Stockholm C', a: 'Oslo S', km: 526, minuti: 345, mezzo: 'SJ train', nelMioViaggio: 'about 5 hours 45' },
        { da: 'Stockholm', a: 'Oslo Gardermoen', km: 390, minuti: 60, mezzo: 'flight, as an alternative', nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        { nome: 'Stockholm archipelago, Waxholmsbolaget boats', indirizzo: 'Departures from Strömkajen, Stockholm', web: 'waxholmsbolaget.se', gps: [59.38778, 18.73581], nota: 'Much reduced timetables out of season. Guided trips of 2-2.5 hours start from about 375 SEK (price from the trip). The Fjäderholmarna islands are the closest to the centre.', fonti: ['osm'] },
        { nome: 'Stockholm C, the central station', indirizzo: 'Centralplan 15, 111 20 Stockholm', web: 'sj.se', gps: [59.3303, 18.0586], nota: 'Book the train to Oslo in advance on sj.se. On the Norwegian line there are periods of engineering works with replacement buses: check the notice for your day.', fonti: ['sj-lavori', 'osm'] },
      ],
      mangiare: [],
      dormire: 'First night in Oslo (hotel not noted). The area around Oslo S and Karl Johans gate is the most convenient on foot.',
      costiNoti: ['Guided trip in the archipelago: from about 375 SEK (from the trip)'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Oslo: the Opera, Aker Brygge, Vigeland and Bygdøy',
      paginaSito: '/destinazioni/norvegia/oslo',
      racconto:
        'From Oslo S along Karl Johans gate to the Royal Palace park, then down to the harbour and Aker Brygge, with Akershus Fortress on the other side of the bay and the Astrup Fearnley at the far end, in Tjuvholmen. In the evening the roof of the Opera, which you climb on foot, and next to it the MUNCH museum. The next day Vigeland Park early in the morning, almost empty, and in the afternoon Bygdøy for the Fram, the polar ship of Nansen and Amundsen, and Heyerdahl\'s Kon-Tiki, facing each other.',
      tratte: [
        { da: 'Oslo S', a: 'Bygdøy (Fram and Kon-Tiki)', km: 9, minuti: 25, mezzo: 'bus 30 or seasonal ferry from Rådhusbrygge' },
      ],
      luoghi: [
        { nome: 'Oslo Opera House', indirizzo: 'Kirsten Flagstads plass 1, 0150 Oslo', orari: 'Roof always accessible', biglietto: 'Roof free', web: 'operaen.no', gps: [59.9075, 10.7522], nota: 'In rain or ice the marble of the roof is slippery: wear shoes with grip.', fonti: ['osm'] },
        { nome: 'MUNCH', indirizzo: 'Edvard Munchs plass 1, 0194 Oslo', orari: 'Sunday-Tuesday 10-18, Wednesday-Saturday 10-21', biglietto: 'Adults 220 NOK', web: 'munch.no', gps: [59.90617, 10.75566], fonti: ['munch', 'osm'] },
        { nome: 'Aker Brygge and Astrup Fearnley', indirizzo: 'Strandpromenaden 2, 0252 Oslo', orari: 'Astrup Fearnley Tue-Fri 12-17, Thursday until 19, Sat-Sun 11-17; closed on Mondays except in July and August', web: 'afmuseet.no', gps: [59.90667, 10.72139], nota: 'Opening hours and prices from the site\'s page, not rechecked.', fonti: ['osm'] },
        { nome: 'Vigeland Park (Frognerparken)', indirizzo: 'Nobels gate 32, 0268 Oslo', orari: 'Always open', biglietto: 'Free', web: 'vigeland.museum.no', gps: [59.92741, 10.69991], nota: 'More than 200 sculptures by Gustav Vigeland along an axis of about 850 metres up to the Monolith. Tram or metro to Majorstuen or Vigelandsparken.', fonti: ['osm'] },
        { nome: 'Fram Museum', indirizzo: 'Bygdøynesveien 39, 0286 Oslo', orari: 'Every day 10-17', biglietto: 'Adults 180 NOK, children 70 NOK; with the Kon-Tiki 325 NOK', web: 'frammuseum.no', gps: [59.90333, 10.69944], nota: 'You can go on board the Fram.', fonti: ['fram', 'kontiki', 'osm'] },
        { nome: 'Kon-Tiki Museum', indirizzo: 'Bygdøynesveien 36, 0286 Oslo', orari: 'September-April 10-17, May 10-18, June-August 9:30-18; at Christmas and New Year until 15', biglietto: 'Adults 180 NOK; combined ticket with the Fram 325 NOK', web: 'kon-tiki.no', fonti: ['kontiki'] },
        { nome: 'Museum of the Viking Age (formerly the Viking Ship Museum)', indirizzo: 'Huk aveny 35, 0287 Oslo', web: 'vikingtidsmuseet.no', nota: 'Closed. On 23 Nov 2026 the museum announced that its reopening as the Museum of the Viking Age has been pushed back to 2028.', fonti: ['vichinghi'] },
      ],
      mangiare: [
        { nome: 'Mathallen', cosa: 'Covered market in Grünerløkka, stalls and small restaurants; closed on Mondays', indirizzo: 'Vulkan 5, 0178 Oslo', web: 'mathallenoslo.no', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Oslo, three nights in all (hotel not noted).',
      nota: 'Of the three capitals, Oslo is the most expensive for eating out: supermarkets remain the cheapest choice, beer included, which is only sold until the evening and with reduced hours on Saturdays.',
      costiNoti: ['MUNCH: 220 NOK', 'Fram and Kon-Tiki: 325 NOK together, 180 NOK each', 'Vigeland Park and the Opera roof: free'],
    },
    {
      numero: 9,
      titolo: 'Oslofjord cruise and departure',
      paginaSito: '/esperienze/norvegia/oslofjord-crociera',
      racconto:
        'The last morning on a boat on the Oslofjord, an hour and a half or two among the islands and bays south of the city, leaving from the pier in front of City Hall. On the fjord it is colder than in the city, even in summer. Then some last shopping and the train to Gardermoen.',
      tratte: [
        { da: 'Oslo S', a: 'Gardermoen Airport (OSL)', km: 50, minuti: 20, mezzo: 'Flytoget', nelMioViaggio: 'about 20 minutes' },
      ],
      luoghi: [
        { nome: 'Cruises from the City Hall pier (Rådhusbrygge)', indirizzo: 'Rådhusbrygge, in front of City Hall, Oslo', gps: [59.91167, 10.73361], nota: 'Several departures a day in summer, far fewer in winter. On the trip €45-70 per person for 1.5-2 hours. For the nearest islands the public Ruter ferries with an ordinary transport ticket are enough.', fonti: ['osm'] },
        { nome: 'Flytoget', indirizzo: 'Oslo S, Jernbanetorget 1', biglietto: 'Adults 276 NOK; Vy regional trains cost less and take a little longer', web: 'flytoget.no', fonti: ['flytoget'] },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Gardermoen is about fifty kilometres from the centre: leave the city at least three hours before your flight. Luggage can be left in storage at Oslo S for the last morning.',
      costiNoti: ['Flytoget: 276 NOK', 'Fjord cruise: €45-70 (from the trip)'],
    },
  ],
  mappa: {
    percorso: ['Copenhagen', 'Stockholm', 'Oslo'],
    legenda: 'Solid line: the order of the stops, Copenhagen, Stockholm and Oslo. The point east of Stockholm is the archipelago, a half-day trip.',
    notaTempi: 'Trains: times noted on the trip and road kilometres (OSRM on OpenStreetMap) as a reference. Flights: flight time, approximate kilometres. 2026 train timetables should always be checked on sj.se.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Oslo Pass',
    titolo: 'Oslo Pass: is it worth it?',
    occhiello: 'The sums for the last stop',
    regola:
      'The Oslo Pass gives free entry to the participating museums in the city and free public transport. Adults 580 NOK for 24 hours, 845 NOK for 48 hours, 995 NOK for 72 hours. The exact list of what is included is in the official app: check that Fram, Kon-Tiki and MUNCH are on it before buying. In Copenhagen and Stockholm, with the attractions on this route, the equivalent passes are less useful: Tivoli, the Little Mermaid, Nyhavn and Gamla Stan are either paid separately or free.',
    scenari: [
      { situazione: 'In Oslo you do MUNCH, Fram and Kon-Tiki in two days and get around by public transport', scelta: '48-hour pass (845 NOK): the admissions alone cost 545 NOK, plus two days of public transport and possibly a second museum such as the Nasjonalmuseet (220 NOK)' },
      { situazione: 'You only do Vigeland, the Opera and one museum, and walk everywhere', scelta: 'No pass: single tickets' },
      { situazione: 'You arrive on the evening of Day 6', scelta: 'Activate the pass on the morning of Day 7: validity starts from the first activation' },
    ],
    calcolo: [
      { voce: 'MUNCH', senzaPass: 220, conPass: 0 },
      { voce: 'Fram and Kon-Tiki (combined)', senzaPass: 325, conPass: 0 },
      { voce: 'Nasjonalmuseet', senzaPass: 220, conPass: 0 },
      { voce: 'Oslo Pass 48 hours', senzaPass: 0, conPass: 845 },
    ],
    calcoloTitolo: 'The sums for the museums on this route, without public transport (NOK)',
    esito: 'With three museums the pass almost breaks even (765 against 845 NOK): it pays off if you add public transport or a fourth admission. With one or two museums, single tickets.',
    fonti: ['oslopass', 'munch', 'fram', 'kontiki'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: an ID card valid for travel abroad or a passport, in date, in all three countries. No visa for tourist stays.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Schengen and the EU', valore: 'Denmark and Sweden are in the EU and in Schengen; Norway is in Schengen and in the European Economic Area, not in the EU.' },
        { voce: 'Border checks', valore: 'Denmark carries out spot checks on the Øresund Bridge and Sweden has reintroduced border checks: keep your document to hand, on the train too.', fonti: ['vs-dk', 'vs-se'] },
        { voce: 'EES and ETIAS', valore: 'The EES system only registers non-EU citizens: for Italians nothing changes. ETIAS is not active yet.' },
        { voce: 'Copies', valore: 'Viaggiare Sicuri advises carrying more than one document and keeping them in different places: in Copenhagen thefts from tourists have increased.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'Health card', valore: 'The European Health Insurance Card (EHIC, TEAM in Italy) is valid in all three countries, Norway included. You pay the local patient charges, higher than in Italy.' },
        { voce: 'Insurance', valore: 'A policy covering medical expenses and medical repatriation is recommended.', fonti: ['vs-dk'] },
        { voce: 'Copenhagen: 1813', valore: 'Before going to an emergency department, call 1813 first (+45 1813 from an Italian phone): they tell you where to go and how long the wait is. Without the call you are still treated, but you wait longer. If life is in danger, 112.', fonti: ['1813'] },
        { voce: 'Stockholm: 1177', valore: 'The 1177 healthcare number directs you to the right facility; hospital emergency departments are for serious cases and waits can be long.', fonti: ['1177', 'vs-se'] },
        { voce: 'Oslo: 116 117', valore: 'For non-urgent cases call 116 117 or go to the Legevakt; for emergencies 113.', fonti: ['legevakt', 'vs-no'] },
        { voce: 'Medicines', valore: 'In Sweden and Norway many medicines are sold only with a local prescription: bring your own supply.', fonti: ['vs-se', 'vs-no'] },
        { voce: 'Vaccines', valore: 'None required.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Three crowns', valore: 'Danish krone (DKK), Swedish krona (SEK) and Norwegian krone (NOK). On 2 Dec 2026 €1 was worth 7.47 DKK, 11.23 SEK and 10.68 NOK.', fonti: ['bce'] },
        { voce: 'Cards', valore: 'You pay almost only by card or phone, public transport included; several places do not accept cash. Use a card with no foreign exchange fees and always choose to pay in the local currency.' },
        { voce: 'Tipping', valore: 'Not expected: service is included. People only round up for very good service.' },
        { voce: 'Alcohol', valore: 'In Sweden and Norway wine and spirits can only be bought in state-run shops (Systembolaget, Vinmonopolet), with reduced hours; beer at the supermarket.' },
      ],
    },
    {
      titolo: 'Phone, electricity, time, climate',
      righe: [
        { voce: 'SIM', valore: 'With an Italian plan, EU roaming is included in all three countries, Norway included because it is in the EEA.', fonti: ['vs-no'] },
        { voce: 'Dialling codes', valore: 'Denmark +45, Sweden +46, Norway +47.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Time zone', valore: 'Same time as Italy all year, daylight saving included.', fonti: ['vs-dk', 'vs-se', 'vs-no'] },
        { voce: 'Electricity', valore: '230 V. Type C and F sockets in Sweden and Norway, C, E, F and K in Denmark: Italian plugs with two thin pins fit, those with three pins in a row need an adapter.' },
        { voce: 'When to go', valore: 'May-September, the period of the trip: very long days in June, high season and high prices in July and August. In winter in Stockholm the sun rises around 8:30 and sets at 15, and the archipelago and fjord cruises run very little.', fonti: ['vs-se'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Copenhagen', valore: 'Metro M2 from the airport to Kongens Nytorv, 24 hours a day: 30 DKK for 3 zones. The DOT Billetter app closed in December 2025: digital tickets are now bought with the Rejsebillet app or at the machines.', fonti: ['metro-cph', 'dot'] },
        { voce: 'Stockholm', valore: 'Arlanda Express to the Central Station in 18 minutes: 349 SEK, 199 SEK early bird. Cheaper options are the SL commuter train with the airport supplement and the Flygbussarna buses. Taxis only from the big companies, at a fixed price.', fonti: ['arlanda'] },
        { voce: 'Oslo', valore: 'Flytoget from Gardermoen to Oslo S, about 20 minutes: 276 NOK. In the city trams, buses, metro and ferries with the Ruter app.', fonti: ['flytoget'] },
        { voce: 'Between the capitals', valore: 'SJ trains Copenhagen-Stockholm and Stockholm-Oslo, or flights of about an hour. In 2026 the direct X2000 Copenhagen-Stockholm trains were suspended for long periods: you often change in Malmö. There is no ferry between Stockholm and Oslo; the DFDS overnight ferry links Copenhagen and Oslo, as a variation.', fonti: ['seat61', 'sj-lavori'] },
        { voce: 'Bikes', valore: 'In Copenhagen you get around by bike: rental through bike-sharing apps, parking only in the permitted areas. E-scooters follow the highway code, alcohol rules included.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Safety',
      righe: [
        { voce: 'Copenhagen', valore: 'Pickpocketing and bag-snatching on the rise in the centre, on public transport and in hotels, including by gangs of youths. Be careful at night in Nørrebro, Husum, Bispeparken and Tingbjerg, neighbourhoods off the tourist trail.', fonti: ['vs-dk'] },
        { voce: 'Stockholm', valore: 'Gang violence mainly in the suburbs; in the centre thefts in bars and on public transport. At big concerts and sports events bags may be banned.', fonti: ['vs-se'] },
        { voce: 'Oslo', valore: 'Limited petty crime: take care around stations, at airports and near the attractions.', fonti: ['vs-no'] },
        { voce: 'Register', valore: 'Italian citizens can register on dovesiamonelmondo.it or with the Viaggiare Sicuri app.', fonti: ['vs-dk'] },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Cycle lanes', valore: 'Do not walk on them or stop on them: in Copenhagen cyclists do not slow down.' },
        { voce: 'Christiania', valore: 'Read the signs at the entrance, no photos in the marked areas or of residents.' },
        { voce: 'Queues and quiet', valore: 'People respect the queue, talk quietly on public transport, and in shops you often take a number.' },
        { voce: 'Variation', valore: 'The DFDS overnight ferry Copenhagen-Oslo, about 17 hours, outside this linear route. From Copenhagen the Louisiana Museum and Kronborg Castle in Helsingør are day trips by train.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Denmark, emergencies', valore: '112 · medical helpline 1813', fonti: ['vs-dk', '1813'] },
      { voce: 'Sweden, emergencies', valore: '112 · non-urgent police 11414 · healthcare 1177', fonti: ['vs-se', '1177'] },
      { voce: 'Norway, police', valore: '112', fonti: ['vs-no'] },
      { voce: 'Norway, ambulance', valore: '113 · non-urgent doctor 116 117', fonti: ['vs-no', 'legevakt'] },
      { voce: 'Norway, fire brigade', valore: '110', fonti: ['vs-no'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Copenhagen', cosa: 'Diplomatic chancery, in Hellerup', indirizzo: 'Gammel Vartov Vej 7, 2900 Hellerup', telefono: '+45 39 62 68 77 · info.copenhagen@esteri.it', web: 'ambcopenaghen.esteri.it', stato: 'ufficiale', fonti: ['vs-dk'] },
      { nome: 'Consular chancery of Italy in Copenhagen', cosa: 'Passports, emergency travel documents (ETD) in case of theft; out-of-hours duty mobile +45 21 80 40 69', indirizzo: 'Østergade 24 B, 2nd floor, 1100 København K', telefono: '+45 39 18 34 44 · consolato.copenaghen@esteri.it', stato: 'ufficiale', fonti: ['vs-dk'] },
      { nome: 'Embassy of Italy in Stockholm', cosa: 'By appointment; consular chancery at number 176. Emergency mobile +46 70 317 71 32 (weekdays from closing time to 22, public holidays 8-22)', indirizzo: 'Djurgårdsvägen 174, 115 21 Stockholm', telefono: '+46 8 545 671 00 · stoccolma.consolare@esteri.it', web: 'ambstoccolma.esteri.it', stato: 'ufficiale', fonti: ['vs-se'] },
      { nome: 'Embassy of Italy in Oslo', cosa: 'Mobile for out-of-hours emergencies +47 92 42 42 70', indirizzo: 'Inkognitogata 7, 0258 Oslo', telefono: '+47 23 08 49 00 · ambasciata.oslo@esteri.it', web: 'amboslo.esteri.it', stato: 'ufficiale', fonti: ['vs-no'] },
    ],
    ospedali: [
      { nome: 'Rigshospitalet', cosa: 'Copenhagen, university hospital; before going to the emergency department call 1813', indirizzo: 'Blegdamsvej 9, 2100 København Ø', stato: 'ufficiale', avviso: 'Known address of the hospital, not rechecked on its website. 1813 sends you to the emergency department with the shortest wait, not necessarily this one.', fonti: ['1813'] },
      { nome: 'Södersjukhuset', cosa: 'Stockholm, adult emergency department; call 1177 first if it is not an emergency', indirizzo: 'Sjukhusbacken 10, 118 83 Stockholm', stato: 'ufficiale', avviso: 'Address not rechecked on the hospital\'s website.', fonti: ['1177'] },
      { nome: 'Oslo Legevakt', cosa: 'Oslo, municipal out-of-hours medical service open 24 hours, public holidays included; it has moved from its historic site in Storgata', indirizzo: 'Trondheimsveien 233 (Aker sykehus), Oslo', telefono: '116 117 · +47 23 48 72 00', web: 'oslo.kommune.no', stato: 'ufficiale', fonti: ['legevakt'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'SJ', cosa: 'Copenhagen-Stockholm and Stockholm-Oslo trains, timetables and engineering works notices', web: 'sj.se', stato: 'ufficiale', fonti: ['sj-lavori'] },
        { nome: 'Copenhagen Metro', cosa: 'Tickets and zones, airport included', web: 'm.dk', stato: 'ufficiale', fonti: ['metro-cph'] },
        { nome: 'Arlanda Express', cosa: 'Airport-centre train in Stockholm', web: 'arlandaexpress.com', stato: 'ufficiale', fonti: ['arlanda'] },
        { nome: 'Waxholmsbolaget', cosa: 'Scheduled boats in the Stockholm archipelago', web: 'waxholmsbolaget.se', stato: 'non-provato', fonti: [] },
        { nome: 'Flytoget', cosa: 'Airport-centre train in Oslo', web: 'flytoget.no', stato: 'ufficiale', fonti: ['flytoget'] },
      ],
    },
    {
      gruppo: 'Attractions',
      voci: [
        { nome: 'Tivoli Gardens', cosa: 'Season calendar and prices of the day', web: 'tivoli.dk', stato: 'ufficiale', fonti: ['tivoli'] },
        { nome: 'Vasamuseet', cosa: 'Opening hours and tickets', web: 'vasamuseet.se', stato: 'ufficiale', fonti: ['vasa'] },
        { nome: 'Stadshuset', cosa: 'Guided tours and tower, tickets online', web: 'stadshuset.stockholm', stato: 'ufficiale', fonti: ['stadshuset'] },
        { nome: 'Fram Museum', cosa: 'Bygdøy', telefono: '+47 23 28 29 50', web: 'frammuseum.no', stato: 'ufficiale', fonti: ['fram'] },
        { nome: 'Visit Oslo', cosa: 'Oslo Pass and tourist information', web: 'visitoslo.com', stato: 'ufficiale', fonti: ['oslopass'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight from Italy to Copenhagen and back from Oslo' },
      { voce: 'Train or flight Copenhagen-Stockholm', nota: 'much more expensive close to departure' },
      { voce: 'Train or flight Stockholm-Oslo' },
      { voce: 'Airport-centre transfers', costo: '30 DKK + 349 SEK + 276 NOK', nota: 'Copenhagen metro, flexible Arlanda Express, Flytoget' },
      { voce: 'Tivoli', costo: 'from 210 DKK', nota: 'rides extra, from 219 DKK' },
      { voce: 'Vor Frelsers Kirke', costo: '70 DKK' },
      { voce: 'Vasamuseet', costo: '195-240 SEK' },
      { voce: 'ABBA The Museum', nota: 'variable price, 269-349 SEK according to the site\'s page' },
      { voce: 'Stockholm archipelago', costo: 'from about 375 SEK', nota: 'from the trip' },
      { voce: 'MUNCH', costo: '220 NOK' },
      { voce: 'Fram and Kon-Tiki', costo: '325 NOK' },
      { voce: 'Oslofjord cruise', costo: '€45-70', nota: 'from the trip' },
      { voce: 'Meals', nota: 'simple meal €12-20, mid-range dinner from €35-45 per person; beer at a bar €7-14 depending on the city (from the trip)' },
      { voce: 'Accommodation, 8 nights', nota: 'June-August the most expensive period' },
    ],
    nota: 'Prices with a source are official 2026 prices; those marked «from the trip» are estimates from the trip. Oslo is the most expensive stop.',
    cambio: '€1 = 7.4734 DKK · 11.2280 SEK · 10.6840 NOK (ECB, 2 Dec 2026). Roughly: 100 DKK ≈ €13.40, 100 SEK ≈ €8.90, 100 NOK ≈ €9.40.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card valid for travel abroad or passport, and a separate copy', 'European Health Insurance Card (EHIC, TEAM in Italy)', 'Policy covering medical expenses', 'Train and flight tickets between the capitals', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Windproof and waterproof jacket, even in summer, for the boats and the fjord', 'Layers and a fleece for the evenings', 'Comfortable shoes with soles that grip in the wet', 'Hat and gloves from October to April'] },
    { gruppo: 'Tech', voci: ['Adapter for C/F sockets', 'Power bank', 'Card with no foreign exchange fees, plus a spare', 'Apps: Rejsebillet, SL, Ruter, SJ'] },
  ],
  lingua: {
    nome: 'Danish, Swedish and Norwegian',
    pronuncia: 'Three closely related languages: each phrase is written in Danish · Swedish · Norwegian. «å» is read like an open «o» (as in «law»), «ø» and «ö» like the French «eu», «æ» and «ä» like an open «e» (as in «bed»), «j» like the «y» in «yes». In Danish many final consonants almost disappear. Almost everyone speaks English.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello, hi', loc: 'hej · hej · hei', nota: 'read «hi» in all three' },
        { it: 'Good morning', loc: 'god morgen · god morgon · god morgen' },
        { it: 'Thank you', loc: 'tak · tack · takk' },
        { it: 'Excuse me', loc: 'undskyld · ursäkta · unnskyld' },
        { it: 'Yes · No', loc: 'ja/nej · ja/nej · ja/nei' },
        { it: 'Goodbye', loc: 'farvel · hej då · ha det' },
        { it: 'Do you speak English?', loc: 'taler du engelsk? · pratar du engelska? · snakker du engelsk?' },
      ],
    },
    {
      gruppo: 'Getting around',
      frasi: [
        { it: 'How much is it?', loc: 'hvad koster det? · vad kostar det? · hva koster det?' },
        { it: 'Station', loc: 'station · station · stasjon' },
        { it: 'Ticket', loc: 'billet · biljett · billett' },
        { it: 'Exit', loc: 'udgang · utgång · utgang' },
        { it: 'Closed · open', loc: 'lukket/åben · stängt/öppet · stengt/åpent' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'The bill, please', loc: 'regningen, tak · notan, tack · regningen, takk', nota: '«please» is said with the word for thanks' },
        { it: 'Water', loc: 'vand · vatten · vann' },
        { it: 'Beer', loc: 'øl · öl · øl' },
        { it: 'Coffee', loc: 'kaffe · kaffe · kaffe' },
        { it: 'Coffee and cake', loc: 'kaffe og kage · fika · kaffe og kake', nota: 'in Sweden fika is a daily break' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'hjælp! · hjälp! · hjelp!' },
        { it: 'Hospital', loc: 'hospital · sjukhus · sykehus' },
        { it: 'Pharmacy', loc: 'apotek · apotek · apotek' },
        { it: 'Police', loc: 'politi · polis · politi' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'en · en · en' },
    { it: '2', loc: 'to · två · to' },
    { it: '3', loc: 'tre · tre · tre' },
    { it: '4', loc: 'fire · fyra · fire' },
    { it: '5', loc: 'fem · fem · fem' },
    { it: '10', loc: 'ti · tio · ti' },
    { it: '20', loc: 'tyve · tjugo · tjue' },
    { it: '100', loc: 'hundrede · hundra · hundre' },
  ],
  pagineSito: [
    { titolo: 'The trip: Nordic capitals in 9 days', path: '/viaggi/capitali-nordiche' },
    { titolo: 'Copenhagen', path: '/destinazioni/danimarca/copenaghen' },
    { titolo: 'Stockholm', path: '/destinazioni/svezia/stoccolma' },
    { titolo: 'Oslo', path: '/destinazioni/norvegia/oslo' },
    { titolo: 'Vasamuseet', path: '/esperienze/svezia/vasamuseet-stoccolma' },
    { titolo: 'Fram and Kon-Tiki in Bygdøy', path: '/esperienze/norvegia/bygdoy-musei-fram-kontiki' },
  ],
  nonVerificato: [
    'Times and prices of the Stockholm-Oslo train in 2027',
    'Dates of Tivoli\'s 2026 Christmas season (13 Nov-3 Jan): from tourist sources, the official website only shows the day-by-day calendar',
    '2026 prices of ABBA The Museum and of the Stadshuset guided tours and tower: the official websites only show them during purchase',
    'Prices of Stockholm SL and Oslo Ruter tickets: unofficial sources disagree',
    'Which museums the 2026 Oslo Pass includes (Fram, Kon-Tiki, MUNCH): the list is in the official app',
    'Prices of the archipelago trips and the Oslofjord cruises: only those noted on the trip',
    'Opening hours and prices of the Astrup Fearnley and Stockholm\'s Royal Palace: from the site\'s pages, not rechecked',
    'Addresses of the Rigshospitalet and Södersjukhuset emergency departments: known, not rechecked on the hospitals\' websites',
    'Trip dates, hotels and restaurants used: not noted',
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices, seasons and train timetables change often: before paying, always check the official source.',
  fonti: [
    { id: 'vs-dk', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Denmark country page (updated 5 Oct 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/DNK.json' },
    { id: 'vs-se', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Sweden country page (updated 11 Nov 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/SWE.json' },
    { id: 'vs-no', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Norway country page (updated 18 Aug 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/NOR.json' },
    { id: 'bce', titolo: 'European Central Bank, reference exchange rates (2 Dec 2026)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
    { id: 'tivoli', titolo: 'Tivoli, admission and Ride Pass', url: 'https://www.tivoli.dk/en/billetter-og-tivolikort/entre' },
    { id: 'tivoli-natale', titolo: 'VisitCopenhagen, Christmas in Copenhagen with kids (Tivoli 2026 dates)', url: 'https://www.visitcopenhagen.com/copenhagen/this-is-copenhagen/seasons/christmas-in-copenhagen-with-kids' },
    { id: 'vorfrelser', titolo: 'Vor Frelsers Kirke, the tower', url: 'https://www.vorfrelserskirke.dk/taarnet/' },
    { id: 'metro-cph', titolo: 'Copenhagen Metro, tickets', url: 'https://m.dk/en/travel-with-the-metro/tickets/' },
    { id: 'dot', titolo: 'DOT, closure of the DOT Billetter app', url: 'https://dinoffentligetransport.dk/en/changeapp' },
    { id: '1813', titolo: 'Region Hovedstaden, Medical Helpline 1813', url: 'https://www.regionh.dk/english/healthcare-services/emergency-medical-services/pages/medical-helpline-1813.aspx' },
    { id: 'seat61', titolo: 'Seat61, Copenhagen-Stockholm trains (suspension of the direct X2000)', url: 'https://www.seat61.com/trains-and-routes/x2000.htm' },
    { id: 'sj-lavori', titolo: 'SJ, planned disruptions', url: 'https://www.sj.no/en/2026/06/12/upcoming-traffic-disruptions/' },
    { id: 'arlanda', titolo: 'Arlanda Express, tickets and prices', url: 'https://www.arlandaexpress.com/tickets-prices' },
    { id: 'vasa', titolo: 'Vasamuseet, 2026 opening hours and prices (PDF)', url: 'https://www.vasamuseet.se/globalassets/vasamuseet/dokument/bransch/2026-info--priser/vasa-museum_2026_english_2.pdf' },
    { id: 'stadshuset', titolo: 'Stadshuset, tickets', url: 'https://stadshuset.stockholm/en/tickets-to-city-hall/' },
    { id: '1177', titolo: '1177, healthcare in the Stockholm region', url: 'https://www.1177.se/en/Stockholm/other-languages/other-languages/soka-vard/hitta-ratt-vard-nara-dig---andra-sprak---stockholms-lan/' },
    { id: 'munch', titolo: 'MUNCH, visit', url: 'https://www.munch.no/en/visit/' },
    { id: 'fram', titolo: 'Fram Museum, visit', url: 'https://frammuseum.no/visit/' },
    { id: 'kontiki', titolo: 'Kon-Tiki Museum, visit', url: 'https://www.kon-tiki.no/en/visit' },
    { id: 'vichinghi', titolo: 'Museum of the Viking Age, opening postponed to 2028', url: 'https://www.vikingtidsmuseet.no/english/' },
    { id: 'flytoget', titolo: 'Flytoget, tickets', url: 'https://flytoget.no/en/tickets/' },
    { id: 'oslopass', titolo: 'Visit Oslo, Oslo Pass prices', url: 'https://www.visitoslo.com/en/activities-and-attractions/oslo-pass/prices/' },
    { id: 'legevakt', titolo: 'City of Oslo, emergency room (Legevakten)', url: 'https://www.oslo.kommune.no/english/healthcare/emergency-room' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (road distances)', url: 'https://router.project-osrm.org' },
  ],
}
