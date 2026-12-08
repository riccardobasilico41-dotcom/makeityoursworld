import type { Guida } from '@/content/guide/types'

/**
 * English translation of src/content/guide/transilvania-express.ts.
 *
 * PDF guide «Transylvania Express». The story comes from
 * src/content/viaggi/10-transilvania-express.md (Halloween long-weekend trip,
 * 31 October - 4 November 2024) and from src/content/viaggi-dati/transilvania-express.ts.
 * Country data: Viaggiare Sicuri, Romania page (revised 19 Aug 2026, in force on 2 Dec 2026).
 * Prices and opening hours rechecked on the official websites on 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap data. Coordinates: OpenStreetMap
 * (the same as the site's destination pages).
 *
 * Transfăgărășan: the trip says Rick drove it «by car and by cable car» on
 * 3 November 2024. The high section usually closes between late October and mid
 * November (12 Nov in 2024, 20 Oct in 2025, 27 Oct in 2026): here the drive up
 * to the lake is not reported as done. See nonVerificato.
 */

export const guidaTransilvaniaExpress: Guida = {
  slug: "transilvania-express",
  tripSlug: "transilvania-express",
  paese: "Romania",
  titolo: "Transylvania Express",
  sottotitolo: "Five days by car from Bucharest: Peleș, Bran, Brașov, the Saxon villages, Sighișoara, Salina Turda, Sibiu and the Transfăgărășan. Routes, 2026 tickets and useful numbers.",
  autore: "Rick",
  verificatoAl: "December 2026",
  intro: [
    "I toured Transylvania with friends over the Halloween long weekend of 2024: five days with a rental car picked up and returned in Bucharest. My strongest memory is the Transfăgărășan: the autumn foliage along the road and the bears by the roadside.",
    "In this guide you will find the legs with kilometres and times, the 2026 prices of castles, salt mine and thermal baths, the rules for driving in Romania, the embassy, consulates and hospitals, and a Romanian phrasebook. The days are long: on the busiest one you drive for five hours.",
    "I rechecked the data in December 2026. Several prices have changed since my trip (Peleș, Salina Turda, Therme) and the leu has lost value: prices here are in lei, with the euro equivalent at the exchange rate of 2 Dec 2026.",
  ],
  cosaInPiu: [
    "One page per day with kilometres, driving times, GPS coordinates and QR codes",
    "2026 prices and opening hours of Peleș, Bran, Salina Turda, the Black Church, Brukenthal, the Bâlea cable car and Therme",
    "When the Transfăgărășan really opens and closes, and plan B with the cable car",
    "Driving rules: zero alcohol, rovinieta, compulsory equipment, bears and carts without lights",
    "Embassy, consular office, honorary consuls in Brașov, Sibiu and Cluj, hospitals",
    "The hotels of the trip and the alternatives for each stop",
    "Budget in lei and euros, packing list, Romanian phrasebook and numbers",
  ],
  tappe: [
    { nome: "Bucharest", gps: [44.4323, 26.1063], giorno: "Day 1 · Days 4-5", etichetta: "destra" },
    { nome: "Sinaia (Peleș)", gps: [45.35984, 25.54265], giorno: "Day 2", etichetta: "destra" },
    { nome: "Bran", gps: [45.51508, 25.36724], giorno: "Day 2", etichetta: "sinistra" },
    { nome: "Râșnov", gps: [45.59059, 25.46938], giorno: "Day 2", etichetta: "sotto" },
    { nome: "Brașov", gps: [45.64234, 25.58896], giorno: "Day 2", etichetta: "destra" },
    { nome: "Zărnești (bears)", gps: [45.5951, 25.37777], giorno: "Day 3", etichetta: "sinistra" },
    { nome: "Viscri", gps: [46.05471, 25.08862], giorno: "Day 3", etichetta: "destra" },
    { nome: "Sighișoara", gps: [46.2193, 24.7933], giorno: "Day 3", etichetta: "destra" },
    { nome: "Salina Turda", gps: [46.58771, 23.7874], giorno: "Day 3", etichetta: "sinistra" },
    { nome: "Sibiu", gps: [45.79678, 24.15183], giorno: "Days 3-4", etichetta: "sinistra" },
    { nome: "Bâlea Lac", gps: [45.60331, 24.61705], giorno: "Day 4", etichetta: "destra" },
    { nome: "Vidraru", gps: [45.36631, 24.63147], giorno: "Day 4", etichetta: "sinistra" },
  ],
  giorni: [
    {
      numero: 1,
      titolo: "Bucharest",
      paginaSito: "/destinazioni/transilvania/bucarest",
      racconto:
        "First night at the Hotel Duke Romana, in the Piața Romană area. In the late afternoon the guided tour of the Palace of the Parliament, the outsized palace Ceaușescu wanted: one hour, with no left-luggage. In the evening the welcome at the hotel, the walking tour with a local guide and dinner at Caru' cu Bere, in Lipscani, with folk dancing between the tables: super good for me, and a lovely place too.",
      tratte: [
        { da: "Henri Coandă Airport (Otopeni)", a: "Piața Romană", km: 17, minuti: 23, mezzo: "taxi or Bolt; train to Gara de Nord in 20-25 minutes" },
      ],
      luoghi: [
        { nome: "Henri Coandă Airport (OTP)", gps: [44.5711, 26.085], nota: "CFR train to Gara de Nord in 20-25 minutes; express bus 100 to Piața Victoriei, Universitate and Piața Unirii, running 24 hours a day, with contactless card on board. While the airport works last, lines 100 and 442 stop only at Departures. Taxis only from the touch screens in arrivals: to the centre no more than about 60 lei. Avoid anyone who approaches you in the arrivals hall.", fonti: ["otp-bus", "osm"] },
        { nome: "Palace of the Parliament", indirizzo: "Strada Izvor 2-4, visitor entrance on the Bulevardul Națiunile Unite side", orari: "Every day 9-17, guided tour only", biglietto: "Standard tour 85 lei (about 16 €) according to the site's page; in 2024 about 12.50 €", telefono: "+40 733 558 102 · +40 733 558 103 (bookings for groups of 1 to 9 people, 24 hours ahead)", web: "cic.cdep.ro", gps: [44.4275, 26.0875], nota: "ID compulsory. There is no left-luggage: you carry everything with you. Rooms may close for parliamentary events.", fonti: ["cic", "osm"] },
        { nome: "Romanian Athenaeum", indirizzo: "Strada Benjamin Franklin 1-3, Piața Revoluției", gps: [44.4413, 26.0973], web: "fge.org.ro", nota: "The 1888 concert hall, home of the George Enescu Philharmonic. For photos from outside 30 minutes are enough; the visit inside cost about 2 € on the trip.", fonti: ["osm"] },
        { nome: "Old Town (Lipscani)", gps: [44.43237, 26.09862], orari: "Always open", nota: "Lanes of restaurants and bars open until late. Next to it are Stavropoleos Monastery and the Cărturești Carusel bookshop, both free.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Caru' cu Bere", cosa: "Romanian food in a historic beer hall, with folk shows at intervals. On the trip 25-30 € per person for a main course, a drink and papanași to share. Book at weekends.", indirizzo: "Strada Stavropoleos 5, Bucharest", web: "carucubere.ro", gps: [44.4321, 26.0981], stato: "usato", fonti: ["osm"] },
      ],
      dormire: "Hotel Duke Romana, Piața Romană area, near the metro, 20-30 minutes on foot from the old town. Alternatives mentioned on the trip: Hello Hotels Bucharest and Trianon Hotel (budget), Casa Mendeleev (mid-range), Epoque Hotel and Grand Hotel Continental (upmarket).",
      nota: "Withdraw lei as soon as you land, from a bank's cash machine: guides, car parks and traditional restaurants want cash. Reliable traditional taxis: Cobălcescu and Cris Taxi; otherwise Bolt and Uber.",
    },
    {
      numero: 2,
      titolo: "Peleș, Bran, Râșnov and Brașov",
      paginaSito: "/destinazioni/transilvania/peles-bran",
      racconto:
        "Early in the morning I picked up the car at the Avis desk of the Grand Hotel Bucuresti, then the Prahova valley to Sinaia and Peleș Castle, the summer residence of Carol I. Afternoon in Bran, «Dracula's Castle»: beautiful, but touristy of course, and the link with Stoker is a construction. Arrival in Brașov, at the Curtea Brașoveana, and in the evening the centre between Piața Sfatului and the Black Church.",
      tratte: [
        { da: "Bucharest (Grand Hotel)", a: "Peleș Castle", km: 141, minuti: 118, nelMioViaggio: "about 2 hours" },
        { da: "Peleș Castle", a: "Bran Castle", km: 49, minuti: 63, nelMioViaggio: "about an hour" },
        { da: "Bran Castle", a: "Râșnov Fortress", km: 13, minuti: 17 },
        { da: "Râșnov", a: "Brașov, Piața Sfatului", km: 16, minuti: 23, nelMioViaggio: "half an hour from Bran" },
      ],
      luoghi: [
        { nome: "Peleș Castle", indirizzo: "Aleea Peleșului 2, Sinaia", orari: "Closed Monday and Tuesday; Wednesday 10-17, Thursday-Sunday 9:15-17, last entry at 16. Reduced hours at Christmas and New Year (closed 25-26 December and 1-2 January)", biglietto: "100 lei (about 19 €) ground and first floor; Pelișor, next door, 30 lei (about 6 €)", web: "peles.ro", gps: [45.35984, 25.54265], nota: "Tickets only on bilete.peles.ro or at the SelfPay tills on site: any other seller is unauthorised. The ticket has a time slot and cannot be changed. The castle closes for maintenance periods: check the website before you go. Sinaia Monastery is about 25 minutes away on foot.", fonti: ["peles", "osm"] },
        { nome: "Cantacuzino Castle, Bușteni", gps: [45.41411, 25.54258], nota: "Optional photo stop along the road, known from the series Wednesday.", fonti: ["osm"] },
        { nome: "Bran Castle", indirizzo: "Strada General Traian Moșoiu 24, Bran", orari: "November to March Monday 12-18, Tuesday-Sunday 9-18; April to October until 19", biglietto: "Standard visit 100 lei (about 19 €); with fast pass and torture rooms 170 lei, guided 210 lei", web: "bran-castle.com", gps: [45.51508, 25.36724], nota: "It often sells out: buy online in advance. The stalls and restaurants around the castle are expensive.", fonti: ["bran", "osm"] },
        { nome: "Râșnov Fortress", indirizzo: "Râșnov, on the hill above the town, 15 km from Brașov", orari: "Citadel garden: summer 9-19, winter 9-17", web: "cetatea-rasnov.ro", gps: [45.59059, 25.46938], nota: "In 2026 the citadel is being restored: you visit the garden, with a ticket at the entrance. You cannot walk there from Brașov: it is on the road from Bran, so you stop by car before reaching the city. On the hill there is the Hollywood-style RASNOV sign.", fonti: ["rasnov", "osm"] },
        { nome: "Black Church (Biserica Neagră)", indirizzo: "Curtea Johannes Honterus 2, Brașov", orari: "From 16 October to April: Tuesday-Saturday 10-18, Sunday and Monday 12-18; in summer until 19. Last entry 20 minutes before. Closed on 25 December and 1 January", biglietto: "30 lei (about 6 €)", web: "bisericaneagra.ro", gps: [45.641, 25.58807], nota: "The largest Gothic church in Romania. Visits are suspended during services and concerts.", fonti: ["chiesa-nera", "osm"] },
        { nome: "Piața Sfatului and Mount Tâmpa", gps: [45.64234, 25.58896], biglietto: "Tâmpa cable car 45 lei return according to the site's page; on foot about an hour's climb", nota: "The Hollywood-style BRASOV sign is on the Tâmpa, above the centre.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Restaurant Bucegi, Sinaia", cosa: "Lunch in the centre, with a terrace; otherwise a packed lunch to save time", stato: "non-provato", fonti: [] },
        { nome: "Sergiana, Brașov", cosa: "Soups in a bread bowl, paprika stews, polenta with sour cream. Wine and palinka above average. Book by email", stato: "non-provato", avviso: "Listed in the trip programme; prices not recorded.", fonti: [] },
        { nome: "Casa Românească, Brașov", cosa: "Rustic tavern: pan-fried chicken, smoked mutton, sarmale", stato: "non-provato", fonti: [] },
      ],
      dormire: "Curtea Brașoveana, a small place about ten minutes on foot from the old town, with a garden. Alternatives mentioned on the trip: Drachenhaus and Pensiunea Casa Cranta (budget), Vila Katharina (mid-range), Casa Wagner and Radisson Blu Aurum (upmarket).",
      nota: "Avis at the Grand Hotel Bucuresti, Bulevardul Nicolae Bălcescu 4: arrive early. At pick-up check the rovinieta, warning triangle, fire extinguisher, first-aid kit and high-visibility vest: they are compulsory in Romania. After dinner: Deane's Irish Pub or Musik Cafe.",
      costiNoti: ["Peleș on the trip about 20 € for the first and second floor (2024)"],
    },
    {
      numero: 3,
      titolo: "Bears, Saxon villages, Sighișoara and Salina Turda",
      paginaSito: "/destinazioni/transilvania/sighisoara-salina-turda",
      racconto:
        "The longest day at the wheel, five hours in all. I did all the optional stops: the Zărnești bear sanctuary in the morning, when the bears are active, and Viscri with its fortified church. Then Sighișoara, the Clock Tower and the covered staircase. At Salina Turda I took the boat on the underground lake: nicer to look at than to do, but the structure of the salt mine is impressive. In the evening in Sibiu, at the MyContinental.",
      tratte: [
        { da: "Brașov", a: "LiBEARty Sanctuary, Zărnești", km: 28, minuti: 39 },
        { da: "Zărnești", a: "Viscri", km: 99, minuti: 103, nelMioViaggio: "an hour and twenty from Brașov to Viscri" },
        { da: "Viscri", a: "Sighișoara", km: 44, minuti: 51 },
        { da: "Sighișoara", a: "Salina Turda", km: 125, minuti: 112, nelMioViaggio: "about 2 hours" },
        { da: "Salina Turda", a: "Sibiu", km: 149, minuti: 112, nelMioViaggio: "an hour and a half" },
      ],
      luoghi: [
        { nome: "LiBEARty Bear Sanctuary", indirizzo: "Zărnești, about 30 km south-west of Brașov", orari: "Tuesday to Sunday, guided tour only", biglietto: "From 95 lei adults (about 18 €), from 50 lei children; under-5s not admitted", telefono: "+40 268 471 202", web: "millionsoffriends.org", gps: [45.5951, 25.37777], nota: "Tickets online, up to 14 days ahead. The bears are active in the morning: make it your first stop. Free parking.", fonti: ["libearty", "osm"] },
        { nome: "Viscri fortified church", gps: [46.05471, 25.08862], biglietto: "12 lei on the trip (about 2 €)", nota: "UNESCO-listed Saxon village; slow minor roads, the last stretch is on a country road.", fonti: ["osm"] },
        { nome: "Sighișoara Citadel and Clock Tower", gps: [46.2193, 24.7933], nota: "Inhabited medieval citadel, UNESCO-listed since 1999. Vlad Dracul's birthplace houses a restaurant: 5 lei to go upstairs. The covered wooden staircase leads to the Church on the Hill.", fonti: ["osm"] },
        { nome: "Salina Turda", indirizzo: "Entrance A: Aleea Durgăului 7, Turda (new pavilion and car park); entrance B: Strada Salinelor 54B", orari: "Every day 9-17, last entry at 16:20; 24 and 31 December until 16; closed on 25 December and 1 January", biglietto: "75 lei (about 14 €); boat on the lake 56 lei per boat, 20 minutes, maximum 3 people; guide for groups 205 lei", web: "salinaturda.eu", gps: [46.58771, 23.7874], nota: "Tickets also on bilete.salinaturda.eu. It is cool inside all year round: bring a sweatshirt. Paid car park. Visit of 2-3 hours.", fonti: ["salina", "osm"] },
      ],
      mangiare: [
        { nome: "Gasthaus Altepost, Sighișoara", cosa: "Lunch in the citadel", stato: "non-provato", fonti: [] },
        { nome: "Vlad Dracul Restaurant, Sighișoara", cosa: "In Vlad's birthplace; 5 lei for the upper floor", gps: [46.21947, 24.79277], stato: "non-provato", fonti: ["osm"] },
        { nome: "Crama Sibiul Vechi, Sibiu", cosa: "Rustic cellar with very few tables: meatballs, farmer's stew with polenta. Booking compulsory", stato: "non-provato", fonti: [] },
        { nome: "La Dobrun or Crama Ileana, Sibiu", cosa: "Alternatives for dinner; afterwards Oldie's Pub or Geea Caffe", stato: "non-provato", fonti: [] },
      ],
      dormire: "MyContinental Sibiu, a modern hotel near the old town; rooms on the upper floors with a view. Alternatives mentioned on the trip: Casa Timpuri Vechi and Pensiunea Central (budget), Casa Luxemburg (mid-range), Noblesse Boutique Hotel and Mina Luxury Boutique Hotel (upmarket).",
      nota: "Leave early and stick to the timings. With the Transfăgărășan open you can skip the sanctuary: bears are often seen along the road the next day.",
      costiNoti: ["On the trip: Viscri 12 lei; Salina Turda 10 € on weekdays and 12 € at weekends (2024); guide 100 lei"],
    },
    {
      numero: 4,
      titolo: "Sibiu, Transfăgărășan and back to Bucharest",
      paginaSito: "/destinazioni/transilvania/sibiu-transfagarasan",
      racconto:
        "In the morning the Sibiu city tour in English, two hours with a local guide around Piața Mare, the Bridge of Lies and the walls. Then the Transfăgărășan, the strongest memory of the trip: the foliage along the road and the bears, close enough to see them well with the naked eye, but not on the tarmac. At Lake Bâlea I also went up by cable car, and the tour included the Cetatea Făgărașului. Evening in Bucharest, car returned and last night at the Continental Forum.",
      tratte: [
        { da: "Sibiu", a: "Bâlea Cascadă (cable car)", km: 65, minuti: 71, nelMioViaggio: "an hour and a half to the lake" },
        { da: "Bâlea Cascadă", a: "Bâlea Lac", km: 13, minuti: 21, mezzo: "by car only when the road is open; cable car 3.7 km in about 15 minutes" },
        { da: "Bâlea Lac", a: "Vidraru Dam", km: 47, minuti: 71 },
        { da: "Vidraru Dam", a: "Bucharest", km: 185, minuti: 154, nelMioViaggio: "3 hours 45 from the lake" },
        { da: "Bâlea Cascadă", a: "Cetatea Făgărașului", km: 54, minuti: 60, mezzo: "plan B with the pass closed" },
        { da: "Făgăraș", a: "Bucharest", km: 244, minuti: 230, mezzo: "plan B, via Brașov and the Prahova valley" },
      ],
      luoghi: [
        { nome: "Piața Mare and Brukenthal Palace", indirizzo: "Piața Mare 4-5, Sibiu", orari: "Closed Monday and Tuesday; in winter Wednesday-Sunday 9-17 according to the site's page, in summer 10-18", biglietto: "Brukenthal Palace 50 lei (about 9 €); combined ticket for all venues 120 lei, valid 48 hours", web: "brukenthalmuseum.ro", gps: [45.79678, 24.15183], fonti: ["brukenthal", "osm"] },
        { nome: "Bridge of Lies (Podul Minciunilor)", gps: [45.79761, 24.15213], orari: "Always open", nota: "The cast-iron bridge between Piața Mică and the lower town.", fonti: ["osm"] },
        { nome: "Transfăgărășan (DN7C)", gps: [45.60248, 24.61401], orari: "The high section, between Bâlea Cascadă and Piscu Negru, usually opens in late June or in July and closes with the first snow: there is no longer a fixed date. In 2024 it closed on 12 November, in 2025 on 20 October, in 2026 on 27 October", biglietto: "Toll-free road", nota: "Before you set off check its status on balealac.ro or in the CNAIR notices. Up to Bâlea Cascadă, on the north side, the road stays open all year. Bears: photograph them from the window, do not get out and do not feed them.", fonti: ["balea", "g4-chiusura", "financiarul", "tvr-2024"] },
        { nome: "Bâlea Cascadă - Bâlea Lac cable car", gps: [45.63657, 24.60725], orari: "Winter 9-17, summer 9-18; it runs with at least 10 people and stops in strong wind", biglietto: "80 lei each way (about 15 €)", web: "balealac.ro", nota: "With the pass closed it is the only way to reach the lake and, in winter, the Balea Ice Hotel.", fonti: ["balea", "g4-chiusura", "osm"] },
        { nome: "Lake Bâlea", gps: [45.60331, 24.61705], nota: "Glacial lake at 2,034 metres. Stop at the Balea Lac Restaurant.", fonti: ["osm"] },
        { nome: "Vidraru Dam", gps: [45.36631, 24.63147], orari: "Always visible from the road", nota: "Photo stop on the south side, only if the pass is open.", fonti: ["osm"] },
        { nome: "Cetatea Făgărașului", gps: [45.84517, 24.97375], nota: "Moated fortress along the DN1 between Sibiu and Brașov: the plan B detour when the pass is closed. 2026 price not verified.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Balea Lac Restaurant", cosa: "A stop at the lake, when you can get there", stato: "non-provato", fonti: [] },
        { nome: "Hanu' lui Manuc, Bucharest", cosa: "Farewell dinner in the old caravanserai: similar to Caru' cu Bere, more expensive, very good food. Book ahead", indirizzo: "Strada Franceză 62-64, Bucharest", gps: [44.42944, 26.10194], stato: "non-provato", fonti: ["osm"] },
        { nome: "Excalibur, Bucharest", cosa: "Medieval-style restaurant: we went there on the evening we arrived. Fun, but I couldn't say more", stato: "usato", fonti: [] },
      ],
      dormire: "Hotel Continental Forum, Palace of the Parliament area, 4 stars renovated in 2021, generous breakfast. Alternatives mentioned on the trip: Hotel Parliament and Volo Hotel (budget), Filitti Boutique Hotel (mid-range), Radisson Blu and JW Marriott Grand Hotel (upmarket).",
      nota: "From the lake to Bucharest it is almost four hours: leave Lake Bâlea by early afternoon and do not drive in a hurry. In the dark watch out for carts without lights and pedestrians crossing away from zebra crossings. After dinner: organised pub crawl (16 € on the trip) or the bars of Dorobanți (Freddo, St. Patrick, Grădina Dorobanți).",
    },
    {
      numero: 5,
      titolo: "Therme and departure",
      paginaSito: "/esperienze/transilvania/terme-bucarest",
      racconto:
        "The last day depends on your flight time. The programme included half a day or a full day at Therme Bucharest, in Balotești, a few minutes from the airport: you pay with a wristband and settle up on the way out. We went: nice, but thermal baths like these don't really do it for me, too many people for my standards. I prefer onsen. The alternative is a morning in the centre between Calea Victoriei and Cișmigiu park, then straight to the airport.",
      tratte: [
        { da: "Bucharest, Piața Unirii", a: "Therme București", km: 24, minuti: 31 },
        { da: "Therme București", a: "Henri Coandă Airport", km: 6, minuti: 11 },
      ],
      luoghi: [
        { nome: "Therme București", indirizzo: "Balotești (Ilfov), north of the airport", biglietto: "Galaxy 71 lei for 3 hours, 141 lei for the day Monday to Thursday, 151 Friday to Sunday (about 26-28 €); The Palm 172-187 lei and Elysium 202-217 lei for the day; more on peak days", web: "therme.ro", gps: [44.60542, 26.08536], nota: "Galaxy is the family area; The Palm is for adults (under-14s only if under 3); Elysium includes the other two. Beyond 5 and a half hours you pay for the full day. Special opening hours apply between 29 November 2026 and 7 January 2027.", fonti: ["therme", "osm"] },
        { nome: "Cișmigiu Park and Calea Victoriei", gps: [44.43726, 26.0906], orari: "Always open", nota: "The alternative to the baths, on foot from the centre.", fonti: ["osm"] },
      ],
      mangiare: [],
      dormire: "No night: departure day.",
      nota: "Leave your big bag in the car or at the hotel and take swimwear, flip-flops and a towel to the baths (or hire them). Leave at least 2 hours before your flight.",
      costiNoti: ["Therme Bucharest 35 € for the day on the trip (2024)"],
    },
  ],
  mappa: {
    percorso: ["Bucharest", "Sinaia", "Bran", "Râșnov", "Brașov", "Zărnești", "Viscri", "Sighișoara", "Salina Turda", "Sibiu", "Bâlea", "Vidraru"],
    ritorno: ["Vidraru", "Bucharest"],
    legenda: "Solid line: the loop from Bucharest to the castles, the Saxon villages, Turda and Sibiu, then the Transfăgărășan. Dashed line: the return to Bucharest from the south side.",
    notaTempi: "Estimated times without traffic (OSRM on OpenStreetMap). On mountain roads, in villages and behind lorries you go more slowly: allow a quarter more time.",
    notaTempiFonti: ["osrm"],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: "Documents and entry",
      righe: [
        { voce: "Document", valore: "For Italian citizens: an ID card valid for travel abroad or a valid passport. No visa. Romania has been a full Schengen member since 1 January 2025, at land borders too.", fonti: ["vs"] },
        { voce: "EES and ETIAS", valore: "The EES, active since October 2025, only registers non-EU citizens; ETIAS is not yet active. For Italians nothing changes." },
        { voce: "Minors", valore: "For minors with dual Italian and Romanian citizenship travelling with only one parent, Romania requires the other parent's notarised consent: check before you go.", fonti: ["vs"] },
        { voce: "Customs", valore: "Cash over 10,000 € must be declared; works of art or antiques bought in Romania can only leave with authorisation.", fonti: ["vs"] },
        { voce: "Dove Siamo nel Mondo", valore: "Italian travellers can register their trip on the Farnesina (Italian Foreign Ministry) website or with the Viaggiare Sicuri app.", fonti: ["vs", "dsnm"] },
      ],
    },
    {
      titolo: "Health and insurance",
      righe: [
        { voce: "Health card", valore: "The European Health Insurance Card (TEAM, on the back of the Italian tessera sanitaria) is valid in public hospitals. Public facilities are generally of low quality; private ones, used by foreigners, are usually efficient: insurance with medical expenses and repatriation is recommended.", fonti: ["vs"] },
        { voce: "Vaccinations", valore: "None compulsory. Viaggiare Sicuri suggests, after consulting your doctor, hepatitis A and B.", fonti: ["vs"] },
        { voce: "Water", valore: "Bottled water is better; bring something for stomach upsets.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Money",
      righe: [
        { voce: "Currency", valore: "Romanian leu (RON, plural lei). Romania does not use the euro. On 2 Dec 2026 1 € was worth 5.34 lei: 100 lei is about 19 €.", fonti: ["vs", "cambio"] },
        { voce: "Cards", valore: "Accepted in hotels, restaurants and shops in the cities. Guides, car parks, small traditional restaurants and some entrance fees are often paid in cash." },
        { voce: "Withdrawals", valore: "Withdraw a good sum just once (500-700 lei on the trip) from a bank's cash machine. If the machine offers conversion into euros, refuse it and choose lei." },
      ],
    },
    {
      titolo: "Driving in Romania",
      righe: [
        { voce: "Licence", valore: "An Italian driving licence is enough. Drive on the right; trams are overtaken on the right.", fonti: ["vs"] },
        { voce: "Alcohol", valore: "Zero tolerance: even one glass costs you your licence. No leniency for foreigners.", fonti: ["vs"] },
        { voce: "Lights and equipment", valore: "Dipped headlights on outside built-up areas, day and night. Warning triangle, fire extinguisher, first-aid kit and high-visibility vest compulsory: check them when you pick up the car.", fonti: ["vs"] },
        { voce: "Rovinieta", valore: "All national roads require the electronic vignette (rovinieta). Rental cars usually have it: ask at the desk. Rates changed in 2025 and from 2026 also depend on the emissions class: check on erovinieta.ro if you buy it yourself.", fonti: ["vs", "erovinieta"] },
        { voce: "Road safety", valore: "Romania has the highest road death rate in the EU: 78 per million inhabitants in 2024, against an EU average of 44. Narrow mountain roads, potholes, horse-drawn carts without lights and pedestrians crossing away from zebra crossings: avoid driving after dark.", fonti: ["eurostat", "vs"] },
        { voce: "Bears", valore: "Along the Transfăgărășan and the Carpathian roads you are likely to see them. Stay in the car with the windows closed and do not feed them: it is forbidden." },
        { voce: "Breakdown assistance", valore: "112, or the ACR call centre, +40 21 222 2222, in English 24 hours a day. There are no SOS phones along the motorways.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Phone, power, time",
      righe: [
        { voce: "Roaming", valore: "Romania is covered by EU roaming: an Italian mobile plan works as it does at home. Network coverage from Vodafone, Orange, Digi and Telekom.", fonti: ["vs"] },
        { voce: "Time zone", valore: "One hour ahead of Italy all year (UTC+2 in winter, UTC+3 in summer time, which in 2027 runs from 28 March to 31 October).", fonti: ["vs"] },
        { voce: "Sockets", valore: "230 V, type C and F sockets as in Italy: Schuko plugs and the thin two-pin ones fit; for the large Italian three-pin plugs you need an adaptor." },
        { voce: "Dialling codes", valore: "From Italy 0040; from Romania to Italy 0039.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Climate and season",
      righe: [
        { voce: "Climate", valore: "Continental: very cold winters, with snow and ice down to -20 °C, summers up to 40 °C and above. Spring and autumn are mild, but in the mountains the weather changes quickly.", fonti: ["vs"] },
        { voce: "Transfăgărășan", valore: "The high section has no fixed dates: it usually opens between late June and July and closes with the first snow, between late October and mid November. When it is closed, you go up to Lake Bâlea by cable car from Bâlea Cascadă.", fonti: ["balea", "g4-chiusura", "financiarul"] },
        { voce: "Halloween long weekend", valore: "The period of the trip: foliage, cold, rain or snow possible. Peleș may be closed for maintenance in autumn: check beforehand.", fonti: ["peles"] },
        { voce: "Public holidays", valore: "1 December national day; on 25-26 December and 1-2 January many sites are closed." },
      ],
    },
    {
      titolo: "Safety",
      righe: [
        { voce: "Cities", valore: "In Bucharest take care around stations and the airport and in the outlying districts (Ferentari, Rahova, Pantelimon). Do not flash money and phones.", fonti: ["vs"] },
        { voce: "Scams", valore: "Beware of fake plain-clothes police officers asking for your documents and of invitations to nightclubs from strangers. Taxis with a meter and the fare displayed on the side.", fonti: ["vs"] },
        { voce: "Drugs", valore: "Sentences of 3 to 10 years even for possession of small quantities.", fonti: ["vs"] },
        { voce: "Earthquakes", valore: "Romania is at seismic risk, especially the south-east and Bucharest.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Etiquette",
      righe: [
        { voce: "Churches", valore: "In Orthodox churches cover shoulders and knees; women sometimes cover their heads. Silence during services, photos only where allowed." },
        { voce: "Tips", valore: "In restaurants about 10%, left in cash." },
        { voce: "Greetings", valore: "A «bună ziua» when you walk into shops and guesthouses is always appreciated." },
      ],
    },
    {
      titolo: "With a few more days",
      righe: [
        { voce: "Cetatea Poenari", valore: "The fortress linked to Vlad the Impaler, on the south side of the Transfăgărășan: about 1,480 steps through the woods." },
        { voce: "Prejmer and Biertan", valore: "Two more UNESCO-listed Saxon fortified churches, near Brașov and Sighișoara." },
        { voce: "Turda Gorge", valore: "A limestone canyon almost 3 km long a few minutes from the salt mine." },
        { voce: "ASTRA Museum, Sibiu", valore: "Open-air museum of rural life, on the edge of the city." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: "Emergencies (police, ambulance, fire brigade)", valore: "112, free", fonti: ["vs"] },
      { voce: "ACR breakdown assistance", valore: "+40 21 222 2222", fonti: ["vs"] },
      { voce: "Embassy of Italy, emergency line", valore: "+40 722 314 803", fonti: ["vs"] },
      { voce: "Bucharest City Hall emergencies", valore: "0800 800 882 (free)", fonti: ["vs"] },
    ],
    ambasciata: [
      { nome: "Embassy of Italy in Bucharest", cosa: "Covers the whole country; outside office hours the emergency mobile", indirizzo: "Strada Nicolae Iorga 28-30, 010436 Bucharest", telefono: "+40 21 305 2100 · emergency line +40 722 314 803 · ambasciata.bucarest@esteri.it", web: "ambbucarest.esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Consular office", cosa: "Passports and emergency travel documents", indirizzo: "Strada Arh. Ion Mincu 12, Bucharest", telefono: "+40 21 223 2424 · consolato.bucarest@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Honorary consulate in Brașov", cosa: "Brașov and Covasna counties", indirizzo: "Strada Pârâului 40, bl. S27, sc. B, ap. 2, 500260 Brașov", telefono: "+40 268 310 460 · brasov.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Honorary consulate in Sibiu", cosa: "Sibiu and Alba counties", indirizzo: "Strada Nicolae Iorga 35, 550361 Sibiu", telefono: "+40 744 557 172 · sibiu.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Honorary consulate in Cluj-Napoca", cosa: "Cluj (Turda), Bistrița-Năsăud and Mureș (Sighișoara) counties", indirizzo: "Strada Emil Racoviță 16, ap. 8, Cluj-Napoca", telefono: "+40 264 579 062 · cluj.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
    ],
    ospedali: [
      { nome: "Spitalul Clinic de Urgență București (Floreasca)", cosa: "Bucharest, large public emergency hospital, mentioned by Viaggiare Sicuri among the best equipped", indirizzo: "Calea Floreasca 8, Sector 1, Bucharest", telefono: "+40 21 599 2300 (switchboard)", web: "urgentafloreasca.ro", stato: "ufficiale", avviso: "Switchboard from a list issued by the Bucharest health authority: in an emergency call 112.", fonti: ["vs", "floreasca"] },
      { nome: "Spitalul Clinic Județean de Urgență Brașov", cosa: "Brașov, the county emergency hospital", indirizzo: "Calea București 25-27, Brașov", telefono: "+40 268 333 015 (switchboard)", stato: "ufficiale", avviso: "Other sources give +40 268 320 022: double-check the number.", fonti: ["scju-brasov"] },
      { nome: "Spitalul Clinic Județean de Urgență Sibiu", cosa: "Sibiu, the county emergency hospital", indirizzo: "Bulevardul Corneliu Coposu 2-4, Sibiu", stato: "ufficiale", avviso: "Address not rechecked on an official source: in an emergency call 112.", fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: "Car and transport",
      voci: [
        { nome: "Avis, Grand Hotel Bucuresti", cosa: "Pick-up and return of the rental car", indirizzo: "Bulevardul Nicolae Bălcescu 4, Bucharest", web: "avis.ro", stato: "usato", fonti: [] },
        { nome: "Bucharest Airport, public transport", cosa: "Buses 100 and 442, train to Gara de Nord, notices about the works", web: "bucharestairports.ro", stato: "ufficiale", fonti: ["otp-bus"] },
        { nome: "Bâlea Lac", cosa: "Road status, cable car, Ice Hotel", web: "balealac.ro", stato: "ufficiale", fonti: ["balea"] },
        { nome: "eRovinieta", cosa: "Online road vignette", web: "erovinieta.ro", stato: "ufficiale", fonti: ["erovinieta"] },
      ],
    },
    {
      gruppo: "Official tickets",
      voci: [
        { nome: "Peleș Castle", cosa: "Tickets with a time slot", web: "bilete.peles.ro", stato: "ufficiale", fonti: ["peles"] },
        { nome: "Bran Castle", cosa: "Tickets online, often sold out at weekends", web: "bran-castle.com", stato: "ufficiale", fonti: ["bran"] },
        { nome: "Salina Turda", cosa: "Tickets online", web: "bilete.salinaturda.eu", stato: "ufficiale", fonti: ["salina"] },
        { nome: "LiBEARty, Millions of Friends", cosa: "Guided tour of the bear sanctuary", telefono: "+40 268 471 202", web: "millionsoffriends.org", stato: "ufficiale", fonti: ["libearty"] },
        { nome: "Palace of the Parliament", cosa: "Booking the guided tours", telefono: "+40 733 558 102", web: "cic.cdep.ro", stato: "ufficiale", fonti: ["cic"] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: "Flight Italy-Bucharest" },
      { voce: "Rental car with rovinieta", nota: "price not recorded; plus fuel and parking" },
      { voce: "Shared trip kitty", costo: "80-90 € per person", nota: "organised activities, in cash lei" },
      { voce: "Average personal spending", costo: "120-150 €", nota: "from the trip, 2024" },
      { voce: "Palace of the Parliament", costo: "85 lei", nota: "about 16 €" },
      { voce: "Peleș Castle", costo: "100 lei", nota: "about 19 €" },
      { voce: "Bran Castle", costo: "100 lei", nota: "about 19 €, standard visit" },
      { voce: "LiBEARty", costo: "95 lei", nota: "about 18 €" },
      { voce: "Viscri", costo: "12 lei" },
      { voce: "Salina Turda", costo: "75 lei", nota: "plus 56 lei per boat" },
      { voce: "Black Church", costo: "30 lei" },
      { voce: "Brukenthal Palace", costo: "50 lei" },
      { voce: "Bâlea cable car", costo: "80 lei each way" },
      { voce: "Therme, Galaxy area, full day", costo: "141-151 lei", nota: "about 26-28 €" },
      { voce: "Traditional dinner (Caru' cu Bere)", costo: "25-30 € per person", nota: "on the trip" },
      { voce: "Pub crawl in Bucharest", costo: "16 €", nota: "on the trip" },
      { voce: "Hotels, 4 nights" },
    ],
    nota: "2026 entrance fees from the official websites; shared kitty, dinners and pub crawl are the figures from the 2024 trip. Local guides, car parks and many restaurants are paid in cash.",
    cambio: "Reference exchange rate: 1 € = 5.3379 lei (ECB, 2 Dec 2026). 100 lei is about 18.70 €.",
    cambioFonti: ["cambio"],
  },
  valigia: [
    { gruppo: "Documents", voci: ["ID card valid for travel abroad or passport", "Italian driving licence", "Credit card for the car deposit", "Health card (EHIC/TEAM) and insurance policy", "Printed tickets for Peleș, Bran and the sanctuary", "This guide"] },
    { gruppo: "Clothes", voci: ["40-60 litre backpack or holdall, no wheeled suitcase", "Comfortable trainers", "Warm layers and a light down jacket: it is cold in the mountains and in the salt mine", "Rain jacket or umbrella", "Hat and gloves at the end of October"] },
    { gruppo: "In the car", voci: ["Car charger and phone holder", "Offline maps of the Carpathians", "Water and snacks for the long days", "Cash in lei for car parks"] },
    { gruppo: "Baths and health", voci: ["Swimwear, flip-flops, towel", "Stomach medicines", "Sun cream, even in autumn at altitude"] },
  ],
  lingua: {
    nome: "Romanian",
    pronuncia: "A Romance language, read almost as it is written. Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), c before e and i as in «church», and the accent marks the stressed vowel. In the written language ă is a neutral vowel (like the e of English «the»), â and î a closed sound between u and i, ș is read «sh», ț «ts» as in «cats»; ce/ci, che/chi, ge/gi and ghe/ghi are read as in Italian («ce» as in «chest», «che» as in «kettle», «ge» as in «gem», «ghe» with a hard g).",
  },
  frasario: [
    {
      gruppo: "Greetings and courtesy",
      frasi: [
        { it: "Good morning", loc: "bùna zìua", scritto: "Bună ziua" },
        { it: "Good evening", loc: "bùna sèara", scritto: "Bună seara" },
        { it: "Hello · Bye", loc: "salùt", scritto: "Salut" },
        { it: "Thank you", loc: "multsumèsc", scritto: "Mulțumesc" },
        { it: "Please", loc: "va ròg", scritto: "Vă rog" },
        { it: "Excuse me", loc: "scuzàtsi-ma", scritto: "Scuzați-mă" },
        { it: "Yes · No", loc: "da · nu", scritto: "Da · Nu" },
        { it: "Goodbye", loc: "la revedère", scritto: "La revedere" },
      ],
    },
    {
      gruppo: "Travelling and driving",
      frasi: [
        { it: "Where is…?", loc: "undè èste…?", scritto: "Unde este…?" },
        { it: "How much is it?", loc: "cît còsta?", scritto: "Cât costă?" },
        { it: "Do you take cards?", loc: "acceptàtsi càrdul?", scritto: "Acceptați cardul?" },
        { it: "One ticket, please", loc: "un bilèt, va ròg", scritto: "Un bilet, vă rog" },
        { it: "Is the road open?", loc: "drùmul èste deschìs?", scritto: "Drumul este deschis?", nota: "closed: închis" },
        { it: "Petrol station · Car park", loc: "benzinarìe · parcàre", scritto: "Benzinărie · Parcare" },
        { it: "Fill it up, please", loc: "plìnul, va ròg", scritto: "Plinul, vă rog" },
        { it: "Caution, bears", loc: "atènție, ùrși", scritto: "Atenție, urși", nota: "you see it on road signs" },
      ],
    },
    {
      gruppo: "At the table",
      frasi: [
        { it: "A table for two", loc: "o màsa pentru dòi", scritto: "O masă pentru doi" },
        { it: "Still · sparkling water", loc: "àpa platà · mineràla", scritto: "Apă plată · minerală" },
        { it: "A beer", loc: "o bère", scritto: "O bere" },
        { it: "The bill, please", loc: "nota, va ròg", scritto: "Nota, vă rog" },
        { it: "Enjoy your meal", loc: "poftà bùna", scritto: "Poftă bună" },
        { it: "Cheers!", loc: "noròc!", scritto: "Noroc!" },
      ],
    },
    {
      gruppo: "Emergencies",
      frasi: [
        { it: "Help!", loc: "ajutòr!", scritto: "Ajutor!" },
        { it: "I need a doctor", loc: "am nevòie de un mèdic", scritto: "Am nevoie de un medic" },
        { it: "Hospital · A&E", loc: "spitàl · urgèntse", scritto: "Spital · Urgențe" },
        { it: "Police", loc: "polìtsia", scritto: "Poliția" },
        { it: "I've had an accident", loc: "am avùt un accidènt", scritto: "Am avut un accident" },
      ],
    },
  ],
  numeri: [
    { it: "1", loc: "ùnu", scritto: "unu" },
    { it: "2", loc: "dòi", scritto: "doi" },
    { it: "3", loc: "trèi", scritto: "trei" },
    { it: "4", loc: "pàtru", scritto: "patru" },
    { it: "5", loc: "cìnci", scritto: "cinci" },
    { it: "10", loc: "zèce", scritto: "zece" },
    { it: "20", loc: "douazèci", scritto: "douăzeci" },
    { it: "50", loc: "cincizèci", scritto: "cincizeci" },
    { it: "100", loc: "o sùta", scritto: "o sută" },
    { it: "200", loc: "dòua sùte", scritto: "două sute" },
    { it: "500", loc: "cìnci sùte", scritto: "cinci sute" },
    { it: "1000", loc: "o mìe", scritto: "o mie" },
  ],
  pagineSito: [
    { titolo: "The trip: Transylvania Express", path: "/viaggi/transilvania-express" },
    { titolo: "Transylvania, the overview", path: "/destinazioni/transilvania" },
    { titolo: "Bucharest", path: "/destinazioni/transilvania/bucarest" },
    { titolo: "Brașov and Râșnov", path: "/destinazioni/transilvania/brasov" },
    { titolo: "Salina Turda", path: "/esperienze/transilvania/salina-turda" },
    { titolo: "The Transfăgărășan", path: "/esperienze/transilvania/transfagarasan" },
  ],
  nonVerificato: [
    "Transfăgărășan on the trip: the story says Rick drove it by car and by cable car on 3 November 2024; in 2024 the high section closed on 12 November (press source), so it is possible, but here the drive up to the lake is not reported as done",
    "2026 price of the Palace of the Parliament (85 lei): the official website would not open, figure taken from the site's page",
    "Weekend price of Salina Turda: the official website only gives 75 lei",
    "Price of Peleș's second floor: the 2026 price list only has the ground and first floor route",
    "Price of the Râșnov Fortress garden and of the Cetatea Făgărașului museum",
    "2026 rovinieta rates for cars: press sources disagree",
    "2026 fares of bus 100 and the airport train (about 3 and 6.50 lei, unofficial sources)",
    "2026 winter opening hours of Brukenthal Palace (from the site's page)",
    "Address and phone number of the Sibiu hospital; phone number of the Brașov hospital",
    "Address of Hanu' lui Manuc; addresses and prices of the other restaurants and hotels of the trip",
  ],
  consultate: "Consulted on 2 December 2026. In Romania price lists often change at the start of the year and the status of the Transfăgărășan changes with the snow: check the sources before you go.",
  fonti: [
    { id: "vs", titolo: "Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Romania country page (revised 19 Aug 2026)", url: "https://www.viaggiaresicuri.it/find-country/country/ROU" },
    { id: "dsnm", titolo: "Farnesina, Dove Siamo nel Mondo", url: "https://www.dovesiamonelmondo.it/" },
    { id: "cambio", titolo: "Frankfurter (ECB data), EUR/RON on 2 Dec 2026", url: "https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=RON" },
    { id: "osm", titolo: "OpenStreetMap (coordinates)", url: "https://www.openstreetmap.org" },
    { id: "osrm", titolo: "OSRM on OpenStreetMap data (distances and times, free-flowing traffic)", url: "https://router.project-osrm.org" },
    { id: "eurostat", titolo: "Eurostat, road deaths in the EU in 2024 (27 Apr 2026)", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260427-1" },
    { id: "peles", titolo: "Peleș National Museum, opening hours and prices", url: "https://peles.ro/ro/program-si-taxe/" },
    { id: "bran", titolo: "Bran Castle, tickets and opening hours", url: "https://www.bran-castle.com" },
    { id: "rasnov", titolo: "Cetatea Râșnov, official website", url: "https://www.cetatea-rasnov.ro" },
    { id: "chiesa-nera", titolo: "Biserica Neagră, opening hours and tickets", url: "https://bisericaneagra.ro/program/" },
    { id: "libearty", titolo: "Millions of Friends, visiting LiBEARty", url: "https://millionsoffriends.org/en/amp-libearty/plan-your-visit/" },
    { id: "salina", titolo: "Salina Turda, official website", url: "https://salinaturda.eu" },
    { id: "brukenthal", titolo: "Brukenthal National Museum, prices", url: "https://www.brukenthalmuseum.ro/mnb/preturi" },
    { id: "balea", titolo: "Bâlea Lac, cable car and road status", url: "https://www.balealac.ro" },
    { id: "g4-chiusura", titolo: "G4Media, closure of the Transfăgărășan and cable car at 80 lei (21 Oct 2025)", url: "https://www.g4media.ro/accesul-catre-balea-lac-este-restrictionat-marti-dupa-ce-traficul-rutier-a-fost-inchis-pe-transfagarasan-telecabina-va-functiona-din-nou-de-miercuri.html" },
    { id: "financiarul", titolo: "Financiarul, the Transfăgărășan and Transalpina no longer close on a fixed date", url: "https://financiarul.ro/actuale/circulatia-pe-transfagarasan-si-transalpina-nu-se-va-mai-inchide-la-data-fixa/" },
    { id: "tvr-2024", titolo: "TVR Info, the Transfăgărășan closes on Tuesday 12 November 2024", url: "https://tvrinfo.ro/transfagarasanul-se-inchide-marti-accesul-la-cabanele-de-la-balea-lac-doar-cu-telecabina/" },
    { id: "therme", titolo: "Therme București, prices", url: "https://therme.ro/tarife" },
    { id: "cic", titolo: "Chamber of Deputies, visits to the Palace of the Parliament", url: "https://cic.cdep.ro/en/vizitare" },
    { id: "otp-bus", titolo: "Bucharest Airports, public transport", url: "https://bucharestairports.ro/en/transport/bus" },
    { id: "erovinieta", titolo: "CNAIR, eRovinieta", url: "https://www.erovinieta.ro" },
    { id: "floreasca", titolo: "Digi24, Bucharest hospitals for emergencies (DSP numbers)", url: "https://www.digi24.ro/stiri/actualitate/sanatate/noua-spitale-din-bucuresti-vor-asigura-asistenta-medicala-de-urgenta-in-perioada-1-4-mai-3217545" },
    { id: "scju-brasov", titolo: "SCJU Brașov tender notice, address and switchboard (TED 2026)", url: "https://ted.europa.eu/en/notice/66243-2026/pdf" },
  ],
}
