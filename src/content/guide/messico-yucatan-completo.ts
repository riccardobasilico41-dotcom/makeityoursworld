import type { Guida } from './types'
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
 * Guida PDF «Yucatán completo». Il racconto viene da
 * src/content/viaggi/95-messico-yucatan-completo.md: un percorso che combina
 * più viaggi reali di Rick. La prima persona resta solo nei ricordi che il
 * markdown riprende dal viaggio «Messico Beach Life» (Ek Balam, Xcanché,
 * Chichén Itzá, Mérida, Uxmal, Becal, Campeche, Balam Ku, Bacalar); Celestún,
 * Ruta Puuc, Palenque e Calakmul sono in forma impersonale.
 *
 * Ingresso, salute, sicurezza, ambasciata, cambio e frasario di base vengono
 * dalla guida «Messico Beach Life», senza modificarla; da lì si riprendono
 * anche le fonti su Visitax, Chichén Itzá ed Ek Balam. Tariffe e orari INAH
 * dalle schede ufficiali (verificate il 5/11/2026; Uxmal ricontrollata il
 * 2/12/2026). Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate:
 * OpenStreetMap, dalle schede di src/content/destinazioni/messico.ts.
 */

const fontiDaBeachLife = guidaMessicoBeachLife.fonti.filter((f) =>
  ['visitax', 'rmn-visitax', 'poresto-2026', 'dy-chichen', 'inah-chichen', 'ado', 'poresto-bus', 'hospiten-cancun', 'starmedica'].includes(f.id),
)

