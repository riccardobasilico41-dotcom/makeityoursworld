import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/canada-itinerario.ts.
 *
 * PDF guide «Eastern Canada in 16 days». The story comes from
 * src/content/viaggi/80-canada-itinerario.md; documents, embassy,
 * consulates, hospitals, prices and contacts were checked on the web on
 * 2 Nov 2026 (Viaggiare Sicuri, canada.ca, official websites of the attractions)
 * and point to the sources at the end of the file.
 *
 * The day pages group several days in the same place (`fino` field).
 * Distances and times: OSRM on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Nominatim).
 */

export const guidaCanada: Guida = {
  slug: 'canada-itinerario',
  tripSlug: 'canada-itinerario',
  paese: 'Canada',
  titolo: 'Eastern Canada',
  sottotitolo: 'Sixteen days on the road from Toronto to Tadoussac: Niagara, the Thousand Islands, Ottawa, Montréal, Québec and the whales of the St. Lawrence. Roads, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'We toured Eastern Canada by car, with friends, in a rented pick-up collected in Toronto and dropped off in Montréal. We found the roads good and wide: the route follows Lake Ontario and then the St. Lawrence as far as the Saguenay fjord.',
    'Here you will find the legs with kilometres and times, addresses, opening hours and prices of the places, the driving rules that catch you out, the 407 tolls and the numbers to keep in your pocket, from the consulate to the hospitals.',
    'I rechecked everything in November 2026. Several attractions are seasonal (the Niagara boat, the whale cruises, Fort Henry): before you leave, check the dates on the official websites.',
  ],
  cosaInPiu: [
    'Every leg with kilometres and driving times, every place with opening hours, ticket and a QR code for Google Maps',
    'eTA, driving licence, one-way rental, 407 ETR and the driving rules of Ontario and Québec',
    'Embassy in Ottawa and consulates in Toronto and Montréal with their emergency mobiles, hospitals city by city',
    'Correct 2026 prices: CN Tower 47 CAD, Journey Behind the Falls 33 CAD',
    'Budget, packing list, Québec French phrasebook',
  ],
  tappe: [
    { nome: 'Toronto', gps: [43.64471, -79.38014], giorno: 'Days 1-2', etichetta: 'sinistra' },
    { nome: 'Niagara Falls', gps: [43.07944, -79.07899], giorno: 'Days 3-4', etichetta: 'sotto' },
    { nome: 'Niagara-on-the-Lake', gps: [43.25561, -79.07233], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Gananoque · Thousand Islands', gps: [44.33527, -76.16466], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Kingston', gps: [44.23088, -76.45902], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Ottawa', gps: [45.42284, -75.70306], giorno: 'Days 6-7', etichetta: 'sinistra' },
    { nome: 'Mont-Tremblant', gps: [46.11588, -74.58914], giorno: 'Day 8', etichetta: 'sinistra' },
    { nome: 'Montréal', gps: [45.50444, -73.55599], giorno: 'Days 9-10 · Days 15-16', etichetta: 'destra' },
    { nome: 'Québec', gps: [46.81182, -71.20514], giorno: 'Days 11-12', etichetta: 'sinistra' },
    { nome: 'Baie-Saint-Paul', gps: [47.44434, -70.50545], giorno: 'Day 13', etichetta: 'sinistra' },
    { nome: 'Tadoussac', gps: [48.14334, -69.71746], giorno: 'Days 13-14', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Toronto',
      paginaSito: '/destinazioni/canada/toronto',
      racconto:
        'From Pearson into the centre on the UP Express, and in the evening a walk along the Harbourfront. On the second day the CN Tower in the morning, lunch at St. Lawrence Market, the Distillery District, Kensington Market and the ferry to the Toronto Islands for the skyline at sunset. You pick up the car on the third day.',
      tratte: [{ da: 'Pearson Airport', a: 'Union Station', km: 31, minuti: 32, mezzo: 'UP Express train', nelMioViaggio: 'about 25 minutes by train' }],
      luoghi: [
        { nome: 'CN Tower', indirizzo: '290 Bremner Blvd, Toronto', biglietto: 'Timed entry (Main Observation Level) 47 CAD plus taxes', web: 'cntower.ca', gps: [43.64256, -79.38709], nota: 'Reduced hours on some dates in November and December: check the website.', fonti: ['cntower', 'osm'] },
        { nome: 'Union Station', indirizzo: '65 Front St W (140 Bay St)', gps: [43.64471, -79.38014], nota: 'Arrival point of the UP Express from the airport.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Toronto, around Union Station and the waterfront (hotel name not recorded). Parking at downtown hotels is paid separately.',
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Niagara Falls',
      paginaSito: '/destinazioni/canada/niagara',
      racconto:
        'Once we had the pick-up, an hour and a half to the falls. The Voyage to the Falls boat is the way of seeing them we liked best: you go into the mist of the Horseshoe Falls in a red poncho and get wet anyway. The next day the helicopter, beautiful and spectacular but less so than the boat, and in the afternoon the Niagara Parkway to Niagara-on-the-Lake.',
      tratte: [
        { da: 'Toronto', a: 'Niagara Falls (Table Rock)', km: 131, minuti: 100, nelMioViaggio: 'about an hour and a half' },
        { da: 'Niagara Falls', a: 'Niagara-on-the-Lake (Niagara Parkway)', km: 24, minuti: 31 },
      ],
      luoghi: [
        { nome: 'Niagara City Cruises, Voyage to the Falls', web: 'niagaracitycruises.com', nota: 'Season from spring to autumn (in 2026 it opened on 1 May). Official prices and dates to be checked on the website.', fonti: ['ncc'] },
        { nome: 'Journey Behind the Falls (Table Rock)', indirizzo: '6650 Niagara Parkway, Niagara Falls ON', biglietto: 'Adults 33.00, children aged 3-12 21.50, under 2 free', web: 'niagaraparks.com', gps: [43.07944, -79.07899], fonti: ['jbtf', 'osm'] },
        { nome: 'Niagara Helicopters', orari: 'Every day from 09:00 to sunset, with good visibility; no booking', telefono: '+1 905 357 5672', web: 'niagarahelicopters.com', nota: 'Flight of about 9 minutes. I spent around 200 dollars each, roughly.', fonti: ['heli'] },
        { nome: 'Niagara-on-the-Lake', gps: [43.25561, -79.07233], nota: '19th-century town and icewine wineries.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Two nights in Niagara Falls: Fallsview for the view, Lundy\'s Lane to spend less.',
      nota: 'Parking near the falls is expensive: leave the car at the hotel and use the WEGO shuttles.',
    },
    {
      numero: 5,
      titolo: 'The Thousand Islands',
      paginaSito: '/destinazioni/canada/mille-isole',
      racconto:
        'The longest transfer stage, four hours along Lake Ontario to Gananoque, where the St. Lawrence breaks up into almost two thousand islands. A cruise in the afternoon, or the Thousand Islands Parkway by car.',
      tratte: [{ da: 'Niagara-on-the-Lake', a: 'Gananoque', km: 413, minuti: 296, nelMioViaggio: 'about 4 hours' }],
      luoghi: [
        { nome: 'Gananoque Boat Line (City Experiences)', telefono: '+1 855 647 9710', web: 'cityexperiences.com/gananoque', gps: [44.33527, -76.16466], nota: '1-hour cruises (from Gananoque or Ivy Lea), 3-hour and 5-hour cruises with a stop at Boldt Castle. To go ashore at Boldt Castle, on the American side, you need the documents to enter the United States. Prices and season to be checked.', fonti: ['gbl', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Gananoque, motels and B&Bs.',
    },
    {
      numero: 6,
      fino: 7,
      titolo: 'Kingston and Ottawa',
      paginaSito: '/destinazioni/canada/ottawa',
      racconto:
        'Kingston, the first capital of the united Province of Canada, with Fort Henry on the hill. Then Ottawa in a couple of hours. The seventh day on foot: Parliament Hill, the Rideau Canal locks, the ByWard Market and a big museum, the National Gallery or the Museum of History in Gatineau.',
      tratte: [
        { da: 'Gananoque', a: 'Fort Henry (Kingston)', km: 32, minuti: 30 },
        { da: 'Kingston', a: 'Ottawa', km: 194, minuti: 144, nelMioViaggio: 'about 2 hours' },
      ],
      luoghi: [
        { nome: 'Fort Henry', indirizzo: 'Fort Henry Dr, Kingston', web: 'forthenry.com', gps: [44.23088, -76.45902], nota: 'Open in season (May to September according to my plan); in October 2026 there was Fort Fright. Prices to be checked.', fonti: ['forthenry', 'osm'] },
        { nome: 'Parliament Hill', indirizzo: 'Wellington St, Ottawa', gps: [45.42284, -75.70306], nota: 'The Centre Block is closed for restoration; free guided tours of the other buildings are booked online at visit.parl.ca.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ottawa, ByWard Market or downtown, two nights.',
      nota: 'Gatineau, across the bridge, is already Québec: from there the road signs are in French only.',
    },
    {
      numero: 8,
      titolo: 'Mont-Tremblant and the Laurentides',
      paginaSito: '/destinazioni/canada/mont-tremblant',
      racconto:
        'Hills of forests and lakes north of Montréal. Mont-Tremblant is a ski resort with a pedestrian village of colourful houses; in summer and autumn the gondola goes up to the summit.',
      tratte: [{ da: 'Ottawa', a: 'Mont-Tremblant', km: 155, minuti: 133, nelMioViaggio: 'about 2 hours' }],
      luoghi: [{ nome: 'Mont-Tremblant', gps: [46.11588, -74.58914], nota: 'Prices of the gondola and the Parc national not verified. On autumn weekends book early or sleep in the nearby villages.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Mont-Tremblant or nearby.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Montréal',
      paginaSito: '/destinazioni/canada/montreal',
      racconto:
        'Once there, the car stays at the hotel. On the first afternoon Vieux-Montréal and Notre-Dame Basilica, in the evening the Vieux-Port. The next day Mont Royal up to the Kondiaronk lookout, the Plateau, the wood-fired bagels of Mile End and the Marché Jean-Talon.',
      tratte: [{ da: 'Mont-Tremblant', a: 'Montréal, Vieux-Montréal', km: 133, minuti: 112, nelMioViaggio: 'about an hour and a half' }],
      luoghi: [
        { nome: 'Notre-Dame Basilica', indirizzo: '110 rue Notre-Dame Ouest, Montréal H2Y 1T1', telefono: '+1 514 842 2925', web: 'basiliquenotredame.ca', gps: [45.50444, -73.55599], nota: 'Paid entry. The Day & Night ticket with the AURA show starts at 43.50; the price of the visit alone is on the website.', fonti: ['notredame', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Montréal, Vieux-Montréal or the Plateau, two nights.',
      nota: 'On the whole island of Montréal turning right on a red light is prohibited.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Québec, Montmorency and Île d\'Orléans',
      paginaSito: '/destinazioni/canada/quebec',
      racconto:
        'Less than three hours along the St. Lawrence to the walled city. In the afternoon the Terrasse Dufferin below the Château Frontenac and the lower town of Petit-Champlain. The next day Montmorency Falls, 83 metres, and the loop around Île d\'Orléans among farms and cider makers.',
      tratte: [
        { da: 'Montréal', a: 'Québec (Château Frontenac)', km: 251, minuti: 207, nelMioViaggio: '2 hours 45 to 3 hours' },
        { da: 'Québec', a: 'Chute Montmorency', km: 14, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Château Frontenac and Terrasse Dufferin', indirizzo: '1 rue des Carrières, Québec', gps: [46.81182, -71.20514], fonti: ['osm'] },
        { nome: 'Parc de la Chute-Montmorency (Sépaq)', gps: [46.89075, -71.14774], nota: 'Paid parking and cable car; fares not verified.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Québec, inside the walls or just outside with parking, two nights.',
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Charlevoix and Tadoussac',
      paginaSito: '/destinazioni/canada/charlevoix-tadoussac',
      racconto:
        'Baie-Saint-Paul, galleries and cheese makers, then Route 362 high above the river to La Malbaie and the free ferry to Tadoussac. On the fourteenth day the whale cruise at the mouth of the Saguenay: fin whales, humpbacks in the right weeks, and the belugas, which live here all year round.',
      tratte: [
        { da: 'Montmorency', a: 'Baie-Saint-Paul', km: 83, minuti: 75 },
        { da: 'Baie-Saint-Paul', a: 'Tadoussac (ferry included)', km: 123, minuti: 121 },
      ],
      luoghi: [
        { nome: 'Baie-Sainte-Catherine-Tadoussac ferry', web: 'traversiers.com', nota: 'Free, runs all day. Timetables only as a PDF on the website.', fonti: ['traghetto'] },
        { nome: 'Croisières AML, whale cruise', telefono: '+1 866 856 6668', web: 'croisieresaml.com', gps: [48.14334, -69.71746], nota: 'About 3-3.5 hours depending on tide and sea. Departures also from Baie-Sainte-Catherine, without taking the ferry. 2026 price and season dates to be checked.', fonti: ['aml', 'osm'] },
      ],
      mangiare: [],
      dormire: 'One or two nights in Tadoussac, in an auberge or motel. In July and August places run out early.',
      nota: 'If you get seasick, you can watch the whales from land at Cap-de-Bon-Désir, a little east of Tadoussac.',
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Back to Montréal and departure',
      racconto:
        'The longest driving day: back through Charlevoix and along the St. Lawrence to Montréal, five and a half hours without stops. If your flight is the following evening, you can break the journey in Québec. Car drop-off and flight from Montréal-Trudeau.',
      tratte: [
        { da: 'Tadoussac', a: 'Montréal', km: 471, minuti: 400, nelMioViaggio: 'about 5 and a half hours' },
        { da: 'Montréal, downtown', a: 'Montréal-Trudeau Airport (YUL)', km: 20, minuti: 24 },
      ],
      luoghi: [{ nome: 'Montréal-Trudeau Airport', gps: [45.46873, -73.74249], nota: 'Returning the car here saves you a taxi. Three hours before international flights.', fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Montréal on the last night.',
    },
  ],
  mappa: {
    percorso: ['Toronto', 'Niagara Falls', 'Niagara-on', 'Gananoque', 'Kingston', 'Ottawa', 'Mont-Tremblant', 'Montréal', 'Québec', 'Baie-Saint-Paul', 'Tadoussac'],
    ritorno: ['Tadoussac', 'Montréal'],
    legenda: 'Solid line: outward route from Toronto to Tadoussac. Dashed line: return to Montréal along the St. Lawrence.',
    notaTempi: 'Times estimated without traffic (OSRM on OpenStreetMap). Rush hours in Toronto and Montréal and summer roadworks add a lot.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'Valid for at least the whole length of your stay.', fonti: ['vs'] },
        { voce: 'eTA', valore: 'Required for anyone arriving by air, even just in transit. 7 CAD, only on canada.ca; valid for 5 years or until your passport expires. The passport number must be the same one used at check-in. Beware of unofficial websites.', fonti: ['eta', 'vs'] },
        { voce: 'Driving licence', valore: 'In Ontario a foreign licence is enough for up to three months, in Québec for up to six. The international permit is not compulsory but some rental companies ask for it.' },
        { voce: 'Insurance', valore: 'Medical care for foreigners has to be paid for and costs a lot: get a policy with a high limit.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'One-way rental', valore: 'Dropping the car off in another province almost always costs a surcharge: ask for it in the quote.' },
        { voce: '407 ETR', valore: 'Around Toronto the 407 has electronic tolls: without a transponder the plate is photographed and the bill comes through the rental company with its fees. Set «avoid tolls»: the 401 is free.' },
        { voce: 'Rules', valore: 'Right turn on red allowed in Ontario, prohibited on the island of Montréal. Never overtake a stopped school bus with its lights on. In Québec winter tyres are compulsory from 1 December to 15 March.' },
        { voce: 'Road conditions', valore: 'Dial 511.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Canadian dollar (CAD). On 30 October 2026 €1 was worth 1.56 CAD.', fonti: ['cambio'] },
        { voce: 'Taxes', valore: 'Displayed prices almost never include taxes: in Ontario the HST is 13%, in Québec about 15%.' },
        { voce: 'Tips', valore: '15-20% at restaurants, often suggested on the card terminal.' },
      ],
    },
    {
      titolo: 'Phone, electricity, time',
      righe: [
        { voce: 'Time zone', valore: 'Ontario and Québec are six hours behind Italian time; Manitoba (Churchill) seven.', fonti: ['vs'] },
        { voce: 'Dialling codes', valore: 'From Italy 001; to call Italy 011 39.', fonti: ['vs'] },
        { voce: 'Electricity', valore: '120 V, type A and B sockets: Italian plugs need an adapter.' },
        { voce: 'Safety', valore: 'Viaggiare Sicuri (Italian Foreign Ministry) recommends normal precautions. In winter, check the weather.', fonti: ['vs'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Police, ambulance, fire brigade', valore: '911', fonti: ['vs'] },
      { voce: 'Road conditions', valore: '511', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Embassy of Italy in Ottawa', cosa: 'Also covers eastern Ontario (Thousand Islands, Kingston)', indirizzo: '275 Slater Street, 21st floor, Ottawa ON K1P 5H9', telefono: '+1 613 232 2401 · emergencies +1 613 796 2283 · ambasciata.ottawa@esteri.it', web: 'ambottawa.esteri.it', stato: 'ufficiale', fonti: ['vs', 'amb-ottawa'] },
      { nome: 'Consulate General of Italy in Toronto', cosa: 'Ontario and Manitoba (Churchill too); public by appointment', indirizzo: '136 Beverley Street, Toronto ON M5T 1Y5', telefono: '+1 416 977 1566 · emergencies +1 416 456 3355 · toronto.consolato@esteri.it', web: 'constoronto.esteri.it', stato: 'ufficiale', fonti: ['vs', 'cg-toronto'] },
      { nome: 'Consulate General of Italy in Montréal', cosa: 'Québec', indirizzo: '3489 Drummond Avenue, Montréal QC H3G 1X6', telefono: '+1 514 849 8351 · emergencies +1 514 240 9991 · consolato.montreal@esteri.it', web: 'consmontreal.esteri.it', stato: 'ufficiale', avviso: 'The Embassy website gives a different number (+1 438 229 4359): use the Consulate\'s, confirmed by Viaggiare Sicuri.', fonti: ['vs', 'cg-montreal'] },
    ],
    ospedali: [
      { nome: 'Toronto General Hospital', cosa: 'Toronto, emergency department at 190 Elizabeth St', indirizzo: '200 Elizabeth St, Toronto', telefono: '+1 416 340 4800', stato: 'ufficiale', avviso: 'Viaggiare Sicuri also gives +1 416 340 3111.', fonti: ['tgh', 'vs'] },
      { nome: 'Niagara Health, Niagara Falls Site', cosa: 'Niagara Falls', indirizzo: '5546 Portage Rd, Niagara Falls ON L2E 6X2', telefono: '+1 905 378 4647', stato: 'ufficiale', fonti: ['niagara-h'] },
      { nome: 'The Ottawa Hospital, Civic Campus', cosa: 'Ottawa', indirizzo: '1053 Carling Ave, Ottawa', telefono: '+1 613 722 7000', stato: 'ufficiale', fonti: ['ottawa-h', 'vs'] },
      { nome: 'CHUM', cosa: 'Montréal, emergency department in Pavillon D', indirizzo: '1001 rue Sanguinet, Montréal H2X 1R6', telefono: '+1 514 890 8000', stato: 'ufficiale', fonti: ['chum', 'vs'] },
      { nome: 'Montreal General Hospital', cosa: 'Montréal', telefono: '+1 514 934 1934 · emergencies +1 514 934 8090', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Hôtel-Dieu de Québec (CHU de Québec)', cosa: 'Québec, open 24 hours', indirizzo: '11 côte du Palais, Québec G1R 2J6', telefono: '+1 418 525 4444 (main line)', stato: 'ufficiale', fonti: ['hdq'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Attractions and transport',
      voci: [
        { nome: 'Niagara Parks', cosa: 'Journey Behind the Falls, WEGO shuttles', web: 'niagaraparks.com', stato: 'ufficiale', fonti: ['jbtf'] },
        { nome: 'Société des traversiers du Québec', cosa: 'Free Baie-Sainte-Catherine-Tadoussac ferry', web: 'traversiers.com', stato: 'ufficiale', fonti: ['traghetto'] },
        { nome: 'Croisières AML', cosa: 'Whale cruises from Tadoussac and Baie-Sainte-Catherine', telefono: '+1 866 856 6668', web: 'croisieresaml.com', stato: 'non-provato', fonti: ['aml'] },
      ],
    },
    {
      gruppo: 'Churchill extension (not done by me)',
      nota: 'Polar bears can be seen from mid-October to mid-November. No road reaches Churchill: flight from Winnipeg or VIA Rail train. Prices not published or not verified: ask for a quote.',
      voci: [
        { nome: 'Frontiers North', cosa: 'Tundra Buggy, day trips and packages', telefono: '+1 800 663 9832 · +1 204 949 2050', web: 'frontiersnorth.com', stato: 'non-provato', fonti: ['frontiers'] },
        { nome: 'Great White Bear Tours', cosa: 'Polar Rover, Tundra Lodge, packages', indirizzo: '174 Kelsey Blvd, Churchill MB R0B 0E0', telefono: '+1 866 262 6202', web: 'greatwhitebeartours.com', stato: 'non-provato', fonti: ['gwbt'] },
        { nome: 'Calm Air', cosa: 'Winnipeg-Churchill flights', telefono: '+1 800 839 2256', web: 'calmair.com', stato: 'non-provato', fonti: ['calmair'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Toronto, return from Montréal' },
      { voce: 'eTA', costo: '7 CAD' },
      { voce: 'Rental pick-up and one-way surcharge' },
      { voce: 'Fuel, about 1,900-2,000 km' },
      { voce: 'CN Tower', costo: '47 CAD + taxes' },
      { voce: 'Voyage to the Falls', costo: 'about 48 CAD + HST', nota: 'price from resellers' },
      { voce: 'Journey Behind the Falls', costo: '33 CAD' },
      { voce: 'Helicopter over Niagara', costo: 'around $200', nota: 'roughly, on my trip' },
      { voce: 'Whale cruise in Tadoussac' },
      { voce: 'Hotels, 15 nights' },
      { voce: 'Meals, taxes and tips' },
    ],
    nota: 'The figures are official November 2026 fares or those from my trip. Taxes and tips add about a third to many bills.',
    cambio: 'Reference exchange rate: €1 = 1.56 CAD (ECB, 30 Oct 2026). For 10 CAD count on about €6.40.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport and eTA confirmation', 'Italian driving licence (and international permit if the rental company asks for it)', 'Driver\'s credit card', 'Health insurance policy', 'Documents for the USA if you go ashore at Boldt Castle', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Waterproof jacket for the boat and the whales', 'Fleece and layers for evenings on the St. Lawrence', 'Comfortable shoes', 'Hat and gloves if you go in autumn', 'Arctic clothing for Churchill'] },
    { gruppo: 'In the car', voci: ['Phone holder and cable', 'Sat nav set to «avoid tolls»', 'Offline maps of Québec', 'Cover for the luggage if the truck bed is open'] },
    { gruppo: 'Tech and health', voci: ['Adapter for type A/B sockets', 'Seasickness tablets', 'Insect repellent (summer)', 'Binoculars for the whales'] },
  ],
  lingua: {
    nome: 'Québec French',
    pronuncia: 'In Québec people speak French; the phrases are in standard French, which everyone understands. Alongside them, a few words typical of the region.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Good morning, hello', loc: 'Bonjour' },
        { it: 'Good evening', loc: 'Bonsoir' },
        { it: 'Thank you', loc: 'Merci' },
        { it: 'You\'re welcome', loc: 'Bienvenue', nota: 'in Québec this is the reply to thank you' },
        { it: 'Please', loc: 'S\'il vous plaît' },
        { it: 'Excuse me', loc: 'Excusez-moi' },
        { it: 'Do you speak English?', loc: 'Parlez-vous anglais?' },
      ],
    },
    {
      gruppo: 'Getting around and driving',
      frasi: [
        { it: 'Where is…?', loc: 'Où est…?' },
        { it: 'Fill it up, please', loc: 'Le plein, s\'il vous plaît' },
        { it: 'Parking', loc: 'Stationnement' },
        { it: 'Exit', loc: 'Sortie' },
        { it: 'Roadworks', loc: 'Travaux' },
        { it: 'Ferry', loc: 'Traversier' },
      ],
    },
    {
      gruppo: 'Eating out',
      frasi: [
        { it: 'The bill, please', loc: 'L\'addition, s\'il vous plaît' },
        { it: 'Breakfast · lunch · dinner', loc: 'Déjeuner · dîner · souper', nota: 'these are the names of the meals in Québec' },
        { it: 'Tap water', loc: 'De l\'eau du robinet' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'À l\'aide!' },
        { it: 'Call an ambulance', loc: 'Appelez une ambulance' },
        { it: 'Hospital', loc: 'Hôpital' },
        { it: 'Emergency department', loc: 'Urgence' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'un' },
    { it: '2', loc: 'deux' },
    { it: '3', loc: 'trois' },
    { it: '4', loc: 'quatre' },
    { it: '5', loc: 'cinq' },
    { it: '10', loc: 'dix' },
    { it: '20', loc: 'vingt' },
    { it: '50', loc: 'cinquante' },
    { it: '100', loc: 'cent' },
  ],
  pagineSito: [
    { titolo: 'The trip: Eastern Canada in 16 days', path: '/viaggi/canada-itinerario' },
    { titolo: 'Canada, country guide', path: '/destinazioni/canada' },
    { titolo: 'Niagara', path: '/destinazioni/canada/niagara' },
    { titolo: 'Charlevoix and Tadoussac', path: '/destinazioni/canada/charlevoix-tadoussac' },
    { titolo: 'Churchill and the polar bears', path: '/destinazioni/canada/churchill' },
  ],
  consultate: 'Consulted on 2 November 2026. Prices and seasons change every year: always check the official source before paying.',
  nonVerificato: [
    'Official 2026 price and dates of Voyage to the Falls and price of Niagara Helicopters',
    'Prices of the Thousand Islands cruises and of Croisières AML 2026',
    'Fort Henry, Mont-Tremblant gondola, Parc de la Chute-Montmorency: prices and season',
    '2026 407 ETR tolls',
    'Ottawa Parliament tours (the website does not respond to automated checks)',
    'Prices of Frontiers North, Calm Air and VIA Rail for Churchill',
    'Hotel names: not recorded in my documents',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Canada country page (updated 4 Jun 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CAN.json' },
    { id: 'eta', titolo: 'Government of Canada, eTA', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html' },
    { id: 'amb-ottawa', titolo: 'Embassy of Italy in Ottawa, emergency numbers', url: 'https://ambottawa.esteri.it/it/chi-siamo/numeri-di-emergenza/' },
    { id: 'cg-toronto', titolo: 'Consulate General of Italy in Toronto, contacts', url: 'https://constoronto.esteri.it/it/contatti/' },
    { id: 'cg-montreal', titolo: 'Consulate General of Italy in Montréal, emergencies', url: 'https://consmontreal.esteri.it/it/chi-siamo/numeri-di-emergenza/' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/CAD on 30 Oct 2026', url: 'https://api.frankfurter.dev/v1/latest?from=EUR&to=CAD' },
    { id: 'cntower', titolo: 'CN Tower, tickets', url: 'https://www.cntower.ca/plan-your-visit/tickets-and-hours/tickets' },
    { id: 'ncc', titolo: 'Niagara City Cruises', url: 'https://www.niagaracitycruises.com/' },
    { id: 'jbtf', titolo: 'Niagara Parks, Journey Behind the Falls', url: 'https://www.niagaraparks.com/visit/attractions/journey-behind-the-falls' },
    { id: 'heli', titolo: 'Niagara Helicopters', url: 'https://www.niagarahelicopters.com/' },
    { id: 'gbl', titolo: 'City Experiences, Gananoque', url: 'https://www.cityexperiences.com/gananoque/city-cruises/' },
    { id: 'forthenry', titolo: 'Fort Henry', url: 'https://www.forthenry.com/' },
    { id: 'notredame', titolo: 'Notre-Dame Basilica of Montréal', url: 'https://www.basiliquenotredame.ca/en' },
    { id: 'aml', titolo: 'Croisières AML, whale cruises', url: 'https://www.croisieresaml.com/en/our-cruises/whale-watching-boat-tours' },
    { id: 'traghetto', titolo: 'Société des traversiers du Québec, Tadoussac-Baie-Sainte-Catherine', url: 'https://www.traversiers.com/en/our-ferries/tadoussac-baie-sainte-catherine-ferry/fares/' },
    { id: 'frontiers', titolo: 'Frontiers North Adventures', url: 'https://www.frontiersnorth.com/' },
    { id: 'gwbt', titolo: 'Great White Bear Tours', url: 'https://www.greatwhitebeartours.com/' },
    { id: 'calmair', titolo: 'Calm Air', url: 'https://www.calmair.com/' },
    { id: 'tgh', titolo: 'UHN, Toronto General Hospital', url: 'https://www.uhn.ca/OurHospitals/TGH' },
    { id: 'niagara-h', titolo: 'HNHB Healthline, Niagara Falls Site', url: 'https://hnhbhealthline.ca/displayService.aspx?id=181955' },
    { id: 'ottawa-h', titolo: 'Champlain Healthline, Ottawa Hospital Civic', url: 'https://champlainhealthline.ca/displayService.aspx?id=210029' },
    { id: 'chum', titolo: 'Santé Québec, CHUM', url: 'https://sante.gouv.qc.ca/en/repertoire-ressources/ressource/?nofiche=1102474' },
    { id: 'hdq', titolo: 'Santé Québec, Hôtel-Dieu de Québec', url: 'https://sante.gouv.qc.ca/repertoire-ressources/ressource/?nofiche=461' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
  ],
}
