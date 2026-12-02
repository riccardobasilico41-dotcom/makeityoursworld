import type { Guida, SezioneTesto } from './types'
import {
  ambasciataUK,
  fontiPaeseUK,
  frasarioInglese,
  linguaInglese,
  numeriEmergenzaUK,
  numeriInglese,
  primaDiPartireUK,
} from './londra-cotswolds'

/**
 * Guida PDF «Scozia in auto: Edimburgo, Highlands e distillerie».
 * Il racconto viene da src/content/viaggi/97-scozia-highlands-distillerie.md:
 * Rick ha fatto tutto il giro a luglio, in auto (Glasgow di passaggio, Oban e le
 * Ebridi, Glenfinnan per il treno di Harry Potter, Glencoe, Loch Ness, Skye, le
 * distillerie, i Cairngorms e la North Coast 500). Pernottamenti, Islay e l'ordine
 * delle tappe della North Coast 500 sono proposte della ricerca: forma impersonale.
 *
 * Sezioni di Paese (ingresso, salute, soldi, frasario) dalla guida Londra e
 * Cotswolds, senza le righe sui trasporti di Londra. Verificati il 2/12/2026:
 * Consolato Generale d'Italia a Edimburgo (nuova sede), limiti di alcol (gov.uk),
 * tassa di soggiorno di Edimburgo, Explorer Pass, orari di Urquhart e del
 * castello, tram dall'aeroporto, ospedali NHS.
 * Distanze su strada: OSRM su OpenStreetMap. Coordinate: OpenStreetMap e
 * src/content/destinazioni/scozia.ts.
 */

const primaDiPartireScozia: SezioneTesto[] = primaDiPartireUK.map((s) =>
  s.titolo === 'Trasporti'
    ? { ...s, righe: s.righe.filter((r) => r.voce !== 'Londra' && r.voce !== 'Da e per Heathrow' && r.voce !== 'Guida') }
    : s,
)

