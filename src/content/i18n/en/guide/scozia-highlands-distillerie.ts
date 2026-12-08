import type { Guida, SezioneTesto } from '@/content/guide/types'
import {
  ambasciataUK,
  fontiPaeseUK,
  frasarioInglese,
  linguaInglese,
  numeriEmergenzaUK,
  numeriInglese,
  primaDiPartireUK,
} from './londra-cotswolds'

/**
 * English translation of src/content/guide/scozia-highlands-distillerie.ts.
 *
 * PDF guide «Scotland by car: Edinburgh, the Highlands and the distilleries».
 * The story comes from src/content/viaggi/97-scozia-highlands-distillerie.md:
 * Rick did the whole loop in July, by car (Glasgow in passing, Oban and the
 * Hebrides, Glenfinnan for the Harry Potter train, Glencoe, Loch Ness, Skye, the
 * distilleries, the Cairngorms and the North Coast 500). Overnight stays, Islay and
 * the order of the North Coast 500 stops are suggestions from research: impersonal form.
 *
 * Country sections (entry, health, money, phrasebook) from the London and
 * Cotswolds guide, without the rows on London transport. Checked on 2 Dec 2026:
 * Consulate General of Italy in Edinburgh (new premises), alcohol limits (gov.uk),
 * Edinburgh visitor levy, Explorer Pass, Urquhart and castle opening hours,
 * airport tram, NHS hospitals.
 * Road distances: OSRM on OpenStreetMap. Coordinates: OpenStreetMap and
 * src/content/destinazioni/scozia.ts.
 */

/**
 * The «Transport» section (index 3) without the rows on London, Heathrow and
 * driving (rows 0, 1 and 4): Scotland has its own «Roads and car» section.
 * By position, so it does not depend on the wording of the translation.
 */
const primaDiPartireScozia: SezioneTesto[] = primaDiPartireUK.map((s, i) =>
  i === 3 ? { ...s, righe: s.righe.filter((_, j) => j !== 0 && j !== 1 && j !== 4) } : s,
)

