import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/turchia-itinerario.ts.
 *
 * PDF guide «Turkey in 16 days». The story comes from
 * src/content/viaggi/73-turchia-itinerario.md. The trip is Rick's (confirmed, Cappadocia
 * included), but the text is written in guide voice and the diary memories are not yet noted:
 * here the days stay impersonal.
 *
 * Checked on 2 Dec 2026:
 * - Entry, safety, health, driving, emergencies, embassy and consulates: Viaggiare Sicuri,
 *   Turkey page (revised 21 Oct 2026).
 * - Museums and state sites: muze.gov.tr (Ephesus 40 €, Hierapolis 30 € rechecked on 2 Dec),
 *   millisaraylar.gov.tr (Topkapı) and turkishmuseums.com for the coastal sites, as collected
 *   in the site's destination pages.
 * - Exchange rate: ECB on 2 Dec 2026, 1 € = 55.22 TRY.
 * - Hospitals: UK government list (revised 26 Jun 2024).
 * Basilica Cistern, Museum Pass, balloons, Bosphorus ferry, transport and car hire:
 * unofficial sources, marked as indicative and listed in `nonVerificato`.
 *
 * Road distances: OSRM on OpenStreetMap, free-flowing traffic; flight and night bus with the
 * times from the trip. Coordinates: the site's destination pages (OpenStreetMap data); Nominatim
 * was not responding on the day of the check.
 */

