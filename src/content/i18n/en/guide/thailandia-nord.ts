import type { FonteGuida, Guida } from '@/content/guide/types'
import { guidaThailandia } from './thailandia'

/**
 * English translation of src/content/guide/thailandia-nord.ts.
 *
 * PDF guide «Northern Thailand». The story comes from src/content/viaggi/94-thailandia-nord.md
 * and src/content/viaggi-dati/thailandia-nord.ts. Rick went to Chiang Mai and the Elephant
 * Nature Park on a trip separate from the beach loop: the first person stays only there.
 * Pai, Chiang Rai and the Golden Triangle are written as an impersonal guide.
 *
 * Language, phrasebook, numbers, emergency numbers, the embassy in Bangkok and Bumrungrad
 * come from the English «Thailand» guide (./thailandia.ts). Checked on 2 Dec 2026.
 *
 * Road distances and times: OSRM on OpenStreetMap, free-flowing traffic. Train: rail distance
 * given by the source; flight: straight line. Coordinates: OpenStreetMap (Nominatim) and site pages.
 */

const daGuidaThailandia = (ids: string[]): FonteGuida[] =>
  guidaThailandia.fonti.filter((f) => ids.includes(f.id))

export const guidaThailandiaNord: Guida = {
  slug: 'thailandia-nord',
  tripSlug: 'thailandia-nord',
  paese: 'Thailand',
  titolo: 'Northern Thailand',
  sottotitolo: 'From Bangkok by night train to Chiang Mai, then Pai, Chiang Rai and the Golden Triangle on the Mekong. Thirteen days, with a well-chosen day with the elephants.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'The classic trip to Thailand is the beach one, and it already has its own guide. This is the other Thailand: mountains, wooden temples, evening markets and a slower pace. I went to Chiang Mai on a separate trip, and the morning with the elephants at the Elephant Nature Park is still one of my best memories of the country. Pai, Chiang Rai and the Golden Triangle are described as a guide, with the practical information.',
    'The loop goes north from Bangkok on the night train, stops almost a week in Chiang Mai, spends two nights in Pai and ends in Chiang Rai and on the Mekong, with the flight back from Chiang Rai. Here you will find the legs with kilometres and times, the 2026 tickets, the coordinates to open on your phone, the criteria for choosing a serious elephant centre and the numbers you need if something goes wrong.',
    'I rechecked the rules on 2 December 2026. Since 15 September 2026 Italian citizens enter visa-free for 30 days, no longer 60, and the Thailand Digital Arrival Card must be filled in online within the three days before arrival.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres and times, 2026 tickets, GPS coordinates and a QR code to the site page',
    'The night train from Krung Thep Aphiwat: times, classes and how to book on the railway website',
    'How to choose an elephant centre: the questions to ask and the World Animal Protection list',
    'The Italian Foreign Ministry\'s warnings on the Golden Triangle and the border with Myanmar',
    'Italian honorary consulate in Chiang Mai, embassy in Bangkok, hospitals in Chiang Mai and Chiang Rai',
    'Budget in baht and in euros at the ECB rate, packing for cold mountain mornings, phrasebook',
  ],
  tappe: [
    { nome: 'Bangkok', gps: [13.74935, 100.49186], giorno: 'Days 1-2', etichetta: 'sotto' },
    { nome: 'Chiang Mai', gps: [18.78821, 98.98138], giorno: 'Days 3-6 · Day 9', etichetta: 'sotto' },
    { nome: 'Doi Inthanon', gps: [18.58848, 98.48746], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Elephant Nature Park', gps: [19.2136, 98.8584], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Pai', gps: [19.35811, 98.44058], giorno: 'Days 7-8', etichetta: 'sinistra' },
    { nome: 'Chiang Rai', gps: [19.90716, 99.83099], giorno: 'Days 10-13', etichetta: 'sinistra' },
    { nome: 'Golden Triangle · Sop Ruak', gps: [20.35326, 100.08268], giorno: 'Day 12', etichetta: 'sopra' },
    { nome: 'Chiang Saen', gps: [20.27407, 100.08361], giorno: 'Day 12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Bangkok',
      paginaSito: '/destinazioni/thailandia/bangkok',
      racconto:
        'The first day is for getting over the flight. From Suvarnabhumi to the city there are two ways: the Airport Rail Link to Phaya Thai, just under half an hour, or a public taxi from the official desk in arrivals, with the meter on. A hotel near the river or a metro stop is the best choice, because tomorrow you tour the temples and in the evening you leave with your backpack. The afternoon is light: a public boat on the Chao Phraya, dinner in Chinatown along Yaowarat Road when the stalls light up, and an early night. The humid heat of the first day is more tiring than you expect.',
      tratte: [{ da: 'Suvarnabhumi Airport (BKK)', a: 'Phaya Thai', km: 38, minuti: 47, mezzo: 'taxi or Airport Rail Link', nelMioViaggio: 'about 26 minutes on the Airport Rail Link' }],
      luoghi: [
        { nome: 'Suvarnabhumi Airport (BKK)', gps: [13.68188, 100.74858], nota: 'Airport Rail Link from the basement to Phaya Thai, up to 45 THB, from about 6:00 to midnight. Public taxis from the desk on floor 1: meter plus a 50 THB surcharge and tolls. People in arrivals offering a fixed fare without the meter usually ask double. The TDAC must be filled in before you leave, not here.', fonti: ['osm'] },
        { nome: 'Chinatown, Yaowarat Road', indirizzo: 'Yaowarat Road, Samphanthawong, Bangkok', nota: 'Street food after sunset. You get there by MRT metro (Wat Mangkon) or by boat.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Bangkok, near the river or in Silom, handy for the metro and the next day\'s temples. The name of the hotel is not in the trip.',
      nota: 'Drink a lot and do not overfill the programme. The Bangkok page on the site has the rest of the city.',
    },
    {
      numero: 2,
      titolo: 'The temples of Bangkok and the night train to Chiang Mai',
      paginaSito: '/destinazioni/thailandia/bangkok',
      racconto:
        'Early in the morning the Grand Palace with Wat Phra Kaew, the temple of the Emerald Buddha: go in at opening time, before the groups and the worst of the heat. Ten minutes\' walk away is Wat Pho, with the 46-metre reclining Buddha, and from there the ferry crosses the river to Wat Arun. All three require covered shoulders and knees. In the evening you go to Krung Thep Aphiwat station, where the long-distance trains leave from: the old Hua Lamphong is no longer used for the north. Second-class air-conditioned sleepers are the most common compromise, and the staff make up the beds after departure. Bring dinner and water from outside.',
      tratte: [
        { da: 'Grand Palace', a: 'Krung Thep Aphiwat station', km: 11, minuti: 15, mezzo: 'taxi or Grab' },
        { da: 'Krung Thep Aphiwat', a: 'Chiang Mai', km: 744, minuti: 755, mezzo: 'night train', nelMioViaggio: '12-14 hours' },
      ],
      luoghi: [
        { nome: 'Grand Palace and Wat Phra Kaew', indirizzo: 'Na Phra Lan Road, Phra Nakhon, Bangkok', orari: 'Every day 8:30-15:30 (ticket sales); sometimes closed for royal ceremonies', biglietto: '500 THB', web: 'royalgrandpalace.th', gps: [13.74935, 100.49186], nota: 'The official website gives 15:30 as closing time on one page and 16:30 on another: treat 15:30 as the last entry. Shoulders and knees covered, no tight trousers.', fonti: ['grandpalace', 'osm'] },
        { nome: 'Wat Pho', indirizzo: '2 Sanam Chai Road, Phra Nakhon, Bangkok', biglietto: '300 THB', gps: [13.74635, 100.49274], fonti: ['watpho-tbv', 'osm'] },
        { nome: 'Wat Arun', indirizzo: 'Arun Amarin Road, Bangkok Yai (on the other bank)', biglietto: '200 THB', gps: [13.7439, 100.48851], nota: 'The ferry to the other bank leaves from Tha Tien pier, opposite Wat Pho.', fonti: ['watarun-idc', 'osm'] },
        { nome: 'Krung Thep Aphiwat station', indirizzo: 'Bang Sue, Bangkok', gps: [13.80398, 100.54186], nota: 'Train 9, Special Express: departs 18:40, arrives in Chiang Mai 7:15. Train 13: departs 20:05, arrives 8:40 (times from an unofficial source). Tickets only on dticket.railway.co.th or at the station: during Thai holidays the sleepers sell out weeks ahead.', fonti: ['treno', 'srt', 'osm'] },
      ],
      mangiare: [],
      dormire: 'On the train, a second-class air-conditioned sleeper. The lower berths are wider than the upper ones.',
      nota: 'If you are short of time, take a domestic flight to Chiang Mai (just over an hour) and gain half a day, but pay for an extra night in a hotel.',
      costiNoti: ['Grand Palace 500 THB · Wat Pho 300 THB · Wat Arun 200 THB', 'Sleeper: price depends on train and berth, on dticket.railway.co.th'],
    },
    {
      numero: 3,
      titolo: 'Chiang Mai: arrival and the old town',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'You arrive in the morning. From the station to the old town you go by red songthaew, the pick-up with benches that works as a shared taxi, or by Grab. The old town is enclosed by a square moat and you get around on foot or by bike. There are three temples: Wat Phra Singh, the most revered; Wat Chedi Luang, with the great stupa partly destroyed by an earthquake in the 16th century; Wat Sri Suphan, the silver temple, in the silversmiths\' quarter just south of the walls. Women may not enter the ordination hall of Wat Sri Suphan. In Chiang Mai the pace changes compared with Bangkok and the south, and you feel it from the first day. After the night on the train, keep the afternoon slow.',
      tratte: [{ da: 'Chiang Mai station', a: 'Old town', km: 5, minuti: 7, mezzo: 'songthaew or Grab' }],
      luoghi: [
        { nome: 'Wat Phra Singh', indirizzo: 'Samlarn Road, old town, Chiang Mai', gps: [18.78821, 98.98138], nota: 'Many temples in the old town are by donation.', fonti: ['osm'] },
        { nome: 'Wat Chedi Luang', indirizzo: 'Phra Pokklao Road, old town, Chiang Mai', biglietto: 'about 40-50 THB for foreigners', gps: [18.78714, 98.98678], fonti: ['osm'] },
        { nome: 'Wat Sri Suphan', indirizzo: 'Wualai Road Soi 2, Chiang Mai', gps: [18.77854, 98.98332], nota: 'The silver temple. Women may not enter the ordination hall.', fonti: ['osm'] },
        { nome: 'Tha Phae Gate', indirizzo: 'East side of the moat, Chiang Mai', gps: [18.7877, 98.9933], nota: 'Meeting point for many tours and start of the Sunday Walking Street.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'The old town or around Tha Phae Gate, handy on foot: guesthouses and boutique hotels from about €25 to €80 a night. I did not note down the name of the hotel.',
      nota: 'Songthaew: agree the price before getting in.',
    },
    {
      numero: 4,
      titolo: 'Doi Suthep, Wat Pha Lat and the evening market',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Wat Phra That Doi Suthep is the temple on the mountain above the city, with the golden stupa and a staircase of more than three hundred steps between two naga; there is also a funicular. Go early in the morning. If you have the legs, walk up the Monk\'s Trail, which starts at the end of Suthep Road, is marked with orange strips tied to the trees and passes Wat Pha Lat, a stone and wooden temple in the forest with a stream over the rocks. Monks live on the trail and at Wat Pha Lat: walk in silence and dressed for a temple. To come down there are songthaews in the car park. In the evening, if it is Saturday, the Wualai walking market; if it is Sunday, the Sunday Walking Street on Ratchadamnoen Road; on other days the Night Bazaar, more touristy.',
      tratte: [{ da: 'Old town', a: 'Doi Suthep', km: 16, minuti: 27, mezzo: 'shared songthaew from the end of Suthep Road' }],
      luoghi: [
        { nome: 'Wat Phra That Doi Suthep', indirizzo: 'Doi Suthep-Pui National Park, Chiang Mai', biglietto: 'about 30 THB for foreigners; funicular about 20-50 THB', gps: [18.8048, 98.9216], fonti: [] },
        { nome: 'Wat Pha Lat and Monk\'s Trail', indirizzo: 'Trail from the end of Suthep Road', biglietto: '100 THB for foreigners on the park trails, since 1 Oct 2025', gps: [18.7963, 98.9363], nota: 'If you arrive by car on the main road you do not pay for the trail. After rain the trail is slippery.', fonti: ['doisuthep-fee'] },
        { nome: 'Weekend walking markets', indirizzo: 'Saturday on Wualai Road; Sunday on Ratchadamnoen Road from Tha Phae Gate', orari: 'From about 16:00 to 22:00-23:00', biglietto: 'Free entry', gps: [18.788, 98.988], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, old town.',
      nota: 'Shoes with a good grip for the Monk\'s Trail.',
      costiNoti: ['Doi Suthep about 30 THB · park trail 100 THB · funicular 20-50 THB'],
    },
    {
      numero: 5,
      titolo: 'Cooking class or Doi Inthanon',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Two options. The first is a Thai cooking class, which in Chiang Mai usually starts with shopping at the market and ends at the table: it is the right place to learn khao soi, the northern coconut curry noodle soup. Many classes are on farms outside town and pick you up from your hotel; there are morning and afternoon ones. The second is Doi Inthanon, the highest mountain in Thailand, 2,565 metres, as a day trip with a driver or a tour: the Wachirathan waterfall, the two royal pagodas, the trail through the moss forest near the summit. At the top it is cool even when it is T-shirt weather in the city. Leave early, because the clouds rise during the morning.',
      tratte: [{ da: 'Chiang Mai', a: 'Doi Inthanon summit', km: 103, minuti: 120, mezzo: 'car with driver' }],
      luoghi: [
        { nome: 'Doi Inthanon National Park', indirizzo: 'Chom Thong, Chiang Mai province', biglietto: '300 THB for foreigners (children aged 3-14 150 THB); car 30 THB', gps: [18.58848, 98.48746], nota: 'The two royal pagodas are not run by the park and have a separate ticket: sources give different figures.', fonti: ['inthanon', 'osm'] },
        { nome: 'Wachirathan waterfall', indirizzo: 'Road 1009 to the summit, Doi Inthanon', gps: [18.54205, 98.59836], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, old town.',
      nota: 'A jumper in your backpack. Book the cooking class the day before, and the driver with the price agreed before you set off.',
      costiNoti: ['Doi Inthanon 300 THB plus 30 THB for the car, pagodas extra'],
    },
    {
      numero: 6,
      titolo: 'A day with the elephants, done the right way',
      paginaSito: '/esperienze/thailandia/elephant-nature-park',
      racconto:
        'I went to the Elephant Nature Park, in the Mae Taeng valley, and the morning with the elephants, without ever riding them, is still one of my best memories of Thailand. A good day is above all walking behind the animals at a distance, watching them eat, graze or roll in the mud, and listening to the people who work there tell you where each elephant comes from. Book days in advance, directly on the centre\'s website, and almost all of them pick you up from your hotel. Before paying, read the programme: if it includes riding them, washing them or bathing with them, it is not the right place. You come back tired in the evening, and a dinner near the hotel is enough.',
      tratte: [{ da: 'Chiang Mai', a: 'Elephant Nature Park', km: 57, minuti: 65, mezzo: 'the centre\'s van', nelMioViaggio: 'about an hour and a half with the hotel pick-ups' }],
      luoghi: [
        {
          nome: 'Elephant Nature Park',
          indirizzo: 'Mae Taeng valley, Chiang Mai province (office in town)',
          biglietto: 'Half day 2,500 THB adults, 1,250 THB children aged 3-11; transport from Chiang Mai included',
          web: 'elephantnaturepark.org',
          gps: [19.2136, 98.8584],
          nota: 'Founded by Saengduean «Lek» Chailert. In December 2025 World Animal Protection described it as a high-welfare centre that still offers hand feeding over a barrier, temporarily removed from its «elephant-friendly» list because of a legal investigation. Check the updated list before booking. Payments are non-refundable.',
          fonti: ['enp', 'wap'],
        },
      ],
      mangiare: [{ nome: 'Lunch at the centre', cosa: 'Lunch is included in the morning half day', stato: 'usato', fonti: ['enp'] }],
      dormire: 'Chiang Mai, old town.',
      nota: 'Clothes that can get dirty, closed shoes, sunscreen and repellent. The questions for recognising a serious centre are on the «Before you leave» page.',
      costiNoti: ['Elephant Nature Park, half day: 2,500 THB (about €68)'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Pai: the village in the valley, the canyon and the hot springs',
      paginaSito: '/destinazioni/thailandia/pai-mae-hong-son',
      racconto:
        'By minivan to Pai, on a narrow mountain road full of bends. If you get car sick, take something before leaving and sit at the front. Minivans leave several times a day from Arcade station or pick you up at your hotel, with a single stop halfway. Pai is a village in a green valley, with guesthouses, cafés and the Walking Street evening market. The first afternoon is for settling in and climbing to Wat Phra That Mae Yen, the white Buddha on the hill to the east, with the view over the valley. On the second day, in the morning, the Tha Pai hot springs and the Mo Paeng waterfall; if bends do not bother you, go up to the Yun Lai viewpoint. Keep Pai Canyon for sunset: the paths on the red earth ridges have no railings, and you walk back to the car park by torchlight.',
      tratte: [
        { da: 'Chiang Mai (Arcade station)', a: 'Pai', km: 130, minuti: 138, mezzo: 'minivan', nelMioViaggio: '3 and a half to 4 hours with the stop' },
        { da: 'Pai', a: 'Tha Pai hot springs', km: 8, minuti: 14, mezzo: 'songthaew, driver or scooter' },
        { da: 'Pai', a: 'Pai Canyon', km: 8, minuti: 9, mezzo: 'songthaew, driver or scooter' },
      ],
      luoghi: [
        { nome: 'Walking Street and evening market', indirizzo: 'Centre of Pai, near the minivan station', orari: 'Every evening from sunset', gps: [19.35956, 98.44238], fonti: [] },
        { nome: 'Wat Phra That Mae Yen', indirizzo: 'Hill to the east of the village', gps: [19.34995, 98.45443], nota: 'A long staircase or a road to the top. Shoulders and knees covered.', fonti: [] },
        { nome: 'Tha Pai hot springs', indirizzo: 'South-east of the village', biglietto: 'about 300 THB for foreigners', gps: [19.30741, 98.47598], fonti: [] },
        { nome: 'Mo Paeng waterfall', indirizzo: 'Road towards Santichon and Yun Lai', gps: [19.37901, 98.37546], nota: 'Slippery rocks: sandals with grip.', fonti: [] },
        { nome: 'Pai Canyon', indirizzo: 'Road 1095 towards Chiang Mai, south of the village', biglietto: 'Free access', gps: [19.30469, 98.4529], nota: 'Arrive at least an hour before sunset. No stunts for photos: the edges crumble.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Two nights in Pai: guesthouses in the centre, handy for the market, or bungalows just outside, quieter but you need transport.',
      nota: 'Scooters only with an International Driving Permit with category A, helmet fastened and insurance that covers the bike. Many rental scooters are not registered. Pai is in Mae Hong Son province, where the Italian Foreign Ministry advises avoiding the areas closest to the Myanmar border: the village and the surroundings on this loop are far from it, the loop towards Mae Hong Son is not.',
      costiNoti: ['Minivan Chiang Mai-Pai: a few hundred baht, more expensive on online portals than at the station', 'Tha Pai hot springs about 300 THB'],
    },
    {
      numero: 9,
      titolo: 'Back to Chiang Mai and Nimman',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Minivan back to Chiang Mai, on the same winding road: with a morning departure you arrive by lunchtime. The afternoon in Nimman, the quarter of Nimmanhaemin Road and its numbered sois, with roasteries using coffee from the surrounding mountains, or a last temple in the old town, or a Thai massage. It is the breathing day before the last part of the loop. Buy the bus ticket to Chiang Rai today: during holidays the morning departures fill up.',
      tratte: [
        { da: 'Pai', a: 'Chiang Mai (Arcade station)', km: 130, minuti: 138, mezzo: 'minivan', nelMioViaggio: 'about 3 and a half hours' },
        { da: 'Old town', a: 'Nimman', km: 4, minuti: 5, mezzo: 'Grab' },
      ],
      luoghi: [
        { nome: 'Nimman', indirizzo: 'Nimmanhaemin Road, Chiang Mai', gps: [18.7996, 98.9676], nota: 'Speciality coffee, restaurants, the One Nimman and Maya shopping centres.', fonti: [] },
        { nome: 'Arcade station', indirizzo: 'Chiang Mai Arcade Bus Terminal 2, Kaeo Nawarat Road', gps: [18.80018, 99.01746], nota: 'Buses to Chiang Rai and many minivans to Pai leave from here.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, old town or Nimman (from about €40 to €120 a night).',
    },
    {
      numero: 10,
      titolo: 'From Chiang Mai to Chiang Rai and the White Temple',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'Bus from Arcade station to Chiang Rai: about three and a half hours, there is no train. The bus arrives at the terminal in the centre, a few steps from the clock tower. The afternoon is for Wat Rong Khun, the White Temple, just outside town: it was conceived by the artist Chalermchai Kositpipat, who opened it to visitors in 1997. It is white and covered in mirrors, with a bridge over a sea of outstretched hands. Go towards the end of the day, when the tour coaches have left. No photos in the main hall, and the murals mix Buddhist imagery with characters from films and comics.',
      tratte: [
        { da: 'Chiang Mai (Arcade station)', a: 'Chiang Rai, terminal 1', km: 181, minuti: 170, mezzo: 'bus', nelMioViaggio: 'about 3 and a half hours' },
        { da: 'Chiang Rai centre', a: 'White Temple', km: 13, minuti: 12, mezzo: 'Grab or songthaew' },
      ],
      luoghi: [
        { nome: 'Chiang Rai Bus Terminal 1', indirizzo: 'Phaholyothin Road, centre of Chiang Rai', gps: [19.90467, 99.83447], fonti: ['osm'] },
        { nome: 'Wat Rong Khun, the White Temple', indirizzo: 'Pa O Don Chai, about 13 km south of Chiang Rai', orari: 'Every day 8:00-17:30, last entry around 17:00', biglietto: '200 THB for foreigners since 1 Jan 2026; Thais enter free', gps: [19.82467, 99.76333], fonti: ['tempiobianco', 'tempiobianco-orari'] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centre, around the clock tower: three nights in the same place.',
      nota: 'Temple clothing.',
      costiNoti: ['Bus Chiang Mai-Chiang Rai: estimates range from about 200 to 460 THB depending on class and channel', 'White Temple 200 THB'],
    },
    {
      numero: 11,
      titolo: 'Chiang Rai: the Blue Temple and Baan Dam',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'In the morning Wat Rong Suea Ten, the Blue Temple, all blue and gold, with a large white Buddha in the hall: it was decorated by a pupil of Chalermchai, and first thing in the morning the light is best and there is almost nobody. Then Baan Dam, the Black House, north of the city: a complex of dark buildings designed by the artist Thawan Duchanee, with his works. It is a private art museum, not a temple. Animal skins, horns and bones are part of the installations, and some people find them upsetting. The afternoon in the centre, the evening at the night market and the clock tower, which lights up with a light show.',
      tratte: [
        { da: 'Chiang Rai centre', a: 'Blue Temple', km: 4, minuti: 5, mezzo: 'Grab' },
        { da: 'Blue Temple', a: 'Baan Dam', km: 9, minuti: 10, mezzo: 'Grab' },
      ],
      luoghi: [
        { nome: 'Wat Rong Suea Ten, the Blue Temple', indirizzo: 'Rimkok, Mueang Chiang Rai', biglietto: 'Free entry', gps: [19.92336, 99.84176], fonti: ['osm'] },
        { nome: 'Baan Dam, the Black House', indirizzo: 'Nang Lae, north of Chiang Rai', orari: '9:00-17:00, with a midday break', biglietto: 'about 80 THB', gps: [19.9921, 99.8607], fonti: [] },
        { nome: 'Clock tower', indirizzo: 'Centre of Chiang Rai', gps: [19.90716, 99.83099], fonti: [] },
        { nome: 'Night market', indirizzo: 'Phaholyothin Road, next to the bus terminal', gps: [19.90524, 99.83407], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centre.',
      nota: 'Baan Dam closes for the lunch break: arrive in the morning or after 13:00.',
    },
    {
      numero: 12,
      titolo: 'The Golden Triangle: Hall of Opium, Sop Ruak and Chiang Saen',
      paginaSito: '/destinazioni/thailandia/triangolo-d-oro',
      racconto:
        'A day with a driver or a tour heading north-east. At Sop Ruak the Ruak river flows into the Mekong, and from the bank you can see Laos and Myanmar. Close by is the Hall of Opium, the Mae Fah Luang foundation\'s museum on opium growing and trade in the region: it is the most serious part of the day and needs a couple of hours. The best order is to leave early, do the museum first, then the viewpoint and lunch by the river, and finish in Chiang Saen, with the walls and the ruins of the ancient temples, in the afternoon. Along the river you are offered boat trips and visits to the Lao market island: the border is something you look at from the Thai bank, not something you cross.',
      tratte: [
        { da: 'Chiang Rai', a: 'Hall of Opium', km: 72, minuti: 66, mezzo: 'car with driver' },
        { da: 'Hall of Opium', a: 'Sop Ruak', km: 2, minuti: 3, mezzo: 'car with driver' },
        { da: 'Sop Ruak', a: 'Chiang Saen', km: 10, minuti: 11, mezzo: 'car with driver' },
        { da: 'Chiang Saen', a: 'Chiang Rai', km: 61, minuti: 53, mezzo: 'car with driver' },
      ],
      luoghi: [
        { nome: 'Hall of Opium, Golden Triangle Park', indirizzo: 'Sop Ruak, Wiang, Chiang Saen', orari: 'Tuesday to Sunday 8:30-16:00, closed on Mondays', biglietto: '200 THB for foreigners', gps: [20.3629, 100.07295], nota: 'Do not confuse it with the House of Opium, a small private museum near the viewpoint (50 THB).', fonti: ['hallopium'] },
        { nome: 'Sop Ruak, the Golden Triangle viewpoint', indirizzo: 'Sop Ruak, Chiang Saen', gps: [20.35326, 100.08268], fonti: [] },
        { nome: 'Chiang Saen', indirizzo: 'Chiang Saen, Chiang Rai province', gps: [20.27407, 100.08361], nota: 'Walls, Wat Pa Sak outside the walls to the west, Wat Phra That Chedi Luang and the national museum in the centre.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centre.',
      nota: 'Carry your passport: there are checkpoints along the border roads. The Italian Foreign Ministry advises maximum caution in the Golden Triangle area, especially near the borders.',
      costiNoti: ['Hall of Opium 200 THB', 'Driver for the day: price to agree at the hotel before leaving'],
    },
    {
      numero: 13,
      titolo: 'Flight from Chiang Rai to Bangkok and home',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'Flight from Chiang Rai airport to Bangkok, just over an hour, and a connection with the long-haul flight, with a few hours\' margin. Check on the ticket whether you land at Suvarnabhumi (BKK) or Don Mueang (DMK): they are two different airports, far apart, and getting from one to the other takes at least an hour. On domestic flights the baggage allowance is often lower, so weigh your suitcase after two weeks of markets. If you are carrying on to the sea, fly south instead of going home.',
      tratte: [
        { da: 'Chiang Rai centre', a: 'Chiang Rai Airport (CEI)', km: 9, minuti: 10, mezzo: 'Grab or taxi' },
        { da: 'Chiang Rai (CEI)', a: 'Bangkok (BKK)', km: 704, minuti: 80, mezzo: 'flight' },
      ],
      luoghi: [
        { nome: 'Mae Fah Luang Chiang Rai International Airport (CEI)', indirizzo: 'Ban Du, Mueang Chiang Rai', gps: [19.95541, 99.87723], nota: 'Check-in for domestic flights at least an hour before.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Flight home.',
      nota: 'Leave at least three or four hours between the domestic and the long-haul flight. E-cigarettes are banned on departure too.',
    },
  ],
  mappa: {
    percorso: ['Bangkok', 'Chiang Mai', 'Doi Inthanon', 'Chiang Mai', 'Elephant', 'Chiang Mai', 'Pai', 'Chiang Mai', 'Chiang Rai', 'Golden', 'Chiang Saen', 'Chiang Rai'],
    ritorno: ['Chiang Rai', 'Bangkok'],
    legenda: 'Solid line: the loop by night train, car, minivan and bus from Bangkok to the Mekong. Dashed line: the return flight from Chiang Rai to Bangkok.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): by minivan, with the bends and the stop, Pai takes 3 and a half to 4 hours. The train has the rail distance and the timetable of train 9; the flight is a straight line.',
    notaTempiFonti: ['osrm', 'treno'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' validity on entry and two blank pages, undamaged. By law you must carry it at all times.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'Since 15 September 2026 Italian citizens enter visa-free for tourism for up to 30 days, extendable by another 30 at the Immigration Bureau, which decides case by case. You need an onward ticket within 60 days; you may be asked to show 20,000 THB per person. A maximum of two visa-free entries per year. This loop, even with the beach, fits within the 30 days.', fonti: ['vs', 'tat-visto'] },
        { voce: 'TDAC', valore: 'Thailand Digital Arrival Card, mandatory, to be filled in within the 3 days before arrival, only on tdac.immigration.go.th. It is free: sites that ask for money are not official.', fonti: ['vs', 'tdac'] },
        { voce: 'Customs', valore: 'Duty-free allowance of 1 litre of spirits and 200 cigarettes. E-cigarettes are banned, disposable ones included: heavy fines and risk of arrest.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'Not mandatory but strongly recommended, with medical expenses, direct payment of treatment and repatriation: private hospitals are excellent and very expensive. Check that it covers the scooter, if you ride one.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money, phone, power, time',
      righe: [
        { voce: 'Currency', valore: 'Thai baht (THB). On 2 December 2026 one euro was worth 36.97 THB: 1,000 THB is about €27.', fonti: ['bce'] },
        { voce: 'Cash', valore: 'Needed at the evening markets, on songthaews, in Pai and at temples. Cards are fine in hotels and shopping centres.' },
        { voce: 'Cards', valore: 'Viaggiare Sicuri reports many cases of card cloning, in shopping centres too. Keep your receipts.', fonti: ['vs'] },
        { voce: 'SIM and eSIM', valore: 'The 4G network covers the cities and most non-urban areas. You can buy a local SIM or an eSIM on arrival at Suvarnabhumi. Grab works in Bangkok, Chiang Mai and Chiang Rai; less so in Pai.', fonti: ['vs'] },
        { voce: 'Power', valore: '230 V, 50 Hz. The official sockets are types C and O, but hotels have all sorts: universal adapter.', fonti: ['prese'] },
        { voce: 'Time zone', valore: 'Six hours ahead of Italian time in winter, five when Italy is on summer time. In December: noon in Italy is 18:00 in Chiang Mai.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Night train', valore: 'From Krung Thep Aphiwat, no longer from Hua Lamphong. Train 9 at 18:40, arriving 7:15; train 13 at 20:05, arriving 8:40. Booking on dticket.railway.co.th; during Thai holidays the seats sell out weeks ahead.', fonti: ['treno', 'srt'] },
        { voce: 'Minivan to Pai', valore: 'From Arcade station or with hotel pick-up, several departures a day. It costs more on online portals than at the counter.', fonti: ['minivan'] },
        { voce: 'Bus to Chiang Rai', valore: 'From Arcade station, frequent departures, about 3 and a half hours.', fonti: ['bus-cr'] },
        { voce: 'Scooter', valore: 'You need an International Driving Permit with category A: category B alone is not enough and your insurance may not pay out. Helmet compulsory, traffic drives on the left. The WHO estimates about 5,500 deaths a year among scooter and motorbike riders.', fonti: ['vs'] },
        { voce: 'Drink-driving', valore: 'Limit 0.05%.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate and air',
      righe: [
        { voce: 'When', valore: 'From November to February, the cool dry season: 25-30 °C by day, in the mountains below 10 °C in the morning. From June to October heavy rain; from mid-February to April smoke from agricultural fires.', fonti: ['vs'] },
        { voce: 'Air quality', valore: 'In some months the north, Chiang Mai included, is covered by smoke from field and forest fires. Check the index on aqicn.org before you leave and during the trip; if you have asthma, bring FFP2 masks.' },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Mosquitoes', valore: 'Dengue is endemic, and chikungunya is also present; Chiang Rai has been among the worst-hit provinces in recent years. Repellent and covering clothes, especially at dawn and dusk.', fonti: ['vs'] },
        { voce: 'Vaccinations', valore: 'None mandatory for travellers arriving from Italy. For hepatitis A, typhoid and Japanese encephalitis, talk to your doctor or your ASL (Italian local health service).', fonti: ['vs'] },
        { voce: 'Hospitals', valore: 'Public ones of a good standard, private ones excellent and expensive. List on the emergencies page.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety and rules',
      righe: [
        { voce: 'Golden Triangle and Myanmar', valore: 'The Italian Foreign Ministry advises maximum caution in the Golden Triangle, near the borders with Laos and Myanmar, and avoiding the areas closest to the Myanmar border, in particular in the provinces of Mae Hong Son and Tak. The border is something to look at, not to cross.', fonti: ['vs'] },
        { voce: 'Alcohol', valore: 'Since 29 May 2026 it can be sold from 11:00 to midnight, without the old 14:00-17:00 break. It remains banned in temples, public offices, parks and on public transport; on major religious days and at elections sales may be suspended. Minimum age 20.', fonti: ['tat-alcol'] },
        { voce: 'Cannabis', valore: 'Recreational use is banned; since 26 June 2025 you need a prescription to buy it in shops. Strict checks at airports.', fonti: ['vs'] },
        { voce: 'Drinks', valore: 'Cases of spiked drinks followed by theft have been reported: do not leave your glass unattended.', fonti: ['vs'] },
        { voce: 'Theft', valore: 'Under Thai law even stealing an item of little value can lead to prison: in the Suvarnabhumi duty-free shops, be careful not to walk out of the shop with goods in your hand.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Temples and etiquette',
      righe: [
        { voce: 'Clothes', valore: 'Shoulders and knees covered, shoes off outside the halls. A sarong in your backpack solves almost everything.' },
        { voce: 'Monks', valore: 'Women do not touch monks or hand them objects directly; on the Monk\'s Trail walk in silence.' },
        { voce: 'Head and feet', valore: 'Do not touch anyone\'s head, do not point your feet towards the Buddha or towards people.' },
        { voce: 'Royal family', valore: 'Insulting the monarchy is a crime, online too. In cinemas and some stations people stand for the anthem.' },
        { voce: 'Tone', valore: 'Viaggiare Sicuri advises avoiding an aggressive tone in arguments, especially in public.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Elephants: how to choose',
      righe: [
        { voce: 'Why no riding', valore: 'To make an elephant accept a tourist on its back, a bath or a trick, it has to be trained. According to World Animal Protection, close contact points to cruel methods. Since December 2019 ABTA also considers riding, shows, bathing and contact without a barrier unacceptable.', fonti: ['wap'] },
        { voce: 'Why «no riding» is not enough', valore: 'Many centres have removed the saddles and switched to washing, river bathing and photos. These can hide the same exploitation: training with punishment and animals often chained.', fonti: ['wap'] },
        { voce: 'The questions', valore: 'Do you watch or touch? Do the elephants walk, graze and stay in groups, or do they wait for tourists in chains? Are there babies to touch? Can you see hooks? How many animals, how much land, how many visitors a day? Is the programme full of activities with the elephants, or is it mostly walking and watching?' },
        { voce: 'The list', valore: 'In December 2025, for Chiang Mai, World Animal Protection listed ChangChill, Burm and Emily\'s Elephant Sanctuary, Kindred Spirit Elephant Sanctuary and the LIFE Project of the Mahouts Elephant Foundation. The list changes: read it again before booking.', fonti: ['wap'] },
      ],
    },
    {
      titolo: 'Variants',
      righe: [
        { voce: 'Mae Hong Son loop, +3-4 days', valore: 'From Pai west to Mae Hong Son and back to Chiang Mai via Mae Sariang. Endless bends and lorries: only by car with a driver, or by motorbike if you already ride well. It is the area near the Myanmar border where the Italian Foreign Ministry asks travellers to avoid travelling: check Viaggiare Sicuri before deciding.', fonti: ['vs'] },
        { voce: 'Sukhothai, +2 days', valore: 'The historical park of the first capital, a UNESCO World Heritage Site since 1991, between Bangkok and Chiang Mai. Check the connections at the time.' },
        { voce: 'With the beach', valore: 'From Day 13 fly south instead of home, and carry on with the Andaman loop (Khao Sok, Krabi, Phi Phi): from November to February the season is good both in the north and on the Andaman Sea. You often go through Bangkok.' },
        { voce: 'Shorter', valore: 'With three weeks in all, skip Pai and keep Chiang Mai, Chiang Rai and the Golden Triangle, then ten days or so at the beach.' },
      ],
    },
  ],
  emergenze: {
    numeri: guidaThailandia.emergenze.numeri,
    ambasciata: [
      ...guidaThailandia.emergenze.ambasciata.filter((c) => c.nome.startsWith('Embassy')),
      {
        nome: 'Honorary Consulate of Italy in Chiang Mai',
        cosa: 'The closest one for the whole north',
        indirizzo: '4/73 Moo Baan Nanthawan, Nimmanhemin Road, T. Suthep, A. Muang, Chiang Mai 50200',
        telefono: '+66 95 676 7505 · chiangmai.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Chiang Mai Ram Hospital', cosa: 'Chiang Mai, private, 24-hour A&E (emergency department)', indirizzo: '8 Boon Rueangrit Road, Sriphum, Mueang Chiang Mai 50200', telefono: '+66 52 004 699', gps: [18.79511, 98.97766], stato: 'ufficiale', avviso: 'Number from the Australian embassy list; other lists give the switchboard +66 53 920 300.', fonti: ['ospedali-aus', 'osm'] },
      { nome: 'Bangkok Hospital Chiang Mai', cosa: 'Chiang Mai, private, trauma centre and 24-hour A&E', indirizzo: '88/8-9 Moo 6, Nong Pa Khrang, Mueang Chiang Mai', telefono: '+66 52 089 888 · 1719 from a Thai phone', web: 'bangkokhospital.com/en/chiangmai', gps: [18.78849, 99.0262], stato: 'ufficiale', fonti: ['bh-cm', 'osm'] },
      { nome: 'Overbrook Hospital', cosa: 'Chiang Rai, private, in the centre', indirizzo: '17 Singhaklai Road, Wiang, Mueang Chiang Rai 57000', telefono: '+66 53 910 100', gps: [19.91192, 99.82873], stato: 'ufficiale', avviso: 'Unofficial local source; another number given is +66 53 711 366.', fonti: ['overbrook', 'osm'] },
      ...guidaThailandia.emergenze.ospedali
        .filter((o) => o.nome.startsWith('Bumrungrad'))
        .map((o) => ({ ...o, cosa: o.cosa.replace('A&E (emergency department)', 'A&E') })),
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies',
      voci: [
        { nome: 'Thailand Digital Arrival Card', cosa: 'The only portal for the TDAC, which is free', web: 'tdac.immigration.go.th', stato: 'ufficiale', fonti: ['tdac'] },
        { nome: 'State Railway of Thailand (SRT), online ticket office', cosa: 'Sleepers on the Bangkok-Chiang Mai night train', web: 'dticket.railway.co.th', stato: 'ufficiale', fonti: ['srt'] },
        { nome: 'Grand Palace', cosa: 'Opening hours and closures for royal ceremonies', web: 'royalgrandpalace.th', stato: 'ufficiale', fonti: ['grandpalace'] },
        { nome: 'Tourism Authority of Thailand, Rome office', cosa: 'Information before you leave', indirizzo: 'Via Barberini 68, 00187 Roma', telefono: '+39 06 4201 4422 · info@turismothailandese.it', web: 'tourismthailand.org', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Elephants',
      nota: 'The Elephant Nature Park is the centre I went to. The others are those on the World Animal Protection list of December 2025, not tried by me.',
      notaFonti: ['wap'],
      voci: [
        { nome: 'Elephant Nature Park', cosa: 'Half day, full day, overnight in the park, weekly volunteering', web: 'elephantnaturepark.org', stato: 'usato', avviso: 'Temporarily removed from the World Animal Protection «elephant-friendly» list because of a legal investigation (December 2025).', fonti: ['enp', 'wap'] },
        { nome: 'World Animal Protection, guide to elephant-friendly venues', cosa: 'The updated list to check before booking', web: 'worldanimalprotection.org/elephant-friendly-tourist-guide', stato: 'ufficiale', fonti: ['wap'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-Bangkok' },
      { voce: 'Sleeper Bangkok-Chiang Mai', nota: 'depends on train and berth, on dticket.railway.co.th' },
      { voce: 'Grand Palace', costo: '500 THB', nota: 'about €13.50' },
      { voce: 'Wat Pho and Wat Arun', costo: '500 THB', nota: '300 + 200 THB' },
      { voce: 'Doi Suthep and trail', costo: 'about 130 THB', nota: '30 + 100 THB, funicular extra' },
      { voce: 'Doi Inthanon', costo: '300 THB', nota: 'plus car and pagodas; driver extra' },
      { voce: 'Elephant Nature Park, half day', costo: '2,500 THB', nota: 'about €68, transport included' },
      { voce: 'Minivan Chiang Mai-Pai and back', nota: 'a few hundred baht each way' },
      { voce: 'Tha Pai hot springs', costo: 'about 300 THB' },
      { voce: 'Bus Chiang Mai-Chiang Rai', costo: 'about 200-460 THB' },
      { voce: 'White Temple', costo: '200 THB' },
      { voce: 'Baan Dam', costo: 'about 80 THB' },
      { voce: 'Hall of Opium', costo: '200 THB' },
      { voce: 'Driver for the Golden Triangle' },
      { voce: 'Flight Chiang Rai-Bangkok' },
      { voce: 'Accommodation', nota: 'Chiang Mai old town about €25-80 a night, Nimman €40-120' },
    ],
    nota: '2026 tickets from the sources given on each page. The empty rows depend on dates and choices: you fill them in. On this loop there are no costs noted by me.',
    cambio: 'ECB exchange rate on 2 December 2026: €1 = 36.97 THB. For 1,000 THB, count on about €27.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Undamaged passport, 6 months\' validity', 'TDAC filled in and saved on your phone', 'Ticket out of Thailand', 'Policy with medical expenses and repatriation', 'International Driving Permit with category A, if you want a scooter', 'Credit card and a spare one', 'Cash for markets, songthaews and Pai', 'This guide, printed'] },
    { gruppo: 'Clothes', voci: ['Long trousers and T-shirts that cover your shoulders, for the temples', 'A sarong', 'Sweatshirt or fleece for the mornings on Doi Inthanon and in Pai', 'Light jacket for the air-conditioned train', 'Closed shoes with grip for the Monk\'s Trail and the canyon', 'Sandals that are easy to take off', 'Clothes that can get dirty for the day with the elephants', 'Swimsuit for the hot springs'] },
    { gruppo: 'Day pack', voci: ['Repellent', 'Sunscreen and hat', 'Head torch for the walk back from Pai Canyon', 'Car sickness tablets, for the road to Pai', 'Power bank', 'FFP2 masks if the air is bad', 'Offline maps'] },
    { gruppo: 'Tech and health', voci: ['Universal adapter', 'Personal medicines with prescription', 'Anti-diarrhoea tablets and rehydration salts', 'Earplugs for the train', 'No e-cigarette'] },
  ],
  lingua: guidaThailandia.lingua,
  frasario: guidaThailandia.frasario,
  numeri: guidaThailandia.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/thailandia-nord' },
    { titolo: 'Thailand, country guide', path: '/destinazioni/thailandia' },
    { titolo: 'Bangkok', path: '/destinazioni/thailandia/bangkok' },
    { titolo: 'Chiang Mai', path: '/destinazioni/thailandia/chiang-mai' },
    { titolo: 'Elephant Nature Park', path: '/esperienze/thailandia/elephant-nature-park' },
    { titolo: 'Pai and the Mae Hong Son loop', path: '/destinazioni/thailandia/pai-mae-hong-son' },
    { titolo: 'Chiang Rai', path: '/destinazioni/thailandia/chiang-rai' },
    { titolo: 'Golden Triangle', path: '/destinazioni/thailandia/triangolo-d-oro' },
    { titolo: 'The beach loop in the south', path: '/viaggi/thailandia' },
  ],
  consultate: 'Consulted on 2 December 2026. Prices, opening hours and rules change: before paying, always check the official source.',
  nonVerificato: [
    '2026 price of the night train sleepers: unofficial sources disagree, check on dticket.railway.co.th',
    'Times of trains 9 and 13: they come from an unofficial website',
    'Prices and times of the minivans to Pai and the buses to Chiang Rai: only booking portals and estimates',
    'Ticket for the royal pagodas on Doi Inthanon: sources give 20, 40 or 100 THB',
    'Wat Chedi Luang (40-50 THB), Doi Suthep (30 THB), funicular, Tha Pai hot springs (300 THB) and Baan Dam (80 THB): figures from the site\'s pages and the trip, without an official 2026 source',
    'Hall of Opium opening hours: sources give 8:00 or 8:30 as opening time',
    'Coordinates of Chinatown (Yaowarat): not included',
    'Public hospital in Pai: address and phone not verified; for a serious emergency go down to Chiang Mai',
    'Names of hotels and restaurants: they are not in the trip',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Thailand country page (updated 23 Sep 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/THA.json' },
    { id: 'tat-visto', titolo: 'TAT News, new visa exemption rules from 15 September 2026', url: 'https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/' },
    { id: 'tdac', titolo: 'Thailand Digital Arrival Card, official portal', url: 'https://tdac.immigration.go.th/arrival-card/' },
    { id: 'tat-alcol', titolo: 'TAT News, new alcohol sales hours (May 2026)', url: 'https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/' },
    { id: 'bce', titolo: 'European Central Bank, euro reference exchange rates (2 Dec 2026)', url: 'https://data.ecb.europa.eu/data/datasets/EXR' },
    { id: 'grandpalace', titolo: 'The Grand Palace, official website', url: 'https://www.royalgrandpalace.th/en/search/palace' },
    { id: 'watpho-tbv', titolo: 'The Better Vacation, Wat Pho (unofficial source)', url: 'https://thebettervacation.com/bangkok-city/wat-pho-bangkok/' },
    { id: 'watarun-idc', titolo: 'IDC Travel, Wat Arun (unofficial source)', url: 'https://www.idctravel.com/attraction/wat-arun.html' },
    { id: 'srt', titolo: 'State Railway of Thailand, online ticket office', url: 'https://dticket.railway.co.th' },
    { id: 'treno', titolo: 'Train36, Bangkok-Chiang Mai night train (unofficial source)', url: 'https://www.train36.com/night-train-bangkok-to-chiang-mai.html' },
    { id: 'doisuthep-fee', titolo: 'Chiang Mai City Life, entrance fees at Doi Suthep-Pui from October 2025', url: 'https://www.chiangmaicitylife.com/citynews/general/entrance-fees-required-at-doi-suthep-pui-starting-october-2025/' },
    { id: 'inthanon', titolo: 'Thai National Parks, Doi Inthanon', url: 'https://www.thainationalparks.com/doi-inthanon-national-park' },
    { id: 'enp', titolo: 'Elephant Nature Park, half-day visit (official website)', url: 'https://www.elephantnaturepark.org/enp/visit-volunteer/projects/half-day-morning-111/view' },
    { id: 'wap', titolo: 'World Animal Protection, guide to elephant-friendly venues', url: 'https://www.worldanimalprotection.org/elephant-friendly-tourist-guide' },
    { id: 'minivan', titolo: '12Go, Chiang Mai-Pai (booking portal)', url: 'https://12go.asia/en/travel/chiang-mai/pai' },
    { id: 'bus-cr', titolo: 'Omio, Greenbus Chiang Mai-Chiang Rai (booking portal)', url: 'https://www.omio.co.uk/coaches/chiang-mai/chiang-rai-eqnau' },
    { id: 'tempiobianco', titolo: 'Khaosod English, the White Temple doubles the ticket price for foreigners (November 2025)', url: 'https://www.khaosodenglish.com/tourism/2025/11/10/chiang-rais-white-temple-doubles-admission-fee-for-foreign-tourists/' },
    { id: 'tempiobianco-orari', titolo: 'Thai Holiday Guide, Wat Rong Khun (updated June 2026, unofficial source)', url: 'https://www.thaiholidayguide.com/attraction/wat-rong-khun-white-temple/' },
    { id: 'hallopium', titolo: 'Thai Holiday Guide, Hall of Opium (unofficial source)', url: 'https://www.thaiholidayguide.com/attraction/the-hall-of-opium-golden-triangle-park/' },
    { id: 'ospedali-aus', titolo: 'Australian Embassy in Thailand, hospital list (August 2025)', url: 'https://thailand.embassy.gov.au/files/bkok/Hospital%20List%20(August%202025).pdf' },
    { id: 'bh-cm', titolo: 'Bangkok Hospital Chiang Mai, FAQ', url: 'https://www.bangkokhospital.com/en/chiangmai/page/faq-bcm' },
    { id: 'overbrook', titolo: 'Chiang Rai Times, emergency numbers in Chiang Rai', url: 'https://www.chiangraitimes.com/chiang-rai-guide/emergency-numbers-in-chiang-rai/' },
    ...daGuidaThailandia(['bumrungrad', 'prese', 'wikivoyage']),
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