export const guidaScoziaHighlandsDistillerie: Guida = {
  slug: 'scozia-highlands-distillerie',
  tripSlug: 'scozia-highlands-distillerie',
  paese: 'Scotland',
  titolo: 'Scotland by car',
  sottotitolo: 'Twelve days from Edinburgh to the Highlands: Glencoe, Oban, Glenfinnan, Skye, Loch Ness, the Speyside distilleries and the Cairngorms. Single-track roads, ferries, whisky tours and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "Scotland is done by car. I went in July and drove all the way round: Glasgow only in passing, the Hebrides from Oban, the Glenfinnan Viaduct for the Harry Potter train, Skye, Inverness and Loch Ness, the distilleries and the Cairngorms. For me Glencoe is beautiful, Loch Ness a bit meh. In Oban, at Ee-Usk, I had wonderful fish.",
    "Driving on the left is fine for me, but it takes practice: in the Highlands many roads are single-track, with passing places to let oncoming traffic through. And zero tolerance at the wheel: whoever drives doesn't drink, not even the distillery tasting. Here you will find the legs with kilometres and times, opening hours and prices of castles and distilleries, the ferries, the rules of the road and the numbers to keep in your pocket, from the Consulate in Edinburgh to the hospitals.",
    "I rechecked the information in December 2026. The weather is unpredictable in every season: leave some slack in the days for the most famous views. I also recommend autumn, with the autumn colours.",
  ],
  cosaInPiu: [
    'A page for each day with driving legs, kilometres, times and GPS coordinates',
    'Single-track roads, passing places, the Scottish 50 mg alcohol limit and the driver\'s dram',
    'Distilleries with 2026 prices and opening hours: Oban, Talisker, Speyside, Dalwhinnie, Glen Ord',
    'Historic Scotland Explorer Pass: the sums for this loop',
    'Consulate General of Italy in Edinburgh at its new address, hospitals from Edinburgh to Skye',
    'Islay and North Coast 500 variants, budget with the ECB exchange rate of 2 Dec 2026, whisky phrasebook',
  ],
  tappe: [
    { nome: 'Edinburgh', gps: [55.9533, -3.1883], giorno: 'Days 1-2 · Days 11-12', etichetta: 'destra' },
    { nome: 'Glasgow', gps: [55.863, -4.2346], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Luss', gps: [56.1015, -4.6423], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Oban', gps: [56.4147, -5.4728], giorno: 'Days 3-4', etichetta: 'sinistra' },
    { nome: 'Glencoe', gps: [56.6712, -5.0819], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Fort William', gps: [56.8198, -5.1052], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Glenfinnan', gps: [56.8763, -5.4319], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Mallaig', gps: [57.0047, -5.8287], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Portree', gps: [57.412, -6.192], giorno: 'Days 6-8', etichetta: 'sopra' },
    { nome: 'Carbost (Talisker)', gps: [57.3028, -6.3561], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Eilean Donan', gps: [57.274, -5.5161], giorno: 'Day 9', etichetta: 'sotto' },
    { nome: 'Urquhart', gps: [57.324, -4.442], giorno: 'Day 9', etichetta: 'sotto' },
    { nome: 'Inverness', gps: [57.4778, -4.2247], giorno: 'Day 9', etichetta: 'sopra' },
    { nome: 'Dufftown', gps: [57.4551, -3.1287], giorno: 'Day 10', etichetta: 'destra' },
    { nome: 'Loch Morlich', gps: [57.1633, -3.7142], giorno: 'Day 11', etichetta: 'destra' },
    { nome: 'Dalwhinnie', gps: [56.9402, -4.239], giorno: 'Day 11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Edinburgh: the Old Town, the castle and Arthur\'s Seat',
      paginaSito: '/destinazioni/scozia/edimburgo',
      racconto:
        "From the airport you reach the centre by tram or on the Airlink 100; you only pick up the car on Day 3. The first afternoon is for the Royal Mile, from the castle down towards Holyrood, with St Giles' Cathedral and the closes, the alleys that open onto courtyards and glimpses of the lower town. In the evening you climb Calton Hill for the sunset: in July the sun goes down around ten. On the second day, the castle at opening time, with a timed ticket, and straight to the Crown Jewels before the queue. In the afternoon the Georgian New Town, Princes Street Gardens, Dean Village on the Water of Leith and, for those with the legs, Arthur's Seat, the hill of an ancient volcano in Holyrood Park.",
      tratte: [
        { da: 'Edinburgh Airport', a: 'Princes Street', km: 14, minuti: 35, mezzo: 'tram', nelMioViaggio: '30-35 minutes, every 7-10 minutes during the day' },
        { da: 'Holyrood', a: 'top of Arthur\'s Seat and back', km: 4, minuti: 105, mezzo: 'on foot' },
      ],
      luoghi: [
        { nome: 'Edinburgh Castle', indirizzo: 'Castlehill, Edinburgh EH1 2NG', orari: 'Every day from 9:30; closes at 18 from April to September and at 17 from October to March, last entry one hour before', biglietto: '£23.50 online, £26 at the ticket office; with date and time', pass: 'incluso', web: 'edinburghcastle.scot', gps: [55.9486, -3.1999], nota: 'From Monday to Saturday, at one o\'clock, the One O\'Clock Gun is fired. Allow at least two hours.', fonti: ['castle', 'osm'] },
        { nome: 'St Giles\' Cathedral', indirizzo: 'High Street, Edinburgh EH1 1RE', biglietto: 'Free entry, suggested donation', gps: [55.9495, -3.1909], nota: 'The stained glass and the Thistle Chapel.', fonti: ['osm'] },
        { nome: 'Calton Hill', gps: [55.9553, -3.1826], biglietto: 'Free', nota: 'View of the castle, the Scott Monument and the Firth of Forth.', fonti: ['osm'] },
        { nome: 'Arthur\'s Seat', gps: [55.9441, -3.1618], biglietto: 'Free', nota: 'Summit at 251 metres, always windy. In the rain the rocks on the last stretch are slippery.', fonti: ['osm'] },
        { nome: 'Dean Village', gps: [55.952, -3.217], biglietto: 'Free', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Two nights in Edinburgh, Old Town or New Town. Since 24 Jul 2026 there is a visitor levy of 5% on the room price, for the first 5 nights. In August, with the festivals, you book months ahead.",
      nota: "Tram tickets are bought from the machine at the stop or paid by contactless before boarding: there are inspections. The climbs and stairways between the New Town and the Old Town are steep.",
      costiNoti: ['Castle £23.50 online', 'Tram from the airport £7.90', 'Visitor levy 5% for 5 nights at most'],
    },
    {
      numero: 3,
      titolo: 'Glasgow, Loch Lomond and the road to Oban',
      paginaSito: '/destinazioni/scozia/loch-lomond-glencoe',
      racconto:
        "You pick up the car outside the centre and head west. In Glasgow a morning is enough for the medieval cathedral, one of the few Scottish churches that survived the Reformation intact, with St Mungo's crypt, and the Victorian Necropolis next to it. I only passed through Glasgow. Then up along Loch Lomond, with a stop at Luss, the village of stone cottages with its pier. At Crianlarich you leave the A82 for the A85, and along Loch Awe you see the ruins of Kilchurn on the tip of the loch. You reach Oban in the late afternoon.",
      tratte: [
        { da: 'Edinburgh Airport', a: 'Glasgow, cathedral', km: 63, minuti: 49, nelMioViaggio: 'about an hour and a quarter from central Edinburgh' },
        { da: 'Glasgow', a: 'Luss', km: 54, minuti: 46, nelMioViaggio: 'about 45 minutes' },
        { da: 'Luss', a: 'Oban', km: 105, minuti: 92, nelMioViaggio: 'about an hour and three quarters without stops' },
      ],
      luoghi: [
        { nome: 'Glasgow Cathedral', indirizzo: 'Castle Street, Glasgow G4 0QZ', orari: 'From 1 April to 30 September Monday-Saturday 9:30-17, Sunday 13-17; from October to March Monday-Saturday 10-16, Sunday 13-16', biglietto: 'Free, donations welcome', gps: [55.863, -4.2346], nota: 'A working church: it may close for services.', fonti: ['osm'] },
        { nome: 'Glasgow Necropolis', gps: [55.8622, -4.2334], biglietto: 'Free', fonti: ['osm'] },
        { nome: 'Luss', gps: [56.1015, -4.6423], biglietto: 'Free; paid parking', fonti: ['osm'] },
        { nome: 'Kilchurn Castle', gps: [56.4036, -5.0286], biglietto: 'Free', nota: 'Visible from the A85; about ten minutes on foot from the car park on the A85.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in Oban, in the centre or on the hills above the harbour.',
      nota: "It is the first day of driving on the left: not much road and frequent stops. At roundabouts you go clockwise and give way to traffic coming from the right.",
    },
    {
      numero: 4,
      titolo: 'Oban: the distillery, McCaig\'s Tower and dinner at Ee-Usk',
      paginaSito: '/destinazioni/scozia/oban',
      racconto:
        "Oban is the harbour town where the ferries to the islands leave from. From here I went to the Hebrides. In the centre is Oban Distillery, small, squeezed between the seafront and the hill, with one of the most compact tours of the trip. Above the harbour is McCaig's Tower, the stone colosseum with the view over the bay, ten minutes' walk from the centre. If you want an island, take the ferry to Mull and spend the day in Tobermory, with its coloured houses on the harbour. In the evening, dinner at Ee-Usk, on the North Pier: for me wonderful fish.",
      tratte: [
        { da: 'Oban', a: 'Craignure (Mull)', km: 15, minuti: 48, mezzo: 'CalMac ferry', nelMioViaggio: '45-50 minutes' },
        { da: 'Craignure', a: 'Tobermory', km: 33, minuti: 60, nelMioViaggio: 'about an hour, single-track road' },
      ],
      luoghi: [
        { nome: 'Oban Distillery', indirizzo: 'Stafford Street, Oban PA34 5NH', orari: 'Every day: April 10-18, May-September 10-19, October 10-18, November-March 10-17', biglietto: 'Classic tour £24 (site factsheet, 2026), with three tastings', web: 'malts.com', gps: [56.4147, -5.4728], nota: 'The distillery is not producing at the moment, but the tour areas remain open. Groups of 16 people at most; refund up to 48 hours before.', fonti: ['malts-oban', 'osm'] },
        { nome: 'McCaig\'s Tower', gps: [56.4156, -5.4691], biglietto: 'Free', nota: 'Short, steep climb; at sunset the best light over the islands.', fonti: ['osm'] },
        { nome: 'Dunstaffnage Castle', indirizzo: 'Dunbeg, Oban PA37 1PZ', orari: 'From October to March closed on Thursday and Friday; closed from 24 December to 4 January', biglietto: '£7.50 online, £8.50 at the ticket office', pass: 'incluso', gps: [56.4547, -5.4375], nota: '5 km from the centre, for those with half a day free.', fonti: ['hes-explorer', 'osm'] },
      ],
      mangiare: [
        { nome: 'Ee-Usk', cosa: 'Fish and seafood on the North Pier, with the ferries in front. Lunch from 12, dinner from 17:30', indirizzo: 'North Pier, Oban', telefono: '+44 1631 565666', web: 'eeusk.com', gps: [56.41455, -5.47477], stato: 'usato', avviso: 'Booking needed, in summer even a few days ahead.', fonti: ['eeusk'] },
      ],
      dormire: 'Second night in Oban.',
      nota: "With a car the CalMac ferry has to be booked; on foot there is almost always room. Timetables on calmac.co.uk.",
      costiNoti: ['Oban Distillery £24'],
    },
    {
      numero: 5,
      titolo: 'Glencoe and Fort William',
      paginaSito: '/destinazioni/scozia/loch-lomond-glencoe',
      racconto:
        "You head back north, over the Connel bridge and along Loch Linnhe, and enter Glencoe: the narrow glen between the walls of the Three Sisters and, at the southern entrance, the pyramid of Buachaille Etive Mòr. For me Glencoe is beautiful. Photos are taken from the car parks along the A82, never from the roadside. In good weather there is the Glencoe Lochan loop, less than an hour; those with hiking boots climb to the Lost Valley, about three hours there and back. In the evening you reach Fort William, at the foot of Ben Nevis.",
      tratte: [
        { da: 'Oban', a: 'Glencoe', km: 57, minuti: 53, nelMioViaggio: 'about an hour' },
        { da: 'Glencoe', a: 'Fort William', km: 28, minuti: 29, nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Glencoe Visitor Centre (National Trust for Scotland)', indirizzo: 'Glencoe, Ballachulish PH49 4HX', gps: [56.6712, -5.0819], nota: 'Maps and the day\'s weather for the walks.', web: 'nts.org.uk', fonti: ['osm'] },
        { nome: 'Buachaille Etive Mòr', gps: [56.6473, -4.8978], biglietto: 'Free', nota: 'The most striking view comes from the south, from Rannoch Moor.', fonti: ['osm'] },
        { nome: 'Glencoe Lochan', gps: [56.6907, -5.0958], biglietto: 'Free', nota: 'Easy loop among the pines, less than an hour.', fonti: ['osm'] },
        { nome: 'Lost Valley (Coire Gabhail)', gps: [56.6544, -4.994], biglietto: 'Free', nota: 'Rocky path with a river crossing: avoid in heavy rain.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Fort William, to be booked well ahead in summer.',
      nota: "The car parks along the A82 are small and full by midday: early morning is better. Climbing Ben Nevis takes a full day and does not fit into this loop.",
    },
    {
      numero: 6,
      titolo: 'Glenfinnan and the road to Skye',
      paginaSito: '/destinazioni/scozia/fort-william-glenfinnan',
      racconto:
        "West of Fort William is Glenfinnan, with the arched viaduct from the Harry Potter films and the monument on Loch Shiel. I came here precisely for the train. In summer the Jacobite runs through, the Fort William-Mallaig steam train: from the paths above the visitor centre you can watch it cross, and the viewpoint is about ten minutes' climb away. The car park fills up long before the train passes. From Mallaig the CalMac ferry goes to Armadale, on Skye; or you turn back and reach the island by the bridge, via Eilean Donan.",
      tratte: [
        { da: 'Fort William', a: 'Glenfinnan', km: 27, minuti: 27, nelMioViaggio: 'about half an hour' },
        { da: 'Glenfinnan', a: 'Mallaig', km: 41, minuti: 35, nelMioViaggio: 'about 45 minutes' },
        { da: 'Mallaig', a: 'Armadale (Skye)', km: 9, minuti: 30, mezzo: 'CalMac ferry' },
        { da: 'Armadale', a: 'Portree', km: 68, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Glenfinnan Viaduct and Monument', indirizzo: 'Glenfinnan Visitor Centre, Glenfinnan PH37 4LT', biglietto: 'Free; paid parking', gps: [56.8763, -5.4319], nota: 'Arrive at least an hour before the train. The expected crossing times are posted every day at the visitor centre.', fonti: ['osm'] },
        { nome: 'The Jacobite', web: 'westcoastrailways.co.uk', nota: '2026 season over: 2027 dates and prices not yet published, sales usually open at the start of the year. In 2026 a standard-class return cost about £76 (unofficial source). Few seats: book as soon as sales open.', fonti: ['jacobite'] },
        { nome: 'Eilean Donan Castle', indirizzo: 'Dornie, Kyle of Lochalsh IV40 8DX', orari: 'Summer 9-18, spring and autumn 10-18 or 9:30-18; closed all of January', biglietto: '£13 adults (site factsheet, 2026)', web: 'eileandonancastle.com', gps: [57.274, -5.5161], nota: 'For those who arrive by the bridge; otherwise on Day 9.', fonti: ['eilean', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Three nights on Skye, in Portree or nearby. In summer the island fills up: book early.',
      nota: "Alternative route without the ferry: Glenfinnan-Eilean Donan 127 km and about 1 hour 50, then Eilean Donan-Portree 70 km and about an hour.",
    },
    {
      numero: 7,
      titolo: 'Skye: the Old Man of Storr and the Quiraing',
      paginaSito: '/destinazioni/scozia/isola-di-skye',
      racconto:
        "You set off at dawn for the Old Man of Storr, the pinnacle above the road north of Portree: about two hours up and down, with the morning light coming in from the sea. Then the loop of the Trotternish peninsula: Kilt Rock and Mealt Falls dropping straight into the sea, a stone's throw from the car park, and the Quiraing, the great landslip with its pinnacles and green walls. The road over the ridge is single-track; from the car park at the top of the pass even just the first stretch of the path is enough for the view. In fog, swap the order with the next day.",
      tratte: [
        { da: 'Portree', a: 'Old Man of Storr, car park', km: 10.5, minuti: 11, nelMioViaggio: 'a quarter of an hour' },
        { da: 'Old Man of Storr', a: 'Quiraing, car park', km: 21, minuti: 18 },
        { da: 'Quiraing', a: 'Portree via Uig', km: 31, minuti: 27 },
      ],
      luoghi: [
        { nome: 'Old Man of Storr', gps: [57.5067, -6.1837], biglietto: 'Free path; parking about £5-6 for a few hours, free in the evening and at night', nota: 'Strong wind at the top even in summer.', fonti: ['osm'] },
        { nome: 'Kilt Rock and Mealt Falls', gps: [57.6064, -6.1786], biglietto: 'Free', fonti: ['osm'] },
        { nome: 'Quiraing', gps: [57.6408, -6.2739], biglietto: 'Free path', nota: 'Full loop a good couple of hours. Stop only in car parks, never in passing places.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in Portree.',
    },
    {
      numero: 8,
      titolo: 'Skye: the Fairy Pools and Talisker',
      paginaSito: '/destinazioni/scozia/isola-di-skye',
      racconto:
        "Early in the morning to the Fairy Pools, the clear pools at the foot of the Cuillin, with the last stretch on a narrow road in Glen Brittle. From the car park a gently rising path follows the burn; the crossings are on stepping stones and in the rain you get your feet wet. In the afternoon to Carbost, on Loch Harport, for Talisker Distillery. If there is still light, go to Neist Point lighthouse for the sunset, or to Dunvegan Castle, the seat of the MacLeods.",
      tratte: [
        { da: 'Portree', a: 'Fairy Pools, car park', km: 33, minuti: 29, nelMioViaggio: 'about 45 minutes' },
        { da: 'Fairy Pools', a: 'Carbost (Talisker)', km: 9, minuti: 8, nelMioViaggio: 'about 20 minutes' },
        { da: 'Carbost', a: 'Portree', km: 28, minuti: 26 },
      ],
      luoghi: [
        { nome: 'Fairy Pools', gps: [57.25, -6.2565], biglietto: 'Free path; paid parking, run by a body that uses it for the paths', nota: 'The later you arrive, the longer the queue on the single-track road.', fonti: ['osm'] },
        { nome: 'Talisker Distillery', indirizzo: 'Carbost, Isle of Skye IV47 8SR', orari: 'March-October 10-17, November-February 10-16:30', biglietto: 'Tour with tasting from £22 (site factsheet, 2026)', web: 'malts.com', gps: [57.3028, -6.3561], nota: 'Drivers ask for the tasting to take away.', fonti: ['malts-talisker', 'osm'] },
        { nome: 'Neist Point', gps: [57.421, -6.787], biglietto: 'Free', nota: 'About an hour from Carbost; the lighthouse path is steep on the way back.', fonti: ['osm'] },
        { nome: 'Dunvegan Castle', orari: 'From 26 March to 15 October 10-17:30; closed in winter', biglietto: 'Castle and gardens £18 (site factsheet, 2026)', web: 'dunvegancastle.com', gps: [57.448, -6.59], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Third night in Portree.',
      costiNoti: ['Talisker £22'],
    },
    {
      numero: 9,
      titolo: 'From Skye to Inverness along Loch Ness',
      paginaSito: '/destinazioni/scozia/inverness-loch-ness',
      racconto:
        "A day on the road. You leave the island by the bridge and stop at Eilean Donan, better in the morning, before the coaches. The A87 crosses the mountains of Glen Shiel to Invergarry, then the A82 runs along the whole north shore of Loch Ness, through Fort Augustus with the locks of the Caledonian Canal. On the shore is Urquhart Castle, in ruins on a headland. In the evening you reach Inverness, with the River Ness and its small centre. The loch, for me, is a bit meh: worth the stop along the way, not the trip on its own.",
      tratte: [
        { da: 'Portree', a: 'Eilean Donan', km: 70, minuti: 63 },
        { da: 'Eilean Donan', a: 'Urquhart', km: 86, minuti: 69 },
        { da: 'Urquhart', a: 'Inverness', km: 27, minuti: 28 },
      ],
      luoghi: [
        { nome: 'Urquhart Castle', indirizzo: 'Drumnadrochit, Inverness IV63 6XJ', orari: '1 April-31 August 9:30-20:15; September 9:30-18; October 9:30-17; November-March 9:30-16:30. Last entry one hour before; closed on 25 and 26 December', biglietto: '£14 online, £16 at the ticket office (site factsheet, 2026); parking is also booked online', pass: 'incluso', web: 'historicenvironment.scot', gps: [57.324, -4.442], nota: 'In summer tickets sell out: buy them a few days ahead. Audio guide on your own phone, included.', fonti: ['urquhart', 'osm'] },
        { nome: 'Fort Augustus and the Caledonian Canal locks', gps: [57.145, -4.6837], biglietto: 'Free', fonti: ['osm'] },
        { nome: 'Inverness, Ness Islands', gps: [57.4632, -4.2307], biglietto: 'Free', nota: 'A walk across the river islets, a quarter of an hour from the centre.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Inverness.',
      nota: 'If you are doing the North Coast 500, you start from here, or straight from Skye towards Applecross: see the Variants.',
      costiNoti: ['Urquhart £14 online'],
    },
    {
      numero: 10,
      titolo: 'Speyside: the distillery tour',
      paginaSito: '/destinazioni/scozia/speyside',
      racconto:
        "Speyside, the valley of the River Spey, is the area with the most distilleries in Scotland. I did the distilleries, and it is a part of the trip not to skip. Two tours a day are enough: one in the morning and one in the afternoon, with a break in between. The famous names are Glenfiddich in Dufftown, The Macallan near Craigellachie and The Glenlivet; in Knockando there is Cardhu. Between one tour and the next you walk the Speyside Way, the path along the river, to Thomas Telford's iron bridge at Craigellachie. Whoever drives doesn't drink: the driver's dram is tasted in the evening, at the hotel.",
      tratte: [
        { da: 'Inverness', a: 'Dufftown', km: 89, minuti: 85, nelMioViaggio: 'about an hour and a quarter' },
        { da: 'Dufftown', a: 'Craigellachie and Aberlour', km: 7, minuti: 10 },
      ],
      luoghi: [
        { nome: 'Glenfiddich', indirizzo: 'Dufftown, Keith AB55 4DH', orari: 'Visitor centre every day 9:30-16:30', biglietto: 'Glenfiddich Tour £30 (site factsheet, 2026)', web: 'glenfiddich.com', gps: [57.4551, -3.1287], fonti: ['osm'] },
        { nome: 'The Macallan', indirizzo: 'Easter Elchies, Craigellachie AB38 9RX', orari: 'Booked visits only, calendar on the website', biglietto: 'Time for Excellence £80 (site factsheet, 2026)', web: 'themacallan.com', gps: [57.4868, -3.2092], fonti: ['osm'] },
        { nome: 'Cardhu', indirizzo: 'Knockando, Aberlour AB38 7RY', orari: 'May-September 10-18; January and February Thursday-Monday', biglietto: 'A Nip Round £18 (1 hour), Flavour Journey £23 (1 hour 30), site factsheet 2026', web: 'malts.com', gps: [57.4706, -3.3489], nota: 'Not reachable by public transport.', fonti: ['osm'] },
        { nome: 'The Glenlivet', web: 'theglenlivet.com', gps: [57.3438, -3.3394], nota: 'Prices and opening hours on the official website.', fonti: ['osm'] },
        { nome: 'Craigellachie Bridge', gps: [57.4913, -3.1939], biglietto: 'Free', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Speyside, in Aberlour or Dufftown.',
      nota: "Tours are booked online, in summer weeks ahead. Children under 8 are usually not admitted. If you want to taste at every stop, take an organised tour or a taxi.",
      costiNoti: ['Cardhu from £18', 'Glenfiddich £30'],
    },
    {
      numero: 11,
      titolo: 'The Cairngorms, Dalwhinnie and back to Edinburgh',
      paginaSito: '/destinazioni/scozia/cairngorms',
      racconto:
        "You cross the Cairngorms National Park, the largest in the United Kingdom, with a stop at Loch Morlich, about ten kilometres from Aviemore: a sandy beach among the pines, rare in the Highlands, and the short trails of Glenmore Forest. Heading south on the A9 there is Dalwhinnie, one of the highest distilleries in Scotland, at 355 metres. Then on towards Perth and Edinburgh, where you return the car; if you have time, stop at Pitlochry, a Victorian town halfway.",
      tratte: [
        { da: 'Dufftown', a: 'Loch Morlich', km: 70, minuti: 65, nelMioViaggio: 'about an hour to Aviemore' },
        { da: 'Loch Morlich', a: 'Dalwhinnie', km: 48, minuti: 41, nelMioViaggio: 'about 40 minutes from Aviemore' },
        { da: 'Dalwhinnie', a: 'Edinburgh Airport', km: 154, minuti: 119, nelMioViaggio: 'about two and a quarter hours' },
      ],
      luoghi: [
        { nome: 'Loch Morlich', gps: [57.1633, -3.7142], biglietto: 'Free; paid parking', fonti: ['osm'] },
        { nome: 'Dalwhinnie Distillery', indirizzo: 'Dalwhinnie PH19 1AB', orari: 'Every day 10-16', biglietto: '45-minute classic tour £21; guided tasting £14 (site factsheet, 2026)', web: 'malts.com', gps: [56.9402, -4.239], nota: 'Founded in 1897.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Edinburgh, with the 5% visitor levy. Returning the car at the airport avoids the city-centre traffic.',
      nota: "The A9 alternates dual-carriageway stretches with single-lane stretches in each direction: overtake only where it is allowed, and there are average speed cameras.",
      costiNoti: ['Dalwhinnie £21'],
    },
    {
      numero: 12,
      titolo: 'Leaving from Edinburgh',
      paginaSito: '/destinazioni/scozia/edimburgo',
      racconto:
        "The last morning is for an unhurried walk on the Royal Mile or the National Museum of Scotland, on Chambers Street, with free entry and the roof terrace with the view of the castle. Then the tram or the Airlink 100 to the airport, with some slack for traffic. Whisky bought at the distilleries goes in the hold luggage, wrapped in clothes.",
      tratte: [
        { da: 'Princes Street', a: 'Edinburgh Airport', km: 14, minuti: 35, mezzo: 'tram or Airlink 100' },
      ],
      luoghi: [
        { nome: 'National Museum of Scotland', indirizzo: 'Chambers Street, Edinburgh EH1 1JF', orari: 'Every day 10-17', biglietto: 'Free', web: 'nms.ac.uk', gps: [55.9469, -3.1897], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Home.',
      nota: 'In hand luggage liquids are limited: if you have a connection, also check that airport\'s rules.',
    },
  ],
  mappa: {
    percorso: ['Edinburgh', 'Glasgow', 'Luss', 'Oban', 'Glencoe', 'Fort William', 'Glenfinnan', 'Mallaig', 'Portree', 'Carbost', 'Eilean Donan', 'Urquhart', 'Inverness', 'Dufftown', 'Loch Morlich', 'Dalwhinnie'],
    ritorno: ['Dalwhinnie', 'Edinburgh'],
    legenda: 'Solid line: the loop by car from Edinburgh, with the Mallaig-Armadale ferry to Skye. Dashed line: back on the A9 to Edinburgh.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): single-track roads, coaches, sheep and photo stops make them much longer. Alongside, where available, the time noted on the trip. Ferries: timetables on calmac.co.uk.',
    notaTempiFonti: ['osrm', 'calmac'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Explorer Pass',
    titolo: 'Explorer Pass: is it worth it?',
    occhiello: 'Historic Scotland castles',
    regola:
      "The Historic Environment Scotland Explorer Pass is valid for 14 consecutive days and covers the organisation's sites: Edinburgh Castle, Urquhart, Stirling, Fort George, Dunstaffnage and many others. In the summer season (1 April-31 October) it costs £48 for an adult; in winter £38. It does not cover National Trust for Scotland sites, Holyroodhouse, Eilean Donan or the distilleries. Even with the pass, the visit to Edinburgh Castle must be booked online.",
    scenari: [
      { situazione: 'You do the loop as it is, with Edinburgh Castle and Urquhart', scelta: 'No pass: the two online tickets cost £37.50' },
      { situazione: 'You add Dunstaffnage at Oban', scelta: 'Still no pass: it comes to £45' },
      { situazione: 'You add Stirling on the way to Glasgow, or Fort George near Inverness', scelta: 'Pass: you go over the price and stop thinking about tickets' },
      { situazione: 'You travel from November to March', scelta: 'The winter pass at £38 already pays off with three sites' },
    ],
    calcoloTitolo: 'The sums on this itinerary (pounds, adult, summer)',
    calcolo: [
      { voce: 'Edinburgh Castle, online', senzaPass: 23.5, conPass: 0 },
      { voce: 'Urquhart Castle, online', senzaPass: 14, conPass: 0 },
      { voce: 'Explorer Pass 14 days', senzaPass: 0, conPass: 48 },
    ],
    esito: 'On the basic loop the pass costs £10.50 more than single tickets. It only pays off if you add at least one more Historic Scotland castle.',
    fonti: ['hes-explorer', 'castle', 'urquhart'],
  },
  primaDiPartire: [
    ...primaDiPartireScozia,
    {
      titolo: 'Roads and car',
      righe: [
        { voce: 'Driving licence', valore: 'For Italian citizens, the Italian driving licence is valid without an international permit. You rent in Edinburgh, preferably at the airport or outside the centre. A car that is not too big, for the single-track roads; if you are not used to a manual gearbox operated with the left hand, book an automatic.', fonti: ['patente'] },
        { voce: 'Alcohol', valore: 'In Scotland the limit is 50 mg per 100 ml of blood (22 micrograms per 100 ml of breath), against 80 mg in England. My advice is zero tolerance: whoever drives doesn\'t drink, not even the tasting.', fonti: ['alcol'] },
        { voce: 'Single-track roads', valore: 'You pull into the passing place on your left, or wait opposite the one on your right, and say thanks with a wave. You never park in passing places, not even for a photo. Sheep and deer cross without warning.', fonti: ['visitscotland-guida'] },
        { voce: 'Driving on the left', valore: 'At roundabouts you go clockwise and give way to traffic coming from the right. My memory: driving on the left is fine for me, but it takes practice. And in the countryside the roads are sometimes narrow.' },
        { voce: 'Fuel', valore: 'In the Highlands and on the North Coast 500 petrol stations are far apart: fill up whenever you can.' },
        { voce: 'Signal', valore: 'Many stretches with no coverage: download offline maps beforehand.' },
        { voce: 'CalMac ferries', valore: 'Oban-Craignure, Mallaig-Armadale, Kennacraig-Islay. With a car you book; on foot there is almost always room.', fonti: ['calmac'] },
      ],
    },
    {
      titolo: 'Scotland: things to know',
      righe: [
        { voce: 'From Edinburgh Airport', valore: 'Tram to Princes Street and St Andrew Square in 30-35 minutes, every 7-10 minutes during the day, £7.90 single: ticket from the machine or contactless before boarding. Airlink 100 to Waverley in about half an hour, a little cheaper. Taxi from the official rank, about £25-30.', fonti: ['tram'] },
        { voce: 'Visitor levy', valore: 'In Edinburgh since 24 Jul 2026: 5% of the room price, for the first 5 consecutive nights. Not charged on meals, parking and extras.', fonti: ['levy'] },
        { voce: 'Banknotes', valore: 'Scottish banks print their own pound notes: they are worth the same as the others throughout the United Kingdom, but in Italy hardly anyone will exchange them. Better to spend them before leaving.' },
        { voce: 'Distilleries', valore: 'Tours booked online, in summer weeks ahead; groups of 16 people at most; usually no children under 8. Many give drivers the driver\'s dram, the tasting in a sealed mini bottle: ask for it when booking.', fonti: ['malts-oban'] },
        { voce: 'Midges', valore: 'In summer, when there is no wind, in the Highlands and on the islands the biting midges arrive: harmless but annoying. You need repellent.' },
        { voce: 'Weather', valore: 'Sun, rain and wind within the same hour. In summer highs usually between 12 and 19 degrees, in winter between 2 and 6. The west coast and the islands are the rainiest areas.' },
      ],
    },
    {
      titolo: 'Variants',
      righe: [
        { voce: 'North Coast 500', valore: 'A 516-mile loop, about 830 km, from and back to Inverness. I did it. With 4-5 extra days you join it from Skye: Applecross over the Bealach na Bà pass and Torridon; Ullapool, Assynt and Ardvreck Castle; the Kylesku Bridge and Smoo Cave at Durness; John o\' Groats and the Duncansby stacks; Glen Ord on the Black Isle and Inverness. The Bealach na Bà is not suitable for large motorhomes and should be avoided in fog or ice.', fonti: ['nc500'] },
        { voce: 'Glen Ord', valore: 'The Singleton distillery at Muir of Ord, north-west of Inverness: classic tour of 1 hour 15 from £24 (site factsheet, 2026). From May to August 10-18, from September to April 10-17.' },
        { voce: 'Islay', valore: '2-3 days after Oban for the peaty distilleries: CalMac ferry from Kennacraig to Port Askaig in about 1 hour 55. Port Ellen is closed for works from 2 Jun 2026 until 2029. Laphroaig, Lagavulin and Ardbeg are close together on the south coast; Lagavulin classic tour £22.', fonti: ['calmac'] },
        { voce: 'Autumn', valore: 'I went in July, but I also recommend autumn: with the autumn colours Scotland is beautiful. Shorter days and some attractions with reduced hours.' },
        { voce: 'With England', valore: 'From Edinburgh to London by train or plane, then the site\'s London and the Cotswolds itinerary.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriEmergenzaUK.filter((_, i) => i !== 3),
      { voce: 'Mountain and sea rescue', valore: '999 and ask for «Police, Mountain Rescue» or «Coastguard»', fonti: ['vs'] },
      { voce: 'Farnesina Crisis Unit (Italian Foreign Ministry)', valore: '+39 06 3691 2666, outside the Consulate\'s opening hours', fonti: ['cons-edi-emerg'] },
    ],
    ambasciata: [
      {
        nome: 'Consulate General of Italy in Edinburgh',
        cosa: 'Covers Scotland and Northern Ireland: stolen passports, emergency documents, assistance for Italian citizens',
        indirizzo: 'Italy House, 20-22 East London Street, Edinburgh EH7 4BQ',
        telefono: '+44 131 226 3631 (Mon-Fri 10-12) · consolato.edimburgo@esteri.it',
        web: 'consedimburgo.esteri.it',
        stato: 'ufficiale',
        avviso: 'New premises: old addresses on Melville Street are out of date. For real emergencies the Consulate has an on-call service Mon-Fri 18-22 and Saturday, Sunday and public holidays 9-22; outside those hours, contact the Crisis Unit.',
        fonti: ['cons-edi', 'cons-edi-emerg'],
      },
      ambasciataUK[1],
    ],
    ospedali: [
      { nome: 'Royal Infirmary of Edinburgh', cosa: 'Edinburgh, emergency department open 24 hours (age 16 and over)', indirizzo: '51 Little France Crescent, Old Dalkeith Road, Edinburgh EH16 4SA', telefono: '+44 131 536 1000 (NHS Lothian switchboard)', stato: 'ufficiale', fonti: ['rie'] },
      { nome: 'Lorn and Islands Hospital', cosa: 'Oban, emergency department', indirizzo: 'Glengallan Road, Oban PA34 4HH', stato: 'ufficiale', avviso: 'Address and emergency department hours to be reconfirmed.', fonti: ['nhs-highland'] },
      { nome: 'Belford Hospital', cosa: 'Fort William, emergency department and minor injuries unit', indirizzo: 'Belford Road, Fort William PH33 6BS', stato: 'ufficiale', fonti: ['nhs-highland'] },
      { nome: 'Broadford Hospital', cosa: 'Isle of Skye, emergency department', indirizzo: 'High Road, Broadford, Isle of Skye IV49 9AA', stato: 'ufficiale', fonti: ['nhs-highland'] },
      { nome: 'Raigmore Hospital', cosa: 'Inverness, the only general hospital in the Highlands, with an emergency department', indirizzo: 'Old Perth Road, Inverness IV2 3UJ', stato: 'ufficiale', fonti: ['raigmore'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Edinburgh Trams', cosa: 'Airport tram, tickets and tap on tap off', web: 'edinburghtrams.com', stato: 'ufficiale', fonti: ['tram'] },
        { nome: 'CalMac Ferries', cosa: 'Ferries to Mull, Skye and Islay, car bookings', web: 'calmac.co.uk', stato: 'ufficiale', fonti: ['calmac'] },
        { nome: 'West Coast Railways', cosa: 'The Jacobite, Fort William-Mallaig', web: 'westcoastrailways.co.uk', stato: 'ufficiale', fonti: ['jacobite'] },
        { nome: 'GOV.UK ETA', cosa: 'The only official website for the ETA, besides the UK ETA app', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Castles and distilleries',
      voci: [
        { nome: 'Historic Environment Scotland', cosa: 'Edinburgh Castle, Urquhart, Dunstaffnage, Explorer Pass', web: 'historicenvironment.scot', stato: 'ufficiale', fonti: ['hes-explorer'] },
        { nome: 'Malts.com (Diageo)', cosa: 'Bookings for Oban, Talisker, Cardhu, Dalwhinnie, Glen Ord, Lagavulin', web: 'malts.com', stato: 'ufficiale', fonti: ['malts-oban', 'malts-talisker'] },
        { nome: 'VisitScotland', cosa: 'Roads, weather, visitor centres', web: 'visitscotland.com', stato: 'ufficiale', fonti: ['visitscotland-guida'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight from Italy to Edinburgh' },
      { voce: 'ETA', costo: '£20 per person' },
      { voce: 'Tram from the airport', costo: '£7.90 per ride' },
      { voce: 'Edinburgh Castle', costo: '£23.50 online' },
      { voce: 'Edinburgh visitor levy', costo: '5% of the room', nota: 'first 5 nights' },
      { voce: 'Rental car for 9 days and fuel', nota: 'the biggest item together with hotels' },
      { voce: 'CalMac ferries', nota: 'Mallaig-Armadale and Mull if you go, with the car' },
      { voce: 'Distilleries (Oban, Talisker, two in Speyside, Dalwhinnie)', costo: 'about £18-30 each' },
      { voce: 'Urquhart Castle', costo: '£14 online' },
      { voce: 'Eilean Donan', costo: '£13' },
      { voce: 'Parking at Storr, Fairy Pools, Glenfinnan', nota: 'a few pounds each' },
      { voce: 'Hotels and B&Bs, 11 nights', nota: 'in summer Skye and Speyside cost more' },
      { voce: 'Meals and pubs' },
    ],
    nota: 'Late-2026 prices per adult. Where there is no figure, there is no verified data: it depends on dates and how far ahead you book.',
    cambio: 'Reference exchange rate: €1 = £0.834 (ECB, 2 Dec 2026). £10 is about €12.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (the Italian identity card is not enough)', 'ETA linked to the passport', 'EHIC (TEAM) and travel insurance', 'Driving licence (Italian, for travellers from Italy) and the driver\'s credit card', 'Bookings for the castle, Urquhart, distilleries, ferries and the Jacobite', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Waterproof jacket, even in August', 'Layers: jumper and fleece', 'Waterproof hiking boots for Storr, Quiraing and the Fairy Pools', 'Hat and light gloves for the windy ridges'] },
    { gruppo: 'Tech and car', voci: ['Adapter for type G sockets', 'Phone holder and car charger', 'Offline maps of all of Scotland', 'Power bank'] },
    { gruppo: 'Highlands', voci: ['Midge repellent', 'Head net, if you travel in July and August', 'Water bottle and snacks: in the villages shops close early', 'Clothes to wrap the whisky bottles in the hold'] },
  ],
  lingua: {
    nome: 'British English, with Scots and Gaelic',
    pronuncia: linguaInglese.pronuncia + ' On signs in the Highlands and on the islands you will also see Scottish Gaelic.',
  },
  frasario: [
    ...frasarioInglese,
    {
      gruppo: 'Scottish words',
      frasi: [
        { it: 'Lake', loc: 'Loch', nota: 'the «ch» is guttural, as in German' },
        { it: 'Valley', loc: 'Glen' },
        { it: 'Mountain', loc: 'Ben', nota: 'Ben Nevis' },
        { it: 'Small', loc: 'Wee', nota: 'as in «a wee dram»' },
        { it: 'Yes', loc: 'Aye', nota: 'sounds like «eye»' },
        { it: 'Cheers! (a toast)', loc: 'Slàinte mhath', nota: 'Gaelic, roughly «slahn-cha va»' },
      ],
    },
    {
      gruppo: 'At the distillery',
      frasi: [
        { it: 'A small glass of whisky', loc: 'A dram' },
        { it: 'Smoky, with peat', loc: 'Peated · peaty' },
        { it: 'Barrel', loc: 'Cask', nota: 'ex-bourbon, ex-sherry' },
        { it: 'Taking your tasting away when you drive', loc: 'I\'m driving, can I take my dram away?', nota: 'the driver\'s dram' },
        { it: 'A few drops of water', loc: 'A drop of water, please' },
      ],
    },
  ],
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'The trip: Scotland by car', path: '/viaggi/scozia-highlands-distillerie' },
    { titolo: 'Scotland, the overview', path: '/destinazioni/scozia' },
    { titolo: 'Edinburgh', path: '/destinazioni/scozia/edimburgo' },
    { titolo: 'Oban', path: '/destinazioni/scozia/oban' },
    { titolo: 'Isle of Skye', path: '/destinazioni/scozia/isola-di-skye' },
    { titolo: 'Speyside', path: '/destinazioni/scozia/speyside' },
    { titolo: 'North Coast 500', path: '/destinazioni/scozia/north-coast-500' },
  ],
  consultate: 'Checked on 2 Dec 2026. Distillery prices and opening hours change often and the Jacobite publishes the 2027 season at the start of the year: before paying, always check the official source.',
  nonVerificato: [
    'Distillery tour prices (Oban £24, Talisker £22, Cardhu, Dalwhinnie, Glen Ord, Glenfiddich, The Macallan, Lagavulin): the websites do not show the figures to automated checks; from the site factsheet of November 2026',
    'Edinburgh Castle price: one official page gives £23.50 online, the castle website also shows £19.50 for one age band; Urquhart prices (£14) from the site factsheet',
    'Tram from the airport: £7.90 according to news on the 2026 fares, the online shop shows £7.50 in advance',
    'Jacobite: 2027 dates and prices not published; the 2026 price comes from an unofficial source',
    'Prices of Eilean Donan, Dunvegan and the Storr and Glenfinnan car parks: from the site factsheet',
    'On-call number of the Edinburgh Consulate and phone numbers of the Highland hospitals',
    'Address of the Lorn and Islands Hospital in Oban and of the Raigmore road',
    'Mallaig-Armadale and Oban-Craignure ferry times: indicative, timetables on calmac.co.uk',
    'Names of hotels and other restaurants: only Ee-Usk is noted on the trip',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'cons-edi', titolo: 'Consulate General of Italy in Edinburgh, contacts', url: 'https://consedimburgo.esteri.it/en/chi-siamo/contatti/' },
    { id: 'cons-edi-emerg', titolo: 'Consulate General of Italy in Edinburgh, emergency numbers', url: 'https://consedimburgo.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'castle', titolo: 'Historic Environment Scotland, Edinburgh Castle: prices and opening times', url: 'https://www.historicenvironment.scot/visit-a-place/places/edinburgh-castle/prices-and-opening-times/' },
    { id: 'urquhart', titolo: 'Historic Environment Scotland, Urquhart Castle: prices and opening times', url: 'https://www.historicenvironment.scot/visit-a-place/places/urquhart-castle/prices-and-opening-times/' },
    { id: 'hes-explorer', titolo: 'Historic Environment Scotland, Explorer Pass', url: 'https://www.historicenvironment.scot/visit/membership-and-passes/explorer-pass/' },
    { id: 'levy', titolo: 'City of Edinburgh Council, Edinburgh Visitor Levy', url: 'https://www.edinburgh.gov.uk/visitor-levy-summary' },
    { id: 'tram', titolo: 'Edinburgh Trams, 2026 fares', url: 'https://edinburghtrams.com/news/changes-tram-fares-2026' },
    { id: 'calmac', titolo: 'CalMac Ferries', url: 'https://www.calmac.co.uk/' },
    { id: 'jacobite', titolo: 'West Coast Railways, The Jacobite', url: 'https://westcoastrailways.co.uk/jacobite' },
    { id: 'malts-oban', titolo: 'Malts.com, The Classic Oban Distillery Tour', url: 'https://www.malts.com/en/experiences/the-classic-oban-distillery-tour' },
    { id: 'malts-talisker', titolo: 'Malts.com, Talisker distillery', url: 'https://www.malts.com/en/distilleries/talisker' },
    { id: 'eilean', titolo: 'Eilean Donan Castle', url: 'https://www.eileandonancastle.com/' },
    { id: 'eeusk', titolo: 'Ee-Usk, Oban', url: 'https://www.eeusk.com/' },
    { id: 'visitscotland-guida', titolo: 'VisitScotland, driving in Scotland and single-track roads', url: 'https://www.visitscotland.com/travel/getting-around/driving' },
    { id: 'nc500', titolo: 'North Coast 500', url: 'https://www.northcoast500.com/' },
    { id: 'rie', titolo: 'NHS Lothian, Royal Infirmary of Edinburgh', url: 'https://www.nhslothian.scot/goingtohospital/royal-infirmary-of-edinburgh/' },
    { id: 'nhs-highland', titolo: 'NHS Highland, hospitals', url: 'https://nhshighland.scot.nhs.uk/your-services/in-person-services-and-locations/hospitals' },
    { id: 'raigmore', titolo: 'NHS Highland, Raigmore Hospital', url: 'https://www.nhshighland.scot.nhs.uk/your-services/in-person-services-and-locations/hospitals/raigmore-hospital-inverness' },
  ],
}
