import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/bulgaria-bansko-rila.ts.
 *
 * PDF guide «Bulgaria on the snow». The story comes from
 * src/content/viaggi/11-bulgaria-bansko-rila.md and from
 * src/content/viaggi-dati/bulgaria-bansko-rila.ts. Trip of March 2025; Rick does not
 * remember the name of the Bansko hotel; after Rila one night in central Sofia. Country data:
 * Viaggiare Sicuri, Bulgaria page (revised 30 Jul 2026, in force on 2 Dec 2026).
 * Bulgaria has used the euro since 1 Jan 2026: the trip's lev prices are converted
 * at the fixed rate of 1.95583.
 * Prices and opening hours rechecked on the official websites on 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap data. Coordinates: OpenStreetMap
 * (the same as the site's destination pages).
 */

export const guidaBulgariaBanskoRila: Guida = {
  slug: "bulgaria-bansko-rila",
  tripSlug: "bulgaria-bansko-rila",
  paese: "Bulgaria",
  titolo: "Bulgaria on the snow",
  sottotitolo: "Six days between the slopes of Bansko and Rila Monastery, by car from Sofia. 2026/27 ski passes, winter roads, prices in euros and useful numbers.",
  autore: "Rick",
  verificatoAl: "December 2026",
  intro: [
    "I went to Bansko in March 2025. I didn't expect great things from skiing in Bulgaria, and so it was: nice, well-groomed slopes, nothing over the top compared with the Alps. You go for the slightly exotic experience of skiing off the usual circuit, spending little. The surprise ending was Rila Monastery, on the way back to Sofia.",
    "In this guide you will find the legs with kilometres and times, the ski pass and the dates of the 2026/27 season, the rules for driving in winter, the vignette, the Rila museums, the embassy and hospitals, and a Bulgarian phrasebook with the Cyrillic alphabet.",
    "Since 1 January 2026 Bulgaria has used the euro. Until the end of 2026 prices are displayed in euros and in leva; the lev figures in older accounts are divided by 1.95583. I rechecked the data in December 2026: the ski pass has gone up since my trip.",
  ],
  cosaInPiu: [
    "One page per day with kilometres, driving times, GPS coordinates and QR codes",
    "Ski pass, gondola and dates of the 2026/27 season in Bansko",
    "Compulsory winter tyres, snow chains, electronic vignette and prices in euros",
    "2026 opening hours and prices of Rila Monastery and its museums",
    "Embassy in Sofia with the emergency number in Italian, hospitals",
    "The alternatives for sleeping near the gondola",
    "Budget in euros, ski packing list, Bulgarian phrasebook and numbers",
  ],
  tappe: [
    { nome: "Sofia", gps: [42.6959, 23.3328], giorno: "Day 1 · Day 6", etichetta: "destra" },
    { nome: "Bansko", gps: [41.83933, 23.48871], giorno: "Days 1-4", etichetta: "destra" },
    { nome: "Todorka", gps: [41.75274, 23.43179], giorno: "Days 2-4", etichetta: "sinistra" },
    { nome: "Rila Monastery", gps: [42.13331, 23.34012], giorno: "Day 5", etichetta: "sinistra" },
    { nome: "Boyana", gps: [42.6447, 23.2665], giorno: "Day 6", etichetta: "sinistra" },
  ],
  giorni: [
    {
      numero: 1,
      titolo: "From Sofia to Bansko",
      paginaSito: "/destinazioni/bulgaria/bansko",
      racconto:
        "After landing in Sofia, we picked up the car at the airport and set off for Bansko, south along the Struma motorway and then up the valley to Razlog. At the hotel in the late afternoon, a first walk around the old town between the Holy Trinity church and the Vaptsarov house-museum, and a welcome dinner in a mehana: kapama, banitsa, shopska salad and rakia.",
      tratte: [
        { da: "Sofia Airport", a: "Bansko", km: 168, minuti: 135, nelMioViaggio: "2 to 2 and a half hours" },
      ],
      luoghi: [
        { nome: "Sofia Airport (SOF)", gps: [42.6884, 23.4146], web: "sofia-airport.eu", nota: "Car hire in arrivals. Taxis only from the official OK Supertrans desk, metered. From Terminal 2 the M4 metro line goes to the centre. There is no Uber in Bulgaria.", fonti: ["vs", "osm"] },
        { nome: "Bansko old town", gps: [41.83933, 23.48871], orari: "Always open", nota: "Stone and timber houses of the Bansko school; you can walk round it in an hour.", fonti: ["osm"] },
        { nome: "Holy Trinity Church", gps: [41.83539, 23.48706], biglietto: "Free entry", nota: "Shoulders and knees covered.", fonti: ["osm"] },
        { nome: "Nikola Vaptsarov House-Museum", gps: [41.8375, 23.4888], nota: "The poet's house, on the square. 2026 opening hours and price not verified.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Mehana in the old town", cosa: "Kapama in an earthenware pot, banitsa, shopska salad and rakia. On the trip 15-20 € per person for dinner", stato: "usato", avviso: "Name of the restaurant not recorded.", fonti: [] },
      ],
      dormire: "Hotel a few minutes' walk from the gondola station; I don't remember its name. Alternatives mentioned on the trip: Hotel Dumanov and La Vien Guest House (budget), Hotel Ida and MPM Hotel Sport (mid-range), Kempinski Hotel Grand Arena, opposite the gondola, and Premier Luxury Mountain Resort (upmarket).",
      nota: "From 15 November to 1 March winter tyres are compulsory; with snow and ice you need chains, and with chains the limit is 50 km/h. Travel in daylight: the last stretch towards Bansko may be snowy. Ask at the desk whether the car has the vignette.",
    },
    {
      numero: 2,
      fino: 4,
      titolo: "Skiing in Bansko",
      paginaSito: "/esperienze/bulgaria/sci-bansko",
      racconto:
        "Three full days on the slopes of Bansko: the gondola from 990 to 1,660 metres, the three areas of Banderishka Polyana, Chalin Valog and Shiligarnika, and Todorka at the top. The ski area is honest but unpretentious, with modern lifts and few queues. I remember the Batman statue on the slopes, a nice touch. Eating in the mountain huts is not cheap: Alpine prices. The long run down to the town, floodlit one evening a week, was the best moment on the snow.",
      tratte: [],
      senzaStrada: "Three days without the car: from the hotel you walk to the gondola, which leaves from the town.",
      luoghi: [
        { nome: "Bansko Ski Zone, gondola base station", gps: [41.82709, 23.4775], orari: "Season from 1 December 2026 to 11 April 2027 according to the price list; the announced opening is 3 December 2026. Gondola 8:30-17", biglietto: "Adult 1-day ski pass 45 € (2026/27); gondola return for pedestrians 28 €; season pass 870 €", telefono: "+359 749 84480 · +359 749 88942", web: "banskoski.com", nota: "The promotional prices announced by the resort are valid until 10 Dec 2026, at the MAXSPORT shops and the Ulen ticket desks at the gondola. In high season the queue forms in the morning: arrive early.", fonti: ["bansko-prezzi", "bansko-home", "osm"] },
        { nome: "Todorka", gps: [41.75274, 23.43179], nota: "The top of the ski area, over 2,500 metres, with the most demanding black run. Views over the Pirin.", fonti: ["osm"] },
        { nome: "Floodlit run down to the town", nota: "About 7.5 km from the upper area down to Bansko; night skiing is one evening a week. Ask the resort for the 2026/27 day and times.", fonti: [] },
        { nome: "Equipment hire", nota: "Lots of shops in the town, at lower prices than in the Alps. It is worth trying on boots and skis the evening before.", fonti: [] },
      ],
      mangiare: [
        { nome: "Sopranos and Happy End Bar", cosa: "Après-ski at the foot of the gondola", stato: "non-provato", fonti: [] },
        { nome: "Mehanas in the old town", cosa: "Dinners at low prices, often with live music; away from the tourist centre you spend less", stato: "usato", fonti: [] },
      ],
      dormire: "The same hotel near the gondola.",
      costiNoti: ["On the trip the day pass was around 35-40 €, bought online with the discount; beer at the mountain hut about 1.50-2 €"],
    },
    {
      numero: 5,
      titolo: "Rila Monastery",
      paginaSito: "/destinazioni/bulgaria/monastero-rila",
      racconto:
        "The day was for Rila Monastery, the largest in Bulgaria and a UNESCO World Heritage Site: a detour on the way back towards Sofia. Inside the stone walls is the Church of the Nativity, with five domes, covered in vividly coloured frescoes. After the days on the snow it was the twist of the trip, and probably the strongest memory.",
      tratte: [
        { da: "Bansko", a: "Rila Monastery", km: 95, minuti: 107, nelMioViaggio: "about 2 hours" },
        { da: "Rila Monastery", a: "Sofia, Boyana Church", km: 115, minuti: 110, nelMioViaggio: "about 2 hours" },
      ],
      luoghi: [
        { nome: "Rila Monastery complex", gps: [42.13331, 23.34012], biglietto: "Complex and church free", web: "rilskimanastir.org", nota: "Shoulders and knees covered in church; no photos or videos inside the religious buildings. Outside the walls, restaurants and stalls for lunch.", fonti: ["rila", "osm"] },
        { nome: "Church of the Nativity of the Virgin", gps: [42.13339, 23.34018], orari: "Monday-Thursday 6:30-18, Friday-Sunday 6:30-18:30 according to the site's page", biglietto: "Free", fonti: ["osm"] },
        { nome: "Museum of Church History and Rafail's Cross", gps: [42.13334, 23.34072], biglietto: "5 € adults (2026)", nota: "Manuscripts, icons and the carved wooden cross with over 1,500 figures.", fonti: ["rila-museo", "osm"] },
        { nome: "Hrelyo Tower", gps: [42.1336, 23.34021], biglietto: "3 € adults according to the site's page", nota: "The 14th-century tower in the middle of the courtyard, the oldest part of the complex.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Restaurants outside the monastery walls", cosa: "Quick lunch before setting off again", stato: "non-provato", fonti: [] },
      ],
      dormire: "After the monastery we went back to Sofia and slept one night in the centre; I don't remember the name of the hotel. The centre is handy for the walking tour the next day, and the airport is about 10 km away.",
      nota: "For the monastery you leave the Struma motorway at Kocherinovo. The road up the Rila valley can be icy in winter: leave early and reach Sofia in daylight.",
      costiNoti: ["Museum of Church History: 5 € (2026)"],
    },
    {
      numero: 6,
      titolo: "Sofia and home",
      paginaSito: "/destinazioni/bulgaria/monastero-rila",
      racconto:
        "Last stretch towards Sofia and car returned at the airport. With an afternoon flight, the morning is enough for the centre: the Alexander Nevsky cathedral with its golden domes, the Rotunda of St George in the courtyard between the government buildings and the Roman remains of Serdica in the metro underpass. Before entering the city, from the south, there is Boyana Church.",
      tratte: [
        { da: "Boyana Church", a: "Alexander Nevsky Cathedral", km: 9, minuti: 13 },
        { da: "Sofia centre", a: "Sofia Airport", km: 11, minuti: 13 },
      ],
      luoghi: [
        { nome: "Boyana Church", gps: [42.6447, 23.2665], orari: "Roughly 9-17:30 in winter, 9:30-18 in summer", nota: "UNESCO World Heritage Site, frescoes from 1259. You go in in small groups for a few minutes: on busy days there is a wait. No photos inside. 2026 price in euros not verified.", fonti: ["nim", "osm"] },
        { nome: "Alexander Nevsky Cathedral", gps: [42.6959, 23.3328], biglietto: "Free entry to the church", nota: "Shoulders and knees covered.", fonti: ["osm"] },
        { nome: "Rotunda of St George and Serdica", gps: [42.6969, 23.3229], nota: "The rotunda is in the courtyard behind the Sofia Balkan hotel; the remains of Serdica are in the underpass of Serdika metro station.", fonti: ["osm"] },
        { nome: "Sofia Metro", biglietto: "Single journey 0.80 €; you can also pay by contactless card at the gates", web: "metropolitan.bg", nota: "Line M4 links Terminal 2 with the centre (Serdika) in about 20 minutes. From Terminal 1 a free shuttle to T2.", fonti: ["metro"] },
      ],
      mangiare: [],
      dormire: "No night: departure day.",
      nota: "Before returning the car fill up the tank and photograph it, as at pick-up. Be at the airport at least two hours before your flight.",
    },
  ],
  mappa: {
    percorso: ["Sofia", "Bansko", "Todorka"],
    ritorno: ["Bansko", "Rila Monastery", "Boyana", "Sofia"],
    legenda: "Solid line: from Sofia to Bansko along the Struma and the slopes up to Todorka. Dashed line: the way back with the detour to Rila Monastery.",
    notaTempi: "Estimated times without traffic (OSRM on OpenStreetMap). With snow, chains or lorries on the Struma allow much more; the Rila road is slow in winter.",
    notaTempiFonti: ["osrm"],
    scalaKm: 25,
  },
  primaDiPartire: [
    {
      titolo: "Documents and entry",
      righe: [
        { voce: "Document", valore: "For Italian citizens: an ID card valid for travel abroad or a passport. Bulgaria is in the EU and has been a full Schengen member since 1 January 2025.", fonti: ["vs"] },
        { voce: "ID card in good condition", valore: "The Bulgarian border police have turned away Italians with damaged ID cards or cards renewed with the municipal certificate. Bring an intact CIE (Italian electronic ID card) or your passport. A driving licence and the AT card are not valid as identity documents.", fonti: ["vs"] },
        { voce: "Two documents", valore: "Viaggiare Sicuri advises carrying two and keeping them separate: if they are stolen the embassy issues an emergency document, but on public holidays only in serious cases.", fonti: ["vs"] },
        { voce: "EES and ETIAS", valore: "The EES only registers non-EU citizens; ETIAS is not yet active. For Italians nothing changes." },
        { voce: "Dove Siamo nel Mondo", valore: "Italian travellers can register their trip on the Farnesina (Italian Foreign Ministry) website or with the Viaggiare Sicuri app.", fonti: ["vs", "dsnm"] },
      ],
    },
    {
      titolo: "Health and insurance",
      righe: [
        { voce: "Health card", valore: "The European Health Insurance Card (TEAM in Italy) is valid. Healthcare is generally satisfactory; a policy with medical expenses and repatriation is recommended.", fonti: ["vs"] },
        { voce: "Skiing", valore: "For injuries on the slopes add winter sports cover, with rescue and repatriation." },
        { voce: "Vaccinations", valore: "None compulsory.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Money",
      righe: [
        { voce: "Currency", valore: "Euro since 1 January 2026; since 1 February 2026 the lev is no longer in circulation. Until the end of 2026 prices are displayed in euros and in leva (1 € = 1.95583 leva).", fonti: ["vs"] },
        { voce: "Cards", valore: "Accepted in hotels, at the lifts and in restaurants in the centre. Viaggiare Sicuri advises using them only in larger places and turning on text alerts. For mehanas outside the centre and small shops, cash.", fonti: ["vs"] },
        { voce: "Exchange", valore: "With the euro there is no need to change money. Beware of people offering to change money in the street.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Driving in winter",
      righe: [
        { voce: "Licence", valore: "An Italian driving licence is enough; Italian car insurance is valid.", fonti: ["vs"] },
        { voce: "Tyres and chains", valore: "Winter tyres compulsory from 15 November to 1 March. With snow and ice chains are compulsory, and with chains the limit is 50 km/h.", fonti: ["vs"] },
        { voce: "Vignette", valore: "Electronic, on vinetki.bg: 4.09 € per day, 5.11 € for the weekend, 7.67 € for a week, 15.34 € for a month. Rental cars usually have it: ask at pick-up.", fonti: ["vs"] },
        { voce: "Lights and equipment", valore: "Dipped headlights always on; on board a warning triangle, fire extinguisher, first-aid kit and high-visibility vest.", fonti: ["vs"] },
        { voce: "Alcohol", valore: "Limit 0.5 g/l; drink-driving is a criminal offence.", fonti: ["vs"] },
        { voce: "Road safety", valore: "Bulgaria is second in the EU for road deaths: 74 per million inhabitants in 2024, against an average of 44. Avoid long stretches at night.", fonti: ["eurostat", "vs"] },
        { voce: "Police", valore: "Only stop for uniformed officers and marked cars; for fines ask for a receipt.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "From Sofia to Bansko without a car",
      righe: [
        { voce: "Transfer", valore: "Shared about 15-30 € per person, private 80-90 € per car, 2 and a half to 3 hours. At high-season weekends seats run out: book ahead." },
        { voce: "Bus", valore: "About 20-22 €, but you have to go via Sofia central bus station: 3-5 hours in all, awkward with skis." },
        { voce: "Train and minibus", valore: "Train to Blagoevgrad and minibus to Bansko: slow." },
      ],
    },
    {
      titolo: "Phone, power, time",
      righe: [
        { voce: "Roaming", valore: "Bulgaria is covered by EU roaming. 4G/5G network with A1, Vivacom and Yettel; a local SIM requires ID.", fonti: ["vs"] },
        { voce: "Time zone", valore: "One hour ahead of Italy all year (UTC+2 in winter, UTC+3 in summer time, which in 2027 runs from 28 March to 31 October).", fonti: ["vs"] },
        { voce: "Sockets", valore: "230 V, type C and F sockets as in Italy; for the large Italian plugs you need an adaptor." },
        { voce: "Dialling codes", valore: "From Italy 00359; from Bulgaria to Italy 0039.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Climate and season",
      righe: [
        { voce: "Winter", valore: "Continental and harsh: in January and February it can drop to -10/-15 °C.", fonti: ["vs"] },
        { voce: "Ski season", valore: "In Bansko from 1 December 2026 to 11 April 2027 (opening announced for 3 December). Most of the slopes have artificial snow.", fonti: ["bansko-prezzi", "bansko-home"] },
        { voce: "Off season", valore: "In summer the same area is a base for trekking in Pirin National Park." },
      ],
    },
    {
      titolo: "Safety and etiquette",
      righe: [
        { voce: "Petty crime", valore: "Bag snatching and theft of documents, above all in Sofia: keep an eye on bags and phones.", fonti: ["vs"] },
        { voce: "Car", valore: "Park in visible or guarded places and leave nothing in sight.", fonti: ["vs"] },
        { voce: "Taxis", valore: "Check the fare displayed on the window and the driver's badge.", fonti: ["vs"] },
        { voce: "Drugs", valore: "No distinction between soft and hard drugs: prison sentences even for possession.", fonti: ["vs"] },
        { voce: "Yes and no", valore: "Many Bulgarians shake their heads to say yes and nod to say no: if in doubt, ask out loud." },
        { voce: "Monasteries and churches", valore: "Shoulders and knees covered, no photos inside, silence during services." },
      ],
    },
    {
      titolo: "With a few more days",
      righe: [
        { voce: "Seven Rila Lakes", valore: "In summer, from the hut reached by chairlift from Panichishte." },
        { voce: "Banya", valore: "The village of hot springs a few kilometres from Bansko, for a soak after skiing." },
        { voce: "Plovdiv", valore: "The city with the Roman theatre, about two hours from Sofia." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: "Emergencies, single number", valore: "112, in English too", fonti: ["vs"] },
      { voce: "Police · Ambulance · Fire brigade", valore: "166 · 150 · 160", fonti: ["vs"] },
      { voce: "Roadside assistance", valore: "146 · +359 2 91146", fonti: ["vs"] },
      { voce: "Embassy of Italy, emergencies in Italian", valore: "+359 888 466 577 (Mon-Fri 18-22, public holidays 8-22)", fonti: ["vs"] },
    ],
    ambasciata: [
      { nome: "Embassy of Italy in Sofia", cosa: "Covers the whole country; the consular office issues emergency travel documents (Mon-Fri 9-12, Tue and Thu also 15-16)", indirizzo: "Ul. Shipka 2, 1000 Sofia", telefono: "+359 2 921 7300 · emergencies +359 888 466 577 · ambasciata.sofia@esteri.it · ambsofia.consolare@esteri.it", web: "ambsofia.esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Honorary consulate in Plovdiv", cosa: "Mon-Fri 9-13", indirizzo: "Ul. Petko Karavelov 26, Business Center Evropa, 2nd floor, 4000 Plovdiv", telefono: "+359 32 265 266 · plovdiv.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
    ],
    ospedali: [
      { nome: "UMBALSM N. I. Pirogov", cosa: "Sofia, the country's main emergency hospital, open 24 hours", indirizzo: "Bul. General Totleben 21, 1606 Sofia", telefono: "+359 2 915 4411 (emergencies)", stato: "ufficiale", fonti: ["vs", "pirogov"] },
      { nome: "Acibadem City Clinic", cosa: "Sofia, private hospital", telefono: "+359 2 403 4000", stato: "ufficiale", fonti: ["vs"] },
      { nome: "MBAL Dr. Asen Velev, Razlog", cosa: "The nearest hospital to Bansko, about 6 km away", indirizzo: "Razlog", stato: "ufficiale", avviso: "Address and phone number not verified: in an emergency call 112.", fonti: ["razlog"] },
    ],
  },
  contatti: [
    {
      gruppo: "Snow and roads",
      voci: [
        { nome: "Bansko Ski Zone", cosa: "Ski passes, lift times, open runs", telefono: "+359 749 84480 · +359 749 88942", web: "banskoski.com", stato: "ufficiale", fonti: ["bansko-prezzi", "bansko-home"] },
        { nome: "Electronic vignettes", cosa: "Buying and checking the vignette", web: "vinetki.bg", stato: "ufficiale", fonti: ["vs"] },
        { nome: "Sofia Airport", cosa: "Flights, terminals, information", telefono: "+359 2 937 2211 (departures) · +359 2 937 2212 (arrivals)", web: "sofia-airport.eu", stato: "ufficiale", fonti: ["vs"] },
      ],
    },
    {
      gruppo: "Visits",
      voci: [
        { nome: "Rila Monastery", cosa: "Opening hours, museums, rules for visitors", web: "rilskimanastir.org", stato: "ufficiale", fonti: ["rila"] },
        { nome: "National Museum of History", cosa: "Manages Boyana Church", web: "historymuseum.org", stato: "ufficiale", fonti: ["nim"] },
        { nome: "Sofia-Bansko transfer", cosa: "Traventuria, Bansko Shuttle, Welcome Pickups, mentioned on the trip as alternatives to the car", stato: "non-provato", avviso: "Prices and contacts to be checked when booking.", fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: "Flight Italy-Sofia" },
      { voce: "Rental car with winter tyres and vignette", nota: "price not recorded" },
      { voce: "Fuel Sofia-Bansko-Rila-Sofia", nota: "about 380 km" },
      { voce: "1-day ski pass 2026/27", costo: "45 €", nota: "35-40 € on the trip" },
      { voce: "Ski pass, three days", costo: "about 135 €", nota: "at the daily price; ask for the multi-day price list" },
      { voce: "Ski and boot hire", nota: "in the town's shops, price not recorded" },
      { voce: "Dinner in a mehana", costo: "15-20 € per person", nota: "on the trip" },
      { voce: "Beer at the mountain hut", costo: "1.50-2 €", nota: "on the trip" },
      { voce: "Rila museum", costo: "5 €" },
      { voce: "Sofia Metro, single journey", costo: "0.80 €" },
      { voce: "Shared transfer Sofia-Bansko (alternative)", costo: "15-30 € per person" },
      { voce: "Hotels, 5 nights" },
    ],
    nota: "2026 prices from the official websites where stated; the other figures are those from the trip. The mountain huts have Alpine prices.",
    cambio: "In Bulgaria you have paid in euros since 1 January 2026. For old prices in leva: 1 € = 1.95583 leva (fixed rate).",
    cambioFonti: ["vs"],
  },
  valigia: [
    { gruppo: "Documents", voci: ["Intact ID card or passport (better both, kept separately)", "Italian driving licence", "Credit card for the car deposit", "EHIC (TEAM) and a policy with ski cover", "This guide"] },
    { gruppo: "Snow", voci: ["Ski jacket and trousers", "Thermal layers and fleece", "Gloves, hat, neck warmer", "Goggles and sunglasses", "Helmet, if you are not hiring one", "High-factor sun cream and lip balm"] },
    { gruppo: "Evenings and monastery", voci: ["Something smarter for evenings in town", "Long trousers and a top that covers the shoulders for Rila", "Snow boots with a grippy sole"] },
    { gruppo: "In the car", voci: ["Ice scraper", "Offline maps", "Car charger", "Adaptor for type C/F sockets"] },
  ],
  lingua: {
    nome: "Bulgarian, in the Cyrillic alphabet",
    pronuncia: "Here Bulgarian is transliterated the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), «sc» as in Italian «scena» (like «sh»), «ž» like the French j (the «s» in «pleasure»), «h» aspirated, «ă» (ъ) a neutral vowel. The stressed vowel is marked. Recognising a few letters helps with road signs: Банско = Bansko, София = Sofia.",
  },
  frasario: [
    {
      gruppo: "Greetings and courtesy",
      frasi: [
        { it: "Good morning, hello", loc: "zdravèite", scritto: "Здравейте" },
        { it: "Hi", loc: "zdràvei", scritto: "Здравей" },
        { it: "Thank you", loc: "blagodarià", scritto: "Благодаря" },
        { it: "Please, you're welcome", loc: "mòlia", scritto: "Моля" },
        { it: "Excuse me", loc: "izvinète", scritto: "Извинете" },
        { it: "Yes · No", loc: "da · ne", scritto: "Да · Не", nota: "watch out for the head gestures" },
        { it: "Goodbye", loc: "doviždàne", scritto: "Довиждане" },
      ],
    },
    {
      gruppo: "Travelling and on the snow",
      frasi: [
        { it: "Where is…?", loc: "kădè e…?", scritto: "Къде е…?" },
        { it: "How much is it?", loc: "kòlko strùva?", scritto: "Колко струва?" },
        { it: "Do you take cards?", loc: "prièmate li kàrti?", scritto: "Приемате ли карти?" },
        { it: "A one-day ski pass", loc: "edna kàrta za edìn den", scritto: "Една карта за един ден" },
        { it: "Where is the gondola?", loc: "kădè e kabìnkovijat lift?", scritto: "Къде е кабинковият лифт?" },
        { it: "Is the road open?", loc: "pătjat otvòren li e?", scritto: "Пътят отворен ли е?" },
        { it: "Monastery", loc: "manastìr", scritto: "манастир" },
      ],
    },
    {
      gruppo: "At the table",
      frasi: [
        { it: "The menu, please", loc: "menjuto, mòlia", scritto: "Менюто, моля" },
        { it: "Water · Beer", loc: "vodà · bìra", scritto: "Вода · Бира" },
        { it: "The bill, please", loc: "smetkata, mòlia", scritto: "Сметката, моля" },
        { it: "Cheers!", loc: "nazdràve!", scritto: "Наздраве!" },
        { it: "Enjoy your meal", loc: "dobăr apetìt", scritto: "Добър апетит" },
      ],
    },
    {
      gruppo: "Emergencies",
      frasi: [
        { it: "Help!", loc: "pomòšt!", scritto: "Помощ!", nota: "š is read «sh»" },
        { it: "I need a doctor", loc: "tr'àbva mi lèkar", scritto: "Трябва ми лекар" },
        { it: "Hospital", loc: "bòlnica", scritto: "Болница", nota: "c like the «ts» in «cats»" },
        { it: "Police", loc: "polìcija", scritto: "Полиция" },
        { it: "I've hurt myself", loc: "narànih se", scritto: "Нараних се" },
      ],
    },
  ],
  numeri: [
    { it: "1", loc: "ednò", scritto: "едно" },
    { it: "2", loc: "dve", scritto: "две" },
    { it: "3", loc: "tri", scritto: "три" },
    { it: "4", loc: "četìri", scritto: "четири", nota: "č like the «ch» in «church»" },
    { it: "5", loc: "pet", scritto: "пет" },
    { it: "10", loc: "dèset", scritto: "десет" },
    { it: "20", loc: "dvàdeset", scritto: "двадесет" },
    { it: "50", loc: "petdesèt", scritto: "петдесет" },
    { it: "100", loc: "sto", scritto: "сто" },
    { it: "200", loc: "dvèsta", scritto: "двеста" },
    { it: "500", loc: "pètstotin", scritto: "петстотин" },
    { it: "1000", loc: "hìliada", scritto: "хиляда" },
  ],
  pagineSito: [
    { titolo: "The trip: Bulgaria on the snow", path: "/viaggi/bulgaria-bansko-rila" },
    { titolo: "Bulgaria, the overview", path: "/destinazioni/bulgaria" },
    { titolo: "Bansko", path: "/destinazioni/bulgaria/bansko" },
    { titolo: "Rila Monastery", path: "/destinazioni/bulgaria/monastero-rila" },
    { titolo: "Skiing in Bansko", path: "/esperienze/bulgaria/sci-bansko" },
    { titolo: "The night run", path: "/esperienze/bulgaria/discesa-notturna-bansko" },
  ],
  nonVerificato: [
    "Name of the Bansko hotel and of the Sofia one: Rick does not remember them",
    "2026/27 prices of multi-day ski passes and online discounts (the official price list only gives the day pass at 45 €)",
    "2026/27 day and times of night skiing on the run down to the town",
    "2026 price in euros of Boyana Church and exact opening hours",
    "Opening hours of the church and price of Hrelyo Tower at Rila (from the site's page)",
    "Address and phone number of the Razlog hospital",
    "Prices of transfers, buses and equipment hire (figures from the trip)",
    "Where we slept on the night between day 5 and day 6",
  ],
  consultate: "Consulted on 2 December 2026. Lift prices come out close to the season and the switch to the euro has changed many price lists: check the sources before you go.",
  fonti: [
    { id: "vs", titolo: "Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Bulgaria country page (revised 30 Jul 2026)", url: "https://www.viaggiaresicuri.it/find-country/country/BGR" },
    { id: "dsnm", titolo: "Farnesina, Dove Siamo nel Mondo", url: "https://www.dovesiamonelmondo.it/" },
    { id: "osm", titolo: "OpenStreetMap (coordinates)", url: "https://www.openstreetmap.org" },
    { id: "osrm", titolo: "OSRM on OpenStreetMap data (distances and times, free-flowing traffic)", url: "https://router.project-osrm.org" },
    { id: "eurostat", titolo: "Eurostat, road deaths in the EU in 2024 (27 Apr 2026)", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260427-1" },
    { id: "bansko-prezzi", titolo: "Bansko Ski Zone, 2026/27 prices", url: "https://www.banskoski.com/en/page/prices" },
    { id: "bansko-home", titolo: "Bansko Ski Zone, opening on 3 Dec 2026 and gondola hours", url: "https://banskoski.com" },
    { id: "rila", titolo: "Holy Rila Monastery, official website", url: "https://rilskimanastir.org/en/" },
    { id: "rila-museo", titolo: "Rila Monastery, Museum of Church History", url: "https://rilskimanastir.org/en/museums/tc-rkovno-istoricheski-muzei/" },
    { id: "metro", titolo: "BTA, Sofia public transport ticket at 0.80 € from 2026", url: "https://www.bta.bg/en/news/1013501-sofia-mayor-terziev-rules-out-public-transport-fare-hike-announces-eur-0-80-tic" },
    { id: "nim", titolo: "National Museum of History, prices and opening hours (Boyana)", url: "https://en.historymuseum.org/prices-and-working-time/" },
    { id: "pirogov", titolo: "Bulgarian Ministry of Health, register: UMBALSM Pirogov", url: "https://old.mh.government.bg/media/filer_public/2023/06/14/umbalsm_n_i_pirogov_ead_-_sofiia_02062023.pdf" },
    { id: "razlog", titolo: "Fakti.bg, Dr. Asen Velev hospital in Razlog", url: "https://fakti.bg/en/amp/bulgaria/942877-vazdushnata-lineika-kacna-v-bolnicata-v-razlog-za-da-transportira-turist-padnal-ot-terasa" },
  ],
}