export const guidaTurchiaItinerario: Guida = {
  slug: 'turchia-itinerario',
  tripSlug: 'turchia-itinerario',
  paese: 'Turkey',
  titolo: 'Turkey',
  sottotitolo: 'Sixteen days from Istanbul to Antalya: the Bosphorus, the balloons of Cappadocia, Pamukkale, Aphrodisias, Ephesus and the Lycian coast by car as far as Kekova.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    "Turkey is big, and a first trip can easily turn into a race. This route lines up the four strongest pieces in an order that keeps transfers to a minimum: Istanbul for four days, Cappadocia for three, a straight line west with Pamukkale, Aphrodisias and Ephesus, then the Lycian coast by car from Fethiye to Kaş and on to Antalya airport. You arrive in Istanbul and leave from the sea, without doubling back.",
    "Here you will find the legs with kilometres and times, the sites with opening hours, tickets and coordinates, the maths of the Museum Pass, the Istanbul scams, the rules for a hire car, the emergency numbers, the embassy, the consulates and the hospitals.",
    "Rules and prices were rechecked on 2 December 2026. State museums are priced in euros and go up every year, and with inflation prices in lira change from month to month: where a figure has no official source, we say so.",
  ],
  cosaInPiu: [
    "A page for each stage with kilometres, driving times, GPS coordinates and a QR code to the page on the site",
    "Passport or Italian ID card (CIE) with at least 5 months' validity and a blank page: what they check at the border",
    "The 2026 tickets for state sites in euros, from Hagia Sophia (25 €) to Ephesus with the Terrace Houses (40 + 15 €)",
    "Museum Pass Istanbul and Cappadocia: the maths on this itinerary",
    "The recurring Istanbul scams and how to avoid them, the balloon flight with a licensed operator",
    "Italian Embassy in Ankara, consulates in Istanbul and Izmir with the emergency mobiles, tourist police, hospitals",
    "Turkish phrasebook with pronunciation",
  ],
  tappe: [
    { nome: 'Istanbul', gps: [41.0054, 28.9768], giorno: 'Days 1-4', etichetta: 'sopra' },
    { nome: 'Göreme · Cappadocia', gps: [38.6431, 34.8289], giorno: 'Days 5-7', etichetta: 'destra' },
    { nome: 'Pamukkale', gps: [37.9137, 29.1187], giorno: 'Day 8', etichetta: 'destra' },
    { nome: 'Aphrodisias', gps: [37.7086, 28.724], giorno: 'Day 9', etichetta: 'sotto' },
    { nome: 'Selçuk · Ephesus', gps: [37.9508, 27.3689], giorno: 'Days 9-10', etichetta: 'sinistra' },
    { nome: 'Fethiye · Ölüdeniz', gps: [36.6214, 29.1164], giorno: 'Days 11-12', etichetta: 'sinistra' },
    { nome: 'Kaş · Kekova', gps: [36.2018, 29.6377], giorno: 'Days 13-14', etichetta: 'sotto' },
    { nome: 'Antalya', gps: [36.8841, 30.7056], giorno: 'Days 15-16', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 4,
      titolo: 'Istanbul',
      paginaSito: '/destinazioni/turchia/istanbul',
      racconto:
        "From Istanbul Airport, forty kilometres from the city, you reach Sultanahmet with the Havaist bus or with the M11 metro and one change; the first thing to do is buy an Istanbulkart from the machines. In the evening, Hagia Sophia and the Blue Mosque lit up. On the second day Hagia Sophia at opening time, with the tourist route that climbs to the mosaic galleries, the Blue Mosque outside prayer times, the Basilica Cistern and the Hippodrome. On the third day Topkapı with the harem, at least three hours, then the Grand Bazaar, Sinan's Süleymaniye and the Spice Bazaar, with balık ekmek at Eminönü. On the fourth, the public Bosphorus ferry to Anadolu Kavağı, or the short ferry to Kadıköy on the Asian side, and in the evening Beyoğlu: the Galata Tower, İstiklal Avenue, meze in a meyhane.",
      tratte: [
        { da: 'Istanbul Airport (IST)', a: 'Sultanahmet', km: 47, minuti: 63, mezzo: 'Havaist or M11 + M2 metro (road time)', nelMioViaggio: '1-1.5 hours' },
        { da: 'Eminönü', a: 'Anadolu Kavağı', km: 30, minuti: 90, mezzo: 'public Bosphorus ferry (straight line)', nelMioViaggio: 'about an hour and a half one way' },
      ],
      luoghi: [
        { nome: 'Hagia Sophia', indirizzo: 'Sultan Ahmet, Ayasofya Meydanı 1, Fatih', biglietto: '25 € for foreign visitors, dedicated route to the upper galleries', gps: [41.0085, 28.98001], nota: "The main floor is reserved for prayer. The «history and experience» museum next door is a different thing, with a separate ticket.", fonti: ['coord'] },
        { nome: 'Blue Mosque (Sultanahmet Camii)', indirizzo: 'Sultan Ahmet, Atmeydanı Cd. 7, Fatih', orari: 'April-September 08:30-19:00, October-March 08:30-17:00; Fridays from 14:30; closed to visitors during prayers', biglietto: 'Free entry', web: 'sultanahmetcami.org', gps: [41.00539, 28.97682], nota: 'Barefoot, shoulders and legs covered, headscarf for women (on loan at the entrance).', fonti: ['coord'] },
        { nome: 'Basilica Cistern', indirizzo: 'Alemdar, Yerebatan Cd. 1/3, Fatih', orari: 'Daytime 09:00-18:30, evening session 19:30-22:00', biglietto: 'Roughly 1,950-2,250 TL by day, 3,000 TL in the evening; not in the Museum Pass', gps: [41.00806, 28.97778], nota: "In 2026 management passed from the municipality to the Foundations (Vakıflar), with legal appeals and a few days of closure: check before going.", fonti: ['coord'] },
        { nome: 'Topkapı Palace with harem', indirizzo: 'Cankurtaran, Fatih', orari: '09:00-17:30, ticket office until 17:00; closed on Tuesdays', biglietto: '2,750 TL (about 50 €) with harem and Hagia Irene; harem or Hagia Irene alone 1,050 TL', web: 'millisaraylar.gov.tr', gps: [41.013, 28.984], fonti: ['topkapi', 'coord'] },
        { nome: 'Grand Bazaar', indirizzo: 'Beyazıt, Fatih', orari: 'Closed on Sundays', biglietto: 'Free entry', gps: [41.01058, 28.96793], nota: 'Haggle, starting from half the asking price.', fonti: ['coord'] },
        { nome: 'Süleymaniye Mosque', indirizzo: 'Süleymaniye, Fatih', biglietto: 'Free entry, outside prayer times', gps: [41.01611, 28.96389], fonti: ['coord'] },
        { nome: 'Long Bosphorus ferry (Şehir Hatları)', indirizzo: 'Eminönü pier', orari: 'Departs at 10:35, returns from Anadolu Kavağı at 15:00', biglietto: 'About 320 TL return (June 2026)', gps: [41.01722, 28.97111], nota: "Timetable and price from secondary sources: the operator's website blocks automated reading.", fonti: ['coord'] },
        { nome: 'Galata Tower', indirizzo: 'Bereketzade, Galata Kulesi, Beyoğlu', orari: 'Daily 08:30-18:30', biglietto: 'About 30 € for foreign visitors', web: 'muze.gov.tr', gps: [41.02564, 28.97421], nota: 'Often with a queue.', fonti: ['muze', 'coord'] },
        { nome: 'Kadıköy', indirizzo: 'Asian side, 20 minutes by ferry from Eminönü', biglietto: 'Ferry with the Istanbulkart', gps: [40.99339, 29.03736], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Balık ekmek boats at Eminönü', cosa: 'Fish sandwich on the pier', indirizzo: 'Eminönü', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
        { nome: 'Beyoğlu meyhanes', cosa: 'Meze and rakı in the side streets off İstiklal, around the Balık Pazarı', indirizzo: 'Beyoğlu', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked. Ask for the menu with prices before ordering.", fonti: [] },
        { nome: 'Lokantas away from Sultanahmet square', cosa: 'Home cooking at half the prices of the square', indirizzo: 'Sultanahmet and Sirkeci', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
      ],
      dormire: 'Four nights in Sultanahmet or Sirkeci: small hotels 50-80 €, boutique hotels in Sultanahmet or Karaköy 90-160 € (indicative, from the trip).',
      nota: "Taxis only through an app (BiTaksi or Uber, which sends the yellow taxis) and with the meter running; count banknotes out loud. Mosques are closed to tourists during prayers, especially at midday on Fridays.",
      costiNoti: ['Hagia Sophia 25 €', 'Topkapı with harem 2,750 TL', 'Cistern 1,950-2,250 TL (indicative)', 'Galata Tower about 30 €', 'Havaist about 275 TL (indicative)'],
    },
    {
      numero: 5,
      fino: 7,
      titolo: 'Cappadocia',
      paginaSito: '/destinazioni/turchia/cappadocia',
      racconto:
        "Morning flight to Nevşehir or Kayseri and transfer to Göreme, where you sleep in a cave hotel carved into the tuff; in the afternoon Love Valley and the sunset from the hill above the village. On the sixth day the alarm goes off at 4 for the balloon: flights depend on the wind and are cancelled at a few hours' notice, so you book the first morning and keep the second in reserve; those who don't fly watch them take off from the hill, for free. Then the Göreme Open-Air Museum with the Dark Church, and on foot through Çavuşin to Paşabağ. On the seventh day the underground city of Derinkuyu or Kaymaklı, the citadel of Uçhisar and the Red Valley at sunset; in the evening the night bus to Pamukkale.",
      tratte: [
        { da: 'Istanbul', a: 'Nevşehir or Kayseri', km: 600, minuti: 75, mezzo: 'flight (straight line)', nelMioViaggio: 'about 1 hour of flying' },
        { da: 'Nevşehir Airport (NAV)', a: 'Göreme', km: 40, minuti: 37, nelMioViaggio: 'about 40 minutes' },
        { da: 'Kayseri Airport (ASR)', a: 'Göreme', km: 78, minuti: 68, nelMioViaggio: 'about 1 hour' },
        { da: 'Göreme', a: 'Derinkuyu', km: 41, minuti: 34 },
        { da: 'Derinkuyu', a: 'Uçhisar', km: 38, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Balloon flight at dawn', biglietto: 'Roughly 150-350 € with transfer and breakfast; there is no official price', nota: "Viaggiare Sicuri reports an increase in accidents: check the operator's licence and insurance, book through your hotel or directly, never with touts in the street. Ask how many people there are in the basket.", fonti: ['vs-tur'] },
        { nome: 'Göreme Open-Air Museum', indirizzo: 'Göreme-Ürgüp road, 1.5 km from the village', orari: 'Daily 08:00-17:00, ticket office until 16:15', biglietto: '20 €; Dark Church 6 € extra', web: 'muze.gov.tr', gps: [38.6427, 34.84503], fonti: ['muze-goreme', 'coord'] },
        { nome: 'Zelve and Paşabağ', indirizzo: 'Göreme-Avanos road', orari: 'Daily 08:00-17:00', biglietto: '12 €', web: 'muze.gov.tr', gps: [38.66917, 34.86337], fonti: ['coord'] },
        { nome: 'Derinkuyu underground city (or Kaymaklı)', indirizzo: 'Derinkuyu, Nevşehir', orari: 'Daily 08:00-17:00, ticket office until 16:15', biglietto: '13 € each', web: 'muze.gov.tr', gps: [38.37357, 34.7351], nota: 'Low, narrow passages, cool all year round.', fonti: ['coord'] },
        { nome: 'Uçhisar citadel', indirizzo: 'Uçhisar, Nevşehir', gps: [38.63033, 34.80556], fonti: ['coord'] },
        { nome: 'Red Valley and Rose Valley', indirizzo: 'Trails from Göreme and Çavuşin', biglietto: 'Free', gps: [38.65099, 34.85359], nota: 'At sunset; a head torch for the way back.', fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Restaurants in Göreme and Ürgüp', cosa: 'Testi kebab cooked in a clay pot, mantı with yoghurt, wines from Ürgüp and Uçhisar', indirizzo: 'Göreme, Ürgüp', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
      ],
      dormire: 'Two nights in a cave hotel in Göreme (guesthouses 40-70 €, cave hotels 90-170 €, indicative); the third night on the night bus.',
      nota: "Evenings are cold even in summer: bring a jacket for the dawn flight. The night bus to Denizli/Pamukkale (9-10 hours, roughly 20-35 €) is booked the day before at the agencies in Göreme; ask about the shuttle to Nevşehir bus station.",
      costiNoti: ['Istanbul-Cappadocia flight 40-90 €, transfer 10-15 € (indicative)', 'Göreme 20 €, Dark Church 6 €, Derinkuyu 13 €', 'Balloon 150-350 € (indicative)'],
    },
    {
      numero: 8,
      titolo: 'Pamukkale and Hierapolis',
      paginaSito: '/destinazioni/turchia/pamukkale',
      racconto:
        "The bus reaches Denizli early in the morning; a minibus takes you to the village of Pamukkale, at the foot of the white hill. You climb the travertine terraces barefoot from the lower entrance in about half an hour; at the top is Hierapolis, with the Roman theatre, the necropolis, the Martyrium of St Philip and the Antique Pool, where you swim among fallen columns. Many pools are left dry in rotation to protect the limestone. In the afternoon rest, then sunset on the terraces, when the white turns pink. The hire car is picked up in Denizli today or tomorrow morning.",
      tratte: [{ da: 'Denizli, bus station', a: 'Pamukkale', km: 18, minuti: 19, mezzo: 'minibus (dolmuş)' }],
      luoghi: [
        { nome: 'Pamukkale-Hierapolis', indirizzo: 'Pamukkale, Denizli', orari: 'Daily 08:00-18:00, ticket office until 17:00', biglietto: '30 €, terraces and Hierapolis', web: 'muze.gov.tr', gps: [37.92389, 29.12333], nota: "You walk barefoot on the terraces: a bag for your shoes, sunglasses and sun cream, the white reflects like snow.", fonti: ['muze-pamukkale', 'coord'] },
        { nome: 'Antique Pool', indirizzo: 'Inside Hierapolis', biglietto: 'Extra, in lira (roughly 6-13 €)', gps: [37.925, 29.12583], fonti: ['coord'] },
        { nome: 'Theatre of Hierapolis', biglietto: 'Included', gps: [37.9267, 29.1292], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Guesthouses and eateries in Pamukkale village', cosa: 'Gözleme, Denizli kebab, ayran', indirizzo: 'Pamukkale', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
      ],
      dormire: 'Pamukkale, a guesthouse in the village, many with a thermal pool: 35-70 € (indicative).',
      costiNoti: ['Pamukkale-Hierapolis 30 €', 'Antique Pool 6-13 € (indicative)'],
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Aphrodisias, Selçuk and Ephesus',
      paginaSito: '/destinazioni/turchia/efeso',
      racconto:
        "West by car. Aphrodisias, an hour and a half away, is one of the most beautiful and least visited sites in the country: the almost intact Roman stadium, the tetrapylon and the museum with the reliefs of the Sebasteion, the work of its school of sculptors. You reach Selçuk by evening: the Basilica of St John at sunset, with the Ayasuluk fortress above and the last column of the Artemision on the plain. On the tenth day Ephesus at opening time, before the cruise passengers from Kuşadası: you go in through the upper gate by taxi and walk down Curetes Street to the Library of Celsus and the Great Theatre, with the Terrace Houses, the finest part, on a separate ticket. In the afternoon the Ephesus Museum and Şirince, a Greek village in the hills with its fruit wines.",
      tratte: [
        { da: 'Pamukkale', a: 'Aphrodisias', km: 105, minuti: 73, nelMioViaggio: 'about an hour and a half' },
        { da: 'Aphrodisias', a: 'Selçuk', km: 154, minuti: 105, nelMioViaggio: 'Pamukkale-Aphrodisias-Selçuk about 3.5 hours' },
        { da: 'Selçuk', a: 'Ephesus', km: 4, minuti: 7 },
        { da: 'Selçuk', a: 'Şirince', km: 8, minuti: 13, nelMioViaggio: 'about 10 minutes' },
      ],
      luoghi: [
        { nome: 'Aphrodisias', indirizzo: 'Geyre, Karacasu, Aydın', orari: 'Daily 08:30-17:30', biglietto: '12 €', gps: [37.7086, 28.724], nota: 'UNESCO World Heritage Site since 2017. Two hours are enough, often with the place almost to yourself.', fonti: [] },
        { nome: 'Ephesus', indirizzo: 'Acarlar, Selçuk, İzmir', orari: 'Daily 08:00-18:00, ticket office until 17:30', biglietto: '40 €, including the experience museum', web: 'muze.gov.tr', gps: [37.94097, 27.34147], fonti: ['muze-efeso', 'coord'] },
        { nome: 'Terrace Houses', indirizzo: 'Inside Ephesus, along Curetes Street', orari: 'Daily 09:00-17:00, ticket office until 16:30', biglietto: '15 € extra', gps: [37.93806, 27.34139], fonti: ['coord'] },
        { nome: 'Ephesus Museum', indirizzo: 'Selçuk centre', orari: 'Daily 08:30-17:30', biglietto: '10 €', gps: [37.94896, 27.36767], fonti: ['coord'] },
        { nome: 'Basilica of St John and Selçuk castle', indirizzo: 'Ayasuluk hill, Selçuk', orari: 'Daily 08:00-18:00', biglietto: '6 €', gps: [37.95292, 27.36697], fonti: ['coord'] },
        { nome: 'House of the Virgin Mary (Meryem Ana)', indirizzo: 'Mount Bülbül, 15 minutes from the upper gate of Ephesus', gps: [37.91154, 27.33406], fonti: ['coord'] },
        { nome: 'Şirince', indirizzo: 'Şirince, Selçuk', gps: [37.94139, 27.43306], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Selçuk centre and Şirince', cosa: 'Köfte, gözleme, vegetables cooked in olive oil (zeytinyağlı), fruit wines in Şirince', indirizzo: 'Selçuk, Şirince', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
      ],
      dormire: 'Two nights in Selçuk (guesthouses 35-60 €) or in the stone houses of Şirince (70-120 €), indicative.',
      costiNoti: ['Aphrodisias 12 €', 'Ephesus 40 € + Terrace Houses 15 €', 'Ephesus Museum 10 €', 'St John 6 €'],
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Fethiye, Ölüdeniz and Kayaköy',
      paginaSito: '/destinazioni/turchia/costa-licia',
      racconto:
        "A transfer day south-east to Fethiye. In the afternoon the Lycian tombs cut into the rock above the town, with the Tomb of Amyntas at the top of a flight of steps, the fish market, where you choose at the counter and have it cooked in the restaurants around it, and sunset over the harbour. On the twelfth day the sea at Ölüdeniz, the sheltered lagoon with Belcekız beach: those who want to can paraglide from Babadağ, those who prefer can take the boat to Butterfly Valley. In the afternoon Kayaköy, the Greek village abandoned after the population exchange of 1923, and a stretch of the Lycian Way above the lagoon, with hiking boots and water.",
      tratte: [
        { da: 'Selçuk', a: 'Fethiye', km: 275, minuti: 223, nelMioViaggio: '3.5-4 hours' },
        { da: 'Fethiye', a: 'Ölüdeniz', km: 13, minuti: 18 },
        { da: 'Ölüdeniz', a: 'Kayaköy', km: 10, minuti: 15 },
        { da: 'Kayaköy', a: 'Fethiye', km: 8, minuti: 13 },
      ],
      luoghi: [
        { nome: 'Tomb of Amyntas', indirizzo: 'Above Fethiye town centre', orari: '08:30-19:30 April to October, 08:30-17:30 November to March', biglietto: '3 €', web: 'turkishmuseums.com', gps: [36.6183, 29.1178], fonti: ['tm-aminta', 'coord'] },
        { nome: 'Ölüdeniz and Butterfly Valley', indirizzo: 'Ölüdeniz, Fethiye', biglietto: 'Small fee for the lagoon, Belcekız beach free; boat to Butterfly Valley 10-20 € return (indicative); paragliding 100-150 € (indicative)', gps: [36.5495, 29.1116], fonti: ['coord'] },
        { nome: 'Kayaköy', indirizzo: 'Kayaköy, Fethiye', orari: '08:30-19:30 April to October, 08:30-17:30 November to March', biglietto: '3 €', web: 'turkishmuseums.com', gps: [36.5767, 29.0867], fonti: ['tm-kayakoy', 'coord'] },
      ],
      mangiare: [
        { nome: 'Fethiye fish market', cosa: 'Fish chosen at the counter and cooked in the restaurants around it, for a fixed cooking charge', indirizzo: 'Fethiye centre', stato: 'non-provato', avviso: "Area tip from the trip: ask the price per kilo before it is weighed.", fonti: [] },
      ],
      dormire: 'Two nights in Fethiye (guesthouses 40-70 €) or near the Ölüdeniz lagoon (80-140 €), indicative.',
      nota: 'HGS tolls on the first stretch: the device is usually included in the hire and charged at the end.',
      costiNoti: ['Tomb of Amyntas 3 €, Kayaköy 3 €', 'Paragliding 100-150 € (indicative)'],
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Saklıkent, Patara, Kaş and Kekova',
      paginaSito: '/destinazioni/turchia/costa-licia',
      racconto:
        "Towards Kaş with two stops. Saklıkent Gorge, where you walk the first stretch in the icy water of the stream, in water shoes you can hire on the spot. Then Patara, the ancient Lycian capital, with its restored theatre and bouleuterion and an 18-kilometre beach protected for the turtles, which closes at sunset. From the coast road you see Kaputaş from above. On the fourteenth day by boat from Kaş or Üçağız to Kekova, over the ruins of a sunken Lycian city (no swimming over the ruins), as far as Kaleköy, ancient Simena, reachable only from the sea, with its castle and a sarcophagus in the water. Alternatively, the same trip by kayak with a guide.",
      tratte: [
        { da: 'Fethiye', a: 'Saklıkent', km: 45, minuti: 56 },
        { da: 'Saklıkent', a: 'Patara', km: 31, minuti: 46 },
        { da: 'Patara', a: 'Kaş', km: 42, minuti: 44, nelMioViaggio: 'about 3 hours of driving with the stops' },
        { da: 'Kaş', a: 'Üçağız (boats to Kekova)', km: 33, minuti: 42 },
      ],
      luoghi: [
        { nome: 'Saklıkent Gorge', indirizzo: 'Saklıkent, Fethiye', biglietto: 'Roughly 5-10 €', gps: [36.4688, 29.4034], fonti: ['coord'] },
        { nome: 'Patara, ruins and beach', indirizzo: 'Gelemiş, Kaş', orari: '08:30-19:00 April to October (ticket office until 18:30), 08:30-17:30 November to March', biglietto: '15 €', web: 'turkishmuseums.com', gps: [36.2603, 29.3142], fonti: ['tm-patara', 'coord'] },
        { nome: 'Kaputaş', indirizzo: 'Kalkan-Kaş coast road', gps: [36.2292, 29.4492], nota: 'Steps down from the road and a small car park.', fonti: ['coord'] },
        { nome: 'Kekova and Simena castle', indirizzo: 'Kaleköy, departures from Kaş and Üçağız', orari: 'Castle: 08:30-19:00 April to October, 08:30-17:30 November to March', biglietto: 'Castle 4 €; boat with lunch 25-45 €, kayak 40-60 € (indicative)', web: 'turkishmuseums.com', gps: [36.1906, 29.8615], fonti: ['tm-simena', 'coord'] },
      ],
      mangiare: [
        { nome: 'Kaş tavernas', cosa: 'Meze made with yoghurt and herbs, grilled fish, octopus', indirizzo: 'Kaş centre', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked.", fonti: [] },
      ],
      dormire: 'Two nights in Kaş: guesthouses in the centre 45-80 €, hotels with a sea-view terrace 90-160 € (indicative). In July and August book early.',
      nota: "From Kaş the ferry to Kastellorizo, a Greek island, takes you out of Turkey: make sure your entry stamp is put in when you come back, as without it your entry is considered illegal. No night driving on the mountain roads of the coast.",
      costiNoti: ['Patara 15 €', 'Saklıkent 5-10 € (indicative)', 'Kekova by boat 25-45 € (indicative)'],
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Myra, Olympos and Antalya',
      paginaSito: '/destinazioni/turchia/antalya',
      racconto:
        "The last leg along the coast to Antalya, with a stop at Myra, with the rock tombs above the Roman theatre and the Church of St Nicholas in Demre, or at Olympos, with the ruins in the woods and the flames of the Chimaera, which are better after dark. Drop off the car at the airport or in town, and in the evening Kaleiçi: Hadrian's Gate, the Yivli Minaret and the Ottoman houses down to the old harbour. On the last day the archaeological museum is closed for rebuilding since July 2025, so the morning is for the Düden waterfalls that drop into the sea, or for Perge or Aspendos if you have more time. Then the airport, with direct flights to Italy in season or via Istanbul.",
      tratte: [
        { da: 'Kaş', a: 'Myra (Demre)', km: 45, minuti: 42 },
        { da: 'Myra', a: 'Olympos', km: 74, minuti: 71 },
        { da: 'Olympos', a: 'Antalya, Kaleiçi', km: 82, minuti: 78, nelMioViaggio: 'Kaş-Antalya about 3.5 hours' },
        { da: 'Kaleiçi', a: 'Lower Düden Waterfalls', km: 9, minuti: 13 },
        { da: 'Antalya, centre', a: 'Antalya Airport (AYT)', km: 17, minuti: 25, nelMioViaggio: '20-30 minutes' },
      ],
      luoghi: [
        { nome: 'Myra and the Church of St Nicholas', indirizzo: 'Demre, Antalya', orari: '08:30-19:00 April to October, 08:30-17:30 November to March', biglietto: 'Myra 13 €, Church of St Nicholas 17 €', web: 'turkishmuseums.com', gps: [36.2592, 29.9853], fonti: ['tm-myra', 'coord'] },
        { nome: 'Olympos and the Chimaera', indirizzo: 'Olympos and Çıralı, Kumluca', biglietto: 'Olympos 10 €', nota: 'The Chimaera is about half an hour uphill from Çıralı: closed shoes and a torch.', fonti: [] },
        { nome: "Kaleiçi and Hadrian's Gate", indirizzo: 'Antalya old town', biglietto: 'Free', gps: [36.8853, 30.7083], fonti: ['coord'] },
        { nome: 'Antalya Archaeological Museum', indirizzo: 'Konyaaltı Cd., Antalya', gps: [36.8856, 30.6797], nota: 'Closed for rebuilding since July 2025; at the end of 2026 it did not appear to have reopened: check on muze.gov.tr.', fonti: ['muze', 'coord'] },
        { nome: 'Lower Düden Waterfalls', indirizzo: 'Lara, Antalya', gps: [36.851, 30.7835], fonti: ['coord'] },
        { nome: 'Aspendos', indirizzo: 'Serik, Antalya', orari: '08:00-19:00 in summer, 08:00-17:00 November to April', biglietto: '15 €', web: 'turkishmuseums.com', gps: [36.9389, 31.1722], fonti: ['tm-aspendos', 'coord'] },
      ],
      mangiare: [
        { nome: 'Eateries in Kaleiçi and the harbour', cosa: "Piyaz, Antalya's bean salad with tahini, şiş köfte", indirizzo: 'Kaleiçi', stato: 'non-provato', avviso: "Area tip from the trip: no specific venue checked. In high season book dinner.", fonti: [] },
      ],
      dormire: 'Antalya, one night in a restored Ottoman house in Kaleiçi: 60-130 € (indicative).',
      nota: "When you return the car, check the full tank and the HGS charge. In high season the airport is crowded: arrive 2.5-3 hours before.",
      costiNoti: ['Myra 13 €, St Nicholas 17 €', 'Aspendos 15 €'],
    },
  ],
  mappa: {
    percorso: ['Istanbul', 'Göreme', 'Pamukkale', 'Aphrodisias', 'Selçuk', 'Fethiye', 'Kaş', 'Antalya'],
    legenda: 'Solid line: Istanbul-Cappadocia flight, night bus to Pamukkale, then by car from Denizli to Antalya along the Aegean and the Lycian coast.',
    notaTempi: "Road times estimated without traffic (OSRM on OpenStreetMap). Flight and ferry as a straight line, with the times from the trip. The Göreme-Pamukkale night bus takes 9-10 hours.",
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Museum Pass',
    titolo: 'Museum Pass: is it worth it?',
    occhiello: 'The maths before you leave',
    regola:
      "The Museum Pass Istanbul costs around 6,500 TL (about 118 € at the rate of 2 December 2026) and is valid for 5 days from the first entry: it covers Topkapı with the harem, the Archaeological Museums, the Hagia Sophia «history and experience» museum, Chora and the Mosaic Museum. It does not cover Hagia Sophia (galleries), the Basilica Cistern or the Galata Tower. The Museum Pass Cappadocia costs around 65 € for 3 days.",
    scenari: [
      { situazione: 'You do the itinerary as it is (Topkapı, Hagia Sophia, Cistern, Galata)', scelta: 'Single tickets: you would only use the pass for Topkapı' },
      { situazione: 'You add the Archaeological Museums, Chora and the Mosaic Museum', scelta: 'The pass starts to pay off: compare prices on muze.gov.tr' },
      { situazione: 'In Cappadocia you see Göreme, the Dark Church and Derinkuyu', scelta: 'Single tickets (39 €) against about 65 € for the pass' },
      { situazione: 'In Cappadocia you add Kaymaklı, Zelve and other museums', scelta: 'Do the maths: with 4-5 sites the pass comes close' },
    ],
    calcolo: [
      { voce: 'Topkapı with harem', senzaPass: 50, conPass: 0 },
      { voce: 'Museum Pass Istanbul', senzaPass: 0, conPass: 118 },
      { voce: 'Göreme Open-Air Museum', senzaPass: 20, conPass: 0 },
      { voce: 'Dark Church', senzaPass: 6, conPass: 0 },
      { voce: 'Derinkuyu', senzaPass: 13, conPass: 0 },
      { voce: 'Museum Pass Cappadocia', senzaPass: 0, conPass: 65 },
    ],
    calcoloTitolo: 'The maths on this itinerary (€)',
    esito: "On the basic itinerary single tickets cost 89 €, the two passes 183 €. The pass only pays off if you add quite a few museums; pass prices from 2026 guidebooks, to be rechecked on the official website.",
    fonti: ['muze', 'topkapi', 'muze-goreme', 'cambio'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: "For Italian citizens: a passport, or an Italian ID card (CIE) valid for travel abroad for those arriving by air or by sea, undamaged and with at least 5 months' remaining validity. The passport must have at least one blank page for stamps. With non-compliant documents entry is refused.", fonti: ['vs-tur'] },
        { voce: 'Visa', valore: 'For Italian citizens, not needed for tourism up to 90 days in any 180.', fonti: ['vs-tur'] },
        { voce: 'Stamps', valore: "Check your entry and exit stamps. Anyone who goes to a Greek island (Kastellorizo from Kaş) and comes back without a stamp is considered to have entered illegally: expulsion and a ban on re-entry.", fonti: ['vs-tur'] },
        { voce: 'EES and ETIAS', valore: "They do not apply to entry into Turkey. On returning to Italy, Italian citizens do not go through EES biometric registration; ETIAS is not yet active." },
        { voce: 'Customs', valore: "It is forbidden to buy coral, fossil fish and antiquities outside official channels: heavy fines.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Money, phone, power, time',
      righe: [
        { voce: 'Currency', valore: "Turkish lira (TRY). On 2 December 2026 1 € was worth 55.22 TRY. High inflation: prices in lira change from month to month. State museums, balloon flights and many hotels are priced in euros.", fonti: ['cambio', 'vs-tur'] },
        { voce: 'Payments', valore: "Cards almost everywhere. At the card terminal always choose to pay in lira, not in euros. Cash for markets, dolmuş, tips and public toilets." },
        { voce: 'Tips', valore: '5-10 % at restaurants if service is not included; a few dozen lira for porters and at the hammam.' },
        { voce: 'SIM', valore: "You buy one with your passport; foreign phones with a Turkish SIM must be registered so they are not blocked. Tourist eSIMs avoid the problem. Outside the EU: no «roam like at home» for Italian SIMs.", fonti: ['vs-tur'] },
        { voce: 'Power', valore: '230 V, type C and F sockets: Italian two-pin plugs fit, Italian three-pin in-line plugs do not.' },
        { voce: 'Time zone', valore: "UTC+3 all year round, with no daylight saving time: 2 hours ahead of Italy in winter, 1 hour from 28 March 2027.", fonti: ['vs-tur'] },
        { voce: 'Dialling codes', valore: 'From Italy +90; to call Italy 0039.', fonti: ['vs-tur'] },
        { voce: 'Climate', valore: "May-June and September-October are the best months. July-August over 35 °C in Pamukkale and Selçuk, crowded coast. In winter Cappadocia is under snow, more balloon flights are cancelled and the coast goes quiet. Ramadan 2027 roughly from 8 February to 9 March; the Bayram holidays fill buses and flights." },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Istanbul', valore: "Istanbulkart for the T1 tram, metro, funiculars and ferries; one card works for several people. Taxis only through an app (BiTaksi or Uber) and with the meter running." },
        { voce: 'Flights and buses', valore: 'Domestic flights are the most efficient way to travel; the big coach companies give good service, the trains less so.', fonti: ['vs-tur'] },
        { voce: 'Licence and car hire', valore: "For Italian citizens, the Italian driving licence is valid. Local insurance on hire cars has very low cover limits: ask for higher cover. One-way supplement Denizli-Antalya (roughly 50-150 €); HGS toll device usually included.", fonti: ['vs-tur'] },
        { voce: 'Rules', valore: "Alcohol: limit 0.5 g/l. Motorways are tolled. After an accident you must wait for the police. If you do not pay a fine on the spot your car may be impounded; for speeding or drink-driving your licence is withdrawn.", fonti: ['vs-tur'] },
        { voce: 'Roads', valore: "Frequent accidents in summer and reckless driving; at night in rural areas, farm vehicles without lights. No night driving on the mountain roads of the coast.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Health',
      righe: [
        { voce: 'Insurance', valore: "The European Health Insurance Card (the Italian tessera sanitaria) is not valid. Treatment must be paid for and can be very expensive: take a policy covering medical costs and repatriation. Private clinics are of a better standard than public hospitals.", fonti: ['vs-tur'] },
        { voce: 'Water and food', valore: "Tap water is not drinkable. Avoid minced meat and pre-packed salads.", fonti: ['vs-tur'] },
        { voce: 'Animals', valore: "Stray dogs everywhere: keep your distance. If bitten, go straight to hospital for rabies prophylaxis.", fonti: ['vs-tur'] },
        { voce: 'Vaccinations', valore: 'None compulsory for those arriving from Italy. Mosquito repellent on the Aegean.', fonti: ['vs-tur'] },
        { voce: 'Health numbers', valore: 'Emergencies 112 (in English too), complaints 184.', fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Safety and scams',
      righe: [
        { voce: 'General', valore: "Low crime, but you need to be careful in tourist areas, especially in Istanbul. Risk of terrorism: caution in crowded places, avoid demonstrations. The areas on the borders with Syria, Iraq and Iran and the south-eastern provinces, far from this itinerary, are advised against.", fonti: ['vs-tur'] },
        { voce: 'The bar', valore: "In Taksim and Sultanahmet a friendly stranger invites you for a drink, and the bill comes to hundreds of euros. Don't accept.", fonti: ['vs-tur'] },
        { voce: 'Other scams', valore: "The shoeshine man who drops his brush; taxis with the meter off or the banknote swap (200 for 20 lira); the «friend» who walks you to a carpet shop; restaurants without prices." },
        { voce: 'Activities', valore: "Balloon, quad bike, off-road, paragliding: check the operator's licence and insurance, and the weather.", fonti: ['vs-tur'] },
        { voce: 'Laws', valore: "Respect for the flag, Atatürk and the head of state; be careful with social media posts. No photos of military areas. Drugs: 1 to 2 years even for small quantities. Always carry your ID.", fonti: ['vs-tur'] },
        { voce: 'Nature', valore: "The whole country is at high seismic risk; in summer, wildfires on the Aegean and Mediterranean coasts.", fonti: ['vs-tur'] },
        { voce: 'Register your trip', valore: "For Italian travellers: on dovesiamonelmondo.it or with the Viaggiare Sicuri app.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Etiquette and variations',
      righe: [
        { voce: 'Mosques', valore: "Shoes off and carried in a bag, shoulders and legs covered, headscarf for women (available on loan). Outside prayer times." },
        { voce: 'Ramadan', valore: 'During the fast, avoid eating and drinking conspicuously in the street.' },
        { voce: '10 days', valore: 'Istanbul, Cappadocia, Kayseri-Izmir flight, Ephesus and Pamukkale, home from Izmir or Denizli. No sea.' },
        { voce: 'In reverse', valore: "Arrive in Antalya on a direct flight and finish in Istanbul: ideal in September-October." },
        { voce: 'By gulet', valore: 'Instead of days 12-14, 3-4 nights on a gulet between Fethiye and Olympos.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Single emergency number and ambulance', valore: '112', fonti: ['vs-tur'] },
      { voce: 'Police', valore: '155', fonti: ['vs-tur'] },
      { voce: 'Tourist police Istanbul', valore: '+90 212 528 53 69 · +90 212 527 45 03', fonti: ['vs-tur'] },
      { voce: 'Tourist police Antalya', valore: '+90 242 243 04 86', fonti: ['vs-tur'] },
      { voce: 'Tourist police Izmir', valore: '+90 232 417 37 85', fonti: ['vs-tur'] },
      { voce: 'Health complaints', valore: '184', fonti: ['vs-tur'] },
    ],
    ambasciata: [
      { nome: 'Consulate General of Italy in Istanbul', cosa: 'Istanbul and the Black Sea coast', indirizzo: 'Tom Tom Kaptan Sokak 5, 34433 Beyoğlu, Istanbul', telefono: '+90 212 243 1024 · +90 212 243 1025 · out-of-hours emergencies +90 555 458 5844 (in Italian) · consolatogenerale.istanbul@esteri.it', web: 'consistanbul.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
      { nome: 'Consulate of Italy in Izmir', cosa: 'Izmir, the Aegean and Mediterranean coasts and Cappadocia: covers Pamukkale, Ephesus, the Lycian coast and Antalya', indirizzo: 'Heris Tower, Akdeniz Mah., Fethi Bey Cd. 55, 35210 Konak, Izmir', telefono: '+90 232 463 6676 · out-of-hours emergencies +90 532 677 3273 · consolato.izmir@esteri.it', web: 'consizmir.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
      { nome: 'Embassy of Italy in Ankara', cosa: 'Ankara and the south-east', indirizzo: 'Atatürk Bulvarı 118, 06680 Kavaklıdere, Ankara', telefono: '+90 312 457 4200 · out-of-hours emergencies +90 532 374 8177 · ambasciata.ankara@esteri.it', web: 'ambankara.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
    ],
    ospedali: [
      { nome: 'American Hospital (Amerikan Hastanesi)', cosa: 'Istanbul, private, English-speaking staff', indirizzo: 'Güzelbahçe Sokak 20, Nişantaşı, Şişli', telefono: '+90 212 311 2190', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Balıklı Rum Hastanesi', cosa: 'Istanbul, private, English-speaking staff', telefono: '+90 212 664 2190', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Egemed Hospital', cosa: 'Aydın province, including Kuşadası, near Selçuk; private', telefono: '444 1081', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Lokman Hekim Hospital', cosa: 'Fethiye, private', telefono: '+90 256 612 6400', stato: 'non-provato', avviso: 'Number as given in the UK list: the 256 code is for Aydın, not Muğla. To be rechecked.', fonti: ['ukgov-tur'] },
      { nome: 'Anadolu Hastaneleri', cosa: 'Antalya, private, several branches', telefono: '444 91 12', stato: 'non-provato', fonti: ['ukgov-tur'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        { nome: 'Turkish state museums', cosa: 'Opening hours and tickets for Ephesus, Pamukkale, Göreme, Derinkuyu, Galata, Museum Pass', web: 'muze.gov.tr', stato: 'ufficiale', fonti: ['muze'] },
        { nome: 'National Palaces', cosa: 'Topkapı and Dolmabahçe', web: 'millisaraylar.gov.tr', stato: 'ufficiale', fonti: ['topkapi'] },
        { nome: 'Blue Mosque', cosa: 'Visiting hours', web: 'sultanahmetcami.org', stato: 'ufficiale', fonti: [] },
        { nome: 'AFAD', cosa: 'Earthquakes and emergencies', web: 'deprem.gov.tr', stato: 'ufficiale', fonti: ['vs-tur'] },
        { nome: 'TTOK, Touring and Automobile Club of Turkey', cosa: 'Assistance Mon-Fri 08:30-17:00', telefono: '+90 212 282 8140', web: 'turing.org.tr', stato: 'ufficiale', fonti: ['vs-tur'] },
      ],
    },
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Havaist', cosa: 'Bus from Istanbul Airport to Sultanahmet and Taksim', stato: 'non-provato', fonti: [] },
        { nome: 'Şehir Hatları', cosa: 'Istanbul public ferries, including the long Bosphorus one', stato: 'non-provato', fonti: [] },
        { nome: 'BiTaksi', cosa: "App for Istanbul's yellow taxis", stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Istanbul and back from Antalya' },
      { voce: 'Museums and sites', costo: '280-380 € per person', nota: 'Hagia Sophia, Topkapı, Cistern, Galata, Göreme, Derinkuyu, Pamukkale, Aphrodisias, Ephesus with the Terrace Houses, coastal sites' },
      { voce: 'Balloon flight', costo: '150-350 €', nota: 'indicative' },
      { voce: 'Domestic flight and night bus', costo: '60-125 €', nota: 'indicative' },
      { voce: 'Car for 8 days one-way, fuel and tolls', costo: '200-350 € each for two', nota: 'indicative; petrol 1.1-1.3 € per litre' },
      { voce: 'Accommodation', costo: '70-150 € per room per night' },
      { voce: 'Meals', costo: '25-45 € per day' },
      { voce: 'Boats and activities on the coast', costo: '60-200 €', nota: 'paragliding excluded' },
    ],
    nota: "Ballpark: 2,000-3,000 € per person for two, international flights excluded. The indicative figures come from the trip (October 2026) and should be rechecked: with inflation, prices in lira go up every month.",
    cambio: '1 € = 55.22 TRY (ECB, 2 December 2026). 1,000 TL is about 18 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ["Passport with 5 months' validity and a blank page (or an undamaged Italian ID card)", 'Italian driving licence', "Driver's credit card", 'Health insurance with repatriation', 'Balloon and night bus bookings'] },
    { gruppo: 'Clothes', voci: ['Headscarf and covering clothes for mosques', 'Jacket for dawn in Cappadocia', 'Comfortable shoes and hiking boots for the Lycian Way', 'Water shoes for Saklıkent', 'Swimsuit, hat and long-sleeved T-shirt for the boats'] },
    { gruppo: 'Useful', voci: ['Bag for your shoes (mosques, Pamukkale terraces)', 'Head torch for the Chimaera and the valleys at sunset', 'Sweatshirt for the night bus', 'Sun cream and sunglasses'] },
    { gruppo: 'Health', voci: ['Personal medicines', 'Anti-diarrhoea tablets', 'Insect repellent', 'Filter bottle or bottled water'] },
  ],
  lingua: {
    nome: 'Turkish',
    pronuncia: "Turkish is read as it is written. Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian, «ch» as in «church», «sh», «sc» and «sci» as in «shop», «gh» as the hard «g» of «go», «c» before e/i as in «church», «ü» and «ö» as in German, and the accent marks the stressed syllable. In written Turkish, «c» is the «j» of «jam», «ç» the «ch» of «church», «ş» the «sh» of «shop», «ğ» is not pronounced and lengthens the vowel before it, «ı» without a dot is a closed, muffled «i», «ö» and «ü» as in German, «j» like the French «j». In tourist areas people speak English.",
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello · hi', loc: 'mèr-ha-ba', scritto: 'Merhaba' },
        { it: 'Good morning', loc: 'gü-nai-dìn', scritto: 'Günaydın' },
        { it: 'Thank you', loc: 'te-shek-kǜr e-de-rìm', scritto: 'Teşekkür ederim' },
        { it: 'Thanks (informal)', loc: 'sa-ol', scritto: 'Sağ ol' },
        { it: 'Please', loc: 'lǜt-fen', scritto: 'Lütfen' },
        { it: 'Excuse me', loc: 'af-fe-dèr-si-nis', scritto: 'Affedersiniz' },
        { it: 'Yes · No', loc: 'e-vèt · ha-yìr', scritto: 'Evet · Hayır' },
        { it: 'Goodbye (said by the one leaving)', loc: 'ho-scia-kàl', scritto: 'Hoşça kal' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'How much is it?', loc: 'ne ka-dàr?', scritto: 'Ne kadar?' },
        { it: 'Too expensive', loc: 'chok pa-ha-lì', scritto: 'Çok pahalı' },
        { it: 'Where is…?', loc: '… ne-rè-de?', scritto: '… nerede?' },
        { it: 'The toilet', loc: 'tu-va-lèt', scritto: 'Tuvalet' },
        { it: 'Please turn on the meter', loc: 'tak-si-mè-tre-yi a-chìn lǜt-fen', scritto: 'Taksimetreyi açın lütfen' },
        { it: "I don't understand", loc: 'an-la-ma-dìm', scritto: 'Anlamadım' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'The bill, please', loc: 'he-sàp lǜt-fen', scritto: 'Hesap lütfen' },
        { it: 'Water', loc: 'sù', scritto: 'Su' },
        { it: 'Tea', loc: 'chai', scritto: 'Çay' },
        { it: 'Not spicy', loc: 'a-cì-siz', scritto: 'Acısız' },
        { it: 'Delicious', loc: 'chok ghü-zel', scritto: 'Çok güzel' },
        { it: 'Cheers!', loc: 'sce-re-fe!', scritto: 'Şerefe!' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'im-dàt!', scritto: 'İmdat!' },
        { it: 'Police', loc: 'po-lìs', scritto: 'Polis' },
        { it: 'Hospital', loc: 'has-ta-nè', scritto: 'Hastane' },
        { it: 'I need a doctor', loc: 'dok-to-ra i-hti-ya-cìm var', scritto: 'Doktora ihtiyacım var' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'bir', scritto: 'bir' },
    { it: '2', loc: 'iki', scritto: 'iki' },
    { it: '3', loc: 'ǜch', scritto: 'üç' },
    { it: '4', loc: 'dört', scritto: 'dört' },
    { it: '5', loc: 'besc', scritto: 'beş' },
    { it: '10', loc: 'on', scritto: 'on' },
    { it: '20', loc: 'yir-mì', scritto: 'yirmi' },
    { it: '50', loc: 'el-lì', scritto: 'elli' },
    { it: '100', loc: 'yüz', scritto: 'yüz' },
    { it: '1,000', loc: 'bin', scritto: 'bin' },
  ],
  pagineSito: [
    { titolo: 'The trip: Turkey in 16 days', path: '/viaggi/turchia-itinerario' },
    { titolo: 'Turkey, the country guide', path: '/destinazioni/turchia' },
    { titolo: 'Istanbul', path: '/destinazioni/turchia/istanbul' },
    { titolo: 'Cappadocia', path: '/destinazioni/turchia/cappadocia' },
    { titolo: 'Ephesus, Selçuk and Şirince', path: '/destinazioni/turchia/efeso' },
    { titolo: 'Lycian coast', path: '/destinazioni/turchia/costa-licia' },
  ],
  nonVerificato: [
    'Basilica Cistern: prices in lira from consistent unofficial sources; management disputed after the handover to the Foundations on 2 June 2026',
    'Museum Pass Istanbul (about 6,500 TL) and Museum Pass Cappadocia (about 65 €): from recent guidebooks, not from the official website',
    'Dark Church in Göreme: it is not clear whether it still has a separate ticket in 2026',
    'Antique Pool at Pamukkale: price in lira not found on an official source',
    "Long Bosphorus ferry: 10:35/15:00 timetable and price (about 320 TL return) from secondary sources; the operator's website blocks automated checks",
    'Balloon flight, domestic flight, night bus, transfers, taxi from the airport, Havaist, one-way car hire and petrol: indicative figures from the trip',
    'Aphrodisias (12 €) and Olympos (10 €): from the site pages, not rechecked on the official source on 2 Dec 2026',
    'Reopening of the Antalya Archaeological Museum: announced for the end of 2026, no date',
    'Public and private hospitals in Cappadocia, Denizli/Pamukkale and Kaş: the UK list does not include any; Lokman Hekim number in Fethiye with a doubtful area code',
    'Coordinates checked against the site pages: Nominatim was not responding on 2 December 2026',
    'Names of accommodation, restaurants, balloon operators and car hire companies: the trip does not record them',
  ],
  consultate: 'Consulted on 2 December 2026. State museum prices go up every year and prices in lira every month: before paying, always check the official source.',
  fonti: [
    { id: 'vs-tur', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Turkey country page (revised 21 Oct 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/TUR.json' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/TRY on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=TRY' },
    { id: 'muze', titolo: 'Turkish state museums (muze.gov.tr)', url: 'https://muze.gov.tr/' },
    { id: 'muze-efeso', titolo: 'muze.gov.tr, Ephesus', url: 'https://muze.gov.tr/muze-detay?SectionId=EFS01&DistId=EFS' },
    { id: 'muze-pamukkale', titolo: 'muze.gov.tr, Hierapolis-Pamukkale', url: 'https://muze.gov.tr/muze-detay?SectionId=PMK01&DistId=PMK' },
    { id: 'muze-goreme', titolo: 'muze.gov.tr, Göreme Open-Air Museum', url: 'https://muze.gov.tr/muze-detay?SectionId=GRM01&DistId=GRM' },
    { id: 'topkapi', titolo: 'National Palaces, Topkapı', url: 'https://www.millisaraylar.gov.tr/en/palaces/topkapi-palace' },
    { id: 'tm-aminta', titolo: 'Turkish Museums, Tomb of Amyntas', url: 'https://www.turkishmuseums.com/museum/detail/2177-mugla-amynthas-archaeological-site/2177/4' },
    { id: 'tm-kayakoy', titolo: 'Turkish Museums, Kayaköy', url: 'https://www.turkishmuseums.com/museum/detail/2187-mugla-kayakoy-archaeological-site/2187/4' },
    { id: 'tm-patara', titolo: 'Turkish Museums, Patara', url: 'https://www.turkishmuseums.com/museum/detail/1968-antalya-patara/1968/4' },
    { id: 'tm-simena', titolo: 'Turkish Museums, Simena', url: 'https://www.turkishmuseums.com/museum/detail/1972-antalya-simena-archeological-site/1972/4' },
    { id: 'tm-myra', titolo: 'Turkish Museums, Myra', url: 'https://www.turkishmuseums.com/museum/detail/1966-antalya-myra-archaeological-site/1966/4' },
    { id: 'tm-aspendos', titolo: 'Turkish Museums, Aspendos', url: 'https://www.turkishmuseums.com/museum/detail/1963-antalya-aspendos-archaeological-site/1963/4' },
    { id: 'ukgov-tur', titolo: 'UK Government, medical facilities in Turkey (revised 26 Jun 2024)', url: 'https://www.gov.uk/government/publications/turkey-list-of-medical-practitioners/list-of-medical-facilities-in-turkey' },
    { id: 'coord', titolo: "Coordinates: the site's destination pages, OpenStreetMap data", url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM on OpenStreetMap data', url: 'https://router.project-osrm.org' },
  ],
}
