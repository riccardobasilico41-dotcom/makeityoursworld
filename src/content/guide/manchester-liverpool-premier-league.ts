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
 * Guida PDF «Manchester e Liverpool, con il Peak District e il Lake District».
 * Il racconto viene da src/content/viaggi/99-manchester-liverpool-premier-league.md:
 * zone che Rick ha visitato molte volte (il fratello ha vissuto quattro anni nel
 * nord dell'Inghilterra), rimesse in fila in un percorso pratico. La prima persona
 * resta solo per i suoi ricordi (Manchester più autentica di Londra, Liverpool
 * operaia e di mattoni rossi, la guida a sinistra).
 *
 * Il viaggio dichiara «4 giorni e 3 notti, più 3 giorni di estensione»: la guida segue il testo e
 * copre tutti e 7 i giorni, con l'estensione segnata come facoltativa.
 *
 * Sezioni di Paese (ingresso, salute, soldi, frasario) dalla guida Londra e
 * Cotswolds, senza le righe sui trasporti di Londra. Consolato d'Italia a
 * Manchester, ospedali, Peak Cavern, Beatles Story, crociera sul Mersey,
 * battelli di Windermere e tour di Anfield verificati il 2/12/2026.
 * Distanze su strada: OSRM su OpenStreetMap. Treni: distanza lungo la linea,
 * tempi indicativi. Coordinate: OpenStreetMap (Nominatim) e
 * src/content/destinazioni/inghilterra.ts.
 */

/** Le righe di Paese senza quelle che valgono solo per Londra. */
const primaDiPartireNord: SezioneTesto[] = primaDiPartireUK.map((s) =>
  s.titolo === 'Trasporti'
    ? { ...s, righe: s.righe.filter((r) => r.voce !== 'Londra' && r.voce !== 'Da e per Heathrow') }
    : s,
)

export const guidaManchesterLiverpoolPremierLeague: Guida = {
  slug: 'manchester-liverpool-premier-league',
  tripSlug: 'manchester-liverpool-premier-league',
  paese: 'Inghilterra',
  titolo: 'Manchester e Liverpool',
  sottotitolo: "Quattro giorni e tre notti tra i mattoni rossi, i docks e gli stadi di Premier League, più un'estensione facoltativa di tre giorni nel Peak District e nel Lake District. Treni, tram, biglietti delle partite e numeri utili.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Mio fratello ha vissuto quattro anni nel nord dell'Inghilterra, e io sono andato a trovarlo tantissime volte. Manchester mi piace perché si respira ancora un'aria di Inghilterra più autentica rispetto a Londra, che ormai è una città cosmopolita. A Liverpool c'è ancora più aria di operai, in senso buono, con i fabbricati in mattoni rossi.",
    "Il percorso mette in fila due giorni a Manchester e due a Liverpool, tutti a piedi, in tram e in treno, poi tre giorni facoltativi di natura: il crinale di Mam Tor nel Peak District e i laghi del Lake District, raggiungibili senza auto. Qui ci sono le tratte con chilometri e tempi, gli orari e i biglietti dei posti, come si comprano i biglietti delle partite e i numeri da tenere in tasca, dal Consolato di Manchester agli ospedali.",
    "Ho ricontrollato le informazioni a dicembre 2026. Alcuni siti, come quello dei trasporti di Manchester, non si lasciano leggere dai controlli automatici: quei dati vengono dalla scheda del sito di novembre e sono segnati in fondo, tra le cose da riverificare.",
  ],
  cosaInPiu: [
    "Una scheda per giorno con tratte, chilometri, tempi e coordinate GPS",
    "Come si comprano i biglietti di United, City, Liverpool ed Everton: membership, ticket exchange, hospitality",
    "Tour di Old Trafford e Anfield, musei gratuiti, Beatles Story e crociera sul Mersey con i prezzi 2026",
    "L'estensione senza auto: treno per Edale, battelli di Windermere, bus 555 per Keswick",
    "Consolato d'Italia a Manchester con il numero di emergenza, ospedali con pronto soccorso città per città",
    "ETA a 20 £, budget in sterline con il cambio BCE del 2 dicembre 2026, valigia e frasario",
  ],
  tappe: [
    { nome: 'Manchester', gps: [53.4808, -2.2426], giorno: 'G1-G2, Est. 1', etichetta: 'destra' },
    { nome: 'Liverpool', gps: [53.4084, -2.9916], giorno: 'G3-G4', etichetta: 'sinistra' },
    { nome: 'Edale', gps: [53.366, -1.816], giorno: 'Est. 1', etichetta: 'sopra' },
    { nome: 'Castleton', gps: [53.344, -1.775], giorno: 'Est. 1', etichetta: 'destra' },
    { nome: 'Windermere e Bowness', gps: [54.3583, -2.9361], giorno: 'Est. 2', etichetta: 'destra' },
    { nome: 'Ambleside', gps: [54.43, -2.963], giorno: 'Est. 2', etichetta: 'destra' },
    { nome: 'Grasmere', gps: [54.4585, -3.0236], giorno: 'Est. 2-3', etichetta: 'sinistra' },
    { nome: 'Keswick', gps: [54.6013, -3.1349], giorno: 'Est. 3', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Manchester: Northern Quarter e Ancoats',
      paginaSito: '/destinazioni/inghilterra/manchester',
      racconto:
        "Dall'aeroporto il treno arriva a Piccadilly in una ventina di minuti. Si dorme in centro, tra Piccadilly, il Northern Quarter e Deansgate, e si fa quasi tutto a piedi. Il pomeriggio è per il Northern Quarter, il quartiere dei vecchi magazzini tessili con i murales, i negozi di dischi e i bar. A est si passa ad Ancoats, dove le filande di mattoni rossi lungo il canale sono diventate case, ristoranti e panetterie: era il primo quartiere industriale del mondo. La sera si cena tra i due quartieri.",
      tratte: [
        { da: 'Aeroporto di Manchester', a: 'Manchester Piccadilly', km: 15, minuti: 20, mezzo: 'treno Northern o TransPennine Express', nelMioViaggio: 'ogni 10 minuti circa; di notte una corsa all\'ora' },
      ],
      luoghi: [
        { nome: 'Northern Quarter', gps: [53.4835, -2.2351], biglietto: 'Gratuito', nota: 'Murales, negozi di dischi, bar. Si gira a piedi da Piccadilly.', fonti: ['osm'] },
        { nome: 'Ancoats', gps: [53.485, -2.2276], biglietto: 'Gratuito', nota: 'Filande lungo il Rochdale Canal; la sera è una delle zone per cenare.', fonti: ['osm'] },
        { nome: 'Mackie Mayor', indirizzo: '1 Eagle Street, Manchester M4 5BU', nota: 'Il vecchio mercato della carne diventato food hall, tra il Northern Quarter e Ancoats.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Manchester centro, tra Piccadilly, il Northern Quarter e Deansgate: a piedi da tutto e vicino al treno per l'aeroporto e per Liverpool. Salford Quays è comoda per l'Old Trafford ma lontana dalla vita della sera.",
      nota: "Dall'aeroporto c'è anche il tram Metrolink per il centro e Victoria: costa poco, ma è più lento del treno. Tram e bus si pagano con la carta contactless, sempre la stessa, per avere il tetto giornaliero.",
    },
    {
      numero: 2,
      titolo: 'Manchester: musei, Castlefield e la partita',
      paginaSito: '/destinazioni/inghilterra/manchester',
      racconto:
        "La mattina la John Rylands Library, la biblioteca neogotica su Deansgate, aperta dal mercoledì al sabato. Poi il National Football Museum, accanto alla cattedrale. Chi preferisce la storia della città va al Science and Industry Museum, nella vecchia stazione di Liverpool Road, gratuito ma con alcune parti chiuse per restauro. Accanto c'è Castlefield, con i canali, il viadotto della ferrovia e i resti del forte romano. Il pomeriggio è per lo stadio: la partita, se si ha il biglietto, con largo anticipo per l'atmosfera fuori; altrimenti il tour dell'Old Trafford con il museo del club, o quello dell'Etihad.",
      tratte: [
        { da: 'Centro', a: 'Old Trafford', km: 6, minuti: 20, mezzo: 'tram Metrolink fino a Old Trafford o Wharfside' },
        { da: 'Centro', a: 'Etihad Stadium', km: 4, minuti: 15, mezzo: 'tram Metrolink fino a Etihad Campus' },
      ],
      luoghi: [
        { nome: 'John Rylands Library', indirizzo: '150 Deansgate, Manchester M3 3EH', orari: 'Mercoledì-sabato 10-17, ultimo ingresso 16:40; chiusa da domenica a martedì', biglietto: 'Gratuito', web: 'library.manchester.ac.uk/rylands', gps: [53.4804, -2.2491], fonti: ['rylands', 'osm'] },
        { nome: 'National Football Museum', indirizzo: 'Urbis Building, Cathedral Gardens, Manchester M4 3BG', orari: 'Tutti i giorni 10-17, ultimo ingresso alle 16', biglietto: 'A pagamento; il biglietto vale 12 mesi', web: 'nationalfootballmuseum.com', gps: [53.4858, -2.2421], fonti: ['nfm', 'osm'] },
        { nome: 'Science and Industry Museum', indirizzo: 'Liverpool Road, Manchester M3 4FP', orari: 'Tutti i giorni 10-17; chiuso dal 24 al 26 dicembre e il 1° gennaio', biglietto: 'Gratuito', web: 'scienceandindustrymuseum.org.uk', gps: [53.4773, -2.2547], nota: 'Alcune parti chiuse per i lavori di restauro.', fonti: ['sim', 'osm'] },
        { nome: 'Castlefield', gps: [53.4758, -2.2557], biglietto: 'Gratuito', nota: 'Canali, viadotti e la ricostruzione del forte romano di Mamucium.', fonti: ['osm'] },
        { nome: 'Old Trafford, tour e museo', indirizzo: 'Sir Matt Busby Way, Manchester M16 0RA', orari: 'Domenica-giovedì 9:30-16, venerdì e sabato 9:30-17; chiuso nei giorni delle partite in casa', biglietto: 'Da 28 £ online (scheda del sito, novembre 2026)', web: 'manutd.com', gps: [53.4631, -2.2914], fonti: ['mufc-tour', 'osm'] },
        { nome: 'Etihad Stadium, tour', indirizzo: 'Etihad Campus, Manchester M11 3FF', orari: 'Tour di circa 75 minuti, partenza dal South Stand', biglietto: 'A pagamento, prezzo sul sito del club', web: 'mancity.com', gps: [53.4831, -2.2004], fonti: ['mcfc', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Seconda notte a Manchester centro.',
      nota: "Nei giorni delle partite in casa i tour normali non si fanno: controlla il calendario del club prima di prenotare.",
      costiNoti: ['John Rylands Library e Science and Industry Museum gratuiti', 'Tour dell\'Old Trafford da 28 £ online'],
    },
    {
      numero: 3,
      titolo: 'In treno a Liverpool: Albert Dock, Pier Head e il Mersey',
      paginaSito: '/destinazioni/inghilterra/liverpool',
      racconto:
        "Da Manchester Piccadilly il treno arriva a Liverpool Lime Street in circa un'ora. Si scende davanti a St George's Hall, il grande palazzo neoclassico, e si cammina fino al fiume. Al Royal Albert Dock ci sono i magazzini di mattoni rossi intorno al bacino, il Beatles Story e, poco lontano, il Museum of Liverpool. Al Pier Head ci sono le «Three Graces», con il Royal Liver Building e i due uccelli sulle torri, e da lì parte la crociera di un'ora sul Mersey. La sera si mangia tra Ropewalks e Bold Street.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Liverpool Lime Street', km: 50, minuti: 55, mezzo: 'treno Northern o TransPennine Express', nelMioViaggio: 'circa un\'ora, un treno ogni mezz\'ora circa' },
        { da: 'Lime Street', a: 'Royal Albert Dock', km: 1.5, minuti: 20, mezzo: 'a piedi' },
      ],
      luoghi: [
        { nome: 'St George\'s Hall', indirizzo: 'St George\'s Place, Liverpool L1 1JJ', orari: 'Centro visitatori lunedì-sabato 9:30-17', biglietto: 'Gratuito il centro visitatori', gps: [53.4086, -2.9801], fonti: ['osm'] },
        { nome: 'Royal Albert Dock', gps: [53.4003, -2.9927], biglietto: 'Gratuito', nota: 'Il più grande gruppo di edifici vincolati di grado I del Regno Unito.', fonti: ['osm'] },
        { nome: 'The Beatles Story', indirizzo: 'Britannia Vaults, Royal Albert Dock, Liverpool L3 4AD', orari: 'Domenica-venerdì 9-17:30, sabato 9-18:30', biglietto: '20 £ adulti (16+), 16 £ ridotti', web: 'beatlesstory.com', gps: [53.3993, -2.992], fonti: ['beatles', 'osm'] },
        { nome: 'Museum of Liverpool', indirizzo: 'Pier Head, Liverpool Waterfront, Liverpool L3 1DG', orari: 'In inverno martedì-domenica 10-16; chiuso il lunedì, tranne nelle vacanze scolastiche', biglietto: 'Gratuito', web: 'liverpoolmuseums.org.uk', gps: [53.403, -2.9956], fonti: ['nml', 'osm'] },
        { nome: 'Crociera sul Mersey (River Explorer)', indirizzo: 'Pier Head Ferry Terminal, Georges Parade, Liverpool L3 1DP', orari: 'Partenze ogni ora dal Pier Head, nei feriali 10-16; nei weekend d\'inverno ultima partenza alle 15', biglietto: '14 £ adulti (16+)', web: 'merseyferries.co.uk', gps: [53.405, -2.995], nota: 'Circa 50 minuti, con il commento registrato.', fonti: ['mersey', 'osm'] },
        { nome: 'Tate Liverpool + RIBA North', indirizzo: 'RIBA North, Mann Island, Liverpool L3 1BP', orari: 'Tutti i giorni 10-17:50; chiusa dal 24 al 26 dicembre', biglietto: 'Gratuito', web: 'tate.org.uk/visit/tate-liverpool', gps: [53.4035, -2.9937], nota: 'Mentre l\'edificio dell\'Albert Dock è in restauro, la Tate espone a Mann Island.', fonti: ['tate-lpl', 'osm'] },
      ],
      mangiare: [],
      dormire: "Liverpool, intorno a Liverpool ONE e al waterfront: a piedi dal Royal Albert Dock e da Lime Street. Nei weekend con la partita in casa i prezzi salgono: si prenota appena si sa la data.",
      nota: "Il Merseyside Maritime Museum e l'International Slavery Museum sono chiusi per lavori. In centro i bus costano al massimo 2 £ a corsa con qualsiasi compagnia.",
      costiNoti: ['Beatles Story 20 £', 'Crociera sul Mersey 14 £', 'Museum of Liverpool gratuito'],
    },
    {
      numero: 4,
      titolo: 'Liverpool: le cattedrali, il Cavern Club e Anfield',
      paginaSito: '/destinazioni/inghilterra/liverpool',
      racconto:
        "Hope Street collega le due cattedrali. Si comincia dalla cattedrale anglicana, la più grande del Regno Unito, con la torre: due ascensori e 108 gradini. In fondo alla via c'è la cattedrale metropolitana cattolica, rotonda, degli anni Sessanta, con la lanterna di vetri colorati. Poi si scende in centro a Mathew Street, con il Cavern Club ricostruito accanto a quello dove suonavano i Beatles. Il pomeriggio è per Anfield, con il tour e il museo del Liverpool; chi tifa Everton va al nuovo Hill Dickinson Stadium sul fiume. La sera si torna a Manchester per l'estensione, oppure si vola.",
      tratte: [
        { da: 'Liverpool ONE', a: 'Anfield', km: 4.7, minuti: 25, mezzo: 'bus 26 da Liverpool ONE o 17 da Queen Square' },
        { da: 'Liverpool Lime Street', a: 'Manchester Piccadilly', km: 50, minuti: 55, mezzo: 'treno', nelMioViaggio: 'solo per chi continua con l\'estensione' },
      ],
      luoghi: [
        { nome: 'Cattedrale anglicana', indirizzo: 'St James\' Mount, Liverpool L1 7AZ', orari: 'Tutti i giorni 10-18, la domenica visite dalle 12; torre fino alle 16:30', biglietto: 'Ingresso gratuito; torre a pagamento', web: 'liverpoolcathedral.org.uk', gps: [53.3975, -2.9731], fonti: ['cath-ang', 'osm'] },
        { nome: 'Cattedrale metropolitana', indirizzo: 'Mount Pleasant, Liverpool L3 5TQ', orari: 'Tutti i giorni 7:30-18; cripta lunedì-sabato 10-16', biglietto: 'Gratuito', web: 'liverpoolmetrocathedral.org.uk', gps: [53.4047, -2.9688], fonti: ['osm'] },
        { nome: 'Cavern Club', indirizzo: '10 Mathew Street, Liverpool L2 6RE', orari: 'Domenica-mercoledì 11-24, giovedì fino all\'1, venerdì e sabato fino alle 2', biglietto: '6 £ di giorno, pass giornaliero 8,50 £ (scheda del sito, 2026)', web: 'cavernclub.com', gps: [53.4063, -2.9879], fonti: ['cavern', 'osm'] },
        { nome: 'Anfield, tour e museo', indirizzo: 'Anfield Road, Liverpool L4 0TH', orari: 'Tour tutti i giorni 10-15, a orario; museo 9-17', biglietto: 'Tour con museo 25-26 £ adulti; museo da solo 14 £', web: 'liverpoolfc.com', gps: [53.4308, -2.9608], nota: 'Esiste anche il tour del giorno di partita, a prezzo diverso.', fonti: ['lfc-tour', 'osm'] },
        { nome: 'Hill Dickinson Stadium (Everton)', indirizzo: 'Bramley-Moore Dock, Liverpool', biglietto: 'Tour solo con prenotazione online', web: 'hilldickinsonstadium.com', gps: [53.425, -3.0027], fonti: ['efc', 'osm'] },
      ],
      mangiare: [],
      dormire: "Manchester centro, per chi continua con l'estensione; oppure una seconda notte a Liverpool e il volo dal John Lennon.",
      nota: "Nei giorni di partita per Anfield c'è anche il bus 917. Dall'aeroporto di Liverpool non c'è il treno: il bus 500 di Arriva arriva a Liverpool ONE ogni 15 minuti circa, al massimo 2 £.",
      costiNoti: ['Tour di Anfield 25-26 £', 'Cavern Club 6 £ di giorno'],
    },
    {
      numero: 5,
      estensione: 1,
      titolo: 'Peak District, da Edale a Castleton per Mam Tor',
      paginaSito: '/destinazioni/inghilterra/peak-district',
      racconto:
        "Il treno della Hope Valley arriva a Edale in tre quarti d'ora circa. Edale è il villaggio in fondo alla valle dove comincia la Pennine Way. Da qui si sale su Mam Tor, la «collina che trema», e si cammina lungo il crinale con la valle di Edale da una parte e la Hope Valley dall'altra. Si scende a Castleton, il villaggio delle grotte: la Peak Cavern ha l'ingresso più grande del paese, la Speedwell Cavern si visita in barca in una miniera allagata. Per tornare si va a piedi alla stazione di Hope, o con il bus 272 per Hathersage e il treno.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Edale', km: 40, minuti: 45, mezzo: 'treno Northern, linea della Hope Valley', nelMioViaggio: 'circa 45 minuti, un treno all\'ora' },
        { da: 'Edale', a: 'Castleton per Mam Tor', km: 9, minuti: 180, mezzo: 'a piedi' },
        { da: 'Castleton', a: 'stazione di Hope', km: 3, minuti: 40, mezzo: 'a piedi' },
        { da: 'Hope', a: 'Manchester Piccadilly', km: 37, minuti: 45, mezzo: 'treno Northern' },
      ],
      luoghi: [
        { nome: 'Mam Tor e la Great Ridge', gps: [53.3491, -1.8107], biglietto: 'Gratuito; parcheggio di Mam Nick 4,50 £ fino a 4 ore', nota: 'Crinale esposto al vento: scarponi e giacca. Dal 2026 sulle strade di Mam Tor e della Winnats Pass non ci si può fermare: chi è in auto usa i parcheggi.', fonti: ['osm'] },
        { nome: 'Peak Cavern', indirizzo: 'Peak Cavern Road, Castleton, Hope Valley S33 8WS', orari: 'Visite guidate a orario', biglietto: '22,25 £ online, 24 £ alla cassa; ragazzi 5-15 anni 13,75 £ online', web: 'peakcavern.co.uk', gps: [53.3403, -1.7785], fonti: ['peakcavern', 'osm'] },
        { nome: 'Speedwell Cavern', indirizzo: 'Winnats Pass, Castleton, Hope Valley S33 8WA', orari: 'Chiusa il 25 e 26 dicembre e il 1° gennaio; può chiudere per allagamenti', biglietto: '23,50 £ online, 25 £ alla cassa (scheda del sito, 2026)', web: 'speedwellcavern.co.uk', gps: [53.3414, -1.7921], fonti: ['speedwell', 'osm'] },
        { nome: 'Castello di Peveril', indirizzo: 'Market Place, Castleton S33 8WQ', web: 'english-heritage.org.uk', nota: 'Chiuso fino a marzo 2027.', fonti: ['peveril', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Di nuovo a Manchester centro. Chi resta trova pub con camere a Castleton e nella Hope Valley.',
      nota: "Con nebbia e vento il crinale non è piacevole: guarda il meteo la sera prima. L'Estensione 1 si fa anche in giornata da Manchester, da sola.",
      costiNoti: ['Peak Cavern 22,25 £ online', 'Speedwell Cavern 23,50 £ online'],
    },
    {
      numero: 6,
      estensione: 2,
      titolo: 'Lake District, Windermere, Ambleside e Grasmere',
      paginaSito: '/destinazioni/inghilterra/lake-district',
      racconto:
        "Da Manchester Piccadilly o dall'aeroporto i treni Northern arrivano diretti a Windermere in poco più di due ore. Si scende a Bowness, sul lago, e si prende il battello fino ad Ambleside, all'altro capo del lago più lungo d'Inghilterra. Da Ambleside il bus 599 o il 555 porta a Grasmere, il villaggio di William Wordsworth: la Dove Cottage, dove ha vissuto, il museo accanto e la tomba nel cimitero di St Oswald. Intorno al lago di Grasmere ci sono passeggiate facili, anche di un'ora.",
      tratte: [
        { da: 'Manchester Piccadilly', a: 'Windermere', km: 130, minuti: 135, mezzo: 'treno Northern diretto', nelMioViaggio: 'poco più di due ore' },
        { da: 'Windermere', a: 'Bowness Pier', km: 2.5, minuti: 10, mezzo: 'bus 599' },
        { da: 'Bowness', a: 'Ambleside (Waterhead)', km: 9, minuti: 35, mezzo: 'battello Red Cruise' },
        { da: 'Ambleside', a: 'Grasmere', km: 7.3, minuti: 15, mezzo: 'bus 599 o 555' },
      ],
      luoghi: [
        { nome: 'Windermere Lake Cruises, Bowness', indirizzo: 'Bowness Pier, Bowness-on-Windermere LA23 3HQ', orari: 'Stagione estiva dal 28 marzo al 1° novembre 2026; in inverno meno corse', biglietto: 'Red Cruise Bowness-Ambleside andata e ritorno 19,20 £ adulti, 11,60 £ ragazzi 5-15', web: 'windermere-lakecruises.co.uk', gps: [54.3583, -2.9361], nota: 'Andata e ritorno circa un\'ora e un quarto. Freedom of the Lake 24 ore da 26,50 £.', fonti: ['wlc', 'osm'] },
        { nome: 'Ambleside', gps: [54.43, -2.963], biglietto: 'Gratuito', nota: 'Il battello attracca a Waterhead, un chilometro a sud del paese.', fonti: ['osm'] },
        { nome: 'Dove Cottage e Wordsworth Museum', indirizzo: 'Town End, Grasmere LA22 9SH', orari: 'Martedì-sabato 10-16, ultimo ingresso alla casa 15:20; chiusa domenica e lunedì', biglietto: '16 £ (scheda del sito, 2026)', web: 'wordsworth.org.uk', gps: [54.4544, -3.0164], fonti: ['wordsworth', 'osm'] },
        { nome: 'Grasmere e la chiesa di St Oswald', gps: [54.4585, -3.0236], biglietto: 'Gratuito', nota: 'Accanto alla chiesa c\'è la bottega del Grasmere gingerbread.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ambleside o Grasmere. D\'estate e nei fine settimana i B&B si riempiono presto.',
      nota: "Per Hill Top, la casa di Beatrix Potter, servono i biglietti a orario prenotati, e senza auto ci si arriva con fatica: dal battello per auto e pedoni di Bowness e poi a piedi.",
      costiNoti: ['Battello Bowness-Ambleside 19,20 £', 'Dove Cottage 16 £'],
    },
    {
      numero: 7,
      estensione: 3,
      titolo: 'Keswick, Derwentwater e Catbells, poi il rientro',
      paginaSito: '/destinazioni/inghilterra/lake-district',
      racconto:
        "Il bus 555 porta da Grasmere a Keswick, sul lago di Derwentwater. Dal molo parte la Keswick Launch, il battello che fa il giro del lago: si scende a Hawes End e si sale su Catbells, la collina con la vista sul lago e sulle montagne. La salita è breve ma ripida, con un tratto finale sulle rocce. Tornati a Keswick, mezz'ora a piedi porta al Castlerigg Stone Circle, il cerchio di pietre preistorico tra le montagne. Nel pomeriggio il 555 riporta a Windermere, e da lì il treno va a Manchester e all'aeroporto.",
      tratte: [
        { da: 'Grasmere', a: 'Keswick', km: 21, minuti: 35, mezzo: 'bus 555' },
        { da: 'Keswick', a: 'Hawes End', km: 3, minuti: 15, mezzo: 'Keswick Launch' },
        { da: 'Hawes End', a: 'cima di Catbells e ritorno', km: 4, minuti: 120, mezzo: 'a piedi' },
        { da: 'Keswick', a: 'Castlerigg Stone Circle', km: 2.6, minuti: 30, mezzo: 'a piedi' },
        { da: 'Keswick', a: 'Windermere', km: 34, minuti: 60, mezzo: 'bus 555' },
        { da: 'Windermere', a: 'Aeroporto di Manchester', km: 145, minuti: 140, mezzo: 'treno Northern diretto', nelMioViaggio: 'poco più di due ore' },
      ],
      luoghi: [
        { nome: 'Keswick e Derwentwater', indirizzo: 'Lakeside, Keswick CA12 5DJ (molo della Keswick Launch)', biglietto: 'Battello a pagamento', web: 'keswick-launch.co.uk', gps: [54.5943, -3.1449], fonti: ['launch', 'osm'] },
        { nome: 'Catbells', gps: [54.5686, -3.1708], biglietto: 'Gratuito', nota: 'Con pioggia le rocce finali sono scivolose: scarpe da trekking.', fonti: ['osm'] },
        { nome: 'Castlerigg Stone Circle', indirizzo: 'Castle Lane, Keswick CA12 4RN', orari: 'Aperto in qualsiasi momento ragionevole con la luce del giorno', biglietto: 'Gratuito', web: 'english-heritage.org.uk', gps: [54.6028, -3.0984], fonti: ['castlerigg', 'osm'] },
      ],
      mangiare: [],
      dormire: "Rientro. Chi ha il volo la sera stessa conta bus e treno: meglio dormire un'altra notte e partire la mattina dopo.",
      costiNoti: ['Castlerigg gratuito'],
    },
  ],
  mappa: {
    percorso: ['Manchester', 'Liverpool', 'Manchester', 'Edale', 'Castleton', 'Manchester', 'Windermere', 'Ambleside', 'Grasmere', 'Keswick'],
    ritorno: ['Keswick', 'Windermere', 'Manchester'],
    legenda: 'Linea piena: treni Manchester-Liverpool, Manchester-Edale e Manchester-Windermere, poi battello e bus 555 fino a Keswick. Tratteggio: bus 555 e treno di rientro da Keswick a Manchester.',
    notaTempi: 'Treni: distanza lungo la linea, tempi indicativi; orari reali su National Rail. Bus e battelli: tempi indicativi delle corse. Percorsi a piedi senza soste.',
    notaTempiFonti: ['nationalrail', 'osrm'],
    scalaKm: 25,
  },
  primaDiPartire: [
    ...primaDiPartireNord,
    {
      titolo: 'Treni, tram e bus nel nord',
      righe: [
        { voce: 'Aeroporto di Manchester', valore: 'Treno per Piccadilly ogni 10 minuti circa, una ventina di minuti; di notte una corsa all\'ora. Tram Metrolink per il centro ogni 12 minuti, 4,60 £ la corsa singola, più lento. Taxi neri dalla fila davanti ai terminal, con il tassametro.', fonti: ['tfgm'] },
        { voce: 'Tram a Manchester', valore: 'Rete Bee Network. Si paga con la carta contactless, toccando all\'inizio e alla fine: dalla scheda del sito il tetto giornaliero è 7,10 £ su tutte le zone, 4,90 £ fuori dall\'ora di punta del mattino. Bus al massimo 2 £ a corsa.', fonti: ['tfgm'] },
        { voce: 'Aeroporto di Liverpool', valore: 'Non c\'è la stazione. Il bus 500 di Arriva va a Liverpool ONE ogni 15 minuti circa, dalle 4 a mezzanotte, al massimo 2 £. I bus 80A e 86A passano da Liverpool South Parkway, da dove si prosegue in treno.', fonti: ['lpl-airport'] },
        { voce: 'Bus a Liverpool', valore: 'Corsa singola al massimo 2 £ con qualsiasi compagnia; biglietto giornaliero Solo per tutti i bus del Merseyside 5,90 £ (2026).', fonti: ['merseytravel'] },
        { voce: 'Treni regionali', valore: 'Northern e TransPennine Express. Manchester-Liverpool ogni mezz\'ora circa; Hope Valley per Edale un treno all\'ora; Manchester e l\'aeroporto diretti per Windermere. I biglietti Off-Peak costano meno; orari su nationalrail.co.uk.', fonti: ['nationalrail', 'northern'] },
        { voce: 'Lake District', valore: 'Bus Stagecoach 599 (Windermere-Bowness-Ambleside-Grasmere) e 555 (Windermere-Ambleside-Grasmere-Keswick). Battelli di Windermere e Keswick Launch per attraversare i laghi.', fonti: ['stagecoach', 'wlc', 'launch'] },
        { voce: 'Auto', valore: 'Non serve in città. Utile solo nei parchi, per Hill Top, Chatsworth o Dovedale: si ritira alla fine dei giorni in città. La guida a sinistra per me è ok, ma bisogna allenarsi. E in campagna le strade possono essere strette.', fonti: ['patente'] },
      ],
    },
    {
      titolo: 'La partita di Premier League',
      righe: [
        { voce: 'Solo canali ufficiali', valore: 'Nel Regno Unito vendere o mettere in vendita il biglietto di una partita senza l\'autorizzazione del club è un reato (Criminal Justice and Public Order Act 1994, sezione 166). I biglietti dei rivenditori non autorizzati possono essere annullati.', fonti: ['cjpoa'] },
        { voce: 'Manchester United', valore: 'Official Membership 37,50 £, Premium 70 £ (2026-27). Un biglietto per socio su tickets.manutd.com; per le partite più richieste c\'è il sorteggio (ballot).', fonti: ['mufc-tickets'] },
        { voce: 'Manchester City', valore: 'Matchday Membership 38 £ più la spedizione. Biglietti da 20 a 60 £ secondo la categoria della partita. La Ticket Exchange apre tre settimane prima della partita.', fonti: ['mcfc'] },
        { voce: 'Liverpool', valore: 'Membership All Red, Full 42,99 £ o Light 18,99 £: senza non si comprano biglietti. I posti restituiti si rivendono a prezzo nominale ai soci nella Ticket Exchange.', fonti: ['lfc-membership'] },
        { voce: 'Everton', valore: 'Membership Forever Blue, con priorità nei sorteggi. Biglietti da 55 a 75 £, prezzi bloccati per il 2026-27.', fonti: ['efc'] },
        { voce: 'Hospitality', valore: 'Pacchetti ufficiali con pasto e posto garantito, senza membership: hospitality.manutd.com, hospitality.mancity.com, hospitality.liverpoolfc.com; per l\'Everton Seat Unique. Costano molto di più, ma sono la via sicura per una partita precisa.' },
        { voce: 'Stagione', valore: 'Da metà agosto a maggio. Le date e gli orari delle partite cambiano per la TV fino a poche settimane prima: prenota alloggi cancellabili.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '3 giorni', valore: 'Un giorno e mezzo a Manchester e uno e mezzo a Liverpool, con la partita o il tour di un solo stadio.' },
        { voce: 'Solo il Peak District', valore: 'Basta l\'Estensione 1, in giornata da Manchester. Con l\'auto si aggiungono Chatsworth e Bakewell.' },
        { voce: 'Solo il Lake District', valore: 'Le Estensioni 2 e 3, con una notte in più per fare tutto con calma, o per Ullswater e Aira Force.' },
        { voce: 'Con Londra', valore: 'Da Liverpool Lime Street i treni Avanti West Coast vanno diretti a Londra Euston, e da lì l\'itinerario Londra e le Cotswolds del sito.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaUK,
    ambasciata: [
      {
        nome: 'Consolato d\'Italia a Manchester',
        cosa: 'Competente per l\'Inghilterra centrale e settentrionale e per l\'Isola di Man: passaporti rubati, documenti di emergenza, assistenza',
        indirizzo: 'The Chancery, secondo piano, 58 Spring Gardens, Manchester M2 1EW',
        telefono: '+44 161 243 5956 · emergenze +44 7387 810771 (solo per vere emergenze) · manchester.segreteria@esteri.it',
        web: 'consmanchester.esteri.it',
        stato: 'ufficiale',
        avviso: 'Gli orari della linea di emergenza non sono pubblicati in chiaro: fuori orario vale anche l\'Unità di crisi della Farnesina.',
        fonti: ['cons-mcr', 'cons-mcr-emerg'],
      },
      {
        nome: 'Consolato onorario d\'Italia a Liverpool',
        cosa: 'Ufficio onorario che dipende dal Consolato di Manchester; riceve su appuntamento',
        indirizzo: 'Oriel Chambers, 14 Water Street, Liverpool L2 8TD',
        telefono: 'liverpool.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['cons-mcr-rete'],
      },
      ambasciataUK[1],
    ],
    ospedali: [
      { nome: 'Manchester Royal Infirmary', cosa: 'Manchester, pronto soccorso aperto 24 ore', indirizzo: 'Oxford Road, Manchester M13 9WL', telefono: '+44 161 276 1234 (centralino)', stato: 'ufficiale', fonti: ['mri'] },
      { nome: 'Royal Liverpool University Hospital', cosa: 'Liverpool, il pronto soccorso più grande del Merseyside', indirizzo: 'Prescot Street, Liverpool L7 8XP', telefono: '+44 151 706 2000 (centralino)', stato: 'ufficiale', fonti: ['rluh'] },
      { nome: 'Royal Lancaster Infirmary', cosa: 'Pronto soccorso più vicino a Windermere e Ambleside', indirizzo: 'Ashton Road, Lancaster LA1 4RP', stato: 'ufficiale', avviso: 'Per un\'emergenza nel Lake District si chiama il 999: l\'ambulanza sceglie l\'ospedale.', fonti: ['rli'] },
      { nome: 'Cumberland Infirmary', cosa: 'Carlisle, pronto soccorso per la zona di Keswick', indirizzo: 'Newtown Road, Carlisle CA2 7HY', telefono: '+44 1228 523444 (chiedere A&E)', stato: 'ufficiale', fonti: ['cic'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Transport for Greater Manchester', cosa: 'Tram Metrolink e bus Bee Network, tetti con il contactless', web: 'tfgm.com', stato: 'ufficiale', fonti: ['tfgm'] },
        { nome: 'Merseytravel', cosa: 'Bus e treni Merseyrail a Liverpool, biglietti Solo', web: 'merseytravel.gov.uk', stato: 'ufficiale', fonti: ['merseytravel'] },
        { nome: 'National Rail', cosa: 'Orari e biglietti dei treni Northern, TransPennine e Avanti', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'Windermere Lake Cruises', cosa: 'Battelli Bowness-Ambleside e Freedom of the Lake', web: 'windermere-lakecruises.co.uk', stato: 'ufficiale', fonti: ['wlc'] },
        { nome: 'GOV.UK ETA', cosa: 'L\'unico sito ufficiale per l\'ETA, oltre all\'app UK ETA', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Club e stadi',
      nota: 'Biglietti e tour solo dai siti dei club.',
      notaFonti: ['cjpoa'],
      voci: [
        { nome: 'Manchester United', cosa: 'Membership, biglietti, tour e museo dell\'Old Trafford', web: 'manutd.com', stato: 'ufficiale', fonti: ['mufc-tour', 'mufc-tickets'] },
        { nome: 'Manchester City', cosa: 'Matchday Membership, Ticket Exchange, tour dell\'Etihad', web: 'mancity.com', stato: 'ufficiale', fonti: ['mcfc'] },
        { nome: 'Liverpool FC', cosa: 'Membership All Red, tour e museo di Anfield', web: 'liverpoolfc.com', stato: 'ufficiale', fonti: ['lfc-tour', 'lfc-membership'] },
        { nome: 'Everton FC', cosa: 'Membership Forever Blue, tour dell\'Hill Dickinson Stadium', web: 'evertonfc.com', stato: 'ufficiale', fonti: ['efc'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Manchester o Liverpool' },
      { voce: 'ETA', costo: '20 £ a persona' },
      { voce: 'Tram a Manchester', costo: 'massimo 7,10 £ al giorno', nota: 'tetto con il contactless, dalla scheda del sito' },
      { voce: 'Bus a Liverpool', costo: '2 £ a corsa · Solo giornaliero 5,90 £' },
      { voce: 'Treno Manchester-Liverpool e treni dell\'estensione', nota: 'da guardare su National Rail: gli Off-Peak costano meno' },
      { voce: 'Membership del club', costo: 'da 18,99 a 70 £', nota: 'secondo il club, 2026-27' },
      { voce: 'Biglietto della partita', costo: 'da 20 a 75 £', nota: 'secondo il club e la partita' },
      { voce: 'Tour dello stadio', costo: 'Anfield 25-26 £ · Old Trafford da 28 £' },
      { voce: 'Beatles Story', costo: '20 £' },
      { voce: 'Crociera sul Mersey', costo: '14 £' },
      { voce: 'John Rylands Library, Science and Industry Museum, Museum of Liverpool, Tate', costo: 'gratuiti' },
      { voce: 'Peak Cavern', costo: '22,25 £ online' },
      { voce: 'Battello Bowness-Ambleside', costo: '19,20 £ andata e ritorno' },
      { voce: 'Dove Cottage', costo: '16 £' },
      { voce: 'Hotel, 3 notti (6 con l\'estensione)', nota: 'nei weekend di partita i prezzi salgono' },
      { voce: 'Pasti e pub' },
    ],
    nota: 'Prezzi di fine 2026 per adulto. Dove manca la cifra non c\'è un dato verificato: dipende da date e anticipo.',
    cambio: 'Cambio di riferimento: 1 € = 0,834 £ (BCE, 2/12/2026). 10 £ sono circa 12 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto (la carta d\'identità non basta)', 'ETA collegata al passaporto', 'TEAM e polizza di viaggio', 'Biglietti della partita sull\'app del club, con il telefono carico', 'Prenotazioni dei tour degli stadi', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca impermeabile, in ogni stagione', 'Strati: maglione o pile', 'Scarpe comode per la città', 'Scarponi o scarpe da trekking per Mam Tor e Catbells', 'Sciarpa e cappello per lo stadio, d\'inverno'] },
    { gruppo: 'Tecnica', voci: ['Adattatore per prese tipo G', 'Una sola carta contactless per tram e bus (o un solo telefono)', 'Power bank', 'Mappe offline del Peak District e del Lake District'] },
    { gruppo: 'Stadio', voci: ['Borsa piccola: negli stadi di Premier League le borse grandi non entrano', 'Documento d\'identità, che a volte viene chiesto ai varchi'] },
  ],
  lingua: linguaInglese,
  frasario: [
    ...frasarioInglese,
    {
      gruppo: 'Allo stadio',
      frasi: [
        { it: 'Partita', loc: 'Match · game', nota: 'si dice «football», mai «soccer»' },
        { it: 'Calcio d\'inizio', loc: 'Kick-off' },
        { it: 'Settore · tribuna', loc: 'Stand', nota: 'es. «Stretford End», «The Kop»' },
        { it: 'Ingresso · tornello', loc: 'Turnstile' },
        { it: 'Dov\'è il mio posto?', loc: 'Where\'s my seat?', nota: 'block, row, seat: settore, fila, posto' },
        { it: 'Pareggio · zero a zero', loc: 'Draw · nil-nil' },
      ],
    },
  ],
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'Il viaggio: Manchester e Liverpool in un weekend lungo', path: '/viaggi/manchester-liverpool-premier-league' },
    { titolo: 'Inghilterra, la scheda', path: '/destinazioni/inghilterra' },
    { titolo: 'Manchester', path: '/destinazioni/inghilterra/manchester' },
    { titolo: 'Liverpool', path: '/destinazioni/inghilterra/liverpool' },
    { titolo: 'Peak District', path: '/destinazioni/inghilterra/peak-district' },
    { titolo: 'Lake District', path: '/destinazioni/inghilterra/lake-district' },
    { titolo: 'Londra e le Cotswolds', path: '/viaggi/londra-cotswolds' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, orari e date delle partite cambiano spesso: prima di pagare guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Tetti giornalieri del tram a Manchester (7,10 £ e 4,90 £) e tariffa del tram dall\'aeroporto: il sito di TfGM non risponde ai controlli automatici, cifre dalla scheda del sito di novembre 2026; una fonte del 2025 indicava tetti diversi per bus più tram',
    'Prezzo del tour dell\'Old Trafford: il sito del club non mostra la cifra ai controlli automatici; altre fonti danno 29-39 £ secondo il periodo',
    'Prezzi del tour dell\'Etihad e dell\'Hill Dickinson Stadium, e della torre della cattedrale anglicana',
    'Prezzi della membership e dei biglietti 2026-27 dei quattro club: dalla scheda del sito di novembre 2026, non riaperti a dicembre',
    'Orari della linea di emergenza del Consolato di Manchester',
    'Prezzi di Speedwell Cavern, Dove Cottage e Cavern Club: dalla scheda del sito di novembre 2026',
    'Prezzo del battello di Windermere: dalla bozza dell\'orario estivo 2026; orari e tariffe d\'inverno della Keswick Launch',
    'Tariffe dei treni Northern e TransPennine; distanza ferroviaria Manchester-Windermere stimata',
    'Nomi di hotel e ristoranti: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'cons-mcr', titolo: 'Consolato d\'Italia a Manchester', url: 'https://consmanchester.esteri.it/en/' },
    { id: 'cons-mcr-emerg', titolo: 'Consolato d\'Italia a Manchester, numeri di emergenza', url: 'https://consmanchester.esteri.it/en/chi-siamo/numeri-di-emergenza/' },
    { id: 'cons-mcr-rete', titolo: 'Consolato d\'Italia a Manchester, uffici e consolati onorari', url: 'https://consmanchester.esteri.it/en/chi-siamo/gli-uffici/the-offices-and-the-consular-network/' },
    { id: 'tfgm', titolo: 'Transport for Greater Manchester, contactless', url: 'https://tfgm.com/contactless' },
    { id: 'merseytravel', titolo: 'Merseytravel, biglietti dei bus', url: 'https://www.merseytravel.gov.uk/' },
    { id: 'lpl-airport', titolo: 'Liverpool John Lennon Airport, come arrivare', url: 'https://www.liverpoolairport.com/' },
    { id: 'northern', titolo: 'Northern Railway', url: 'https://www.northernrailway.co.uk/' },
    { id: 'stagecoach', titolo: 'Stagecoach, bus del Lake District', url: 'https://www.stagecoachbus.com/' },
    { id: 'cjpoa', titolo: 'Criminal Justice and Public Order Act 1994, sezione 166', url: 'https://www.legislation.gov.uk/ukpga/1994/33/section/166' },
    { id: 'mufc-tour', titolo: 'Manchester United, tour e museo dell\'Old Trafford', url: 'https://www.manutd.com/en/club/visit-old-trafford/museum-stadium-tours' },
    { id: 'mufc-tickets', titolo: 'Manchester United, biglietti e membership', url: 'https://tickets.manutd.com/' },
    { id: 'mcfc', titolo: 'Manchester City, biglietti, membership e tour', url: 'https://www.mancity.com/tickets' },
    { id: 'lfc-tour', titolo: 'Liverpool FC, prezzi del tour di Anfield', url: 'https://bookings.liverpoolfc.com/stadiumtours/booking/pricing.htm' },
    { id: 'lfc-membership', titolo: 'Liverpool FC, membership All Red', url: 'https://www.liverpoolfc.com/tickets' },
    { id: 'efc', titolo: 'Everton FC e Hill Dickinson Stadium', url: 'https://www.evertonfc.com/tickets' },
    { id: 'rylands', titolo: 'The University of Manchester, John Rylands Research Institute and Library', url: 'https://www.library.manchester.ac.uk/rylands/' },
    { id: 'nfm', titolo: 'National Football Museum', url: 'https://www.nationalfootballmuseum.com/' },
    { id: 'sim', titolo: 'Science and Industry Museum', url: 'https://www.scienceandindustrymuseum.org.uk/' },
    { id: 'beatles', titolo: 'The Beatles Story, prezzi', url: 'https://www.beatlesstory.com/prices' },
    { id: 'nml', titolo: 'National Museums Liverpool', url: 'https://www.liverpoolmuseums.org.uk/' },
    { id: 'mersey', titolo: 'Mersey Ferries, River Explorer Cruise', url: 'https://www.merseyferries.co.uk/our-cruises/river-explorer-cruise/' },
    { id: 'tate-lpl', titolo: 'Tate Liverpool + RIBA North', url: 'https://www.tate.org.uk/visit/tate-liverpool' },
    { id: 'cath-ang', titolo: 'Liverpool Cathedral', url: 'https://www.liverpoolcathedral.org.uk/' },
    { id: 'cavern', titolo: 'The Cavern Club', url: 'https://www.cavernclub.com/' },
    { id: 'peakcavern', titolo: 'Peak Cavern, prezzi', url: 'https://peakcavern.co.uk/admission-prices/' },
    { id: 'speedwell', titolo: 'Speedwell Cavern', url: 'https://www.speedwellcavern.co.uk/' },
    { id: 'peveril', titolo: 'English Heritage, Peveril Castle', url: 'https://www.english-heritage.org.uk/visit/places/peveril-castle/' },
    { id: 'wlc', titolo: 'Windermere Lake Cruises, orario estivo 2026', url: 'https://s3.eu-west-2.amazonaws.com/cdn.windermere-lakecruises.co.uk/pdf/summer_timetable_2026_early_draft_web.pdf' },
    { id: 'wordsworth', titolo: 'Wordsworth Grasmere, Dove Cottage', url: 'https://wordsworth.org.uk/' },
    { id: 'launch', titolo: 'Keswick Launch', url: 'https://www.keswick-launch.co.uk/' },
    { id: 'castlerigg', titolo: 'English Heritage, Castlerigg Stone Circle', url: 'https://www.english-heritage.org.uk/visit/places/castlerigg-stone-circle/' },
    { id: 'mri', titolo: 'NHS, Manchester Royal Infirmary', url: 'https://www.nhs.uk/services/hospital/manchester-royal-infirmary/R0A02/contact-details' },
    { id: 'rluh', titolo: 'NHS, Royal Liverpool University Hospital', url: 'https://www.nhs.uk/services/hospital/royal-liverpool-university-hospital/REMRQ/contact-details' },
    { id: 'rli', titolo: 'NHS, ricerca pronto soccorso (Royal Lancaster Infirmary)', url: 'https://www.nhs.uk/service-search/find-an-accident-and-emergency-service/results?location=LA22+9QY' },
    { id: 'cic', titolo: 'NHS, Cumberland Infirmary, pronto soccorso', url: 'https://www.nhs.uk/services/hospital/cumberland-infirmary/RNN62/departments/SRV0001/accident-and-emergency-aande' },
  ],
}
