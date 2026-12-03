import type { Guida } from './types'

/**
 * Guida PDF «Maldive: isole locali, resort, mante e squali balena». Il racconto
 * viene da src/content/viaggi/79-maldive-guida.md e da viaggi-dati/maldive-guida.ts.
 * Il viaggio di Rick è confermato (6/11/2026). La prima persona c'è solo dove il
 * viaggio la usa (speedboat all'arrivo, squalo balena, sandbank, giro dell'isola,
 * pesca in dhoni, house reef del resort) e per Dhigurah, dove la scheda
 * destinazione ari-sud riporta la sua esperienza (visitataPersonalmente).
 *
 * Dati ricontrollati il 2/12/2026: scheda Viaggiare Sicuri Maldive (revisione
 * 15/06/2026), green tax e TGST (MIRA), tassa di partenza, numero unico 911,
 * Hanifaru, cambio. Prezzi di speedboat, escursioni e alloggi: indicativi, dal
 * viaggio e da fonti secondarie. Distanze in mare: in linea d'aria su coordinate
 * OpenStreetMap, tempi dagli operatori citati nel viaggio.
 */

export const guidaMaldive: Guida = {
  slug: 'maldive-guida',
  tripSlug: 'maldive-guida',
  paese: 'Maldive',
  titolo: 'Maldive',
  sottotitolo: 'Isole locali e resort, mante e squali balena. Dieci giorni tra Dhigurah, un resort di Ari Sud e Hulhumalé, con tutto quello che serve per rifarli o adattarli.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Le Maldive non sono solo i bungalow sull\'acqua. Dal 2009 i maldiviani possono aprire guesthouse sulle isole abitate: si dorme in un villaggio di pescatori, si esce in barca con le guide locali e si spende una frazione di un resort. L\'itinerario di questa guida fa così: quattro notti su un\'isola locale di Ari Sud per lo squalo balena e le mante, tre notti in un resort per la house reef, l\'ultima a Hulhumalé, vicino all\'aeroporto.',
    'Dhigurah mi è sembrata l\'isola più completa delle Maldive, anche se un po\' di gente c\'è comunque. Una cosa non mi è piaciuta: per le escursioni non hai autonomia, ti affidi alla tua guesthouse e i prezzi sono «a cartello». Mettilo in conto quando scegli dove dormire.',
    'Qui trovi le regole d\'ingresso (IMUGA), le tasse che si pagano su ogni notte, le regole sulle isole locali (alcol, abbigliamento, venerdì), i trasferimenti in speedboat, idrovolante e traghetto, la sicurezza in acqua, i numeri di emergenza e il consolato. I prezzi cambiano spesso: dove non c\'è un listino ufficiale sono indicativi.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa, con tempi di trasferimento, siti, costi indicativi delle escursioni e regole con gli animali',
    'IMUGA, visto all\'arrivo, cosa non si può portare (alcol, sigarette elettroniche) e cosa non si può portare via',
    'Green tax, TGST e tassa di partenza spiegate con le cifre aggiornate',
    'Le regole delle isole locali: bikini beach, alcol, venerdì, Ramadan 2027',
    'Speedboat, traghetti pubblici, idrovolanti e voli interni: quando usarli e cosa sapere',
    'Numero unico 911, consolato onorario a Malé, Ambasciata a Colombo, ospedali di Malé',
    'Quale atollo scegliere mese per mese, budget, valigia, frasario in dhivehi',
  ],
  tappe: [
    { nome: 'Aeroporto Velana', gps: [4.19167, 73.52889], giorno: 'G1 · G10', etichetta: 'destra' },
    { nome: 'Malé', gps: [4.17806, 73.5125], giorno: 'G10', etichetta: 'sotto' },
    { nome: 'Hulhumalé', gps: [4.21394, 73.53851], giorno: 'G9', etichetta: 'sopra' },
    { nome: 'Dhigurah (Ari Sud)', gps: [3.52639, 72.92389], giorno: 'G1-G5', etichetta: 'sinistra' },
    { nome: 'Maamigili', gps: [3.47522, 72.83507], giorno: 'volo interno', etichetta: 'sotto' },
    { nome: 'Dhangethi', gps: [3.60746, 72.95561], giorno: 'alternativa', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Malé e speedboat per Dhigurah',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'I voli dall\'Italia arrivano a Velana con uno scalo, spesso al mattino. Dopo i controlli ho cercato al banco degli arrivi l\'operatore dello speedboat prenotato dalla guesthouse. Per Dhigurah, nell\'atollo di Ari Sud, ci vogliono da un\'ora e mezza a due ore di mare aperto. Si arriva per pranzo, c\'è il tempo per un bagno sulla bikini beach, la lunga lingua di sabbia sulla punta dell\'isola, e per il tramonto sul lato ovest. Il pomeriggio è il momento per fissare con la guesthouse le escursioni dei giorni seguenti, a partire dallo squalo balena, alla prima giornata di mare buono. Dhigurah è lunga e stretta, senza auto: si gira a piedi o in bici.',
      tratte: [
        { da: 'Aeroporto Velana', a: 'Dhigurah', km: 100, minuti: 105, mezzo: 'speedboat condiviso', nelMioViaggio: 'da 1 ora e mezza a 2 ore' },
      ],
      luoghi: [
        {
          nome: 'Aeroporto internazionale Velana (MLE)',
          indirizzo: 'Isola di Hulhulé',
          gps: [4.19167, 73.52889],
          nota: 'IMUGA compilata nelle 96 ore prima dell\'arrivo, con il QR a portata di mano. Banco dei resort e degli speedboat agli arrivi. Non affidarti a chi offre barche al molo.',
          fonti: ['vs', 'imuga'],
        },
        {
          nome: 'Bikini beach di Dhigurah',
          gps: [3.52639, 72.92389],
          nota: 'L\'unico posto dell\'isola dove si sta in costume. Altrove spalle e ginocchia coperte.',
          fonti: ['sito-ari', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse (60-150 $ la doppia con colazione, più tasse). Prenota quella che organizza anche lo speedboat e le escursioni.',
      costiNoti: ['Speedboat condiviso Velana-Dhigurah: indicativamente 50-70 $ a persona a tratta, due partenze verso le 10:45-11 e le 16, orari diversi il venerdì'],
      nota: 'Chi atterra di sera dorme a Hulhumalé e parte il mattino dopo. Porta dollari in piccolo taglio, stampati dal 2013 in poi e in buono stato.',
    },
    {
      numero: 2,
      titolo: 'Lo squalo balena sulla barriera di Ari Sud',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Lo squalo balena è il motivo per venire ad Ari Sud. Siamo usciti in barca in mattinata lungo la barriera esterna tra Dhigurah e Maamigili, un\'area marina protetta (SAMPA) dove gli squali balena giovani salgono verso la superficie per il plancton, tutto l\'anno. Le guide li cercano dalla barca e il gruppo entra in acqua solo quando uno è vicino. Si entra in silenzio, senza tuffi, e si resta di lato, mai davanti alla bocca o sopra la coda. Le barche possono essere parecchie. Spesso l\'uscita include una sosta di snorkeling con le tartarughe. Il pomeriggio ce lo siamo tenuti libero, tra la spiaggia e la barriera davanti all\'isola.',
      tratte: [],
      senzaStrada: 'Uscita in barca dalla guesthouse, mezza giornata.',
      luoghi: [
        {
          nome: 'South Ari Marine Protected Area (SAMPA)',
          indirizzo: 'Barriera esterna tra Dhigurah e Maamigili',
          biglietto: 'Escursione indicativamente 60-120 $ a persona',
          nota: 'Avvistamento probabile ma non garantito: molti operatori offrono una seconda uscita scontata o gratuita. Almeno 3 metri dal corpo e 4 dalla coda, niente flash, niente tocco.',
          fonti: ['sito-ari'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      costiNoti: ['Squalo balena: 60-120 $ a persona'],
      nota: 'Lycra a maniche lunghe e crema minerale: si resta molto in superficie e la schiena si brucia in mezz\'ora.',
    },
    {
      numero: 3,
      titolo: 'Mante e sandbank',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Nella stagione secca le mante frequentano le stazioni di pulizia dell\'atollo, come quelle intorno a Rangali, dove piccoli pesci puliscono pelle e branchie. Si guardano dalla superficie, senza scendere sopra la stazione e senza inseguirle: se ci si muove piano ripassano più volte. Le guide scelgono il sito la mattina stessa, secondo correnti e visibilità. Il resto della giornata l\'abbiamo passato su una sandbank, un banco di sabbia in mezzo alla laguna, con pranzo al sacco e snorkeling. Lì non c\'è ombra.',
      tratte: [],
      senzaStrada: 'Escursione combinata in barca, giornata intera o quasi.',
      luoghi: [
        {
          nome: 'Stazioni di pulizia delle mante (zona di Rangali)',
          biglietto: 'Mante e sandbank indicativamente 70-130 $ a persona',
          nota: 'Da maggio a novembre le mante si spostano sul lato orientale degli atolli e il sito cambia. Chi si immerge prenota con il centro diving dell\'isola.',
          fonti: ['sito-ari'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      nota: 'Sulla sandbank servono telo o ombrellone, molta acqua e crema ripetuta.',
    },
    {
      numero: 4,
      titolo: 'La vita del villaggio e la pesca al tramonto',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Giornata lenta. Al mattino abbiamo girato l\'isola a piedi: strade di sabbia, case basse con i giardini, la moschea, il porto dove si scarica il tonno, il caffè dove i pescatori prendono il tè con gli short eats, gli snack fritti ripieni di tonno e cocco. Snorkeling sulla barriera davanti alla spiaggia o un kayak. Al tramonto siamo usciti su un dhoni, la barca tradizionale, per la pesca a lenza come la fanno i maldiviani, con il filo avvolto su un rocchetto e senza canna. Il pescato ce l\'hanno cucinato la sera in guesthouse.',
      tratte: [],
      senzaStrada: 'A piedi sull\'isola; uscita in dhoni al tramonto.',
      luoghi: [],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      costiNoti: ['Pesca al tramonto: 30-50 $ a persona'],
      nota: 'Se è venerdì, negozi e caffè chiudono intorno a mezzogiorno per la preghiera e le uscite possono essere ridotte. Fuori dalla bikini beach, abiti coperti.',
    },
    {
      numero: 5,
      titolo: 'Ultima mattina ad Ari e un\'immersione',
      paginaSito: '/destinazioni/maldive/ari-sud',
      racconto:
        'Chi è brevettato fa un\'immersione su un thila dell\'atollo, un pinnacolo di corallo battuto dalle correnti, con squali pinna bianca, tartarughe e banchi di fucilieri; chi non si immerge fa un ultimo snorkeling o una prova con il centro diving. Si scende al mattino, dopo che la guida ha controllato la corrente. Il pomeriggio si salda il conto della guesthouse, spesso in contanti o con carta e una piccola commissione, e si conferma l\'orario del transfer verso il resort.',
      tratte: [],
      senzaStrada: 'Uscita con il centro diving dell\'isola.',
      luoghi: [
        {
          nome: 'Broken Rock e Kuda Rah Thila',
          biglietto: 'Immersione 50-80 $ dai centri delle isole locali; prova per principianti 100-150 $',
          nota: 'Siti classici di Ari Sud con i centri di Dhigurah e Dhangethi. Profondità massima 30 metri, computer obbligatorio.',
          fonti: ['sito-ari', 'vs'],
        },
      ],
      mangiare: [],
      dormire: 'Dhigurah, guesthouse.',
      nota: 'Se il giorno dopo prendi l\'idrovolante, l\'immersione va fatta oggi al mattino presto: servono 24 ore tra l\'ultima immersione e il volo.',
    },
    {
      numero: 6,
      fino: 8,
      titolo: 'Il resort: house reef, escursione e riposo',
      racconto:
        'Molti resort di Ari Sud mandano lo speedboat a prendere gli ospiti sulle isole vicine; per quelli lontani si torna a Velana e si prende l\'idrovolante, che vola solo di giorno e conferma spesso l\'orario il giorno prima. Al resort cambiano le regole: alcol, bikini ovunque, cene in spiaggia. Il primo pomeriggio si esplora la house reef, dopo aver chiesto i punti di entrata e uscita sicuri. Il giorno dopo la house reef l\'ho girata al mattino presto e di nuovo nel tardo pomeriggio, quando le tartarughe salgono a respirare; in mezzo, un\'uscita in barca con il centro diving nei canali vicini. L\'ultimo giorno senza programmi: kayak o SUP sulla laguna piatta del mattino, spa, una passeggiata con la bassa marea e, per chi vuole, lo snorkeling notturno guidato.',
      tratte: [],
      senzaStrada: 'Da Dhigurah al resort con lo speedboat del resort: distanza e durata dipendono dal resort scelto. Per i resort lontani si torna a Velana e si prende l\'idrovolante.',
      luoghi: [
        {
          nome: 'House reef del resort',
          nota: 'Entra ed esci solo dai punti segnati, nuota in coppia, boa colorata se il resort la fornisce. Chiedi gli orari di bassa marea.',
          fonti: [],
        },
      ],
      mangiare: [],
      dormire: 'Resort, tre notti. Fascia media 300-600 $ a notte, spesso con pensione completa o all inclusive conveniente; scegli per la house reef più che per le ville. Green tax 12 $ a persona a notte.',
      costiNoti: ['Idrovolante: 500-1.200 $ a persona andata e ritorno se non incluso', 'Snorkeling in barca dal resort: 80-150 $', 'Immersione dal resort: 100-150 $'],
      nota: 'Borse morbide: l\'idrovolante ha limiti di bagaglio stretti, spesso 20-25 kg in tutto. Prenota le uscite in barca il giorno prima: i posti sono pochi.',
    },
    {
      numero: 9,
      titolo: 'Trasferimento a Hulhumalé',
      paginaSito: '/destinazioni/maldive/male-hulhumale',
      racconto:
        'Ultima mattina in acqua, solo in superficie se il transfer è in idrovolante, poi si va a Hulhumalé, l\'isola artificiale accanto all\'aeroporto. Dormendo qui, la mattina del volo non si dipende da una barca o dal meteo. Hulhumalé è una città moderna, con viali larghi, la spiaggia pubblica e i locali sul lungomare frequentati dai maldiviani la sera. È un\'isola abitata: niente alcol e costume coperto in spiaggia.',
      tratte: [
        { da: 'Resort in Ari Sud', a: 'Aeroporto Velana', km: 100, minuti: 105, mezzo: 'speedboat o idrovolante', nelMioViaggio: 'dipende dal resort' },
        { da: 'Aeroporto Velana', a: 'Hulhumalé', km: 3, minuti: 10, mezzo: 'bus o taxi' },
      ],
      luoghi: [
        {
          nome: 'Spiaggia di Hulhumalé',
          biglietto: 'Spiaggia pubblica, libera',
          gps: [4.2125, 73.54],
          fonti: ['sito-male', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Hulhumalé, hotel o guesthouse a 10-15 minuti dall\'aeroporto (60-150 $).',
      costiNoti: ['Bus aeroporto-Hulhumalé: circa 10-20 MVR; taxi circa 80 MVR'],
    },
    {
      numero: 10,
      titolo: 'Malé e partenza',
      paginaSito: '/destinazioni/maldive/male-hulhumale',
      racconto:
        'Con un volo pomeridiano si fa un giro a Malé, una delle capitali più dense del mondo: il mercato del pesce, dove arrivano i tonni, il mercato della frutta accanto, la Moschea del Venerdì in pietra di corallo del 1658. Da Hulhumalé si arriva in bus o in taxi sul ponte, e il centro si gira a piedi in un paio d\'ore. Il venerdì Malé si ferma per la preghiera di mezzogiorno. Poi traghetto o bus per l\'aeroporto.',
      tratte: [
        { da: 'Hulhumalé', a: 'Malé', km: 8, minuti: 20, mezzo: 'bus o taxi sul ponte Sinamalé' },
        { da: 'Malé', a: 'Aeroporto Velana', km: 3, minuti: 10, mezzo: 'traghetto pubblico', nelMioViaggio: '10 minuti, 1-2 $' },
      ],
      luoghi: [
        {
          nome: 'Mercato del pesce di Malé',
          indirizzo: 'Lungomare nord di Malé',
          biglietto: 'Ingresso libero',
          nota: 'Più vivo quando rientrano le barche. Foto alle persone solo con permesso.',
          fonti: ['sito-male'],
        },
        {
          nome: 'Moschea del Venerdì (Hukuru Miskiy)',
          indirizzo: 'Centro di Malé',
          gps: [4.17806, 73.5125],
          nota: 'Per entrare i non musulmani possono aver bisogno di un permesso; da fuori si vedono il cimitero con le lapidi di corallo e il minareto. Spalle e ginocchia coperte, mai durante la preghiera.',
          fonti: ['sito-male', 'osm'],
        },
        {
          nome: 'Museo Nazionale e Sultan Park',
          gps: [4.177283, 73.509979],
          fonti: ['sito-male', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: 'La tassa di partenza (50 $ per gli stranieri in economy) e il diritto di sviluppo aeroportuale sono di solito già nel biglietto: controlla la voce tasse della prenotazione.',
    },
  ],
  mappa: {
    percorso: ['Aeroporto Velana', 'Dhigurah'],
    ritorno: ['Dhigurah', 'Aeroporto Velana', 'Hulhumalé'],
    legenda: 'Linea piena: speedboat da Velana a Dhigurah (Ari Sud). Tratteggio: rientro dal resort verso Velana e Hulhumalé. Il resort non è segnato: dipende dalla scelta.',
    notaTempi: 'Le distanze in mare sono in linea d\'aria tra le coordinate OpenStreetMap; i tempi sono quelli indicati dagli operatori. Con mare mosso, soprattutto da maggio a novembre, gli speedboat rallentano o saltano la corsa.',
    notaTempiFonti: ['osm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Passaporto', valore: 'Elettronico (con chip), obbligatorio dal 2016. Le autorità chiedono 30 giorni di validità dopo il rientro; Viaggiare Sicuri consiglia 6 mesi per gli scali.', fonti: ['vs'] },
        { voce: 'Visto', valore: 'Turistico, gratuito, 30 giorni all\'arrivo, estendibile di altri 60. Serve una prenotazione confermata dell\'alloggio; possono chiedere biglietto di ritorno e mezzi sufficienti.', fonti: ['vs'] },
        { voce: 'IMUGA', valore: 'Dichiarazione online gratuita su imuga.immigration.gov.mv, nelle 96 ore prima dell\'arrivo. Per la partenza non serve più dal 15 agosto 2024. I siti che chiedono soldi non sono ufficiali.', fonti: ['vs', 'imuga'] },
        { voce: 'Vietato portare', valore: 'Alcol (sequestrato in aeroporto), carne di maiale, droghe, materiale pornografico, immagini sacre. Sigarette elettroniche vietate dal 12 novembre 2024, anche l\'uso. Tabacco: fino a 200 sigarette, 25 sigari o 250 g.', fonti: ['vs'] },
        { voce: 'Vietato portare via', valore: 'Coralli, conchiglie, oggetti in tartaruga, pesci, animali; anche la sabbia della spiaggia.', fonti: ['vs'] },
        { voce: 'Cittadini UE', valore: 'EES ed ETIAS riguardano l\'ingresso nell\'area Schengen degli extra-UE: per un italiano che rientra non cambia nulla.' },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio, salvo febbre gialla per chi arriva da zone a rischio o vi ha fatto uno scalo di oltre 12 ore. Gli altri dopo il parere del medico.', fonti: ['vs'] },
        { voce: 'Zanzare', valore: 'Casi di dengue, chikungunya e Zika: repellente e maniche lunghe la sera sulle isole locali.', fonti: ['vs'] },
        { voce: 'Strutture', valore: 'Inadeguate per le emergenze fuori da Malé. Molti resort non hanno un medico; gli idrovolanti volano solo di giorno, di notte si va in barca. Casi gravi a Colombo, Chennai o Singapore.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'Con spese mediche, evacuazione immediata con il primo volo disponibile e copertura per le immersioni (camere iperbariche poche).', fonti: ['vs'] },
        { voce: 'Sole e coralli', valore: 'Lycra, cappello e crema minerale. Le ferite da corallo si infettano facilmente: disinfettale subito.', fonti: ['vs'] },
        { voce: 'Acqua', valore: 'In bottiglia o desalinizzata e filtrata nelle guesthouse che la offrono, senza ghiaccio fuori dai resort.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi e tasse',
      righe: [
        { voce: 'Valuta', valore: 'Rufiyaa (MVR), agganciata al dollaro: circa 15,4 MVR per 1 $. Il 2/12/2026 1 € = 1,0856 $, quindi 100 MVR sono circa 6 €.', fonti: ['bce', 'mma'] },
        { voce: 'Dollari', valore: 'Accettati ovunque nel turismo, solo banconote in buono stato e stampate dal 2013. Sulle isole locali servono anche rufiyaa per traghetti, caffè e negozi.', fonti: ['vs'] },
        { voce: 'Carte', valore: 'Visa e Mastercard nei resort, negli hotel di Malé e Hulhumalé e in molte guesthouse, spesso con il 3-5% di commissione. ATM a Malé, Hulhumalé, Maafushi e nelle isole grandi; sulle piccole spesso nessuno.', fonti: ['vs'] },
        { voce: 'Green tax', valore: '6 $ a persona a notte nelle guesthouse di isole abitate fino a 50 camere; 12 $ nei resort, negli hotel più grandi e sulle barche safari. Esenti i bambini sotto i 2 anni.', fonti: ['mira-green'] },
        { voce: 'TGST e servizio', valore: 'TGST 17% dal 1° luglio 2025, più di solito il 10% di servizio.', fonti: ['mira-tgst'] },
        { voce: 'Tassa di partenza', valore: '50 $ per gli stranieri in economy dal 1° dicembre 2024, più il diritto di sviluppo aeroportuale; quasi sempre già nel biglietto.', fonti: ['mira-atf', 'qr-tax'] },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'SIM', valore: 'Dhiraagu e Ooredoo, SIM turistiche al banco dell\'aeroporto. 4G buono su quasi tutte le isole abitate e nei resort.', fonti: ['dhiraagu', 'ooredoo'] },
        { voce: 'Corrente', valore: '230 V, 50 Hz, prese G (britanniche) e a volte D: serve un adattatore.' },
        { voce: 'Fuso orario', valore: 'UTC+5, senza ora legale: 4 ore avanti rispetto all\'Italia d\'inverno, 3 d\'estate. Alcuni resort usano un\'«ora dell\'isola» spostata di un\'ora: chiedi all\'arrivo.', fonti: ['vs'] },
        { voce: 'Lingua', valore: 'Dhivehi; l\'inglese si parla ovunque nel turismo.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Spostamenti tra le isole',
      righe: [
        { voce: 'Velana-Malé', valore: 'Traghetto pubblico circa 10-15 minuti, circa 1 $ in rufiyaa, ogni 15 minuti dalle 5 a mezzanotte; oppure bus sul ponte (10-15 MVR) o taxi (circa 70 MVR).' },
        { voce: 'Speedboat condivisi', valore: 'Per le isole locali vicine: indicativamente 25-40 $ a tratta per Malé Sud, 40-70 $ per Ari e Rasdhoo. Orari fissi, prenotazione tramite la guesthouse.' },
        { voce: 'Traghetti pubblici', valore: 'Rete RTL gestita da MTCC: lenti ed economici (2-6 $), poche corse sulle tratte lunghe, niente servizio il venerdì. Biglietti in contanti al terminal. Orari su rtl.mv.', fonti: ['rtl'] },
        { voce: 'Idrovolanti', valore: 'Trans Maldivian Airways per i resort lontani, solo di giorno: chi atterra di sera dorme a Malé o Hulhumalé. Bagaglio spesso limitato a 20-25 kg in tutto.', fonti: ['tma', 'vs'] },
        { voce: 'Voli interni', valore: 'Maldivian e Manta Air per Maamigili (Ari Sud), Dharavandhoo (Baa), Fuvahmulah, Kadhdhoo (Laamu), Gan (Addu), poi barca.', fonti: ['maldivian', 'manta'] },
        { voce: 'Margine', valore: 'L\'ultima notte vicino all\'aeroporto: con mare mosso una barca può saltare.' },
      ],
    },
    {
      titolo: 'Regole delle isole locali',
      righe: [
        { voce: 'Alcol', valore: 'Non si vende, non si porta, non si beve fuori dai resort e dalle barche autorizzate. Consumarlo fuori è punibile.', fonti: ['vs'] },
        { voce: 'Abbigliamento', valore: 'Bikini solo sulla bikini beach segnalata. Altrove spalle e ginocchia coperte; per il bagno maglietta e pantaloncini. Nudismo e topless vietati ovunque, resort compresi.', fonti: ['vs'] },
        { voce: 'Comportamento', valore: 'Niente effusioni in pubblico, silenzio vicino alle moschee durante la preghiera, scarpe tolte entrando nelle case, foto alle persone con permesso. Vietato fotografare uniformi, edifici pubblici e manifestazioni.', fonti: ['vs'] },
        { voce: 'Venerdì', valore: 'Giorno di festa: negozi e caffè chiusi dalla tarda mattinata al primo pomeriggio, traghetti fermi sulle tratte lunghe, escursioni ridotte.' },
        { voce: 'Ramadan 2027', valore: 'Indicativamente dall\'8 febbraio all\'8 marzo, con la festa di fine digiuno il 9 marzo; la data la fissa il comitato per l\'avvistamento della luna e può spostarsi di un giorno. Di giorno non mangiare, bere o fumare in pubblico fuori dai resort.', fonti: ['ramadan-mv', 'vs'] },
        { voce: 'Leggi', valore: 'Droga punita con l\'ergastolo anche per quantità minime. Atti omosessuali punibili. Vietati i commenti offensivi sull\'Islam, anche sui social.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Sicurezza in acqua',
      righe: [
        { voce: 'Canali (kandu)', valore: 'La corrente può superare un buon nuotatore e cambia con la marea. Mai nuotare in un canale da soli né uscire dal bordo della barriera senza barca d\'appoggio.', fonti: ['vs'] },
        { voce: 'Immersioni', valore: 'Vietato scendere sotto i 30 metri; pesca subacquea vietata. Ultima immersione almeno 24 ore prima del volo, idrovolante compreso.', fonti: ['vs'] },
        { voce: 'Barche', valore: 'Dhoni e speedboat passano veloci nelle lagune: fuori dalle zone di bagno serve una boa colorata.' },
        { voce: 'Animali', valore: 'Squali delle Maldive abituati ai sub: si seguono le regole della guida. Niente cibo ai pesci, niente inseguimenti a mante e tartarughe. Le Maldive sono un santuario degli squali dal 2010.' },
        { voce: 'Fondali', valore: 'Pesci pietra e ricci nelle lagune basse: scarpette da scoglio e niente camminate sul corallo.' },
      ],
    },
    {
      titolo: 'Quando andare e varianti',
      righe: [
        { voce: 'Dicembre-aprile', valore: 'Monsone di nord-est (Iruvai): secco, mare calmo, visibilità ottima, prezzi massimi a Natale, Capodanno e Pasqua. Mante sul lato occidentale degli atolli.' },
        { voce: 'Maggio-novembre', valore: 'Monsone di sud-ovest (Hulhangu): più vento, onde e piogge a scrosci, prezzi bassi. Mante a Hanifaru (Baa) da giugno a novembre, picco agosto-ottobre.' },
        { voce: 'Hanifaru', valore: 'Solo snorkeling, immersioni vietate; 20 $ a persona al giorno per il fondo di conservazione dell\'atollo, di solito già nell\'escursione.', fonti: ['hanifaru'] },
        { voce: 'Una settimana', valore: 'Quattro notti su un\'isola locale vicina (Malé Sud o Vaavu), due in un resort in speedboat, una a Hulhumalé.' },
        { voce: 'Subacquei', valore: 'Squali martello a Rasdhoo all\'alba (dicembre-maggio), squali tigre a Fuvahmulah tutto l\'anno, liveaboard di una settimana (1.500-3.500 $ più tasse e mance).' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Numero unico di emergenza (dal 15/11/2024)', valore: '911', fonti: ['911'] },
      { voce: 'Polizia', valore: '119', fonti: ['vs'] },
      { voce: 'Ambulanza', valore: '102', fonti: ['vs'] },
      { voce: 'Vigili del fuoco', valore: '118', fonti: ['uae-mv'] },
      { voce: 'Guardia costiera (MNDF)', valore: '191', fonti: ['uae-mv'] },
      { voce: 'In resort', valore: 'Chiama prima la reception: organizza barca o idrovolante sanitario.' },
    ],
    ambasciata: [
      {
        nome: 'Consolato onorario d\'Italia a Malé',
        cosa: 'Primo riferimento sul posto',
        indirizzo: 'H. Maaram Building, Malé, PO Box 2091',
        telefono: '+960 334 2071 · reperibilità solo emergenze +960 978 8091 o +960 955 9246 (anche WhatsApp) o +960 778 6776 · male.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Ambasciata d\'Italia a Colombo (Sri Lanka)',
        cosa: 'Competente per le Maldive: passaporti e documenti',
        indirizzo: '55, Jawatta Road, Colombo 5',
        telefono: '+94 11 258 8388 · +94 11 250 8418 · ambasciata.colombo@esteri.it',
        web: 'ambcolombo.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: 'Ambasciata a Colombo, funzionario di turno',
        cosa: 'Solo emergenze',
        telefono: '+94 777 488 688',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Indira Gandhi Memorial Hospital (IGMH)', cosa: 'Malé, il più grande ospedale pubblico, pronto soccorso', indirizzo: 'Kanbaa Aisa Rani Higun, Malé', gps: [4.17335, 73.50148], stato: 'ufficiale', avviso: 'Molto affollato, frequentato quasi solo da maldiviani. Telefono non verificato.', fonti: ['vs', 'photon'] },
      { nome: 'ADK Hospital', cosa: 'Malé, ospedale privato con pronto soccorso, usato anche dai turisti', indirizzo: 'Sosun Magu, Malé', gps: [4.17492, 73.51529], stato: 'ufficiale', avviso: 'Telefono non verificato.', fonti: ['vs', 'photon'] },
      { nome: 'Ari Sud e resort', cosa: 'Nessuna struttura con numero verificato', stato: 'ufficiale', avviso: 'Sulle isole locali c\'è di solito un centro sanitario di base; chiedi alla guesthouse. Per i casi seri si va a Malé.', fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti e trasporti',
      voci: [
        { nome: 'IMUGA, Maldives Immigration', cosa: 'Dichiarazione d\'ingresso gratuita', web: 'imuga.immigration.gov.mv', stato: 'ufficiale', fonti: ['imuga'] },
        { nome: 'Visit Maldives', cosa: 'Ente del turismo, elenco delle strutture registrate', web: 'visitmaldives.com', stato: 'ufficiale', fonti: ['visitmaldives'] },
        { nome: 'RTL (MTCC)', cosa: 'Traghetti pubblici tra le isole', web: 'rtl.mv', stato: 'ufficiale', fonti: ['rtl'] },
        { nome: 'Trans Maldivian Airways', cosa: 'Idrovolanti per i resort', web: 'transmaldivian.com', stato: 'ufficiale', fonti: ['tma'] },
        { nome: 'Maldivian', cosa: 'Voli interni (Maamigili, Dharavandhoo, Fuvahmulah, Gan)', web: 'maldivian.aero', stato: 'ufficiale', fonti: ['maldivian'] },
        { nome: 'Manta Air', cosa: 'Voli interni', web: 'mantaair.mv', stato: 'ufficiale', fonti: ['manta'] },
        { nome: 'Consolato onorario delle Maldive a Roma', cosa: 'Informazioni prima di partire', indirizzo: 'Via A. Mordini 14, 00195 Roma', telefono: '+39 06 3751 6697 · maldivesconsulateit@gmail.com', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Malé andata e ritorno', costo: '600-1.200 €', nota: 'con uno scalo' },
      { voce: 'Speedboat Velana-Dhigurah', costo: '50-70 $', nota: 'a persona a tratta' },
      { voce: 'Guesthouse a Dhigurah, 4 notti', costo: '60-150 $', nota: 'a notte la doppia, più tasse' },
      { voce: 'Green tax guesthouse', costo: '6 $', nota: 'a persona a notte' },
      { voce: 'Squalo balena', costo: '60-120 $' },
      { voce: 'Mante e sandbank', costo: '70-130 $' },
      { voce: 'Pesca al tramonto', costo: '30-50 $' },
      { voce: 'Immersione dall\'isola locale', costo: '50-80 $' },
      { voce: 'Resort, 3 notti', costo: '300-600 $', nota: 'a notte in fascia media' },
      { voce: 'Green tax resort', costo: '12 $', nota: 'a persona a notte' },
      { voce: 'Transfer al resort', nota: 'speedboat incluso o da pagare; idrovolante 500-1.200 $ a/r' },
      { voce: 'TGST 17% e servizio 10%', nota: 'sui conti di alloggi e servizi' },
      { voce: 'Hotel a Hulhumalé, 1 notte', costo: '60-150 $' },
      { voce: 'Traghetti, bus e taxi a Malé', costo: 'pochi dollari' },
      { voce: 'SIM turistica' },
      { voce: 'Mance e pasti fuori pensione' },
    ],
    nota: 'Prezzi indicativi 2026 a persona dal viaggio e dalle schede del sito, non da listini ufficiali. Con isola locale e resort conta in media 200-400 € al giorno, voli esclusi; solo isole locali 80-150 €.',
    cambio: 'Cambio di riferimento: 1 € = 1,0856 $ (BCE, 2/12/2026); 1 $ ≈ 15,4 MVR. Per 100 $ conta circa 92 €.',
    cambioFonti: ['bce', 'mma'],
  },
  valigia: [
    {
      gruppo: 'Documenti e soldi',
      voci: ['Passaporto elettronico', 'QR di IMUGA', 'Prenotazione confermata dell\'alloggio', 'Biglietto di ritorno', 'Polizza con evacuazione e copertura immersioni', 'Brevetto e logbook, se ti immergi', 'Dollari recenti in piccolo taglio', 'Carta di credito e una di riserva', 'Questa guida stampata'],
    },
    {
      gruppo: 'Mare',
      voci: ['Maschera e boccaglio tuoi', 'Lycra a maniche lunghe', 'Crema solare minerale (ossido di zinco)', 'Scarpette da scoglio', 'Boa colorata o giubbotto, se non nuoti forte', 'Custodia stagna per il telefono', 'Cappello e occhiali da sole', 'Borraccia'],
    },
    {
      gruppo: 'Vestiti',
      voci: ['Magliette e pantaloncini che coprano spalle e ginocchia (isole locali)', 'Pareo o camicia leggera', 'Una felpa per aria condizionata e idrovolante', 'Ciabatte', 'Borsa morbida, non valigia rigida'],
    },
    {
      gruppo: 'Tecnica e salute',
      voci: ['Adattatore per prese G', 'Power bank', 'Repellente per zanzare', 'Farmaci contro il mal di mare', 'Disinfettante per i graffi da corallo', 'Doposole', 'Farmaci personali'],
    },
    {
      gruppo: 'Da non mettere',
      voci: ['Alcol', 'Sigarette elettroniche', 'Prodotti a base di maiale', 'Droni senza autorizzazione'],
    },
  ],
  lingua: {
    nome: 'Dhivehi, traslitterato',
    pronuncia: 'Trascrizione semplificata in caratteri latini, come la usano i maldiviani nei messaggi: si legge come in italiano, «dh» e «th» sono una d e una t un po\' più morbide, «sh» come «sc» di «scena». L\'inglese basta quasi ovunque: il dhivehi serve per salutare e ringraziare.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Salve (la pace sia con te)', loc: 'assalaamu alaikum', nota: 'risposta: wa alaikum assalaam' },
        { it: 'Come stai?', loc: 'haalu kihineh?' },
        { it: 'Bene', loc: 'barabaru', nota: 'vale anche «va bene, tutto a posto»' },
        { it: 'Grazie', loc: 'shukuriyaa' },
        { it: 'Mi scusi', loc: 'ma\'aaf kurey' },
        { it: 'Sì · No', loc: 'aan · noon' },
        { it: 'Arrivederci (io vado)', loc: 'dhanee' },
      ],
    },
    {
      gruppo: 'Comprare e mangiare',
      frasi: [
        { it: 'Quanto costa questo?', loc: 'mi kihaa vareh agu?' },
        { it: 'Acqua', loc: 'fen' },
        { it: 'Tè', loc: 'sai' },
        { it: 'Pesce', loc: 'mas' },
        { it: 'Tonno, cocco e cipolla (colazione)', loc: 'mas huni' },
        { it: 'Brodo di tonno con riso', loc: 'garudhiya' },
        { it: 'Snack del pomeriggio', loc: 'hedhikaa', nota: 'gli «short eats»' },
      ],
    },
    {
      gruppo: 'In inglese, per le cose pratiche',
      frasi: [
        { it: 'Dove sono uscita e rientro sicuri sulla house reef?', loc: 'Where are the safe entry and exit points on the house reef?' },
        { it: 'A che ora è la bassa marea?', loc: 'What time is low tide?' },
        { it: 'Lo speedboat parte anche con il mare mosso?', loc: 'Does the speedboat run if the sea is rough?' },
        { it: 'Dov\'è la bikini beach?', loc: 'Where is the bikini beach?' },
        { it: 'L\'escursione include la tassa del parco?', loc: 'Is the marine park fee included?' },
        { it: 'Mi serve un medico', loc: 'I need a doctor' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'eke' },
    { it: '2', loc: 'dhe' },
    { it: '3', loc: 'thineh' },
    { it: '4', loc: 'hathareh' },
    { it: '5', loc: 'faheh' },
    { it: '6', loc: 'haeh' },
    { it: '7', loc: 'hatheh' },
    { it: '8', loc: 'asheh' },
    { it: '9', loc: 'nuvaeh' },
    { it: '10', loc: 'dhihaeh' },
    { it: '20', loc: 'vihi' },
    { it: '100', loc: 'satheka' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/maldive-guida' },
    { titolo: 'Maldive, la scheda paese', path: '/destinazioni/maldive' },
    { titolo: 'Ari Sud: Dhigurah e Dhangethi', path: '/destinazioni/maldive/ari-sud' },
    { titolo: 'Malé e Hulhumalé', path: '/destinazioni/maldive/male-hulhumale' },
    { titolo: 'Malé Sud e Vaavu', path: '/destinazioni/maldive/male-sud-vaavu' },
    { titolo: 'Rasdhoo', path: '/destinazioni/maldive/rasdhoo' },
    { titolo: 'Baa e Hanifaru', path: '/destinazioni/maldive/baa-hanifaru' },
    { titolo: 'Fuvahmulah', path: '/destinazioni/maldive/fuvahmulah' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Tasse, prezzi e orari cambiano spesso: prima di pagare, controlla la fonte ufficiale o chiedi alla tua guesthouse.',
  nonVerificato: [
    'Prezzi di speedboat, escursioni, immersioni, guesthouse e resort: indicativi, da fonti secondarie, nessun listino ufficiale degli operatori',
    'Importo esatto del diritto di sviluppo aeroportuale (50 $ secondo le compagnie aeree): la tabella ufficiale MIRA non è stata consultabile',
    'Numeri dei vigili del fuoco (118) e della guardia costiera (191): da fonti consolari straniere; il 911 è il numero unico ufficiale',
    'Telefoni di IGMH, ADK e dei centri sanitari di Ari Sud; camere iperbariche disponibili',
    'Nomi dei siti di pulizia delle mante più usati dagli operatori di Ari Sud',
    'Date del Ramadan 2027: dipendono dall\'avvistamento della luna',
    'Orari e tariffe del traghetto Malé-Velana e dei bus per Hulhumalé',
    'Distanza e tempo del transfer verso il resort: dipendono dal resort scelto',
    'Trascrizione del dhivehi: semplificata, non da una fonte ufficiale',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina), scheda Maldive (revisione 15/06/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MDV.json' },
    { id: 'imuga', titolo: 'Maldives Immigration, IMUGA Traveller Declaration', url: 'https://imuga.immigration.gov.mv/traveller' },
    { id: 'mira-green', titolo: 'MIRA, FAQ Green Tax', url: 'https://mira.gov.mv/Pages/View/FAQ_GreenTax' },
    { id: 'mira-tgst', titolo: 'Travel Trade Maldives, TGST al 17% dal 1° luglio 2025', url: 'https://www.traveltrademaldives.com/?p=73459' },
    { id: 'mira-atf', titolo: 'MIRA, FAQ Airport Taxes and Fees', url: 'https://mira.gov.mv/Pages/View/FAQ_AirportTaxesandFees' },
    { id: 'qr-tax', titolo: 'Qatar Airways, tasse aeroportuali delle Maldive', url: 'https://www.qatarairways.com/en-mv/differential-country-tax.html' },
    { id: '911', titolo: 'Atoll Times, 911 numero unico di emergenza (15/11/2024)', url: 'https://atolltimes.mv/post/news/10468' },
    { id: 'uae-mv', titolo: 'Ambasciata degli Emirati a Malé, numeri utili', url: 'https://www.mofa.gov.ae/en/Missions/Male/Contact-Us/FAQS' },
    { id: 'hanifaru', titolo: 'CMS, scheda sul turismo con le mante a Hanifaru Bay', url: 'https://www.cms.int/sites/default/files/publication/Elasmobranch%20Tourism_Factsheets_Hanifaru%20Bay.pdf' },
    { id: 'ramadan-mv', titolo: 'Timeanddate, inizio del Ramadan alle Maldive', url: 'https://www.timeanddate.com/holidays/maldives/ramadan-begins' },
    { id: 'bce', titolo: 'Frankfurter (dati BCE), EUR/USD al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
    { id: 'mma', titolo: 'Maldives Monetary Authority, cambio ufficiale della rufiyaa', url: 'https://www.mma.gov.mv' },
    { id: 'rtl', titolo: 'RTL (MTCC), traghetti pubblici', url: 'https://rtl.mv' },
    { id: 'tma', titolo: 'Trans Maldivian Airways', url: 'https://www.transmaldivian.com' },
    { id: 'maldivian', titolo: 'Maldivian, voli interni', url: 'https://www.maldivian.aero' },
    { id: 'manta', titolo: 'Manta Air, voli interni', url: 'https://www.mantaair.mv' },
    { id: 'dhiraagu', titolo: 'Dhiraagu, SIM turistiche', url: 'https://www.dhiraagu.com.mv' },
    { id: 'ooredoo', titolo: 'Ooredoo Maldives', url: 'https://www.ooredoo.mv' },
    { id: 'visitmaldives', titolo: 'Visit Maldives, ente del turismo', url: 'https://visitmaldives.com' },
    { id: 'sito-ari', titolo: 'Make It Yours World, scheda Ari Sud', url: 'https://makeityoursworld.com/destinazioni/maldive/ari-sud' },
    { id: 'sito-male', titolo: 'Make It Yours World, scheda Malé e Hulhumalé', url: 'https://makeityoursworld.com/destinazioni/maldive/male-hulhumale' },
    { id: 'osm', titolo: 'OpenStreetMap (coordinate)', url: 'https://www.openstreetmap.org' },
    { id: 'photon', titolo: 'Photon (geocoder su OpenStreetMap)', url: 'https://photon.komoot.io' },
  ],
}
