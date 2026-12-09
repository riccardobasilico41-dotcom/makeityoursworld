import type { Guida } from '@/content/guide/types'
import {
  ambasciataParigi, consolati, fontiFrancia, frasarioFrancese, linguaFrancese, numeriFrancese,
  numeriFrancia, primaDiPartireFrancia, valigiaDocumentiFrancia,
} from './francia-comune'

/**
 * PDF guide «Paris in 5 days», English translation of src/content/guide/parigi-5-giorni.ts.
 * Story from src/content/viaggi/40-parigi-5-giorni.md and src/content/viaggi-dati/parigi-5-giorni.ts.
 * Opening hours and prices checked on 2 Nov 2026 on the official websites of the monuments
 * (listed in `fonti`). Some websites (Orsay, Orangerie, Eiffel Tower, RATP) could not be read
 * automatically: there the guide points to the source instead of printing figures.
 * Coordinates: Base Adresse Nationale. Times: OSRM, free-flowing traffic.
 */

export const guidaParigi: Guida = {
  slug: 'parigi-5-giorni',
  tripSlug: 'parigi-5-giorni',
  paese: 'France',
  titolo: 'Paris',
  sottotitolo: 'Five days, one big museum a day, Montmartre at dawn and Versailles. With the three-day version.',
  autore: 'Rick',
  verificatoAl: 'November 2026',
  intro: [
    'Five days in Paris with friends, by metro and on foot, with one rule: one big museum a day, never two. We stayed between the Marais and the Latin Quarter.',
    'The story is on the website. Here you will find addresses, opening hours, tickets and closing days for every stop, the bookings to make before you leave, useful numbers and a minimal phrasebook.',
    'I double-checked the official websites in November 2026. The Louvre has different prices for visitors from outside the European Economic Area, and Versailles always requires a time slot: book from home.',
  ],
  cosaInPiu: [
    'A page for each day with addresses, opening hours, closing days and tickets',
    'The bookings to make before you leave: Louvre, Versailles, Catacombs',
    'Closing days cross-checked, to build the plan without finding doors shut',
    'Emergency numbers, Consulate and Embassy of Italy in Paris',
    'Packing list and French phrasebook with pronunciation',
  ],
  tappe: [
    { nome: 'Sainte-Chapelle', gps: [48.85465, 2.34494], giorno: 'Day 1', etichetta: 'sotto' },
    { nome: 'Marais', gps: [48.85533, 2.36552], giorno: 'Day 1', etichetta: 'destra' },
    { nome: 'Louvre', gps: [48.86115, 2.33803], giorno: 'Day 2', etichetta: 'sopra' },
    { nome: 'Orsay', gps: [48.86038, 2.32513], giorno: 'Day 3', etichetta: 'sotto' },
    { nome: 'Eiffel Tower', gps: [48.85882, 2.2946], giorno: 'Day 3', etichetta: 'sinistra' },
    { nome: 'Montmartre', gps: [48.88709, 2.34342], giorno: 'Day 4', etichetta: 'sopra' },
    { nome: 'Père-Lachaise', gps: [48.85979, 2.39084], giorno: 'Day 5', etichetta: 'destra' },
    { nome: 'Catacombs', gps: [48.83398, 2.33251], giorno: 'Day 5', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Île de la Cité and the Marais',
      paginaSito: '/esperienze/francia/sainte-chapelle',
      racconto:
        'In the morning the Sainte-Chapelle, only worth doing in sunshine, then Notre-Dame. Lunch in the Latin Quarter. The afternoon in the Marais: Place des Vosges, the Musée Picasso in the Hôtel Salé and the narrow streets of the 3rd and 4th arrondissements. In the evening Saint-Germain or the Marais again.',
      tratte: [],
      senzaStrada: 'On foot: from the Sainte-Chapelle to Place des Vosges is about 2 km.',
      luoghi: [
        {
          nome: 'Sainte-Chapelle',
          indirizzo: '10 boulevard du Palais, 75001 Paris',
          biglietto: '€22; free under 26 (EU residents)',
          web: 'sainte-chapelle.fr',
          gps: [48.85465, 2.34494],
          nota: 'Opening hours on the Centre des monuments nationaux website. The stained glass only works in sunshine: if the sky is overcast, move the visit to another day.',
          fonti: ['sainte-chapelle', 'ban'],
        },
        {
          nome: 'Musée national Picasso-Paris (Hôtel Salé)',
          indirizzo: '5 rue de Thorigny, 75003 Paris',
          orari: 'Tuesday to Sunday 9:30-18, last entry 17:15. Closed on Mondays and on 1/1, 1/5, 25/12',
          biglietto: '€16; free on the first Sunday of the month',
          telefono: '+33 1 85 56 00 36',
          web: 'museepicassoparis.fr',
          gps: [48.8596, 2.36252],
          fonti: ['picasso-paris', 'ban'],
        },
        {
          nome: 'Notre-Dame de Paris',
          indirizzo: '6 parvis Notre-Dame, place Jean-Paul II, 75004 Paris',
          web: 'notredamedeparis.fr',
          gps: [48.85299, 2.3489],
          nota: 'Visiting hours and time-slot booking (optional) on the official website.',
          fonti: ['ban'],
        },
      ],
      mangiare: [],
      dormire: 'Marais or Latin Quarter (name of the accommodation not noted down).',
    },
    {
      numero: 2,
      titolo: 'The Louvre',
      paginaSito: '/esperienze/francia/louvre-strategia',
      racconto:
        'A day at the Louvre with a strategy decided the evening before: two or three wings and ten works, no more. The Winged Victory of Samothrace on the Daru staircase, the Egyptian and Mesopotamian antiquities, the basement with the foundations of the medieval castle. In the afternoon the Tuileries or the Jeu de Paume.',
      tratte: [],
      senzaStrada: 'By metro (line 1, Palais Royal-Musée du Louvre stop) or on foot from the Marais.',
      luoghi: [
        {
          nome: 'Musée du Louvre',
          indirizzo: 'Rue de Rivoli, 75001 Paris (Pyramid entrance)',
          orari: 'Closed on Tuesdays. Monday, Thursday, Saturday and Sunday 9-18; Wednesday and Friday 9-21. Last entry one hour before closing.',
          biglietto: '€22 for visitors from the European Economic Area, €32 for everyone else. Free under 18 and for EEA residents under 26. Audio guide €6',
          web: 'louvre.fr',
          gps: [48.86115, 2.33803],
          nota: 'Book the time slot even if you get in free. From 17 Oct to 1 Nov 2026 booking was compulsory for everyone.',
          fonti: ['louvre'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation.',
    },
    {
      numero: 3,
      titolo: 'Orsay, Orangerie and the Eiffel Tower',
      racconto:
        'In the morning the Musée d\'Orsay, with the Impressionists on the top floor. Lunch nearby, then the Orangerie with the two oval rooms of the Water Lilies. In the afternoon towards the Eiffel Tower, to be looked at from the Trocadéro or the Champ de Mars: there is no need to go up, the one thing missing from the view is the tower itself.',
      tratte: [],
      senzaStrada: 'On foot: Orsay and the Orangerie are on opposite banks of the Seine, a quarter of an hour apart; from there to the Eiffel Tower is about 3 km.',
      luoghi: [
        {
          nome: 'Musée d\'Orsay',
          indirizzo: '1 rue de la Légion d\'Honneur, 75007 Paris',
          web: 'musee-orsay.fr',
          gps: [48.86038, 2.32513],
          nota: 'Opening hours, weekly closing day and prices on the official website (could not be read automatically in November 2026). Book your entry.',
          fonti: ['ban'],
        },
        {
          nome: 'Musée de l\'Orangerie',
          indirizzo: 'Jardin des Tuileries, place de la Concorde side, 75001 Paris',
          web: 'musee-orangerie.fr',
          nota: 'Opening hours and prices on the official website (not checked).',
          fonti: [],
        },
        {
          nome: 'Eiffel Tower',
          indirizzo: '5 avenue Anatole France, 75007 Paris',
          web: 'toureiffel.paris',
          gps: [48.85882, 2.2946],
          nota: 'If you want to go up, buy on the official website; prices not checked.',
          fonti: ['ban'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation.',
    },
    {
      numero: 4,
      titolo: 'Montmartre at dawn and Versailles',
      paginaSito: '/esperienze/francia/montmartre-alba',
      racconto:
        'Dawn in Montmartre: the Sacré-Cœur at seven, then Rue de l\'Abreuvoir and the Clos Montmartre, away from Place du Tertre. Then the train to Versailles: the Hall of Mirrors and the Hameau de la Reine, the least visited part.',
      tratte: [{ da: 'Central Paris', a: 'Versailles, Place d\'Armes', km: 23, minuti: 36, mezzo: 'RER C (time estimated by road)' }],
      luoghi: [
        {
          nome: 'Sacré-Cœur Basilica',
          indirizzo: '35 rue du Chevalier de la Barre, 75018 Paris',
          orari: 'Daily 6:30-22:30',
          biglietto: 'Free entry to the basilica; the climb to the dome is a separate visit',
          web: 'sacre-coeur-montmartre.com',
          gps: [48.88709, 2.34342],
          fonti: ['sacre-coeur', 'ban'],
        },
        {
          nome: 'Château de Versailles',
          indirizzo: 'Place d\'Armes, 78000 Versailles',
          orari: 'Palace 9-18:30 (in winter possibly until 17:30), Trianon 12-18:30, gardens 7-20:30. Closed on Mondays and on 25/12, 1/1, 1/5.',
          biglietto: 'Time slot compulsory for everyone, including those who get in free. 2026 prices on the website',
          web: 'chateauversailles.fr',
          gps: [48.80389, 2.12385],
          fonti: ['versailles-orari', 'versailles-biglietti', 'ban'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation.',
    },
    {
      numero: 5,
      titolo: 'Neighbourhoods and the last day',
      paginaSito: '/esperienze/francia/pere-lachaise',
      racconto:
        'In the morning Père-Lachaise with the map in hand: the famous graves and above all the park, with the Mur des Fédérés. In the afternoon you choose between Canal Saint-Martin, Belleville or the Catacombs, which have to be booked by time slot. The last evening in a neighbourhood bistro far from the monuments.',
      tratte: [],
      senzaStrada: 'By metro: Père-Lachaise (lines 2 and 3), Denfert-Rochereau for the Catacombs.',
      luoghi: [
        {
          nome: 'Père-Lachaise Cemetery',
          indirizzo: '16 rue du Repos, 75020 Paris (main entrance on boulevard de Ménilmontant)',
          gps: [48.85979, 2.39084],
          fonti: ['ban'],
        },
        {
          nome: 'Catacombs of Paris',
          indirizzo: '1 avenue du Colonel Henri Rol-Tanguy, 75014 Paris',
          orari: 'Tuesday to Sunday 9:45-20:30, last entry 19:30. Closed on Mondays',
          biglietto: '€31 (reduced €25), audio guide included; ages 8-17 €15; free up to age 7',
          web: 'catacombes.paris.fr',
          gps: [48.83398, 2.33251],
          fonti: ['catacombe', 'ban'],
        },
      ],
      mangiare: [],
      dormire: 'Same accommodation.',
    },
  ],
  mappa: {
    percorso: ['Sainte-Chapelle', 'Marais', 'Louvre', 'Orsay', 'Eiffel Tower', 'Montmartre', 'Père-Lachaise', 'Catacombs'],
    legenda: 'The order of the stops in the city. Versailles is to the south-west, off the map.',
    notaTempi: 'Time to Versailles estimated by road (OSRM, free-flowing traffic); for the RER C check the timetable on SNCF or RATP.',
    notaTempiFonti: ['osrm'],
    scalaKm: 5,
  },
  primaDiPartire: [
    {
      titolo: 'To book',
      righe: [
        { voce: 'Louvre', valore: 'Time slot always recommended, compulsory at peak times. Closed on Tuesdays.', fonti: ['louvre'] },
        { voce: 'Versailles', valore: 'Time slot compulsory for everyone. Closed on Mondays.', fonti: ['versailles-biglietti'] },
        { voce: 'Catacombs', valore: 'Booking strongly recommended. Closed on Mondays.', fonti: ['catacombe'] },
        { voce: 'Season', valore: 'April-June and September-October.' },
        { voce: 'Three-day version', valore: 'Day 1 Sainte-Chapelle, Marais and the Louvre with one wing only; Day 2 Orsay, Orangerie and Montmartre; Day 3 Versailles. You give up Père-Lachaise, the neighbourhoods and the Catacombs.' },
      ],
    },
    {
      titolo: 'Getting around the city',
      righe: [
        { voce: 'Metro and RER', valore: 'Tickets in the official RATP app or on the Navigo Easy card. Prices and zones on ratp.fr: I do not print them because they change at the start of the year.' },
        { voce: 'Versailles', valore: 'RER C to Versailles Château Rive Gauche, then on foot.' },
      ],
    },
    ...primaDiPartireFrancia(false),
  ],
  emergenze: {
    numeri: numeriFrancia,
    ambasciata: [consolati.parigi, { ...ambasciataParigi, gps: [48.85445, 2.32176] }],
    ospedali: [
      { nome: 'Paris public hospitals (AP-HP)', cosa: 'Emergency departments all over the city; for an emergency call 15, who will direct you', web: 'aphp.fr', stato: 'ufficiale', avviso: 'Addresses and phone numbers of the individual emergency departments not checked: the AP-HP website blocks automated reading.', fonti: ['sp-urgences'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Monuments and official ticket offices',
      voci: [
        { nome: 'Musée du Louvre', cosa: 'Time-slot tickets', web: 'louvre.fr', stato: 'ufficiale', fonti: ['louvre'] },
        { nome: 'Château de Versailles', cosa: 'Tickets and time slots', web: 'chateauversailles.fr', stato: 'ufficiale', fonti: ['versailles-biglietti'] },
        { nome: 'Paris Musées', cosa: 'Ticket office for the Catacombs and the city museums', web: 'billetterie-parismusees.paris.fr', stato: 'ufficiale', fonti: ['catacombe'] },
        { nome: 'Centre des monuments nationaux', cosa: 'Sainte-Chapelle', web: 'sainte-chapelle.fr', stato: 'ufficiale', fonti: ['sainte-chapelle'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Travel to Paris' },
      { voce: 'Accommodation, 4 nights' },
      { voce: 'Sainte-Chapelle', costo: '€22' },
      { voce: 'Musée Picasso', costo: '€16' },
      { voce: 'Louvre', costo: '€22', nota: '€32 from outside the EEA' },
      { voce: 'Orsay and Orangerie' },
      { voce: 'Versailles' },
      { voce: 'Catacombs', costo: '€31' },
      { voce: 'Metro and RER' },
      { voce: 'Food', nota: 'the lunchtime menu costs much less than dinner' },
    ],
    nota: 'Full fares from November 2026 where I found them on the official websites. You fill in the empty rows.',
  },
  valigia: [
    valigiaDocumentiFrancia,
    { gruppo: 'For the city', voci: ['Comfortable shoes: you walk a lot', 'Light waterproof jacket', 'Booked tickets on your phone (Louvre, Versailles, Catacombs)', 'Power bank', 'A sweatshirt for the Catacombs'] },
  ],
  lingua: linguaFrancese,
  frasario: frasarioFrancese,
  numeri: numeriFrancese,
  pagineSito: [
    { titolo: 'The full trip', path: '/viaggi/parigi-5-giorni' },
    { titolo: 'Paris, the destination page', path: '/destinazioni/francia/parigi' },
    { titolo: 'The Louvre with a strategy', path: '/esperienze/francia/louvre-strategia' },
    { titolo: 'The Sainte-Chapelle', path: '/esperienze/francia/sainte-chapelle' },
    { titolo: 'Montmartre at dawn', path: '/esperienze/francia/montmartre-alba' },
    { titolo: 'The Catacombs', path: '/esperienze/francia/catacombe-parigi' },
    { titolo: 'Père-Lachaise', path: '/esperienze/francia/pere-lachaise' },
  ],
  nonVerificato: [
    'Opening hours and prices of the Musée d\'Orsay, Orangerie and Eiffel Tower: the websites cannot be read automatically',
    '2026 ticket prices for Versailles and exact winter opening hours',
    'Visiting hours of Notre-Dame and Père-Lachaise, opening hours of the Sainte-Chapelle',
    '2026 metro and RER ticket prices',
    'Addresses and phone numbers of the AP-HP emergency departments',
    'Names of the accommodation and bistros: not noted down',
  ],
  consultate: 'Consulted on 2 Nov 2026. Before paying, always check the official website.',
  fonti: [
    ...fontiFrancia,
    { id: 'louvre', titolo: 'Musée du Louvre, opening hours and admission', url: 'https://www.louvre.fr/en/visit/hours-admission' },
    { id: 'sainte-chapelle', titolo: 'Centre des monuments nationaux, Sainte-Chapelle', url: 'https://www.sainte-chapelle.fr/' },
    { id: 'picasso-paris', titolo: 'Musée national Picasso-Paris, practical information', url: 'https://www.museepicassoparis.fr/en/practical-information' },
    { id: 'sacre-coeur', titolo: 'Basilique du Sacré-Cœur de Montmartre, opening hours', url: 'https://www.sacre-coeur-montmartre.com/' },
    { id: 'versailles-orari', titolo: 'Château de Versailles, opening hours', url: 'https://www.chateauversailles.fr/preparer-ma-visite/informations-pratiques/horaires' },
    { id: 'versailles-biglietti', titolo: 'Château de Versailles, tickets and prices', url: 'https://en.chateauversailles.fr/plan-your-visit/tickets-and-prices' },
    { id: 'catacombe', titolo: 'Catacombes de Paris, practical information 2026', url: 'https://www.catacombes.paris.fr/' },
  ],
}
