import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/maldive-guida.ts.
 *
 * PDF guide «Maldives: local islands, resorts, mantas and whale sharks». The story
 * comes from src/content/viaggi/79-maldive-guida.md and viaggi-dati/maldive-guida.ts.
 * Rick's trip is confirmed (6 Nov 2026). The first person appears only where the
 * trip uses it (speedboat on arrival, whale shark, sandbank, walk around the island,
 * dhoni fishing, resort house reef) and for Dhigurah, where the ari-sud
 * destination page reports his experience (visitataPersonalmente).
 *
 * Data checked again on 2 Dec 2026: Viaggiare Sicuri Maldives page (revision
 * 15 Jun 2026), green tax and TGST (MIRA), departure tax, single number 911,
 * Hanifaru, exchange rate. Prices of speedboats, excursions and accommodation:
 * indicative, from the trip and secondary sources. Sea distances: straight-line on
 * OpenStreetMap coordinates, times from the operators mentioned in the trip.
 */

export const guidaMaldive: Guida = {
  slug: 'maldive-guida',
  tripSlug: 'maldive-guida',
  paese: 'Maldives',
  titolo: 'Maldives',
  sottotitolo: 'Local islands and resorts, mantas and whale sharks. Ten days between Dhigurah, a South Ari resort and Hulhumalé, with everything you need to do them again or adapt them.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'The Maldives are not just overwater bungalows. Since 2009 Maldivians have been allowed to open guesthouses on inhabited islands: you sleep in a fishing village, go out by boat with local guides and spend a fraction of what a resort costs. The itinerary in this guide does just that: four nights on a local island in South Ari for the whale shark and the mantas, three nights in a resort for the house reef, the last one in Hulhumalé, near the airport.',
    'Dhigurah struck me as the most complete island in the Maldives, even though there are still a fair few people around. One thing I did not like: for excursions you have no independence, you rely on your guesthouse and the prices are «fixed». Bear it in mind when you choose where to stay.',
    'Here you will find the entry rules (IMUGA), the taxes charged on every night, the rules on local islands (alcohol, dress, Fridays), transfers by speedboat, seaplane and ferry, safety in the water, emergency numbers and the consulate. Prices change often: where there is no official price list they are indicative.',
  ],
  cosaInPiu: [
    'A page for each stop, with transfer times, sites, indicative excursion costs and rules around the animals',
    'IMUGA, visa on arrival, what you cannot bring in (alcohol, e-cigarettes) and what you cannot take away',
    'Green tax, TGST and departure tax explained with up-to-date figures',
    'The rules of local islands: bikini beach, alcohol, Fridays, Ramadan 2027',
    'Speedboats, public ferries, seaplanes and domestic flights: when to use them and what to know',
    'Single number 911, Italian honorary consulate in Malé, Embassy in Colombo, hospitals in Malé',
    'Which atoll to choose month by month, budget, packing list, Dhivehi phrasebook',
  ],
  tappe: [
    { nome: 'Velana Airport', gps: [4.19167, 73.52889], giorno: 'Day 1 · Day 10', etichetta: 'destra' },
    { nome: 'Malé', gps: [4.17806, 73.5125], giorno: 'Day 10', etichetta: 'sotto' },
    { nome: 'Hulhumalé', gps: [4.21394, 73.53851], giorno: 'Day 9', etichetta: 'sopra' },
    { nome: 'Dhigurah (South Ari)', gps: [3.52639, 72.92389], giorno: 'Days 1-5', etichetta: 'sinistra' },
    { nome: 'Maamigili', gps: [3.47522, 72.83507], giorno: 'domestic flight', etichetta: 'sotto' },
    { nome: 'Dhangethi', gps: [3.60746, 72.95561], giorno: 'alternative', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Malé and speedboat to Dhigurah',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Flights from Italy reach Velana with one stopover, often in the morning. After the checks I looked for the operator of the speedboat booked by the guesthouse at the desk in arrivals. To Dhigurah, in South Ari Atoll, it takes an hour and a half to two hours of open sea. You arrive for lunch, with time for a swim on the bikini beach, the long tongue of sand at the tip of the island, and for sunset on the west side. The afternoon is the moment to arrange the excursions for the following days with the guesthouse, starting with the whale shark, on the first day of good sea. Dhigurah is long and narrow, with no cars: you get around on foot or by bike.',
      tratte: [
        { da: 'Velana Airport', a: 'Dhigurah', km: 100, minuti: 105, mezzo: 'shared speedboat', nelMioViaggio: 'an hour and a half to 2 hours' },
      ],
      luoghi: [
        {
          nome: 'Velana International Airport (MLE)',
          indirizzo: 'Hulhulé island',
          gps: [4.19167, 73.52889],
          nota: 'IMUGA filled in within the 96 hours before arrival, with the QR code at hand. Resort and speedboat desks in arrivals. Do not rely on people offering boats at the jetty.',
          fonti: ['vs', 'imuga'],
        },
        {
          nome: 'Dhigurah bikini beach',
          gps: [3.52639, 72.92389],
          nota: 'The only place on the island where you can wear swimwear. Elsewhere, shoulders and knees covered.',
          fonti: ['sito-ari', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse ($60-150 for a double with breakfast, plus taxes). Book one that also organises the speedboat and excursions.',
      costiNoti: ['Shared speedboat Velana-Dhigurah: roughly $50-70 per person each way, two departures at around 10:45-11 and 16, different times on Fridays'],
      nota: 'If you land in the evening, sleep in Hulhumalé and leave the next morning. Bring dollars in small denominations, printed from 2013 onwards and in good condition.',
    },
    {
      numero: 2,
      titolo: 'The whale shark on the South Ari reef',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'The whale shark is the reason to come to South Ari. We went out by boat in the morning along the outer reef between Dhigurah and Maamigili, a marine protected area (SAMPA) where young whale sharks rise towards the surface to feed on plankton, all year round. The guides look for them from the boat and the group gets into the water only when one is close. You enter quietly, without jumping, and stay to the side, never in front of the mouth or above the tail. There can be quite a few boats. The trip often includes a snorkelling stop with turtles. We kept the afternoon free, between the beach and the reef in front of the island.',
      tratte: [],
      senzaStrada: 'Boat trip from the guesthouse, half a day.',
      luoghi: [
        {
          nome: 'South Ari Marine Protected Area (SAMPA)',
          indirizzo: 'Outer reef between Dhigurah and Maamigili',
          biglietto: 'Excursion roughly $60-120 per person',
          nota: 'A sighting is likely but not guaranteed: many operators offer a second trip at a discount or free. At least 3 metres from the body and 4 from the tail, no flash, no touching.',
          fonti: ['sito-ari'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      costiNoti: ['Whale shark: $60-120 per person'],
      nota: 'Long-sleeved rash guard and mineral sunscreen: you spend a long time at the surface and your back burns in half an hour.',
    },
    {
      numero: 3,
      titolo: 'Mantas and a sandbank',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'In the dry season mantas visit the atoll\'s cleaning stations, such as those around Rangali, where small fish clean their skin and gills. You watch them from the surface, without going down over the station and without chasing them: if you move slowly they pass by several times. The guides choose the site that same morning, depending on currents and visibility. We spent the rest of the day on a sandbank, a bar of sand in the middle of the lagoon, with a packed lunch and snorkelling. There is no shade there.',
      tratte: [],
      senzaStrada: 'Combined boat excursion, a full day or nearly.',
      luoghi: [
        {
          nome: 'Manta cleaning stations (Rangali area)',
          biglietto: 'Mantas and sandbank roughly $70-130 per person',
          nota: 'From May to November the mantas move to the eastern side of the atolls and the site changes. Divers book with the island\'s dive centre.',
          fonti: ['sito-ari'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      nota: 'On the sandbank you need a towel or umbrella, plenty of water and repeated sunscreen.',
    },
    {
      numero: 4,
      titolo: 'Village life and fishing at sunset',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'A slow day. In the morning we walked around the island: sand streets, low houses with gardens, the mosque, the harbour where the tuna is unloaded, the café where fishermen have tea with short eats, fried snacks filled with tuna and coconut. Snorkelling on the reef in front of the beach or a kayak. At sunset we went out on a dhoni, the traditional boat, for handline fishing the way Maldivians do it, with the line wound on a reel and no rod. They cooked our catch for us that evening at the guesthouse.',
      tratte: [],
      senzaStrada: 'On foot around the island; dhoni trip at sunset.',
      luoghi: [],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      costiNoti: ['Sunset fishing: $30-50 per person'],
      nota: 'If it is a Friday, shops and cafés close around midday for prayers and trips may be reduced. Away from the bikini beach, covered clothing.',
    },
    {
      numero: 5,
      titolo: 'Last morning in Ari and a dive',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Certified divers do a dive on one of the atoll\'s thilas, a coral pinnacle swept by currents, with whitetip sharks, turtles and schools of fusiliers; those who do not dive have a last snorkel or a try dive with the dive centre. You go down in the morning, after the guide has checked the current. In the afternoon you settle the guesthouse bill, often in cash or by card with a small fee, and confirm the time of the transfer to the resort.',
      tratte: [],
      senzaStrada: 'Trip with the island\'s dive centre.',
      luoghi: [
        {
          nome: 'Broken Rock and Kuda Rah Thila',
          biglietto: 'Dive $50-80 from the local island centres; try dive for beginners $100-150',
          nota: 'Classic South Ari sites with the centres in Dhigurah and Dhangethi. Maximum depth 30 metres, dive computer compulsory.',
          fonti: ['sito-ari', 'vs'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      nota: 'If you are taking the seaplane the next day, do the dive early this morning: you need 24 hours between the last dive and the flight.',
    },
    {
      numero: 6,
      fino: 8,
      titolo: 'The resort: house reef, an excursion and rest',
      racconto:
        'Many South Ari resorts send their speedboat to collect guests from the nearby islands; for the distant ones you go back to Velana and take the seaplane, which flies only by day and often confirms the time the day before. At the resort the rules change: alcohol, bikinis everywhere, dinners on the beach. On the first afternoon you explore the house reef, after asking where the safe entry and exit points are. The next day I swam the house reef early in the morning and again in the late afternoon, when the turtles come up to breathe; in between, a boat trip with the dive centre in the nearby channels. The last day with no plans: kayak or SUP on the flat morning lagoon, spa, a walk at low tide and, for those who want it, a guided night snorkel.',
      tratte: [],
      senzaStrada: 'From Dhigurah to the resort with the resort\'s speedboat: distance and duration depend on the resort you choose. For the distant resorts you go back to Velana and take the seaplane.',
      luoghi: [
        {
          nome: 'Resort house reef',
          nota: 'Go in and out only at the marked points, swim in pairs, with a coloured buoy if the resort provides one. Ask for the low-tide times.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Resort, three nights. Mid-range $300-600 a night, often with full board or good-value all inclusive; choose for the house reef rather than the villas. Green tax $12 per person per night.',
      costiNoti: ['Seaplane: $500-1,200 per person return if not included', 'Boat snorkelling from the resort: $80-150', 'Dive from the resort: $100-150'],
      nota: 'Soft bags: the seaplane has strict baggage limits, often 20-25 kg in all. Book boat trips the day before: places are few.',
    },
    {
      numero: 9,
      titolo: 'Transfer to Hulhumalé',
      paginaSito: '/destinazioni/maldive/male-hulhumale',
      racconto:
        'A last morning in the water, at the surface only if the transfer is by seaplane, then on to Hulhumalé, the artificial island next to the airport. Sleeping here, on the morning of your flight you do not depend on a boat or the weather. Hulhumalé is a modern town, with wide avenues, the public beach and the seafront cafés that Maldivians frequent in the evening. It is an inhabited island: no alcohol and covered swimwear on the beach.',
      tratte: [
        { da: 'Resort in South Ari', a: 'Velana Airport', km: 100, minuti: 105, mezzo: 'speedboat or seaplane', nelMioViaggio: 'depends on the resort' },
        { da: 'Velana Airport', a: 'Hulhumalé', km: 3, minuti: 10, mezzo: 'bus or taxi' },
      ],
      luoghi: [
        {
          nome: 'Hulhumalé beach',
          biglietto: 'Public beach, free',
          gps: [4.2125, 73.54],
          fonti: ['sito-male', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Hulhumalé, hotel or guesthouse 10-15 minutes from the airport ($60-150).',
      costiNoti: ['Airport-Hulhumalé bus: about 10-20 MVR; taxi about 80 MVR'],
    },
    {
      numero: 10,
      titolo: 'Malé and departure',
      paginaSito: '/destinazioni/maldive/male-hulhumale',
      racconto:
        'With an afternoon flight you can take a tour of Malé, one of the most densely populated capitals in the world: the fish market, where the tuna arrives, the fruit market next door, the Old Friday Mosque in coral stone from 1658. From Hulhumalé you get there by bus or taxi over the bridge, and the centre can be walked in a couple of hours. On Fridays Malé stops for the midday prayer. Then ferry or bus to the airport.',
      tratte: [
        { da: 'Hulhumalé', a: 'Malé', km: 8, minuti: 20, mezzo: 'bus or taxi over the Sinamalé bridge' },
        { da: 'Malé', a: 'Velana Airport', km: 3, minuti: 10, mezzo: 'public ferry', nelMioViaggio: '10 minutes, $1-2' },
      ],
      luoghi: [
        {
          nome: 'Malé fish market',
          indirizzo: 'Malé northern waterfront',
          biglietto: 'Free entry',
          nota: 'Liveliest when the boats come back. Photos of people only with permission.',
          fonti: ['sito-male'],
        },
        {
          nome: 'Old Friday Mosque (Hukuru Miskiy)',
          indirizzo: 'Central Malé',
          gps: [4.17806, 73.5125],
          nota: 'Non-Muslims may need a permit to go in; from outside you can see the cemetery with its coral headstones and the minaret. Shoulders and knees covered, never during prayers.',
          fonti: ['sito-male', 'osm'],
        },
        {
          nome: 'National Museum and Sultan Park',
          gps: [4.177283, 73.509979],
          fonti: ['sito-male', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'The departure tax ($50 for foreigners in economy) and the airport development fee are usually already in the ticket: check the taxes line of your booking.',
    },
  ],
  mappa: {
    percorso: ['Velana Airport', 'Dhigurah'],
    ritorno: ['Dhigurah', 'Velana Airport', 'Hulhumalé'],
    legenda: 'Solid line: speedboat from Velana to Dhigurah (South Ari). Dashed line: return from the resort towards Velana and Hulhumalé. The resort is not marked: it depends on your choice.',
    notaTempi: 'Sea distances are straight-line between OpenStreetMap coordinates; times are those given by the operators. In rough seas, especially from May to November, speedboats slow down or skip the run.',
    notaTempiFonti: ['osm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Passport', valore: 'Electronic (with chip), compulsory since 2016. The authorities require 30 days\' validity after your return; Viaggiare Sicuri recommends 6 months because of stopovers.', fonti: ['vs'] },
        { voce: 'Visa', valore: 'Tourist visa, free, 30 days on arrival, extendable by another 60. You need a confirmed accommodation booking; they may ask for a return ticket and sufficient funds.', fonti: ['vs'] },
        { voce: 'IMUGA', valore: 'Free online declaration on imuga.immigration.gov.mv, within the 96 hours before arrival. Since 15 August 2024 it is no longer needed for departure. Websites asking for money are not official.', fonti: ['vs', 'imuga'] },
        { voce: 'Banned imports', valore: 'Alcohol (confiscated at the airport), pork, drugs, pornographic material, religious images. E-cigarettes banned since 12 November 2024, including their use. Tobacco: up to 200 cigarettes, 25 cigars or 250 g.', fonti: ['vs'] },
        { voce: 'Banned exports', valore: 'Coral, shells, tortoiseshell items, fish, animals; beach sand too.', fonti: ['vs'] },
        { voce: 'EU citizens', valore: 'EES and ETIAS concern non-EU nationals entering the Schengen area: for an Italian citizen returning home nothing changes.' },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'Vaccines', valore: 'None required, except yellow fever for those arriving from risk areas or who have had a stopover of more than 12 hours there. Others after consulting your doctor.', fonti: ['vs'] },
        { voce: 'Mosquitoes', valore: 'Cases of dengue, chikungunya and Zika: repellent and long sleeves in the evening on local islands.', fonti: ['vs'] },
        { voce: 'Facilities', valore: 'Inadequate for emergencies outside Malé. Many resorts have no doctor; seaplanes fly only by day, at night you go by boat. Serious cases go to Colombo, Chennai or Singapore.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'With medical expenses, immediate evacuation on the first available flight and cover for diving (few hyperbaric chambers).', fonti: ['vs'] },
        { voce: 'Sun and coral', valore: 'Rash guard, hat and mineral sunscreen. Coral cuts get infected easily: disinfect them straight away.', fonti: ['vs'] },
        { voce: 'Water', valore: 'Bottled, or desalinated and filtered in the guesthouses that offer it, no ice outside the resorts.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Money and taxes',
      righe: [
        { voce: 'Currency', valore: 'Rufiyaa (MVR), pegged to the dollar: about 15.4 MVR to $1. On 2 Dec 2026 1 € = $1.0856, so 100 MVR is about 6 €.', fonti: ['bce', 'mma'] },
        { voce: 'Dollars', valore: 'Accepted everywhere in tourism, only notes in good condition and printed from 2013. On local islands you also need rufiyaa for ferries, cafés and shops.', fonti: ['vs'] },
        { voce: 'Cards', valore: 'Visa and Mastercard in resorts, in hotels in Malé and Hulhumalé and in many guesthouses, often with a 3-5% fee. ATMs in Malé, Hulhumalé, Maafushi and on the large islands; on the small ones often none.', fonti: ['vs'] },
        { voce: 'Green tax', valore: '$6 per person per night in guesthouses on inhabited islands with up to 50 rooms; $12 in resorts, larger hotels and safari boats. Children under 2 exempt.', fonti: ['mira-green'] },
        { voce: 'TGST and service', valore: 'TGST 17% since 1 July 2025, usually plus a 10% service charge.', fonti: ['mira-tgst'] },
        { voce: 'Departure tax', valore: '$50 for foreigners in economy since 1 December 2024, plus the airport development fee; almost always already in the ticket.', fonti: ['mira-atf', 'qr-tax'] },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'SIM', valore: 'Dhiraagu and Ooredoo, tourist SIMs at the airport desk. Good 4G on almost all inhabited islands and in resorts.', fonti: ['dhiraagu', 'ooredoo'] },
        { voce: 'Power', valore: '230 V, 50 Hz, type G (British) and sometimes D sockets: you need an adapter.' },
        { voce: 'Time zone', valore: 'UTC+5, no daylight saving time: 4 hours ahead of Italy in winter, 3 in summer. Some resorts use an «island time» shifted by one hour: ask on arrival.', fonti: ['vs'] },
        { voce: 'Language', valore: 'Dhivehi; English is spoken everywhere in tourism.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Getting between islands',
      righe: [
        { voce: 'Velana-Malé', valore: 'Public ferry about 10-15 minutes, about $1 in rufiyaa, every 15 minutes from 5 to midnight; or bus over the bridge (10-15 MVR) or taxi (about 70 MVR).' },
        { voce: 'Shared speedboats', valore: 'For nearby local islands: roughly $25-40 each way to South Malé, $40-70 to Ari and Rasdhoo. Fixed timetables, booking through the guesthouse.' },
        { voce: 'Public ferries', valore: 'RTL network run by MTCC: slow and cheap ($2-6), few departures on long routes, no service on Fridays. Tickets in cash at the terminal. Timetables on rtl.mv.', fonti: ['rtl'] },
        { voce: 'Seaplanes', valore: 'Trans Maldivian Airways for distant resorts, by day only: if you land in the evening, sleep in Malé or Hulhumalé. Baggage often limited to 20-25 kg in all.', fonti: ['tma', 'vs'] },
        { voce: 'Domestic flights', valore: 'Maldivian and Manta Air to Maamigili (South Ari), Dharavandhoo (Baa), Fuvahmulah, Kadhdhoo (Laamu), Gan (Addu), then a boat.', fonti: ['maldivian', 'manta'] },
        { voce: 'Margin', valore: 'The last night near the airport: in rough seas a boat may be cancelled.' },
      ],
    },
    {
      titolo: 'Rules on local islands',
      righe: [
        { voce: 'Alcohol', valore: 'Not sold, not brought in, not drunk outside resorts and licensed boats. Drinking it elsewhere is punishable.', fonti: ['vs'] },
        { voce: 'Dress', valore: 'Bikinis only on the signposted bikini beach. Elsewhere shoulders and knees covered; for swimming, T-shirt and shorts. Nudism and topless sunbathing banned everywhere, resorts included.', fonti: ['vs'] },
        { voce: 'Behaviour', valore: 'No public displays of affection, silence near mosques during prayers, shoes off when entering homes, photos of people with permission. Photographing uniforms, public buildings and demonstrations is forbidden.', fonti: ['vs'] },
        { voce: 'Friday', valore: 'Day of rest: shops and cafés closed from late morning to early afternoon, ferries stopped on long routes, fewer excursions.' },
        { voce: 'Ramadan 2027', valore: 'Roughly from 8 February to 8 March, with the end-of-fast festival on 9 March; the date is set by the moon-sighting committee and may shift by a day. During the day do not eat, drink or smoke in public outside the resorts.', fonti: ['ramadan-mv', 'vs'] },
        { voce: 'Laws', valore: 'Drugs punished with life imprisonment even for tiny amounts. Homosexual acts are punishable. Offensive comments about Islam are forbidden, on social media too.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Safety in the water',
      righe: [
        { voce: 'Channels (kandu)', valore: 'The current can overpower a good swimmer and changes with the tide. Never swim in a channel alone or go beyond the edge of the reef without a support boat.', fonti: ['vs'] },
        { voce: 'Diving', valore: 'Diving below 30 metres is forbidden; spearfishing is banned. Last dive at least 24 hours before your flight, seaplane included.', fonti: ['vs'] },
        { voce: 'Boats', valore: 'Dhonis and speedboats pass fast through the lagoons: outside swimming areas you need a coloured buoy.' },
        { voce: 'Animals', valore: 'Maldives sharks are used to divers: follow the guide\'s rules. No feeding the fish, no chasing mantas and turtles. The Maldives have been a shark sanctuary since 2010.' },
        { voce: 'Seabed', valore: 'Stonefish and sea urchins in the shallow lagoons: reef shoes and no walking on the coral.' },
      ],
    },
    {
      titolo: 'When to go and variations',
      righe: [
        { voce: 'December-April', valore: 'North-east monsoon (Iruvai): dry, calm sea, excellent visibility, peak prices at Christmas, New Year and Easter. Mantas on the western side of the atolls.' },
        { voce: 'May-November', valore: 'South-west monsoon (Hulhangu): more wind, waves and showers, low prices. Mantas at Hanifaru (Baa) from June to November, peak August-October.' },
        { voce: 'Hanifaru', valore: 'Snorkelling only, diving banned; $20 per person per day for the atoll\'s conservation fund, usually already included in the excursion.', fonti: ['hanifaru'] },
        { voce: 'One week', valore: 'Four nights on a nearby local island (South Malé or Vaavu), two in a resort reached by speedboat, one in Hulhumalé.' },
        { voce: 'Divers', valore: 'Hammerheads at Rasdhoo at dawn (December-May), tiger sharks at Fuvahmulah all year round, one-week liveaboards ($1,500-3,500 plus taxes and tips).' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Single emergency number (since 15 Nov 2024)', valore: '911', fonti: ['911'] },
      { voce: 'Police', valore: '119', fonti: ['vs'] },
      { voce: 'Ambulance', valore: '102', fonti: ['vs'] },
      { voce: 'Fire brigade', valore: '118', fonti: ['uae-mv'] },
      { voce: 'Coast guard (MNDF)', valore: '191', fonti: ['uae-mv'] },
      { voce: 'At a resort', valore: 'Call reception first: they arrange a medical boat or seaplane.' },
    ],
    ambasciata: [
      {
        nome: 'Italian honorary consulate in Malé',
        cosa: 'First point of contact on the spot',
        indirizzo: 'H. Maaram Building, Malé, PO Box 2091',
        telefono: '+960 334 2071 · on call for emergencies only +960 978 8091 or +960 955 9246 (also WhatsApp) or +960 778 6776 · male.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Embassy of Italy in Colombo (Sri Lanka)',
        cosa: 'Covers the Maldives: passports and documents',
        indirizzo: '55, Jawatta Road, Colombo 5',
        telefono: '+94 11 258 8388 · +94 11 250 8418 · ambasciata.colombo@esteri.it',
        web: 'ambcolombo.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Embassy in Colombo, duty officer',
        cosa: 'Emergencies only',
        telefono: '+94 777 488 688',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Indira Gandhi Memorial Hospital (IGMH)', cosa: 'Malé, the largest public hospital, emergency department', indirizzo: 'Kanbaa Aisa Rani Higun, Malé', gps: [4.17335, 73.50148], stato: 'ufficiale', avviso: 'Very crowded, used almost only by Maldivians. Phone number not verified.', fonti: ['vs', 'photon'] },
      { nome: 'ADK Hospital', cosa: 'Malé, private hospital with emergency department, also used by tourists', indirizzo: 'Sosun Magu, Malé', gps: [4.17492, 73.51529], stato: 'ufficiale', avviso: 'Phone number not verified.', fonti: ['vs', 'photon'] },
      { nome: 'South Ari and resorts', cosa: 'No facility with a verified number', stato: 'ufficiale', avviso: 'Local islands usually have a basic health centre; ask your guesthouse. For serious cases you go to Malé.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Authorities and transport',
      voci: [
        { nome: 'IMUGA, Maldives Immigration', cosa: 'Free entry declaration', web: 'imuga.immigration.gov.mv', stato: 'ufficiale', fonti: ['imuga'] },
        { nome: 'Visit Maldives', cosa: 'Tourist board, list of registered properties', web: 'visitmaldives.com', stato: 'ufficiale', fonti: ['visitmaldives'] },
        { nome: 'RTL (MTCC)', cosa: 'Public ferries between the islands', web: 'rtl.mv', stato: 'ufficiale', fonti: ['rtl'] },
        { nome: 'Trans Maldivian Airways', cosa: 'Seaplanes to the resorts', web: 'transmaldivian.com', stato: 'ufficiale', fonti: ['tma'] },
        { nome: 'Maldivian', cosa: 'Domestic flights (Maamigili, Dharavandhoo, Fuvahmulah, Gan)', web: 'maldivian.aero', stato: 'ufficiale', fonti: ['maldivian'] },
        { nome: 'Manta Air', cosa: 'Domestic flights', web: 'mantaair.mv', stato: 'ufficiale', fonti: ['manta'] },
        { nome: 'Honorary consulate of the Maldives in Rome', cosa: 'Information before you leave, for travellers from Italy', indirizzo: 'Via A. Mordini 14, 00195 Roma', telefono: '+39 06 3751 6697 · maldivesconsulateit@gmail.com', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Return flights Italy-Malé', costo: '600-1,200 €', nota: 'with one stopover' },
      { voce: 'Speedboat Velana-Dhigurah', costo: '$50-70', nota: 'per person each way' },
      { voce: 'Guesthouse in Dhigurah, 4 nights', costo: '$60-150', nota: 'per night for a double, plus taxes' },
      { voce: 'Guesthouse green tax', costo: '$6', nota: 'per person per night' },
      { voce: 'Whale shark', costo: '$60-120' },
      { voce: 'Mantas and sandbank', costo: '$70-130' },
      { voce: 'Sunset fishing', costo: '$30-50' },
      { voce: 'Dive from the local island', costo: '$50-80' },
      { voce: 'Resort, 3 nights', costo: '$300-600', nota: 'per night, mid-range' },
      { voce: 'Resort green tax', costo: '$12', nota: 'per person per night' },
      { voce: 'Transfer to the resort', nota: 'speedboat included or extra; seaplane $500-1,200 return' },
      { voce: 'TGST 17% and service 10%', nota: 'on accommodation and service bills' },
      { voce: 'Hotel in Hulhumalé, 1 night', costo: '$60-150' },
      { voce: 'Ferries, buses and taxis in Malé', costo: 'a few dollars' },
      { voce: 'Tourist SIM' },
      { voce: 'Tips and meals outside your board plan' },
    ],
    nota: 'Indicative 2026 prices per person from the trip and the site\'s pages, not from official price lists. With a local island and a resort, reckon on an average of 200-400 € a day, flights excluded; local islands only, 80-150 €.',
    cambio: 'Reference exchange rate: 1 € = $1.0856 (ECB, 2 Dec 2026); $1 ≈ 15.4 MVR. For $100 reckon on about 92 €.',
    cambioFonti: ['bce', 'mma'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Electronic passport', 'IMUGA QR code', 'Confirmed accommodation booking', 'Return ticket', 'Insurance policy with evacuation and diving cover', 'Diving certification and logbook, if you dive', 'Recent dollars in small denominations', 'Credit card and a spare one', 'This guide, printed'],
    },
    {
      gruppo: 'Sea',
      voci: ['Your own mask and snorkel', 'Long-sleeved rash guard', 'Mineral sunscreen (zinc oxide)', 'Reef shoes', 'Coloured buoy or life jacket, if you are not a strong swimmer', 'Waterproof phone pouch', 'Hat and sunglasses', 'Water bottle'],
    },
    {
      gruppo: 'Clothes',
      voci: ['T-shirts and shorts that cover shoulders and knees (local islands)', 'Sarong or light shirt', 'A sweatshirt for air conditioning and the seaplane', 'Flip-flops', 'Soft bag, not a hard suitcase'],
    },
    {
      gruppo: 'Gear and health',
      voci: ['Adapter for type G sockets', 'Power bank', 'Mosquito repellent', 'Seasickness medicine', 'Disinfectant for coral scratches', 'After-sun', 'Personal medicines'],
    },
    {
      gruppo: 'Do not pack',
      voci: ['Alcohol', 'E-cigarettes', 'Pork products', 'Drones without authorisation'],
    },
  ],
  lingua: {
    nome: 'Dhivehi, transliterated',
    pronuncia: 'Simplified transcription in Latin letters, as Maldivians use it in messages, read with Italian vowel sounds (a as in «father», e as in «bed», i as in «machine», u as in «rule»); «dh» and «th» are a slightly softer d and t, «sh» as in «shine». English is enough almost everywhere: Dhivehi is for greeting and saying thank you.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hello (peace be upon you)', loc: 'assalaamu alaikum', nota: 'reply: wa alaikum assalaam' },
        { it: 'How are you?', loc: 'haalu kihineh?' },
        { it: 'Fine', loc: 'barabaru', nota: 'also means «OK, all good»' },
        { it: 'Thank you', loc: 'shukuriyaa' },
        { it: 'Excuse me', loc: 'ma\'aaf kurey' },
        { it: 'Yes · No', loc: 'aan · noon' },
        { it: 'Goodbye (I am going)', loc: 'dhanee' },
      ],
    },
    {
      gruppo: 'Shopping and eating',
      frasi: [
        { it: 'How much is this?', loc: 'mi kihaa vareh agu?' },
        { it: 'Water', loc: 'fen' },
        { it: 'Tea', loc: 'sai' },
        { it: 'Fish', loc: 'mas' },
        { it: 'Tuna, coconut and onion (breakfast)', loc: 'mas huni' },
        { it: 'Tuna broth with rice', loc: 'garudhiya' },
        { it: 'Afternoon snacks', loc: 'hedhikaa', nota: 'the «short eats»' },
      ],
    },
    {
      gruppo: 'In English, for practical matters',
      frasi: [
        { it: 'House reef entry and exit', loc: 'Where are the safe entry and exit points on the house reef?' },
        { it: 'Low tide', loc: 'What time is low tide?' },
        { it: 'Speedboat in rough seas', loc: 'Does the speedboat run if the sea is rough?' },
        { it: 'Bikini beach', loc: 'Where is the bikini beach?' },
        { it: 'Park fee', loc: 'Is the marine park fee included?' },
        { it: 'Doctor', loc: 'I need a doctor' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'eke' },
    { it: '2', loc: 'dhe' },
    { it: '3', loc: 'thineh' },
    { it: '4', loc: 'hathareh' },
    { it: '5', loc: 'faheh' },
    { it: '6', loc: 'haeh' },
    { it: '7', loc: 'hatheh' },
    { it: '8', loc: 'asheh' },
    { it: '9', loc: 'nuvaeh' },
    { it: '10', loc: 'dhihaeh' },
    { it: '20', loc: 'vihi' },
    { it: '100', loc: 'satheka' },
  ],
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/maldive-guida' },
    { titolo: 'Maldives, the country page', path: '/destinazioni/maldive' },
    { titolo: 'South Ari: Dhigurah and Dhangethi', path: '/destinazioni/maldive/ari-sud' },
    { titolo: 'Malé and Hulhumalé', path: '/destinazioni/maldive/male-hulhumale' },
    { titolo: 'South Malé and Vaavu', path: '/destinazioni/maldive/male-sud-vaavu' },
    { titolo: 'Rasdhoo', path: '/destinazioni/maldive/rasdhoo' },
    { titolo: 'Baa and Hanifaru', path: '/destinazioni/maldive/baa-hanifaru' },
    { titolo: 'Fuvahmulah', path: '/destinazioni/maldive/fuvahmulah' },
  ],
  consultate: 'Consulted on 2 Dec 2026. Taxes, prices and timetables change often: before paying, check the official source or ask your guesthouse.',
  nonVerificato: [
    'Prices of speedboats, excursions, dives, guesthouses and resorts: indicative, from secondary sources, no official operator price lists',
    'Exact amount of the airport development fee ($50 according to the airlines): the official MIRA table could not be consulted',
    'Fire brigade (118) and coast guard (191) numbers: from foreign consular sources; 911 is the official single number',
    'Phone numbers of IGMH, ADK and the South Ari health centres; hyperbaric chambers available',
    'Names of the manta cleaning sites most used by South Ari operators',
    'Ramadan 2027 dates: they depend on the moon sighting',
    'Timetables and fares of the Malé-Velana ferry and the buses to Hulhumalé',
    'Distance and time of the transfer to the resort: they depend on the resort chosen',
    'Dhivehi transcription: simplified, not from an official source',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Maldives country page (revision 15 Jun 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MDV.json' },
    { id: 'imuga', titolo: 'Maldives Immigration, IMUGA Traveller Declaration', url: 'https://imuga.immigration.gov.mv/traveller' },
    { id: 'mira-green', titolo: 'MIRA, Green Tax FAQ', url: 'https://mira.gov.mv/Pages/View/FAQ_GreenTax' },
    { id: 'mira-tgst', titolo: 'Travel Trade Maldives, TGST at 17% from 1 Jul 2025', url: 'https://www.traveltrademaldives.com/?p=73459' },
    { id: 'mira-atf', titolo: 'MIRA, Airport Taxes and Fees FAQ', url: 'https://mira.gov.mv/Pages/View/FAQ_AirportTaxesandFees' },
    { id: 'qr-tax', titolo: 'Qatar Airways, Maldives airport taxes', url: 'https://www.qatarairways.com/en-mv/differential-country-tax.html' },
    { id: '911', titolo: 'Atoll Times, 911 single emergency number (15 Nov 2024)', url: 'https://atolltimes.mv/post/news/10468' },
    { id: 'uae-mv', titolo: 'UAE Embassy in Malé, useful numbers', url: 'https://www.mofa.gov.ae/en/Missions/Male/Contact-Us/FAQS' },
    { id: 'hanifaru', titolo: 'CMS, factsheet on manta tourism at Hanifaru Bay', url: 'https://www.cms.int/sites/default/files/publication/Elasmobranch%20Tourism_Factsheets_Hanifaru%20Bay.pdf' },
    { id: 'ramadan-mv', titolo: 'Timeanddate, start of Ramadan in the Maldives', url: 'https://www.timeanddate.com/holidays/maldives/ramadan-begins' },
    { id: 'bce', titolo: 'Frankfurter (ECB data), EUR/USD on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
    { id: 'mma', titolo: 'Maldives Monetary Authority, official rufiyaa exchange rate', url: 'https://www.mma.gov.mv' },
    { id: 'rtl', titolo: 'RTL (MTCC), public ferries', url: 'https://rtl.mv' },
    { id: 'tma', titolo: 'Trans Maldivian Airways', url: 'https://www.transmaldivian.com' },
    { id: 'maldivian', titolo: 'Maldivian, domestic flights', url: 'https://www.maldivian.aero' },
    { id: 'manta', titolo: 'Manta Air, domestic flights', url: 'https://www.mantaair.mv' },
    { id: 'dhiraagu', titolo: 'Dhiraagu, tourist SIMs', url: 'https://www.dhiraagu.com.mv' },
    { id: 'ooredoo', titolo: 'Ooredoo Maldives', url: 'https://www.ooredoo.mv' },
    { id: 'visitmaldives', titolo: 'Visit Maldives, tourist board', url: 'https://visitmaldives.com' },
    { id: 'sito-ari', titolo: 'Make It Yours World, South Ari page', url: 'https://makeityoursworld.com/destinazioni/maldive/ari-sud' },
    { id: 'sito-male', titolo: 'Make It Yours World, Malé and Hulhumalé page', url: 'https://makeityoursworld.com/destinazioni/maldive/male-hulhumale' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinates)', url: 'https://www.openstreetmap.org' },
    { id: 'photon', titolo: 'Photon (geocoder on OpenStreetMap)', url: 'https://photon.komoot.io' },
  ],
}
