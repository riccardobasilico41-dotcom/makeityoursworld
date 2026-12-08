import type { Guida } from '@/content/guide/types'
import { fontiPaeseUK, frasarioInglese } from './londra-cotswolds'

/**
 * English translation of src/content/guide/irlanda-due-irlande.ts.
 *
 * PDF guide «The two Irelands». The story comes from
 * src/content/viaggi/98-irlanda-due-irlande.md: a trip Rick made but with no
 * written memories, so the guide is written impersonally.
 *
 * Entry, embassy, consulates and phone numbers checked on 2 Dec 2026 on Viaggiare
 * Sicuri (Ireland and United Kingdom pages), gov.uk and nidirect.gov.uk. Prices and
 * opening hours from the site's pages (src/content/destinazioni/irlanda*.ts, checked
 * in November 2026 on the official websites), with spot checks in December on
 * cliffsofmoher.ie, heritageireland.ie (Heritage Card) and visittrinity.ie.
 *
 * From the London guide (English translation) we reuse the British country sources
 * (Viaggiare Sicuri United Kingdom, ETA, EUR/GBP rate) and part of the English phrasebook.
 * Distances and times: OSRM on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap and the site's pages.
 */

const fontiUK = fontiPaeseUK.filter((f) => ['vs', 'eta', 'amb', 'cambio', 'osm', 'osrm'].includes(f.id))

/** The Italian guide leaves out the «In giro» group (Tube, platforms, trains): found by its first phrase. */
const frasarioSenzaInGiro = frasarioInglese.filter((g) => !g.frasi.some((f) => f.loc.startsWith('the Tube')))

