import type { Guida } from './types'
import { guidaMarocco } from './marocco-itinerario'

/**
 * Guida PDF «Marocco: le città imperiali e la città blu». Il racconto viene da
 * src/content/viaggi/90-marocco-citta-imperiali.md e da
 * viaggi-dati/marocco-citta-imperiali.ts. Viaggio fatto da Rick (confermato il
 * 5/11/2026) ma senza ricordi personali: la prima persona resta solo dove la usa
 * il markdown (la scelta del percorso su strada), il resto è in forma di guida.
 *
 * Le sezioni di Paese (documenti, salute, sicurezza, numeri di emergenza,
 * ambasciata, frasario in darija) vengono dalla guida «Marocco: da Marrakech al
 * Sahara» (marocco-itinerario.ts), che qui non si modifica. Dati ricontrollati il
 * 2/12/2026: scheda Viaggiare Sicuri (revisione 20/04/2026, ancora in vigore),
 * tariffe e turni della Moschea Hassan II su fmh2.ma, cambio.
 * Distanze e tempi: OSRM su OpenStreetMap, traffico libero, senza soste.
 * Coordinate: OpenStreetMap (schede destinazione del sito, geocoder Photon).
 */

const ma = guidaMarocco

const sezione = (titolo: string) => {
  const s = ma.primaDiPartire.find((x) => x.titolo.startsWith(titolo))
  if (!s) throw new Error(`Sezione mancante nella guida Marocco: ${titolo}`)
  return s
}

