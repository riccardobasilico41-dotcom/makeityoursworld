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
 * Guida PDF «Messico island hopping». Il racconto viene da
 * src/content/viaggi/101-messico-island-hopping.md e dai dati di
 * src/content/viaggi-dati/messico-island-hopping.ts: una proposta che combina
 * più viaggi reali di Rick. La prima persona resta solo dove c'è nel markdown
 * (Holbox, Naj Casa Holbox, Tulum, Caleta Tankah, il cenote vicino a Dos Ojos,
 * El Paraíso, Chichén Itzá, Ik Kil, Valladolid, i ristoranti di Cancún, i
 * giudizi su Isla Contoy e Cozumel); il resto è impersonale.
 *
 * Informazioni pratiche verificate il 22/12/2026 (vedi «Nota su questa bozza»
 * del markdown): traghetti per Holbox e Cozumel, Isla Contoy, Tulum, Visitax.
 * Ingresso, salute, sicurezza, ambasciata, cambio e frasario di base vengono
 * dalla guida «Messico Beach Life», senza modificarla; da lì anche coordinate
 * (OpenStreetMap), contatti dei traghetti per Holbox, ospedali e alcune fonti.
 * Coordinate di Isla Contoy e di San Miguel de Cozumel dai dati del viaggio
 * (Wikipedia). Distanze e tempi su strada: OSRM su dati OpenStreetMap; le
 * traversate in traghetto sono in linea d'aria.
 */

const fontiDaBeachLife = guidaMessicoBeachLife.fonti.filter((f) =>
  [
    'visitax',
    'rmn-visitax',
    'dy-chichen',
    'inah-chichen',
    'poresto-tulum',
    'inah-tulum',
    'poresto-bus',
    'tyuc-ferry',
    'ruptura-ferry',
    'ruptura-squalo',
    'ruptura-conanp',
    'ado',
    'hospiten-cancun',
    'hospiten-rm',
  ].includes(f.id),
)

