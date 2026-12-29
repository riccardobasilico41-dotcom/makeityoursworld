import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from './types'

/**
 * Guida PDF «Messico Beach Life». Il racconto viene da
 * src/content/viaggi/13-messico-beach-life.md (diario di Rick, giorni 0-12):
 * qui i giorni sono numerati da 1 a 13 (Giorno 1 = il «Giorno 0» del sito).
 * Hotel, locali e costi annotati vengono anche da src/content/viaggi-dati/messico-beach-life.ts.
 *
 * Le parti di Paese (ingresso, salute, sicurezza, ambasciata, frasario) sono
 * esportate qui sotto e riusate dalla guida «Messico, Día de los Muertos».
 * Fonte principale: Viaggiare Sicuri, scheda Messico (agg. 27/5/2026, ancora
 * in vigore il 2/12/2026). Prezzi dei siti, Visitax, cambio e trasporti
 * ricontrollati sul web il 2/12/2026 e rimandati alle fonti in fondo al file.
 * Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate: OpenStreetMap
 * (Nominatim e Photon).
 */

/* ------------------------------------------------------------------ */
/* Parti comuni alle guide sul Messico                                 */
/* ------------------------------------------------------------------ */

export const fontiMessico: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Messico (agg. 27/5/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MEX.json' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'inm', titolo: 'Instituto Nacional de Migración', url: 'https://www.gob.mx/inm' },
  { id: 'cenapred', titolo: 'CENAPRED, semaforo del Popocatépetl', url: 'https://www.gob.mx/cenapred' },
  { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/MXN e USD/MXN al 2/12/2026', url: 'https://api.frankfurter.dev/v1/latest?from=EUR&to=MXN' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate, via Nominatim e Photon)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
]

/** Cambio usato nelle due guide. */
export const cambioMessico =
  'Cambio di riferimento: 1 € = 21,29 MXN e 1 USD = 19,61 MXN (BCE, 2/12/2026). Per 100 MXN conta circa 4,70 €.'

export const ingressoMessico: RigaTabella[] = [
  { voce: 'Passaporto', valore: 'Almeno sei mesi di validità residua alla data d\'arrivo. Per turismo non serve il visto fino a 180 giorni; i giorni concessi li decide l\'agente di frontiera.', fonti: ['vs'] },
  { voce: 'Al controllo', valore: 'Tieni a portata di mano la prenotazione dell\'alloggio (indirizzo e date) e il volo di uscita dal Messico: la polizia di frontiera può chiederli e chi non li ha rischia il respingimento. Chi è ospite di privati porta una lettera d\'invito.', fonti: ['vs'] },
  { voce: 'E-gate', valore: 'Negli aeroporti di Città del Messico e Cancún gli italiani con passaporto elettronico, in viaggio solo per turismo, possono usare i varchi automatici, che danno in automatico 180 giorni.', fonti: ['vs'] },
  { voce: 'Tagliando d\'ingresso', valore: 'Al controllo passaporti si riceve un tagliando o una ricevuta con i giorni concessi: controllalo subito e conservalo fino all\'uscita. Se si perde il modulo e la tassa non è nel biglietto, la multa indicata è di 500 pesos.', fonti: ['vs'] },
  { voce: 'Tassa di non residente', valore: 'C\'è una tassa d\'ingresso per gli stranieri, di solito già compresa nel biglietto aereo comprato in Italia (voce «UK»). Se manca, si paga in aeroporto alla partenza.', fonti: ['vs', 'inm'] },
  { voce: 'Dogana', valore: 'Vietato introdurre sigarette elettroniche e liquidi di ricarica. Franchigia di 500 USD in beni per chi arriva in aereo; oltre 10.000 USD in contanti vanno dichiarati. Farmaci nella confezione originale, meglio con la ricetta.', fonti: ['vs'] },
  { voce: 'Dove Siamo nel Mondo', valore: 'Registra il viaggio sul sito della Farnesina o con l\'app Viaggiare Sicuri prima di partire.', fonti: ['vs', 'dsnm'] },
  { voce: 'Assicurazione', valore: 'Gli ospedali pubblici non assistono gli stranieri e le cliniche private sono molto care: polizza sanitaria con spese mediche e rimpatrio, indispensabile.', fonti: ['vs'] },
]

export const saluteMessico: RigaTabella[] = [
  { voce: 'Vaccini', valore: 'Nessuno obbligatorio. Per epatite A e tifo, consigliati dai centri vaccinali per il Messico, senti il tuo medico.', fonti: ['vs'] },
  { voce: 'Zanzare', valore: 'Dengue in forte aumento, chikungunya segnalata anche in Yucatán, Quintana Roo, Campeche e Oaxaca, casi di Zika. Repellente e maniche lunghe la sera.', fonti: ['vs'] },
  { voce: 'Acqua e cibo', valore: 'Acqua solo in bottiglia, niente ghiaccio di dubbia provenienza, frutta e verdura lavate bene. Porta antidiarroico e gastroprotettore.', fonti: ['vs'] },
  { voce: 'Droghe', valore: 'Vietato anche l\'uso personale, funghi allucinogeni e peyote compresi: quasi tutti gli italiani detenuti in Messico lo sono per questo.', fonti: ['vs'] },
  { voce: 'Alcol e guida', valore: 'Controlli frequenti la notte vicino ai locali; chi supera il limite resta in un centro di fermo da 12 a 36 ore.', fonti: ['vs'] },
]

export const sicurezzaMessico: RigaTabella[] = [
  { voce: 'Taxi', valore: 'Mai presi per strada: solo taxi «de sitio», chiamati dall\'hotel o dal ristorante, o con base in aeroporto. Uber e DiDi sono considerati più sicuri. In auto non dare informazioni personali.', fonti: ['vs'] },
  { voce: 'Bus', valore: 'Solo bus di prima classe («de lujo»), come ADO. Niente strada di notte.', fonti: ['vs'] },
  { voce: 'Truffe al telefono', valore: 'Viaggiare Sicuri segnala chiamate in hotel o sul cellulare con minacce e richieste di soldi, e i «sequestri virtuali»: non assecondarle, chiama polizia e ambasciata.', fonti: ['vs'] },
  { voce: 'Stati da evitare', valore: 'Sinaloa e Guerrero da evitare; Michoacán, Sonora e Tamaulipas solo per viaggi indispensabili. Nessuna tappa di questa guida è in quegli stati.', fonti: ['vs'] },
  { voce: 'Terremoti e uragani', valore: 'Paese sismico; stagione degli uragani orientativamente da giugno a ottobre sulle due coste e nello Yucatán. Avvisi su proteccioncivil.gob.mx.', fonti: ['vs'] },
]

export const praticoMessico: RigaTabella[] = [
  { voce: 'Valuta', valore: 'Peso messicano (MXN). Il 2 dicembre 2026 1 € valeva 21,29 MXN.', fonti: ['vs', 'cambio'] },
  { voce: 'Prelievi', valore: 'Agli sportelli dentro le banche o i centri commerciali; ai banchi di cambio per strada girano banconote false e gli sportelli isolati possono avere skimmer.' },
  { voce: 'Prefissi', valore: 'Dall\'Italia 0052; dal Messico per l\'Italia 0039.', fonti: ['vs'] },
  { voce: 'Corrente', valore: '127 V, prese di tipo A e B (lamelle piatte): serve un adattatore.' },
  { voce: 'Mance', valore: '10-15% al ristorante e nelle uscite in barca.' },
]

export const ambasciataMessico: ContattoGuida = {
  nome: 'Ambasciata d\'Italia a Città del Messico',
  cosa: 'Competente per tutto il Paese. Fuori orario, per emergenze, il cellulare di reperibilità.',
  indirizzo: 'Av. de las Palmas 1994, Lomas de Chapultepec, 11000 Ciudad de México',
  telefono: '+52 55 5596 3655 · reperibilità +52 55 5437 2596 · segreteria.messico@esteri.it',
  web: 'ambcittadelmessico.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs'],
}

