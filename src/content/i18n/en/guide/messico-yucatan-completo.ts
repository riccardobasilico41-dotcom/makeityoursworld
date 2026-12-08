import type { Guida } from '@/content/guide/types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  guidaMessicoBeachLife,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * English translation of src/content/guide/messico-yucatan-completo.ts.
 *
 * PDF guide «Complete Yucatán». The story comes from
 * src/content/viaggi/95-messico-yucatan-completo.md: a route that combines
 * several of Rick's real trips. The first person stays only in the memories
 * the markdown takes from the «Mexico Beach Life» trip (Ek Balam, Xcanché,
 * Chichén Itzá, Mérida, Uxmal, Becal, Campeche, Balam Ku, Bacalar); Celestún,
 * the Ruta Puuc, Palenque and Calakmul are written impersonally.
 *
 * Entry, health, safety, embassy, exchange rate and basic phrasebook come
 * from the English «Mexico Beach Life» guide, unchanged; the sources on
 * Visitax, Chichén Itzá and Ek Balam are also taken from there. INAH fees and
 * hours from the official pages (checked on 5 Nov 2026; Uxmal checked again on
 * 2 Dec 2026). Distances and times: OSRM on OpenStreetMap data. Coordinates:
 * OpenStreetMap, from the pages in src/content/destinazioni/messico.ts.
 */

const fontiDaBeachLife = guidaMessicoBeachLife.fonti.filter((f) =>
  ['visitax', 'rmn-visitax', 'poresto-2026', 'dy-chichen', 'inah-chichen', 'ado', 'poresto-bus', 'hospiten-cancun', 'starmedica'].includes(f.id),
)

