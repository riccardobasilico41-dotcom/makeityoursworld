import type { FonteGuida, Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/islanda-2023.ts.
 *
 * PDF guide «Iceland in a tent, the Ring Road». The story comes from
 * src/content/viaggi/02-islanda-2023.md and src/content/viaggi-dati/islanda-2023.ts.
 * The site's «Day 0» (departure from Italy) is included in day 1.
 *
 * First person only for the memories confirmed by the author: Kaffi Duus (first and
 * last evening), the Litli-Hrútur eruption, the DC-3 wreck at night, waking up
 * next to Skógafoss, the hike with Troll Expeditions, the kayak with Ice Guide
 * among icebergs and seals, the RIB trip from Húsavík to the puffin island,
 * the campsites of Days 2-7, the last night in Keflavík, the flat battery
 * and the tow truck.
 *
 * Period: late July-early August 2023 (confirmed by the author in December 2026).
 * The eruption Rick saw is the Litli-Hrútur one, active from 10 Jul to 5 Aug 2023.
 *
 * Country sources: Viaggiare Sicuri, Iceland country page (updated 19 Aug 2026). Prices
 * and transport rechecked on the web on 2 Dec 2026. Distances and times: OSRM on
 * OpenStreetMap; coordinates: OpenStreetMap (Nominatim).
 */

const fonti: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Iceland country page (updated 19 Aug 2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/ISL' },
  { id: 'dsnm', titolo: 'Farnesina (Italian Foreign Ministry), Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/ISK on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=ISK' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  { id: 'safetravel', titolo: 'SafeTravel Iceland (alerts, travel plan)', url: 'https://safetravel.is' },
  { id: 'vedur', titolo: 'Icelandic Met Office, ground uplift and magma accumulation beneath Svartsengi', url: 'https://en.vedur.is/about-imo/news/ground-uplift-and-magma-accumulation-continue-beneath-svartsengi' },
  { id: 'icelandia-vulcano', titolo: 'Icelandia, status of the eruptions (updated 2 Nov 2026)', url: 'https://icelandia.com/inspiration/iceland-volcano-eruption-latest-updates' },
  { id: 'flybus', titolo: 'Flybus, official website', url: 'https://www.flybus.is' },
  { id: 'straeto55', titolo: 'Strætó, route 55 to Keflavík Airport', url: 'https://www.straeto.is/en/route-planner/bus-kefairport' },
  { id: 'km-fee', titolo: 'Island.is, kilometre fee and daily fee for rental cars', url: 'https://island.is/en/daily-fee-for-rental-cars' },
  { id: 'bluecar', titolo: 'Blue Car Rental, road tax 2026', url: 'https://www.bluecarrental.is/blog/iceland-road-tax-2026-what-blue-car-rental-customers-should-know/' },
  { id: 'bluelagoon', titolo: 'Blue Lagoon, day visit', url: 'https://www.bluelagoon.com/day-visit/the-blue-lagoon' },
  { id: 'parka', titolo: 'Parka, paid parking in Iceland', url: 'https://parka.is' },
  { id: 'vatnajokull', titolo: 'Vatnajökulsþjóðgarður, national park (parking and campsites)', url: 'https://www.vatnajokulsthjodgardur.is' },
  { id: 'icelagoon', titolo: 'Glacier Lagoon, boat tours on Jökulsárlón', url: 'https://icelagoon.is' },
  { id: 'troll', titolo: 'Troll Expeditions', url: 'https://troll.is/' },
  { id: 'iceguide', titolo: 'Ice Guide, kayaking and glaciers at Jökulsárlón', url: 'https://www.iceguide.is/' },
  { id: 'troll-kayak', titolo: 'Troll Expeditions, Jökulsárlón kayaking meeting at the Iceguide van', url: 'https://troll.is/glaciers-in-iceland/glacier-tours/jokulsarlon-glacier-lagoon-kayaking' },
  { id: 'rib-lundey', titolo: 'Guide to Iceland, RIB from Húsavík with the Lundey puffins', url: 'https://guidetoiceland.is/book-holiday-trips/2-hour-boat-tour-whale-puffin-watching-husavik' },
  { id: 'vestrahorn', titolo: 'Vestrahorn and Stokksnes, Viking Café', url: 'https://www.vestrahorn.is' },
  { id: 'vok', titolo: 'Vök Baths', url: 'https://www.vokbaths.is' },
  { id: 'northsailing', titolo: 'North Sailing, whale watching from Húsavík', url: 'https://www.northsailing.is' },
  { id: 'hallgrims', titolo: 'Hallgrímskirkja', url: 'https://hallgrimskirkja.is' },
  { id: 'piscine', titolo: 'Reykjavík, municipal swimming pool fees', url: 'https://reykjavik.is/en/swimming-pools/fees' },
  { id: 'kolaportid', titolo: 'Kolaportið', url: 'https://kolaportid.is' },
  { id: 'lsh', titolo: 'Landspítali, Fossvogur emergency department', url: 'https://island.is/en/o/landspitali/er-in-fossvogur' },
  { id: 'sak', titolo: 'Sjúkrahúsið á Akureyri', url: 'https://www.sak.is' },
  { id: 'vegagerdin', titolo: 'Vegagerðin, road conditions', url: 'https://www.vegagerdin.is/en' },
]

export const guidaIslanda2023: Guida = {
  slug: 'islanda-2023',
  tripSlug: 'islanda-2023',
  paese: 'Iceland',
  titolo: 'Iceland in a tent, the Ring Road',
  sottotitolo: 'Nine days in a loop from Keflavík to Keflavík, six nights in a tent: waterfalls, a glacier, icebergs, whales. Kilometres, campsites, parking and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'At two in the morning, in front of the DC-3 wreck at Sólheimasandur, it was still light. Then waking up in the tent next to the waterfall, and kayaking among the icebergs of Jökulsárlón with seals all around. Nine days on the Ring Road with friends, a rental car, a tent picked up in Kópavogur and a shared kitty for groceries.',
    'Here you will find the legs with kilometres and times, the campsites, the paid car parks, the kilometre fee on rental cars in force since 2026, the status of the Reykjanes volcanic area, consular assistance and hospitals, and an Icelandic phrasebook. The site\'s «Day 0», the departure, is included in the first day.',
    'If I did it again I would leave more slack between one leg and the next. Our car battery went flat: an expensive tow truck, no roadside assistance, and a few stops skipped. I rechecked the data in December 2026; before you leave, always look at the source.',
  ],
  cosaInPiu: [
    'A page for every day with kilometres, driving times, GPS coordinates and QR codes',
    'Campsites on the route with prices and alternatives, paid car parks with the Parka app',
    '2026 kilometre fee on rental cars and how to find it in the contract',
    'Reykjanes: the status of the volcanic area and where to check it before you go',
    'The competent embassy in Oslo, the honorary consulate in Reykjavík, hospitals, roadside assistance',
    'Budget in krónur, packing list for the tent, Icelandic phrasebook',
  ],
  tappe: [
    { nome: 'Keflavík', gps: [64.00817, -22.55743], giorno: 'Day 1 · Days 8-9', etichetta: 'sinistra' },
    { nome: 'Geysir', gps: [64.31306, -20.30056], giorno: 'Day 2', etichetta: 'sopra' },
    { nome: 'Skógafoss', gps: [63.52187, -19.51363], giorno: 'Day 2', etichetta: 'sotto' },
    { nome: 'Skaftafell', gps: [64.01667, -16.96633], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Höfn', gps: [64.2539, -15.2082], giorno: 'Days 3-4', etichetta: 'destra' },
    { nome: 'Egilsstaðir', gps: [65.25822, -14.40845], giorno: 'Day 4', etichetta: 'destra' },
    { nome: 'Ásbyrgi', gps: [66.0282, -16.4887], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Húsavík', gps: [66.04615, -17.34365], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Akureyri', gps: [65.64983, -18.10115], giorno: 'Day 6', etichetta: 'sotto' },
    { nome: 'Grundarfjörður', gps: [64.92616, -23.31236], giorno: 'Day 7', etichetta: 'sinistra' },
    { nome: 'Reykjavík', gps: [64.1417, -21.9266], giorno: 'Day 8', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Keflavík and Reykjanes',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'We landed in Keflavík in the late afternoon. Bus 55 to the Konvin Hotel, just enough time to drop the backpack and out to dinner at Kaffi Duus: mixed fish for about 30 €, and that is where I tasted whale fillet, a dish that divides opinion. Then a round of the bars in Keflavík and back by bus, keeping an eye on the last run. In these first days, on the Reykjanes peninsula, I saw the Litli-Hrútur eruption up close: we went on our own, and on the way up we were walking next to the lava flows.',
      tratte: [
        { da: 'Italy', a: 'Keflavík (KEF)', km: 2900, minuti: 240, mezzo: 'flight', nelMioViaggio: 'direct, about 4 hours' },
        { da: 'Keflavík Airport', a: 'Konvin Hotel', km: 4, minuti: 7, mezzo: 'bus 55', nelMioViaggio: 'about twenty minutes to the Kellir stop' },
        { da: 'Konvin Hotel', a: 'Kaffi Duus', km: 7, minuti: 10, mezzo: 'bus 55 and on foot', nelMioViaggio: 'about 25 minutes door to door' },
      ],
      luoghi: [
        { nome: 'Flybus', orari: 'Departures timed with arrivals; from BSÍ to the airport until 22:30', biglietto: '3,999 ISK one way for an adult (about 29 €)', web: 'flybus.is', nota: 'To the BSÍ terminal in Reykjavík in about 45 minutes; two pieces of luggage included. If your flight is delayed, you get a guaranteed seat on the next departure.', fonti: ['flybus'] },
        { nome: 'Strætó bus 55', biglietto: '2,400 ISK to Reykjavík (about 17.50 €); pay by card or cash', web: 'straeto.is', nota: 'The cheapest and the slowest. From 1 October 2026 it stops in front of the terminal. Some runs end in Hafnarfjörður and not at BSÍ: check the timetable. On my trip the short ride to the Kellir stop cost about 4 €.', fonti: ['straeto55'] },
        { nome: 'Kaffi Duus', indirizzo: 'Duusgata 10, 230 Keflavík (Reykjanesbær)', gps: [64.00817, -22.55743], nota: 'Fish on the harbour. Whale is on the menu too: in Iceland whaling is allowed but highly controversial.', fonti: ['osm'] },
        { nome: 'Reykjanes peninsula, volcanic area', gps: [63.88941, -22.28843], nota: 'On my trip, in late July 2023, the Litli-Hrútur eruption was under way, in the Fagradalsfjall area (10 July-5 August 2023). Between 2021 and 2025 the peninsula had a long series of eruptions between Fagradalsfjall and the Sundhnúkur crater row, near Grindavík. The last one ended on 5 August 2025; at the end of 2026 magma is still accumulating beneath Svartsengi and the Met Office keeps the alert at orange: a new eruption can start with little warning. Before you go, check closures and air quality on safetravel.is and vedur.is.', fonti: ['vedur', 'icelandia-vulcano', 'safetravel', 'osm'] },
      ],
      mangiare: [
        { nome: 'Kaffi Duus', cosa: 'Mixed fish, about 30 €; whale fillet', indirizzo: 'Duusgata 10, Keflavík', gps: [64.00817, -22.55743], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Konvin Hotel, Keilisbraut 762, Ásbrú, Reykjanesbær (GPS 63.97288, -22.57653): a large hotel in the airport area, generous breakfast, average reviews. Alternatives: guesthouses in Reykjanesbær (budget) or a hotel in central Reykjavík, about 45 minutes away.',
      nota: 'Before you leave: car and tent booked weeks ahead, campsites marked on the map, a card with a PIN for the self-service petrol pumps. At the arrivals duty-free, alcohol costs much less than in the state-run Vínbúðin shops. The last bus 55 of the evening passes shortly after 23:00.',
      costiNoti: ['Bus 55 to the Kellir stop about 4 € per person', 'Dinner at Kaffi Duus about 30 €'],
    },
    {
      numero: 2,
      titolo: 'Golden Circle, southern waterfalls and the DC-3',
      paginaSito: '/esperienze/islanda/golden-circle',
      racconto:
        'Car from Sixt at the airport, tent from RENTATENT in Kópavogur and off towards the Golden Circle: Geysir and Gullfoss. Groceries at Krónan in Hvolsvöllur, then Seljalandsfoss, where you walk behind the falling water, and Skógafoss, where we pitched the tent for the first time. Instead of sleeping we set off again for the DC-3 wreck at Sólheimasandur: 4 km on foot across black sand, and at two in the morning it was still light.',
      tratte: [
        { da: 'Keflavík Airport', a: 'RENTATENT, Kópavogur', km: 46, minuti: 48 },
        { da: 'Kópavogur', a: 'Geysir', km: 114, minuti: 105 },
        { da: 'Geysir', a: 'Gullfoss', km: 10, minuti: 8 },
        { da: 'Gullfoss', a: 'Hvolsvöllur', km: 96, minuti: 85 },
        { da: 'Hvolsvöllur', a: 'Seljalandsfoss', km: 22, minuti: 20 },
        { da: 'Seljalandsfoss', a: 'Skógafoss campsite', km: 30, minuti: 28, nelMioViaggio: 'half an hour' },
        { da: 'Skógafoss', a: 'DC-3 car park', km: 9, minuti: 9, nelMioViaggio: 'about twenty minutes, then 4 km on foot each way' },
      ],
      luoghi: [
        { nome: 'RENTATENT', indirizzo: 'Vesturvör 32b, 200 Kópavogur', gps: [64.11536, -21.94221], orari: 'Opens at 9', nota: 'Rental of tents and camping gear.', fonti: ['osm'] },
        { nome: 'Geysir and Strokkur', gps: [64.31306, -20.30056], biglietto: 'Free entry', nota: 'Strokkur erupts every six or seven minutes. Stay on the paths: the water is boiling.', fonti: ['osm'] },
        { nome: 'Gullfoss', gps: [64.32611, -20.12111], biglietto: 'Free entry', nota: 'Two drops of 11 and 21 metres on the Hvítá river.', fonti: ['osm'] },
        { nome: 'Krónan Hvolsvöllur', indirizzo: 'Austurvegur 4, 860 Hvolsvöllur', gps: [63.74994, -20.23265], nota: 'Groceries for the camping days: further on there are few supermarkets.', fonti: ['osm'] },
        { nome: 'Seljalandsfoss and Gljúfrabúi', gps: [63.61583, -19.99278], biglietto: 'Paid parking: 700 ISK on my trip, about 900-1,000 ISK per car in 2025', nota: 'The path behind the waterfall is wet and slippery: waterproof jacket. Gljúfrabúi, a little further on, is reached by walking in the stream.', fonti: ['parka', 'osm'] },
        { nome: 'Skógafoss', gps: [63.53211, -19.51114], biglietto: 'Free entry; parking 1,000 ISK per car up to 5 seats (2026)', nota: 'About 470 steps to the top of the falls. Parking is paid with the Parka app or website.', fonti: ['parka', 'osm'] },
        { nome: 'DC-3 wreck, Sólheimasandur', gps: [63.45908, -19.36482], biglietto: 'Free; paid parking on Route 1', nota: 'Abandoned on the sand since 1973. Cars cannot go beyond the car park: 4 km on foot each way on flat sand with no shelter, 40-60 minutes each way.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Dinner at the Skógafoss campsite', cosa: 'Camp cooking with the groceries from Krónan', stato: 'usato', fonti: [] },
      ],
      dormire: 'Campsite at the foot of Skógafoss (GPS 63.52187, -19.51363), where we spent our first night in the tent. An alternative further on is the Vík campsite: about 1,950 ISK per person plus 300 ISK for a shower, with a shared kitchen; crowded in high season. Alternatives in Vík: The Barn and Farmhouse Lodge (budget), Hotel Kría (mid-range), Hótel Vík í Mýrdal (more upmarket).',
      nota: 'The DC-3 at night only makes sense with the light of late June-July and energy to spare after an already full day. Tell someone at the campsite where you are going.',
    },
    {
      numero: 3,
      titolo: 'Dyrhólaey, Vatnajökull and Jökulsárlón',
      paginaSito: '/esperienze/islanda/kayak-jokulsarlon',
      racconto:
        'A late wake-up, the wreck\'s fault. The best night in the tent was actually the first one: waking up next to the waterfall was wow. Then Dyrhólaey, Reynisfjara and the Fjaðrárgljúfur canyon. From Skaftafell the hike on Vatnajökull with Troll Expeditions, with crampons, ice axe and a guide: crevasses and blue ice. At Jökulsárlón the kayak with Ice Guide among the icebergs, with seals a few metres away: there, the only thing I could say was «wow». We reached Höfn late in the evening and spent the night at the campsite.',
      tratte: [
        { da: 'Skógafoss', a: 'Dyrhólaey', km: 27, minuti: 29 },
        { da: 'Dyrhólaey', a: 'Reynisfjara', km: 20, minuti: 24 },
        { da: 'Reynisfjara', a: 'Fjaðrárgljúfur', km: 80, minuti: 71, nelMioViaggio: 'an hour and a quarter' },
        { da: 'Fjaðrárgljúfur', a: 'Skaftafell', km: 78, minuti: 67, nelMioViaggio: 'three quarters of an hour' },
        { da: 'Skaftafell', a: 'Jökulsárlón', km: 54, minuti: 60, nelMioViaggio: 'an hour' },
        { da: 'Jökulsárlón', a: 'Höfn', km: 72, minuti: 75, nelMioViaggio: 'the last hour of driving' },
      ],
      luoghi: [
        { nome: 'Dyrhólaey', gps: [63.39972, -19.12639], biglietto: 'Parking 750 ISK per car (2026)', nota: 'Lighthouse, a lava arch over the sea and, in summer, puffins.', fonti: ['parka', 'osm'] },
        { nome: 'Reynisfjara', gps: [63.4035, -19.0474], biglietto: 'Free; parking 1,000 ISK per car for up to 4 hours (2026)', nota: 'Sneaker waves that have killed people: stay well back from the water\'s edge and follow the wave warning light. At the beach kiosk, hot dog or soup for 2,000-3,000 ISK.', fonti: ['parka', 'osm'] },
        { nome: 'Fjaðrárgljúfur', gps: [63.77125, -18.17194], biglietto: 'Parking 1,000 ISK per car, valid all day (2026)', nota: 'A canyon about a hundred metres deep, path along the rim; it can close because of mud or thaw.', fonti: ['parka', 'osm'] },
        { nome: 'Skaftafell, visitor centre', gps: [64.01667, -16.96633], biglietto: 'Parking 1,110 ISK per car up to 5 seats (2026); half price if you have already paid in another area of the park the same day', web: 'vatnajokulsthjodgardur.is', nota: 'The trails to Svartifoss and the glacier tours start here.', fonti: ['vatnajokull', 'osm'] },
        { nome: 'Vatnajökull glacier hike, Troll Expeditions', web: 'troll.is', nota: 'Guided only: the operator provides crampons, ice axe and helmet. Book ahead for July and August. Price not noted.', fonti: ['troll'] },
        { nome: 'Kayaking at Jökulsárlón, Ice Guide', gps: [64.0481, -16.17878], biglietto: 'About an hour and a half; from about 147 dollars per person (price on the Troll Expeditions website, December 2026)', orari: 'May to September', web: 'iceguide.is', nota: 'Meet at the «Iceguide» van in the lagoon car park, at least 20 minutes early. The operator provides drysuit, life jacket and boots. Ages 14 and up.', fonti: ['iceguide', 'troll-kayak'] },
        { nome: 'Jökulsárlón and Diamond Beach', gps: [64.07832, -16.22742], biglietto: 'Lagoon and beach free; park car park 1,110 ISK; amphibian boat 7,100 ISK, Zodiac 16,600 ISK (2026)', nota: 'Kayaking is only allowed with licensed operators and a guide: we were with Ice Guide. Drysuit provided.', fonti: ['icelagoon', 'vatnajokull', 'osm'] },
      ],
      mangiare: [
        { nome: 'Reynisfjara beach kiosk', cosa: 'Hot dog or soup, 2,000-3,000 ISK', stato: 'usato', fonti: [] },
      ],
      dormire: 'Höfn: Vestrahorn campsite, at the foot of the mountain, about 2,800 ISK per person including entry to Stokksnes (GPS 64.25507, -14.99405), or the municipal campsite in town, on Hafnarbraut, about 1,800 ISK. We slept at a campsite in Höfn without noting which of the two. Alternatives: Höfn HI Hostel and Guesthouse Dyngja (budget), Hotel Höfn (mid-range), Fosshotel Vatnajökull (more upmarket).',
      nota: 'The longest day of the loop: hike and kayak together only work with booked times and an early start. Petrol in Kirkjubæjarklaustur or at Skaftafell.',
    },
    {
      numero: 4,
      titolo: 'Vestrahorn, the East Fjords and Egilsstaðir',
      paginaSito: '/destinazioni/islanda/egilsstadir',
      racconto:
        'Breakfast at the campsite and the Viking Village, the 2010 film set at the foot of Vestrahorn. Then the road: Route 1 along the East Fjords, the wildest and least touristy part of the island, following every inlet. In the late afternoon Egilsstaðir, the tent at Camp Egilsstaðir and, ten minutes away, the Vök Baths on the lake.',
      tratte: [
        { da: 'Vestrahorn', a: 'Egilsstaðir', km: 178, minuti: 156, nelMioViaggio: 'along the fjords on Route 1 about 250 km, five or six hours' },
        { da: 'Egilsstaðir', a: 'Vök Baths', km: 6, minuti: 8 },
      ],
      luoghi: [
        { nome: 'Vestrahorn, Stokksnes and the Viking Village', gps: [64.24404, -14.96729], orari: 'Tickets at the Viking Café from 7:30 to 22; outside those hours, automatic kiosk', biglietto: 'About 1,200 ISK per person, free under 16 (2026)', web: 'vestrahorn.is', nota: 'The Viking Village is a set built in 2010, with horses grazing around it.', fonti: ['vestrahorn', 'osm'] },
        { nome: 'East Fjords', gps: [65.2598, -14.0049], nota: 'You drive at 50-60 km/h, past small villages and few petrol stations. Detour to Seyðisfjörður, an artists\' village at the head of a fjord, about half an hour from Egilsstaðir.', fonti: ['osm'] },
        { nome: 'Vök Baths', gps: [65.3031, -14.4475], orari: '16 September-14 June 12-22; 15 June-15 September 10-23', biglietto: 'Adults 7,690 ISK (about 56 €); towel rental 1,390 ISK', web: 'vokbaths.is', nota: 'Floating pools on Lake Urriðavatn. Book online, especially for the late afternoon. Shower without a swimsuit before going in, as in all Icelandic pools.', fonti: ['vok', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Camp Egilsstaðir, Kaupvangur 17 (GPS 65.25822, -14.40845): toilets, showers, laundry, indoor kitchens, wifi, about 2,000-2,400 ISK per person. Alternatives: Hafaldan HI Hostel in Seyðisfjörður (budget), Við Lónið Guesthouse (mid-range), Lake Hotel Egilsstaðir or Hotel Valaskjálf (more upmarket).',
      nota: 'OSRM calculates the shortest road, over the Öxi pass (road 939, gravel and steep, sometimes closed): for the fjords, stay on Route 1 along the coast.',
      costiNoti: ['Campsite 2,000-2,400 ISK per person'],
    },
    {
      numero: 5,
      titolo: 'Stuðlagil, Dettifoss and Ásbyrgi',
      paginaSito: '/destinazioni/islanda/asbyrgi',
      racconto:
        'An hour\'s drive, the last stretch on gravel, to the Stuðlagil canyon: basalt columns 30 metres high and a turquoise river. Then Dettifoss, the most powerful waterfall in Europe, which you hear before you see it, and the horseshoe canyon of Ásbyrgi, with the night at the park campsite.',
      tratte: [
        { da: 'Egilsstaðir', a: 'Stuðlagil', km: 72, minuti: 66, nelMioViaggio: 'an hour' },
        { da: 'Stuðlagil', a: 'Dettifoss (west side)', km: 126, minuti: 114, nelMioViaggio: 'two hours' },
        { da: 'Dettifoss', a: 'Ásbyrgi', km: 29, minuti: 28, nelMioViaggio: 'forty minutes' },
      ],
      luoghi: [
        { nome: 'Stuðlagil Canyon', gps: [65.1636, -15.3091], biglietto: 'Free', nota: 'West side: viewing platform near the car park. East side: a few kilometres on foot, but you get down to the bottom of the canyon. The canyon emerged after the Kárahnjúkar power plant lowered the river.', fonti: ['osm'] },
        { nome: 'Dettifoss', gps: [65.8147, -16.3845], biglietto: 'Free', nota: 'A 44-metre drop. The west side is reached on Route 862, which is paved. The path is wet with spray: shoes with grip.', fonti: ['vatnajokull', 'osm'] },
        { nome: 'Ásbyrgi and Gljúfrastofa', gps: [66.0282, -16.4887], biglietto: 'Free', web: 'vatnajokulsthjodgardur.is', nota: 'Park visitor centre at the entrance to the canyon; easy trail to the Botnstjörn pond.', fonti: ['vatnajokull', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Ásbyrgi campsite, in the national park, open from mid-May to late October: 2,800 ISK per person per night, free up to 16 with an adult, electricity 1,500 ISK per 24 hours (park price list). In high season it is worth booking. Alternatives in Kópasker, 35-40 minutes away: Kópasker Guesthouse, MELAR Guesthouse, Kópasker HI Hostel.',
      nota: 'In the north-east petrol stations are few and far between: fill up whenever you can. Take the gravel road to Stuðlagil slowly, and rental contracts often exclude damage to the underbody.',
    },
    {
      numero: 6,
      titolo: 'Húsavík, whales and Lake Mývatn',
      paginaSito: '/esperienze/islanda/whale-watching-husavik',
      racconto:
        'In Húsavík we did the RIB trip, not the one with the bigger boat. We went to see the puffin island, Lundey, full of puffins, and we saw whales very close up. At one point it was too cold and we decided to head back, even though we were well wrapped up and they had given us extra gear to cover up. The RIB costs more but is more flexible. Then Lake Mývatn, with Grjótagjá, the Hverfjall crater, the Hverir fumaroles and the Dimmuborgir lava fields, and Goðafoss before reaching Akureyri, at the Hamrar campsite.',
      tratte: [
        { da: 'Ásbyrgi', a: 'Húsavík', km: 61, minuti: 54, nelMioViaggio: 'an hour' },
        { da: 'Húsavík', a: 'Hverir (Mývatn)', km: 64, minuti: 71, nelMioViaggio: 'an hour' },
        { da: 'Hverir', a: 'Goðafoss', km: 58, minuti: 65 },
        { da: 'Goðafoss', a: 'Hamrar campsite, Akureyri', km: 38, minuti: 40, nelMioViaggio: 'three quarters of an hour' },
      ],
      luoghi: [
        { nome: 'Whale watching, Húsavík', gps: [66.04615, -17.34365], biglietto: 'Big boat: classic 3-hour tour from 12,990 ISK with North Sailing (2026). RIB: about 2 hours, costs more', web: 'northsailing.is', nota: 'Big boat or RIB? The big boat costs less and gives more shelter. The RIB costs more but is more flexible, faster and usually passes by Lundey, the puffin island (from about mid-April to mid-August). It is cold even in summer: overalls provided on board, but you need warm layers underneath. In high season book the day before. The operator from my trip is not remembered.', fonti: ['northsailing', 'rib-lundey', 'osm'] },
        { nome: 'Grjótagjá', gps: [65.62641, -16.88297], biglietto: 'Free', nota: 'A cave with a hot spring: bathing is no longer allowed, the temperature is unpredictable.', fonti: ['osm'] },
        { nome: 'Hverir, Hverfjall and Dimmuborgir', gps: [65.64114, -16.80918], biglietto: 'Natural areas with no ticket', nota: 'At Hverir stay on the walkways: the ground around the mud pools is thin and boiling hot. In summer, clouds of midges: a head net helps.', fonti: ['osm'] },
        { nome: 'Goðafoss', gps: [65.68282, -17.55062], biglietto: 'Free', nota: 'The «waterfall of the gods», linked to the Christianisation of Iceland in the year 1000.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Barbecue at the Hamrar campsite', cosa: 'With groceries bought in Akureyri', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hamrar campsite, on the edge of the Kjarnaskógur forest, Akureyri (GPS 65.64983, -18.10115): new showers and good facilities, about 1,500 ISK per person plus a fee for the tent. Alternatives: Akureyri Backpackers (budget), Centrum Hotel (mid-range), Hotel Kea (more upmarket).',
      nota: 'On my trip the car battery went flat at some point, maybe around here: a tow truck without roadside assistance costs a lot. Consider roadside cover in the rental.',
    },
    {
      numero: 7,
      titolo: 'Towards Snæfellsnes and Kirkjufell',
      paginaSito: '/destinazioni/islanda/grundarfjordur',
      racconto:
        'A day spent almost entirely on the road: about 390 km from Akureyri to the Snæfellsnes peninsula, five hours of actual driving via Route 1 and Borgarnes, six or seven with stops. Along the north-west, turf houses with grass roofs and, if you have time, the natural pool of Guðrúnarlaug. In the late afternoon Kirkjufell with its waterfall and the last night in the tent in Grundarfjörður.',
      tratte: [
        { da: 'Akureyri', a: 'Kirkjufell', km: 375, minuti: 340, nelMioViaggio: 'five hours of actual driving, six or seven with stops' },
      ],
      luoghi: [
        { nome: 'Guðrúnarlaug', gps: [65.2464, -21.80557], biglietto: 'Free entry', nota: 'Hot pool with a basic changing room, towards the Westfjords: a detour from the main road.', fonti: ['osm'] },
        { nome: 'Kirkjufell and Kirkjufellsfoss', gps: [64.92616, -23.31236], biglietto: 'Free; paid parking, about 1,000 ISK (2025)', nota: 'The car park is next to the waterfall and the classic photo needs no walking. The climb up Kirkjufell is steep and exposed: do not do it without a guide.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Grundarfjörður campsite, at the foot of Kirkjufell, with a view of the fjord; the village shops are a ten-minute walk away. In the village there is also Kirkjufell Guesthouse and Apartments; for more choice, Stykkishólmur is about 25 minutes away.',
      nota: 'Do your shopping in Akureyri or Borgarnes: there are few shops along the way.',
    },
    {
      numero: 8,
      titolo: 'Deildartunguhver and the last night in Keflavík',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'The last tent taken down slowly, a warm stop in West Iceland at Deildartunguhver and Krauma, then down towards Reykjavík and Keflavík. Car and tent returned in the late afternoon and a real bed in a hotel in Keflavík, after six nights in a tent. For dinner we went back to Kaffi Duus.',
      tratte: [
        { da: 'Kirkjufell', a: 'Deildartunguhver', km: 140, minuti: 126 },
        { da: 'Deildartunguhver', a: 'RENTATENT, Kópavogur', km: 106, minuti: 98, nelMioViaggio: 'two and a half hours with stops' },
        { da: 'RENTATENT, Kópavogur', a: 'Keflavík', km: 46, minuti: 48 },
      ],
      luoghi: [
        { nome: 'Deildartunguhver', gps: [64.66363, -21.41057], biglietto: 'Free, from the boardwalks', nota: 'The most powerful hot spring in Europe, with steam gushing non-stop. Next to it is Krauma, a paid spa with pools filled with the same water: booking recommended.', fonti: ['osm'] },
        { nome: 'Hallgrímskirkja', gps: [64.1417, -21.9266], orari: 'Church 9-20 in summer, 10-17 in winter; tower until 19:45 and 16:45', biglietto: 'Church free; tower 1,500 ISK (2026), tickets only inside the church', web: 'hallgrimskirkja.is', fonti: ['hallgrims', 'osm'] },
        { nome: 'Kolaportið', gps: [64.14889, -21.93861], orari: 'Saturday and Sunday', web: 'kolaportid.is', nota: 'The flea market by the harbour.', fonti: ['kolaportid', 'osm'] },
        { nome: 'Reykjavík municipal pools', biglietto: '1,500 ISK for adults (rate from 5 May 2026)', nota: 'Where Icelanders go: much cheaper than the thermal lagoons.', fonti: ['piscine'] },
      ],
      mangiare: [
        { nome: 'Kaffi Duus', cosa: 'Back here again on the last evening', indirizzo: 'Duusgata 10, Keflavík', gps: [64.00817, -22.55743], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Hotel in Keflavík, near the airport (name not noted). If you prefer to spend the last evening in town: KEX Hostel and Loft HI Eco Hostel (budget), Hlemmur Square (mid-range), Canopy by Hilton and The Reykjavik EDITION (more upmarket) in Reykjavík, about 45 minutes from the airport.',
      nota: 'Before returning the car, fill up and photograph it from every side: damage disputes are the most common hassle.',
    },
    {
      numero: 9,
      titolo: 'Flying home from Keflavík',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'Check-out and transfer to the airport, a few minutes from the Keflavík hotels, depending on your flight time.',
      tratte: [
        { da: 'BSÍ, Reykjavík', a: 'Keflavík Airport', km: 48, minuti: 49, mezzo: 'Flybus', nelMioViaggio: 'only if you sleep in Reykjavík' },
        { da: 'Keflavík Airport', a: 'Blue Lagoon', km: 23, minuti: 25, mezzo: 'optional' },
      ],
      luoghi: [
        { nome: 'Flybus from BSÍ', biglietto: '3,999 ISK one way', nota: 'Board at BSÍ or at the stop shown about 30 minutes before departure time. Hotel pick-up costs extra.', fonti: ['flybus'] },
        { nome: 'Blue Lagoon', gps: [63.88005, -22.44935], biglietto: 'Comfort from 11,990 ISK (about 87.50 €), the price changes with date and time', web: 'bluelagoon.com', nota: 'Booking only, luggage storage at the entrance. It is close to the eruption area and closes when there is activity: check safetravel.is first. Sat-navs sometimes route you through Grindavík, which may be closed.', fonti: ['bluelagoon', 'safetravel', 'osm'] },
      ],
      mangiare: [],
      dormire: 'No overnight stay: flight home.',
      nota: 'Be at the airport at least two hours early, more in July and August: long queues at security. For large purchases there is the VAT refund desk: keep the receipt and the product to hand.',
    },
  ],
  mappa: {
    percorso: ['Keflavík', 'Geysir', 'Skógafoss', 'Skaftafell', 'Höfn', 'Egilsstaðir', 'Ásbyrgi', 'Húsavík', 'Akureyri', 'Grundarfjörður', 'Reykjavík'],
    ritorno: ['Reykjavík', 'Keflavík'],
    legenda: 'Solid line: the Ring Road loop clockwise, with the detour to Snæfellsnes. Dashed line: back to the airport.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). With wind, gravel roads, stops and sheep on the road you almost always need more hours; the times from my trip are given separately.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: passport or ID card valid for travel abroad, not expired. No visa: Iceland is in Schengen.', fonti: ['vs'] },
        { voce: 'EES and ETIAS', valore: 'The EES only registers non-EU citizens; ETIAS is not active yet. For Italians nothing changes.' },
        { voce: 'Customs', valore: 'Alcohol is very limited, for example 1 litre of spirits, 0.75 of wine and 3 litres of beer, from age 20. Food up to 3 kg and 25,000 ISK, but no raw meat, raw eggs or unpasteurised dairy. Medicines for personal use only, up to 100 days.', fonti: ['vs'] },
        { voce: 'Driving licence', valore: 'An Italian licence is valid; Italian car insurance is valid.', fonti: ['vs'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'For Italian travellers: register your trip on the Farnesina website or with the Viaggiare Sicuri app, and leave your travel plan on safetravel.is.', fonti: ['vs', 'dsnm', 'safetravel'] },
      ],
    },
    {
      titolo: 'Health and insurance',
      righe: [
        { voce: 'EHIC', valore: 'The European Health Insurance Card (TEAM in Italy) is valid; very good healthcare facilities.', fonti: ['vs'] },
        { voce: 'Insurance', valore: 'The EHIC does not cover repatriation and transfers: Viaggiare Sicuri recommends a policy with medical expenses and repatriation. Check that it covers glacier hiking and kayaking.', fonti: ['vs'] },
        { voce: 'Vaccines', valore: 'None required.', fonti: ['vs'] },
        { voce: 'Water', valore: 'Tap water is excellent: a refillable bottle, and no bottled water at Icelandic prices.' },
      ],
    },
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Icelandic króna (ISK). On 2 December 2026, 1 € was worth 137.00 ISK.', fonti: ['vs', 'cambio'] },
        { voce: 'Cards', valore: 'Visa and Mastercard everywhere, even for tiny amounts; you almost never need cash.', fonti: ['vs'] },
        { voce: 'Petrol', valore: 'Outside towns the petrol stations are self-service and often unstaffed: you need a card with a PIN.' },
        { voce: 'Alcohol', valore: 'Only in the state-run Vínbúðin shops, with limited hours. At the arrivals duty-free it costs much less.' },
        { voce: 'Tipping', valore: 'Not expected.' },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'SIM', valore: 'Iceland is in the European Economic Area: EU roaming applies at no extra cost. 4G coverage in inhabited areas, none in the highlands.', fonti: ['vs'] },
        { voce: 'Dialling codes', valore: 'From Italy 00354; from Iceland to Italy 0039.', fonti: ['vs'] },
        { voce: 'Time zone', valore: 'UTC+0 all year, no daylight saving: one hour behind Italian time in winter, two during Italian summer time (in 2027 from 28 March to 31 October).', fonti: ['vs'] },
        { voce: 'Power', valore: '230 V, type C and F sockets: as in Italy, except for the large Italian type L plugs.' },
      ],
    },
    {
      titolo: 'Car and roads',
      righe: [
        { voce: 'Kilometre fee', valore: 'Since 1 January 2026 there is a kilometre fee: 6.95 ISK per km for cars up to 3.5 tonnes. For rental cars the law provides, as an alternative, a daily fee of 1,390 ISK for each started rental day: almost all rental companies use this and pass it on to the customer with a small commission (Blue Car Rental: 1,550 ISK a day until 31 Dec 2026, increase announced for 2027). Look for it in the contract.', fonti: ['km-fee', 'bluecar'] },
        { voce: 'Rules', valore: 'Dipped headlights always on, seat belts in the back too, warning triangle compulsory. Drink-driving punished with heavy fines and licence withdrawal.', fonti: ['vs'] },
        { voce: 'Roads', valore: 'Gravel stretches even along the Ring Road, few guardrails, single-lane bridges. F roads only with a 4x4 and only in summer. Conditions on vegagerdin.is; weather on vedur.is.', fonti: ['vs', 'vegagerdin'] },
        { voce: 'Wind', valore: 'Open car doors holding them with both hands: gusts rip them off, and basic insurance does not cover the damage.' },
        { voce: 'Parking', valore: 'Many natural sites have paid car parks with cameras: you pay with the Parka app or website, or at the national park\'s parking meter.', fonti: ['parka', 'vatnajokull'] },
        { voce: 'Roadside assistance', valore: 'Krókur +354 522 4600, Vaka +354 567 6700. Check before you leave whether your rental includes assistance.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Climate and season',
      righe: [
        { voce: 'Summer', valore: 'In Reykjavík averages of 8-14 °C; at night in the tent it drops close to 0 °C, with lots of humidity. Very changeable weather, frequent rain even in summer.', fonti: ['vs'] },
        { voce: 'Light', valore: 'In late June and July it never gets completely dark: a sleep mask for the tent.' },
        { voce: 'Campsites', valore: 'Many open from mid-May to September or October. Tents and campervans go in campsites.' },
      ],
    },
    {
      titolo: 'Volcanoes and safety',
      righe: [
        { voce: 'Crime', valore: 'Low.', fonti: ['vs'] },
        { voce: 'Reykjanes', valore: 'At the end of 2026 there is no eruption under way, but magma is accumulating beneath Svartsengi and the alert stays orange: a new eruption can start with little warning and close roads, Grindavík and the Blue Lagoon.', fonti: ['vedur', 'icelandia-vulcano'] },
        { voce: 'Eruptions and flights', valore: 'An eruption can ground flights: in that case follow the airlines, safetravel.is and civil protection.', fonti: ['vs', 'safetravel'] },
        { voce: 'Nature', valore: 'Take care on glaciers, near geysers, rapids and waterfalls and at river crossings; no mountains alone. At Reynisfjara stay back from the water\'s edge.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Etiquette',
      righe: [
        { voce: 'Pools', valore: 'Shower without a swimsuit before getting into the water: it is the rule, and staff check.' },
        { voce: 'Nature', valore: 'Walk on the paths: moss on lava takes decades to grow back. No stacking stones.' },
        { voce: 'Toilets', valore: 'Only in the facilities: many sites have paid toilets, you pay by card.' },
        { voce: 'Whale', valore: 'It is on the menu in some restaurants; whaling is allowed but highly controversial, in Iceland too.' },
      ],
    },
    {
      titolo: 'With a few more days',
      righe: [
        { voce: 'More slack', valore: 'An extra day between Höfn and Akureyri absorbs breakdowns, weather and long legs.' },
        { voce: 'Seyðisfjörður', valore: 'Half an hour from Egilsstaðir: colourful houses at the head of the fjord.' },
        { voce: 'South Snæfellsnes', valore: 'Arnarstapi, Hellnar, Djúpalónssandur and the Vatnshellir cave.' },
        { voce: 'Þingvellir', valore: 'The park of the rift between the plates, on the Golden Circle, skipped on this trip.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergencies (police, ambulance, fire brigade, rescue)', valore: '112', fonti: ['vs'] },
      { voce: 'Medical advice line (Heilsuvera)', valore: '1700' },
      { voce: 'Reykjanes police', valore: '+354 444 2200', fonti: ['vs'] },
      { voce: 'South coast police', valore: '+354 444 2000', fonti: ['vs'] },
      { voce: 'North-east police', valore: '+354 444 2800', fonti: ['vs'] },
      { voce: 'Italian Embassy in Oslo, emergency mobile', valore: '+47 92 42 42 70', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Italian honorary consulate general in Reykjavík', cosa: 'First point of contact in Iceland; Tuesday 10-12 and Friday 14-16', indirizzo: 'Suðurlandsbraut 6, 2nd floor, Reykjavík', telefono: '+354 698 1223 · reykjavik.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Embassy of Italy in Oslo', cosa: 'Responsible for Iceland, where there is no Italian embassy', indirizzo: 'Inkognitogata 7, 0258 Oslo, Norway', telefono: '+47 23 08 49 00 · emergencies +47 92 42 42 70 · ambasciata.oslo@esteri.it', web: 'amboslo.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Landspítali, Fossvogur emergency department', cosa: 'Reykjavík, university hospital: the country\'s main emergency department', indirizzo: 'Áland 6, 108 Reykjavík', telefono: '+354 543 2000 (emergency department) · +354 543 1000 (switchboard)', stato: 'ufficiale', fonti: ['lsh'] },
      { nome: 'Sjúkrahúsið á Akureyri', cosa: 'The hospital of the north, the closest to Mývatn, Húsavík and Ásbyrgi', indirizzo: 'Eyrarlandsvegur, 600 Akureyri', telefono: '+354 463 0100', web: 'sak.is', stato: 'ufficiale', avviso: 'Address and number from secondary sources: double-check them.', fonti: ['sak'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Rentals and activities',
      voci: [
        { nome: 'Sixt Iceland', cosa: 'Rental cars, pick-up at Keflavík Airport', web: 'sixt.is', stato: 'usato', fonti: [] },
        { nome: 'RENTATENT', cosa: 'Rental of tents and camping gear', indirizzo: 'Vesturvör 32b, 200 Kópavogur', gps: [64.11536, -21.94221], stato: 'usato', fonti: ['osm'] },
        { nome: 'Troll Expeditions', cosa: 'Guided hike on Vatnajökull from Skaftafell', web: 'troll.is', stato: 'usato', fonti: ['troll'] },
        { nome: 'Ice Guide', cosa: 'Kayaking among the icebergs at Jökulsárlón', web: 'iceguide.is', stato: 'usato', fonti: ['iceguide'] },
        { nome: 'North Sailing', cosa: 'Whale watching from Húsavík (the operator from my trip is not remembered)', web: 'northsailing.is', stato: 'non-provato', fonti: ['northsailing'] },
        { nome: 'Konvin Hotel', cosa: 'First night, airport area', indirizzo: 'Keilisbraut 762, Ásbrú, Reykjanesbær', stato: 'usato', fonti: ['osm'] },
      ],
    },
    {
      gruppo: 'Transport and information',
      voci: [
        { nome: 'Flybus', cosa: 'Keflavík-BSÍ shuttle', telefono: '+354 599 0000', web: 'flybus.is', stato: 'ufficiale', fonti: ['flybus'] },
        { nome: 'Strætó', cosa: 'Bus 55 and scheduled buses', web: 'straeto.is', stato: 'usato', fonti: ['straeto55'] },
        { nome: 'SafeTravel', cosa: 'Alerts, closures, travel plan', web: 'safetravel.is', stato: 'ufficiale', fonti: ['safetravel'] },
        { nome: 'Vegagerðin', cosa: 'Road conditions', web: 'vegagerdin.is', stato: 'ufficiale', fonti: ['vegagerdin'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Keflavík', nota: 'not noted' },
      { voce: 'Rental car and tent', nota: 'not noted; plus the kilometre fee charge, about 1,400-1,600 ISK a day' },
      { voce: 'Flybus', costo: '3,999 ISK', nota: 'about 29 € one way' },
      { voce: 'Bus 55', costo: '2,400 ISK', nota: 'to Reykjavík; on my trip the short ride cost about 4 €' },
      { voce: 'Campsites', costo: '1,500-2,800 ISK per person per night', nota: 'about 11-20 €; shower sometimes extra' },
      { voce: 'Parking at natural sites', costo: '750-1,110 ISK each', nota: 'per car' },
      { voce: 'Dinner at Kaffi Duus', costo: 'about 30 €', nota: 'on my trip, the first evening' },
      { voce: 'Lunch at Reynisfjara', costo: '2,000-3,000 ISK', nota: 'on my trip' },
      { voce: 'Glacier hike and kayak', nota: 'prices from my trip not noted; kayaking with Ice Guide today from about 147 dollars' },
      { voce: 'Vök Baths', costo: '7,690 ISK', nota: 'about 56 €' },
      { voce: 'Whale watching', costo: 'from 12,990 ISK', nota: 'about 95 € on the big boat; the RIB costs more' },
      { voce: 'Blue Lagoon', costo: 'from 11,990 ISK', nota: 'about 87.50 €' },
      { voce: 'Hallgrímskirkja tower', costo: '1,500 ISK' },
      { voce: 'Groceries and meals', nota: 'shared kitty; food is very expensive: bring some from home' },
      { voce: 'Tow truck without roadside assistance', nota: 'on my trip, «a ton of money»: better to have cover in the rental' },
    ],
    nota: 'No total was worked out on the trip. The figures are published 2026 rates or the ones noted on my trip. You pay for almost everything by card.',
    cambio: 'Reference exchange rate: 1 € = 137.00 ISK (ECB, 2 Dec 2026). For 1,000 ISK count about 7.30 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['ID card or passport', 'Driving licence for whoever drives (better two drivers)', 'European Health Insurance Card (EHIC/TEAM) and travel insurance', 'Card with a PIN, plus a spare one', 'Bookings for car, tent, glacier, kayak', 'This guide'] },
    { gruppo: 'Camping', voci: ['50-60 litre backpack to check in, no wheeled suitcase', 'Sleeping bag for temperatures close to 0 °C', 'Sleeping mat and pillow, if you do not rent them', 'Sleep mask', 'Head torch', 'Mug, penknife, water bottle', 'Power bank: at campsites you can charge once a day'] },
    { gruppo: 'Clothes', voci: ['Thermal underwear', 'Waterproof jacket and trousers with a hood (no umbrella)', 'Fleece or light down jacket', 'Hiking shoes and a spare pair', 'Hat, neck warmer, gloves, long socks', 'An old swimsuit: geothermal water ruins fabrics', 'Changes of clothes for nine days: few washing machines at campsites'] },
    { gruppo: 'Miscellaneous', voci: ['Midge head net for Mývatn', 'Waterproof pouch for phone and documents on the boat', 'First-aid kit: anti-diarrhoeal, anti-nausea, fever reducer, painkiller', 'Coffee and a moka pot from home'] },
  ],
  lingua: {
    nome: 'Icelandic, with pronunciation spelled the Italian way',
    pronuncia: 'The transcription is read as Italian: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), and the accent mark shows the stressed syllable. «þ» is the th of English «think», «ð» the th of «this» (written dh). «á» is read au, «ó» ou, «æ» ai, «ö» like the French eu. «ll» sounds roughly like «tl», «hv» like «kv». The stress always falls on the first syllable. Almost everyone speaks English.',
  },
  frasario: [
    {
      gruppo: 'Greetings and courtesy',
      frasi: [
        { it: 'Hi', loc: 'hà-i', scritto: 'hæ' },
        { it: 'Good morning', loc: 'gòu-dhan dài-in', scritto: 'góðan daginn' },
        { it: 'Good evening', loc: 'gott kvöld', scritto: 'gott kvöld' },
        { it: 'Thank you', loc: 'tak fì-rir', scritto: 'takk fyrir' },
        { it: 'Please', loc: 'vìn-sam-le-gast', scritto: 'vinsamlegast' },
        { it: 'Excuse me', loc: 'àf-sa-kidh', scritto: 'afsakið' },
        { it: 'Goodbye', loc: 'bless', scritto: 'bless' },
      ],
    },
    {
      gruppo: 'Getting around and shopping',
      frasi: [
        { it: 'Where is…?', loc: 'kvar er…?', scritto: 'hvar er…?' },
        { it: 'How much is it?', loc: 'kvadh kòs-tar thèt-ta?', scritto: 'hvað kostar þetta?' },
        { it: 'Campsite', loc: 'tial-svai-dhi', scritto: 'tjaldsvæði' },
        { it: 'Petrol station', loc: 'ben-sin-stödh', scritto: 'bensínstöð' },
        { it: 'Road closed', loc: 've-gur lo-kadhur', scritto: 'vegur lokaður', nota: 'on road signs' },
        { it: 'I don\'t understand', loc: 'eg skil-ek-i', scritto: 'ég skil ekki' },
      ],
    },
    {
      gruppo: 'Nature',
      frasi: [
        { it: 'Waterfall', loc: 'foss', scritto: 'foss' },
        { it: 'Glacier', loc: 'iö-kudl', scritto: 'jökull' },
        { it: 'Lagoon', loc: 'loun', scritto: 'lón' },
        { it: 'Danger', loc: 'hàt-ta', scritto: 'hætta' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'The bill, please', loc: 'reik-nin-ginn, tak', scritto: 'reikninginn, takk' },
        { it: 'Water', loc: 'vat-n', scritto: 'vatn' },
        { it: 'Meat soup', loc: 'kiöt-su-pa', scritto: 'kjötsúpa' },
        { it: 'Fish', loc: 'fiskur', scritto: 'fiskur' },
      ],
    },
    {
      gruppo: 'Emergencies',
      frasi: [
        { it: 'Help!', loc: 'hial-pi!', scritto: 'hjálp!' },
        { it: 'I need a doctor', loc: 'eg thàrf lài-kni', scritto: 'ég þarf lækni' },
        { it: 'Hospital', loc: 'siuk-ra-hus', scritto: 'sjúkrahús' },
        { it: 'Police', loc: 'lög-re-gla', scritto: 'lögregla' },
        { it: 'The car won\'t start', loc: 'bìl-linn fer ek-i ì gang', scritto: 'bíllinn fer ekki í gang' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'eitn', scritto: 'einn' },
    { it: '2', loc: 'tveir', scritto: 'tveir' },
    { it: '3', loc: 'thriir', scritto: 'þrír' },
    { it: '4', loc: 'fiou-rir', scritto: 'fjórir' },
    { it: '5', loc: 'fimm', scritto: 'fimm' },
    { it: '10', loc: 'ti-u', scritto: 'tíu' },
    { it: '20', loc: 'tu-tu-gu', scritto: 'tuttugu' },
    { it: '50', loc: 'fimm-ti-u', scritto: 'fimmtíu' },
    { it: '100', loc: 'hun-dradh', scritto: 'hundrað' },
    { it: '200', loc: 'tvö hun-drudh', scritto: 'tvö hundruð' },
    { it: '500', loc: 'fimm hun-drudh', scritto: 'fimm hundruð' },
    { it: '1,000', loc: 'thu-sund', scritto: 'þúsund' },
  ],
  pagineSito: [
    { titolo: 'The trip: Iceland in a tent', path: '/viaggi/islanda-2023' },
    { titolo: 'Iceland, the country page', path: '/destinazioni/islanda' },
    { titolo: 'Camping in Iceland', path: '/esperienze/islanda/campeggio-in-islanda' },
    { titolo: 'Vatnajökull glacier hike', path: '/esperienze/islanda/trekking-ghiacciaio-vatnajokull' },
    { titolo: 'Kayaking at Jökulsárlón', path: '/esperienze/islanda/kayak-jokulsarlon' },
    { titolo: 'The DC-3 wreck', path: '/esperienze/islanda/relitto-aereo-solheimasandur' },
  ],
  nonVerificato: [
    'Exact day and starting car park of the Litli-Hrútur climb: not remembered',
    'End of the last Sundhnúkur eruption on 5 August 2025: figure from a tourism source, not from an official bulletin',
    'Prices from my trip for the hike with Troll Expeditions and the kayak with Ice Guide; whale-watching operator not remembered; 2026 price of the Húsavík RIBs',
    'Seljalandsfoss parking: 700 ISK on my trip, 900-1,000 ISK in 2025; 2026 rate not confirmed. Kirkjufell parking: 2025 rate',
    '2026 prices of the Skógafoss, Vík, Höfn, Hamrar and Grundarfjörður campsites (figures from my trip or from the website)',
    'Address and phone number of the Akureyri hospital and the 1700 medical advice number',
    'Which of the two Höfn campsites, name of the hotel on the last night in Keflavík, place where the car broke down: not noted',
    '2027 rate of the daily kilometre-fee charge (increase announced, tied to the budget law)',
  ],
  consultate: 'Consulted on 2 December 2026. In Iceland prices, parking and the status of the volcanic areas change often: before you leave, check the official source and safetravel.is.',
  fonti,
}
