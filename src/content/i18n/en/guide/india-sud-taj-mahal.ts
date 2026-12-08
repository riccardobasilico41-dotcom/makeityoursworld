import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from '@/content/guide/types'

/**
 * English translation of src/content/guide/india-sud-taj-mahal.ts.
 *
 * PDF guide «Delhi, Agra and South India». The story comes from
 * src/content/viaggi/78-india-sud-taj-mahal.md and src/content/viaggi-dati/india-sud-taj-mahal.ts.
 * A trip Rick made (confirmed in December 2026), but the markdown has no first-person
 * memories yet: here the days stay impersonal. Add the first person only
 * when the memories go into the markdown.
 *
 * The country sections (entry, money, health, safety, emergencies, phrasebook) are exported
 * below. Their Italian text differs from the shared sections of the guide «India: Varanasi,
 * Ranthambore and Rajasthan» (different wording and source ids), so they are translated here
 * rather than imported from src/content/i18n/en/guide/india-rajasthan-varanasi.ts; where the
 * content is the same, the wording follows that translation.
 *
 * Check of 2 Dec 2026:
 * - Entry, e-Arrival Card, embassy, consulates, numbers, Delhi hospitals, health and safety:
 *   Viaggiare Sicuri, India country page (updated 25 Jun 2026).
 * - e-Tourist Visa fees: official table on indianvisaonline.gov.in.
 * - Taj Mahal, Agra Fort, Itimad-ud-Daulah, Mehtab Bagh: official website tajmahal.gov.in.
 * - Tamil Nadu temples and phones: Indian press (DT Next, The Federal), September-October 2026.
 * - Exchange rate: ECB, 2 Dec 2026 (1 € = 100.949 INR; 1 € = 1.0856 USD).
 * Everything from unofficial sources is marked as such; the rest is in `nonVerificato`.
 *
 * Road distances and times: OSRM on OpenStreetMap, free-flowing traffic. Trains and flights:
 * straight-line distance, with the journey time. Coordinates: OpenStreetMap (Nominatim) and site pages.
 */

/* ------------------------------------------------------------------ */
/* Country sections, reusable by other India guides                    */
/* ------------------------------------------------------------------ */

export const cambioIndia = 'ECB exchange rate of 2 Dec 2026: 1 € = 100.95 INR. For 1,000 rupees count about 10 €.'

export const ingressoIndia: RigaTabella[] = [
  { voce: 'Passport', valore: 'At least 6 months\' validity from the date of the visa application and two blank pages. On arrival they may ask for your return ticket and proof of sufficient funds.', fonti: ['vs-in'] },
  { voce: 'e-Tourist Visa', valore: 'Compulsory. You apply only on indianvisaonline.gov.in at least 4 days before. For Italian citizens: $25 for 30 days from July to March, $10 from April to June, $40 for one year, $200 for five years, plus the bank fee. Valid only for entry by air (Delhi, Chennai, Bangalore, Kochi included).', fonti: ['vs-in', 'evisa-tariffe'] },
  { voce: 'e-Arrival Card', valore: 'To be filled in online, free, within the 72 hours before arrival on indianvisaonline.gov.in/earrival and shown at immigration. It does not replace the visa.', fonti: ['vs-in'] },
  { voce: 'Banned', valore: 'Satellite phones and devices (confiscation and risk of arrest), drones without a permit, e-cigarettes (up to one year in prison).', fonti: ['vs-in'] },
  { voce: 'Currency', valore: 'Over $5,000 in cash must be declared. Rupees cannot be taken out of the country and cannot be changed abroad: spend them before you leave.', fonti: ['vs-in'] },
  { voce: 'Insurance', valore: 'Strongly recommended, with medical expenses and medical repatriation.', fonti: ['vs-in'] },
]

export const soldiIndia: RigaTabella[] = [
  { voce: 'Currency', valore: 'Indian rupee (INR). On 2 Dec 2026 one euro was worth 100.95 rupees.', fonti: ['bce'] },
  { voce: 'Cards', valore: 'Accepted in hotels and city shops, ATMs everywhere. Cash for tuk-tuks, temples, markets, tips and often the balance for the houseboat.', fonti: ['vs-in'] },
  { voce: 'Banknotes', valore: 'Keep small notes of 10, 20, 50 and 100 rupees: tuk-tuks and shoe deposits often have no change.' },
]

export const praticoIndia: RigaTabella[] = [
  { voce: 'SIM and eSIM', valore: 'Italian mobile phones only work well in the big cities: a local SIM (Airtel or Jio) bought on arrival with your passport, or an eSIM, is worth it. You also need it to call the hotel if a taxi driver says it is closed.', fonti: ['vs-in'] },
  { voce: 'Power', valore: '230 V, 50 Hz, type C, D and M sockets: universal adapter.', fonti: ['prese-in'] },
  { voce: 'Time zone', valore: 'Four and a half hours ahead of Italy in winter, three and a half during Italian summer time. In December: midday in Italy is 16:30 in India.', fonti: ['vs-in'] },
  { voce: 'Driving', valore: 'Traffic drives on the left. For a scooter you need an International Driving Permit (1949 Geneva model); foreign insurance is not valid. Drink-driving: zero limit.', fonti: ['vs-in'] },
]

export const saluteIndia: RigaTabella[] = [
  { voce: 'Vaccines', valore: 'Yellow fever compulsory only if you arrive from an at-risk country. Usually recommended, after medical advice: hepatitis A and B, typhoid, diphtheria, tetanus booster.', fonti: ['vs-in'] },
  { voce: 'Mosquitoes', valore: 'Malaria, dengue and chikungunya are endemic, especially in the South and after the monsoons: repellent and long sleeves in the backwaters and at Hampi. Ask your doctor about antimalarial prophylaxis.', fonti: ['vs-in'] },
  { voce: 'Food and water', valore: 'Only water in sealed bottles, no ice, well-cooked food and fruit you peel: the advice applies in big hotels too.', fonti: ['vs-in'] },
  { voce: 'Air in Delhi', valore: 'In winter Delhi has one of the highest pollution levels in the world: anti-smog masks and fewer hours outdoors on the worst days.', fonti: ['vs-in'] },
]

export const sicurezzaIndia: RigaTabella[] = [
  { voce: 'Taxi scams', valore: 'Taxi drivers who say your hotel is full or the city is not safe, and take you to fake tourist offices. Use the prepaid taxi from the official desk, arrive with your hotel booked and call it yourself.', fonti: ['vs-in'] },
  { voce: 'Women travelling', valore: 'Viaggiare Sicuri reports an increase in violence, including against foreign women: be extremely careful on transport, on beaches and in isolated places, and book transfers for night arrivals.', fonti: ['vs-in'] },
  { voce: 'Roads at night', valore: 'Avoid travelling by car or bus outside cities because of the risk of accidents: for long legs, train or plane.', fonti: ['vs-in'] },
  { voce: 'Terrorism', valore: 'High alert in Delhi: be careful in markets, stations and crowded places.', fonti: ['vs-in'] },
  { voce: 'Drugs and alcohol', valore: 'Sentences of up to ten years even for small quantities, with no distinction between soft and hard drugs. Alcohol rules change from state to state, with days when nothing is sold (dry days); never cheap alcohol from unlicensed distilleries.', fonti: ['vs-in'] },
  { voce: 'Areas to avoid', valore: 'The border with Pakistan, the Kashmir Valley, Manipur, areas of the Naxalite insurgency: all far from this route.', fonti: ['vs-in'] },
]

export const galateoIndia: RigaTabella[] = [
  { voce: 'Temples and mosques', valore: 'Shoulders and knees covered, shoes off (there is a deposit), sometimes head covered. Many inner sanctums are reserved for Hindus, and in Kerala men enter some temples without a shirt.' },
  { voce: 'Right hand', valore: 'You eat and pass money and objects with the right hand.' },
  { voce: 'Photos', valore: 'Always ask before photographing people and ceremonies. In the big Tamil Nadu temples photos and videos are forbidden.', fonti: ['tn-telefoni'] },
  { voce: 'Bargaining', valore: 'In markets and with tuk-tuks the price is agreed beforehand. In state-run shops and restaurants prices are fixed.' },
]

