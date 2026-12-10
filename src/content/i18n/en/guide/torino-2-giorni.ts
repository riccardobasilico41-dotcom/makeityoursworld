import type { Guida } from '@/content/guide/types'
import { ambasciataItalia, fontiItalia, regoleItalia } from './italia-comune'

/**
 * English translation of src/content/guide/torino-2-giorni.ts.
 *
 * PDF guide «Turin in 2 days». The story comes from
 * src/content/viaggi/32-torino-2-giorni.md (with the metadata in
 * src/content/viaggi-dati/torino-2-giorni.ts); opening hours, prices and contacts checked
 * on the official sites on 2 Nov 2026, with the sources at the end (`fonti` field, by id).
 *
 * A city explored on foot and by metro: no road tables, the days use `senzaStrada`.
 * Coordinates: OpenStreetMap (Nominatim).
 *
 * For readers from abroad the guide adds the shared Italy blocks of italia-comune.ts
 * (embassy card, «Italy: the rules every Italian knows», three sources). The glossary
 * keeps the Italian words seen on signs and menus, with their meaning in English.
 */

export const guidaTorino2Giorni: Guida = {
  slug: 'torino-2-giorni',
  tripSlug: 'torino-2-giorni',
  paese: 'Italy',
  titolo: 'Turin in 2 days',
  sottotitolo: 'Egypt, the Mole and the arcades: two days and one night on foot and by metro, with opening hours, tickets and contacts to do it again.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I have been back to Turin several times over the years. I did this trip with friends, on our own, on foot and by metro: two days and one night, the first for the Egyptian Museum and the baroque centre, the second for the Mole and the hill. Much of the centre can be walked under the arcades, so rain hardly matters.',
    'The story is on the site. Here you will find museum opening hours and prices, the maths of GTT tickets, the rack tramway to Superga, the airport, useful numbers and a glossary of the acronyms you meet in the city.',
    'I checked prices and opening hours again in early November 2026 on the official sites, listed at the end. What I could not verify is marked as such.',
  ],
  cosaInPiu: [
    'A card for each day with addresses, opening hours, tickets, GPS coordinates and a QR code that opens the spot on Google Maps',
    'Closing days cross-checked: Royal Museums on Wednesdays, the Mole and Palazzo Madama on Tuesdays, the Egyptian Museum only in the morning on Mondays',
    'Timetables and fares of the Sassi-Superga rack tramway and of the basilica tickets',
    'Caselle airport by train or bus, with prices and frequencies',
    'Useful numbers, emergency department, glossary of acronyms and signs',
    'Budget with official fares and a packing list',
  ],
  tappe: [
    { nome: 'Porta Nuova', gps: [45.06189, 7.67837], giorno: 'arrival', etichetta: 'sinistra' },
    { nome: 'Egyptian Museum', gps: [45.06844, 7.68435], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Piazza San Carlo', gps: [45.06792, 7.68272], giorno: 'Day 1', etichetta: 'sotto' },
    { nome: 'Palazzo Madama', gps: [45.07097, 7.6858], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Royal Museums', gps: [45.07305, 7.68696], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Porta Palatina', gps: [45.07501, 7.68465], giorno: 'Day 1', etichetta: 'sopra' },
    { nome: 'Mole Antonelliana', gps: [45.06899, 7.69319], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Piazza Vittorio', gps: [45.06514, 7.69489], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Monte dei Cappuccini', gps: [45.05958, 7.69745], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Sassi', gps: [45.08066, 7.73166], giorno: 'Day 2', etichetta: 'sotto' },
    { nome: 'Superga', gps: [45.08087, 7.76867], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'MAUTO', gps: [45.03185, 7.67345], giorno: 'Day 2 (option B)', etichetta: 'destra' },
    { nome: 'Lingotto · Pinacoteca Agnelli', gps: [45.03304, 7.66596], giorno: 'Day 2 (option B)', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Egyptian Museum, squares and cafés',
      paginaSito: '/esperienze/italia/museo-egizio',
      racconto:
        "The morning at the Egyptian Museum (Museo Egizio), giving it time: the intact tomb of Kha and Merit, the Temple of Ellesiya, the Papyrus of the Gold Mines, the Gallery of the Kings. The afternoon in the baroque centre, almost all under the arcades: Palazzo Madama in Piazza Castello, the Royal Museums with the Armoury and the Chapel of the Holy Shroud, Piazza San Carlo and the Galleria Subalpina, with a bicerin in a historic café. At the end of the day the Quadrilatero Romano with Porta Palatina and Porta Palazzo; that is where we had our aperitivo.",
      tratte: [],
      senzaStrada: 'All on foot: from the Egyptian Museum to Piazza Castello is a few minutes, then the Quadrilatero. You only need the metro to get there from Porta Nuova or Porta Susa.',
      luoghi: [
        {
          nome: 'Museo Egizio (Egyptian Museum)',
          indirizzo: 'Via Accademia delle Scienze 6',
          orari: 'Monday 09:00-14:00; Tuesday-Friday and Sunday 09:00-18:30; Saturday 09:00-20:00. Last entry one hour before closing. In November 2026 open until 22:00 on the 23rd, 24th, 25th and 29th.',
          biglietto: '€18; over 70 €15; ages 15-18 and university students €3; ages 6-14 €1; family (2+2) €36. Free with the Torino+Piemonte Card. Online only, with a time slot: you must enter within 15 minutes of the time chosen.',
          telefono: 'Bookings +39 011 440 6903 · info@museitorino.it (Monday-Saturday 09:00-18:00)',
          web: 'museoegizio.it',
          gps: [45.06844, 7.68435],
          nota: 'Allow at least three hours. Card holders must also book a free ticket online («Ingresso CARD»).',
          fonti: ['egizio-faq', 'egizio-orari', 'egizio-contatti', 'osm'],
        },
        {
          nome: 'Palazzo Madama',
          indirizzo: 'Piazza Castello',
          orari: 'Monday and Wednesday-Sunday 10:00-18:00; closed on Tuesdays. Ticket office until one hour before closing.',
          biglietto: 'Permanent collections €10, reduced €8; garden only €5',
          web: 'palazzomadamatorino.it',
          gps: [45.07097, 7.6858],
          fonti: ['madama-orari', 'madama-biglietti', 'osm'],
        },
        {
          nome: 'Musei Reali, Royal Museums (Royal Palace, Galleria Sabauda, Armoury, Chapel of the Holy Shroud)',
          indirizzo: 'Piazzetta Reale 1',
          orari: 'Thursday-Tuesday 09:00-19:00, last entry 18:00; closed on Wednesdays, 25 December and 1 January',
          biglietto: '€15; ages 18-25 €2; «Open» ticket €18 valid until 31 December. Under 18 free. The ticket is valid for the whole day.',
          web: 'museireali.cultura.gov.it',
          gps: [45.07305, 7.68696],
          nota: "The Shroud is not on display: you see Guarini's chapel, not the cloth. The Royal Gardens are free, in winter (until 27 Mar 2027) 08:30-17:00.",
          fonti: ['reali', 'osm'],
        },
        {
          nome: 'Porta Palatina and Porta Palazzo market',
          indirizzo: 'Piazza Cesare Augusto; Piazza della Repubblica',
          gps: [45.07501, 7.68465],
          nota: 'See the market in the morning. Market hours not verified.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "In the centre, between Piazza Castello and Piazza San Carlo, to be under the arcades and within walking distance of everything. The name of the accommodation is not in my notes.",
      nota: 'The Royal Museums close on Wednesdays, Palazzo Madama on Tuesdays: this day works from Thursday to Sunday, or on a Monday if you go to the Egyptian Museum in the morning (it closes at 14:00).',
      costiNoti: ['Egyptian Museum €18', 'Royal Museums €15', 'Palazzo Madama €10'],
    },
    {
      numero: 2,
      titolo: 'The Mole, the river and the hill',
      paginaSito: '/destinazioni/italia/torino',
      racconto:
        "The morning at the Mole Antonelliana: the National Cinema Museum along the spiral ramp, with the red armchairs in the middle, then the glass lift that rises through the empty hall up to the small temple at the top: I went up. In the afternoon, two options. The first: Piazza Vittorio, the Monte dei Cappuccini, the Valentino park with the Borgo Medievale and, if there is time left, the tramway to Superga, which I also took. The second: the Automobile Museum and the Lingotto with the track on the roof and the Pinacoteca Agnelli. In the evening aperitivo and a Piedmontese dinner.",
      tratte: [],
      senzaStrada:
        'The Mole, Piazza Vittorio and Monte dei Cappuccini on foot. For Superga: GTT bus or tram to Sassi, then the rack tramway. For MAUTO and the Lingotto: metro to Lingotto, City ticket €1.90.',
      luoghi: [
        {
          nome: 'Mole Antonelliana: National Cinema Museum and panoramic lift',
          indirizzo: 'Via Montebello 20',
          orari: 'Monday and Wednesday-Sunday 09:00-19:00; closed on Tuesdays. Last entry one hour before closing; the lift makes its last trip down 10 minutes before closing.',
          biglietto: 'Museum €18, lift €9, museum + lift €23. Reduced, ages 6-26: €16 / €7 / €20.',
          web: 'museocinema.it',
          gps: [45.06899, 7.69319],
          nota: 'Booking recommended, at least a day ahead at weekends. A few extra lift tickets go on sale online 19 hours in advance. In November-December 2026, while an exhibition is being set up, the museum alone is at the reduced rate for everyone.',
          fonti: ['cinema-orari', 'cinema-tariffe', 'osm'],
        },
        {
          nome: 'Monte dei Cappuccini',
          indirizzo: 'Across the Po, from the Vittorio Emanuele I bridge',
          gps: [45.05958, 7.69745],
          nota: 'About ten minutes uphill on foot from Piazza Vittorio.',
          fonti: ['osm'],
        },
        {
          nome: 'Sassi-Superga rack tramway (GTT)',
          indirizzo: 'Sassi station, Piazza Gustavo Modena 6',
          orari: 'Monday, Tuesday, Thursday and Friday one tram an hour from Sassi 10:00-18:00, last from Superga 18:30. Saturdays and public holidays every hour 09:00-20:00, last from Superga 20:30. Closed on Wednesdays.',
          biglietto: 'Weekdays €4 single, €6 return; Saturdays and public holidays €6 and €9. With the Torino+Piemonte Card €4 return.',
          telefono: 'Assistance for people with disabilities 011 5764733',
          web: 'gtt.to.it',
          gps: [45.08066, 7.73166],
          fonti: ['gtt-superga', 'osm'],
        },
        {
          nome: 'Basilica di Superga',
          indirizzo: 'Strada della Basilica di Superga 73',
          biglietto: 'Church free. Climb to the dome €4 (reduced €3); Royal Tombs €6 (reduced €5), only in a guided group; Royal Apartment €6.',
          web: 'basilicadisuperga.com',
          gps: [45.08087, 7.76867],
          nota: 'From 2 Nov 2026 the winter opening hours apply: check them on the website before going up. Dome closed in bad weather, strong wind or above 32 °C. The memorial to the Grande Torino football team is at the back of the hill.',
          fonti: ['superga-tariffe', 'superga-orari', 'osm'],
        },
        {
          nome: 'MAUTO, National Automobile Museum (option B)',
          indirizzo: "Corso Unità d'Italia 40",
          orari: 'Monday 10:00-14:00; Tuesday-Sunday 10:00-19:00. Last entry one hour before closing.',
          telefono: '011 677 666',
          web: 'museoauto.com',
          gps: [45.03185, 7.67345],
          nota: 'Ticket price not verified.',
          fonti: ['mauto', 'osm'],
        },
        {
          nome: 'Lingotto and Pinacoteca Agnelli (option B)',
          indirizzo: 'Via Nizza 230',
          web: 'pinacoteca-agnelli.it',
          gps: [45.03304, 7.66596],
          nota: 'Opening hours and prices not verified (the site cannot be read automatically).',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay: home in the evening.',
      nota: 'The Mole and the tramway close on different days (the Mole on Tuesdays, the tramway on Wednesdays): choose the day for the hill accordingly.',
      costiNoti: ['Mole, museum + lift €23', 'Tramway to Superga €6-9 return', 'Superga Royal Tombs €6'],
    },
  ],
  mappa: {
    percorso: ['Porta Nuova', 'Egyptian Museum', 'Piazza San Carlo', 'Palazzo Madama', 'Royal Museums', 'Porta Palatina', 'Mole', 'Piazza Vittorio', 'Monte dei Cappuccini', 'Sassi', 'Superga'],
    ritorno: ['Mole', 'MAUTO', 'Lingotto'],
    legenda: 'Solid line: the two days with option A (river and hill). Dashed line: option B towards MAUTO and the Lingotto. The lines join the stops, they do not follow the roads.',
    notaTempi: 'In the city you walk and take the metro; for Superga what counts is the GTT tramway timetable, not the road.',
    notaTempiFonti: ['gtt-superga'],
    scalaKm: 2,
  },
  primaDiPartire: [
    {
      titolo: 'Bookings to make at home',
      righe: [
        { voce: 'Egyptian Museum', valore: 'Tickets online only, with a time slot; at weekends and on long weekends book your slot in advance.', fonti: ['egizio-faq'] },
        { voce: 'Mole, lift', valore: 'Ticket with a time slot, to buy at least a day ahead at weekends; 19 hours before, a few extra tickets go on sale online.', fonti: ['cinema-tariffe'] },
        { voce: 'Closing days', valore: 'Royal Museums on Wednesdays; the Mole and Palazzo Madama on Tuesdays; Superga tramway on Wednesdays; the Egyptian Museum and MAUTO close at 14:00 on Mondays.', fonti: ['reali', 'cinema-orari', 'madama-orari', 'gtt-superga', 'egizio-orari', 'mauto'] },
        { voce: 'Shroud', valore: 'It is not on display: it is shown only at rare special exhibitions. In the Royal Museums you visit the Chapel of the Holy Shroud.' },
        { voce: 'Torino+Piemonte Card', valore: 'Gives free entry to the Egyptian Museum and discounts on the Mole, the tramway and the airport bus. I could not read the options and prices: check them on turismotorino.org (contact centre +39 011 535181).', fonti: ['egizio-faq', 'cinema-tariffe', 'gtt-superga', 'caselle-bus', 'turismotorino'] },
      ],
    },
    {
      titolo: 'Trains, metro and airport',
      righe: [
        { voce: 'GTT tickets', valore: 'City €1.90 digital (€2 on paper), valid 100 minutes including one metro ride. Daily €3.70 digital (€4.50 on paper). Tour 48 hours €7.80, 72 hours €10.30 digital.', fonti: ['gtt-biglietti'] },
        { voce: 'Metro', valore: 'A single driverless line, which stops at Porta Susa, Porta Nuova and Lingotto.' },
        { voce: 'Airport by train', valore: 'Train Porta Susa-Airport in about half an hour, €3.70. On weekdays from Porta Susa from 05:01 to 21:25, from the airport from 06:00 to 22:28.', fonti: ['caselle-treno'] },
        { voce: 'Airport by bus', valore: 'Direct buses from Porta Nuova and Porta Susa: €7.50 (€1 more on board), return €11, €6.50 with the Torino+Piemonte Card.', fonti: ['caselle-bus'] },
        { voce: 'National trains', valore: 'Milan is about an hour away by high-speed train. Trenitalia call centre 892021; Italo 892020 or Pronto Italo 06 0708.', fonti: ['trenitalia', 'italo'] },
        { voce: 'Strikes', valore: 'Check scioperi.mit.gov.it before you leave.', fonti: ['scioperi'] },
      ],
    },
    {
      titolo: 'Car and ZTL',
      righe: [
        { voce: 'ZTL', valore: 'The centre has a ZTL (limited traffic zone) with camera-controlled gates: the map is on the GTT website, hours and rules on the City of Turin website. I have not verified them: if you arrive by car, check them first.', fonti: ['gtt-ztl'] },
        { voce: 'Tip', valore: 'You do not need a car in the city. You need one for the Langhe, not for this itinerary.' },
      ],
    },
    {
      titolo: 'Season',
      righe: [
        { voce: 'When', valore: 'Spring and autumn. Winter works: arcades, indoor museums and, on clear days, the Alps at the end of the streets. July and August are hot and the city empties.' },
        { voce: 'Truffles', valore: 'From October to December it is white Alba truffle season: prices go up in the Langhe.' },
      ],
    },
    regoleItalia,
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (112)', valore: 'Single European emergency number: where the single-number service (NUE) is active it routes calls to police, carabinieri, fire brigade and ambulance; where it is not, the Carabinieri answer and 113, 115 and 118 still work. In Piedmont it is active.', fonti: ['wiki-112'] },
      { voce: 'Police · Fire brigade · Ambulance', valore: '113 · 115 · 118', fonti: ['wiki-112'] },
      { voce: 'Turismo Torino, contact centre', valore: '+39 011 535181', fonti: ['turismotorino'] },
    ],
    ambasciata: ambasciataItalia,
    ospedali: [
      {
        nome: 'Ospedale Molinette (A.O.U. Città della Salute e della Scienza)',
        cosa: "Turin's large public hospital, with an emergency department",
        indirizzo: 'Corso Bramante 88',
        web: 'cittadellasalute.to.it',
        gps: [45.03947, 7.67441],
        stato: 'ufficiale',
        avviso: 'Switchboard number not verified on the website. In an emergency call 112.',
        fonti: ['molinette', 'osm'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Trains and transport',
      voci: [
        { nome: 'Trenitalia', cosa: 'Paid call centre, 24 hours', telefono: '892021 · from abroad +39 06 68475475', web: 'trenitalia.com', stato: 'ufficiale', fonti: ['trenitalia'] },
        { nome: 'Italo', cosa: 'Paid assistance 892020; Pronto Italo for purchases without booking fees', telefono: '892020 · 06 0708', web: 'italotreno.com', stato: 'ufficiale', fonti: ['italo'] },
        { nome: 'GTT', cosa: 'Metro, trams, buses, Superga tramway', web: 'gtt.to.it', stato: 'ufficiale', fonti: ['gtt-biglietti', 'gtt-superga'] },
        { nome: 'Aeroporto di Torino (SAGAT)', cosa: 'Flights, train and bus to the centre', web: 'aeroportoditorino.it', gps: [45.20097, 7.64898], stato: 'ufficiale', fonti: ['caselle-treno', 'osm'] },
      ],
    },
    {
      gruppo: 'Museums and official bookings',
      voci: [
        { nome: 'Museo Egizio', cosa: 'Tickets online only; booking office', telefono: '+39 011 440 6903 · offices +39 011 561 7776', web: 'museoegizio.it', stato: 'ufficiale', fonti: ['egizio-contatti'] },
        { nome: 'Museo Nazionale del Cinema', cosa: 'The Mole and the panoramic lift', web: 'museocinema.it', stato: 'ufficiale', fonti: ['cinema-tariffe'] },
        { nome: 'Musei Reali', cosa: 'Groups and schools: booking required', telefono: '011 19510758 (groups, Monday-Friday 09:00-17:30)', web: 'museireali.cultura.gov.it', stato: 'ufficiale', fonti: ['reali'] },
        { nome: 'Palazzo Madama', cosa: 'Civic Museum of Ancient Art', web: 'palazzomadamatorino.it', stato: 'ufficiale', fonti: ['madama-biglietti'] },
        { nome: 'Basilica di Superga (Sermig)', cosa: 'Dome, Royal Tombs, Royal Apartment', web: 'basilicadisuperga.com', stato: 'ufficiale', fonti: ['superga-tariffe'] },
        { nome: 'MAUTO', cosa: 'National Automobile Museum', telefono: '011 677 666', web: 'museoauto.com', stato: 'ufficiale', fonti: ['mauto'] },
      ],
    },
    {
      gruppo: 'Tourism',
      voci: [
        { nome: 'Turismo Torino e Provincia', cosa: 'Information and Torino+Piemonte Card', telefono: '+39 011 535181 · contact@turismotorino.org', web: 'turismotorino.org', stato: 'ufficiale', fonti: ['turismotorino'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Train to Turin' },
      { voce: 'GTT tickets', costo: '€1.90 per journey', nota: 'Daily €3.70, Tour 48 hours €7.80' },
      { voce: 'Egyptian Museum', costo: '€18' },
      { voce: 'Royal Museums', costo: '€15' },
      { voce: 'Palazzo Madama', costo: '€10' },
      { voce: 'Mole, museum + lift', costo: '€23' },
      { voce: 'Sassi-Superga tramway, return', costo: '€6-9', nota: 'weekday / public holiday' },
      { voce: 'Superga: dome and Royal Tombs', costo: '€10' },
      { voce: 'Torino+Piemonte Card (alternative to single tickets)', nota: 'price on turismotorino.org' },
      { voce: 'Accommodation (1 night)' },
      { voce: 'Bicerin, aperitivo and Piedmontese dinner' },
    ],
    nota: 'The figures are official full fares for November 2026. You fill in the empty rows: the cost of accommodation and meals is not written in my notes.',
  },
  valigia: [
    {
      gruppo: 'Documents and tickets',
      voci: ['Identity document', 'Egyptian Museum and Mole bookings printed or on your phone', 'GTT app or digital tickets', 'This guide, printed'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Comfortable shoes', 'Small umbrella (the arcades cover almost everything)', 'In winter layers and a hat: the hill is colder'],
    },
    {
      gruppo: 'Day pack',
      voci: ['Water bottle: three hours in the Egyptian Museum take their toll', 'Power bank', 'Cash for the historic cafés and the market'],
    },
  ],
  lingua: {
    nome: 'Italian acronyms and signs to recognise',
    pronuncia: 'This is a glossary rather than a phrasebook: the Italian acronyms and words for transport, museums and food that you meet everywhere in Turin, each with its meaning.',
  },
  frasario: [
    {
      gruppo: 'Transport and roads',
      frasi: [
        { it: 'GTT', loc: 'The metro, tram and bus company' },
        { it: 'City · Daily · Tour', loc: '100-minute ticket · day ticket · 48 or 72 hours' },
        { it: 'Convalida', loc: 'Validation: validate your ticket in the machine each time you change vehicle' },
        { it: 'ZTL · varco', loc: 'Limited traffic zone · camera-controlled entry point' },
        { it: 'Dentiera', loc: 'The Sassi-Superga rack tramway' },
      ],
    },
    {
      gruppo: 'Museums',
      frasi: [
        { it: 'Fascia oraria', loc: 'Time slot: the entry time chosen online. At the Egyptian Museum you go in within 15 minutes' },
        { it: 'Biglietto Open', loc: 'Valid on one day of your choice by 31 December (Royal Museums)' },
        { it: 'Ostensione', loc: 'The rare public exhibitions of the Shroud' },
      ],
    },
    {
      gruppo: 'Cafés and food',
      frasi: [
        { it: 'Bicerin', loc: 'Coffee, hot chocolate and cream in layers: do not stir it' },
        { it: 'Gianduiotto', loc: 'Chocolate made with Langhe hazelnuts' },
        { it: 'Plin · al tovagliolo', loc: 'Agnolotti (small filled pasta) pinched by hand · served in a napkin, without sauce' },
        { it: 'Bagna cauda', loc: 'Hot garlic and anchovy dip, a winter dish for sharing' },
        { it: 'Vermouth', loc: 'The aromatised wine born in Turin, the base of the aperitivo' },
      ],
    },
    {
      gruppo: 'Health',
      frasi: [
        { it: 'Pronto soccorso', loc: 'Hospital emergency department' },
        { it: 'Guardia medica', loc: 'Out-of-hours doctor at night and on public holidays, for non-urgent cases' },
        { it: 'Farmacia di turno', loc: 'The pharmacy on duty at night and on public holidays' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergencies, single number (active in Piedmont)' },
    { it: '113', loc: 'Police' },
    { it: '115', loc: 'Fire brigade' },
    { it: '118', loc: 'Ambulance' },
    { it: '011 440 6903', loc: 'Egyptian Museum, bookings' },
    { it: '011 535181', loc: 'Turismo Torino' },
    { it: '011 5764733', loc: 'Superga tramway, assistance for people with disabilities' },
    { it: '892021', loc: 'Trenitalia (paid)' },
    { it: '892020', loc: 'Italo, assistance (paid)' },
    { it: '06 0708', loc: 'Pronto Italo' },
  ],
  pagineSito: [
    { titolo: 'The trip: Turin in 2 days', path: '/viaggi/torino-2-giorni' },
    { titolo: 'Italy, the country page', path: '/destinazioni/italia' },
    { titolo: 'Turin', path: '/destinazioni/italia/torino' },
    { titolo: 'The Egyptian Museum', path: '/esperienze/italia/museo-egizio' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Prices and opening hours change: before paying, always check the official source.',
  nonVerificato: [
    'Options and prices of the Torino+Piemonte Card (official page not readable)',
    'Winter opening hours of the Basilica di Superga, of Porta Palazzo market and of the Borgo Medievale',
    'MAUTO prices; opening hours and prices of the Pinacoteca Agnelli',
    'ZTL rules and hours',
    'Molinette switchboard and tourist medical service',
    'Name of the accommodation, which option we chose for the second afternoon and which historic cafés we visited: not in my notes',
  ],
  fonti: [
    { id: 'egizio-faq', titolo: 'Museo Egizio, frequently asked questions (fares, opening hours, purchase)', url: 'https://museoegizio.it/info/domande-frequenti/' },
    { id: 'egizio-orari', titolo: 'Museo Egizio, opening hours and special openings', url: 'https://museoegizio.it/info/orari/' },
    { id: 'egizio-contatti', titolo: 'Museo Egizio, contacts', url: 'https://museoegizio.it/info/contatti/' },
    { id: 'madama-orari', titolo: 'Palazzo Madama, opening hours', url: 'https://www.palazzomadamatorino.it/it/visita-il-museo/orari/' },
    { id: 'madama-biglietti', titolo: 'Palazzo Madama, tickets', url: 'https://www.palazzomadamatorino.it/it/visita-il-museo/biglietti/' },
    { id: 'reali', titolo: 'Musei Reali Torino, plan your visit', url: 'https://museireali.cultura.gov.it/organizza-la-tua-visita/' },
    { id: 'cinema-orari', titolo: 'Museo Nazionale del Cinema, opening hours', url: 'https://www.museocinema.it/it/orari-museo-nazionale-del-cinema' },
    { id: 'cinema-tariffe', titolo: 'Museo Nazionale del Cinema, fares', url: 'https://www.museocinema.it/it/pianifica-una-visita/tariffe' },
    { id: 'gtt-superga', titolo: 'GTT, Sassi-Superga tramway (timetable and fares)', url: 'https://www.gtt.to.it/cms/turismo/sassisup' },
    { id: 'gtt-biglietti', titolo: 'GTT, urban and suburban tickets', url: 'https://www.gtt.to.it/cms/biglietti-abbonamenti/biglietti/biglietti-carnet' },
    { id: 'gtt-ztl', titolo: 'GTT, ZTL map (PDF)', url: 'https://www.gtt.to.it/cms/risorse/ztl/ztl_mappa.pdf' },
    { id: 'superga-tariffe', titolo: 'Basilica di Superga, fares', url: 'https://www.basilicadisuperga.com/organizza-la-tua-visita/tariffe.html' },
    { id: 'superga-orari', titolo: 'Basilica di Superga, winter opening hours 2026-2027', url: 'https://www.basilicadisuperga.com/avvisi/orari-invernali-2026-2027.html' },
    { id: 'mauto', titolo: 'MAUTO, Museo Nazionale dell\'Automobile', url: 'https://www.museoauto.com/' },
    { id: 'caselle-treno', titolo: 'Turin Airport, by train', url: 'https://www.aeroportoditorino.it/it/tomove/trasporti-e-parcheggi/in-treno' },
    { id: 'caselle-bus', titolo: 'Turin Airport, by bus', url: 'https://www.aeroportoditorino.it/it/tomove/trasporti-e-parcheggi/in-bus' },
    { id: 'turismotorino', titolo: 'Turismo Torino e Provincia, contacts and Torino+Piemonte Card', url: 'https://www.turismotorino.org/it/torino-piemonte-card' },
    { id: 'molinette', titolo: 'A.O.U. Città della Salute e della Scienza di Torino', url: 'https://www.cittadellasalute.to.it/' },
    { id: 'wiki-112', titolo: 'Wikipedia (Italian), 112 emergency number: NUE status by region (updated 27 Oct 2026)', url: 'https://it.wikipedia.org/wiki/112_(numero_di_emergenza)' },
    { id: 'trenitalia', titolo: 'Trenitalia, contacts and assistance', url: 'https://www.trenitalia.com/it/informazioni/contatti.html' },
    { id: 'italo', titolo: 'Italo, contacts', url: 'https://www.italotreno.com/it/contatti' },
    { id: 'scioperi', titolo: 'Italian Ministry of Transport, strike calendar', url: 'https://scioperi.mit.gov.it' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    ...fontiItalia,
  ],
}
