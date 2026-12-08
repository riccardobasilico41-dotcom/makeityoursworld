import type { ContattoGuida, FonteGuida, Guida, RigaTabella } from '@/content/guide/types'
import { guidaEgittoCompleto as ec } from './egitto-completo'

/**
 * English translation of src/content/guide/egitto-mare-luxor-cairo.ts.
 *
 * PDF guide «Egypt in 11 days: Cairo, Luxor and the Red Sea». The story and prices come from
 * src/content/viaggi/71-egitto-mare-luxor-cairo.md, which checked them on 30 Oct 2026 against
 * the official ticket office egymonuments.com. Emergencies, embassy, consulates, entry and
 * safety: Viaggiare Sicuri (21 Jul 2026) and the British Foreign Office, consulted on 2 Nov 2026.
 *
 * The sections that are identical in the two Italian Egypt guides come from the English
 * egitto-completo.ts, imported and not modified: emergency numbers, embassy and consulates,
 * the two Cairo hospitals, the visa, customs, drones, photos, health and time zone rows,
 * the three shared contacts, phrasebook, numbers, language name, exchange rate, `consultate`
 * and the shared sources. The lookups below use its English titles, labels and names.
 *
 * Distances and times: OSRM router on OpenStreetMap data, free-flowing traffic.
 * Coordinates: OpenStreetMap (Photon geocoder).
 */

const riga = (sezione: string, voce: string): RigaTabella => {
  const r = ec.primaDiPartire.find((s) => s.titolo === sezione)?.righe.find((x) => x.voce === voce)
  if (!r) throw new Error(`Row missing in the Complete Egypt guide: ${sezione} / ${voce}`)
  return r
}

const contatto = (nome: string): ContattoGuida => {
  const c = ec.contatti.flatMap((g) => g.voci).find((x) => x.nome === nome)
  if (!c) throw new Error(`Contact missing in the Complete Egypt guide: ${nome}`)
  return c
}

const ospedale = (nome: string): ContattoGuida => {
  const o = ec.emergenze.ospedali.find((x) => x.nome === nome)
  if (!o) throw new Error(`Hospital missing in the Complete Egypt guide: ${nome}`)
  return o
}

const fonte = (id: string): FonteGuida => {
  const f = ec.fonti.find((x) => x.id === id)
  if (!f) throw new Error(`Source missing in the Complete Egypt guide: ${id}`)
  return f
}