export const numeriEmergenzaIndia: RigaTabella[] = [
  { voce: 'Emergencies', valore: '112', fonti: ['vs-in'] },
  { voce: 'Police', valore: '100', fonti: ['vs-in'] },
  { voce: 'Ambulance', valore: '102', fonti: ['vs-in'] },
  { voce: 'Fire brigade', valore: '101', fonti: ['vs-in'] },
  { voce: 'Ministry of Tourism helpline, 24 hours', valore: '1800 11 1363', fonti: ['vs-in'] },
]

export const ambasciataIndia: ContattoGuida = {
  nome: 'Embassy of Italy in New Delhi',
  cosa: 'Consular assistance for the North. Emergency mobile: +91 98101 58737',
  indirizzo: '50-E Chandragupta Marg, Chanakyapuri, New Delhi 110021',
  telefono: '+91 11 2611 4355 · ambasciata.newdelhi@esteri.it',
  web: 'ambnewdelhi.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-in'],
}

export const linguaIndia = {
  nome: 'Hindi in the North, Tamil, Malayalam and Kannada in the South',
  pronuncia: 'Simplified transliteration, to be read the Italian way, with Italian vowels. «aa» is a long a, as in «father»; «kh», «th» and «ph» are k, t and p with a puff of breath (never f, and «th» is not the English sound); «sh» as in «shop». English works almost everywhere in tourist places; a greeting in the local language is well received. Hindi is understood in Delhi and Agra, much less in the South: there English is better.',
}

export const frasiHindi: FraseGuida[] = [
  { it: 'Hello (respectful greeting)', loc: 'namaste', scritto: 'नमस्ते' },
  { it: 'Thank you', loc: 'dhanyavaad / shukriya', scritto: 'धन्यवाद / शुक्रिया' },
  { it: 'Yes', loc: 'haan', scritto: 'हाँ' },
  { it: 'No', loc: 'nahin', scritto: 'नहीं' },
  { it: 'All right', loc: 'theek hai', scritto: 'ठीक है' },
  { it: 'How much is it?', loc: 'kitne ka hai?', scritto: 'कितने का है?' },
  { it: 'Too expensive', loc: 'bahut mehenga hai', scritto: 'बहुत महंगा है' },
  { it: 'I don\'t understand', loc: 'samajh nahin aaya', scritto: 'समझ नहीं आया' },
  { it: 'Stop here', loc: 'yahaan rokiye', scritto: 'यहाँ रोकिए' },
  { it: 'Water', loc: 'paani', scritto: 'पानी' },
  { it: 'Not too spicy', loc: 'mirch kam', scritto: 'मिर्च कम' },
  { it: 'The bill, please', loc: 'bill dijiye', scritto: 'बिल दीजिए' },
]

export const frasiEmergenzaHindi: FraseGuida[] = [
  { it: 'Help!', loc: 'bachaao!', scritto: 'बचाओ!' },
  { it: 'Police', loc: 'pulis', scritto: 'पुलिस' },
  { it: 'Hospital', loc: 'aspataal', scritto: 'अस्पताल' },
  { it: 'I need a doctor', loc: 'mujhe doctor chahiye', scritto: 'मुझे डॉक्टर चाहिए' },
]

export const numeriHindi: FraseGuida[] = [
  { it: '1', loc: 'ek', scritto: 'एक' },
  { it: '2', loc: 'do', scritto: 'दो' },
  { it: '3', loc: 'teen', scritto: 'तीन' },
  { it: '4', loc: 'chaar', scritto: 'चार' },
  { it: '5', loc: 'paanch', scritto: 'पाँच' },
  { it: '6', loc: 'chhah', scritto: 'छह' },
  { it: '7', loc: 'saat', scritto: 'सात' },
  { it: '8', loc: 'aath', scritto: 'आठ' },
  { it: '9', loc: 'nau', scritto: 'नौ' },
  { it: '10', loc: 'das', scritto: 'दस' },
  { it: '20', loc: 'bees', scritto: 'बीस' },
  { it: '100', loc: 'sau', scritto: 'सौ' },
  { it: '1,000', loc: 'hazaar', scritto: 'हज़ार' },
  { it: '100,000', loc: 'ek laakh', scritto: 'एक लाख', nota: 'Written 1,00,000: prices and statistics are counted in lakh' },
]

