import type { Guida } from '@/content/guide/types'
import {
  ambasciataParigi, consolati, fontiFrancia, frasarioFrancese, linguaFrancese, numeriFrancese,
  numeriFrancia, primaDiPartireFrancia, valigiaDocumentiFrancia,
} from './francia-comune'

/**
 * English translation of src/content/guide/settimana-bianca-francia.ts.
 *
 * PDF guide «A ski week in France». Story from src/content/viaggi/46-settimana-bianca-francia.md
 * and src/content/viaggi-dati/settimana-bianca-francia.ts. The markdown is a draft: ski area,
 * accommodation and dates are not confirmed, so the story is impersonal; the only first-person
 * part is Rick's way of skiing, which the trip gives as his own. For the map and the legs the
 * example base is in the Three Valleys (Val Thorens), with Paradiski and Tignes-Val d'Isère as
 * alternatives. Country blocks from ./francia-comune.ts. Prices, timetables and rules rechecked
 * on 2 Dec 2026. Coordinates: Base Adresse Nationale and OpenStreetMap. Times: OSRM on
 * OpenStreetMap, free-flowing traffic.
 */

export const guidaSettimanaBiancaFrancia: Guida = {
  slug: 'settimana-bianca-francia',
  tripSlug: 'settimana-bianca-francia',
  paese: 'France',
  titolo: 'A ski week in France',
  sottotitolo: 'Saturday to Saturday on a big high-altitude ski area, with a day in Chamonix: lift passes, ski hire, insurance and the rules of the pistes.',
  autore: 'Rick',
  verificatoAl: 'December 2026',
  intro: [
    'Seven days and six nights with friends, a self-catering apartment at the foot of the pistes. A big linked ski area (the Three Valleys, Paradiski or Tignes-Val d\'Isère), a day at the Aiguille du Midi and half a day off-piste with a guide.',
    'The story is on the website. Here you will find the 2026/27 lift pass prices, how Carré Neige insurance works, what a rescue on the pistes costs, the rules of conduct on skis, the calendar of French school holidays, transfers from Geneva and useful numbers.',
    'My way of skiing, here as everywhere: up as soon as the lifts open, a quick snack mid-morning, then keep going until two or half past, and stop at a mountain hut. You have lunch when there are fewer people, and in the afternoon, when the pistes are more cut up, you have already had your fill.',
  ],
  cosaInPiu: [
    '2026/27 six-day lift passes in the three big ski areas, with the maths of a week pass against day passes',
    'Carré Neige: what it covers and what a rescue costs without insurance',
    'The ten rules for skiers and the Météo-France avalanche bulletin',
    'Dates of the 2027 French winter school holidays by zone',
    'Aiguille du Midi: winter opening hours, price and closures',
    'Shuttles from Geneva, the Loi Montagne rules for cars, hospitals and mountain rescue',
  ],
  tappe: [
    { nome: 'Geneva airport', gps: [46.2381, 6.109], giorno: 'Day 1, Day 7', etichetta: 'sinistra' },
    { nome: 'Albertville', gps: [45.671, 6.39677], giorno: 'Day 1, Day 4', etichetta: 'sinistra' },
    { nome: 'Moûtiers', gps: [45.48627, 6.53128], giorno: 'Day 1', etichetta: 'sinistra' },
    { nome: 'Val Thorens (Three Valleys)', gps: [45.2982, 6.58111], giorno: 'Days 1-7', etichetta: 'sotto' },
    { nome: 'Bourg-Saint-Maurice (Paradiski)', gps: [45.61863, 6.77107], giorno: 'alternative', etichetta: 'destra' },
    { nome: 'Tignes', gps: [45.49388, 6.92729], giorno: 'alternative', etichetta: 'destra' },
    { nome: 'Chamonix', gps: [45.91834, 6.86991], giorno: 'Day 4', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrival',
      paginaSito: '/destinazioni/francia/sciare-in-francia',
      racconto:
        'Arrival day has a set order. First the ski hire, booked online, so skis and boots are ready; then the keys to the apartment, usually handed over from the afternoon; then the big food shop at the resort supermarket, before it closes. If there is light left, a couple of easy pistes near the apartment. On a high-season Saturday the queues in the valley are long: better to set off very early or arrive on the Sunday.',
      tratte: [
        { da: 'Geneva', a: 'Albertville', km: 97, minuti: 108 },
        { da: 'Albertville', a: 'Moûtiers', km: 27, minuti: 25 },
        { da: 'Moûtiers', a: 'Val Thorens', km: 38, minuti: 40 },
      ],
      luoghi: [
        {
          nome: 'Altibus, Geneva airport-Tarentaise shuttles',
          indirizzo: 'Departure from Geneva airport',
          orari: 'Every day from 18 Dec 2026 to 27 Mar 2027. About 2 hours to Moûtiers, 2h45 to Bourg-Saint-Maurice.',
          biglietto: 'From €47, booking online.',
          web: 'altibus.com',
          nota: 'Stops at Moûtiers, Aime, Bourg-Saint-Maurice, Tignes and Val d\'Isère; Albertville on Saturdays only. On Saturdays the shuttles fill up: book.',
          fonti: ['altibus'],
        },
        {
          nome: 'Moûtiers station',
          indirizzo: 'Place de la Gare, 73600 Moûtiers',
          gps: [45.48627, 6.53128],
          nota: 'Hub for the buses to Val Thorens, Méribel and Courchevel.',
          fonti: ['ban'],
        },
      ],
      mangiare: [],
      dormire: 'Self-catering apartment at the foot of the pistes, Saturday to Saturday (resort and name not noted).',
      nota: 'From 1 Nov to 31 Mar in Savoie and Haute-Savoie you need four 3PMSF winter tyres, or snow chains or snow socks on board. At Geneva airport it pays to hire the car on the French side: it is already equipped for snow and you enter France without using the Swiss motorways, which require the vignette.',
      costiNoti: ['Altibus shuttle from €47', 'Carré Neige about €3.50 a day'],
    },
    {
      numero: 2,
      fino: 3,
      titolo: 'Skiing the main ski area',
      racconto:
        'Two full days on the ski area. On the first you stay in your own valley and the nearby sectors, to understand how the lifts link up and which pistes lead back to base. On the second you go far: in the Three Valleys up to the highest pistes of Val Thorens, in Paradiski across the valley with the Vanoise Express, in Tignes-Val d\'Isère on the Grande Motte glacier, above 3,400 metres. Plan the return backwards: first the time of the last lift home, then how far you can go.',
      tratte: [],
      senzaStrada: 'In the resort you do not need the car: you ski from the apartment and free shuttles link the different parts of the resort.',
      luoghi: [
        {
          nome: 'Les 3 Vallées',
          indirizzo: 'Courchevel, Méribel, Les Menuires, Saint-Martin-de-Belleville, Val Thorens, Orelle',
          biglietto: 'Six-day adult lift pass €421 from 19 Dec 2026 (€378.50 from 5 to 18 Dec and from 10 to 18 Apr 2027); ages 18-74.',
          web: 'les3vallees.com',
          gps: [45.2982, 6.58111],
          nota: 'About 600 km of pistes claimed.',
          fonti: ['3v-forfait'],
        },
        {
          nome: 'Paradiski',
          indirizzo: 'La Plagne, Les Arcs, Peisey-Vallandry',
          biglietto: 'Six-day adult lift pass about €412 (given in the trip; official 2026/27 price to be checked).',
          gps: [45.61863, 6.77107],
          nota: 'About 425 km of pistes. Season at La Plagne from 12 Dec 2026 to 24 Apr 2027. The two areas are linked by the Vanoise Express cable car.',
          fonti: ['paradiski', 'laplagne'],
        },
        {
          nome: "Tignes-Val d'Isère",
          indirizzo: "Tignes and Val-d'Isère (Savoie)",
          biglietto: 'Adult lift pass for 6 days\' skiing (valid 7) about €468; day pass €78 in high season.',
          gps: [45.49388, 6.92729],
          nota: 'About 300 km of pistes, Grande Motte glacier above 3,400 m. Season given as 21 Nov 2026 to 2 May 2027.',
          fonti: ['tignes'],
        },
      ],
      mangiare: [],
      dormire: 'Apartment in the resort.',
      nota: 'The classic mistake is to be on the far side of the ski area when the lifts back close: a taxi between valleys is expensive. In strong wind the high lifts and the links between valleys close: check the official app before setting off. East-facing pistes in the morning, west-facing in the afternoon; in fog or flat light, pistes in the trees.',
      costiNoti: ['Six-day lift pass: €421 Three Valleys, about €412 Paradiski, about €468 Tignes-Val d\'Isère'],
    },
    {
      numero: 4,
      titolo: 'Chamonix and the Aiguille du Midi',
      paginaSito: '/esperienze/francia/aiguille-du-midi',
      racconto:
        'A day in Chamonix, setting off early: from the Tarentaise it is two hours by car. The Aiguille du Midi cable car climbs to 3,842 metres and from the terrace Mont Blanc is very close; you feel the altitude straight away. From here starts the Vallée Blanche, some twenty kilometres off-piste on glaciers, only for skiers confident on black runs and only with a mountain guide, who brings rope and equipment and knows the crevasses. You descend towards the Mer de Glace and return on the Montenvers rack railway, or on skis if the snow reaches the town.',
      tratte: [
        { da: 'Val Thorens', a: 'Chamonix', km: 128, minuti: 127 },
        { da: 'Chamonix', a: 'Val Thorens', km: 130, minuti: 129 },
      ],
      luoghi: [
        {
          nome: "Téléphérique de l'Aiguille du Midi",
          indirizzo: "100 place de l'Aiguille du Midi, 74400 Chamonix-Mont-Blanc",
          orari: 'From 19 Dec 2026 to 28 Mar 2027 every day 8:10-16:30; last departure for a return trip at 15:00. Closed for maintenance from 2 Nov to 18 Dec 2026.',
          biglietto: 'Adult return €83. Best to book your time slot online.',
          telefono: '+33 4 50 53 22 75',
          web: 'montblancnaturalresort.com',
          gps: [45.91834, 6.86991],
          fonti: ['aiguille', 'ban'],
        },
        {
          nome: 'Vallée Blanche with the Compagnie des Guides de Chamonix',
          indirizzo: "Maison de la Montagne, 190 place de l'Église, 74400 Chamonix-Mont-Blanc",
          orari: 'Given as 20 Dec 2026 to 1 May 2027, depending on weather and snow.',
          biglietto: 'Group rate per guide: €390 for 1-2 people, €420 for 3-4, €450 for 5-6 (undated listing). Cable car not included.',
          nota: 'Keep one or two days in reserve for bad weather.',
          fonti: ['vallee-blanche'],
        },
        {
          nome: 'Montenvers rack railway',
          indirizzo: '35 place de la Mer de Glace, 74400 Chamonix-Mont-Blanc',
          gps: [45.92264, 6.87532],
          nota: 'For non-skiers: it goes up to the Mer de Glace. Winter price and timetable on the Montenvers website.',
          fonti: ['ban'],
        },
      ],
      mangiare: [],
      dormire: 'Apartment in the resort.',
      costiNoti: ['Aiguille du Midi €83', 'Guide for the Vallée Blanche from €390 per group'],
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Free skiing and half a day off-piste',
      paginaSito: '/esperienze/francia/scialpinismo-francia',
      racconto:
        'Back on the ski area. One afternoon you leave the groomed piste: ski schools and guides\' offices run half-day ski touring outings with hired equipment and snowshoe walks in the woods, suitable for non-skiers too. Off-piste, go only with someone who knows the terrain and with a transceiver, shovel and probe. The last full day is for your favourite sectors: the steep pistes in the morning, with fresh legs, the long scenic ones in the afternoon. In the evening raclette, fondue savoyarde or tartiflette, with Beaufort and Reblochon and an Apremont or a Chignin.',
      tratte: [],
      senzaStrada: 'You ski from the apartment. Guided outings leave from the resort or from a nearby side valley.',
      luoghi: [
        {
          nome: 'Météo-France avalanche bulletin (BERA)',
          indirizzo: 'meteofrance.com, mountain section',
          orari: 'Every day at around 16:00 during the season, valid until the next day.',
          nota: 'European scale from 1 (low) to 5 (very high). Read it before every outing, even with a guide.',
          fonti: ['bera'],
        },
      ],
      mangiare: [],
      dormire: 'Apartment in the resort.',
      nota: 'On Friday evening the resort restaurants fill up: book at lunchtime. Ask the hire shop when the gear is due back, often the evening of the second-to-last day or the morning you leave.',
    },
    {
      numero: 7,
      titolo: 'Last morning and departure',
      racconto:
        'Check-out in the morning, luggage in the car or in the left-luggage room, then one last run in a sector near the apartment, if your lift pass covers the day. Come down in time to return the equipment and have lunch, and leave straight after. On a high-season Saturday the valley road towards Albertville gets jammed for a long time at peak hours: leaving early or after dinner changes the day.',
      tratte: [
        { da: 'Val Thorens', a: 'Geneva', km: 160, minuti: 166 },
      ],
      luoghi: [
        {
          nome: 'Bison Futé',
          indirizzo: 'bison-fute.gouv.fr',
          nota: 'Traffic forecasts for holiday weekends, with the days and hours to avoid.',
          fonti: ['bison'],
        },
      ],
      mangiare: [],
      dormire: 'No overnight stay.',
      nota: 'Fill up in the valley: in the resort fuel costs more.',
    },
  ],
  mappa: {
    percorso: ['Geneva', 'Albertville', 'Moûtiers', 'Val Thorens'],
    ritorno: ['Albertville', 'Chamonix'],
    legenda: 'Solid line: from Geneva to the example base, Val Thorens in the Three Valleys. Dashed line: the day 4 trip to Chamonix, via Albertville. Bourg-Saint-Maurice and Tignes are the alternative bases for Paradiski and Tignes-Val d\'Isère.',
    notaTempi: 'Driving times without traffic (OSRM on OpenStreetMap). On a high-season Saturday in the Tarentaise you can add hours. From Geneva to Bourg-Saint-Maurice 152 km (about 2h40), to Tignes 181 km (about 3h10).',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  pass: {
    nome: 'Six-day lift pass',
    titolo: 'Lift pass: a week or day passes?',
    occhiello: 'The maths in the Three Valleys, 2026/27 season',
    regola: 'The lift pass must cover the whole linked ski area, not just the resort you start from. Bought online and in advance it costs less than at the ticket office; Carré Neige insurance is added when you buy.',
    scenari: [
      { situazione: 'You ski all six days on the ski area', scelta: 'Six-day pass for the whole ski area: €421 against about €505 in day passes.' },
      { situazione: 'You ski only in your own valley or you are a beginner', scelta: 'Pass for the single resort (for example Val Thorens-Orelle): it costs less and you do not pay for kilometres you do not use.' },
      { situazione: 'You ski four days or fewer', scelta: 'Day passes or a shorter pass: compare on the website; on Saturdays the adult day pass online is 20% off.' },
    ],
    calcolo: [
      { voce: 'Six days\' skiing, Three Valleys', senzaPass: 505.2, conPass: 421 },
      { voce: 'Carré Neige, 6 days (approx.)', senzaPass: 21, conPass: 21 },
    ],
    calcoloTitolo: 'The maths on this itinerary (€)',
    esito: 'With six days of skiing the week pass saves about €84 per person. If you go to Chamonix on day 4 there are five days left: 5 day passes cost about €421, the same as the week pass, which however leaves you free to change your mind.',
    fonti: ['3v-forfait', 'altimag', 'carre-neige-tarif'],
  },
  primaDiPartire: [
    {
      titolo: 'When and which week',
      righe: [
        { voce: 'Season', valore: 'January to March; March has more daylight and often good snow high up.' },
        { voce: '2027 school holidays', valore: 'Winter holidays staggered across three zones: zone C from 6 to 22 Feb, zone A from 13 Feb to 1 Mar, zone B from 20 Feb to 8 Mar (zone B has different dates in some sources). In those weeks prices peak and pistes are full.', fonti: ['vacanze'] },
        { voce: 'Saturday', valore: 'Every week changes over on the same day: long queues in the Tarentaise. Set off very early or travel on Sunday.', fonti: ['bison'] },
        { voce: 'Booking', valore: 'Lift pass online, ski hire online, the shuttle from Geneva as soon as sales open (autumn).', fonti: ['altibus'] },
      ],
    },
    {
      titolo: 'Lift pass, ski hire, insurance',
      righe: [
        { voce: 'Six-day lift pass 2026/27', valore: 'Three Valleys €421 (official); Paradiski about €412; Tignes-Val d\'Isère about €468 (6 days\' skiing out of 7). The last two to be checked on the ski area\'s website.', fonti: ['3v-forfait', 'tignes'] },
        { voce: 'Carré Neige', valore: 'Insurance sold with the lift pass, about €3.50 a day in the 2025/26 season (2026/27 price at the ticket office). It covers rescue costs on the pistes and ambulance transport, and refunds unused lift pass days and lessons. The Intégral version adds cancellation. Claims must be filed online within 15 days.', fonti: ['carre-neige', 'carre-neige-tarif'] },
        { voce: 'Why you need it', valore: 'In France municipalities can recover the cost of rescues on the pistes. Average costs given by Carré Neige: about €475 for the rescue, €238 for the ambulance, €3,780 for the helicopter.', fonti: ['carre-neige', 'cgct'] },
        { voce: 'Travel insurance', valore: 'Carré Neige does not cover hospital medical costs. You also need a policy with medical costs and repatriation that includes skiing: the EHIC/TEAM leaves 20% for you to pay.', fonti: ['vs-fra'] },
        { voce: 'Ski hire', valore: 'Booked online it costs less and the boot fitting takes a few minutes. Full set roughly €25-45 a day depending on the range. Helmets for hire for adults too.' },
      ],
    },
    {
      titolo: 'On the pistes: rules and safety',
      righe: [
        { voce: 'The ten FIS rules', valore: 'Respect for others; speed and line suited to the piste and to your ability; the skier below has priority; overtake at a sufficient distance; look uphill before starting or joining a piste; do not stop in narrow places or where visibility is poor; climb or walk down at the side of the piste; respect the signs; give assistance; in case of an accident, give your details.', fonti: ['fis'] },
        { voce: 'Piste colours', valore: 'In France there are four: green (the easiest), blue, red, black.' },
        { voce: 'Piste rescue', valore: 'On the pistes the resort\'s pisteurs-secouristes respond. Call the number printed on the lift pass or the piste map, or 112, and give the name of the piste and the number of the nearest marker pole.', fonti: ['sp-urgences'] },
        { voce: 'Off-piste', valore: 'It is neither groomed nor patrolled. Only with a guide or with someone who knows the terrain, always with a transceiver, shovel and probe, and after reading the avalanche bulletin.', fonti: ['bera'] },
        { voce: 'Helmet', valore: 'Recommended for everyone, children in particular.' },
      ],
    },
    {
      titolo: 'Arriving from Geneva',
      righe: [
        { voce: 'Document', valore: 'Switzerland is in the Schengen area: for Italian citizens an ID card valid for travel abroad is enough.' },
        { voce: 'French sector', valore: 'The airport has a French sector: if you hire a car there it has French plates and snow equipment, and you leave towards France without Swiss motorways.' },
        { voce: 'Francs', valore: 'In the Swiss sector you pay in francs or by card. €1 = CHF 0.9223 (ECB, 2 Dec 2026).', fonti: ['cambio-chf'] },
        { voce: 'Shuttles', valore: 'Altibus to Moûtiers, Aime and Bourg-Saint-Maurice from €47; shared shuttles to Chamonix about €30-50 per person, private transfer about €200-270 per vehicle (estimates from the trip).', fonti: ['altibus'] },
        { voce: 'Alternatives', valore: 'Lyon and Turin airports; trains to Moûtiers and Bourg-Saint-Maurice.' },
      ],
    },
    ...primaDiPartireFrancia(true),
  ],
  emergenze: {
    numeri: [
      ...numeriFrancia,
      { voce: 'PGHM Chamonix, high-mountain rescue', valore: '+33 4 50 53 16 89', fonti: ['chamonix-numeri'] },
      { voce: 'Piste rescue', valore: 'Resort number on the lift pass or the piste map; otherwise 112', fonti: ['sp-urgences'] },
    ],
    ambasciata: [consolati.lione, ambasciataParigi],
    ospedali: [
      {
        nome: "Centre hospitalier Albertville-Moûtiers",
        cosa: 'A&E (emergency department) in Albertville and Moûtiers, the closest to the Three Valleys',
        indirizzo: '253 rue Pierre de Coubertin, 73200 Albertville',
        telefono: '+33 4 79 89 55 55 (switchboard)',
        gps: [45.66896, 6.36912],
        stato: 'ufficiale',
        fonti: ['cham', 'ban'],
      },
      {
        nome: 'Hôpitaux du Pays du Mont-Blanc, Chamonix site',
        cosa: 'A&E during the winter season',
        indirizzo: '509 route des Pèlerins, 74400 Chamonix-Mont-Blanc',
        telefono: '+33 4 50 53 84 00 (switchboard)',
        gps: [45.91444, 6.86196],
        stato: 'ufficiale',
        avviso: 'The Chamonix A&E closes out of season (closed until 18 Dec 2026); then the nearest is Sallanches.',
        fonti: ['hpmb'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Ski areas, lifts, guides',
      voci: [
        { nome: 'Les 3 Vallées', cosa: 'Lift passes online', web: 'les3vallees.com', stato: 'ufficiale', fonti: ['3v-forfait'] },
        { nome: 'Skipass La Plagne / Paradiski', cosa: 'Lift passes and prices', web: 'skipass-laplagne.com', stato: 'ufficiale', fonti: ['laplagne'] },
        { nome: 'Compagnie du Mont-Blanc, Aiguille du Midi', cosa: 'Timed tickets', telefono: '+33 4 50 53 22 75', web: 'montblancnaturalresort.com', stato: 'ufficiale', fonti: ['aiguille'] },
        { nome: 'Compagnie des Guides de Chamonix', cosa: 'Vallée Blanche, ski touring', indirizzo: "190 place de l'Église, 74400 Chamonix-Mont-Blanc", stato: 'non-provato', fonti: ['vallee-blanche'] },
        { nome: 'Office de tourisme de Chamonix', cosa: 'Information, Maison de la Montagne opposite', indirizzo: "85 place du Triangle de l'Amitié, 74400 Chamonix-Mont-Blanc", telefono: '+33 4 50 53 00 24', web: 'chamonix.com', stato: 'ufficiale', fonti: ['chamonix-numeri'] },
        { nome: 'Office de Haute Montagne (OHM)', cosa: 'Conditions of high-mountain routes', telefono: '+33 4 50 53 22 08', stato: 'ufficiale', fonti: ['chamonix-numeri'] },
      ],
    },
    {
      gruppo: 'Transport and weather',
      voci: [
        { nome: 'Altibus', cosa: 'Geneva-Tarentaise shuttles', web: 'altibus.com', stato: 'non-provato', fonti: ['altibus'] },
        { nome: 'Bison Futé', cosa: 'Traffic and days to avoid', web: 'bison-fute.gouv.fr', stato: 'ufficiale', fonti: ['bison'] },
        { nome: 'Météo-France montagne', cosa: 'Avalanche bulletin', web: 'meteofrance.com', stato: 'ufficiale', fonti: ['bera'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Flight to Geneva' },
      { voce: 'Altibus shuttle, return', costo: 'from €94', nota: 'from €47 each way' },
      { voce: 'Self-catering apartment, 6 nights' },
      { voce: 'Six-day lift pass, Three Valleys', costo: '€421' },
      { voce: 'Carré Neige, 6 days', costo: 'about €21' },
      { voce: 'Ski and boot hire, 6 days', costo: 'about €150-270', nota: 'estimate based on €25-45 a day' },
      { voce: 'Aiguille du Midi', costo: '€83' },
      { voce: 'Vallée Blanche with a guide', costo: 'from €390 per group', nota: 'plus cable car' },
      { voce: 'Half day of ski touring', nota: 'a few tens of euros in a group' },
      { voce: 'Groceries and dinners', nota: 'raclette and fondue a few tens of euros a head, wine excluded' },
    ],
    nota: 'Prices checked on 2 Dec 2026 on the official websites, except where stated. The empty rows are for you to fill in: the trip does not record the costs.',
    cambio: 'Reference rate: €1 = CHF 0.9223 (ECB, 2 Dec 2026). In France you pay in euros.',
    cambioFonti: ['cambio-chf'],
  },
  valigia: [
    valigiaDocumentiFrancia,
    { gruppo: 'On the snow', voci: ['Ski jacket and trousers', 'Thermal base layer and fleece', 'Gloves, plus a spare pair', 'Goggles and sunglasses', 'Helmet (or hire one)', 'High-factor sun cream and lip balm', 'Small backpack with water and a snack', 'Paper piste map'] },
    { gruppo: 'Off-piste', voci: ['Transceiver, shovel and probe (available for hire)', 'Avalanche bulletin read the evening before'] },
    { gruppo: 'Car and apartment', voci: ['Driving licence', '3PMSF tyres or snow chains', 'Hi-vis vest and warning triangle', 'Slippers and swimsuit for the pool or spa', 'Power bank: the cold drains your phone'] },
  ],
  lingua: linguaFrancese,
  frasario: [
    ...frasarioFrancese,
    {
      gruppo: 'On the pistes and at the hire shop',
      frasi: [
        { it: 'A six-day lift pass', loc: 'õ forfè sis jur', scritto: 'Un forfait six jours' },
        { it: 'With Carré Neige insurance', loc: 'avèk l\'asürãs kare nej', scritto: 'Avec l\'assurance Carré Neige' },
        { it: 'I would like to hire skis and boots', loc: 'je vudrè luè dè ski e dè shosür', scritto: 'Je voudrais louer des skis et des chaussures' },
        { it: 'What is your shoe size?', loc: 'vu fet dü kõbiẽ?', scritto: 'Vous faites du combien ?' },
        { it: 'Is the piste open / closed?', loc: 'la pist è uvert / ferme?', scritto: 'La piste est ouverte / fermée ?' },
        { it: 'What time is the last lift?', loc: 'a kel ör è la dernièr römõté?', scritto: 'À quelle heure est la dernière remontée ?' },
        { it: 'Someone is injured on the piste', loc: 'il i a õ blesé sür la pist', scritto: 'Il y a un blessé sur la piste' },
        { it: 'Green, blue, red, black piste', loc: 'vert, blö, ruj, nuàr', scritto: 'Verte, bleue, rouge, noire' },
      ],
    },
  ],
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/settimana-bianca-francia' },
    { titolo: 'Skiing in France, the card', path: '/destinazioni/francia/sciare-in-francia' },
    { titolo: 'The French mountains', path: '/destinazioni/francia/montagne-francesi' },
    { titolo: 'The Aiguille du Midi', path: '/esperienze/francia/aiguille-du-midi' },
    { titolo: 'The Vallée Blanche', path: '/esperienze/francia/vallee-blanche' },
    { titolo: 'Ski touring in France', path: '/esperienze/francia/scialpinismo-francia' },
    { titolo: 'The Mer de Glace', path: '/esperienze/francia/mer-de-glace' },
  ],
  nonVerificato: [
    'Ski area chosen, resort, apartment and restaurants: not noted on the trip',
    'Official 2026/27 lift pass prices for Paradiski and Tignes-Val d\'Isère (figures from consistent secondary sources)',
    '2026/27 price of Carré Neige (€3.50 a day is the 2025/26 rate at several resorts)',
    'Dates of zone B for the 2027 winter holidays (secondary sources disagree)',
    'Prices of ski hire and of shared shuttles to Chamonix',
    '2026/27 rate for the Vallée Blanche with the Compagnie des Guides (undated tourist office listing) and the Compagnie\'s phone number',
    'Winter price and timetable of the Montenvers rack railway',
    'Winter opening hours of the Chamonix A&E',
  ],
  consultate: 'Consulted on 2 Dec 2026. Always check the official website before paying.',
  fonti: [
    ...fontiFrancia,
    { id: '3v-forfait', titolo: 'Les 3 Vallées, six-day adult lift pass 2026/27', url: 'https://www.les3vallees.com/en/ski-pass/solo-pass/' },
    { id: 'altimag', titolo: 'Alti-Mag, Northern Alps lift pass prices 2026/27 (Three Valleys day pass €84.20)', url: 'https://www.alti-mag.com/tarifs-forfaits-de-ski/tarifs-forfaits-ski-alpes/tarifs-forfaits-ski-alpes-du-nord' },
    { id: 'paradiski', titolo: 'Ski Planet, six-day Paradiski lift pass 2026/27 (reseller)', url: 'https://www.ski-planet.com/fr/forfait-ski.html?p=2' },
    { id: 'laplagne', titolo: 'Skipass La Plagne, prices and season dates', url: 'https://www.skipass-laplagne.com/en/tarifs-publics' },
    { id: 'tignes', titolo: "Guide-ski, Tignes-Val d'Isère 2026/27 (lift pass and dates)", url: 'https://guide-ski.fr/?p=554' },
    { id: 'carre-neige', titolo: 'Carré Neige, cover and average rescue costs', url: 'https://www.carreneige.com/' },
    { id: 'carre-neige-tarif', titolo: 'Sybelles, 2025/26 prices with Carré Neige at €3.50 a day', url: 'https://www.saintsorlindarves.com/en/skiing-sliding/forfaits-de-ski/sybelles-pass' },
    { id: 'cgct', titolo: 'French Senate, recovery of the cost of rescues on the pistes (CGCT art. L2331-4)', url: 'https://www.senat.fr/questions/base/2025/qSEQ250203383.html' },
    { id: 'fis', titolo: 'FIS, rules for the conduct of skiers', url: 'https://www.fis-ski.com/en/inside-fis/document-library/rules-for-conduct' },
    { id: 'bera', titolo: 'Météo-France, avalanches: how to stay informed (BERA)', url: 'https://meteofrance.com/vigilance-et-securite/avalanche-quels-dangers-comment-reagir-et-sinformer' },
    { id: 'vacanze', titolo: 'Franceinfo, 2026-2027 school holiday calendar', url: 'https://www.franceinfo.fr/societe/education/scolarite/calendrier-des-vacances-scolaires/calendrier-2026-2027-en-france-metropolitaine/' },
    { id: 'altibus', titolo: 'Altibus, Geneva airport-Tarentaise shuttles', url: 'https://www.altibus.com/en/arriving-by-plane/alpskibus-shuttles/' },
    { id: 'aiguille', titolo: 'Chamonix Tourisme, Aiguille du Midi cable car (2026/27 hours and price)', url: 'https://en.chamonix.com/objet/156953' },
    { id: 'vallee-blanche', titolo: 'Chamonix Tourisme, Vallée Blanche with the Compagnie des Guides', url: 'https://en.chamonix.com/sports-activities-from-our-partners/vallee-blanche-descent-compagnie-des-guides-de-chamonix' },
    { id: 'chamonix-numeri', titolo: 'Chamonix Tourisme, tourist office and useful numbers', url: 'https://en.chamonix.com/usual-information-services/tourist-office' },
    { id: 'hpmb', titolo: 'Chamonix Tourisme, Hôpitaux du Mont-Blanc, Chamonix site', url: 'https://en.chamonix.com/plan-my-stay/usual-information-services/health-emergencies/hopitaux-du-mont-blanc-chamonix' },
    { id: 'cham', titolo: 'Hopital.fr, Centre hospitalier intercommunal Albertville-Moûtiers', url: 'https://www.hopital.fr/index.php/annuaire-siege/centre-hospitalier-intercommunal-d-albertville-moutiers,2009' },
    { id: 'bison', titolo: 'Bison Futé, traffic forecasts', url: 'https://www.bison-fute.gouv.fr/' },
    { id: 'cambio-chf', titolo: 'Frankfurter (ECB data), EUR/CHF on 2 Dec 2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=CHF' },
  ],
}