export const numeriEmergenzaMessico: RigaTabella[] = [
  { voce: 'Emergenze (polizia, ambulanza, pompieri)', valore: '911, in tutto il Paese', fonti: ['vs'] },
  { voce: 'Ángeles Verdes, assistenza stradale', valore: '078', fonti: ['vs'] },
  { voce: 'Protezione civile (terremoti, uragani, vulcano)', valore: '800 004 1300', fonti: ['vs'] },
  { voce: 'Ambasciata, reperibilità', valore: '+52 55 5437 2596', fonti: ['vs'] },
]

export const linguaMessico = {
  nome: 'Spagnolo del Messico',
  pronuncia: 'Si legge quasi come si scrive. La j e la g davanti a e, i suonano come una h aspirata; la ll e la y come la «gi» di giallo; la x di México e Oaxaca come una j (me-hi-co, oa-HA-ca). Ci si dà del «usted» con chi non si conosce.',
}

export const frasiBaseMessico: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Saluti e cortesia',
    frasi: [
      { it: 'Buongiorno', loc: 'buenos días' },
      { it: 'Buonasera', loc: 'buenas tardes · buenas noches', nota: 'la prima fino al tramonto' },
      { it: 'Grazie', loc: 'gracias' },
      { it: 'Prego', loc: 'de nada · con gusto' },
      { it: 'Per favore', loc: 'por favor' },
      { it: 'Scusi', loc: 'disculpe · con permiso', nota: 'la seconda per passare tra la gente' },
      { it: 'Come? Prego?', loc: '¿mande?', nota: 'tipicamente messicano, quando non si è capito' },
    ],
  },
  {
    gruppo: 'Muoversi e comprare',
    frasi: [
      { it: 'Dov\'è…?', loc: '¿dónde está…?' },
      { it: 'Quanto costa?', loc: '¿cuánto cuesta?' },
      { it: 'Accettate la carta?', loc: '¿aceptan tarjeta?' },
      { it: 'Un biglietto per…', loc: 'un boleto para…' },
      { it: 'Il bancomat', loc: 'el cajero' },
      { it: 'Non capisco', loc: 'no entiendo' },
    ],
  },
  {
    gruppo: 'Emergenze',
    frasi: [
      { it: 'Aiuto!', loc: '¡ayuda!' },
      { it: 'Ho bisogno di un medico', loc: 'necesito un médico' },
      { it: 'Ospedale · Pronto soccorso', loc: 'hospital · urgencias' },
      { it: 'Polizia', loc: 'policía' },
      { it: 'Mi hanno rubato…', loc: 'me robaron…' },
    ],
  },
]

export const numeriSpagnolo: FraseGuida[] = [
  { it: '1', loc: 'uno' },
  { it: '2', loc: 'dos' },
  { it: '3', loc: 'tres' },
  { it: '4', loc: 'cuatro' },
  { it: '5', loc: 'cinco' },
  { it: '10', loc: 'diez' },
  { it: '20', loc: 'veinte' },
  { it: '50', loc: 'cincuenta' },
  { it: '100', loc: 'cien' },
  { it: '200', loc: 'doscientos' },
  { it: '500', loc: 'quinientos' },
  { it: '1000', loc: 'mil' },
]

/* ------------------------------------------------------------------ */
/* Guida Messico Beach Life                                            */
/* ------------------------------------------------------------------ */