export const guidaIrlandaDueIrlande: Guida = {
  slug: 'irlanda-due-irlande',
  tripSlug: 'irlanda-due-irlande',
  paese: 'Ireland and Northern Ireland',
  titolo: 'The two Irelands',
  sottotitolo: 'Twelve days by car from Dublin: Kilkenny and Cashel, Kerry, the Cliffs of Moher, Connemara, Derry, the Antrim coast and Belfast. Two states, two currencies, a border you cannot see.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'There are two states on the same island. In the south the Republic of Ireland, in the European Union, with the euro and speed limits in km/h. In the north Northern Ireland, in the United Kingdom, with the pound, miles and the obligation to have a passport and an ETA. The border has no barriers and no checks, but the rules change all the same.',
    'The loop starts and ends in Dublin: two days in the city without a car, then the south-east, the Atlantic coast from Kerry to Connemara, and the north with Derry, the Causeway Coast and Belfast. Here you will find the legs with kilometres and times, addresses, opening hours and tickets, the rules for driving on both sides of the border and the numbers to keep in your pocket.',
    'The information was rechecked in December 2026. Many sites in the west have reduced hours or close in winter: before leaving, check the dates on the official websites.',
  ],
  cosaInPiu: [
    'A page for each day with legs, kilometres, times and GPS coordinates',
    'Passport and ETA (£20) for Northern Ireland, even when driving in from the Republic',
    'Driving on the left in km/h and in miles, rental cars across the border, the ferry over the Shannon',
    'The Heritage Card for OPW sites: the sums on this itinerary',
    'Italian Embassy in Dublin, the Italian Consulate in Edinburgh responsible for the north, hospitals along the way',
    'Budget in euros and pounds with the ECB rate of 2 Dec 2026, packing list, phrasebook and the Irish words on road signs',
  ],
  tappe: [
    { nome: 'Dublin', gps: [53.34371, -6.25443], giorno: 'Days 1-2 · Day 12', etichetta: 'destra' },
    { nome: 'Glendalough', gps: [53.01028, -6.3275], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Kilkenny', gps: [52.65028, -7.24917], giorno: 'Days 3-4', etichetta: 'destra' },
    { nome: 'Rock of Cashel', gps: [52.52, -7.89], giorno: 'Day 4', etichetta: 'sinistra' },
    { nome: 'Cork', gps: [51.898, -8.474], giorno: 'Days 4-5', etichetta: 'destra' },
    { nome: 'Kinsale', gps: [51.6965, -8.499], giorno: 'Day 5', etichetta: 'sotto' },
    { nome: 'Killarney', gps: [52.0599, -9.5044], giorno: 'Days 5-6', etichetta: 'destra' },
    { nome: 'Dingle', gps: [52.1408, -10.2689], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Cliffs of Moher', gps: [52.97175, -9.42633], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Galway', gps: [53.2707, -9.0568], giorno: 'Days 8-9', etichetta: 'destra' },
    { nome: 'Kylemore Abbey', gps: [53.56171, -9.88943], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Derry/Londonderry', gps: [54.99705, -7.31988], giorno: 'Day 10', etichetta: 'sinistra' },
    { nome: "Giant's Causeway", gps: [55.24083, -6.51167], giorno: 'Day 11', etichetta: 'sopra' },
    { nome: 'Belfast', gps: [54.59644, -5.92951], giorno: 'Days 11-12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Dublin without a car',
      paginaSito: '/destinazioni/irlanda/dublino',
      racconto:
        "From the airport to the centre by express coach or taxi: the car is picked up on the third day. On the first afternoon the Liffey with the Ha'penny Bridge, the cast-iron footbridge from 1816, then Temple Bar and Grafton Street, and in the evening a pub with traditional music. On the second day the Book of Kells at Trinity College in the first time slot, lunch near St Stephen's Green and in the afternoon Kilmainham Gaol, the prison of the 1916 Easter Rising, which helps you understand the rest of the trip.",
      tratte: [
        { da: 'Dublin Airport (DUB)', a: "O'Connell Street", km: 15, minuti: 22, mezzo: 'express coach or taxi', nelMioViaggio: 'about 30 minutes without traffic' },
        { da: 'Trinity College', a: 'Kilmainham Gaol', km: 5, minuti: 11, mezzo: 'bus, tram or taxi', nelMioViaggio: 'half an hour on foot' },
      ],
      luoghi: [
        { nome: 'Trinity College and the Book of Kells', indirizzo: 'College Green, Dublin 2', orari: 'Mon-Thu 8:30-18:30, Fri-Sat 8:30-19, Sun 9-18:30. Closed 2-5 Dec 2026', biglietto: 'From €19 for the Book of Kells and Old Library route, from €21.50 for the Book of Kells Experience; timed slots, the price changes with the day and time', web: 'visittrinity.ie', gps: [53.34371, -6.25443], nota: 'Tickets only on visittrinity.ie: the site itself warns about a fake site imitating it. The Long Room is being restored and almost all the books have been removed. No photos in the manuscript room.', fonti: ['trinity', 'osm'] },
        { nome: 'Kilmainham Gaol', indirizzo: 'Inchicore Road, Kilmainham, Dublin 8', orari: 'April-September 10:30-17:45, October-March 10:30-17:15; closed 24-27 Dec', biglietto: '€8, only with a booked guided tour', web: 'kilmainhamgaolmuseum.ie', gps: [53.34169, -6.30957], nota: 'Tickets are sold only on the official website and in summer they sell out days ahead: this is the visit to book first. OPW site: the Heritage Card is valid.', fonti: ['kilmainham', 'osm'] },
        { nome: 'National Museum of Ireland, Archaeology', indirizzo: 'Kildare Street, Dublin 2', orari: 'Tue-Sat 10-17, Sun and Mon 13-17', biglietto: 'Free', web: 'museum.ie', gps: [53.34024, -6.25496], nota: 'Bronze Age gold and the bog bodies, five minutes from Trinity.', fonti: ['museum', 'osm'] },
        { nome: "Ha'penny Bridge", indirizzo: 'On the Liffey, between Temple Bar and Liffey Street', biglietto: 'Free', gps: [53.34633, -6.26313], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in the centre, within walking distance of Trinity College. Accommodation names not noted on the trip.',
      nota: "In the Temple Bar pubs a pint costs more: music sessions usually start after dinner. Dublin Castle and the Chester Beatty stay closed until the end of 2026 for Ireland's EU presidency.",
      costiNoti: ['Express coach airport-centre about €8-10 each way', 'Taxi about €30-45', 'Kilmainham Gaol €8'],
    },
    {
      numero: 3,
      titolo: 'Glendalough and Kilkenny',
      paginaSito: '/destinazioni/irlanda/wicklow-glendalough',
      racconto:
        "Pick up the car early in the morning, ideally at the airport or outside the centre, to drive the first kilometres on the left away from the traffic. In the Wicklow Mountains, Glendalough: the monastery founded by St Kevin in the 6th century, the round tower and the easy trail to the Upper Lake. In the afternoon Kilkenny, a medieval town on the Nore, and in the evening the Medieval Mile on foot, from the castle to St Canice's Cathedral.",
      tratte: [
        { da: 'Dublin Airport (car pick-up)', a: 'Glendalough', km: 70, minuti: 89, nelMioViaggio: 'about 1 hour 15 from the centre' },
        { da: 'Glendalough', a: 'Kilkenny', km: 111, minuti: 113, nelMioViaggio: 'about 1 hour 30' },
      ],
      luoghi: [
        { nome: 'Glendalough monastic site and visitor centre', indirizzo: 'Glendalough, Co. Wicklow', orari: 'Visitor centre from mid-March to 14 Oct 9:30-18, from 15 Oct to mid-March 9:30-17; closed 23-29 Dec. The monastic site and the park are always open', biglietto: 'Visitor centre €5; national park free', web: 'heritageireland.ie', gps: [53.01028, -6.3275], nota: 'The Upper Lake car park (about €4-5 a day) fills up at summer weekends: arrive by 10 to find a space. OPW site: the Heritage Card is valid.', fonti: ['glendalough', 'osm'] },
        { nome: "St Canice's Cathedral and round tower", indirizzo: "St Canice's Place, Kilkenny", orari: 'October-April Mon-Sat 10-17; May-September Mon-Sat 9-18, Sun 13-18', biglietto: 'Cathedral from €7.50, tower from €7, both from €12', web: 'stcanicescathedral.ie', gps: [52.65678, -7.25714], fonti: ['canice', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Kilkenny, centre. Best with parking: the streets in the centre are narrow.',
      nota: 'First day of driving: at roundabouts you go clockwise and give way to traffic coming from the right, already on the roundabout.',
      costiNoti: ['Glendalough visitor centre €5'],
    },
    {
      numero: 4,
      titolo: 'Kilkenny Castle, the Rock of Cashel and Cork',
      paginaSito: '/destinazioni/irlanda/kilkenny-cashel',
      racconto:
        "In the morning Kilkenny Castle, home of the Butlers for almost six hundred years: an hour's visit, the park is free. Then an hour west to the Rock of Cashel, the stone hill of the kings of Munster with its round tower, the Romanesque Cormac's Chapel and the Gothic cathedral. If you arrive by late morning, buy the slot for the chapel straight away: it can only be seen with a guide. In the afternoon Cork and a walk between St Patrick's Street and the quays of the Lee.",
      tratte: [
        { da: 'Kilkenny', a: 'Rock of Cashel', km: 62, minuti: 55, nelMioViaggio: 'about 1 hour' },
        { da: 'Rock of Cashel', a: 'Cork', km: 91, minuti: 69, nelMioViaggio: 'about 1 hour 15' },
      ],
      luoghi: [
        { nome: 'Kilkenny Castle', indirizzo: 'The Parade, Kilkenny', orari: 'April-September 9:15-17:30, October-March 9:30-17; last entry half an hour before', biglietto: '€8 self-guided; €12 with the summer guided tour', web: 'heritageireland.ie', gps: [52.65028, -7.24917], nota: 'OPW site: the Heritage Card is valid.', fonti: ['kilkenny', 'osm'] },
        { nome: 'Rock of Cashel', indirizzo: 'Cashel, Co. Tipperary', orari: 'From 17 Mar to 15 Oct 9-17:30 (last entry 16:45); from 16 Oct to 16 Mar 9-16:30 (last entry 15:45); closed 24-26 Dec', biglietto: '€8', web: 'heritageireland.ie', gps: [52.52, -7.89], nota: "The guided tour of Cormac's Chapel has limited places and is booked on site. It is almost always windy on the hill: bring a jacket. OPW site: the Heritage Card is valid.", fonti: ['cashel', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Cork, centre: the car stays parked until the next day.',
      costiNoti: ['Kilkenny Castle €8', 'Rock of Cashel €8'],
    },
    {
      numero: 5,
      titolo: 'English Market, Kinsale and on to Killarney',
      paginaSito: '/destinazioni/irlanda/cork-kinsale',
      racconto:
        'In the morning the English Market, the covered market from 1788, with fish, Irish cheeses and bread, and a few places to sit. Then Kinsale, a harbour of colourful houses, with Charles Fort from 1677 at the mouth of the bay: from the ramparts you see the whole inlet. Seafood lunch in Kinsale and in the afternoon west to Killarney, the base for two nights.',
      tratte: [
        { da: 'Cork', a: 'Kinsale (Charles Fort)', km: 28, minuti: 31, nelMioViaggio: 'about half an hour' },
        { da: 'Kinsale', a: 'Killarney', km: 107, minuti: 90, nelMioViaggio: 'about 1 hour 45' },
      ],
      luoghi: [
        { nome: 'English Market', indirizzo: 'Princes Street, Cork', orari: 'Mon-Sat 8-18, the stalls have their own hours; closed on Sundays and public holidays', biglietto: 'Free entry', web: 'englishmarket.ie', gps: [51.898, -8.474], nota: 'If the fifth day falls on a Sunday, move the market to the evening before.', fonti: ['englishmarket', 'osm'] },
        { nome: 'Charles Fort', indirizzo: 'Summercove, Kinsale, Co. Cork', orari: 'From 16 Mar to 31 Oct 10-18 (last entry 17); from 1 Nov to 15 Mar 10-17 (last entry 16)', biglietto: '€5', web: 'heritageireland.ie', gps: [51.6965, -8.499], nota: 'You get there by car or on foot along the coast from Summercove. OPW site: the Heritage Card is valid.', fonti: ['charlesfort', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Killarney: two nights in the same place.',
      costiNoti: ['Charles Fort €5'],
    },
    {
      numero: 6,
      titolo: 'Ring of Kerry',
      paginaSito: '/destinazioni/irlanda/ring-of-kerry-dingle',
      racconto:
        "The 179 km loop around the Iveragh peninsula: Kenmare, Sneem, Waterville, Cahersiveen, Killorglin and back to Killarney. Coaches go anticlockwise because they cannot pass each other on the narrow roads: by car, going clockwise saves you from meeting them head-on. If you leave before 9 the road is clearer. Going clockwise, Ladies View, Moll's Gap, Torc Waterfall and Muckross House come at the end, as you return to Killarney on the Kenmare road. Waterville and Cahersiveen are the easiest places for lunch.",
      tratte: [
        { da: 'Killarney', a: 'Killorglin', km: 22, minuti: 23 },
        { da: 'Killorglin', a: 'Cahersiveen', km: 40, minuti: 35 },
        { da: 'Cahersiveen', a: 'Waterville', km: 17, minuti: 18 },
        { da: 'Waterville', a: 'Sneem', km: 34, minuti: 32 },
        { da: 'Sneem', a: 'Kenmare', km: 26, minuti: 25 },
        { da: 'Kenmare', a: 'Killarney (Ladies View, Torc, Muckross)', km: 33, minuti: 32, nelMioViaggio: 'full loop about 4 hours of driving, a whole day with stops' },
      ],
      luoghi: [
        { nome: 'Muckross House', indirizzo: 'Muckross, Killarney, Co. Kerry', orari: 'All year from 9:15: November-March until 17:30, April-June and September-October until 18, July-August until 19', biglietto: 'House €9, farms €11, both €18; gardens free', web: 'muckross-house.ie', gps: [52.01778, -9.50167], fonti: ['muckross', 'osm'] },
        { nome: 'Torc Waterfall', indirizzo: 'N71, Killarney National Park', biglietto: 'Free', gps: [52.0053, -9.5072], nota: 'A few minutes on foot from the car park on the N71.', fonti: ['osm'] },
        { nome: 'Ladies View', indirizzo: 'N71 between Killarney and Kenmare', biglietto: 'Free', gps: [51.9645, -9.5917], nota: 'Viewpoint over the Lakes of Killarney, with a small car park.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in Killarney.',
      nota: 'Fill up in Killarney before leaving. On the narrow roads coaches in practice always have right of way.',
      costiNoti: ['Muckross House €9'],
    },
    {
      numero: 7,
      titolo: 'Dingle peninsula and Slea Head Drive',
      paginaSito: '/destinazioni/irlanda/ring-of-kerry-dingle',
      racconto:
        "An hour to Dingle, then the Slea Head Drive, the loop at the end of the peninsula: Ventry beach, a prehistoric fort, the beehive stone huts, the view of the Blasket Islands and Gallarus Oratory, a small dry-stone church. You go clockwise, as the signs indicate. This is Gaeltacht: Irish is spoken and the signs are often only in Irish, with Dingle shown as An Daingean. In the evening Dingle's pubs have music, sometimes from late afternoon.",
      tratte: [
        { da: 'Killarney', a: 'Dingle', km: 65, minuti: 67, nelMioViaggio: 'about 1 hour' },
        { da: 'Dingle', a: 'Slea Head', km: 17, minuti: 18 },
        { da: 'Slea Head', a: 'Gallarus Oratory', km: 18, minuti: 22 },
        { da: 'Gallarus Oratory', a: 'Dingle', km: 8, minuti: 11, nelMioViaggio: 'loop of about 50 km, 3-4 hours with stops' },
      ],
      luoghi: [
        { nome: 'Blasket Centre', indirizzo: 'Dún Chaoin, Dingle peninsula', orari: 'From March to early November 10-18 (2026: from 6 Mar to 8 Nov), last entry 17:15; closed in winter', biglietto: '€5', web: 'heritageireland.ie', gps: [52.13222, -10.46321], nota: 'The museum of the Blasket Islands, on the Slea Head Drive. OPW site: the Heritage Card is valid.', fonti: ['blasket', 'osm'] },
        { nome: 'Gallarus Oratory', indirizzo: 'Baile na nGall, Dingle peninsula', gps: [52.1726, -10.3492], nota: 'The oratory can be seen freely; the car park with the visitor centre next to it is private and charges a fee.', fonti: ['osm'] },
        { nome: 'Beehive huts', indirizzo: 'Slea Head Drive (R559), between Ventry and Slea Head', gps: [52.1093, -10.4142], nota: 'On private land, with a small fee in cash.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Dingle, one night. In summer places are few: book early.',
      nota: 'In some parts of the peninsula there is no signal: download maps beforehand.',
    },
    {
      numero: 8,
      titolo: 'Cliffs of Moher, the Burren and Galway',
      paginaSito: '/destinazioni/irlanda/cliffs-of-moher-burren',
      racconto:
        "The longest day south of the border. From Dingle you head north to County Clare with the ferry over the Shannon between Tarbert and Killimer, which saves the detour via Limerick. See the Cliffs of Moher outside the peak hours, which are 11 to 16: online it costs less, and in summer late afternoon is the least crowded time. Then the Burren, the plateau of bare limestone, with the Poulnabrone dolmen a few steps from a car park on the R480: you look at it from the path, without climbing on the stones. In the evening Galway.",
      tratte: [
        { da: 'Dingle', a: 'Tarbert (ferry)', km: 100, minuti: 90 },
        { da: 'Tarbert', a: 'Killimer', km: 4, minuti: 20, mezzo: 'Shannon Ferries ferry' },
        { da: 'Killimer', a: 'Cliffs of Moher', km: 53, minuti: 59, nelMioViaggio: 'Dingle-Cliffs about 3 hours with the ferry' },
        { da: 'Cliffs of Moher', a: 'Poulnabrone', km: 26, minuti: 32 },
        { da: 'Poulnabrone', a: 'Galway', km: 58, minuti: 62, nelMioViaggio: 'Cliffs-Galway about 1 hour 30' },
      ],
      luoghi: [
        { nome: 'Shannon Ferries, Tarbert-Killimer', indirizzo: 'Terminals at Tarbert (Co. Kerry) and Killimer (Co. Clare)', telefono: '+353 65 905 3124', web: 'shannonferries.com', gps: [52.5793, -9.3617], nota: 'A 20-minute crossing with the car on board. Month-by-month timetables and online tickets on the website.', fonti: ['ferry', 'osm'] },
        { nome: 'Cliffs of Moher Experience', indirizzo: 'Liscannor, Co. Clare', orari: 'November-February 9-17; March, April, September, October 8-19; May-August 8-21', biglietto: '€15 at the ticket office in 2026; for 2027 online €14 at peak hours, €9 off-peak, €7 on summer evenings, €16 at the ticket office. Parking included', web: 'cliffsofmoher.ie', gps: [52.97175, -9.42633], nota: 'Without an online booking you pay the full rate. Part of the coastal path to the south may be closed. Viaggiare Sicuri advises caution: high, slippery cliffs, unprotected in places.', fonti: ['cliffs', 'vs-irl', 'osm'] },
        { nome: 'Poulnabrone dolmen', indirizzo: 'R480, Burren, Co. Clare', biglietto: 'Free', gps: [53.0487, -9.14], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Galway, centre: two nights. Best with parking, outside the pedestrian zone.',
      costiNoti: ['Cliffs of Moher €15 at the ticket office (2026), less online', 'Tarbert-Killimer ferry: car fare on the website'],
    },
    {
      numero: 9,
      titolo: 'Connemara and Kylemore Abbey',
      paginaSito: '/destinazioni/irlanda/connemara',
      racconto:
        "A loop west of Galway, among bogs, lakes and the Twelve Bens: Oughterard, Recess, Clifden, then Letterfrack and Connemara National Park, with the Diamond Hill trail (two to three hours to the top; in bad weather the lower loop is enough). A little further on Kylemore Abbey, the lakeside castle of 1867-1871, a Benedictine abbey since 1920, with its walled Victorian garden. You return via Leenane and Killary fjord. In the evening the pubs of the Latin Quarter and Quay Street have music almost every night.",
      tratte: [
        { da: 'Galway', a: 'Oughterard', km: 27, minuti: 27 },
        { da: 'Oughterard', a: 'Clifden', km: 51, minuti: 42 },
        { da: 'Clifden', a: 'Kylemore Abbey', km: 19, minuti: 19 },
        { da: 'Kylemore Abbey', a: 'Leenane', km: 16, minuti: 14 },
        { da: 'Leenane', a: 'Galway', km: 65, minuti: 63 },
      ],
      luoghi: [
        { nome: 'Connemara National Park', indirizzo: 'Letterfrack, Co. Galway', orari: 'Park always open; visitor centre Wed-Sun 9-17:30; closed during orange and red weather warnings', biglietto: 'Free', web: 'connemaranationalpark.ie', gps: [53.5311, -9.8803], fonti: ['connemara', 'osm'] },
        { nome: 'Kylemore Abbey and Victorian walled garden', indirizzo: 'Kylemore, Connemara, Co. Galway', orari: 'Every day; in winter about 10-17, last entry 16; in summer until 18', biglietto: 'Single ticket for abbey and gardens: price on the official website', web: 'kylemoreabbey.com', gps: [53.56171, -9.88943], nota: 'Between the abbey, the Gothic church and the garden, linked by a shuttle, you need two hours.', fonti: ['kylemore', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in Galway.',
      nota: 'Petrol stations are few in Connemara: fill up in Galway.',
    },
    {
      numero: 10,
      titolo: 'From Galway to Derry/Londonderry',
      paginaSito: '/destinazioni/irlanda-del-nord/derry-londonderry',
      racconto:
        "The longest leg, via Sligo and Donegal, with a single stop. You cross the border without any checks: from there the signs are in miles and you pay in pounds. You still need a passport and an ETA. In the afternoon the walk around the walls of 1613-1619, about a kilometre and a half in less than an hour, with the Bogside seen from above; then down into the Bloody Sunday neighbourhood with the Museum of Free Derry and Free Derry Corner, and at sunset the Peace Bridge over the Foyle.",
      tratte: [{ da: 'Galway', a: 'Derry/Londonderry', km: 277, minuti: 238, nelMioViaggio: 'about 4 hours' }],
      luoghi: [
        { nome: 'Derry city walls', indirizzo: 'Access from Shipquay Gate and the other gates in the centre', biglietto: 'Free', gps: [54.99705, -7.31988], fonti: ['osm'] },
        { nome: 'Museum of Free Derry', indirizzo: '55 Glenfada Park, Bogside, Derry', orari: 'Weekdays from 9:30, weekends about 10-16; last entry one hour before closing', biglietto: '£10, discount online', web: 'museumoffreederry.org', gps: [54.99704, -7.32576], fonti: ['freederry', 'osm'] },
        { nome: 'Free Derry Corner', indirizzo: 'Junction of Fahan Street and Lecky Road', biglietto: 'Free', gps: [54.99578, -7.32678], fonti: ['osm'] },
        { nome: 'Peace Bridge', indirizzo: 'From the Guildhall to the east bank of the Foyle', biglietto: 'Free', gps: [54.99793, -7.31574], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Derry/Londonderry, inside or near the walls.',
      nota: 'If the car rented in the Republic is not insured for the United Kingdom you cannot cross: declare it when booking and check it at pick-up. In the Bogside photograph the murals, not the people, and avoid political comments.',
      costiNoti: ['ETA £20 per person, to have before the border', 'Museum of Free Derry £10'],
    },
    {
      numero: 11,
      titolo: "Causeway Coastal Route: Giant's Causeway, Carrick-a-Rede and the Dark Hedges",
      paginaSito: '/destinazioni/irlanda-del-nord/causeway-coastal-route',
      racconto:
        "An hour to the Antrim coast. First the ruins of Dunluce Castle on the cliff, then the Giant's Causeway, more than 40,000 basalt columns: if you arrive early, before the coaches from Belfast, there are few visitors. Further east the Carrick-a-Rede rope bridge, 30 metres above the rocks, with a booked time slot. In the afternoon, inland, the Dark Hedges, the 18th-century avenue of beeches, closed to cars since 2017. In the evening Belfast.",
      tratte: [
        { da: 'Derry/Londonderry', a: 'Dunluce Castle', km: 64, minuti: 58, nelMioViaggio: 'just over an hour' },
        { da: 'Dunluce Castle', a: "Giant's Causeway", km: 8, minuti: 9 },
        { da: "Giant's Causeway", a: 'Carrick-a-Rede', km: 13, minuti: 13 },
        { da: 'Carrick-a-Rede', a: 'Dark Hedges', km: 15, minuti: 12 },
        { da: 'Dark Hedges', a: 'Belfast', km: 80, minuti: 62, nelMioViaggio: 'about an hour' },
      ],
      luoghi: [
        { nome: 'Dunluce Castle', indirizzo: 'Dunluce Road (A2), between Portrush and Bushmills', orari: 'From 1 Mar to 31 Oct 9:30-17, last entry half an hour before; reduced hours in winter; closed 24-26 Dec and 1 Jan', biglietto: '£6', gps: [55.21096, -6.57947], fonti: ['dunluce', 'osm'] },
        { nome: "Giant's Causeway", indirizzo: '44 Causeway Road, Bushmills BT57 8SU', orari: 'Coast accessible from dawn to dusk; visitor centre with seasonal hours (in November 10-16)', biglietto: 'Rocks free; Visitor Experience with parking £15, less online', web: 'nationaltrust.org.uk', gps: [55.24083, -6.51167], nota: 'The visitor centre car park is for ticket holders.', fonti: ['nt-causeway', 'osm'] },
        { nome: 'Carrick-a-Rede', indirizzo: '119a Whitepark Road, Ballintoy BT54 6LS', orari: 'All year, weather permitting; bridge hours depend on the season (in November 10-14:30)', biglietto: '£15 with parking, timed slots', web: 'nationaltrust.org.uk', gps: [55.23954, -6.33242], nota: 'It closes in strong wind: those who bought on the official website get a refund.', fonti: ['nt-carrick', 'osm'] },
        { nome: 'Dark Hedges', indirizzo: 'Bregagh Road, between Armoy and Stranocum', biglietto: 'Free', gps: [55.13517, -6.38194], nota: 'Road closed to cars: park nearby and walk.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Belfast, centre.',
      costiNoti: ["Giant's Causeway £15", 'Carrick-a-Rede £15', 'Dunluce Castle £6'],
    },
    {
      numero: 12,
      titolo: 'Belfast: murals, peace walls and Titanic, then Dublin',
      paginaSito: '/destinazioni/irlanda-del-nord/belfast',
      racconto:
        "In the morning a tour with a local guide of the murals on Falls Road and Shankill Road and the peace walls, the walls that still separate some neighbourhoods: black taxi tour, on foot or with two guides, one from each community, about an hour and a half, to be booked the day before. Then Titanic Belfast, on the site of the shipyard where the ship was built, with the SS Nomadic on the same ticket: two and a half hours. In the afternoon two hours of motorway to Dublin Airport, or one more night.",
      tratte: [
        { da: 'Belfast, centre', a: 'Titanic Belfast', km: 5, minuti: 7 },
        { da: 'Titanic Belfast', a: 'Dublin Airport', km: 162, minuti: 116, nelMioViaggio: 'about 2 hours' },
      ],
      luoghi: [
        { nome: 'Murals and peace walls', indirizzo: 'Falls Road, Shankill Road, Cupar Way', gps: [54.60055, -5.95332], nota: 'Price depends on the operator. People leave signatures and messages on the walls; photograph people and houses only with permission.', fonti: ['peace', 'osm'] },
        { nome: 'Titanic Belfast', indirizzo: '1 Olympic Way, Queen’s Road, Belfast BT3 9EP', biglietto: '£24.95 online, £26.95 at the ticket office; timed entry', web: 'titanicbelfast.com', gps: [54.60814, -5.90984], nota: 'Last entry about 1 hour 40 before closing. From late March to late October the 8:30-9:50 slot costs less.', fonti: ['titanic', 'osm'] },
        { nome: 'Belfast City Hall', indirizzo: 'Donegall Square, Belfast BT1 5GS', orari: 'Exhibition Mon-Fri 9:30-17, Saturday, Sunday and public holidays 10-17; last entry 16', biglietto: 'Free', gps: [54.59644, -5.92951], fonti: ['cityhall', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Evening flight from Dublin, or one more night in Belfast.',
      nota: 'Viaggiare Sicuri advises caution in the divided neighbourhoods of Belfast and Derry and on days of demonstrations, especially around 12 July. With Titanic and the tour in the morning, flying out the same day means an evening flight.',
      costiNoti: ['Titanic Belfast £24.95 online'],
    },
  ],
  mappa: {
    percorso: ['Dublin', 'Glendalough', 'Kilkenny', 'Rock', 'Cork', 'Kinsale', 'Killarney', 'Dingle', 'Cliffs', 'Galway', 'Kylemore', 'Galway', 'Derry', 'Giant', 'Belfast'],
    ritorno: ['Belfast', 'Dublin'],
    legenda: 'Solid line: the loop by car from Dublin to Belfast. Dashed line: the return by motorway to Dublin Airport. The Ring of Kerry (Day 6) is a loop from Killarney.',
    notaTempi: 'Driving times without traffic (OSRM on OpenStreetMap), without stops. On the roads of Kerry, Dingle and Connemara, coaches, tractors and bends make them longer. The Tarbert-Killimer ferry takes about 20 minutes plus the wait.',
    notaTempiFonti: ['osrm', 'ferry'],
    scalaKm: 50,
  },
  pass: {
    nome: 'OPW Heritage Card',
    titolo: 'Heritage Card: is it worth it?',
    occhiello: 'The annual card for the Republic’s state-run sites',
    regola: 'It costs €40 (over 60s €30, students and young people aged €12-1810, family €90; under 12s get in free) and is valid for a year from first use. It covers the OPW sites that charge a fee: on this route Kilmainham Gaol, Glendalough visitor centre, Kilkenny Castle, the Rock of Cashel and Charles Fort, plus Ross Castle, Derrynane House and the Blasket Centre. Muckross House is not on the list. You buy it online (posted within 10 working days) or at the first OPW site. It is not valid in Northern Ireland.',
    scenari: [
      { situazione: 'Only the five OPW sites on the basic route', scelta: 'Single tickets: €34 against €40' },
      { situazione: 'With at least two more OPW sites (Blasket Centre in Dingle, Ross Castle in Killarney)', scelta: 'Heritage Card' },
      { situazione: 'Family with children under 12', scelta: 'Single tickets: children get in free' },
    ],
    calcoloTitolo: 'The sums on this itinerary, one adult (EUR)',
    calcolo: [
      { voce: 'Kilmainham Gaol', senzaPass: 8, conPass: 0 },
      { voce: 'Glendalough, visitor centre', senzaPass: 5, conPass: 0 },
      { voce: 'Kilkenny Castle', senzaPass: 8, conPass: 0 },
      { voce: 'Rock of Cashel', senzaPass: 8, conPass: 0 },
      { voce: 'Charles Fort', senzaPass: 5, conPass: 0 },
      { voce: 'Heritage Card, adult', senzaPass: 0, conPass: 40 },
    ],
    esito: 'On the basic route the card costs €6 more. It pays off if you add at least two OPW sites, such as the Blasket Centre on the Dingle day and Ross Castle in Killarney. At Kilmainham the card does not skip the booking: you still need to take a time slot.',
    fonti: ['hc', 'kilmainham', 'glendalough', 'kilkenny', 'cashel', 'charlesfort'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Republic of Ireland', valore: 'For Italian citizens: an ID card valid for travel abroad (the Italian CIE) or a passport. Ireland is in the EU but not in Schengen: documents are checked at the border. Many airlines ask for the passport.', fonti: ['vs-irl'] },
        { voce: 'Northern Ireland', valore: 'It is the United Kingdom: Italian citizens need a passport, the ID card is not enough. You also need the British ETA, £20 per person, children included, linked to the passport you travel with. This applies even when driving in from the Republic, where nobody checks at the border. Legal residents of Ireland are exempt.', fonti: ['vs-irl', 'eta', 'vs'] },
        { voce: 'Where to apply', valore: 'Only on gov.uk or with the official UK ETA app. It is valid for several trips, up to 6 months each. Sites that sell it for more are intermediaries.', fonti: ['eta'] },
        { voce: 'EES and ETIAS', valore: 'They do not concern EU citizens and do not apply to Ireland or the United Kingdom, which are outside Schengen.' },
        { voce: 'Customs', valore: 'Meat and cheese may be checked on arrival in Ireland.', fonti: ['vs-irl'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'EHIC', valore: 'The European Health Insurance Card (EHIC, TEAM in Italy) is valid in the Republic and, for care that cannot wait until you get home, in Northern Ireland too.', fonti: ['vs-irl', 'vs'] },
        { voce: 'Insurance', valore: 'Viaggiare Sicuri recommends a policy covering medical expenses and repatriation: the EHIC does not cover medical repatriation.', fonti: ['vs-irl'] },
        { voce: 'Medicines', valore: 'In Ireland almost all medicines are prescription-only: if you take any, bring them from home.', fonti: ['vs-irl'] },
        { voce: 'Vaccines', valore: 'None required.', fonti: ['vs-irl'] },
      ],
    },
    {
      titolo: 'Money, cards and phone',
      righe: [
        { voce: 'Two currencies', valore: 'Euro in the Republic, pound sterling in Northern Ireland. On 2 Dec 2026 €1 was worth £0.834: £1 costs about €1.20.', fonti: ['cambio'] },
        { voce: 'Cards', valore: 'Accepted almost everywhere, contactless too, and in car parks; American Express not always. Some cash for country pubs, the private fees around Dingle and church donations. At the terminal always choose the local currency.' },
        { voce: 'Northern banknotes', valore: 'Bank of Ireland, Ulster Bank and Danske Bank print their own pounds: they are valid, but spend them before leaving the island.' },
        { voce: 'Phone', valore: 'With an EU SIM such as an Italian one, EU roaming applies in the Republic. Not in Northern Ireland: it depends on your plan. Near the border your phone may connect to a British network even while you are still in the south.', fonti: ['vs'] },
        { voce: 'Dialling codes', valore: 'Ireland +353, Northern Ireland +44 (landlines 028). To Italy +39.', fonti: ['vs-irl'] },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'Driving licence', valore: 'An Italian licence is enough, on both sides of the border.', fonti: ['vs-irl', 'ni-drive'] },
        { voce: 'Renting across the border', valore: 'When booking, declare that the car will enter the United Kingdom, and at pick-up check that the insurance covers the north. Without cover you cannot cross.', fonti: ['ni-drive'] },
        { voce: 'Driving', valore: 'On the left across the whole island, overtaking on the right, seat belts in the back too. At roundabouts you go clockwise.', fonti: ['vs-irl'] },
        { voce: 'Limits in the Republic', valore: 'In km/h: 120 on motorways, 100 on national roads; on many local roads the limit has recently been lowered, so follow the signs.' },
        { voce: 'Limits in the north', valore: 'In miles per hour: 30 mph in built-up areas, 60 on single carriageways, 70 on dual carriageways and motorways.', fonti: ['ni-speed'] },
        { voce: 'Alcohol', valore: 'In the Republic the limit is 0.5 g/l (0.2 for new drivers); in the north 0.8 g/l. Viaggiare Sicuri is clear: if you drive, do not drink.', fonti: ['vs-irl', 'ni-drive'] },
        { voce: 'Country roads', valore: 'Narrow, with walls and hedges right at the edge and fast heavy vehicles. On the Kerry peninsulas coaches in practice have right of way.', fonti: ['vs-irl'] },
      ],
    },
    {
      titolo: 'Climate, time, electricity',
      righe: [
        { voce: 'When', valore: 'From May to September. Oceanic climate: in July and August 14-16 °C on average, and it rains more in the west than in the east. May and June are usually the sunniest months. In winter many sites in the west close or have short hours.' },
        { voce: 'Weather', valore: 'Viaggiare Sicuri recommends following Met Éireann’s yellow, orange and red warnings. In wind the Cliffs of Moher and the Carrick-a-Rede bridge close.', fonti: ['vs-irl'] },
        { voce: 'Time zone', valore: 'One hour behind Italy all year, on both sides of the border: daylight saving time changes on the same days.', fonti: ['vs-irl'] },
        { voce: 'Sockets', valore: 'Type G, three rectangular pins, 230 V, the same in both Irelands. Italian plugs need an adapter.' },
      ],
    },
    {
      titolo: 'Safety and etiquette',
      righe: [
        { voce: 'Theft', valore: 'Pickpocketing at the airport, on public transport and in the tourist areas of Dublin, especially Temple Bar, the centre and north Dublin, in the evening too.', fonti: ['vs-irl'] },
        { voce: 'Northern Ireland', valore: 'The conflict is over, but groups opposed to the peace process remain: be careful in the divided neighbourhoods of Belfast and Derry and stay away from demonstrations.', fonti: ['vs'] },
        { voce: 'Murals and the Bogside', valore: 'Photograph the walls, not the people. No political comments, and better with a local guide.' },
        { voce: 'At the pub', valore: 'You order and pay at the bar. At traditional music sessions you listen: the musicians play for each other, not for the audience.' },
        { voce: 'The name of the city', valore: 'Derry for most nationalists, Londonderry for unionists and in official documents: Derry/Londonderry works for everyone.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '10 days', valore: 'Without Dingle: from Kerry straight to the Cliffs of Moher.' },
        { voce: 'More Belfast', valore: 'One more night for Crumlin Road Gaol, the Ulster Museum and City Hall, and a relaxed return to Dublin.' },
        { voce: 'The other way round', valore: 'Clockwise, first the north and then the Atlantic coast: choose based on your flights.' },
        { voce: 'With Scotland', valore: 'From Belfast on to Scotland, with the site’s Scotland road trip. Check the connections at the time.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies in the Republic (Garda police, ambulance, fire brigade)', valore: '112 or 999', fonti: ['vs-irl'] },
      { voce: 'Emergencies in Northern Ireland', valore: '999 (112 also works)', fonti: ['vs'] },
      { voce: 'Police in the north, non-urgent', valore: '101', fonti: ['vs'] },
      { voce: 'HSE Live, health information in the Republic', valore: '1800 700 700 · from abroad +353 1 240 8787', fonti: ['hse'] },
      { voce: 'Italian Embassy in Dublin, emergencies at weekends and on public holidays', valore: '+353 87 238 6802', fonti: ['vs-irl'] },
      { voce: 'Italian Consulate in Edinburgh, out-of-hours emergencies (north)', valore: '+44 7713 159591 (Mon-Fri 18-22, public holidays 9-22)', fonti: ['vs'] },
      { voce: 'Crisis Unit of the Italian Foreign Ministry (Farnesina)', valore: '+39 06 3691 2666', fonti: ['amb'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Dublin', cosa: 'Responsible for the whole Republic of Ireland: documents, theft, assistance', indirizzo: '63-65 Northumberland Road, Ballsbridge, Dublin 4', telefono: '+353 1 660 1744 · emergencies +353 87 238 6802 (weekends and public holidays) · ambasciata.dublino@esteri.it', web: 'ambdublino.esteri.it', stato: 'ufficiale', fonti: ['vs-irl'] },
      { nome: 'Honorary Consulate of Italy in Cork', cosa: 'South of the Republic', indirizzo: "113 O'Rahilly Building, University College Cork", telefono: '+353 87 637 0585 · cork.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs-irl'] },
      { nome: 'Honorary Consulate of Italy in Galway', cosa: 'West of the Republic', indirizzo: 'Clocan, Stradbally North, Clarinbridge, Co. Galway', telefono: '+353 91 785766 · galway.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs-irl'] },
      { nome: 'Consulate General of Italy in Edinburgh', cosa: 'Responsible for Scotland and Northern Ireland. Open to the public Mon-Fri 9:30-12:30, Tue-Thu also 14:30-16:30', indirizzo: 'Italy House, 20-22 East London Street, Edinburgh EH7 4BQ', telefono: '+44 131 226 3631 · emergencies +44 7713 159591 · consolato.edimburgo@esteri.it', web: 'consedimburgo.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Honorary Consulate of Italy in Belfast', cosa: 'By appointment only, Friday 14:30-17:30. Out of hours call Edinburgh', indirizzo: '72 University Street, Belfast BT7 1HB', telefono: '+44 7747 830654', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: "St James's Hospital", cosa: 'Dublin, emergency department', indirizzo: "James's Street, Dublin 8, D08 NHY1", telefono: '+353 1 410 3000', stato: 'ufficiale', fonti: ['vs-irl', 'hse-james'] },
      { nome: 'Mater Misericordiae University Hospital', cosa: 'North Dublin, emergency department', indirizzo: 'Eccles Street, Dublin 7', telefono: '+353 1 803 2000', stato: 'ufficiale', fonti: ['vs-irl'] },
      { nome: 'Cork University Hospital', cosa: 'Cork, adult emergency department', indirizzo: 'Wilton Road, Cork T12 DC4A', telefono: 'Emergency department +353 21 492 0200', stato: 'ufficiale', fonti: ['cuh', 'hse-cuh'] },
      { nome: 'University Hospital Kerry', cosa: 'Tralee, the nearest emergency department to Killarney and Dingle', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 112.', fonti: [] },
      { nome: 'University Hospital Galway', cosa: 'Galway, emergency department open 24 hours', indirizzo: 'Newcastle Road, Galway H91 YR71', telefono: '+353 91 524222 (switchboard)', stato: 'ufficiale', fonti: ['gov-ie-med'] },
      { nome: 'Altnagelvin Area Hospital', cosa: 'Derry/Londonderry, emergency department open 24 hours', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 999.', fonti: ['ni-ed'] },
      { nome: 'Causeway Hospital', cosa: 'Coleraine, the nearest emergency department to the Antrim coast, open 24 hours', stato: 'ufficiale', avviso: 'Address and phone number not checked: in an emergency call 999.', fonti: ['ni-ed'] },
      { nome: 'Royal Victoria Hospital', cosa: 'Belfast, emergency department open 24 hours', stato: 'ufficiale', avviso: 'Phone number not checked; the Belfast Trust switchboard given in a 2019 guide is +44 28 9024 0503.', fonti: ['ni-ed'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Entry and transport',
      voci: [
        { nome: 'GOV.UK ETA', cosa: 'The only official website for the ETA, besides the UK ETA app', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
        { nome: 'Shannon Ferries', cosa: 'Tarbert-Killimer ferry, timetables and tickets', telefono: '+353 65 905 3124', web: 'shannonferries.com', stato: 'non-provato', fonti: ['ferry'] },
        { nome: 'nidirect', cosa: 'Driving rules and healthcare in Northern Ireland', web: 'nidirect.gov.uk', stato: 'ufficiale', fonti: ['ni-drive'] },
      ],
    },
    {
      gruppo: 'Attractions',
      voci: [
        { nome: 'Heritage Ireland (OPW)', cosa: 'Kilmainham, Glendalough, Kilkenny Castle, Cashel, Charles Fort, Heritage Card', web: 'heritageireland.ie', stato: 'ufficiale', fonti: ['hc'] },
        { nome: 'Visit Trinity', cosa: 'Book of Kells: the only official seller', web: 'visittrinity.ie', stato: 'ufficiale', fonti: ['trinity'] },
        { nome: 'Cliffs of Moher Experience', cosa: 'Online tickets with the off-peak slots', web: 'cliffsofmoher.ie', stato: 'ufficiale', fonti: ['cliffs'] },
        { nome: 'National Trust', cosa: "Giant's Causeway and Carrick-a-Rede", web: 'nationaltrust.org.uk', stato: 'ufficiale', fonti: ['nt-causeway', 'nt-carrick'] },
        { nome: 'Titanic Belfast', cosa: 'Timed tickets', web: 'titanicbelfast.com', stato: 'ufficiale', fonti: ['titanic'] },
        { nome: 'Discover Northern Ireland, peace tourism', cosa: 'List of mural and peace wall tours', web: 'discovernorthernireland.com', stato: 'ufficiale', fonti: ['peace'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights from Italy to Dublin' },
      { voce: 'ETA for Northern Ireland', costo: '£20 per person' },
      { voce: 'Airport-centre coach', costo: 'about €8-10 each way' },
      { voce: 'Rental car, 10 days, with cover for the north', nota: 'plus fuel, about 1,500 km' },
      { voce: 'Tarbert-Killimer ferry', nota: 'car fare on the website' },
      { voce: 'Book of Kells', costo: 'from €19', nota: 'with the Old Library; the Experience from €21.50' },
      { voce: 'Kilmainham Gaol', costo: '€8' },
      { voce: 'Glendalough, Kilkenny Castle, Cashel, Charles Fort', costo: '€5 + 8 + 8 + 5', nota: 'or Heritage Card €40' },
      { voce: 'Muckross House', costo: '€9' },
      { voce: 'Cliffs of Moher', costo: '€15 at the ticket office', nota: 'less online off-peak' },
      { voce: 'Kylemore Abbey', nota: 'price on the website' },
      { voce: 'Museum of Free Derry', costo: '£10' },
      { voce: "Dunluce, Giant's Causeway, Carrick-a-Rede", costo: '£6 + 15 + 15' },
      { voce: 'Mural tour', nota: 'depends on the operator' },
      { voce: 'Titanic Belfast', costo: '£24.95 online' },
      { voce: 'Accommodation, 11 nights', nota: 'July and August the most expensive; Dublin the most expensive stop' },
      { voce: 'Meals and pubs' },
    ],
    nota: 'Official 2026 prices per adult. Where there is no figure, there is no verified data.',
    cambio: 'Reference exchange rate: €1 = £0.834 (ECB, 2 Dec 2026). £10 is about €12; the tickets in the north (about £75 in all) come to about €90.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (the ID card is not enough for the north)', 'ETA linked to the passport', 'EHIC (TEAM) and travel insurance policy', 'Driving licence and the driver’s credit card', 'Rental confirmation with cover for the United Kingdom', 'Bookings for Kilmainham, Book of Kells, Carrick-a-Rede and Titanic', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Waterproof jacket with a hood', 'Fleece or jumper, even in summer', 'Waterproof hiking shoes for Glendalough, Connemara and the Causeway', 'Hat and light gloves for the windy cliffs'] },
    { gruppo: 'Car and tech', voci: ['Adapter for type G sockets', 'Phone holder and cable', 'Offline maps of Kerry, Dingle and Connemara', 'Some euros and pounds in cash', 'Power bank'] },
  ],
  lingua: {
    nome: 'English, and the Irish on the signs',
    pronuncia: 'The practical phrases are in English, with the situation they are for on the left. In the Gaeltacht (Dingle, part of Connemara) signs may be in Irish only: next to the words there is a rough pronunciation spelled the Italian way (vowels as in Italian, «cia» sounds like «cha», «gh» is a hard g, the accent marks the stressed syllable).',
  },
  frasario: [
    ...frasarioSenzaInGiro,
    {
      gruppo: 'Irish on the signs',
      frasi: [
        { it: 'City centre', loc: 'An Lár', nota: 'an lar, on buses and at junctions' },
        { it: 'Welcome', loc: 'Fáilte', nota: 'fàl-cia' },
        { it: 'Men · Women (toilets)', loc: 'Fir · Mná', nota: 'careful: Mná, which looks like «men», means women' },
        { it: 'Give way', loc: 'Géill slí', nota: 'ghéil slì' },
        { it: 'Slow down', loc: 'Go mall', nota: 'go mal' },
        { it: 'Police', loc: 'Gardaí', nota: 'gàr-di, the police of the Republic' },
        { it: 'Thank you', loc: 'Go raibh maith agat', nota: 'go rò mà agat' },
        { it: 'Cheers! (at the pub)', loc: 'Sláinte', nota: 'slàun-cia' },
        { it: 'Dingle', loc: 'An Daingean', nota: 'an dàng-an' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'one' },
    { it: '2', loc: 'two' },
    { it: '3', loc: 'three' },
    { it: '5', loc: 'five' },
    { it: '10', loc: 'ten' },
    { it: '20', loc: 'twenty' },
    { it: '50', loc: 'fifty' },
    { it: '100', loc: 'one hundred' },
    { it: '€8.50', loc: 'eight euro fifty', nota: 'in the south' },
    { it: '£2.50', loc: 'two pounds fifty', nota: 'in the north; £1 = 100 pence' },
    { it: '30 mph', loc: 'thirty miles an hour', nota: 'about 50 km/h' },
  ],
  pagineSito: [
    { titolo: 'The trip: The two Irelands in 12 days', path: '/viaggi/irlanda-due-irlande' },
    { titolo: 'Ireland, the country page', path: '/destinazioni/irlanda' },
    { titolo: 'Northern Ireland, the country page', path: '/destinazioni/irlanda-del-nord' },
    { titolo: 'Dublin', path: '/destinazioni/irlanda/dublino' },
    { titolo: 'Ring of Kerry and Dingle', path: '/destinazioni/irlanda/ring-of-kerry-dingle' },
    { titolo: 'Cliffs of Moher and the Burren', path: '/destinazioni/irlanda/cliffs-of-moher-burren' },
    { titolo: 'Causeway Coastal Route', path: '/destinazioni/irlanda-del-nord/causeway-coastal-route' },
    { titolo: 'Belfast', path: '/destinazioni/irlanda-del-nord/belfast' },
  ],
  nonVerificato: [
    'Kylemore Abbey price (the official website does not respond to automated checks)',
    'Car fare and timetables of the Tarbert-Killimer ferry (published month by month)',
    'Car rental prices and the surcharge for the United Kingdom',
    '2026 online prices for the Cliffs of Moher: only the 2026 ticket office price and the 2027 price list were checked',
    'Addresses and phone numbers of the emergency departments in Tralee, Derry, Coleraine and Belfast',
    'Whether the EHIC exempts you from the €100 HSE emergency department charge without a GP referral',
    'Prices of mural tours in Belfast',
    'Names of accommodation and restaurants: not noted on the trip',
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices and opening hours change every season: before paying, always check the official source.',
  fonti: [
    { id: 'vs-irl', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Ireland country page (updated 6 Oct 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/IRL' },
    ...fontiUK,
    { id: 'ni-drive', titolo: 'nidirect, driving in Northern Ireland', url: 'https://www.nidirect.gov.uk/articles/driving-northern-ireland' },
    { id: 'ni-speed', titolo: 'nidirect, speed limits', url: 'https://www.nidirect.gov.uk/articles/speed-limits-and-penalties-breaking-them' },
    { id: 'ni-ed', titolo: 'nidirect, emergency departments and waiting times', url: 'https://www.nidirect.gov.uk/articles/emergency-department-waiting-times' },
    { id: 'hse', titolo: 'HSE, find an emergency department', url: 'https://www.hse.ie/services/find-urgent-emergency-care/' },
    { id: 'hse-james', titolo: "HSE, St James's Hospital Emergency Department", url: 'https://www.hse.ie/services/find-urgent-emergency-care/st-jamess-hospital-dublin-emergency-department/' },
    { id: 'hse-cuh', titolo: 'HSE, Cork University Hospital Emergency Department', url: 'https://www.hse.ie/services/find-urgent-emergency-care/cork-university-hospital-emergency-department/' },
    { id: 'cuh', titolo: 'Cork University Hospital, Emergency Medicine', url: 'https://cuh.hse.ie/our-services/our-specialities-a-z/emergency-medicine-trauma' },
    { id: 'gov-ie-med', titolo: 'GOV.UK, Ireland: list of medical facilities', url: 'https://www.gov.uk/government/publications/ireland-list-of-medical-facilitiespractitioners/ireland-doctors' },
    { id: 'hc', titolo: 'Heritage Ireland, OPW Heritage Card', url: 'https://heritageireland.ie/visit/heritage-card/' },
    { id: 'trinity', titolo: 'Visit Trinity, Book of Kells Experience', url: 'https://www.visittrinity.ie/' },
    { id: 'kilmainham', titolo: 'Heritage Ireland, Kilmainham Gaol', url: 'https://heritageireland.ie/places-to-visit/kilmainham-gaol/' },
    { id: 'museum', titolo: 'National Museum of Ireland, Archaeology', url: 'https://www.museum.ie/en-IE/Museums/Archaeology' },
    { id: 'glendalough', titolo: 'Heritage Ireland, Glendalough Visitor Centre', url: 'https://heritageireland.ie/places-to-visit/glendalough-visitor-centre/' },
    { id: 'canice', titolo: "St Canice's Cathedral", url: 'https://www.stcanicescathedral.ie' },
    { id: 'kilkenny', titolo: 'Heritage Ireland, Kilkenny Castle', url: 'https://heritageireland.ie/places-to-visit/kilkenny-castle/' },
    { id: 'cashel', titolo: 'Heritage Ireland, Rock of Cashel', url: 'https://heritageireland.ie/places-to-visit/rock-of-cashel/' },
    { id: 'englishmarket', titolo: 'The English Market, Cork', url: 'https://www.englishmarket.ie' },
    { id: 'charlesfort', titolo: 'Heritage Ireland, Charles Fort', url: 'https://heritageireland.ie/places-to-visit/charles-fort/' },
    { id: 'muckross', titolo: 'Muckross House', url: 'https://www.muckross-house.ie' },
    { id: 'blasket', titolo: 'Heritage Ireland, The Blasket Centre', url: 'https://heritageireland.ie/places-to-visit/the-blasket-centre/' },
    { id: 'ferry', titolo: 'Shannon Ferries, Tarbert-Killimer', url: 'https://www.shannonferries.com/' },
    { id: 'cliffs', titolo: 'Cliffs of Moher, admission rates', url: 'https://www.cliffsofmoher.ie/admission-rates/' },
    { id: 'connemara', titolo: 'Connemara National Park', url: 'https://www.connemaranationalpark.ie' },
    { id: 'kylemore', titolo: 'Kylemore Abbey', url: 'https://www.kylemoreabbey.com' },
    { id: 'freederry', titolo: 'Museum of Free Derry', url: 'https://museumoffreederry.org/' },
    { id: 'dunluce', titolo: 'Discover Northern Ireland, Dunluce Castle', url: 'https://discovernorthernireland.com/things-to-do/dunluce-castle-p675011' },
    { id: 'nt-causeway', titolo: "National Trust, Giant's Causeway", url: 'https://www.nationaltrust.org.uk/visit/northern-ireland/giants-causeway' },
    { id: 'nt-carrick', titolo: 'National Trust, Carrick-a-Rede', url: 'https://www.nationaltrust.org.uk/visit/northern-ireland/carrick-a-rede' },
    { id: 'peace', titolo: 'Discover Northern Ireland, peace tourism', url: 'https://discovernorthernireland.com/things-to-do/peace-tourism/' },
    { id: 'titanic', titolo: 'Titanic Belfast', url: 'https://www.titanicbelfast.com' },
    { id: 'cityhall', titolo: 'Belfast City Council, City Hall', url: 'https://www.belfastcity.gov.uk/cityhall' },
  ],
}
