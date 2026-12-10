import type { Guida } from '@/content/guide/types'
import { ambasciataItalia, fontiItalia, regoleItalia } from './italia-comune'

/**
 * English translation of src/content/guide/rotte-dei-vini-itinerario.ts.
 *
 * PDF guide «On the routes of the great wines in 10 days». The story comes from the trip
 * src/content/viaggi/27-rotte-dei-vini-itinerario.md (with the data in
 * src/content/viaggi-dati/rotte-dei-vini-itinerario.ts); opening hours, prices and contacts were
 * checked on the web on 2 Nov 2026 and point to the sources at the end of the file (`fonti`
 * field, by id). The wineries have no names, as in the article: whoever travels chooses and
 * books them.
 *
 * Distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Nominatim).
 *
 * Notes on the translation: the glossary keeps the Italian words heard in the wineries and read
 * on labels and road signs (`it`) with their meaning in English (`loc`). For readers from abroad
 * the embassy card, the last «Before you go» section and the last three sources come from
 * ./italia-comune.
 */

export const guidaRotteDeiVini: Guida = {
  slug: 'rotte-dei-vini-itinerario',
  tripSlug: 'rotte-dei-vini-itinerario',
  paese: 'Italy',
  titolo: 'On the routes of the great wines',
  sottotitolo: 'The Langhe, Valpolicella, the Prosecco hills and Tuscany in ten days by car, with the wineries booked and the question of who drives settled in advance.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'These are areas I have been back to several times over the years. I did this trip with friends, on our own, with a hire car and the wineries booked: ten days and nine nights outside the grape harvest, from the Langhe to Valpolicella, then the Prosecco hills and the Tuscany of Chianti and Montalcino. It was not harvest time, but the wines were all very good.',
    'The story is on the website. Here are the things to keep in your pocket: for each day the kilometres and driving times, the addresses and contacts of the museums and the consorzi (the producers\' associations), the coordinates, useful numbers and the rules on alcohol and driving. The names of the wineries are not here, on purpose: you choose them on the consorzi websites and book them with an email a few days before.',
    'I double-checked prices, opening hours and rules in early November 2026 on the official sources, listed at the end. Tasting prices vary by estate and by season.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres and driving times, addresses, opening hours, GPS coordinates and a QR code that opens the spot on Google Maps',
    'The consorzi websites where you can find the wineries that welcome visitors, area by area',
    'Opening hours and contacts of WiMu in Barolo, Grinzane Cavour Castle, Sant\'Antimo Abbey and the Alba Truffle Fair',
    'The alcohol limits for drivers and the penalties',
    'Emergency numbers and hospitals along the route',
    'Budget sheet, packing list and a glossary of the words you hear in the wineries',
    'Route map to print',
  ],
  tappe: [
    { nome: 'Turin Airport', gps: [45.19156, 7.64144], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Alba', gps: [44.68659, 8.03113], giorno: 'Days 1-3', etichetta: 'destra' },
    { nome: 'Barolo', gps: [44.61468, 7.93944], giorno: 'Day 2', etichetta: 'sinistra' },
    { nome: 'Barbaresco', gps: [44.71927, 8.07686], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Canale (Roero)', gps: [44.80213, 8.00996], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Valpolicella Classica', gps: [45.50709, 10.8944], giorno: 'Days 4-5', etichetta: 'sopra' },
    { nome: 'Verona', gps: [45.43902, 10.99493], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Soave', gps: [45.43591, 11.24253], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Valdobbiadene', gps: [45.91632, 12.02737], giorno: 'Day 6', etichetta: 'sopra' },
    { nome: 'Conegliano', gps: [45.90373, 12.26531], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Florence', gps: [43.77757, 11.24742], giorno: 'Day 10', etichetta: 'sinistra' },
    { nome: 'Castellina in Chianti', gps: [43.46918, 11.28729], giorno: 'Days 7-9', etichetta: 'sinistra' },
    { nome: 'Radda in Chianti', gps: [43.48705, 11.3747], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Montalcino', gps: [43.05756, 11.49028], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Sant\'Antimo', gps: [42.99963, 11.5157], giorno: 'Day 8', etichetta: 'sotto' },
    { nome: 'San Quirico d\'Orcia', gps: [43.0604, 11.60365], giorno: 'Day 9', etichetta: 'sotto' },
    { nome: 'Pienza', gps: [43.07655, 11.67891], giorno: 'Day 9', etichetta: 'sopra' },
    { nome: 'Montepulciano', gps: [43.09453, 11.78268], giorno: 'Day 9', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arriving in the Langhe',
      paginaSito: '/viaggi/rotte-dei-vini-itinerario',
      racconto:
        'We arrived in Alba and settled into an agriturismo (farm stay) in the hills. The Langhe are a UNESCO World Heritage Site and you understand the landscape from the road already: marl hills planted with vines, with the villages on the ridges. The afternoon in Alba to get our bearings, and the first Piedmontese dinner: carne cruda (raw beef chopped by hand), vitello tonnato (veal in tuna sauce), tajarin (thin egg pasta).',
      tratte: [{ da: 'Turin-Caselle Airport', a: 'Alba', km: 90, minuti: 74 }],
      luoghi: [
        {
          nome: 'Alba, historic centre',
          gps: [44.68659, 8.03113],
          fonti: ['osm'],
        },
        {
          nome: 'Fiera Internazionale del Tartufo Bianco d\'Alba (Alba White Truffle Fair)',
          indirizzo: 'Cortile della Maddalena, Alba · Ente Fiera, Piazza Medford 3',
          orari: '2026 edition: from 10 October to early December, world truffle market on Saturdays and Sundays 09:30-19:30',
          telefono: '+39 0173 361051 · info@fieradeltartufo.org',
          web: 'fieradeltartufo.org',
          nota: 'The sources do not agree on the closing day (6 or 8 December): check the website. In those weeks accommodation prices double.',
          fonti: ['fiera-tartufo', 'fiera-date'],
        },
      ],
      mangiare: [],
      dormire: 'Agriturismo in the hills of the Langhe, often part of a wine estate. The name is not in my notes.',
      nota: 'The arrival airport is not in my notes: the journey from Turin-Caselle is a suggestion. From Milan Malpensa the distance is longer.',
    },
    {
      numero: 2,
      titolo: 'Barolo',
      paginaSito: '/esperienze/italia/degustazione-cantina',
      racconto:
        'Two wineries booked in the Barolo area, where the denomination covers eleven municipalities and the soil changes the wine within a few hundred metres. We chose a historic winery and a small one: at the first, the large casks and an organised welcome; at the second, the owner opens the door and you talk about the harvest. The afternoon in the village of Barolo and at Grinzane Cavour Castle.',
      tratte: [
        { da: 'Alba', a: 'Barolo', km: 15, minuti: 18 },
        { da: 'Barolo', a: 'Grinzane Cavour', km: 7, minuti: 9 },
        { da: 'Grinzane Cavour', a: 'Alba', km: 9, minuti: 11 },
      ],
      luoghi: [
        {
          nome: 'WiMu, Wine Museum in Barolo',
          indirizzo: 'Castello Falletti, Piazza Falletti, Barolo (CN)',
          orari: 'Every day 10:30-19:00, last entry 18:00',
          telefono: '+39 0173 386697 · info@wimubarolo.it',
          web: 'wimubarolo.it',
          gps: [44.61468, 7.93944],
          nota: '2026 ticket price not published on the page I read (guides give between €9 and €12). Included in the Abbonamento Musei Piemonte (museum pass).',
          fonti: ['wimu', 'abbonamento-musei', 'osm'],
        },
        {
          nome: 'Grinzane Cavour Castle and Enoteca regionale piemontese Cavour',
          indirizzo: 'Via Castello 5, 12060 Grinzane Cavour (CN)',
          orari: 'Closed on Tuesdays; on the other days from 10:00, closing between 18:00 and 19:00 depending on the source. Winter break between January and mid-February',
          biglietto: 'Museo delle Langhe: €8, reduced €6 (Abbonamento Musei prices). Courtyard, wine shop and gardens are free',
          telefono: '+39 0173 262159 · info@castellogrinzane.com',
          web: 'castellogrinzane.com',
          gps: [44.65313, 7.99487],
          fonti: ['grinzane-am', 'grinzane-tci', 'osm'],
        },
        {
          nome: 'Barolo wineries',
          nota: 'The list of member producers is on the website of the Consorzio Barolo Barbaresco Alba Langhe e Dogliani. Email three days before: without an appointment you find the gate closed.',
          web: 'langhevini.it',
          fonti: ['cons-langhe'],
        },
      ],
      mangiare: [],
      dormire: 'Same agriturismo in the Langhe.',
      costiNoti: ['Grinzane Cavour Castle: €8', 'Tastings: usually €15-40 per person, often deducted if you buy'],
    },
    {
      numero: 3,
      titolo: 'Barbaresco and Roero',
      paginaSito: '/esperienze/italia/degustazione-cantina',
      racconto:
        'The morning in Barbaresco, the other face of Nebbiolo: same grape, different soils, a wine ready sooner than Barolo. Comparing them on the same trip is the most instructive thing you can do here. The afternoon in Roero, on the other bank of the Tanaro: sand instead of marl, Arneis for the whites, fewer people. Dinner in an osteria with plin (small pinched ravioli).',
      tratte: [
        { da: 'Alba', a: 'Barbaresco', km: 13, minuti: 19 },
        { da: 'Barbaresco', a: 'Canale (Roero)', km: 19, minuti: 24 },
        { da: 'Canale', a: 'Alba', km: 16, minuti: 19 },
      ],
      luoghi: [
        {
          nome: 'Barbaresco, village and tower',
          gps: [44.71927, 8.07686],
          nota: 'Opening hours of the Enoteca regionale del Barbaresco not checked.',
          fonti: ['osm'],
        },
        {
          nome: 'Canale, Roero',
          gps: [44.80213, 8.00996],
          nota: 'Roero producers on the website of the Roero protection consortium (not checked): ask the Alba tourist office too.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Last night in the Langhe.',
    },
    {
      numero: 4,
      titolo: 'Transfer to Valpolicella',
      paginaSito: '/esperienze/italia/degustazione-cantina',
      racconto:
        'We moved towards Verona and Valpolicella, about three and a half hours. In the afternoon we saw the fruttai: after the harvest the Amarone grapes are laid out to dry on racks for three or four months, lose up to forty per cent of their weight and only then are made into wine. You can smell it from the courtyard.',
      tratte: [{ da: 'Alba', a: 'San Pietro in Cariano (Valpolicella Classica)', km: 299, minuti: 198 }],
      luoghi: [
        {
          nome: 'Valpolicella Classica',
          indirizzo: 'Municipalities of San Pietro in Cariano, Negrar, Fumane, Marano, Sant\'Ambrogio',
          web: 'consorziovalpolicella.it',
          gps: [45.50709, 10.8944],
          nota: 'The fruttai are full between October and January. The wineries that show them are on the website of the Consorzio della Valpolicella.',
          fonti: ['cons-valpolicella', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'An estate that takes guests in the classic area, which is small and can be driven round in half an hour.',
      nota: 'The transfer is on toll motorways (A21 and A4): include that in the budget too.',
    },
    {
      numero: 5,
      titolo: 'Amarone, Soave and Verona',
      paginaSito: '/esperienze/italia/degustazione-cantina',
      racconto:
        'One winery in Valpolicella Classica and one in Soave: a white from Garganega on volcanic soils, something else entirely and very underrated. The afternoon in Verona. Dinner with Amarone risotto and bolliti (boiled meats).',
      tratte: [
        { da: 'Valpolicella Classica', a: 'Soave', km: 51, minuti: 47 },
        { da: 'Soave', a: 'Verona, Arena', km: 33, minuti: 33 },
        { da: 'Verona', a: 'Valpolicella Classica', km: 14, minuti: 22 },
      ],
      luoghi: [
        {
          nome: 'Soave, walled village',
          web: 'ilsoave.com',
          gps: [45.43591, 11.24253],
          nota: 'Producers on the website of the Consorzio del Soave.',
          fonti: ['cons-soave', 'osm'],
        },
        {
          nome: 'Verona, Arena and centre',
          gps: [45.43902, 10.99493],
          nota: 'The centre of Verona is a ZTL (limited traffic zone): leave the car in a car park outside and continue on foot.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Valpolicella, as the night before.',
    },
    {
      numero: 6,
      titolo: 'The Prosecco hills',
      paginaSito: '/esperienze/italia/degustazione-cantina',
      racconto:
        'A day on the hills of Conegliano and Valdobbiadene, a UNESCO World Heritage Site: slopes worked by hand, with Cartizze in the steepest sub-zone. Viticulture here is intensive and in places you can see it, so we chose a small producer to understand the difference from industrial Prosecco. In the evening the transfer towards Tuscany.',
      tratte: [
        { da: 'Verona', a: 'Valdobbiadene', km: 142, minuti: 124 },
        { da: 'Valdobbiadene', a: 'Conegliano', km: 30, minuti: 44, nelMioViaggio: 'along the Strada del Prosecco' },
        { da: 'Conegliano', a: 'Castellina in Chianti', km: 341, minuti: 233 },
      ],
      luoghi: [
        {
          nome: 'Consorzio Conegliano Valdobbiadene Prosecco Superiore DOCG',
          web: 'prosecco.it',
          gps: [45.91632, 12.02737],
          nota: 'List of producers and map of the Rive on the consortium\'s website.',
          fonti: ['cons-prosecco', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Chianti Classico, between Florence and Siena, or a night in the Treviso area and leave the next morning.',
      nota: 'With a winery and almost six hours on the road on the same day, whoever drives does not taste. If you can, it is better to sleep in the area and leave in the morning.',
    },
    {
      numero: 7,
      titolo: 'Chianti Classico',
      paginaSito: '/destinazioni/italia/rotte-dei-vini',
      racconto:
        'Two wineries booked in Chianti Classico. The Gallo Nero (black rooster) on the neck of the bottle is the consortium\'s mark and the quickest way to tell it apart from Chianti, which is another denomination. The afternoon among the walled villages, Castellina, Radda and Volpaia, and dinner with the bistecca, served by the kilo and rare.',
      tratte: [
        { da: 'Castellina in Chianti', a: 'Radda in Chianti', km: 12, minuti: 14 },
        { da: 'Radda in Chianti', a: 'Castellina in Chianti', km: 12, minuti: 14 },
      ],
      luoghi: [
        {
          nome: 'Consorzio Vino Chianti Classico',
          web: 'chianticlassico.com',
          gps: [43.46918, 11.28729],
          nota: 'The wineries that welcome visitors are on the consortium\'s website. The coordinates are for Castellina.',
          fonti: ['cons-chianti', 'osm'],
        },
        {
          nome: 'Radda in Chianti',
          gps: [43.48705, 11.3747],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Wine resort or agriturismo in Chianti: the most expensive area of the itinerary. Name not noted.',
    },
    {
      numero: 8,
      titolo: 'Montalcino and Sant\'Antimo',
      paginaSito: '/destinazioni/italia/rotte-dei-vini',
      racconto:
        'A day in Montalcino for Brunello: the same Sangiovese as Chianti, a hotter and drier climate, at least five years before release. The wineries here offer a welcome of international standard. In the afternoon the Romanesque Sant\'Antimo Abbey, among the olive trees.',
      tratte: [
        { da: 'Castellina in Chianti', a: 'Montalcino', km: 64, minuti: 87 },
        { da: 'Montalcino', a: 'Sant\'Antimo Abbey', km: 10, minuti: 12 },
        { da: 'Sant\'Antimo', a: 'Castellina in Chianti', km: 73, minuti: 98 },
      ],
      luoghi: [
        {
          nome: 'Consorzio del vino Brunello di Montalcino',
          indirizzo: 'Piazza Cavour, Montalcino (SI)',
          web: 'consorziobrunellodimontalcino.it',
          gps: [43.05756, 11.49028],
          nota: 'The website has a page for each member estate, with the contacts for booking.',
          fonti: ['cons-brunello', 'osm'],
        },
        {
          nome: 'Sant\'Antimo Abbey',
          indirizzo: 'Località Castelnuovo dell\'Abate, 53024 Montalcino (SI)',
          orari: 'Open every day; the published hours change with the season (in winter about 10:30-17:00)',
          biglietto: 'Church free to enter; tour routes and audio guide charged',
          telefono: '+39 0577 835693 · antimo@operalaboratori.com',
          web: 'antimo.it',
          gps: [42.99963, 11.5157],
          nota: 'Shoulders and knees covered. Check the day\'s opening hours on the website before you go.',
          fonti: ['antimo', 'antimo-italia', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Chianti, or a night in Montalcino.',
      nota: 'To spend less: Montepulciano, half an hour away, with Vino Nobile. The same Sangiovese, at far more reasonable prices.',
    },
    {
      numero: 9,
      titolo: 'Val d\'Orcia',
      paginaSito: '/destinazioni/italia/rotte-dei-vini',
      racconto:
        'The day without wineries, to rest the palate: the Val d\'Orcia, a UNESCO World Heritage Site, with the cypresses, San Quirico, Pienza and the Crete Senesi (the clay hills south of Siena). It is a man-made farming landscape: those hills have that shape because for centuries they were farmed in a certain way. In the late afternoon a last stop in Montepulciano.',
      tratte: [
        { da: 'Castellina in Chianti', a: 'San Quirico d\'Orcia', km: 67, minuti: 88 },
        { da: 'San Quirico d\'Orcia', a: 'Pienza', km: 10, minuti: 14 },
        { da: 'Pienza', a: 'Montepulciano', km: 14, minuti: 20 },
        { da: 'Montepulciano', a: 'Castellina in Chianti', km: 87, minuti: 88 },
      ],
      luoghi: [
        { nome: 'San Quirico d\'Orcia', gps: [43.0604, 11.60365], fonti: ['osm'] },
        { nome: 'Pienza', gps: [43.07655, 11.67891], fonti: ['osm'] },
        {
          nome: 'Montepulciano and the Consorzio del Vino Nobile',
          web: 'consorziovinonobile.it',
          gps: [43.09453, 11.78268],
          nota: 'To taste many producers in one place, ask the consortium where the collective tastings are held.',
          fonti: ['cons-nobile', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Last night in Chianti.',
    },
    {
      numero: 10,
      titolo: 'Home from Florence',
      paginaSito: '/destinazioni/italia/firenze',
      racconto: 'Last morning, last purchases at an estate and the journey home from Florence.',
      tratte: [{ da: 'Castellina in Chianti', a: 'Florence, Santa Maria Novella station', km: 44, minuti: 54 }],
      luoghi: [
        {
          nome: 'Florence',
          gps: [43.77757, 11.24742],
          nota: 'The centre of Florence is a ZTL: if you return the car in the city, choose a rental office outside the zone or at the airport.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Turin Airport', 'Alba', 'Barolo', 'Alba', 'Barbaresco', 'Canale', 'Alba', 'Valpolicella', 'Soave', 'Verona', 'Valdobbiadene', 'Conegliano', 'Castellina', 'Radda', 'Castellina', 'Montalcino', 'Sant\'Antimo', 'San Quirico', 'Pienza', 'Montepulciano', 'Castellina'],
    ritorno: ['Castellina', 'Florence'],
    legenda: 'Solid line: the tour from the Langhe to Tuscany. Dashed line: the return to Florence.',
    notaTempi: 'Times estimated without traffic (OSRM on OpenStreetMap). On hill roads and during the harvest, with tractors and farm vehicles, allow extra time.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Booking the wineries',
      righe: [
        { voce: 'The rule', valore: 'A winery is a farm, not a shop. Send an email three days before and the producer welcomes you; without an appointment you find the gate closed.' },
        { voce: 'How many', valore: 'Two or three a day at most. Best a historic one and a small one in the same area.' },
        { voce: 'Where to find them', valore: 'On the consorzi websites: langhevini.it, consorziovalpolicella.it, ilsoave.com, prosecco.it, chianticlassico.com, consorziobrunellodimontalcino.it, consorziovinonobile.it.', fonti: ['cons-langhe', 'cons-valpolicella', 'cons-soave', 'cons-prosecco', 'cons-chianti', 'cons-brunello', 'cons-nobile'] },
        { voce: 'Costs', valore: 'Usually €15-40 per person depending on the wines, often deducted if you buy. Barolo and Montalcino cost more.' },
        { voce: 'When', valore: 'September and October, during the harvest; a second window April-June. In August many wineries close.' },
      ],
    },
    {
      titolo: 'Who drives',
      righe: [
        { voce: 'The limit', valore: '0.5 g/l for those who have held a licence for more than three years; zero for newly qualified and professional drivers.', fonti: ['alcol'] },
        { voce: 'The penalties', valore: 'Above 0.5 g/l fines from €543 and penalty points; above 0.8 g/l it is a criminal offence. In the wine areas there are checks.', fonti: ['alcol'] },
        { voce: 'The solutions', valore: 'Taste and spit, as professionals do: every winery has the container on the table. Or pay for a driver or a local shuttle.' },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'ZTL', valore: 'Alba, Verona, Florence, Montepulciano and Pienza have limited traffic centres: park outside and follow the signs for the gates.' },
        { voce: 'Tolls', valore: 'The Langhe-Verona and Treviso-Tuscany transfers are almost all on toll motorways.' },
        { voce: 'Bottles', valore: 'Bring something to protect them: they pile up. Do not leave them in the sun in the car.' },
        { voce: 'Abbonamento Musei', valore: 'In Piedmont this museum pass covers WiMu and Grinzane Cavour Castle.', fonti: ['abbonamento-musei'] },
      ],
    },
    regoleItalia,
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies, single number', valore: '112. It routes calls to police, Carabinieri, fire brigade and ambulance; in Piedmont, Veneto and Tuscany the service is listed as active.', fonti: ['nue', 'nue-servizio'] },
      { voce: 'Ambulance · Police · Fire brigade', valore: '118 · 113 · 115', fonti: ['nue-servizio'] },
      { voce: 'If you cannot speak', valore: 'Where Are U app: sends your position to the control room and lets you write', fonti: ['nue'] },
      { voce: 'Guardia medica (out-of-hours doctor)', valore: '116117 in the regions where it is active; otherwise the number is on the local health authority\'s website', fonti: ['116117'] },
    ],
    ambasciata: ambasciataItalia,
    ospedali: [
      { nome: 'Ospedale Michele e Pietro Ferrero (ASL CN2)', cosa: 'Langhe and Roero, A&E (emergency department)', indirizzo: 'Via Tanaro 7, 12060 Verduno (CN)', gps: [44.67501, 7.93327], web: 'aslcn2.it', stato: 'ufficiale', avviso: 'Switchboard from a health directory (0173 316111): double-check it on the ASL website.', fonti: ['aslcn2', 'osm'] },
      { nome: 'Ospedale Borgo Trento (AOUI Verona)', cosa: 'Verona and Valpolicella, A&E', indirizzo: 'Piazzale Aristide Stefani 1, 37126 Verona', telefono: 'Switchboard 045 812 1111', gps: [45.45146, 10.98536], web: 'aovr.veneto.it', stato: 'ufficiale', fonti: ['aovr', 'osm'] },
      { nome: 'Ospedale di Conegliano (ULSS 2 Marca Trevigiana)', cosa: 'Prosecco hills', indirizzo: 'Via Toniolo, Conegliano (TV)', gps: [45.88191, 12.28935], web: 'aulss2.veneto.it', stato: 'ufficiale', avviso: 'Phone number not checked.', fonti: ['aulss2', 'osm'] },
      { nome: 'Policlinico Santa Maria alle Scotte (AOU Senese)', cosa: 'Sienese Chianti, Montalcino, Val d\'Orcia', indirizzo: 'Viale Mario Bracci 16, 53100 Siena', gps: [43.34357, 11.32967], stato: 'ufficiale', avviso: 'Switchboard not checked: directories give different numbers.', fonti: ['osm'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Consorzi: where to find the wineries',
      voci: [
        { nome: 'Consorzio Barolo Barbaresco Alba Langhe e Dogliani', cosa: 'Barolo, Barbaresco, Langhe', web: 'langhevini.it', stato: 'ufficiale', fonti: ['cons-langhe'] },
        { nome: 'Consorzio della Valpolicella', cosa: 'Amarone, Valpolicella, Ripasso', web: 'consorziovalpolicella.it', stato: 'ufficiale', fonti: ['cons-valpolicella'] },
        { nome: 'Consorzio del Soave', cosa: 'Soave and Recioto di Soave', web: 'ilsoave.com', stato: 'ufficiale', fonti: ['cons-soave'] },
        { nome: 'Consorzio Conegliano Valdobbiadene Prosecco Superiore', cosa: 'Prosecco Superiore DOCG and Cartizze', web: 'prosecco.it', stato: 'ufficiale', fonti: ['cons-prosecco'] },
        { nome: 'Consorzio Vino Chianti Classico', cosa: 'Gallo Nero', web: 'chianticlassico.com', stato: 'ufficiale', fonti: ['cons-chianti'] },
        { nome: 'Consorzio del vino Brunello di Montalcino', cosa: 'Brunello and Rosso di Montalcino', indirizzo: 'Piazza Cavour, Montalcino', web: 'consorziobrunellodimontalcino.it', stato: 'ufficiale', fonti: ['cons-brunello'] },
        { nome: 'Consorzio del Vino Nobile di Montepulciano', cosa: 'Vino Nobile', web: 'consorziovinonobile.it', stato: 'ufficiale', fonti: ['cons-nobile'] },
      ],
    },
    {
      gruppo: 'Museums, events and places',
      voci: [
        { nome: 'WiMu, Museo del vino a Barolo', cosa: 'Museum in Castello Falletti', telefono: '+39 0173 386697', web: 'wimubarolo.it', stato: 'ufficiale', fonti: ['wimu'] },
        { nome: 'Castello di Grinzane Cavour', cosa: 'Museo delle Langhe and regional wine shop (Enoteca regionale)', indirizzo: 'Via Castello 5, Grinzane Cavour', telefono: '+39 0173 262159', web: 'castellogrinzane.com', stato: 'ufficiale', fonti: ['grinzane-am'] },
        { nome: 'Ente Fiera di Alba', cosa: 'White Truffle Fair', indirizzo: 'Piazza Medford 3, Alba', telefono: '+39 0173 361051', web: 'fieradeltartufo.org', stato: 'ufficiale', fonti: ['fiera-tartufo'] },
        { nome: 'Abbazia di Sant\'Antimo', cosa: 'Visits and opening hours', telefono: '+39 0577 835693', web: 'antimo.it', stato: 'ufficiale', fonti: ['antimo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight or train to Turin and home from Florence' },
      { voce: 'Hire car, 10 days', nota: 'returned in a different city' },
      { voce: 'Fuel and tolls', nota: 'about 1,300 km' },
      { voce: 'Tastings (about 12 wineries)', costo: '€15-40 each', nota: 'per person, often deducted if you buy' },
      { voce: 'Grinzane Cavour Castle', costo: '€8' },
      { voce: 'WiMu in Barolo' },
      { voce: 'Driver or shuttle for the winery days' },
      { voce: 'Accommodation (9 nights)', nota: 'Chianti, and the Langhe during the truffle fair, the most expensive' },
      { voce: 'Dinners in osterie' },
      { voce: 'Bottles bought at the wineries' },
    ],
    nota: 'The figures are the ones I found on the official sources in November 2026, for one adult. The empty rows are for you to fill in: my notes have neither the dates nor the costs.',
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Identity document', 'Driving licence and credit card for the car hire', 'Health card (tessera sanitaria, for Italian citizens)', 'Winery confirmations with address and phone number', 'This guide, printed'],
    },
    {
      gruppo: 'For the wineries',
      voci: ['No strong perfume: it interferes with tasting', 'Closed shoes for walking among the rows and in the cool cellars', 'A jumper: cellars are cold even in September', 'Notebook for the wines you taste'],
    },
    {
      gruppo: 'For the bottles',
      voci: ['Bottle protectors or a hard-shell suitcase', 'A cool bag for the car'],
    },
    {
      gruppo: 'Health',
      voci: ['Personal medicines and prescriptions', 'Water always in the car', 'Something to eat between one winery and the next'],
    },
  ],
  lingua: {
    nome: 'Italian winery words',
    pronuncia: 'This is a glossary rather than a phrasebook: the Italian words you hear in the wineries and read on the labels and road signs on this trip, each with its meaning.',
  },
  frasario: [
    {
      gruppo: 'Labels',
      frasi: [
        { it: 'DOCG · DOC', loc: 'Controlled (and guaranteed) designation of origin: area and production rules are fixed' },
        { it: 'MGA · Rive · UGA', loc: 'The sub-zones: additional geographical mentions in Barolo, Rive in Prosecco, geographical units in Chianti Classico' },
        { it: 'Gallo Nero', loc: 'The black rooster, the Chianti Classico mark on the neck of the bottle' },
        { it: 'Riserva', loc: 'Ageing longer than the minimum for the denomination' },
        { it: 'Cartizze', loc: 'The steepest sub-zone of Valdobbiadene' },
      ],
    },
    {
      gruppo: 'At the winery',
      frasi: [
        { it: 'Fruttaio', loc: 'The room where the Amarone grapes dry on racks' },
        { it: 'Botte grande · barrique', loc: 'Large wooden cask holding many hectolitres · small 225-litre barrel' },
        { it: 'Sputacchiera', loc: 'The spittoon on the table for spitting out the wine: using it is normal' },
        { it: 'Degustazione scalabile', loc: 'The tasting fee is deducted from the bill if you buy' },
        { it: 'Ripasso', loc: 'Valpolicella refermented on the Amarone grape skins' },
      ],
    },
    {
      gruppo: 'On the road',
      frasi: [
        { it: 'ZTL · Varco attivo', loc: 'Limited traffic zone: when the sign reads «attivo» you may not drive in' },
        { it: 'Etilometro', loc: 'The breathalyser test carried out by the police' },
        { it: 'Neopatentato', loc: 'Driver with a licence held for less than three years: zero alcohol' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergencies, single number' },
    { it: '118', loc: 'Ambulance' },
    { it: '113', loc: 'Police' },
    { it: '115', loc: 'Fire brigade' },
    { it: '116117', loc: 'Guardia medica (out-of-hours doctor), where active' },
    { it: '045 812 1111', loc: 'Verona hospital, switchboard' },
    { it: '+39 0173 386697', loc: 'WiMu Barolo' },
    { it: '+39 0173 262159', loc: 'Grinzane Cavour Castle' },
    { it: '+39 0173 361051', loc: 'Ente Fiera di Alba' },
    { it: '+39 0577 835693', loc: 'Sant\'Antimo Abbey' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/rotte-dei-vini-itinerario' },
    { titolo: 'Italy, country page', path: '/destinazioni/italia' },
    { titolo: 'The wine routes', path: '/destinazioni/italia/rotte-dei-vini' },
    { titolo: 'Winery visit and tasting', path: '/esperienze/italia/degustazione-cantina' },
  ],
  consultate: 'Consulted on 2 Nov 2026. Prices and opening hours change: before paying, always check the official source.',
  nonVerificato: [
    '2026 ticket price of WiMu in Barolo',
    'Exact 2026 opening hours of Grinzane Cavour Castle and Sant\'Antimo Abbey: the sources do not agree',
    'Opening hours of the regional wine shops (enoteche regionali) of Barolo and Barbaresco',
    'Phone numbers of the consorzi: I have only included the websites',
    'Switchboards of the hospitals in Verduno, Conegliano and Siena',
    'Shuttles and drivers for the wine areas',
    'Names of wineries, accommodation and osterie: not in my notes, on purpose',
  ],
  fonti: [
    { id: 'nue', titolo: 'Italian Ministry of the Interior, 112 single European emergency number', url: 'https://www.112.gov.it/' },
    { id: 'nue-servizio', titolo: '112.gov.it, the service', url: 'https://www.112.gov.it/il-servizio' },
    { id: '116117', titolo: 'Italian Ministry of Health, European number 116117', url: 'https://www.salute.gov.it/' },
    { id: 'cie', titolo: 'Italian Ministry of the Interior, electronic identity card', url: 'https://www.cartaidentita.interno.gov.it/' },
    { id: 'alcol', titolo: 'Italian Highway Code, arts. 186 and 186-bis (summary by Sky TG24, 2026)', url: 'https://tg24.sky.it/cronaca/approfondimenti/tasso-alcolemico-limite-italia' },
    { id: 'wimu', titolo: 'WiMu, Wine Museum in Barolo', url: 'https://www.wimubarolo.it/' },
    { id: 'abbonamento-musei', titolo: 'Abbonamento Musei, WiMu and Grinzane Cavour Castle', url: 'https://abbonamentomusei.it/en/spazio_espositivo/wi-mu-museo-del-vino-a-barolo-e-wi-la-wine-labels-collection/' },
    { id: 'grinzane-am', titolo: 'Abbonamento Musei, Grinzane Cavour Castle', url: 'https://abbonamentomusei.it/en/?p=2085' },
    { id: 'grinzane-tci', titolo: 'Touring Club Italiano, Grinzane Cavour Castle', url: 'https://www.touringclub.it/destinazioni/grinzane-cavour/vedere/141286-castello-di-grinzane-cavour' },
    { id: 'fiera-tartufo', titolo: 'Fiera Internazionale del Tartufo Bianco d\'Alba', url: 'https://www.fieradeltartufo.org/' },
    { id: 'fiera-date', titolo: 'Visit Langhe Monferrato Roero, the 2026 Truffle Fair', url: 'https://www.visitlmr.it/en/events/top-events/the-international-alba-white-truffle-fair-alba' },
    { id: 'antimo', titolo: 'Abbazia di Sant\'Antimo, official website', url: 'https://www.antimo.it/' },
    { id: 'antimo-italia', titolo: 'Italia.it, Sant\'Antimo Abbey', url: 'https://www.italia.it/it/toscana/siena/abbazia-di-sant-antimo' },
    { id: 'cons-langhe', titolo: 'Consorzio Barolo Barbaresco Alba Langhe e Dogliani', url: 'https://www.langhevini.it/' },
    { id: 'cons-valpolicella', titolo: 'Consorzio della Valpolicella', url: 'https://www.consorziovalpolicella.it/' },
    { id: 'cons-soave', titolo: 'Consorzio del Soave', url: 'https://www.ilsoave.com/' },
    { id: 'cons-prosecco', titolo: 'Consorzio Conegliano Valdobbiadene Prosecco Superiore DOCG', url: 'https://www.prosecco.it/' },
    { id: 'cons-chianti', titolo: 'Consorzio Vino Chianti Classico', url: 'https://www.chianticlassico.com/' },
    { id: 'cons-brunello', titolo: 'Consorzio del vino Brunello di Montalcino', url: 'https://www.consorziobrunellodimontalcino.it/' },
    { id: 'cons-nobile', titolo: 'Consorzio del Vino Nobile di Montepulciano', url: 'https://www.consorziovinonobile.it/' },
    { id: 'aslcn2', titolo: 'ASL CN2 Alba e Bra', url: 'https://www.aslcn2.it/' },
    { id: 'aovr', titolo: 'AOUI Verona', url: 'https://www.aovr.veneto.it/' },
    { id: 'aulss2', titolo: 'ULSS 2 Marca Trevigiana', url: 'https://www.aulss2.veneto.it/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
    ...fontiItalia,
  ],
}