export const guidaMessicoBeachLife: Guida = {
  slug: 'messico-beach-life',
  tripSlug: 'messico-beach-life',
  paese: 'Messico',
  titolo: 'Messico Beach Life',
  sottotitolo: 'Tredici giorni nello Yucatán, da Cancún a Holbox: siti maya, cenote, Bacalar, Tulum e lo squalo balena. Tratte, biglietti e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Lo Yucatán l\'abbiamo attraversato a Capodanno 2024-25, con un bel gruppetto di amici, da una costa all\'altra, su un pullmino con autista. Nei viaggi precedenti in Messico avevamo un\'auto a noleggio nostra. Il driver, Manuel, prenotava guide e pranzi lungo la strada: senza di lui alcune giornate a tappe serrate non sarebbero state possibili. In Messico sono stato più volte, d\'estate e d\'inverno: lo squalo balena però va cercato nella sua stagione, da metà maggio a metà settembre.',
    'Qui ci sono le tratte con chilometri e tempi, gli orari e i prezzi 2026 dei siti archeologici, il traghetto per Holbox, la Visitax, i due fusi orari della penisola, consolati e ospedali, e un frasario di spagnolo. I giorni sono numerati da 1 a 13: sul sito il primo è il «Giorno 0».',
    'Ho ricontrollato i dati a dicembre 2026. I prezzi dei siti dello Yucatán sono cambiati più volte nel 2026 (a Chichén Itzá è arrivato il biglietto unico, a Tulum il Parque del Jaguar): prima di partire guarda sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri, tempi di guida, coordinate GPS e QR',
    'Prezzi 2026 di Chichén Itzá, Ek Balam, Uxmal e Tulum con il Parque del Jaguar',
    'Visitax del Quintana Roo, tagliando d\'ingresso e i due fusi orari della penisola',
    'Consolati onorari di Cancún e Playa del Carmen, ambasciata, ospedali di Cancún, Playa del Carmen e Mérida',
    'Stagioni di squalo balena e bioluminescenza a Holbox',
    'Gli hotel del viaggio con indirizzo e le alternative per ogni tappa',
    'Budget, valigia, frasario di spagnolo con qualche parola maya',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'G1-2 · G13', etichetta: 'destra' },
    { nome: 'Río Lagartos', gps: [21.5205, -88.13315], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'G3', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Mérida', gps: [20.96708, -89.62374], giorno: 'G4-5', etichetta: 'sinistra' },
    { nome: 'Uxmal', gps: [20.36029, -89.77056], giorno: 'G6', etichetta: 'destra' },
    { nome: 'Campeche', gps: [19.84368, -90.53675], giorno: 'G6-7', etichetta: 'sinistra' },
    { nome: 'Mahahual', gps: [18.72573, -87.70723], giorno: 'G7-8', etichetta: 'destra' },
    { nome: 'Bacalar', gps: [18.6783, -88.395], giorno: 'G8', etichetta: 'sinistra' },
    { nome: 'Tulum', gps: [20.21457, -87.42946], giorno: 'G9-10', etichetta: 'sinistra' },
    { nome: 'Playa del Carmen', gps: [20.64628, -87.08079], giorno: 'G10', etichetta: 'destra' },
    { nome: 'Holbox', gps: [21.52213, -87.37831], giorno: 'G11-12', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'Atterrato a Cancún, ho preso il bus ADO fino al terminal del centro, con il biglietto comprato in aeroporto con la carta. Due notti al Selina Downtown, a circa 200 metri dal terminal; la SIM Telcel l\'ho presa al 7-Eleven lì vicino. La prima sera street food al Parque de las Palapas. Il secondo giorno, senza transfer, spiaggia a Playa Marlin o Playa Gaviota con il bus R1, poi di nuovo le Palapas e la cena da a la Parrilla.',
      tratte: [
        { da: 'Aeroporto di Cancún', a: 'Terminal ADO Cancún Centro', km: 20, minuti: 25, mezzo: 'bus ADO', nelMioViaggio: 'circa mezz\'ora' },
        { da: 'Cancún Centro', a: 'Playa Gaviota Azul', km: 11, minuti: 15, mezzo: 'bus R1 lungo il Boulevard Kukulcán' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di Cancún (CUN)', gps: [21.0407, -86.88176], nota: 'All\'uscita, nel corridoio dei venditori, chi offre «transfer» spesso vende multiproprietà: tira dritto. Il cambio in aeroporto è sfavorevole, meglio il bancomat di una banca. Uber in aeroporto è osteggiato dai tassisti.', fonti: ['osm'] },
        { nome: 'Bus ADO aeroporto-centro', gps: [21.16433, -86.82664], biglietto: 'Circa 140 MXN a persona (2026)', web: 'ado.com.mx', nota: 'Biglietti al banco ADO degli arrivi, con la carta, o online. Va anche a Playa del Carmen e Tulum. Il taxi ufficiale a tariffa fissa per il centro costa circa 30-35 USD, di più per la Zona Hotelera.', fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'Parque de las Palapas', indirizzo: 'Centro di Cancún, a pochi isolati dal terminal ADO', nota: 'La sera bancarelle di marquesitas, elotes e tacos; ci si ritrovano le famiglie del quartiere.', fonti: [] },
        { nome: 'Playa Marlín', indirizzo: 'Zona Hotelera, Boulevard Kukulcán', gps: [21.10387, -86.76283], nota: 'Spiaggia pubblica gratuita; lettini e ombrelloni a pagamento. In estate può arrivare il sargasso.', fonti: ['osm'] },
        { nome: 'Playa Gaviota Azul', indirizzo: 'Zona Hotelera, Boulevard Kukulcán', gps: [21.13232, -86.74637], nota: 'Vicino c\'è un mercatino di souvenir molto turistico.', fonti: ['osm'] },
        { nome: 'Bus R1', nota: 'Rosso, corre lungo il Boulevard Kukulcán ogni pochi minuti; si paga a bordo in contanti.', fonti: [] },
      ],
      mangiare: [
        { nome: 'a la Parrilla, Cancún', cosa: 'Cucina messicana; fa il conto separato e offre il chupito finale. Con più di dieci persone al tavolo spesso aggiunge un servizio extra.', stato: 'usato', fonti: [] },
        { nome: 'Street food al Parque de las Palapas', cosa: 'Aperitivo e cena di strada, le due sere', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hostel Selina Cancún Downtown, a circa 200 metri dal terminal ADO, due notti, colazione a bordo piscina (GPS 21.16315, -86.82624). Alternative in centro citate nel viaggio: Eco-Hotel El Rey del Caribe e One Cancún Centro (economici), Ramada by Wyndham Cancún City e Suites Malecón Cancún (fascia media), Kabah Boutique Hotel e Casa Blanca Boutique and Organic (fascia alta).',
      nota: 'Il primo giorno preleva contanti in abbondanza, in banca, e fai scorta di acqua e snack: nei giorni del van le soste sono contate. SIM Telcel nei minimarket, con il passaporto.',
    },
    {
      numero: 3,
      titolo: 'Río Lagartos, Ek Balam e Valladolid',
      paginaSito: '/destinazioni/messico/valladolid',
      racconto:
        'Il giorno dell\'incontro con Manuel, il nostro driver. Partenza presto per Río Lagartos, con una sosta al bar del porto, poi Ek Balam con una guida prenotata da lui e il cenote Xcanché, poco distante: le empanadas le ho mangiate in una palapita accanto al cenote, appena uscito dall\'acqua. In serata a Valladolid, all\'hotel Waye, e una passeggiata in centro dopo cena.',
      tratte: [
        { da: 'Cancún', a: 'Río Lagartos', km: 246, minuti: 199, nelMioViaggio: 'circa 3 ore' },
        { da: 'Río Lagartos', a: 'Ek Balam', km: 83, minuti: 79, nelMioViaggio: 'circa un\'ora' },
        { da: 'Ek Balam', a: 'Valladolid', km: 27, minuti: 34, nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Río Lagartos', gps: [21.5205, -88.13315], nota: 'Riserva della biosfera con i fenicotteri; al porto c\'è un bar per la sosta.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Ek Balam', biglietto: '691 MXN per gli stranieri nel 2026 (quota federale e statale insieme), più il parcheggio', gps: [20.89324, -88.1454], nota: 'Fra i siti più cari dello Yucatán. Con guida.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Cenote Xcanché', gps: [20.88828, -88.12041], nota: 'A poca distanza da Ek Balam, ingresso a parte (prezzo non verificato). Costume e asciugamano nello zaino.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapita del cenote Xcanché', cosa: 'Empanadas fatte al momento, prenotate dal driver', stato: 'usato', fonti: [] },
        { nome: 'Bar del porto di Río Lagartos', cosa: 'Sosta a metà mattina', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Waye, Calle 41 n. 253, Centro, Valladolid, a pochi passi dalla piazza principale, con piscina (GPS 20.69031, -88.21112). Alternative in centro citate nel viaggio: Hotel Casa Hípil e Quinta Marciala (economici), Hotel Kookay e Hotel Posada San Juan (fascia media), Le Muuch Hotel e Mayan Majesty Boutique Hotel (fascia alta).',
    },
    {
      numero: 4,
      titolo: 'Chichén Itzá, Izamal e Ik Kil',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        'Partenza presto per Chichén Itzá, entrato in mattinata con circa due ore per la visita completa. Sosta a Izamal per la piramide e il convento, con una pausa all\'OXXO vicino al convento. Pranzo tardi al cenote Ik Kil e arrivo a Mérida prima di cena, all\'hotel Ontico; cena alla Mezcalería. All\'Ontico ho usato anche la lavanderia: a metà viaggio torna utile.',
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45 },
        { da: 'Chichén Itzá', a: 'Izamal', km: 74, minuti: 65 },
        { da: 'Izamal', a: 'Cenote Ik Kil', km: 75, minuti: 65 },
        { da: 'Cenote Ik Kil', a: 'Mérida', km: 127, minuti: 102, nelMioViaggio: 'circa 2 ore' },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Tutti i giorni 8:00-16:00, ultimo ingresso alle 15:00 (orario INAH)', biglietto: '697 MXN per gli stranieri con il biglietto unico in vigore dal 27 marzo 2026 (prima si pagavano a parte INAH e Stato: 105 + 571). 63 MXN in più per filmare con una videocamera.', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'Arriva all\'apertura, prima dei pullman da Cancún. Alla cassa si paga con carta. All\'ufficio dietro l\'ingresso c\'è un timbro gratuito per il passaporto. La domenica l\'ingresso gratuito vale solo per messicani e residenti.', fonti: ['inah-chichen', 'dy-chichen', 'poresto-2026', 'osm'] },
        { nome: 'Izamal', gps: [20.93337, -89.01827], nota: 'Il convento di San Antonio de Padua e la piramide. Paese caro per i souvenir: meglio non perderci troppo tempo.', fonti: ['osm'] },
        { nome: 'Cenote Ik Kil', orari: 'Circa 9:00-17:00; chiude alle 17', biglietto: 'Prezzo 2026 non pubblicato in modo ufficiale; nei costi annotati del viaggio 320 MXN', gps: [20.66113, -88.5505], nota: 'Si paga con carta alla cassa. Doccia obbligatoria prima di entrare in acqua. Tra tarda mattina e primo pomeriggio arrivano i gruppi.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pranzo al cenote Ik Kil', cosa: 'Pranzo tardi dopo il bagno', stato: 'usato', fonti: [] },
        { nome: 'Mezcalería, Mérida', cosa: 'Locale grande, non serve prenotare', stato: 'usato', fonti: [] },
      ],
      dormire: 'Ontico Urban Design Hotel, Calle 54 n. 474, centro storico di Mérida, due notti, con servizio lavanderia (GPS 20.97034, -89.6183). Alternative in centro storico citate nel viaggio: Hotel Marionetas e La Casa del Balam (economici), Casa Lecanda e Hotel Medio Mundo (fascia media), Villa Mérida Luxury Mansion e Rosas & Xocolate sul Paseo de Montejo (fascia alta).',
      costiNoti: ['Nei costi annotati del viaggio: Chichén Itzá 614 MXN a persona, cenote Ik Kil 320 MXN'],
    },
    {
      numero: 5,
      titolo: 'Mérida e Playa Progreso',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        'Giornata senza transfer. Al mattino Progreso, sul golfo: al beach club El Adiós ho chiesto di Ana e con una consumazione i lettini erano gratis. A Progreso c\'è anche il museo del meteorite. Rientrati nel tardo pomeriggio, sono passato dalla Negrita a prenotare, perché chiude alle 22, e mi sono fatto lasciare al mercato municipale per un pomeriggio di shopping. La sera Negrita e poi di nuovo la Mezcalería.',
      tratte: [
        { da: 'Mérida', a: 'Progreso', km: 37, minuti: 35, nelMioViaggio: 'circa 40 minuti' },
        { da: 'Progreso', a: 'Mérida', km: 37, minuti: 35 },
      ],
      luoghi: [
        { nome: 'Progreso', gps: [21.28221, -89.66366], nota: 'Spiaggia sul golfo con il molo lunghissimo. Ombra poca: protezione solare e acqua.', fonti: ['osm'] },
        { nome: 'Museo del Meteorito, Progreso', indirizzo: 'Carretera Mérida-Progreso, Progreso', gps: [21.28842, -89.65603], nota: 'Sul meteorite di Chicxulub. Orari e prezzi non verificati.', fonti: ['osm'] },
        { nome: 'Spiaggia «Isla C. Olimpios»', nota: 'Indicata nel viaggio come spiaggia alternativa poco battuta vicino a Progreso; il nome va verificato sul posto.', fonti: [] },
        { nome: 'Playa de los Cerditos (pig beach)', nota: 'Bagno con i maialini dalle parti di Mérida, consigliato da un amico: non fa parte del giro fatto. Posizione e prezzi da chiedere in loco.', fonti: [] },
        { nome: 'Mercado municipal Lucas de Gálvez', indirizzo: 'Calle 56 A, Centro, Mérida', gps: [20.96369, -89.62076], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Beach club El Adiós, Progreso', cosa: 'Lettini gratis con una consumazione (chiedere di Ana prima di sedersi)', stato: 'usato', fonti: [] },
        { nome: 'La Negrita, Mérida', cosa: 'Cantina con musica; chiude alle 22, nei weekend conviene prenotare', stato: 'usato', fonti: [] },
        { nome: 'Mezcalería, Mérida', cosa: 'Per continuare la serata', stato: 'usato', fonti: [] },
      ],
      dormire: 'Ontico Urban Design Hotel, Mérida.',
    },
    {
      numero: 6,
      titolo: 'Uxmal, Becal, Pomuch e il temazcal',
      paginaSito: '/destinazioni/messico/campeche',
      racconto:
        'Tappe serrate per arrivare puntuali al temazcal. Uxmal la mattina con la guida prenotata dal driver, pranzo con la carne cotta sottoterra al Po\' Pol Chac. Nel primo pomeriggio Becal, dove intrecciano i sombreros (il modello base costava circa 800 MXN), e il cimitero dei teschi di Pomuch. Nel tardo pomeriggio il temazcal Yax Ha, circa 450 MXN con la cena compresa, e arrivo a Campeche, all\'hotel Francis Drake, a cena già fatta.',
      tratte: [
        { da: 'Mérida', a: 'Uxmal', km: 80, minuti: 75, nelMioViaggio: 'circa un\'ora' },
        { da: 'Uxmal', a: 'Becal', km: 48, minuti: 51 },
        { da: 'Becal', a: 'Pomuch', km: 41, minuti: 30 },
        { da: 'Pomuch', a: 'Campeche', km: 53, minuti: 43, nelMioViaggio: 'da Uxmal a Campeche 2 ore e mezza con le soste' },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Uxmal', biglietto: '566 MXN per gli stranieri nel 2026 (105 di biglietto INAH più 461 di quota statale)', orari: 'Tutti i giorni 8:00-16:00, ultimo ingresso alle 15:00', gps: [20.36029, -89.77056], nota: 'Con guida. Vicino al sito ci sono un bancomat e il museo del cioccolato (Choco-Story), se resta tempo.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Becal', gps: [20.4421, -90.02738], nota: 'Sombreros di jipi intrecciati a mano; il modello base costava circa 800 MXN.', fonti: ['osm'] },
        { nome: 'Pomuch', gps: [20.13683, -90.17517], nota: 'Cimitero dove le ossa dei defunti vengono pulite e conservate in teche.', fonti: ['osm'] },
        { nome: 'Temazcal Yax Ha', biglietto: 'Circa 450 MXN nel mio viaggio, cena compresa', nota: 'Cerimonia nella selva, con una piscina per chi non vuole entrare nel temazcal. Porta costume e un cambio asciutto. Sconsigliato a chi ha problemi di pressione o di cuore e in gravidanza: chiedi a chi lo conduce.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Po\' Pol Chac, vicino a Uxmal', cosa: 'Pranzo tipico, carne cotta sottoterra', stato: 'usato', fonti: [] },
        { nome: 'Cena al temazcal Yax Ha', cosa: 'Compresa nel prezzo della cerimonia', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Francis Drake, Calle 12 n. 207, centro storico di Campeche, vicino al Forte San Carlos; niente ascensore (GPS 19.84294, -90.53984). Alternative in centro storico citate nel viaggio: Casa Rosanna e Casa Lilia (economiche), Gamma Campeche Malecón e Misión Campeche América Centro Histórico (fascia media), Hacienda Puerta Campeche e Casa Don Gustavo Boutique Hotel (fascia alta).',
      costiNoti: ['Temazcal Yax Ha 450 MXN con cena', 'Sombrero base a Becal circa 800 MXN'],
    },
    {
      numero: 7,
      titolo: 'Da Campeche a Mahahual',
      paginaSito: '/destinazioni/messico/mahahual',
      racconto:
        'Il transfer più lungo, da una costa all\'altra e con il cambio di fuso. Il driver mi ha lasciato in piazza della Cattedrale, curatissima e con i lustrascarpe, e da lì a piedi oltre la Puerta del Mar fino al lungomare, dove mi ha ripreso. Poi un\'ora e mezza di van fino al cenote Miguel Colorado, da cui bisogna ripartire entro mezzogiorno inoltrato, una sosta al sito di Balamkú e l\'arrivo a Mahahual in serata.',
      tratte: [
        { da: 'Campeche', a: 'Cenote Miguel Colorado', km: 133, minuti: 116, nelMioViaggio: 'un\'ora e mezza' },
        { da: 'Cenote Miguel Colorado', a: 'Balamkú', km: 129, minuti: 123 },
        { da: 'Balamkú', a: 'Mahahual', km: 280, minuti: 257 },
      ],
      luoghi: [
        { nome: 'Cattedrale di Campeche', indirizzo: 'Calle 10, Centro, Campeche', gps: [19.84619, -90.53606], fonti: ['osm'] },
        { nome: 'Puerta del Mar, Campeche', gps: [19.84368, -90.53675], nota: 'Una delle porte delle mura; da lì il lungomare.', fonti: ['osm'] },
        { nome: 'Cenote Miguel Colorado', gps: [18.81223, -90.64592], nota: 'Nell\'entroterra di Campeche. Prezzo e orari non verificati.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Balamkú', gps: [18.54084, -89.92219], nota: 'Lungo la carretera Escárcega-Chetumal. Prezzo 2026 non verificato.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Malecón di Mahahual', cosa: 'Cena sul lungomare', stato: 'usato', fonti: [] },
      ],
      dormire: 'Mahahual, due notti in eco cabañas in mezzo al nulla, semplici ma incredibili; il nome non lo ricordo. Alternative sul lungomare citate nel viaggio: Hotel Machos e Blue Reef Hotel Mahahual (economici), 40 Cañones e Aquastar Boutique Hotel (fascia media), Hayhu Eco-Luxury Beach Club e Inkanto Luxury Hotel (fascia alta).',
      nota: 'Oltre 500 km, 6-7 ore di strada senza le soste. Entrando nel Quintana Roo l\'orologio va avanti di un\'ora. Lungo la strada pochi distributori e poco campo: pieno e mappe offline.',
    },
    {
      numero: 8,
      titolo: 'Bacalar, le tartarughe e il secondo temazcal',
      paginaSito: '/esperienze/messico/tour-barca-bacalar',
      racconto:
        'In mattinata due ore in barca sulla laguna di Bacalar, con un\'ora di kayak dopo: la mattina l\'acqua è più calma e le barche sono meno. Nel primo pomeriggio snorkeling tra le tartarughe a Mahahual: ne abbiamo viste cinque o sei, vicino alla spiaggia. In serata il secondo temazcal: oltre al rito con lo sciamano è una sauna lunga e al buio, e chi soffre di claustrofobia deve saperlo prima.',
      tratte: [
        { da: 'Mahahual', a: 'Bacalar', km: 143, minuti: 181, nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Bacalar', a: 'Mahahual', km: 143, minuti: 181 },
      ],
      luoghi: [
        { nome: 'Laguna di Bacalar', gps: [18.6783, -88.395], nota: 'Tour in barca di 2 ore più un\'ora di kayak, pagato in loco e da prenotare il giorno prima; tocca i cenote nella laguna, il canale dei pirati e i fondali bianchi. Solo creme biodegradabili; non si cammina sugli stromatoliti, protetti.', fonti: ['osm'] },
        { nome: 'Snorkeling con le tartarughe, Mahahual', gps: [18.72573, -87.70723], nota: 'Attrezzatura e giubbotto compresi nei tour, pagati in loco.', fonti: ['osm'] },
        { nome: 'Temazcal di Mahahual', nota: 'Rito con lo sciamano e sauna lunga al buio. Porta costume, asciugamano e acqua. Nome dell\'operatore non annotato.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Mahahual. Chi vuole una notte sulla laguna (nel viaggio Bacalar è stata solo una gita) trova: Mayan Beach Club (economico), CasaBakal e Khaban (fascia media), MÍA Bacalar Luxury Resort & Spa e Our Habitas Bacalar (fascia alta).',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Tulum e Playa del Carmen',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        'Il primo giorno a Caleta Tankah: il mare all\'inizio non invitava e stavo per andarmene, ma il rimborso non c\'è nemmeno dopo pochi minuti; poi è uscito il sole e il cenote dentro la caleta valeva il biglietto. Bagno anche in un cenote vicino a Dos Ojos, dentro una grotta. La sera allo Straw Hat. Il giorno dopo il sito di Tulum sulla scogliera, pomeriggio a Playa Paraíso al beach club di El Paraíso Hotel e la sera a Playa del Carmen, al Clandestino.',
      tratte: [
        { da: 'Mahahual', a: 'Caleta Tankah', km: 231, minuti: 192 },
        { da: 'Caleta Tankah', a: 'Cenote Dos Ojos', km: 17, minuti: 23 },
        { da: 'Tulum, zona archeologica', a: 'Playa Paraíso', km: 9, minuti: 16 },
        { da: 'Tulum', a: 'Playa del Carmen', km: 63, minuti: 52, nelMioViaggio: 'circa 45 minuti' },
      ],
      luoghi: [
        { nome: 'Caleta Tankah', biglietto: '300 MXN a persona nel mio viaggio, solo contanti, nessun rimborso', gps: [20.23168, -87.4181], nota: 'Pensaci prima di pagare: il rimborso non c\'è in nessun caso.', fonti: ['osm'] },
        { nome: 'Cenote vicino a Dos Ojos (sistema Sac Actun)', gps: [20.32473, -87.39061], nota: 'Cenote in grotta, con stalattiti. Ingressi a parte, spesso solo contanti; prezzo da verificare in loco. Torcia e maschera utili.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Tulum', orari: '8:00-17:00, ultimo ingresso alle 15:30', biglietto: '165 MXN per gli stranieri più 100 MXN del Parque del Jaguar, 265 MXN in tutto (2026); carrello elettrico facoltativo 20 MXN', gps: [20.21457, -87.42946], nota: 'Si entra dal Parque del Jaguar. Il sito è piccolo, un\'ora o poco più; dal belvedere si vede El Castillo a picco sul mare. Porta contanti, la carta non è sempre accettata. È annunciato un nuovo prezzo unico di 265 MXN per gli stranieri: controlla in biglietteria.', fonti: ['poresto-tulum', 'inah-tulum', 'osm'] },
        { nome: 'Playa Paraíso', gps: [20.20404, -87.43127], nota: 'El Paraíso Hotel Tulum è il secondo beach club a destra entrando in spiaggia; lettini a pagamento o con consumazione minima.', fonti: ['osm'] },
        { nome: 'Quinta Avenida, Playa del Carmen', gps: [20.62374, -87.07599], nota: 'La via pedonale parallela al mare dove si concentra la sera. Tieni d\'occhio il bicchiere e rientra con taxi autorizzati.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Straw Hat, Tulum', cosa: 'Serata con giochi di gruppo', stato: 'usato', fonti: [] },
        { nome: 'Beach club El Paraíso Hotel Tulum', cosa: 'Pranzo e pomeriggio a Playa Paraíso', stato: 'usato', fonti: [] },
        { nome: 'Clandestino, Playa del Carmen', cosa: 'Drink la sera', stato: 'usato', fonti: [] },
      ],
      dormire: 'Una villa a Tulum, due notti. Alternative a Tulum citate nel viaggio: Huaya Camp (glamping) e Latino Hotel Boutique (economici), La Zebra Tulum e Sueños Tulum (fascia media), Hotel Ma\'xanab e Hotel Bardo (fascia alta). A Playa del Carmen, per chi la usa come base: Barrio Latino Hotel e Aqualuna Boutique Hotel, The Marquee Playa Hotel e Antera, Serenity Hotel Boutique e The Fives Downtown.',
      nota: 'Viaggiare Sicuri segnala incidenti frequenti sulla costiera Cancún-Tulum, con camion e poca illuminazione: meglio non guidare di notte. A Tulum bici o taxi a prezzo fissato prima.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Holbox',
      paginaSito: '/destinazioni/messico/holbox',
      racconto:
        'Partiti prima dell\'alba per arrivare a Chiquilá e prendere il traghetto in tempo per il tour delle 3 Islas, tra fenicotteri e mangrovie: carino, un po\' ripetitivo se si sono già viste cose simili. Pranzo e pomeriggio a Punta Mosquito. La bioluminescenza, con le zanzare all\'attacco, e le otto ore in barca per nuotare con lo squalo balena (ne abbiamo visti un paio) li ho fatti in un altro viaggio in Messico, d\'estate: a Capodanno non è stagione. Costa parecchio, ed è l\'attività che consiglierei a chiunque, nella sua stagione.',
      tratte: [
        { da: 'Tulum', a: 'Chiquilá', km: 185, minuti: 161 },
        { da: 'Chiquilá', a: 'Holbox', km: 11, minuti: 25, mezzo: 'traghetto', nelMioViaggio: '20-30 minuti di traversata' },
      ],
      luoghi: [
        { nome: 'Porto di Chiquilá', gps: [21.42777, -87.33934], nota: 'Si lascia il mezzo nei parcheggi custoditi del porto, a pagamento.', fonti: ['osm'] },
        { nome: 'Traghetto Chiquilá-Holbox', orari: 'Nel mio viaggio ogni 30 minuti dalle 6:30 alle 20:30', biglietto: 'Circa 330 MXN a tratta per gli adulti (2026, tariffa non ufficiale)', nota: 'Due compagnie, 9 Hermanos e Holbox Express. Niente prenotazione: arriva al porto 30-45 minuti prima, soprattutto in alta stagione.', fonti: ['tyuc-ferry', 'ruptura-ferry'] },
        { nome: 'Tour 3 Islas (Isla Pasión, fenicotteri, mangrovie)', gps: [21.50159, -87.38835], nota: 'Fenicotteri, mangrovie e uccelli in tarda mattinata; pagato in loco, prezzo non annotato.', fonti: ['osm'] },
        { nome: 'Punta Mosquito', gps: [21.54307, -87.35312], nota: 'Lingua di sabbia a est del paese, a piedi con la bassa marea nell\'acqua bassa; al tramonto fenicotteri e aironi. Bioluminescenza nelle notti senza luna, da maggio a settembre e soprattutto tra giugno e agosto; tour in kayak o a piedi organizzati in paese. Repellente e scarpe da acqua.', fonti: ['osm'] },
        { nome: 'Squalo balena', biglietto: 'Fra 180 e 200 USD a persona (3.000-4.000 MXN nel programma del viaggio), a volte più il braccialetto del parco', nota: 'Stagione da metà maggio a metà settembre circa, picco a luglio e agosto; nel 2025 i permessi CONANP sono scaduti il 17 settembre. Partenza alle 7-8, rientro nel primo pomeriggio; in acqua a turni di due o tre con la guida, niente contatto né flash. Solo operatori autorizzati.', fonti: ['ruptura-squalo', 'ruptura-conanp'] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox, due notti: hotel boutique in Calle Hernán Cortés, in paese, con piscina all\'aperto, a pochi minuti a piedi dalla spiaggia e dal molo dei traghetti. Alternative sull\'isola citate nel viaggio: Villas Palmar Holbox e Tribu Hostel (economici), Villas HM Paraíso del Mar e Hotel Siesta Holbox (fascia media), Casa Las Tortugas (fascia alta).',
      nota: 'A Holbox c\'è un solo bancomat: arriva con i contanti. Sull\'isola niente auto, solo bici e golf cart taxi a prezzo da concordare; strade di sabbia. Il mare aperto può essere mosso: chi soffre il mal di mare prenda i rimedi prima.',
    },
    {
      numero: 13,
      titolo: 'Rientro a Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        'Lasciata Holbox in mattinata, a Cancún per pranzo. Pomeriggio sulla spiaggia libera di fronte al Coco Bongo, al beach party, e la sera il Coco Bongo per chiudere il viaggio dove era cominciato.',
      tratte: [
        { da: 'Holbox', a: 'Chiquilá', km: 11, minuti: 25, mezzo: 'traghetto' },
        { da: 'Chiquilá', a: 'Cancún', km: 147, minuti: 133, nelMioViaggio: 'circa 2 ore e mezza' },
        { da: 'Zona Hotelera', a: 'Aeroporto di Cancún', km: 24, minuti: 31 },
      ],
      luoghi: [
        { nome: 'Coco Bongo Beach Party', indirizzo: 'Spiaggia libera di fronte al Coco Bongo, Zona Hotelera', nota: 'Festa del pomeriggio sulla spiaggia; condizioni d\'ingresso da chiedere.', fonti: [] },
        { nome: 'Coco Bongo Cancún', indirizzo: 'Boulevard Kukulcán km 9,5, Zona Hotelera', web: 'cocobongo.com', gps: [21.1329, -86.74721], biglietto: 'Con open bar indicativamente da 90 USD in su, secondo la serata', nota: 'Spettacolo-discoteca con acrobati e musica dal vivo, fino all\'alba. Documento obbligatorio, niente infradito né costume. Prenota sul sito ufficiale.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cancún oppure volo di rientro (non annotato). La Zona Hotelera ha le spiagge migliori ma prezzi più alti; il Downtown costa molto meno.',
      nota: 'L\'aeroporto è a circa mezz\'ora dalla Zona Hotelera. Viaggiare Sicuri consiglia tre ore di anticipo per i voli internazionali. Prima di partire paga la Visitax, se non l\'hai già fatto.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Río Lagartos', 'Valladolid', 'Chichén', 'Mérida', 'Uxmal', 'Campeche', 'Bacalar', 'Mahahual', 'Tulum', 'Playa del Carmen', 'Holbox'],
    ritorno: ['Holbox', 'Cancún'],
    legenda: 'Linea piena: il giro da Cancún al golfo, poi a sud fino a Mahahual e su per la Riviera Maya fino a Holbox. Tratteggio: rientro a Cancún.',
    notaTempi: 'Tempi stimati senza traffico (OSRM su OpenStreetMap). In van con le soste ci si mette di più; i topes, i dossi dei paesi, rallentano ovunque.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'Tassa del Quintana Roo (Cancún, Tulum, Holbox, Mahahual) per ogni turista straniero, bambini compresi, da pagare solo online su visitax.gob.mx prima di ripartire. Nel 2026 vale 2,5 UMA, poco meno di 300 MXN; Viaggiare Sicuri riporta ancora 20,99 USD. I controlli sono sporadici, ma va pagata. Attenzione ai siti falsi che chiedono 30-40 USD.', fonti: ['vs', 'visitax', 'rmn-visitax'] },
      ],
    },
    {
      titolo: 'Arrivo a Cancún',
      righe: [
        { voce: 'Bus ADO', valore: 'Dal banco ADO degli arrivi al terminal del centro in 30-40 minuti, circa 140 MXN; corse fino a sera inoltrata, anche per Playa del Carmen e Tulum.', fonti: ['ado', 'poresto-bus'] },
        { voce: 'Taxi', valore: 'Taxi e van ufficiali a tariffa fissa, circa 30-35 USD per il Downtown, di più per la Zona Hotelera. Uber in aeroporto non va dato per scontato.' },
        { voce: 'Contanti', valore: 'Il cambio dell\'aeroporto è sfavorevole: preleva a uno sportello di una banca.' },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        ...praticoMessico.filter((r) => r.voce !== 'Corrente' && r.voce !== 'Prefissi'),
        { voce: 'Carte', valore: 'Accettate nei posti turistici, a volte con commissioni fino al 10%. Chichén Itzá e Ik Kil si pagano con carta; Caleta Tankah, i cenote di Sac Actun, i tour in barca e Holbox quasi solo in contanti.' },
        { voce: 'Holbox', valore: 'Un solo bancomat su tutta l\'isola: arrivaci con i pesos.' },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'Fuso', valore: 'Quintana Roo (Cancún, Tulum, Holbox, Mahahual, Bacalar) UTC-5: 6 ore indietro rispetto all\'Italia d\'inverno, 7 con l\'ora legale italiana (nel 2027 dal 28 marzo al 31 ottobre). Yucatán e Campeche (Valladolid, Mérida, Campeche) UTC-6: un\'ora in più, 7 e 8. Il Messico non usa più l\'ora legale.' },
        { voce: 'SIM', valore: 'Telcel nei chioschi, all\'OXXO o al 7-Eleven, con il passaporto: nel viaggio circa 150 MXN più 200 di ricarica. In alternativa un\'eSIM (Airalo, Holafly) attivata prima di partire.' },
        ...praticoMessico.filter((r) => r.voce === 'Corrente' || r.voce === 'Prefissi'),
      ],
    },
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Clima', valore: 'Tropicale, caldo e umido tutto l\'anno, piogge possibili soprattutto sulla costa caraibica.', fonti: ['vs'] },
        { voce: 'Uragani', valore: 'Orientativamente da giugno a ottobre: controlla meteo e avvisi della protezione civile prima di partire.', fonti: ['vs'] },
        { voce: 'Sargasso', valore: 'In estate può arrivare sulle spiagge caraibiche: guarda i bollettini locali.' },
        { voce: 'Stagioni della natura', valore: 'Squalo balena da metà maggio a metà settembre; bioluminescenza a Holbox nelle notti senza luna, da maggio a settembre e soprattutto tra giugno e agosto; schiusa delle tartarughe da aprile a ottobre (per esempio a Xcacel, vicino a Tulum).', fonti: ['ruptura-squalo'] },
      ],
    },
    {
      titolo: 'Sicurezza e salute',
      righe: [
        { voce: 'Riviera Maya', valore: 'A Cancún, Playa del Carmen e Tulum sono frequenti i furti di denaro e documenti; la costiera Cancún-Tulum ha molti incidenti, specie di notte.', fonti: ['vs'] },
        ...sicurezzaMessico,
        ...saluteMessico,
      ],
    },
    {
      titolo: 'Galateo e buone regole',
      righe: [
        { voce: 'Cenote e laguna', valore: 'Doccia prima di entrare, solo creme biodegradabili o niente crema, non si toccano le formazioni; a Bacalar non si cammina sugli stromatoliti.' },
        { voce: 'Squalo balena', valore: 'Niente contatto, distanza minima, niente flash, giubbotto obbligatorio: lo chiedono le regole della riserva.' },
        { voce: 'Temazcal', valore: 'È un rito, non una spa: si segue chi lo conduce. Sconsigliato a chi ha problemi di cuore o pressione e in gravidanza.' },
        { voce: 'Beach club', valore: 'Chiedi prima di sederti se i lettini sono a pagamento o con consumazione minima.' },
      ],
    },
    {
      titolo: 'Con qualche giorno in più',
      righe: [
        { voce: 'Cozumel', valore: 'In giornata in traghetto da Playa del Carmen, per la barriera corallina.' },
        { voce: 'Akumal', valore: 'Snorkeling guidato con le tartarughe direttamente dalla spiaggia, fra Playa del Carmen e Tulum.' },
        { voce: 'Bacalar', valore: 'Una notte sulla laguna: nel viaggio è stata solo una gita e la rallenterei.' },
        { voce: 'Hanal Pixán', valore: 'Fra fine ottobre e inizio novembre alcune comunità dello Yucatán vivono la versione maya del Día de los Muertos, con altari e cena tipica.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Consolato onorario a Cancún', cosa: 'Stato dello Yucatán e municipi di Benito Juárez (Cancún) e Isla Mujeres', indirizzo: 'Av. Bonampak 45, Local 1, SM 3, 77500 Cancún', telefono: '+52 998 251 3522 · cancun.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Consolato onorario a Playa del Carmen', cosa: 'Riviera Maya', indirizzo: 'Calle Sur entre Diagonal 85 y 80, Ejido Sur, 77710 Playa del Carmen', telefono: 'playacarmen.onorario@esteri.it · consolatoplaya@gmail.com', stato: 'ufficiale', avviso: 'Il telefono pubblicato da Viaggiare Sicuri ha una cifra di troppo: scrivi o chiama l\'ambasciata.', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospiten Cancún', cosa: 'Cancún, ospedale privato', indirizzo: 'Av. Bonampak 10, SM 10, Mza. 2 Lte. 7-A, Cancún', telefono: '+52 998 881 3700', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-cancun'] },
      { nome: 'Hospiten Riviera Maya', cosa: 'Playa del Carmen, ospedale privato (il più vicino anche a Tulum)', indirizzo: 'Av. Balamcanché Lote 1, Mza. 30, 77710 Playa del Carmen', telefono: '+52 984 159 2200', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-rm'] },
      { nome: 'Hospital Star Médica Mérida', cosa: 'Mérida, ospedale privato', indirizzo: 'Calle 26 n. 199, Col. Altabrisa, 97133 Mérida', telefono: '+52 999 930 2880 (opzione 1 per le urgenze)', web: 'starmedica.com', stato: 'ufficiale', fonti: ['starmedica'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'ADO', cosa: 'Bus dall\'aeroporto di Cancún e fra le città', web: 'ado.com.mx', stato: 'usato', fonti: ['ado'] },
        { nome: 'Holbox Express', cosa: 'Traghetto Chiquilá-Holbox', telefono: '+52 984 187 3326', web: 'holboxexpress.com', stato: 'non-provato', avviso: 'Telefono da un articolo del 2023: riconfermalo.', fonti: ['ruptura-ferry'] },
        { nome: '9 Hermanos', cosa: 'Traghetto Chiquilá-Holbox', telefono: '+52 984 108 7514', stato: 'non-provato', avviso: 'Telefono da un articolo del 2023: riconfermalo.', fonti: ['ruptura-ferry'] },
        { nome: 'Pullmino con autista', cosa: 'Tutti i trasferimenti da Cancún a Holbox; il driver prenotava guide e pranzi', stato: 'usato', avviso: 'Contatti non pubblicati nel viaggio.', fonti: [] },
      ],
    },
    {
      gruppo: 'Ingressi e tasse',
      voci: [
        { nome: 'Visitax', cosa: 'Pagamento online della tassa turistica del Quintana Roo', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'INAH, Lugares', cosa: 'Orari e tariffe delle zone archeologiche federali (Chichén Itzá, Uxmal, Ek Balam, Tulum)', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Cancún' },
      { voce: 'Pullmino con autista', nota: 'prezzo non annotato' },
      { voce: 'Bus ADO aeroporto-centro', costo: 'circa 140 MXN' },
      { voce: 'Visitax', costo: 'poco meno di 300 MXN', nota: '2,5 UMA nel 2026' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: 'biglietto unico 2026' },
      { voce: 'Ek Balam', costo: '691 MXN', nota: 'più parcheggio' },
      { voce: 'Uxmal', costo: '566 MXN' },
      { voce: 'Tulum con Parque del Jaguar', costo: '265 MXN' },
      { voce: 'Cenote Ik Kil', costo: '320 MXN', nota: 'costo annotato nel viaggio' },
      { voce: 'Temazcal Yax Ha', costo: '450 MXN', nota: 'nel mio viaggio, cena compresa' },
      { voce: 'Caleta Tankah', costo: '300 MXN', nota: 'nel mio viaggio' },
      { voce: 'Sombrero di Becal', costo: 'da circa 800 MXN' },
      { voce: 'SIM Telcel', costo: 'circa 150 MXN più 200 di ricarica' },
      { voce: 'Traghetto per Holbox', costo: 'circa 330 MXN a tratta' },
      { voce: 'Squalo balena', costo: '180-200 USD', nota: '3.000-4.000 MXN' },
      { voce: 'Coco Bongo', costo: 'da circa 90 USD', nota: 'con open bar' },
      { voce: '3 Islas, Bacalar, snorkeling, secondo temazcal', nota: 'pagati in loco, prezzi non annotati' },
      { voce: 'Hotel, 12 notti' },
      { voce: 'Pasti, locali e mance', nota: 'mance 10-15%' },
    ],
    nota: 'Le cifre sono tariffe 2026 pubblicate o quelle pagate e annotate nel viaggio. Le attività in mare si pagano quasi sempre in contanti.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità', 'Stampa di hotel e volo di rientro', 'Ricevuta della Visitax', 'Polizza sanitaria', 'Carta di credito e una di riserva', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Zaino morbido o borsone da 40-60 litri, niente trolley rigido', 'Costumi e telo mare', 'Scarpe comode per i siti', 'Cappello e occhiali da sole', 'Maglia leggera a maniche lunghe per zanzare e barca', 'Scarpe chiuse e niente infradito per il Coco Bongo'] },
    { gruppo: 'Mare e cenote', voci: ['Maschera e boccaglio', 'Crema solare biodegradabile', 'Custodia stagna per il telefono', 'Scarpe da acqua per Punta Mosquito', 'Torcia frontale per bioluminescenza e temazcal', 'Cambio asciutto per i temazcal'] },
    { gruppo: 'Salute', voci: ['Repellente forte, formula tropicale', 'Antidiarroico e gastroprotettore', 'Rimedi per il mal di mare', 'Adattatore per prese A/B'] },
  ],
  lingua: linguaMessico,
  frasario: [
    {
      gruppo: frasiBaseMessico[0].gruppo,
      frasi: [...frasiBaseMessico[0].frasi, { it: 'Grazie, in maya', loc: 'dios bo\'otik', nota: 'si sente nei paesi dello Yucatán' }],
    },
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'A che ora parte il traghetto?', loc: '¿a qué hora sale el ferry?' },
        { it: 'Quanto costa il lettino?', loc: '¿cuánto cuesta el camastro?' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Acqua in bottiglia', loc: 'agua embotellada' },
        { it: 'Senza ghiaccio', loc: 'sin hielo' },
        { it: 'Poco piccante', loc: 'que no pique mucho' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
        { it: 'Conti separati', loc: 'cuentas separadas' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Messico Beach Life', path: '/viaggi/messico-beach-life' },
    { titolo: 'Messico, la scheda', path: '/destinazioni/messico' },
    { titolo: 'Chichén Itzá', path: '/esperienze/messico/chichen-itza' },
    { titolo: 'Lo squalo balena a Holbox', path: '/esperienze/messico/squalo-balena-holbox' },
    { titolo: 'La bioluminescenza a Holbox', path: '/esperienze/messico/bioluminescenza-holbox' },
    { titolo: 'Il temazcal', path: '/esperienze/messico/temazcal' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. I prezzi dei siti archeologici dello Yucatán e del Quintana Roo cambiano anche durante l\'anno: prima di pagare guarda la fonte ufficiale.',
  nonVerificato: [
    'Prezzo unico di Tulum annunciato a 265 MXN (Plan Tulum Renace): data di entrata in vigore non pubblicata',
    'Prezzi ufficiali di Ik Kil, Xcanché, Dos Ojos, Miguel Colorado, Balamkú e del museo del meteorite',
    'Tariffa 2026 del traghetto per Holbox (fonte non ufficiale) e prezzi dei tour 3 Islas e Bacalar',
    'Date ufficiali della stagione 2026-2027 dello squalo balena e costo del braccialetto del parco',
    'Importo esatto della Visitax in pesos per il 2026 (dipende dal valore dell\'UMA)',
    'Nome e posizione della spiaggia «Isla C. Olimpios» e della Playa de los Cerditos',
    'Indirizzi e contatti di ristoranti, locali e temazcal: non annotati nel viaggio',
    'Alloggio della notte finale a Cancún, nome delle eco cabañas di Mahahual e della villa di Tulum: non ricordati',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'visitax', titolo: 'Por Esto, Visitax a 2,5 UMA (31/12/2025)', url: 'https://www.poresto.com/quintana-roo/cancun/2025/12/31/extranjeros-reprochan-presunto-cobro-abusivo-en-impuestos-del-visitax-en-cancun.amp.html' },
    { id: 'rmn-visitax', titolo: 'Riviera Maya News, Visitax 2026 invariata a 2,5 UMA (3/12/2025)', url: 'https://www.rivieramayanews.mx/quintana-roo-government-aims-for-super-record-visitax-revenue-in-2026-without-increasing-tourist-fee' },
    { id: 'poresto-2026', titolo: 'Por Esto, tariffe 2026 di Chichén Itzá, Uxmal ed Ek Balam (7/1/2026)', url: 'https://www.poresto.com/yucatan/2026/1/7/acceso-a-zonas-arqueologicas-de-yucatan-sube-en-2026-cuanto-cuesta-entrar-a-chichen-itza-uxmal-y-ek-balam.html' },
    { id: 'dy-chichen', titolo: 'Diario de Yucatán, biglietto unico a Chichén Itzá dal 27/3/2026', url: 'https://www.yucatan.com.mx/yucatan/2026/03/24/eliminan-el-doble-pago-para-entrar-a-chichen-itza-aplicaran-boleto-unico.html' },
    { id: 'inah-chichen', titolo: 'INAH, Lugares: zona archeologica di Chichén Itzá', url: 'https://lugares.inah.gob.mx/es/node/4335' },
    { id: 'poresto-tulum', titolo: 'Por Esto, Parque del Jaguar e zona archeologica di Tulum, tariffe (20/7/2026)', url: 'https://www.poresto.com/quintana-roo/riviera-maya/2026/7/20/parque-del-jaguar-en-tulum-cuanto-cuesta-ahora-una-visita-completa-para-nacionales-y-extranjeros.html' },
    { id: 'inah-tulum', titolo: 'INAH, bollettino 81/2025: orari di Tulum e Parque del Jaguar', url: 'https://inah.gob.mx/images/boletines/2025/81/Boletin%2081.pdf' },
    { id: 'poresto-bus', titolo: 'Por Esto, trasporti economici a Cancún, bus ADO dall\'aeroporto (4/3/2026)', url: 'https://www.poresto.com/quintana-roo/cancun/2026/3/4/cuales-son-las-mejores-opciones-de-transporte-economico-si-vistas-cancun-en-spring-break.html' },
    { id: 'tyuc-ferry', titolo: 'Travel Yucatán, traghetto per Holbox', url: 'https://travelyucatan.com/holbox-ferry/' },
    { id: 'ruptura-ferry', titolo: 'Ruptura360, traghetti per Holbox (12/2023)', url: 'https://ruptura360.mx/periodismo-de-servicio/ferry-a-holbox-precios/' },
    { id: 'ruptura-squalo', titolo: 'Ruptura360, stagione dello squalo balena a Holbox', url: 'https://ruptura360.mx/el-estado/temporada-del-tiburon-ballena-en-holbox/' },
    { id: 'ruptura-conanp', titolo: 'Ruptura360, fine dei permessi CONANP a Chiquilá e Holbox', url: 'https://ruptura360.mx/el-estado/avistamiento-del-tiburon-ballena/' },
    { id: 'ado', titolo: 'ADO, autobus', url: 'https://www.ado.com.mx/' },
    { id: 'hospiten-cancun', titolo: 'Hospiten Cancún', url: 'https://hospiten.com/en/hospitals/hospiten-cancun' },
    { id: 'hospiten-rm', titolo: 'Hospiten Riviera Maya', url: 'https://hospiten.com/en/hospitals/hospiten-riviera-maya' },
    { id: 'starmedica', titolo: 'Star Médica Mérida', url: 'https://www.starmedica.com/s/merida' },
  ],
}
