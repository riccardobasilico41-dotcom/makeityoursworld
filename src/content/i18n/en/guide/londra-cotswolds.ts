import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from '@/content/guide/types'

/**
 * English translation of src/content/guide/londra-cotswolds.ts.
 *
 * PDF guide «London and the Cotswolds in 8 days». The story comes from
 * src/content/viaggi/96-londra-cotswolds.md: the route is a practical proposal
 * built on places Rick knows; the first person stays only for his memories
 * (London as home, the master's at Kingston University and about a year in
 * London, driving on the left).
 *
 * Entry rules, embassy, consulates and hospitals checked on 2 Dec 2026 on
 * Viaggiare Sicuri, gov.uk, amblondra.esteri.it and the NHS websites. Attraction
 * prices from the official websites when reachable, otherwise from the site's
 * page (November 2026) and flagged in `nonVerificato`.
 *
 * The country sections (before you go, emergencies, phrasebook) are exported:
 * the Brighton and Seven Sisters guide and the other English-language UK and
 * Ireland guides reuse them.
 * Road distances: OSRM on OpenStreetMap. Trains: distance along the line, indicative times.
 * Coordinates: OpenStreetMap (Nominatim) and src/content/destinazioni/inghilterra.ts.
 */

/** Country sources, shared with the other guides to England. */
export const fontiPaeseUK: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), United Kingdom page (updated 20 Oct 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/GBR' },
  { id: 'eta', titolo: 'GOV.UK, Electronic travel authorisation (ETA)', url: 'https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta' },
  { id: 'amb', titolo: 'Embassy of Italy in London, emergency numbers', url: 'https://amblondra.esteri.it/it/chi-siamo/numeri-di-emergenza/' },
  { id: 'cg-londra', titolo: 'Consulate General of Italy in London', url: 'https://conslondra.esteri.it/' },
  { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/GBP 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=GBP' },
  { id: 'tfl-fare', titolo: 'Greater London Authority, MD3464 TfL fares from March 2026', url: 'https://www.london.gov.uk/md3464-march-2026-transport-london-fare-changes' },
  { id: 'patente', titolo: 'GOV.UK, driving in Great Britain with a non-GB licence', url: 'https://www.gov.uk/driving-nongb-licence' },
  { id: 'alcol', titolo: 'GOV.UK, drink-drive limits', url: 'https://www.gov.uk/drink-drive-limit' },
  { id: 'st-thomas', titolo: 'Guy\'s and St Thomas\' NHS, St Thomas\' Hospital', url: 'https://www.guysandstthomas.nhs.uk/st-thomas-hospital' },
  { id: 'nationalrail', titolo: 'National Rail, times and tickets', url: 'https://www.nationalrail.co.uk/' },
  { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
]

export const primaDiPartireUK: SezioneTesto[] = [
  {
    titolo: 'Documents and entry',
    righe: [
      { voce: 'Passport', valore: 'For Italian citizens a passport is required, valid for the whole stay. The ID card is only valid in a few cases, such as people with settled status (EU Settlement Scheme).', fonti: ['vs'] },
      { voce: 'ETA', valore: 'Mandatory for Italians, children included: one per person. It costs £20 from 8 Apr 2026 and is applied for only on gov.uk or with the official UK ETA app, linked to the passport you travel with. It is valid for several trips of up to 6 months each. Websites that sell it for more are intermediaries.', fonti: ['eta', 'vs'] },
      { voce: 'EES and ETIAS', valore: 'They do not apply to the United Kingdom, which is not in the Schengen area. Nothing changes for EU citizens coming back into Italy.' },
      { voce: 'Visa', valore: 'Not needed for tourism up to 6 months.', fonti: ['vs'] },
      { voce: 'eGates', valore: 'You go through the automatic gates with a biometric passport; keep the passport to hand afterwards too.', fonti: ['vs'] },
    ],
  },
  {
    titolo: 'Health and insurance',
    righe: [
      { voce: 'EHIC (TEAM)', valore: 'With the European Health Insurance Card (the Italian TEAM) you get urgent and necessary care in the public NHS service. Without it, you pay for treatment.', fonti: ['vs'] },
      { voce: 'Insurance', valore: 'Recommended for the whole stay: the EHIC does not cover medical repatriation or private clinics.', fonti: ['vs'] },
      { voce: 'Medicines', valore: 'Some medicines that are common in Italy need a prescription in the United Kingdom. If you carry medicines with controlled substances, bring a doctor\'s certificate translated into English.', fonti: ['vs'] },
      { voce: 'Vaccines', valore: 'None required.', fonti: ['vs'] },
      { voce: 'Minor problems', valore: 'Call 111 (NHS), which directs you to the right service; A&E is for serious cases.', fonti: ['vs'] },
    ],
  },
  {
    titolo: 'Money, cards and phone',
    righe: [
      { voce: 'Currency', valore: 'Pound sterling (GBP). On 2 Dec 2026 €1 was worth £0.834: £1 costs about €1.20.', fonti: ['cambio'] },
      { voce: 'Cards', valore: 'Contactless almost everywhere, even for a coffee, on buses and on the Underground. Many places do not take cash. Visa and Mastercard work better than Amex. A little cash is useful at markets and in villages.' },
      { voce: 'Currency on the card', valore: 'When the terminal asks «in euros or in pounds», always choose pounds: the shop\'s conversion costs more.' },
      { voce: 'Tips', valore: 'Restaurants often add a 12.5% «service charge» to the bill already; if not, leave 10%. At the pub you do not tip at the bar.' },
      { voce: 'SIM and eSIM', valore: 'The United Kingdom is not in the EU: «roam like at home» is not guaranteed for Italian SIM cards. Check your operator\'s tariff, or buy an eSIM or a British prepaid SIM.' },
    ],
  },
  {
    titolo: 'Transport',
    righe: [
      { voce: 'London', valore: 'Underground, buses, Overground and the Elizabeth line are paid with a contactless card (the same one all day, on the same phone or card): there is a daily and weekly spending cap. In zones 1-2 the daily cap is £8.90 (2026).', fonti: ['tfl-fare'] },
      { voce: 'To and from Heathrow', valore: 'Piccadilly line £5.90 from zone 1, the cheapest and slowest (about an hour). Elizabeth line £15.50, about 35 minutes to Paddington. Heathrow Express to Paddington in 15-20 minutes, at a higher price.', fonti: ['tfl-fare'] },
      { voce: 'National trains', valore: 'Off-Peak and Advance tickets cost much less than Anytime tickets. Times and fares on nationalrail.co.uk or on the train companies\' apps.', fonti: ['nationalrail'] },
      { voce: 'Driving licence', valore: 'The Italian driving licence is valid for driving on holiday, without an international permit.', fonti: ['patente'] },
      { voce: 'Driving', valore: 'Driving is on the left. The alcohol limit in England is 80 mg per 100 ml of blood (lower in Scotland). Whoever drives does not drink.', fonti: ['alcol', 'vs'] },
      { voce: 'Crossing the road', valore: 'Look right first: cars come from the opposite side compared with Italy. «Look right» is often painted on the road.' },
    ],
  },
  {
    titolo: 'Climate, time, electricity',
    righe: [
      { voce: 'Climate', valore: 'It can rain in any month, and the weather changes within the same day. From May to September the days are long; in December it gets dark around 4 pm.' },
      { voce: 'Time zone', valore: 'One hour behind Italy all year round: the United Kingdom also switches to summer time on the last Sunday of March and back on the last Sunday of October.', fonti: ['vs'] },
      { voce: 'Plugs', valore: 'Type G, three rectangular pins, 230 V. Travellers from Italy need an adapter.' },
      { voce: 'Dialling codes', valore: 'From Italy +44 and the number without the leading 0. From the United Kingdom to Italy +39.' },
    ],
  },
  {
    titolo: 'Safety and etiquette',
    righe: [
      { voce: 'Theft', valore: 'Pickpocketing is common in London in tourist areas and on public transport. Phone in your pocket, not on the table of an outdoor café.', fonti: ['vs'] },
      { voce: 'Terrorism', valore: 'The threat level in the United Kingdom is «severe»: more frequent checks in stations and crowded places.', fonti: ['vs'] },
      { voce: 'Drugs', valore: 'Strict laws, even for personal possession.', fonti: ['vs'] },
      { voce: 'Queues', valore: 'Always respect the queue, even at the bus stop. On the Underground escalators, stand on the right.' },
      { voce: 'At the pub', valore: 'You order and pay at the bar; for food you often give your table number.' },
    ],
  },
]

/** Same sections for guides where this is the first mention of A&E (Scotland, Brighton). */
export const primaDiPartireUKConAE: SezioneTesto[] = primaDiPartireUK.map((s) => ({
  ...s,
  righe: s.righe.map((r) => ({ ...r, valore: r.valore.replace('A&E is for', 'A&E (emergency department) is for') })),
}))

export const numeriEmergenzaUK: RigaTabella[] = [
  { voce: 'Police, ambulance, fire brigade, coastguard', valore: '999 (112 also works)', fonti: ['vs'] },
  { voce: 'Non-urgent medical help (NHS)', valore: '111', fonti: ['vs'] },
  { voce: 'Police, non-emergency', valore: '101', fonti: ['vs'] },
  { voce: 'Farnesina Crisis Unit (Italian Foreign Ministry)', valore: '+39 06 3691 2666, outside the Consulate\'s opening hours', fonti: ['amb'] },
]

export const ambasciataUK: ContattoGuida[] = [
  {
    nome: 'Consulate General of Italy in London',
    cosa: 'Covers London and the whole of southern England: stolen passports, emergency documents, assistance for Italian citizens',
    indirizzo: 'Harp House, 83-86 Farringdon Street, London EC4A 4BL',
    telefono: '+44 20 7936 5900 · on call +44 7850 752895 (Mon-Fri 6-10 pm, Sat-Sun 9 am-10 pm) · consolato.londra@esteri.it',
    web: 'conslondra.esteri.it',
    stato: 'ufficiale',
    fonti: ['vs', 'cg-londra'],
  },
  {
    nome: 'Embassy of Italy in London',
    cosa: 'Diplomatic mission; consular services are provided by the Consulate',
    indirizzo: 'Casa Italia, 4-5 Buckingham Gate, London SW1E 6JP',
    telefono: '+44 20 7312 2200 · ambasciata.londra@esteri.it',
    web: 'amblondra.esteri.it',
    stato: 'ufficiale',
    fonti: ['amb', 'vs'],
  },
]

export const linguaInglese: Guida['lingua'] = {
  nome: 'British English, for practical situations',
  pronuncia: 'Phrases in British English, with the situation they are for on the left. The notes point out the words that differ in England from American English.',
}

export const frasarioInglese: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Courtesy',
    frasi: [
      { it: 'Getting someone\'s attention (to ask something)', loc: 'Excuse me' },
      { it: 'Bumping into someone', loc: 'Sorry!', nota: 'everyone says it all the time' },
      { it: 'Thanking someone', loc: 'Thank you · Cheers', nota: '«cheers» is the informal thank you' },
      { it: 'Asking someone to repeat', loc: 'Sorry, could you say that again?' },
      { it: 'Asking someone to slow down', loc: 'Could you speak more slowly, please?' },
    ],
  },
  {
    gruppo: 'Getting around',
    frasi: [
      { it: 'Underground railway', loc: 'the Tube · the Underground', nota: 'not «subway»' },
      { it: 'Track at the station', loc: 'Platform' },
      { it: 'Round-trip ticket', loc: 'Return ticket', nota: 'one way: single' },
      { it: 'Checking the train', loc: 'Does this train stop at…?' },
      { it: 'Looking for the bus stop', loc: 'Where\'s the bus stop?' },
      { it: 'Asking the price', loc: 'How much is it?' },
      { it: 'Restrooms', loc: 'Toilets', nota: 'not «restroom»' },
    ],
  },
  {
    gruppo: 'Driving',
    frasi: [
      { it: 'Gas · diesel', loc: 'Petrol · Diesel', nota: 'not «gas»' },
      { it: 'Parking lot', loc: 'Car park' },
      { it: 'Pay and put the ticket behind the windscreen', loc: 'Pay and display' },
      { it: 'Yield', loc: 'Give way' },
      { it: 'Traffic circle', loc: 'Roundabout', nota: 'give way to traffic coming from the right, already on it' },
      { it: 'Spot for letting cars pass', loc: 'Passing place', nota: 'on single-track roads' },
    ],
  },
  {
    gruppo: 'Eating out and at the pub',
    frasi: [
      { it: 'A table for two', loc: 'A table for two, please' },
      { it: 'A pint · half a pint', loc: 'A pint · a half', nota: 'draught beer, 568 ml' },
      { it: 'Asking for the bill', loc: 'Could we have the bill, please?', nota: 'not «check»' },
      { it: 'Paying by card', loc: 'Can I pay by card?' },
      { it: 'Tap water', loc: 'Tap water', nota: 'free and drinkable' },
      { it: 'French fries · potato chips', loc: 'Chips · Crisps' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Calling for help', loc: 'Help!' },
      { it: 'Asking for an ambulance', loc: 'Please call an ambulance' },
      { it: 'Emergency room', loc: 'A&E', nota: 'Accident and Emergency' },
      { it: 'Drugstore', loc: 'Chemist · Pharmacy' },
      { it: 'Reporting a theft', loc: 'My wallet has been stolen' },
      { it: 'Saying you are insured', loc: 'I have travel insurance' },
    ],
  },
]

export const numeriInglese: FraseGuida[] = [
  { it: '1', loc: 'one' },
  { it: '2', loc: 'two' },
  { it: '3', loc: 'three' },
  { it: '5', loc: 'five' },
  { it: '10', loc: 'ten' },
  { it: '15', loc: 'fifteen' },
  { it: '20', loc: 'twenty' },
  { it: '50', loc: 'fifty' },
  { it: '100', loc: 'one hundred' },
  { it: '£2.50', loc: 'two pounds fifty', nota: 'or «two fifty»; £1 = 100 pence, «p»' },
]

export const guidaLondraCotswolds: Guida = {
  slug: 'londra-cotswolds',
  tripSlug: 'londra-cotswolds',
  paese: 'England',
  titolo: 'London and the Cotswolds',
  sottotitolo: 'Eight days between Westminster, the free museums, the Thames, the Oxford colleges, the stone villages and the baths of Bath. Trains, roads, tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'London is home to me: I did my master\'s at Kingston University, in Kingston upon Thames, and then lived in the city for about a year, working in the centre. This route lines up four days in the city without a car, then the train to Oxford, three days by car through the Cotswold villages and the arrival in Bath, from where the train takes you back to London.',
    'Here you\'ll find the legs with kilometres and times, the addresses, opening hours and tickets of the places, the rules for the ETA and for driving on the left, and the numbers to keep in your pocket, from the Consulate to the hospitals.',
    'I rechecked the information in December 2026. Some official websites do not let automated checks read them: those prices come from the site\'s page of November and are listed at the end, among the things to check again.',
  ],
  cosaInPiu: [
    'One page per day with legs, kilometres, times and GPS coordinates',
    'ETA at £20 from 8 Apr 2026, passport, EHIC (TEAM) and insurance for Italian citizens',
    'The Underground with contactless: daily cap, Heathrow by Piccadilly or Elizabeth line',
    'Car hire from Oxford to Bath, driving on the left, the Congestion Charge to avoid',
    'Italian Consulate General in London with its on-call line, hospitals with A&E (emergency department) town by town',
    'Budget in pounds at the ECB rate of 2 Dec 2026, packing list and British phrasebook',
  ],
  tappe: [
    { nome: 'London', gps: [51.5007, -0.1246], giorno: 'Days 1-4', etichetta: 'destra' },
    { nome: 'Oxford', gps: [51.7534, -1.254], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Stow-on-the-Wold', gps: [51.93, -1.7225], giorno: 'Days 5-6', etichetta: 'destra' },
    { nome: 'Bibury', gps: [51.7584, -1.8348], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Bourton-on-the-Water', gps: [51.886, -1.759], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Chipping Campden', gps: [52.052, -1.779], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Broadway', gps: [52.036, -1.858], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Castle Combe', gps: [51.493, -2.229], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Bath', gps: [51.3809, -2.3595], giorno: 'Days 7-8', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 4,
      titolo: 'London without a car',
      paginaSito: '/destinazioni/inghilterra/londra',
      racconto:
        'Four days on foot and by Underground. The first afternoon, Westminster: Parliament with Big Ben, the Abbey, St James\'s Park up to Buckingham Palace and Westminster Bridge in the evening. On the second day the British Museum at opening time, with a few chosen rooms, then Covent Garden, the National Gallery and Trafalgar Square, and a show in the West End. On the third the Tower of London as soon as it opens, Tower Bridge on foot, Borough Market, Tate Modern, the Millennium Bridge and the London Eye at sunset. On the fourth Portobello Road if it\'s Saturday, Kensington Gardens and Hyde Park, and the South Kensington museums.',
      tratte: [
        { da: 'Heathrow', a: 'Paddington', km: 26, minuti: 35, mezzo: 'Elizabeth line', nelMioViaggio: 'about 30-40 minutes; Piccadilly line about an hour' },
      ],
      luoghi: [
        { nome: 'Westminster Abbey', indirizzo: '20 Deans Yard, London SW1P 3PA', orari: 'Visits Monday to Saturday; on Sunday services only', biglietto: '£32 online', web: 'westminster-abbey.org', gps: [51.4993, -0.1273], nota: 'Timed ticket. Closes to visitors in the afternoon.', fonti: ['abbey', 'osm'] },
        { nome: 'British Museum', indirizzo: 'Great Russell Street, London WC1B 3DG', orari: 'Daily 10 am-5 pm, Friday until 8:30 pm', biglietto: 'Free, with a time slot you can book online; paid exhibitions', web: 'britishmuseum.org', gps: [51.5194, -0.127], nota: 'Rosetta Stone, Parthenon marbles, Egypt: two or three hours are enough.', fonti: ['bm', 'osm'] },
        { nome: 'National Gallery', indirizzo: 'Trafalgar Square, London WC2N 5DN', orari: 'Daily 10 am-6 pm, Friday until 9 pm', biglietto: 'Free', web: 'nationalgallery.org.uk', gps: [51.5089, -0.1283], fonti: ['ng', 'osm'] },
        { nome: 'Tower of London', indirizzo: 'London EC3N 4AB', orari: 'From 9 am, Sunday and Monday from 10 am; closes in the late afternoon', biglietto: '£38 online', web: 'hrp.org.uk/tower-of-london', gps: [51.5081, -0.0759], nota: 'Go straight to the Crown Jewels, before the queue. The Yeoman Warders\' tour is included.', fonti: ['hrp', 'osm'] },
        { nome: 'Tate Modern', indirizzo: 'Bankside, London SE1 9TG', orari: 'Daily 10 am-6 pm', biglietto: 'Free collection', web: 'tate.org.uk', gps: [51.5076, -0.0994], nota: 'Viewing terrace on the tenth floor of the Blavatnik Building.', fonti: ['tate', 'osm'] },
        { nome: 'Borough Market', indirizzo: '8 Southwark Street, London SE1 1TL', orari: 'Daily, fewer stalls on Monday', web: 'boroughmarket.org.uk', gps: [51.5055, -0.091], fonti: ['borough', 'osm'] },
        { nome: 'Natural History Museum', indirizzo: 'Cromwell Road, London SW7 5BD', orari: 'Daily 10 am-5:50 pm', biglietto: 'Free; free booking recommended at weekends', web: 'nhm.ac.uk', gps: [51.4967, -0.1764], nota: 'Next door is the Victoria and Albert Museum, also free.', fonti: ['nhm', 'osm'] },
        { nome: 'Portobello Road Market', indirizzo: 'Portobello Road, Notting Hill', orari: 'In full swing on Saturday, with the antiques', gps: [51.5155, -0.205], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Four nights in London. Paddington is the handiest area for the whole itinerary: the Elizabeth line from Heathrow arrives there and the train to Oxford leaves from there. South Bank and Bloomsbury are more central.',
      nota: 'The Changing of the Guard at Buckingham Palace takes place in the morning and only on certain days: the calendar is on the Household Division website. At the TKTS booth in Leicester Square there are discounted tickets for the same evening.',
      costiNoti: ['National museums free', 'Underground in zones 1-2 with a daily cap of £8.90 (2026)'],
    },
    {
      numero: 5,
      titolo: 'Oxford and into the Cotswolds',
      paginaSito: '/destinazioni/inghilterra/oxford',
      racconto:
        'One of the first trains from Paddington, and in an hour you are in Oxford. From the station to the centre it\'s a ten to fifteen-minute walk. The morning among the colleges: Radcliffe Square with the Radcliffe Camera, the Bodleian Library, the Bridge of Sighs and Christ Church, with the Great Hall and the cathedral. In the afternoon you pick up the car and drive west to Stow-on-the-Wold.',
      tratte: [
        { da: 'London Paddington', a: 'Oxford', km: 102, minuti: 60, mezzo: 'GWR train', nelMioViaggio: 'about an hour on the fast trains' },
        { da: 'Oxford', a: 'Stow-on-the-Wold', km: 47, minuti: 45 },
      ],
      luoghi: [
        { nome: 'Radcliffe Camera and Bodleian Library', indirizzo: 'Radcliffe Square / Broad Street, Oxford OX1 3BG', biglietto: 'Divinity School £3; Bodleian guided tours from £12.50', web: 'visit.bodleian.ox.ac.uk', gps: [51.7534, -1.254], nota: 'The Radcliffe Camera is seen from outside: only readers and some guided tours go in.', fonti: ['bodleian', 'osm'] },
        { nome: 'Christ Church', indirizzo: 'St Aldate\'s, Oxford OX1 1DP', biglietto: 'From 4 Oct to 12 Dec 2026 £22.95 on weekdays and £24.95 at weekends; £2 less if you book ahead', web: 'chch.ox.ac.uk', gps: [51.7499, -1.2560], nota: 'Visitor entrance on the Christ Church Meadow side. Tickets are released on Fridays; it sometimes closes for college events.', fonti: ['chch', 'osm'] },
        { nome: 'Stow-on-the-Wold', gps: [51.93, -1.7225], nota: 'Base for two nights, with its market square.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cotswolds, Stow-on-the-Wold area: pubs with rooms or B&Bs, to be booked early. From the site\'s page, a double from about €100-120.',
      nota: 'Car hire offices in Oxford are often outside the centre: check the address and closing time before booking. Luggage can be left at the office itself if the times match.',
      costiNoti: ['Christ Church £22.95-24.95 (late 2026)'],
    },
    {
      numero: 6,
      titolo: 'Bibury, Bourton-on-the-Water and the Slaughters',
      paginaSito: '/destinazioni/inghilterra/cotswolds',
      racconto:
        'Leave early to reach Bibury before the coaches: Arlington Row, the line of stone cottages on the River Coln, takes half an hour, without going into the gardens because the houses are lived in. Then Bourton-on-the-Water, the most touristy village, with its shallow river and little bridges. In the afternoon you leave the car and walk between Lower and Upper Slaughter, about a mile across the fields, past the old mill. You finish in Stow, with the door of St Edward\'s church framed by two yew trees.',
      tratte: [
        { da: 'Stow-on-the-Wold', a: 'Bibury', km: 33, minuti: 31 },
        { da: 'Bibury', a: 'Bourton-on-the-Water', km: 24, minuti: 28 },
        { da: 'Lower Slaughter', a: 'Upper Slaughter', km: 1.6, minuti: 30, mezzo: 'on foot' },
        { da: 'Bourton-on-the-Water', a: 'Stow-on-the-Wold', km: 7, minuti: 8 },
      ],
      luoghi: [
        { nome: 'Bibury and Arlington Row', gps: [51.7584, -1.8348], biglietto: 'Free; paid parking with few spaces', nota: 'Before 9 am the village is almost empty.', fonti: ['osm'] },
        { nome: 'Bourton-on-the-Water', gps: [51.886, -1.759], biglietto: 'Free; paid car parks on the edge of the centre', fonti: ['osm'] },
        { nome: 'Lower and Upper Slaughter', gps: [51.906, -1.777], nota: 'In Lower Slaughter there is almost nowhere to park: better to leave the car in Bourton or in Upper Slaughter. Close the field gates behind you.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in the Stow-on-the-Wold area.',
      nota: 'Waterproof shoes: the fields are often wet. The country roads are narrow, with passing places.',
    },
    {
      numero: 7,
      titolo: 'Chipping Campden, Broadway, Castle Combe and Bath',
      paginaSito: '/destinazioni/inghilterra/cotswolds',
      racconto:
        'In the morning the northern Cotswolds: Chipping Campden with the National Trust\'s 17th-century covered market and the start of the Cotswold Way, then Broadway with its wide street and Broadway Tower on the hill. Then the longest leg south to Castle Combe, in Wiltshire, with the bridge over the brook: you park up the hill and walk down in ten minutes. In Bath in the late afternoon, and you return the car before going to the hotel.',
      tratte: [
        { da: 'Stow-on-the-Wold', a: 'Chipping Campden', km: 17, minuti: 15 },
        { da: 'Chipping Campden', a: 'Broadway', km: 11, minuti: 10 },
        { da: 'Broadway', a: 'Castle Combe', km: 88, minuti: 80, nelMioViaggio: 'about an hour and a half from Chipping Campden' },
        { da: 'Castle Combe', a: 'Bath', km: 23, minuti: 31, nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        { nome: 'Chipping Campden', gps: [52.052, -1.779], nota: 'Market Hall from 1627, National Trust, always visible.', fonti: ['osm'] },
        { nome: 'Broadway Tower', indirizzo: 'Middle Hill, Broadway WR12 7LB', web: 'broadwaytower.co.uk', gps: [52.02417, -1.83583], nota: 'Paid entry; check opening hours and price on the website.', fonti: ['broadway', 'osm'] },
        { nome: 'Castle Combe', gps: [51.493, -2.229], biglietto: 'Free', nota: 'No parking in the village: car park up the hill and a ten-minute walk.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Bath, Georgian centre: everything on foot.',
      nota: 'Driving on the left: at roundabouts you go clockwise and priority goes to whoever is already on it, from the right. In central Bath you drive slowly and parking is expensive.',
    },
    {
      numero: 8,
      titolo: 'Bath and back to London',
      paginaSito: '/destinazioni/inghilterra/bath',
      racconto:
        'The Roman Baths at opening time, with the online ticket and the audio guide included: the Great Bath, the underground baths and the temple of Sulis Minerva in about two hours. Next door the Abbey, then the Circus, the Royal Crescent and Pulteney Bridge, with shops on top and the Avon weir below. In the afternoon the train from Bath Spa to Paddington.',
      tratte: [
        { da: 'Bath Spa', a: 'London Paddington', km: 172, minuti: 90, mezzo: 'GWR train', nelMioViaggio: 'about an hour and a half' },
        { da: 'Paddington', a: 'Heathrow', km: 26, minuti: 35, mezzo: 'Elizabeth line or Heathrow Express' },
      ],
      luoghi: [
        { nome: 'Roman Baths', indirizzo: 'Abbey Church Yard, Bath BA1 1LZ', orari: 'In winter 9 am-6 pm, last entry 5 pm; on 24 Dec last entry 4:15 pm, closed on 25 and 26 Dec', biglietto: 'From £23.50 online on weekdays in November and December 2026, £26.50 at weekends; up to about £33 in the peak months; £2 more at the ticket desk', web: 'romanbaths.co.uk', gps: [51.3809, -2.3595], nota: 'If you visit in November or December you can come back in January or February with a £1 ticket.', fonti: ['romanbaths', 'osm'] },
        { nome: 'Bath Abbey', indirizzo: 'Bath BA1 1LT', orari: 'Mon-Fri 10 am-5:30 pm, Saturday 10 am-6 pm, Sunday 1-3:30 pm', biglietto: '£9; audio guide £3.50; tower only on a guided tour', web: 'bathabbey.org', gps: [51.38139, -2.35889], fonti: ['bathabbey', 'osm'] },
        { nome: 'No. 1 Royal Crescent', indirizzo: '1 Royal Crescent, Bath BA1 2LR', orari: 'Tue-Sun 10 am-5:30 pm, last entry 4:30 pm; closed 25-26 Dec', biglietto: '£16', web: 'no1royalcrescent.org.uk', gps: [51.38694, -2.36833], fonti: ['no1', 'osm'] },
        { nome: 'Pulteney Bridge', gps: [51.38306, -2.35778], biglietto: 'Free', nota: 'The best view is from the riverbank or from the Parade Gardens.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Going home: if you fly out of Heathrow the same evening, allow at least four hours between Bath and the gate.',
      costiNoti: ['Roman Baths from £23.50 online (late 2026)', 'Abbey £9'],
    },
  ],
  mappa: {
    percorso: ['London', 'Oxford', 'Stow', 'Bibury', 'Bourton', 'Chipping', 'Broadway', 'Castle Combe', 'Bath'],
    ritorno: ['Bath', 'London'],
    legenda: 'Solid line: train London-Oxford and car from Oxford to Bath. Dashed: return train Bath Spa-Paddington.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): in the Cotswolds narrow roads and tractors make them longer. Trains: distance along the line, indicative times of the fast services; actual times on National Rail.',
    notaTempiFonti: ['osrm', 'nationalrail'],
    scalaKm: 25,
  },
  primaDiPartire: [
    ...primaDiPartireUK,
    {
      titolo: 'Car and hire',
      righe: [
        { voce: 'Where', valore: 'Pick up in Oxford and drop off in Bath: in the city a car is just a cost. Ask for the one-way fee in the quote.' },
        { voce: 'Congestion Charge', valore: 'In central London £18 a day (£21 if paid by the third day after), Mon-Fri 7 am-6 pm, Saturday, Sunday and bank holidays 12-6 pm. It is not charged from Christmas to New Year. On top of that there is the ULEZ for the most polluting vehicles.', fonti: ['tfl-cc'] },
        { voce: 'Manual gearbox', valore: 'Basic hire cars often have a manual gearbox, used with the left hand: if you are not used to it, book an automatic.' },
        { voce: 'My advice', valore: 'Driving on the left is fine for me, but it takes practice. And in the countryside the roads can get narrow now and then.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '6 days', valore: 'Three days in London, one in Oxford and two in the Cotswolds; back by train from Moreton-in-Marsh, without Bath.' },
        { voce: 'Without a car', valore: 'Train to Moreton-in-Marsh, one night there and an organised tour of the villages; Bath by train from London.' },
        { voce: 'With Scotland', valore: 'From London to Edinburgh by train or plane, then the site\'s Scotland by car itinerary.' },
        { voce: 'With the sea', valore: 'The site\'s Brighton and Seven Sisters route can be added before or after London.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaUK,
    ambasciata: ambasciataUK,
    ospedali: [
      { nome: 'St Thomas\' Hospital', cosa: 'Central London, opposite Parliament; A&E open 24 hours', indirizzo: 'Westminster Bridge Road, London SE1 7EH', telefono: '+44 20 7188 7188', stato: 'ufficiale', fonti: ['st-thomas'] },
      { nome: 'John Radcliffe Hospital', cosa: 'Oxford, A&E', indirizzo: 'Headley Way, Headington, Oxford OX3 9DU', telefono: '+44 300 304 7777 · A&E reception +44 1865 740400', stato: 'ufficiale', fonti: ['jr'] },
      { nome: 'Cheltenham General Hospital', cosa: 'Cotswolds: A&E with doctors 8 am-8 pm, at night a minor injuries unit', indirizzo: 'Sandford Road, Cheltenham GL53 7AN (entrance from College Road)', stato: 'ufficiale', avviso: 'At night ambulances go to Gloucestershire Royal Hospital in Gloucester. In an emergency call 999.', fonti: ['cheltenham'] },
      { nome: 'Royal United Hospital', cosa: 'Bath, A&E open 24 hours', indirizzo: 'Combe Park, Bath BA1 3NG', telefono: '+44 1225 428331', stato: 'ufficiale', fonti: ['ruh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Transport for London', cosa: 'Underground, buses, fares, Congestion Charge', web: 'tfl.gov.uk', stato: 'ufficiale', fonti: ['tfl-cc'] },
        { nome: 'National Rail', cosa: 'Times and tickets for the Paddington-Oxford and Bath-Paddington trains', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'GOV.UK ETA', cosa: 'The only official website for the ETA, besides the UK ETA app', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Attractions',
      voci: [
        { nome: 'Historic Royal Palaces', cosa: 'Tower of London, Hampton Court, Kensington Palace', web: 'hrp.org.uk', stato: 'ufficiale', fonti: ['hrp'] },
        { nome: 'Westminster Abbey', cosa: 'Timed tickets', web: 'westminster-abbey.org', stato: 'ufficiale', fonti: ['abbey'] },
        { nome: 'Christ Church, Oxford', cosa: 'Tickets and college closures', web: 'chch.ox.ac.uk', stato: 'ufficiale', fonti: ['chch'] },
        { nome: 'The Roman Baths', cosa: 'Date and time tickets', web: 'romanbaths.co.uk', stato: 'ufficiale', fonti: ['romanbaths'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-London' },
      { voce: 'ETA', costo: '£20 per person' },
      { voce: 'From Heathrow to the centre', costo: '£5.90 Piccadilly line · £15.50 Elizabeth line' },
      { voce: 'Underground in zones 1-2', costo: 'maximum £8.90 a day', nota: 'cap with contactless' },
      { voce: 'British Museum, National Gallery, Tate Modern, Natural History Museum', costo: 'free' },
      { voce: 'Westminster Abbey', costo: '£32' },
      { voce: 'Tower of London', costo: '£38' },
      { voce: 'London Eye', costo: 'from about £29 online' },
      { voce: 'Train Paddington-Oxford and Bath-Paddington', nota: 'check on National Rail: Advance and Off-Peak cost much less' },
      { voce: 'Christ Church', costo: '£22.95-24.95' },
      { voce: 'Hire car for 3 days and fuel', nota: 'plus the one-way fee' },
      { voce: 'Roman Baths', costo: 'from £23.50 online' },
      { voce: 'Hotels, 7 nights', nota: 'London is the most expensive item of the trip' },
      { voce: 'Meals and pubs' },
    ],
    nota: 'Official late-2026 prices per adult. Where there is no figure there is no verified figure: it depends on dates and how far ahead you book.',
    cambio: 'Reference rate: €1 = £0.834 (ECB, 2 Dec 2026). £10 is about €12.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (the ID card is not enough)', 'ETA linked to the passport', 'EHIC (TEAM) and travel insurance policy', 'Italian driving licence and the driver\'s credit card', 'Bookings for the Tower, Roman Baths and car', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Light waterproof jacket', 'Layers: jumper or fleece', 'Comfortable shoes for walking in the city', 'Waterproof shoes for the Cotswold fields', 'Small umbrella'] },
    { gruppo: 'Tech', voci: ['Adapter for type G sockets', 'A single contactless card for public transport (or a single phone)', 'Power bank', 'Phone holder for the car and offline maps of the Cotswolds'] },
  ],
  lingua: linguaInglese,
  frasario: frasarioInglese,
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'The trip: London and the Cotswolds in 8 days', path: '/viaggi/londra-cotswolds' },
    { titolo: 'England, the overview', path: '/destinazioni/inghilterra' },
    { titolo: 'London', path: '/destinazioni/inghilterra/londra' },
    { titolo: 'Oxford', path: '/destinazioni/inghilterra/oxford' },
    { titolo: 'Cotswolds', path: '/destinazioni/inghilterra/cotswolds' },
    { titolo: 'Bath', path: '/destinazioni/inghilterra/bath' },
    { titolo: 'Brighton, the Seven Sisters and the Thames', path: '/viaggi/brighton-seven-sisters' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Prices and opening hours change often, especially at Christmas: before paying, always check the official source.',
  nonVerificato: [
    'Prices of Westminster Abbey, the Tower of London and the London Eye: the official websites do not respond to automated checks, figures from the site\'s page of November 2026',
    '2026 opening hours of the British Museum, National Gallery and Natural History Museum: from the site\'s page, not rechecked in December',
    'Prices of Christ Church, Bath Abbey and No. 1 Royal Crescent: from the site\'s page of November 2026',
    'Price and opening hours of Broadway Tower (the website has an expired certificate)',
    'GWR train fares Paddington-Oxford and Bath-Paddington',
    'Prices of the Heathrow Express and of the car parks in Bibury and Bourton',
    'Switchboard of Cheltenham General Hospital',
    'Names of hotels and restaurants: not noted down during the trip',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'tfl-cc', titolo: 'Transport for London, Congestion Charge', url: 'https://tfl.gov.uk/modes/driving/congestion-charge' },
    { id: 'abbey', titolo: 'Westminster Abbey, visits', url: 'https://www.westminster-abbey.org/visit-us/' },
    { id: 'bm', titolo: 'British Museum, visit', url: 'https://www.britishmuseum.org/visit' },
    { id: 'ng', titolo: 'National Gallery', url: 'https://www.nationalgallery.org.uk/' },
    { id: 'hrp', titolo: 'Historic Royal Palaces, Tower of London', url: 'https://www.hrp.org.uk/tower-of-london/' },
    { id: 'tate', titolo: 'Tate Modern', url: 'https://www.tate.org.uk/visit/tate-modern' },
    { id: 'borough', titolo: 'Borough Market', url: 'https://boroughmarket.org.uk/' },
    { id: 'nhm', titolo: 'Natural History Museum, visit', url: 'https://www.nhm.ac.uk/visit.html' },
    { id: 'bodleian', titolo: 'Bodleian Libraries, visits', url: 'https://visit.bodleian.ox.ac.uk/' },
    { id: 'chch', titolo: 'Christ Church, Oxford', url: 'https://www.chch.ox.ac.uk/' },
    { id: 'broadway', titolo: 'Broadway Tower', url: 'https://www.broadwaytower.co.uk/' },
    { id: 'romanbaths', titolo: 'The Roman Baths', url: 'https://www.romanbaths.co.uk/' },
    { id: 'bathabbey', titolo: 'Bath Abbey', url: 'https://www.bathabbey.org/' },
    { id: 'no1', titolo: 'No. 1 Royal Crescent', url: 'https://no1royalcrescent.org.uk/' },
    { id: 'jr', titolo: 'Oxford University Hospitals, A&E', url: 'https://ouh.nhs.uk/services/departments/acute-emergency/emergency-department' },
    { id: 'cheltenham', titolo: 'Gloucestershire Hospitals, A&E Cheltenham', url: 'https://www.gloshospitals.nhs.uk/your-visit/our-wards/ande-cheltenham/' },
    { id: 'ruh', titolo: 'Royal United Hospitals Bath, Emergency Department', url: 'https://ruh.nhs.uk/patients/emergency/contact_us.asp' },
  ],
}
