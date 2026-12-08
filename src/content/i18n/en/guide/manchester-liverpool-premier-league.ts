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
 * English translation of src/content/guide/manchester-liverpool-premier-league.ts.
 *
 * PDF guide «Manchester and Liverpool, with the Peak District and the Lake District».
 * The story comes from src/content/viaggi/99-manchester-liverpool-premier-league.md:
 * areas Rick has visited many times (his brother lived for four years in the
 * north of England), put in order as a practical route. The first person
 * stays only for his memories (Manchester more authentic than London, working-class
 * red-brick Liverpool, driving on the left).
 *
 * The trip states «4 days and 3 nights, plus a 3-day extension»: the guide follows the
 * text and covers all 7 days, with the extension marked as optional.
 *
 * Country sections (entry, health, money, phrasebook) from the London and
 * Cotswolds guide, without the rows on London transport. Italian Consulate in
 * Manchester, hospitals, Peak Cavern, Beatles Story, Mersey cruise,
 * Windermere boats and Anfield tour checked on 2 Dec 2026.
 * Road distances: OSRM on OpenStreetMap. Trains: distance along the line,
 * indicative times. Coordinates: OpenStreetMap (Nominatim) and
 * src/content/destinazioni/inghilterra.ts.
 */

/**
 * The country rows without those that only apply to London: in the «Transport»
 * section (index 3), rows 0 (London) and 1 (to and from Heathrow).
 * By position, so it does not depend on the wording of the translation.
 */
const primaDiPartireNord: SezioneTesto[] = primaDiPartireUK.map((s, i) =>
  i === 3 ? { ...s, righe: s.righe.filter((_, j) => j !== 0 && j !== 1) } : s,
)