export const guidaEgittoMare: Guida = {
  slug: 'egitto-mare-luxor-cairo',
  tripSlug: 'egitto-mare-luxor-cairo',
  paese: 'Egypt',
  titolo: 'Egypt: Cairo, Luxor and the Red Sea',
  sottotitolo: 'Eleven days: the pyramids and the Grand Egyptian Museum, the temples of Luxor, then the reef at Marsa Alam. Day by day, with site prices and useful contacts.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'We planned this trip with friends, independently: a domestic flight Cairo-Luxor, a driver to get down to the sea and a few local guides. The order matters: Cairo, which is the most tiring part, then Luxor by plane for the two days packed with archaeology, and finally the Red Sea. From the sea you fly back to Italy without going through Cairo again.',
    'Here you will find, for each day, roads and kilometres, site tickets at the official ticket office price, coordinates, then visa, money, common scams, emergency numbers, the Embassy in Cairo and the honorary consulates on the Red Sea.',
    'Prices for foreign tourists in Egypt have changed several times since 2024. The ones you find here are from the end of October 2026: before you leave, recheck them on egymonuments.com.',
  ],
  cosaInPiu: [
    'A page per day with kilometres, driving times, tickets and GPS coordinates',
    'Site prices from the official ticket office, with the conversion into euros',
    'The most common scams at Giza and Luxor and how to avoid them',
    'Visa, ID card with passport photos, limits on alcohol, drones and currency',
    'Emergency numbers, Embassy in Cairo, honorary consulates in Hurghada and Sharm, correspondent in Luxor, Italian Hospital',
    'Packing list and Egyptian Arabic phrasebook',
  ],
  tappe: [
    { nome: 'Cairo · Giza', gps: [29.97916, 31.13421], giorno: 'Days 1-4', etichetta: 'sinistra' },
    { nome: 'Saqqara', gps: [29.8712, 31.21657], giorno: 'Day 3', etichetta: 'destra' },
    { nome: 'Luxor', gps: [25.69953, 32.63907], giorno: 'Days 4-6', etichetta: 'sinistra' },
    { nome: 'Edfu', gps: [24.97722, 32.87249], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Marsa Alam', gps: [25.06999, 34.89382], giorno: 'Days 7-11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Cairo, night in Giza',
      paginaSito: '/destinazioni/egitto/cairo',
      racconto:
        'The first day was just for getting there. Visa at the counter before passport control (if you do not have the e-visa), then Uber or transfer to Giza: sleeping there saves two journeys in the traffic. If you arrive in the afternoon, a terrace overlooking the plateau and, if you like, the sound and light show at the Sphinx.',
      tratte: [{ da: 'Cairo Airport (CAI)', a: 'Giza, pyramids', km: 42, minuti: 46, mezzo: 'Uber or transfer', nelMioViaggio: '45-75 minutes depending on traffic' }],
      luoghi: [
        {
          nome: 'Cairo International Airport (CAI)',
          gps: [30.11405, 31.42455],
          nota: 'Visa on arrival at the counter before passport control. SIM or eSIM at the Vodafone and Orange desks in the arrivals hall.',
          fonti: ['osm', 'articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Giza, near the pyramids and the GEM. Indicative range from my article: guesthouse in Nazlet el-Semman €30-50, boutique hotel €70-120, Marriott Mena House for luxury.',
      costiNoti: ['Visa on arrival: $30', 'Uber airport-Giza: 300-500 EGP'],
    },
    {
      numero: 2,
      titolo: 'The Giza Pyramids and the Grand Egyptian Museum',
      paginaSito: '/destinazioni/egitto/piramidi',
      racconto:
        'The plateau opens at 7 and that is the right time: low light, and the coaches arrive after 9. We used the internal electric bus between the pyramids, the panoramic point and the Sphinx, to avoid the camel middlemen. After lunch the Grand Egyptian Museum, two kilometres away: the grand staircase of the pharaohs and Tutankhamun\'s entire burial treasure. You need three or four hours.',
      tratte: [{ da: 'Giza Pyramids', a: 'Grand Egyptian Museum', km: 6, minuti: 9, nelMioViaggio: 'about two kilometres as the crow flies' }],
      luoghi: [
        {
          nome: 'Giza Plateau',
          orari: 'Opens at 07:00',
          biglietto: '700 EGP; inside the Great Pyramid about 1,500 EGP extra',
          web: 'egymonuments.com',
          gps: [29.97916, 31.13421],
          nota: 'For camels and horses agree the total price, duration and route beforehand, or use the internal bus.',
          fonti: ['egymon', 'osm'],
        },
        {
          nome: 'Grand Egyptian Museum (GEM)',
          biglietto: '1,830 EGP (about $35) from 1 November 2026, only with online booking for a time slot',
          gps: [29.99458, 31.11907],
          fonti: ['articolo', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Giza.',
      costiNoti: ['Giza: 700 EGP', 'Great Pyramid: about 1,500 EGP', 'GEM: 1,830 EGP'],
    },
    {
      numero: 3,
      titolo: 'Saqqara, Dahshur, Khan el-Khalili',
      paginaSito: '/destinazioni/egitto/piramidi',
      racconto:
        'The day that best explains the pyramids. At Saqqara the Step Pyramid of Djoser and the mastabas with reliefs of daily life; at Dahshur the Bent Pyramid with its mistaken angle and the Red Pyramid, where you go down inside with few people around. Car with driver booked through the hotel. In the evening Khan el-Khalili, tea at El Fishawy café and koshari for dinner.',
      tratte: [
        { da: 'Giza', a: 'Saqqara (Djoser)', km: 20, minuti: 29 },
        { da: 'Saqqara', a: 'Dahshur (Red Pyramid)', km: 11, minuti: 23, nelMioViaggio: 'half an hour' },
        { da: 'Dahshur', a: 'Khan el-Khalili', km: 43, minuti: 38 },
      ],
      luoghi: [
        { nome: 'Saqqara, Pyramid of Djoser', biglietto: '600 EGP', gps: [29.8712, 31.21657], fonti: ['egymon', 'osm'] },
        { nome: 'Dahshur, Red Pyramid and Bent Pyramid', biglietto: '200 EGP', gps: [29.80855, 31.20624], fonti: ['egymon', 'osm'] },
        { nome: 'Khan el-Khalili', gps: [30.04774, 31.26151], nota: 'Always haggle, starting from a third of the asking price.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Giza or Cairo.',
      costiNoti: ['Driver for Saqqara and Dahshur: $30-50 per car'],
    },
    {
      numero: 4,
      titolo: 'Islamic Cairo, flight to Luxor',
      paginaSito: '/destinazioni/egitto/cairo',
      racconto:
        'In the morning the Citadel of Saladin with the Mosque of Muhammad Ali and the view over the city, below it the Mosque of Sultan Hassan and al-Muizz Street. If you prefer Coptic Cairo, take the metro to Mar Girgis. In the afternoon an hour\'s flight to Luxor, in time for Luxor Temple at sunset with the lights on.',
      tratte: [
        { da: 'Citadel', a: 'Cairo Airport', km: 23, minuti: 27 },
        { da: 'Cairo (CAI)', a: 'Luxor (LXR)', km: 510, minuti: 60, mezzo: 'EgyptAir flight', nelMioViaggio: 'one hour' },
        { da: 'Luxor Airport', a: 'Luxor Temple', km: 9, minuti: 11 },
      ],
      luoghi: [
        { nome: 'Citadel of Saladin', biglietto: '550 EGP', gps: [30.0293, 31.26158], nota: 'Headscarf for women in the mosques; shoulders and knees covered for everyone.', fonti: ['egymon', 'osm'] },
        { nome: 'Luxor Temple', orari: 'Open until the evening', biglietto: '500 EGP', gps: [25.69953, 32.63907], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor, East Bank on the Nile (€60-110 in the mid range from my article) or a guesthouse on the West Bank.',
      costiNoti: ['Flight Cairo-Luxor: €60-120 booked in good time'],
      nota: 'Alternative to flying: the Abela Trains sleeper train with berths (abelatrains.com), 10-11 hours, $110-125 per person in a double.',
    },
    {
      numero: 5,
      titolo: 'West Bank: Valley of the Kings and Hatshepsut',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'At dawn, because of the heat and the crowds. The Valley of the Kings with three tombs on the basic ticket; Tutankhamun and Seti I are paid separately at the entrance. Then the Temple of Hatshepsut at Deir el-Bahari and the Colossi of Memnon; if you still have energy, add Medinet Habu, with the best-preserved colours. At sunset the public ferry to the East Bank.',
      tratte: [{ da: 'Luxor Temple (East Bank)', a: 'Valley of the Kings', km: 17, minuti: 25, mezzo: 'car with driver' }],
      luoghi: [
        { nome: 'Valley of the Kings', biglietto: '750 EGP with 3 tombs; Tutankhamun about 700 EGP, Seti I about 2,000 EGP', gps: [25.74049, 32.60176], nota: 'Tickets for Tutankhamun and Seti I are bought at the valley entrance. A licensed guide knows which tombs are open that day.', fonti: ['egymon', 'articolo', 'osm'] },
        { nome: 'Temple of Hatshepsut (Deir el-Bahari)', biglietto: '440 EGP', gps: [25.73784, 32.60767], fonti: ['egymon', 'osm'] },
        { nome: 'Colossi of Memnon', gps: [25.72049, 32.61044], fonti: ['osm'] },
        { nome: 'Medinet Habu', biglietto: '220 EGP', gps: [25.71768, 32.60224], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor.',
      costiNoti: ['Car with driver for the West Bank: $25-40'],
    },
    {
      numero: 6,
      titolo: 'Hot-air balloon, Karnak and the Nile',
      paginaSito: '/destinazioni/egitto/luxor',
      racconto:
        'Alarm at 4 for the hot-air balloon: 40-60 minutes over temples and sugar cane fields. Choose a reputable company, not the cheapest; in strong wind the flight is cancelled and refunded. Then Karnak, with the hypostyle hall of 134 columns, two or three hours in the morning. In the afternoon a felucca on the Nile or the Luxor Museum.',
      tratte: [{ da: 'Luxor Temple', a: 'Karnak', km: 3, minuti: 4, nelMioViaggio: 'on foot or by Uber' }],
      luoghi: [
        { nome: 'Karnak', biglietto: '600 EGP', gps: [25.71969, 32.65273], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Luxor.',
      costiNoti: ['Hot-air balloon: $50-100 per person with transfer', 'Felucca: price per boat, to be agreed beforehand'],
    },
    {
      numero: 7,
      titolo: 'From Luxor to the Red Sea, via Edfu',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'Departure in the morning with the driver. A one-hour stop at Edfu, the Temple of Horus, the best preserved in Egypt, then the Eastern Desert to reach the sea in the early afternoon. The rest of the day on the beach: after six days of sites, the first swim on the reef. If you chose Hurghada, you go via Qena, about four hours without major stops.',
      tratte: [
        { da: 'Luxor', a: 'Edfu', km: 111, minuti: 82 },
        { da: 'Edfu', a: 'Marsa Alam', km: 225, minuti: 247, nelMioViaggio: '4-4.5 hours in all' },
      ],
      luoghi: [
        { nome: 'Temple of Horus at Edfu', biglietto: '550 EGP', gps: [24.97722, 32.87249], fonti: ['egymon', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Marsa Alam, resort with a reef in front (€70-130 per room in the mid range from my article).',
      costiNoti: ['Private car Luxor-Marsa Alam: $100-150 per vehicle (to Hurghada $70-120)'],
      nota: 'There are checkpoints along the road: keep your passport to hand. Viaggiare Sicuri asks you not to travel by car at night.',
    },
    {
      numero: 8,
      titolo: 'The reef from the shore, Abu Dabbab',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'First full day at the sea. Almost all the resorts in Marsa Alam have a jetty out onto the reef: mask and fins are enough. Abu Dabbab Bay, with turtles on the seagrass and, with luck, the dugong, is best done early in the morning, before the boats. If you have never dived, you can do a try dive with a dive centre.',
      tratte: [{ da: 'Marsa Alam', a: 'Abu Dabbab', km: 36, minuti: 29 }],
      luoghi: [
        { nome: 'Abu Dabbab Bay', biglietto: 'Entry for non-guests roughly $10-20 (no official source)', gps: [25.34314, 34.79354], fonti: ['osm', 'articolo'] },
      ],
      mangiare: [],
      dormire: 'Marsa Alam.',
      costiNoti: ['Try dive: $60-90'],
      nota: 'Reef-safe sunscreen and a lycra T-shirt: on the reef you get sunburnt in an hour.',
    },
    {
      numero: 9,
      titolo: 'By boat: Dolphin House or diving',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'A day on a boat to Dolphin House (Samadai), the horseshoe reef of the spinner dolphins, with limited numbers: you watch them in the water without chasing them. If you are certified, you do two dives, Elphinstone for the oceanic whitetip sharks from October to December or the calmer reefs. From Hurghada you go to the Giftun islands instead.',
      tratte: [],
      senzaStrada: 'Boat trip from the harbour or from the dive centre\'s jetty.',
      luoghi: [],
      mangiare: [],
      dormire: 'Marsa Alam.',
      costiNoti: ['Dolphin House with lunch: $40-60', 'Two boat dives: $70-110, equipment extra'],
      nota: 'Before diving, ask the dive centre where the nearest hyperbaric chamber is and how it handles emergencies: Viaggiare Sicuri recommends it.',
    },
    {
      numero: 10,
      titolo: 'Wadi el Gemal or a free day',
      paginaSito: '/destinazioni/egitto/mar-rosso',
      racconto:
        'The last full day depends on how much energy you have left. Wadi el Gemal park combines desert, mangroves and the bay of Sharm el Luli, with the clearest water on the coast. Alternatively, the desert at sunset with a Bedouin dinner, or a day on the beach.',
      tratte: [{ da: 'Marsa Alam', a: 'Sharm el Luli', km: 68, minuti: 50 }],
      luoghi: [
        { nome: 'Sharm el Luli (Wadi el Gemal)', gps: [24.55423, 35.14554], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Marsa Alam.',
      costiNoti: ['Wadi el Gemal and Sharm el Luli: $35-60', 'Bedouin dinner: $30-50'],
      nota: 'Go into the desert only with operators: Viaggiare Sicuri advises against non-tourist areas and reports unexploded mines in the hinterland of the coast.',
    },
    {
      numero: 11,
      titolo: 'Going home',
      racconto: 'Transfer to Marsa Alam (or Hurghada) airport and direct flight to Italy.',
      tratte: [{ da: 'Marsa Alam', a: 'Marsa Alam Airport (RMF)', km: 68, minuti: 52 }],
      luoghi: [{ nome: 'Marsa Alam Airport (RMF)', gps: [25.55673, 34.58622], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Arrive 3 hours early: there are two rounds of checks. Shells, coral and sand are confiscated. Spend your last pounds: they cannot be exchanged outside Egypt.',
    },
  ],
  mappa: {
    percorso: ['Cairo', 'Saqqara', 'Luxor', 'Edfu', 'Marsa Alam'],
    legenda: 'Cairo-Luxor by air, then by road from Luxor to Edfu and across the desert to Marsa Alam. Coastlines and the Nile not drawn.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). In Cairo traffic can double them.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'ID document', valore: 'Passport with at least 6 months\' validity on arrival. For Italian citizens travelling as tourists only, the electronic identity card (CIE) valid for travel abroad is also accepted, with more than 6 months remaining and two passport photos: without photos, no visa. A CIE extended with the paper slip (cedolino) and the ATe form are not accepted.', fonti: ['vs'] },
        riga('Documents, entry and permits', 'Visa'),
        riga('Documents, entry and permits', 'Customs'),
        riga('Documents, entry and permits', 'Drones'),
        { voce: 'Insurance', valore: 'Recommended, with medical expenses and repatriation: private clinics are very expensive.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Egyptian pound (EGP), about 58-62 EGP to the euro in October 2026: 600 EGP is about €10. Many tourist prices are in dollars.', fonti: ['articolo'] },
        { voce: 'Tickets', valore: 'The ticket offices at state-run sites accept cards only; tickets can also be bought on egymonuments.com.', fonti: ['articolo', 'egymon'] },
        { voce: 'Cash', valore: 'Small notes for taxis, tips, toilets, water and markets: the change is often «not available».' },
        { voce: 'Tips', valore: 'Roughly 10-20 EGP for toilets and small services, 50-100 EGP a day for the driver, 100-200 EGP a day for a guide.', fonti: ['articolo'] },
      ],
    },
    {
      titolo: 'Common scams',
      righe: [
        { voce: 'Camels at Giza', valore: 'A low price to get on and triple to get off: agree the total, duration and route beforehand.' },
        { voce: '«It\'s closed»', valore: 'Whoever stops your taxi before the entrance saying the site is closed wants to take you to his stable. The official entrance is open.' },
        { voce: 'Fake guides', valore: 'Real guides have a Ministry badge: better to book them in advance.' },
        { voce: 'Shops and gifts', valore: 'Say no straight away to «free» visits to papyrus and perfume shops; give back the «gift» bracelet or scarab at once.' },
        { voce: 'Guards in the tombs', valore: 'They offer the forbidden photo or the closed corner, then ask for a tip, sometimes threatening a fine.' },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Overall picture', valore: 'Stable situation and little petty crime in the tourist areas, but high alert. No demonstrations, no political statements, including on social media: if you are stopped, the police can check your phone.', fonti: ['vs'] },
        riga('Safety and health', 'Photos'),
        { voce: 'Roads', valore: 'Do not travel by car or coach at night; only licensed drivers and operators.', fonti: ['vs'] },
        { voce: 'Areas to avoid', valore: 'Sinai outside the Sharm resorts and Saint Catherine\'s Monastery, the borders with Libya, Sudan and Gaza, the desert off the tourist routes.', fonti: ['vs'] },
        riga('Safety and health', 'Health'),
        { voce: 'Clothing', valore: 'Shoulders and knees covered in Cairo, in the mosques and in the villages; swimsuit only in the resorts.' },
        riga('Safety and health', 'Time zone'),
      ],
    },
  ],
  emergenze: {
    numeri: ec.emergenze.numeri,
    ambasciata: ec.emergenze.ambasciata,
    ospedali: [
      ospedale('Ospedale Italiano Umberto I'),
      ospedale('Abbassia Fever Hospital'),
      { nome: 'Luxor and Marsa Alam', cosa: 'No hospital with a verified number', stato: 'ufficiale', avviso: 'Ask your resort or call 123. For divers: check the nearest hyperbaric chamber in advance.', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Tickets, visas, transport',
      voci: [
        contatto('Egypt Monuments'),
        contatto('Visa2Egypt'),
        { nome: 'EgyptAir', cosa: 'Domestic flights. Cairo office', telefono: '+20 2 2393 0381 · +20 2 2393 2836', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Abela Trains', cosa: 'Cairo-Luxor sleeper train with berths', web: 'abelatrains.com', stato: 'non-provato', fonti: ['articolo'] },
        contatto('Uber · Careem'),
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'International flights' },
      { voce: 'Visa', costo: '$30' },
      { voce: 'Site tickets', costo: '€120-160', nota: 'plus €55-60 with Seti I and the inside of Khufu\'s pyramid' },
      { voce: 'Flight Cairo-Luxor', costo: '€60-120' },
      { voce: 'Drivers and transfers', costo: '€60-100', nota: 'per person, for two' },
      { voce: 'Accommodation in Cairo and Luxor', costo: '€50-90', nota: 'per room per night' },
      { voce: 'Beach resort', costo: '€70-130', nota: 'per night, all-inclusive' },
      { voce: 'Hot-air balloon', costo: '$50-100' },
      { voce: 'Boat trips and diving', costo: '€120-250' },
      { voce: 'Meals outside the resort', costo: '€10-25', nota: 'per day' },
      { voce: 'Tips', costo: '€40-70', nota: 'whole trip' },
      { voce: 'SIM or eSIM' },
    ],
    nota: 'Indicative figures from October 2026, from my article. In total, €1,100-1,700 per person for two travelling together, international flights excluded.',
    cambio: ec.budget.cambio,
    cambioFonti: ['articolo'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Passport with 6 months\' validity (or Italian CIE + 2 passport photos)', '$30 in cash for the visa', 'GEM ticket booked', 'Photocopy of your passport', 'Health insurance', 'Credit card', 'Small notes'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Long trousers and long-sleeved tops', 'Scarf for the mosques', 'Hat and sunglasses', 'Comfortable closed shoes', 'Sweatshirt for the dawn balloon flight', 'Swimsuit and lycra T-shirt', 'Shorty wetsuit if you go between December and March'],
    },
    {
      gruppo: 'Health and tech',
      voci: ['Mosquito repellent', 'Reef-safe sunscreen', 'Anti-diarrhoea tablets and rehydration salts', 'Mask and fins', 'Power bank', 'No drone'],
    },
  ],
  lingua: {
    nome: ec.lingua.nome,
    pronuncia: 'In Egyptian Arabic «g» is hard (gamal, camel) and «q» often becomes a pause. «kh» like the Spanish jota (the «ch» in Scottish «loch»). English is spoken in tourist places, and in Sharm Italian too.',
  },
  frasario: ec.frasario,
  numeri: ec.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/egitto-mare-luxor-cairo' },
    { titolo: 'Egypt, the country page', path: '/destinazioni/egitto' },
    { titolo: 'Cairo', path: '/destinazioni/egitto/cairo' },
    { titolo: 'The pyramids', path: '/destinazioni/egitto/piramidi' },
    { titolo: 'Luxor', path: '/destinazioni/egitto/luxor' },
    { titolo: 'The Red Sea', path: '/destinazioni/egitto/mar-rosso' },
  ],
  consultate: ec.consultate,
  nonVerificato: [
    'Prices for Tutankhamun, Seti I and the inside of Khufu\'s pyramid: they are not on the online ticket office, figures from 2026 guidebooks',
    'Cost of the e-visa ($25 or $30, sources disagree)',
    'Entry to Abu Dabbab for non-guests',
    'Site opening hours other than the Giza opening time',
    'Hospitals with a phone number in Luxor and on the Red Sea; location of the hyperbaric chambers',
    'Prices of balloons, boats and diving: indicative',
    'Hotel names: not noted',
  ],
  fonti: [
    fonte('vs'),
    fonte('uk'),
    fonte('egymon'),
    { id: 'articolo', titolo: 'Make It Yours World, Egypt in 11 days (checks of 30 Oct 2026: GEM, visa, Abela Trains)', url: 'https://makeityoursworld.vercel.app/viaggi/egitto-mare-luxor-cairo' },
    fonte('osm'),
    fonte('osrm'),
  ],
}
