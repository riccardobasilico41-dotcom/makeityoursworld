import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from '@/content/guide/types'

/**
 * English translation of src/content/guide/india-rajasthan-varanasi.ts.
 *
 * PDF guide «India: Varanasi, Ranthambore and Rajasthan in 19 days».
 * The story comes from src/content/viaggi/77-india-rajasthan-varanasi.md and
 * src/content/viaggi-dati/india-rajasthan-varanasi.ts (day titles: the current ones
 * from the markdown, not the old ones in the photo credits). A trip Rick made
 * in late February 2026: from him come the route, the night trains (2A and 3A booked
 * on 12Go), the Taj Mahal twice, the canter at Ranthambore, the hotel and dinners in
 * Jaipur, the street food and the verdict on the driver. The memories about Shiva and
 * the monkey in Varanasi come from src/content/destinazioni/india.ts
 * (miaEsperienza and consigli). Days without memories are in guidebook voice.
 *
 * The country parts (entry, e-Visa, money, health, IRCTC trains, safety,
 * temple etiquette, embassy, Hindi phrasebook) are exported below and
 * reused by the guide «India: Rajasthan in 10 days».
 * Main source: Viaggiare Sicuri, India country page (updated 25 Jun 2026, in force on
 * 2 Dec 2026); e-Visa fees from the official price list; entry fees from official
 * websites and the local press, checked on 2 Dec 2026.
 * Road distances: OSRM on OpenStreetMap data; realistic times from the trip
 * (free-flowing OSRM badly underestimates in India). Trains and flights: straight-line
 * distance. Coordinates: OpenStreetMap (Nominatim) and the destination page.
 */

/* ------------------------------------------------------------------ */
/* Parts shared by the India guides                                    */
/* ------------------------------------------------------------------ */

