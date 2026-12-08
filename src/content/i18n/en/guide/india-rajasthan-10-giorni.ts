import type { Guida } from '@/content/guide/types'
import {
  ambasciataIndia,
  cambioIndia,
  fontiIndia,
  fontiOspedaliIndia,
  frasiBaseIndia,
  guidaIndiaRajasthanVaranasi as viaggioLungo,
  linguaIndia,
  numeriEmergenzaIndia,
  numeriHindi,
  ospedaliDelhi,
  ospedaliRajasthan,
  sezioniPaeseIndia,
} from './india-rajasthan-varanasi'

/**
 * English translation of src/content/guide/india-rajasthan-10-giorni.ts.
 *
 * PDF guide «India: Rajasthan in 10 days». The story comes from
 * src/content/viaggi/76-india-rajasthan-10-giorni.md and
 * src/content/viaggi-dati/india-rajasthan-10-giorni.ts (day titles: the current ones
 * from the markdown). It is the short version of the trip Rick made
 * (india-rajasthan-varanasi): the places are the ones he saw, the ten-day sequence
 * is a proposal. The days are in guidebook voice; first person only for the
 * memories of the long trip (the Taj twice, the Jaipur dinners, street food,
 * the driver).
 *
 * The country parts (entry, e-Visa, health, money, IRCTC trains, safety,
 * etiquette, embassy, hospitals, Hindi phrasebook) come from the English guide of the
 * long trip, src/content/i18n/en/guide/india-rajasthan-varanasi.ts.
 * Road distances: OSRM on OpenStreetMap data, realistic times. Trains and flight:
 * straight-line distance. Coordinates: OpenStreetMap and the destination page.
 */

