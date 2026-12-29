import type { Guida } from '@/content/guide/types'
import {
  ambasciataUK,
  fontiPaeseUK,
  frasarioInglese,
  linguaInglese,
  numeriEmergenzaUK,
  numeriInglese,
  primaDiPartireUKConAE,
} from './londra-cotswolds'

/**
 * English translation of src/content/guide/brighton-seven-sisters.ts.
 *
 * PDF guide «Brighton, the Seven Sisters and the Thames at Kingston and Richmond».
 * The story comes from src/content/viaggi/100-brighton-seven-sisters.md: places
 * Rick visited, put back into a three-day route; first person only for his
 * memories (Kingston where he studied, Brighton at the weekend, the weather at
 * the Seven Sisters).
 *
 * The country sections (entry, money, health, Consulate, phrasebook) come from
 * the English London and Cotswolds guide. Checked on 2 Dec 2026: Royal Pavilion
 * (brightonmuseums.org.uk), Seven Sisters Country Park (sevensisters.org.uk),
 * Birling Gap (nationaltrust.org.uk), Brighton i360, Palace Pier, Richmond Park
 * (royalparks.org.uk), NHS hospitals.
 *
 * Road distances: OSRM on OpenStreetMap. Trains: distance along the line,
 * indicative times. Coordinates: OpenStreetMap (Nominatim) and
 * src/content/destinazioni/inghilterra.ts.
 */