export const guidaMaroccoCittaImperiali: Guida = {
  slug: 'marocco-citta-imperiali',
  tripSlug: 'marocco-citta-imperiali',
  paese: 'Marocco',
  titolo: 'Marocco del nord',
  sottotitolo: 'Le città imperiali e la città blu in 11 giorni: da Tangeri a Chefchaouen, Fès, Volubilis, Meknès, Rabat e Casablanca, tutto su strada.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Questo è il mio giro nel Marocco del nord: le medine, le madrase e i palazzi delle dinastie che l\'hanno governato. Si arriva a Tangeri, si sale nel Rif fino a Chefchaouen, si scende a Fès e poi si va verso ovest, passando per Volubilis e Meknès, fino a Rabat e a Casablanca. Tutto su strada: preferisco così, perché ci si ferma dove si vuole.',
    'Sul sito c\'è il racconto giorno per giorno. Qui ci sono i chilometri e i tempi di ogni tratta, gli indirizzi, gli orari e i biglietti dei posti, le coordinate da segnare sul telefono e tutta la parte pratica: documenti, dirham, emergenze, consolati, frasario in darija.',
    'I dati sono stati ricontrollati a dicembre 2026. Per molti monumenti del Marocco non c\'è un tariffario ufficiale online e le fonti non vanno d\'accordo: in quei casi c\'è il prezzo indicativo e l\'invito a controllare alla biglietteria.',
  ],
  cosaInPiu: [
    'Una scheda per giorno con chilometri e tempi di guida, orari, biglietti e coordinate GPS',
    'Orari dei turni e tariffe ufficiali della Moschea Hassan II, con il calendario d\'inverno e d\'estate',
    'Come entrare nelle medine con i bagagli, dove fermare l\'auto a Fès e a Chefchaouen',
    'Documenti, dirham (che non si possono portare fuori dal Paese), SIM, salute e sicurezza secondo Viaggiare Sicuri',
    'Numeri di emergenza, Ambasciata a Rabat, Consolato a Casablanca e Vice Consolato onorario a Fès',
    'Foglio budget, lista per la valigia, frasario in darija con i numeri',
    'Mappa del percorso e variante per unirlo al Sahara e a Marrakech',
  ],
  tappe: [
    { nome: 'Tangeri', gps: [35.76949, -5.80447], giorno: 'G1', etichetta: 'sopra' },
    { nome: 'Chefchaouen', gps: [35.16843, -5.26233], giorno: 'G2 · G3', etichetta: 'destra' },
    { nome: 'Fès', gps: [34.06167, -4.98389], giorno: 'G4 · G5 · G6', etichetta: 'destra' },
    { nome: 'Volubilis', gps: [34.03996, -5.56269], giorno: 'G7', etichetta: 'sopra' },
    { nome: 'Moulay Idriss', gps: [34.05594, -5.51832], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Meknès', gps: [33.89261, -5.56464], giorno: 'G7 · G8', etichetta: 'sotto' },
    { nome: 'Rabat', gps: [34.03056, -6.83556], giorno: 'G8 · G9', etichetta: 'sinistra' },
    { nome: 'Casablanca', gps: [33.59451, -7.62003], giorno: 'G10 · G11', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Tangeri',
      racconto:
        'Si atterra a Tangeri, sullo Stretto di Gibilterra, con la Spagna dall\'altra parte del mare. Il primo giorno serve ad arrivare e a dormire vicino al Grand Socco, la piazza alberata da cui si entra nella medina e dove un\'auto arriva senza perdersi nei vicoli. Se resta il pomeriggio si sale a piedi fino alla kasbah, passando dal Petit Socco, e si chiude con un tè alla menta al Café Hafa, sulle terrazze sopra il mare. La medina di Tangeri è piccola: chi si offre come guida per strada non serve.',
      tratte: [
        { da: 'Aeroporto Tangeri Ibn Battuta (TNG)', a: 'Tangeri, Grand Socco', km: 16, minuti: 29, nelMioViaggio: 'circa 20 minuti di taxi' },
      ],
      luoghi: [
        {
          nome: 'Aeroporto Tangeri Ibn Battuta (TNG)',
          nota: 'Grand taxi dalla fila davanti agli arrivi, circa 100-150 MAD di giorno, prezzo da fissare prima di salire. Bus per il centro e la stazione Tanger Ville circa 40 MAD, in contanti, circa una corsa all\'ora. All\'arrivo possono chiedere il biglietto di ritorno e la prova di mezzi sufficienti.',
          fonti: ['vs'],
        },
        {
          nome: 'Petit Socco',
          indirizzo: 'Place Souk Dakhel, medina di Tangeri',
          biglietto: 'Accesso libero',
          gps: [35.78556, -5.81037],
          nota: 'La piazzetta dei caffè nel cuore della medina, tra il Grand Socco e la kasbah.',
          fonti: ['photon'],
        },
        {
          nome: 'Kasbah e Musée des cultures méditerranéennes',
          indirizzo: 'Place de la Kasbah, Tangeri',
          gps: [35.78833, -5.81254],
          nota: 'Il quartiere alto sopra il porto, con la vista sullo Stretto. Orari e biglietto del museo da controllare sul posto.',
          fonti: ['photon'],
        },
      ],
      mangiare: [
        {
          nome: 'Café Hafa',
          cosa: 'Tè alla menta sulle terrazze a picco sul mare, aperto negli anni Venti',
          indirizzo: 'Rue Hafa, quartiere Marshan, Tangeri',
          stato: 'non-provato',
          avviso: 'Citato nel viaggio come tappa consigliata; orari e contatti non verificati.',
          fonti: [],
        },
      ],
      dormire: 'Un riad nella kasbah o un hotel vicino al Grand Socco, dove l\'auto con autista arriva senza difficoltà.',
      nota: 'Dirham agli ATM dell\'aeroporto e del centro. Conserva le ricevute del cambio: servono per riconvertire i dirham avanzati prima di ripartire.',
    },
    {
      numero: 2,
      fino: 3,
      titolo: 'Chefchaouen, la città blu',
      paginaSito: '/destinazioni/marocco/chefchaouen',
      racconto:
        'Circa 110 km verso sud-est, sulle montagne del Rif, passando per Tétouan. Chefchaouen è stata fondata nel 1471 come fortezza contro i portoghesi ed è cresciuta con gli andalusi, i moriscos e gli ebrei arrivati dalla Penisola iberica. Nella medina le auto non entrano: si lascia la macchina in un parcheggio custodito fuori dalle mura e si va al riad a piedi, spesso con un facchino. Il primo pomeriggio è per i vicoli, la sera per la piazza Outa el-Hammam. Il secondo giorno si comincia presto, quando la medina è vuota: la kasbah con il giardino andaluso, la sorgente di Ras el-Ma e il sentiero fino alla Moschea spagnola per il tramonto. In alternativa, una giornata ad Akchour tra cascate e il Pont de Dieu.',
      tratte: [
        { da: 'Tangeri', a: 'Chefchaouen', km: 112, minuti: 126, nelMioViaggio: 'circa 2 ore e mezza con le soste' },
        { da: 'Chefchaouen', a: 'Akchour (facoltativo)', km: 29, minuti: 38, nelMioViaggio: 'circa 40 minuti' },
      ],
      luoghi: [
        {
          nome: 'Bab el-Ain',
          indirizzo: 'Ingresso ovest della medina, Chefchaouen',
          orari: 'Sempre accessibile',
          gps: [35.1682, -5.26499],
          nota: 'La porta più comoda per arrivare con i bagagli dai parcheggi e dalla città nuova.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Piazza Outa el-Hammam e Grande Moschea',
          orari: 'Piazza sempre accessibile; moschea chiusa ai non musulmani',
          biglietto: 'Accesso libero',
          gps: [35.16843, -5.26233],
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Kasbah di Chefchaouen',
          indirizzo: 'Piazza Outa el-Hammam',
          biglietto: 'Biglietto economico, in contanti (prezzo non pubblicato)',
          gps: [35.16867, -5.26151],
          nota: 'Dentro c\'è un giardino andaluso; dalla torre si vedono i tetti e la piazza. Meglio al mattino.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Ras el-Ma',
          biglietto: 'Accesso libero',
          gps: [35.17149, -5.25609],
          nota: 'La sorgente appena fuori dalla medina, sul lato est, con i lavatoi ancora usati.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Moschea spagnola',
          biglietto: 'Accesso libero',
          gps: [35.16553, -5.25563],
          nota: 'Circa mezz\'ora di salita da Ras el-Ma, con poca ombra. Al ritorno dopo il tramonto serve la torcia.',
          fonti: ['sito-chef', 'osm'],
        },
        {
          nome: 'Cascate di Akchour e Pont de Dieu',
          gps: [35.24264, -5.18186],
          nota: 'Due sentieri lungo il fiume dallo stesso parcheggio, ognuno di qualche ora andata e ritorno. Guadi e roccia bagnata: scarpe con buona suola. Auto con autista, prezzo da fissare la sera prima.',
          fonti: ['sito-chef', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Riad nella medina, piccoli e richiesti: prenota in anticipo, soprattutto in primavera. Chiedi al riad dove lasciare l\'auto e se manda un facchino.',
      nota: 'Nel Rif capita che qualcuno offra hashish per strada: un no fermo e si prosegue. Il Marocco ha tolleranza zero sulle droghe, cannabis compresa.',
      costiNoti: ['Parcheggio custodito fuori dalla medina: pochi dirham a notte', 'Facchino per i bagagli: mancia da concordare prima'],
    },
    {
      numero: 4,
      titolo: 'Da Chefchaouen a Fès',
      paginaSito: '/destinazioni/marocco/fes',
      racconto:
        'Giornata di trasferimento: circa 190 km verso sud, quasi 4 ore di guida senza soste, dalle montagne del Rif alle colline coltivate intorno a Fès. A metà strada c\'è Ouezzane, città santa, buona per una pausa caffè. Si parte dopo colazione per non fare l\'ultimo tratto al buio. A Fès le auto si fermano alle porte della medina: il riad di solito manda qualcuno a prendere gli ospiti. Davanti alle porte si avvicinano spesso false guide che si offrono di accompagnare in hotel: meglio farsi trovare dal riad.',
      tratte: [
        { da: 'Chefchaouen', a: 'Fès, Bab Bou Jeloud', km: 193, minuti: 231, nelMioViaggio: 'circa 4 ore e mezza con una sosta' },
      ],
      luoghi: [
        {
          nome: 'Bab Bou Jeloud',
          indirizzo: 'Ingresso ovest di Fès el-Bali',
          orari: 'Sempre accessibile',
          biglietto: 'Accesso libero',
          gps: [34.06167, -4.98389],
          nota: 'La porta blu. Con Bab Guissa è la più comoda per arrivare in auto o in taxi.',
          fonti: ['sito-fes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Riad dentro la medina o appena fuori, vicino a una porta raggiungibile in taxi (Bab Bou Jeloud, Bab Guissa).',
      nota: 'Prenota tramite il riad la guida ufficiale per il giorno dopo: prezzo chiaro e nessuna tappa obbligata nei negozi.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Fès el-Bali e Fès Jdid',
      paginaSito: '/destinazioni/marocco/fes',
      racconto:
        'Fès è stata fondata nel 789 da Idris I ed è rimasta capitale fino al 1912; la città vecchia è patrimonio UNESCO dal 1981. Il primo giorno con una guida ufficiale: da Bab Bou Jeloud si scende lungo la Talaa Kebira fino alla Medersa Bou Inania (1350-1355), alla Medersa al-Attarine (1323-1325) e alla Qarawiyyin, che si guarda dalle porte. Il pomeriggio le concerie Chouara, dall\'alto delle terrazze delle botteghe. Il secondo giorno si esce dalla medina: le porte dorate del Palazzo Reale, il Mellah con la sinagoga Ibn Danan e il cimitero ebraico, i giardini di Jnan Sbil, e prima del tramonto le Tombe merinidi, in taxi, per vedere tutta Fès el-Bali dall\'alto.',
      tratte: [
        { da: 'Bab Bou Jeloud', a: 'Fès Jdid, Palazzo Reale', km: 3, minuti: 6, mezzo: 'petit taxi' },
        { da: 'Bab Bou Jeloud', a: 'Tombe merinidi', km: 2, minuti: 4, mezzo: 'petit taxi' },
      ],
      luoghi: [
        {
          nome: 'Medersa Bou Inania',
          indirizzo: 'Talaa Kebira, Fès el-Bali',
          orari: 'Fuori dagli orari della preghiera; meglio al mattino',
          biglietto: 'Circa 20 MAD, solo contanti',
          gps: [34.06194, -4.98278],
          nota: 'L\'unica madrasa del Marocco che faceva anche da moschea del venerdì. La sala di preghiera si vede dal cortile.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Medersa al-Attarine',
          indirizzo: 'Accanto alla Qarawiyyin, Fès el-Bali',
          biglietto: 'Circa 20 MAD',
          gps: [34.06508, -4.97369],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Qarawiyyin',
          orari: 'Chiusa ai non musulmani',
          biglietto: 'Solo dall\'esterno',
          gps: [34.06444, -4.97333],
          nota: 'Fondata come moschea nell\'857-859 da Fatima al-Fihri. Dalle porte aperte si vede una parte del cortile.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Concerie Chouara',
          biglietto: 'Nessun biglietto: si sale dalle botteghe di pelle, con una mancia o guardando la merce',
          gps: [34.06609, -4.97098],
          nota: 'Odore forte: in molte botteghe danno un rametto di menta.',
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Fès Jdid e Palazzo Reale (Dar al-Makhzen)',
          orari: 'Palazzo chiuso al pubblico; le porte si vedono sempre',
          biglietto: 'Gratis, solo dall\'esterno',
          gps: [34.0553, -4.99393],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Sinagoga Ibn Danan e cimitero ebraico',
          indirizzo: 'Mellah, Fès Jdid',
          biglietto: 'Offerta o biglietto modesto',
          gps: [34.0523, -4.9922],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Jnan Sbil',
          biglietto: 'Accesso libero',
          gps: [34.05828, -4.98681],
          fonti: ['sito-fes', 'osm'],
        },
        {
          nome: 'Tombe merinidi',
          biglietto: 'Accesso libero',
          gps: [34.06977, -4.97924],
          nota: 'Si sale in taxi concordando anche il ritorno; si scende prima che faccia buio, senza tornare a piedi per i sentieri.',
          fonti: ['sito-fes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Lo stesso riad della sera prima.',
      nota: 'I petit taxi di Fès sono rossi e hanno il tassametro: chiedi di accenderlo. Per l\'hammam chiedi al riad: quelli di quartiere costano poco ma sono spartani, quelli dei riad e delle spa sono più semplici per chi è alla prima volta.',
      costiNoti: ['Medersa Bou Inania: circa 20 MAD', 'Medersa al-Attarine: circa 20 MAD', 'Guida ufficiale per mezza giornata: prezzo da concordare tramite il riad'],
    },
    {
      numero: 7,
      titolo: 'Volubilis e Moulay Idriss, notte a Meknès',
      paginaSito: '/destinazioni/marocco/meknes-volubilis',
      racconto:
        'Si parte da Fès con i bagagli in auto e si va direttamente a Volubilis. Era una città già nel III secolo a.C., Roma la annesse nel 44 d.C. e alla fine del II secolo contava circa 20.000 abitanti; è patrimonio UNESCO dal 1997. Si cammina lungo il Decumano Massimo fino all\'Arco di Caracalla (217), si passa dalla basilica e dal Campidoglio e si guardano i mosaici rimasti nelle case, come le Fatiche di Ercole e Orfeo. Il sito è quasi senza ombra. A pochi chilometri c\'è Moulay Idriss Zerhoun, la città santa intorno al mausoleo di Idris I, che i non musulmani vedono da fuori: si sale a un belvedere e si pranza. Poi si scende a Meknès per la notte.',
      tratte: [
        { da: 'Fès', a: 'Volubilis', km: 92, minuti: 81, nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Volubilis', a: 'Moulay Idriss Zerhoun', km: 7, minuti: 12 },
        { da: 'Moulay Idriss Zerhoun', a: 'Meknès, Bab Mansour', km: 28, minuti: 36, nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        {
          nome: 'Sito archeologico di Volubilis (UNESCO)',
          indirizzo: 'Oualili, a nord di Meknès, provincia di Meknès',
          orari: 'Dalla mattina al tardo pomeriggio, variabile con la stagione (indicativamente dalle 8:30; d\'inverno chiusura verso le 17:30)',
          biglietto: 'Circa 70 MAD per gli adulti stranieri; guide ufficiali all\'ingresso, a pagamento',
          gps: [34.03996, -5.56269],
          nota: 'Entra all\'apertura: cappello e acqua. Concorda prezzo e durata con la guida e chiedi il tesserino.',
          fonti: ['sito-meknes', 'unesco-volubilis', 'osm'],
        },
        {
          nome: 'Moulay Idriss Zerhoun',
          gps: [34.05594, -5.51832],
          nota: 'Il mausoleo è luogo di pellegrinaggio e non è aperto ai non musulmani.',
          fonti: ['sito-meknes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Meknès, riad nella medina o hotel vicino alla piazza el-Hedim.',
      costiNoti: ['Volubilis: circa 70 MAD (alcune fonti parlano di 100 MAD dal 2026)'],
    },
    {
      numero: 8,
      titolo: 'Meknès, poi in auto a Rabat',
      paginaSito: '/destinazioni/marocco/meknes-volubilis',
      racconto:
        'Meknès è la città di Moulay Ismail, che ne fece la capitale e regnò dal 1672 al 1727; è patrimonio UNESCO dal 1996. Si parte da Bab Mansour, la porta finita nel 1732, e dalla piazza el-Hedim. Poi il mausoleo di Moulay Ismail, se è aperto, l\'Heri es-Souani, il granaio con le file di archi accanto al bacino dell\'Agdal, e la Medersa Bou Inania della medina, piccola e tranquilla. Meknès si gira bene da soli. Pranzo intorno a el-Hedim, poi circa 140 km di autostrada fino a Rabat, in tempo per due passi nella medina o sul lungofiume del Bou Regreg.',
      tratte: [
        { da: 'Bab Mansour', a: 'Heri es-Souani', km: 2, minuti: 5, mezzo: 'petit taxi' },
        { da: 'Meknès', a: 'Rabat, Kasbah degli Oudaya', km: 142, minuti: 105, nelMioViaggio: 'quasi 2 ore, autostrada a pedaggio' },
      ],
      luoghi: [
        {
          nome: 'Bab Mansour e piazza el-Hedim',
          biglietto: 'Accesso libero',
          gps: [33.89261, -5.56464],
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Mausoleo di Moulay Ismail',
          gps: [33.89082, -5.56332],
          nota: 'Luogo religioso aperto anche ai visitatori, ma chiuso a lungo per restauri: chiedi in hotel se è visitabile. Abiti coprenti.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Heri es-Souani e bacino dell\'Agdal',
          biglietto: 'Biglietto economico (prezzo non pubblicato)',
          gps: [33.88054, -5.55749],
          nota: 'Era un granaio, non una scuderia come si legge spesso.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Medersa Bou Inania di Meknès',
          biglietto: 'Biglietto economico (prezzo non pubblicato)',
          gps: [33.89519, -5.56528],
          nota: 'Dal tetto si vedono i minareti della medina.',
          fonti: ['sito-meknes', 'osm'],
        },
        {
          nome: 'Museo Dar Jamai',
          indirizzo: 'Piazza el-Hedim',
          orari: '10:00-18:00, chiuso il martedì',
          biglietto: '30 MAD adulti, 20 MAD ragazzi sopra i 10 anni',
          gps: [33.89366, -5.56658],
          fonti: ['sito-meknes', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Rabat, nella medina o tra la medina e la Torre Hassan.',
    },
    {
      numero: 9,
      titolo: 'Rabat: Oudaya, Torre Hassan e Chellah',
      paginaSito: '/destinazioni/marocco/rabat',
      racconto:
        'Rabat è capitale dal 1912 e patrimonio UNESCO dal 2012, con la città vecchia e quella moderna. Rispetto a Fès è ordinata e si gira senza pressioni. La mattina alla Kasbah degli Oudaya: si entra dalla porta almohade, si cammina tra le case bianche e blu fino al belvedere sull\'Atlantico e su Salé, e si scende nei Giardini andalusi. Il pomeriggio la Torre Hassan, il minareto mai finito voluto da Yaqub al-Mansur nel XII secolo, con il Mausoleo di Mohammed V; poi lo Chellah, con le rovine romane di Sala e la necropoli merinide. Il tram collega la medina, la Torre Hassan e Salé.',
      tratte: [
        { da: 'Kasbah degli Oudaya', a: 'Torre Hassan', km: 4, minuti: 5, mezzo: 'tram o taxi' },
        { da: 'Torre Hassan', a: 'Chellah', km: 4, minuti: 8, mezzo: 'petit taxi' },
      ],
      luoghi: [
        {
          nome: 'Kasbah degli Oudaya e Giardini andalusi',
          biglietto: 'Ingresso libero',
          gps: [34.03056, -6.83556],
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'Museo nazionale della parura',
          indirizzo: 'Kasbah degli Oudaya, lato ovest',
          orari: '10:00-18:00, chiuso il martedì',
          biglietto: '60 MAD per gli stranieri',
          gps: [34.03049, -6.8357],
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'Torre Hassan e Mausoleo di Mohammed V',
          biglietto: 'Gratis',
          gps: [34.0241, -6.82272],
          nota: 'Abbigliamento composto. Il mausoleo è stato completato nel 1971.',
          fonti: ['sito-rabat', 'osm'],
        },
        {
          nome: 'Chellah',
          biglietto: 'A pagamento (prezzo non pubblicato in modo ufficiale)',
          orari: 'Fino al tardo pomeriggio',
          gps: [34.00667, -6.82028],
          nota: 'Le cicogne fanno il nido sul vecchio minareto.',
          fonti: ['sito-rabat', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Rabat, la stessa sistemazione della sera prima.',
    },
    {
      numero: 10,
      titolo: 'Casablanca e la Moschea Hassan II',
      racconto:
        'Circa 95 km lungo la costa. A Casablanca la visita da fare è la Moschea Hassan II, sul mare: i non musulmani entrano solo con il tour guidato, che passa dalla sala di preghiera e dalle sale delle abluzioni. Spalle, busto e gambe coperti fin sotto le ginocchia; le scarpe si tolgono all\'ingresso. Dopo, il quartiere Habous, la «nuova medina» costruita dai francesi negli anni Trenta, e i palazzi Art Déco lungo il boulevard Mohammed V. Casablanca si gira in taxi. La sera il lungomare della Corniche, verso Ain Diab.',
      tratte: [
        { da: 'Rabat', a: 'Casablanca, Moschea Hassan II', km: 95, minuti: 73, nelMioViaggio: 'poco più di un\'ora in autostrada' },
      ],
      luoghi: [
        {
          nome: 'Moschea Hassan II',
          indirizzo: 'Boulevard Sidi Mohammed Ben Abdallah, Casablanca',
          orari: 'Turni guidati. Dal 16 settembre al 14 marzo: sabato-giovedì 9, 10, 11 e 14; venerdì 9, 10 e 14. Dal 15 marzo al 15 settembre si aggiunge il turno delle 15. Durante il Ramadan orari ridotti. Il sito li indica in ora del Marocco: controlla prima',
          biglietto: '140 MAD adulti stranieri; 70 MAD studenti stranieri e residenti; 30 MAD bambini 4-12 anni; gratis sotto i 4 anni',
          web: 'fmh2.ma',
          gps: [33.60734, -7.63256],
          nota: 'Visita di circa un\'ora. Parcheggio custodito vicino.',
          fonti: ['fmh2', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'L\'ultima notte conviene sceglierla non lontano dalla strada per l\'aeroporto.',
      costiNoti: ['Moschea Hassan II: 140 MAD a persona'],
    },
    {
      numero: 11,
      titolo: 'Rientro da Casablanca',
      racconto:
        'Trasferimento all\'aeroporto Mohammed V, circa 30 km dal centro. Con il traffico di Casablanca la mezz\'ora può diventare un\'ora. Chi ha il volo nel pomeriggio può fare un ultimo giro al Marché Central, il mercato coperto con pesce, olive e fiori. In aeroporto i controlli cominciano già all\'ingresso del terminal.',
      tratte: [
        { da: 'Casablanca centro', a: 'Aeroporto Mohammed V (CMN)', km: 32, minuti: 34, nelMioViaggio: 'da 40 minuti a un\'ora col traffico' },
      ],
      luoghi: [
        {
          nome: 'Treno ONCF Casa-Voyageurs - Aeroporto Mohammed V',
          orari: 'Circa una corsa all\'ora, più o meno dalle 6 alle 22',
          biglietto: 'Circa 50 MAD in seconda classe, in stazione o su oncf-voyages.ma',
          web: 'oncf-voyages.ma',
          nota: 'Circa 40 minuti. In alternativa grand taxi, circa 250-350 MAD, di più di notte, prezzo da fissare prima.',
          fonti: ['oncf'],
        },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: 'In aeroporto almeno 3 ore prima del volo. Ricambia i dirham appena arrivi, prima dei controlli, con le ricevute del cambio: non si possono portare fuori dal Marocco.',
    },
  ],
  mappa: {
    percorso: ['Tangeri', 'Chefchaouen', 'Fès', 'Volubilis', 'Moulay Idriss', 'Meknès', 'Rabat', 'Casablanca'],
    legenda: 'Linea piena: il giro su strada da Tangeri a Casablanca, con Volubilis e Moulay Idriss lungo la strada tra Fès e Meknès.',
    notaTempi: 'Tempi stimati senza traffico né soste (OSRM su OpenStreetMap). Sulle curve del Rif e con le soste reali conta un 20-30% in più. Viaggia solo di giorno fuori dalle città.',
    notaTempiFonti: ['osrm', 'vs'],
    scalaKm: 50,
  },
  primaDiPartire: [
    sezione('Documenti e ingresso'),
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Dirham marocchino (MAD). Il 2 dicembre 2026 1 € valeva circa 10,97 MAD: 100 MAD sono circa 9,10 €.', fonti: ['cambio-mad'] },
        { voce: 'Regola chiave', valore: 'È vietato uscire dal Marocco con dirham. A fine viaggio si riconvertono solo quelli cambiati prima, mostrando le ricevute: conservale.', fonti: ['vs'] },
        { voce: 'Carte e contanti', valore: 'Carte negli hotel e in molti ristoranti delle città. Contanti per medine, banchi del cibo, taxi, biglietterie delle madrase e mance.' },
        { voce: 'Autostrade', valore: 'Pedaggio in contanti, con carta o con il dispositivo prepagato Jawaz.', fonti: ['vs'] },
      ],
    },
    sezione('Telefono, corrente, ora'),
    {
      ...sezione('Salute'),
      righe: sezione('Salute').righe.filter((r) => r.voce !== 'Deserto'),
    },
    sezione('Sicurezza'),
    {
      titolo: 'Spostamenti su strada',
      righe: [
        { voce: 'Auto', valore: 'Auto con autista o a noleggio. Patente italiana valida fino a 12 mesi, alcol zero, cinture anche dietro, bambini sotto i 10 anni non davanti.', fonti: ['vs'] },
        { voce: 'Di notte', valore: 'Fuori città si guida solo di giorno: le tappe lunghe (Chefchaouen-Fès, Meknès-Rabat) vanno iniziate al mattino.', fonti: ['vs'] },
        { voce: 'Bus CTM', valore: 'Utili tra Tangeri, Chefchaouen e Fès. Corse e biglietti su ctm.ma.', fonti: ['ctm'] },
        { voce: 'Treno ONCF', valore: 'Fès, Meknès, Rabat e Casablanca sono sulla rete ONCF; Chefchaouen non ha la ferrovia. Orari su oncf-voyages.ma.', fonti: ['oncf'] },
        { voce: 'Medine', valore: 'A Fès e Chefchaouen le auto si fermano alle porte: chiedi al riad dove lasciare l\'auto e se manda qualcuno per i bagagli.' },
      ],
    },
    {
      titolo: 'Usanze, clima e calendario',
      righe: [
        { voce: 'Moschee', valore: 'I non musulmani non entrano nelle moschee in uso, né nella Qarawiyyin o nei mausolei di Idris I e Idris II. La Moschea Hassan II si visita con il tour guidato.', fonti: ['fmh2'] },
        { voce: 'Guide', valore: 'Le guide ufficiali hanno un tesserino: chiedilo prima di partire. Non credere a chi dice che una strada è chiusa: è il modo più comune per portarti in una bottega.' },
        { voce: 'Foto', valore: 'Chiedi prima di fotografare le persone.' },
        { voce: 'Quando andare', valore: 'Primavera e autunno. D\'estate Fès e Meknès sono molto calde e Volubilis è quasi tutta al sole. D\'inverno nel Rif fa freddo la sera e piove spesso.' },
        ...sezione('Usanze').righe.filter((r) => r.voce.startsWith('Ramadan')),
        { voce: 'Ora durante il Ramadan', valore: 'Il Marocco passa a GMT per tutto il mese: d\'inverno un\'ora indietro rispetto all\'Italia. Gli orari dei turni della Moschea Hassan II cambiano.', fonti: ['ora', 'fmh2'] },
      ],
    },
  ],
  emergenze: {
    numeri: ma.emergenze.numeri,
    ambasciata: [
      ...ma.emergenze.ambasciata.filter((a) => a.nome.startsWith('Ambasciata') || a.nome.startsWith('Consolato Generale')),
      {
        nome: 'Vice Consolato onorario a Fès',
        cosa: 'Assistenza di primo livello, competente anche per Meknès',
        indirizzo: '70, Avenue Hassan II, 2° piano, Fès',
        telefono: '+212 535 652 557 · cellulare +212 610 162 288 · v.consolatofez@gmail.com',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Corrispondente consolare a Tangeri',
        cosa: 'Contatto locale per emergenze',
        stato: 'ufficiale',
        avviso: 'Recapiti sulla scheda Viaggiare Sicuri (sezione Ambasciata e Consolati).',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'CHU Hassan II', cosa: 'Fès, ospedale universitario pubblico', indirizzo: 'Route de Sidi Harazem, Fès', stato: 'ufficiale', avviso: 'Telefono non verificato: chiedi al riad. Per urgenze semplici le cliniche private delle città sono più rapide.', fonti: [] },
      { nome: 'Hôpital Cheikh Zaïd', cosa: 'Rabat, ospedale privato senza scopo di lucro', indirizzo: 'Avenue Allal El Fassi, Rabat', stato: 'non-provato', avviso: 'Telefono non verificato.', fonti: [] },
      { nome: 'Hôpital Cheikh Khalifa', cosa: 'Casablanca, ospedale privato', indirizzo: 'Boulevard Mohammed Taïeb Naciri, Hay Hassani, Casablanca', stato: 'non-provato', avviso: 'Telefono non verificato.', fonti: [] },
      { nome: 'Chefchaouen, Meknès, Tangeri', cosa: 'Nessuna clinica con numero verificato', stato: 'ufficiale', avviso: 'Chiedi in hotel. Per ambulanza 15 o 112; il servizio ambulanze è spesso inadeguato secondo Viaggiare Sicuri.', fonti: ['vs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti e trasporti',
      voci: [
        ...ma.contatti[1].voci.filter((v) => v.nome.startsWith('Ufficio del Turismo') || v.nome.startsWith('Ambasciata del Marocco')),
        { nome: 'ONCF', cosa: 'Treni: Fès, Meknès, Rabat, Casablanca, navetta per l\'aeroporto Mohammed V', web: 'oncf-voyages.ma', stato: 'ufficiale', fonti: ['oncf'] },
        { nome: 'CTM', cosa: 'Bus di linea Tangeri-Chefchaouen-Fès', web: 'ctm.ma', stato: 'ufficiale', avviso: 'Numeri del call center non verificati.', fonti: ['ctm'] },
        { nome: 'Fondation de la Mosquée Hassan II', cosa: 'Turni e tariffe delle visite guidate', web: 'fmh2.ma', stato: 'ufficiale', fonti: ['fmh2'] },
        { nome: 'Autoroutes du Maroc', cosa: 'Soccorso stradale in autostrada', telefono: '5050', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Tangeri, rientro da Casablanca' },
      { voce: 'Auto con autista o noleggio, 11 giorni' },
      { voce: 'Carburante e pedaggi autostradali' },
      { voce: 'Taxi aeroporto Tangeri', costo: '100-150 MAD', nota: 'di giorno; bus circa 40 MAD' },
      { voce: 'Riad e hotel, 10 notti' },
      { voce: 'Guida ufficiale a Fès, mezza giornata', nota: 'prezzo da concordare tramite il riad' },
      { voce: 'Madrase di Fès', costo: 'circa 20 MAD ciascuna' },
      { voce: 'Volubilis', costo: 'circa 70 MAD' },
      { voce: 'Museo Dar Jamai, Meknès', costo: '30 MAD' },
      { voce: 'Museo della parura, Rabat', costo: '60 MAD' },
      { voce: 'Chellah, Heri es-Souani, kasbah di Chefchaouen', nota: 'biglietti economici, prezzi non pubblicati' },
      { voce: 'Moschea Hassan II', costo: '140 MAD' },
      { voce: 'Autista per Akchour (facoltativo)', nota: 'prezzo da fissare la sera prima' },
      { voce: 'Hammam a Fès' },
      { voce: 'Treno Casa-Voyageurs - aeroporto', costo: 'circa 50 MAD', nota: 'grand taxi 250-350 MAD' },
      { voce: 'Mance, facchini, parcheggi custoditi' },
      { voce: 'SIM' },
      { voce: 'Pasti e souvenir' },
    ],
    nota: 'Il viaggio non annota il costo dell\'auto, degli alloggi e dei pasti: quelle righe le riempi tu. I prezzi dei biglietti vengono dalle schede del sito e dalle fonti indicate; dove non c\'è un tariffario ufficiale sono indicativi.',
    cambio: 'Cambio di riferimento: 1 € ≈ 10,97 MAD (2/12/2026; la BCE non pubblica il dirham). Per 100 MAD conta circa 9,10 €.',
    cambioFonti: ['cambio-mad'],
  },
  valigia: [
    {
      gruppo: 'Documenti e soldi',
      voci: ['Passaporto valido per tutto il viaggio', 'Biglietto di ritorno stampato o nel telefono', 'Copia del passaporto separata', 'Polizza con spese mediche e rimpatrio', 'Patente, se guidi', 'Carta di credito e una di riserva', 'Euro in contanti da cambiare', 'Ricevute del cambio', 'Questa guida stampata'],
    },
    {
      gruppo: 'Vestiti',
      voci: ['Pantaloni lunghi e maglie con le maniche (Moschea Hassan II, mausolei)', 'Foulard o sciarpa leggera', 'Pile per le sere nel Rif', 'Giacca impermeabile leggera in inverno e primavera', 'Scarpe comode per le medine in salita', 'Scarpe con buona suola per Akchour', 'Cappello per Volubilis'],
    },
    {
      gruppo: 'Zaino del giorno',
      voci: ['Acqua', 'Crema solare', 'Occhiali da sole', 'Contanti in piccolo taglio per biglietti e mance', 'Power bank', 'Mappe offline scaricate (le medine confondono il GPS)', 'Torcia per il rientro dalla Moschea spagnola', 'Fazzoletti e gel mani'],
    },
    {
      gruppo: 'Tecnica e salute',
      voci: ['Adattatore per le spine italiane a tre poli', 'Caricabatterie', 'Farmaci personali', 'Antidiarroico e reidratanti', 'Cerotti per le vesciche'],
    },
  ],
  lingua: ma.lingua,
  frasario: ma.frasario,
  numeri: ma.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/marocco-citta-imperiali' },
    { titolo: 'Marocco, la scheda paese', path: '/destinazioni/marocco' },
    { titolo: 'Chefchaouen', path: '/destinazioni/marocco/chefchaouen' },
    { titolo: 'Fès', path: '/destinazioni/marocco/fes' },
    { titolo: 'Meknès e Volubilis', path: '/destinazioni/marocco/meknes-volubilis' },
    { titolo: 'Rabat e la Moschea Hassan II', path: '/destinazioni/marocco/rabat' },
    { titolo: 'L\'altro itinerario: da Marrakech al Sahara', path: '/viaggi/marocco-itinerario' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari cambiano: prima di pagare, guarda sempre la fonte ufficiale o chiedi sul posto.',
  nonVerificato: [
    'Tariffa ufficiale di Volubilis: le fonti dicono 70 MAD, una recensione parla di 100 MAD dal 2026; orari d\'apertura discordanti',
    'Prezzi della kasbah di Chefchaouen, dell\'Heri es-Souani, della Medersa Bou Inania di Meknès e dello Chellah: non pubblicati',
    'Riapertura del mausoleo di Moulay Ismail dopo i restauri',
    'Prezzi dei taxi e del bus dall\'aeroporto di Tangeri e del treno per l\'aeroporto di Casablanca (dal viaggio, non da listini)',
    'Telefoni degli ospedali di Fès, Rabat e Casablanca; cliniche di Chefchaouen, Meknès e Tangeri',
    'Orari e contatti del Café Hafa',
    'Cambio EUR/MAD: la BCE non pubblica il dirham, il dato viene da un servizio di cambio',
    'Prezzi delle SIM e dei call center di CTM e ONCF',
  ],
  fonti: [
    ...ma.fonti.filter((f) => ['vs', 'ora', 'ramadan', 'osm', 'osrm'].includes(f.id)),
    { id: 'fmh2', titolo: 'Fondation de la Mosquée Hassan II, visite guidate a pagamento (orari e tariffe)', url: 'https://www.fmh2.ma/fr/mosqu%C3%A9e/visites/visites-guid%C3%A9es-payantes' },
    { id: 'oncf', titolo: 'ONCF, orari e biglietti dei treni', url: 'https://www.oncf-voyages.ma' },
    { id: 'ctm', titolo: 'CTM, bus di linea', url: 'https://www.ctm.ma' },
    { id: 'unesco-volubilis', titolo: 'UNESCO, Archaeological Site of Volubilis', url: 'https://whc.unesco.org/en/list/836' },
    { id: 'sito-chef', titolo: 'Make It Yours World, scheda Chefchaouen (coordinate OpenStreetMap)', url: 'https://makeityoursworld.com/destinazioni/marocco/chefchaouen' },
    { id: 'sito-fes', titolo: 'Make It Yours World, scheda Fès (coordinate OpenStreetMap)', url: 'https://makeityoursworld.com/destinazioni/marocco/fes' },
    { id: 'sito-meknes', titolo: 'Make It Yours World, scheda Meknès e Volubilis', url: 'https://makeityoursworld.com/destinazioni/marocco/meknes-volubilis' },
    { id: 'sito-rabat', titolo: 'Make It Yours World, scheda Rabat', url: 'https://makeityoursworld.com/destinazioni/marocco/rabat' },
    { id: 'cambio-mad', titolo: 'ExchangeRate-API, EUR/MAD al 2/12/2026', url: 'https://open.er-api.com/v6/latest/EUR' },
    { id: 'photon', titolo: 'Photon (geocoder su OpenStreetMap)', url: 'https://photon.komoot.io' },
  ],
}