export const guidaIndiaRajasthan10Giorni: Guida = {
  slug: 'india-rajasthan-10-giorni',
  tripSlug: 'india-rajasthan-10-giorni',
  paese: 'India',
  titolo: 'India: Rajasthan in 10 days',
  sottotitolo: 'From Delhi to the Taj Mahal, then Jaipur, Jodhpur and the lakes of Udaipur: fast trains, a driver for two legs, a flight home. Tickets, legs and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'This is the short, ten-day version of my long trip to India, the one with Varanasi, the night trains and the driver. The places are the ones I saw; here they are put back in order for those with less time, with at least two nights in the main cities.',
    'The route is designed for independent travel: fast trains from Delhi to Agra and from Jaipur to Jodhpur, a car with driver for the two transfers without a convenient railway, a flight from Udaipur to get back. The guide lays out legs, timetables, 2026 entry fees for foreigners, the Taj Mahal\'s Friday closure, the rules for booking on IRCTC, hospitals, the embassy and a Hindi phrasebook.',
    'I rechecked the rules and prices in December 2026. From 1 January 2026 Rajasthan raised the tickets for its monuments a lot: before paying, always check the source.',
  ],
  cosaInPiu: [
    'A page for every stop with kilometres, times, GPS coordinates and QR codes to the site',
    'How to fit in the Taj Mahal\'s Friday closure',
    'Fast trains Delhi-Agra and Jaipur-Jodhpur: classes, IRCTC, waiting lists',
    '2026 entry fees for foreigners and the Rajasthan pass: why it is not worth it',
    'A driver for just two days: what to agree beforehand',
    'Embassy, hospitals in Delhi, Jaipur, Jodhpur and Udaipur, Hindi phrasebook',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6403, 77.2204], giorno: 'Days 1-2', etichetta: 'sopra' },
    { nome: 'Agra', gps: [27.175, 78.0421], giorno: 'Days 3-4', etichetta: 'destra' },
    { nome: 'Fatehpur Sikri', gps: [27.0943, 77.6628], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Abhaneri', gps: [27.0073, 76.6066], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Jaipur', gps: [26.9239, 75.8267], giorno: 'Days 4-7', etichetta: 'sopra' },
    { nome: 'Jodhpur', gps: [26.2972, 73.023], giorno: 'Days 7-9', etichetta: 'sopra' },
    { nome: 'Ranakpur', gps: [25.1162, 73.4729], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Udaipur', gps: [24.5797, 73.684], giorno: 'Days 9-10', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Arrival in Delhi, Old Delhi, Humayun, Qutub Minar and New Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'Most flights from Europe land early in the morning or at night: prepaid taxi from the official desk, Uber or the hotel transfer, never whoever offers outside arrivals. After a few hours\' rest, Old Delhi by metro: the Jama Masjid, the lanes of Chandni Chowk by cycle rickshaw, Khari Baoli and Paranthe Wali Gali, getting back before dark. On the second day monumental Delhi with Uber or a driver for the day: Humayun\'s Tomb early, the Sufi shrine of Nizamuddin, the Qutub Minar, then India Gate, Kartavya Path and Gurudwara Bangla Sahib with the langar. If you still have energy, finish at the Lodhi Gardens. For the whole long trip, during the day, we always ate on the street, being careful about hygiene, and our stomachs were always fine.',
      tratte: [
        { da: 'Indira Gandhi Airport T3', a: 'New Delhi (centre)', km: 19, minuti: 25, mezzo: 'Airport Express metro (orange line)' },
        { da: 'Humayun\'s Tomb', a: 'Qutub Minar', km: 12, minuti: 40, mezzo: 'Uber, Ola or a driver for the day' },
      ],
      luoghi: [
        { nome: 'Jama Masjid', gps: [28.6507, 77.2334], biglietto: 'Free entry; you pay for phones and cameras', orari: 'During the day until sunset, closed to tourists during prayers', nota: 'Covered up and without shoes.', fonti: [] },
        { nome: 'Chandni Chowk, Khari Baoli and Paranthe Wali Gali', gps: [28.65608, 77.23048], nota: 'Cycle rickshaw 300-500 rupees a ride, price to be agreed beforehand. Many shops close on Sunday.', fonti: ['osm'] },
        { nome: 'Humayun\'s Tomb', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', gps: [28.5933, 77.2507], orari: 'Sunrise to sunset', biglietto: 'About 600 rupees for foreigners, a little less online', fonti: ['asi-delhi'] },
        { nome: 'Nizamuddin Dargah', gps: [28.5913, 77.2419], biglietto: 'Free entry', nota: 'Qawwali singing on Thursday evenings. Head covered.', fonti: [] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', gps: [28.5245, 77.1855], biglietto: 'About 600 rupees for foreigners, a little less online', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', gps: [28.62805, 77.20932], orari: 'Open day and night', biglietto: 'Free', nota: 'Head covered, shoes at the deposit; free langar.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Old Delhi', cosa: 'Stuffed parathas at Paranthe Wali Gali, kebabs and nihari around the Jama Masjid, chaat in Chandni Chowk', gps: [28.65608, 77.23048], stato: 'non-provato', fonti: ['osm'] },
        { nome: 'Langar at Gurudwara Bangla Sahib', cosa: 'Free vegetarian meal', stato: 'ufficiale', fonti: [] },
      ],
      dormire: 'Karol Bagh or Connaught Place in the mid-range, South Delhi (Hauz Khas, Defence Colony) for peace and quiet; Paharganj is cheap but chaotic and full of touts. The Day 3 train leaves early from Hazrat Nizamuddin: better not to sleep too far away.',
      costiNoti: ['Humayun and Qutub Minar about 600 rupees each', 'Cycle rickshaw 300-500 rupees a ride'],
    },
    {
      numero: 3,
      titolo: 'By train to Agra: the Fort and the Taj at sunset from Mehtab Bagh',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'The train is the quickest way to reach Agra: the Gatimaan Express or a Vande Bharat take just under two hours, against four by road. Once you have dropped your bags, Agra Fort, from which the imprisoned Shah Jahan looked at the Taj, and in the afternoon Itimad-ud-Daulah, the «Baby Taj». At sunset you cross the Yamuna to Mehtab Bagh, the garden from which you see the Taj straight across, from the other bank, saving the real entry for dawn. On the long trip we saw the Taj twice, at sunset and at dawn the next day.',
      tratte: [
        { da: 'Hazrat Nizamuddin', a: 'Agra Cantt', km: 174, minuti: 105, mezzo: 'Gatimaan Express or Vande Bharat train, CC or EC class' },
        { da: 'Agra Cantt', a: 'Taj Ganj', km: 6, minuti: 20, mezzo: 'tuk-tuk or taxi' },
      ],
      luoghi: [
        { nome: 'Hazrat Nizamuddin station', gps: [28.58641, 77.25298], nota: 'Book on IRCTC a few weeks ahead.', fonti: ['seat61', 'osm'] },
        { nome: 'Agra Fort', gps: [27.1795, 78.0211], orari: 'Sunrise to sunset', biglietto: '650 rupees for foreigners (600 on Friday)', fonti: ['taj'] },
        { nome: 'Itimad-ud-Daulah', gps: [27.19278, 78.03144], orari: 'Sunrise to sunset', biglietto: '310 rupees for foreigners', fonti: ['taj', 'osm'] },
        { nome: 'Mehtab Bagh', gps: [27.17905, 78.04208], orari: 'Sunrise to sunset', biglietto: '300 rupees for foreigners', nota: 'Outside the Taj complex, separate ticket.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Agra', cosa: 'Mughlai cuisine and petha, the candied pumpkin sweet; places full of Indian families are better', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Taj Ganj or Fatehabad Road, within walking distance of the Taj east gate.',
      nota: 'If Day 4 falls on a Friday the Taj is closed: go in on the afternoon of Day 3, as soon as you arrive (it closes half an hour before sunset), and move Agra Fort to the morning of Day 4.',
      costiNoti: ['Delhi-Agra train roughly 800-1,600 rupees depending on class', 'Agra Fort 650 rupees'],
    },
    {
      numero: 4,
      titolo: 'The Taj Mahal at dawn, Fatehpur Sikri and the road to Jaipur',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Get up in the dark, to be at the Taj Mahal gates at opening time, half an hour before the sun; the east gate is usually the least crowded. There are queues at security: bring the bare minimum and, if you can, no small backpacks. The first hour is when the marble changes colour. After breakfast you set off with the driver towards Jaipur, stopping at Fatehpur Sikri and, if you leave early, at the Chand Baori stepwell in Abhaneri, thirteen storeys of steps. You reach Jaipur in the evening.',
      tratte: [
        { da: 'Taj Mahal', a: 'Fatehpur Sikri', km: 41, minuti: 60 },
        { da: 'Fatehpur Sikri', a: 'Abhaneri', km: 131, minuti: 150 },
        { da: 'Abhaneri', a: 'Jaipur', km: 90, minuti: 90 },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Taj East Gate Road, Taj Ganj, Agra', gps: [27.17501, 78.0421], orari: 'From half an hour before sunrise to half an hour before sunset; closed on Friday', biglietto: '1,100 rupees for foreigners plus 200 for the mausoleum; 50 rupees less online', web: 'tajmahal.gov.in', nota: 'Food, drones and tripods without a permit are banned. The guides who offer themselves at the gates are not needed: better an authorised guide booked in advance.', fonti: ['taj', 'osm'] },
        { nome: 'Fatehpur Sikri', gps: [27.09431, 77.66279], orari: 'Sunrise to sunset', biglietto: '610 rupees for foreigners', fonti: ['taj', 'osm'] },
        { nome: 'Chand Baori, Abhaneri', gps: [27.00727, 76.60663], nota: 'A short detour from the road to Jaipur.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Jaipur, three nights in a haveli or a heritage hotel in the old city or Bani Park. On the long trip we stayed at the Jaipur Heritage Palace: it is cheap, the service is super attentive and breakfast, in the sister property, is over the top.',
      nota: 'Driver for this leg only: roughly 3,000-4,500 rupees, with tolls, parking and stops to be agreed in writing. Ours, on the long trip, was a loose cannon: choose yours carefully (see «Before you go»).',
      costiNoti: ['Taj Mahal 1,100 + 200 rupees', 'Fatehpur Sikri 610 rupees'],
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Jaipur: Amber Fort, Nahargarh, the City Palace, Hawa Mahal and the bazaars',
      paginaSito: '/destinazioni/india/jaipur',
      racconto:
        'On the first day Amber Fort early in the morning, walking up the ramp, with the Diwan-i-Aam, the Hall of Mirrors and the terraces over Maota Lake. On the way back Jal Mahal from the shore, in the afternoon the Panna Meena stepwell and sunset from Nahargarh Fort. On the second day the old city: Hawa Mahal in the morning, then the City Palace and Jantar Mantar, and in the afternoon the bazaars, Johari for jewellery and fabrics, Bapu for embroidered shoes. For dinner, on the long trip, we ate like maharajas: at Jamavar in The Leela Palace and at 1135 AD inside Amber Fort, where at the end they invited us to see the maharajas\' private room.',
      tratte: [
        { da: 'Jaipur, old city', a: 'Amber Fort', km: 9, minuti: 30, mezzo: 'car or tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Amber Fort', gps: [26.9855, 75.8513], orari: 'Every day from 8 to about 17:30', biglietto: '1,000 rupees for foreigners from 1 January 2026', pass: 'incluso', nota: 'Animal welfare organisations advise against the elephant ride up.', fonti: ['raj-2026'] },
        { nome: 'Nahargarh Fort', gps: [26.9373, 75.8155], biglietto: '600 rupees for foreigners', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'Hawa Mahal', gps: [26.9239, 75.8267], biglietto: '600 rupees for foreigners', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'City Palace, Jaipur', gps: [26.9258, 75.8237], orari: '9:30-18:30', biglietto: 'About 700 rupees for foreigners; private', web: 'citypalace.org', pass: 'non incluso', fonti: ['cp-jaipur'] },
        { nome: 'Jantar Mantar', gps: [26.9248, 75.8246], biglietto: '600 rupees for foreigners', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'Johari Bazaar and Bapu Bazaar', gps: [26.9196, 75.8267], orari: 'Roughly from 10-11 to 20', nota: 'Always bargain. The offer to buy gems to resell in Italy is a scam.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jamavar, The Leela Palace Jaipur', cosa: 'Indian restaurant; expensive, booking with a deposit, but worth every rupee', web: 'theleela.com/the-leela-palace-jaipur/restaurants/jamavar', stato: 'usato', fonti: ['jamavar'] },
        { nome: '1135 AD, Amber Fort', cosa: 'Restaurant inside the fort; very good, super atmospheric setting', stato: 'usato', avviso: 'No official website found: book through your hotel.', fonti: [] },
        { nome: 'Jaipur cuisine', cosa: 'Rajasthani thali with dal baati churma, gatte ki sabzi, ker sangri, laal maas; lassi in clay pots and kachori in the morning', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Jaipur, a haveli in the old city or Bani Park.',
      costiNoti: ['Amber 1,000 rupees; Nahargarh, Hawa Mahal and Jantar Mantar 600 each; City Palace about 700'],
    },
    {
      numero: 7,
      titolo: 'By train to Jodhpur, the blue city',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'The day train from Jaipur to Jodhpur crosses the dry countryside of central Rajasthan in about five hours, with chai sellers at the village stations. It is the most relaxing stretch of the trip and leaves the driver free. In Jodhpur the car stops at the edge of the old city and you finish on foot or by tuk-tuk. At sunset the haveli terrace, with the blue houses towards the desert and the wall of Mehrangarh lighting up; in the evening the Ghanta Ghar and a makhaniya lassi.',
      tratte: [
        { da: 'Jaipur Junction', a: 'Jodhpur', km: 284, minuti: 300, mezzo: 'day train, CC or 3A class' },
      ],
      luoghi: [
        { nome: 'Jaipur Junction station', gps: [26.92079, 75.78665], nota: 'Book on IRCTC; alternatively the road, roughly the same in time (335 km).', fonti: ['seat61', 'osm', 'osrm'] },
        { nome: 'Ghanta Ghar and Sardar market', gps: [26.29715, 73.02301], biglietto: 'Free', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jodhpur', cosa: 'Mirchi bada, pyaaz kachori and makhaniya lassi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'A haveli below the fort, Ghanta Ghar or Navchokiya area.',
      costiNoti: ['Jaipur-Jodhpur train roughly 500-1,200 rupees depending on class'],
    },
    {
      numero: 8,
      titolo: 'Jodhpur: Mehrangarh Fort and the blue lanes',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Go up to Mehrangarh Fort early: walls up to 36 metres high on a rocky spur, seven gates, palaces in latticed sandstone and a museum with palanquins, weapons and miniatures, with the audio guide included in the ticket for foreigners. Walk down to the Jaswant Thada cenotaph. The afternoon is for Navchokiya and Brahmpuri, as far as the Toorji ka Jhalra stepwell; if you like, the zipline over the walls.',
      tratte: [],
      senzaStrada: 'On foot between the fort and the old city; tuk-tuk to get up.',
      luoghi: [
        { nome: 'Mehrangarh Fort', gps: [26.29806, 73.01889], orari: 'Museum every day 9-17', biglietto: '800 rupees for foreigners, audio guide included', web: 'mehrangarh.org', pass: 'non incluso', fonti: ['mehrangarh', 'mehrangarh-museo'] },
        { nome: 'Jaswant Thada', gps: [26.30389, 73.02528], orari: '9-17', biglietto: 'Separate ticket', fonti: ['mehrangarh'] },
        { nome: 'Toorji ka Jhalra', gps: [26.29715, 73.02301], biglietto: 'Free', nota: 'Steps everywhere, no wheeled suitcases. Take photos discreetly: these are people\'s homes.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'A haveli below the fort.',
    },
    {
      numero: 9,
      titolo: 'From Jodhpur to Udaipur by way of the Ranakpur temple',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'The longest transfer is done with the driver, broken up at the 15th-century Jain temple of Ranakpur, with 1,444 carved marble columns, all different. Non-Jains are only admitted from midday to the afternoon: leave Jodhpur in the morning. Then the Aravalli hills to Udaipur, in the late afternoon; if you have time, take the detour to Kumbhalgarh. On the first evening a terrace over Lake Pichola, with the City Palace lit up.',
      tratte: [
        { da: 'Jodhpur', a: 'Ranakpur', km: 168, minuti: 180 },
        { da: 'Ranakpur', a: 'Udaipur', km: 90, minuti: 120 },
      ],
      luoghi: [
        { nome: 'Ranakpur Jain temple', gps: [25.1162, 73.4729], orari: 'For non-Jains roughly from 12 to 17', nota: 'No leather (belts, bags) and no food, shoulders and legs covered.', fonti: [] },
        { nome: 'Kumbhalgarh Fort (detour)', gps: [25.15268, 73.58629], nota: '33 km from Ranakpur; it makes the day about two hours longer.', fonti: ['osm', 'osrm'] },
      ],
      mangiare: [
        { nome: 'Udaipur', cosa: 'Terraces over the lake for the view; dhabas and thali houses in the old city to eat well and spend little', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lal Ghat and Gangaur Ghat for budget and mid-range, Ambrai and Hanuman Ghat for the view of the City Palace.',
      nota: 'Here too a driver for the leg only, about 3,000-4,500 rupees. The Aravalli roads are narrow: better to arrive before dark.',
    },
    {
      numero: 10,
      titolo: 'Udaipur: City Palace, Lake Pichola and the way home',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'On the last day the City Palace at opening time, with the peacock courtyards and the balconies over Pichola, then the Jagdish temple and the Gangaur and Ambrai ghats. In the afternoon a boat on the lake with a stop at Jag Mandir, and sunset from Sajjangarh or a terrace at Ambrai Ghat. Evening flight to Delhi and overnight connection to Europe, or one more night in Udaipur.',
      tratte: [
        { da: 'Udaipur', a: 'Udaipur Airport (UDR)', km: 25, minuti: 35 },
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 90, mezzo: 'domestic flight' },
      ],
      luoghi: [
        { nome: 'City Palace, Udaipur', gps: [24.5764, 73.6835], orari: 'Every day 9-21', biglietto: 'From 400 rupees (museum only) to about 600-700 for foreigners, depending on the source', web: 'citypalacemuseum.org', pass: 'non incluso', fonti: ['cp-udaipur'] },
        { nome: 'Boat on Lake Pichola', gps: [24.576, 73.682], biglietto: 'More expensive at sunset', nota: 'From the City Palace jetty or from Lal Ghat.', fonti: [] },
        { nome: 'Maharana Pratap Airport (UDR)', gps: [24.61741, 73.89417], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Flight home, or one more night in Udaipur.',
      nota: 'Leave at least 4-5 hours between the domestic flight and the long-haul one, and check whether you arrive in Delhi at a different terminal. Spend your leftover rupees: you cannot take them out of the country.',
      costiNoti: ['Udaipur-Delhi flight roughly 4,000-8,000 rupees if booked early'],
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Agra', 'Fatehpur', 'Abhaneri', 'Jaipur', 'Jodhpur', 'Ranakpur', 'Udaipur'],
    ritorno: ['Udaipur', 'Delhi'],
    legenda: 'Solid line: Delhi-Agra and Jaipur-Jodhpur trains, car with driver Agra-Jaipur and Jodhpur-Udaipur. Dashed line: flight home.',
    notaTempi: 'Road kilometres calculated with OSRM on OpenStreetMap data; the times are realistic ones, because free-flowing OSRM badly underestimates in India. Trains and flight: straight-line distance, times from the timetables.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 100,
  },
  pass: {
    ...viaggioLungo.pass!,
    scenari: [
      { situazione: 'Jaipur in two days, as on this trip', scelta: 'Single tickets: the four state monuments cost 2,800 rupees' },
      { situazione: 'Add Albert Hall', scelta: 'Still single tickets: 3,400 rupees' },
      { situazione: 'Jodhpur and Udaipur', scelta: 'Mehrangarh and the City Palace are private: the pass does not cover them' },
    ],
  },
  primaDiPartire: [
    sezioniPaeseIndia[0],
    {
      titolo: 'Arriving in Delhi',
      righe: [
        { voce: 'Metro', valore: 'The orange Airport Express line leaves from Terminal 3 and reaches New Delhi in about 20 minutes, with a token or QR code from the ticket office. The Magenta line serves Terminal 1.', fonti: ['metro'] },
        { voce: 'Taxi', valore: 'Prepaid taxi from the police desk inside arrivals, with a night surcharge; Uber and Ola from the marked pick-up area. Avoid anyone who offers outside arrivals.', fonti: ['vs'] },
      ],
    },
    sezioniPaeseIndia[1],
    sezioniPaeseIndia[2],
    {
      titolo: 'Trains: IRCTC, classes and waiting lists',
      righe: [
        { voce: 'The two trains on this trip', valore: 'Delhi-Agra with the Gatimaan Express or a Vande Bharat (about 1 hour 40 minutes to 2 hours, CC or EC class, 800-1,600 rupees) and Jaipur-Jodhpur (about 5 hours, CC or 3A, 500-1,200 rupees). Book them 3-4 weeks ahead, as soon as you have your dates.', fonti: ['seat61'] },
        ...sezioniPaeseIndia[3].righe,
      ],
    },
    {
      titolo: 'A driver for two days',
      righe: [
        { voce: 'When you need one', valore: 'For Agra-Jaipur with Fatehpur Sikri and Abhaneri, and for Jodhpur-Udaipur with Ranakpur. Roughly 3,000-4,500 rupees per leg, or 2,800-4,000 rupees a day for the whole trip.' },
        { voce: 'Ours', valore: 'On the long trip he was a loose cannon: choose yours carefully.' },
        { voce: 'How to choose', valore: 'An agency registered on the Ministry of Tourism lists, recent reviews mentioning the driver\'s name, two or three quotes, everything in writing: kilometres, tolls, parking, meals, air conditioning and no shop stops.', fonti: ['turismo'] },
        { voce: 'Tip', valore: 'At the end of the leg, if he has earned it; customarily 300-500 rupees a day.' },
      ],
    },
    sezioniPaeseIndia[4],
    sezioniPaeseIndia[5],
    sezioniPaeseIndia[6],
    {
      titolo: 'Climate and season',
      righe: [
        { voce: 'When', valore: 'October to March; November and February are the best months. In January in Jodhpur and Udaipur it drops to around 5-8 °C at night.' },
        { voce: 'December-January', valore: 'Morning fog between Delhi and Agra: the Taj at dawn may stay invisible for a couple of hours and trains build up delays.' },
        { voce: 'April-June', valore: 'Often 40-45 °C in Rajasthan.' },
        { voce: 'Monsoon', valore: 'July-September: Udaipur green and the lakes full, but humid heat and heavy rain; Viaggiare Sicuri reports blocked roads.', fonti: ['vs'] },
        { voce: 'Festivals', valore: 'Diwali on 8 November 2026; Holi on 22 March 2027, to be enjoyed with caution. At Christmas and New Year prices are high and Jaipur and Udaipur are full.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'With Pushkar (+1 day)', valore: 'Between Jaipur and Jodhpur, about 3 hours by car from Jaipur. A vegetarian town: no meat or alcohol.' },
        { voce: 'With Jaisalmer and the desert (+3 days)', valore: 'About 5 hours by car from Jodhpur; one night in a tented camp among the dunes of Sam or Khuri.' },
        { voce: '7 days', valore: 'Golden Triangle only: Delhi, Agra, Jaipur and back to Delhi.' },
        { voce: 'With Varanasi', valore: 'The trip I actually made, 19 days with Varanasi, Ranthambore, Pushkar, Jaisalmer and two nights in a sleeper berth, is in the guide «India: Varanasi, Ranthambore and Rajasthan».' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [ambasciataIndia],
    ospedali: [...ospedaliDelhi, ...ospedaliRajasthan],
  },
  contatti: [
    {
      gruppo: 'Visa and entry',
      voci: [
        { nome: 'e-Visa India', cosa: 'The only official portal for the e-Tourist Visa', web: 'indianvisaonline.gov.in', stato: 'ufficiale', fonti: ['evisa'] },
        { nome: 'e-Arrival Card', cosa: 'Online arrival form, free, within the 72 hours before', web: 'indianvisaonline.gov.in/earrival', stato: 'ufficiale', fonti: ['earrival'] },
      ],
    },
    {
      gruppo: 'Trains',
      voci: [
        { nome: 'IRCTC', cosa: 'Official train bookings, foreigner accounts', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'NTES', cosa: 'Real-time timetables, platforms and delays', web: 'enquiry.indianrail.gov.in/ntes', stato: 'ufficiale', fonti: ['ntes'] },
        { nome: '12Go', cosa: 'Online agency, foreign cards without registration, with a mark-up', web: '12go.asia', stato: 'usato', avviso: 'Used on the long trip for the night trains.', fonti: ['12go'] },
      ],
    },
    {
      gruppo: 'Entry tickets',
      voci: [
        { nome: 'Taj Mahal and Agra monuments', cosa: 'Hours, fees and prohibited items; discounted ASI online tickets', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj'] },
        { nome: 'City Palace Jaipur', cosa: 'Tickets and hours', web: 'citypalace.org', stato: 'ufficiale', fonti: ['cp-jaipur'] },
        { nome: 'Mehrangarh', cosa: 'Jodhpur fort and museum', web: 'mehrangarh.org', stato: 'ufficiale', fonti: ['mehrangarh'] },
        { nome: 'City Palace Museum, Udaipur', cosa: 'Tickets and hours', web: 'citypalacemuseum.org', stato: 'ufficiale', fonti: ['cp-udaipur'] },
      ],
    },
    {
      gruppo: 'Assistance',
      voci: [
        { nome: 'Indian Ministry of Tourism', cosa: 'Approved operators and transport operators; 24-hour helpline 1800 11 1363', web: 'tourism.gov.in', stato: 'ufficiale', fonti: ['turismo', 'vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Delhi', costo: '450-900 €', nota: 'return, depending on the season' },
      { voce: '30-day e-Tourist Visa', costo: '$25', nota: 'about 23 €, plus the bank fee' },
      { voce: 'Delhi-Agra train', costo: '800-1,600 rupees', nota: 'depending on class' },
      { voce: 'Jaipur-Jodhpur train', costo: '500-1,200 rupees', nota: 'depending on class' },
      { voce: 'Driver, two legs', costo: '6,000-9,000 rupees', nota: 'about 60-90 € in all, tip excluded' },
      { voce: 'Monument entry fees, total', costo: '9,000-11,000 rupees', nota: 'about 90-110 € per person, 2026 fees for foreigners' },
      { voce: 'Udaipur-Delhi flight', costo: '4,000-8,000 rupees', nota: 'if booked early' },
      { voce: 'Accommodation', costo: '1,500-9,000 rupees a night', nota: 'guesthouse 1,500-3,000, heritage 4,000-9,000; palace hotels over 25,000' },
      { voce: 'Meals', costo: '200-2,000 rupees', nota: 'local restaurant 200-500, tourist places 800-2,000' },
    ],
    nota: 'Indicative ranges per person sharing a double room, long-haul flights excluded: budget 40-60 € a day, mid-range 90-140 €, upper range from 250 €.',
    cambio: cambioIndia,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity and two blank pages', 'Printed e-Visa and e-Arrival Card receipt', 'Train PNRs and Taj tickets on your phone', 'Health insurance with repatriation', 'Two payment cards', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Long trousers and tops that cover the shoulders', 'A light scarf', 'Shoes that come off quickly, and socks', 'Fleece for winter mornings and evenings', 'Soft backpack or holdall, the blue lanes are not for wheeled suitcases'] },
    { gruppo: 'Health', voci: ['Anti-diarrhoeal and rehydration salts', 'Repellent', 'FFP2 masks for the Delhi smog', 'Hand gel', 'Universal adapter'] },
  ],
  lingua: linguaIndia,
  frasario: frasiBaseIndia,
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'The trip: Rajasthan in 10 days', path: '/viaggi/india-rajasthan-10-giorni' },
    { titolo: 'India, the country page', path: '/destinazioni/india' },
    { titolo: 'Delhi', path: '/destinazioni/india/delhi' },
    { titolo: 'Agra and the Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Jaipur', path: '/destinazioni/india/jaipur' },
    { titolo: 'Jodhpur', path: '/destinazioni/india/jodhpur' },
    { titolo: 'Udaipur', path: '/destinazioni/india/udaipur' },
    { titolo: 'The long trip, with Varanasi', path: '/viaggi/india-rajasthan-varanasi' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Monument fees and train timetables change often: before paying, check the official source.',
  nonVerificato: [
    'Timetables and numbers of the Gatimaan, Vande Bharat and Jaipur-Jodhpur trains: recheck them on NTES with your date',
    'Prices of train tickets and of the legs with a driver: indicative figures',
    'ASI fees for Humayun and Qutub Minar: sources range between 550 and 600 rupees',
    'Rajasthan composite ticket: January 2026 sources give a 5,500-rupee state pass for 10 days, others still mention a two-day Jaipur composite',
    'Price of the City Palace in Udaipur (400-700 rupees)',
    'Fares and hours of the Airport Express metro and of Delhi\'s prepaid taxis',
    '«Jaipur Heritage Palace»: no official website found under this name; the closest match to the description is Pearl Palace Heritage',
    'AIIMS Jodhpur emergency department phone number; no verified hospital in Agra',
    'Bank fee on the e-Visa payment (sources say 2.5-3%)',
  ],
  fonti: [
    ...fontiIndia,
    ...fontiOspedaliIndia,
    ...viaggioLungo.fonti.filter((f) => ['metro', '12go', 'cp-jaipur', 'jamavar'].includes(f.id)),
  ],
}