export const fontiIndia: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), India country page (updated 25 Jun 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/IND.json' },
  { id: 'dsnm', titolo: 'Farnesina (Italian Foreign Ministry), Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'evisa', titolo: 'Government of India, official e-Visa portal', url: 'https://indianvisaonline.gov.in/evisa/tvoa.html' },
  { id: 'evisa-tariffe', titolo: 'Government of India, e-Tourist Visa fees by country (in USD)', url: 'https://indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf' },
  { id: 'earrival', titolo: 'Government of India, e-Arrival Card', url: 'https://indianvisaonline.gov.in/earrival/' },
  { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/INR on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=INR,USD' },
  { id: 'cdc', titolo: 'CDC, travelers\' health: India', url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/india' },
  { id: 'irctc', titolo: 'IRCTC, Indian train bookings', url: 'https://www.irctc.co.in/' },
  { id: 'ntes', titolo: 'Indian Railways, NTES (real-time timetables and delays)', url: 'https://enquiry.indianrail.gov.in/ntes/' },
  { id: 'seat61', titolo: 'The Man in Seat 61, trains in India (updated 15 Oct 2026)', url: 'https://www.seat61.com/India.htm' },
  { id: 'taj', titolo: 'Taj Mahal, official website (hours, fees, prohibited items, Agra monuments)', url: 'https://www.tajmahal.gov.in/' },
  { id: 'asi-delhi', titolo: 'Delhi Tourism, Humayun\'s Tomb (ASI fees)', url: 'https://www.delhitourism.gov.in/tourist_place/humayun_tomb.html' },
  { id: 'raj-2026', titolo: 'Pink City Post, new fees for Rajasthan monuments from 1 Jan 2026', url: 'https://www.pinkcitypost.com/visiting-jaipurs-heritage-sites-to-cost-more-from-jan-1-what-tourists-should-know/' },
  { id: 'mehrangarh', titolo: 'Mehrangarh, visiting and hours', url: 'https://www.mehrangarh.org/visit/' },
  { id: 'mehrangarh-museo', titolo: 'Mehrangarh Museum, tickets and audio guide', url: 'https://www.mehrangarh.org/visit/mehrangarh-museum/' },
  { id: 'cp-udaipur', titolo: 'City Palace Museum Udaipur, plan your visit', url: 'https://www.citypalacemuseum.org/planyourvisit' },
  { id: 'turismo', titolo: 'Indian Ministry of Tourism, approved operators and helpline', url: 'https://tourism.gov.in/' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (road distances)', url: 'https://router.project-osrm.org' },
]

/** Exchange rate used in both guides. */
export const cambioIndia =
  'Reference exchange rate: 1 € = 100.95 INR and 1 € = 1.0856 USD (ECB, 2 Dec 2026). For 1,000 rupees count about 9.90 €; a 25 USD e-Visa is about 23 €.'

export const ingressoIndia: RigaTabella[] = [
  { voce: 'Passport', valore: 'At least six months\' remaining validity from the date of the e-Visa application, with two blank pages.', fonti: ['vs'] },
  { voce: 'Visa', valore: 'Required. For tourism you apply for the e-Tourist Visa only on the official portal indianvisaonline.gov.in, at least four days before arrival (better two or three weeks). It is valid for entry by air through designated airports, including Delhi, Jaipur and Varanasi; you can leave through any authorised border crossing.', fonti: ['vs', 'evisa'] },
  { voce: 'e-Visa fees for Italian citizens', valore: '30 days: 25 USD (10 USD if you enter between April and June). One year: 40 USD. Five years: 200 USD. The bank fee for the online payment comes on top. Websites asking 70-150 USD are private intermediaries.', fonti: ['evisa-tariffe'] },
  { voce: 'e-Arrival Card', valore: 'Compulsory for all foreigners, free, to be filled in online within 72 hours before arrival and shown at immigration. It does not replace the visa.', fonti: ['vs', 'earrival'] },
  { voce: 'At the border', valore: 'They may ask for your return ticket and proof of sufficient funds for your stay. Keep the booking of your first hotel printed or on your phone.', fonti: ['vs'] },
  { voce: 'Banned on entry', valore: 'Satellite phones and devices or satellite GPS units (confiscation and arrest), drones without a permit, e-cigarettes even for personal use (up to one year in prison).', fonti: ['vs'] },
  { voce: 'Cash', valore: 'Rupees cannot be brought into or taken out of the country: you withdraw them on arrival. Over 5,000 USD in cash must be declared at customs.', fonti: ['vs'] },
  { voce: 'Antiques', valore: 'Exporting objects more than a hundred years old and products from protected animals (ivory, skins, shahtoosh shawls) is forbidden.', fonti: ['vs'] },
  { voce: 'Dove Siamo nel Mondo', valore: 'For Italian travellers: register your trip on the Farnesina website or with the Viaggiare Sicuri app before you leave.', fonti: ['vs', 'dsnm'] },
  { voce: 'Insurance', valore: 'A health policy with medical expenses and air repatriation: Viaggiare Sicuri strongly recommends it.', fonti: ['vs'] },
]

export const saluteIndia: RigaTabella[] = [
  { voce: 'Required vaccines', valore: 'Only yellow fever, for those arriving from an at-risk country (Africa, Latin America).', fonti: ['vs'] },
  { voce: 'Recommended vaccines', valore: 'After medical advice: hepatitis A and B, typhoid, tetanus booster, diphtheria and polio. Antimalarials, Japanese encephalitis and meningitis only for long rural stays during the monsoon. Book an appointment at a travel medicine clinic a few weeks ahead.', fonti: ['vs', 'cdc'] },
  { voce: 'Rabies', valore: 'Stray dogs and monkeys in temples and on hotel rooftops: after a bite or a scratch go straight to hospital for prophylaxis.', fonti: ['cdc'] },
  { voce: 'Mosquitoes', valore: 'Dengue, chikungunya and malaria are endemic, especially during and after the monsoon. Repellent at dawn and dusk.', fonti: ['vs'] },
  { voce: 'Water and food', valore: 'Only water in sealed bottles, no ice, no raw vegetables or fruit you have not peeled yourself; the advice applies in big hotels too. Anti-diarrhoeal and rehydration salts in your bag.', fonti: ['vs'] },
  { voce: 'Air', valore: 'Delhi has extremely high pollution, especially in winter: anti-smog masks and fewer hours outdoors. If you have asthma, bring your medication.', fonti: ['vs'] },
  { voce: 'Drugs and alcohol', valore: 'Sentences of up to ten years even for small quantities, with no distinction between soft and hard drugs. Alcohol rules change from state to state, with «dry days» when nothing is sold; avoid cheap alcohol of uncertain origin.', fonti: ['vs'] },
]

export const soldiIndia: RigaTabella[] = [
  { voce: 'Currency', valore: 'Indian rupee (INR). On 2 December 2026, 1 € was worth 100.95 INR.', fonti: ['vs', 'cambio'] },
  { voce: 'Withdrawals', valore: 'At the ATMs of the big banks (SBI, HDFC, ICICI, Axis), often with a cap of 10,000 rupees per withdrawal and a local fee. Make your first withdrawal at the airport.' },
  { voce: 'Cards', valore: 'Accepted in hotels, upmarket restaurants, fixed-price shops and for online monument tickets.', fonti: ['vs'] },
  { voce: 'Cash', valore: 'For tuk-tuks, boats, markets, temple offerings, shoe deposits, toilets and tips. Keep 100 and 200 notes: change for a 500 is often a problem.' },
  { voce: 'Tipping', valore: 'About 10% at restaurants if service is not included; to the driver at the end of the trip, if he has earned it; something for guides and boatmen.' },
]

export const treniIndia: RigaTabella[] = [
  { voce: 'Where to book', valore: 'On irctc.co.in, the railway website, with a foreigner account activated with an SMS code sent to your Italian number and paid with an international card (if the payment is declined, try again). Alternatively, online agencies such as 12Go, which accept foreign cards without registration and book on IRCTC for a mark-up.', fonti: ['seat61', 'irctc'] },
  { voce: 'When', valore: 'Normal bookings open 60 days before departure, not counting the day of travel. The most popular night trains sell out in a few hours: mark the date and book on that day.', fonti: ['seat61'] },
  { voce: 'Tatkal', valore: 'Since July 2025 the last-minute quota requires an account verified with Aadhaar, the Indian ID: for a foreigner it is almost always out of reach.', fonti: ['seat61'] },
  { voce: 'Foreign tourist quota', valore: 'On some trains there is a small block of seats for foreigners (Foreign Tourist Quota), often only two or a few more, booked with your passport. Useful when the general quota is sold out.', fonti: ['seat61'] },
  { voce: 'WL and RAC', valore: 'A WL (waiting list) ticket does not give you a berth: if it is still waiting when the charts are prepared, a few hours before, it is cancelled automatically and refunded minus a fee. With RAC you board, but you share a berth until one frees up. Check the status with the PNR.', fonti: ['seat61'] },
  { voce: 'Night train classes', valore: '1A: closed compartments with two or four berths, few places, expensive, not on all trains. 2A: two-tier berths, open compartments with curtains (on some trains they have not come back). 3A: three tiers, often without curtains, more crowded. All with air conditioning, sheets, blanket and pillow. SL: no air conditioning and no bedding.', fonti: ['seat61'] },
  { voce: 'Day train classes', valore: 'CC (chair car) and EC (executive) are air-conditioned seats, on fast trains such as Vande Bharat, Shatabdi and Gatimaan.', fonti: ['seat61'] },
  { voce: 'Timetables and delays', valore: 'The day before and on the morning of departure check the PNR and the platform on NTES or the IRCTC app. Between December and January fog delays night trains, even by many hours.', fonti: ['ntes'] },
  { voce: 'Luggage', valore: 'A chain or padlock to lock your backpack under the berth; documents, money and phone on you even while you sleep. The upper berth is more private.', fonti: ['seat61'] },
]

export const sicurezzaIndia: RigaTabella[] = [
  { voce: 'The «closed» hotel', valore: 'The most reported scam: the taxi driver says your hotel is full or the city is not safe and takes you to a fake government tourist office, which sells trips at extortionate prices. Arrive with your hotel already booked, use the prepaid taxi from the official desk and call the hotel yourself to check.', fonti: ['vs'] },
  { voce: 'Women travelling', valore: 'Viaggiare Sicuri reports an increase in sexual violence, including against foreign women: be extremely vigilant on transport, in isolated places and after dark; better not to travel alone. Covering clothes, the women\'s carriage on the metro and pre-booked transfers for night arrivals all help.', fonti: ['vs'] },
  { voce: 'Roads', valore: 'The most concrete risk. Ask the driver to be very careful, no night transfers on intercity roads, seat belt always on, in the back too. For long legs, train or plane.', fonti: ['vs'] },
  { voce: 'Terrorism', valore: 'High alert particularly in Delhi and Rajasthan, in crowded places: markets, stations, temples, chain hotels, airports. Normal caution and no political gatherings.', fonti: ['vs'] },
  { voce: 'Areas to avoid', valore: 'The border with Pakistan in Jammu and Kashmir (except Ladakh) and Punjab, the Kashmir Valley, Manipur, areas of the Naxalite insurgency. No stop in this guide is in those areas.', fonti: ['vs'] },
  { voce: 'No photos', valore: 'Airports, barracks, bridges and strategic sites. No public displays of affection.', fonti: ['vs'] },
  { voce: 'Police and help', valore: 'In case of violence call 112 or 100 and inform the Italian Embassy. The Ministry of Tourism\'s tourist helpline, free and active day and night: 1800 11 1363.', fonti: ['vs'] },
]

export const galateoIndia: RigaTabella[] = [
  { voce: 'Clothes', valore: 'Shoulders and knees covered in temples, mosques and palaces; for women a light scarf is useful everywhere, also to cover your head in gurdwaras and some mosques.' },
  { voce: 'Shoes', valore: 'Taken off before entering temples and mosques, and often on the ghats. Socks for marble floors, scorching at midday and icy at dawn. Leave a few rupees at the shoe deposit.' },
  { voce: 'Leather', valore: 'In Jain temples (Ranakpur, Jaisalmer) no leather belts, bags or wallets, and no food.' },
  { voce: 'Phones', valore: 'At the Kashi Vishwanath in Varanasi phones, bags and pens are not allowed in: you leave them in the free lockers outside. In many temples photos are forbidden inside.' },
  { voce: 'Cremations', valore: 'At Manikarnika and Harishchandra you watch in silence, from a distance, with no photos or videos.' },
  { voce: 'Sacred animals', valore: 'Respect for cows and for sacred images: Viaggiare Sicuri warns that any disrespect can provoke reactions, even violent ones.', fonti: ['vs'] },
  { voce: 'Right hand', valore: 'You eat, give and receive with the right hand.' },
  { voce: 'People', valore: 'Ask before photographing someone, especially women and bathers on the ghats. A sadhu who poses gets a small offering, agreed beforehand.' },
  { voce: 'Holy cities', valore: 'In Pushkar no meat, eggs or alcohol; near the Kashi Vishwanath in Varanasi you will not find meat.' },
]

export const praticoIndia: RigaTabella[] = [
  { voce: 'Time zone', valore: 'UTC+5:30 all year: 4 and a half hours ahead of Italian time in winter, 3 and a half during Italian summer time (in 2027 from 28 March to 31 October).', fonti: ['vs'] },
  { voce: 'SIM and eSIM', valore: 'Italian mobile phones only work well in the big cities. An Airtel or Jio SIM at Delhi airport with passport, visa and a photo (activation can take a few hours), or an eSIM activated before you leave. Weak signal among the dunes.', fonti: ['vs'] },
  { voce: 'Power', valore: '230 V, type C, D and M sockets. Thin Italian plugs almost always fit, Schuko plugs do not: bring a universal adapter.' },
  { voce: 'Dialling codes', valore: 'From Italy 0091; from India to Italy 0039.' },
  { voce: 'Languages', valore: 'Hindi and English are the official languages; in hotels, stations and with drivers English is enough.', fonti: ['vs'] },
]

export const ambasciataIndia: ContattoGuida = {
  nome: 'Embassy of Italy in New Delhi',
  cosa: 'Responsible for Delhi, Uttar Pradesh (Agra, Varanasi) and Rajasthan. Out of hours, for emergencies, the on-call mobile.',
  indirizzo: '50-E Chandragupta Marg, Chanakyapuri, New Delhi 110021',
  telefono: '+91 11 2611 4355 · emergencies +91 98101 58737 · ambasciata.newdelhi@esteri.it',
  web: 'ambnewdelhi.esteri.it',
  gps: [28.59116, 77.18233],
  stato: 'ufficiale',
  fonti: ['vs', 'osm'],
}

export const corrispondenteVaranasi: ContattoGuida = {
  nome: 'Italian consular correspondent in Varanasi',
  cosa: 'Point of contact of the Italian consular network in the city, for first assistance.',
  indirizzo: 'B1/128-11 Dumrao Bagh Colony, Assi, Varanasi 221005',
  stato: 'ufficiale',
  avviso: 'The contact numbers are personal mobiles: you will find them on the Viaggiare Sicuri India page. For real emergencies call the Embassy.',
  fonti: ['vs'],
}

export const numeriEmergenzaIndia: RigaTabella[] = [
  { voce: 'Emergencies, single number', valore: '112', fonti: ['vs'] },
  { voce: 'Police', valore: '100', fonti: ['vs'] },
  { voce: 'Ambulance', valore: '102 (in many states also 108)', fonti: ['vs'] },
  { voce: 'Fire brigade', valore: '101', fonti: ['vs'] },
  { voce: 'Tourist helpline (Ministry of Tourism, 24 hours)', valore: '1800 11 1363', fonti: ['vs'] },
  { voce: 'Embassy of Italy, emergencies', valore: '+91 98101 58737', fonti: ['vs'] },
]

export const ospedaliDelhi: ContattoGuida[] = [
  { nome: 'Max Super Speciality Hospital, Saket', cosa: 'South Delhi, private hospital listed by Viaggiare Sicuri', indirizzo: '2, Press Enclave Road, Saket, New Delhi 110017', telefono: '+91 11 2651 5050 · emergencies +91 11 4055 4055', web: 'maxhealthcare.in', gps: [28.52763, 77.21164], stato: 'ufficiale', fonti: ['vs', 'osm'] },
  { nome: 'Indraprastha Apollo Hospital', cosa: 'South-east Delhi, private hospital listed by Viaggiare Sicuri', indirizzo: 'Sarita Vihar, Mathura Road, New Delhi 110076', telefono: '+91 11 7179 1090 · emergencies and ambulance 1066', web: 'apollohospitals.com', gps: [28.54082, 77.28352], stato: 'ufficiale', fonti: ['vs', 'osm'] },
]

export const ospedaliRajasthan: ContattoGuida[] = [
  { nome: 'Fortis Escorts Hospital, Jaipur', cosa: 'Jaipur, private hospital open 24 hours', indirizzo: 'Jawahar Lal Nehru Marg, Malviya Nagar, Jaipur 302017', telefono: '+91 141 254 7000 · emergencies +91 141 254 7009', web: 'fortishealthcare.com', gps: [26.84662, 75.80353], stato: 'ufficiale', fonti: ['fortis-jaipur', 'osm'] },
  { nome: 'AIIMS Jodhpur', cosa: 'Jodhpur, public university hospital with an emergency department', indirizzo: 'Basni Industrial Area, Phase II, Jodhpur', web: 'aiimsjodhpur.edu.in', gps: [26.23994, 73.00679], stato: 'ufficiale', avviso: 'Emergency department phone number not verified: in an emergency call 112.', fonti: ['aiims-jodhpur', 'osm'] },
  { nome: 'GBH American Hospital, Udaipur', cosa: 'Udaipur, private hospital', indirizzo: '101 Kothi Bagh, Bhatt Ji Ki Bari, Meera Girls College Road, Udaipur 313001', telefono: '+91 294 353 5000', gps: [24.59155, 73.69639], stato: 'non-provato', avviso: 'Number from healthcare directories, not from the hospital\'s website: double-check it.', fonti: ['gbh', 'osm'] },
]

export const linguaIndia = {
  nome: 'Hindi, transliterated',
  pronuncia: 'Simplified transliteration. Double vowels (aa, ee, oo) are long, as in «father», «see», «food»; «ch» is read as in «church», «j» as in «jam», «sh» as in «shop»; an «h» after a consonant (bh, dh, kh, th) is a light puff of breath, and «th» and «dh» are not the English sounds. Politeness is reinforced with «ji» after a name or title (bhaiya-ji). In hotels, stations and with drivers English is enough.',
}

export const frasiBaseIndia: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Greetings and courtesy',
    frasi: [
      { it: 'Hello, good morning', loc: 'namaste', scritto: 'नमस्ते', nota: 'with palms together, works at any time of day' },
      { it: 'Thank you', loc: 'dhanyavaad · shukriya', scritto: 'धन्यवाद · शुक्रिया', nota: 'the second is more colloquial' },
      { it: 'Please', loc: 'kripya', scritto: 'कृपया' },
      { it: 'Excuse me', loc: 'maaf kijiye', scritto: 'माफ़ कीजिए' },
      { it: 'Yes · No', loc: 'haan · nahin', scritto: 'हाँ · नहीं' },
      { it: 'All right, OK', loc: 'theek hai', scritto: 'ठीक है' },
      { it: 'My name is…', loc: 'mera naam … hai', scritto: 'मेरा नाम … है' },
      { it: 'Brother · sister', loc: 'bhaiya · didi', scritto: 'भैया · दीदी', nota: 'to address a vendor or a driver politely' },
    ],
  },
  {
    gruppo: 'Getting around and shopping',
    frasi: [
      { it: 'Where is…?', loc: '… kahaan hai?', scritto: '… कहाँ है?' },
      { it: 'How much is it?', loc: 'kitne ka hai?', scritto: 'कितने का है?' },
      { it: 'It\'s too expensive', loc: 'bahut mahanga hai', scritto: 'बहुत महँगा है' },
      { it: 'No thanks, I don\'t need it', loc: 'nahin chahiye', scritto: 'नहीं चाहिए', nota: 'the most useful phrase of the trip' },
      { it: 'Ticket · station · train', loc: 'tikat · steshan · relgaadi', scritto: 'टिकट · स्टेशन · रेलगाड़ी' },
      { it: 'Stop here', loc: 'yahaan rokiye', scritto: 'यहाँ रोकिए' },
      { it: 'Slower, please', loc: 'dheere chaliye', scritto: 'धीरे चलिए', nota: 'to the driver' },
      { it: 'Left · right · straight on', loc: 'baayen · daayen · seedha', scritto: 'बाएँ · दाएँ · सीधा' },
    ],
  },
  {
    gruppo: 'In temples',
    frasi: [
      { it: 'May I take a photo?', loc: 'kya main photo le sakta hoon?', scritto: 'क्या मैं फ़ोटो ले सकता हूँ?', nota: 'a woman says «sakti hoon»' },
      { it: 'Where do I leave my shoes?', loc: 'joote kahaan rakhoon?', scritto: 'जूते कहाँ रखूँ?' },
      { it: 'Temple', loc: 'mandir', scritto: 'मंदिर' },
    ],
  },
  {
    gruppo: 'At the table',
    frasi: [
      { it: 'Bottled water', loc: 'botal ka paani', scritto: 'बोतल का पानी' },
      { it: 'No ice', loc: 'barf nahin', scritto: 'बर्फ़ नहीं' },
      { it: 'Not too spicy', loc: 'kam teekha', scritto: 'कम तीखा', nota: 'or in English «less spicy»' },
      { it: 'Vegetarian', loc: 'shaakaahaari', scritto: 'शाकाहारी' },
      { it: 'Tea · yogurt drink', loc: 'chai · lassi', scritto: 'चाय · लस्सी' },
      { it: 'The bill, please', loc: 'bill dijiye', scritto: 'बिल दीजिए' },
      { it: 'Delicious', loc: 'bahut swaadisht', scritto: 'बहुत स्वादिष्ट' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Help!', loc: 'bachaao!', scritto: 'बचाओ!' },
      { it: 'I feel ill', loc: 'main beemaar hoon', scritto: 'मैं बीमार हूँ' },
      { it: 'Doctor · hospital', loc: 'daaktar · aspataal', scritto: 'डॉक्टर · अस्पताल' },
      { it: 'Police', loc: 'pulis', scritto: 'पुलिस' },
      { it: 'Leave me alone', loc: 'mujhe pareshaan mat kijiye', scritto: 'मुझे परेशान मत कीजिए' },
    ],
  },
]

export const numeriHindi: FraseGuida[] = [
  { it: '1', loc: 'ek', scritto: 'एक' },
  { it: '2', loc: 'do', scritto: 'दो' },
  { it: '3', loc: 'teen', scritto: 'तीन' },
  { it: '4', loc: 'chaar', scritto: 'चार' },
  { it: '5', loc: 'paanch', scritto: 'पाँच' },
  { it: '10', loc: 'das', scritto: 'दस' },
  { it: '20', loc: 'bees', scritto: 'बीस' },
  { it: '50', loc: 'pachaas', scritto: 'पचास' },
  { it: '100', loc: 'sau', scritto: 'सौ' },
  { it: '500', loc: 'paanch sau', scritto: 'पाँच सौ' },
  { it: '1,000', loc: 'hazaar', scritto: 'हज़ार' },
  { it: '100,000', loc: 'ek laakh', scritto: 'एक लाख', nota: 'large prices are counted in lakh' },
]

/** Extra sources used by the shared parts (hospitals). */
export const fontiOspedaliIndia: FonteGuida[] = [
  { id: 'fortis-jaipur', titolo: 'Fortis Healthcare, Fortis Escorts Hospital Jaipur', url: 'https://www.fortishealthcare.com/node/26519' },
  { id: 'aiims-jodhpur', titolo: 'AIIMS Jodhpur, official website', url: 'https://www.aiimsjodhpur.edu.in/' },
  { id: 'gbh', titolo: 'Bajaj Finserv Health, GBH American Hospital Udaipur (contact page)', url: 'https://bajajfinservhealth.in/hospitals/udaipur/gbh-american-hospital-panchwati' },
]

/** «Before you go» sections shared by the two guides. */
export const sezioniPaeseIndia: SezioneTesto[] = [
  { titolo: 'Documents, visa and entry', righe: ingressoIndia },
  { titolo: 'Health and vaccines', righe: saluteIndia },
  { titolo: 'Money, cards and exchange', righe: soldiIndia },
  { titolo: 'Trains: IRCTC, classes and waiting lists', righe: treniIndia },
  { titolo: 'Safety and scams', righe: sicurezzaIndia },
  { titolo: 'Temple etiquette', righe: galateoIndia },
  { titolo: 'Phone, power, time', righe: praticoIndia },
]

/* ------------------------------------------------------------------ */
/* India guide: Varanasi, Ranthambore and Rajasthan                    */
/* ------------------------------------------------------------------ */

export const guidaIndiaRajasthanVaranasi: Guida = {
  slug: 'india-rajasthan-varanasi',
  tripSlug: 'india-rajasthan-varanasi',
  paese: 'India',
  titolo: 'India: Varanasi, Ranthambore and Rajasthan',
  sottotitolo: 'Nineteen days from Delhi to Udaipur: two nights in a sleeper berth, the Ganges, the Taj Mahal twice, tigers, forts and the desert. Trains, entry fees, the driver and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'This is how we travelled around India, in late February 2026: we landed in Delhi, took a night train to Varanasi, another train to Agra and from there a driver all the way down through Rajasthan. We booked the sleeper berths on 12Go, second class the first night and third the second, because first class was already sold out. They are not as bad as we thought. Toilets aside.',
    'The driver, on the other hand, was a loose cannon and I do not recommend him: that is why the guide has a page on how to choose one sensibly. There are also the legs with kilometres and times, the 2026 entry fees for foreigners, the IRCTC rules for booking trains, the Taj Mahal\'s Friday closure, hospitals, the embassy and a Hindi phrasebook.',
    'I rechecked the rules and prices in December 2026. Rajasthan doubled or tripled the tickets for its monuments from 1 January 2026, and Ranthambore raises its fees by 10% every 1 April: before paying, always check the source.',
  ],
  cosaInPiu: [
    'A page for every stop with kilometres, times, GPS coordinates and QR codes to the site',
    'The two night trains: timetables, classes, IRCTC, 12Go, waiting lists and Tatkal',
    'The Taj Mahal\'s Friday (and the Sarnath museum\'s) and how to fit trains and driver around it',
    '2026 entry fees for foreigners and the Rajasthan pass: why it is not worth it',
    'Safaris at Ranthambore: gypsy or canter, 2026 fees, zones assigned at random',
    'How to choose a driver and what to put in the contract',
    'Embassy, hospitals, emergency numbers, Hindi phrasebook in Devanagari',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6403, 77.2204], giorno: 'Days 1-2 · Day 19', etichetta: 'sopra' },
    { nome: 'Varanasi', gps: [25.3066, 83.0103], giorno: 'Days 3-5', etichetta: 'destra' },
    { nome: 'Agra', gps: [27.175, 78.0421], giorno: 'Days 6-7', etichetta: 'destra' },
    { nome: 'Fatehpur Sikri', gps: [27.0943, 77.6628], giorno: 'Day 7', etichetta: 'sotto' },
    { nome: 'Ranthambore', gps: [26.018, 76.3565], giorno: 'Days 7-9', etichetta: 'destra' },
    { nome: 'Jaipur', gps: [26.9239, 75.8267], giorno: 'Days 9-11', etichetta: 'sopra' },
    { nome: 'Pushkar', gps: [26.4872, 74.5542], giorno: 'Days 11-12', etichetta: 'destra' },
    { nome: 'Jodhpur', gps: [26.2972, 73.023], giorno: 'Days 12-13 · Day 16', etichetta: 'sopra' },
    { nome: 'Jaisalmer', gps: [26.9127, 70.9126], giorno: 'Day 15', etichetta: 'sopra' },
    { nome: 'Khuri dunes', gps: [26.6132, 70.711], giorno: 'Day 14', etichetta: 'sotto' },
    { nome: 'Ranakpur', gps: [25.1162, 73.4729], giorno: 'Day 17', etichetta: 'sinistra' },
    { nome: 'Udaipur', gps: [24.5797, 73.684], giorno: 'Days 17-19', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Arrival in Delhi, Old Delhi and the night train to Varanasi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'We arrived in Delhi and from here, in the evening, we took the night train to Varanasi, in a second-class sleeper berth (2A). In the itinerary the first day is for resting a few hours and getting a taste of Old Delhi by metro: the Jama Masjid outside prayer times, the lanes of Chandni Chowk by cycle rickshaw, the Khari Baoli spice market and the fried parathas of Paranthe Wali Gali, getting back before dark. On the second day, early in the morning, Humayun\'s Tomb and the Qutub Minar; if you have time, stop at Gurudwara Bangla Sahib. In the evening, with an hour to spare, to New Delhi station.',
      tratte: [
        { da: 'Indira Gandhi Airport T3', a: 'New Delhi (centre)', km: 19, minuti: 25, mezzo: 'Airport Express metro (orange line)' },
        { da: 'Humayun\'s Tomb', a: 'Qutub Minar', km: 12, minuti: 40, mezzo: 'Uber, Ola or taxi' },
        { da: 'New Delhi', a: 'Banaras (Varanasi)', km: 680, minuti: 605, mezzo: 'night train, Shiv Ganga Express (20:05 → 6:10)', nelMioViaggio: 'second-class sleeper berth (2A), booked on 12Go' },
      ],
      luoghi: [
        { nome: 'Indira Gandhi Airport (DEL), Terminal 3', gps: [28.55795, 77.08349], nota: 'Go to the police prepaid taxi desk, inside arrivals, or use Uber and Ola from the marked pick-up area. Anyone at the exit who says your hotel is closed or full is after a commission.', fonti: ['vs', 'osm'] },
        { nome: 'Jama Masjid', indirizzo: 'Old Delhi, near the Chandni Chowk and Jama Masjid metro stations', gps: [28.6507, 77.2334], biglietto: 'Free entry; you pay for phones and cameras and to climb the minaret', orari: 'During the day until sunset, closed to tourists during prayers', nota: 'Covered up and without shoes. From the courtyard you can see the Red Fort.', fonti: ['osm'] },
        { nome: 'Chandni Chowk, Khari Baoli and Paranthe Wali Gali', gps: [28.65608, 77.23048], orari: 'Shops roughly from 10 until the evening; many close on Sunday', nota: 'Cycle rickshaw 300-500 rupees a ride, price to be agreed beforehand.', fonti: ['osm'] },
        { nome: 'Humayun\'s Tomb', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', gps: [28.5933, 77.2507], orari: 'Every day from sunrise to sunset', biglietto: 'About 600 rupees for foreigners, a little less online on the ASI portal', fonti: ['asi-delhi'] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', gps: [28.5245, 77.1855], biglietto: 'About 600 rupees for foreigners, a little less online', nota: 'The 12th-century sandstone minaret and the iron pillar.', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', indirizzo: 'Baba Kharak Singh Marg, Connaught Place', gps: [28.62805, 77.20932], orari: 'Open day and night', biglietto: 'Free', nota: 'Head covered, shoes at the deposit; at the langar, the community kitchen, you eat for free.', fonti: ['osm'] },
        { nome: 'New Delhi station (NDLS)', gps: [28.64028, 77.22041], nota: 'Huge and crowded: arrive an hour early and look for the platform on the board. If someone before the stairs says the train is cancelled or that the ticket office for foreigners is closed, it is not true: the e-ticket is enough.', fonti: ['seat61', 'osm'] },
      ],
      mangiare: [
        { nome: 'Street food', cosa: 'During the day we always ate on the street, for the whole trip, being careful about hygiene: our stomachs were always fine. Parathas, chaat, kebabs around the Jama Masjid.', stato: 'usato', fonti: [] },
        { nome: 'Langar at Gurudwara Bangla Sahib', cosa: 'Free vegetarian meal, open to everyone', gps: [28.62805, 77.20932], stato: 'ufficiale', fonti: ['osm'] },
      ],
      dormire: 'One night near a metro station, so you can get to New Delhi easily the following evening: Karol Bagh or Connaught Place in the mid-range, South Delhi for peace and quiet. The second night on the train.',
      nota: 'Your big luggage stays at the hotel until the evening or in the station left-luggage office. Dinner before boarding or a meal ordered through IRCTC e-catering. The day before, check the PNR and the timetable on NTES. As an alternative to the Shiv Ganga there is the Swatantrata Senani Express (about 21:15 → 8:05, arriving at Varanasi Junction).',
      costiNoti: ['Humayun and Qutub Minar about 600 rupees each', 'Air-conditioned sleeper berth roughly 1,000-3,000 rupees depending on class and date, a bit more on 12Go'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Varanasi: the ghats, the aarti, the boat at dawn, Manikarnika and Kashi Vishwanath',
      paginaSito: '/destinazioni/india/varanasi',
      racconto:
        'Varanasi was the first real stop of the trip, and we stayed three days on the Ganges. You get off the train in the morning light; the car stops at the edge of the old city and the last few metres are on foot through the lanes. The first afternoon is for the walk along the ghats and the evening for the Ganga Aarti at Dashashwamedh, from the steps an hour early or from a boat. The next day you set off before sunrise in a rowing boat from Assi Ghat, look at Manikarnika from a distance and without photos, and get lost in the lanes as far as the Kashi Vishwanath. My memory: dawn on the Ganges by boat was one of the most powerful moments of the trip. We explored Varanasi with Shiva, a local guide: I have rarely met someone so kind and helpful, it is like walking through the streets of your home town with a friend.',
      tratte: [
        { da: 'Banaras station', a: 'Dashashwamedh Ghat', km: 5, minuti: 35, mezzo: 'e-rickshaw or taxi, last stretch on foot' },
      ],
      luoghi: [
        { nome: 'Dashashwamedh Ghat, Ganga Aarti', gps: [25.30657, 83.01027], orari: 'Every evening at sunset: around 18:00 in winter, around 19:00 in summer', biglietto: 'Free from the steps', nota: 'Arrive at least an hour early. Pickpockets work the crowd: bag in front.', fonti: ['osm'] },
        { nome: 'Assi Ghat and the boat at dawn', gps: [25.28904, 83.00697], biglietto: 'Private rowing boat, one hour at dawn, roughly 800-1,500 rupees for the boat', nota: 'Agree price and duration before getting in, for the boat and not per person. At dawn at Assi there is also Subah-e-Banaras, with chanting, yoga and a small aarti.', fonti: ['osm'] },
        { nome: 'Manikarnika Ghat', gps: [25.3109, 83.0141], nota: 'The pyres burn day and night. No photos or videos. The «guide» who takes you up to a terrace and then asks for money for wood for the poor is the best-known scam in the city.', fonti: [] },
        { nome: 'Kashi Vishwanath', gps: [25.3109, 83.0107], biglietto: 'Free entry; paid fast-track entry (Sugam Darshan) on the official website', web: 'shrikashivishwanath.org', nota: 'Phones, bags and pens go in the free lockers outside. Long queues, especially on Mondays. Covering clothes.', fonti: ['kashi'] },
        { nome: 'Old city', gps: [25.309, 83.01], nota: 'Lanes a metre and a half wide, little shrines, silk workshops and lassi stalls. «Handmade» silks are not always handmade: buy in recommended workshops. After dark, women are better off not walking them alone.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Old-city shops', cosa: 'Thick lassi in a clay pot, kachori sabzi and jalebi in the morning, tamatar chaat in Godowlia, malaiyo in winter, sweet Banarasi paan after dinner. Many places on the ghats are vegetarian.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'We stayed at Wander Station Varanasi, a hotel on the river at Rana Mahal Ghat, a few minutes from Dashashwamedh: fine, nothing special. In general, on the ghats or in the lanes just behind them, between Assi and Dashashwamedh: guesthouses from about 1,500 rupees, heritage hotels in riverside havelis in the mid and upper range. Ask for early check-in and for someone to meet you where the car stops. The new city (Cantonment) is far from the river.',
      nota: 'In Varanasi my girlfriend was bitten by a monkey on the hotel rooftop overlooking the Ganges: Shiva took us to hospital for the check-up and the vaccinations. If it happens, go straight away for rabies prophylaxis, and do not leave food in view on rooftops. No bathing in the Ganges and no river water, not even «blessed» water.',
      costiNoti: ['Boat at dawn 800-1,500 rupees for the boat', 'Ganga Aarti free'],
    },
    {
      numero: 5,
      titolo: 'Sarnath and the night train to Agra',
      paginaSito: '/destinazioni/india/varanasi',
      racconto:
        'Sarnath, half an hour from Varanasi, is where the Buddha gave his first sermon: the Dhamek stupa, the monastery ruins, the Sri Lankan, Tibetan, Thai and Japanese temples and the museum with Ashoka\'s lion capital. A quiet morning after the ghats. In the late afternoon we left again by train, this time in third class (3A), to Agra: there is not a huge difference between second and third. You lock your luggage to the berth with a padlock.',
      tratte: [
        { da: 'Dashashwamedh', a: 'Sarnath', km: 10, minuti: 40, mezzo: 'tuk-tuk or car' },
        { da: 'Sarnath', a: 'Varanasi City station', km: 8, minuti: 30, mezzo: 'tuk-tuk or car' },
        { da: 'Varanasi City', a: 'Agra Fort', km: 539, minuti: 840, mezzo: 'night train, Marudhar Express (about 16:35 → 6:35)', nelMioViaggio: 'third-class sleeper berth (3A), booked on 12Go' },
      ],
      luoghi: [
        { nome: 'Sarnath, archaeological site', gps: [25.3808, 83.0245], orari: 'Sunrise to sunset', biglietto: 'About 300 rupees for foreigners, museum extra', nota: 'UNESCO site since July 2026.', fonti: [] },
        { nome: 'Sarnath Archaeological Museum', indirizzo: 'Dharmapala Road, Sarnath', gps: [25.37948, 83.02354], orari: '10-17, closed on Friday', nota: 'Without the museum you miss the best piece: if the day falls on a Friday, swap it with the previous one.', fonti: ['osm'] },
        { nome: 'Varanasi City station', gps: [25.33434, 83.01428], nota: 'The Marudhar leaves from Varanasi City, not from the Junction. The three Marudhars (14853, 14863, 14865) run on different days: check on NTES with the date.', fonti: ['seat61', 'ntes', 'osm'] },
      ],
      mangiare: [],
      dormire: 'On the train, in a sleeper berth.',
      costiNoti: ['Sarnath about 300 rupees, museum extra'],
    },
    {
      numero: 6,
      titolo: 'Agra: the Fort, the «Baby Taj» and the Taj Mahal at sunset',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'You arrive in Agra in the morning: shower and breakfast at the hotel, then Agra Fort and Itimad-ud-Daulah, the inlaid mausoleum that is almost always quiet. We saw the Taj Mahal twice: at sunset on the first day and at dawn the next. The complex closes half an hour before sunset, so go in with a couple of hours to spare. There are queues at security: bring the bare minimum and, if you can, no small backpacks. The evening is the right time to meet the driver and go over the programme, the stops and what is included in the price together.',
      tratte: [
        { da: 'Agra Fort station', a: 'Taj Ganj', km: 4, minuti: 15, mezzo: 'tuk-tuk or taxi' },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Taj East Gate Road, Taj Ganj, Agra', gps: [27.17501, 78.0421], orari: 'From half an hour before sunrise to half an hour before sunset; closed on Friday', biglietto: '1,100 rupees for foreigners plus 200 for the inside of the mausoleum; 50 rupees less online. Free under 15. One ticket for each entry.', web: 'tajmahal.gov.in', nota: 'Food, drones and tripods without ASI permission are banned. Night visits only take place on the five nights around the full moon.', fonti: ['taj', 'osm'] },
        { nome: 'Agra Fort', gps: [27.1795, 78.0211], orari: 'Sunrise to sunset', biglietto: '650 rupees for foreigners (600 on Friday or after visiting the Taj on the same day)', fonti: ['taj'] },
        { nome: 'Itimad-ud-Daulah', gps: [27.19278, 78.03144], orari: 'Sunrise to sunset', biglietto: '310 rupees for foreigners (300 on Friday or after the Taj)', fonti: ['taj', 'osm'] },
        { nome: 'Mehtab Bagh', gps: [27.17905, 78.04208], orari: 'Sunrise to sunset', biglietto: '300 rupees for foreigners', nota: 'The Mughal garden on the opposite bank of the Yamuna, outside the complex: you see the Taj straight across until actual sunset. The solution if your Agra day falls on a Friday.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Agra cuisine', cosa: 'Mughlai (biryani, korma, kebabs) and petha, the candied pumpkin sweet. Places full of Indian families are better than the touristy ones near the Taj.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Taj Ganj or Fatehabad Road, within walking distance of the Taj east gate.',
      nota: 'On Friday the Taj is closed for the midday prayer in the complex\'s mosque. If Day 6 falls on a Friday, watch the sunset from Mehtab Bagh and only go in at dawn on Day 7; if it is Day 7, you still have the sunset visit on Day 6. Check the calendar before fixing trains and driver.',
      costiNoti: ['Taj Mahal 1,100 + 200 rupees per entry', 'Agra Fort 650 rupees'],
    },
    {
      numero: 7,
      titolo: 'The Taj Mahal at dawn and the road to Ranthambore',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'You get to the Taj Mahal gates half an hour before dawn, with the ticket on your phone. The first hour is the right one: the marble turns from grey to pink to white and you climb onto the platform without crowds. After breakfast you set off with the driver to the south-west, stopping at Fatehpur Sikri, Akbar\'s abandoned capital: red sandstone palaces and the great mosque with the Buland Darwaza. A couple of hours is enough. In the late afternoon you reach Sawai Madhopur, at the gates of Ranthambore, in time to confirm the safari pick-up time.',
      tratte: [
        { da: 'Taj Mahal', a: 'Fatehpur Sikri', km: 41, minuti: 60 },
        { da: 'Fatehpur Sikri', a: 'Sawai Madhopur', km: 246, minuti: 270, nelMioViaggio: 'with the driver; from Agra 5-6 hours including the stop' },
      ],
      luoghi: [
        { nome: 'Fatehpur Sikri and Buland Darwaza', gps: [27.09431, 77.66279], orari: 'Sunrise to sunset', biglietto: '610 rupees for foreigners (600 on Friday or after the Taj)', nota: 'Pushy vendors and «guides» around the mosque: a firm no is enough. If you want a guide, get one at the official entrance.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Along the road', cosa: 'Drivers often stop at «tourist» restaurants, where they eat for free. You can ask for an ordinary dhaba.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lodges and hotels along the park road in Sawai Madhopur, many with safari pick-up included.',
      costiNoti: ['Second Taj ticket 1,100 + 200 rupees', 'Fatehpur Sikri 610 rupees'],
    },
    {
      numero: 8,
      fino: 9,
      titolo: 'Ranthambore: safaris among the tigers and the road to Jaipur',
      paginaSito: '/destinazioni/india/ranthambore',
      racconto:
        'You can only enter Ranthambore on the official safaris, in two shifts a day, in a gypsy (6-seat jeep) or a canter (open truck with about twenty seats). We were late booking and ended up in a canter, but we were lucky all the same: on a single morning safari we saw three tigers, and two sloth bears running too. It is worth doing at least two safaris, because the zones are assigned at random on the day. On the second day, after the last safari or the climb to the fort with the Ganesh temple, you leave for Jaipur by late morning.',
      tratte: [
        { da: 'Sawai Madhopur', a: 'Jaipur', km: 159, minuti: 225, nelMioViaggio: 'with the driver, 3 and a half to 4 hours' },
      ],
      luoghi: [
        { nome: 'Ranthambore National Park, safaris', biglietto: 'Foreigners, from 1 April 2026: 3,025 rupees per person in a gypsy, 2,400 in a canter (Indians 1,612 and 987). Fees go up by 10% every 1 April.', web: 'fmdss.forest.rajasthan.gov.in', orari: 'Two shifts, at dawn and in the afternoon, with times that change from month to month. Zones 1-5 closed from 1 July to 30 September.', nota: 'You book with your ID document, which you must bring on the safari. Neutral colours and a jacket for the morning cold.', fonti: ['ranth-tariffe', 'ranth-portale'] },
        { nome: 'Ranthambore Fort and the Trinetra Ganesh temple', gps: [26.0203, 76.455], biglietto: 'Temple free', nota: 'UNESCO World Heritage, among the hill forts of Rajasthan. The climb is all steps, do it early. Monkeys snatch food out of your hands.', fonti: [] },
        { nome: 'Sawai Madhopur station', gps: [26.018, 76.35647], nota: 'The station walls are painted with the park\'s animals.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'First night in Sawai Madhopur. Second night in Jaipur: in Jaipur we stayed at the Jaipur Heritage Palace, amazing: it is cheap, the service is super attentive and breakfast, in the sister property, is over the top. In general, havelis and heritage hotels in the old city or in Bani Park.',
      costiNoti: ['Safari: gypsy 3,025 rupees, canter 2,400 rupees per person (foreigners, 2026-27)'],
    },
    {
      numero: 10,
      titolo: 'Jaipur, the pink city, and Amber Fort',
      paginaSito: '/destinazioni/india/jaipur',
      racconto:
        'You get to Amber Fort at opening time, walking up the ramp, for the Hall of Mirrors and the terraces over the lake. Then Jal Mahal from the shore and the Panna Meena stepwell. In the afternoon the old city: Hawa Mahal, City Palace and Jantar Mantar; sunset from Nahargarh Fort. For dinner we ate like maharajas: at Jamavar in The Leela Palace, expensive and with a deposit when booking but worth every rupee, and at 1135 AD inside Amber Fort, very good and in a super atmospheric setting. There, at the end, they invited us to see the maharajas\' private room, on the top floor.',
      tratte: [
        { da: 'Jaipur, old city', a: 'Amber Fort', km: 9, minuti: 30, mezzo: 'car or tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Amber Fort', gps: [26.9855, 75.8513], orari: 'Every day from 8 to about 17:30', biglietto: '1,000 rupees for foreigners from 1 January 2026', pass: 'incluso', nota: 'Animal welfare organisations advise against the elephant ride up: better on foot.', fonti: ['raj-2026'] },
        { nome: 'Hawa Mahal', gps: [26.9239, 75.8267], biglietto: '600 rupees for foreigners', pass: 'incluso', nota: 'The best photo of the façade is from the rooftop cafés opposite.', fonti: ['raj-2026'] },
        { nome: 'Jantar Mantar', gps: [26.9248, 75.8246], biglietto: '600 rupees for foreigners', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'City Palace, Jaipur', gps: [26.9258, 75.8237], orari: '9:30-18:30', biglietto: 'About 700 rupees for foreigners (museum); private, outside the state tickets', web: 'citypalace.org', pass: 'non incluso', fonti: ['cp-jaipur'] },
        { nome: 'Nahargarh Fort', gps: [26.9373, 75.8155], biglietto: '600 rupees for foreigners', pass: 'incluso', nota: 'For the sunset over the city.', fonti: ['raj-2026'] },
      ],
      mangiare: [
        { nome: 'Jamavar, The Leela Palace Jaipur', cosa: 'The hotel\'s Indian restaurant; expensive, booking with a deposit', web: 'theleela.com/the-leela-palace-jaipur/restaurants/jamavar', stato: 'usato', fonti: ['jamavar'] },
        { nome: '1135 AD, Amber Fort', cosa: 'Restaurant inside the fort (Jaleb Chowk); dinner with a view and, in our case, a visit to the maharajas\' private room', gps: [26.9855, 75.8513], stato: 'usato', avviso: 'No official website found: book through your hotel.', fonti: [] },
      ],
      dormire: 'Jaipur Heritage Palace, as the night before.',
      nota: 'Nobody sells gems that you can resell at a profit in Italy: it is a scam that has been known for decades.',
      costiNoti: ['Amber 1,000, Hawa Mahal, Jantar Mantar and Nahargarh 600 each, City Palace about 700 rupees'],
    },
    {
      numero: 11,
      titolo: 'Jaipur: the bazaars and the road to Pushkar',
      paginaSito: '/destinazioni/india/pushkar',
      racconto:
        'The morning is for the bazaars under the pink arcades, while the city is still cool: Johari Bazaar for jewellery and fabrics, Bapu Bazaar for embroidered shoes, a block-printing workshop. Always bargain. After lunch you leave for Pushkar, in time for sunset on the ghats of the sacred lake. It is a vegetarian town, gathered around the lake: the car stays at the edge, and you go up the ghats barefoot.',
      tratte: [
        { da: 'Jaipur', a: 'Pushkar', km: 148, minuti: 180, nelMioViaggio: 'with the driver, about 3 hours' },
      ],
      luoghi: [
        { nome: 'Johari Bazaar and Bapu Bazaar', gps: [26.9196, 75.8267], orari: 'Roughly from 10-11 to 20; some shops close on Sunday', nota: 'Whoever takes you to «a cooperative» or a factory usually gets a commission.', fonti: [] },
        { nome: 'Sacred lake and ghats of Pushkar', gps: [26.48722, 74.55417], biglietto: 'Free', nota: 'The flower «as a gift» for the puja is followed by a request for a donation: refuse politely. Ask before photographing bathers.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Pushkar', cosa: 'Vegetarian thali and malpua, the local fried sweets. No meat, eggs or alcohol in town.', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'A guesthouse with a terrace over the lake. During the camel fair, around the Kartik full moon, prices multiply and you need to book months ahead.',
    },
    {
      numero: 12,
      titolo: 'Pushkar at dawn and the road to Jodhpur',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'You walk up to the Savitri temple, on the hill (about three quarters of an hour of steps, with your phone torch), or take the cable car, for dawn over the lake and the desert. Then the Brahma temple, one of the very few dedicated to the creator god, and a last stroll in the bazaar. In the early afternoon you leave for Jodhpur and arrive for sunset: the car stops at the edge of the old city and you finish on foot or by tuk-tuk. On the first evening the haveli terrace is enough, when the wall of Mehrangarh lights up orange.',
      tratte: [
        { da: 'Pushkar', a: 'Jodhpur', km: 215, minuti: 270, nelMioViaggio: 'with the driver, 4-5 hours' },
      ],
      luoghi: [
        { nome: 'Savitri temple', gps: [26.48596, 74.54606], biglietto: 'Paid cable car', nota: 'Come down before the sun heats up.', fonti: [] },
        { nome: 'Brahma temple', gps: [26.48732, 74.54893], orari: 'From early morning to evening, with a break in the middle of the day', biglietto: 'Free entry', nota: 'Shoes, bags and phones are left at the entrance.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'A haveli below the fort, in the Ghanta Ghar or Navchokiya area.',
    },
    {
      numero: 13,
      titolo: 'Jodhpur: Mehrangarh and the blue city',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Visit Mehrangarh Fort at opening time, with the audio guide included in the ticket for foreigners: palaces in latticed sandstone, the museum of weapons, palanquins and miniatures, seven gates with the handprints of the queens. You need at least three hours. Walk down to the Jaswant Thada cenotaph. The afternoon is for the blue lanes of Navchokiya and Brahmpuri, as far as the Toorji ka Jhalra stepwell; in the evening the Ghanta Ghar with the Sardar market and a makhaniya lassi.',
      tratte: [],
      senzaStrada: 'A day on foot between the fort and the old city; tuk-tuk to get up to the fort.',
      luoghi: [
        { nome: 'Mehrangarh Fort', gps: [26.29806, 73.01889], orari: 'Museum every day 9-17', biglietto: '800 rupees for foreigners, audio guide included', web: 'mehrangarh.org', pass: 'non incluso', nota: 'Run by a private trust. The zipline over the walls is paid separately.', fonti: ['mehrangarh', 'mehrangarh-museo'] },
        { nome: 'Jaswant Thada', gps: [26.30389, 73.02528], orari: '9-17', biglietto: 'Separate ticket', web: 'mehrangarh.org', fonti: ['mehrangarh'] },
        { nome: 'Toorji ka Jhalra and Ghanta Ghar', gps: [26.29715, 73.02301], biglietto: 'Free', nota: 'The blue lanes are people\'s homes: take photos discreetly. Steps everywhere, no wheeled suitcases.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jodhpur', cosa: 'Mirchi bada, pyaaz kachori and makhaniya lassi, the city\'s thick, spiced lassi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'A haveli below the fort, Ghanta Ghar or Navchokiya.',
    },
    {
      numero: 14,
      titolo: 'Towards Jaisalmer and the night in the Thar desert',
      paginaSito: '/destinazioni/india/jaisalmer',
      racconto:
        'We got there from Jodhpur with the driver: one night in a tented camp among the Thar dunes and the next day the golden city. This transfer is the longest of the trip. You leave the big luggage at a hotel in Jaisalmer and in the afternoon head to the dunes: we slept at Khuri, smaller and quieter than Sam. Camel at sunset, dinner around the fire with Manganiyar music and a sky with very little artificial light.',
      tratte: [
        { da: 'Jodhpur', a: 'Jaisalmer', km: 280, minuti: 300, nelMioViaggio: 'with the driver, about 5 hours' },
        { da: 'Jaisalmer', a: 'Khuri dunes', km: 49, minuti: 60, mezzo: 'camp jeep or driver' },
      ],
      luoghi: [
        { nome: 'Khuri dunes', gps: [26.6132, 70.711], biglietto: 'Camp with dinner, breakfast and camel roughly 3,000-8,000 rupees per person', nota: 'Where we slept: smaller and quieter than Sam (about 46 km from Jaisalmer), which has the most spectacular dunes but also dozens of camps and jeeps.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Tented camps', cosa: 'Buffet dinner with Thar cooking: dried pulses, ker sangri, bajra roti', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'A tented camp at Khuri, like us, or at Sam: choose it yourself, with recent reviews and a stated animal welfare policy, rather than leaving the choice to the driver.',
      nota: 'At night in the desert, between December and January, it drops below 5 °C: you need warm clothes. Sand gets everywhere: a bag for electronics.',
      costiNoti: ['Tented camp 3,000-8,000 rupees per person'],
    },
    {
      numero: 15,
      titolo: 'Jaisalmer, the golden city',
      paginaSito: '/destinazioni/india/jaisalmer',
      racconto:
        'You come back early from the dunes and go straight up to Jaisalmer Fort, in yellow sandstone and still inhabited, because the Jain temples only admit non-Jains in the morning. Then the royal palace and the ramparts. In the early afternoon, after a break, the Patwon and Nathmal havelis, merchants\' mansions carved like lace. At sunset the ramparts or Gadisar Lake, in the evening a terrace with the fort lit up.',
      tratte: [
        { da: 'Khuri dunes', a: 'Jaisalmer', km: 49, minuti: 60, mezzo: 'camp jeep or driver' },
      ],
      luoghi: [
        { nome: 'Jaisalmer Fort', gps: [26.9127, 70.9126], biglietto: 'Walls and lanes free; royal palace and Jain temples paid', orari: 'Jain temples open to non-Jains only in the morning', nota: 'No leather in the Jain temples. Sleeping inside the fort adds to its water consumption and decay: better below the walls.', fonti: [] },
        { nome: 'Patwon ki Haveli', gps: [26.91578, 70.9126], biglietto: '100-200 rupees for foreigners depending on the house visited', fonti: [] },
        { nome: 'Gadisar Lake', gps: [26.90784, 70.92195], biglietto: 'Free access, paid boats', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Hotels in the havelis below the fort.',
    },
    {
      numero: 16,
      titolo: 'From Jaisalmer to Jodhpur',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'We did Jodhpur in two passes: on the way out for the fort and the blue city, then another night on the way back from Jaisalmer. You leave after breakfast to arrive around lunchtime; the road crosses the desert with few villages, so water and something to eat in the car. The afternoon is a buffer day: the Sardar spice market, Ranisar Lake at the foot of the fort, doing laundry before the last part of the trip, and whatever you skipped on Day 13.',
      tratte: [
        { da: 'Jaisalmer', a: 'Jodhpur', km: 280, minuti: 300, nelMioViaggio: 'with the driver, about 5 hours' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Below the fort, Ghanta Ghar or Navchokiya area: your luggage only has to go a few metres.',
      nota: 'If you have fewer days you can fly from Jaisalmer to Delhi in the months when the airport is open (roughly from late October to late March): check times and days on the airline\'s website.',
    },
    {
      numero: 17,
      titolo: 'Ranakpur and arrival in Udaipur',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'Udaipur was the last stop of the trip; we got there by way of the Ranakpur temple. The 15th-century Jain temple has 1,444 carved marble columns, all different, and non-Jains are only admitted from midday to the afternoon: leave Jodhpur in the morning to arrive at opening time. An hour inside is enough, barefoot and covered up. Then carry on through the Aravalli hills to Udaipur, before dark, for dinner on a terrace over Lake Pichola.',
      tratte: [
        { da: 'Jodhpur', a: 'Ranakpur', km: 168, minuti: 180, nelMioViaggio: 'with the driver, about 3 hours' },
        { da: 'Ranakpur', a: 'Udaipur', km: 90, minuti: 120, nelMioViaggio: 'with the driver, about 2 hours' },
      ],
      luoghi: [
        { nome: 'Ranakpur Jain temple', gps: [25.1162, 73.4729], orari: 'For non-Jains roughly from 12 to 17', nota: 'No leather items and no food inside, shoulders and legs covered.', fonti: [] },
        { nome: 'Kumbhalgarh Fort (detour)', gps: [25.15268, 73.58629], nota: 'The second-longest wall in the world. 33 km from Ranakpur; it makes the day about two hours longer.', fonti: ['osm', 'osrm'] },
      ],
      mangiare: [],
      dormire: 'Udaipur, two nights: Lal Ghat and Gangaur Ghat for budget and mid-range, Ambrai and Hanuman Ghat for the view, palace hotels on the lake for luxury.',
      nota: 'The Aravalli roads are narrow and full of bends: better to arrive before dark.',
    },
    {
      numero: 18,
      titolo: 'Udaipur, the city of lakes',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'Visit the City Palace at opening time, when the rooms are quiet: a couple of hours among the peacock courtyards and the balconies over the lake. Then the Jagdish temple and the Gangaur and Ambrai ghats in the morning. In the afternoon a boat on Lake Pichola with a stop at Jag Mandir, and sunset from Sajjangarh or a terrace; in the evening, if you like, the dances at Bagore ki Haveli. This is as far as the driver we had from Agra took us, and he was a loose cannon: it is the day you settle the bill and the tip.',
      tratte: [],
      senzaStrada: 'On foot between the City Palace and the ghats; tuk-tuk or car for Sajjangarh.',
      luoghi: [
        { nome: 'City Palace, Udaipur', gps: [24.5764, 73.6835], orari: 'Every day 9-21', biglietto: 'From 400 rupees (museum only) to about 600-700 for foreigners, depending on the source', web: 'citypalacemuseum.org', pass: 'non incluso', fonti: ['cp-udaipur'] },
        { nome: 'Boat on Lake Pichola', gps: [24.576, 73.682], biglietto: 'More expensive at sunset than during the day', nota: 'From the City Palace jetty or from Lal Ghat, with a stop at Jag Mandir.', fonti: [] },
        { nome: 'Bagore ki Haveli', indirizzo: 'Gangaur Ghat, Udaipur', gps: [24.5806, 73.6816], orari: 'Dance show every evening at 19:00, one hour', biglietto: 'Paid', fonti: [] },
        { nome: 'Sajjangarh, the Monsoon Palace', gps: [24.5951, 73.642], nota: 'On a hill outside town: go up by car or tuk-tuk an hour before sunset.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Udaipur', cosa: 'Terraces over the lake for the view, thali houses in the old city for the food', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Udaipur, second night.',
      nota: 'Before paying the driver, recheck in writing the kilometres, tolls and advances already paid.',
    },
    {
      numero: 19,
      titolo: 'From Udaipur to Delhi and departure',
      paginaSito: '/viaggi/india-rajasthan-varanasi',
      racconto:
        'A last quiet morning on the lake, then back to Delhi for the international connection. We went back by train: the direct ones, such as the Chetak Express and the Mewar Express, take about 12 hours and run overnight, so the long-haul flight has to be after arrival, with margin. If you have less time, take the domestic flight, about an hour and a half. In Delhi the domestic flight may arrive at a different terminal from the long-haul one: check it on your ticket and allow time to transfer and go through security again. If you leave in the early hours of the next day, take a room in Aerocity, near the airport.',
      tratte: [
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 730, mezzo: 'train, as on our trip (straight-line distance; Chetak and Mewar Express about 12 hours)' },
        { da: 'Udaipur', a: 'Udaipur Airport (UDR)', km: 25, minuti: 35, mezzo: 'car, if you choose the flight' },
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 90, mezzo: 'domestic flight, the fastest alternative' },
      ],
      luoghi: [
        { nome: 'Maharana Pratap Airport (UDR)', gps: [24.61741, 73.89417], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Train home, then flight; or a transit room in Aerocity.',
      nota: 'Book the train ahead, like the night trains on the way out. With the domestic flight leave at least 4-5 hours between arrival and the long-haul flight: in winter fog delays are frequent. Spend your leftover rupees: you cannot take them out of the country.',
      costiNoti: ['As an alternative to the train, Udaipur-Delhi flight roughly 4,000-8,000 rupees if booked early'],
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Varanasi', 'Agra', 'Fatehpur', 'Ranthambore', 'Jaipur', 'Pushkar', 'Jodhpur', 'Jaisalmer', 'Khuri', 'Jaisalmer', 'Jodhpur', 'Ranakpur', 'Udaipur'],
    ritorno: ['Udaipur', 'Delhi'],
    legenda: 'Solid line: night trains as far as Agra, then a car with driver. Dashed line: the Udaipur-Delhi train home.',
    notaTempi: 'Road kilometres calculated with OSRM on OpenStreetMap data; the times are the realistic ones from the trip, because free-flowing OSRM badly underestimates in India (lorries, villages, animals). Trains and flight: straight-line distance and times from the railway timetables.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Rajasthan composite ticket',
    titolo: 'The Rajasthan pass: is it worth it?',
    occhiello: 'Before paying in Jaipur',
    regola:
      'From 1 January 2026 Rajasthan raised the fees of its state monuments for foreigners (Amber 1,000 rupees; Hawa Mahal, Jantar Mantar, Nahargarh and Albert Hall 600 each). The composite ticket has become a 5,500-rupee pass, valid for 10 days for all the state\'s monuments, museums and galleries. It does not cover private or trust-run sites, of which there are many on this itinerary: City Palace in Jaipur, Mehrangarh and Jaswant Thada, City Palace in Udaipur. The Agra and Delhi sites belong to the ASI and are paid separately.',
    scenari: [
      { situazione: 'Jaipur in a day and a half, as on this trip', scelta: 'Single tickets: the four state monuments cost 2,800 rupees' },
      { situazione: 'Add Albert Hall and a few minor museums', scelta: 'Still single tickets: you get to about 3,400 rupees' },
      { situazione: 'A long trip with many minor state forts and museums', scelta: 'Do the maths: the pass is only worth it above 5,500 rupees of state entry fees' },
    ],
    calcolo: [
      { voce: 'Amber Fort', senzaPass: 1000, conPass: 0 },
      { voce: 'Hawa Mahal', senzaPass: 600, conPass: 0 },
      { voce: 'Jantar Mantar', senzaPass: 600, conPass: 0 },
      { voce: 'Nahargarh Fort', senzaPass: 600, conPass: 0 },
      { voce: 'Composite pass, 10 days', senzaPass: 0, conPass: 5500 },
    ],
    calcoloTitolo: 'The maths on this itinerary (rupees, foreigners)',
    esito: 'Without the pass you spend 2,800 rupees, with the pass 5,500: on this route, buy single tickets.',
    fonti: ['raj-2026'],
  },
  primaDiPartire: [
    sezioniPaeseIndia[0],
    {
      titolo: 'Arriving in Delhi',
      righe: [
        { voce: 'Metro', valore: 'The orange Airport Express line leaves from Terminal 3 and reaches New Delhi in about 20 minutes, with a token or QR code from the ticket office, from about 5 to 23:30. The Magenta line serves Terminal 1.', fonti: ['metro'] },
        { voce: 'Taxi', valore: 'Prepaid taxi from the official police desk inside arrivals, roughly 500-900 rupees with a night surcharge; Uber and Ola from the marked pick-up area.', fonti: ['vs'] },
        { voce: 'First night', valore: 'Arrive with your hotel booked and its address on your phone. If someone says it is closed or full, call the hotel.', fonti: ['vs'] },
      ],
    },
    sezioniPaeseIndia[1],
    sezioniPaeseIndia[2],
    {
      titolo: 'Trains: how we booked ours',
      righe: [
        { voce: 'When', valore: 'We booked them in November for late February and still struggled to find everything. Think about it months ahead and book the two night trains first: the rest fits around them.' },
        { voce: 'Where', valore: 'On 12Go, because first class was sold out: 2A from Delhi to Varanasi, 3A from Varanasi to Agra. On IRCTC it costs less, but you need the foreigner account.', fonti: ['12go', 'seat61'] },
        { voce: 'What they were like', valore: 'There is not a huge difference between second and third. They are not as bad as we thought, even if they are not the best. Toilets aside.' },
        ...treniIndia,
      ],
    },
    {
      titolo: 'How to choose a driver',
      righe: [
        { voce: 'Ours', valore: 'He was a loose cannon and I do not recommend him. I am not naming him.' },
        { voce: 'Registered agency', valore: 'The Ministry of Tourism publishes lists of approved tour operators and tourist transport operators, state by state. A registered agency has an address, answers if something goes wrong and can change the driver. The hotel in Agra can also recommend a service it has worked with for years.', fonti: ['turismo'] },
        { voce: 'Reviews', valore: 'From the last year, and mentioning the driver\'s name, not just the agency\'s. Ask for two or three quotes for the same itinerary.' },
        { voce: 'In writing', valore: 'Price per day or per kilometre, kilometres included and the cost of extra ones, driving hours per day, allowance for the driver\'s nights («bata»), fuel, tolls, parking and interstate taxes, air conditioning, the same driver for the whole trip. A modest advance, not everything up front.' },
        { voce: 'No shops', valore: 'Put it in the contract: no compulsory stops at carpet, gem, textile or marble shops. If he stops anyway, stay in the car.' },
        { voce: 'Safety', valore: 'Note his name, phone number and number plate and send them to someone before long legs. Dangerous driving, phone at the wheel, alcohol: ask him to stop and call the agency. No night transfers.', fonti: ['vs'] },
        { voce: 'Price', valore: 'Roughly 2,800-4,000 rupees a day for the whole of Rajasthan, a tip at the end of the trip if he has earned it.' },
        { voce: 'Hotels', valore: 'Book them yourself and ask whether they have accommodation for drivers. If the driver «knows a better place», he often knows a better commission.' },
      ],
    },
    sezioniPaeseIndia[4],
    sezioniPaeseIndia[5],
    sezioniPaeseIndia[6],
    {
      titolo: 'Climate and season',
      righe: [
        { voce: 'When', valore: 'October to March. November and February are the most balanced months for the whole itinerary; we went in late February 2026.' },
        { voce: 'December-January', valore: 'Cold mornings (5-8 °C in Varanasi), thick fog on the Ganges and between Delhi and Agra, which stops the boats and delays night trains, even by hours. Nights close to zero in the desert.' },
        { voce: 'April-June', valore: 'Extreme heat, 40-45 °C and more in the Thar. Not recommended.' },
        { voce: 'Monsoon', valore: 'From July to September the Ganges submerges the lower ghats and the boats may stop; at Ranthambore zones 1-5 close from 1 July to 30 September. Viaggiare Sicuri reports violent rain, landslides and blocked roads.', fonti: ['vs', 'ranth-portale'] },
        { voce: 'Festivals', valore: 'Dev Deepawali in Varanasi on 24 November 2026; the Pushkar camel fair around the Kartik full moon; Holi on 22 March 2027, to be enjoyed with caution, especially for women.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: '12-13 days', valore: 'Drop Jaisalmer and the desert (days 14-16) and go from Jodhpur to Udaipur.' },
        { voce: 'Without Ranthambore', valore: 'From Agra straight to Jaipur, with Fatehpur Sikri and the Chand Baori stepwell at Abhaneri along the way.' },
        { voce: 'With Khajuraho', valore: 'Between Varanasi and Agra, one more night for the UNESCO World Heritage temples.' },
        { voce: 'Without night trains', valore: 'Delhi-Varanasi and Varanasi-Delhi flights, then a fast train to Agra: two more hotel nights.' },
        { voce: 'Rajasthan only', valore: 'The ten-day version is in the guide «India: Rajasthan in 10 days».' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [ambasciataIndia, corrispondenteVaranasi],
    ospedali: [
      ...ospedaliDelhi,
      { nome: 'Sir Sunderlal Hospital (BHU)', cosa: 'Varanasi, the public university hospital of Banaras Hindu University', indirizzo: 'BHU campus, near Lanka, Varanasi 221005', telefono: '+91 542 236 8547', gps: [25.27688, 82.99991], stato: 'ufficiale', avviso: 'Number from the Varanasi district website: double-check it; in an emergency call 112.', fonti: ['varanasi-nic', 'osm'] },
      ...ospedaliRajasthan,
    ],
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
        { nome: '12Go', cosa: 'Online agency: Indian trains with foreign cards, confirmed tickets only, with a mark-up', web: '12go.asia', stato: 'usato', fonti: ['12go'] },
        { nome: 'IRCTC', cosa: 'Official train bookings, foreigner accounts', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'NTES', cosa: 'Real-time timetables, platforms and delays', web: 'enquiry.indianrail.gov.in/ntes', stato: 'ufficiale', fonti: ['ntes'] },
      ],
    },
    {
      gruppo: 'Entry tickets and bookings',
      voci: [
        { nome: 'Taj Mahal and Agra monuments', cosa: 'Hours, fees and prohibited items; discounted ASI online tickets', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj'] },
        { nome: 'Rajasthan Forest Department (FMDSS)', cosa: 'Booking Ranthambore safaris', web: 'fmdss.forest.rajasthan.gov.in', stato: 'ufficiale', avviso: 'The portal sometimes does not respond from abroad: use an agency or your hotel instead.', fonti: ['ranth-portale'] },
        { nome: 'Shri Kashi Vishwanath', cosa: 'Varanasi temple, Sugam Darshan fast-track entry', web: 'shrikashivishwanath.org', stato: 'ufficiale', fonti: ['kashi'] },
        { nome: 'Mehrangarh', cosa: 'Jodhpur fort and museum', web: 'mehrangarh.org', stato: 'ufficiale', fonti: ['mehrangarh'] },
        { nome: 'City Palace Museum, Udaipur', cosa: 'Tickets and hours', web: 'citypalacemuseum.org', stato: 'ufficiale', fonti: ['cp-udaipur'] },
      ],
    },
    {
      gruppo: 'Drivers and assistance',
      voci: [
        { nome: 'Indian Ministry of Tourism', cosa: 'Lists of approved tour operators and tourist transport operators; 24-hour helpline 1800 11 1363', web: 'tourism.gov.in', stato: 'ufficiale', fonti: ['turismo', 'vs'] },
        { nome: 'Driver from Agra to Udaipur', cosa: 'The one from our trip', stato: 'usato', avviso: 'We do not recommend him and we are not publishing his name.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Delhi', costo: '450-900 €', nota: 'return, indicative' },
      { voce: '30-day e-Tourist Visa', costo: '25 USD', nota: 'about 23 €, plus the bank fee' },
      { voce: 'Delhi-Varanasi night train, 2A', costo: '1,000-3,000 rupees', nota: 'indicative; a bit more on 12Go' },
      { voce: 'Varanasi-Agra night train, 3A', costo: '1,000-3,000 rupees', nota: 'indicative' },
      { voce: 'Driver Agra-Udaipur, 12 days', costo: '2,800-4,000 rupees a day', nota: 'about 28-40 € a day; tolls and tip to be agreed' },
      { voce: 'Boat at dawn in Varanasi', costo: '800-1,500 rupees', nota: 'for the boat' },
      { voce: 'Taj Mahal, two entries', costo: '2,600 rupees', nota: '1,100 + 200 per entry' },
      { voce: 'Ranthambore safaris, two shifts', costo: '4,800-6,050 rupees', nota: 'canter or gypsy, foreigners 2026-27' },
      { voce: 'Monument entry fees, total', costo: '10,000-12,000 rupees', nota: 'about 100-120 €, safaris excluded' },
      { voce: 'Night in the desert', costo: '3,000-8,000 rupees', nota: 'per person, with dinner, breakfast and camel' },
      { voce: 'Udaipur-Delhi return', nota: 'we took the train; the flight costs 4,000-8,000 rupees if booked early' },
      { voce: 'Maharaja dinners in Jaipur', nota: 'Jamavar with a deposit when booking; prices not noted' },
      { voce: 'Hotels, 16 nights', nota: 'from 1,500 rupees in a guesthouse; mid-range 90-140 € a day per person all-inclusive' },
    ],
    nota: 'Indicative ranges per person sharing a double room, long-haul flights excluded: budget 40-60 € a day, mid-range 90-140 €, upper range from 250 €. The two night trains save you two hotel nights.',
    cambio: cambioIndia,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity and two blank pages', 'Printed e-Visa and e-Arrival Card receipt', 'Train PNRs and safari tickets on your phone and printed', 'Health insurance with repatriation', 'Two payment cards', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Long trousers and tops that cover the shoulders', 'A light scarf', 'Shoes that come off quickly, and socks', 'Fleece and jacket for dawns, safaris and the night in the desert', 'Neutral colours for Ranthambore', 'Soft backpack, no wheeled suitcase for the lanes'] },
    { gruppo: 'Trains', voci: ['Chain or padlock for your luggage', 'Earplugs and an eye mask', 'Hand gel, wipes, toilet paper', 'Head torch'] },
    { gruppo: 'Health', voci: ['Anti-diarrhoeal and rehydration salts', 'Repellent', 'FFP2 masks for the Delhi smog', 'Bag to protect electronics from the sand', 'Universal adapter'] },
  ],
  lingua: linguaIndia,
  frasario: frasiBaseIndia,
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'The trip: Varanasi, Ranthambore and Rajasthan', path: '/viaggi/india-rajasthan-varanasi' },
    { titolo: 'India, the country page', path: '/destinazioni/india' },
    { titolo: 'Varanasi and Sarnath', path: '/destinazioni/india/varanasi' },
    { titolo: 'Agra and the Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Ranthambore', path: '/destinazioni/india/ranthambore' },
    { titolo: 'Jaipur', path: '/destinazioni/india/jaipur' },
    { titolo: 'Jaisalmer and the Thar desert', path: '/destinazioni/india/jaisalmer' },
    { titolo: 'The short version: Rajasthan in 10 days', path: '/viaggi/india-rajasthan-10-giorni' },
  ],
  consultate: 'Consulted on 2 December 2026. Rajasthan monument fees, Ranthambore safaris and trains change often: before paying, check the official source.',
  nonVerificato: [
    'Exact prices of the night train tickets: the figures (1,000-3,000 rupees) are indicative',
    'Train timetables: Shiv Ganga, Swatantrata Senani and Marudhar need rechecking on NTES with your travel date',
    'ASI fees for Humayun, Qutub Minar and Sarnath: sources range between 550 and 600 rupees (Delhi) and the official 2026 price list has not been published',
    'Rajasthan composite ticket: January 2026 sources give the 5,500-rupee state pass for 10 days, others still mention a two-day Jaipur composite',
    'Price of the City Palace in Udaipur (400-700 rupees): there is no official price list',
    'Fares and hours of the Airport Express metro and of Delhi\'s prepaid taxis',
    'Exact times of the Ranthambore safari shifts: they change every month',
    'Seasonal flights from Jaisalmer: airlines, days and the airport\'s opening dates',
    '«Jaipur Heritage Palace»: no official website found under this name; the closest match to the description (breakfast in the sister property) is Pearl Palace Heritage',
    'Address and contacts of 1135 AD, and of Jamavar beyond The Leela website',
    'AIIMS Jodhpur emergency department phone number; no verified hospital in Jaisalmer, Pushkar, Agra and Sawai Madhopur',
    'Bank fee on the e-Visa payment (sources say 2.5-3%)',
  ],
  fonti: [
    ...fontiIndia,
    ...fontiOspedaliIndia,
    { id: 'metro', titolo: 'Delhi Metro Rail Corporation, Airport Express', url: 'https://www.delhimetrorail.com/' },
    { id: '12go', titolo: '12Go, trains in India', url: 'https://12go.asia/en/travel/india' },
    { id: 'kashi', titolo: 'Shri Kashi Vishwanath Temple Trust', url: 'https://shrikashivishwanath.org/' },
    { id: 'ranth-tariffe', titolo: 'Patrika, Ranthambore safaris 10% more expensive from 1 Apr 2026 (14 Jul 2026)', url: 'https://www.patrika.com/en/sawai-madhopur-news/ranthambore-tiger-safari-gets-costlier-with-10-fee-hike-20465999' },
    { id: 'ranth-portale', titolo: 'Rajasthan Forest Department, safari booking (FMDSS)', url: 'https://fmdss.forest.rajasthan.gov.in/' },
    { id: 'cp-jaipur', titolo: 'City Palace Jaipur, visit', url: 'https://citypalace.org/visit' },
    { id: 'jamavar', titolo: 'The Leela Palace Jaipur, Jamavar restaurant', url: 'https://www.theleela.com/the-leela-palace-jaipur/restaurants/jamavar' },
    { id: 'varanasi-nic', titolo: 'Varanasi district, public utilities (hospitals)', url: 'https://varanasi.nic.in/public-utilities/' },
  ],
}