export const guidaManchesterLiverpoolPremierLeague: Guida = {
  slug: 'manchester-liverpool-premier-league',
  tripSlug: 'manchester-liverpool-premier-league',
  paese: 'England',
  titolo: 'Manchester and Liverpool',
  sottotitolo: "Four days and three nights among the red bricks, the docks and the Premier League grounds, plus an optional three-day extension in the Peak District and the Lake District. Trains, trams, match tickets and useful numbers.",
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "My brother lived for four years in the north of England, and I went to visit him many, many times. I like Manchester because you still breathe a more authentic England than in London, which is by now a cosmopolitan city. In Liverpool there is even more of a working-class feel, in a good way, with its red-brick buildings.",
    "The route lines up two days in Manchester and two in Liverpool, all on foot, by tram and by train, then three optional days of nature: the Mam Tor ridge in the Peak District and the lakes of the Lake District, reachable without a car. Here you will find the legs with kilometres and times, opening hours and tickets for the places, how to buy match tickets and the numbers to keep in your pocket, from the Consulate in Manchester to the hospitals.",
    "I rechecked the information in December 2026. Some websites, like Manchester's transport one, cannot be read by automated checks: that data comes from the site factsheet of November and is marked at the end, among the things to recheck.",
  ],
  cosaInPiu: [
    "A page for each day with legs, kilometres, times and GPS coordinates",
    "How to buy tickets for United, City, Liverpool and Everton: membership, ticket exchange, hospitality",
    "Old Trafford and Anfield tours, free museums, the Beatles Story and the Mersey cruise with 2026 prices",
    "The extension without a car: train to Edale, Windermere boats, bus 555 to Keswick",
    "Italian Consulate in Manchester with its emergency number, hospitals with emergency departments city by city",
    "ETA at £20, budget in pounds with the ECB exchange rate of 2 Dec 2026, packing list and phrasebook",
  ],
  tappe: [
    { nome: 'Manchester', gps: [53.4808, -2.2426], giorno: 'Days 1-2 · Day 5', etichetta: 'destra' },
    { nome: 'Liverpool', gps: [53.4084, -2.9916], giorno: 'Days 3-4', etichetta: 'sinistra' },
    { nome: 'Edale', gps: [53.366, -1.816], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Castleton', gps: [53.344, -1.775], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Windermere and Bowness', gps: [54.3583, -2.9361], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Ambleside', gps: [54.43, -2.963], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Grasmere', gps: [54.4585, -3.0236], giorno: 'Days 6-7', etichetta: 'sinistra' },
    { nome: 'Keswick', gps: [54.6013, -3.1349], giorno: 'Day 7', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Manchester: the Northern Quarter and Ancoats',
      paginaSito: '/destinazioni/inghilterra/manchester',
      racconto:
        "From the airport the train reaches Piccadilly in about twenty minutes. You stay in the centre, between Piccadilly, the Northern Quarter and Deansgate, and do almost everything on foot. The afternoon is for the Northern Quarter, the district of old textile warehouses with murals, record shops and bars. To the east you move on to Ancoats, where the red-brick mills along the canal have become homes, restaurants and bakeries: it was the world's first industrial suburb. In the evening you have dinner between the two districts.",
      tratte: [
        { da: 'Manchester Airport', a: 'Manchester Piccadilly', km: 15, minuti: 20, mezzo: 'Northern or TransPennine Express train', nelMioViaggio: 'about every 10 minutes; at night one service an hour' },
      ],
      luoghi: [
        { nome: 'Northern Quarter', gps: [53.4835, -2.2351], biglietto: 'Free', nota: 'Murals, record shops, bars. You walk around from Piccadilly.', fonti: ['osm'] },
        { nome: 'Ancoats', gps: [53.485, -2.2276], biglietto: 'Free', nota: 'Mills along the Rochdale Canal; in the evening one of the areas for dinner.', fonti: ['osm'] },
        { nome: 'Mackie Mayor', indirizzo: '1 Eagle Street, Manchester M4 5BU', nota: 'The old meat market turned into a food hall, between the Northern Quarter and Ancoats.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Central Manchester, between Piccadilly, the Northern Quarter and Deansgate: walking distance from everything and close to the train for the airport and for Liverpool. Salford Quays is handy for Old Trafford but far from the evening life.",
      nota: "From the airport there is also the Metrolink tram to the centre and Victoria: it costs little, but is slower than the train. Trams and buses are paid with a contactless card, always the same one, to get the daily cap.",
    },
    {
      numero: 2,
      titolo: 'Manchester: museums, Castlefield and the match',
      paginaSito: '/destinazioni/inghilterra/manchester',
      racconto:
        "In the morning the John Rylands Library, the neo-Gothic library on Deansgate, open from Wednesday to Saturday. Then the National Football Museum, next to the cathedral. If you prefer the history of the city, go to the Science and Industry Museum, in the old Liverpool Road station, free but with some parts closed for restoration. Next to it is Castlefield, with the canals, the railway viaduct and the remains of the Roman fort. The afternoon is for the stadium: the match, if you have a ticket, well in advance for the atmosphere outside; otherwise the Old Trafford tour with the club museum, or the Etihad one.",
      tratte: [
        { da: 'Centre', a: 'Old Trafford', km: 6, minuti: 20, mezzo: 'Metrolink tram to Old Trafford or Wharfside' },
        { da: 'Centre', a: 'Etihad Stadium', km: 4, minuti: 15, mezzo: 'Metrolink tram to Etihad Campus' },
      ],
      luoghi: [
        { nome: 'John Rylands Library', indirizzo: '150 Deansgate, Manchester M3 3EH', orari: 'Wednesday-Saturday 10-17, last entry 16:40; closed from Sunday to Tuesday', biglietto: 'Free', web: 'library.manchester.ac.uk/rylands', gps: [53.4804, -2.2491], fonti: ['rylands', 'osm'] },
        { nome: 'National Football Museum', indirizzo: 'Urbis Building, Cathedral Gardens, Manchester M4 3BG', orari: 'Every day 10-17, last entry at 16', biglietto: 'Paid; the ticket is valid for 12 months', web: 'nationalfootballmuseum.com', gps: [53.4858, -2.2421], fonti: ['nfm', 'osm'] },
        { nome: 'Science and Industry Museum', indirizzo: 'Liverpool Road, Manchester M3 4FP', orari: 'Every day 10-17; closed from 24 to 26 December and on 1 January', biglietto: 'Free', web: 'scienceandindustrymuseum.org.uk', gps: [53.4773, -2.2547], nota: 'Some parts closed for restoration works.', fonti: ['sim', 'osm'] },
        { nome: 'Castlefield', gps: [53.4758, -2.2557], biglietto: 'Free', nota: 'Canals, viaducts and the reconstruction of the Roman fort of Mamucium.', fonti: ['osm'] },
        { nome: 'Old Trafford, tour and museum', indirizzo: 'Sir Matt Busby Way, Manchester M16 0RA', orari: 'Sunday-Thursday 9:30-16, Friday and Saturday 9:30-17; closed on home match days', biglietto: 'From £28 online (site factsheet, November 2026)', web: 'manutd.com', gps: [53.4631, -2.2914], fonti: ['mufc-tour', 'osm'] },
        { nome: 'Etihad Stadium, tour', indirizzo: 'Etihad Campus, Manchester M11 3FF', orari: 'Tour of about 75 minutes, starting from the South Stand', biglietto: 'Paid, price on the club website', web: 'mancity.com', gps: [53.4831, -2.2004], fonti: ['mcfc', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Second night in central Manchester.',
      nota: "On home match days the regular tours do not run: check the club fixtures before booking.",
      costiNoti: ['John Rylands Library and Science and Industry Museum free', 'Old Trafford tour from £28 online'],
    },
    {
      numero: 3,
      titolo: 'By train to Liverpool: Albert Dock, Pier Head and the Mersey',
      paginaSito: '/destinazioni/inghilterra/liverpool',
      racconto:
        "From Manchester Piccadilly the train reaches Liverpool Lime Street in about an hour. You get off in front of St George's Hall, the great neoclassical building, and walk down to the river. At the Royal Albert Dock there are the red-brick warehouses around the basin, the Beatles Story and, not far away, the Museum of Liverpool. At Pier Head stand the «Three Graces», with the Royal Liver Building and the two birds on its towers, and from there the one-hour cruise on the Mersey leaves. In the evening you eat around Ropewalks and Bold Street.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Liverpool Lime Street', km: 50, minuti: 55, mezzo: 'Northern or TransPennine Express train', nelMioViaggio: 'about an hour, a train roughly every half hour' },
        { da: 'Lime Street', a: 'Royal Albert Dock', km: 1.5, minuti: 20, mezzo: 'on foot' },
      ],
      luoghi: [
        { nome: 'St George\'s Hall', indirizzo: 'St George\'s Place, Liverpool L1 1JJ', orari: 'Visitor centre Monday-Saturday 9:30-17', biglietto: 'Visitor centre free', gps: [53.4086, -2.9801], fonti: ['osm'] },
        { nome: 'Royal Albert Dock', gps: [53.4003, -2.9927], biglietto: 'Free', nota: 'The largest group of Grade I listed buildings in the United Kingdom.', fonti: ['osm'] },
        { nome: 'The Beatles Story', indirizzo: 'Britannia Vaults, Royal Albert Dock, Liverpool L3 4AD', orari: 'Sunday-Friday 9-17:30, Saturday 9-18:30', biglietto: '£20 adults (16+), £16 concessions', web: 'beatlesstory.com', gps: [53.3993, -2.992], fonti: ['beatles', 'osm'] },
        { nome: 'Museum of Liverpool', indirizzo: 'Pier Head, Liverpool Waterfront, Liverpool L3 1DG', orari: 'In winter Tuesday-Sunday 10-16; closed on Mondays, except during school holidays', biglietto: 'Free', web: 'liverpoolmuseums.org.uk', gps: [53.403, -2.9956], fonti: ['nml', 'osm'] },
        { nome: 'Mersey cruise (River Explorer)', indirizzo: 'Pier Head Ferry Terminal, Georges Parade, Liverpool L3 1DP', orari: 'Hourly departures from Pier Head, on weekdays 10-16; at weekends in winter last departure at 15', biglietto: '£14 adults (16+)', web: 'merseyferries.co.uk', gps: [53.405, -2.995], nota: 'About 50 minutes, with recorded commentary.', fonti: ['mersey', 'osm'] },
        { nome: 'Tate Liverpool + RIBA North', indirizzo: 'RIBA North, Mann Island, Liverpool L3 1BP', orari: 'Every day 10-17:50; closed from 24 to 26 December', biglietto: 'Free', web: 'tate.org.uk/visit/tate-liverpool', gps: [53.4035, -2.9937], nota: 'While the Albert Dock building is being restored, the Tate exhibits at Mann Island.', fonti: ['tate-lpl', 'osm'] },
      ],
      mangiare: [],
      dormire: "Liverpool, around Liverpool ONE and the waterfront: walking distance from the Royal Albert Dock and Lime Street. On home match weekends prices go up: book as soon as you know the date.",
      nota: "The Merseyside Maritime Museum and the International Slavery Museum are closed for works. In the centre buses cost at most £2 a ride with any company.",
      costiNoti: ['Beatles Story £20', 'Mersey cruise £14', 'Museum of Liverpool free'],
    },
    {
      numero: 4,
      titolo: 'Liverpool: the cathedrals, the Cavern Club and Anfield',
      paginaSito: '/destinazioni/inghilterra/liverpool',
      racconto:
        "Hope Street links the two cathedrals. You start with the Anglican cathedral, the largest in the United Kingdom, with its tower: two lifts and 108 steps. At the other end of the street is the Catholic Metropolitan Cathedral, round, from the 1960s, with its lantern of coloured glass. Then down to the centre to Mathew Street, with the Cavern Club rebuilt next to the one where the Beatles played. The afternoon is for Anfield, with the Liverpool tour and museum; Everton fans go to the new Hill Dickinson Stadium on the river. In the evening you go back to Manchester for the extension, or fly home.",
      tratte: [
        { da: 'Liverpool ONE', a: 'Anfield', km: 4.7, minuti: 25, mezzo: 'bus 26 from Liverpool ONE or 17 from Queen Square' },
        { da: 'Liverpool Lime Street', a: 'Manchester Piccadilly', km: 50, minuti: 55, mezzo: 'train', nelMioViaggio: 'only if you continue with the extension' },
      ],
      luoghi: [
        { nome: 'Anglican Cathedral', indirizzo: 'St James\' Mount, Liverpool L1 7AZ', orari: 'Every day 10-18, on Sundays visits from 12; tower until 16:30', biglietto: 'Free entry; tower paid', web: 'liverpoolcathedral.org.uk', gps: [53.3975, -2.9731], fonti: ['cath-ang', 'osm'] },
        { nome: 'Metropolitan Cathedral', indirizzo: 'Mount Pleasant, Liverpool L3 5TQ', orari: 'Every day 7:30-18; crypt Monday-Saturday 10-16', biglietto: 'Free', web: 'liverpoolmetrocathedral.org.uk', gps: [53.4047, -2.9688], fonti: ['osm'] },
        { nome: 'Cavern Club', indirizzo: '10 Mathew Street, Liverpool L2 6RE', orari: 'Sunday-Wednesday 11-24, Thursday until 1, Friday and Saturday until 2', biglietto: '£6 during the day, day pass £8.50 (site factsheet, 2026)', web: 'cavernclub.com', gps: [53.4063, -2.9879], fonti: ['cavern', 'osm'] },
        { nome: 'Anfield, tour and museum', indirizzo: 'Anfield Road, Liverpool L4 0TH', orari: 'Tours every day 10-15, timed; museum 9-17', biglietto: 'Tour with museum £25-26 adults; museum only £14', web: 'liverpoolfc.com', gps: [53.4308, -2.9608], nota: 'There is also a matchday tour, at a different price.', fonti: ['lfc-tour', 'osm'] },
        { nome: 'Hill Dickinson Stadium (Everton)', indirizzo: 'Bramley-Moore Dock, Liverpool', biglietto: 'Tours only with online booking', web: 'hilldickinsonstadium.com', gps: [53.425, -3.0027], fonti: ['efc', 'osm'] },
      ],
      mangiare: [],
      dormire: "Central Manchester, if you continue with the extension; or a second night in Liverpool and the flight from John Lennon.",
      nota: "On match days there is also the 917 bus to Anfield. There is no train from Liverpool Airport: Arriva bus 500 runs to Liverpool ONE about every 15 minutes, £2 at most.",
      costiNoti: ['Anfield tour £25-26', 'Cavern Club £6 during the day'],
    },
    {
      numero: 5,
      titolo: 'Extension: Peak District, from Edale to Castleton via Mam Tor',
      paginaSito: '/destinazioni/inghilterra/peak-district',
      racconto:
        "The Hope Valley train reaches Edale in about three quarters of an hour. Edale is the village at the end of the valley where the Pennine Way begins. From here you climb Mam Tor, the «shivering mountain», and walk along the ridge with the Edale valley on one side and the Hope Valley on the other. You come down to Castleton, the village of the caves: Peak Cavern has the largest cave entrance in the country, Speedwell Cavern is visited by boat in a flooded mine. To get back you walk to Hope station, or take the 272 bus to Hathersage and the train.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Edale', km: 40, minuti: 45, mezzo: 'Northern train, Hope Valley line', nelMioViaggio: 'about 45 minutes, one train an hour' },
        { da: 'Edale', a: 'Castleton via Mam Tor', km: 9, minuti: 180, mezzo: 'on foot' },
        { da: 'Castleton', a: 'Hope station', km: 3, minuti: 40, mezzo: 'on foot' },
        { da: 'Hope', a: 'Manchester Piccadilly', km: 37, minuti: 45, mezzo: 'Northern train' },
      ],
      luoghi: [
        { nome: 'Mam Tor and the Great Ridge', gps: [53.3491, -1.8107], biglietto: 'Free; Mam Nick car park £4.50 for up to 4 hours', nota: 'Ridge exposed to the wind: boots and a jacket. Since 2026 you cannot stop on the Mam Tor and Winnats Pass roads: if you are by car, use the car parks.', fonti: ['osm'] },
        { nome: 'Peak Cavern', indirizzo: 'Peak Cavern Road, Castleton, Hope Valley S33 8WS', orari: 'Timed guided tours', biglietto: '£22.25 online, £24 at the ticket office; children 5-15 £13.75 online', web: 'peakcavern.co.uk', gps: [53.3403, -1.7785], fonti: ['peakcavern', 'osm'] },
        { nome: 'Speedwell Cavern', indirizzo: 'Winnats Pass, Castleton, Hope Valley S33 8WA', orari: 'Closed on 25 and 26 December and 1 January; may close because of flooding', biglietto: '£23.50 online, £25 at the ticket office (site factsheet, 2026)', web: 'speedwellcavern.co.uk', gps: [53.3414, -1.7921], fonti: ['speedwell', 'osm'] },
        { nome: 'Peveril Castle', indirizzo: 'Market Place, Castleton S33 8WQ', web: 'english-heritage.org.uk', nota: 'Closed until March 2027.', fonti: ['peveril', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Back in central Manchester. If you stay, there are pubs with rooms in Castleton and the Hope Valley.',
      nota: "In fog and wind the ridge is not pleasant: check the weather the evening before. Day 5 also works as a day trip from Manchester, on its own.",
      costiNoti: ['Peak Cavern £22.25 online', 'Speedwell Cavern £23.50 online'],
    },
    {
      numero: 6,
      titolo: 'Extension: Lake District, Windermere, Ambleside and Grasmere',
      paginaSito: '/destinazioni/inghilterra/lake-district',
      racconto:
        "From Manchester Piccadilly or the airport, Northern trains run direct to Windermere in just over two hours. You go down to Bowness, on the lake, and take the boat to Ambleside, at the other end of the longest lake in England. From Ambleside the 599 or 555 bus goes to Grasmere, William Wordsworth's village: Dove Cottage, where he lived, the museum next to it and his grave in St Oswald's churchyard. Around Grasmere lake there are easy walks, some of just an hour.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Windermere', km: 130, minuti: 135, mezzo: 'direct Northern train', nelMioViaggio: 'just over two hours' },
        { da: 'Windermere', a: 'Bowness Pier', km: 2.5, minuti: 10, mezzo: 'bus 599' },
        { da: 'Bowness', a: 'Ambleside (Waterhead)', km: 9, minuti: 35, mezzo: 'Red Cruise boat' },
        { da: 'Ambleside', a: 'Grasmere', km: 7.3, minuti: 15, mezzo: 'bus 599 or 555' },
      ],
      luoghi: [
        { nome: 'Windermere Lake Cruises, Bowness', indirizzo: 'Bowness Pier, Bowness-on-Windermere LA23 3HQ', orari: 'Summer season from 28 March to 1 November 2026; fewer sailings in winter', biglietto: 'Red Cruise Bowness-Ambleside return £19.20 adults, £11.60 children 5-15', web: 'windermere-lakecruises.co.uk', gps: [54.3583, -2.9361], nota: 'Return trip about an hour and a quarter. Freedom of the Lake 24 hours from £26.50.', fonti: ['wlc', 'osm'] },
        { nome: 'Ambleside', gps: [54.43, -2.963], biglietto: 'Free', nota: 'The boat docks at Waterhead, a kilometre south of the village.', fonti: ['osm'] },
        { nome: 'Dove Cottage and Wordsworth Museum', indirizzo: 'Town End, Grasmere LA22 9SH', orari: 'Tuesday-Saturday 10-16, last entry to the house 15:20; closed Sunday and Monday', biglietto: '£16 (site factsheet, 2026)', web: 'wordsworth.org.uk', gps: [54.4544, -3.0164], fonti: ['wordsworth', 'osm'] },
        { nome: 'Grasmere and St Oswald\'s Church', gps: [54.4585, -3.0236], biglietto: 'Free', nota: 'Next to the church is the Grasmere Gingerbread shop.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ambleside or Grasmere. In summer and at weekends the B&Bs fill up early.',
      nota: "For Hill Top, Beatrix Potter's house, you need timed tickets booked in advance, and without a car it is hard to reach: by the car and passenger ferry from Bowness and then on foot.",
      costiNoti: ['Bowness-Ambleside boat £19.20', 'Dove Cottage £16'],
    },
    {
      numero: 7,
      titolo: 'Extension: Keswick, Derwentwater and Catbells, then home',
      paginaSito: '/destinazioni/inghilterra/lake-district',
      racconto:
        "The 555 bus goes from Grasmere to Keswick, on Derwentwater. From the jetty the Keswick Launch leaves, the boat that goes round the lake: you get off at Hawes End and climb Catbells, the fell with the view over the lake and the mountains. The climb is short but steep, with a final stretch over rocks. Back in Keswick, half an hour on foot takes you to Castlerigg Stone Circle, the prehistoric ring of stones among the mountains. In the afternoon the 555 takes you back to Windermere, and from there the train goes to Manchester and the airport.",
      tratte: [
        { da: 'Grasmere', a: 'Keswick', km: 21, minuti: 35, mezzo: 'bus 555' },
        { da: 'Keswick', a: 'Hawes End', km: 3, minuti: 15, mezzo: 'Keswick Launch' },
        { da: 'Hawes End', a: 'top of Catbells and back', km: 4, minuti: 120, mezzo: 'on foot' },
        { da: 'Keswick', a: 'Castlerigg Stone Circle', km: 2.6, minuti: 30, mezzo: 'on foot' },
        { da: 'Keswick', a: 'Windermere', km: 34, minuti: 60, mezzo: 'bus 555' },
        { da: 'Windermere', a: 'Manchester Airport', km: 145, minuti: 140, mezzo: 'direct Northern train', nelMioViaggio: 'just over two hours' },
      ],
      luoghi: [
        { nome: 'Keswick and Derwentwater', indirizzo: 'Lakeside, Keswick CA12 5DJ (Keswick Launch jetty)', biglietto: 'Boat paid', web: 'keswick-launch.co.uk', gps: [54.5943, -3.1449], fonti: ['launch', 'osm'] },
        { nome: 'Catbells', gps: [54.5686, -3.1708], biglietto: 'Free', nota: 'In the rain the final rocks are slippery: hiking shoes.', fonti: ['osm'] },
        { nome: 'Castlerigg Stone Circle', indirizzo: 'Castle Lane, Keswick CA12 4RN', orari: 'Open at any reasonable time during daylight hours', biglietto: 'Free', web: 'english-heritage.org.uk', gps: [54.6028, -3.0984], fonti: ['castlerigg', 'osm'] },
      ],
      mangiare: [],
      dormire: "Home. If your flight is the same evening, allow for the bus and train: better to sleep another night and leave the next morning.",
      costiNoti: ['Castlerigg free'],
    },
  ],
  mappa: {
    percorso: ['Manchester', 'Liverpool', 'Manchester', 'Edale', 'Castleton', 'Manchester', 'Windermere', 'Ambleside', 'Grasmere', 'Keswick'],
    ritorno: ['Keswick', 'Windermere', 'Manchester'],
    legenda: 'Solid line: Manchester-Liverpool, Manchester-Edale and Manchester-Windermere trains, then boat and bus 555 to Keswick. Dashed line: bus 555 and train back from Keswick to Manchester.',
    notaTempi: 'Trains: distance along the line, indicative times; real timetables on National Rail. Buses and boats: indicative journey times. Walks without stops.',
    notaTempiFonti: ['nationalrail', 'osrm'],
    scalaKm: 25,
  },
  primaDiPartire: [
    ...primaDiPartireNord,
    {
      titolo: 'Trains, trams and buses in the north',
      righe: [
        { voce: 'Manchester Airport', valore: 'Train to Piccadilly about every 10 minutes, around twenty minutes; at night one service an hour. Metrolink tram to the centre every 12 minutes, £4.60 single, slower. Black cabs from the rank in front of the terminals, metered.', fonti: ['tfgm'] },
        { voce: 'Trams in Manchester', valore: 'Bee Network. You pay by contactless card, touching in at the start and out at the end: according to the site factsheet the daily cap is £7.10 across all zones, £4.90 outside the morning peak. Buses £2 a ride at most.', fonti: ['tfgm'] },
        { voce: 'Liverpool Airport', valore: 'There is no station. Arriva bus 500 runs to Liverpool ONE about every 15 minutes, from 4 to midnight, £2 at most. Buses 80A and 86A go via Liverpool South Parkway, where you continue by train.', fonti: ['lpl-airport'] },
        { voce: 'Buses in Liverpool', valore: 'Single ride £2 at most with any company; Solo day ticket for all Merseyside buses £5.90 (2026).', fonti: ['merseytravel'] },
        { voce: 'Regional trains', valore: 'Northern and TransPennine Express. Manchester-Liverpool about every half hour; Hope Valley line to Edale one train an hour; Manchester and the airport direct to Windermere. Off-Peak tickets cost less; timetables on nationalrail.co.uk.', fonti: ['nationalrail', 'northern'] },
        { voce: 'Lake District', valore: 'Stagecoach buses 599 (Windermere-Bowness-Ambleside-Grasmere) and 555 (Windermere-Ambleside-Grasmere-Keswick). Windermere boats and the Keswick Launch to cross the lakes.', fonti: ['stagecoach', 'wlc', 'launch'] },
        { voce: 'Car', valore: 'Not needed in the cities. Useful only in the national parks, for Hill Top, Chatsworth or Dovedale: pick it up at the end of the city days. Driving on the left is fine for me, but it takes practice. And in the countryside the roads can be narrow.', fonti: ['patente'] },
      ],
    },
    {
      titolo: 'The Premier League match',
      righe: [
        { voce: 'Official channels only', valore: 'In the United Kingdom selling or offering for sale a match ticket without the club\'s authorisation is an offence (Criminal Justice and Public Order Act 1994, section 166). Tickets from unauthorised resellers can be cancelled.', fonti: ['cjpoa'] },
        { voce: 'Manchester United', valore: 'Official Membership £37.50, Premium £70 (2026-27). One ticket per member on tickets.manutd.com; for the most popular matches there is a ballot.', fonti: ['mufc-tickets'] },
        { voce: 'Manchester City', valore: 'Matchday Membership £38 plus postage. Tickets from £20 to £60 depending on the match category. The Ticket Exchange opens three weeks before the match.', fonti: ['mcfc'] },
        { voce: 'Liverpool', valore: 'All Red Membership, Full £42.99 or Light £18.99: without it you cannot buy tickets. Returned seats are resold at face value to members on the Ticket Exchange.', fonti: ['lfc-membership'] },
        { voce: 'Everton', valore: 'Forever Blue Membership, with priority in ballots. Tickets from £55 to £75, prices frozen for 2026-27.', fonti: ['efc'] },
        { voce: 'Hospitality', valore: 'Official packages with a meal and a guaranteed seat, no membership needed: hospitality.manutd.com, hospitality.mancity.com, hospitality.liverpoolfc.com; for Everton, Seat Unique. They cost much more, but they are the safe way to see a specific match.' },
        { voce: 'Season', valore: 'From mid-August to May. Match dates and kick-off times change for TV until a few weeks before: book cancellable accommodation.' },
      ],
    },
    {
      titolo: 'Variants',
      righe: [
        { voce: '3 days', valore: 'A day and a half in Manchester and a day and a half in Liverpool, with the match or the tour of just one stadium.' },
        { voce: 'Peak District only', valore: 'Day 5 is enough, as a day trip from Manchester. With a car you add Chatsworth and Bakewell.' },
        { voce: 'Lake District only', valore: 'Days 6 and 7, with an extra night to do everything at a relaxed pace, or for Ullswater and Aira Force.' },
        { voce: 'With London', valore: 'From Liverpool Lime Street, Avanti West Coast trains run direct to London Euston, and from there the site\'s London and the Cotswolds itinerary.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaUK,
    ambasciata: [
      {
        nome: 'Consulate of Italy in Manchester',
        cosa: 'Covers central and northern England and the Isle of Man: stolen passports, emergency documents, assistance for Italian citizens',
        indirizzo: 'The Chancery, second floor, 58 Spring Gardens, Manchester M2 1EW',
        telefono: '+44 161 243 5956 · emergencies +44 7387 810771 (real emergencies only) · manchester.segreteria@esteri.it',
        web: 'consmanchester.esteri.it',
        stato: 'ufficiale',
        avviso: 'The hours of the emergency line are not clearly published: outside office hours the Crisis Unit of the Italian Foreign Ministry can also help.',
        fonti: ['cons-mcr', 'cons-mcr-emerg'],
      },
      {
        nome: 'Honorary Consulate of Italy in Liverpool',
        cosa: 'Honorary office reporting to the Manchester Consulate; by appointment',
        indirizzo: 'Oriel Chambers, 14 Water Street, Liverpool L2 8TD',
        telefono: 'liverpool.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['cons-mcr-rete'],
      },
      ambasciataUK[1],
    ],
    ospedali: [
      { nome: 'Manchester Royal Infirmary', cosa: 'Manchester, emergency department open 24 hours', indirizzo: 'Oxford Road, Manchester M13 9WL', telefono: '+44 161 276 1234 (switchboard)', stato: 'ufficiale', fonti: ['mri'] },
      { nome: 'Royal Liverpool University Hospital', cosa: 'Liverpool, the largest emergency department in Merseyside', indirizzo: 'Prescot Street, Liverpool L7 8XP', telefono: '+44 151 706 2000 (switchboard)', stato: 'ufficiale', fonti: ['rluh'] },
      { nome: 'Royal Lancaster Infirmary', cosa: 'Nearest emergency department to Windermere and Ambleside', indirizzo: 'Ashton Road, Lancaster LA1 4RP', stato: 'ufficiale', avviso: 'For an emergency in the Lake District call 999: the ambulance chooses the hospital.', fonti: ['rli'] },
      { nome: 'Cumberland Infirmary', cosa: 'Carlisle, emergency department for the Keswick area', indirizzo: 'Newtown Road, Carlisle CA2 7HY', telefono: '+44 1228 523444 (ask for A&E)', stato: 'ufficiale', fonti: ['cic'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Transport for Greater Manchester', cosa: 'Metrolink trams and Bee Network buses, contactless caps', web: 'tfgm.com', stato: 'ufficiale', fonti: ['tfgm'] },
        { nome: 'Merseytravel', cosa: 'Buses and Merseyrail trains in Liverpool, Solo tickets', web: 'merseytravel.gov.uk', stato: 'ufficiale', fonti: ['merseytravel'] },
        { nome: 'National Rail', cosa: 'Timetables and tickets for Northern, TransPennine and Avanti trains', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'Windermere Lake Cruises', cosa: 'Bowness-Ambleside boats and Freedom of the Lake', web: 'windermere-lakecruises.co.uk', stato: 'ufficiale', fonti: ['wlc'] },
        { nome: 'GOV.UK ETA', cosa: 'The only official website for the ETA, besides the UK ETA app', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Clubs and stadiums',
      nota: 'Tickets and tours only from the club websites.',
      notaFonti: ['cjpoa'],
      voci: [
        { nome: 'Manchester United', cosa: 'Membership, tickets, Old Trafford tour and museum', web: 'manutd.com', stato: 'ufficiale', fonti: ['mufc-tour', 'mufc-tickets'] },
        { nome: 'Manchester City', cosa: 'Matchday Membership, Ticket Exchange, Etihad tour', web: 'mancity.com', stato: 'ufficiale', fonti: ['mcfc'] },
        { nome: 'Liverpool FC', cosa: 'All Red Membership, Anfield tour and museum', web: 'liverpoolfc.com', stato: 'ufficiale', fonti: ['lfc-tour', 'lfc-membership'] },
        { nome: 'Everton FC', cosa: 'Forever Blue Membership, Hill Dickinson Stadium tour', web: 'evertonfc.com', stato: 'ufficiale', fonti: ['efc'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight from Italy to Manchester or Liverpool' },
      { voce: 'ETA', costo: '£20 per person' },
      { voce: 'Trams in Manchester', costo: '£7.10 a day at most', nota: 'contactless cap, from the site factsheet' },
      { voce: 'Buses in Liverpool', costo: '£2 a ride · Solo day ticket £5.90' },
      { voce: 'Manchester-Liverpool train and the extension trains', nota: 'check on National Rail: Off-Peak tickets cost less' },
      { voce: 'Club membership', costo: 'from £18.99 to £70', nota: 'depending on the club, 2026-27' },
      { voce: 'Match ticket', costo: 'from £20 to £75', nota: 'depending on the club and the match' },
      { voce: 'Stadium tour', costo: 'Anfield £25-26 · Old Trafford from £28' },
      { voce: 'Beatles Story', costo: '£20' },
      { voce: 'Mersey cruise', costo: '£14' },
      { voce: 'John Rylands Library, Science and Industry Museum, Museum of Liverpool, Tate', costo: 'free' },
      { voce: 'Peak Cavern', costo: '£22.25 online' },
      { voce: 'Bowness-Ambleside boat', costo: '£19.20 return' },
      { voce: 'Dove Cottage', costo: '£16' },
      { voce: 'Hotels, 3 nights (6 with the extension)', nota: 'on match weekends prices go up' },
      { voce: 'Meals and pubs' },
    ],
    nota: 'Late-2026 prices per adult. Where there is no figure, there is no verified data: it depends on dates and how far ahead you book.',
    cambio: 'Reference exchange rate: €1 = £0.834 (ECB, 2 Dec 2026). £10 is about €12.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport (the Italian identity card is not enough)', 'ETA linked to the passport', 'EHIC (TEAM) and travel insurance', 'Match tickets on the club app, with your phone charged', 'Stadium tour bookings', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Waterproof jacket, in every season', 'Layers: jumper or fleece', 'Comfortable shoes for the city', 'Boots or hiking shoes for Mam Tor and Catbells', 'Scarf and hat for the stadium, in winter'] },
    { gruppo: 'Tech', voci: ['Adapter for type G sockets', 'A single contactless card for trams and buses (or a single phone)', 'Power bank', 'Offline maps of the Peak District and the Lake District'] },
    { gruppo: 'Stadium', voci: ['Small bag: large bags are not allowed in Premier League grounds', 'Identity document, which is sometimes asked for at the gates'] },
  ],
  lingua: linguaInglese,
  frasario: [
    ...frasarioInglese,
    {
      gruppo: 'At the stadium',
      frasi: [
        { it: 'Match', loc: 'Match · game', nota: 'it is «football», never «soccer»' },
        { it: 'Start of the match', loc: 'Kick-off' },
        { it: 'Section of the ground', loc: 'Stand', nota: 'e.g. «Stretford End», «The Kop»' },
        { it: 'Entrance gate', loc: 'Turnstile' },
        { it: 'Finding your seat', loc: 'Where\'s my seat?', nota: 'block, row, seat' },
        { it: 'A tied result · no goals', loc: 'Draw · nil-nil' },
      ],
    },
  ],
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'The trip: Manchester and Liverpool in a long weekend', path: '/viaggi/manchester-liverpool-premier-league' },
    { titolo: 'England, the overview', path: '/destinazioni/inghilterra' },
    { titolo: 'Manchester', path: '/destinazioni/inghilterra/manchester' },
    { titolo: 'Liverpool', path: '/destinazioni/inghilterra/liverpool' },
    { titolo: 'Peak District', path: '/destinazioni/inghilterra/peak-district' },
    { titolo: 'Lake District', path: '/destinazioni/inghilterra/lake-district' },
    { titolo: 'London and the Cotswolds', path: '/viaggi/londra-cotswolds' },
  ],
  consultate: 'Checked on 2 Dec 2026. Prices, opening hours and match dates change often: before paying, always check the official source.',
  nonVerificato: [
    'Daily tram caps in Manchester (£7.10 and £4.90) and the airport tram fare: the TfGM website does not respond to automated checks, figures from the site factsheet of November 2026; a 2025 source gave different caps for bus plus tram',
    'Old Trafford tour price: the club website does not show the figure to automated checks; other sources give £29-39 depending on the period',
    'Prices of the Etihad and Hill Dickinson Stadium tours, and of the Anglican cathedral tower',
    'Membership and ticket prices 2026-27 for the four clubs: from the site factsheet of November 2026, not rechecked in December',
    'Hours of the Manchester Consulate emergency line',
    'Prices of Speedwell Cavern, Dove Cottage and the Cavern Club: from the site factsheet of November 2026',
    'Windermere boat price: from the draft 2026 summer timetable; winter timetables and fares of the Keswick Launch',
    'Northern and TransPennine train fares; estimated rail distance Manchester-Windermere',
    'Names of hotels and restaurants: not noted on the trip',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'cons-mcr', titolo: 'Consulate of Italy in Manchester', url: 'https://consmanchester.esteri.it/en/' },
    { id: 'cons-mcr-emerg', titolo: 'Consulate of Italy in Manchester, emergency numbers', url: 'https://consmanchester.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'cons-mcr-rete', titolo: 'Consulate of Italy in Manchester, offices and honorary consulates', url: 'https://consmanchester.esteri.it/en/chi-siamo/gli-uffici/the-offices-and-the-consular-network/' },
    { id: 'tfgm', titolo: 'Transport for Greater Manchester, contactless', url: 'https://tfgm.com/contactless' },
    { id: 'merseytravel', titolo: 'Merseytravel, bus tickets', url: 'https://www.merseytravel.gov.uk/' },
    { id: 'lpl-airport', titolo: 'Liverpool John Lennon Airport, getting here', url: 'https://www.liverpoolairport.com/' },
    { id: 'northern', titolo: 'Northern Railway', url: 'https://www.northernrailway.co.uk/' },
    { id: 'stagecoach', titolo: 'Stagecoach, Lake District buses', url: 'https://www.stagecoachbus.com/' },
    { id: 'cjpoa', titolo: 'Criminal Justice and Public Order Act 1994, section 166', url: 'https://www.legislation.gov.uk/ukpga/1994/33/section/166' },
    { id: 'mufc-tour', titolo: 'Manchester United, Old Trafford tour and museum', url: 'https://www.manutd.com/en/club/visit-old-trafford/museum-stadium-tours' },
    { id: 'mufc-tickets', titolo: 'Manchester United, tickets and membership', url: 'https://tickets.manutd.com/' },
    { id: 'mcfc', titolo: 'Manchester City, tickets, membership and tours', url: 'https://www.mancity.com/tickets' },
    { id: 'lfc-tour', titolo: 'Liverpool FC, Anfield tour prices', url: 'https://bookings.liverpoolfc.com/stadiumtours/booking/pricing.htm' },
    { id: 'lfc-membership', titolo: 'Liverpool FC, All Red membership', url: 'https://www.liverpoolfc.com/tickets' },
    { id: 'efc', titolo: 'Everton FC and Hill Dickinson Stadium', url: 'https://www.evertonfc.com/tickets' },
    { id: 'rylands', titolo: 'The University of Manchester, John Rylands Research Institute and Library', url: 'https://www.library.manchester.ac.uk/rylands/' },
    { id: 'nfm', titolo: 'National Football Museum', url: 'https://www.nationalfootballmuseum.com/' },
    { id: 'sim', titolo: 'Science and Industry Museum', url: 'https://www.scienceandindustrymuseum.org.uk/' },
    { id: 'beatles', titolo: 'The Beatles Story, prices', url: 'https://www.beatlesstory.com/prices' },
    { id: 'nml', titolo: 'National Museums Liverpool', url: 'https://www.liverpoolmuseums.org.uk/' },
    { id: 'mersey', titolo: 'Mersey Ferries, River Explorer Cruise', url: 'https://www.merseyferries.co.uk/our-cruises/river-explorer-cruise/' },
    { id: 'tate-lpl', titolo: 'Tate Liverpool + RIBA North', url: 'https://www.tate.org.uk/visit/tate-liverpool' },
    { id: 'cath-ang', titolo: 'Liverpool Cathedral', url: 'https://www.liverpoolcathedral.org.uk/' },
    { id: 'cavern', titolo: 'The Cavern Club', url: 'https://www.cavernclub.com/' },
    { id: 'peakcavern', titolo: 'Peak Cavern, prices', url: 'https://peakcavern.co.uk/admission-prices/' },
    { id: 'speedwell', titolo: 'Speedwell Cavern', url: 'https://www.speedwellcavern.co.uk/' },
    { id: 'peveril', titolo: 'English Heritage, Peveril Castle', url: 'https://www.english-heritage.org.uk/visit/places/peveril-castle/' },
    { id: 'wlc', titolo: 'Windermere Lake Cruises, 2026 summer timetable', url: 'https://s3.eu-west-2.amazonaws.com/cdn.windermere-lakecruises.co.uk/pdf/summer_timetable_2026_early_draft_web.pdf' },
    { id: 'wordsworth', titolo: 'Wordsworth Grasmere, Dove Cottage', url: 'https://wordsworth.org.uk/' },
    { id: 'launch', titolo: 'Keswick Launch', url: 'https://www.keswick-launch.co.uk/' },
    { id: 'castlerigg', titolo: 'English Heritage, Castlerigg Stone Circle', url: 'https://www.english-heritage.org.uk/visit/places/castlerigg-stone-circle/' },
    { id: 'mri', titolo: 'NHS, Manchester Royal Infirmary', url: 'https://www.nhs.uk/services/hospital/manchester-royal-infirmary/R0A02/contact-details' },
    { id: 'rluh', titolo: 'NHS, Royal Liverpool University Hospital', url: 'https://www.nhs.uk/services/hospital/royal-liverpool-university-hospital/REMRQ/contact-details' },
    { id: 'rli', titolo: 'NHS, A&E search (Royal Lancaster Infirmary)', url: 'https://www.nhs.uk/service-search/find-an-accident-and-emergency-service/results?location=LA22+9QY' },
    { id: 'cic', titolo: 'NHS, Cumberland Infirmary, A&E', url: 'https://www.nhs.uk/services/hospital/cumberland-infirmary/RNN62/departments/SRV0001/accident-and-emergency-aande' },
  ],
}
