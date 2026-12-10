import type { Guida } from '@/content/guide/types'
import {
  ambasciataParigi,
  consolati,
  fontiFrancia,
  frasarioFrancese,
  linguaFrancese,
  numeriFrancese,
  numeriFrancia,
} from './francia-comune'

/**
 * English translation of src/content/guide/tour-du-mont-blanc.ts.
 *
 * PDF guide «The Tour du Mont Blanc in 9 days». The story comes from
 * src/content/viaggi/47-tour-du-mont-blanc.md and viaggi-dati/tour-du-mont-blanc.ts.
 * The markdown marks its first-person passages as a «draft to be reread»: here the
 * story is impersonal, with no added memories.
 *
 * Rules, prices, numbers and contacts checked on the web on 2 Dec 2026 (Viaggiare
 * Sicuri, official TMB website, lift operators, hospitals, Swiss FOCBS), with the
 * sources at the end. The French blocks come from ./francia-comune.ts.
 * Walking kilometres: pedestrian router on OpenStreetMap where it returned the
 * trail, otherwise the usual length of the stage; walking times are indicative.
 */

export const guidaTourDuMontBlanc: Guida = {
  slug: 'tour-du-mont-blanc',
  tripSlug: 'tour-du-mont-blanc',
  paese: 'France · Italy · Switzerland',
  titolo: 'The Tour du Mont Blanc',
  sottotitolo: 'Nine days on foot around the massif, from Les Houches to Chamonix via Courmayeur and Champex-Lac. Huts, cols, buses back, rescue and useful numbers in the three countries.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'The Tour du Mont Blanc circles the highest massif in the Alps in about one hundred and seventy kilometres, through France, Italy and Switzerland. It is not technical, but the stages are long and the climbs serious: 800-900 metres of ascent a day is the norm.',
    'Two things set the pace: the huts, to be booked months ahead, and the afternoon thunderstorms. Every day you set off early to reach the night\'s stop before early afternoon.',
    'This guide follows the nine stages of the trip anticlockwise. For each day there are kilometres and walking times, the cols, the services in the villages, the buses to shorten the stage and what to know about the huts. Then the rules of the three countries: documents, money, phone, mountain rescue, hospitals, consulates.',
    'Two changes in 2026 affect the planning: bookings on the official network for summer 2027 opened on 15 Oct 2026, not in January, and the Croix du Bonhomme hut is closed for works. Check everything on the official websites before paying.',
  ],
  cosaInPiu: [
    'Nine TMB stage cards with kilometres, walking times, cols and altitudes, services and buses to shorten the stage',
    'When and where to book the huts of the official network (bookings open on 15 October for the following season) and what changes with the Croix du Bonhomme closure',
    'Mountain rescue in the three countries: free in France, a charge in the Aosta Valley for unjustified call-outs, paid for in Switzerland',
    'Swiss francs, roaming outside the EU and the CHF 150 customs allowance when entering Switzerland',
    'Hospitals in Chamonix, Aosta and Martigny, Italian consulates in Lyon and Geneva, PGHM and Office de Haute Montagne',
    'Skyway and Aiguille du Midi with 2026 prices, budget, backpack checklist, French phrasebook',
  ],
  tappe: [
    { nome: 'Les Houches', gps: [45.8908, 6.7992], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Les Contamines', gps: [45.8217, 6.7275], giorno: 'Days 1-2', etichetta: 'sinistra' },
    { nome: 'Les Chapieux', gps: [45.6969, 6.7368], giorno: 'Days 2-3', etichetta: 'sinistra' },
    { nome: 'Col de la Seigne', gps: [45.7543, 6.8058], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Rifugio Elisabetta', gps: [45.7553, 6.838], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Courmayeur', gps: [45.7967, 6.9725], giorno: 'Day 4', etichetta: 'sotto' },
    { nome: 'Rifugio Bonatti', gps: [45.84698, 7.03339], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Grand Col Ferret', gps: [45.8786, 7.0731], giorno: 'Day 6', etichetta: 'destra' },
    { nome: 'La Fouly', gps: [45.933, 7.096], giorno: 'Days 6-7', etichetta: 'destra' },
    { nome: 'Champex-Lac', gps: [46.03, 7.115], giorno: 'Day 7', etichetta: 'destra' },
    { nome: 'Trient', gps: [46.057, 6.996], giorno: 'Day 8', etichetta: 'sopra' },
    { nome: 'Col de Balme', gps: [46.0303, 6.9621], giorno: 'Day 8', etichetta: 'destra' },
    { nome: 'Tré-le-Champ', gps: [45.99502, 6.92786], giorno: 'Days 8-9', etichetta: 'destra' },
    { nome: 'Lac Blanc', gps: [45.98262, 6.88886], giorno: 'Day 9', etichetta: 'sinistra' },
    { nome: 'Chamonix', gps: [45.9231, 6.87], giorno: 'Day 9', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Les Houches, the start',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'You start from Les Houches, a few minutes from Chamonix, towards Les Contamines-Montjoie. The first stage climbs to the Col de Voza, at about 1,650 metres, and drops towards Bionnassay and the valley floor. To skip the first climb, take the Bellevue cable car; if your legs are up to it, choose the Col de Tricot variant, harder, with the suspension bridge below the Bionnassay glacier. Plenty of descent: the first day tells you straight away if your pack is too heavy, and here there is still a village with shops.',
      tratte: [
        { da: 'Chamonix', a: 'Les Houches', km: 8, minuti: 9, mezzo: 'Mont-Blanc Express train or bus', nelMioViaggio: '10-15 minutes by public transport' },
        { da: 'Les Houches', a: 'Les Contamines (Col de Voza)', km: 16, minuti: 390, mezzo: 'on foot', nelMioViaggio: 'six to seven hours, more via the Col de Tricot' },
      ],
      luoghi: [
        { nome: 'Col de Voza', gps: [45.87686, 6.7614], nota: 'About 1,650 m. Alternatively the Bellevue cable car from Les Houches (prices and opening dates to be checked).', fonti: ['osm'] },
        { nome: 'Les Contamines-Montjoie', gps: [45.8217, 6.7275], nota: 'Shops and cash machines: stock up on cash before the more isolated huts.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Les Contamines-Montjoie or nearby (hut, gîte or hotel: names not noted on the trip).',
      nota: 'With the guest card given by accommodation and campsites, the train between Servoz and Vallorcine (Les Houches included) is free; the Chamonix Mobilité buses are only discounted.',
    },
    {
      numero: 2,
      titolo: 'Col du Bonhomme and Les Chapieux',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'The stage of the first great views. From Les Contamines you climb early along the old Roman road beyond Notre-Dame de la Gorge, pass the Refuge de la Balme, at about 1,700 metres, the last stop before the cols, then through pastures and small lakes to the Col du Bonhomme, at about 2,330 metres. Just above is the Col de la Croix du Bonhomme, the highest point of the day; from there you descend to Les Chapieux, or stay high via the Col des Fours, more exposed. The upper part is where the weather changes fastest: aim to be there by late morning. In early summer steep snowfields linger below the cols, hard in the morning.',
      tratte: [{ da: 'Les Contamines', a: 'Les Chapieux (Col du Bonhomme)', km: 18, minuti: 450, mezzo: 'on foot', nelMioViaggio: 'seven to eight hours, over a thousand metres of ascent' }],
      luoghi: [
        { nome: 'Notre-Dame de la Gorge', gps: [45.7934, 6.7202], nota: 'Baroque church at the end of the road, start of the climb.', fonti: ['osm'] },
        { nome: 'Refuge de la Balme', gps: [45.7574, 6.7110], web: 'montourdumontblanc.com', nota: 'About 1,700 m, halfway up. With the Croix du Bonhomme closed, it is the last place to eat and fill your water bottles before Les Chapieux. It also has beds (about 40) to split the stage; in 2026 it was open from 13 Jun to 14 Sep.', fonti: ['tmb-balme', 'osm'] },
        { nome: 'Refuge de la Croix du Bonhomme', gps: [45.72209, 6.7173], nota: 'Closed for a complete renovation from 17 Aug 2026, reopening planned in 2029. No break at the hut, no beds: stop lower down, at the Refuge de la Balme.', fonti: ['croix-bonhomme', 'ffcam-cb'] },
        { nome: 'Les Chapieux', gps: [45.6969, 6.7368], nota: 'Small hamlet with few beds: book well ahead, like the huts.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Les Chapieux (names of the places not noted on the trip). To split the stage: Refuge de la Balme, bookable on the official TMB website.',
      nota: 'Avoid the Col des Fours in fog or snow. With the Croix du Bonhomme closed, the high variant has no hut to fall back on.',
    },
    {
      numero: 3,
      titolo: 'Col de la Seigne, into Italy',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'From Les Chapieux you head up the valley towards the Ville des Glaciers and the Refuge des Mottets, then a zigzag traverse leads to the Col de la Seigne, at about 2,520 metres, on the border with Italy. From the col you see the whole south face of the massif. You descend to the Rifugio Elisabetta and the Lago Combal plain, in Val Veny, where the landscape opens out and turns green. Do the col in the first hours of the day, with the light still low and the peaks clear.',
      tratte: [{ da: 'Les Chapieux', a: 'Rifugio Elisabetta (Col de la Seigne)', km: 15, minuti: 420, mezzo: 'on foot', nelMioViaggio: 'six to eight hours depending on where you sleep in Val Veny' }],
      luoghi: [
        { nome: 'Refuge des Mottets', web: 'montourdumontblanc.com', nota: 'On the official network; for 2027 open from 10 Jun to 20 Sep.', fonti: ['tmb-mottets'] },
        { nome: 'Col de la Seigne', gps: [45.7543, 6.8058], nota: 'About 2,520 m, France-Italy border.', fonti: ['osm'] },
        { nome: 'Rifugio Elisabetta', gps: [45.7553, 6.838], nota: 'One of the most sought-after on the Italian side: book it among the first.', fonti: ['osm'] },
        { nome: 'Lago Combal (Val Veny)', gps: [45.77, 6.854], nota: 'In summer a bus links the end of Val Veny with Courmayeur: useful if the weather turns. Timetables on the Arriva website.', fonti: ['osm', 'arriva'] },
      ],
      mangiare: [],
      dormire: 'Rifugio Elisabetta or another overnight stop in Val Veny.',
      nota: 'From here you are in Italy: emergencies 112, euro, EU roaming.',
    },
    {
      numero: 4,
      titolo: 'Courmayeur',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'From Val Veny the trail climbs towards the Col Checrouit and the Maison Vieille, with views of the Miage glacier, then a steep descent leads into the village. To spare your knees, use the valley bus. The afternoon is for practical things: laundry, shopping, cash, new socks. With a clear sky, take the Skyway up to Punta Helbronner, above 3,400 metres; with low cloud, better keep it in reserve.',
      tratte: [{ da: 'Rifugio Elisabetta', a: 'Courmayeur (Maison Vieille)', km: 17, minuti: 360, mezzo: 'on foot' }],
      luoghi: [
        { nome: 'Skyway Monte Bianco', indirizzo: "Strada Statale 26 dir., Pontal d'Entrèves, Courmayeur", biglietto: 'Return Courmayeur-Punta Helbronner €63 in high season (August), €59 in low season; fares valid until 1 Nov 2026', web: 'montebianco.com', gps: [45.83754, 6.94086], nota: 'Closed for maintenance in spring and November: check the calendar.', fonti: ['skyway', 'osm'] },
        { nome: 'Courmayeur', gps: [45.7967, 6.9725], nota: 'Pharmacies, mountain shops, supermarkets and cash machines: the last convenient chance before Switzerland.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Courmayeur, the widest choice on the tour; in August book ahead.',
      costiNoti: ['Skyway return €59-63 (fares until 1 Nov 2026)'],
    },
    {
      numero: 5,
      titolo: 'Rifugio Bonatti',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'From Courmayeur a steep climb through the woods leads to the Rifugio Bertone, at about 2,000 metres: best done in the cool of the morning. From there comes the finest stretch on the Italian side, a balcony path along the Mont de la Saxe, almost flat, with the Grandes Jorasses and the Dent du Géant in front of you all morning. If you want more, climb the Tête de la Tronche. The Bonatti, at about 2,025 metres, looks straight down Val Ferret: you arrive in early afternoon and stay outside watching the light on the Jorasses.',
      tratte: [{ da: 'Courmayeur', a: 'Rifugio Bonatti (via Bertone)', km: 13, minuti: 330, mezzo: 'on foot', nelMioViaggio: 'five to six hours, most of the climb in the first two' }],
      luoghi: [
        { nome: 'Rifugio Bertone', gps: [45.8053, 6.9806], fonti: ['osm'] },
        { nome: 'Rifugio Walter Bonatti', web: 'rifugiobonatti.it', gps: [45.84698, 7.03339], nota: 'Fills up months ahead. The official website takes bookings through a form. If it is full, sleep in Val Ferret and walk up for the day.', fonti: ['bonatti', 'refuges-info'] },
      ],
      mangiare: [],
      dormire: 'Rifugio Bonatti (or Val Ferret if full).',
      nota: 'A summer bus runs up Val Ferret and lets you shorten the stage. In 2024 the Val Ferret ride cost €2.20 (source Arriva; 2026 fares to be checked).',
    },
    {
      numero: 6,
      titolo: 'Grand Col Ferret, into Switzerland',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'From the Bonatti you descend to the head of Val Ferret, at Arnouvaz, and from there the climb starts, passing near the Rifugio Elena and reaching the Grand Col Ferret, at about 2,540 metres, on the border between Italy and Switzerland. The slope is exposed with no shelter: with a storm on the way it is no place to be, so cross it by late morning. On the other side the descent is long and gentle, through the La Peule pastures and the village of Ferret, down to La Fouly, below the face of the Mont Dolent.',
      tratte: [{ da: 'Rifugio Bonatti', a: 'La Fouly (Grand Col Ferret)', km: 20, minuti: 390, mezzo: 'on foot', nelMioViaggio: 'six to seven hours, about 800 m of ascent' }],
      luoghi: [
        { nome: 'Grand Col Ferret', gps: [45.8786, 7.0731], nota: 'About 2,540 m, Italy-Switzerland border. No hut on the col.', fonti: ['osm'] },
        { nome: 'La Fouly', gps: [45.933, 7.096], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'La Fouly (names not noted on the trip).',
      nota: 'In Switzerland: francs, emergencies 112 or 144, and roaming not included in EU tariffs. Many places accept euros but give change in francs.',
    },
    {
      numero: 7,
      titolo: 'La Fouly, Champex-Lac',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'The quietest stage, to recover. The trail follows the stream down the valley through woods and villages like Praz-de-Fort and Issert, wooden houses and flowers at the windows. The last hour climbs through the woods and comes out above Champex, a holiday village on a lake at about 1,470 metres. You arrive early: the afternoon is for the lake, on foot, in a rowing boat or in the water if you can take the cold. The next day\'s stage is the longest.',
      tratte: [{ da: 'La Fouly', a: 'Champex-Lac', km: 15, minuti: 270, mezzo: 'on foot', nelMioViaggio: 'four to five hours' }],
      luoghi: [
        { nome: 'Champex-Lac', gps: [46.03, 7.115], nota: 'Shops, restaurants, hotels and overnight stops; it fills up in high season.', fonti: ['osm'] },
        { nome: 'TMR bus Orsières-Champex (line 271)', web: 'tmrsa.ch', nota: 'If you have problems, you can do this stretch by bus via Orsières. The line runs all year; 2026 timetables on sbb.ch.', fonti: ['tmr-271'] },
      ],
      mangiare: [],
      dormire: 'Champex-Lac.',
    },
    {
      numero: 8,
      titolo: 'Trient, Col de Balme, back into France',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'To keep this day from becoming an eight-to-ten-hour marathon, the Champex-Trient stretch is done by public transport: bus to Orsières, train to Martigny and the summer bus up to the Col de la Forclaz and Trient. The finest part is still on foot. From Trient you climb through woods and pastures to the Col de Balme, at about 2,190 metres, on the border with France: here Mont Blanc and the Chamonix valley suddenly reappear. The descent towards Le Tour or Tré-le-Champ is easy but long.',
      tratte: [
        { da: 'Champex-Lac', a: 'Orsières', km: 10, minuti: 17, mezzo: 'TMR bus 271' },
        { da: 'Orsières', a: 'Martigny', km: 19, minuti: 25, mezzo: 'St-Bernard Express train' },
        { da: 'Martigny', a: 'Trient (Col de la Forclaz)', km: 19, minuti: 30, mezzo: 'summer bus' },
        { da: 'Trient', a: 'Le Tour (Col de Balme)', km: 11, minuti: 330, mezzo: 'on foot', nelMioViaggio: 'five to six hours' },
      ],
      luoghi: [
        { nome: 'Col de la Forclaz', gps: [46.058, 7.001], nota: 'The Forclaz-Trient summer bus (TMR) has a 2026 timetable published in May; the Martigny-Châtelard section runs all year. Check the evening before on sbb.ch.', fonti: ['tmr-forclaz', 'trient-bus'] },
        { nome: 'Col de Balme', gps: [46.0303, 6.9621], nota: 'About 2,190 m, Switzerland-France border.', fonti: ['osm'] },
        { nome: 'Le Tour', gps: [45.999, 6.942], nota: 'The Le Tour lifts shorten the descent, when open.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tré-le-Champ, Le Tour or Argentière (names not noted).',
      nota: 'With an extra day you can also walk Champex-Trient, via the Bovine alpine pasture or, only in settled weather, via the Fenêtre d\'Arpette, the hardest variant of the tour.',
    },
    {
      numero: 9,
      titolo: 'Lac Blanc and Chamonix',
      paginaSito: '/destinazioni/francia/montagne-francesi',
      racconto:
        'The last stage closes the loop on the Aiguilles Rouges side, facing Mont Blanc. From Tré-le-Champ the classic trail climbs ladders and metal walkways on the rock to the Lac Blanc, at about 2,350 metres, where the water reflects the whole range. You descend to La Flégère and Chamonix on foot or by cable car. If you have half a day, keep it for the Aiguille du Midi, early, before the clouds build on the peaks. The ladders are not difficult; if you suffer from vertigo, avoid them by going via La Flégère.',
      tratte: [{ da: 'Tré-le-Champ', a: 'Chamonix (Lac Blanc, Flégère)', km: 15, minuti: 390, mezzo: 'on foot', nelMioViaggio: 'six to seven hours walking down' }],
      luoghi: [
        { nome: 'Lac Blanc', gps: [45.98262, 6.88886], nota: 'Crowded in the middle of the day: get there early.', fonti: ['osm'] },
        { nome: 'La Flégère', gps: [45.96, 6.88729], nota: 'Cable car down to Chamonix (Les Praz); seasonal timetable.', fonti: ['osm'] },
        { nome: 'Aiguille du Midi', indirizzo: "100 place de l'Aiguille du Midi, 74400 Chamonix-Mont-Blanc", biglietto: 'Return to the summit from €60.20 to €83 depending on date and time slot', web: 'montblancnaturalresort.com', gps: [45.91821, 6.87018], nota: 'Booking a time slot is compulsory. Closed in late autumn, reopening on 19 December. Paid parking at Le Grépon.', fonti: ['aiguille', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Chamonix, end of the tour.',
      costiNoti: ['Aiguille du Midi return €60.20-83'],
    },
  ],
  mappa: {
    percorso: ['Les Houches', 'Les Contamines', 'Les Chapieux', 'Col de la Seigne', 'Rifugio Elisabetta', 'Courmayeur', 'Rifugio Bonatti', 'Grand Col Ferret', 'La Fouly', 'Champex', 'Trient', 'Col de Balme', 'Tré-le-Champ', 'Lac Blanc', 'Chamonix'],
    legenda: 'Solid line: the loop, anticlockwise. Between Champex and Trient the trip uses bus and train via Orsières and Martigny.',
    notaTempi: 'Walking kilometres: pedestrian router on OpenStreetMap where it followed the trail, otherwise the usual length of the stage. The minutes are indicative walking times without breaks, taken from the trip: with ascent, weather and pack they vary a lot. Car, bus and train legs: OSRM, free-flowing traffic.',
    notaTempiFonti: ['osrm', 'osrm-foot'],
    scalaKm: 10,
  },
  primaDiPartire: [
    {
      titolo: 'Huts and bookings',
      righe: [
        { voce: 'When to book', valore: 'On the official TMB website bookings for the 2027 season opened on 15 Oct 2026. Only the places of the hut keepers\' association can be booked there; the others directly. First the stages with fewest beds (Les Chapieux, Elisabetta, Bonatti), then the rest.', fonti: ['tmb-apertura'] },
        { voce: 'Opening dates', valore: 'Many huts open in June and close in mid-September: early and late in the season, check the dates of each place.', fonti: ['tmb-apertura', 'tmb-mottets'] },
        { voce: 'Croix du Bonhomme', valore: 'Closed for renovation from 17 Aug 2026, reopening planned in 2029.', fonti: ['croix-bonhomme', 'ffcam-cb'] },
        { voce: 'New rules in France', valore: 'For the French section (Vallorcine-Les Contamines) a requirement to book every night from spring 2027 is under discussion, with paid bivouac areas and checks. Not yet confirmed in December 2026.', fonti: ['alltrails-2027'] },
        { voce: 'At the hut', valore: 'Half board, dinner at a fixed time, dormitories, sleeping-bag liner compulsory, quiet early. Many huts accept cash only.' },
      ],
    },
    {
      titolo: 'Documents and health',
      righe: [
        { voce: 'Document', valore: 'For Italian citizens: an ID card valid for travel abroad or a passport. France and Switzerland are in the Schengen area: no visa. In Switzerland an expired Italian electronic ID card (CIE) extended with a separate sheet is not valid.', fonti: ['vs-fra', 'vs-che'] },
        { voce: 'Health card (EHIC/TEAM)', valore: 'Valid in France and Switzerland, but it does not cover everything: in France 20% is paid by the patient, in Switzerland there are an excess and co-payments, and helicopter transport is covered at 50% only if life-saving.', fonti: ['vs-fra', 'vs-che'] },
        { voce: 'Insurance', valore: 'You need a policy with medical costs, repatriation and mountain search and rescue: in Switzerland rescue is run by private bodies and can cost up to CHF 5,000 an hour.', fonti: ['vs-che'] },
        { voce: 'Ticks', valore: 'In Swiss woods up to about 1,000 metres: check legs and ankles in the evening.', fonti: ['vs-che'] },
        { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or in the Viaggiare Sicuri app.', fonti: ['vs-fra'] },
      ],
    },
    {
      titolo: 'Mountain rescue',
      righe: [
        { voce: 'France', valore: 'Mountain rescue by the state units (PGHM, CRS) is free for the person rescued; hospital costs remain to be paid. Call 112.', fonti: ['ffme-secours', 'chamonix-secours'] },
        { voce: 'Aosta Valley', valore: 'Recovery followed by hospital admission is free; a helicopter for an uninjured hiker who is stuck or ill-equipped incurs a charge (€800 according to press reports, to be checked against the regional resolution). Emergencies 112.', fonti: ['vda-ticket'] },
        { voce: 'Switzerland', valore: 'You pay. Rega 1414, ambulance 144. The Rega patron membership (from CHF 40) lets Rega waive costs at its discretion, with no obligation; in the Valais, Air Zermatt and Air-Glaciers often fly the missions.', fonti: ['rega', 'vs-che'] },
        { voce: 'Before going up', valore: 'Weather and trail conditions at the Office de Haute Montagne in Chamonix (free, all year). Always leave your plans with the hut.', fonti: ['ohm'] },
      ],
    },
    {
      titolo: 'Money and borders',
      righe: [
        { voce: 'Currencies', valore: 'Euro in France and Italy, Swiss franc in Switzerland. On 2 Dec 2026 €1 was worth CHF 0.9223 (ECB).', fonti: ['cambio'] },
        { voce: 'Cash', valore: 'Withdraw at Les Contamines, Courmayeur and Champex: many huts have no card machine or no connection.' },
        { voce: 'Swiss customs', valore: 'Entering Switzerland the value allowance is CHF 150 per person per day: above it, VAT is due on the whole value. With a trekking pack it is not a problem, but it applies to cheese and souvenirs.', fonti: ['bazg-franchigia'] },
        { voce: 'Back into Italy', valore: 'For purchases made in Switzerland the allowance is €300 per person by land (€430 by air).', fonti: ['adm'] },
      ],
    },
    {
      titolo: 'Phone, power, time',
      righe: [
        { voce: 'Roaming', valore: 'In France and Italy, home prices. Switzerland is outside EU roaming: check your plan before the Grand Col Ferret.', fonti: ['roaming-ue'] },
        { voce: 'Dialling codes', valore: 'France +33, Switzerland +41. To call Italy 0039.', fonti: ['vs-che'] },
        { voce: 'Power', valore: 'France: type E sockets. Switzerland: type J sockets; the small two-pin Italian plug fits, the Schuko often does not. Bring an adapter.', fonti: ['prese-fr'] },
        { voce: 'Time zone', valore: 'Same time as Italy in all three countries; summer time from the last Sunday of March to the last Sunday of October.', fonti: ['vs-che'] },
      ],
    },
    {
      titolo: 'Getting there and back',
      righe: [
        { voce: 'From Geneva', valore: 'Geneva airport to Chamonix about 90 km, 1h15-1h40. Direct buses, shared shuttles or private transfers. Do not take the last bus of the evening: with a delayed flight you are stranded.', fonti: ['osrm'] },
        { voce: 'From Italy', valore: 'Turin or Milan Malpensa if you start from Courmayeur, 2-3 hours.' },
        { voce: 'Chamonix valley', valore: 'The guest card gives free train travel between Servoz and Vallorcine and discounts on Chamonix Mobilité buses.', fonti: ['carte-hote'] },
        { voce: 'Swiss timetables', valore: 'Buses and trains in the Valais on sbb.ch: check the evening before.' },
      ],
    },
    {
      titolo: 'Weather and variants',
      righe: [
        { voce: 'When', valore: 'From mid-June to mid-September; September is the best month. In June, snowfields below the high cols. July and August the most crowded.' },
        { voce: 'Thunderstorms', valore: 'Regular and violent in the afternoon: set off at dawn, cols by late morning.' },
        { voce: 'Variants', valore: 'Col de Tricot (Day 1), Col des Fours (Day 2), Tête de la Tronche (Day 5), Fenêtre d\'Arpette (Day 8): only in settled weather.' },
        { voce: 'Extensions', valore: 'Vallée Blanche with a guide (in winter), Vanoise or Écrins (4-7 days), the GR20 in Corsica as a trip of its own.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriFrancia,
      { voce: 'PGHM Chamonix (mountain rescue)', valore: '+33 4 50 53 16 89', fonti: ['ohm'] },
      { voce: 'Italy, single number', valore: '112 (active in the Aosta Valley)', fonti: ['vda-112'] },
      { voce: 'Switzerland, single number · police · ambulance', valore: '112 · 117 · 144', fonti: ['vs-che'] },
      { voce: 'Switzerland, Rega · Air-Glaciers', valore: '1414 (from abroad +41 333 333 333) · 1415', fonti: ['rega', 'vs-che'] },
    ],
    ambasciata: [
      { ...consolati.lione, cosa: 'In charge of Savoie and Haute-Savoie (Chamonix, Les Contamines, Les Chapieux)' },
      ambasciataParigi,
      { nome: 'Consulate General of Italy in Geneva', cosa: 'French-speaking Switzerland; check on the website whether it covers the Valais', indirizzo: 'Rue Charles Galland 14, 1206 Geneva', telefono: '+41 22 839 67 44 · emergencies +41 79 325 39 78 · consolato.ginevra@esteri.it', web: 'consginevra.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
      { nome: 'Embassy of Italy in Bern, consular section', cosa: 'Switzerland', indirizzo: 'Willadingweg 23, 3006 Bern', telefono: '+41 31 390 10 10 · emergencies +41 79 670 79 31 · berna.consolare@esteri.it', web: 'ambberna.esteri.it', stato: 'ufficiale', fonti: ['vs-che'] },
    ],
    ospedali: [
      { nome: 'Hôpitaux du Mont-Blanc, Chamonix site', cosa: 'Chamonix; in high season the A&E (emergency department) may be open only by day (8-20), otherwise Sallanches', indirizzo: '509 route des Pèlerins, 74400 Chamonix-Mont-Blanc', telefono: '+33 4 50 53 84 00', gps: [45.91407, 6.86241], stato: 'ufficiale', avviso: 'A&E opening hours vary: call first, or dial 15.', fonti: ['hop-chamonix'] },
      { nome: 'Ospedale regionale Umberto Parini', cosa: 'Aosta, A&E for the Italian side', indirizzo: 'Viale Ginevra 3, 11100 Aosta', telefono: '+39 0165 5431 (switchboard)', stato: 'ufficiale', fonti: ['ausl-vda'] },
      { nome: 'Hôpital du Valais, Hôpital de Martigny', cosa: 'Martigny; A&E every day 7-19, at night 144', indirizzo: 'Avenue de la Fusion 27, 1920 Martigny', telefono: '+41 27 603 90 00', stato: 'ufficiale', avviso: 'Phone number from an unofficial directory; A&E hours from the Canton.', fonti: ['vs-urgences', 'martigny-h'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Planning the tour',
      voci: [
        { nome: 'Tour du Mont-Blanc, official website', cosa: 'Booking the network\'s huts and gîtes, advice and FAQ', web: 'montourdumontblanc.com', stato: 'ufficiale', fonti: ['tmb-apertura'] },
        { nome: 'Office de Haute Montagne (La Chamoniarde)', cosa: 'Weather, trail conditions, free advice', indirizzo: "190 place de l'Église, Maison de la Montagne, 74400 Chamonix", telefono: '+33 4 50 53 22 08', web: 'chamonix.com', stato: 'ufficiale', fonti: ['ohm'] },
        { nome: 'Arriva Valle d\'Aosta', cosa: 'Buses for Courmayeur, Val Ferret and (in summer) Val Veny', web: 'aosta.arriva.it', stato: 'ufficiale', fonti: ['arriva'] },
        { nome: 'TMR, Transports de Martigny et Régions', cosa: 'Orsières-Champex and Martigny-Forclaz-Trient buses, St-Bernard Express train', web: 'tmrsa.ch', stato: 'ufficiale', fonti: ['tmr-271', 'tmr-forclaz'] },
      ],
    },
    {
      gruppo: 'Lifts',
      voci: [
        { nome: 'Skyway Monte Bianco', cosa: 'Courmayeur-Punta Helbronner', web: 'montebianco.com', stato: 'non-provato', fonti: ['skyway'] },
        { nome: 'Compagnie du Mont-Blanc', cosa: 'Aiguille du Midi, Flégère, Montenvers', web: 'montblancnaturalresort.com', stato: 'non-provato', fonti: ['aiguille'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Half board in a hut or overnight stop', nota: 'the main item, every night; price per place on the official website' },
      { voce: 'Luggage transfer', nota: 'paid, available on most of the tour' },
      { voce: 'Insurance with mountain rescue' },
      { voce: 'Geneva-Chamonix bus', costo: 'about €15-30', nota: 'from the trip, not checked' },
      { voce: 'Bus and train Champex-Orsières-Martigny-Trient', nota: 'in francs, on sbb.ch' },
      { voce: 'Skyway Monte Bianco return', costo: '€59-63' },
      { voce: 'Aiguille du Midi return', costo: '€60.20-83' },
      { voce: 'Rega patron membership (optional)', costo: 'from CHF 40' },
    ],
    nota: 'Indicative budget from the site\'s card, per person per day with half board: €70-90 in dormitories, €100-140 mid-range, over €200 with hotels in the villages and luggage transfer.',
    cambio: 'Reference rate: €1 = CHF 0.9223 (ECB, 2 Dec 2026). CHF 10 is about €10.85.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documents and money', voci: ['ID card valid for travel abroad (Italian citizens) or passport', 'Health card (EHIC/TEAM)', 'Policy with medical costs and mountain rescue', 'Hut confirmations, printed', 'Cash in euros and a few francs', 'This guide, printed'] },
    { gruppo: 'Backpack', voci: ['30-40 litre pack with rain cover', 'Sleeping-bag liner (compulsory)', 'Trekking poles', 'Water bottle or 2-litre bladder', 'Head torch', 'First-aid kit and blister plasters', 'Earplugs (dormitories)'] },
    { gruppo: 'Clothes', voci: ['Boots already broken in', 'Waterproof jacket and trousers', 'Fleece or light down jacket', 'Gloves and hat, even in August', 'Two changes of technical clothing', 'Hut slippers (often provided)'] },
    { gruppo: 'Gear and health', voci: ['High-factor sun cream and sunglasses', 'Adapter for Swiss sockets (type J)', 'Power bank', 'Offline maps of the tour', 'Tick repellent'] },
  ],
  lingua: linguaFrancese,
  frasario: [
    ...frasarioFrancese,
    {
      gruppo: 'In the mountains',
      frasi: [
        { it: 'I have a booking', loc: "j'é ün rezervasiõ", scritto: "J'ai une réservation" },
        { it: 'Half board', loc: 'dömi-pãsiõ', scritto: 'Demi-pension' },
        { it: 'The trail to…', loc: 'lö sãtié pur…', scritto: 'Le sentier pour…' },
        { it: 'Is there snow on the col?', loc: 'lö kol è ãnejé?', scritto: 'Le col est enneigé ?' },
        { it: 'What will the weather be like tomorrow?', loc: 'kel tã fera-t-il dömẽ?', scritto: 'Quel temps fera-t-il demain ?' },
        { it: 'Thunderstorm', loc: 'oraj', scritto: 'Orage' },
        { it: 'Drinking water?', loc: 'o potabl?', scritto: 'Eau potable ?' },
      ],
    },
  ],
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'The trip: the Tour du Mont Blanc in 9 days', path: '/viaggi/tour-du-mont-blanc' },
    { titolo: 'Hiking in the French mountains', path: '/destinazioni/francia/montagne-francesi' },
    { titolo: 'The Tour du Mont Blanc, experience card', path: '/esperienze/francia/tour-du-mont-blanc' },
    { titolo: 'The Mer de Glace', path: '/esperienze/francia/mer-de-glace' },
  ],
  nonVerificato: [
    'Names of the huts and accommodation used on the trip: not noted',
    '2027 half-board prices at the individual huts (Elisabetta, Bonatti, Les Chapieux, Champex)',
    'Summer 2026-2027 timetables and fares of the Val Veny and Val Ferret buses (latest fare found: 2024)',
    'Full summer 2027 timetables for Martigny-Forclaz-Trient and Orsières-Champex',
    'Prices of the Geneva-Chamonix buses and the Bellevue cable car',
    'Current amount of the Aosta Valley charge for helicopter rescue without hospital admission (€800 from press reports)',
    'Whether Rega membership covers missions in the Valais flown by Air Zermatt or Air-Glaciers',
    'Compulsory nightly booking on the French section from 2027: proposed, not yet confirmed',
    'Coordinates of cols and villages: approximate points taken from the OpenStreetMap map, not from the geocoder (service unreachable during the check)',
    'Skyway fares after 1 Nov 2026',
  ],
  consultate: 'Consulted on 2 Dec 2026. Huts, buses and lifts change every season: always check the official source before paying.',
  fonti: [
    ...fontiFrancia,
    { id: 'vs-che', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), Switzerland country page (updated 19 Aug 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/CHE.json' },
    { id: 'osrm-foot', titolo: 'OSRM pedestrian router on OpenStreetMap (FOSSGIS)', url: 'https://routing.openstreetmap.de' },
    { id: 'tmb-apertura', titolo: 'Tour du Mont-Blanc, opening of 2027 bookings', url: 'https://www2.montourdumontblanc.com/en/actualites/when-refuge-bookings-open-for-the-season' },
    { id: 'tmb-mottets', titolo: 'Tour du Mont-Blanc, Refuge des Mottets', url: 'https://www2.montourdumontblanc.com/en/refuges/refuge-des-mottets' },
    { id: 'tmb-balme', titolo: 'Tour du Mont-Blanc, Refuge de la Balme', url: 'https://montourdumontblanc.com/en/refuges/refuge-de-la-balme' },
    { id: 'croix-bonhomme', titolo: 'FFRandonnée, closure of the Refuge de la Croix du Bonhomme', url: 'https://www.ffrandonnee.fr/s-informer/actualites/le-refuge-de-la-croix-du-bonhomme-bientot-ferme-pour-travaux-de-renovation' },
    { id: 'ffcam-cb', titolo: 'FFCAM, renovation of the Croix du Bonhomme', url: 'https://don.ffcam.fr/en/renovation-of-the-croix-du-bonhomme-mountain-hut-ffcam/' },
    { id: 'alltrails-2027', titolo: 'AllTrails, what may change on the TMB in 2027', url: 'https://www.alltrails.com/blog/planning-to-hike-the-tour-du-mont-blanc-in-2027-heres-what-might-change-and-why' },
    { id: 'refuges-info', titolo: 'Refuges.info, Rifugio Walter Bonatti', url: 'https://www.refuges.info/point/6905' },
    { id: 'bonatti', titolo: 'Rifugio Walter Bonatti, official website', url: 'https://www.rifugiobonatti.it/en/' },
    { id: 'skyway', titolo: 'Skyway Monte Bianco, fares', url: 'https://montebianco.skiperformance.com/en/support/prices' },
    { id: 'aiguille', titolo: 'Montblanc Natural Resort, Aiguille du Midi', url: 'https://aiguilledumidi.montblancnaturalresort.com/' },
    { id: 'arriva', titolo: 'Arriva Valle d\'Aosta, Courmayeur Mont Blanc', url: 'https://aosta.arriva.it/en/?p=19582' },
    { id: 'tmr-271', titolo: 'TMR, timetable of line 12.271 Orsières-Champex', url: 'https://tp-info.ch/sites/default/files/fap/2023/pdf/12.271.pdf' },
    { id: 'tmr-forclaz', titolo: 'TMR, summer 2026 bus timetable Forclaz-Finhaut', url: 'https://www.tmrsa.ch/app/uploads/2026/05/flyerA4_horaire_bus_ete_2026_forclaz_finhaut.pdf' },
    { id: 'trient-bus', titolo: 'Vallée du Trient, Trient bus and shuttle', url: 'https://valleedutrient.ch/fr/bus-et-navette-de-trient-fp457' },
    { id: 'carte-hote', titolo: 'Chamonix, guest card', url: 'https://en.chamonix.com/la-carte-d-hote' },
    { id: 'ohm', titolo: 'Chamonix, Office de Haute Montagne', url: 'https://en.chamonix.com/infos-et-services/offices-de-tourisme/office-de-haute-montagne' },
    { id: 'ffme-secours', titolo: 'FFME, how mountain rescue is organised', url: 'https://www.ffme.fr/wp-content/uploads/2019/06/organisation-secours.pdf' },
    { id: 'chamonix-secours', titolo: 'Municipality of Chamonix, free mountain rescue (2025)', url: 'https://www.chamonix.fr/wp-content/uploads/2025/03/cp-beauvau-de-la-securite-civile-le-maire-de-chamonix-appelle-a-maintenir-la-gratuite-des-secours-en-montagne.pdf' },
    { id: 'vda-ticket', titolo: 'Montagna.tv, who pays for mountain rescue', url: 'https://www.montagna.tv/223952/sempre-piu-interventi-del-soccorso-alpino-ma-chi-paga/' },
    { id: 'vda-112', titolo: 'Piedmont Region, NUE 112 (control room shared with the Aosta Valley)', url: 'https://www.regione.piemonte.it/web/temi/sanita/accesso-ai-servizi-sanitari/numero-emergenza-unico-europeo-112' },
    { id: 'rega', titolo: 'Rega, patron membership rules', url: 'https://www.rega.ch/fileadmin/seiteninhalt/3_Rega-Goenner/1_Goenner_werden/Rega_Goennerbestimmungen_2022_IT.pdf' },
    { id: 'bazg-franchigia', titolo: 'FOCBS (Swiss customs), CHF 150 value allowance', url: 'https://www.bazg.admin.ch/it/imposta-sul-valore-aggiunto-limite-di-franchigia-secondo-il-valore-di-150-franchi' },
    { id: 'adm', titolo: 'Agenzia Dogane e Monopoli (Italian Customs Agency), traveller\'s customs charter', url: 'https://www.adm.gov.it/portale/carta-doganale-viaggiatore' },
    { id: 'cambio', titolo: 'Frankfurter (ECB data), EUR/CHF on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=CHF' },
    { id: 'hop-chamonix', titolo: 'Office de tourisme de Chamonix, Hôpitaux du Mont-Blanc', url: 'https://en.chamonix.com/plan-my-stay/usual-information-services/health-emergencies/hopitaux-du-mont-blanc-chamonix' },
    { id: 'ausl-vda', titolo: 'AUSL Valle d\'Aosta (Aosta Valley health authority), MECAU service charter', url: 'https://www.ausl.vda.it/Media/AUSL/Hierarchy/7/720/18_CARTA_DEI_SERVIZI_MECAU_REV_OTT_2025.pdf' },
    { id: 'vs-urgences', titolo: 'Canton of Valais, emergencies', url: 'https://vs.ch/urgences' },
    { id: 'martigny-h', titolo: 'OneDoc, Hôpital de Martigny', url: 'https://www.onedoc.ch/en/hospital/martigny/eszn/hopital-du-valais-hopital-de-martigny-chvr' },
  ],
}