export const fontiIndia: FonteGuida[] = [
  { id: 'vs-in', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), India country page (updated 25 Jun 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/IND.json' },
  { id: 'evisa-tariffe', titolo: 'Indian Visa Online, e-Tourist Visa fees by country', url: 'https://indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf' },
  { id: 'bce', titolo: 'European Central Bank, reference exchange rates (2 Dec 2026)', url: 'https://data.ecb.europa.eu/data/datasets/EXR' },
  { id: 'prese-in', titolo: 'WorldStandards, power sockets in India', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/india/' },
  { id: 'tn-telefoni', titolo: 'DT Next, Tamil Nadu eases the phone ban in 52 temples (2026)', url: 'https://www.dtnext.in/news/tamilnadu/tamil-nadu-eases-mobile-phone-restrictions-at-52-temples-bans-photography-and-selfies' },
  { id: 'wikivoyage-hi', titolo: 'Wikivoyage, Hindi phrasebook', url: 'https://en.wikivoyage.org/wiki/Hindi_phrasebook' },
]

export const primaDiPartireIndia: SezioneTesto[] = [
  { titolo: 'Documents and entry', righe: ingressoIndia },
  { titolo: 'Money', righe: soldiIndia },
  { titolo: 'Phone, power, time', righe: praticoIndia },
  { titolo: 'Health', righe: saluteIndia },
  { titolo: 'Safety', righe: sicurezzaIndia },
  { titolo: 'Etiquette', righe: galateoIndia },
]

/* ------------------------------------------------------------------ */
/* The guide                                                           */
/* ------------------------------------------------------------------ */

export const guidaIndiaSudTajMahal: Guida = {
  slug: 'india-sud-taj-mahal',
  tripSlug: 'india-sud-taj-mahal',
  paese: 'India',
  titolo: 'Delhi, Agra and South India',
  sottotitolo: 'The Taj Mahal at dawn, then the temples of Tamil Nadu, the tea hills of Munnar, the Kerala backwaters and the granite of Hampi. Seventeen days, day by day.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'This trip puts together the two Indias that first-time visitors want to see: in the North Delhi and the Taj Mahal, in the South the Dravidian temples of Tamil Nadu, Puducherry, the plantations of Munnar, a night on a houseboat, Fort Kochi and the ruins of Hampi. You arrive in Delhi and leave from Bangalore, with a fast train, two domestic flights, a driver for the South and two nights on the train.',
    'Here you will find the legs with kilometres and times, opening hours and tickets for foreigners at the monuments, coordinates to open on your phone, the closures to fit around, the visa and the e-Arrival Card, the embassy, the Bangalore consulate, hospitals and a phrasebook of Hindi, Tamil and Malayalam.',
    'The information was rechecked on 2 Dec 2026. Two rules matter more than the others: the Taj Mahal is closed on Friday, and in the big Tamil Nadu temples phones go in only switched off, with no photos or videos.',
  ],
  cosaInPiu: [
    'A page for every day with kilometres and times, tickets for foreigners, GPS coordinates and a QR code to the site page',
    'The official e-Tourist Visa fees for Italian citizens and how to fill in the e-Arrival Card',
    'The closures to fit around: the Taj on Friday, the Kochi synagogue on Friday and Saturday, the tea museum on Monday, Eravikulam in February and March',
    'The phone rule in the 52 big Tamil Nadu temples, updated to October 2026',
    'Embassy in New Delhi, consulate general in Bangalore, hospitals in Delhi, Chennai, Madurai, Kochi and Bangalore',
    'Budget in rupees and in euros at the ECB rate, packing for three climates, phrasebook in four languages',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6129, 77.2295], giorno: 'Days 1-2 · Day 4', etichetta: 'sinistra' },
    { nome: 'Agra · Taj Mahal', gps: [27.17501, 78.0421], giorno: 'Days 3-4', etichetta: 'destra' },
    { nome: 'Chennai', gps: [12.99337, 80.17259], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Mamallapuram', gps: [12.6196, 80.19365], giorno: 'Days 4-5', etichetta: 'destra' },
    { nome: 'Puducherry', gps: [11.9368, 79.83429], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'Thanjavur', gps: [10.78258, 79.13138], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Madurai', gps: [9.91954, 78.11883], giorno: 'Day 8', etichetta: 'destra' },
    { nome: 'Munnar', gps: [10.087, 77.06009], giorno: 'Days 9-10', etichetta: 'sopra' },
    { nome: 'Alappuzha · backwaters', gps: [9.50034, 76.41234], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Fort Kochi', gps: [9.96757, 76.24219], giorno: 'Days 12-14', etichetta: 'sinistra' },
    { nome: 'Bangalore', gps: [12.97817, 77.56956], giorno: 'Day 14 · Day 17', etichetta: 'destra' },
    { nome: 'Hampi', gps: [15.33517, 76.45868], giorno: 'Days 15-16', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Delhi and Old Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'You almost always land at Indira Gandhi Airport at night or early in the morning. To get to the centre there are the Airport Express metro from Terminal 3, the prepaid taxi from the official desk, Uber or the hotel transfer; anyone at the exit who says your hotel is closed or full is only after a commission. After a few hours\' rest, the afternoon is for Old Delhi, by metro to Chandni Chowk: the Jama Masjid, India\'s largest mosque, with the minaret from which you see the rooftops and the Red Fort; the lanes by cycle rickshaw, the Khari Baoli spice market, the fried parathas of Paranthe Wali Gali. You get back before dark.',
      tratte: [
        { da: 'DEL Airport, Terminal 3', a: 'New Delhi', km: 20, minuti: 25, mezzo: 'Airport Express metro or prepaid taxi', nelMioViaggio: 'about 20 minutes by metro' },
      ],
      luoghi: [
        { nome: 'Indira Gandhi Airport (DEL), Terminal 3', gps: [28.55795, 77.08349], nota: 'Airport Express metro to New Delhi, about 64 rupees, roughly from 5 to 23:30. Prepaid taxi from the official desk inside arrivals, about 450-700 rupees, 25% more at night. Uber and Ola from the marked pick-up points.', fonti: ['osm', 'metro-delhi'] },
        { nome: 'Jama Masjid', indirizzo: 'Meena Bazaar, Chandni Chowk, Old Delhi', gps: [28.6507, 77.2334], nota: 'Closed to tourists during prayers. Climbing the minaret takes a ticket of about 100 rupees.', fonti: [] },
        { nome: 'Chandni Chowk and Khari Baoli', indirizzo: 'Old Delhi, yellow metro line, Chandni Chowk stop', gps: [28.6562, 77.23], nota: 'Cycle rickshaw 300-500 rupees a ride, price to be agreed beforehand.', fonti: [] },
        { nome: 'Red Fort', indirizzo: 'Netaji Subhash Marg, Old Delhi', gps: [28.6562, 77.241], nota: 'Closed on Monday. Optional on this trip.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Paranthe Wali Gali', cosa: 'The lane of fried parathas, in Chandni Chowk', indirizzo: 'Chandni Chowk, Old Delhi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Karol Bagh or Connaught Place in the mid-range, South Delhi for peace and quiet. Better near a metro station, to get to the Day 3 train easily.',
      nota: 'Only busy street stalls, where food turns over fast. Water in sealed bottles.',
    },
    {
      numero: 2,
      titolo: 'Delhi: Humayun, Qutub Minar and New Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'Early in the morning Humayun\'s Tomb, the Mughal mausoleum that inspired the Taj Mahal, with the gardens still almost empty. Then the Qutub Minar, the 12th-century sandstone minaret in the south of the city, with the iron pillar that does not rust. The sites are far apart and traffic is heavy, so you follow an order without doubling back. In the afternoon British-built New Delhi, with India Gate and the Kartavya Path avenue, and Gurudwara Bangla Sahib, the Sikh temple where anyone can go in with their head covered and eat for free at the community kitchen. On Thursday evenings there is qawwali singing at the Nizamuddin shrine.',
      tratte: [
        { da: 'Humayun\'s Tomb', a: 'Qutub Minar', km: 12, minuti: 15, mezzo: 'Uber or Ola', nelMioViaggio: '40 minutes to an hour with traffic' },
        { da: 'Qutub Minar', a: 'Gurudwara Bangla Sahib', km: 14, minuti: 16, mezzo: 'Uber or Ola' },
      ],
      luoghi: [
        { nome: 'Humayun\'s Tomb', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', orari: 'Sunrise to sunset', biglietto: '600 rupees for foreigners', gps: [28.59301, 77.24827], nota: 'UNESCO World Heritage. Tickets also online on the ASI portal.', fonti: ['delhitourism', 'osm'] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', orari: 'Sunrise to sunset', biglietto: '600 rupees for foreigners', gps: [28.5245, 77.1855], fonti: ['delhitourism'] },
        { nome: 'India Gate and Kartavya Path', indirizzo: 'Kartavya Path, New Delhi', biglietto: 'Free', gps: [28.6129, 77.2295], nota: 'In the evening it is lit up and full of families.', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', indirizzo: 'Ashoka Road, Connaught Place, New Delhi', orari: 'Open day and night', biglietto: 'Free', gps: [28.6264, 77.2091], nota: 'Head covered (scarves are lent), shoes at the deposit, feet washed at the pool.', fonti: [] },
        { nome: 'Nizamuddin Dargah', indirizzo: 'Nizamuddin West, New Delhi', gps: [28.5913, 77.2419], nota: 'Qawwali on Thursday evenings. Head covered, no shoes, an offering.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Langar at Gurudwara Bangla Sahib', cosa: 'Free vegetarian meal from the Sikh community kitchen', indirizzo: 'Ashoka Road, New Delhi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Delhi, same area.',
      nota: 'The train to Agra leaves early: have your luggage ready the night before.',
      costiNoti: ['Humayun and Qutub Minar: 600 rupees each (about 6 €)'],
    },
    {
      numero: 3,
      titolo: 'By train to Agra: the Fort and sunset from Mehtab Bagh',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'The train is the best way to reach Agra: the Gatimaan Express or the Vande Bharat trains leave Delhi early in the morning and arrive in just under two hours, against three or four by road. Once you have dropped your bags, you go to Agra Fort, the Mughal citadel in red sandstone from which Shah Jahan, imprisoned by his son, looked at the Taj in the last years of his life. In the afternoon Itimad-ud-Daulah, the «Baby Taj», a mausoleum inlaid with semi-precious stones that is almost always quiet. At sunset you cross the Yamuna to the Mehtab Bagh garden, from which you see the Taj straight across, on the other bank: a first look without crowds, before going in at dawn.',
      tratte: [
        { da: 'Delhi', a: 'Agra Cantt', km: 181, minuti: 110, mezzo: 'Gatimaan Express or Vande Bharat', nelMioViaggio: 'just under 2 hours' },
        { da: 'Agra Cantt', a: 'Agra Fort', km: 4, minuti: 6, mezzo: 'tuk-tuk or Uber' },
        { da: 'Agra Fort', a: 'Itimad-ud-Daulah', km: 4, minuti: 5, mezzo: 'tuk-tuk' },
        { da: 'Itimad-ud-Daulah', a: 'Mehtab Bagh', km: 3, minuti: 7, mezzo: 'tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Agra Fort', indirizzo: 'Rakabganj, Agra', biglietto: '650 rupees for foreigners (600 on Friday)', gps: [27.1795, 78.0211], fonti: ['taj-biglietti'] },
        { nome: 'Itimad-ud-Daulah', indirizzo: 'Moti Bagh, east bank of the Yamuna, Agra', biglietto: '310 rupees for foreigners (300 on Friday)', gps: [27.1929, 78.0311], fonti: ['taj-biglietti'] },
        { nome: 'Mehtab Bagh', indirizzo: 'Nagla Devjit, north bank of the Yamuna, Agra', biglietto: '300 rupees for foreigners', gps: [27.17905, 78.04208], nota: 'Outside the Taj complex, with a separate ticket.', fonti: ['taj-biglietti', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Agra, Taj Ganj or Fatehabad Road, within walking distance of the Taj east gate.',
      nota: 'The Taj Mahal is closed on Friday. If Day 4 falls on a Friday, go into the Taj on the afternoon of Day 3 (it closes half an hour before sunset) and move the Fort to the morning of Day 4.',
      costiNoti: ['Delhi-Agra train 800-1,600 rupees depending on class', 'Fort 650 · Itimad-ud-Daulah 310 · Mehtab Bagh 300 rupees'],
    },
    {
      numero: 4,
      titolo: 'The Taj Mahal at dawn and the flight to Chennai',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'You get to the Taj Mahal gates half an hour before dawn, with your ticket bought online and without big bags, food, tripods or drones. The first hour is the best: the marble changes colour, the pool reflects the dome and the platform is almost empty. After breakfast you go back to Delhi by train, about two hours, and in the afternoon you fly to Chennai. From the airport the East Coast Road runs along the sea to Mamallapuram, a village of stone carvers. If you land late, sleep in Chennai and leave the next morning.',
      tratte: [
        { da: 'Agra Cantt', a: 'Delhi', km: 181, minuti: 110, mezzo: 'train', nelMioViaggio: 'about 2 hours' },
        { da: 'Delhi (DEL)', a: 'Chennai (MAA)', km: 1760, minuti: 165, mezzo: 'flight' },
        { da: 'Chennai Airport', a: 'Mamallapuram', km: 55, minuti: 55, mezzo: 'pre-booked transfer', nelMioViaggio: 'about an hour and a half' },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Dharmapuri, Tajganj, Agra (east gate near the hotels)', orari: 'From half an hour before sunrise to half an hour before sunset; ticket offices open an hour before sunrise. Closed on Friday', biglietto: '1,100 rupees for foreigners (50 less online) + 200 for the mausoleum; free under 15', web: 'tajmahal.gov.in', gps: [27.17501, 78.0421], fonti: ['taj-orari', 'taj-biglietti', 'osm'] },
        { nome: 'Chennai Airport (MAA)', gps: [12.99337, 80.17259], nota: 'Blue metro line to the centre, about 40 rupees, or prepaid taxi. For Mamallapuram a pre-booked transfer is better.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Mamallapuram: guesthouses near the fishermen\'s beach on a budget, resorts on the East Coast Road in the mid and upper range. Or Chennai, if the plane lands late.',
      nota: 'Leave at least 3-4 hours between the train\'s arrival in Delhi and the flight: in December and January fog delays trains. Book the driver for Tamil Nadu and Kerala from here to Fort Kochi.',
      costiNoti: ['Taj Mahal 1,300 rupees with the mausoleum (about 13 €)', 'Delhi-Chennai flight: 3,000-8,000 rupees if booked early'],
    },
    {
      numero: 5,
      titolo: 'Mamallapuram: the Shore Temple and the Five Rathas',
      paginaSito: '/destinazioni/india/mamallapuram',
      racconto:
        'Mamallapuram was the port of the Pallava kings, and here the sculptors of the 7th and 8th centuries invented the temple architecture of the South. You start early with the Shore Temple, the 8th-century temple on the beach, battered by wind and salt, and continue with the Five Rathas, five chariot-shaped temples each carved from a single block of granite, with stone elephants and lions. In the village there are Arjuna\'s Penance, a thirty-metre bas-relief with gods, animals and a river carved into the rock, and «Krishna\'s Butterball», a boulder balanced on a slope. The afternoon is for the stone carvers\' workshops and the fishermen\'s beach; at sunset you go back to the Shore Temple.',
      tratte: [],
      senzaStrada: 'Everything on foot or by bicycle: it is about a kilometre from the Shore Temple to the Five Rathas.',
      luoghi: [
        { nome: 'Shore Temple', indirizzo: 'Shore Temple Road, Mamallapuram', biglietto: 'Single ASI ticket with the Five Rathas, about 600 rupees for foreigners', gps: [12.61648, 80.19923], fonti: ['osm'] },
        { nome: 'Five Rathas', indirizzo: 'Five Rathas Road, Mamallapuram', gps: [12.6088, 80.1896], fonti: [] },
        { nome: 'Arjuna\'s Penance', indirizzo: 'West Raja Street, Mamallapuram', biglietto: 'Free', gps: [12.6175, 80.1989], fonti: [] },
        { nome: 'Krishna\'s Butterball', indirizzo: 'Hill behind Arjuna\'s Penance', biglietto: 'Free', gps: [12.6191, 80.1923], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Mamallapuram, same accommodation.',
      nota: 'No swimming in the sea: the currents on the Coromandel Coast are dangerous and there are no lifeguards.',
    },
    {
      numero: 6,
      titolo: 'Puducherry, the French town',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'Two hours further south along the coast is Puducherry, a French colony until 1954. The White Town, between the seafront and the canal, has grid streets with French names, yellow villas with bougainvillea, policemen in red képis and boulangeries; the Tamil quarter, across the canal, has houses with verandas and temples. You visit the Sri Aurobindo Ashram in silence, walk on the Promenade at sunset, when it is closed to cars, and have dinner in a Creole restaurant. If you like, go to Auroville, half an hour away: the Matrimandir, the great golden sphere, can be seen from a viewpoint after a visit to the visitor centre.',
      tratte: [
        { da: 'Mamallapuram', a: 'Puducherry', km: 94, minuti: 95, mezzo: 'car with driver', nelMioViaggio: 'about 2 hours' },
        { da: 'Puducherry', a: 'Auroville', km: 13, minuti: 28, mezzo: 'car or tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Sri Aurobindo Ashram', indirizzo: 'Marine Street, White Town, Puducherry', gps: [11.9368, 79.83429], nota: 'You go in in silence, without shoes and without your phone switched on.', fonti: ['osm'] },
        { nome: 'Promenade', indirizzo: 'Goubert Avenue, Puducherry', gps: [11.93217, 79.83606], nota: 'Closed to cars in the evening.', fonti: ['osm'] },
        { nome: 'Matrimandir, Auroville', indirizzo: 'Auroville, Viluppuram district', gps: [12.00703, 79.81063], nota: 'From outside, from the viewpoint, after the visitor centre. To go inside you need a booking days in advance.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puducherry, White Town: colonial villas turned into heritage hotels, from about 4,000 rupees; cheaper guesthouses run by the Ashram and in the Tamil quarter.',
    },
    {
      numero: 7,
      titolo: 'Towards Thanjavur and the Brihadeeswarar temple',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'A day on the road inland, among rice paddies and coconut palms, with two stops. The Nataraja temple in Chidambaram, dedicated to the dancing Shiva, should be seen in the morning, because Tamil Nadu temples close in the middle of the day and reopen in the late afternoon. At Gangaikonda Cholapuram, the royal temple that is almost always deserted, the enclosure and the outer sculptures can be seen during the middle hours too. Lunch along the road in a vegetarian restaurant, with a thali on a banana leaf. In Thanjavur the Brihadeeswarar, the Great Temple of the Chola kings, UNESCO World Heritage, built around the year 1000: the tower is about sixty metres high. Arrive after 16:00, when it reopens, and stay until sunset, when the granite turns orange.',
      tratte: [
        { da: 'Puducherry', a: 'Chidambaram', km: 73, minuti: 65, mezzo: 'car with driver' },
        { da: 'Chidambaram', a: 'Gangaikonda Cholapuram', km: 39, minuti: 31, mezzo: 'car with driver' },
        { da: 'Gangaikonda Cholapuram', a: 'Thanjavur', km: 82, minuti: 64, mezzo: 'car with driver', nelMioViaggio: '4-5 hours in all with the stops' },
      ],
      luoghi: [
        { nome: 'Nataraja temple, Chidambaram', indirizzo: 'Chidambaram, Cuddalore district', gps: [11.3993, 79.69365], nota: 'Before midday.', fonti: ['osm'] },
        { nome: 'Gangaikonda Cholapuram', indirizzo: 'Ariyalur district', gps: [11.20628, 79.4488], fonti: ['osm'] },
        { nome: 'Brihadeeswarar temple', indirizzo: 'Membalam Road, Thanjavur', biglietto: 'Free entry', gps: [10.78258, 79.13138], nota: 'Shoes at the deposit. Phone switched off or at the deposit if the temple applies the state rule.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Thanjavur, a mid-range city hotel near the temple.',
    },
    {
      numero: 8,
      titolo: 'From Thanjavur to Madurai and the Meenakshi temple',
      paginaSito: '/destinazioni/india/madurai',
      racconto:
        'Early morning in Thanjavur, at the Maratha Palace with its gallery of Chola bronzes. Then three hours on the road to Madurai, one of the oldest inhabited cities in the South, built around the Meenakshi Amman temple. In the late afternoon, when it reopens, the temple: the fourteen towers covered with thousands of painted deities, the thousand-pillar hall, the golden lotus tank. In the evening stay for the night ceremony, when the statue of Shiva is carried in procession to the goddess\'s chamber, among drums, flowers and lamps. The temple is alive at every hour, and the best thing is to stand still to one side and watch. For dinner jigarthanda, a cold drink of milk and ice cream, and parotta with curry.',
      tratte: [
        { da: 'Thanjavur', a: 'Madurai', km: 168, minuti: 139, mezzo: 'car with driver', nelMioViaggio: 'about 3 hours' },
      ],
      luoghi: [
        { nome: 'Maratha Palace and art gallery', indirizzo: 'East Main Street, Thanjavur', biglietto: 'Paid', gps: [10.79142, 79.13593], fonti: ['osm'] },
        { nome: 'Meenakshi Amman temple', indirizzo: 'Madurai Main, Madurai', orari: 'About 5-12:30 and 16-21:30', biglietto: 'Free entry', gps: [9.91954, 78.11883], nota: 'From 1 Sep 2026 phones were banned; since October you can take them in switched off, or leave them at the deposit for 5 rupees. Photos, videos and selfies are forbidden. Inner sanctum reserved for Hindus. No big bags.', fonti: ['meenakshi-orari', 'tn-telefoni', 'tn-deposito', 'osm'] },
        { nome: 'Thirumalai Nayak Palace', indirizzo: 'Palace Road, Madurai', gps: [9.9148, 78.1243], nota: 'If you have time left.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Madurai, a mid-range city hotel near the temple.',
      nota: 'The shop rooftops around the temple: they invite you up «for the view», then you have to listen to the fabric sales pitch. You can say thank you and come down.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Munnar: the climb into the Ghats, the tea plantations and Eravikulam',
      paginaSito: '/destinazioni/india/munnar',
      racconto:
        'At dawn the Mattuthavani flower market, where tonnes of jasmine arrive, then you set off towards the Western Ghats. The road crosses the border into Kerala and climbs in hairpin bends among cardamom, forests and the first tea plantations, up to 1,600 metres, with the Gap Road and its viewpoints. The air changes and in the evening you need a sweater. Munnar town is a busy junction, good for buying cardamom and pepper but not for sleeping. On the second day, early in the morning, Eravikulam National Park, home of the Nilgiri tahr, a mountain goat found only here; then the KDHP tea museum and a walk among the plantations. If you want more, get up at 4 for sunrise at Kolukkumalai, reachable only by jeep, with the clouds filling the valleys below the ridges.',
      tratte: [
        { da: 'Madurai', a: 'Munnar', km: 193, minuti: 215, mezzo: 'car with driver', nelMioViaggio: '5-6 hours with the stops' },
        { da: 'Munnar', a: 'Kolukkumalai', km: 33, minuti: 58, mezzo: 'jeep, last stretch on a dirt track' },
      ],
      luoghi: [
        { nome: 'Mattuthavani flower market', indirizzo: 'Mattuthavani, Madurai', orari: 'Best before 8', gps: [9.94411, 78.1561], fonti: [] },
        { nome: 'Eravikulam National Park', indirizzo: 'Entrance from the Munnar-Udumalpet road, north of Munnar', orari: 'About 7:30-16, closed from 1 February to 31 March for the tahr calving season', biglietto: 'Around 500 rupees for foreigners (2025 figure)', web: 'eravikulamnationalpark.in', gps: [10.22751, 77.07432], nota: 'Tickets online or via WhatsApp: between November and January the queues at the ticket office last hours. From the entrance a park bus takes you to the area open to visitors.', fonti: ['eravikulam'] },
        { nome: 'KDHP Tea Museum', indirizzo: 'Nullatanni Estate, Munnar', orari: 'About 9-17, closed on Monday', biglietto: 'From about 75 to 130 rupees depending on the source', gps: [10.09423, 77.05065], fonti: ['kdhp'] },
        { nome: 'Kolukkumalai', indirizzo: 'Kerala-Tamil Nadu border, east of Munnar', gps: [10.08265, 77.22177], nota: 'Jeep booked through the hotel, departure around 4.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Two nights in Munnar, outside town: homestays or resorts among the plantations, from about 2,500 rupees for a homestay to serious sums for resorts with a view.',
      nota: 'With rain or fog the mountain road slows down a lot: do not travel after dark. If you get carsick, set off on a light stomach. Crossing from Tamil Nadu into Kerala involves a tax for tourist vehicles, to be clarified in the driver\'s contract.',
    },
    {
      numero: 11,
      titolo: 'The backwaters: a night on a houseboat in Alleppey',
      paginaSito: '/destinazioni/india/backwaters-alleppey',
      racconto:
        'You go down towards the coast to Alappuzha, the gateway to the backwaters: canals, lagoons and lakes running parallel to the sea, among rice paddies below water level and villages on strips of land. At midday you board a kettuvallam, a wood and bamboo houseboat with a cabin, bathroom, cook and crew. The afternoon is a slow glide past palms, churches, schools and women washing clothes on the banks. In the evening the boat anchors: houseboats are not allowed to sail at night. The main canals around Alleppey are congested, with hundreds of boats: for the small ones add a canoe trip the next morning at Kainakary, or choose a boat that leaves from Kumarakom.',
      tratte: [
        { da: 'Munnar', a: 'Alappuzha', km: 167, minuti: 182, mezzo: 'car with driver', nelMioViaggio: '4-5 hours' },
      ],
      luoghi: [
        { nome: 'Alappuzha, houseboat boarding', indirizzo: 'Finishing Point and jetties along the canal, Alappuzha', orari: 'Boarding around 12, disembarking around 9 the next morning', gps: [9.50034, 76.41234], nota: 'Meals included. Ask whether the air conditioning only works at night (it often does) and what is included, in writing.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'On-board cooking', cosa: 'Lunch, dinner and breakfast from the houseboat cook: karimeen, coconut curry, red rice', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'On the houseboat, better one with a single bedroom. Alternatively a homestay on the canals at Kainakary or Kumarakom.',
      nota: 'Book with registered operators and recent reviews, not with the touts on the jetties. Repellent at sunset.',
      costiNoti: ['Houseboat for the boat, one bedroom, full board: about 8,000-15,000 rupees standard, 15,000-25,000 premium, much more for luxury; steep increases at Christmas and New Year'],
    },
    {
      numero: 12,
      fino: 13,
      titolo: 'Fort Kochi and Mattancherry',
      paginaSito: '/destinazioni/india/fort-kochi',
      racconto:
        'Breakfast on board, disembarking and an hour and a half on the road to Fort Kochi, a spice port that passed through Portuguese, Dutch and British hands, with one of the oldest Jewish and Christian communities in Asia. The first afternoon along the sea to the Chinese fishing nets, large cantilevered structures lowered into the water by hand, which are at their best at sunset; then St Francis Church, where Vasco da Gama was buried, Santa Cruz Basilica and the colonial houses of Princess Street. In the evening a kathakali show, arriving early to watch the actors put on their make-up. On the second day Mattancherry: the Dutch Palace with its Ramayana murals, Jew Town and the 16th-century Paradesi Synagogue with its hand-painted Chinese tiles, the ginger and pepper warehouses. The afternoon is free: a cooking class, a gallery, fish chosen at the market near the nets and cooked in the places opposite.',
      tratte: [
        { da: 'Alappuzha', a: 'Fort Kochi', km: 69, minuti: 71, mezzo: 'car with driver', nelMioViaggio: 'about an hour and a half' },
        { da: 'Fort Kochi', a: 'Mattancherry', km: 3, minuti: 4, mezzo: 'on foot, by bike or by tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Chinese fishing nets', indirizzo: 'Fort Kochi seafront', gps: [9.96819, 76.24217], fonti: ['osm'] },
        { nome: 'St Francis Church', indirizzo: 'Church Road, Fort Kochi', gps: [9.96595, 76.24107], fonti: [] },
        { nome: 'Kerala Kathakali Centre', indirizzo: 'River Road, Fort Kochi', orari: 'Every evening; the actors\' make-up before the show', biglietto: 'About 400-600 rupees', gps: [9.96389, 76.24281], fonti: [] },
        { nome: 'Mattancherry Palace (Dutch Palace)', indirizzo: 'Palace Road, Mattancherry', orari: 'Closed on Friday', gps: [9.95835, 76.25918], fonti: [] },
        { nome: 'Paradesi Synagogue', indirizzo: 'Synagogue Lane, Jew Town, Mattancherry', orari: '10-12 and 15-17; closed on Friday, Saturday and Jewish holidays', biglietto: 'A few rupees', gps: [9.95748, 76.2593], nota: 'You go in barefoot and modestly dressed.', fonti: ['sinagoga'] },
      ],
      mangiare: [
        { nome: 'Fish stalls near the Chinese nets', cosa: 'Freshly caught fish, chosen at the stall and cooked in the places opposite', indirizzo: 'Fort Kochi seafront', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Fort Kochi, two nights: guesthouses and family homestays on a budget, colonial bungalows and heritage hotels in the mid and upper range.',
      nota: 'In spice and antique shops always bargain: «antiques» are often new, saffron sometimes fake. Lots of mosquitoes in the evening near the water.',
    },
    {
      numero: 14,
      titolo: 'Flight to Bangalore and the night train to Hampi',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'A transfer day towards Karnataka. Flight from Kochi to Bangalore, about an hour. Bangalore airport is to the north, far from the centre, and the traffic is the heaviest of the trip: for the afternoon choose one or two places close together, such as the Lalbagh botanical garden and Tipu Sultan\'s summer palace. In the evening the night train to Hosapete, the station for Hampi, in a sleeper berth. It leaves from KSR Bengaluru (Bangalore City) station: arrive at least half an hour early to find your platform and carriage on the boards and on the lists posted up.',
      tratte: [
        { da: 'Fort Kochi', a: 'Kochi Airport (COK)', km: 44, minuti: 50, mezzo: 'taxi' },
        { da: 'Kochi (COK)', a: 'Bangalore (BLR)', km: 367, minuti: 65, mezzo: 'flight' },
        { da: 'Bangalore Airport', a: 'Lalbagh', km: 37, minuti: 40, mezzo: 'taxi or Vayu Vajra bus', nelMioViaggio: 'often more than an hour' },
        { da: 'KSR Bengaluru', a: 'Hosapete', km: 287, minuti: 540, mezzo: 'Hampi Express, sleeper berth', nelMioViaggio: 'about 9 hours' },
      ],
      luoghi: [
        { nome: 'Lalbagh botanical garden', indirizzo: 'Mavalli, Bengaluru', gps: [12.94653, 77.58], fonti: ['osm'] },
        { nome: 'KSR Bengaluru station (Bangalore City)', indirizzo: 'Gubbi Thotadappa Road, Majestic, Bengaluru', gps: [12.97817, 77.56956], nota: 'Hampi Express 16592: departs around 21:50, arrives in Hosapete in the morning. Daily, in 2A or 3A. Book on irctc.co.in with a foreigner account; bookings open 60 days ahead. A waiting-list (WL) ticket does not give you a berth.', fonti: ['hampi-express', 'irctc', 'osm'] },
      ],
      mangiare: [],
      dormire: 'On the train, sleeper berth in 2A or 3A.',
      nota: 'In a sleeper berth your luggage should be locked or kept under the seat, valuables on you. As an alternative to the train there is the flight to Vidyanagar (Jindal) airport, about an hour from Hampi, with few departures.',
      costiNoti: ['Kochi-Bangalore flight 3,000-6,000 rupees if booked early'],
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Hampi: the Sacred Centre, the Vittala temple and the train back',
      paginaSito: '/destinazioni/india/hampi',
      racconto:
        'At dawn, from Hosapete, twenty minutes by tuk-tuk to Hampi. The landscape is made of huge rounded granite boulders, balanced on top of each other, among rice paddies, banana plantations and the Tungabhadra river. Among these boulders stood Vijayanagara, capital of one of the greatest empires in India, destroyed in 1565; today it is a UNESCO site with over a thousand monuments. The first day is for the Sacred Centre: the Virupaksha temple, still active, with the elephant that blesses worshippers, the bazaar with its stone arcades and Hemakuta hill; you watch the sunset from Matanga hill, after a short, steep climb among the rocks. On the second day the Royal Centre (the Zenana Enclosure with the Lotus Mahal, the Elephant Stables, the stepped tank) and the Vittala temple with the stone chariot on the 50-rupee note. Go early or in the late afternoon: at midday the granite gives off heat that is hard to bear. In the afternoon a ride in a coracle, the round wicker boats, and in the evening the night train to Bangalore.',
      tratte: [
        { da: 'Hosapete', a: 'Hampi', km: 12, minuti: 14, mezzo: 'tuk-tuk' },
        { da: 'Hampi Bazaar', a: 'Royal Centre', km: 4, minuti: 8, mezzo: 'tuk-tuk, bike or scooter' },
        { da: 'Hosapete', a: 'KSR Bengaluru', km: 287, minuti: 540, mezzo: 'Hampi Express 16591, sleeper berth', nelMioViaggio: 'about 9 hours, departure in the evening' },
      ],
      luoghi: [
        { nome: 'Virupaksha temple', indirizzo: 'Hampi Bazaar', biglietto: 'Free entry, about 50 rupees for a camera', gps: [15.33517, 76.45868], fonti: ['osm'] },
        { nome: 'Hemakuta and Matanga hills', indirizzo: 'Above Hampi Bazaar', gps: [15.33434, 76.45997], nota: 'Matanga at sunset: closed shoes and a torch for the way down.', fonti: [] },
        { nome: 'Royal Centre: Zenana Enclosure and Elephant Stables', indirizzo: 'Between Hampi and Kamalapura', gps: [15.32028, 76.47139], fonti: [] },
        { nome: 'Vittala temple and stone chariot', indirizzo: 'East of the bazaar, along the river', biglietto: 'About 600 rupees for foreigners; also valid on the same day for the Zenana Enclosure and the Elephant Stables', gps: [15.34229, 76.47547], fonti: ['vittala'] },
        { nome: 'Coracle on the Tungabhadra', indirizzo: 'Riverbanks near the bazaar', biglietto: 'About 300-500 rupees per person', gps: [15.3314, 76.45997], nota: 'The crossing to Virupapur Gaddi depends on the water level.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'One night in Hampi: simple guesthouses in the bazaar, resorts among rice paddies and boulders across the river at Virupapur Gaddi and Hanumanahalli, upper range towards Kamalapura or Hosapete.',
      nota: 'No meat and no alcohol in Hampi Bazaar. Scooter only with an International Driving Permit; alternatively a tuk-tuk for the day, about 1,200-1,800 rupees.',
      costiNoti: ['Vittala about 600 rupees · coracle 300-500 rupees · tuk-tuk for the day 1,200-1,800 rupees'],
    },
    {
      numero: 17,
      titolo: 'Bangalore and departure',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'The train arrives in Bangalore in the morning. Bangalore is the city of the South Indian breakfast: masala dosa with coconut chutney and sambar, and filter coffee in a metal tumbler with its saucer. There are historic places such as MTR, open since the 1920s near the Lalbagh, where people queue in the morning. If you did not see the Lalbagh on Day 14, go now. Kempegowda Airport is to the north, an hour or more away depending on traffic: there are the Vayu Vajra buses, cheap and with room for luggage, or taxis and Uber. Many flights to Europe leave in the evening or at night, with one stopover.',
      tratte: [
        { da: 'KSR Bengaluru', a: 'Bangalore Airport (BLR)', km: 34, minuti: 37, mezzo: 'taxi or Vayu Vajra bus', nelMioViaggio: 'an hour to an hour and a half' },
      ],
      luoghi: [
        { nome: 'Kempegowda Airport (BLR)', indirizzo: 'Devanahalli, Bengaluru', gps: [13.1976, 77.70749], nota: 'Arrive 3 hours early for international flights. Vayu Vajra bus KIA-9 from Majestic, 24 hours a day, about 300 rupees; taxi about 1,000-1,500 rupees.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'MTR (Mavalli Tiffin Room)', cosa: 'Breakfast with masala dosa and filter coffee, near the Lalbagh', indirizzo: 'Lalbagh Road, Bengaluru', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Flight home.',
      nota: 'The night train sometimes arrives late: no flights in the early morning. Spend your leftover rupees before security.',
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Agra', 'Delhi', 'Chennai', 'Mamallapuram', 'Puducherry', 'Thanjavur', 'Madurai', 'Munnar', 'Alappuzha', 'Fort Kochi', 'Bangalore', 'Hampi'],
    ritorno: ['Hampi', 'Bangalore'],
    legenda: 'Solid line: Delhi-Agra train, Delhi-Chennai flight, car with driver from Chennai to Fort Kochi, flight to Bangalore and night train to Hampi. Dashed line: the night train back to Bangalore.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap): with Indian traffic and the hairpin bends of the Ghats you often need 50-100% more, as noted alongside. Trains and flights: straight-line distance and journey time.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    ...primaDiPartireIndia,
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Trains', valore: 'Book on irctc.co.in with a foreigner account, 60 days ahead. Classes: CC and EC on fast day trains, 2A and 3A (air-conditioned sleeper berths) on night trains. Check your ticket status until the last moment: WL means waiting list, with no seat.', fonti: ['irctc'] },
        { voce: 'Domestic flights', valore: 'Delhi-Chennai and Kochi-Bangalore with IndiGo and Air India: prices and timetables change a lot, book early.' },
        { voce: 'Driver for the South', valore: 'Roughly 3,000-4,500 rupees a day, plus tolls, parking, the Tamil Nadu-Kerala interstate tax and the driver\'s meals: everything in writing in the contract. A registered agency, recent reviews, no compulsory shop stops.' },
        { voce: 'In town', valore: 'Metro, Uber and Ola in Delhi, Chennai, Bangalore and Kochi; tuk-tuks everywhere with the price agreed beforehand.' },
      ],
    },
    {
      titolo: 'When to go',
      righe: [
        { voce: 'The good season', valore: 'December to March. October-December: north-east monsoon on the Tamil Nadu coast, with a risk of cyclones. June-August: monsoon in Kerala. From April Hampi goes over 40 °C.', fonti: ['vs-in'] },
        { voce: 'December-January', valore: 'High season in the South, houseboats to be booked early and high prices between Christmas and New Year. In the North fog at dawn: it can hide the Taj and delay trains.' },
        { voce: 'February-March', valore: 'Ideal weather, but Eravikulam closes from 1 February to 31 March. In March the heat builds in Madurai and Hampi.', fonti: ['eravikulam'] },
        { voce: 'Festivals', valore: 'Pongal in Tamil Nadu in mid-January. Fort Kochi hosts the Biennale between December and March in even-numbered years.' },
      ],
    },
    {
      titolo: 'The closures to fit around',
      righe: [
        { voce: 'Friday', valore: 'Taj Mahal closed. The Dutch Palace and the Kochi synagogue are closed too.', fonti: ['taj-orari', 'sinagoga'] },
        { voce: 'Saturday', valore: 'Paradesi Synagogue closed, and on Jewish holidays.', fonti: ['sinagoga'] },
        { voce: 'Monday', valore: 'Munnar tea museum closed; Delhi\'s Red Fort closed.', fonti: ['kdhp'] },
        { voce: 'Midday', valore: 'Tamil Nadu temples close in the middle of the day and reopen in the late afternoon.', fonti: ['meenakshi-orari'] },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'Without Hampi, 14 days', valore: 'After Fort Kochi fly home from Kochi, with international flights and a stopover in the Gulf.' },
        { voce: 'Slower Madurai, +1 day', valore: 'A second night for the Thirumalai Nayak Palace and the evening street food.' },
        { voce: 'Periyar, +1 day', valore: 'Between Madurai and Munnar, the Thekkady park: treks with guides, a boat on the lake, spice plantations.' },
        { voce: 'The sea, +2-3 days', valore: 'The cliffs of Varkala or Marari beach, near Alleppey. Swim only where there are lifeguards.' },
        { voce: 'Without the North', valore: 'If you have already seen Delhi and Agra, arrive in Chennai and gain three days for the South.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [
      ambasciataIndia,
      {
        nome: 'Consulate General of Italy in Bangalore',
        cosa: 'The closest for the South. Emergency mobile: +91 89518 06518',
        indirizzo: '2nd Floor, Vaishnavi ICON Building, 56 Richmond Road, Bengaluru 560025',
        telefono: '+91 80 6976 7000 · bangalore.consgen@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs-in'],
      },
      {
        nome: 'Italian consular correspondent in Auroville (Puducherry)',
        cosa: 'Consular point of contact for Puducherry and Auroville',
        indirizzo: 'c/o Aster S.r.l., Auroshilpam Industrial Zone, Auroville 605101',
        telefono: '+91 413 262 2795 (office)',
        stato: 'ufficiale',
        fonti: ['vs-in'],
      },
    ],
    ospedali: [
      { nome: 'Max Super Speciality Hospital, Saket', cosa: 'Delhi, private. Emergencies and ambulance: +91 11 4055 4055', indirizzo: '2 Press Enclave Road, Saket, New Delhi 110017', telefono: '+91 11 7121 2121', stato: 'ufficiale', fonti: ['vs-in'] },
      { nome: 'Indraprastha Apollo Hospital', cosa: 'Delhi, private. Emergencies: 1066', indirizzo: 'Sarita Vihar, Mathura Road, New Delhi 110076', telefono: '+91 11 7179 1090', stato: 'ufficiale', fonti: ['vs-in'] },
      { nome: 'Apollo Hospitals, Greams Road', cosa: 'Chennai, private, 24-hour emergency department. Emergencies: 1066', indirizzo: '21 Greams Lane, off Greams Road, Thousand Lights, Chennai 600006', telefono: '1860 500 1066', web: 'apollohospitals.com', stato: 'ufficiale', fonti: ['apollo-chennai'] },
      { nome: 'Meenakshi Mission Hospital', cosa: 'Madurai, private', indirizzo: 'Lake Area, Melur Road, Madurai 625107', telefono: '+91 452 426 3000', web: 'mmhrc.in', stato: 'ufficiale', avviso: 'Number from unofficial directories, double-check it on the hospital\'s website.', fonti: ['mmhrc'] },
      { nome: 'Aster Medcity', cosa: 'Kochi, private, 24-hour emergency department', indirizzo: 'Kuttisahib Road, Cheranalloor, Kochi 682027', telefono: '+91 484 669 9999', stato: 'ufficiale', avviso: 'Number from unofficial directories.', fonti: ['aster'] },
      { nome: 'Manipal Hospital, Old Airport Road', cosa: 'Bangalore, private, 24-hour emergency department. Ambulances: +91 80 2222 1111', indirizzo: '98 HAL Old Airport Road, Kodihalli, Bengaluru 560017', telefono: '1800 102 5555', web: 'manipalhospitals.com/oldairportroad', stato: 'ufficiale', fonti: ['manipal'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies',
      voci: [
        { nome: 'Indian Visa Online', cosa: 'e-Tourist Visa and e-Arrival Card: the only official portal', web: 'indianvisaonline.gov.in', stato: 'ufficiale', fonti: ['vs-in'] },
        { nome: 'IRCTC', cosa: 'Train tickets', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'Taj Mahal', cosa: 'Hours, online tickets, closures', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj-orari'] },
        { nome: 'Eravikulam National Park', cosa: 'Timed-slot tickets', web: 'eravikulamnationalpark.in', stato: 'ufficiale', fonti: ['eravikulam'] },
        { nome: 'Indian Ministry of Tourism', cosa: 'Information line for travellers, 24 hours', telefono: '1800 11 1363', web: 'incredibleindia.gov.in', stato: 'ufficiale', fonti: ['vs-in'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Long-haul flights', costo: 'about 550-1,000 €', nota: 'arriving in Delhi, leaving from Bangalore, one stopover' },
      { voce: '30-day e-Tourist Visa', costo: '$25', nota: 'about 23 €, plus the fee; $10 from April to June' },
      { voce: 'Delhi-Agra train and back', costo: '800-1,600 rupees per leg', nota: '8-16 €' },
      { voce: 'Domestic flights (2)', costo: '3,000-8,000 rupees per leg', nota: '30-80 €' },
      { voce: 'Driver Chennai-Fort Kochi', costo: '3,000-4,500 rupees a day', nota: '30-45 €, plus tolls and interstate tax' },
      { voce: 'Houseboat, one night', costo: '8,000-25,000 rupees for the boat', nota: '80-250 €, meals included' },
      { voce: 'Hampi Express return', nota: 'in 2A or 3A, price on IRCTC' },
      { voce: 'Taj Mahal with mausoleum', costo: '1,300 rupees', nota: 'about 13 €' },
      { voce: 'Other paid monuments', costo: 'about 5,000-6,000 rupees', nota: 'Humayun, Qutub, Fort, Itimad, Mehtab Bagh, Mamallapuram, Eravikulam, Vittala' },
      { voce: 'Accommodation', nota: 'homestays 1,500-3,000 rupees, heritage hotels 4,000-9,000 rupees a night' },
      { voce: 'Kathakali, coracle, tuk-tuks, tips' },
    ],
    nota: 'Figures from the trip (indicative 2026 ranges) and official fees where stated. Per day, per person sharing a double room: about 40-60 € on a budget, 90-140 € mid-range, from 250 € upper range. Many big temples in the South are free.',
    cambio: cambioIndia,
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['Passport with 6 months\' validity and two blank pages', 'Printed e-Tourist Visa', 'Completed e-Arrival Card', 'Return ticket', 'Policy with medical expenses and repatriation', 'Online Taj and train tickets saved on your phone', 'International Driving Permit, if you want a scooter in Hampi', 'This guide, printed'] },
    { gruppo: 'Clothes for three climates', voci: ['Sweater and jacket for the mornings in Delhi, Agra and Munnar', 'Light, long clothes for the humid heat of the coast', 'Scarf to cover shoulders and head', 'Sandals that come off easily for temples', 'Closed shoes for Matanga and the ruins of Hampi', 'Socks for walking on the hot granite of the temples'] },
    { gruppo: 'Day pack', voci: ['Strong repellent', 'Sunscreen and hat', 'Anti-smog masks for Delhi', 'Head torch', 'Wipes and hand sanitiser', 'Toilet paper', 'Padlock and chain for luggage in the sleeper berth', 'Power bank'] },
    { gruppo: 'Tech and health', voci: ['Universal adapter', 'Personal medicines with prescription', 'Anti-diarrhoeal and rehydration salts', 'Travel sickness tablets for the Ghats', 'No e-cigarette, no drone, no satellite phone'] },
  ],
  lingua: linguaIndia,
  frasario: [
    { gruppo: 'Hindi (Delhi and Agra)', frasi: frasiHindi },
    {
      gruppo: 'Tamil (Tamil Nadu)',
      frasi: [
        { it: 'Hello', loc: 'vanakkam', scritto: 'வணக்கம்' },
        { it: 'Thank you', loc: 'nandri', scritto: 'நன்றி' },
        { it: 'Yes / no', loc: 'aamaa / illai', scritto: 'ஆமா / இல்லை' },
        { it: 'How much?', loc: 'evvalavu?', scritto: 'எவ்வளவு?' },
        { it: 'Water', loc: 'thanneer', scritto: 'தண்ணீர்' },
        { it: 'It\'s good', loc: 'nallaa irukku', scritto: 'நல்லா இருக்கு' },
        { it: 'Enough', loc: 'podhum', scritto: 'போதும்', nota: 'Useful when they keep serving you rice on the leaf' },
      ],
    },
    {
      gruppo: 'Malayalam (Kerala) and Kannada (Hampi)',
      frasi: [
        { it: 'Hello (Malayalam)', loc: 'namaskaaram', scritto: 'നമസ്കാരം' },
        { it: 'Thank you (Malayalam)', loc: 'nanni', scritto: 'നന്ദി' },
        { it: 'How much? (Malayalam)', loc: 'ethra?', scritto: 'എത്ര?' },
        { it: 'Water (Malayalam)', loc: 'vellam', scritto: 'വെള്ളം' },
        { it: 'Hello (Kannada)', loc: 'namaskaara', scritto: 'ನಮಸ್ಕಾರ' },
        { it: 'Thank you (Kannada)', loc: 'dhanyavaadagalu', scritto: 'ಧನ್ಯವಾದಗಳು' },
        { it: 'How much? (Kannada)', loc: 'eshtu?', scritto: 'ಎಷ್ಟು?' },
      ],
    },
    { gruppo: 'Emergencies (Hindi)', frasi: frasiEmergenzaHindi },
  ],
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/india-sud-taj-mahal' },
    { titolo: 'India, the country page', path: '/destinazioni/india' },
    { titolo: 'Delhi', path: '/destinazioni/india/delhi' },
    { titolo: 'Agra and the Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Mamallapuram', path: '/destinazioni/india/mamallapuram' },
    { titolo: 'Madurai', path: '/destinazioni/india/madurai' },
    { titolo: 'Munnar', path: '/destinazioni/india/munnar' },
    { titolo: 'Alleppey backwaters', path: '/destinazioni/india/backwaters-alleppey' },
    { titolo: 'Fort Kochi', path: '/destinazioni/india/fort-kochi' },
    { titolo: 'Hampi', path: '/destinazioni/india/hampi' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Hours, prices and rules change: before paying, always check the official source.',
  nonVerificato: [
    'Foreigner fee for the Mamallapuram ASI ticket (about 600 rupees) and the Vittala temple (about 600 rupees, unofficial sources)',
    'Eravikulam ticket: 500 rupees is the 2025 figure, no 2026 price list found',
    'Official list of the 52 Tamil Nadu temples subject to the phone rule: it is not clear whether it includes the Brihadeeswarar in Thanjavur, which is also an ASI site',
    '2026 timetables of the Gatimaan Express and the Delhi-Agra Vande Bharat trains: check on IRCTC or NTES (according to unofficial websites the Gatimaan does not run on Friday)',
    'Hampi Express timetable: 21:50 from Bangalore according to unofficial websites; arrival time in Hosapete and departure of the 16591 to be checked on NTES',
    'Duration and price of the Delhi-Chennai flight (about 2 hours 45 minutes, estimate)',
    'Price and times of kathakali at the Kerala Kathakali Centre (sources give 400 to 600 rupees)',
    'Foreigner ticket for Mattancherry Palace and the Maratha Palace',
    'Fares for the Airport Express metro (about 64 rupees), prepaid taxis, Vayu Vajra and cycle rickshaws: figures from the trip or unofficial sources',
    'Phone numbers of Meenakshi Mission Hospital and Aster Medcity: from unofficial directories',
    'Coordinates of the Eravikulam entrance: the ones given are for the park, not the ticket office',
  ],
  fonti: [
    ...fontiIndia,
    { id: 'taj-orari', titolo: 'Taj Mahal, official website: hours and tickets', url: 'https://tajmahal.gov.in/visiting-hours.aspx' },
    { id: 'taj-biglietti', titolo: 'Taj Mahal, official website: tickets for the Agra monuments', url: 'https://tajmahal.gov.in/ticketing.aspx' },
    { id: 'delhitourism', titolo: 'Delhi Tourism, Humayun\'s Tomb', url: 'https://www.delhitourism.gov.in/tourist_place/humayun_tomb.html' },
    { id: 'metro-delhi', titolo: 'Housing.com, Delhi Airport Express (unofficial source)', url: 'https://housing.com/news/delhi-airport-metro-line/' },
    { id: 'irctc', titolo: 'IRCTC, Indian Railways ticketing', url: 'https://www.irctc.co.in' },
    { id: 'hampi-express', titolo: 'eTrain.info, Hampi Express 16592 timetable (unofficial source)', url: 'https://etrain.info/train/Hampi-Express-16592/schedule' },
    { id: 'tn-deposito', titolo: 'The Federal, 5-rupee phone deposit at Tamil Nadu temples (2026)', url: 'https://thefederal.com/category/states/south/tamil-nadu/tamil-nadu-temple-phone-ban-rs-5-deposit-256047' },
    { id: 'meenakshi-orari', titolo: 'Incredible India, Meenakshi Amman temple', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple' },
    { id: 'eravikulam', titolo: 'Onmanorama, Eravikulam reopening and tickets (2025)', url: 'https://www.onmanorama.com/travel/kerala/2025/03/25/munnar-eravikulam-national-park-reopening-date.html' },
    { id: 'kdhp', titolo: 'Wikipedia, KDHP Tea Museum', url: 'https://en.wikipedia.org/wiki/KDHP_Tea_Museum' },
    { id: 'sinagoga', titolo: 'Kerala Tourism, Paradesi Synagogue, Mattancherry', url: 'https://www.keralatourism.org/kochi/paradeso-synagogue-mattancherry.php' },
    { id: 'vittala', titolo: 'Incredible India, Vittala temple complex', url: 'https://www.incredibleindia.gov.in/en/karnataka/hampi/vitthala-temple-complex' },
    { id: 'apollo-chennai', titolo: 'Apollo Hospitals Chennai, contacts', url: 'https://www.apollohospitals.com/region/chennai/contact-us/' },
    { id: 'mmhrc', titolo: 'Thoonganagaram, Meenakshi Mission Hospital (unofficial directory)', url: 'https://thoonganagaram.com/?p=5595' },
    { id: 'aster', titolo: 'Wikipedia, Aster Medcity', url: 'https://en.wikipedia.org/wiki/Aster_Medcity' },
    { id: 'manipal', titolo: 'Manipal Hospitals Old Airport Road, contacts', url: 'https://www.manipalhospitals.com/oldairportroad/contact-us/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinates)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  ],
}
