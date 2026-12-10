import type { Guida } from '@/content/guide/types'
import { guidaMalesiaSingapore as ms } from './malesia-singapore'

/**
 * English translation of src/content/guide/borneo-itinerario.ts.
 *
 * PDF guide «Borneo (Sabah)». The story comes from src/content/viaggi/20-borneo-itinerario.md
 * (12 days with friends, independently, with lodges and permits booked months in advance).
 * The country parts (entry, MDAC, emergencies, embassy, Malay phrasebook) are those of the
 * Malaysia and Singapore guide (the English translation in ./malesia-singapore), from Viaggiare
 * Sicuri (Malaysia country page, updated 23 Oct 2026), which here adds the ESSZone security zone
 * on the east coast of Sabah.
 * Permits, tickets and opening hours not checked: the guide refers to the official websites.
 *
 * The filters below use the English strings of ./malesia-singapore ('Singapore…',
 * 'Kuala Lumpur police…', 'MDAC', 'Tourism Malaysia') and select the same entries as the
 * Italian original.
 *
 * Road distances: OSRM on OpenStreetMap. Flight and boat: straight-line distance.
 * Coordinates: src/content/mappe/coordinate.ts (OpenStreetMap).
 */

export const guidaBorneo: Guida = {
  slug: 'borneo-itinerario',
  tripSlug: 'borneo-itinerario',
  paese: 'Malaysian Borneo (Sabah)',
  titolo: 'Borneo',
  sottotitolo: 'Kinabalu at dawn, the orangutans of Sepilok, the Kinabatangan river and the dives of Mabul and Sipadan. Twelve days in Sabah.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'I did this trip around Sabah with friends, independently, but with lodges and permits booked months ahead: the summit of Kinabalu, Sepilok, three days on the Kinabatangan and diving between Mabul and Sipadan.',
    'It is a trip you decide almost entirely at home: the Kinabalu permit with the Laban Rata mountain hut, the lodge on the river, the resort on Mabul and the day permit for Sipadan. This guide lays out distances, coordinates, the safety rules of the east coast, emergency numbers and official contacts.',
    'I rechecked rules and contacts in November 2026. I could not verify the permit fees on the official sources: I do not give them and I tell you where to look.',
  ],
  cosaInPiu: [
    'A page for every day with distances, times, GPS coordinates and a QR code to the site page',
    'The permits to request months ahead: Kinabalu, Sipadan',
    'The ESSZone security zone on the east coast: what the Farnesina (Italian Foreign Ministry) recommends',
    'MDAC, Sabah passport control, embassy in Kuala Lumpur, emergency numbers',
    'Basic Malay phrasebook',
  ],
  tappe: [
    { nome: 'Kota Kinabalu', gps: [5.97801, 116.0729], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Kinabalu', gps: [6.07507, 116.5587], giorno: 'Days 2-4', etichetta: 'sopra' },
    { nome: 'Sepilok · Sandakan', gps: [5.83913, 118.11586], giorno: 'Days 5-6', etichetta: 'destra' },
    { nome: 'Kinabatangan', gps: [5.50973, 118.28699], giorno: 'Days 6-8', etichetta: 'destra' },
    { nome: 'Semporna', gps: [4.47908, 118.42977], giorno: 'Day 8 · Day 11', etichetta: 'sinistra' },
    { nome: 'Sipadan · Mabul', gps: [4.11483, 118.62882], giorno: 'Days 9-11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Kota Kinabalu',
      paginaSito: '/destinazioni/borneo/kota-kinabalu',
      racconto:
        'We flew in from Kuala Lumpur, about two and a half hours; at the airport there is Sabah\'s own passport control even if you arrive from the peninsula. The first day: seafront, fish market and sunset. Dinner at the Filipino Market, with the fish chosen at the stall and grilled on the spot. It is also the day to stock up on cash: further on, cash machines become scarce.',
      tratte: [],
      senzaStrada: 'Domestic flight from Kuala Lumpur.',
      luoghi: [],
      mangiare: [
        { nome: 'Filipino Market', cosa: 'Grilled fish chosen at the stall', indirizzo: 'Kota Kinabalu seafront', stato: 'usato', fonti: [] },
      ],
      dormire: 'Kota Kinabalu.',
    },
    {
      numero: 2,
      titolo: 'To Kinabalu Park',
      paginaSito: '/destinazioni/borneo/kota-kinabalu',
      racconto:
        'Transfer to Kundasang or inside the park, about two hours: you sleep at altitude so as to be at Timpohon Gate at dawn. An easy afternoon in Kinabalu Park, a UNESCO World Heritage Site, on the lower trails and in the botanical garden, to start getting used to the altitude.',
      tratte: [{ da: 'Kota Kinabalu', a: 'Kinabalu Park', km: 92, minuti: 81, nelMioViaggio: 'about 2 hours' }],
      luoghi: [
        {
          nome: 'Kinabalu Park',
          indirizzo: 'Kundasang-Ranau, Sabah',
          web: 'sabahparks.org.my',
          gps: [6.07507, 116.5587],
          nota: 'Entry, climbing permit, compulsory guide and mountain hut: check the fees with Sabah Parks.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kundasang or inside the park.',
    },
    {
      numero: 3,
      titolo: 'Kinabalu, the climb to Laban Rata',
      paginaSito: '/esperienze/borneo/monte-kinabalu',
      racconto:
        'We set off from Timpohon Gate, at 1,866 metres, with the compulsory guide: six kilometres almost entirely of uneven steps through the rainforest. Early afternoon at Laban Rata, 3,270 metres. Early dinner and in bed by eight, which few people manage at that altitude.',
      tratte: [],
      senzaStrada: 'On foot, about 6 km from Timpohon Gate to Laban Rata.',
      luoghi: [],
      mangiare: [],
      dormire: 'Laban Rata mountain hut, 3,270 m.',
    },
    {
      numero: 4,
      titolo: 'Summit at dawn and descent',
      paginaSito: '/esperienze/borneo/monte-kinabalu',
      racconto:
        'Wake-up at half past one and out in the dark onto the granite plateau, with the fixed rope and the line of head torches above and below. In little more than twenty-four hours you go from under two thousand to over four thousand metres: a headache is normal. At the summit, at 4,095 metres, the sky turns orange with the clouds below you. The descent is done all in one day and is hard on the knees; then the transfer towards Sandakan.',
      tratte: [{ da: 'Kinabalu Park', a: 'Sepilok', km: 250, minuti: 217 }],
      luoghi: [],
      mangiare: [],
      dormire: 'Sepilok or Sandakan.',
      nota: 'Poles for the descent, head torch, gloves for the rope and a warm layer: at the summit before dawn it is cold.',
    },
    {
      numero: 5,
      titolo: 'Sepilok: orangutans and sun bears',
      paginaSito: '/esperienze/borneo/sepilok-oranghi',
      racconto:
        'In the morning the Sepilok Orangutan Rehabilitation Centre for the first feeding; in the afternoon the second one, because in some seasons the forest has enough fruit and hardly any turn up. In between the sun bear centre, two hundred metres away, and the Rainforest Discovery Centre with its canopy walkway. Backpacks closed: the macaques snatch bottles and bags.',
      tratte: [],
      senzaStrada: 'All on foot between the three centres.',
      luoghi: [
        {
          nome: 'Sepilok Orangutan Rehabilitation Centre',
          indirizzo: 'Sepilok, Sandakan',
          gps: [5.86497, 117.94878],
          nota: 'Check feeding times and tickets beforehand: I could not consult the official website.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Sepilok.',
    },
    {
      numero: 6,
      titolo: 'Sandakan Memorial Park and the Kinabatangan',
      paginaSito: '/destinazioni/borneo/kinabatangan',
      racconto:
        'In the morning the Sandakan Memorial Park, on the site of the Japanese prison camp from which the death marches to Ranau set off in 1945: of about two thousand four hundred Allied prisoners, six survived. In the afternoon about two hours by road to Sukau or Bilit, the boat to the lodge and the first trip out at sunset.',
      tratte: [{ da: 'Sandakan', a: 'Kinabatangan', km: 129, minuti: 122, nelMioViaggio: 'about 2 hours plus the boat' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Lodge on the Kinabatangan (name not noted).',
    },
    {
      numero: 7,
      titolo: 'Kinabatangan, the day on the river',
      paginaSito: '/esperienze/borneo/crociera-kinabatangan',
      racconto:
        'A trip out at dawn with the mist on the water, one at sunset and a night trip with torches. Proboscis monkeys, hornbills, macaques, crocodiles and, with luck, a wild orangutan. Then the boat turns into a tributary and behind the strip of forest oil palms appear as far as the horizon: that is why the animals are all there. Binoculars are worth more than any lens.',
      tratte: [],
      senzaStrada: 'Boat trips from the lodge.',
      luoghi: [
        {
          nome: 'Kinabatangan river',
          indirizzo: 'Sukau and Bilit, Sabah',
          gps: [5.50332, 118.20832],
          nota: 'The boat trips are organised by the lodge.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lodge on the Kinabatangan.',
    },
    {
      numero: 8,
      titolo: 'Last dawn on the river and on to Semporna',
      paginaSito: '/destinazioni/borneo/semporna-sipadan',
      racconto:
        'Last trip out at dawn: every outing is a lottery. Alternatively, the trek behind the lodge or the Gomantong Caves, with millions of bats and the swiftlet nests. In the afternoon the long transfer to Semporna and the boat to Mabul, about 45 minutes.',
      tratte: [
        { da: 'Kinabatangan', a: 'Semporna', km: 226, minuti: 202 },
        { da: 'Semporna', a: 'Mabul', km: 40, minuti: 45, mezzo: 'boat (straight-line distance)' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Resort on Mabul.',
    },
    {
      numero: 9,
      titolo: 'Mabul and Kapalai: muck diving',
      paginaSito: '/destinazioni/borneo/semporna-sipadan',
      racconto:
        'First day of diving around Mabul and Kapalai, shallow sandy bottoms among the best in the world for muck diving: pygmy seahorses, mimic octopuses, nudibranchs, frogfish. Around the stilt houses, fifty metres from the resorts, live the Bajau Laut, often without citizenship of any state.',
      tratte: [],
      senzaStrada: 'Resort boats.',
      luoghi: [],
      mangiare: [],
      dormire: 'Mabul.',
    },
    {
      numero: 10,
      titolo: 'Sipadan',
      paginaSito: '/esperienze/borneo/diving-sipadan',
      racconto:
        'The day the whole trip is built around, if the permit has come through: the operator\'s rotation rewards long stays, which is why we spent more nights on Mabul. A wall dropping into the bottomless blue, the school of barracuda spiralling, turtles everywhere. The permit is valid for three dives during the day. You cannot sleep on the island: the facilities were removed in 2004.',
      tratte: [],
      senzaStrada: 'Dive centre boat from Mabul.',
      luoghi: [
        {
          nome: 'Sipadan',
          indirizzo: 'Celebes Sea, off Semporna',
          web: 'sabahparks.org.my',
          gps: [4.11483, 118.62882],
          nota: 'Limited daily permits, allocated through licensed dive centres. Check the fee with Sabah Parks.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Mabul.',
    },
    {
      numero: 11,
      titolo: 'Last dives or Bohey Dulang',
      paginaSito: '/destinazioni/borneo/semporna-sipadan',
      racconto:
        'Second day of diving. Those who do not dive climb Bohey Dulang, a crater with a steep trail above the lagoon and one of the best views in Sabah. In the afternoon back to Semporna and a last fish dinner on the seafront.',
      tratte: [{ da: 'Mabul', a: 'Semporna', km: 40, minuti: 45, mezzo: 'boat (straight-line distance)' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Semporna.',
    },
    {
      numero: 12,
      titolo: 'Tawau and home',
      paginaSito: '/viaggi/borneo-itinerario',
      racconto: 'About an hour and a half by road to Tawau, then the flight to Kota Kinabalu or straight to Kuala Lumpur.',
      tratte: [{ da: 'Semporna', a: 'Tawau', km: 99, minuti: 89, nelMioViaggio: 'about an hour and a half' }],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Kota Kinabalu', 'Kinabalu', 'Sepilok', 'Kinabatangan', 'Semporna', 'Sipadan'],
    legenda: 'Solid line: the road route from Kota Kinabalu to the east coast, then the boat to Mabul and Sipadan.',
    notaTempi: 'Road times estimated without traffic (OSRM on OpenStreetMap). Boat trips are straight-line distances, with the time from the diary.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Permits',
    titolo: 'The permits to request months ahead',
    occhiello: 'The first decision',
    regola:
      'In Sabah the best things have limited numbers. For Kinabalu you need the climbing permit, the compulsory guide and a place in the Laban Rata mountain hut; for Sipadan there is a limited number of permits per day, allocated in rotation by licensed dive centres. The lodge on the Kinabatangan and the resort on Mabul are booked together, months in advance.',
    scenari: [
      { situazione: 'You want the Kinabalu summit', scelta: 'Book permit, guide and hut together: no place at Laban Rata, no summit' },
      { situazione: 'You want Sipadan', scelta: 'Stay more nights on Mabul: the permit rotation rewards long stays' },
      { situazione: 'You don\'t dive', scelta: 'Snorkelling on Mabul or the climb up Bohey Dulang' },
      { situazione: 'You travel on the east coast', scelta: 'Only with well-known facilities and organised excursions: this is what the Farnesina (Italian Foreign Ministry) recommends' },
    ],
    esito: 'Stock up on cash in Kota Kinabalu: along the river and on the islands cash machines are rare.',
    fonti: ['vs-my'],
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'At least 6 months\' validity on entry.', fonti: ['vs-my'] },
        { voce: 'Visa', valore: 'Not needed by Italian citizens for tourism up to 90 days.', fonti: ['vs-my'] },
        { voce: 'MDAC', valore: 'Malaysia Digital Arrival Card compulsory, to be filled in online from three days before at imigresen-online.imi.gov.my/mdac.', fonti: ['vs-my'] },
        { voce: 'Currency', valore: 'Malaysian ringgit (MYR or RM). Cash over 10,000 USD must be declared on entry and on exit.', fonti: ['vs-my'] },
        { voce: 'Insurance', valore: 'Private healthcare is better than public but expensive: a policy with medical expenses that covers diving and high altitude.', fonti: ['vs-my'] },
      ],
    },
    {
      titolo: 'Phone, power, health',
      righe: [
        { voce: 'Power', valore: '230 V, 50 Hz, type G sockets (British): you need an adapter.', fonti: ['prese-my'] },
        { voce: 'Time zone', valore: 'Seven hours ahead of Italian time, six when Italy is on summer time.', fonti: ['vs-my'] },
        { voce: 'Language', valore: 'Most people speak English, especially in the cities.', fonti: ['vs-my'] },
        { voce: 'Dengue', valore: 'Present: repellent and covering clothes. With a fever, no aspirin without a doctor\'s advice.', fonti: ['vs-my'] },
      ],
    },
    {
      titolo: 'Safety in Sabah',
      righe: [
        { voce: 'ESSZone', valore: 'Since 2013 the coastal strip between Kudat and Tawau (including Sandakan, Kinabatangan, Lahad Datu and Semporna) has been the Eastern Sabah Security Zone, coordinated by ESSCOM.', fonti: ['vs-my'] },
        { voce: 'Sea', valore: 'Night-time maritime curfew and restrictions on navigation around islands such as Kapalai, Mabul and Sipadan. The risk of kidnapping is considered limited but not non-existent.', fonti: ['vs-my'] },
        { voce: 'What to do', valore: 'No independent trips on the open sea, no islands without an ESSCOM presence, well-known facilities booked through organised channels. In Sandakan, Semporna and Tawau avoid the outlying neighbourhoods.', fonti: ['vs-my'] },
        { voce: 'Entering Sabah', valore: 'On arrival there is a passport check even when coming from Peninsular Malaysia.' },
        { voce: 'Altitude', valore: 'On Kinabalu you climb above 4,000 metres in little more than a day, without acclimatisation.' },
      ],
    },
  ],
  emergenze: {
    numeri: ms.emergenze.numeri.filter((n) => !n.voce.startsWith('Singapore') && !n.voce.startsWith('Kuala Lumpur police')),
    ambasciata: ms.emergenze.ambasciata.filter((a) => (a.fonti ?? []).includes('vs-my')),
    ospedali: [],
  },
  contatti: [
    {
      gruppo: 'Official websites',
      voci: [
        ...ms.contatti[0].voci.filter((v) => v.nome === 'MDAC' || v.nome === 'Tourism Malaysia'),
        { nome: 'Sabah Parks', cosa: 'Kinabalu Park and Sipadan: permits and fees', web: 'sabahparks.org.my', stato: 'ufficiale', fonti: [] },
        { nome: 'Sabah Tourism', cosa: 'Sabah tourist board', web: 'sabahtourism.com', stato: 'ufficiale', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights Italy-Kuala Lumpur and domestic flights to Kota Kinabalu and from Tawau' },
      { voce: 'Kinabalu permit, guide and mountain hut' },
      { voce: 'Sepilok, sun bears, Rainforest Discovery Centre' },
      { voce: 'Lodge on the Kinabatangan with boat trips' },
      { voce: 'Resort on Mabul with diving' },
      { voce: 'Sipadan permit' },
      { voce: 'Road transfers' },
      { voce: 'Tips for guides and boatmen' },
    ],
    nota: 'The costs are not noted in the diary: you fill in the lines yourself, with the park\'s and the operators\' prices.',
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with 6 months\' validity', 'MDAC filled in', 'Diving certification and logbook for Sipadan', 'Confirmations of permits, mountain hut, lodge and resort', 'Policy covering diving and high altitude', 'Cash in ringgit'] },
    { gruppo: 'Kinabalu', voci: ['Broken-in hiking boots', 'Poles', 'Head torch with spare batteries', 'Gloves for the rope', 'Warm layer and windproof jacket', 'Small backpack: you go up to the hut travelling light'] },
    { gruppo: 'River and sea', voci: ['Binoculars', 'Repellent', 'Light, long clothes', 'Dry bag', 'Reef-safe sunscreen', 'Your own mask'] },
    { gruppo: 'Tech and health', voci: ['Adapter for type G sockets', 'Medicine for altitude headaches, after asking your doctor', 'Anti-diarrhoeals and rehydration salts'] },
  ],
  lingua: ms.lingua,
  frasario: ms.frasario,
  numeri: ms.numeri,
  consultate: ms.consultate,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/borneo-itinerario' },
    { titolo: 'Borneo, country page', path: '/destinazioni/borneo' },
    { titolo: 'Mount Kinabalu', path: '/esperienze/borneo/monte-kinabalu' },
    { titolo: 'The orangutans of Sepilok', path: '/esperienze/borneo/sepilok-oranghi' },
    { titolo: 'Kinabatangan river cruise', path: '/esperienze/borneo/crociera-kinabatangan' },
    { titolo: 'Diving at Sipadan', path: '/esperienze/borneo/diving-sipadan' },
  ],
  nonVerificato: [
    '2026 fees for Kinabalu entry, climbing permit, guide and mountain hut',
    'Fee and number of daily permits for Sipadan',
    'Feeding times and tickets for Sepilok, the sun bear centre and the Rainforest Discovery Centre',
    'Names and contacts of hotels, lodges, resorts and dive centres: they are not in the diary',
    'Hospitals in Sabah (Viaggiare Sicuri does not list any)',
  ],
  fonti: ms.fonti
    .filter((f) => f.id !== 'vs-sg' && f.id !== 'prese-sg')
    // here the Gleneagles source is the first mention of A&E
    .map((f) => (f.id === 'gleneagles' ? { ...f, titolo: f.titolo.replace('A&E', 'A&E (emergency department)') } : f)),
}