export const guidaMessicoIslandHopping: Guida = {
  slug: 'messico-island-hopping',
  tripSlug: 'messico-island-hopping',
  paese: 'Messico',
  titolo: 'Messico island hopping',
  sottotitolo:
    'Quattordici giorni senza auto da Cancún: Isla Contoy, Holbox e lo squalo balena, Chichén Itzá all\'apertura, Tulum, un cenote in grotta e lo snorkeling di Cozumel. Traghetti, tour, ingressi 2026 e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "L'idea è semplice: mare e niente stress nell'entroterra. Tre isole, Holbox, Isla Contoy e Cozumel, due basi sulla Riviera, Cancún e Tulum, e solo le escursioni a terra che per me non si saltano: Chichén Itzá con un cenote accanto, le rovine di Tulum con Playa Paraíso e un cenote chiuso della zona di Dos Ojos.",
    "Holbox, Tulum, i cenote e Chichén Itzá vengono dal viaggio Messico Beach Life; Isla Contoy e Cozumel dagli altri miei viaggi in Messico. Niente auto a noleggio: si va di traghetto, bus ADO e qualche tour. L'unica notte nell'entroterra è a Valladolid, per entrare a Chichén Itzá all'apertura.",
    'Traghetti, quote dei parchi e ingressi li ho ricontrollati il 22 dicembre 2026. Le tariffe cambiano spesso, soprattutto quelle dei traghetti: qui trovi sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con tratte, tempi, coordinate GPS e QR',
    'Traghetti per Holbox e Cozumel: compagnie, prezzi 2026, ultime corse',
    'Isla Contoy: regole del parco, quota 2026 e giorno di riserva',
    'Squalo balena, bioluminescenza e stagioni: quando ha senso partire',
    'Ingressi 2026 di Chichén Itzá e Tulum con il Parque del Jaguar',
    'Visitax del Quintana Roo e il fuso dello Yucatán, un\'ora indietro',
    'Consolati onorari di Cancún e Playa del Carmen, ambasciata, ospedali',
    'Budget, valigia da barca e da cenote, frasario',
  ],
  tappe: [
    { nome: 'Cancún', gps: [21.16056, -86.8475], giorno: 'G1-2 · G13-14', etichetta: 'destra' },
    { nome: 'Isla Contoy', gps: [21.50639, -86.79833], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Chiquilá', gps: [21.42777, -87.33934], giorno: 'G3 · G6', etichetta: 'sotto' },
    { nome: 'Holbox', gps: [21.52213, -87.37831], giorno: 'G3-5', etichetta: 'sopra' },
    { nome: 'Valladolid', gps: [20.69025, -88.2017], giorno: 'G6-7', etichetta: 'destra' },
    { nome: 'Chichén Itzá', gps: [20.68288, -88.56872], giorno: 'G7', etichetta: 'sinistra' },
    { nome: 'Tulum', gps: [20.21457, -87.42946], giorno: 'G8-10', etichetta: 'sinistra' },
    { nome: 'Dos Ojos', gps: [20.32473, -87.39061], giorno: 'G10', etichetta: 'sinistra' },
    { nome: 'Playa del Carmen', gps: [20.64628, -87.08079], giorno: 'G11 · G13', etichetta: 'sinistra' },
    { nome: 'Cozumel', gps: [20.51044, -86.94925], giorno: 'G11-12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Cancún',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        "Si atterra a Cancún e si dorme in città. Il centro, vicino al terminal ADO, è più economico e comodo per i bus dei giorni dopo; la zona hotelera ha le spiagge, ma Cancún è cara, soprattutto lì. La prima sera basta una passeggiata a Parque las Palapas, con lo street food intorno alla piazza. Conviene prelevare contanti in abbondanza già qui, in un bancomat dentro una banca, e comprare una SIM: Holbox, Contoy e Cozumel si pagano in buona parte in contanti.",
      tratte: [
        { da: 'Aeroporto di Cancún', a: 'Terminal ADO Cancún Centro', km: 20, minuti: 25, mezzo: 'bus ADO', nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di Cancún (CUN)', gps: [21.0407, -86.88176], nota: 'Bus ADO dal banco degli arrivi al terminal del centro, circa 140 MXN; va anche a Playa del Carmen e Tulum. Taxi ufficiali a tariffa fissa al banco nel terminal, più cari per la zona hotelera. Nella sala arrivi molti «addetti ai trasporti» vendono multiproprietà: si tira dritto fino all\'uscita.', fonti: ['ado', 'poresto-bus', 'osm'] },
        { nome: 'Terminal ADO Cancún Centro', gps: [21.16433, -86.82664], web: 'ado.com.mx', nota: 'Da qui partono i bus per Chiquilá, Valladolid, Tulum e Playa del Carmen.', fonti: ['ado', 'osm'] },
        { nome: 'Parque de las Palapas', gps: [21.16121, -86.8276], nota: 'La sera bancarelle e street food intorno alla piazza.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Street food al Parque de las Palapas', cosa: 'Banchi intorno alla piazza, la sera', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro di Cancún, vicino al terminal ADO, per spendere meno e prendere i bus; la zona hotelera per stare sulla spiaggia, ma è cara.',
      nota: 'Visitax pagato online prima di partire, solo su visitax.gob.mx. Contanti per Contoy e Holbox.',
    },
    {
      numero: 2,
      titolo: 'Isla Contoy, giornata in barca',
      paginaSito: '/consigli/holbox-cozumel-isla-mujeres-o-contoy',
      racconto:
        "Isla Contoy è un'isola piccola e protetta, a nord di Isla Mujeres, abitata soprattutto da uccelli marini. Ci si va in barca in giornata, con una sosta per lo snorkeling. Per me merita: ha il clima da isola deserta di un reality, con la spiaggia bianca e nient'altro intorno. Le gite costavano sui 100-150 dollari a persona quando le ho fatte io, e le vendono anche i grandi hotel di Cancún; oggi si parte da circa 140-180 dollari, più la quota del parco. Sull'isola si resta qualche ora. La sera, a Cancún, c'è Navíos, il mio preferito: si cena sul molo e spesso c'è un coccodrillo che ti fissa dall'acqua.",
      tratte: [],
      senzaStrada: 'Giornata in barca con l\'operatore del tour: punto di partenza, orari e durata della traversata dipendono dal tour scelto.',
      luoghi: [
        { nome: 'Parco nazionale Isla Contoy', gps: [21.50639, -86.79833], biglietto: 'Quota del parco 225 MXN a persona (2026), spesso chiesta in contanti al molo; tour condiviso da circa 140-180 USD', nota: 'Non ci sono traghetti: si va solo con gli operatori autorizzati, al massimo 200 visitatori al giorno, quindi si prenota per tempo. Bagno solo nella spiaggia indicata dalla guida, niente plastica usa e getta, niente droni. Con il vento forte la capitaneria chiude il porto e la gita salta.', fonti: ['poresto-contoy', 'cti-contoy', 'wiki-contoy'] },
      ],
      mangiare: [
        { nome: 'Navíos, zona hotelera di Cancún', cosa: 'Il mio preferito: si cena sul molo, spesso con un coccodrillo che guarda dall\'acqua', stato: 'usato', fonti: [] },
      ],
      dormire: 'Cancún, centro o zona hotelera.',
      nota: 'Mettila all\'inizio del viaggio: se il porto è chiuso, la gita si sposta al giorno 13. Maglia a maniche lunghe al posto della crema.',
      costiNoti: ['Tour condiviso da circa 140-180 USD a persona', 'Quota del parco 225 MXN (2026)'],
    },
    {
      numero: 3,
      titolo: 'Da Cancún a Holbox',
      paginaSito: '/destinazioni/messico/holbox',
      racconto:
        "Dal terminal ADO di Cancún si va a Chiquilá in bus, circa tre ore, tre ore e mezza. Al porto si prende il traghetto: circa venti minuti e si è a Holbox. Sull'isola non ci sono auto: ci si muove a piedi, in bici o con i golf cart che fanno da taxi, e le strade sono di sabbia. Il pomeriggio si va a Punta Mosquito, una lingua di sabbia a est del paese che si raggiunge camminando nell'acqua bassa. In serata, nella stagione giusta, la bioluminescenza: per me uno dei momenti più belli del viaggio. Le zanzare però sono spietate. Io ho dormito alla Naj Casa Holbox, in paese, a pochi minuti a piedi dalla spiaggia e dal molo.",
      tratte: [
        { da: 'Cancún', a: 'Chiquilá', km: 147, minuti: 133, mezzo: 'bus ADO', nelMioViaggio: 'circa 3-3,5 ore in bus' },
        { da: 'Chiquilá', a: 'Holbox', km: 11, minuti: 25, mezzo: 'traghetto', nelMioViaggio: '20-25 minuti di traversata' },
      ],
      luoghi: [
        { nome: 'Porto di Chiquilá', gps: [21.42777, -87.33934], fonti: ['osm'] },
        { nome: 'Traghetto Chiquilá-Holbox', orari: 'Corse frequenti dalle 6 circa fino alle 21-21.30', biglietto: 'Circa 330 MXN a tratta per un adulto (2026)', nota: 'Due compagnie, 9 Hermanos e Holbox Express. Si compra al porto: in alta stagione conviene arrivare con un po\' di anticipo.', fonti: ['cti-holbox', 'ferryscanner', 'directferries'] },
        { nome: 'Punta Mosquito', gps: [21.54307, -87.35312], nota: 'A piedi nell\'acqua bassa dal paese. La bioluminescenza si vede meglio da maggio a settembre, nelle notti senza luna. Repellente in abbondanza.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox, in paese, a pochi minuti a piedi dalla spiaggia e dal molo (ci ho dormito io). Fuori dal paese gli hotel sono più isolati.',
      nota: 'Golf cart taxi a prezzo da concordare prima di salire. A Holbox i bancomat sono pochissimi: si arriva con i contanti per tutti i giorni dell\'isola.',
      costiNoti: ['Traghetto circa 330 MXN a tratta'],
    },
    {
      numero: 4,
      titolo: 'Holbox: lo squalo balena',
      paginaSito: '/esperienze/messico/squalo-balena-holbox',
      racconto:
        "L'escursione per nuotare con lo squalo balena dura tutta la giornata, circa otto ore. Costa parecchio, ma vale ogni peso: se dovessi consigliare una sola attività di tutto il viaggio sarebbe questa. Le barche partono presto e vanno al largo, dove gli squali si nutrono di plancton. Si entra in acqua a turni di due o tre persone con la guida, senza toccarli e a distanza. Ne abbiamo visti un paio. Fuori stagione questo giorno diventa Cabo Catoche, la punta nord della penisola, con snorkeling sulla barriera bassa.",
      tratte: [],
      senzaStrada: 'Giornata in barca dal molo di Holbox: partenza verso le 7-8, rientro nel primo pomeriggio.',
      luoghi: [
        { nome: 'Uscita con lo squalo balena', biglietto: 'Prezzo che cambia per stagione e operatore: chiedi se il braccialetto del parco è incluso', nota: 'Stagione da metà maggio a metà settembre circa, con luglio e agosto come mesi migliori; all\'inizio gli avvistamenti non sono garantiti. Solo operatori autorizzati. Niente contatto, niente flash.', fonti: ['ruptura-squalo', 'ruptura-conanp'] },
        { nome: 'Cabo Catoche (fuori stagione)', nota: 'La punta nord della penisola, con snorkeling sulla barriera bassa; tour organizzati in paese.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Naj Casa Holbox.',
      nota: 'Chi soffre il mal di mare prenda i rimedi prima di salire in barca. Crema biodegradabile, maglia a maniche lunghe, acqua.',
    },
    {
      numero: 5,
      titolo: 'Holbox: le 3 Islas e la spiaggia',
      paginaSito: '/esperienze/messico/tour-3-islas-holbox',
      racconto:
        "Giornata lenta. La mattina il tour delle 3 Islas, circa tre ore in barca tra Isla Pájaros, il cenote di Yalahau e Isla Pasión, con fenicotteri, mangrovie e uccelli. Per me è carino ma un po' ripetitivo, se nel viaggio si sono già viste cose simili; resta comunque meglio di una giornata ferma in spiaggia. Il pomeriggio si sta sulla spiaggia davanti al paese, con l'acqua bassa e calma, e la sera si guarda il tramonto dal lato ovest. È l'ultima sera sull'isola: conviene controllare di avere i contanti per i giorni dopo.",
      tratte: [],
      senzaStrada: 'Tour in barca di circa 3 ore dal paese, poi tutto a piedi o in bici.',
      luoghi: [
        { nome: 'Tour delle 3 Islas (Isla Pájaros, cenote di Yalahau, Isla Pasión)', gps: [21.50159, -87.38835], nota: 'Tour condiviso prenotato in paese. Ingresso al cenote di Yalahau a parte, in contanti.', fonti: ['osm'] },
        { nome: 'Spiaggia davanti al paese', nota: 'Acqua bassa e calma; i beach club spesso chiedono una spesa minima. Tramonto dal lato ovest.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Locali del paese', cosa: 'Pesce e cucina semplice', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Naj Casa Holbox.',
      nota: 'Bici a noleggio per girare il paese.',
    },
    {
      numero: 6,
      titolo: 'Da Holbox a Valladolid',
      paginaSito: '/destinazioni/messico/valladolid',
      racconto:
        "Traghetto per Chiquilá la mattina e poi verso Valladolid, nell'interno. Senza auto ci sono due modi: un transfer prenotato da Chiquilá, il più comodo, oppure il bus ADO via Cancún, più lungo. Si arriva nel pomeriggio, con il tempo per un giro intorno alla piazza principale e un bagno al cenote Zací, in pieno centro. Valladolid è una cittadina coloniale tranquilla, e la sera si gira bene a piedi. Si mangia yucateco: da Conato 1910, nonostante il nome, si mangia bene; Ix Cat Ik fa cucina maya tipica ma turistica, che a me dopo un po' aveva stufato.",
      tratte: [
        { da: 'Holbox', a: 'Chiquilá', km: 11, minuti: 25, mezzo: 'traghetto' },
        { da: 'Chiquilá', a: 'Valladolid', km: 161, minuti: 141, mezzo: 'transfer prenotato (o ADO via Cancún, più lungo)' },
      ],
      luoghi: [
        { nome: 'Centro di Valladolid e convento di San Bernardino', gps: [20.68579, -88.20993], fonti: ['osm'] },
        { nome: 'Cenote Zací', gps: [20.69167, -88.19736], nota: 'In pieno centro.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Conato 1910, Valladolid', cosa: 'Cucina yucateca: nonostante il nome, si mangia bene', stato: 'usato', fonti: [] },
        { nome: 'Ix Cat Ik, Valladolid', cosa: 'Cucina maya tipica ma turistica', stato: 'usato', fonti: [] },
      ],
      dormire: 'Valladolid, centro storico intorno alla piazza.',
      nota: 'Entrando nello Yucatán l\'orologio va indietro di un\'ora rispetto a Holbox.',
    },
    {
      numero: 7,
      titolo: 'Chichén Itzá all\'apertura e il cenote Ik Kil',
      paginaSito: '/esperienze/messico/chichen-itza',
      racconto:
        "Da Valladolid si va a Chichén Itzá presto, in colectivo, bus o taxi, per entrare alle 8, prima dei pullman da Cancún e del caldo. Io ci sono stato quattro volte; nella visita del viaggio Messico Beach Life sono rimasto circa due ore. Ho pagato con carta alla cassa e, nell'ufficio dietro l'ingresso, mi sono fatto mettere il timbro gratuito sul passaporto. Dopo la visita si va al cenote Ik Kil, a pochi minuti: un cenote aperto, profondo, con le liane che scendono fino all'acqua. Io ci ho pranzato, tardi, e ho pagato con carta alla cassa. Nel pomeriggio si torna a Valladolid; chi vuole un'altra tappa vicino al paese ha la distilleria di agave Mayapán.",
      tratte: [
        { da: 'Valladolid', a: 'Chichén Itzá', km: 42, minuti: 45, mezzo: 'colectivo, bus o taxi' },
        { da: 'Chichén Itzá', a: 'Cenote Ik Kil', km: 3, minuti: 5, mezzo: 'taxi' },
        { da: 'Cenote Ik Kil', a: 'Valladolid', km: 40, minuti: 43, mezzo: 'colectivo, bus o taxi' },
      ],
      luoghi: [
        { nome: 'Chichén Itzá', orari: 'Ogni giorno 8-16, ultimo ingresso alle 15', biglietto: '697 MXN per gli stranieri con il biglietto unico in vigore dal 27 marzo 2026', web: 'lugares.inah.gob.mx', gps: [20.68288, -88.56872], nota: 'Si paga con carta alla cassa. Timbro gratuito per il passaporto all\'ufficio dietro l\'ingresso. La domenica entrano gratis i messicani, ed è il giorno più affollato.', fonti: ['inah-chichen', 'dy-chichen', 'osm'] },
        { nome: 'Cenote Ik Kil', gps: [20.66113, -88.5505], orari: 'Chiude alle 17', biglietto: 'Nel mio viaggio 320 MXN, pagati con carta', nota: 'Cenote aperto, profondo, con le liane fino all\'acqua. Tra tarda mattina e primo pomeriggio arrivano i gruppi.', fonti: ['osm'] },
        { nome: 'Distilleria di agave Mayapán', nota: 'Vicino a Valladolid. Visite guidate di circa mezz\'ora con degustazione.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Pranzo al cenote Ik Kil', cosa: 'Pranzo tardi dopo il bagno', stato: 'usato', fonti: [] },
      ],
      dormire: 'Valladolid, centro storico.',
      costiNoti: ['Chichén Itzá 697 MXN (biglietto unico 2026)', 'Ik Kil 320 MXN nel mio viaggio'],
    },
    {
      numero: 8,
      titolo: 'Da Valladolid a Tulum, il pomeriggio al mare',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        "Bus ADO la mattina da Valladolid a Tulum, circa due ore, e si torna nel fuso del Quintana Roo. Tulum è la base per tre notti. Il paese è nell'interno, le spiagge e gli hotel sulla costa sono a qualche chilometro: ci si muove in bici, in colectivo o in taxi, con il prezzo deciso prima. Il pomeriggio si sta al mare. A Tulum molti beach club sono cari e così così: conviene scegliere bene dove sedersi e dove mangiare. A nord del paese c'è Caleta Tankah, con un cenote dentro la caleta, molto carino. Io ci sono entrato con il mare poco invitante, poi è uscito il sole e la giornata è cambiata. A Tulum ho dormito in una villa.",
      tratte: [
        { da: 'Valladolid', a: 'Tulum', km: 104, minuti: 95, mezzo: 'bus ADO', nelMioViaggio: 'circa 2 ore in bus' },
        { da: 'Tulum', a: 'Caleta Tankah', km: 3, minuti: 6, mezzo: 'bici, colectivo o taxi' },
      ],
      luoghi: [
        { nome: 'Caleta Tankah', gps: [20.23168, -87.4181], biglietto: '300 MXN a persona nel mio viaggio, solo contanti', nota: 'Non c\'è rimborso in nessun caso, nemmeno dopo pochi minuti: pensaci prima di pagare.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Tulum: il paese per spendere meno, la zona della costa per stare vicino al mare. Io ho dormito in una villa.',
      nota: 'Lettini dei beach club a pagamento o con consumazione minima. Taxi con il prezzo deciso prima di salire.',
      costiNoti: ['Caleta Tankah 300 MXN, solo contanti, senza rimborso'],
    },
    {
      numero: 9,
      titolo: 'Le rovine di Tulum e Playa Paraíso',
      paginaSito: '/destinazioni/messico/tulum',
      racconto:
        "Si entra alle 8 al sito archeologico di Tulum, sulla scogliera sopra il Caribe, prima del caldo e dei gruppi. Il sito è piccolo e si vede in un'ora o poco più; dal belvedere si vede El Castillo a picco sul mare. Le rovine sono molto belle, ma tra parco e zona archeologica il conto sale: si entra dal Parque del Jaguar, a pagamento, con un trenino elettrico fino all'ingresso. Poi si scende a Playa Paraíso, una delle spiagge più belle che ho visto in Messico; anche l'accesso passa dal Parque del Jaguar, e con il bel tempo ne vale la pena. Io mi sono fermato da El Paraíso Hotel Tulum, il secondo beach club sulla destra entrando in spiaggia.",
      tratte: [
        { da: 'Tulum, zona archeologica', a: 'Playa Paraíso', km: 9, minuti: 16 },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Tulum e Parque del Jaguar', orari: '8-17, ultimo ingresso alle 15.30', biglietto: '165 MXN per gli stranieri tra parco nazionale e zona archeologica, più 100 MXN per il Parque del Jaguar (2026)', gps: [20.21457, -87.42946], nota: 'Si entra dal Parque del Jaguar, con un trenino elettrico fino all\'ingresso. Contanti: alla cassa la carta non è sempre accettata.', fonti: ['dy-tulum', 'poresto-tulum', 'inah-tulum', 'osm'] },
        { nome: 'Playa Paraíso', gps: [20.20404, -87.43127], nota: 'Accesso dal Parque del Jaguar. El Paraíso Hotel Tulum è il secondo beach club a destra entrando in spiaggia, con i lettini a pagamento.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Beach club El Paraíso Hotel Tulum', cosa: 'Pranzo e pomeriggio a Playa Paraíso, lettini a pagamento', stato: 'usato', fonti: [] },
      ],
      dormire: 'Tulum, una villa (nel mio viaggio).',
      costiNoti: ['Tulum 165 MXN più 100 MXN di Parque del Jaguar (stranieri, 2026)'],
    },
    {
      numero: 10,
      titolo: 'Un cenote chiuso nella zona di Dos Ojos',
      paginaSito: '/consigli/quali-cenote-scegliere',
      racconto:
        "I cenote sono di tre tipi, aperti, semiaperti e chiusi, e vale la pena provarli tutti e tre. Ik Kil è aperto; oggi tocca a uno chiuso, che per me sono i più belli. La zona è quella tra Tulum e Puerto Aventuras, con Dos Ojos e gli altri cenote del sistema Sac Actun: sono tutti bellissimi. Io ho fatto il bagno in un cenote vicino a Dos Ojos: si scende dentro una vera grotta, con stalattiti e acqua limpidissima. A Puerto Aventuras c'è anche Río Secreto, molto bello, ma i cenote di questa zona costano circa un terzo e sono molto simili. Chi vuole, nel pomeriggio passa da Akumal per lo snorkeling con le tartarughe: bello, ma affollato e niente di eccezionale.",
      tratte: [
        { da: 'Tulum', a: 'Cenote Dos Ojos', km: 20, minuti: 26, mezzo: 'colectivo sulla statale o taxi' },
      ],
      luoghi: [
        { nome: 'Cenote vicino a Dos Ojos (sistema Sac Actun)', gps: [20.32473, -87.39061], nota: 'Cenote in grotta, con stalattiti. Ingressi a parte, spesso solo in contanti; prezzo da vedere sul posto. Col colectivo si scende all\'ingresso del cenote. Torcia e maschera utili.', fonti: ['osm'] },
        { nome: 'Río Secreto, Puerto Aventuras', nota: 'Molto bello, ma costa circa il triplo dei cenote della zona.', fonti: [] },
        { nome: 'Akumal', nota: 'Snorkeling con le tartarughe dalla spiaggia; l\'accesso alla baia è regolato. Bello, ma affollato.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Tulum, una villa (nel mio viaggio).',
      nota: 'Nei cenote spesso le creme normali non sono ammesse: maglia da bagno a maniche lunghe o crema biodegradabile.',
    },
    {
      numero: 11,
      titolo: 'Da Tulum a Cozumel, passando per Playa del Carmen',
      paginaSito: '/destinazioni/messico/playa-del-carmen',
      racconto:
        "Bus ADO da Tulum a Playa del Carmen, circa 45 minuti, e poi il traghetto per Cozumel. Playa del Carmen per me non vale una tappa: qui ci si passa solo, dal terminal al molo. A Cozumel si dorme due notti a San Miguel, il paese davanti all'arrivo dei traghetti. Il pomeriggio è libero: un giro sul lungomare, un bagno da una delle spiagge a sud del paese, e la sera il tramonto sul mare verso la costa. Conviene prenotare qui l'uscita di snorkeling del giorno dopo e chiedere com'è il mare.",
      tratte: [
        { da: 'Tulum', a: 'Playa del Carmen', km: 63, minuti: 52, mezzo: 'bus ADO', nelMioViaggio: 'circa 45 minuti' },
        { da: 'Playa del Carmen', a: 'Cozumel', km: 18, minuti: 40, mezzo: 'traghetto (linea d\'aria)', nelMioViaggio: '35-45 minuti di traversata' },
      ],
      luoghi: [
        { nome: 'Traghetto Playa del Carmen-Cozumel', biglietto: 'Ultramar circa 420 MXN a tratta più una piccola tassa municipale (dal 26 novembre 2026); Xcaret Xailing circa 415 MXN', nota: 'Due compagnie, Ultramar e Xcaret Xailing. Il biglietto di andata e ritorno vale solo con la stessa compagnia. Gli ultimi traghetti da Cozumel partono tra le 20 e le 20.30. Da Cancún non c\'è un traghetto diretto per Cozumel.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { nome: 'San Miguel de Cozumel', gps: [20.51044, -86.94925], nota: 'Il paese davanti al molo dei traghetti, con il lungomare.', fonti: ['wiki-cozumel'] },
      ],
      mangiare: [],
      dormire: 'Cozumel, San Miguel, vicino al molo dei traghetti, due notti.',
      costiNoti: ['Traghetto circa 420 MXN (Ultramar) o 415 MXN (Xcaret Xailing) a tratta'],
    },
    {
      numero: 12,
      titolo: 'Cozumel: lo snorkeling di El Cielo ed El Cielito',
      paginaSito: '/consigli/holbox-cozumel-isla-mujeres-o-contoy',
      racconto:
        "L'uscita in barca per lo snorkeling si fa con un operatore autorizzato del Parco nazionale Arrecifes de Cozumel. A Cozumel lo snorkeling è carino, niente di esagerato, a parte El Cielo ed El Cielito: con il bel tempo sono il top. El Cielo è un fondale di sabbia bianca con l'acqua bassa e trasparente; i giri lo combinano di solito con un paio di punti sulla barriera. Con il mare mosso o il cielo coperto l'acqua perde molto: se si può, si sceglie il giorno guardando il meteo, scambiando il giorno 12 con il giorno 11.",
      tratte: [],
      senzaStrada: 'Uscita in barca di mezza giornata dal paese.',
      luoghi: [
        { nome: 'Parco nazionale Arrecifes de Cozumel: El Cielo ed El Cielito', biglietto: 'Braccialetto del parco marino di solito a parte, in contanti: chiedi la cifra all\'operatore', nota: 'Solo operatori autorizzati. Non si tocca il corallo e non si danno da mangiare ai pesci.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Cozumel, San Miguel.',
      nota: 'Crema biodegradabile o maglia a maniche lunghe.',
    },
    {
      numero: 13,
      titolo: 'Da Cozumel a Cancún',
      paginaSito: '/consigli/dove-mangiare-a-cancun',
      racconto:
        "Traghetto per Playa del Carmen la mattina e poi bus ADO per Cancún, circa un'ora. Il pomeriggio si passa in spiaggia nella zona hotelera, che ha le spiagge migliori della città, o in centro. È anche il giorno di riserva per Isla Contoy, se il giorno 2 il porto era chiuso. L'ultima sera si mangiano i tacos: in centro da El Socio Naiz, tra i più buoni che ho mangiato in Messico, bel posto e prezzi alti, o alla Taquería Coapenitos, ancora più buona e più spartana. Chi vuole i mariachi va alla Parrilla, accanto al Coco Bongo: il cibo è normale ma il posto è molto messicano.",
      tratte: [
        { da: 'Cozumel', a: 'Playa del Carmen', km: 18, minuti: 40, mezzo: 'traghetto (linea d\'aria)' },
        { da: 'Playa del Carmen', a: 'Cancún', km: 69, minuti: 60, mezzo: 'bus ADO', nelMioViaggio: 'circa un\'ora' },
      ],
      luoghi: [
        { nome: 'Playa Marlín, zona hotelera', gps: [21.10387, -86.76283], nota: 'Spiaggia pubblica gratuita; lettini e ombrelloni a pagamento. In estate controllare i bollettini sul sargasso.', fonti: ['osm'] },
        { nome: 'Bus R1', nota: 'Corre lungo il Boulevard Kukulcán per le spiagge della zona hotelera; si paga a bordo in contanti.', fonti: [] },
      ],
      mangiare: [
        { nome: 'El Socio Naiz, centro di Cancún', cosa: 'Tacos tra i più buoni del Messico; bel posto, prezzi alti', stato: 'usato', fonti: [] },
        { nome: 'Taquería Coapenitos, centro di Cancún', cosa: 'Tacos ancora più buoni, posto più spartano; magari per pranzo', stato: 'usato', fonti: [] },
        { nome: 'La Parrilla, accanto al Coco Bongo', cosa: 'Cibo normale, posto molto messicano con i mariachi', stato: 'usato', fonti: [] },
      ],
      dormire: 'Cancún, centro o zona hotelera.',
    },
    {
      numero: 14,
      titolo: 'Rientro',
      paginaSito: '/destinazioni/messico/cancun',
      racconto:
        "Dal centro di Cancún all'aeroporto ci sono i bus ADO; dalla zona hotelera l'aeroporto è a una ventina di minuti. Si arriva almeno tre ore prima del volo internazionale, e i pesos avanzati si spendono prima dei controlli. Chi ha il volo la sera può passare la mattina in spiaggia; chi ha un volo al mattino presto dorme in centro o vicino all'aeroporto la sera prima.",
      tratte: [
        { da: 'Terminal ADO Cancún Centro', a: 'Aeroporto di Cancún', km: 20, minuti: 25, mezzo: 'bus ADO' },
        { da: 'Zona hotelera', a: 'Aeroporto di Cancún', km: 24, minuti: 31, mezzo: 'taxi' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di Cancún (CUN)', gps: [21.0407, -86.88176], nota: 'Almeno tre ore prima dei voli internazionali. Tieni qualche peso per il bus.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'In volo.',
    },
  ],
  mappa: {
    percorso: ['Cancún', 'Chiquilá', 'Holbox', 'Valladolid', 'Chichén', 'Tulum', 'Playa', 'Cozumel'],
    ritorno: ['Cozumel', 'Playa', 'Cancún'],
    legenda:
      'Linea piena: da Cancún a Holbox, nell\'interno fino a Chichén Itzá, poi giù sulla Riviera fino a Tulum e in traghetto a Cozumel. Tratteggio: rientro a Cancún passando da Playa del Carmen. Isla Contoy e il cenote di Dos Ojos sono gite in giornata da Cancún e da Tulum.',
    notaTempi:
      'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): in bus ADO contano soste e attese, come dicono i tempi del viaggio. Le traversate in traghetto sono misurate in linea d\'aria.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        ...ingressoMessico,
        { voce: 'Visitax', valore: 'Tassa del Quintana Roo (Cancún, Holbox, Tulum, Cozumel) per ogni turista straniero: circa 285 MXN a persona nel 2026 (2,5 UMA), solo online sul portale ufficiale visitax.gob.mx. Chi la paga tramite intermediari spende anche il doppio.', fonti: ['poresto-visitax', 'dy-visitax', 'visitax', 'rmn-visitax'] },
      ],
    },
    {
      titolo: 'Come ci si muove',
      righe: [
        { voce: 'Senza auto', valore: 'Bus ADO di prima classe tra Cancún, Chiquilá, Valladolid, Tulum e Playa del Carmen; traghetti per Holbox e Cozumel; tour organizzati per Isla Contoy, lo squalo balena e lo snorkeling a Cozumel; colectivos e taxi a Tulum.' },
        { voce: 'Bus ADO', valore: 'Orari e biglietti su ado.com.mx o al terminal. Viaggiare Sicuri consiglia solo bus di prima categoria.', fonti: ['ado', 'vs'] },
        { voce: 'Da CUN', valore: 'Bus ADO al terminal del centro in circa mezz\'ora, circa 140 MXN; taxi ufficiali a tariffa fissa al banco nel terminal.', fonti: ['ado', 'poresto-bus'] },
        { voce: 'Traghetto per Holbox', valore: 'Da Chiquilá, con 9 Hermanos o Holbox Express: circa 330 MXN a tratta per un adulto, 20-25 minuti, corse frequenti dalle 6 circa fino alle 21-21.30.', fonti: ['cti-holbox', 'ferryscanner', 'directferries'] },
        { voce: 'Traghetto per Cozumel', valore: 'Da Playa del Carmen, con Ultramar (circa 420 MXN a tratta più una piccola tassa municipale) o Xcaret Xailing (circa 415 MXN), 35-45 minuti. Ultime partenze da Cozumel tra le 20 e le 20.30. Andata e ritorno solo con la stessa compagnia. Nessun traghetto diretto da Cancún.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { voce: 'Isla Contoy', valore: 'Nessun traghetto: solo operatori autorizzati, al massimo 200 visitatori al giorno. Quota del parco 225 MXN a persona (2026).', fonti: ['poresto-contoy', 'cti-contoy'] },
        { voce: 'Bagaglio', valore: 'Zaino morbido, non trolley rigido: tra traghetti, barche e strade di sabbia fa una grande differenza.' },
      ],
    },
    {
      titolo: 'Soldi, telefono, ora',
      righe: [
        ...praticoMessico,
        { voce: 'Contanti', valore: 'Per le barche, le quote dei parchi, i cenote e i colectivos. A Holbox i bancomat sono pochissimi: ci si arriva con i contanti per tutti i giorni dell\'isola. A Chichén Itzá e Ik Kil si paga con carta; a Tulum la carta non è sempre accettata.' },
        { voce: 'SIM', valore: 'Telcel all\'OXXO o al 7-Eleven, con il passaporto, o un\'eSIM. Conviene comprarla a Cancún il primo giorno.' },
        { voce: 'Fuso', valore: 'Quintana Roo (Cancún, Holbox, Tulum, Cozumel) UTC-5: 6 ore indietro rispetto all\'Italia d\'inverno, 7 con l\'ora legale italiana (nel 2027 dal 28 marzo). Lo Yucatán (Valladolid, Chichén Itzá) è un\'ora indietro: conta per gli orari dei bus e degli ingressi il giorno 7.' },
      ],
    },
    {
      titolo: 'Quando andare',
      righe: [
        { voce: 'Maggio-settembre', valore: 'C\'è lo squalo balena a Holbox, da metà maggio a metà settembre circa, con luglio e agosto come mesi migliori. Ma fa molto caldo, il sargasso può arrivare sulle spiagge e da giugno è la stagione degli uragani nell\'Atlantico.', fonti: ['ruptura-squalo'] },
        { voce: 'Dicembre-aprile', valore: 'Tempo più secco, ma senza squalo balena; con il vento da nord (i «nortes») le uscite in barca per Contoy e Cozumel possono saltare.' },
        { voce: 'Bioluminescenza', valore: 'A Holbox si vede meglio da maggio a settembre, nelle notti senza luna.' },
      ],
    },
    {
      titolo: 'Mare, parchi e cenote',
      righe: [
        { voce: 'Crema solare', valore: 'Biodegradabile, o meglio una maglia da bagno a maniche lunghe: in molti cenote e parchi marini le creme normali non sono ammesse.' },
        { voce: 'Isla Contoy', valore: 'Bagno solo nella spiaggia indicata dalla guida, niente plastica usa e getta, niente droni.' },
        { voce: 'Squalo balena', valore: 'In acqua a turni di due o tre con la guida, senza toccarli e a distanza.', fonti: ['ruptura-squalo'] },
        { voce: 'Cozumel', valore: 'Non si tocca il corallo e non si danno da mangiare ai pesci. Braccialetto del parco marino di solito a parte.' },
        { voce: 'Vento', valore: 'Con il vento forte la capitaneria chiude il porto e le uscite saltano: per questo Contoy è il giorno 2, con il giorno 13 di riserva.' },
      ],
    },
    {
      titolo: 'Sicurezza e salute',
      righe: [
        { voce: 'Riviera Maya', valore: 'Non è tra le aree sconsigliate, ma Viaggiare Sicuri e il Foreign Office segnalano furti di denaro e documenti nei centri turistici. Taxi autorizzati la sera, occhio al bicchiere nei locali di Playa del Carmen e Tulum.', fonti: ['vs', 'fcdo'] },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Holbox', valore: 'Repellente forte, soprattutto la sera a Punta Mosquito.' },
      ],
    },
    {
      titolo: 'Truffe e fastidi',
      righe: [
        { voce: 'Multiproprietà', valore: 'Nella sala arrivi di Cancún: si tira dritto fino all\'uscita.' },
        { voce: 'Cambio', valore: 'Niente cambiavalute di strada nelle zone turistiche: meglio prelevare in banca.' },
        { voce: 'Visitax', valore: 'Intermediari che chiedono anche il doppio della cifra ufficiale: si paga solo sul portale.', fonti: ['poresto-visitax'] },
        { voce: 'Isla Contoy', valore: 'Tour non autorizzati: solo gli operatori con il permesso del parco possono sbarcare.' },
        { voce: 'Caleta Tankah', valore: 'Nessun rimborso, nemmeno dopo pochi minuti.' },
      ],
    },
    {
      titolo: 'A tavola',
      righe: [
        { voce: 'Yucatán e Quintana Roo', valore: 'Cochinita pibil, panuchos, sopa de lima, ceviche e pesce fresco sulla costa.' },
        { voce: 'Cancún', valore: 'Prezzi alti, soprattutto in zona hotelera. Navíos sul molo, i tacos di El Socio Naiz e della Taquería Coapenitos, la Parrilla con i mariachi, lo street food di Parque las Palapas.' },
        { voce: 'Valladolid', valore: 'Conato 1910; Ix Cat Ik per la cucina maya, tipica ma turistica.' },
        { voce: 'Tulum', valore: 'Molti beach club sono cari e così così: conviene scegliere bene.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Base a Playa del Carmen', valore: 'Si dorme a Playa del Carmen e si va a Cozumel in giornata: un cambio di albergo in meno, ma Playa per me non vale una tappa, e gli ultimi traghetti da Cozumel partono verso le 20.' },
        { voce: 'Isla Mujeres', valore: 'Dal porto di Cancún, in mezza giornata il giorno 13, per chi vuole una quarta isola. Per me si può lasciare.' },
        { voce: 'Chichén Itzá da Cancún', valore: 'Con un tour in giornata, senza dormire a Valladolid; si arriva però a metà mattina, con il caldo e la folla. Il Tren Maya ha una stazione a Chichén Itzá: orari e prezzi si vedono scegliendo la data.' },
        { voce: 'Più mare', valore: 'Si tolgono Valladolid e Chichén Itzá e si aggiunge una notte a Holbox e una a Cozumel.' },
        { voce: 'Fuori stagione', valore: 'Da ottobre a metà maggio il giorno 4 diventa Cabo Catoche, o una giornata in più sulla spiaggia di Holbox.' },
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
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'ADO', cosa: 'Bus dall\'aeroporto di Cancún e fra Cancún, Chiquilá, Valladolid, Tulum e Playa del Carmen', web: 'ado.com.mx', stato: 'ufficiale', fonti: ['ado'] },
        { nome: 'Holbox Express', cosa: 'Traghetto Chiquilá-Holbox', telefono: '+52 984 187 3326', web: 'holboxexpress.com', stato: 'non-provato', avviso: 'Telefono da un articolo del 2023: riconfermalo.', fonti: ['ruptura-ferry'] },
        { nome: '9 Hermanos', cosa: 'Traghetto Chiquilá-Holbox', telefono: '+52 984 108 7514', stato: 'non-provato', avviso: 'Telefono da un articolo del 2023: riconfermalo.', fonti: ['ruptura-ferry'] },
        { nome: 'Ultramar', cosa: 'Traghetto Playa del Carmen-Cozumel', stato: 'non-provato', avviso: 'Sito ufficiale non raggiungibile il 22/12/2026: biglietti al molo.', fonti: ['poresto-ultramar', 'cti-cozumel'] },
        { nome: 'Xcaret Xailing', cosa: 'Traghetto Playa del Carmen-Cozumel', stato: 'non-provato', avviso: 'Contatti non verificati: biglietti al molo.', fonti: ['cti-cozumel'] },
      ],
    },
    {
      gruppo: 'Ingressi e tasse',
      voci: [
        { nome: 'INAH, Lugares', cosa: 'Orari e tariffe di Chichén Itzá e Tulum', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-chichen'] },
        { nome: 'Visitax', cosa: 'Pagamento online della tassa turistica del Quintana Roo', web: 'visitax.gob.mx', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Informazioni ufficiali',
      voci: [
        { nome: 'Viaggiare Sicuri e Dove Siamo nel Mondo', cosa: 'Avvisi della Farnesina e registrazione del viaggio', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
        { nome: 'Foreign Office britannico', cosa: 'Avvisi aggiornati sul Messico', web: 'gov.uk/foreign-travel-advice/mexico', stato: 'ufficiale', fonti: ['fcdo'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Cancún' },
      { voce: 'Isla Contoy', costo: 'da circa 140-180 USD', nota: 'tour condiviso, più 225 MXN di quota del parco' },
      { voce: 'Chichén Itzá', costo: '697 MXN', nota: 'biglietto unico 2026, stranieri' },
      { voce: 'Cenote Ik Kil', costo: '320 MXN', nota: 'nel mio viaggio' },
      { voce: 'Tulum', costo: '165 + 100 MXN', nota: 'zona archeologica e Parque del Jaguar, stranieri' },
      { voce: 'Caleta Tankah', costo: '300 MXN', nota: 'nel mio viaggio, solo contanti' },
      { voce: 'Traghetto Chiquilá-Holbox', costo: 'circa 330 MXN', nota: 'a tratta, due tratte' },
      { voce: 'Traghetto Playa del Carmen-Cozumel', costo: 'circa 415-420 MXN', nota: 'a tratta, due tratte, stessa compagnia' },
      { voce: 'Visitax', costo: 'circa 285 MXN', nota: '2,5 UMA nel 2026, solo online' },
      { voce: 'Squalo balena', nota: 'cambia per stagione e operatore' },
      { voce: 'Snorkeling a Cozumel', nota: 'più il braccialetto del parco marino' },
      { voce: 'Bus ADO', nota: 'prezzi sul sito o al terminal' },
      { voce: 'Alloggi, 13 notti', nota: 'la Riviera e le isole costano più dell\'interno' },
    ],
    nota: 'Le uscite in barca sono la voce più pesante. Ingressi e traghetti sono quelli verificati a dicembre 2026; squalo balena, snorkeling e alloggi mostrano il prezzo solo al momento della prenotazione.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità', 'Stampa di alloggi e volo di ritorno', 'Ricevuta della Visitax', 'Polizza sanitaria', 'Prenotazione di Isla Contoy', 'Questa guida'] },
    { gruppo: 'Mare e barca', voci: ['Maglia da bagno a maniche lunghe', 'Crema solare biodegradabile', 'Maschera da snorkeling', 'Scarpe da acqua per Punta Mosquito', 'Telo leggero', 'Busta stagna per telefono e documenti', 'Rimedi per il mal di mare'] },
    { gruppo: 'Vestiti', voci: ['Vestiti leggeri a maniche lunghe per sole e zanzare', 'Cappello e occhiali da sole', 'Scarpe comode per Chichén Itzá e Tulum', 'Zaino morbido al posto del trolley'] },
    { gruppo: 'Salute e varie', voci: ['Repellente forte, formula tropicale', 'Antidiarroico e gastroprotettore', 'Torcia per i cenote in grotta', 'Contanti in pesos per Holbox e i parchi', 'Adattatore per prese A/B'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'A che ora parte l\'ultimo traghetto?', loc: '¿a qué hora sale el último ferry?' },
        { it: 'Andata e ritorno', loc: 'ida y vuelta' },
        { it: 'Il braccialetto del parco è incluso?', loc: '¿está incluido el brazalete del parque?' },
        { it: 'Il porto è chiuso?', loc: '¿está cerrado el puerto?' },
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
    { titolo: 'Il viaggio: Messico island hopping', path: '/viaggi/messico-island-hopping' },
    { titolo: 'Quale isola scegliere', path: '/consigli/holbox-cozumel-isla-mujeres-o-contoy' },
    { titolo: 'Quali cenote scegliere', path: '/consigli/quali-cenote-scegliere' },
    { titolo: 'Holbox', path: '/destinazioni/messico/holbox' },
    { titolo: 'Lo squalo balena a Holbox', path: '/esperienze/messico/squalo-balena-holbox' },
    { titolo: 'Tulum', path: '/destinazioni/messico/tulum' },
    { titolo: 'Dove mangiare a Cancún', path: '/consigli/dove-mangiare-a-cancun' },
  ],
  consultate:
    'Traghetti, Isla Contoy, Tulum e Visitax consultati il 22 dicembre 2026; Chichén Itzá, avvisi, consolati e ospedali come nella guida Messico Beach Life (2 dicembre 2026). Le tariffe dei traghetti cambiano spesso: prima di partire guarda la fonte.',
  nonVerificato: [
    'Quota 2026 del braccialetto del Parco nazionale Arrecifes de Cozumel: nessuna fonte ufficiale trovata, chiedila all\'operatore',
    'Sito ufficiale di Ultramar: non raggiungibile il 22/12/2026',
    'Orari e prezzi ADO per Cancún-Chiquilá, Valladolid-Tulum e Tulum-Playa del Carmen: durate indicative da guide e aggregatori',
    'Transfer Chiquilá-Valladolid: esistono servizi privati, durata e prezzo non verificati',
    'Date ufficiali 2026 della stagione dello squalo balena (fonti di stampa: 15 maggio-17 settembre) e prezzo delle uscite',
    'Prezzi attuali di Ik Kil, dei cenote del sistema Sac Actun, del tour delle 3 Islas e dell\'uscita a El Cielo',
    'Numero di bancomat a Holbox',
    'Ospedali a Holbox e Cozumel: nessun dato affidabile raccolto (in emergenza 911)',
  ],
  fonti: [
    ...fontiMessico,
    ...fontiDaBeachLife,
    { id: 'cti-holbox', titolo: 'Cancun Trip Insider, traghetti Chiquilá-Holbox e bus ADO Cancún-Chiquilá (agg. 24/11/2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'cti-cozumel', titolo: 'Cancun Trip Insider, traghetti Playa del Carmen-Cozumel (agg. 14/10/2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'cti-contoy', titolo: 'Cancun Trip Insider, tour di Isla Contoy (26/10/2026)', url: 'https://www.cancuntripinsider.com/' },
    { id: 'ferryscanner', titolo: 'Ferryscanner, traghetti Chiquilá-Holbox', url: 'https://www.ferryscanner.com/' },
    { id: 'directferries', titolo: 'Direct Ferries, traghetti Chiquilá-Holbox', url: 'https://www.directferries.com/' },
    { id: 'poresto-ultramar', titolo: 'Por Esto, Ultramar Playa del Carmen-Cozumel a 420 MXN dal 26/11/2026', url: 'https://www.poresto.com/' },
    { id: 'poresto-contoy', titolo: 'Por Esto, Isla Contoy: 200 visitatori al giorno e quota del parco (10/3/2026 e 16/10/2023)', url: 'https://www.poresto.com/' },
    { id: 'dy-tulum', titolo: 'Diario de Yucatán, tariffe di Tulum e Parque del Jaguar (4/8/2026)', url: 'https://www.yucatan.com.mx/' },
    { id: 'poresto-visitax', titolo: 'Por Esto, Visitax 2026 e intermediari (22/8/2026)', url: 'https://www.poresto.com/' },
    { id: 'dy-visitax', titolo: 'Diario de Yucatán, Visitax (8/11/2026)', url: 'https://www.yucatan.com.mx/' },
    { id: 'wiki-contoy', titolo: 'Wikipedia, Isla Contoy (coordinate)', url: 'https://en.wikipedia.org/wiki/Isla_Contoy' },
    { id: 'wiki-cozumel', titolo: 'Wikipedia, San Miguel de Cozumel (coordinate)', url: 'https://en.wikipedia.org/wiki/San_Miguel_de_Cozumel' },
    { id: 'fcdo', titolo: 'Foreign Office britannico, Mexico travel advice', url: 'https://www.gov.uk/foreign-travel-advice/mexico' },
  ],
}
