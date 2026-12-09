import type { Guida } from '@/content/guide/types'
import {
  ambasciataParigi, consolati, fontiFrancia, frasarioFrancese, linguaFrancese, numeriFrancese,
  numeriFrancia, primaDiPartireFrancia, valigiaDocumentiFrancia,
} from './francia-comune'

/**
 * PDF guide «Normandy and Brittany», English translation of src/content/guide/normandia-bretagna.ts.
 * Story from src/content/viaggi/41-normandia-bretagna.md and src/content/viaggi-dati/normandia-bretagna.ts.
 * Opening hours, prices and notices checked on 2 Nov 2026 on the official websites (listed in
 * `fonti`). Coordinates: Base Adresse Nationale (town centres where there is no address) and
 * src/content/mappe/coordinate.ts. Times: OSRM, free-flowing traffic.
 */

export const guidaNormandiaBretagna: Guida = {
  slug: 'normandia-bretagna',
  tripSlug: 'normandia-bretagna',
  paese: 'France',
  titolo: 'Normandy and Brittany',
  sottotitolo: 'Twelve days by car from Rouen to Vannes: the D-Day beaches, Mont-Saint-Michel with a night in the bay, the Breton coast on foot.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Twelve days and eleven nights with friends and a hire car, from Rouen to the Gulf of Morbihan. Normandy is the dense part, full of history; in Brittany the trip slows down.',
    'The story is on the website. Here you will find the distances between stops, addresses, opening hours and tickets, notices about restoration works, useful numbers and a minimal phrasebook.',
    'Two things to know before you leave, checked in November 2026: the Bayeux Tapestry museum is closed for works until autumn 2027, and the Pointe du Hoc monument is under restoration until mid-2027.',
  ],
  cosaInPiu: [
    'Kilometres and driving times for every stage',
    'Up-to-date opening hours and prices for the Mémorial de Caen, the Mont-Saint-Michel abbey and the Carnac alignments',
    'Notices about restoration works: Bayeux Tapestry and Pointe du Hoc',
    'Emergency numbers, Consulate of Italy in Paris, hospitals in Bayeux and Vannes',
    'Driving rules in France, packing list and French phrasebook',
  ],
  tappe: [
    { nome: 'Rouen', gps: [49.44027, 1.09363], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Caen', gps: [49.19, -0.38], giorno: 'Day 2', etichetta: 'sotto' },
    { nome: 'Bayeux', gps: [49.27423, -0.70091], giorno: 'Days 2-4', etichetta: 'sotto' },
    { nome: 'Omaha Beach', gps: [49.3479, -0.8498], giorno: 'Day 3', etichetta: 'sopra' },
    { nome: 'Étretat', gps: [49.70535, 0.20975], giorno: 'Day 5', etichetta: 'sopra' },
    { nome: 'Honfleur', gps: [49.42045, 0.23259], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Mont-Saint-Michel', gps: [48.63595, -1.51146], giorno: 'Days 6-7', etichetta: 'sotto' },
    { nome: 'Saint-Malo', gps: [48.65059, -2.0232], giorno: 'Day 7', etichetta: 'sopra' },
    { nome: 'Dinan', gps: [48.44657, -2.05392], giorno: 'Day 8', etichetta: 'sotto' },
    { nome: 'Ploumanac\'h', gps: [48.82792, -3.48459], giorno: 'Days 8-9', etichetta: 'sopra' },
    { nome: 'Crozon', gps: [48.23889, -4.46993], giorno: 'Day 10', etichetta: 'sinistra' },
    { nome: 'Carnac', gps: [47.60215, -3.06607], giorno: 'Day 11', etichetta: 'sotto' },
    { nome: 'Vannes', gps: [47.65997, -2.75219], giorno: 'Day 12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Rouen',
      paginaSito: '/destinazioni/francia/normandia',
      racconto:
        'We started from Rouen: the cathedral that Monet painted so many times, the Gros-Horloge above the street and the square where Joan of Arc was burnt at the stake. One day is enough to get into the rhythm.',
      tratte: [],
      senzaStrada: 'The centre of Rouen is easy to explore on foot.',
      luoghi: [
        {
          nome: 'Rouen Cathedral (Notre-Dame de Rouen)',
          indirizzo: 'Place de la Cathédrale, 76000 Rouen',
          orari: 'Monday 14-18; Tuesday-Saturday 9-12 and 14-18; Sunday and public holidays 8-18',
          web: 'cathedrale-rouen.net',
          gps: [49.44027, 1.09363],
          fonti: ['rouen-cattedrale', 'ban'],
        },
      ],
      mangiare: [],
      dormire: 'Rouen (name not noted down).',
    },
    {
      numero: 2,
      titolo: 'Mémorial de Caen, then Bayeux',
      paginaSito: '/esperienze/francia/spiagge-sbarco',
      racconto:
        'The move to Bayeux, the base for the beaches, but first the Mémorial de Caen. The order matters: without the context of the museum, the beaches are just beaches.',
      tratte: [
        { da: 'Rouen', a: 'Caen, Mémorial', km: 131, minuti: 87 },
        { da: 'Caen', a: 'Bayeux', km: 27, minuti: 24 },
      ],
      luoghi: [
        {
          nome: 'Mémorial de Caen',
          indirizzo: 'Esplanade Général Eisenhower, 14050 Caen',
          orari: 'April to September 9-19 daily. Closed on 4, 18, 25 Nov and 2, 9, 16 Dec 2026. Ticket office closes 1 hour 15 minutes before closing time.',
          biglietto: '€20.80 (ages 18-65); ages 10-18 and over 65 €18.50; students €6',
          telefono: '+33 2 31 06 06 44',
          web: 'memorial-caen.fr',
          nota: 'The museum reckons on 4 hours for the visit: get there in the morning.',
          fonti: ['memorial'],
        },
      ],
      mangiare: [],
      dormire: 'Bayeux, three nights (name not noted down).',
    },
    {
      numero: 3,
      titolo: 'The D-Day beaches',
      racconto:
        'A whole day on the landing sectors: Omaha Beach, the American cemetery at Colleville, the Pointe du Hoc and the artificial harbour at Arromanches. Omaha is a perfectly ordinary beach, and that is what makes it so hard to take.',
      tratte: [
        { da: 'Bayeux', a: 'Colleville-sur-Mer (Omaha, American cemetery)', km: 26, minuti: 23 },
        { da: 'Colleville', a: 'Pointe du Hoc', km: 12, minuti: 14 },
        { da: 'Pointe du Hoc', a: 'Arromanches', km: 38, minuti: 39 },
        { da: 'Arromanches', a: 'Bayeux', km: 10, minuti: 14 },
      ],
      luoghi: [
        {
          nome: 'Normandy American Cemetery',
          indirizzo: 'Colleville-sur-Mer, above Omaha Beach',
          web: 'abmc.gov',
          gps: [49.3479, -0.8498],
          nota: 'Run by the American Battle Monuments Commission. Opening hours on the ABMC website.',
          fonti: ['abmc-colleville', 'ban'],
        },
        {
          nome: 'Pointe du Hoc Ranger Monument',
          indirizzo: 'Cricqueville-en-Bessin, 8 miles west of the American cemetery',
          web: 'abmc.gov',
          nota: 'The monument is undergoing a major restoration that will last until mid-2027: check on the ABMC website what is open.',
          fonti: ['abmc-hoc'],
        },
      ],
      mangiare: [],
      dormire: 'Bayeux.',
    },
    {
      numero: 4,
      titolo: 'Bayeux',
      paginaSito: '/esperienze/francia/arazzo-bayeux',
      racconto:
        'The morning was for the Bayeux Tapestry, the afternoon free in Bayeux or by the sea at Cabourg. Today the Tapestry museum is closed: the morning needs rethinking.',
      tratte: [],
      senzaStrada: 'A day in Bayeux, on foot.',
      luoghi: [
        {
          nome: 'Musée de la Tapisserie de Bayeux',
          indirizzo: 'Rue de Nesmond, 14400 Bayeux',
          orari: 'Closed for two years for renovation works; reopening expected in autumn 2027',
          web: 'bayeuxmuseum.com',
          gps: [49.27423, -0.70091],
          nota: 'The town\'s other two museums remain open: the Musée Mémorial de la Bataille de Normandie and the MAHB (Musée d\'Art et d\'Histoire Baron Gérard).',
          fonti: ['bayeux-musei', 'ban'],
        },
      ],
      mangiare: [],
      dormire: 'Bayeux.',
    },
    {
      numero: 5,
      titolo: 'Étretat and Honfleur',
      racconto:
        'Towards the coast: the cliffs of Étretat with their chalk arches over the sea, then Honfleur and the Vieux Bassin. In the late afternoon on towards Mont-Saint-Michel. In these days there was camembert and cider on the table, with calvados halfway through the meal.',
      tratte: [
        { da: 'Bayeux', a: 'Étretat', km: 144, minuti: 109 },
        { da: 'Étretat', a: 'Honfleur', km: 46, minuti: 48 },
        { da: 'Honfleur', a: 'Mont-Saint-Michel', km: 187, minuti: 131 },
      ],
      luoghi: [
        { nome: 'Cliffs of Étretat', indirizzo: 'Étretat (Seine-Maritime)', gps: [49.70535, 0.20975], nota: 'Free access to the clifftop paths. Keep away from the edge.', fonti: ['ban'] },
        { nome: 'Vieux Bassin, Honfleur', indirizzo: 'Quai Sainte-Catherine, 14600 Honfleur', gps: [49.42045, 0.23259], fonti: ['ban'] },
      ],
      mangiare: [],
      dormire: 'Near Mont-Saint-Michel (name not noted down).',
      nota: 'This is the longest day of driving: almost 380 km.',
    },
    {
      numero: 6,
      titolo: 'Mont-Saint-Michel',
      paginaSito: '/esperienze/francia/mont-saint-michel',
      racconto:
        'The Mont is best experienced by sleeping in the bay. We arrived in the early afternoon and walked along the footbridge with the Mont growing in front of us. We visited the abbey late in the day, when the coaches had left.',
      tratte: [],
      senzaStrada: 'From the bay to the Mont on foot, along the footbridge.',
      luoghi: [
        {
          nome: 'Mont-Saint-Michel Abbey',
          indirizzo: 'Le Mont-Saint-Michel, 50170',
          orari: '1 May to 31 August 9-19; 1 September to 30 April 9:30-18. Closed on 1/1, 1/5, 25/12. Last entry 1 hour before closing.',
          biglietto: '€13 from October to March, €16 from April to September; free under 18 and for EU residents under 26',
          web: 'abbaye-mont-saint-michel.fr',
          gps: [48.63595, -1.51146],
          nota: 'The village is a municipality: you walk in freely, without a ticket. The ticket is only needed for the abbey.',
          fonti: ['msm'],
        },
      ],
      mangiare: [],
      dormire: 'In the Mont-Saint-Michel bay (name not noted down).',
      nota: 'Check the spring tide calendar before you leave. Never cross the bay on foot on your own.',
    },
    {
      numero: 7,
      titolo: 'The Mont at dawn, then Saint-Malo',
      paginaSito: '/esperienze/francia/saint-malo-bastioni',
      racconto:
        'We went back to watch the Mont at dawn, then crossed into Brittany. In Saint-Malo, the walk round the ramparts with the tide, and nearby in Cancale, the oysters.',
      tratte: [
        { da: 'Mont-Saint-Michel', a: 'Saint-Malo', km: 55, minuti: 49 },
        { da: 'Saint-Malo', a: 'Cancale', km: 14, minuti: 22 },
      ],
      luoghi: [
        { nome: 'Ramparts of Saint-Malo (intra-muros)', indirizzo: 'Porte Saint-Vincent, 35400 Saint-Malo', gps: [48.65059, -2.0232], nota: 'The walk round the walls is free.', fonti: ['ban'] },
      ],
      mangiare: [],
      dormire: 'Saint-Malo (name not noted down).',
    },
    {
      numero: 8,
      titolo: 'Dinan and the Côte de Granit Rose',
      racconto:
        'Dinan, a medieval town enclosed by its walls. Then the north coast, with the first stop on the Côte de Granit Rose. Breton distances look small on the map, and they are not.',
      tratte: [
        { da: 'Cancale', a: 'Dinan', km: 36, minuti: 38 },
        { da: 'Dinan', a: 'Ploumanac\'h (Perros-Guirec)', km: 137, minuti: 110 },
      ],
      luoghi: [{ nome: 'Dinan, walled town', indirizzo: 'Dinan (Côtes-d\'Armor)', gps: [48.44657, -2.05392], fonti: ['ban'] }],
      mangiare: [],
      dormire: 'Perros-Guirec area, two nights (name not noted down).',
    },
    {
      numero: 9,
      titolo: 'Ploumanac\'h and the GR34',
      paginaSito: '/esperienze/francia/gr34-sentiero-doganieri',
      racconto:
        'In the morning Ploumanac\'h, among the pink granite boulders. Then a stretch of the GR34, the customs officers\' path that runs round the whole coast: the landscape changes every two hours of walking.',
      tratte: [],
      senzaStrada: 'On foot on the GR34 from Ploumanac\'h: choose your stretch and come back along the same path.',
      luoghi: [{ nome: 'Ploumanac\'h and the Sentier des Douaniers', indirizzo: 'Ploumanac\'h, 22700 Perros-Guirec', gps: [48.82792, -3.48459], fonti: ['ban'] }],
      mangiare: [],
      dormire: 'Perros-Guirec area.',
      nota: 'On Atlantic beaches rip currents are a serious danger: only swim where there are lifeguards.',
    },
    {
      numero: 10,
      titolo: 'Crozon Peninsula',
      racconto: 'We moved west, to the Crozon Peninsula: cliffs and very few people.',
      tratte: [{ da: 'Ploumanac\'h', a: 'Crozon', km: 130, minuti: 139 }],
      luoghi: [{ nome: 'Crozon Peninsula', indirizzo: 'Crozon (Finistère)', gps: [48.23889, -4.46993], fonti: ['ban'] }],
      mangiare: [],
      dormire: 'Crozon Peninsula (name not noted down).',
    },
    {
      numero: 11,
      titolo: 'Carnac and the Gulf of Morbihan',
      paginaSito: '/esperienze/francia/carnac-megaliti',
      racconto:
        'The Carnac alignments, then the Gulf of Morbihan, with a possible trip to Gavrinis. In the evening savoury galettes and sweet crêpes, with cider drunk from a bowl.',
      tratte: [{ da: 'Crozon', a: 'Carnac', km: 156, minuti: 133 }],
      luoghi: [
        {
          nome: 'Alignements de Carnac, Maison des Mégalithes',
          indirizzo: 'Carnac (Morbihan)',
          orari: 'Maison des Mégalithes: April-June and September 9:30-18; July-August 9:30-19; October-March 10-13 and 14-17. Closed on 1/1, 1/5, 25/12.',
          biglietto: 'Guided tour of the alignments €13. The footpath around the sites is open and free; some sites can be visited freely from October to the end of March',
          web: 'menhirs-carnac.fr',
          gps: [47.58366, -3.07944],
          fonti: ['carnac', 'carnac-home'],
        },
      ],
      mangiare: [],
      dormire: 'Carnac or Vannes (name not noted down).',
    },
    {
      numero: 12,
      titolo: 'Departure',
      racconto: 'The last morning in Vannes or Auray, then home.',
      tratte: [{ da: 'Carnac', a: 'Vannes', km: 31, minuti: 27 }],
      luoghi: [],
      mangiare: [],
      dormire: 'No overnight stay.',
    },
  ],
  mappa: {
    percorso: ['Rouen', 'Caen', 'Bayeux', 'Omaha', 'Bayeux', 'Étretat', 'Honfleur', 'Mont-Saint-Michel', 'Saint-Malo', 'Dinan', 'Ploumanac', 'Crozon', 'Carnac', 'Vannes'],
    acque: [
      {
        nome: 'English Channel',
        etichetta: [49.9, -1.5],
        punti: [[49.75, 0.25], [49.45, 0.15], [49.3, -0.3], [49.36, -0.85], [49.4, -1.2], [49.7, -1.3], [49.65, -1.6], [49.2, -1.6], [48.65, -1.55], [48.68, -2.1], [48.85, -3.0], [48.83, -3.5], [48.72, -4.0], [48.6, -4.6], [50.1, -4.6], [50.1, 0.3]],
      },
    ],
    legenda: 'Solid line: the driving route from Rouen to Vannes. Coastlines not to scale.',
    notaTempi: 'Times estimated without traffic (OSRM on OpenStreetMap): add 15-25% for stops and country roads.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'When and how',
      righe: [
        { voce: 'Season', valore: 'May-June or September.' },
        { voce: 'Car', valore: 'Essential: the D-Day beaches, Crozon and the Breton coast cannot be done by public transport on a twelve-day trip.' },
        { voce: 'Tides', valore: 'At Mont-Saint-Michel and Saint-Malo the landscape changes with the tide: look at the spring tide calendar before fixing your dates.' },
        { voce: 'Restoration works', valore: 'Bayeux Tapestry closed until autumn 2027; Pointe du Hoc under restoration until mid-2027.', fonti: ['bayeux-musei', 'abmc-hoc'] },
      ],
    },
    ...primaDiPartireFrancia(true),
  ],
  emergenze: {
    numeri: numeriFrancia,
    ambasciata: [consolati.parigi, ambasciataParigi],
    ospedali: [
      { nome: 'Centre hospitalier Aunay-Bayeux', cosa: 'Bayeux hospital, the base for the beaches', indirizzo: '13 rue de Nesmond, 14400 Bayeux', telefono: '+33 2 31 51 51 51', gps: [49.27483, -0.70191], stato: 'ufficiale', fonti: ['ch-bayeux', 'ban'] },
      { nome: 'Centre hospitalier Bretagne Atlantique', cosa: 'Vannes hospital, for Carnac and the Morbihan', indirizzo: '20 boulevard Général Maurice Guillaudot, 56017 Vannes', telefono: '+33 2 97 01 41 41', stato: 'ufficiale', fonti: ['chba'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Sites and museums',
      voci: [
        { nome: 'Mémorial de Caen', cosa: 'Online ticket office', telefono: '+33 2 31 06 06 44', web: 'memorial-caen.fr', stato: 'ufficiale', fonti: ['memorial'] },
        { nome: 'Mont-Saint-Michel Abbey', cosa: 'Centre des monuments nationaux, online tickets', web: 'abbaye-mont-saint-michel.fr', stato: 'ufficiale', fonti: ['msm'] },
        { nome: 'Bayeux museums', cosa: 'Mémorial de la Bataille de Normandie, MAHB, news on the Tapestry', web: 'bayeuxmuseum.com', stato: 'ufficiale', fonti: ['bayeux-musei'] },
        { nome: 'American Battle Monuments Commission', cosa: 'Colleville cemetery and Pointe du Hoc', web: 'abmc.gov', stato: 'ufficiale', fonti: ['abmc-colleville'] },
        { nome: 'Alignements de Carnac', cosa: 'Guided tours, online booking', web: 'menhirs-carnac.fr', stato: 'ufficiale', fonti: ['carnac'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Car hire, 12 days' },
      { voce: 'Fuel and tolls' },
      { voce: 'Accommodation, 11 nights' },
      { voce: 'Mémorial de Caen', costo: '€20.80' },
      { voce: 'Mont-Saint-Michel Abbey', costo: '€13-16', nota: 'depending on the season' },
      { voce: 'Guided tour at Carnac', costo: '€13' },
      { voce: 'Food', nota: 'galettes, oysters in Cancale, cider' },
    ],
    nota: 'Full fares checked in November 2026. You fill in the empty rows: car and accommodation costs are not in my notes.',
  },
  valigia: [
    valigiaDocumentiFrancia,
    { gruppo: 'Clothes', voci: ['Waterproof jacket', 'Layers: jumper and fleece', 'Walking shoes for the GR34 and the cliffs', 'Swimsuit'] },
    { gruppo: 'Car', voci: ['Driving licence', 'Hi-vis vest and warning triangle', 'Tide calendar saved on your phone'] },
  ],
  lingua: linguaFrancese,
  frasario: frasarioFrancese,
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/normandia-bretagna' },
    { titolo: 'Normandy, the destination page', path: '/destinazioni/francia/normandia' },
    { titolo: 'Brittany, the destination page', path: '/destinazioni/francia/bretagna' },
    { titolo: 'The D-Day beaches', path: '/esperienze/francia/spiagge-sbarco' },
    { titolo: 'Mont-Saint-Michel', path: '/esperienze/francia/mont-saint-michel' },
    { titolo: 'The GR34', path: '/esperienze/francia/gr34-sentiero-doganieri' },
    { titolo: 'The Carnac megaliths', path: '/esperienze/francia/carnac-megaliti' },
  ],
  nonVerificato: [
    'Opening hours of the American cemetery at Colleville and which parts of the Pointe du Hoc are open during the restoration',
    'Winter opening hours of the Mémorial de Caen (the website publishes those from April to September)',
    'Visits to Gavrinis: opening hours and prices',
    'Hospitals along the north coast of Brittany (Saint-Malo, Lannion, Crozon)',
    'Names of the accommodation and restaurants: not noted down',
  ],
  consultate: 'Consulted on 2 Nov 2026. Before paying, always check the official website.',
  fonti: [
    ...fontiFrancia,
    { id: 'rouen-cattedrale', titolo: 'Rouen Cathedral, opening hours', url: 'https://www.cathedrale-rouen.net/' },
    { id: 'memorial', titolo: 'Mémorial de Caen, opening hours, prices and contacts', url: 'https://www.memorial-caen.fr/' },
    { id: 'abmc-colleville', titolo: 'ABMC, Normandy American Cemetery', url: 'https://www.abmc.gov/cemeteries-memorials/europe/normandy-american-cemetery' },
    { id: 'abmc-hoc', titolo: 'ABMC, Pointe du Hoc Ranger Monument (restoration until mid-2027)', url: 'https://www.abmc.gov/cemeteries-memorials/europe/pointe-du-hoc-ranger-monument' },
    { id: 'bayeux-musei', titolo: 'Bayeux museums, Tapestry closed until 2027', url: 'https://www.bayeuxmuseum.com/' },
    { id: 'msm', titolo: 'Centre des monuments nationaux, Mont-Saint-Michel Abbey, practical information', url: 'https://www.abbaye-mont-saint-michel.fr/visiter/informations-pratiques' },
    { id: 'carnac', titolo: 'Centre des monuments nationaux, Alignements de Carnac, practical information', url: 'https://www.menhirs-carnac.fr/visiter/informations-pratiques' },
    { id: 'carnac-home', titolo: 'Alignements de Carnac, guided tour price', url: 'https://www.menhirs-carnac.fr/' },
    { id: 'ch-bayeux', titolo: 'Centre hospitalier Aunay-Bayeux', url: 'https://www.ch-bayeux.fr/' },
    { id: 'chba', titolo: 'Centre hospitalier Bretagne Atlantique (Vannes)', url: 'https://www.ch-bretagne-atlantique.fr/' },
  ],
}