export const guidaScoziaHighlandsDistillerie: Guida = {
  slug: 'scozia-highlands-distillerie',
  tripSlug: 'scozia-highlands-distillerie',
  paese: 'Scozia',
  titolo: 'Scozia in auto',
  sottotitolo: 'Dodici giorni da Edimburgo alle Highlands: Glencoe, Oban, Glenfinnan, Skye, Loch Ness, lo Speyside delle distillerie e i Cairngorms. Strade a una corsia, traghetti, tour del whisky e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "La Scozia si fa in macchina. Io ci sono andato a luglio e l'ho girata tutta in auto: Glasgow solo di passaggio, da Oban le Ebridi, il viadotto di Glenfinnan per il treno di Harry Potter, Skye, Inverness e Loch Ness, le distillerie e i Cairngorms. Glencoe per me è bellissima, Loch Ness un po' meh. A Oban da Ee-Usk ho mangiato un pesce buonissimo.",
    "La guida a sinistra per me è ok, ma bisogna allenarsi: nelle Highlands molte strade hanno una sola corsia, con le piazzole per far passare chi arriva. E alla guida tolleranza zero: chi guida non beve, nemmeno l'assaggio in distilleria. Qui ci sono le tratte con chilometri e tempi, gli orari e i prezzi di castelli e distillerie, i traghetti, le regole della strada e i numeri da tenere in tasca, dal Consolato di Edimburgo agli ospedali.",
    "Ho ricontrollato le informazioni a dicembre 2026. Il meteo è imprevedibile in ogni stagione: i panorami più famosi vanno messi in giorni con un margine. Io consiglio anche l'autunno, con il foliage.",
  ],
  cosaInPiu: [
    'Una scheda per giorno con tratte in auto, chilometri, tempi e coordinate GPS',
    'Strade a una corsia, piazzole, limite di alcol scozzese a 50 mg e il driver\'s dram',
    'Distillerie con prezzi e orari 2026: Oban, Talisker, Speyside, Dalwhinnie, Glen Ord',
    'Explorer Pass di Historic Scotland: il conto sul giro',
    'Consolato Generale d\'Italia a Edimburgo nella nuova sede, ospedali da Edimburgo a Skye',
    'Varianti Islay e North Coast 500, budget con il cambio BCE del 2 dicembre 2026, frasario del whisky',
  ],
  tappe: [
    { nome: 'Edimburgo', gps: [55.9533, -3.1883], giorno: 'G1-G2, G11-G12', etichetta: 'destra' },
    { nome: 'Glasgow', gps: [55.863, -4.2346], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Luss', gps: [56.1015, -4.6423], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Oban', gps: [56.4147, -5.4728], giorno: 'G3-G4', etichetta: 'sinistra' },
    { nome: 'Glencoe', gps: [56.6712, -5.0819], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Fort William', gps: [56.8198, -5.1052], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Glenfinnan', gps: [56.8763, -5.4319], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Mallaig', gps: [57.0047, -5.8287], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Portree', gps: [57.412, -6.192], giorno: 'G6-G8', etichetta: 'sopra' },
    { nome: 'Carbost (Talisker)', gps: [57.3028, -6.3561], giorno: 'G8', etichetta: 'sinistra' },
    { nome: 'Eilean Donan', gps: [57.274, -5.5161], giorno: 'G9', etichetta: 'sotto' },
    { nome: 'Urquhart', gps: [57.324, -4.442], giorno: 'G9', etichetta: 'sotto' },
    { nome: 'Inverness', gps: [57.4778, -4.2247], giorno: 'G9', etichetta: 'sopra' },
    { nome: 'Dufftown', gps: [57.4551, -3.1287], giorno: 'G10', etichetta: 'destra' },
    { nome: 'Loch Morlich', gps: [57.1633, -3.7142], giorno: 'G11', etichetta: 'destra' },
    { nome: 'Dalwhinnie', gps: [56.9402, -4.239], giorno: 'G11', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Edimburgo: la Old Town, il castello e Arthur\'s Seat',
      paginaSito: '/destinazioni/scozia/edimburgo',
      racconto:
        "Dall'aeroporto si arriva in centro con il tram o con l'Airlink 100; l'auto si ritira solo il giorno 3. Il primo pomeriggio è per il Royal Mile, dal castello verso Holyrood, con la cattedrale di St Giles e i close, i vicoli che sbucano su cortili e scorci della città bassa. La sera si sale su Calton Hill per il tramonto: a luglio il sole cala verso le dieci. Il secondo giorno il castello all'apertura, con il biglietto a orario, e subito ai gioielli della Corona prima della coda. Il pomeriggio la New Town georgiana, i Princes Street Gardens, Dean Village sul Water of Leith, e per chi ha gambe Arthur's Seat, la collina di un antico vulcano nell'Holyrood Park.",
      tratte: [
        { da: 'Aeroporto di Edimburgo', a: 'Princes Street', km: 14, minuti: 35, mezzo: 'tram', nelMioViaggio: '30-35 minuti, ogni 7-10 minuti di giorno' },
        { da: 'Holyrood', a: 'cima di Arthur\'s Seat e ritorno', km: 4, minuti: 105, mezzo: 'a piedi' },
      ],
      luoghi: [
        { nome: 'Castello di Edimburgo', indirizzo: 'Castlehill, Edinburgh EH1 2NG', orari: 'Tutti i giorni dalle 9:30; chiude alle 18 da aprile a settembre e alle 17 da ottobre a marzo, ultimo ingresso un\'ora prima', biglietto: '23,50 £ online, 26 £ alla cassa; con data e ora', pass: 'incluso', web: 'edinburghcastle.scot', gps: [55.9486, -3.1999], nota: 'Dal lunedì al sabato, all\'una, spara la One O\'Clock Gun. Servono almeno due ore.', fonti: ['castle', 'osm'] },
        { nome: 'Cattedrale di St Giles', indirizzo: 'High Street, Edinburgh EH1 1RE', biglietto: 'Ingresso libero, offerta suggerita', gps: [55.9495, -3.1909], nota: 'Le vetrate e la cappella del Thistle.', fonti: ['osm'] },
        { nome: 'Calton Hill', gps: [55.9553, -3.1826], biglietto: 'Gratuito', nota: 'Vista sul castello, sullo Scott Monument e sul Firth of Forth.', fonti: ['osm'] },
        { nome: 'Arthur\'s Seat', gps: [55.9441, -3.1618], biglietto: 'Gratuito', nota: 'Vetta a 251 metri, sempre ventosa. Con la pioggia le rocce dell\'ultimo tratto scivolano.', fonti: ['osm'] },
        { nome: 'Dean Village', gps: [55.952, -3.217], biglietto: 'Gratuito', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Due notti a Edimburgo, Old Town o New Town. Dal 24 luglio 2026 c'è la tassa di soggiorno del 5% sul prezzo della camera, per le prime 5 notti. Ad agosto, con i festival, si prenota con mesi di anticipo.",
      nota: "Il biglietto del tram si compra alla macchinetta della fermata o si paga con il contactless prima di salire: i controlli ci sono. Le salite e le scalinate tra New Town e Old Town sono ripide.",
      costiNoti: ['Castello 23,50 £ online', 'Tram dall\'aeroporto 7,90 £', 'Tassa di soggiorno 5% per 5 notti al massimo'],
    },
    {
      numero: 3,
      titolo: 'Glasgow, il Loch Lomond e la strada per Oban',
      paginaSito: '/destinazioni/scozia/loch-lomond-glencoe',
      racconto:
        "Si ritira l'auto fuori dal centro e si parte verso ovest. A Glasgow basta una mattina per la cattedrale medievale, una delle poche chiese scozzesi rimaste intere dopo la Riforma, con la cripta di San Mungo, e la Necropoli vittoriana accanto. Io a Glasgow ci sono solo passato. Poi si sale lungo il Loch Lomond, con una sosta a Luss, il villaggio di cottage in pietra con il pontile. A Crianlarich si lascia la A82 per la A85, e lungo il Loch Awe si vedono le rovine di Kilchurn sulla punta del lago. A Oban si arriva nel tardo pomeriggio.",
      tratte: [
        { da: 'Aeroporto di Edimburgo', a: 'Glasgow, cattedrale', km: 63, minuti: 49, nelMioViaggio: 'circa un\'ora e un quarto dal centro di Edimburgo' },
        { da: 'Glasgow', a: 'Luss', km: 54, minuti: 46, nelMioViaggio: 'circa 45 minuti' },
        { da: 'Luss', a: 'Oban', km: 105, minuti: 92, nelMioViaggio: 'circa un\'ora e tre quarti senza soste' },
      ],
      luoghi: [
        { nome: 'Cattedrale di Glasgow', indirizzo: 'Castle Street, Glasgow G4 0QZ', orari: 'Dal 1° aprile al 30 settembre lunedì-sabato 9:30-17, domenica 13-17; da ottobre a marzo lunedì-sabato 10-16, domenica 13-16', biglietto: 'Gratuito, offerte gradite', gps: [55.863, -4.2346], nota: 'Chiesa in uso: può chiudere per funzioni.', fonti: ['osm'] },
        { nome: 'Necropoli di Glasgow', gps: [55.8622, -4.2334], biglietto: 'Gratuito', fonti: ['osm'] },
        { nome: 'Luss', gps: [56.1015, -4.6423], biglietto: 'Gratuito; parcheggio a pagamento', fonti: ['osm'] },
        { nome: 'Kilchurn Castle', gps: [56.4036, -5.0286], biglietto: 'Gratuito', nota: 'Si vede dalla A85; a piedi dal parcheggio sulla A85 in una decina di minuti.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti a Oban, in centro o sulle colline sopra il porto.',
      nota: "È la prima giornata di guida a sinistra: poca strada e soste frequenti. Alle rotonde si gira in senso orario e si dà la precedenza a chi arriva da destra.",
    },
    {
      numero: 4,
      titolo: 'Oban: la distilleria, la McCaig\'s Tower e la cena da Ee-Usk',
      paginaSito: '/destinazioni/scozia/oban',
      racconto:
        "Oban è la cittadina di porto da cui partono i traghetti per le isole. Da qui io sono andato alle Ebridi. Nel centro c'è la distilleria di Oban, piccola, stretta tra il lungomare e la collina, con uno dei tour più compatti del viaggio. Sopra il porto la McCaig's Tower, il colosseo di pietra con la vista sulla baia, a dieci minuti a piedi dal centro. Chi vuole un'isola prende il traghetto per Mull e passa la giornata a Tobermory, con le case colorate sul porto. La sera si cena da Ee-Usk, sul North Pier: per me un pesce buonissimo.",
      tratte: [
        { da: 'Oban', a: 'Craignure (Mull)', km: 15, minuti: 48, mezzo: 'traghetto CalMac', nelMioViaggio: '45-50 minuti' },
        { da: 'Craignure', a: 'Tobermory', km: 33, minuti: 60, nelMioViaggio: 'circa un\'ora, strada a una corsia' },
      ],
      luoghi: [
        { nome: 'Distilleria di Oban', indirizzo: 'Stafford Street, Oban PA34 5NH', orari: 'Tutti i giorni: aprile 10-18, maggio-settembre 10-19, ottobre 10-18, novembre-marzo 10-17', biglietto: 'Tour classico 24 £ (scheda del sito, 2026), con tre assaggi', web: 'malts.com', gps: [56.4147, -5.4728], nota: 'La distilleria al momento non produce, ma le aree del tour restano aperte. Gruppi di 16 persone al massimo; rimborso fino a 48 ore prima.', fonti: ['malts-oban', 'osm'] },
        { nome: 'McCaig\'s Tower', gps: [56.4156, -5.4691], biglietto: 'Gratuito', nota: 'Salita breve e ripida; al tramonto la luce migliore sulle isole.', fonti: ['osm'] },
        { nome: 'Dunstaffnage Castle', indirizzo: 'Dunbeg, Oban PA37 1PZ', orari: 'Da ottobre a marzo chiuso giovedì e venerdì; chiuso dal 24 dicembre al 4 gennaio', biglietto: '7,50 £ online, 8,50 £ alla cassa', pass: 'incluso', gps: [56.4547, -5.4375], nota: 'A 5 km dal centro, per chi ha mezza giornata libera.', fonti: ['hes-explorer', 'osm'] },
      ],
      mangiare: [
        { nome: 'Ee-Usk', cosa: 'Pesce e frutti di mare sul North Pier, con i traghetti davanti. Pranzo dalle 12, cena dalle 17:30', indirizzo: 'North Pier, Oban', telefono: '+44 1631 565666', web: 'eeusk.com', gps: [56.41455, -5.47477], stato: 'usato', avviso: 'Va prenotato, d\'estate anche con qualche giorno di anticipo.', fonti: ['eeusk'] },
      ],
      dormire: 'Seconda notte a Oban.',
      nota: "Con l'auto il traghetto CalMac va prenotato; a piedi si trova quasi sempre posto. Orari su calmac.co.uk.",
      costiNoti: ['Distilleria di Oban 24 £'],
    },
    {
      numero: 5,
      titolo: 'Glencoe e Fort William',
      paginaSito: '/destinazioni/scozia/loch-lomond-glencoe',
      racconto:
        "Si risale verso nord, dal ponte di Connel e lungo il Loch Linnhe, e si entra a Glencoe: la valle stretta tra le pareti delle Three Sisters e, all'ingresso da sud, la piramide del Buachaille Etive Mòr. Per me Glencoe è bellissima. Le foto si fanno dai parcheggi lungo la A82, mai sul ciglio della strada. Con il tempo buono c'è il giro del Glencoe Lochan, meno di un'ora; chi ha scarpe da montagna sale alla Lost Valley, circa tre ore andata e ritorno. La sera si arriva a Fort William, ai piedi del Ben Nevis.",
      tratte: [
        { da: 'Oban', a: 'Glencoe', km: 57, minuti: 53, nelMioViaggio: 'circa un\'ora' },
        { da: 'Glencoe', a: 'Fort William', km: 28, minuti: 29, nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Glencoe Visitor Centre (National Trust for Scotland)', indirizzo: 'Glencoe, Ballachulish PH49 4HX', gps: [56.6712, -5.0819], nota: 'Mappe e meteo del giorno per le camminate.', web: 'nts.org.uk', fonti: ['osm'] },
        { nome: 'Buachaille Etive Mòr', gps: [56.6473, -4.8978], biglietto: 'Gratuito', nota: 'Il colpo d\'occhio più forte arriva da sud, dal Rannoch Moor.', fonti: ['osm'] },
        { nome: 'Glencoe Lochan', gps: [56.6907, -5.0958], biglietto: 'Gratuito', nota: 'Giro facile tra i pini, meno di un\'ora.', fonti: ['osm'] },
        { nome: 'Lost Valley (Coire Gabhail)', gps: [56.6544, -4.994], biglietto: 'Gratuito', nota: 'Sentiero roccioso con un guado: da evitare con pioggia forte.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Fort William, da prenotare con anticipo in estate.',
      nota: "I parcheggi lungo la A82 sono piccoli e pieni a metà giornata: meglio la mattina presto. La salita al Ben Nevis è una giornata intera e non entra in questo giro.",
    },
    {
      numero: 6,
      titolo: 'Glenfinnan e la strada per Skye',
      paginaSito: '/destinazioni/scozia/fort-william-glenfinnan',
      racconto:
        "A ovest di Fort William c'è Glenfinnan, con il viadotto ad archi dei film di Harry Potter e il monumento sul Loch Shiel. Io sono venuto qui proprio per il treno. D'estate ci passa il Jacobite, il treno a vapore Fort William-Mallaig: dai sentieri sopra il centro visitatori lo si vede attraversare, e il punto panoramico è a una decina di minuti di salita. Il parcheggio si riempie molto prima del passaggio. Da Mallaig il traghetto CalMac porta ad Armadale, su Skye; oppure si torna indietro e si entra sull'isola dal ponte, passando da Eilean Donan.",
      tratte: [
        { da: 'Fort William', a: 'Glenfinnan', km: 27, minuti: 27, nelMioViaggio: 'circa mezz\'ora' },
        { da: 'Glenfinnan', a: 'Mallaig', km: 41, minuti: 35, nelMioViaggio: 'circa 45 minuti' },
        { da: 'Mallaig', a: 'Armadale (Skye)', km: 9, minuti: 30, mezzo: 'traghetto CalMac' },
        { da: 'Armadale', a: 'Portree', km: 68, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Viadotto e monumento di Glenfinnan', indirizzo: 'Glenfinnan Visitor Centre, Glenfinnan PH37 4LT', biglietto: 'Gratuito; parcheggio a pagamento', gps: [56.8763, -5.4319], nota: 'Arriva almeno un\'ora prima del treno. Gli orari previsti del passaggio sono esposti ogni giorno al centro visitatori.', fonti: ['osm'] },
        { nome: 'Il Jacobite', web: 'westcoastrailways.co.uk', nota: 'Stagione 2026 finita: date e prezzi 2027 non ancora pubblicati, le vendite di solito aprono a inizio anno. Nel 2026 l\'andata e ritorno in seconda classe costava circa 76 £ (fonte non ufficiale). Pochi posti: si prenota appena si apre.', fonti: ['jacobite'] },
        { nome: 'Castello di Eilean Donan', indirizzo: 'Dornie, Kyle of Lochalsh IV40 8DX', orari: 'Estate 9-18, primavera e autunno 10-18 o 9:30-18; chiuso tutto gennaio', biglietto: '13 £ adulti (scheda del sito, 2026)', web: 'eileandonancastle.com', gps: [57.274, -5.5161], nota: 'Per chi entra dal ponte; altrimenti il giorno 9.', fonti: ['eilean', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Tre notti a Skye, a Portree o nei dintorni. D\'estate l\'isola si riempie: si prenota presto.',
      nota: "Strada alternativa senza traghetto: Glenfinnan-Eilean Donan 127 km e circa 1 ora e 50, poi Eilean Donan-Portree 70 km e circa un'ora.",
    },
    {
      numero: 7,
      titolo: 'Skye: l\'Old Man of Storr e il Quiraing',
      paginaSito: '/destinazioni/scozia/isola-di-skye',
      racconto:
        "Si parte all'alba per l'Old Man of Storr, il pinnacolo sopra la strada a nord di Portree: circa due ore tra salita e discesa, con la luce del mattino che arriva dal mare. Poi il giro della penisola di Trotternish: le Kilt Rock e la cascata di Mealt che cade dritta in mare, a due passi dal parcheggio, e il Quiraing, la grande frana con i pinnacoli e le pareti verdi. La strada che scavalca la cresta è a una corsia; dal parcheggio in cima al passo anche solo il primo tratto del sentiero basta per la vista. Con la nebbia si scambia l'ordine con il giorno dopo.",
      tratte: [
        { da: 'Portree', a: 'Old Man of Storr, parcheggio', km: 10.5, minuti: 11, nelMioViaggio: 'un quarto d\'ora' },
        { da: 'Old Man of Storr', a: 'Quiraing, parcheggio', km: 21, minuti: 18 },
        { da: 'Quiraing', a: 'Portree per Uig', km: 31, minuti: 27 },
      ],
      luoghi: [
        { nome: 'Old Man of Storr', gps: [57.5067, -6.1837], biglietto: 'Sentiero libero; parcheggio circa 5-6 £ per alcune ore, gratuito la sera e la notte', nota: 'In cima vento forte anche d\'estate.', fonti: ['osm'] },
        { nome: 'Kilt Rock e cascata di Mealt', gps: [57.6064, -6.1786], biglietto: 'Gratuito', fonti: ['osm'] },
        { nome: 'Quiraing', gps: [57.6408, -6.2739], biglietto: 'Sentiero libero', nota: 'Giro completo un paio d\'ore abbondanti. Ci si ferma solo nei parcheggi, mai nelle piazzole.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Seconda notte a Portree.',
    },
    {
      numero: 8,
      titolo: 'Skye: le Fairy Pools e Talisker',
      paginaSito: '/destinazioni/scozia/isola-di-skye',
      racconto:
        "La mattina presto alle Fairy Pools, le pozze trasparenti ai piedi dei Cuillin, con l'ultimo tratto su una strada stretta in Glen Brittle. Dal parcheggio un sentiero in leggera salita segue il torrente; i guadi sono su pietre e con la pioggia ci si bagna i piedi. Il pomeriggio a Carbost, sul Loch Harport, per la distilleria Talisker. Chi ha ancora luce va al faro di Neist Point per il tramonto, oppure al castello di Dunvegan, la sede dei MacLeod.",
      tratte: [
        { da: 'Portree', a: 'Fairy Pools, parcheggio', km: 33, minuti: 29, nelMioViaggio: 'circa 45 minuti' },
        { da: 'Fairy Pools', a: 'Carbost (Talisker)', km: 9, minuti: 8, nelMioViaggio: 'circa 20 minuti' },
        { da: 'Carbost', a: 'Portree', km: 28, minuti: 26 },
      ],
      luoghi: [
        { nome: 'Fairy Pools', gps: [57.25, -6.2565], biglietto: 'Sentiero libero; parcheggio a pagamento, gestito da un ente che lo usa per i sentieri', nota: 'Più tardi si arriva, più c\'è coda sulla strada a una corsia.', fonti: ['osm'] },
        { nome: 'Distilleria Talisker', indirizzo: 'Carbost, Isle of Skye IV47 8SR', orari: 'Marzo-ottobre 10-17, novembre-febbraio 10-16:30', biglietto: 'Tour con degustazione da 22 £ (scheda del sito, 2026)', web: 'malts.com', gps: [57.3028, -6.3561], nota: 'Chi guida chiede l\'assaggio da portare via.', fonti: ['malts-talisker', 'osm'] },
        { nome: 'Neist Point', gps: [57.421, -6.787], biglietto: 'Gratuito', nota: 'Circa un\'ora da Carbost; il sentiero del faro è ripido al ritorno.', fonti: ['osm'] },
        { nome: 'Castello di Dunvegan', orari: 'Dal 26 marzo al 15 ottobre 10-17:30; chiuso d\'inverno', biglietto: 'Castello e giardini 18 £ (scheda del sito, 2026)', web: 'dunvegancastle.com', gps: [57.448, -6.59], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Terza notte a Portree.',
      costiNoti: ['Talisker 22 £'],
    },
    {
      numero: 9,
      titolo: 'Da Skye a Inverness lungo Loch Ness',
      paginaSito: '/destinazioni/scozia/inverness-loch-ness',
      racconto:
        "Una giornata di strada. Si lascia l'isola dal ponte e ci si ferma a Eilean Donan, meglio di mattina, prima dei pullman. La A87 attraversa le montagne di Glen Shiel fino a Invergarry, poi la A82 corre lungo tutta la riva nord di Loch Ness, passando da Fort Augustus con le chiuse del Caledonian Canal. Sulla riva c'è il castello di Urquhart, in rovina su un promontorio. La sera si arriva a Inverness, con il fiume Ness e il centro piccolo. Il lago, per me, è un po' meh: vale la sosta lungo la strada, non il viaggio da solo.",
      tratte: [
        { da: 'Portree', a: 'Eilean Donan', km: 70, minuti: 63 },
        { da: 'Eilean Donan', a: 'Urquhart', km: 86, minuti: 69 },
        { da: 'Urquhart', a: 'Inverness', km: 27, minuti: 28 },
      ],
      luoghi: [
        { nome: 'Castello di Urquhart', indirizzo: 'Drumnadrochit, Inverness IV63 6XJ', orari: '1° aprile-31 agosto 9:30-20:15; settembre 9:30-18; ottobre 9:30-17; novembre-marzo 9:30-16:30. Ultimo ingresso un\'ora prima; chiuso il 25 e 26 dicembre', biglietto: '14 £ online, 16 £ alla cassa (scheda del sito, 2026); anche il parcheggio si prenota online', pass: 'incluso', web: 'historicenvironment.scot', gps: [57.324, -4.442], nota: 'D\'estate i biglietti finiscono: vanno presi qualche giorno prima. Audioguida sul proprio telefono, compresa.', fonti: ['urquhart', 'osm'] },
        { nome: 'Fort Augustus e le chiuse del Caledonian Canal', gps: [57.145, -4.6837], biglietto: 'Gratuito', fonti: ['osm'] },
        { nome: 'Inverness, Ness Islands', gps: [57.4632, -4.2307], biglietto: 'Gratuito', nota: 'Passeggiata sulle isolette del fiume, a un quarto d\'ora dal centro.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Inverness.',
      nota: 'Chi fa la North Coast 500 parte da qui, o direttamente da Skye verso Applecross: vedi le Varianti.',
      costiNoti: ['Urquhart 14 £ online'],
    },
    {
      numero: 10,
      titolo: 'Speyside: il giro delle distillerie',
      paginaSito: '/destinazioni/scozia/speyside',
      racconto:
        "Lo Speyside, la valle del fiume Spey, è la zona con più distillerie della Scozia. Le distillerie le ho fatte, ed è una parte del viaggio da non saltare. Due tour al giorno bastano: uno la mattina e uno il pomeriggio, con una pausa a metà. I nomi famosi sono Glenfiddich a Dufftown, The Macallan vicino a Craigellachie e The Glenlivet; a Knockando c'è Cardhu. Tra un tour e l'altro si cammina sulla Speyside Way, il sentiero lungo il fiume, fino al ponte di ferro di Thomas Telford a Craigellachie. Chi guida non beve: il driver's dram si assaggia la sera, in albergo.",
      tratte: [
        { da: 'Inverness', a: 'Dufftown', km: 89, minuti: 85, nelMioViaggio: 'circa un\'ora e un quarto' },
        { da: 'Dufftown', a: 'Craigellachie e Aberlour', km: 7, minuti: 10 },
      ],
      luoghi: [
        { nome: 'Glenfiddich', indirizzo: 'Dufftown, Keith AB55 4DH', orari: 'Centro visitatori tutti i giorni 9:30-16:30', biglietto: 'Glenfiddich Tour 30 £ (scheda del sito, 2026)', web: 'glenfiddich.com', gps: [57.4551, -3.1287], fonti: ['osm'] },
        { nome: 'The Macallan', indirizzo: 'Easter Elchies, Craigellachie AB38 9RX', orari: 'Solo visite prenotate, calendario sul sito', biglietto: 'Time for Excellence 80 £ (scheda del sito, 2026)', web: 'themacallan.com', gps: [57.4868, -3.2092], fonti: ['osm'] },
        { nome: 'Cardhu', indirizzo: 'Knockando, Aberlour AB38 7RY', orari: 'Maggio-settembre 10-18; gennaio e febbraio giovedì-lunedì', biglietto: 'A Nip Round 18 £ (1 ora), Flavour Journey 23 £ (1 ora e mezza), scheda del sito 2026', web: 'malts.com', gps: [57.4706, -3.3489], nota: 'Non ci si arriva con i mezzi pubblici.', fonti: ['osm'] },
        { nome: 'The Glenlivet', web: 'theglenlivet.com', gps: [57.3438, -3.3394], nota: 'Prezzi e orari sul sito ufficiale.', fonti: ['osm'] },
        { nome: 'Craigellachie Bridge', gps: [57.4913, -3.1939], biglietto: 'Gratuito', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Speyside, ad Aberlour o a Dufftown.',
      nota: "I tour si prenotano online, d'estate con settimane di anticipo. Di solito i bambini sotto gli 8 anni non entrano. Chi vuole assaggiare tutti prende un tour organizzato o un taxi.",
      costiNoti: ['Cardhu da 18 £', 'Glenfiddich 30 £'],
    },
    {
      numero: 11,
      titolo: 'I Cairngorms, Dalwhinnie e il ritorno a Edimburgo',
      paginaSito: '/destinazioni/scozia/cairngorms',
      racconto:
        "Si attraversa il parco nazionale dei Cairngorms, il più grande del Regno Unito, con una sosta a Loch Morlich, a una decina di chilometri da Aviemore: una spiaggia di sabbia tra i pini, rara nelle Highlands, e i sentieri brevi della foresta di Glenmore. Scendendo sulla A9 c'è Dalwhinnie, una delle distillerie più alte della Scozia, a 355 metri. Poi verso Perth ed Edimburgo, dove si restituisce l'auto; chi ha tempo si ferma a Pitlochry, cittadina vittoriana a metà strada.",
      tratte: [
        { da: 'Dufftown', a: 'Loch Morlich', km: 70, minuti: 65, nelMioViaggio: 'circa un\'ora fino ad Aviemore' },
        { da: 'Loch Morlich', a: 'Dalwhinnie', km: 48, minuti: 41, nelMioViaggio: 'circa 40 minuti da Aviemore' },
        { da: 'Dalwhinnie', a: 'Aeroporto di Edimburgo', km: 154, minuti: 119, nelMioViaggio: 'circa due ore e un quarto' },
      ],
      luoghi: [
        { nome: 'Loch Morlich', gps: [57.1633, -3.7142], biglietto: 'Gratuito; parcheggio a pagamento', fonti: ['osm'] },
        { nome: 'Distilleria di Dalwhinnie', indirizzo: 'Dalwhinnie PH19 1AB', orari: 'Tutti i giorni 10-16', biglietto: 'Tour classico di 45 minuti 21 £; degustazione guidata 14 £ (scheda del sito, 2026)', web: 'malts.com', gps: [56.9402, -4.239], nota: 'Fondata nel 1897.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Edimburgo, con la tassa di soggiorno del 5%. Restituire l\'auto all\'aeroporto evita il traffico del centro.',
      nota: "La A9 alterna tratti a doppia carreggiata e tratti a una corsia per senso di marcia: si sorpassa solo dove è permesso, e ci sono telecamere della velocità media.",
      costiNoti: ['Dalwhinnie 21 £'],
    },
    {
      numero: 12,
      titolo: 'Rientro da Edimburgo',
      paginaSito: '/destinazioni/scozia/edimburgo',
      racconto:
        "L'ultima mattina è per un giro senza fretta sul Royal Mile o al Museo Nazionale di Scozia, in Chambers Street, con l'ingresso libero e il terrazzo sul tetto con la vista sul castello. Poi il tram o l'Airlink 100 per l'aeroporto, con un margine per il traffico. Il whisky comprato in distilleria va nel bagaglio da stiva, avvolto nei vestiti.",
      tratte: [
        { da: 'Princes Street', a: 'Aeroporto di Edimburgo', km: 14, minuti: 35, mezzo: 'tram o Airlink 100' },
      ],
      luoghi: [
        { nome: 'National Museum of Scotland', indirizzo: 'Chambers Street, Edinburgh EH1 1JF', orari: 'Tutti i giorni 10-17', biglietto: 'Gratuito', web: 'nms.ac.uk', gps: [55.9469, -3.1897], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Rientro.',
      nota: 'Nel bagaglio a mano i liquidi sono limitati: chi ha uno scalo controlla anche le regole di quell\'aeroporto.',
    },
  ],
  mappa: {
    percorso: ['Edimburgo', 'Glasgow', 'Luss', 'Oban', 'Glencoe', 'Fort William', 'Glenfinnan', 'Mallaig', 'Portree', 'Carbost', 'Eilean Donan', 'Urquhart', 'Inverness', 'Dufftown', 'Loch Morlich', 'Dalwhinnie'],
    ritorno: ['Dalwhinnie', 'Edimburgo'],
    legenda: 'Linea piena: il giro in auto da Edimburgo, con il traghetto Mallaig-Armadale per Skye. Tratteggio: rientro sulla A9 fino a Edimburgo.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): strade a una corsia, pullman, pecore e soste fotografiche li allungano molto. Accanto, dove c\'è, il tempo indicato nel viaggio. Traghetti: orari su calmac.co.uk.',
    notaTempiFonti: ['osrm', 'calmac'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Explorer Pass',
    titolo: 'Explorer Pass: conviene?',
    occhiello: 'Castelli di Historic Scotland',
    regola:
      "L'Explorer Pass di Historic Environment Scotland vale 14 giorni consecutivi e copre i siti dell'ente: il Castello di Edimburgo, Urquhart, Stirling, Fort George, Dunstaffnage e molti altri. Nella stagione estiva (1° aprile-31 ottobre) costa 48 £ per un adulto; d'inverno 38 £. Non copre i siti del National Trust for Scotland, Holyroodhouse, Eilean Donan né le distillerie. Anche con il pass la visita al castello di Edimburgo va prenotata online.",
    scenari: [
      { situazione: 'Fai il giro com\'è, con il castello di Edimburgo e Urquhart', scelta: 'Niente pass: i due biglietti online costano 37,50 £' },
      { situazione: 'Aggiungi Dunstaffnage a Oban', scelta: 'Ancora niente pass: si arriva a 45 £' },
      { situazione: 'Aggiungi Stirling sulla strada per Glasgow, o Fort George vicino a Inverness', scelta: 'Pass: si supera il prezzo e non si pensa più ai biglietti' },
      { situazione: 'Viaggi da novembre a marzo', scelta: 'Il pass invernale a 38 £ conviene già con tre siti' },
    ],
    calcoloTitolo: 'Il conto su questo itinerario (sterline, adulto, estate)',
    calcolo: [
      { voce: 'Castello di Edimburgo, online', senzaPass: 23.5, conPass: 0 },
      { voce: 'Castello di Urquhart, online', senzaPass: 14, conPass: 0 },
      { voce: 'Explorer Pass 14 giorni', senzaPass: 0, conPass: 48 },
    ],
    esito: 'Sul giro base il pass costa 10,50 £ in più dei biglietti singoli. Conviene solo se aggiungi almeno un altro castello di Historic Scotland.',
    fonti: ['hes-explorer', 'castle', 'urquhart'],
  },
  primaDiPartire: [
    ...primaDiPartireScozia,
    {
      titolo: 'Strada e auto',
      righe: [
        { voce: 'Patente', valore: 'La patente italiana vale senza permesso internazionale. Si noleggia a Edimburgo, meglio all\'aeroporto o fuori dal centro. Un\'auto non troppo grande, per le strade a una corsia; chi non è abituato al cambio manuale con la sinistra prenota l\'automatico.', fonti: ['patente'] },
        { voce: 'Alcol', valore: 'In Scozia il limite è 50 mg per 100 ml di sangue (22 microgrammi per 100 ml di aria espirata), contro 80 mg in Inghilterra. Il mio consiglio è tolleranza zero: chi guida non beve, nemmeno l\'assaggio.', fonti: ['alcol'] },
        { voce: 'Strade a una corsia', valore: 'Ci si ferma nella piazzola (passing place) alla propria sinistra, o si aspetta davanti a quella sulla destra, e si ringrazia con un cenno. Nelle piazzole non si parcheggia, nemmeno per una foto. Pecore e cervi attraversano all\'improvviso.', fonti: ['visitscotland-guida'] },
        { voce: 'Guida a sinistra', valore: 'Alle rotonde si gira in senso orario e la precedenza è di chi arriva da destra. Il mio ricordo: la guida a sinistra per me è ok, ma bisogna allenarsi. E in campagna ogni tanto le strade sono strette.' },
        { voce: 'Carburante', valore: 'Nelle Highlands e sulla North Coast 500 i distributori sono lontani: il pieno si fa quando si può.' },
        { voce: 'Segnale', valore: 'Molti tratti senza copertura: mappe offline scaricate prima.' },
        { voce: 'Traghetti CalMac', valore: 'Oban-Craignure, Mallaig-Armadale, Kennacraig-Islay. Con l\'auto si prenota; a piedi si trova quasi sempre posto.', fonti: ['calmac'] },
      ],
    },
    {
      titolo: 'Scozia: cose da sapere',
      righe: [
        { voce: 'Dall\'aeroporto di Edimburgo', valore: 'Tram per Princes Street e St Andrew Square in 30-35 minuti, ogni 7-10 minuti di giorno, 7,90 £ la corsa singola: biglietto alla macchinetta o contactless prima di salire. Airlink 100 per Waverley in circa mezz\'ora, un po\' meno caro. Taxi dalla fila ufficiale, circa 25-30 £.', fonti: ['tram'] },
        { voce: 'Tassa di soggiorno', valore: 'A Edimburgo dal 24 luglio 2026: 5% del prezzo della camera, per le prime 5 notti consecutive. Non si paga su pasti, parcheggio ed extra.', fonti: ['levy'] },
        { voce: 'Banconote', valore: 'Le banche scozzesi stampano le loro sterline: valgono come le altre in tutto il Regno Unito, ma in Italia non le cambia quasi nessuno. Meglio spenderle prima di partire.' },
        { voce: 'Distillerie', valore: 'Tour su prenotazione online, d\'estate con settimane di anticipo; gruppi di 16 persone al massimo; di solito niente bambini sotto gli 8 anni. Molte danno a chi guida il driver\'s dram, l\'assaggio in una mini bottiglia sigillata: va chiesto quando si prenota.', fonti: ['malts-oban'] },
        { voce: 'Midges', valore: 'D\'estate, senza vento, nelle Highlands e sulle isole arrivano i moscerini che pungono: innocui ma fastidiosi. Serve un repellente.' },
        { voce: 'Meteo', valore: 'Sole, pioggia e vento nella stessa ora. D\'estate massime di solito tra 12 e 19 gradi, d\'inverno tra 2 e 6. Costa ovest e isole sono le zone più piovose.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'North Coast 500', valore: 'Anello di 516 miglia, circa 830 km, da e per Inverness. Io l\'ho fatta. Con 4-5 giorni in più si entra da Skye: Applecross sul passo del Bealach na Bà e Torridon; Ullapool, Assynt e il castello di Ardvreck; il ponte di Kylesku e la Smoo Cave a Durness; John o\' Groats e i faraglioni di Duncansby; Glen Ord sul Black Isle e Inverness. Il Bealach na Bà non è adatto ai camper grandi e va evitato con nebbia o ghiaccio.', fonti: ['nc500'] },
        { voce: 'Glen Ord', valore: 'La distilleria del Singleton a Muir of Ord, a nord-ovest di Inverness: tour classico di 1 ora e un quarto da 24 £ (scheda del sito, 2026). Da maggio ad agosto 10-18, da settembre ad aprile 10-17.' },
        { voce: 'Islay', valore: '2-3 giorni dopo Oban per le distillerie della torba: traghetto CalMac da Kennacraig a Port Askaig in circa 1 ora e 55. Port Ellen è chiuso per lavori dal 2 giugno 2026 fino al 2029. Laphroaig, Lagavulin e Ardbeg sono vicine sulla costa sud; Lagavulin tour classico 22 £.', fonti: ['calmac'] },
        { voce: 'Autunno', valore: 'Io ci sono andato a luglio, ma consiglio anche l\'autunno: con il foliage la Scozia è bellissima. Giornate più corte e alcune attrazioni con orari ridotti.' },
        { voce: 'Con l\'Inghilterra', valore: 'Da Edimburgo a Londra in treno o in aereo, poi l\'itinerario Londra e le Cotswolds del sito.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriEmergenzaUK.filter((r) => !r.voce.startsWith('Unità di crisi')),
      { voce: 'Soccorso in montagna e in mare', valore: '999 e chiedere «Police, Mountain Rescue» o «Coastguard»', fonti: ['vs'] },
      { voce: 'Unità di crisi della Farnesina', valore: '+39 06 3691 2666, fuori dagli orari del Consolato', fonti: ['cons-edi-emerg'] },
    ],
    ambasciata: [
      {
        nome: 'Consolato Generale d\'Italia a Edimburgo',
        cosa: 'Competente per la Scozia e l\'Irlanda del Nord: passaporti rubati, documenti di emergenza, assistenza',
        indirizzo: 'Italy House, 20-22 East London Street, Edinburgh EH7 4BQ',
        telefono: '+44 131 226 3631 (lun-ven 10-12) · consolato.edimburgo@esteri.it',
        web: 'consedimburgo.esteri.it',
        stato: 'ufficiale',
        avviso: 'Sede nuova: indirizzi vecchi in Melville Street sono superati. Per le emergenze vere il Consolato ha una reperibilità lun-ven 18-22 e sabato, domenica e festivi 9-22; fuori orario si passa dall\'Unità di crisi.',
        fonti: ['cons-edi', 'cons-edi-emerg'],
      },
      ambasciataUK[1],
    ],
    ospedali: [
      { nome: 'Royal Infirmary of Edinburgh', cosa: 'Edimburgo, pronto soccorso aperto 24 ore (dai 16 anni)', indirizzo: '51 Little France Crescent, Old Dalkeith Road, Edinburgh EH16 4SA', telefono: '+44 131 536 1000 (centralino NHS Lothian)', stato: 'ufficiale', fonti: ['rie'] },
      { nome: 'Lorn and Islands Hospital', cosa: 'Oban, pronto soccorso', indirizzo: 'Glengallan Road, Oban PA34 4HH', stato: 'ufficiale', avviso: 'Indirizzo e orari del pronto soccorso da riconfermare.', fonti: ['nhs-highland'] },
      { nome: 'Belford Hospital', cosa: 'Fort William, pronto soccorso e unità per traumi minori', indirizzo: 'Belford Road, Fort William PH33 6BS', stato: 'ufficiale', fonti: ['nhs-highland'] },
      { nome: 'Broadford Hospital', cosa: 'Isola di Skye, pronto soccorso', indirizzo: 'High Road, Broadford, Isle of Skye IV49 9AA', stato: 'ufficiale', fonti: ['nhs-highland'] },
      { nome: 'Raigmore Hospital', cosa: 'Inverness, l\'unico ospedale generale delle Highlands, con pronto soccorso', indirizzo: 'Old Perth Road, Inverness IV2 3UJ', stato: 'ufficiale', fonti: ['raigmore'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Edinburgh Trams', cosa: 'Tram dall\'aeroporto, biglietti e tap on tap off', web: 'edinburghtrams.com', stato: 'ufficiale', fonti: ['tram'] },
        { nome: 'CalMac Ferries', cosa: 'Traghetti per Mull, Skye e Islay, prenotazione dell\'auto', web: 'calmac.co.uk', stato: 'ufficiale', fonti: ['calmac'] },
        { nome: 'West Coast Railways', cosa: 'Il Jacobite Fort William-Mallaig', web: 'westcoastrailways.co.uk', stato: 'ufficiale', fonti: ['jacobite'] },
        { nome: 'GOV.UK ETA', cosa: 'L\'unico sito ufficiale per l\'ETA, oltre all\'app UK ETA', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Castelli e distillerie',
      voci: [
        { nome: 'Historic Environment Scotland', cosa: 'Castello di Edimburgo, Urquhart, Dunstaffnage, Explorer Pass', web: 'historicenvironment.scot', stato: 'ufficiale', fonti: ['hes-explorer'] },
        { nome: 'Malts.com (Diageo)', cosa: 'Prenotazioni di Oban, Talisker, Cardhu, Dalwhinnie, Glen Ord, Lagavulin', web: 'malts.com', stato: 'ufficiale', fonti: ['malts-oban', 'malts-talisker'] },
        { nome: 'VisitScotland', cosa: 'Strade, meteo, centri visitatori', web: 'visitscotland.com', stato: 'ufficiale', fonti: ['visitscotland-guida'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Edimburgo' },
      { voce: 'ETA', costo: '20 £ a persona' },
      { voce: 'Tram dall\'aeroporto', costo: '7,90 £ a corsa' },
      { voce: 'Castello di Edimburgo', costo: '23,50 £ online' },
      { voce: 'Tassa di soggiorno a Edimburgo', costo: '5% della camera', nota: 'prime 5 notti' },
      { voce: 'Auto a noleggio per 9 giorni e carburante', nota: 'la voce più pesante insieme agli hotel' },
      { voce: 'Traghetti CalMac', nota: 'Mallaig-Armadale e l\'eventuale Mull, con l\'auto' },
      { voce: 'Distillerie (Oban, Talisker, due nello Speyside, Dalwhinnie)', costo: 'circa 18-30 £ ciascuna' },
      { voce: 'Castello di Urquhart', costo: '14 £ online' },
      { voce: 'Eilean Donan', costo: '13 £' },
      { voce: 'Parcheggi di Storr, Fairy Pools, Glenfinnan', nota: 'qualche sterlina ciascuno' },
      { voce: 'Hotel e B&B, 11 notti', nota: 'd\'estate Skye e lo Speyside costano di più' },
      { voce: 'Pasti e pub' },
    ],
    nota: 'Prezzi di fine 2026 per adulto. Dove manca la cifra non c\'è un dato verificato: dipende da date e anticipo.',
    cambio: 'Cambio di riferimento: 1 € = 0,834 £ (BCE, 2/12/2026). 10 £ sono circa 12 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto (la carta d\'identità non basta)', 'ETA collegata al passaporto', 'TEAM e polizza di viaggio', 'Patente italiana e carta di credito del guidatore', 'Prenotazioni di castello, Urquhart, distillerie, traghetti e Jacobite', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca impermeabile, anche ad agosto', 'Strati: maglione e pile', 'Scarpe da trekking impermeabili per Storr, Quiraing e Fairy Pools', 'Cappello e guanti leggeri per i crinali ventosi'] },
    { gruppo: 'Tecnica e auto', voci: ['Adattatore per prese tipo G', 'Supporto per il telefono e caricatore da auto', 'Mappe offline di tutta la Scozia', 'Power bank'] },
    { gruppo: 'Highlands', voci: ['Repellente per i midges', 'Retina per il viso, se si viaggia a luglio e agosto', 'Borraccia e snack: nei villaggi i negozi chiudono presto', 'Vestiti per avvolgere le bottiglie di whisky in stiva'] },
  ],
  lingua: {
    nome: 'Inglese britannico, con lo scots e il gaelico',
    pronuncia: linguaInglese.pronuncia + ' Nei cartelli delle Highlands e delle isole compare anche il gaelico scozzese.',
  },
  frasario: [
    ...frasarioInglese,
    {
      gruppo: 'Parole scozzesi',
      frasi: [
        { it: 'Lago', loc: 'Loch', nota: 'la «ch» si legge aspirata, come in tedesco' },
        { it: 'Valle', loc: 'Glen' },
        { it: 'Montagna', loc: 'Ben', nota: 'Ben Nevis' },
        { it: 'Piccolo', loc: 'Wee', nota: 'uì' },
        { it: 'Sì', loc: 'Aye', nota: 'ài' },
        { it: 'Salute! (brindisi)', loc: 'Slàinte mhath', nota: 'gaelico, slàn-cia và' },
      ],
    },
    {
      gruppo: 'In distilleria',
      frasi: [
        { it: 'Un bicchierino di whisky', loc: 'A dram' },
        { it: 'Torbato', loc: 'Peated · peaty' },
        { it: 'Botte', loc: 'Cask', nota: 'ex-bourbon, ex-sherry' },
        { it: 'Guido io, posso portarlo via?', loc: 'I\'m driving, can I take my dram away?', nota: 'il driver\'s dram' },
        { it: 'Qualche goccia d\'acqua', loc: 'A drop of water, please' },
      ],
    },
  ],
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'Il viaggio: Scozia in auto', path: '/viaggi/scozia-highlands-distillerie' },
    { titolo: 'Scozia, la scheda', path: '/destinazioni/scozia' },
    { titolo: 'Edimburgo', path: '/destinazioni/scozia/edimburgo' },
    { titolo: 'Oban', path: '/destinazioni/scozia/oban' },
    { titolo: 'Isola di Skye', path: '/destinazioni/scozia/isola-di-skye' },
    { titolo: 'Speyside', path: '/destinazioni/scozia/speyside' },
    { titolo: 'North Coast 500', path: '/destinazioni/scozia/north-coast-500' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari delle distillerie cambiano spesso e il Jacobite pubblica la stagione 2027 a inizio anno: prima di pagare guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Prezzi dei tour delle distillerie (Oban 24 £, Talisker 22 £, Cardhu, Dalwhinnie, Glen Ord, Glenfiddich, The Macallan, Lagavulin): i siti non mostrano le cifre ai controlli automatici, dalla scheda del sito di novembre 2026',
    'Prezzo del castello di Edimburgo: una pagina ufficiale dà 23,50 £ online, il sito del castello mostra anche 19,50 £ per una fascia d\'età; prezzi di Urquhart (14 £) dalla scheda del sito',
    'Tram dall\'aeroporto: 7,90 £ secondo le notizie sulle tariffe 2026, il negozio online mostra 7,50 £ in prevendita',
    'Jacobite: date e prezzi 2027 non pubblicati; il prezzo 2026 viene da una fonte non ufficiale',
    'Prezzi di Eilean Donan, Dunvegan e dei parcheggi di Storr e Glenfinnan: dalla scheda del sito',
    'Numero della reperibilità del Consolato di Edimburgo e telefoni degli ospedali delle Highlands',
    'Indirizzo del Lorn and Islands Hospital di Oban e della strada di Raigmore',
    'Tempi del traghetto Mallaig-Armadale e Oban-Craignure: indicativi, orari su calmac.co.uk',
    'Nomi di hotel e altri ristoranti: nel viaggio è annotato solo Ee-Usk',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'cons-edi', titolo: 'Consolato Generale d\'Italia a Edimburgo, contatti', url: 'https://consedimburgo.esteri.it/en/chi-siamo/contatti/' },
    { id: 'cons-edi-emerg', titolo: 'Consolato Generale d\'Italia a Edimburgo, numeri di emergenza', url: 'https://consedimburgo.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'castle', titolo: 'Historic Environment Scotland, Castello di Edimburgo: prezzi e orari', url: 'https://www.historicenvironment.scot/visit-a-place/places/edinburgh-castle/prices-and-opening-times/' },
    { id: 'urquhart', titolo: 'Historic Environment Scotland, Urquhart Castle: prezzi e orari', url: 'https://www.historicenvironment.scot/visit-a-place/places/urquhart-castle/prices-and-opening-times/' },
    { id: 'hes-explorer', titolo: 'Historic Environment Scotland, Explorer Pass', url: 'https://www.historicenvironment.scot/visit/membership-and-passes/explorer-pass/' },
    { id: 'levy', titolo: 'City of Edinburgh Council, Edinburgh Visitor Levy', url: 'https://www.edinburgh.gov.uk/visitor-levy-summary' },
    { id: 'tram', titolo: 'Edinburgh Trams, tariffe 2026', url: 'https://edinburghtrams.com/news/changes-tram-fares-2026' },
    { id: 'calmac', titolo: 'CalMac Ferries', url: 'https://www.calmac.co.uk/' },
    { id: 'jacobite', titolo: 'West Coast Railways, The Jacobite', url: 'https://westcoastrailways.co.uk/jacobite' },
    { id: 'malts-oban', titolo: 'Malts.com, The Classic Oban Distillery Tour', url: 'https://www.malts.com/en/experiences/the-classic-oban-distillery-tour' },
    { id: 'malts-talisker', titolo: 'Malts.com, distilleria Talisker', url: 'https://www.malts.com/en/distilleries/talisker' },
    { id: 'eilean', titolo: 'Eilean Donan Castle', url: 'https://www.eileandonancastle.com/' },
    { id: 'eeusk', titolo: 'Ee-Usk, Oban', url: 'https://www.eeusk.com/' },
    { id: 'visitscotland-guida', titolo: 'VisitScotland, guidare in Scozia e strade a una corsia', url: 'https://www.visitscotland.com/travel/getting-around/driving' },
    { id: 'nc500', titolo: 'North Coast 500', url: 'https://www.northcoast500.com/' },
    { id: 'rie', titolo: 'NHS Lothian, Royal Infirmary of Edinburgh', url: 'https://www.nhslothian.scot/goingtohospital/royal-infirmary-of-edinburgh/' },
    { id: 'nhs-highland', titolo: 'NHS Highland, ospedali', url: 'https://nhshighland.scot.nhs.uk/your-services/in-person-services-and-locations/hospitals' },
    { id: 'raigmore', titolo: 'NHS Highland, Raigmore Hospital', url: 'https://www.nhshighland.scot.nhs.uk/your-services/in-person-services-and-locations/hospitals/raigmore-hospital-inverness' },
  ],
}