export const guidaBrightonSevenSisters: Guida = {
  slug: 'brighton-seven-sisters',
  tripSlug: 'brighton-seven-sisters',
  paese: 'England',
  titolo: 'Brighton and the Seven Sisters',
  sottotitolo: 'Three days south of London without a car: the Thames at Kingston and Richmond Park with its deer, Brighton with the Pier and the Royal Pavilion, the white cliffs as far as Birling Gap.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I did Brighton and the Seven Sisters in 2022, when I was living in London. Kingston upon Thames is where I studied, and it has a beautiful park; a little further on there is Richmond Park. Brighton is really lovely, even if at the weekend it turns into a kind of open-air stag party and people go all out. The Seven Sisters are pure nature: if you get a fine day they are incredible, if it rains or it\'s windy they might not be so pleasant.',
    'The route puts the three together in three days, by train, bus and on foot. Each stop can also be done as a day trip from London. Here you\'ll find legs and times, opening hours and tickets, the buses to the cliffs, the rules for the ETA and the useful numbers, from the Consulate to the hospitals.',
    'I rechecked the details in December 2026. In winter opening hours get shorter and it gets dark around 4 pm: on the cliffs it\'s best to set off early.',
  ],
  cosaInPiu: [
    'One page per day with legs, times, opening hours, tickets and GPS coordinates',
    'How to get to the Seven Sisters by bus, where to get off and how to get back',
    'Car parks at Seven Sisters Country Park and Birling Gap with 2026 rates',
    'Royal Pavilion £21.50 and the two-for-one offer with a train ticket',
    'ETA at £20, Italian Consulate General in London with its on-call line, hospitals in Kingston, Brighton and Eastbourne',
    'Budget in pounds at the ECB rate of 2 Dec 2026, packing list for the cliffs, phrasebook',
  ],
  tappe: [
    { nome: 'London', gps: [51.502, -0.1132], giorno: 'base', etichetta: 'destra' },
    { nome: 'Kingston upon Thames', gps: [51.4111, -0.3089], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Richmond', gps: [51.4573, -0.3073], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Brighton', gps: [50.8224, -0.1377], giorno: 'Day 2', etichetta: 'sinistra' },
    { nome: 'Seven Sisters Country Park', gps: [50.7752, 0.1533], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Birling Gap', gps: [50.7433, 0.2029], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Eastbourne', gps: [50.7701, 0.2818], giorno: 'Day 3', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Kingston, Richmond Park and Richmond Hill',
      paginaSito: '/destinazioni/inghilterra/kingston-richmond-park',
      racconto:
        'From Waterloo to Kingston by train, then the Thames at Kingston Bridge, the Coronation Stone next to the Guildhall, where according to tradition Anglo-Saxon kings were crowned, and the toppled phone boxes of Out of Order. You enter Richmond Park by Kingston Gate and cross it heading north: the Isabella Plantation, Pen Ponds, Pembroke Lodge and King Henry\'s Mound, with the dome of St Paul\'s framed between the trees. You leave by Richmond Gate at the top of Richmond Hill, walk down through the Terrace Gardens to Richmond Bridge and the train takes you back to Waterloo.',
      tratte: [
        { da: 'London Waterloo', a: 'Kingston', km: 19, minuti: 30, mezzo: 'South Western Railway train', nelMioViaggio: 'about half an hour' },
        { da: 'Kingston, station', a: 'Kingston Gate', km: 1.5, minuti: 20, mezzo: 'on foot' },
        { da: 'Kingston Gate', a: 'Richmond Gate', km: 5, minuti: 75, mezzo: 'on foot through the park', nelMioViaggio: 'plus stops at the Isabella Plantation and Pembroke Lodge' },
        { da: 'Richmond', a: 'London Waterloo', km: 16, minuti: 20, mezzo: 'South Western Railway train', nelMioViaggio: 'under 20 minutes; also the District line and Overground' },
      ],
      luoghi: [
        { nome: 'Kingston Bridge and the riverside', gps: [51.4111, -0.3089], biglietto: 'Free', nota: 'Pubs on the bank near the bridge.', fonti: ['osm'] },
        { nome: 'Coronation Stone', indirizzo: 'High Street, next to the Guildhall, Kingston upon Thames', gps: [51.4084, -0.3068], biglietto: 'Free', fonti: ['osm'] },
        { nome: 'Richmond Park', orari: 'Pedestrian gates open day and night, except during the deer culls in November and February, when they are open 7:30 am-8 pm (at night they stay open on Friday and Saturday). Vehicle gates from 7:30 am (from 7 am in summer time) to dusk', biglietto: 'Free', web: 'royalparks.org.uk', gps: [51.4433, -0.275], nota: 'About 630 red and fallow deer roam free. Keep at least 50 metres away and do not feed them: from September to November the males can charge.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Isabella Plantation', gps: [51.4332, -0.2774], biglietto: 'Free', nota: 'Azaleas between late April and early May.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Pembroke Lodge and King Henry\'s Mound', gps: [51.4449, -0.2948], biglietto: 'Free', nota: 'Tea rooms in the Georgian mansion. From the Mound the view of St Paul\'s, more than 15 km away, is protected.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Richmond Hill and Terrace Gardens', gps: [51.4541, -0.301], biglietto: 'Free', nota: 'The view over the Thames is protected by an Act of Parliament of 1902.', fonti: ['richmondview', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Night in London. If you want to stay by the river, there are hotels in Kingston and Richmond.',
      nota: 'Kingston is in zone 6, Richmond in zone 4: you pay with the same contactless card as in the rest of London. Buses 65 and 371 run between the two towns; the 371 stops at Richmond Gate.',
      costiNoti: ['Richmond Park free'],
    },
    {
      numero: 2,
      titolo: 'Brighton: North Laine, Royal Pavilion, the Lanes and the Pier',
      paginaSito: '/destinazioni/inghilterra/brighton',
      racconto:
        'An hour by train from Victoria or London Bridge, with no seat reservation. From the station to the sea it\'s about fifteen minutes downhill through North Laine, the area of independent shops and cafés. The Royal Pavilion at opening time, with Indian domes outside and Chinese interiors inside. Then the Lanes, the seafront, the Palace Pier with its rides, the remains of the West Pier and the Brighton i360 tower at sunset.',
      tratte: [
        { da: 'London Victoria', a: 'Brighton', km: 82, minuti: 60, mezzo: 'Southern train (Thameslink from London Bridge)', nelMioViaggio: 'about an hour' },
        { da: 'Brighton, station', a: 'Palace Pier', km: 1.3, minuti: 15, mezzo: 'on foot' },
      ],
      luoghi: [
        { nome: 'Royal Pavilion', indirizzo: '4-5 Pavilion Buildings, Brighton BN1 1FN', orari: 'October-March 10 am-5:15 pm (last entry 4:30 pm), April-September 9:30 am-5:45 pm (last entry 5 pm). On 24 Dec 2026 it closes at 2:30 pm; closed 25-26 Dec and 1 Jan', biglietto: 'Adults £21.50, children 5-18 £13; 5% less online. Two for one with two dated train tickets', telefono: '+44 300 029 0900', web: 'brightonmuseums.org.uk', gps: [50.8224, -0.1377], nota: 'The café inside is closed until further notice; no parking.', fonti: ['pavilion', 'osm'] },
        { nome: 'Brighton Palace Pier', indirizzo: 'Madeira Drive, Brighton BN2 1TW', orari: 'Vary with the season: in early December 2026 12-5:30 pm. Calendar on the website', biglietto: 'Free; paid entry at peak times', web: 'brightonpier.co.uk', gps: [50.818, -0.1366], fonti: ['pier', 'osm'] },
        { nome: 'Brighton i360', indirizzo: 'Lower Kings Road, Brighton BN1 2LN', orari: 'Pod Mon-Fri 11 am-4:30 pm, Saturday 10:30 am-5:45 pm, Sunday 10:30 am-4:30 pm (winter 2026)', biglietto: 'From about £18.50 online', telefono: '+44 1273 927319', web: 'brightoni360.co.uk', gps: [50.8214, -0.1507], nota: 'It rises to about 138 metres; the flight lasts about 25 minutes.', fonti: ['i360', 'osm'] },
        { nome: 'The Lanes and North Laine', gps: [50.8206, -0.1403], biglietto: 'Free', nota: 'North Laine is liveliest on Saturday, when all the shops are open.', fonti: ['osm'] },
        { nome: 'Brighton Museum & Art Gallery', gps: [50.8234, -0.1379], biglietto: '£10.50', orari: 'Tue-Sun 10 am-5 pm, closed on Monday except bank holidays', web: 'brightonmuseums.org.uk', nota: 'Useful on a rainy day.', fonti: ['brightonmuseum', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Brighton: the centre and the Lanes to have everything on foot (on Friday and Saturday it\'s the noisiest area), Kemp Town or Hove for a quiet night, North Laine near the station if you leave early.',
      nota: 'On Friday and Saturday evenings the centre fills up with stag and hen parties: for a quiet dinner head towards Kemp Town or Hove, and book.',
      costiNoti: ['Royal Pavilion £21.50', 'Brighton i360 from about £18.50 online', 'Palace Pier free almost always'],
    },
    {
      numero: 3,
      titolo: 'The Seven Sisters, from Exceat to Birling Gap',
      paginaSito: '/destinazioni/inghilterra/seven-sisters',
      racconto:
        'In the morning bus 12, 12A or 12X from Brighton to the Seven Sisters Country Park visitor centre, at Exceat. A flat path follows the meanders of the Cuckmere to the sea, at Cuckmere Haven. Then you climb onto the cliffs and head east, up and down the seven «sisters», on the grass on top of the chalk: about 6 kilometres to Birling Gap, with the National Trust café and the steps to the beach. If you still have the legs, go on to the Belle Tout lighthouse. The way back is by bus from East Dean or Birling Gap, then the train from Eastbourne or Brighton.',
      tratte: [
        { da: 'Brighton', a: 'Seven Sisters Country Park (Exceat)', km: 33, minuti: 60, mezzo: 'bus 12, 12A or 12X', nelMioViaggio: 'about an hour by bus; 34 minutes by car' },
        { da: 'Exceat', a: 'Birling Gap', km: 6, minuti: 150, mezzo: 'on foot along the cliffs', nelMioViaggio: '2-3 hours with the climbs' },
        { da: 'Birling Gap', a: 'East Dean', km: 2, minuti: 30, mezzo: 'on foot' },
        { da: 'East Dean', a: 'Eastbourne, station', km: 6, minuti: 15, mezzo: 'bus 12' },
        { da: 'Eastbourne', a: 'London Victoria', km: 106, minuti: 90, mezzo: 'Southern train', nelMioViaggio: 'about an hour and a half' },
      ],
      luoghi: [
        { nome: 'Seven Sisters Country Park, visitor centre', indirizzo: 'A259, Exceat, near Seaford, BN25 4AD', orari: 'Visitor centre and kiosk 10 am-4 pm from 27 Oct to March, 10 am-5 pm the rest of the year; toilets 7 am-6 pm in winter, 7 am-9 pm in summer', biglietto: 'Path free. Parking £3.50 up to 2 hours, £5 up to 4, £7 over; open 7 am-6 pm in winter and 7 am-9 pm from 31 Mar to 26 Oct, closed at night', web: 'sevensisters.org.uk', gps: [50.7752, 0.1533], nota: 'Buses 12, 12A and 12X between Brighton, Seaford and Eastbourne stop here.', fonti: ['sscp', 'sscp-park', 'sscp-orari', 'osm'] },
        { nome: 'Cuckmere Haven', gps: [50.764, 0.147], biglietto: 'Free', nota: 'About 3 flat km from the visitor centre. The view with the coastguard cottages is from the opposite bank, from Seaford Head.', fonti: ['osm'] },
        { nome: 'Birling Gap', indirizzo: 'East Dean, near Eastbourne, BN20 0AB', orari: 'Café and shop 10 am-4 pm in December; outdoor toilets 10 am-4 pm from November to March, 9:30 am-6 pm from April to October; cliffs from dawn to dusk', biglietto: 'Parking £2 up to 1 hour, £4 up to 2, £8 over; free for National Trust members', telefono: '+44 1323 423197', web: 'nationaltrust.org.uk', gps: [50.7433, 0.2029], nota: 'A staircase of 50 steps to the pebble beach; it can close at short notice because of bad weather or rockfalls.', fonti: ['birling', 'osm'] },
        { nome: 'Belle Tout and Beachy Head', gps: [50.7384, 0.2146], biglietto: 'Free', nota: 'Short loop from Birling Gap. The whole Seaford-Eastbourne route is about 22 km, only for fit walkers.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in Brighton, or back to London in the evening.',
      nota: 'The cliffs are fragile and collapse without warning: the National Trust asks you to stay at least 5 metres from the edge and from the base. Between Exceat and Birling Gap there are no facilities: water and something to eat in your backpack. With rain or strong wind, a museum day in Brighton is better.',
      costiNoti: ['Path free', 'Car parks: Exceat £3.50-7, Birling Gap £2-8'],
    },
  ],
  mappa: {
    percorso: ['London', 'Kingston', 'Richmond', 'London'],
    ritorno: ['London', 'Brighton', 'Seven Sisters', 'Birling', 'Eastbourne', 'London'],
    legenda: 'Solid line: the first day on the Thames, London-Kingston-Richmond-London. Dashed: train to Brighton, bus to the Seven Sisters, on foot to Birling Gap and back from Eastbourne.',
    notaTempi: 'By road, OSRM times without traffic; the bus takes longer because of the stops. Trains: distance along the line and indicative times of direct services, actual times on National Rail. On foot: times without stops.',
    notaTempiFonti: ['osrm', 'nationalrail'],
    scalaKm: 20,
  },
  primaDiPartire: [
    ...primaDiPartireUKConAE,
    {
      titolo: 'Trains and buses on this trip',
      righe: [
        { voce: 'Kingston and Richmond', valore: 'South Western Railway from Waterloo. Richmond is also the terminus of the District line and the London Overground. You pay with a contactless card, as on the Underground.', fonti: ['nationalrail'] },
        { voce: 'Brighton', valore: 'Southern from Victoria, Thameslink from London Bridge, Blackfriars and St Pancras, in about an hour, with no seat reservation. Off-Peak after the morning rush hour.', fonti: ['nationalrail'] },
        { voce: 'From Gatwick', valore: 'Thameslink and Southern reach Brighton in about half an hour, without going through London.', fonti: ['nationalrail'] },
        { voce: 'Buses to the cliffs', valore: 'Brighton & Hove\'s 12, 12A and 12X between Brighton, Seaford and Eastbourne, stopping at the Seven Sisters Country Park visitor centre. On Sundays and bank holidays the 13X goes via Birling Gap and Beachy Head; in December only on Sundays. Times on the Brighton & Hove Buses website.', fonti: ['sscp', 'bhbuses'] },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'One day', valore: 'Only Kingston and Richmond Park, only Brighton, or only the Seven Sisters: train to Seaford, on foot or by bus to the park, cliffs to Birling Gap and bus to Eastbourne.' },
        { voce: 'Two days', valore: 'Brighton and the Seven Sisters with one night in Brighton, without the Thames.' },
        { voce: 'More Thames', valore: 'Hampton Court Palace and Bushy Park with buses 111 and 216 from Kingston; Ham House and Kew north of Richmond.' },
        { voce: 'Four days', valore: 'Hove, the Devil\'s Dyke with bus 77 in summer and the village of Alfriston.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriEmergenzaUK,
      { voce: 'Rescue at sea and on the cliffs', valore: '999, ask for «Coastguard»', fonti: ['vs'] },
    ],
    ambasciata: ambasciataUK,
    ospedali: [
      { nome: 'Kingston Hospital', cosa: 'Kingston and Richmond, A&E open 24 hours (Rowan Bentall Wing)', indirizzo: 'Galsworthy Road, Kingston upon Thames KT2 7QB', telefono: '+44 20 8546 7711', stato: 'ufficiale', fonti: ['kingston-h'] },
      { nome: 'St Thomas\' Hospital', cosa: 'Central London, A&E open 24 hours', indirizzo: 'Westminster Bridge Road, London SE1 7EH', telefono: '+44 20 7188 7188', stato: 'ufficiale', fonti: ['st-thomas'] },
      { nome: 'Royal Sussex County Hospital', cosa: 'Brighton, A&E', indirizzo: 'Eastern Road, Brighton BN2 5BE', telefono: '+44 1273 696955', stato: 'ufficiale', avviso: 'Number from the CQC register; the hospital website only gives the Trust switchboard, +44 1903 205111.', fonti: ['rsch'] },
      { nome: 'Eastbourne District General Hospital', cosa: 'Seven Sisters and Eastbourne, A&E 24 hours from age 16', indirizzo: 'Kings Drive, Eastbourne BN21 2UD', telefono: '+44 300 131 4500', stato: 'ufficiale', fonti: ['edgh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'National Rail', cosa: 'Times and tickets for South Western Railway, Southern and Thameslink', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'Brighton & Hove Buses', cosa: 'Buses 12, 12A, 12X and 13X to the Seven Sisters, 77 to the Devil\'s Dyke', web: 'buses.co.uk', stato: 'non-provato', fonti: ['bhbuses'] },
        { nome: 'Transport for London', cosa: 'Zones, buses 65 and 371 between Kingston and Richmond', web: 'tfl.gov.uk', stato: 'ufficiale', fonti: ['tfl-fare'] },
      ],
    },
    {
      gruppo: 'Parks and attractions',
      voci: [
        { nome: 'The Royal Parks, Richmond Park', cosa: 'Gate opening times and closures for the culls', web: 'royalparks.org.uk', stato: 'ufficiale', fonti: ['richmondpark'] },
        { nome: 'Royal Pavilion & Museums', cosa: 'Royal Pavilion, Brighton Museum, Preston Manor', indirizzo: 'Brighton BN1 1FN', telefono: '+44 300 029 0900', web: 'brightonmuseums.org.uk', stato: 'ufficiale', fonti: ['pavilion'] },
        { nome: 'Seven Sisters Country Park', cosa: 'Visitor centre, car parks, toilets', indirizzo: 'Exceat, BN25 4AD', web: 'sevensisters.org.uk', stato: 'ufficiale', fonti: ['sscp'] },
        { nome: 'National Trust, Birling Gap', cosa: 'Café, car park, beach access', indirizzo: 'East Dean BN20 0AB', telefono: '+44 1323 423197', web: 'nationaltrust.org.uk', stato: 'ufficiale', fonti: ['birling'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'ETA', costo: '£20 per person' },
      { voce: 'Train Waterloo-Kingston and Richmond-Waterloo', nota: 'with contactless, within the daily cap for the zones' },
      { voce: 'Richmond Park and Kingston', costo: 'free' },
      { voce: 'Train London-Brighton and back from Eastbourne', nota: 'Off-Peak up to a third less; price not verified' },
      { voce: 'Royal Pavilion', costo: '£21.50', nota: '5% less online, two for one with a train ticket' },
      { voce: 'Brighton i360', costo: 'from about £18.50 online' },
      { voce: 'Brighton Museum', costo: '£10.50' },
      { voce: 'Bus to the Seven Sisters', nota: 'day ticket not verified' },
      { voce: 'Car parks, only if you drive', costo: '£3.50-7 at Exceat, £2-8 at Birling Gap' },
      { voce: 'Hotels, 2 nights (London and Brighton)' },
      { voce: 'Meals, fish and chips and pubs' },
    ],
    nota: 'Official December 2026 prices per adult. Where there is no figure there is no verified figure.',
    cambio: 'Reference rate: €1 = £0.834 (ECB, 2 Dec 2026). £10 is about €12.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (the ID card is not enough)', 'ETA linked to the passport', 'EHIC (TEAM) and travel insurance policy', 'Dated train ticket for the Royal Pavilion two-for-one', 'This guide'] },
    { gruppo: 'For the cliffs', voci: ['Hiking shoes', 'Windproof and waterproof jacket', 'Water and a packed lunch', 'Hat and sun cream in summer', 'Walking poles if downhills are hard on you'] },
    { gruppo: 'For the town', voci: ['Comfortable shoes', 'Water shoes for the pebble beach', 'Layers for the evening on the seafront'] },
    { gruppo: 'Tech', voci: ['Adapter for type G sockets', 'A single contactless card for trains and buses', 'Power bank', 'Weather app: choose the cliff day by looking at the wind'] },
  ],
  lingua: linguaInglese,
  frasario: frasarioInglese,
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'The trip: Brighton, the Seven Sisters and the Thames', path: '/viaggi/brighton-seven-sisters' },
    { titolo: 'England, the overview', path: '/destinazioni/inghilterra' },
    { titolo: 'Kingston upon Thames and Richmond Park', path: '/destinazioni/inghilterra/kingston-richmond-park' },
    { titolo: 'Brighton', path: '/destinazioni/inghilterra/brighton' },
    { titolo: 'Seven Sisters', path: '/destinazioni/inghilterra/seven-sisters' },
    { titolo: 'London and the Cotswolds in 8 days', path: '/viaggi/londra-cotswolds' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Winter and Christmas opening hours change often: before you go, always check the official source.',
  nonVerificato: [
    'Brighton i360 price and flight duration: from the site\'s page of November 2026',
    'Amount of the Palace Pier paid entry at peak times',
    'Prices of trains from London, of the bus day ticket and of accommodation',
    'Prices of Hampton Court, Ham House and Kew for the variations',
    'Names of hotels and venues: not noted down during the trip',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'richmondpark', titolo: 'The Royal Parks, Richmond Park', url: 'https://www.royalparks.org.uk/visit/parks/richmond-park' },
    { id: 'richmondview', titolo: 'Richmond Council, the view from Richmond Hill', url: 'https://www.richmond.gov.uk/preserving_the_view_from_richmond_hill' },
    { id: 'pavilion', titolo: 'Brighton & Hove Museums, Royal Pavilion, plan your visit', url: 'https://brightonmuseums.org.uk/visit/royal-pavilion-garden/plan-your-visit/' },
    { id: 'brightonmuseum', titolo: 'Brighton Museum & Art Gallery', url: 'https://brightonmuseums.org.uk/brighton-museum-art-gallery/plan-your-visit/' },
    { id: 'pier', titolo: 'Brighton Palace Pier', url: 'https://www.brightonpier.co.uk/' },
    { id: 'i360', titolo: 'Brighton i360, plan your visit', url: 'https://www.brightoni360.co.uk/plan-your-visit' },
    { id: 'sscp', titolo: 'Seven Sisters Country Park, getting here', url: 'https://www.sevensisters.org.uk/plan-your-visit/getting-here/' },
    { id: 'sscp-park', titolo: 'Seven Sisters Country Park, car parking', url: 'https://www.sevensisters.org.uk/plan-your-visit/car-parking/' },
    { id: 'sscp-orari', titolo: 'Seven Sisters Country Park, opening times', url: 'https://www.sevensisters.org.uk/plan-your-visit/opening-times/' },
    { id: 'birling', titolo: 'National Trust, Birling Gap and the Seven Sisters', url: 'https://www.nationaltrust.org.uk/visit/sussex/birling-gap-and-the-seven-sisters' },
    { id: 'bhbuses', titolo: 'Brighton & Hove Buses', url: 'https://www.buses.co.uk/' },
    { id: 'kingston-h', titolo: 'Kingston and Richmond NHS, emergencies and urgent care', url: 'https://kingstonandrichmond.nhs.uk/patients-and-families/coming-hospital/emergencies-and-urgent-care' },
    { id: 'rsch', titolo: 'NHS, Royal Sussex County Hospital', url: 'https://www.nhs.uk/services/hospital/royal-sussex-county-hospital/E0A3H/contact-details' },
    { id: 'edgh', titolo: 'East Sussex Healthcare, Eastbourne DGH', url: 'https://www.esht.nhs.uk/hospitals-and-community/eastbourne-dgh' },
  ],
}
