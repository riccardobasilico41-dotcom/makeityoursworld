import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from '@/content/guide/types'

/**
 * English translation of src/content/guide/lotti/francia-comune.ts: the country blocks shared by
 * the French guides (Paris, Normandy and Brittany, Loire, Bordeaux, French wine routes, Provence
 * and Camargue, Côte d'Azur). Each guide copies them in (spread), so the PDF stands on its own.
 * Same export names as the Italian file.
 * Checked online on 2 Nov 2026: Viaggiare Sicuri (France page updated 20 Oct 2026) and
 * service-public.gouv.fr for the emergency numbers.
 */

export const fontiFrancia: FonteGuida[] = [
  { id: 'vs-fra', titolo: 'Viaggiare Sicuri (Farnesina, Italian Foreign Ministry), France country page (updated 20 Oct 2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/FRA.json' },
  { id: 'sp-urgences', titolo: 'Service-Public.fr, emergency numbers', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33954' },
  { id: 'critair', titolo: 'Certificat qualité de l\'air (Crit\'Air), official website', url: 'https://www.certificat-air.gouv.fr/' },
  { id: 'prese-fr', titolo: 'WorldStandards, power sockets in France', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/france/' },
  { id: 'roaming-ue', titolo: 'European Commission, roaming in the EU («Roam like at home»)', url: 'https://digital-strategy.ec.europa.eu/it/policies/roaming' },
  { id: 'osrm', titolo: 'OSRM on OpenStreetMap data (distances and times, free-flowing traffic)', url: 'https://router.project-osrm.org' },
  { id: 'ban', titolo: 'Base Adresse Nationale (coordinates of French addresses)', url: 'https://adresse.data.gouv.fr' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinates of places)', url: 'https://www.openstreetmap.org' },
]

export const numeriFrancia: RigaTabella[] = [
  { voce: 'Emergencies, single European number', valore: '112', fonti: ['sp-urgences', 'vs-fra'] },
  { voce: 'Medical emergency (SAMU)', valore: '15', fonti: ['sp-urgences'] },
  { voce: 'Police (Police secours)', valore: '17', fonti: ['sp-urgences'] },
  { voce: 'Fire brigade (pompiers)', valore: '18', fonti: ['sp-urgences'] },
  { voce: 'Sea rescue (CROSS)', valore: '196 (at sea: VHF channel 16)', fonti: ['sp-urgences'] },
  { voce: 'Deaf people or people with speech difficulties', valore: '114 (text, app or website)', fonti: ['sp-urgences'] },
  { voce: 'Number that calls back whoever asked for help', valore: '0 800 112 112: answer it, it is free', fonti: ['sp-urgences'] },
]

/** Embassy in Paris: appears in every French guide; each guide adds the consulate in charge. */
export const ambasciataParigi: ContattoGuida = {
  nome: 'Embassy of Italy in Paris',
  cosa: 'Switchboard and emergency mobile',
  indirizzo: '51 rue de Varenne, 75007 Paris',
  telefono: '+33 1 49 54 03 00 · emergencies +33 6 59 41 03 89 · ambasciata.parigi@esteri.it',
  web: 'ambparigi.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-fra'],
}

export const consolati: Record<'parigi' | 'nizza' | 'marsiglia' | 'lione' | 'bordeaux' | 'metz', ContattoGuida> = {
  parigi: {
    nome: 'Consulate General of Italy in Paris',
    cosa: 'Passports, lost documents, help for Italian citizens (Île-de-France, Normandy, Brittany, Loire and much of the north)',
    indirizzo: '5 boulevard Émile Augier, 75016 Paris',
    telefono: '+33 1 44 30 47 00 · emergencies +33 6 07 22 72 56 (Friday 18-22, Saturday, Sunday and public holidays 8-22) · informazioni.parigi@esteri.it',
    web: 'consparigi.esteri.it',
    stato: 'ufficiale',
    avviso: 'The exact area covered, department by department, is on the consulate\'s website.',
    fonti: ['vs-fra'],
  },
  nizza: {
    nome: 'Consulate General of Italy in Nice',
    cosa: 'In charge of the Alpes-Maritimes (Côte d\'Azur)',
    indirizzo: '72 boulevard Gambetta, 06048 Nice',
    telefono: '+33 4 92 14 40 90 · emergencies +33 6 03 69 03 57 (night +33 7 68 05 48 04) · connizz.mail@esteri.it',
    web: 'consnizza.esteri.it',
    gps: [43.70376, 7.25623],
    stato: 'ufficiale',
    fonti: ['vs-fra', 'ban'],
  },
  marsiglia: {
    nome: 'Consulate General of Italy in Marseille',
    cosa: 'Provence, Camargue and the south-east (except the Alpes-Maritimes)',
    indirizzo: '56 rue d\'Alger, 13005 Marseille',
    telefono: '+33 4 91 18 49 18 · emergencies +33 6 07 52 04 18 · consolato.marsiglia@esteri.it',
    web: 'consmarsiglia.esteri.it',
    stato: 'ufficiale',
    avviso: 'The exact area covered, department by department, is on the consulate\'s website.',
    fonti: ['vs-fra'],
  },
  lione: {
    nome: 'Consulate General of Italy in Lyon',
    cosa: 'Auvergne-Rhône-Alpes (Savoie and Haute-Savoie included) and Burgundy',
    indirizzo: '5 rue Commandant Faurax, 69006 Lyon',
    telefono: '+33 4 78 93 00 17 · emergencies +33 6 63 63 05 53 (every day) · consolato.lione@esteri.it',
    web: 'conslione.esteri.it',
    stato: 'ufficiale',
    avviso: 'The exact area covered, department by department, is on the consulate\'s website.',
    fonti: ['vs-fra'],
  },
  bordeaux: {
    nome: 'Honorary Vice Consulate of Italy in Bordeaux',
    cosa: 'By appointment only, Thursday 8:30-13:00',
    indirizzo: '36 cours du Maréchal Foch, 33000 Bordeaux',
    telefono: '+33 7 63 11 03 96 · bordeaux.onorario@esteri.it',
    stato: 'ufficiale',
    avviso: 'Honorary office: for passports and real emergencies it refers to the Consulate General in Paris.',
    fonti: ['vs-fra'],
  },
  metz: {
    nome: 'Consulate General of Italy in Metz',
    cosa: 'Grand Est (Alsace and Champagne included)',
    indirizzo: '7 boulevard Georges Clemenceau, 57000 Metz',
    telefono: '+33 3 87 38 58 70 · emergencies +33 6 80 71 03 43 (night +33 7 81 95 40 72) · consolato.metz@esteri.it',
    web: 'consmetz.esteri.it',
    stato: 'ufficiale',
    avviso: 'The exact area covered, department by department, is on the consulate\'s website.',
    fonti: ['vs-fra'],
  },
}

/** Shared «Before you go» sections; each guide adds its own (season, local transport). */
export const primaDiPartireFrancia = (conAuto: boolean): SezioneTesto[] => [
  {
    titolo: 'Documents and health',
    righe: [
      { voce: 'Document', valore: 'For Italian citizens: an ID card valid for travel abroad or a passport, in date. No visa.', fonti: ['vs-fra'] },
      { voce: 'Health card (EHIC/TEAM)', valore: 'Bring it, but it is not enough: in France 20% of medical costs, hospital stays included, are paid by the patient. Viaggiare Sicuri recommends insurance that covers medical costs.', fonti: ['vs-fra'] },
      { voce: 'Vaccinations', valore: 'None required.', fonti: ['vs-fra'] },
      { voce: 'Register your trip', valore: 'For Italian travellers: on dovesiamonelmondo.it or in the Viaggiare Sicuri app.', fonti: ['vs-fra'] },
    ],
  },
  {
    titolo: 'Money, phone, power',
    righe: [
      { voce: 'Currency', valore: 'Euro. Cards accepted almost everywhere; keep a few coins for markets and public toilets.', fonti: ['vs-fra'] },
      { voce: 'Phone', valore: 'EU roaming at home prices: an Italian (EU) SIM works at no extra cost, within the «fair use» limits of your plan. Code for calling Italy: 0039.', fonti: ['roaming-ue', 'vs-fra'] },
      { voce: 'Power', valore: '230 V, 50 Hz. Type E sockets (with the earth pin sticking out): slim Italian plugs fit, Schuko plugs almost always do; the big Italian plug with three pins in a row does not, you need an adapter.', fonti: ['prese-fr'] },
      { voce: 'Time zone', valore: 'Same time as Italy (CET).', fonti: ['vs-fra'] },
    ],
  },
  {
    titolo: 'Safety and rules',
    righe: [
      { voce: 'Pickpockets', valore: 'Viaggiare Sicuri reports thefts and pickpocketing targeting tourists, above all in Paris, Marseille, Lyon, Montpellier and on the Côte d\'Azur, Nice in particular.', fonti: ['vs-fra'] },
      { voce: 'Terrorism alert', valore: 'The Vigipirate plan has been at its highest level, «Urgence attentat», since March 2024: tighter checks at stations, airports, museums and markets. Follow the authorities\' instructions.', fonti: ['vs-fra'] },
      { voce: 'Smoking outdoors', valore: 'Since 29 Jun 2025 smoking is banned in public parks and gardens, on beaches during the bathing season and at bus stops. Fines from €135 to €750.', fonti: ['vs-fra'] },
      { voce: 'Drugs', valore: 'Strict laws, soft drugs included, with frequent checks.', fonti: ['vs-fra'] },
    ],
  },
  ...(conAuto
    ? [
        {
          titolo: 'By car',
          righe: [
            { voce: 'Licence and insurance', valore: 'An Italian licence is enough; Italian insurance is valid without a Green Card. With a car that is not yours, bring a delegation signed by the owner.', fonti: ['vs-fra'] },
            { voce: 'Alcohol', valore: 'Limit 0.5 g/l (0.2 for drivers with a licence less than three years old).', fonti: ['vs-fra'] },
            { voce: 'Required on board', valore: 'Hi-vis vest and warning triangle are mandatory. Phone only hands-free via Bluetooth.', fonti: ['vs-fra'] },
            { voce: 'Crit\'Air', valore: 'The clean-air sticker is needed in the low-emission zones (ZFE) of big cities and can be required at short notice during smog episodes. Order it only on certificat-air.gouv.fr (avoid the sites that resell it); it arrives by post, so order it weeks ahead. It costs a few euros; the price for a foreign number plate is shown when you order.', fonti: ['vs-fra', 'critair'] },
            { voce: 'Tolls', valore: 'At the toll booth with cash or card. Some motorways have «en flux libre» tolls, with no booth: you pay online within 72 hours.', fonti: ['vs-fra'] },
            { voce: 'Winter', valore: 'From 1 Nov to 31 Mar, in the signposted mountain municipalities, you need winter tyres with the alpine symbol (3PMSF) or snow chains on board.', fonti: ['vs-fra'] },
          ],
        },
      ]
    : []),
]

export const linguaFrancese: Guida['lingua'] = {
  nome: 'French, with pronunciation',
  pronuncia: 'Next to each phrase is the pronunciation, spelled the Italian way: vowels as in Italian (a as in «father», e as in «bed», i as in «machine», u as in «rule»), and the accent marks the stressed syllable. «ö» is the French «eu» (between «e» and «o»), «ü» the French «u» (lips rounded for «oo», say «ee»), «ã» and «õ» are nasal vowels, «j» like the «s» in «measure».',
}

export const frasarioFrancese: Guida['frasario'] = [
  {
    gruppo: 'Greetings and courtesy',
    frasi: [
      { it: 'Good morning / hello', loc: 'bonjùr', scritto: 'Bonjour', nota: 'say it every time you walk into a shop' },
      { it: 'Good evening', loc: 'bonsuàr', scritto: 'Bonsoir' },
      { it: 'Goodbye', loc: 'o revuàr', scritto: 'Au revoir' },
      { it: 'Thank you (very much)', loc: 'merssì (bocù)', scritto: 'Merci (beaucoup)' },
      { it: 'Please', loc: 's\'il vu plè', scritto: 'S\'il vous plaît' },
      { it: 'Excuse me', loc: 'ekskuzé muà', scritto: 'Excusez-moi' },
      { it: 'Yes · No', loc: 'uì · nõ', scritto: 'Oui · Non' },
      { it: 'Do you speak English?', loc: 'parlé vu anglè?', scritto: 'Parlez-vous anglais ?' },
      { it: 'I don\'t understand', loc: 'je ne cõprã pa', scritto: 'Je ne comprends pas' },
    ],
  },
  {
    gruppo: 'Getting around and shopping',
    frasi: [
      { it: 'Where is…?', loc: 'u è…?', scritto: 'Où est… ?' },
      { it: 'The station', loc: 'la gar', scritto: 'La gare' },
      { it: 'A ticket to…', loc: 'õ biié pur…', scritto: 'Un billet pour…' },
      { it: 'Return', loc: 'alé-rötur', scritto: 'Aller-retour' },
      { it: 'How much is it?', loc: 'sa kut kõbiẽ?', scritto: 'Ça coûte combien ?' },
      { it: 'What time does it open / close?', loc: 'a kel ör uvr / ferm?', scritto: 'À quelle heure ça ouvre / ferme ?' },
      { it: 'Can I pay by card?', loc: 'je pö peié par kart?', scritto: 'Je peux payer par carte ?' },
    ],
  },
  {
    gruppo: 'At the table',
    frasi: [
      { it: 'A table for four', loc: 'üne tabl pur katr', scritto: 'Une table pour quatre' },
      { it: 'The set menu of the day', loc: 'lö menü dü jur / la formül', scritto: 'Le menu du jour / la formule' },
      { it: 'A jug of water', loc: 'üne karaf d\'o', scritto: 'Une carafe d\'eau', nota: 'tap water, free' },
      { it: 'A glass of red / white wine', loc: 'õ verr dö vẽ ruj / blã', scritto: 'Un verre de vin rouge / blanc' },
      { it: 'The bill, please', loc: 'l\'adisiõ, s\'il vu plè', scritto: 'L\'addition, s\'il vous plaît' },
    ],
  },
  {
    gruppo: 'Emergencies',
    frasi: [
      { it: 'Help!', loc: 'o skur!', scritto: 'Au secours !' },
      { it: 'Call a doctor', loc: 'apelé õ medsẽ', scritto: 'Appelez un médecin' },
      { it: 'Hospital · Pharmacy', loc: 'opital · farmassì', scritto: 'Hôpital · Pharmacie' },
      { it: 'My wallet has been stolen', loc: 'õ m\'a volé mõ portföi', scritto: 'On m\'a volé mon portefeuille' },
      { it: 'I\'m lost', loc: 'je mö sui perdü', scritto: 'Je me suis perdu(e)' },
    ],
  },
]

export const numeriFrancese: FraseGuida[] = [
  { it: '1', loc: 'õ', scritto: 'un' },
  { it: '2', loc: 'dö', scritto: 'deux' },
  { it: '3', loc: 'truà', scritto: 'trois' },
  { it: '4', loc: 'katr', scritto: 'quatre' },
  { it: '5', loc: 'sẽk', scritto: 'cinq' },
  { it: '6', loc: 'sis', scritto: 'six' },
  { it: '7', loc: 'set', scritto: 'sept' },
  { it: '8', loc: 'uit', scritto: 'huit' },
  { it: '9', loc: 'nöf', scritto: 'neuf' },
  { it: '10', loc: 'dis', scritto: 'dix' },
  { it: '20', loc: 'vẽ', scritto: 'vingt' },
  { it: '100', loc: 'sã', scritto: 'cent' },
]

/** Packing list: the shared items; each guide adds the groups for its own trip. */
export const valigiaDocumentiFrancia = {
  gruppo: 'Documents and money',
  voci: ['ID card valid for travel abroad (Italian citizens) or passport', 'Health card (EHIC/TEAM)', 'Policy covering medical costs', 'Credit card and a spare one', 'A few coins for markets and toilets', 'This guide, printed'],
}