export const guidaMessicoYucatanCompleto: Guida = {
  slug: 'messico-yucatan-completo',
  tripSlug: 'messico-yucatan-completo',
  paese: 'Mexico',
  titolo: 'Complete Yucatán',
  sottotitolo: 'Sixteen days on a loop from Cancún: Ek Balam, Chichén Itzá, Mérida, the Ruta Puuc, Campeche, Palenque in the Chiapas forest, Calakmul and the Bacalar lagoon. Routes, 2026 INAH tickets and useful numbers.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'I crossed the Yucatán on the Mexico Beach Life trip: Ek Balam, Chichén Itzá, Izamal, Mérida, Uxmal, Campeche and Bacalar come from there. This route adds Palenque and Calakmul, to close the loop towards Chiapas and the forest. It is the trip for those who want the Maya cities more than the beaches.',
    'The loop starts and ends in Cancún, with a hire car picked up and returned at the same place; Calakmul is on the way back, and Tabasco, where the Foreign Office urges extreme caution, is left out. The alternative is the Tren Maya and ADO buses, with local tours.',
    'I checked the information again in December 2026. Prices at the Yucatán sites changed several times in 2026, and the advisories on Chiapas should be read again before you go: here you will always find the source.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres and driving times, GPS coordinates and QR codes',
    '2026 INAH fees for foreigners at every site, with the state and CONANP fees',
    'The Tren Maya station by station, and how to buy tickets',
    'Federal Highway 199 and the Misol-Ha and Agua Azul waterfalls: what the advisories say',
    'The Quintana Roo Visitax and the two time zones on the loop',
    'Italian honorary consulate in Cancún, the embassy, hospitals in Cancún and Mérida',
    'Budget, packing list for forest and heat, phrasebook with a few Maya words',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'Day 1 · Day 16', etichetta: 'destra' },
    { nome: 'Ek Balam', gps: [20.89324, -88.1454], giorno: 'Day 2', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'Day 2', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Izamal', gps: [20.93337, -89.01827], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Mérida', gps: [20.96708, -89.62374], giorno: 'Days 3-5', etichetta: 'sopra' },
    { nome: 'Celestún', gps: [20.85917, -90.4], giorno: 'Day 5', etichetta: 'sinistra' },
    { nome: 'Uxmal', gps: [20.36029, -89.77056], giorno: 'Day 6', etichetta: 'sinistra' },
    { nome: 'Ruta Puuc', gps: [20.24843, -89.6473], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Campeche', gps: [19.84368, -90.53675], giorno: 'Days 7-8', etichetta: 'sinistra' },
    { nome: 'Palenque', gps: [17.4836, -92.0468], giorno: 'Days 9-11', etichetta: 'sinistra' },
    { nome: 'Xpujil', gps: [18.508, -89.395], giorno: 'Day 12', etichetta: 'destra' },
    { nome: 'Calakmul', gps: [18.105, -89.81056], giorno: 'Day 13', etichetta: 'sotto' },
    { nome: 'Bacalar', gps: [18.67694, -88.39528], giorno: 'Days 14-15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'You land in Cancún and sleep downtown, near the ADO terminal, or near the airport: on this route the Zona Hotelera is not needed. The car is best picked up the next day, in daylight. The first evening a walk and the street food of Parque de las Palapas are enough; that is where I ate on the first evenings of my trip: marquesitas, esquites and tacos at the stalls around the square. Before setting off, withdraw plenty of cash and buy a SIM, so you do not keep stopping on the days with several stops.',
      tratte: [{ da: 'Cancún Airport', a: 'Cancún Centro', km: 20, minuti: 25, mezzo: 'ADO bus', nelMioViaggio: 'about half an hour' }],
      luoghi: [
        { nome: 'Cancún International Airport (CUN)', gps: [21.0407, -86.88176], nota: 'ADO bus from the desk in arrivals to the downtown terminal, about 140 MXN; official taxi paid at the desk in the terminal, about 550-700 MXN to downtown, more to the Zona Hotelera; Uber only by booking, and pick-up is not always easy. The Cancún Aeropuerto station of the Tren Maya is not in the terminal: you need a shuttle. In the arrivals hall many «transport agents» sell timeshares: keep walking.', fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'Parque de las Palapas', gps: [21.16121, -86.8276], nota: 'In the evening, stalls selling marquesitas, esquites and tacos; local families gather here.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Street food at Parque de las Palapas', cosa: 'Marquesitas, esquites and tacos at the stalls', stato: 'usato', fonti: [] },
      ],
      dormire: 'Downtown Cancún, near the ADO terminal: cheaper than the Zona Hotelera and handy for setting off. On the Mexico Beach Life trip I stayed at Selina Cancún Downtown, about 200 metres from the terminal.',
      nota: 'When you pick up the car: the driver\'s credit card for the deposit, photos of the bodywork from every side, third-party liability insurance included (it is compulsory in Mexico). Withdraw from ATMs inside banks, safer than isolated ones.',
    },
    {
      numero: 2,
      titolo: 'Ek Balam, the Xcanché cenote and Valladolid',
      paginaSito: '/esperienze/messico/ek-balam-cenote-xcanche',
      racconto:
        'From Cancún you head inland. Ek Balam is a Maya site smaller and much less crowded than Chichén Itzá, with a large acropolis and beautifully preserved stucco. I visited it with a guide, and then went to the Xcanché cenote, not far away: you go down a staircase in the rock to the water, and next to it I ate freshly made empanadas in a palapa. In the afternoon you reach Valladolid, a quiet colonial town; in the evening you walk around the square.',
      tratte: [
        { da: 'Cancún', a: 'Ek Balam', km: 172, minuti: 132, nelMioViaggio: 'better on the 180D toll motorway' },
        { da: 'Ek Balam', a: 'Cenote Xcanché', km: 5, minuti: 16 },
        { da: 'Cenote Xcanché', a: 'Valladolid', km: 29, minuti: 43 },
      ],
      luoghi: [
        { nome: 'Ek Balam archaeological zone', orari: 'Daily 8-17, last entry at 16', biglietto: '691 MXN for foreigners (210 INAH plus 481 CULTUR state fee, 2026), plus 100 MXN for the ejido car park', gps: [20.89324, -88.1454], nota: 'Whether you can climb the acropolis depends on the rules of the moment: ask at the ticket office. Among the most expensive sites in the Yucatán.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Cenote Xcanché', gps: [20.88828, -88.12041], nota: 'Separate admission from Ek Balam (price not verified). Swimsuit and towel in your backpack.', fonti: ['osm'] },
        { nome: 'Valladolid centre and the convent of San Bernardino', gps: [20.68579, -88.20993], fonti: ['osm'] },
        { nome: 'Cenote Zací', gps: [20.69167, -88.19736], nota: 'Right in the centre.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapa at the Xcanché cenote', cosa: 'Freshly made empanadas', stato: 'usato', fonti: [] },
      ],
      dormire: 'Valladolid historic centre, around the main square. On the Mexico Beach Life trip: Hotel Waye, Calle 41 n. 253, a short walk from the square.',
      costiNoti: ['Ek Balam 691 MXN plus 100 for parking'],
    },
    {
      numero: 3,
      titolo: 'Chichén Itzá at opening time and Izamal, towards Mérida',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        'You enter Chichén Itzá at 8, before the coaches from Cancún and the heat. I have been there four times; on the Mexico Beach Life visit I stayed about two hours. I paid by card at the ticket office and, in the office behind the entrance, got the free stamp in my passport. After lunch you go to Izamal, the yellow city, with the great Franciscan convent built on top of a Maya pyramid: my advice is not to waste time and money among the souvenirs, the town is expensive. Anyone wanting a swim stops at the Ik Kil cenote. In the evening you reach Mérida.',
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45 },
        { da: 'Chichén Itzá', a: 'Izamal', km: 74, minuti: 65 },
        { da: 'Izamal', a: 'Mérida', km: 71, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Daily 8:00-16:00, last entry at 15:00', biglietto: '697 MXN for foreigners with the single ticket (INAH and state fee together) in force since 27 March 2026', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'You pay by card at the ticket office. Free passport stamp at the office behind the entrance. On Sundays free entry is only for Mexicans and residents, and it is the most crowded day. Choose your guide beforehand, not from those who stop you in the car park: on the trip I recommend Alejandro, a guide born twenty minutes from the site, in Spanish and English (contact on the Valladolid page of the website).', fonti: ['inah-chichen', 'dy-chichen', 'poresto-2026', 'osm'] },
        { nome: 'Izamal, convent of San Antonio de Padua', gps: [20.93337, -89.01827], nota: 'A Franciscan convent on top of a Maya pyramid; entry to the convent is free.', fonti: ['osm'] },
        { nome: 'Cenote Ik Kil', gps: [20.66113, -88.5505], orari: 'About 9-17', nota: '3 km from Chichén Itzá. Shower compulsory before going in; groups arrive between late morning and early afternoon. On the Mexico Beach Life trip admission cost 320 MXN.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Mérida historic centre or Paseo de Montejo, in colonial houses, three nights. On the Mexico Beach Life trip: Ontico Urban Design Hotel, Calle 54 n. 474, with laundry service.',
      costiNoti: ['Chichén Itzá 697 MXN (2026 single ticket)'],
    },
    {
      numero: 4,
      titolo: 'Mérida: the centre, the market and Paseo de Montejo',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        'Mérida is the capital of Yucatán state and the base for the following days. In the morning you walk around the centre: the Plaza Grande with the 16th-century cathedral, the Government Palace with the murals by Fernando Castro Pacheco, free to enter, then the municipal market, where you eat cochinita pibil and panuchos. Around midday the heat is heavy: spend the middle hours in the shade. In the afternoon, Paseo de Montejo, the avenue of mansions from the golden age of henequen. In the evening I went to La Negrita, which closes around 22:00, and then to La Mezcalería, a big place where you do not need to book.',
      tratte: [],
      senzaStrada: 'All on foot or with ride-hailing apps; the car stays in the hotel car park or in a guarded car park.',
      luoghi: [
        { nome: 'Plaza Grande and San Ildefonso Cathedral', gps: [20.96712, -89.62259], fonti: ['osm'] },
        { nome: 'Government Palace', gps: [20.96783, -89.62336], biglietto: 'Free entry', nota: 'Murals by Fernando Castro Pacheco on the history of the Yucatán.', fonti: ['osm'] },
        { nome: 'Mercado municipal Lucas de Gálvez', indirizzo: 'Calle 56 A, Centro', gps: [20.96369, -89.62076], nota: 'Watch out for people offering to take you to shops.', fonti: ['osm'] },
        { nome: 'Paseo de Montejo and Palacio Cantón', orari: 'Museum Tuesday to Sunday 8-17, closed on Mondays', biglietto: 'Museum 210 MXN for foreigners (2026)', gps: [20.97819, -89.61951], nota: 'On Sunday mornings the avenue is closed to cars and fills with bicycles; in the Plaza Grande a market and music.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'La Negrita', cosa: 'Cantina with music; closes around 22:00, at weekends it is worth booking', stato: 'usato', fonti: [] },
        { nome: 'La Mezcalería', cosa: 'A big place, no need to book', stato: 'usato', fonti: [] },
      ],
      dormire: 'Mérida, historic centre.',
    },
    {
      numero: 5,
      titolo: 'Celestún and the ría reserve',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        'A day trip west to Celestún, a fishing village on the Gulf at the edge of the Ría Celestún Biosphere Reserve: a mangrove lagoon where you go out by boat to see flamingos and waterbirds. Boats leave from the village beach or from the pier near the bridge at the entrance; the trip lasts a couple of hours, with stops in the channels and at a freshwater pool where you can swim. Set off early, for better light and less wind; if the boatman gets too close to the birds, ask him to keep his distance. Fish on the beach and back to Mérida before dark.',
      tratte: [
        { da: 'Mérida', a: 'Celestún', km: 89, minuti: 85 },
        { da: 'Celestún', a: 'Mérida', km: 89, minuti: 85 },
      ],
      luoghi: [
        { nome: 'Ría Celestún Biosphere Reserve', gps: [20.85917, -90.4], biglietto: 'Boat priced per boat, plus the reserve fee; in cash', nota: 'The number of flamingos varies a lot over the year, peaking roughly between December and March: ask at the pier how many there are before paying. If you are only a few, it is worth sharing the boat with other travellers.', fonti: ['mxdesc-celestun', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Mérida, historic centre.',
      nota: 'Hat, sunscreen and repellent for the mangrove mosquitoes.',
    },
    {
      numero: 6,
      titolo: 'Uxmal',
      paginaSito: '/destinazioni/messico/uxmal-ruta-puuc',
      racconto:
        'From Mérida you head south on Federal Highway 261 to Uxmal, the great Puuc city, with the Pyramid of the Magician and the Nunnery Quadrangle. The Puuc style is recognisable from the façades: the lower part plain, the upper part full of stone mosaics and masks of the rain god. You cannot climb the pyramid, but from the terrace of the Governor\'s Palace you see the whole site. Arrive at opening time: Uxmal closes earlier than other sites. I visited it with a guide and then had lunch at Po\' Pol Chac, with meat cooked underground.',
      tratte: [
        { da: 'Mérida', a: 'Uxmal', km: 80, minuti: 75 },
        { da: 'Uxmal', a: 'Santa Elena', km: 15, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Uxmal archaeological zone', orari: 'Daily 8-16, last entry at 15', biglietto: '566 MXN for foreigners: 105 INAH plus 461 CULTUR state fee (2026); residents of Yucatán state do not pay the state fee', web: 'lugares.inah.gob.mx', gps: [20.36029, -89.77056], nota: 'Licensed guides are hired at the ticket office, with their INAH badge, not from people who approach you in the car park. Water and a hat: there is little shade.', fonti: ['inah-uxmal', 'osm'] },
        { nome: 'Choco-Story Uxmal', orari: 'Daily 9-19:30', biglietto: '280 MXN (2026)', nota: 'Chocolate museum near the site, if there is time left.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Po\' Pol Chac, near Uxmal', cosa: 'Lunch with meat cooked underground', stato: 'usato', fonti: [] },
      ],
      dormire: 'Around Uxmal or in Santa Elena, few places to stay, so as to be already on the Ruta Puuc the next morning.',
      costiNoti: ['Uxmal 566 MXN (foreigners, 2026)'],
    },
    {
      numero: 7,
      titolo: 'The Ruta Puuc and the road to Campeche',
      paginaSito: '/destinazioni/messico/uxmal-ruta-puuc',
      racconto:
        'The Ruta Puuc is a country road linking the smaller sites in the same style, a few kilometres apart, often almost empty. Kabah has the Codz Poop, a façade covered with hundreds of Chaac masks, and a free-standing arch; Sayil the Great Palace on stacked terraces; Labná another arch, richly decorated. In the afternoon you continue towards Campeche, for an evening walk in the walled centre. Anyone skipping the Ruta Puuc can go from Mérida to Campeche as I did, via Becal, the town of palm sombreros (the basic model cost me about 800 MXN), and the cemetery of Pomuch.',
      tratte: [
        { da: 'Santa Elena', a: 'Kabah', km: 8, minuti: 9 },
        { da: 'Kabah', a: 'Sayil', km: 9, minuti: 10 },
        { da: 'Sayil', a: 'Labná', km: 8, minuti: 10 },
        { da: 'Labná', a: 'Campeche', km: 147, minuti: 139 },
      ],
      luoghi: [
        { nome: 'Kabah', orari: 'Daily 8-17, last entry at 16', biglietto: '155 MXN for foreigners (2026)', gps: [20.24843, -89.6473], fonti: ['inah-kabah', 'osm'] },
        { nome: 'Sayil', orari: 'Daily 8-17, last entry at 16', biglietto: '145 MXN for foreigners (2026)', gps: [20.17776, -89.65218], fonti: ['inah-sayil', 'osm'] },
        { nome: 'Labná', orari: 'Daily 8-17, last entry at 16', biglietto: '145 MXN for foreigners (2026)', gps: [20.1725, -89.579], fonti: ['inah-labna', 'osm'] },
        { nome: 'Becal and Pomuch (alternative route)', gps: [20.4421, -90.02738], nota: 'Becal: hand-woven jipi sombreros. Pomuch: the cemetery where families clean the bones of their dead ahead of Hanal Pixán.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeche, inside the walls, within walking distance of everything. On the Mexico Beach Life trip: Hotel Francis Drake, Calle 12 n. 207, no lift.',
      costiNoti: ['Kabah 155 MXN, Sayil and Labná 145 MXN each', 'Basic sombrero in Becal about 800 MXN'],
    },
    {
      numero: 8,
      titolo: 'Campeche: the walls, Fuerte de San Miguel and Edzná',
      paginaSito: '/destinazioni/messico/campeche',
      racconto:
        'Campeche is a walled city on the Gulf, a UNESCO World Heritage Site since 1999, with walls and bastions built in the 17th and 18th centuries against pirates. Early in the morning you go to Edzná, inland: the Building of the Five Storeys dominates a large plaza and visitors are few. In the afternoon you go up to Fuerte de San Miguel, on the hill, with the archaeological museum and the jade masks found at Calakmul. In the evening you go back to the centre: I remember the Cathedral square, beautifully kept, with shoeshiners, and the walk through the Puerta del Mar to the seafront.',
      tratte: [
        { da: 'Campeche', a: 'Edzná', km: 63, minuti: 62 },
        { da: 'Campeche', a: 'Fuerte de San Miguel', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Edzná archaeological zone', orari: 'Daily 8-17, last entry at 16:30', biglietto: '210 MXN for foreigners (2026), site museum included', gps: [19.59678, -90.22908], nota: 'Go at opening time: there is little shade.', fonti: ['inah-edzna', 'osm'] },
        { nome: 'Fuerte de San Miguel, Museum of Maya Archaeology', orari: 'Tuesday to Sunday 8-17, closed on Mondays', biglietto: '145 MXN for foreigners (2026)', gps: [19.82468, -90.56849], nota: 'If your Campeche day falls on a Monday, swap the days.', fonti: ['inah-fsm', 'osm'] },
        { nome: 'Cathedral square', gps: [19.84619, -90.53606], fonti: ['osm'] },
        { nome: 'Puerta del Mar and seafront', gps: [19.84586, -90.53841], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeche, inside the walls.',
      costiNoti: ['Edzná 210 MXN', 'Fuerte de San Miguel 145 MXN'],
    },
    {
      numero: 9,
      titolo: 'From Campeche to Palenque',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        'This is the long transfer to Chiapas, via Escárcega. On the Tren Maya, Campeche and Palenque are on the same line: it is the stretch where the train makes most sense, if the day\'s timetable suits you. By car you set off early: long straights through the countryside, topes at the entrance to every village and a few army checkpoints, where you just stop and show your documents. Escárcega, halfway, is the place to fill up and have lunch. Palenque town does not have much to see: the El Panchán area, a few minutes from the ruins, is the most convenient for getting in at opening time.',
      tratte: [
        { da: 'Campeche', a: 'Escárcega', km: 148, minuti: 126 },
        { da: 'Escárcega', a: 'Palenque', km: 215, minuti: 168, nelMioViaggio: '5-6 hours in total with stops' },
      ],
      luoghi: [
        { nome: 'Escárcega', gps: [18.6094, -90.7383], nota: 'Fuel and lunch halfway. Approximate coordinates.', fonti: [] },
        { nome: 'Palenque town and El Panchán', gps: [17.5095, -91.9821], nota: 'Cash for the small places to stay around the site. Approximate coordinates.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Palenque: the town to spend less, the road to the site (El Panchán) to sleep among the vegetation, three nights.',
      nota: 'Do not drive the road between Escárcega and Palenque at night: animals, potholes and unlit speed bumps. Palenque is in the Central time zone, like Campeche.',
    },
    {
      numero: 10,
      titolo: 'Palenque, the city in the forest',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        'The Palenque site lies inside the national park, on the first forest-covered hills. The Temple of the Inscriptions held the tomb of King Pakal; the Palace, with its tower, dominates the plaza. All around there are streams, small waterfalls and the noise of howler monkeys. Go in at opening time, when the forest is still cool. In the afternoon you visit the Alberto Ruz L\'Huillier site museum, with the reliefs found during the excavations.',
      tratte: [{ da: 'Palenque town', a: 'Archaeological zone', km: 9, minuti: 14 }],
      luoghi: [
        { nome: 'Palenque archaeological zone', orari: 'Daily 8-17, last entry at 16', biglietto: '210 MXN INAH plus 215 MXN national park fee (CONANP) for foreigners', web: 'lugares.inah.gob.mx', gps: [17.4836, -92.0468], nota: 'Tickets at the visitor centre (CATVI) or online. No food at the entrance. Strong repellent.', fonti: ['inah-palenque', 'osm'] },
        { nome: 'Alberto Ruz L\'Huillier site museum', orari: 'Tuesday to Sunday 8:30-17', biglietto: 'Included in the site ticket', fonti: ['inah-palenque-museo'] },
      ],
      mangiare: [],
      dormire: 'Palenque.',
      costiNoti: ['Palenque 210 MXN plus 215 MXN CONANP'],
    },
    {
      numero: 11,
      titolo: 'Misol-Ha and Agua Azul, only if the road allows it',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        'The waterfalls of Misol-Ha, a single drop into a large pool, and of Agua Azul, a series of blue pools that lose their colour in the rainy season, are the classic day trips from Palenque. They lie on Federal Highway 199 towards Ocosingo: Agua Azul is within the stretch where the Foreign Office advises against all but essential travel, because of illegal roadblocks, protests and the risk of kidnapping. That is why it is a reserve day: if the advisories have changed, the waterfalls are done only on an organised tour from the town, asking at the hotel in the morning whether the road is clear. Otherwise you go back to the site for the trails and the more distant groups of temples.',
      tratte: [
        { da: 'Palenque', a: 'Misol-Ha', km: 21, minuti: 25, mezzo: 'organised tour only' },
        { da: 'Palenque', a: 'Agua Azul', km: 63, minuti: 66, mezzo: 'organised tour only' },
      ],
      luoghi: [
        { nome: 'Misol-Ha waterfall', gps: [17.3932, -92.0009], biglietto: 'Community admission in cash (amount not verified)', nota: 'Approximate coordinates.', fonti: [] },
        { nome: 'Agua Azul waterfalls', gps: [17.2557, -92.11595], biglietto: 'Community admission in cash (amount not verified)', nota: 'On Federal Highway 199, in the stretch the Foreign Office advises against, between Rancho Nuevo and the Chancalá junction. Viaggiare Sicuri reports robberies of foreigners in Chiapas and tolls demanded by rural communities.', fonti: ['fcdo', 'vs', 'osm'] },
        { nome: 'Waterfall trail and North Group, Palenque site', nota: 'The risk-free alternative: forest trails inside the park.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Palenque.',
      nota: 'Swimsuit, water shoes and repellent. Yaxchilán and Bonampak, within the 40 km strip along the border with Guatemala that the Foreign Office advises against, are left out.',
    },
    {
      numero: 12,
      titolo: 'From Palenque to Xpujil',
      paginaSito: '/destinazioni/messico/calakmul',
      racconto:
        'You head back towards Escárcega and continue east on Federal Highway 186 to Xpujil, the base town for Calakmul: a day on the road to be done entirely in daylight, with few villages and few petrol stations after Escárcega. Along Highway 186 there are smaller sites such as Balam Ku, where I stopped on my trip, with a large stucco frieze preserved under a roof. Becán, surrounded by a moat, is the largest of the sites near Xpujil and in the late afternoon it is almost deserted.',
      tratte: [
        { da: 'Palenque', a: 'Escárcega', km: 214, minuti: 178 },
        { da: 'Escárcega', a: 'Balam Ku', km: 97, minuti: 95 },
        { da: 'Balam Ku', a: 'Becán', km: 54, minuti: 55 },
        { da: 'Becán', a: 'Xpujil', km: 8, minuti: 9, nelMioViaggio: 'Palenque-Xpujil 5-6 hours in total' },
      ],
      luoghi: [
        { nome: 'Balam Ku', orari: 'Daily 8-17, last entry at 16:45', biglietto: '145 MXN for foreigners (2026)', gps: [18.56019, -89.94436], fonti: ['inah-balamku', 'osm'] },
        { nome: 'Becán', orari: 'Daily 8-17, last entry at 16:45', biglietto: '155 MXN for foreigners (2026)', gps: [18.51667, -89.46667], fonti: ['inah-becan', 'osm'] },
        { nome: 'Xpuhil (site)', orari: 'Daily 8-17, last entry at 16:45', biglietto: '145 MXN for foreigners (2026)', gps: [18.51003, -89.40447], fonti: ['inah-xpuhil', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Xpujil or the eco-lodges along the reserve road: few of them, to be booked.',
      nota: 'Fill up in Escárcega. In Xpujil there are few ATMs and they do not always work: arrive with cash for two days. Eat early, places close early.',
    },
    {
      numero: 13,
      titolo: 'Calakmul, in the Biosphere Reserve',
      paginaSito: '/destinazioni/messico/calakmul',
      racconto:
        'Calakmul was one of the two great powers of the Classic Maya world, a rival of Tikal. Today it is an immense site buried in the forest of the Biosphere Reserve, a UNESCO World Heritage Site for both culture and nature: from the tallest pyramids you see only forest to the horizon, and along the trails you may come across monkeys, ocellated turkeys and toucans. From Federal Highway 186, at the junction at kilometre 95, you take the reserve road: the site is at kilometre 60. There appears to be no public transport to the ruins: you go by car or on a tour from Xpujil, setting off at dawn.',
      tratte: [
        { da: 'Xpujil', a: 'Calakmul', km: 116, minuti: 184, nelMioViaggio: 'long, narrow reserve road' },
        { da: 'Calakmul', a: 'Xpujil', km: 116, minuti: 184 },
      ],
      luoghi: [
        { nome: 'Calakmul archaeological zone', orari: 'Daily 8-17, last entry at 16', biglietto: '210 MXN INAH plus 215 MXN reserve fee (CONANP) for foreigners', web: 'lugares.inah.gob.mx', gps: [18.105, -89.81056], nota: 'Stay on the marked trails. Water, food, repellent and closed shoes: inside the reserve you cannot buy anything.', fonti: ['inah-calakmul', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Xpujil.',
      costiNoti: ['Calakmul 210 MXN plus 215 MXN CONANP'],
    },
    {
      numero: 14,
      fino: 15,
      titolo: 'Bacalar, the lagoon of seven colours',
      paginaSito: '/destinazioni/messico/bacalar',
      racconto:
        'You continue east, re-enter Quintana Roo (one hour ahead) and reach Bacalar. If you leave early you can stop at Kohunlich, a forest site just before Chetumal with the temple of the great stucco masks, and at Cenote Azul, a deep sinkhole where you can swim. The next day has no driving: in Bacalar I did a two-hour boat tour, with an hour of kayaking, that takes in the Pirates\' Channel, the bird island and the cenotes inside the lagoon, where the water shifts from turquoise to dark blue. The afternoon for Fort San Felipe and the sunset on the lagoon front.',
      tratte: [
        { da: 'Xpujil', a: 'Kohunlich', km: 69, minuti: 69 },
        { da: 'Kohunlich', a: 'Cenote Azul', km: 65, minuti: 54 },
        { da: 'Cenote Azul', a: 'Bacalar', km: 4, minuti: 5, nelMioViaggio: 'Xpujil-Bacalar direct about 2 hours' },
      ],
      luoghi: [
        { nome: 'Kohunlich archaeological zone', gps: [18.4196, -88.7906], biglietto: 'INAH ticket (2026 price not verified)', nota: 'Last entry at 16, Quintana Roo time. Approximate coordinates.', fonti: [] },
        { nome: 'Cenote Azul', gps: [18.64701, -88.41298], fonti: ['osm'] },
        { nome: 'Bacalar lagoon, boat tour and kayaking', gps: [18.66993, -88.37578], biglietto: 'Price to be agreed at the pier or at an agency, in cash', nota: 'In the morning the water is calmer and the colours sharper. You can also hire a kayak on your own, but with the afternoon wind the way back is tiring. Do not walk on the stromatolites; use sunscreen sparingly, ideally biodegradable.', fonti: ['osm'] },
        { nome: 'Fuerte de San Felipe', gps: [18.67694, -88.39528], biglietto: 'A few euros (price not verified)', nota: 'An 18th-century fort built against pirates, with a museum and a view over the lagoon; check the closing days.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Places on the lagoon front', cosa: 'Sunset; at weekends it is worth booking a table', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Bacalar, on the lagoon front, two nights. Many jetties belong to hotels or private clubs, with paid entry.',
      costiNoti: ['On the Mexico Beach Life trip: 2-hour boat tour plus an hour of kayaking, paid on the spot'],
    },
    {
      numero: 16,
      titolo: 'Back to Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'From Bacalar to Cancún it is a long drive along the coast on Federal Highway 307, via Tulum and Playa del Carmen; on the Tren Maya, Bacalar and Cancún Aeropuerto are on the same network. Set off in the morning: the heaviest traffic is around Tulum and Playa del Carmen, where the highway runs through the towns and speed limits are enforced. Return the car at the airport with a full tank, checking the bodywork with the attendant and getting the receipt that closes the contract.',
      tratte: [{ da: 'Bacalar', a: 'Cancún Airport', km: 335, minuti: 263, nelMioViaggio: '4-5 hours' }],
      luoghi: [
        { nome: 'Cancún International Airport (CUN)', gps: [21.0407, -86.88176], nota: 'Arrive at least three hours before an international flight. Fill up beforehand, there are few petrol stations near the airport; spend your leftover pesos before security.', fonti: ['vs', 'osm'] },
      ],
      mangiare: [],
      dormire: 'On the plane. If your flight is early in the morning, sleep near the airport the night before: from Bacalar the drive is too long.',
      nota: 'Before you leave, check you have paid the Visitax.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Ek Balam', 'Valladolid', 'Chichén', 'Izamal', 'Mérida', 'Uxmal', 'Ruta Puuc', 'Campeche', 'Palenque', 'Xpujil', 'Bacalar'],
    ritorno: ['Bacalar', 'Cancún'],
    legenda: 'Solid line: the loop from Cancún to the Gulf, down into Chiapas and back towards the Caribbean. Dashed line: back along the coast. Celestún and Calakmul are out-and-back trips from Mérida and from Xpujil.',
    notaTempi: 'Estimated times without traffic (OSRM on OpenStreetMap). Village topes, checkpoints and stops make everything longer: start the long stages at dawn and finish them in daylight.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documents and entry',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'A Quintana Roo tax (Cancún, Bacalar) for every foreign tourist, children included, to be paid online only at visitax.gob.mx before you leave. In 2026 it is 2.5 UMA, a little under 300 MXN; Viaggiare Sicuri still gives $20.99. Watch out for fake sites asking for $30-40.', fonti: ['vs', 'visitax', 'rmn-visitax'] },
        { voce: 'Driving licence', valore: 'To hire a car the Farnesina recommends that Italian citizens carry an international driving permit together with their Italian licence.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Getting around',
      righe: [
        { voce: 'Car', valore: 'The simplest way to do the loop, Calakmul included, picking it up and returning it in Cancún. Third-party liability insurance is compulsory: check it is included in the price.' },
        { voce: 'Roads', valore: 'Never in the evening or at night; main highways rather than secondary roads (Viaggiare Sicuri). The Foreign Office adds to avoid isolated roads and to use toll motorways (cuota) whenever possible. Topes at the entrance to every village, army checkpoints.', fonti: ['vs', 'fcdo'] },
        { voce: 'Tren Maya', valore: 'Stations along almost the whole loop: Cancún Aeropuerto, Valladolid, Chichén Itzá, Izamal, Teya-Mérida, Edzná, San Francisco Campeche, Escárcega, Palenque, Xpujil, Calakmul and Bacalar. Tickets through the official channels (sales website, app, ticket office); timetables and prices appear only once you choose route and date. Up to three pieces of luggage free, 50 kg in total, plus hand luggage. Some stations are outside the town centres.', fonti: ['trenmaya'] },
        { voce: 'ADO buses', valore: 'The first-class network between the peninsula\'s cities; Viaggiare Sicuri recommends first-class buses only. Routes and timetables on ado.com.mx.', fonti: ['vs', 'ado'] },
        { voce: 'From CUN', valore: 'ADO bus to downtown about 140 MXN, about half an hour; official taxi at the desk 550-700 MXN; Uber only by booking.', fonti: ['ado', 'poresto-bus'] },
      ],
    },
    {
      titolo: 'Money, phone, time',
      righe: [
        ...praticoMessico,
        { voce: 'Cash', valore: 'For small villages, cenotes, the boats at Celestún and Bacalar, community admissions and the Calakmul area, where ATMs are few. At Chichén Itzá you pay by card.' },
        { voce: 'SIM', valore: 'Telcel at OXXO or 7-Eleven, with your passport; or an eSIM. In the Calakmul reserve the signal is poor: offline maps.' },
        { voce: 'Time zone', valore: 'Quintana Roo (Cancún, Bacalar) UTC-5: 6 hours behind Italy in winter, 7 during Italian summer time (in 2027 from 28 March). Yucatán, Campeche and Chiapas UTC-6: one hour less, 7 and 8 hours behind. Mexico no longer uses daylight saving time. Allow for the time change for trains and last entries on Day 2 and Day 14.' },
      ],
    },
    {
      titolo: 'Archaeological sites',
      righe: [
        { voce: 'Hours', valore: 'Almost all 8-17 with last entry at 16 (some at 16:45); Uxmal and Chichén Itzá close at 16, with last entry at 15.', fonti: ['inah-uxmal', 'inah-chichen'] },
        { voce: 'Rules', valore: 'No food at the entrance, no animals; professional video cameras for a fee.' },
        { voce: 'Sundays', valore: 'Free only for Mexicans and residents: it is the most crowded day at the famous sites.' },
        { voce: 'Double fees', valore: 'Ek Balam and Uxmal have the CULTUR state fee on top of the INAH one; Palenque and Calakmul the CONANP fee for the park or reserve; Chichén Itzá has had a single ticket since 27 March 2026.', fonti: ['poresto-2026', 'inah-uxmal', 'dy-chichen'] },
      ],
    },
    {
      titolo: 'Climate',
      righe: [
        { voce: 'When', valore: 'From November to April, the dry season. From May the humid heat is intense, especially at sites without shade.' },
        { voce: 'Hurricanes', valore: 'Roughly from June to November in the Atlantic: check the weather and civil protection alerts.', fonti: ['vs'] },
        { voce: 'Hanal Pixán', valore: 'In late October and early November Mérida and the villages of the Yucatán celebrate the Maya version of the Day of the Dead (Día de los Muertos).' },
      ],
    },
    {
      titolo: 'Safety and health',
      righe: [
        { voce: 'Yucatán and Campeche', valore: 'They are not among the areas advised against.', fonti: ['vs'] },
        { voce: 'Chiapas', valore: 'The Foreign Office advises against all but essential travel on Federal Highway 199 between Rancho Nuevo (San Cristóbal) and the Chancalá junction, just outside Palenque, and within the 40 km strip along the border with Guatemala. Viaggiare Sicuri reports robberies of foreigners and tolls demanded by rural communities, and recommends not leaving the state highways.', fonti: ['fcdo', 'vs'] },
        { voce: 'Tabasco', valore: 'The Foreign Office reports frequent illegal roadblocks and urges extreme caution: that is why the loop does not go through Villahermosa.', fonti: ['fcdo'] },
        { voce: 'Riviera Maya', valore: 'In Cancún, Playa del Carmen and Tulum thefts of money and documents are frequent; the coast road has many accidents, especially at night.', fonti: ['vs'] },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Forest', valore: 'Strong repellent at Palenque and Calakmul. Viaggiare Sicuri also reports outbreaks of conjunctivitis in Yucatán and Chiapas.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Scams and nuisances',
      righe: [
        { voce: 'Unlicensed guides', valore: 'At the entrance to Chichén Itzá and Uxmal: choose your guide beforehand or at the ticket office, with the INAH badge.' },
        { voce: 'Improvised tolls', valore: 'On the rural roads of Chiapas; stay on the state highways.', fonti: ['vs'] },
        { voce: 'Exchange', valore: 'No street money changers: withdraw at a bank.' },
        { voce: 'Timeshares', valore: 'In the Cancún arrivals hall: keep walking to the exit.' },
      ],
    },
    {
      titolo: 'Food',
      righe: [
        { voce: 'Yucatán', valore: 'Cochinita pibil, poc chuc, sopa de lima, papadzules, panuchos and salbutes; in Valladolid the smoked longaniza; in Mérida marquesitas in the evening.' },
        { voce: 'Campeche', valore: 'Pan de cazón, coconut shrimp (camarones al coco), coctel campechano.' },
        { voce: 'Chiapas', valore: 'Coffee and chocolate from the region; in Palenque simple food in the town.' },
        { voce: 'Calakmul and Xpujil', valore: 'Few places, and simple ones: for the day in the reserve bring your own food.' },
      ],
    },
    {
      titolo: 'Variations',
      righe: [
        { voce: 'More sea', valore: 'Two or three extra nights in Bacalar and Mahahual, as on the Mexico Beach Life trip.' },
        { voce: 'One-way with a flight from Villahermosa', valore: 'Cancún-Mérida-Campeche-Palenque and a flight from Villahermosa: you save the return drive but miss Calakmul and Bacalar, and you go through Tabasco.', fonti: ['fcdo'] },
        { voce: 'Without a car', valore: 'Tren Maya or ADO between Cancún, Valladolid, Mérida, Campeche, Palenque and Bacalar; tours for Celestún, the Ruta Puuc, Calakmul and, if the advisories allow it, the waterfalls. You need extra days.' },
        { voce: 'Day of the Dead', valore: 'In late October, Hanal Pixán in Mérida; for the three nights of the dead in Oaxaca there is the Mexico, Day of the Dead trip.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Italian honorary consulate in Cancún', cosa: 'State of Yucatán and the municipalities of Benito Juárez (Cancún) and Isla Mujeres; for Campeche and Chiapas, the embassy', indirizzo: 'Av. Bonampak 45, Local 1, SM 3, 77500 Cancún', telefono: '+52 998 251 3522 · cancun.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospiten Cancún', cosa: 'Cancún, private hospital', indirizzo: 'Av. Bonampak 10, SM 10, Mza. 2 Lte. 7-A, Cancún', telefono: '+52 998 881 3700', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-cancun'] },
      { nome: 'Hospital Star Médica Mérida', cosa: 'Mérida, private hospital', indirizzo: 'Calle 26 n. 199, Col. Altabrisa, 97133 Mérida', telefono: '+52 999 930 2880 (option 1 for emergencies)', web: 'starmedica.com', stato: 'ufficiale', fonti: ['starmedica'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Transport',
      voci: [
        { nome: 'Tren Maya', cosa: 'Stations, luggage and buying tickets', web: 'trenmaya.gob.mx', stato: 'ufficiale', fonti: ['trenmaya'] },
        { nome: 'ADO', cosa: 'Buses from Cancún airport and between cities', web: 'ado.com.mx', stato: 'ufficiale', fonti: ['ado'] },
        { nome: 'Ángeles Verdes', cosa: 'Free roadside assistance on federal highways', telefono: '078', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Admissions and taxes',
      nota: 'For Chichén Itzá the trip recommends the guide Alejandro: his contact is on the Valladolid page of the website.',
      voci: [
        { nome: 'INAH, Lugares', cosa: 'Hours and fees of the archaeological zones', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
        { nome: 'Visitax', cosa: 'Online payment of the Quintana Roo tourist tax', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Official information',
      voci: [
        { nome: 'Viaggiare Sicuri and Dove Siamo nel Mondo', cosa: 'Farnesina advisories and trip registration for Italian citizens', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
        { nome: 'UK Foreign Office', cosa: 'Up-to-date advice on Chiapas, Federal Highway 199 and Tabasco', web: 'gov.uk/foreign-travel-advice/mexico', stato: 'ufficiale', fonti: ['fcdo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight Italy-Cancún' },
      { voce: 'Hire car, 15 days', nota: 'price only at the time of booking, with insurance and fuel' },
      { voce: 'Visitax', costo: 'a little under 300 MXN', nota: '2.5 UMA in 2026' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: '2026 single ticket' },
      { voce: 'Ek Balam', costo: '691 MXN', nota: 'plus 100 for parking' },
      { voce: 'Uxmal', costo: '566 MXN' },
      { voce: 'Kabah, Sayil, Labná', costo: '155 + 145 + 145 MXN' },
      { voce: 'Edzná and Fuerte de San Miguel', costo: '210 + 145 MXN' },
      { voce: 'Palenque', costo: '425 MXN', nota: '210 INAH plus 215 CONANP' },
      { voce: 'Calakmul', costo: '425 MXN', nota: '210 INAH plus 215 CONANP' },
      { voce: 'Balam Ku, Becán', costo: '145 + 155 MXN' },
      { voce: 'Boat at Celestún', nota: 'per boat, price not verified' },
      { voce: 'Boat and kayak at Bacalar', nota: 'to be agreed at the pier' },
      { voce: 'Becal sombrero', costo: 'about 800 MXN', nota: 'on my trip' },
      { voce: 'Hotels, 15 nights', nota: 'the interior costs much less than the Riviera Maya' },
      { voce: 'All site admissions', costo: 'about 3,900 MXN per person', nota: 'about 185 €, with Balam Ku and Becán; Kohunlich and parking excluded' },
    ],
    nota: 'Site fees are the official 2026 rates for foreigners; the Tren Maya, car hire and accommodation show their price only at the time of booking.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents', voci: ['Passport with six months\' validity', 'Printouts of accommodation and return flight', 'Italian and international driving licence', 'Driver\'s credit card for the deposit', 'Visitax receipt', 'Health insurance policy', 'This guide'] },
    { gruppo: 'Clothes', voci: ['Light long-sleeved clothes for sun and mosquitoes', 'Closed shoes for the sites and forest trails', 'Hat and sunglasses', 'Swimsuit and towel for cenotes and lagoon', 'Water shoes'] },
    { gruppo: 'Road and forest', voci: ['Strong repellent, tropical formula', 'Water bottle and a supply of water in the car', 'Cash in pesos for two days at Calakmul', 'Offline maps', 'Head torch', 'Snacks for the day in the reserve'] },
    { gruppo: 'Health', voci: ['Biodegradable sunscreen', 'Anti-diarrhoeal and stomach protector', 'Eye drops', 'Adapter for type A/B sockets'] },
  ],
  lingua: linguaMessico,
  frasario: [
    {
      gruppo: frasiBaseMessico[0].gruppo,
      frasi: [...frasiBaseMessico[0].frasi, { it: 'Thank you, in Maya', loc: 'dios bo\'otik', nota: 'you hear it in Yucatán villages' }],
    },
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'Fill it up, please', loc: 'lleno, por favor' },
        { it: 'Is the road clear?', loc: '¿está libre la carretera?', nota: 'before trips on Federal Highway 199' },
        { it: 'Where is the ticket office?', loc: '¿dónde está la taquilla?' },
        { it: 'What time is last entry?', loc: '¿a qué hora es el último acceso?' },
      ],
    },
    {
      gruppo: 'At the table',
      frasi: [
        { it: 'Bottled water', loc: 'agua embotellada' },
        { it: 'No ice', loc: 'sin hielo' },
        { it: 'Not too spicy', loc: 'que no pique mucho' },
        { it: 'The bill, please', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'The trip: Complete Yucatán', path: '/viaggi/messico-yucatan-completo' },
    { titolo: 'Valladolid', path: '/destinazioni/messico/valladolid' },
    { titolo: 'Mérida', path: '/destinazioni/messico/merida' },
    { titolo: 'Uxmal and the Ruta Puuc', path: '/destinazioni/messico/uxmal-ruta-puuc' },
    { titolo: 'Campeche', path: '/destinazioni/messico/campeche' },
    { titolo: 'Palenque', path: '/destinazioni/messico/palenque' },
    { titolo: 'Calakmul', path: '/destinazioni/messico/calakmul' },
    { titolo: 'Bacalar', path: '/destinazioni/messico/bacalar' },
  ],
  consultate: 'INAH fees consulted on 5 November 2026; Uxmal, advisories and consulates on 2 December 2026. Site prices and advisories on Chiapas change: check the official source before you go.',
  nonVerificato: [
    'Tren Maya timetables and prices for individual routes: the official website does not publish a general price list',
    'ADO bus routes and timetables between Mérida, Campeche, Palenque and Bacalar',
    'Boat price and reserve fee at Celestún (about 1,800 MXN per boat according to an undated guide)',
    'Community admissions at Misol-Ha and Agua Azul and the state of Federal Highway 199 on departure',
    '2026 price of Kohunlich, the Xcanché cenote and Fort San Felipe in Bacalar',
    'Private hospitals in Campeche, Palenque and Xpujil: no reliable data found (in an emergency, 911)',
    'Coordinates of Escárcega, Palenque town, Xpujil, Kohunlich and Misol-Ha: approximate',
    'Names of restaurants and accommodation in Palenque, Xpujil and Bacalar: not recorded on the trip',
  ],
  fonti: [
    ...fontiMessico,
    ...fontiDaBeachLife,
    { id: 'inah-uxmal', titolo: 'INAH, Lugares: Uxmal (consulted on 2 Dec 2026)', url: 'https://lugares.inah.gob.mx/en/node/5797' },
    { id: 'inah-kabah', titolo: 'INAH, Lugares: Kabah', url: 'https://lugares.inah.gob.mx/en/node/5504' },
    { id: 'inah-sayil', titolo: 'INAH, Lugares: Sayil', url: 'https://lugares.inah.gob.mx/en/node/4458' },
    { id: 'inah-labna', titolo: 'INAH, Lugares: Labná', url: 'https://lugares.inah.gob.mx/en/node/4427' },
    { id: 'inah-edzna', titolo: 'INAH, Lugares: Edzná', url: 'https://lugares.inah.gob.mx/en/node/5755' },
    { id: 'inah-fsm', titolo: 'INAH, Lugares: Fuerte de San Miguel', url: 'https://lugares.inah.gob.mx/en/node/4261' },
    { id: 'inah-palenque', titolo: 'INAH, Lugares: Palenque', url: 'https://lugares.inah.gob.mx/en/node/4853' },
    { id: 'inah-palenque-museo', titolo: 'INAH, Lugares: Alberto Ruz L\'Huillier site museum', url: 'https://lugares.inah.gob.mx/en/node/4293' },
    { id: 'inah-calakmul', titolo: 'INAH, Lugares: Calakmul', url: 'https://lugares.inah.gob.mx/en/node/5551' },
    { id: 'inah-balamku', titolo: 'INAH, Lugares: Balamkú', url: 'https://lugares.inah.gob.mx/en/node/5435' },
    { id: 'inah-becan', titolo: 'INAH, Lugares: Becán', url: 'https://lugares.inah.gob.mx/en/node/5441' },
    { id: 'inah-xpuhil', titolo: 'INAH, Lugares: Xpuhil', url: 'https://lugares.inah.gob.mx/en/node/5841' },
    { id: 'trenmaya', titolo: 'Tren Maya, official website', url: 'https://www.trenmaya.gob.mx/' },
    { id: 'fcdo', titolo: 'UK Foreign Office, Mexico travel advice', url: 'https://www.gov.uk/foreign-travel-advice/mexico' },
    { id: 'mxdesc-celestun', titolo: 'México Desconocido, Celestún: what to do and how to get there', url: 'https://www.mexicodesconocido.com.mx/celestun-un-paraiso-para-disfrutar-del-avistamiento-de-flamencos.html' },
  ],
}