export const guidaMessicoYucatanCompleto: Guida = {
  slug: 'messico-yucatan-completo',
  tripSlug: 'messico-yucatan-completo',
  paese: 'Messico',
  titolo: 'Yucatán completo',
  sottotitolo: "Sedici giorni ad anello da Cancún: Ek Balam, Chichén Itzá, Mérida, la Ruta Puuc, Campeche, Palenque nella foresta del Chiapas, Calakmul e la laguna di Bacalar. Tratte, biglietti INAH 2026 e numeri utili.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Lo Yucatán l'ho attraversato nel viaggio Messico Beach Life: Ek Balam, Chichén Itzá, Izamal, Mérida, Uxmal, Campeche e Bacalar vengono da lì. Questo giro ci aggiunge Palenque e Calakmul, per chiudere l'anello verso il Chiapas e la foresta. È il viaggio per chi vuole le città maya più che le spiagge.",
    "L'anello parte e torna a Cancún, con un'auto a noleggio ritirata e riconsegnata nello stesso posto; Calakmul sta sulla strada del ritorno, e il Tabasco, dove il Foreign Office chiede estrema prudenza, resta fuori. In alternativa ci sono il Tren Maya e i bus ADO, con tour locali.",
    "Ho ricontrollato i dati a dicembre 2026. I prezzi dei siti dello Yucatán sono cambiati più volte nel 2026, e gli avvisi sul Chiapas vanno riletti prima di partire: qui trovi sempre la fonte.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri e tempi di guida, coordinate GPS e QR',
    'Tariffe INAH 2026 per gli stranieri di tutti i siti, con le quote statali e CONANP',
    'Il Tren Maya stazione per stazione e come si comprano i biglietti',
    'La Federale 199 e le cascate di Misol-Ha e Agua Azul: che cosa dicono gli avvisi',
    'Visitax del Quintana Roo e i due fusi orari dell\'anello',
    'Consolato onorario di Cancún, ambasciata, ospedali di Cancún e Mérida',
    'Budget, valigia per foresta e caldo, frasario con qualche parola maya',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'G1 · G16', etichetta: 'destra' },
    { nome: 'Ek Balam', gps: [20.89324, -88.1454], giorno: 'G2', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Izamal', gps: [20.93337, -89.01827], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Mérida', gps: [20.96708, -89.62374], giorno: 'G3-5', etichetta: 'sopra' },
    { nome: 'Celestún', gps: [20.85917, -90.4], giorno: 'G5', etichetta: 'sinistra' },
    { nome: 'Uxmal', gps: [20.36029, -89.77056], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Ruta Puuc', gps: [20.24843, -89.6473], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Campeche', gps: [19.84368, -90.53675], giorno: 'G7-8', etichetta: 'sinistra' },
    { nome: 'Palenque', gps: [17.4836, -92.0468], giorno: 'G9-11', etichetta: 'sinistra' },
    { nome: 'Xpujil', gps: [18.508, -89.395], giorno: 'G12', etichetta: 'destra' },
    { nome: 'Calakmul', gps: [18.105, -89.81056], giorno: 'G13', etichetta: 'sotto' },
    { nome: 'Bacalar', gps: [18.67694, -88.39528], giorno: 'G14-15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        "Si atterra a Cancún e si dorme in centro, vicino al terminal ADO, o vicino all'aeroporto: la zona hotelera in questo giro non serve. L'auto conviene ritirarla il giorno dopo, con la luce. La prima sera basta una passeggiata e lo street food del Parque de las Palapas, dove ho mangiato le prime sere del mio viaggio: marquesitas, esquites e tacos ai banchi intorno alla piazza. Prima di partire conviene prelevare contanti in abbondanza e comprare una SIM, così non ci si ferma di continuo nei giorni con più tappe.",
      tratte: [{ da: 'Aeroporto di Cancún', a: 'Cancún Centro', km: 20, minuti: 25, mezzo: 'bus ADO', nelMioViaggio: 'circa mezz\'ora' }],
      luoghi: [
        { nome: 'Aeroporto internazionale di Cancún (CUN)', gps: [21.0407, -86.88176], nota: "Bus ADO dal banco degli arrivi al terminal del centro, circa 140 MXN; taxi ufficiale pagato al banco nel terminal, circa 550-700 MXN per il centro, di più per la Zona Hotelera; Uber solo su prenotazione e con prelievo non sempre facile. La stazione Cancún Aeropuerto del Tren Maya non è nel terminal: serve una navetta. Nella sala arrivi molti «addetti ai trasporti» vendono multiproprietà: si tira dritto.", fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'Parque de las Palapas', gps: [21.16121, -86.8276], nota: 'La sera bancarelle di marquesitas, esquites e tacos; ci si ritrovano le famiglie del quartiere.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Street food al Parque de las Palapas', cosa: 'Marquesitas, esquites e tacos ai banchi', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro di Cancún, vicino al terminal ADO: più economico della Zona Hotelera e comodo per partire. Nel viaggio Messico Beach Life ho dormito al Selina Cancún Downtown, a circa 200 metri dal terminal.',
      nota: "Al ritiro dell'auto: carta di credito del conducente per il deposito, foto alla carrozzeria da tutti i lati, assicurazione di responsabilità civile verso terzi compresa (in Messico è obbligatoria). Preleva agli sportelli dentro le banche, più sicuri di quelli isolati.",
    },
    {
      numero: 2,
      titolo: 'Ek Balam, il cenote Xcanché e Valladolid',
      paginaSito: '/esperienze/messico/ek-balam-cenote-xcanche',
      racconto:
        "Da Cancún si va verso l'interno. Ek Balam è un sito maya più piccolo e molto meno affollato di Chichén Itzá, con una grande acropoli e stucchi conservati benissimo. Io l'ho visitato con una guida, e poi sono andato al cenote Xcanché, poco distante: si scende per una scala nella roccia fino all'acqua, e accanto ho mangiato empanadas preparate al momento in una palapa. Nel pomeriggio si arriva a Valladolid, cittadina coloniale tranquilla; la sera si gira a piedi intorno alla piazza.",
      tratte: [
        { da: 'Cancún', a: 'Ek Balam', km: 172, minuti: 132, nelMioViaggio: 'meglio l\'autostrada a pedaggio 180D' },
        { da: 'Ek Balam', a: 'Cenote Xcanché', km: 5, minuti: 16 },
        { da: 'Cenote Xcanché', a: 'Valladolid', km: 29, minuti: 43 },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Ek Balam', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16', biglietto: '691 MXN per gli stranieri (210 INAH più 481 di quota statale CULTUR, 2026), più 100 MXN di parcheggio dell\'ejido', gps: [20.89324, -88.1454], nota: 'Se si possa salire sull\'acropoli dipende dalle regole del momento: chiedilo in biglietteria. Fra i siti più cari dello Yucatán.', fonti: ['poresto-2026', 'osm'] },
        { nome: 'Cenote Xcanché', gps: [20.88828, -88.12041], nota: 'Ingresso a parte rispetto a Ek Balam (prezzo non verificato). Costume e asciugamano nello zaino.', fonti: ['osm'] },
        { nome: 'Centro di Valladolid e convento di San Bernardino', gps: [20.68579, -88.20993], fonti: ['osm'] },
        { nome: 'Cenote Zací', gps: [20.69167, -88.19736], nota: 'In pieno centro.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapa del cenote Xcanché', cosa: 'Empanadas fatte al momento', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro storico di Valladolid, intorno alla piazza principale. Nel viaggio Messico Beach Life: Hotel Waye, Calle 41 n. 253, a pochi passi dalla piazza.',
      costiNoti: ['Ek Balam 691 MXN più 100 di parcheggio'],
    },
    {
      numero: 3,
      titolo: 'Chichén Itzá all\'apertura e Izamal, verso Mérida',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        "Si entra a Chichén Itzá alle 8, prima dei pullman da Cancún e del caldo. Io ci sono stato quattro volte; nella visita del viaggio Messico Beach Life sono rimasto circa due ore. Ho pagato con carta alla cassa e, nell'ufficio dietro l'ingresso, mi sono fatto mettere il timbro gratuito sul passaporto. Dopo pranzo si va a Izamal, la città gialla, con il grande convento francescano costruito sopra una piramide maya: consiglio di non perdere tempo e soldi tra i souvenir, il paese è caro. Chi vuole un bagno si ferma al cenote Ik Kil. In serata si arriva a Mérida.",
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45 },
        { da: 'Chichén Itzá', a: 'Izamal', km: 74, minuti: 65 },
        { da: 'Izamal', a: 'Mérida', km: 71, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Tutti i giorni 8:00-16:00, ultimo ingresso alle 15:00', biglietto: '697 MXN per gli stranieri con il biglietto unico (quota INAH e statale insieme) in vigore dal 27 marzo 2026', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'Si paga con carta alla cassa. Timbro gratuito per il passaporto all\'ufficio dietro l\'ingresso. La domenica l\'ingresso gratuito vale solo per messicani e residenti, ed è il giorno più affollato. Le guide si scelgono prima, non da chi ferma al parcheggio: nel viaggio consiglio Alejandro, guida nata a venti minuti dal sito, in spagnolo e inglese (contatto sulla pagina di Valladolid del sito).', fonti: ['inah-chichen', 'dy-chichen', 'poresto-2026', 'osm'] },
        { nome: 'Izamal, convento di San Antonio de Padua', gps: [20.93337, -89.01827], nota: 'Convento francescano sopra una piramide maya; ingresso al convento libero.', fonti: ['osm'] },
        { nome: 'Cenote Ik Kil', gps: [20.66113, -88.5505], orari: 'Circa 9-17', nota: 'A 3 km da Chichén Itzá. Doccia obbligatoria prima di entrare; fra tarda mattina e primo pomeriggio arrivano i gruppi. Nel viaggio Messico Beach Life l\'ingresso è costato 320 MXN.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Centro storico di Mérida o Paseo de Montejo, in case coloniali, tre notti. Nel viaggio Messico Beach Life: Ontico Urban Design Hotel, Calle 54 n. 474, con servizio lavanderia.',
      costiNoti: ['Chichén Itzá 697 MXN (biglietto unico 2026)'],
    },
    {
      numero: 4,
      titolo: 'Mérida: il centro, il mercato e il Paseo de Montejo',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        "Mérida è il capoluogo dello Yucatán e la base per i giorni successivi. La mattina si gira il centro a piedi: la Plaza Grande con la cattedrale del Cinquecento, il Palazzo del Governo con i murales di Fernando Castro Pacheco, a ingresso libero, poi il mercato municipale, dove si mangiano cochinita pibil e panuchos. Verso mezzogiorno il caldo è pesante: le ore centrali si passano all'ombra. Nel pomeriggio il Paseo de Montejo, il viale dei palazzi dell'epoca d'oro dell'henequén. La sera sono stato alla Negrita, che chiude verso le 22, e poi alla Mezcalería, un locale grande dove non serve prenotare.",
      tratte: [],
      senzaStrada: 'Tutto a piedi o con le app; l\'auto resta nel parcheggio dell\'hotel o in un parcheggio custodito.',
      luoghi: [
        { nome: 'Plaza Grande e Cattedrale di San Ildefonso', gps: [20.96712, -89.62259], fonti: ['osm'] },
        { nome: 'Palazzo del Governo', gps: [20.96783, -89.62336], biglietto: 'Ingresso libero', nota: 'Murales di Fernando Castro Pacheco sulla storia dello Yucatán.', fonti: ['osm'] },
        { nome: 'Mercado municipal Lucas de Gálvez', indirizzo: 'Calle 56 A, Centro', gps: [20.96369, -89.62076], nota: 'Attenzione a chi si offre di accompagnarti ai negozi.', fonti: ['osm'] },
        { nome: 'Paseo de Montejo e Palacio Cantón', orari: 'Museo da martedì a domenica 8-17, chiuso il lunedì', biglietto: 'Museo 210 MXN per gli stranieri (2026)', gps: [20.97819, -89.61951], nota: 'La domenica mattina il viale è chiuso alle auto e si riempie di biciclette; in Plaza Grande mercatino e musica.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'La Negrita', cosa: 'Cantina con musica; chiude verso le 22, nei fine settimana conviene prenotare', stato: 'usato', fonti: [] },
        { nome: 'La Mezcalería', cosa: 'Locale grande, non serve prenotare', stato: 'usato', fonti: [] },
      ],
      dormire: 'Mérida, centro storico.',
    },
    {
      numero: 5,
      titolo: 'Celestún e la riserva della ría',
      paginaSito: '/destinazioni/messico/merida',
      racconto:
        "Gita in giornata verso ovest fino a Celestún, paese di pescatori sul Golfo al bordo della Riserva della Biosfera Ría Celestún: una laguna di mangrovie dove si esce in barca per i fenicotteri e gli uccelli acquatici. Le barche partono dalla spiaggia del paese o dal molo vicino al ponte all'ingresso; il giro dura un paio d'ore, con soste nei canali e in una pozza d'acqua dolce dove si fa il bagno. Si parte presto, con luce migliore e meno vento; se il barcaiolo si avvicina troppo agli uccelli, gli si chiede di tenersi a distanza. Pesce sulla spiaggia e rientro a Mérida prima del buio.",
      tratte: [
        { da: 'Mérida', a: 'Celestún', km: 89, minuti: 85 },
        { da: 'Celestún', a: 'Mérida', km: 89, minuti: 85 },
      ],
      luoghi: [
        { nome: 'Riserva della Biosfera Ría Celestún', gps: [20.85917, -90.4], biglietto: 'Barca a prezzo per imbarcazione, più la quota della riserva; in contanti', nota: 'Il numero di fenicotteri cambia molto durante l\'anno, con il massimo indicativamente fra dicembre e marzo: chiedi al molo quanti ce ne sono prima di pagare. In pochi conviene dividere la barca con altri viaggiatori.', fonti: ['mxdesc-celestun', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Mérida, centro storico.',
      nota: 'Cappello, crema solare e repellente per le zanzare delle mangrovie.',
    },
    {
      numero: 6,
      titolo: 'Uxmal',
      paginaSito: '/destinazioni/messico/uxmal-ruta-puuc',
      racconto:
        "Da Mérida si scende a sud sulla Federale 261 fino a Uxmal, la grande città puuc, con la Piramide dell'Indovino e il Quadrilatero delle Monache. Lo stile puuc si riconosce dalle facciate: la parte bassa liscia, quella alta piena di mosaici di pietra e maschere del dio della pioggia. Sulla piramide non si sale, ma dalla terrazza del Palazzo del Governatore si vede tutto il sito. Si arriva all'apertura: Uxmal chiude prima di altri siti. Io l'ho visitato con una guida e poi ho pranzato al Po' Pol Chac, con la carne cotta sottoterra.",
      tratte: [
        { da: 'Mérida', a: 'Uxmal', km: 80, minuti: 75 },
        { da: 'Uxmal', a: 'Santa Elena', km: 15, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Uxmal', orari: 'Ogni giorno 8-16, ultimo ingresso alle 15', biglietto: '566 MXN per gli stranieri: 105 INAH più 461 di quota statale CULTUR (2026); i residenti nello Yucatán non pagano la quota statale', web: 'lugares.inah.gob.mx', gps: [20.36029, -89.77056], nota: 'Le guide autorizzate si prendono in biglietteria, con il cartellino INAH, non da chi si avvicina al parcheggio. Acqua e cappello: l\'ombra è poca.', fonti: ['inah-uxmal', 'osm'] },
        { nome: 'Choco-Story Uxmal', orari: 'Ogni giorno 9-19.30', biglietto: '280 MXN (2026)', nota: 'Museo del cioccolato vicino al sito, se resta tempo.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Po\' Pol Chac, vicino a Uxmal', cosa: 'Pranzo con la carne cotta sottoterra', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nei dintorni di Uxmal o a Santa Elena, pochi alloggi, per essere già sulla Ruta Puuc la mattina dopo.',
      costiNoti: ['Uxmal 566 MXN (stranieri, 2026)'],
    },
    {
      numero: 7,
      titolo: 'La Ruta Puuc e la strada per Campeche',
      paginaSito: '/destinazioni/messico/uxmal-ruta-puuc',
      racconto:
        "La Ruta Puuc è una strada di campagna che collega i siti minori dello stesso stile, a pochi chilometri l'uno dall'altro, spesso quasi vuoti. Kabah ha il Codz Poop, una facciata coperta da centinaia di maschere di Chaac, e un arco isolato; Sayil il Gran Palazzo su terrazze sovrapposte; Labná un altro arco, molto decorato. Nel pomeriggio si prosegue verso Campeche, per la passeggiata serale nel centro fortificato. Chi salta la Ruta Puuc può andare da Mérida a Campeche come ho fatto io, passando per Becal, il paese dei sombreros di palma (il modello base mi è costato circa 800 MXN), e per il cimitero di Pomuch.",
      tratte: [
        { da: 'Santa Elena', a: 'Kabah', km: 8, minuti: 9 },
        { da: 'Kabah', a: 'Sayil', km: 9, minuti: 10 },
        { da: 'Sayil', a: 'Labná', km: 8, minuti: 10 },
        { da: 'Labná', a: 'Campeche', km: 147, minuti: 139 },
      ],
      luoghi: [
        { nome: 'Kabah', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16', biglietto: '155 MXN per gli stranieri (2026)', gps: [20.24843, -89.6473], fonti: ['inah-kabah', 'osm'] },
        { nome: 'Sayil', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16', biglietto: '145 MXN per gli stranieri (2026)', gps: [20.17776, -89.65218], fonti: ['inah-sayil', 'osm'] },
        { nome: 'Labná', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16', biglietto: '145 MXN per gli stranieri (2026)', gps: [20.1725, -89.579], fonti: ['inah-labna', 'osm'] },
        { nome: 'Becal e Pomuch (variante)', gps: [20.4421, -90.02738], nota: 'Becal: sombreros di jipi intrecciati a mano. Pomuch: il cimitero dove le famiglie puliscono le ossa dei propri morti in vista dell\'Hanal Pixán.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeche, dentro le mura, a piedi da tutto. Nel viaggio Messico Beach Life: Hotel Francis Drake, Calle 12 n. 207, senza ascensore.',
      costiNoti: ['Kabah 155 MXN, Sayil e Labná 145 MXN ciascuno', 'Sombrero base a Becal circa 800 MXN'],
    },
    {
      numero: 8,
      titolo: 'Campeche: le mura, il Fuerte de San Miguel ed Edzná',
      paginaSito: '/destinazioni/messico/campeche',
      racconto:
        "Campeche è una città fortificata sul Golfo, patrimonio UNESCO dal 1999, con mura e baluardi costruiti fra Seicento e Settecento contro i pirati. La mattina presto si va a Edzná, nell'entroterra: l'Edificio dei Cinque Piani domina una grande piazza e i visitatori sono pochi. Nel pomeriggio si sale al Fuerte de San Miguel, sulla collina, con il museo archeologico e le maschere di giada trovate a Calakmul. La sera si torna in centro: mi ricordo la piazza della cattedrale molto curata, con i lustrascarpe, e la passeggiata attraverso la Puerta del Mar fino al lungomare.",
      tratte: [
        { da: 'Campeche', a: 'Edzná', km: 63, minuti: 62 },
        { da: 'Campeche', a: 'Fuerte de San Miguel', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Edzná', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16.30', biglietto: '210 MXN per gli stranieri (2026), museo del sito compreso', gps: [19.59678, -90.22908], nota: 'All\'apertura: l\'ombra è poca.', fonti: ['inah-edzna', 'osm'] },
        { nome: 'Fuerte de San Miguel, Museo di Archeologia Maya', orari: 'Da martedì a domenica 8-17, chiuso il lunedì', biglietto: '145 MXN per gli stranieri (2026)', gps: [19.82468, -90.56849], nota: 'Se Campeche cade di lunedì, inverti i giorni.', fonti: ['inah-fsm', 'osm'] },
        { nome: 'Piazza della Cattedrale', gps: [19.84619, -90.53606], fonti: ['osm'] },
        { nome: 'Puerta del Mar e lungomare', gps: [19.84586, -90.53841], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeche, dentro le mura.',
      costiNoti: ['Edzná 210 MXN', 'Fuerte de San Miguel 145 MXN'],
    },
    {
      numero: 9,
      titolo: 'Da Campeche a Palenque',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        "È il trasferimento lungo verso il Chiapas, passando per Escárcega. Sul Tren Maya Campeche e Palenque sono sulla stessa linea: è la tratta in cui il treno ha più senso, se l'orario del giorno va bene. In auto si parte presto: lunghi rettilinei nella campagna, i topes all'ingresso di ogni paese e qualche posto di controllo dell'esercito, dove basta fermarsi e mostrare i documenti. Escárcega, a metà strada, è il punto per il pieno e il pranzo. Palenque paese non ha molto da vedere: la zona di El Panchán, a pochi minuti dalle rovine, è la più comoda per entrare all'apertura.",
      tratte: [
        { da: 'Campeche', a: 'Escárcega', km: 148, minuti: 126 },
        { da: 'Escárcega', a: 'Palenque', km: 215, minuti: 168, nelMioViaggio: 'in tutto 5-6 ore con le soste' },
      ],
      luoghi: [
        { nome: 'Escárcega', gps: [18.6094, -90.7383], nota: 'Pieno e pranzo a metà strada. Coordinate approssimate.', fonti: [] },
        { nome: 'Palenque paese ed El Panchán', gps: [17.5095, -91.9821], nota: 'Contanti per gli alloggi piccoli intorno al sito. Coordinate approssimate.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Palenque: il paese per spendere meno, la strada del sito (El Panchán) per dormire nella vegetazione, tre notti.',
      nota: 'Di notte la strada fra Escárcega e Palenque non si fa: animali, buche e dossi non illuminati. Palenque è nel fuso del Centro, come Campeche.',
    },
    {
      numero: 10,
      titolo: 'Palenque, la città nella foresta',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        "Il sito di Palenque sta dentro il parco nazionale, sulle prime colline coperte di foresta. Il Tempio delle Iscrizioni custodiva la tomba del re Pakal; il Palazzo, con la sua torre, domina la piazza. Intorno ci sono ruscelli, cascatelle e il rumore delle scimmie urlatrici. Si entra all'apertura, quando la foresta è ancora fresca. Il pomeriggio si visita il museo di sito Alberto Ruz L'Huillier, con i rilievi trovati negli scavi.",
      tratte: [{ da: 'Palenque paese', a: 'Zona archeologica', km: 9, minuti: 14 }],
      luoghi: [
        { nome: 'Zona archeologica di Palenque', orari: 'Tutti i giorni 8-17, ultimo ingresso alle 16', biglietto: '210 MXN INAH più 215 MXN di quota del parco nazionale (CONANP) per gli stranieri', web: 'lugares.inah.gob.mx', gps: [17.4836, -92.0468], nota: 'Biglietti al centro visitatori (CATVI) o online. Niente cibo all\'ingresso. Repellente forte.', fonti: ['inah-palenque', 'osm'] },
        { nome: 'Museo di sito Alberto Ruz L\'Huillier', orari: 'Da martedì a domenica 8.30-17', biglietto: 'Compreso nel biglietto del sito', fonti: ['inah-palenque-museo'] },
      ],
      mangiare: [],
      dormire: 'Palenque.',
      costiNoti: ['Palenque 210 MXN più 215 MXN CONANP'],
    },
    {
      numero: 11,
      titolo: 'Misol-Ha e Agua Azul, solo se la strada lo permette',
      paginaSito: '/destinazioni/messico/palenque',
      racconto:
        "Le cascate di Misol-Ha, un salto unico in una grande pozza, e di Agua Azul, una serie di vasche azzurre che nella stagione delle piogge perdono il colore, sono le gite classiche da Palenque. Stanno sulla Federale 199 verso Ocosingo: Agua Azul è dentro il tratto per cui il Foreign Office sconsiglia i viaggi non essenziali, per blocchi illegali, proteste e rischio di sequestro. Per questo è una giornata di riserva: se gli avvisi sono cambiati, le cascate si fanno solo con un tour organizzato dal paese, chiedendo in hotel la mattina se la strada è libera. Altrimenti si torna al sito per i sentieri e i gruppi di templi più lontani.",
      tratte: [
        { da: 'Palenque', a: 'Misol-Ha', km: 21, minuti: 25, mezzo: 'solo tour organizzato' },
        { da: 'Palenque', a: 'Agua Azul', km: 63, minuti: 66, mezzo: 'solo tour organizzato' },
      ],
      luoghi: [
        { nome: 'Cascata di Misol-Ha', gps: [17.3932, -92.0009], biglietto: 'Ingresso comunitario in contanti (importo non verificato)', nota: 'Coordinate approssimate.', fonti: [] },
        { nome: 'Cascate di Agua Azul', gps: [17.2557, -92.11595], biglietto: 'Ingresso comunitario in contanti (importo non verificato)', nota: 'Sulla Federale 199, nel tratto sconsigliato dal Foreign Office fra Rancho Nuevo e il bivio di Chancalá. Viaggiare Sicuri segnala in Chiapas rapine a stranieri e pedaggi chiesti dalle comunità rurali.', fonti: ['fcdo', 'vs', 'osm'] },
        { nome: 'Sentiero delle cascate e Gruppo Nord, sito di Palenque', nota: 'L\'alternativa senza rischi: sentieri nella foresta dentro il parco.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Palenque.',
      nota: 'Costume, scarpe da acqua e repellente. Yaxchilán e Bonampak, nella fascia di 40 km dal confine con il Guatemala sconsigliata dal Foreign Office, restano fuori.',
    },
    {
      numero: 12,
      titolo: 'Da Palenque a Xpujil',
      paginaSito: '/destinazioni/messico/calakmul',
      racconto:
        "Si torna verso Escárcega e si prosegue a est sulla Federale 186 fino a Xpujil, il paese di riferimento per Calakmul: una giornata di strada da fare tutta con la luce, con pochi paesi e pochi distributori dopo Escárcega. Lungo la 186 ci sono siti minori come Balam Ku, dove mi sono fermato nel mio viaggio, con un grande fregio in stucco conservato sotto una tettoia. Becán, circondato da un fossato, è il più grande dei siti vicini a Xpujil e nel tardo pomeriggio è quasi deserto.",
      tratte: [
        { da: 'Palenque', a: 'Escárcega', km: 214, minuti: 178 },
        { da: 'Escárcega', a: 'Balam Ku', km: 97, minuti: 95 },
        { da: 'Balam Ku', a: 'Becán', km: 54, minuti: 55 },
        { da: 'Becán', a: 'Xpujil', km: 8, minuti: 9, nelMioViaggio: 'Palenque-Xpujil 5-6 ore in tutto' },
      ],
      luoghi: [
        { nome: 'Balam Ku', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16.45', biglietto: '145 MXN per gli stranieri (2026)', gps: [18.56019, -89.94436], fonti: ['inah-balamku', 'osm'] },
        { nome: 'Becán', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16.45', biglietto: '155 MXN per gli stranieri (2026)', gps: [18.51667, -89.46667], fonti: ['inah-becan', 'osm'] },
        { nome: 'Xpuhil (sito)', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16.45', biglietto: '145 MXN per gli stranieri (2026)', gps: [18.51003, -89.40447], fonti: ['inah-xpuhil', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Xpujil o gli alloggi ecologici lungo la strada della riserva: pochi, da prenotare.',
      nota: 'Pieno a Escárcega. A Xpujil pochi bancomat e non sempre funzionanti: arriva con i contanti per due giorni. Cena presto, i locali chiudono presto.',
    },
    {
      numero: 13,
      titolo: 'Calakmul, nella Riserva della Biosfera',
      paginaSito: '/destinazioni/messico/calakmul',
      racconto:
        "Calakmul è stata una delle due grandi potenze del mondo maya classico, rivale di Tikal. Oggi è un sito immenso sepolto nella foresta della Riserva della Biosfera, patrimonio UNESCO per la cultura e per la natura: dalle piramidi più alte si vede solo foresta fino all'orizzonte, e lungo i sentieri capita di incontrare scimmie, tacchini ocellati e tucani. Dalla Federale 186, al bivio del chilometro 95, si entra nella strada della riserva: il sito è al chilometro 60. Non risulta un trasporto pubblico fino alle rovine: si va in auto o con un tour da Xpujil, partendo all'alba.",
      tratte: [
        { da: 'Xpujil', a: 'Calakmul', km: 116, minuti: 184, nelMioViaggio: 'strada della riserva lunga e stretta' },
        { da: 'Calakmul', a: 'Xpujil', km: 116, minuti: 184 },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Calakmul', orari: 'Ogni giorno 8-17, ultimo ingresso alle 16', biglietto: '210 MXN INAH più 215 MXN di quota della riserva (CONANP) per gli stranieri', web: 'lugares.inah.gob.mx', gps: [18.105, -89.81056], nota: 'Resta sui sentieri segnati. Acqua, cibo, repellente e scarpe chiuse: dentro la riserva non si compra niente.', fonti: ['inah-calakmul', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Xpujil.',
      costiNoti: ['Calakmul 210 MXN più 215 MXN CONANP'],
    },
    {
      numero: 14,
      fino: 15,
      titolo: 'Bacalar, la laguna dei sette colori',
      paginaSito: '/destinazioni/messico/bacalar',
      racconto:
        "Si continua verso est, si rientra in Quintana Roo (un'ora avanti) e si arriva a Bacalar. Chi parte presto si ferma a Kohunlich, un sito nella foresta poco prima di Chetumal con il tempio delle grandi maschere in stucco, e al Cenote Azul, un pozzo profondo dove si fa il bagno. Il giorno dopo è senza strada: a Bacalar ho fatto un tour in barca di due ore, con un'ora di kayak, che tocca il Canale dei Pirati, l'isola degli uccelli e i cenote dentro la laguna, dove l'acqua passa dal turchese al blu scuro. Il pomeriggio per il forte di San Felipe e il tramonto sul lungolaguna.",
      tratte: [
        { da: 'Xpujil', a: 'Kohunlich', km: 69, minuti: 69 },
        { da: 'Kohunlich', a: 'Cenote Azul', km: 65, minuti: 54 },
        { da: 'Cenote Azul', a: 'Bacalar', km: 4, minuti: 5, nelMioViaggio: 'Xpujil-Bacalar diretti circa 2 ore' },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Kohunlich', gps: [18.4196, -88.7906], biglietto: 'Biglietto INAH (prezzo 2026 non verificato)', nota: 'Ultimo ingresso alle 16, ora del Quintana Roo. Coordinate approssimate.', fonti: [] },
        { nome: 'Cenote Azul', gps: [18.64701, -88.41298], fonti: ['osm'] },
        { nome: 'Laguna di Bacalar, tour in barca e kayak', gps: [18.66993, -88.37578], biglietto: 'Prezzo da concordare al molo o in agenzia, in contanti', nota: 'La mattina l\'acqua è più calma e i colori più netti. Il kayak si noleggia anche da soli, ma con il vento del pomeriggio il ritorno è faticoso. Le stromatoliti non si calpestano; crema con moderazione, meglio biodegradabile.', fonti: ['osm'] },
        { nome: 'Fuerte de San Felipe', gps: [18.67694, -88.39528], biglietto: 'Pochi euro (prezzo non verificato)', nota: 'Forte del Settecento contro i pirati, con museo e vista sulla laguna; giorni di chiusura da controllare.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Locali sul lungolaguna', cosa: 'Tramonto; nel fine settimana conviene prenotare il tavolo', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Bacalar, sul lungolaguna, due notti. Molti pontili sono di hotel o club privati, con ingresso a pagamento.',
      costiNoti: ['Nel viaggio Messico Beach Life: tour in barca di 2 ore più un\'ora di kayak, pagato in loco'],
    },
    {
      numero: 16,
      titolo: 'Rientro a Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        "Da Bacalar a Cancún c'è una lunga tratta lungo la costa sulla Federale 307, passando per Tulum e Playa del Carmen; sul Tren Maya Bacalar e Cancún Aeropuerto sono sulla stessa rete. Si parte la mattina: il traffico più pesante è intorno a Tulum e Playa del Carmen, dove la statale attraversa i centri e i limiti di velocità sono controllati. L'auto si riconsegna in aeroporto con il pieno, controllando la carrozzeria con l'addetto e facendosi dare la ricevuta di chiusura del contratto.",
      tratte: [{ da: 'Bacalar', a: 'Aeroporto di Cancún', km: 335, minuti: 263, nelMioViaggio: '4-5 ore' }],
      luoghi: [
        { nome: 'Aeroporto internazionale di Cancún (CUN)', gps: [21.0407, -86.88176], nota: 'Arriva almeno tre ore prima del volo internazionale. Pieno prima, vicino all\'aeroporto i distributori sono pochi; i pesos avanzati si spendono prima dei controlli.', fonti: ['vs', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In volo. Chi ha un volo al mattino presto dorme vicino all\'aeroporto la sera prima: da Bacalar la strada è troppo lunga.',
      nota: 'Prima di ripartire controlla di aver pagato la Visitax.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Ek Balam', 'Valladolid', 'Chichén', 'Izamal', 'Mérida', 'Uxmal', 'Ruta Puuc', 'Campeche', 'Palenque', 'Xpujil', 'Bacalar'],
    ritorno: ['Bacalar', 'Cancún'],
    legenda: 'Linea piena: l\'anello da Cancún al Golfo, giù in Chiapas e di nuovo verso il Caribe. Tratteggio: rientro lungo la costa. Celestún e Calakmul sono gite in andata e ritorno da Mérida e da Xpujil.',
    notaTempi: 'Tempi stimati senza traffico (OSRM su OpenStreetMap). I topes dei paesi, i posti di controllo e le soste allungano tutto: le tappe lunghe si partono all\'alba e si chiudono con la luce.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'Tassa del Quintana Roo (Cancún, Bacalar) per ogni turista straniero, bambini compresi, solo online su visitax.gob.mx prima di ripartire. Nel 2026 vale 2,5 UMA, poco meno di 300 MXN; Viaggiare Sicuri riporta ancora 20,99 USD. Attenzione ai siti falsi che chiedono 30-40 USD.', fonti: ['vs', 'visitax', 'rmn-visitax'] },
        { voce: 'Patente', valore: 'Per noleggiare un\'auto la Farnesina raccomanda la patente internazionale insieme a quella italiana.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Come ci si muove',
      righe: [
        { voce: 'Auto', valore: 'Il modo più semplice per fare l\'anello, Calakmul compreso, ritirandola e riconsegnandola a Cancún. Responsabilità civile verso terzi obbligatoria: controlla che sia nel prezzo.' },
        { voce: 'Strade', valore: 'Mai di sera o di notte; autostrade principali invece delle strade secondarie (Viaggiare Sicuri). Il Foreign Office aggiunge di evitare le strade isolate e di usare, quando si può, le autostrade a pedaggio (cuota). Topes all\'ingresso di ogni paese, posti di controllo dell\'esercito.', fonti: ['vs', 'fcdo'] },
        { voce: 'Tren Maya', valore: 'Stazioni lungo quasi tutto l\'anello: Cancún Aeropuerto, Valladolid, Chichén Itzá, Izamal, Teya-Mérida, Edzná, San Francisco Campeche, Escárcega, Palenque, Xpujil, Calakmul e Bacalar. Biglietti dai canali ufficiali (sito di vendita, app, biglietteria); orari e prezzi si vedono solo scegliendo tratta e data. Gratis fino a tre bagagli per 50 kg in tutto, più il bagaglio a mano. Alcune stazioni sono fuori dai centri.', fonti: ['trenmaya'] },
        { voce: 'Bus ADO', valore: 'La rete di prima classe fra le città della penisola; Viaggiare Sicuri consiglia solo bus di prima categoria. Tratte e orari su ado.com.mx.', fonti: ['vs', 'ado'] },
        { voce: 'Da CUN', valore: 'Bus ADO al centro circa 140 MXN, circa mezz\'ora; taxi ufficiale al banco 550-700 MXN; Uber solo su prenotazione.', fonti: ['ado', 'poresto-bus'] },
      ],
    },
    {
      titolo: 'Soldi, telefono, ora',
      righe: [
        ...praticoMessico,
        { voce: 'Contanti', valore: 'Per paesi piccoli, cenote, barche di Celestún e Bacalar, ingressi comunitari e la zona di Calakmul, dove i bancomat sono pochi. A Chichén Itzá si paga con carta.' },
        { voce: 'SIM', valore: 'Telcel all\'OXXO o al 7-Eleven, con il passaporto; oppure un\'eSIM. Nella riserva di Calakmul il campo è scarso: mappe offline.' },
        { voce: 'Fuso', valore: 'Quintana Roo (Cancún, Bacalar) UTC-5: 6 ore indietro rispetto all\'Italia d\'inverno, 7 con l\'ora legale italiana (nel 2027 dal 28 marzo). Yucatán, Campeche e Chiapas UTC-6: un\'ora in meno, 7 e 8 ore indietro. Il Messico non usa più l\'ora legale. Conta il cambio d\'ora per treni e ultimi ingressi il giorno 2 e il giorno 14.' },
      ],
    },
    {
      titolo: 'Siti archeologici',
      righe: [
        { voce: 'Orari', valore: 'Quasi tutti 8-17 con ultimo ingresso alle 16 (alcuni alle 16.45); Uxmal e Chichén Itzá chiudono alle 16, con ultimo ingresso alle 15.', fonti: ['inah-uxmal', 'inah-chichen'] },
        { voce: 'Regole', valore: 'Niente cibo all\'ingresso, niente animali; videocamere professionali a pagamento.' },
        { voce: 'Domenica', valore: 'Gratis solo per messicani e residenti: è il giorno più affollato nei siti famosi.' },
        { voce: 'Quote doppie', valore: 'Ek Balam e Uxmal hanno la quota statale CULTUR oltre a quella INAH; Palenque e Calakmul la quota CONANP del parco o della riserva; Chichén Itzá dal 27 marzo 2026 ha un biglietto unico.', fonti: ['poresto-2026', 'inah-uxmal', 'dy-chichen'] },
      ],
    },
    {
      titolo: 'Clima',
      righe: [
        { voce: 'Quando', valore: 'Da novembre ad aprile, la stagione secca. Da maggio il caldo umido è forte, soprattutto nei siti senza ombra.' },
        { voce: 'Uragani', valore: 'Orientativamente da giugno a novembre nell\'Atlantico: controlla meteo e avvisi della protezione civile.', fonti: ['vs'] },
        { voce: 'Hanal Pixán', valore: 'A fine ottobre e inizio novembre Mérida e i paesi dello Yucatán festeggiano la versione maya del Día de los Muertos.' },
      ],
    },
    {
      titolo: 'Sicurezza e salute',
      righe: [
        { voce: 'Yucatán e Campeche', valore: 'Non sono fra le aree sconsigliate.', fonti: ['vs'] },
        { voce: 'Chiapas', valore: 'Il Foreign Office sconsiglia i viaggi non essenziali sulla Federale 199 fra Rancho Nuevo (San Cristóbal) e il bivio di Chancalá, appena fuori Palenque, e nella fascia di 40 km dal confine con il Guatemala. Viaggiare Sicuri segnala rapine a stranieri e pedaggi chiesti dalle comunità rurali, e raccomanda di non uscire dalle strade statali.', fonti: ['fcdo', 'vs'] },
        { voce: 'Tabasco', valore: 'Il Foreign Office segnala blocchi stradali illegali frequenti e invita all\'estrema prudenza: per questo l\'anello non passa da Villahermosa.', fonti: ['fcdo'] },
        { voce: 'Riviera Maya', valore: 'A Cancún, Playa del Carmen e Tulum furti di denaro e documenti frequenti; la costiera ha molti incidenti, specie di notte.', fonti: ['vs'] },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Foresta', valore: 'Repellente forte a Palenque e Calakmul. Viaggiare Sicuri segnala anche focolai di congiuntivite in Yucatán e Chiapas.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Truffe e fastidi',
      righe: [
        { voce: 'Guide abusive', valore: 'All\'ingresso di Chichén Itzá e Uxmal: le guide si scelgono prima o in biglietteria, con il cartellino INAH.' },
        { voce: 'Pedaggi improvvisati', valore: 'Nelle strade rurali del Chiapas; si resta sulle statali.', fonti: ['vs'] },
        { voce: 'Cambio', valore: 'Niente cambiavalute di strada: si preleva in banca.' },
        { voce: 'Multiproprietà', valore: 'Nella sala arrivi di Cancún: si tira dritto fino all\'uscita.' },
      ],
    },
    {
      titolo: 'A tavola',
      righe: [
        { voce: 'Yucatán', valore: 'Cochinita pibil, poc chuc, sopa de lima, papadzules, panuchos e salbutes; a Valladolid la longaniza affumicata; a Mérida le marquesitas la sera.' },
        { voce: 'Campeche', valore: 'Pan de cazón, camarones al coco, coctel campechano.' },
        { voce: 'Chiapas', valore: 'Caffè e cioccolato della regione; a Palenque cucina semplice in paese.' },
        { voce: 'Calakmul e Xpujil', valore: 'Pochi posti e semplici: per la giornata nella riserva ci si porta da mangiare.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Più mare', valore: 'Due o tre notti in più a Bacalar e Mahahual, come nel viaggio Messico Beach Life.' },
        { voce: 'Lineare con volo da Villahermosa', valore: 'Cancún-Mérida-Campeche-Palenque e volo da Villahermosa: si risparmia il ritorno ma si perdono Calakmul e Bacalar, e si passa dal Tabasco.', fonti: ['fcdo'] },
        { voce: 'Senza auto', valore: 'Tren Maya o ADO fra Cancún, Valladolid, Mérida, Campeche, Palenque e Bacalar; tour per Celestún, Ruta Puuc, Calakmul e, se gli avvisi lo permettono, le cascate. Servono giorni in più.' },
        { voce: 'Día de los Muertos', valore: 'A fine ottobre l\'Hanal Pixán a Mérida; per le tre notti dei morti a Oaxaca c\'è il viaggio Messico, Día de los Muertos.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Consolato onorario a Cancún', cosa: 'Stato dello Yucatán e municipi di Benito Juárez (Cancún) e Isla Mujeres; per Campeche e Chiapas l\'ambasciata', indirizzo: 'Av. Bonampak 45, Local 1, SM 3, 77500 Cancún', telefono: '+52 998 251 3522 · cancun.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Hospiten Cancún', cosa: 'Cancún, ospedale privato', indirizzo: 'Av. Bonampak 10, SM 10, Mza. 2 Lte. 7-A, Cancún', telefono: '+52 998 881 3700', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-cancun'] },
      { nome: 'Hospital Star Médica Mérida', cosa: 'Mérida, ospedale privato', indirizzo: 'Calle 26 n. 199, Col. Altabrisa, 97133 Mérida', telefono: '+52 999 930 2880 (opzione 1 per le urgenze)', web: 'starmedica.com', stato: 'ufficiale', fonti: ['starmedica'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Tren Maya', cosa: 'Stazioni, bagagli e acquisto dei biglietti', web: 'trenmaya.gob.mx', stato: 'ufficiale', fonti: ['trenmaya'] },
        { nome: 'ADO', cosa: 'Bus dall\'aeroporto di Cancún e fra le città', web: 'ado.com.mx', stato: 'ufficiale', fonti: ['ado'] },
        { nome: 'Ángeles Verdes', cosa: 'Assistenza stradale gratuita sulle federali', telefono: '078', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Ingressi e tasse',
      nota: 'Per Chichén Itzá il viaggio consiglia la guida Alejandro: il contatto è sulla pagina di Valladolid del sito.',
      voci: [
        { nome: 'INAH, Lugares', cosa: 'Orari e tariffe delle zone archeologiche', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
        { nome: 'Visitax', cosa: 'Pagamento online della tassa turistica del Quintana Roo', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Informazioni ufficiali',
      voci: [
        { nome: 'Viaggiare Sicuri e Dove Siamo nel Mondo', cosa: 'Avvisi della Farnesina e registrazione del viaggio', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
        { nome: 'Foreign Office britannico', cosa: 'Avvisi aggiornati su Chiapas, Federale 199 e Tabasco', web: 'gov.uk/foreign-travel-advice/mexico', stato: 'ufficiale', fonti: ['fcdo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Cancún' },
      { voce: 'Auto a noleggio, 15 giorni', nota: 'prezzo solo al momento della prenotazione, con assicurazione e benzina' },
      { voce: 'Visitax', costo: 'poco meno di 300 MXN', nota: '2,5 UMA nel 2026' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: 'biglietto unico 2026' },
      { voce: 'Ek Balam', costo: '691 MXN', nota: 'più 100 di parcheggio' },
      { voce: 'Uxmal', costo: '566 MXN' },
      { voce: 'Kabah, Sayil, Labná', costo: '155 + 145 + 145 MXN' },
      { voce: 'Edzná e Fuerte de San Miguel', costo: '210 + 145 MXN' },
      { voce: 'Palenque', costo: '425 MXN', nota: '210 INAH più 215 CONANP' },
      { voce: 'Calakmul', costo: '425 MXN', nota: '210 INAH più 215 CONANP' },
      { voce: 'Balam Ku, Becán', costo: '145 + 155 MXN' },
      { voce: 'Barca a Celestún', nota: 'a barca, prezzo non verificato' },
      { voce: 'Barca e kayak a Bacalar', nota: 'da concordare al molo' },
      { voce: 'Sombrero di Becal', costo: 'circa 800 MXN', nota: 'nel mio viaggio' },
      { voce: 'Hotel, 15 notti', nota: 'l\'entroterra costa molto meno della Riviera Maya' },
      { voce: 'Ingressi dei siti in tutto', costo: 'circa 3.900 MXN a persona', nota: 'circa 185 €, con Balam Ku e Becán; Kohunlich e parcheggi esclusi' },
    ],
    nota: 'Le tariffe dei siti sono quelle ufficiali 2026 per gli stranieri; Tren Maya, auto e alloggi mostrano il prezzo solo al momento della prenotazione.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità', 'Stampa di alloggi e volo di ritorno', 'Patente italiana e internazionale', 'Carta di credito del conducente per il deposito', 'Ricevuta della Visitax', 'Polizza sanitaria', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Vestiti leggeri a maniche lunghe per sole e zanzare', 'Scarpe chiuse per i siti e i sentieri della foresta', 'Cappello e occhiali da sole', 'Costume e telo per cenote e laguna', 'Scarpe da acqua'] },
    { gruppo: 'Strada e foresta', voci: ['Repellente forte, formula tropicale', 'Borraccia e scorta d\'acqua in macchina', 'Contanti in pesos per due giorni a Calakmul', 'Mappe offline', 'Torcia frontale', 'Spuntini per la giornata nella riserva'] },
    { gruppo: 'Salute', voci: ['Crema solare biodegradabile', 'Antidiarroico e gastroprotettore', 'Collirio', 'Adattatore per prese A/B'] },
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
        { it: 'Il pieno, per favore', loc: 'lleno, por favor' },
        { it: 'La strada è libera?', loc: '¿está libre la carretera?', nota: 'prima delle gite sulla Federale 199' },
        { it: 'Dov\'è la biglietteria?', loc: '¿dónde está la taquilla?' },
        { it: 'A che ora è l\'ultimo ingresso?', loc: '¿a qué hora es el último acceso?' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Acqua in bottiglia', loc: 'agua embotellada' },
        { it: 'Senza ghiaccio', loc: 'sin hielo' },
        { it: 'Poco piccante', loc: 'que no pique mucho' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Yucatán completo', path: '/viaggi/messico-yucatan-completo' },
    { titolo: 'Valladolid', path: '/destinazioni/messico/valladolid' },
    { titolo: 'Mérida', path: '/destinazioni/messico/merida' },
    { titolo: 'Uxmal e la Ruta Puuc', path: '/destinazioni/messico/uxmal-ruta-puuc' },
    { titolo: 'Campeche', path: '/destinazioni/messico/campeche' },
    { titolo: 'Palenque', path: '/destinazioni/messico/palenque' },
    { titolo: 'Calakmul', path: '/destinazioni/messico/calakmul' },
    { titolo: 'Bacalar', path: '/destinazioni/messico/bacalar' },
  ],
  consultate: 'Tariffe INAH consultate il 5 novembre 2026, Uxmal, avvisi e consolati il 2 dicembre 2026. Prezzi dei siti e avvisi sul Chiapas cambiano: prima di partire guarda la fonte ufficiale.',
  nonVerificato: [
    'Orari e prezzi del Tren Maya per le singole tratte: il sito ufficiale non pubblica un listino generale',
    'Tratte e orari dei bus ADO fra Mérida, Campeche, Palenque e Bacalar',
    'Prezzo della barca e quota della riserva a Celestún (circa 1.800 MXN a barca secondo una guida non datata)',
    'Ingressi comunitari di Misol-Ha e Agua Azul e stato della Federale 199 alla partenza',
    'Prezzo 2026 di Kohunlich, del cenote Xcanché e del forte di San Felipe a Bacalar',
    'Ospedali privati a Campeche, Palenque e Xpujil: nessun dato affidabile trovato (in emergenza 911)',
    'Coordinate di Escárcega, Palenque paese, Xpujil, Kohunlich e Misol-Ha: approssimate',
    'Nomi di ristoranti e alloggi a Palenque, Xpujil e Bacalar: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiMessico,
    ...fontiDaBeachLife,
    { id: 'inah-uxmal', titolo: 'INAH, Lugares: Uxmal (consultata il 2/12/2026)', url: 'https://lugares.inah.gob.mx/en/node/5797' },
    { id: 'inah-kabah', titolo: 'INAH, Lugares: Kabah', url: 'https://lugares.inah.gob.mx/en/node/5504' },
    { id: 'inah-sayil', titolo: 'INAH, Lugares: Sayil', url: 'https://lugares.inah.gob.mx/en/node/4458' },
    { id: 'inah-labna', titolo: 'INAH, Lugares: Labná', url: 'https://lugares.inah.gob.mx/en/node/4427' },
    { id: 'inah-edzna', titolo: 'INAH, Lugares: Edzná', url: 'https://lugares.inah.gob.mx/en/node/5755' },
    { id: 'inah-fsm', titolo: 'INAH, Lugares: Fuerte de San Miguel', url: 'https://lugares.inah.gob.mx/en/node/4261' },
    { id: 'inah-palenque', titolo: 'INAH, Lugares: Palenque', url: 'https://lugares.inah.gob.mx/en/node/4853' },
    { id: 'inah-palenque-museo', titolo: 'INAH, Lugares: museo di sito Alberto Ruz L\'Huillier', url: 'https://lugares.inah.gob.mx/en/node/4293' },
    { id: 'inah-calakmul', titolo: 'INAH, Lugares: Calakmul', url: 'https://lugares.inah.gob.mx/en/node/5551' },
    { id: 'inah-balamku', titolo: 'INAH, Lugares: Balamkú', url: 'https://lugares.inah.gob.mx/en/node/5435' },
    { id: 'inah-becan', titolo: 'INAH, Lugares: Becán', url: 'https://lugares.inah.gob.mx/en/node/5441' },
    { id: 'inah-xpuhil', titolo: 'INAH, Lugares: Xpuhil', url: 'https://lugares.inah.gob.mx/en/node/5841' },
    { id: 'trenmaya', titolo: 'Tren Maya, sito ufficiale', url: 'https://www.trenmaya.gob.mx/' },
    { id: 'fcdo', titolo: 'Foreign Office britannico, Mexico travel advice', url: 'https://www.gov.uk/foreign-travel-advice/mexico' },
    { id: 'mxdesc-celestun', titolo: 'México Desconocido, Celestún: cosa fare e come arrivare', url: 'https://www.mexicodesconocido.com.mx/celestun-un-paraiso-para-disfrutar-del-avistamiento-de-flamencos.html' },
  ],
}
