import type { Guida } from '@/content/guide/types'
import { guidaMarocco } from './marocco-itinerario'

/**
 * English translation of src/content/guide/marocco-citta-imperiali.ts.
 *
 * PDF guide «Northern Morocco: the imperial cities and the blue city». The story comes from
 * src/content/viaggi/90-marocco-citta-imperiali.md and viaggi-dati/marocco-citta-imperiali.ts.
 * The country sections (documents, health, safety, emergency numbers, embassy, Darija
 * phrasebook) come from the English «Morocco: from Marrakech to the Sahara» guide
 * (./marocco-itinerario.ts). Data rechecked on 2 Dec 2026.
 * Distances and times: OSRM on OpenStreetMap, free-flowing traffic, no stops.
 * Coordinates: OpenStreetMap (site destination pages, Photon geocoder).
 */

const ma = guidaMarocco

const sezione = (titolo: string) => {
  const s = ma.primaDiPartire.find((x) => x.titolo.startsWith(titolo))
  if (!s) throw new Error(`Missing section in the Morocco guide: ${titolo}`)
  return s
}

export const guidaMaroccoCittaImperiali: Guida = {
  slug: 'marocco-citta-imperiali',
  tripSlug: 'marocco-citta-imperiali',
  paese: 'Morocco',
  titolo: 'Northern Morocco',
  sottotitolo: 'The imperial cities and the blue city in 11 days: from Tangier to Chefchaouen, Fez, Volubilis, Meknes, Rabat and Casablanca, all by road.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'This is my loop through northern Morocco: the medinas, madrasas and palaces of the dynasties that ruled it. You arrive in Tangier, climb into the Rif to Chefchaouen, go down to Fez and then head west, through Volubilis and Meknes, to Rabat and Casablanca. All by road: I prefer it that way, because you stop wherever you like.',
    'The day-by-day story is on the site. Here you will find the kilometres and times of every leg, the addresses, opening hours and tickets of the places, the coordinates to save on your phone and all the practical side: documents, dirhams, emergencies, consulates, a Darija phrasebook.',
    'The data was rechecked in December 2026. For many Moroccan monuments there is no official price list online and the sources do not agree: in those cases you get the indicative price and a reminder to check at the ticket office.',
  ],
  cosaInPiu: [
    'A page for each day with kilometres and driving times, opening hours, tickets and GPS coordinates',
    'Tour times and official rates of the Hassan II Mosque, with the winter and summer schedules',
    'How to get into the medinas with your luggage, where to leave the car in Fez and Chefchaouen',
    'Documents, dirhams (which you cannot take out of the country), SIM cards, health and safety according to Viaggiare Sicuri',
    'Emergency numbers, the Italian Embassy in Rabat, the Consulate in Casablanca and the honorary Vice Consulate in Fez',
    'Budget sheet, packing list, Darija phrasebook with numbers',
    'Route map and a variant to combine it with the Sahara and Marrakech',
  ],
  tappe: [
    { nome: 'Tangier', gps: [35.76949, -5.80447], giorno: 'Day 1', etichetta: 'sopra' },
    { nome: 'Chefchaouen', gps: [35.16843, -5.26233], giorno: 'Day 2 · Day 3', etichetta: 'destra' },
    { nome: 'Fez', gps: [34.06167, -4.98389], giorno: 'Day 4 · Day 5 · Day 6', etichetta: 'destra' },
    { nome: 'Volubilis', gps: [34.03996, -5.56269], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Moulay Idriss', gps: [34.05594, -5.51832], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Meknes', gps: [33.89261, -5.56464], giorno: 'Day 7 · Day 8', etichetta: 'sotto' },
    { nome: 'Rabat', gps: [34.03056, -6.83556], giorno: 'Day 8 · Day 9', etichetta: 'sinistra' },
    { nome: 'Casablanca', gps: [33.59451, -7.62003], giorno: 'Day 10 · Day 11', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival in Tangier',
      racconto:
        'You land in Tangier, on the Strait of Gibraltar, with Spain on the other side of the sea. The first day is for arriving and sleeping near the Grand Socco, the tree-lined square from which you enter the medina and which a car can reach without getting lost in the alleys. If the afternoon is free, walk up to the kasbah by way of the Petit Socco, and finish with a mint tea at Café Hafa, on the terraces above the sea. The medina of Tangier is small: you do not need the people who offer themselves as guides in the street.',
      tratte: [
        { da: 'Tangier Ibn Battuta Airport (TNG)', a: 'Tangier, Grand Socco', km: 16, minuti: 29, nelMioViaggio: 'about 20 minutes by taxi' },
      ],
      luoghi: [
        {
          nome: 'Tangier Ibn Battuta Airport (TNG)',
          nota: 'Grands taxis from the rank in front of arrivals, about 100-150 MAD by day, price agreed before getting in. Bus to the centre and Tanger Ville station about 40 MAD, in cash, roughly one an hour. On arrival you may be asked for your return ticket and proof of sufficient funds.',
          fonti: ['vs'],
        },
        {
          nome: 'Petit Socco',
          indirizzo: 'Place Souk Dakhel, medina of Tangier',
          biglietto: 'Free access',
          gps: [35.78556, -5.81037],
          nota: 'The little square of cafés in the heart of the medina, between the Grand Socco and the kasbah.',
          fonti: ['photon'],
        },
        {
          nome: 'Kasbah and Musée des cultures méditerranéennes',
          indirizzo: 'Place de la Kasbah, Tangier',
          gps: [35.78833, -5.81254],
          nota: 'The upper quarter above the port, with the view over the Strait. Museum hours and ticket to be checked on the spot.',
          fonti: ['photon'],
        },
      ],
      mangiare: [
        {
          nome: 'Café Hafa',
          cosa: 'Mint tea on terraces dropping straight to the sea, opened in the 1920s',
          indirizzo: 'Rue Hafa, Marshan quarter, Tangier',
          stato: 'non-provato',
          avviso: 'Mentioned on the trip as a recommended stop; opening hours and contacts not verified.',
          fonti: [],
        },
      ],
      dormire: 'A riad in the kasbah or a hotel near the Grand Socco, which a car with driver can reach without difficulty.',
      nota: 'Dirhams from the ATMs at the airport and in the centre. Keep your exchange receipts: you need them to change back leftover dirhams before you leave.',
    },
    {
      numero: 2,
      fino: 3,
      titolo: 'Chefchaouen, the blue city',
      paginaSito: '/destinazioni/marocco/chefchaouen',
      racconto:
        'About 110 km south-east, in the Rif mountains, by way of Tétouan. Chefchaouen was founded in 1471 as a fortress against the Portuguese and grew with the Andalusians, Moriscos and Jews who came from the Iberian Peninsula. Cars cannot enter the medina: you leave the car in a guarded car park outside the walls and walk to the riad, often with a porter. The first afternoon is for the alleys, the evening for Outa el-Hammam square. On the second day start early, when the medina is empty: the kasbah with its Andalusian garden, the Ras el-Ma spring and the path up to the Spanish Mosque for sunset. Alternatively, a day at Akchour among waterfalls and the Pont de Dieu.',
      tratte: [
        { da: 'Tangier', a: 'Chefchaouen', km: 112, minuti: 126, nelMioViaggio: 'about 2 and a half hours with stops' },
        { da: 'Chefchaouen', a: 'Akchour (optional)', km: 29, minuti: 38, nelMioViaggio: 'about 40 minutes' },
      ],
      luoghi: [
        {
          nome: 'Bab el-Ain',
          indirizzo: 'West entrance to the medina, Chefchaouen',
          orari: 'Always open',
          gps: [35.1682, -5.26499],
          nota: 'The most convenient gate for arriving with luggage from the car parks and the new town.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Outa el-Hammam square and Great Mosque',
          orari: 'Square always open; mosque closed to non-Muslims',
          biglietto: 'Free access',
          gps: [35.16843, -5.26233],
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Kasbah of Chefchaouen',
          indirizzo: 'Outa el-Hammam square',
          biglietto: 'Cheap ticket, in cash (price not published)',
          gps: [35.16867, -5.26151],
          nota: 'Inside there is an Andalusian garden; from the tower you see the rooftops and the square. Best in the morning.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Ras el-Ma',
          biglietto: 'Free access',
          gps: [35.17149, -5.25609],
          nota: 'The spring just outside the medina, on the east side, with wash-houses still in use.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Spanish Mosque',
          biglietto: 'Free access',
          gps: [35.16553, -5.25563],
          nota: 'About half an hour uphill from Ras el-Ma, with little shade. Coming back after sunset you need a torch.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Akchour waterfalls and Pont de Dieu',
          gps: [35.24264, -5.18186],
          nota: 'Two paths along the river from the same car park, each a few hours there and back. Fords and wet rock: shoes with a good grip. Car with driver, price agreed the evening before.',
          fonti: ['sito-chef', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Riads in the medina, small and in demand: book ahead, especially in spring. Ask the riad where to leave the car and whether they send a porter.',
      nota: 'In the Rif people sometimes offer hashish in the street: a firm no and keep walking. Morocco has zero tolerance on drugs, cannabis included.',
      costiNoti: ['Guarded car park outside the medina: a few dirhams a night', 'Porter for luggage: tip to agree first'],
    },
    {
      numero: 4,
      titolo: 'From Chefchaouen to Fez',
      paginaSito: '/destinazioni/marocco/fes',
      racconto:
        'A transfer day: about 190 km south, almost 4 hours of driving without stops, from the Rif mountains to the farmed hills around Fez. Halfway there is Ouezzane, a holy town, good for a coffee break. Leave after breakfast so as not to drive the last stretch in the dark. In Fez cars stop at the gates of the medina: the riad usually sends someone to collect its guests. Fake guides often approach you at the gates offering to take you to your hotel: better to let the riad find you.',
      tratte: [
        { da: 'Chefchaouen', a: 'Fez, Bab Bou Jeloud', km: 193, minuti: 231, nelMioViaggio: 'about 4 and a half hours with one stop' },
      ],
      luoghi: [
        {
          nome: 'Bab Bou Jeloud',
          indirizzo: 'West entrance to Fez el-Bali',
          orari: 'Always open',
          biglietto: 'Free access',
          gps: [34.06167, -4.98389],
          nota: 'The blue gate. With Bab Guissa it is the most convenient for arriving by car or taxi.',
          fonti: ['sito-fes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'A riad inside the medina or just outside, near a gate reachable by taxi (Bab Bou Jeloud, Bab Guissa).',
      nota: 'Book the official guide for the next day through the riad: a clear price and no compulsory stops in shops.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Fez el-Bali and Fez Jdid',
      paginaSito: '/destinazioni/marocco/fes',
      racconto:
        'Fez was founded in 789 by Idris I and remained the capital until 1912; the old city has been a UNESCO World Heritage Site since 1981. The first day with an official guide: from Bab Bou Jeloud you go down the Talaa Kebira to the Medersa Bou Inania (1350-1355), the Medersa al-Attarine (1323-1325) and the Qarawiyyin, which you look at from its doors. In the afternoon the Chouara tanneries, from the terraces of the leather shops. On the second day you leave the medina: the golden doors of the Royal Palace, the Mellah with the Ibn Danan synagogue and the Jewish cemetery, the Jnan Sbil gardens and, before sunset, the Merinid Tombs, by taxi, to see the whole of Fez el-Bali from above.',
      tratte: [
        { da: 'Bab Bou Jeloud', a: 'Fez Jdid, Royal Palace', km: 3, minuti: 6, mezzo: 'petit taxi' },
        { da: 'Bab Bou Jeloud', a: 'Merinid Tombs', km: 2, minuti: 4, mezzo: 'petit taxi' },
      ],
      luoghi: [
        {
          nome: 'Medersa Bou Inania',
          indirizzo: 'Talaa Kebira, Fez el-Bali',
          orari: 'Outside prayer times; best in the morning',
          biglietto: 'About 20 MAD, cash only',
          gps: [34.06194, -4.98278],
          nota: 'The only madrasa in Morocco that also served as a Friday mosque. You can see the prayer hall from the courtyard.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Medersa al-Attarine',
          indirizzo: 'Next to the Qarawiyyin, Fez el-Bali',
          biglietto: 'About 20 MAD',
          gps: [34.06508, -4.97369],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Qarawiyyin',
          orari: 'Closed to non-Muslims',
          biglietto: 'From outside only',
          gps: [34.06444, -4.97333],
          nota: 'Founded as a mosque in 857-859 by Fatima al-Fihri. Through the open doors you can see part of the courtyard.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Chouara tanneries',
          biglietto: 'No ticket: you go up through the leather shops, with a tip or by looking at the goods',
          gps: [34.06609, -4.97098],
          nota: 'A strong smell: many shops hand you a sprig of mint.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Fez Jdid and Royal Palace (Dar al-Makhzen)',
          orari: 'Palace closed to the public; the doors can always be seen',
          biglietto: 'Free, from outside only',
          gps: [34.0553, -4.99393],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Ibn Danan synagogue and Jewish cemetery',
          indirizzo: 'Mellah, Fez Jdid',
          biglietto: 'Donation or a modest ticket',
          gps: [34.0523, -4.9922],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Jnan Sbil',
          biglietto: 'Free access',
          gps: [34.05828, -4.98681],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Merinid Tombs',
          biglietto: 'Free access',
          gps: [34.06977, -4.97924],
          nota: 'Go up by taxi, agreeing on the return too; come down before dark, without walking back along the paths.',
          fonti: ['sito-fes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'The same riad as the night before.',
      nota: 'The petits taxis in Fez are red and have a meter: ask for it to be switched on. For the hammam ask the riad: neighbourhood ones cost little but are basic, those in riads and spas are easier for first-timers.',
      costiNoti: ['Medersa Bou Inania: about 20 MAD', 'Medersa al-Attarine: about 20 MAD', 'Official guide for half a day: price to agree through the riad'],
    },
    {
      numero: 7,
      titolo: 'Volubilis and Moulay Idriss, night in Meknes',
      paginaSito: '/destinazioni/marocco/meknes-volubilis',
      racconto:
        'You leave Fez with your luggage in the car and go straight to Volubilis. It was already a town in the 3rd century BC, Rome annexed it in AD 44 and by the end of the 2nd century it had about 20,000 inhabitants; it has been a UNESCO World Heritage Site since 1997. You walk along the Decumanus Maximus to the Arch of Caracalla (217), pass the basilica and the Capitol and look at the mosaics still in the houses, such as the Labours of Hercules and Orpheus. The site has almost no shade. A few kilometres away is Moulay Idriss Zerhoun, the holy town around the mausoleum of Idris I, which non-Muslims see from outside: climb to a viewpoint and have lunch. Then go down to Meknes for the night.',
      tratte: [
        { da: 'Fez', a: 'Volubilis', km: 92, minuti: 81, nelMioViaggio: 'about an hour and a half' },
        { da: 'Volubilis', a: 'Moulay Idriss Zerhoun', km: 7, minuti: 12 },
        { da: 'Moulay Idriss Zerhoun', a: 'Meknes, Bab Mansour', km: 28, minuti: 36, nelMioViaggio: 'about half an hour' },
      ],
      luoghi: [
        {
          nome: 'Archaeological site of Volubilis (UNESCO)',
          indirizzo: 'Oualili, north of Meknes, Meknes province',
          orari: 'From morning to late afternoon, varying with the season (roughly from 08:30; in winter closing around 17:30)',
          biglietto: 'About 70 MAD for foreign adults; official guides at the entrance, for a fee',
          gps: [34.03996, -5.56269],
          nota: 'Go in at opening time: hat and water. Agree price and length with the guide and ask to see their badge.',
          fonti: ['sito-meknes', 'unesco-volubilis', 'osm'],
        },
        {
          nome: 'Moulay Idriss Zerhoun',
          gps: [34.05594, -5.51832],
          nota: 'The mausoleum is a place of pilgrimage and is not open to non-Muslims.',
          fonti: ['sito-meknes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Meknes, a riad in the medina or a hotel near el-Hedim square.',
      costiNoti: ['Volubilis: about 70 MAD (some sources say 100 MAD from 2026)'],
    },
    {
      numero: 8,
      titolo: 'Meknes, then by car to Rabat',
      paginaSito: '/destinazioni/marocco/meknes-volubilis',
      racconto:
        'Meknes is the city of Moulay Ismail, who made it his capital and reigned from 1672 to 1727; it has been a UNESCO World Heritage Site since 1996. Start from Bab Mansour, the gate completed in 1732, and el-Hedim square. Then the mausoleum of Moulay Ismail, if it is open, the Heri es-Souani, the granary with its rows of arches next to the Agdal basin, and the Medersa Bou Inania in the medina, small and quiet. Meknes is easy to explore on your own. Lunch around el-Hedim, then about 140 km of motorway to Rabat, in time for a stroll in the medina or along the Bou Regreg riverfront.',
      tratte: [
        { da: 'Bab Mansour', a: 'Heri es-Souani', km: 2, minuti: 5, mezzo: 'petit taxi' },
        { da: 'Meknes', a: 'Rabat, Kasbah of the Oudayas', km: 142, minuti: 105, nelMioViaggio: 'almost 2 hours, toll motorway' },
      ],
      luoghi: [
        {
          nome: 'Bab Mansour and el-Hedim square',
          biglietto: 'Free access',
          gps: [33.89261, -5.56464],
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Mausoleum of Moulay Ismail',
          gps: [33.89082, -5.56332],
          nota: 'A religious site also open to visitors, but closed for a long time for restoration: ask at your hotel whether it can be visited. Covering clothes.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Heri es-Souani and Agdal basin',
          biglietto: 'Cheap ticket (price not published)',
          gps: [33.88054, -5.55749],
          nota: 'It was a granary, not a stable as you often read.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Medersa Bou Inania of Meknes',
          biglietto: 'Cheap ticket (price not published)',
          gps: [33.89519, -5.56528],
          nota: 'From the roof you see the minarets of the medina.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Dar Jamai Museum',
          indirizzo: 'El-Hedim square',
          orari: '10:00-18:00, closed on Tuesdays',
          biglietto: '30 MAD adults, 20 MAD children over 10',
          gps: [33.89366, -5.56658],
          fonti: ['sito-meknes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Rabat, in the medina or between the medina and the Hassan Tower.',
    },
    {
      numero: 9,
      titolo: 'Rabat: the Oudayas, the Hassan Tower and Chellah',
      paginaSito: '/destinazioni/marocco/rabat',
      racconto:
        'Rabat has been the capital since 1912 and a UNESCO World Heritage Site since 2012, for both its old and modern city. Compared with Fez it is orderly and you get around without pressure. In the morning the Kasbah of the Oudayas: you enter through the Almohad gate, walk between the white and blue houses to the viewpoint over the Atlantic and Salé, and go down to the Andalusian Gardens. In the afternoon the Hassan Tower, the never-finished minaret commissioned by Yaqub al-Mansur in the 12th century, with the Mausoleum of Mohammed V; then Chellah, with the Roman ruins of Sala and the Merinid necropolis. The tram links the medina, the Hassan Tower and Salé.',
      tratte: [
        { da: 'Kasbah of the Oudayas', a: 'Hassan Tower', km: 4, minuti: 5, mezzo: 'tram or taxi' },
        { da: 'Hassan Tower', a: 'Chellah', km: 4, minuti: 8, mezzo: 'petit taxi' },
      ],
      luoghi: [
        {
          nome: 'Kasbah of the Oudayas and Andalusian Gardens',
          biglietto: 'Free entry',
          gps: [34.03056, -6.83556],
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'National Museum of Adornment',
          indirizzo: 'Kasbah of the Oudayas, west side',
          orari: '10:00-18:00, closed on Tuesdays',
          biglietto: '60 MAD for foreigners',
          gps: [34.03049, -6.8357],
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'Hassan Tower and Mausoleum of Mohammed V',
          biglietto: 'Free',
          gps: [34.0241, -6.82272],
          nota: 'Modest clothing. The mausoleum was completed in 1971.',
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'Chellah',
          biglietto: 'Paid entry (price not officially published)',
          orari: 'Until late afternoon',
          gps: [34.00667, -6.82028],
          nota: 'Storks nest on the old minaret.',
          fonti: ['sito-rabat', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Rabat, the same place as the night before.',
    },
    {
      numero: 10,
      titolo: 'Casablanca and the Hassan II Mosque',
      racconto:
        'About 95 km along the coast. In Casablanca the visit to make is the Hassan II Mosque, by the sea: non-Muslims can only go in on the guided tour, which takes in the prayer hall and the ablution halls. Shoulders, torso and legs covered to below the knee; shoes come off at the entrance. Afterwards, the Habous quarter, the «new medina» built by the French in the 1930s, and the Art Deco buildings along Boulevard Mohammed V. Casablanca is best explored by taxi. In the evening the Corniche seafront, towards Ain Diab.',
      tratte: [
        { da: 'Rabat', a: 'Casablanca, Hassan II Mosque', km: 95, minuti: 73, nelMioViaggio: 'just over an hour on the motorway' },
      ],
      luoghi: [
        {
          nome: 'Hassan II Mosque',
          indirizzo: 'Boulevard Sidi Mohammed Ben Abdallah, Casablanca',
          orari: 'Guided tours. From 16 September to 14 March: Saturday-Thursday at 9, 10, 11 and 14; Friday at 9, 10 and 14. From 15 March to 15 September a 15:00 tour is added. Reduced hours during Ramadan. The website gives them in Moroccan time: check first',
          biglietto: '140 MAD foreign adults; 70 MAD foreign students and residents; 30 MAD children aged 4-12; free under 4',
          web: 'fmh2.ma',
          gps: [33.60734, -7.63256],
          nota: 'The tour takes about an hour. Guarded car park nearby.',
          fonti: ['fmh2', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'For the last night it is worth choosing somewhere not far from the road to the airport.',
      costiNoti: ['Hassan II Mosque: 140 MAD per person'],
    },
    {
      numero: 11,
      titolo: 'Heading home from Casablanca',
      racconto:
        'Transfer to Mohammed V Airport, about 30 km from the centre. With Casablanca traffic, half an hour can become an hour. If your flight is in the afternoon you can take a last walk around the Marché Central, the covered market with fish, olives and flowers. At the airport the checks begin at the terminal entrance.',
      tratte: [
        { da: 'Casablanca centre', a: 'Mohammed V Airport (CMN)', km: 32, minuti: 34, nelMioViaggio: 'from 40 minutes to an hour with traffic' },
      ],
      luoghi: [
        {
          nome: 'ONCF train Casa-Voyageurs - Mohammed V Airport',
          orari: 'About one train an hour, roughly from 6:00 to 22:00',
          biglietto: 'About 50 MAD in second class, at the station or on oncf-voyages.ma',
          web: 'oncf-voyages.ma',
          nota: 'About 40 minutes. Alternatively a grand taxi, about 250-350 MAD, more at night, price agreed first.',
          fonti: ['oncf'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Be at the airport at least 3 hours before your flight. Change your dirhams back as soon as you arrive, before security, with your exchange receipts: they cannot be taken out of Morocco.',
    },
  ],
  mappa: {
    percorso: ['Tangier', 'Chefchaouen', 'Fez', 'Volubilis', 'Moulay Idriss', 'Meknes', 'Rabat', 'Casablanca'],
    legenda: 'Solid line: the road loop from Tangier to Casablanca, with Volubilis and Moulay Idriss along the road between Fez and Meknes.',
    notaTempi: 'Times estimated without traffic or stops (OSRM on OpenStreetMap). On the bends of the Rif and with real stops, add 20-30%. Outside towns, drive only by day.',
    notaTempiFonti: ['osrm', 'vs'],
    scalaKm: 50,
  },
  primaDiPartire: [
    sezione('Documents and entry'),
    {
      titolo: 'Money',
      righe: [
        { voce: 'Currency', valore: 'Moroccan dirham (MAD). On 2 December 2026 €1 was worth about 10.97 MAD: 100 MAD is about €9.10.', fonti: ['cambio-mad'] },
        { voce: 'Key rule', valore: 'It is forbidden to leave Morocco with dirhams. At the end of the trip you can only change back those you exchanged earlier, by showing the receipts: keep them.', fonti: ['vs'] },
        { voce: 'Cards and cash', valore: 'Cards in hotels and many restaurants in the cities. Cash for the medinas, food stalls, taxis, madrasa ticket offices and tips.' },
        { voce: 'Motorways', valore: 'Tolls paid in cash, by card or with the prepaid Jawaz device.', fonti: ['vs'] },
      ],
    },
    sezione('Phone, power, time'),
    {
      ...sezione('Health'),
      righe: sezione('Health').righe.filter((r) => r.voce !== 'Desert'),
    },
    sezione('Safety'),
    {
      titolo: 'Getting around by road',
      righe: [
        { voce: 'Car', valore: 'Car with driver or rental car. An Italian driving licence is valid for up to 12 months, zero alcohol, seat belts in the back too, children under 10 not in the front.', fonti: ['vs'] },
        { voce: 'At night', valore: 'Outside towns, drive only by day: start the long legs (Chefchaouen-Fez, Meknes-Rabat) in the morning.', fonti: ['vs'] },
        { voce: 'CTM buses', valore: 'Useful between Tangier, Chefchaouen and Fez. Timetables and tickets on ctm.ma.', fonti: ['ctm'] },
        { voce: 'ONCF trains', valore: 'Fez, Meknes, Rabat and Casablanca are on the ONCF network; Chefchaouen has no railway. Timetables on oncf-voyages.ma.', fonti: ['oncf'] },
        { voce: 'Medinas', valore: 'In Fez and Chefchaouen cars stop at the gates: ask the riad where to leave the car and whether they send someone for the luggage.' },
      ],
    },
    {
      titolo: 'Customs, climate and calendar',
      righe: [
        { voce: 'Mosques', valore: 'Non-Muslims do not enter mosques in use, nor the Qarawiyyin or the mausoleums of Idris I and Idris II. The Hassan II Mosque is visited on the guided tour.', fonti: ['fmh2'] },
        { voce: 'Guides', valore: 'Official guides have a badge: ask to see it before setting off. Do not believe anyone who says a street is closed: it is the most common way to steer you into a shop.' },
        { voce: 'Photos', valore: 'Ask before photographing people.' },
        { voce: 'When to go', valore: 'Spring and autumn. In summer Fez and Meknes are very hot and Volubilis is almost all in the sun. In winter the Rif is cold in the evening and it rains often.' },
        ...sezione('Customs').righe.filter((r) => r.voce.startsWith('Ramadan')),
        { voce: 'Time during Ramadan', valore: 'Morocco switches to GMT for the whole month: in winter one hour behind Italian time. The tour times at the Hassan II Mosque change.', fonti: ['ora', 'fmh2'] },
      ],
    },
  ],
  emergenze: {
    numeri: ma.emergenze.numeri,
    ambasciata: [
      ...ma.emergenze.ambasciata.filter((a) => a.nome.startsWith('Embassy') || a.nome.startsWith('Consulate General')),
      {
        nome: 'Honorary Vice Consulate in Fez',
        cosa: 'First-level assistance, also covering Meknes',
        indirizzo: '70, Avenue Hassan II, 2nd floor, Fez',
        telefono: '+212 535 652 557 · mobile +212 610 162 288 · v.consolatofez@gmail.com',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Consular correspondent in Tangier',
        cosa: 'Local contact for emergencies',
        stato: 'ufficiale',
        avviso: 'Contact details on the Viaggiare Sicuri page (Embassy and Consulates section).',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'CHU Hassan II', cosa: 'Fez, public university hospital', indirizzo: 'Route de Sidi Harazem, Fez', stato: 'ufficiale', avviso: 'Phone not verified: ask the riad. For simple emergencies the private clinics in the cities are quicker.', fonti: [] },
      { nome: 'Hôpital Cheikh Zaïd', cosa: 'Rabat, private non-profit hospital', indirizzo: 'Avenue Allal El Fassi, Rabat', stato: 'non-provato', avviso: 'Phone not verified.', fonti: [] },
      { nome: 'Hôpital Cheikh Khalifa', cosa: 'Casablanca, private hospital', indirizzo: 'Boulevard Mohammed Taïeb Naciri, Hay Hassani, Casablanca', stato: 'non-provato', avviso: 'Phone not verified.', fonti: [] },
      { nome: 'Chefchaouen, Meknes, Tangier', cosa: 'No clinic with a verified number', stato: 'ufficiale', avviso: 'Ask at your hotel. For an ambulance 15 or 112; according to Viaggiare Sicuri the ambulance service is often inadequate.', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Official bodies and transport',
      voci: [
        ...ma.contatti[1].voci.filter((v) => v.nome.startsWith('Moroccan National Tourist Office') || v.nome.startsWith('Embassy of Morocco')),
        { nome: 'ONCF', cosa: 'Trains: Fez, Meknes, Rabat, Casablanca, shuttle to Mohammed V Airport', web: 'oncf-voyages.ma', stato: 'ufficiale', fonti: ['oncf'] },
        { nome: 'CTM', cosa: 'Scheduled buses Tangier-Chefchaouen-Fez', web: 'ctm.ma', stato: 'ufficiale', avviso: 'Call centre numbers not verified.', fonti: ['ctm'] },
        { nome: 'Fondation de la Mosquée Hassan II', cosa: 'Times and rates of the guided tours', web: 'fmh2.ma', stato: 'ufficiale', fonti: ['fmh2'] },
        { nome: 'Autoroutes du Maroc', cosa: 'Motorway roadside assistance', telefono: '5050', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flights from Italy to Tangier, return from Casablanca' },
      { voce: 'Car with driver or rental, 11 days' },
      { voce: 'Fuel and motorway tolls' },
      { voce: 'Taxi from Tangier airport', costo: '100-150 MAD', nota: 'by day; bus about 40 MAD' },
      { voce: 'Riads and hotels, 10 nights' },
      { voce: 'Official guide in Fez, half a day', nota: 'price to agree through the riad' },
      { voce: 'Madrasas of Fez', costo: 'about 20 MAD each' },
      { voce: 'Volubilis', costo: 'about 70 MAD' },
      { voce: 'Dar Jamai Museum, Meknes', costo: '30 MAD' },
      { voce: 'Museum of Adornment, Rabat', costo: '60 MAD' },
      { voce: 'Chellah, Heri es-Souani, kasbah of Chefchaouen', nota: 'cheap tickets, prices not published' },
      { voce: 'Hassan II Mosque', costo: '140 MAD' },
      { voce: 'Driver for Akchour (optional)', nota: 'price agreed the evening before' },
      { voce: 'Hammam in Fez' },
      { voce: 'Casa-Voyageurs - airport train', costo: 'about 50 MAD', nota: 'grand taxi 250-350 MAD' },
      { voce: 'Tips, porters, guarded car parks' },
      { voce: 'SIM' },
      { voce: 'Meals and souvenirs' },
    ],
    nota: 'The trip does not record the cost of the car, accommodation and meals: you fill in those rows. Ticket prices come from the site\'s pages and the sources given; where there is no official price list they are indicative.',
    cambio: 'Reference exchange rate: €1 ≈ 10.97 MAD (2 Dec 2026; the ECB does not publish the dirham). For 100 MAD, count on about €9.10.',
    cambioFonti: ['cambio-mad'],
  },
  valigia: [
    {
      gruppo: 'Documents and money',
      voci: ['Passport valid for the whole trip', 'Return ticket, printed or on your phone', 'A copy of your passport kept separately', 'Policy with medical expenses and repatriation', 'Driving licence, if you drive', 'Credit card and a spare one', 'Euros in cash to exchange', 'Exchange receipts', 'This guide, printed'],
    },
    {
      gruppo: 'Clothes',
      voci: ['Long trousers and long-sleeved tops (Hassan II Mosque, mausoleums)', 'Headscarf or light scarf', 'Fleece for the evenings in the Rif', 'Light waterproof jacket in winter and spring', 'Comfortable shoes for the uphill medinas', 'Shoes with a good grip for Akchour', 'Hat for Volubilis'],
    },
    {
      gruppo: 'Day pack',
      voci: ['Water', 'Sunscreen', 'Sunglasses', 'Small-denomination cash for tickets and tips', 'Power bank', 'Offline maps downloaded (the medinas confuse GPS)', 'Torch for the walk back from the Spanish Mosque', 'Tissues and hand gel'],
    },
    {
      gruppo: 'Tech and health',
      voci: ['Adapter for Italian three-pin plugs', 'Chargers', 'Personal medicines', 'Anti-diarrhoea tablets and rehydration salts', 'Blister plasters'],
    },
  ],
  lingua: ma.lingua,
  frasario: ma.frasario,
  numeri: ma.numeri,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/marocco-citta-imperiali' },
    { titolo: 'Morocco, the country guide', path: '/destinazioni/marocco' },
    { titolo: 'Chefchaouen', path: '/destinazioni/marocco/chefchaouen' },
    { titolo: 'Fez', path: '/destinazioni/marocco/fes' },
    { titolo: 'Meknes and Volubilis', path: '/destinazioni/marocco/meknes-volubilis' },
    { titolo: 'Rabat and the Hassan II Mosque', path: '/destinazioni/marocco/rabat' },
    { titolo: 'The other itinerary: from Marrakech to the Sahara', path: '/viaggi/marocco-itinerario' },
  ],
  consultate: 'Consulted on 2 December 2026. Prices and opening hours change: before paying, always check the official source or ask on the spot.',
  nonVerificato: [
    'Official rate for Volubilis: sources say 70 MAD, one review mentions 100 MAD from 2026; conflicting opening hours',
    'Prices of the kasbah of Chefchaouen, the Heri es-Souani, the Medersa Bou Inania of Meknes and Chellah: not published',
    'Reopening of the mausoleum of Moulay Ismail after restoration',
    'Prices of the taxis and bus from Tangier airport and of the train to Casablanca airport (from the trip, not from price lists)',
    'Phone numbers of the hospitals in Fez, Rabat and Casablanca; clinics in Chefchaouen, Meknes and Tangier',
    'Opening hours and contacts of Café Hafa',
    'EUR/MAD exchange rate: the ECB does not publish the dirham, the figure comes from an exchange service',
    'SIM card prices and the CTM and ONCF call centres',
  ],
  fonti: [
    ...ma.fonti.filter((f) => ['vs', 'ora', 'ramadan', 'osm', 'osrm'].includes(f.id)),
    { id: 'fmh2', titolo: 'Fondation de la Mosquée Hassan II, paid guided tours (times and rates)', url: 'https://www.fmh2.ma/fr/mosqu%C3%A9e/visites/visites-guid%C3%A9es-payantes' },
    { id: 'oncf', titolo: 'ONCF, train timetables and tickets', url: 'https://www.oncf-voyages.ma' },
    { id: 'ctm', titolo: 'CTM, scheduled buses', url: 'https://www.ctm.ma' },
    { id: 'unesco-volubilis', titolo: 'UNESCO, Archaeological Site of Volubilis', url: 'https://whc.unesco.org/en/list/836' },
    { id: 'sito-chef', titolo: 'Make It Yours World, Chefchaouen page (OpenStreetMap coordinates)', url: 'https://makeityoursworld.com/destinazioni/marocco/chefchaouen' },
    { id: 'sito-fes', titolo: 'Make It Yours World, Fez page (OpenStreetMap coordinates)', url: 'https://makeityoursworld.com/destinazioni/marocco/fes' },
    { id: 'sito-meknes', titolo: 'Make It Yours World, Meknes and Volubilis page', url: 'https://makeityoursworld.com/destinazioni/marocco/meknes-volubilis' },
    { id: 'sito-rabat', titolo: 'Make It Yours World, Rabat page', url: 'https://makeityoursworld.com/destinazioni/marocco/rabat' },
    { id: 'cambio-mad', titolo: 'ExchangeRate-API, EUR/MAD on 2 Dec 2026', url: 'https://open.er-api.com/v6/latest/EUR' },
    { id: 'photon', titolo: 'Photon (geocoder on OpenStreetMap)', url: 'https://photon.komoot.io' },
  ],
}
