import type { Destinazione } from '@/lib/types'

// Contenuto ricostruito dal viaggio "Marocco" (src/content/viaggi/07-marocco-360.md).

export const destinazioniMarocco: Destinazione[] = [
  {
    slug: 'marrakech',
    paeseSlug: 'marocco',
    ordine: 1,
    nome: 'Marrakech',
    tipologia: ['città', 'cultura'],
    giorniConsigliati: '3 giorni, tra inizio e fine viaggio',
    visitataPersonalmente: true,
    introduzione: 'La medina, i souk, Jemaa El-Fna di sera e il Jardin Majorelle: il punto di partenza e di arrivo del viaggio, dove abbiamo passato tre notti in momenti diversi.',
    percheAndarci: 'È la porta d\'ingresso più comoda al Marocco, con monumenti e atmosfera che valgono più di una visita.',
    cosaVedere: [
      'Piazza Jemaa El-Fna, il cuore della medina',
      'Medersa Ali Ben Youssef',
      'Palazzo della Bahia',
      'Tombe Saadiane',
      'Moschea Koutoubia (solo esterno)',
      'Jardin Majorelle',
    ],
    cosaFare: [
      'Tour guidato di Marrakech (vedi la scheda esperienza dedicata)',
      'Visita al Jardin Majorelle (vedi la scheda esperienza dedicata)',
      'Shopping nei souk',
      'Cena con dinner show da Narwama',
    ],
    doveDormire:
      'Abbiamo dormito a Villa Zahra, una villa spaziosa e tranquilla, comoda e meno soffocante di un hotel nel cuore della medina. Secondo le recensioni ha piscina e personale disponibile. L\'unico compromesso è la posizione, un po\' fuori dal centro, da tenere presente per gli spostamenti serali.\n\nEconomiche: Central House Marrakech Medina, Equity Point Marrakech · fascia media: Riad Nelia, Riad Yasmine · lux (non eccessiva): IZZA, Riad Kaiss.',
    doveMangiare: 'Kui Zin (cena di benvenuto), Narwama (dinner show), Safran by Koya.',
    usciteSerali: 'Churchill Bar o la Pergola.',
    comeArrivare: "L'aeroporto di Marrakech Menara (RAK) è a circa 6 km dalla medina, 15-20 minuti d'auto. Il bus L19 porta a Jemaa el-Fna e a Guéliz in circa 30 minuti (circa 30 MAD, contanti a bordo, una corsa ogni mezz'ora circa dalle 6 alle 23:30). I taxi ufficiali al posteggio degli arrivi chiedono circa 100-150 MAD di giorno e di più dopo le 20: il prezzo si fissa prima di salire, oppure si chiede il transfer al riad. Da Casablanca si arriva in treno ONCF in circa 3 ore.",
    comeSpostarsi: 'Van privato con guida, a piedi nella medina, taxi per il Jardin Majorelle (50 MAD a corsa).',
    periodoMigliore: 'inizio maggio',
    costi: "Budget basso circa 40-60 € al giorno a persona (riad semplice o ostello in medina, cibo da strada e ai banchi di Jemaa el-Fna, due monumenti); medio 100-150 € (riad di charme, guida per mezza giornata, cene in ristorante, hammam); alto da 250 € in su (riad di lusso o hotel con piscina, ristoranti di livello, autista privato). Monumenti 50-80 MAD, Jardin Majorelle 150 MAD, taxi in città circa 50 MAD a corsa.",
    erroriDaEvitare: ['Non prenotare il Jardin Majorelle in anticipo: gli ingressi sono contingentati e nelle ore centrali si riempie in fretta'],
    miaEsperienza:
      'Il tour guidato è stato un ottimo modo per orientarmi nella medina, ma il ricordo più forte di Marrakech resta Jemaa El-Fna, rivista di sera dopo il tour, fra incantatori di serpenti, musicisti e bancarelle di ogni tipo.',
    // GUIDA-START
    luoghi: [
      {
        nome: "Piazza Jemaa el-Fna",
        testo: "Il cuore della medina: di giorno spremute d'arancia, acquaioli e incantatori di serpenti, di sera cantastorie, musicanti e decine di cucine all'aperto. L'UNESCO l'ha proclamata patrimonio immateriale nel 2001 e iscritta nella Lista nel 2008.",
        come: "Si arriva a piedi dalla medina; i taxi si fermano ai bordi. Si cammina in mezzo alle bancarelle.",
        quando: "Al tramonto e di sera, quando le cucine aprono.",
        tempo: "1-2 ore",
        costo: "ingresso libero",
        orari: "Sempre aperta; le cucine all'aperto si montano verso il tramonto",
        lat: 31.62583,
        lng: -7.98944,
        consiglio: "Mangiare ai banchi numerati con i prezzi esposti e scegliere quelli pieni di gente del posto.",
      },
      {
        nome: "Medersa Ben Youssef",
        testo: "La scuola coranica sorta in epoca merinide nel Trecento e ricostruita dal sultano saadiano Abdallah al-Ghalib, finita nel 1564-65: allora era la più grande del Maghreb e ospitava fino a 800 studenti. Il patio ha una grande vasca al centro e pareti di zellige, stucchi e cedro intagliato. Intorno al cortile, su due piani, ci sono circa 130 celle degli studenti.",
        come: "A piedi nella medina nord, da Jemaa el-Fna.",
        quando: "Mattina all'apertura, per avere i cortili vuoti.",
        tempo: "45 minuti",
        costo: "50 MAD, circa 5 € (dal mio viaggio)",
        lat: 31.63194,
        lng: -7.98619,
      },
      {
        nome: "Palazzo della Bahia",
        testo: "Il palazzo iniziato negli anni Sessanta dell'Ottocento dal gran visir Si Musa e ampliato dal figlio Ba Ahmed fino al 1900: circa 150 stanze, cortili, giardini e soffitti di cedro dipinto.",
        come: "A piedi dal Mellah o da Jemaa el-Fna.",
        quando: "Mattina.",
        tempo: "1 ora",
        costo: "70 MAD, circa 6,5 € (dal mio viaggio)",
        lat: 31.62159,
        lng: -7.98223,
      },
      {
        nome: "Tombe Saadiane",
        testo: "La necropoli reale saadiana, ampliata soprattutto da Ahmad al-Mansur (1578-1603), con colonne di marmo di Carrara, muqarnas e zellige. La Sala delle Dodici Colonne è la tomba di al-Mansur.",
        come: "Dietro la moschea della Kasbah, a piedi da Jemaa el-Fna.",
        quando: "Mattina presto: nel pomeriggio si forma coda.",
        tempo: "30-45 minuti",
        costo: "70 MAD, circa 6,5 € (dal mio viaggio)",
        lat: 31.6173,
        lng: -7.9887,
      },
      {
        nome: "Jardin Majorelle",
        testo: "Il giardino botanico di un ettaro creato dal pittore Jacques Majorelle dal 1923, con il blu cobalto che porta il suo nome; negli anni Ottanta lo comprarono e restaurarono Yves Saint Laurent e Pierre Bergé. Nella villa c'è il museo berbero Pierre Bergé.",
        come: "Taxi dalla medina, nel quartiere Guéliz. Biglietti solo online, sul sito ufficiale tickets.jardinmajorelle.com.",
        quando: "Giardino aperto tutti i giorni 8-17.30, ultimo ingresso alle 17; museo berbero 8.30-17 (2026). Meglio all'apertura.",
        tempo: "1-1,5 ore",
        costo: "150 MAD, circa 14 € (dal mio viaggio)",
        orari: "Giardino tutti i giorni 8-17:30, ultimo ingresso alle 17; museo berbero 8:30-17 (2026)",
        lat: 31.64278,
        lng: -8.00306,
        url: "https://www.jardinmajorelle.com/",
        consiglio: "Comprare il biglietto solo sul sito ufficiale: quelli presi altrove non danno accesso.",
      },
      {
        nome: "Museo Yves Saint Laurent",
        testo: "Aperto nel 2017 a pochi passi dal Jardin Majorelle, ospita a rotazione abiti, bozzetti e fotografie dello stilista, che a Marrakech aveva casa. C'è anche una sala per le mostre temporanee.",
        come: "A piedi dal Jardin Majorelle. Biglietti sul sito ufficiale tickets.jardinmajorelle.com.",
        quando: "Aperto tutti i giorni tranne il mercoledì, 10-18, ultimo ingresso 17.30 (2026).",
        tempo: "1 ora",
        lat: 31.64254,
        lng: -8.00342,
        url: "https://www.museeyslmarrakech.com/",
        consiglio: "Abbinarlo al Majorelle nella stessa mattina, prenotando entrambi in anticipo.",
      },
      {
        nome: "Moschea della Koutoubia",
        testo: "La moschea almohade costruita tra il 1158 e il 1195, con il minareto di circa 77 metri che è il punto di riferimento della città e probabilmente ispirò la Giralda di Siviglia. È chiusa ai non musulmani; sulla spianata si vedono i resti della prima moschea, iniziata nel 1147.",
        come: "A piedi da Jemaa el-Fna, verso ovest.",
        quando: "Tramonto, quando il minareto si colora e parte la preghiera della sera.",
        tempo: "30 minuti",
        costo: "Esterni e giardini liberi",
        orari: "Esterni e giardini sempre accessibili; moschea chiusa ai non musulmani",
        lat: 31.62412,
        lng: -7.99354,
      },
      {
        nome: "Souk della medina",
        testo: "Il labirinto di mercati coperti a nord di Jemaa el-Fna, diviso per mestieri: lanterne e metalli, cuoio, babbucce, tappeti, spezie, tintori. Il Souk Semmarine è l'asse principale; più ci si allontana dalla piazza, più si vedono le botteghe degli artigiani al lavoro.",
        come: "A piedi da Jemaa el-Fna, entrando dal Souk Semmarine. Una mappa offline aiuta a non dipendere da chi si offre di indicare la strada.",
        quando: "Mattina, quando i negozi aprono e c'è meno ressa; il venerdì a mezzogiorno molte botteghe chiudono per la preghiera.",
        tempo: "2-3 ore",
        costo: "ingresso libero",
        lat: 31.62792,
        lng: -7.98809,
        consiglio: "Si contratta sempre, partendo da molto meno della metà del prezzo chiesto, e senza fretta.",
      },
      {
        nome: "Palazzo El Badi",
        testo: "Le rovine del grande palazzo che il sultano saadiano Ahmad al-Mansur fece costruire dal 1578, rivestito d'oro, onice e marmo italiano, e poi spogliato dal sultano alawide Moulay Ismail un secolo dopo. Restano il cortile immenso con le vasche e gli aranceti, i bastioni con le cicogne e, in un padiglione, il minbar della Koutoubia.",
        come: "A piedi dalla Place des Ferblantiers, a sud della medina.",
        quando: "Tardo pomeriggio, quando la luce scalda le mura e si sale sui bastioni.",
        tempo: "1 ora",
        lat: 31.6183,
        lng: -7.9858,
        consiglio: "Salire sulle terrazze per la vista sui tetti e sull'Atlante.",
      },
      {
        nome: "Le Jardin Secret",
        testo: "Un riad del Cinquecento nel cuore della medina restaurato con due giardini, uno islamico a quattro parti e uno esotico, alimentati dall'antico sistema delle khettara. È un posto tranquillo a due passi dai souk, con una torre da cui si vedono i tetti della medina e l'Atlante.",
        come: "A piedi dai souk, in rue Mouassine.",
        quando: "Nelle ore calde, come pausa dai souk.",
        tempo: "45 minuti-1 ora",
        lat: 31.63087,
        lng: -7.99005,
        url: "https://lejardinsecretmarrakech.com/en/",
      },
      {
        nome: "Maison de la Photographie",
        testo: "Una collezione di fotografie del Marocco tra il 1870 e il 1960, allestita in una vecchia casa della medina: ritratti, paesaggi dell'Atlante e del deserto, la vita delle città prima del turismo. Dalla terrazza con il caffè si vede tutta la medina.",
        come: "A piedi dalla Medersa Ben Youssef, 3 minuti, in rue Souk Ahal Fassi.",
        quando: "Abbinata alla Medersa Ben Youssef, la mattina; la terrazza è bella anche nel pomeriggio.",
        tempo: "1 ora",
        costo: "80 MAD adulti, circa 7,5 €; gratuito sotto i 15 anni (2026)",
        orari: "Tutti i giorni 9:30-19 (2026)",
        lat: 31.63199,
        lng: -7.98437,
        url: "https://www.maisondelaphotographie.ma/",
      },
      {
        nome: "Mellah",
        testo: "L'antico quartiere ebraico, creato nel Cinquecento accanto al palazzo reale, con la sinagoga Lazama ancora visitabile, il grande cimitero ebraico e il mercato delle spezie del quartiere. Oggi ci vivono pochissimi ebrei, ma le case con i balconi sulla strada lo distinguono dal resto della medina.",
        come: "A piedi dalla Place des Ferblantiers, vicino al Palazzo della Bahia e al Palazzo El Badi.",
        quando: "Mattina, prima o dopo la Bahia; la sinagoga e il cimitero chiudono il sabato.",
        tempo: "1-1,5 ore",
        lat: 31.61981,
        lng: -7.98487,
      },
      {
        nome: "Giardini della Menara",
        testo: "Un grande uliveto con un bacino d'acqua del XII secolo e un padiglione del XIX, con l'Atlante sullo sfondo nelle giornate limpide. Più che per il giardino in sé si viene per la vista e per una passeggiata fuori dalla medina.",
        come: "In taxi dalla medina, 10-15 minuti; prezzo da fissare prima di salire.",
        quando: "Tardo pomeriggio, d'inverno e in primavera, quando l'Atlante è innevato.",
        tempo: "1 ora",
        costo: "giardini a ingresso libero",
        lat: 31.61333,
        lng: -8.02167,
      },
      {
        nome: "Dar Si Said",
        testo: "Il palazzo ottocentesco del fratello del visir Ba Ahmed, a pochi passi dalla Bahia, che ospita il museo nazionale del tessuto e del tappeto: tappeti berberi e arabi, costumi, gioielli, porte di legno dipinto. È più raccolto e meno affollato della Bahia.",
        come: "A piedi dal Palazzo della Bahia, 5 minuti.",
        quando: "Mattina, nella stessa uscita della Bahia.",
        tempo: "45 minuti-1 ora",
        lat: 31.62333,
        lng: -7.98381,
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Mattina: Medersa Ben Youssef e Maison de la Photographie",
          "Souk della medina e Le Jardin Secret",
          "Pranzo in medina",
          "Pomeriggio: Palazzo della Bahia e Tombe Saadiane",
          "Sera: Koutoubia al tramonto e cena a Jemaa el-Fna",
        ],
      },
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1 come sopra",
          "Giorno 2: Jardin Majorelle all'apertura e Museo Yves Saint Laurent",
          "Pranzo a Guéliz",
          "Pomeriggio: Mellah e Palazzo El Badi",
          "Hammam e cena",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: [
          "Giorni 1-2 come sopra",
          "Giorno 3: gita all'Atlante, nella valle dell'Ourika o a Imlil",
          "Rientro in città nel tardo pomeriggio, Giardini della Menara o Dar Si Said",
          "Ultima sera a Jemaa el-Fna",
        ],
      },
    ],
    zone: [
      {
        nome: "Medina",
        perChi: "chi vuole l'atmosfera di Marrakech",
        testo: "Riad dentro le mura, a pochi minuti da Jemaa el-Fna. Vicoli stretti, rumore, difficile orientarsi con i bagagli: chiedere al riad di mandare qualcuno alla porta.",
        fascia: "50-150 €",
      },
      {
        nome: "Guéliz",
        perChi: "chi vuole una città moderna",
        testo: "Quartiere europeo con ristoranti e negozi, vicino al Jardin Majorelle. Più tranquillo, ma si perde l'atmosfera.",
        fascia: "50-120 €",
      },
      {
        nome: "Hivernage",
        perChi: "chi vuole hotel con piscina",
        testo: "Grandi alberghi con giardino, vicino sia alla medina sia a Guéliz.",
        fascia: "120-300 €",
      },
    ],
    sapori: [
      {
        "nome": "Tajine",
        "testo": "Carne o pollo con limone, olive e verdure, cotti nel recipiente di terracotta."
      },
      {
        "nome": "Couscous del venerdì",
        "testo": "Il piatto della settimana nelle case; si trova nei ristoranti il venerdì."
      },
      {
        "nome": "Pastilla",
        "testo": "Sfoglia croccante con piccione o pollo, mandorle e cannella."
      },
      {
        "nome": "Tè alla menta",
        "testo": "Servito sempre, da bere caldo e molto dolce."
      }
    ],
    attenzioni: [
      "Le guide non autorizzate che si offrono in medina chiedono poi una mancia alta: concordare prima o usare una guida ufficiale.",
      "Se un ragazzo indica «la strada è chiusa», sta cercando di portarvi in un negozio: controllare sulla mappa.",
      "Nei souq contrattare partendo molto più in basso del primo prezzo.",
      "Foto agli incantatori e ai musicisti di Jemaa el-Fna: si paga, concordare prima.",
      "Il Jardin Majorelle vende i biglietti solo online: non arrivare senza."
    ],
    // GUIDA-END
    gite: [
      {
        nome: "Valle dell'Ourika",
        distanza: "circa 60 km, 1 ora",
        come: "Gran taxi condiviso o escursione con autista dalla città.",
        testo: "Una valle verde ai piedi dell'Atlante, con villaggi berberi, ristoranti sul fiume e, a Setti Fatma, una camminata fino alle cascate. È la gita più facile per uscire dal caldo di Marrakech.",
      },
      {
        nome: "Imlil e l'Alto Atlante",
        distanza: "circa 65 km, 1,5 ore",
        come: "Auto con autista o gran taxi via Asni; da Imlil si cammina con una guida locale.",
        testo: "Il villaggio da cui partono i sentieri verso il Toubkal, la vetta più alta del Nord Africa. In giornata si fanno camminate di qualche ora tra villaggi di terra cruda e noci, con pranzo in una casa berbera.",
      },
      {
        nome: "Cascate d'Ouzoud",
        distanza: "circa 150 km, 2,5-3 ore",
        come: "Escursione organizzata o auto con autista; giornata intera.",
        testo: "Salti d'acqua di circa 110 metri in una gola rossa, con sentieri, barchette sotto le cascate e scimmie di Barberia tra gli ulivi.",
      },
      {
        nome: "Essaouira",
        distanza: "circa 190 km, 2,5-3 ore",
        come: "Bus Supratours o CTM dalla città, oppure auto; meglio con una notte.",
        testo: "La città fortificata sull'Atlantico, con la medina bianca e blu, il porto dei pescherecci e il vento costante. Lo shopping costa meno che a Marrakech.",
      },
    ],
    faq: [
      {
        domanda: "Quanti giorni servono a Marrakech?",
        risposta: "Due giorni pieni bastano per medina, monumenti e Jardin Majorelle; con un terzo giorno si aggiunge una gita all'Atlante o all'Ourika.",
      },
      {
        domanda: "Meglio un riad in medina o un hotel a Guéliz?",
        risposta: "Il riad in medina dà l'atmosfera e permette di andare a piedi a quasi tutto, ma i vicoli sono rumorosi e difficili con i bagagli. Guéliz e Hivernage sono più tranquilli e moderni, a un taxi dalla piazza.",
      },
      {
        domanda: "Serve prenotare il Jardin Majorelle?",
        risposta: "Sì: i biglietti, a orario, si comprano solo sul sito ufficiale e quelli presi altrove non danno accesso. Lo stesso sito vende il Museo Yves Saint Laurent.",
      },
      {
        domanda: "Si può entrare nella Koutoubia?",
        risposta: "No: come quasi tutte le moschee del Marocco è chiusa ai non musulmani. Si vedono il minareto, la spianata e i giardini intorno.",
      },
      {
        domanda: "Come si tratta nei souk?",
        risposta: "Si parte da molto meno della metà del prezzo chiesto e si sale piano, con calma e senza impegno; se il prezzo non convince, si saluta e si va. Chi si offre di accompagnare a un negozio di solito prende una commissione.",
      },
      {
        domanda: "Qual è il periodo migliore?",
        risposta: "Primavera e autunno, con giornate calde e serate fresche. Luglio e agosto superano spesso i 40 °C; d'inverno le giornate sono miti ma le notti fredde, e i riad non sempre sono riscaldati bene.",
      },
    ],
    esperienzeSlugs: ['tour-marrakech', 'jardin-majorelle'],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'La piazza Jemaa El-Fna animata di sera a Marrakech, Marocco',
    immagine: '/images/marocco/jemaa-el-fna-sera.jpg',
  },
  {
    slug: 'ait-benhaddou',
    paeseSlug: 'marocco',
    ordine: 2,
    nome: 'Kasbah di Telouet e Aït Benhaddou',
    tipologia: ['storia', 'kasbah'],
    giorniConsigliati: '1 giorno',
    visitataPersonalmente: true,
    introduzione: 'L\'antica residenza della famiglia Glaoui a Telouet e il ksar di Aït Benhaddou, patrimonio UNESCO e set di moltissimi film, da «Il Gladiatore» a «Game of Thrones».',
    percheAndarci: 'Per uno dei villaggi fortificati di fango meglio conservati del Marocco, che sembra fermo a un\'altra epoca.',
    cosaVedere: ['La Kasbah di Telouet, con gli interni molto decorati', 'Il ksar di Aït Benhaddou'],
    cosaFare: ['Visita alla Kasbah di Telouet', 'Visita al ksar di Aït Benhaddou'],
    doveDormire:
      'Abbiamo dormito al Ksar El Janoub, la struttura con le recensioni migliori della zona: camere pulite e curate, piscina con vista e un servizio descritto come attento e cordiale (diverse recensioni citano il proprietario, Khalid, per la sua ospitalità).\n\nEconomiche: Riad Caravane, Dar Mouna · fascia media: Kasbah Tebi, Kasbah El Hajja · lux (non eccessiva): Kasbah Rayane, Caravane Hotel (Ounila Valley).',
    doveMangiare: 'Tawesna, per pranzo dopo la visita al ksar.',
    comeArrivare: 'Circa 2h30 da Marrakech per Telouet, poi circa 1h per Aït Benhaddou. Da Marrakech sono circa 170 km sulla strada nazionale per Ouarzazate, che supera l\'Alto Atlante al passo del Tizi n\'Tichka: senza la deviazione per Telouet servono 3-3 ore e mezza. Ouarzazate è a circa 30 km, 40 minuti; il suo aeroporto ha voli soprattutto da Casablanca. I bus CTM e Supratours collegano Marrakech e Ouarzazate, poi si prosegue in grand taxi. Dal parcheggio del villaggio nuovo si attraversa il fiume a piedi.',
    comeSpostarsi: 'A piedi nel ksar.',
    periodoMigliore: 'mattina, per la luce migliore sulla facciata in terra battuta',
    costi: 'I prezzi degli ingressi a Telouet e Aït Benhaddou non me li sono segnati. A Telouet si paga un piccolo biglietto, circa 20-50 MAD (2-5 €); nel ksar si entra liberamente. Budget giornaliero a persona, indicativo: basso 30-50 € (guesthouse semplice, pranzo in una trattoria del villaggio, ingressi minimi); medio 80-120 € (kasbah-hotel con piscina e cena, guida al ksar, Atlas Studios); alto da 180 € in su (kasbah di charme e autista privato da Marrakech).',
    erroriDaEvitare: ['Dimenticare di ricaricare i power bank prima della notte nel deserto: ai campi tendati non ci sono prese elettriche'],
    miaEsperienza:
      'Mi ha sorpreso il contrasto fra l\'esterno in terra battuta della Kasbah di Telouet, ormai in parte crollato, e gli interni pieni di decorazioni. Il ksar di Aït Benhaddou dal vivo è ancora più bello di come appare nei film che lo hanno reso famoso.',
    // GUIDA-START
    luoghi: [
      {
        "nome": "Passo del Tizi n'Tichka",
        "testo": "Il valico più alto della strada tra Marrakech e Ouarzazate, a circa 2.260 metri nell'Alto Atlante. In cima ci sono banchi di fossili e minerali e un belvedere sulle montagne; la strada sale con molti tornanti.",
        "come": "In auto sulla strada nazionale da Marrakech; la deviazione per Telouet è poco dopo il passo.",
        "quando": "Mattina. D'inverno controllare prima se c'è neve o ghiaccio.",
        "tempo": "15-20 minuti di sosta",
        "costo": "Ingresso libero",
        "orari": "Strada aperta tutto l'anno, salvo chiusure per neve",
        "lat": 31.2861,
        "lng": -7.3811
      },
      {
        "nome": "Kasbah di Telouet",
        "testo": "La residenza del clan Glaoui, iniziata nel 1860 sulla vecchia via carovaniera dell'Atlante. Gran parte del palazzo è in rovina e il terremoto del 2023 ha colpito anche la parte restaurata; le sale di ricevimento hanno zellige, stucchi e soffitti di cedro dipinto.",
        "come": "Da Marrakech passando per il passo del Tizi n'Tichka; si visita con una guida locale. Chiedere prima quali sale sono aperte.",
        "quando": "Mattina.",
        "tempo": "1 ora",
        "costo": "Circa 20-50 MAD, 2-5 €, in contanti (dal mio viaggio)",
        "lat": 31.287,
        "lng": -7.235,
        "consiglio": "Il contrasto tra il fango esterno e gli interni decorati è la sorpresa della visita."
      },
      {
        "nome": "Valle dell'Ounila e kasbah di Tamdaght",
        "testo": "La strada che scende da Telouet verso Aït Benhaddou segue il fiume Ounila tra canyon rossi, villaggi in terra cruda e orti a terrazze. A Tamdaght, pochi chilometri sopra il ksar, c'è un'altra kasbah dei Glaoui, in parte crollata.",
        "come": "In auto sulla strada asfaltata tra Telouet e Aït Benhaddou, circa un'ora di guida senza soste.",
        "quando": "Tarda mattinata, sulla strada verso il ksar.",
        "tempo": "1 ora con le soste",
        "costo": "Valle a ingresso libero",
        "lat": 31.0855,
        "lng": -7.146
      },
      {
        "nome": "Ksar di Aït Benhaddou",
        "testo": "Il villaggio fortificato in terra cruda sul fiume Ounila, patrimonio UNESCO dal 1987, set di film da «Lawrence d'Arabia» al «Gladiatore». Si sale alla cima per la vista sulla valle.",
        "come": "Da Telouet in auto; dal villaggio moderno si attraversa il fiume sul ponte pedonale e si sale tra le case.",
        "quando": "Mattina, per la luce migliore sulla facciata e senza il caldo.",
        "tempo": "1-1,5 ore",
        "costo": "Ingresso libero; alcune case chiedono qualche dirham per salire sulle terrazze (dal mio viaggio)",
        "orari": "Sempre accessibile",
        "url": "https://whc.unesco.org/en/list/444",
        "lat": 31.0469,
        "lng": -7.1296
      },
      {
        "nome": "Il ksar dalla riva opposta",
        "testo": "Il ksar si vede per intero dalla riva del villaggio nuovo, sull'altro lato dell'Ounila. Da qui, al tramonto, la facciata in terra battuta si accende di rosso e i granai in cima si stagliano sul cielo.",
        "come": "A piedi dal villaggio nuovo, lungo il fiume, senza attraversare il ponte.",
        "quando": "Tramonto.",
        "tempo": "30 minuti",
        "costo": "Ingresso libero",
        "orari": "Sempre accessibile",
        "lat": 31.0452,
        "lng": -7.131
      },
      {
        "nome": "Kasbah di Taourirt a Ouarzazate",
        "testo": "La kasbah ampliata dai Glaoui nell'Ottocento nel centro di Ouarzazate, dove si incontrano le valli del Draa e del Dadès. Una parte è restaurata e visitabile, con stanze decorate e soffitti di canne; altre parti sono ancora abitate. È stata danneggiata dal terremoto del 2023.",
        "come": "Nel centro di Ouarzazate. Si visita da soli o con una guida all'ingresso.",
        "quando": "Fine pomeriggio, sulla strada verso le valli. Orari sul posto.",
        "tempo": "45 minuti",
        "lat": 30.9201,
        "lng": -6.8994,
        "consiglio": "Gli studi cinematografici della città valgono solo per chi ama il cinema: la kasbah è più interessante."
      },
      {
        "nome": "Atlas Studios",
        "testo": "Gli studi cinematografici alle porte di Ouarzazate, dove sono rimasti in piedi i set di molti film in costume: templi egizi, palazzi e fortezze di gesso e legno. La visita si fa in gruppo con una guida, che racconta quali film sono stati girati in ogni set.",
        "come": "Sulla strada per Marrakech, circa 5 km dal centro di Ouarzazate; in auto o in petit taxi.",
        "quando": "Mattina o tardo pomeriggio. Durante le riprese alcune aree possono essere chiuse.",
        "tempo": "1 ora",
        "lat": 30.9418,
        "lng": -6.9669,
        "consiglio": "Vale soprattutto per chi ama il cinema; chi ha poco tempo sceglie la Kasbah di Taourirt."
      },
      {
        "nome": "Kasbah di Tifoultoute",
        "testo": "Una kasbah dei Glaoui su un'altura sopra il fiume, pochi chilometri a ovest di Ouarzazate, con la vista sulla valle, sui palmeti e sulle montagne dell'Atlante. È meno visitata della Kasbah di Taourirt.",
        "come": "In auto o in taxi da Ouarzazate, circa 10 minuti.",
        "quando": "Tardo pomeriggio, per la luce sulla valle.",
        "tempo": "30 minuti",
        "lat": 30.9266,
        "lng": -6.9904
      },
      {
        "nome": "Oasi di Fint",
        "testo": "Una piccola oasi di palme a sud di Ouarzazate, nascosta tra colline di roccia scura, con un villaggio in terra lungo il fiume. Si gira a piedi tra palme e orti, lontano dai gruppi.",
        "come": "In 4x4 o con una guida da Ouarzazate: l'ultimo tratto è su pista.",
        "quando": "Mattina o tardo pomeriggio, fuori dalle ore più calde.",
        "tempo": "2 ore",
        "costo": "Oasi a ingresso libero",
        "lat": 30.8265,
        "lng": -6.9511
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Partenza da Marrakech, passo del Tizi n'Tichka",
          "Kasbah di Telouet",
          "Pranzo lungo la strada",
          "Ksar di Aït Benhaddou"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Marrakech, passo del Tizi n'Tichka, Kasbah di Telouet, discesa nella valle dell'Ounila con sosta a Tamdaght, tramonto sul ksar dalla riva opposta",
          "Giorno 2: ksar di Aït Benhaddou presto, prima dei gruppi; Atlas Studios, Kasbah di Taourirt e Tifoultoute a Ouarzazate, poi verso Skoura o le valli"
        ]
      }
    ],
    zone: [
      {
        "nome": "Aït Benhaddou",
        "perChi": "chi vuole dormire dentro la valle",
        "testo": "Kasbah-hotel a pochi passi dal ksar, semplici e tranquilli. Si vedono il tramonto e il ksar la mattina presto, prima che arrivino i pullman da Marrakech.",
        "fascia": "35-90 €"
      },
      {
        "nome": "Ouarzazate",
        "perChi": "chi vuole più servizi",
        "testo": "Città vicina, a circa 30 km, con hotel di tutte le fasce, ristoranti, bancomat e l'aeroporto. Comoda per gli studi cinematografici e la Kasbah di Taourirt.",
        "fascia": "45-130 €"
      },
      {
        "nome": "Valle dell'Ounila",
        "perChi": "chi cerca silenzio e paesaggio",
        "testo": "Guesthouse in kasbah restaurate nei villaggi sopra il ksar, verso Tamdaght. Pochi servizi intorno: la cena si prende quasi sempre dove si dorme."
      }
    ],
    sapori: [
      {
        "nome": "Tajine con mandorle",
        "testo": "Agnello con prugne e mandorle, nei ristoranti attorno al ksar."
      },
      {
        "nome": "Pane berbero",
        "testo": "Cotto nei forni a legna dei villaggi."
      },
      {
        "nome": "Datteri della valle del Draa",
        "testo": "Dolci e morbidi, in vendita lungo la strada."
      },
      {
        "nome": "Tè alla menta",
        "testo": "Servito ovunque come benvenuto."
      }
    ],
    attenzioni: [
      "Il passo del Tizi n'Tichka è tortuoso e d'inverno può esserci neve o ghiaccio.",
      "Le guide a Aït Benhaddou chiedono tariffe a persona: concordare prima.",
      "Dimenticare di ricaricare i power bank prima della notte nel deserto: ai campi non ci sono prese."
    ],
    gite: [
      {
        "nome": "Skoura e la Kasbah Amridil",
        "distanza": "circa 70 km, 1 ora e 20",
        "come": "In auto sulla strada per le valli, oltre Ouarzazate.",
        "testo": "Un grande palmeto disseminato di kasbah in terra, tra cui la Kasbah Amridil, una delle meglio conservate del sud, visitabile dentro con le stanze, le terrazze e gli attrezzi di un tempo."
      },
      {
        "nome": "Gole del Dadès",
        "distanza": "circa 130 km da Ouarzazate, 2 ore e mezza",
        "come": "In auto verso est, passando per Skoura e Kelaat M'Gouna; è la strada per Merzouga.",
        "testo": "Una valle di villaggi berberi e rocce rosse modellate dal vento, che si chiude in una gola percorsa da una strada a tornanti. A Kelaat M'Gouna, lungo la via, a maggio si fa la festa delle rose."
      }
    ],
    faq: [
      {
        "domanda": "Si paga per entrare nel ksar di Aït Benhaddou?",
        "risposta": "No, si entra liberamente. Alcune famiglie che vivono ancora nel ksar chiedono qualche dirham per salire sulle loro terrazze, e le guide hanno tariffe da concordare prima."
      },
      {
        "domanda": "Quanto tempo serve per visitare Aït Benhaddou?",
        "risposta": "Un'ora o un'ora e mezza per salire tra le case fino al granaio in cima. Con Telouet e il passo del Tizi n'Tichka, partendo da Marrakech, serve una giornata intera."
      },
      {
        "domanda": "Si può fare in giornata da Marrakech?",
        "risposta": "Sì, ma sono 3-4 ore di curve per tratta sul passo del Tizi n'Tichka. Se il viaggio prosegue verso il deserto conviene dormire qui o a Ouarzazate."
      },
      {
        "domanda": "Meglio dormire ad Aït Benhaddou o a Ouarzazate?",
        "risposta": "Ad Aït Benhaddou si vedono il ksar al tramonto e la mattina presto senza gruppi. Ouarzazate ha più hotel, ristoranti e l'aeroporto, ed è il punto di partenza per le valli."
      },
      {
        "domanda": "Quali film sono stati girati ad Aït Benhaddou?",
        "risposta": "Tra i più noti «Lawrence d'Arabia», «Il Gladiatore» e alcune scene di «Game of Thrones». Molti altri set sono agli Atlas Studios di Ouarzazate."
      },
      {
        "domanda": "Il terremoto del 2023 ha danneggiato i monumenti?",
        "risposta": "Sì, soprattutto la Kasbah di Telouet e quella di Taourirt, dove alcune sale possono essere chiuse. Conviene chiedere sul posto quali parti si visitano."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: [],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'Il ksar fortificato di Aït Benhaddou, Patrimonio UNESCO, Marocco',
    immagine: '/images/marocco/ksar-ait-benhaddou.jpg',
  },
  {
    slug: 'merzouga',
    paeseSlug: 'marocco',
    ordine: 3,
    nome: 'Gole di Todra e Merzouga',
    tipologia: ['deserto', 'natura'],
    giorniConsigliati: '2 giorni, 1 notte nel deserto',
    visitataPersonalmente: true,
    introduzione: 'Le Gole di Todra lungo il tragitto, poi una notte a Erg Chebbi con il cammello, il quad e un cielo stellato senza paragoni.',
    percheAndarci: 'È l\'ingresso nel Sahara e uno dei momenti più belli del viaggio: il cielo stellato del deserto, lontano da ogni luce artificiale.',
    cosaVedere: ['Le Gole di Todra', 'Le dune di Erg Chebbi'],
    cosaFare: [
      'Visita alle Gole di Todra (30 minuti)',
      'Notte nel deserto a Erg Chebbi (vedi la scheda esperienza dedicata)',
      'Giro in cammello al tramonto e all\'alba',
      'Quad nel deserto (vedi la scheda esperienza dedicata)',
    ],
    doveDormire:
      'Abbiamo dormito al Camp La Source, un campo tendato ai piedi delle dune di Erg Chebbi: tende ampie e curate, una gestione familiare descritta come molto accogliente e il cielo stellato lontano da ogni luce artificiale.\n\nEconomiche: Hostel La Liberte Merzouga, Merzouga Camp and Hostel · fascia media: Auberge La Khaima, Nomad Palace Camp · lux (non eccessiva): Merzouga Luxury Desert Camp, Sahara Desert Luxury Camp.',
    doveMangiare: 'Cena al campo tendato; allergie e intolleranze si possono segnalare in anticipo.',
    comeArrivare: 'Circa 3h da Aït Benhaddou per le Gole di Todra, poi circa 3h per Erg Chebbi. Da Fès sono circa 460 km, 8 ore di strada attraverso il Medio Atlante e la valle dello Ziz; da Errachidia, dove c\'è l\'aeroporto più vicino, circa 125 km e 2 ore. I bus Supratours collegano Merzouga con Fès e Marrakech, con partenze serali. La strada è asfaltata fino al villaggio; l\'ultimo tratto verso i campi si fa in 4x4 o in cammello, e l\'auto si lascia all\'auberge.',
    comeSpostarsi: 'Cammello e quad nel deserto.',
    periodoMigliore: 'inizio maggio, notti ancora fresche',
    costi: 'Quad 350 MAD a persona. Budget giornaliero a persona, indicativo: basso 40-60 € (auberge a Hassilabied o campo semplice con cammello e cena); medio 90-140 € (campo di fascia media con cena e colazione, quad, giro in 4x4); alto da 200 € in su (campo di lusso con bagno in tenda e trasferimenti privati).',
    erroriDaEvitare: ['Entrare nel deserto senza turbante o pashmina: conviene comprarli prima al mercato locale, servono contro la sabbia e il freddo della notte', 'Arrivare a Merzouga senza scorte di alcolici e snack: nel deserto se ne trovano pochi'],
    miaEsperienza:
      'Il cielo stellato di notte, lontano da ogni luce artificiale, è stato uno dei momenti più belli del viaggio. Il giro in cammello all\'alba, con le dune che cambiavano colore alla luce del sole, ha chiuso bene quella notte.',
    // GUIDA-START
    luoghi: [
      {
        "nome": "Gole di Todra",
        "testo": "Un canyon nell'Alto Atlante: negli ultimi 600 metri le pareti lisce salgono fino a circa 160 metri e il fondo si stringe fino a una decina di metri. Si cammina sul fondo accanto al ruscello.",
        "come": "In auto sulla strada verso Merzouga; ci si ferma in un piazzale e si cammina.",
        "quando": "Mattina, prima dei gruppi.",
        "tempo": "30 minuti",
        "costo": "Ingresso libero (dal mio viaggio)",
        "orari": "Sempre accessibile",
        "lat": 31.5876,
        "lng": -5.5919
      },
      {
        "nome": "Palmeraie di Tinghir",
        "testo": "La lunga oasi di palme, olivi e orti lungo il fiume Todgha, poco prima delle gole. Dal belvedere sulla strada si vedono i villaggi in terra cruda e il vecchio ksar di Tinghir sopra i campi.",
        "come": "Belvedere lungo la strada per le gole; per camminare tra i campi conviene una guida locale.",
        "quando": "Mattina, prima delle gole.",
        "tempo": "20 minuti al belvedere, 1-2 ore a piedi",
        "costo": "Ingresso libero",
        "lat": 31.5454,
        "lng": -5.5718
      },
      {
        "nome": "Erg Chebbi e la notte nel deserto",
        "testo": "Le dune alte fino a circa 150 metri, lunghe una trentina di chilometri, vicino a Merzouga. Si sale in cammello al campo tendato, si cena, si dorme sotto un cielo senza luci e si torna all'alba.",
        "come": "Il cammello parte dal villaggio verso il campo tendato.",
        "quando": "Tramonto e alba; la stagione migliore va da ottobre ad aprile.",
        "tempo": "Una notte",
        "lat": 31.1382,
        "lng": -3.9708,
        "consiglio": "Portare un turbante o una pashmina per sabbia e freddo notturno, e caricare il telefono prima."
      },
      {
        "nome": "La grande duna",
        "testo": "La duna più alta dell'Erg Chebbi, circa 150 metri, a sud di Merzouga. La salita a piedi nella sabbia è faticosa, ma dalla cresta si vede tutto l'erg e il confine netto con l'hamada, il deserto di pietra.",
        "come": "A piedi dal campo o dal villaggio, oppure in cammello fino alla base.",
        "quando": "All'alba o al tramonto; d'estate evitare le ore centrali.",
        "tempo": "1-2 ore andata e ritorno",
        "costo": "Ingresso libero",
        "lat": 31.0777,
        "lng": -3.9924,
        "consiglio": "Si sale scalzi o con scarpe chiuse: i sandali si riempiono di sabbia, e a mezzogiorno la sabbia scotta."
      },
      {
        "nome": "Quad nel deserto",
        "testo": "Un giro in quad tra le dune e i villaggi vicino a Merzouga, in gruppo con una guida.",
        "come": "Prenotare in hotel o al campo.",
        "quando": "Mattina o tardo pomeriggio.",
        "tempo": "1-2 ore",
        "costo": "350 MAD a persona, circa 32 € (dal mio viaggio)",
        "lat": 31.0999,
        "lng": -4.0141
      },
      {
        "nome": "Hassilabied",
        "testo": "Il villaggio al margine nord dell'Erg Chebbi, con le auberge costruite a ridosso delle dune. È più tranquillo di Merzouga e comodo per partire in cammello verso i campi.",
        "come": "Su strada asfaltata, pochi chilometri a nord di Merzouga.",
        "quando": "Pomeriggio, prima di partire per il campo.",
        "tempo": "Mezz'ora, oppure una notte in auberge",
        "lat": 31.1383,
        "lng": -4.0259
      },
      {
        "nome": "Khamlia e la musica gnawa",
        "testo": "Un villaggio al margine dell'Erg Chebbi legato alla musica gnawa: nelle case della musica suonano tamburi e qraqeb, le nacchere di ferro, e servono il tè. D'estate ospita un festival gnawa di tre notti.",
        "come": "In auto o in 4x4 da Merzouga. Spesso è una tappa dei giri in jeep intorno all'Erg Chebbi.",
        "quando": "Pomeriggio, prima di partire per il campo nel deserto.",
        "tempo": "1 ora",
        "costo": "Offerta libera per i musicisti",
        "lat": 31.0351,
        "lng": -4.0073,
        "consiglio": "Lasciare un'offerta o comprare un CD: è il modo in cui il gruppo vive."
      },
      {
        "nome": "Lago Dayet Srji",
        "testo": "Un lago stagionale a ovest di Merzouga che si riempie dopo gli inverni piovosi e attira fenicotteri e altri uccelli migratori. Negli anni secchi resta una distesa d'argilla.",
        "come": "In 4x4 o in quad da Merzouga, spesso dentro il giro intorno all'Erg Chebbi.",
        "quando": "Fine inverno e primavera, dopo le piogge.",
        "tempo": "30 minuti",
        "costo": "Ingresso libero",
        "lat": 31.0958,
        "lng": -4.054
      },
      {
        "nome": "Souk di Rissani",
        "testo": "Rissani è la cittadina all'ingresso del Tafilalet, culla della dinastia alawita che regna ancora oggi sul Marocco. Il suo souk è uno dei mercati più vivi del sud: spezie, datteri, tessuti e, nei giorni di mercato, il recinto degli asini e il mercato del bestiame.",
        "come": "In auto da Merzouga, circa 40 minuti. Al mercato degli animali si va presto.",
        "quando": "Martedì, giovedì o domenica mattina.",
        "tempo": "1-2 ore",
        "costo": "Ingresso libero",
        "orari": "Giorni di mercato martedì, giovedì e domenica, dal mattino al primo pomeriggio; negli altri giorni è aperta solo una parte delle botteghe",
        "lat": 31.281,
        "lng": -4.2662
      },
      {
        "nome": "Mausoleo di Moulay Ali Cherif e Sijilmassa",
        "testo": "Il mausoleo dell'antenato della dinastia alawita, alle porte di Rissani: il santuario è riservato ai musulmani, ma dall'esterno si vedono i cortili e le porte decorate. Poco lontano ci sono le rovine di Sijilmassa, la città carovaniera fondata nell'VIII secolo e per secoli porta del commercio dell'oro attraverso il Sahara.",
        "come": "Pochi minuti in auto dal centro di Rissani. Delle mura di Sijilmassa restano cumuli di terra: per capirle serve una guida.",
        "quando": "Mattina, insieme al souk.",
        "tempo": "1 ora",
        "lat": 31.2796,
        "lng": -4.253
      }
    ],
    programmi: [
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Gole di Todra, poi trasferimento a Merzouga, cammello al tramonto, notte nel campo",
          "Giorno 2: alba sulle dune, rientro"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: palmeraie di Tinghir e Gole di Todra, arrivo a Merzouga o Hassilabied, notte in auberge",
          "Giorno 2: souk di Rissani (martedì, giovedì o domenica) e mausoleo di Moulay Ali Cherif, pomeriggio a Khamlia, cammello al tramonto e notte nel campo",
          "Giorno 3: alba sulla grande duna, quad o giro in 4x4 con il lago Dayet Srji, partenza"
        ]
      }
    ],
    zone: [
      {
        "nome": "Campo tendato a Erg Chebbi",
        "perChi": "chi vuole la notte nel deserto",
        "testo": "Tende semplici o più comode, con cena e colazione. Poca elettricità.",
        "fascia": "80-160 €"
      },
      {
        "nome": "Hotel a Merzouga",
        "perChi": "chi preferisce una camera",
        "testo": "Alberghi e kasbah con piscina, a pochi minuti dalle dune."
      },
      {
        "nome": "Hassilabied",
        "perChi": "chi vuole le dune davanti alla finestra",
        "testo": "Auberge in terra a ridosso dell'erg, più tranquille del villaggio di Merzouga; molte organizzano cammello e campo per la notte."
      },
      {
        "nome": "Rissani ed Erfoud",
        "perChi": "chi arriva tardi o cerca prezzi più bassi",
        "testo": "Cittadine con hotel, banche e mercati, a 40-50 minuti dalle dune. Comode come tappa, ma il deserto si vede solo andandoci."
      }
    ],
    sapori: [
      {
        "nome": "Pane del deserto (madfouna)",
        "testo": "Un pane ripieno di carne e cipolle cotto sotto la sabbia."
      },
      {
        "nome": "Tajine di cammello",
        "testo": "In alcuni campi lo servono su richiesta."
      },
      {
        "nome": "Tè al berbero",
        "testo": "Con menta e spezie, nei campi."
      },
      {
        "nome": "Datteri",
        "testo": "Dolci e secchi, dalla valle del Ziz."
      }
    ],
    attenzioni: [
      "Entrare nel deserto senza turbante o pashmina: conviene comprarli prima al mercato, servono contro sabbia e freddo.",
      "Arrivare a Merzouga senza scorte di alcolici e snack: nel deserto se ne trovano pochi.",
      "Le notti sono fredde anche in primavera: portare strati caldi.",
      "Verificare quanto costano cammello e quad prima di firmare: i prezzi variano."
    ],
    gite: [
      {
        "nome": "Erfoud",
        "distanza": "circa 50 km, 50 minuti",
        "come": "In auto o grand taxi verso nord.",
        "testo": "La cittadina dei fossili: nei laboratori si tagliano e lucidano lastre di pietra piene di ammoniti e ortoceri, che diventano tavoli, lavabi e souvenir. In autunno ospita la festa dei datteri."
      },
      {
        "nome": "Gole del Dadès",
        "distanza": "circa 70 km da Tinghir, 1 ora e mezza",
        "come": "In auto verso ovest da Tinghir, sulla strada per Ouarzazate.",
        "testo": "Una valle più ampia e verde di quella del Todra, con villaggi berberi, rocce rosse modellate dal vento e una strada a tornanti che sale nella gola. Si abbina bene a Todra per chi arriva da Ouarzazate."
      }
    ],
    faq: [
      {
        "domanda": "Quanto dura il giro in cammello fino al campo?",
        "risposta": "In genere un'ora o poco più all'andata, al tramonto, e altrettanto al ritorno all'alba. Il cammello di solito è incluso nella notte al campo."
      },
      {
        "domanda": "Fa freddo di notte nel deserto?",
        "risposta": "Sì, anche in primavera. Da novembre a febbraio le notti possono avvicinarsi a zero gradi: servono pile, giacca e un turbante o una pashmina."
      },
      {
        "domanda": "Qual è il periodo migliore per Merzouga?",
        "risposta": "Da ottobre ad aprile, con giornate miti. A luglio e agosto di giorno si superano spesso i 40 gradi; a inizio maggio le notti sono ancora fresche."
      },
      {
        "domanda": "Nei campi ci sono bagni ed elettricità?",
        "risposta": "Dipende dalla categoria: i campi di fascia alta hanno il bagno in tenda, quelli semplici bagni comuni. Le prese sono poche o assenti, quindi conviene arrivare con i power bank carichi."
      },
      {
        "domanda": "Meglio il quad o il cammello?",
        "risposta": "Il cammello è il modo classico per arrivare al campo; il quad, 350 MAD a persona, è un'aggiunta di una o due ore tra le dune. Chi ha la patente può chiedere una moto, da prenotare qualche giorno prima."
      },
      {
        "domanda": "Si può arrivare a Merzouga senza un tour organizzato?",
        "risposta": "Sì: la strada è asfaltata fino al villaggio e ci sono i bus Supratours. Quasi tutte le auberge e i campi organizzano cammello e trasferimento alle dune."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: ['notte-deserto-erg-chebbi', 'gole-todra', 'quad-deserto-merzouga'],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'Una guida con il turbante conduce un dromedario sulla sabbia arancione delle dune di Merzouga',
    immagine: '/images/marocco/merzouga-guida-dromedario-riccardo.jpg',
  },
  {
    slug: 'agdz',
    paeseSlug: 'marocco',
    ordine: 4,
    nome: 'Agdz e la valle del Draa',
    tipologia: ['kasbah', 'natura'],
    giorniConsigliati: '1 giorno',
    visitataPersonalmente: true,
    introduzione: 'La valle del Draa e la Kasbah di Tamnougalt, una delle meglio conservate della zona.',
    percheAndarci: 'Una tappa più tranquilla fra il deserto e la costa, con una delle kasbah meglio conservate del Marocco.',
    cosaVedere: ['La Kasbah di Tamnougalt'],
    cosaFare: ['Visita alla Kasbah di Tamnougalt', 'Tempo libero in piscina'],
    doveDormire:
      'Abbiamo passato una notte alla Kasbah Trane, lungo la valle del Draa, ed era bella: zona tranquilla e buon punto d\'appoggio per la vicina Kasbah di Tamnougalt. Recensioni con questo nome esatto non ne ho trovate.\n\nEconomiche: Kasbah Maktob Tamnougalt, Guest House Jardin de Tamnougalt · fascia media: Maison d\'Hôtes Kasbah Azul, Dar Jnane - La Maison Du Jardin · lux (non eccessiva): Hotel and Restaurant Kasbah Draa, Kasbah Kissane.',
    doveMangiare: 'Cena in hotel.',
    comeArrivare: "Circa 4h da Merzouga: sono circa 300 km, con l'ultimo tratto nella valle del Draa tra i palmeti. Agdz è a circa 65 km a sud di Ouarzazate e a circa 92 km a nord di Zagora, sulla strada che scende verso il deserto. Per proseguire verso la costa, Taliouine è a circa 173 km, due ore e mezza di guida. Conviene viaggiare di giorno, con un'auto con autista o a noleggio.",
    comeSpostarsi: 'A piedi nella kasbah.',
    periodoMigliore: 'sera, per la visita alla Kasbah di Tamnougalt',
    costi: "Kasbah di Tamnougalt 20 MAD a persona + 200 MAD di mancia per la guida locale. Budget giornaliero a persona, indicativo: basso 35-50 € (guesthouse semplice, pasti in paese); medio 70-110 € (kasbah-hotel con piscina e cena inclusa, guida locale); alto 150 € e oltre (kasbah di fascia alta, auto con autista).",
    erroriDaEvitare: [],
    miaEsperienza:
      'Dopo il deserto, Agdz è arrivata al momento giusto per rifiatare, e la Kasbah di Tamnougalt mi ha ricordato quanto valga la pena uscire dagli itinerari più battuti.',
    // GUIDA-START
    luoghi: [
      {
        "nome": "Kasbah di Tamnougalt",
        "testo": "Una kasbah fortificata nella valle del Draa, abitata da famiglie berbere. Si visita con una guida locale che spiega le stanze e la vita del villaggio.",
        "come": "In auto lungo la valle del Draa.",
        "quando": "Sera, per la luce sulle mura di fango.",
        "tempo": "1 ora",
        "costo": "20 MAD a persona più circa 200 MAD di mancia per la guida (dal mio viaggio)",
        "lat": 30.67515,
        "lng": -6.38808
      },
      {
        "nome": "Valle del Draa",
        "testo": "La lunga valle di palmeti lungo il fiume, con kasbah e villaggi di fango.",
        "come": "In auto lungo la strada principale.",
        "quando": "Pomeriggio.",
        "tempo": "Mezza giornata",
        "consiglio": "Tamnougalt è un buon motivo per uscire dagli itinerari più battuti."
      },
      {
        "nome": "Zagora e il cartello «Tombouctou 52 giorni»",
        "testo": "Il capoluogo della valle del Draa. All'uscita c'è il murale che ha preso il posto del vecchio cartello «Tombouctou 52 jours», il tempo che serviva alle carovane per arrivare a Timbuctù. Poco più a sud c'è Tamegroute, con la biblioteca della zawiya e le ceramiche smaltate.",
        "come": "Da Agdz verso sud lungo la valle. Tamegroute è poco più avanti.",
        "quando": "Mattina per Tamegroute e i laboratori dei vasai.",
        "tempo": "Mezza giornata",
        "consiglio": "Nella biblioteca di Tamegroute i libri si possono guardare solo sul posto; i forni dei vasai valgono più delle piccole dune della zona.",
        "lat": 30.33056,
        "lng": -5.83806
      },
      {
        "nome": "Jebel Kissane",
        "testo": "La montagna che chiude la valle a est di Agdz, alta circa 1.500 metri. Il nome in arabo vuol dire «bicchieri», perché le sue cime ricordano i bicchieri del tè accanto alla teiera. Si vede da tutto il paese e cambia colore al tramonto.",
        "come": "Si guarda dalla strada e dalle terrazze delle kasbah; la salita si fa solo con una guida locale.",
        "quando": "Al tramonto, dalla terrazza dell'hotel.",
        "tempo": "Pochi minuti per guardarla, una giornata per salirci",
        "lat": 30.7028,
        "lng": -6.32806
      },
      {
        "nome": "Kasbah del Caid Ali",
        "testo": "La kasbah di terra cruda ai margini del palmeto di Agdz, antica residenza del caid che governava questa parte del Draa. Dentro c'è un labirinto di stanze, cortili e scale fino alla terrazza sul palmeto.",
        "come": "Pochi minuti in auto dal centro di Agdz. Di solito la mostra un custode o un membro della famiglia: chiedere il prezzo prima di entrare.",
        "quando": "Pomeriggio, quando il sole non picchia sulle terrazze.",
        "tempo": "45 minuti",
        "lat": 30.71286,
        "lng": -6.44502
      },
      {
        "nome": "Palmeto di Agdz e souk del giovedì",
        "testo": "Il palmeto lungo il Draa, attraversato dalle seguia, i canali d'irrigazione che portano l'acqua agli orti sotto le palme. Il giovedì in paese c'è il souk settimanale, un mercato per la gente della valle più che per i turisti: il nome stesso di Agdz in tamazight vuol dire «mercato».",
        "come": "A piedi dal centro, meglio con una guida locale per non perdersi tra i sentieri.",
        "quando": "Mattina presto, il giovedì per il souk.",
        "tempo": "1-2 ore",
        "lat": 30.69778,
        "lng": -6.44972
      },
      {
        "nome": "Tamegroute",
        "testo": "Il villaggio a circa 20 km a sud di Zagora, sull'antica via delle carovane per Timbuctù. La zawiya Naciria custodisce una biblioteca di circa 4.000 manoscritti di matematica, astronomia e medicina, i più antichi dell'XI secolo, su pergamena di pelle di gazzella. Nei laboratori dei vasai si vede cuocere la ceramica smaltata di verde nei forni alimentati con le palme.",
        "come": "In auto da Zagora, circa mezz'ora verso sud. La biblioteca si visita con il custode; i laboratori sono in paese.",
        "quando": "Mattina.",
        "tempo": "1,5 ore",
        "consiglio": "Le donne entrano nella biblioteca con le spalle coperte; non si fotografano i manoscritti senza chiedere.",
        "lat": 30.26191,
        "lng": -5.67951
      },
      {
        "nome": "Ksar Tissergate",
        "testo": "Un villaggio fortificato di terra alle porte di Zagora, ancora abitato da alcune famiglie. Dentro c'è il Museo delle arti e tradizioni della valle del Draa, su tre piani, con abiti, gioielli, utensili di casa e attrezzi agricoli.",
        "come": "In auto, pochi chilometri a nord di Zagora sulla strada da Agdz.",
        "quando": "Sulla strada per Zagora, a metà mattina.",
        "tempo": "1 ora",
        "lat": 30.39633,
        "lng": -5.85869
      },
      {
        "nome": "Dune di Tinfou",
        "testo": "Un piccolo gruppo di dune dorate oltre Tamegroute, le più vicine a Zagora. Sono poche e piccole rispetto a Erg Chebbi o Erg Chigaga: valgono una sosta per chi non va nel deserto vero.",
        "come": "In auto, pochi chilometri dopo Tamegroute.",
        "quando": "Tardo pomeriggio.",
        "tempo": "30-45 minuti",
        "consiglio": "Dopo Merzouga si possono saltare senza rimpianti.",
        "lat": 30.24093,
        "lng": -5.60114
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Partenza da Merzouga",
          "Pranzo in strada",
          "Kasbah di Tamnougalt",
          "Tempo libero in piscina"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: arrivo ad Agdz, piscina e Kasbah di Tamnougalt al tramonto",
          "Giorno 2: palmeto e Kasbah del Caid Ali la mattina, poi verso sud: Ksar Tissergate, Zagora e Tamegroute"
        ]
      }
    ],
    zone: [
      {
        "nome": "Agdz",
        "perChi": "chi vuole una pausa dopo il deserto",
        "testo": "Piccola cittadina con kasbah-hotel e piscina, tranquilla e senza turisti."
      },
      {
        "nome": "Tamnougalt",
        "perChi": "chi vuole dormire dentro una kasbah",
        "testo": "Guesthouse e kasbah restaurate a pochi minuti da Agdz, di fronte al palmeto e al Jebel Kissane. Si dorme in camere di terra cruda, fresche anche d'estate."
      },
      {
        "nome": "Zagora",
        "perChi": "chi vuole più servizi",
        "testo": "Città più grande a sud, con hotel e partenze per il deserto."
      }
    ],
    sapori: [
      {
        "nome": "Datteri del Draa",
        "testo": "Il prodotto dei palmeti della valle."
      },
      {
        "nome": "Tajine di verdure",
        "testo": "Con zucchine, carote e zafferano, in hotel e ristoranti."
      },
      {
        "nome": "Pane berbero",
        "testo": "Cotto in forno comune."
      },
      {
        "nome": "Tè alla menta",
        "testo": "Con ospitalità."
      }
    ],
    attenzioni: [
      "Controllare quanto chiede la guida locale prima della visita: la mancia è concordata.",
      "Il caldo è forte in estate.",
      "Il territorio è molto isolato: portare contanti."
    ],
    gite: [
      {
        "nome": "Zagora e Tamegroute",
        "distanza": "circa 92 km fino a Zagora, poi altri 20 km",
        "come": "In auto verso sud lungo la valle del Draa",
        "testo": "La valle si allarga tra palmeti e ksar fino a Zagora, poi la biblioteca dei manoscritti e i vasai di Tamegroute. Si torna ad Agdz in serata."
      },
      {
        "nome": "Ouarzazate",
        "distanza": "circa 65 km",
        "come": "In auto verso nord, oltre il passo",
        "testo": "La città degli studi cinematografici e della Kasbah di Taourirt, utile anche come tappa di passaggio verso Aït Benhaddou e Marrakech."
      }
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono ad Agdz?",
        "risposta": "Una notte basta per la piscina e la Kasbah di Tamnougalt. Con due giorni si aggiungono il palmeto e la discesa verso Zagora e Tamegroute."
      },
      {
        "domanda": "Quanto costa visitare la Kasbah di Tamnougalt?",
        "risposta": "20 MAD a persona per l'ingresso, più la mancia alla guida locale: noi abbiamo dato 200 MAD. Conviene concordarla prima."
      },
      {
        "domanda": "Agdz è una buona tappa tra Merzouga e la costa?",
        "risposta": "Sì: spezza le circa quattro ore da Merzouga e il giorno dopo si riparte per Taliouine e Agadir. In una sera si vede l'essenziale."
      },
      {
        "domanda": "Quando fa troppo caldo nella valle del Draa?",
        "risposta": "Da giugno ad agosto le giornate sono molto calde. Primavera e autunno sono i periodi più comodi, e le visite vanno fatte la mattina o la sera."
      },
      {
        "domanda": "Servono contanti?",
        "risposta": "Sì: la zona è isolata e le carte non si usano quasi da nessuna parte fuori dagli hotel. Ingressi, mance e souk si pagano in dirham."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: [],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'La Kasbah di Tamnougalt nella valle del Draa, Marocco',
    immagine: '/images/marocco/kasbah-tamnougalt.jpg',
  },
  {
    slug: 'agadir',
    paeseSlug: 'marocco',
    ordine: 5,
    nome: 'Agadir e Taghazout',
    tipologia: ['mare', 'surf'],
    giorniConsigliati: '2 giorni',
    visitataPersonalmente: true,
    introduzione: 'Taliouine, la capitale marocchina dello zafferano, e una lezione di surf a Taghazout, uno dei villaggi più noti del surf in Marocco.',
    percheAndarci: 'La costa dopo giorni di deserto e kasbah, con una tappa golosa a Taliouine lungo la strada.',
    cosaVedere: ['La città vecchia di Taliouine', 'Il centro storico di Taroudant'],
    cosaFare: [
      'Acquisto di zafferano a Taliouine',
      'Yoga al tramonto con Khalid',
      'Lezione di surf a Taghazout (vedi la scheda esperienza dedicata)',
    ],
    doveDormire:
      'Abbiamo passato una notte all\'Hotel Oasis, comodo perché vicino al mare e ai ristoranti. Le recensioni online sono contrastanti: buone la posizione e la colazione a buffet, meno la manutenzione delle camere, che diversi ospiti descrivono come datate.\n\nEconomiche: Hotel Sindibad Agadir, Résidence IGOUDAR · fascia media: Riad Dar Maktoub, Hôtel Riad Salam Agadir · lux (non eccessiva): Sofitel Agadir Thalassa Sea & Spa, Hotel Riu Palace Tikida Agadir.',
    doveMangiare: 'Les Blancs (terrazza vista mare, cucina spagnola e mediterranea); pranzo a Taghazout dopo il surf.',
    usciteSerali: 'LOFT, narghilè e birre, atmosfera da discoteca araba.',
    comeArrivare: "Circa 2h30 da Agdz per Taliouine, poi circa 3h per Agadir: in tutto sono circa 360 km, con la sosta a Taroudant per il pranzo. Da Agadir a Taghazout c'è mezz'ora di strada lungo la costa, e da Taghazout a Essaouira circa due ore e mezza per 152 km. L'aeroporto di Agadir Al Massira ha voli diretti dall'Europa, e i bus collegano la città con Marrakech ed Essaouira.",
    comeSpostarsi: 'Van privato, a piedi a Taghazout.',
    periodoMigliore: 'inizio maggio, buone condizioni per iniziare a surfare',
    costi: "Lezione di surf 250 MAD a persona (docce 10 MAD). Budget giornaliero a persona, indicativo: basso 40-60 € (guesthouse o ostello del surf a Taghazout, pesce al porto); medio 80-130 € (hotel sul lungomare, ristoranti, una lezione di surf); alto 200 € e oltre (resort di Taghazout Bay, cene in terrazza, auto con autista).",
    erroriDaEvitare: ['Comprare lo zafferano nei negozi lungo la strada pensati per i turisti di passaggio: a Taliouine conviene andare solo nei posti consigliati dalla guida'],
    miaEsperienza:
      'Una mattinata diversa dal resto del viaggio: dopo giorni di deserto e kasbah, il surf a Taghazout è stato un tuffo, anche in senso letterale, in tutt\'altro mondo. In acqua è andata male, ma non sono un surfista provetto: ci ho provato anche a Bali, in Sri Lanka e in Costa Rica, con lo stesso risultato.',
    // GUIDA-START
    luoghi: [
      {
        "nome": "Taliouine e lo zafferano",
        "testo": "Il paese famoso per lo zafferano, tra i principali esportatori al mondo. In autunno, di solito a novembre, si tiene il festival internazionale dello zafferano.",
        "come": "In auto da Agdz, sulla strada verso Taroudant.",
        "quando": "Autunno, nella stagione della fioritura.",
        "tempo": "1 ora",
        "consiglio": "Comprare lo zafferano nelle cooperative e nei posti consigliati, non nei negozi per turisti di passaggio.",
        "lat": 30.53278,
        "lng": -7.92556
      },
      {
        "nome": "Taghazout e il surf",
        "testo": "Il villaggio di pescatori a circa 19 km a nord di Agadir diventato una delle mete del surf del Marocco, con scuole per principianti; poco a nord c'è Anchor Point, con le sue lunghe onde destre.",
        "come": "Da Agadir in taxi o bus; scuole e noleggio sul posto.",
        "quando": "Le condizioni migliori vanno da settembre ad aprile; per i principianti contano le scuole e il giorno.",
        "tempo": "Mezza giornata",
        "costo": "Lezione 250 MAD a persona, docce 10 MAD (dal mio viaggio)",
        "consiglio": "Fermarsi a pranzo a Taghazout dopo la lezione.",
        "lat": 30.54472,
        "lng": -9.70913
      },
      {
        "nome": "Taroudant",
        "testo": "Una cittadina dentro mura di terra lunghe tra i 6 e gli 8 km, con bastioni e nove porte ancora in uso. Ha due souq vicino alle piazze principali, molto meno turistici di quelli di Marrakech, e si gira bene in calesse lungo le mura.",
        "come": "Da Taliouine in auto, verso Agadir.",
        "quando": "Pomeriggio.",
        "tempo": "1-2 ore",
        "lat": 30.471,
        "lng": -8.8806
      },
      {
        "nome": "Kasbah di Agadir Oufella",
        "testo": "Le mura della vecchia kasbah sulla collina sopra il porto, distrutta dal terremoto del 1960 insieme alla città vecchia che racchiudeva. Dall'alto si vede tutta la baia.",
        "come": "In taxi oppure con la cabinovia in servizio dal 2022, che sale per circa 1,7 km dal ponte di Tildi.",
        "quando": "Tramonto, con la luce sulla baia.",
        "tempo": "1 ora",
        "consiglio": "Salire in cabinovia e scendere in taxi o a piedi, guardando il porto dei pescherecci.",
        "lat": 30.42944,
        "lng": -9.62417
      },
      {
        "nome": "Souk El Had",
        "testo": "Il grande mercato coperto di Agadir, dentro mura con molte porte: frutta, spezie, olio d'argan, ceramiche e vestiti, con molti più marocchini che turisti. È il posto giusto per comprare argan e amlou a prezzi normali.",
        "come": "In taxi dal lungomare.",
        "quando": "Mattina. Chiuso il lunedì; aperto di solito dalle 9 alle 18 (2026), ma i singoli banchi hanno orari propri.",
        "tempo": "1,5-2 ore",
        "consiglio": "Le bancarelle di frutta e verdura sono la parte più viva.",
        "orari": "Di solito 9-18, chiuso il lunedì; i singoli banchi hanno orari propri",
        "lat": 30.41251,
        "lng": -9.57975
      },
      {
        "nome": "Spiaggia e Corniche di Agadir",
        "testo": "La baia sabbiosa di Agadir corre per oltre 10 km, con una passeggiata a mare di circa 9 km tra la marina e la zona degli hotel. È una spiaggia larga e riparata, buona per camminare e fare il bagno, molto più tranquilla delle spiagge del surf a nord.",
        "come": "A piedi dagli hotel del lungomare; petit taxi dal centro.",
        "quando": "Al tramonto, quando la Corniche si riempie di famiglie.",
        "tempo": "1-2 ore",
        "costo": "Gratis",
        "lat": 30.39761,
        "lng": -9.60014
      },
      {
        "nome": "Marina di Agadir",
        "testo": "Il porto turistico ai piedi della collina della kasbah, con yacht, caffè, ristoranti e negozi. È il punto più curato del lungomare e il posto più comodo per una cena guardando le barche.",
        "come": "A piedi lungo la Corniche, all'estremità nord della spiaggia.",
        "quando": "Sera.",
        "tempo": "1 ora",
        "costo": "Gratis",
        "lat": 30.42505,
        "lng": -9.61707
      },
      {
        "nome": "Porto dei pescatori",
        "testo": "Agadir è uno dei grandi porti di pesca del Marocco. All'ingresso del porto ci sono i banchi dove si sceglie il pesce appena sbarcato e lo si fa grigliare sul posto, seduti ai tavoli comuni.",
        "come": "Petit taxi fino all'ingresso del porto di pesca, a nord della marina.",
        "quando": "Pranzo.",
        "tempo": "1-1,5 ore",
        "consiglio": "Chiedere il prezzo al chilo prima di ordinare e controllare il peso.",
        "lat": 30.42283,
        "lng": -9.64192
      },
      {
        "nome": "Médina d'Agadir (Coco Polizzi)",
        "testo": "Una medina ricostruita da zero a partire dal 1992 dall'artista italo-marocchino Coco Polizzi, a Ben Sergao, circa 4,5 km a sud del centro. Su circa cinque ettari ci sono botteghe di artigiani, un piccolo museo e un giardino, costruiti con le tecniche tradizionali berbere del Souss.",
        "come": "In taxi dal centro, verso Inezgane.",
        "quando": "Mattina o tardo pomeriggio.",
        "tempo": "1-1,5 ore",
        "lat": 30.37849,
        "lng": -9.57245
      },
      {
        "nome": "Crocoparc",
        "testo": "Un parco con più di 300 coccodrilli del Nil, giardini botanici, cactus, tartarughe giganti e una grotta dei serpenti. È la tappa più semplice con i bambini, a un quarto d'ora di strada dal centro.",
        "come": "In auto o taxi lungo la RN8 verso Drarga, circa 13 km; il parco ha anche un pacchetto con navetta da Agadir e Taghazout.",
        "quando": "Mattina, prima del caldo.",
        "tempo": "2 ore",
        "costo": "100 MAD adulti, 70 MAD bambini da 3 a 12 anni (circa 9 € e 6,50 €, 2026)",
        "orari": "10-17.30 tutti i giorni, la biglietteria chiude mezz'ora prima; durante il Ramadan 10-17; chiuso il primo giorno dell'Aid el-Kebir",
        "url": "https://www.crocoparc.com/",
        "lat": 30.38938,
        "lng": -9.48403
      },
      {
        "nome": "Paradise Valley",
        "testo": "Un tratto della valle del fiume Tamraght nell'Alto Atlante, con palme, ulivi e fichi, piccole cascate e pozze tra le rocce dove fare il bagno. Si raggiunge con un breve sentiero dalla strada per Imouzzer.",
        "come": "In auto circa 34 km, tre quarti d'ora da Agadir; poi un breve tratto a piedi.",
        "quando": "Primavera, quando c'è più acqua; evitare il fine settimana d'estate, molto affollato.",
        "tempo": "Mezza giornata",
        "consiglio": "Scarpe che possano bagnarsi; non tuffarsi senza controllare la profondità.",
        "lat": 30.58761,
        "lng": -9.53104
      },
      {
        "nome": "Anchor Point",
        "testo": "Il punto più famoso del surf marocchino, appena a nord di Taghazout: un'onda destra lunga che si rompe sulla scogliera e funziona con le mareggiate invernali. È per surfisti esperti; per gli altri è bello guardare dalla scogliera.",
        "come": "A piedi da Taghazout, 10-15 minuti verso nord.",
        "quando": "Da ottobre a marzo, con le mareggiate.",
        "tempo": "30 minuti per guardare",
        "lat": 30.54528,
        "lng": -9.72679
      },
      {
        "nome": "Tamraght e Banana Beach",
        "testo": "Il villaggio tra Agadir e Taghazout, con guesthouse e scuole di surf, e sotto la spiaggia di Banana Beach, larga e con onde morbide adatte a chi comincia.",
        "come": "In taxi o bus sulla strada costiera, circa 20 minuti da Agadir.",
        "quando": "Mattina, per le lezioni con poco vento.",
        "tempo": "Mezza giornata",
        "lat": 30.50198,
        "lng": -9.68001
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: surf a Taghazout o Banana Beach",
          "Pranzo: pesce al porto dei pescatori",
          "Pomeriggio: Souk El Had",
          "Tramonto: Kasbah di Agadir Oufella in cabinovia, cena alla marina"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Taliouine, zafferano, poi Taroudant e arrivo ad Agadir, yoga al tramonto",
          "Giorno 2: surf a Taghazout, pranzo, cena a Les Blancs"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: Taliouine e Taroudant lungo la strada, arrivo ad Agadir",
          "Giorno 2: Souk El Had, porto dei pescatori, Agadir Oufella al tramonto",
          "Giorno 3: surf a Taghazout e Paradise Valley nel pomeriggio"
        ]
      }
    ],
    zone: [
      {
        "nome": "Agadir",
        "perChi": "chi vuole spiaggia e servizi",
        "testo": "Città moderna ricostruita dopo il terremoto del 1960, con lungomare e hotel."
      },
      {
        "nome": "Taghazout",
        "perChi": "chi vuole surf e atmosfera",
        "testo": "Villaggio con scuole di surf e guesthouse, rilassato."
      },
      {
        "nome": "Tamraght e Aourir",
        "perChi": "chi comincia con il surf",
        "testo": "Villaggi più quieti tra Agadir e Taghazout, con surf camp e guesthouse vicino a Banana Beach."
      },
      {
        "nome": "Taghazout Bay",
        "perChi": "chi vuole un resort",
        "testo": "La zona di grandi hotel con piscine e campo da golf appena a sud del villaggio di Taghazout, comoda ma lontana dalla vita del villaggio."
      }
    ],
    sapori: [
      {
        "nome": "Pesce alla griglia",
        "testo": "Nei ristoranti del porto di Agadir."
      },
      {
        "nome": "Olio d'argan e amlou",
        "testo": "Pasta di mandorle, olio d'argan e miele, da spalmare sul pane."
      },
      {
        "nome": "Tajine di pesce",
        "testo": "Sulla costa, con verdure e spezie."
      },
      {
        "nome": "Zafferano",
        "testo": "Nei tè e nei piatti, comprato a Taliouine."
      }
    ],
    attenzioni: [
      "Zafferano in vendita nei negozi per turisti: spesso è adulterato, comprare solo in luoghi consigliati.",
      "La corrente a Taghazout può essere forte: seguire le istruzioni dell'istruttore.",
      "Il sole sulla costa scotta anche con il cielo coperto."
    ],
    gite: [
      {
        "nome": "Imsouane",
        "distanza": "circa 93 km, 1h45",
        "come": "In auto lungo la costa verso nord",
        "testo": "Un villaggio di pescatori in una baia riparata tra le scogliere, con un'onda lunga e lenta, La Baie, perfetta per principianti e longboard. Buono anche solo per il pesce e il tramonto."
      },
      {
        "nome": "Parco nazionale del Souss-Massa",
        "distanza": "circa 65 km, poco più di un'ora",
        "come": "In auto verso sud, fino alla foce dell'oued Massa",
        "testo": "Parco costiero istituito nel 1991, con dune, lagune e una delle ultime colonie selvatiche al mondo dell'ibis eremita. Si cammina lungo la foce del fiume con il binocolo."
      },
      {
        "nome": "Tiznit",
        "distanza": "circa 91 km, 1h30",
        "come": "In auto verso sud",
        "testo": "Una cittadina dentro mura di terra rossa, famosa per i gioiellieri d'argento berberi del suo souk."
      }
    ],
    faq: [
      {
        "domanda": "Meglio dormire ad Agadir o a Taghazout?",
        "risposta": "Ad Agadir per la spiaggia lunga, i ristoranti e i servizi; a Taghazout o Tamraght se l'obiettivo è il surf. Le due località sono a mezz'ora di strada."
      },
      {
        "domanda": "Si può imparare il surf da zero a Taghazout?",
        "risposta": "Sì: le scuole portano i principianti sulle spiagge con onde più morbide, come Banana Beach. Una lezione di due ore costa circa 250 MAD a persona."
      },
      {
        "domanda": "Quando andare ad Agadir?",
        "risposta": "Il clima è mite tutto l'anno. Per il surf le condizioni migliori vanno da settembre ad aprile; d'estate il mare è più calmo e la città più affollata."
      },
      {
        "domanda": "Dove comprare olio d'argan e zafferano senza farsi fregare?",
        "risposta": "L'argan e l'amlou al Souk El Had o nelle cooperative; lo zafferano a Taliouine, nei posti consigliati, evitando i negozi lungo la strada."
      },
      {
        "domanda": "Il mare di Agadir è sicuro per fare il bagno?",
        "risposta": "La baia di Agadir è riparata e adatta al bagno; più a nord le correnti sono forti. Conviene nuotare dove c'è il bagnino e seguire le bandiere."
      },
      {
        "domanda": "Quanti giorni servono?",
        "risposta": "Due giorni bastano per Taliouine, Taroudant e il surf; con tre si aggiungono il porto, la kasbah e Paradise Valley."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: ['surf-taghazout'],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'Lezione di surf sulle onde di Taghazout, Marocco',
    immagine: '/images/marocco/taghazout-surf.jpg',
  },
  {
    slug: 'essaouira',
    paeseSlug: 'marocco',
    ordine: 6,
    nome: 'Essaouira',
    tipologia: ['città', 'mare', 'relax'],
    giorniConsigliati: '2 giorni',
    visitataPersonalmente: true,
    introduzione: 'La città portuale fortificata sull\'Atlantico, con una medina bianca e blu fra le più belle del Marocco.',
    percheAndarci: 'Per un\'atmosfera diversa dal resto del viaggio, con lo shopping più conveniente che a Marrakech e un po\' di relax.',
    cosaVedere: ['La medina bianca e blu di Essaouira', 'Il porto fortificato', 'Il Ranch de Diabat'],
    cosaFare: [
      'Tour guidato di Essaouira (1h30)',
      'Hammam da Kenza (vedi la scheda esperienza dedicata)',
      'Avventura in quad al Ranch de Diabat, con possibile passeggiata a cavallo',
    ],
    doveDormire:
      'Abbiamo passato una notte alla Maison De Sud, in pieno centro storico, a pochi passi dai souk e dal porto: una casa di carattere, con decorazioni artigianali e, secondo le recensioni, un personale molto attento. Camere piccole, e di notte si sentono i richiami alla preghiera, normale nel cuore della medina.\n\nEconomiche: La Smala, Riad Al Madina · fascia media: Lyon Mogador, Riad Chakir Mogador · lux (non eccessiva): Heure Bleue Palais, Riad Dar Maya.',
    doveMangiare: 'Triskala, La Table by Madada o Des Rêves.',
    comeArrivare: 'Circa 2h30 da Agadir via Taghazout. Da Marrakech sono circa 185 km, quasi 3 ore di strada attraverso la pianura degli arganeti; da Agadir circa 175 km lungo la costa. I bus Supratours e CTM collegano Marrakech ed Essaouira più volte al giorno e arrivano appena fuori dalla medina. L\'aeroporto di Essaouira-Mogador, circa 15 km a sud, ha pochi voli diretti. Le auto non entrano nella medina: si parcheggia fuori dalle mura e si prosegue a piedi.',
    comeSpostarsi: 'A piedi nella medina.',
    periodoMigliore: 'tardo pomeriggio, per il tour guidato con luce migliore',
    costi: 'Hammam 250 MAD a persona; shopping generalmente più economico che a Marrakech. Budget giornaliero a persona, indicativo: basso 30-50 € (riad semplice in medina, pesce ai banchi del porto, tutto a piedi); medio 80-130 € (riad di charme, hammam, cene in ristorante, quad o cavallo a Diabat); alto da 200 € in su (riad di lusso o hotel sul mare, lezioni private di kitesurf, autista).',
    erroriDaEvitare: [],
    miaEsperienza:
      'Dopo giorni di van, deserto e visite, l\'ora all\'hammam da Kenza è stata uno dei pochi momenti di relax vero del viaggio, e la medina bianca e blu di Essaouira resta una delle atmosfere più belle del Marocco.',
    // GUIDA-START
    luoghi: [
      {
        "nome": "Medina di Essaouira",
        "testo": "La città bianca e blu costruita dal 1760 per volere del sultano Mohammed III, con le mura e i bastioni sul mare, patrimonio UNESCO dal 2001. Vicoli pedonali e botteghe di intaglio del legno di tuia.",
        "come": "A piedi: si entra dalle porte principali o dal porto.",
        "quando": "Tardo pomeriggio, con luce migliore.",
        "tempo": "2-3 ore",
        "costo": "Ingresso libero; il tour guidato si paga con una mancia di 150-200 MAD in tutto, circa 14-19 € (dal mio viaggio)",
        "orari": "Sempre accessibile",
        "url": "https://whc.unesco.org/en/list/753",
        "lat": 31.5133,
        "lng": -9.7688,
        "consiglio": "Un tour guidato a piedi dà un buon orientamento."
      },
      {
        "nome": "Porto e Skala",
        "testo": "Il porto con le barche blu dei pescatori e la Sqala, i bastioni con i cannoni usati anche come set di «Game of Thrones», con i gabbiani e i banchi del pesce.",
        "come": "A piedi dalla medina.",
        "quando": "Mattina, quando arrivano i pescherecci, e al tramonto.",
        "tempo": "1 ora",
        "lat": 31.51,
        "lng": -9.7736
      },
      {
        "nome": "Skala de la Ville",
        "testo": "Il bastione settecentesco sul lato nord della medina, con la fila di cannoni di bronzo puntati sull'oceano e le onde che si rompono sotto le mura. Qui Orson Welles girò alcune scene del suo «Otello». Nelle volte sotto i bastioni lavorano gli intagliatori del legno di tuia.",
        "come": "A piedi dalla medina, salendo dalla via della Skala, vicino al museo.",
        "quando": "Al tramonto, quando il sole scende sull'oceano.",
        "tempo": "30 minuti",
        "costo": "Ingresso libero",
        "lat": 31.5142,
        "lng": -9.7724
      },
      {
        "nome": "Place Moulay Hassan",
        "testo": "La piazza tra la medina e il porto, con i caffè all'aperto e i ristoranti di pesce. È il punto di ritrovo della città e, a giugno, il palco principale del Festival Gnaoua.",
        "come": "A piedi dalla medina o dal porto.",
        "quando": "Mattina per un caffè, sera per l'atmosfera.",
        "tempo": "30 minuti",
        "costo": "Ingresso libero",
        "orari": "Sempre accessibile",
        "lat": 31.5117,
        "lng": -9.772
      },
      {
        "nome": "Museo Sidi Mohammed Ben Abdallah",
        "testo": "Il museo etnografico della città, in una casa ottocentesca della medina: strumenti musicali, gioielli berberi, tappeti, armi e oggetti in legno di tuia, con una parte dedicata alla musica gnawa. Nel 2026 è partito un progetto per ristrutturarlo e rilanciarlo.",
        "come": "A piedi, in rue Laalouj, a pochi passi dalla Skala de la Ville.",
        "quando": "Nelle ore calde o quando il vento rende scomoda la spiaggia.",
        "tempo": "45 minuti",
        "lat": 31.5139,
        "lng": -9.7714,
        "consiglio": "Per i lavori conviene chiedere al riad se è aperto prima di andarci."
      },
      {
        "nome": "Dar Souiri",
        "testo": "Lo spazio culturale della città, in una casa tradizionale su avenue du Caire: ospita mostre, concerti e incontri, soprattutto nei giorni dei festival. Vale un'occhiata al cortile passando.",
        "come": "A piedi nella medina, vicino a Place Moulay Hassan.",
        "quando": "Di sera, quando c'è un concerto o una mostra.",
        "tempo": "20 minuti",
        "lat": 31.5116,
        "lng": -9.7701
      },
      {
        "nome": "Mellah e Bayt Dakira",
        "testo": "Il vecchio quartiere ebraico nell'angolo nord-est della medina: nell'Ottocento una parte importante degli abitanti di Essaouira era ebrea. Nella casa della sinagoga Simon Attias c'è Bayt Dakira, la «casa della memoria» inaugurata nel 2020, con fotografie, abiti e oggetti della comunità.",
        "come": "A piedi da Bab Doukkala o dalla via principale della medina.",
        "quando": "Mattina.",
        "tempo": "1 ora",
        "lat": 31.5157,
        "lng": -9.7671
      },
      {
        "nome": "Bab Doukkala",
        "testo": "La porta nord-est della medina, da cui parte la via principale che attraversa la città fino al porto. Intorno ci sono i banchi di frutta e spezie e, appena fuori dalle mura, i vecchi cimiteri.",
        "come": "In taxi fino alla porta, poi a piedi verso l'interno della medina.",
        "quando": "Mattina, con il mercato più animato.",
        "tempo": "20 minuti",
        "costo": "Ingresso libero",
        "orari": "Sempre accessibile",
        "lat": 31.5161,
        "lng": -9.7658
      },
      {
        "nome": "Hammam",
        "testo": "Un bagno di vapore con scrub e massaggio nella tradizione marocchina.",
        "come": "Prenotare in anticipo in una struttura, in medina.",
        "quando": "Pomeriggio.",
        "tempo": "1-1,5 ore",
        "costo": "250 MAD a persona per un'ora da Kenza, circa 23 € (dal mio viaggio)",
        "consiglio": "Perfetto dopo giorni di van e visite."
      },
      {
        "nome": "Ranch de Diabat",
        "testo": "Escursioni a cavallo e in quad sulla costa sabbiosa verso Diabat, circa 5 km a sud, vicino alle rovine di Bordj El Berod.",
        "come": "Dalla medina in taxi.",
        "quando": "Tardo pomeriggio.",
        "tempo": "1-2 ore",
        "lat": 31.4818,
        "lng": -9.7649
      },
      {
        "nome": "Spiaggia e kitesurf",
        "testo": "La lunga baia sabbiosa a sud della medina, battuta dai forti alisei: per questo è molto frequentata da chi fa kitesurf e windsurf. Il bagno si fa poco, l'acqua è fredda; si cammina fino a Diabat con l'isola di Mogador davanti.",
        "come": "A piedi dalla medina verso sud. Scuole di kite e noleggio sulla spiaggia.",
        "quando": "Pomeriggio, quando il vento è più regolare.",
        "tempo": "Mezza giornata",
        "costo": "Spiaggia libera",
        "orari": "Sempre accessibile",
        "lat": 31.4993,
        "lng": -9.7642,
        "consiglio": "Per una lezione di kite scegliere una scuola con licenza e istruttori certificati, e chiedere cosa include l'assicurazione."
      },
      {
        "nome": "Isola di Mogador",
        "testo": "L'isola davanti alla baia, dove in epoca antica si produceva la porpora e oggi c'è una riserva naturale per il falco della regina, che vi nidifica d'estate. Non si sbarca senza permesso: si guarda dalla spiaggia o dai bastioni.",
        "come": "Si vede dalla spiaggia verso Diabat e dalla Skala del porto.",
        "quando": "Tardo pomeriggio, con la luce radente.",
        "tempo": "Una sosta durante la passeggiata",
        "lat": 31.4967,
        "lng": -9.7867
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: porto e asta del pesce, Skala del porto",
          "Pranzo di pesce alla griglia ai banchi del porto",
          "Pomeriggio: medina, Mellah e Skala de la Ville",
          "Tramonto sui bastioni e cena in medina"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: arrivo, medina e porto, cena di pesce",
          "Giorno 2: mattina al mercato, hammam, pomeriggio a Diabat"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: porto, Place Moulay Hassan, tour guidato della medina, tramonto sulla Skala de la Ville",
          "Giorno 2: Mellah e Bayt Dakira, museo, pomeriggio all'hammam e cena in medina",
          "Giorno 3: quad o cavallo al Ranch de Diabat, spiaggia fino a Diabat con la vista sull'isola di Mogador, oppure una mezza giornata a Sidi Kaouki"
        ]
      }
    ],
    zone: [
      {
        "nome": "Medina",
        "perChi": "chi vuole stare dentro la città",
        "testo": "Riad e pensioni nei vicoli bianchi, molto vicini a tutto. Camere piccole, ma l'atmosfera è unica.",
        "fascia": "40-120 €"
      },
      {
        "nome": "Lungomare",
        "perChi": "chi vuole spiaggia e vento",
        "testo": "Hotel moderni davanti al mare, più grandi e con parcheggio.",
        "fascia": "20-50 €"
      },
      {
        "nome": "Lungomare",
        "perChi": "chi vuole spiaggia e vento",
        "testo": "Hotel moderni davanti al mare, più grandi e con parcheggio."
      },
      {
        "nome": "Sidi Kaouki",
        "perChi": "chi viene per il surf e la tranquillità",
        "testo": "Un villaggio sulla costa a circa 25 km a sud, con guesthouse e scuole di surf davanti a una spiaggia aperta. Pochi ristoranti: per la medina serve l'auto."
      }
    ],
    sapori: [
      {
        "nome": "Pesce alla griglia al porto",
        "testo": "Si sceglie al banco e lo cuociono i ristoranti vicini."
      },
      {
        "nome": "Tajine di pesce",
        "testo": "Con verdure e spezie."
      },
      {
        "nome": "Olio d'argan",
        "testo": "Prodotto nelle cooperative di donne, per cucina e cosmetica."
      },
      {
        "nome": "Dolci alle mandorle",
        "testo": "Dai pasticceri della medina."
      }
    ],
    attenzioni: [
      "Il vento forte (alisei) rende spesso freddo il lungomare: portare una giacca anche d'estate.",
      "Gli acquisti a Essaouira costano in genere meno che a Marrakech, ma il prezzo si negozia comunque.",
      "Evitare le guide non ufficiali in strada."
    ],
    gite: [
      {
        "nome": "Sidi Kaouki",
        "distanza": "circa 25 km, 25 minuti",
        "come": "In auto o grand taxi verso sud, lungo la costa.",
        "testo": "Una lunga spiaggia battuta dal vento, frequentata da surfisti e kitesurfisti, con il piccolo marabutto bianco del santo che dà il nome al villaggio. Si fanno passeggiate a cavallo e in dromedario sulla sabbia."
      },
      {
        "nome": "Moulay Bouzerktoun",
        "distanza": "circa 30 km, 30 minuti",
        "come": "In auto o grand taxi verso nord, sulla strada costiera per Safi.",
        "testo": "Un villaggio di pescatori su una baia ventosa, uno degli spot più noti del Marocco per windsurf e kitesurf con onde. Anche senza tavola vale la strada costiera e un pranzo di pesce."
      },
      {
        "nome": "Arganeti e cooperative d'argan",
        "distanza": "dai 20 km in su sulla strada per Marrakech",
        "come": "Lungo la strada per Marrakech, in auto o come sosta sulla via del ritorno.",
        "testo": "La pianura degli arganeti, l'albero che cresce quasi solo in questa parte del Marocco. Nelle cooperative di donne si vede come si rompono i semi e si spreme l'olio; sugli alberi lungo la strada ci sono spesso le capre messe lì per le foto, in cambio di qualche dirham."
      }
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono a Essaouira?",
        "risposta": "Due giorni: uno per medina, porto e bastioni, uno per hammam, spiaggia e Diabat. Con un terzo giorno si aggiungono Sidi Kaouki o le cooperative d'argan."
      },
      {
        "domanda": "Si può fare il bagno a Essaouira?",
        "risposta": "Sì, ma l'Atlantico qui è freddo e gli alisei soffiano forte gran parte dell'anno. La baia è più adatta a kitesurf, windsurf e passeggiate che a una giornata sotto l'ombrellone."
      },
      {
        "domanda": "Quando c'è il Festival Gnaoua?",
        "risposta": "Ogni anno a giugno, per alcuni giorni, con concerti su Place Moulay Hassan e sulla spiaggia. In quei giorni gli alloggi in medina vanno prenotati con mesi di anticipo."
      },
      {
        "domanda": "Essaouira si può fare in giornata da Marrakech?",
        "risposta": "Si può, ma sono quasi 3 ore di strada per tratta. Con almeno una notte si vedono la medina al tramonto e il porto la mattina, quando arrivano i pescherecci."
      },
      {
        "domanda": "Serve una guida nella medina di Essaouira?",
        "risposta": "No, la medina è piccola e ha vie dritte, difficile perdersi. Un tour di un'ora e mezza aiuta a capirne la storia; conviene evitare chi si offre come guida per strada."
      },
      {
        "domanda": "Dove si mangia il pesce a Essaouira?",
        "risposta": "Ai banchi del porto si sceglie il pesce e lo cuociono alla griglia sul momento: il prezzo al chilo va concordato prima. Per cena in medina ci sono Triskala, La Table by Madada e Des Rêves."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: ['hammam-essaouira'],
    tripSlugs: ['marocco-itinerario'],
    imageAlt: 'La medina bianca e blu della città portuale di Essaouira, Marocco',
    immagine: '/images/marocco/essaouira-medina.jpg',
  },
  // --- NORD: città imperiali e città blu (visitate da Rick; dati pratici verificati il 05/11/2026, distanze OSRM) ---
  {
    slug: 'chefchaouen',
    paeseSlug: 'marocco',
    ordine: 7,
    nome: 'Chefchaouen',
    tipologia: ['città', 'montagna'],
    giorniConsigliati: '2 notti',
    visitataPersonalmente: true,
    introduzione:
      'La città blu nelle montagne del Rif, fondata nel 1471 come fortezza contro i portoghesi. Una medina piccola, con le case dipinte di azzurro, la kasbah in piazza e le montagne tutto intorno.',
    percheAndarci:
      'Per camminare nella medina blu all\'alba, quando è ancora vuota, e vedere il tramonto dalla Moschea spagnola. È anche una pausa più tranquilla tra Tangeri e Fès.',
    cosaVedere: [
      'La medina blu',
      'Piazza Outa el-Hammam e la Grande Moschea',
      'La kasbah, oggi museo',
      'La sorgente di Ras el-Ma',
      'La Moschea spagnola e il panorama sulla città',
    ],
    cosaFare: ['Fotografare i vicoli all\'alba', 'Salire alla Moschea spagnola al tramonto', 'Una giornata ad Akchour, tra gole e cascate'],
    comeArrivare:
      "Su strada: circa 110 km da Tangeri (circa 2 ore di guida) e circa 190 km da Fès (quasi 4 ore senza soste), con auto e autista o con i bus CTM (corse e orari su ctm.ma). Non c'è la ferrovia. Tétouan, a circa 60 km, è il nodo più vicino per bus e grand taxi verso Tangeri e la costa. Nella medina le auto non entrano: si lascia la macchina in un parcheggio custodito fuori dalle mura, pochi dirham a notte, e si arriva al riad a piedi, spesso con un facchino (mancia da concordare).",
    comeSpostarsi: 'A piedi: la medina è piccola e tutta in salita.',
    periodoMigliore: 'primavera e autunno',
    costi:
      "Budget basso circa 30-50 € al giorno a persona (riad semplice in medina, pasti nei locali della piazza); medio 70-110 € (riad con terrazza, cene in ristorante, autista per Akchour diviso in due); alto da 180 € in su (i riad più curati, auto con autista per tutto il soggiorno). Quasi tutto ciò che si vede in città è gratis; la kasbah ha un biglietto economico.",
    erroriDaEvitare: [
      'Accettare la cannabis che qualcuno offre per strada: il Marocco ha tolleranza zero sulle droghe, con carcere e multe pesanti',
      'Arrivare solo per un pomeriggio: la medina è bella la mattina presto e la sera, quando i gruppi in giornata sono ripartiti',
    ],
    miaEsperienza:
      "Ci sono stato nel mio giro di undici giorni nel Marocco del nord, tutto su strada: arrivato da Tangeri, due giorni tra la medina, Ras el-Ma e la Moschea spagnola, poi giù verso Fès.",
    // GUIDA-START
    luoghi: [
      {
        nome: "La medina blu",
        testo: "Vicoli in salita e case dipinte in tante sfumature di azzurro. Sul perché ci sono più versioni: per tenere lontane le zanzare, per richiamare il cielo, o per attirare i turisti, come raccontano alcuni abitanti. Nessuna è sicura. La città è cresciuta con gli andalusi, i moriscos e gli ebrei arrivati dalla Penisola iberica.",
        come: "A piedi, senza meta. Per i bagagli conviene chiedere al riad se manda qualcuno.",
        quando: "All'alba, prima che arrivino i gruppi in giornata.",
        tempo: "mezza giornata",
        costo: "ingresso libero",
        orari: "Sempre accessibile",
        lat: 35.17139,
        lng: -5.26972,
        consiglio: "Molte porte e scalinate sono case private: si fotografa senza entrare e senza mettere in posa i bambini.",
      },
      {
        nome: "Piazza Outa el-Hammam e la Grande Moschea",
        testo: "La piazza centrale della medina, con i caffè sotto gli alberi, la Grande Moschea con il suo minareto ottagonale e, sul lato opposto, le mura della kasbah. La sera è il punto d'incontro della città.",
        come: "Al centro della medina. Alla Grande Moschea i non musulmani non entrano.",
        quando: "La sera, quando la piazza si riempie.",
        tempo: "1-2 ore",
        costo: "ingresso libero",
        orari: "Piazza sempre accessibile; moschea chiusa ai non musulmani",
        lat: 35.16843,
        lng: -5.26233,
      },
      {
        nome: "La kasbah",
        testo: "La vecchia fortezza sulla piazza, oggi museo. Dentro c'è un giardino andaluso, alcune sale con oggetti e fotografie della città, e dalla torre si vedono i tetti e la piazza dall'alto.",
        come: "Si entra dalla piazza Outa el-Hammam, con un biglietto economico (dal mio viaggio).",
        quando: "Al mattino, prima del caldo e dei gruppi.",
        tempo: "45 minuti",
        lat: 35.16867,
        lng: -5.26151,
        consiglio: "Salire sulla torre: è la vista migliore sulla piazza senza fare la salita alla Moschea spagnola.",
      },
      {
        nome: "Bab el-Ain",
        testo: "La porta principale della medina, sul lato ovest, dove si fermano i taxi e iniziano i vicoli in salita. Da qui le strade dipinte salgono verso la piazza in dieci minuti.",
        come: "A piedi dai parcheggi e dalla città nuova; è il punto più comodo per arrivare con i bagagli.",
        quando: "Mattina presto, per fotografare le prime strade blu ancora vuote.",
        tempo: "15 minuti",
        costo: "ingresso libero",
        orari: "Sempre accessibile",
        lat: 35.1682,
        lng: -5.26499,
      },
      {
        nome: "Ras el-Ma",
        testo: "La sorgente ai piedi della montagna, appena fuori dalla medina, da dove l'acqua scende verso la città. Lungo il torrente ci sono canali e lavatoi ancora usati.",
        come: "A piedi dalla piazza: è appena fuori dalla medina, sul lato est.",
        quando: "Mattina o tardo pomeriggio, prima di salire alla Moschea spagnola.",
        tempo: "mezz'ora circa",
        costo: "ingresso libero",
        orari: "Sempre accessibile",
        lat: 35.17149,
        lng: -5.25609,
      },
      {
        nome: "Moschea spagnola",
        testo: "La moschea costruita dagli spagnoli negli anni Venti sulla collina davanti alla città. Oggi è in disuso ed è soprattutto un belvedere su tutta Chefchaouen.",
        come: "A piedi da Ras el-Ma, su un sentiero in salita: circa mezz'ora, con poca ombra.",
        quando: "Al tramonto.",
        tempo: "1 ora con la salita",
        costo: "ingresso libero",
        lat: 35.16553,
        lng: -5.25563,
        consiglio: "Torcia del telefono pronta per la discesa al buio.",
      },
      {
        nome: "Cascate di Akchour",
        testo: "Una valle a circa 30 km da Chefchaouen (40 minuti di strada), nel Parco nazionale di Talassemtane, con le gole e le cascate del fiume e sentieri tra le rocce. È la gita della giornata per chi vuole la natura dopo la medina.",
        come: "Auto con autista o taxi da Chefchaouen, prezzo da fissare la sera prima. Dal parcheggio si risale il fiume a piedi.",
        quando: "In primavera e in autunno; d'estate nel fine settimana c'è molta gente.",
        tempo: "una giornata",
        lat: 35.24264,
        lng: -5.18186,
        consiglio: "Scarpe da camminata: i sentieri passano sulle rocce e nell'acqua.",
      },
      {
        nome: "Pont de Dieu",
        testo: "Un arco naturale di roccia sopra il fiume, sull'altro sentiero che parte da Akchour. Il sentiero passa sopra l'arco e poi scende al fiume, da dove lo si vede da sotto.",
        come: "Dallo stesso parcheggio di Akchour, su un sentiero diverso da quello delle cascate; si abbina alle cascate nella stessa giornata.",
        quando: "Mattina, prima del caldo.",
        tempo: "mezza giornata",
        lat: 35.22836,
        lng: -5.17563,
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Mattina: la medina all'alba, da Bab el-Ain verso la piazza",
          "Kasbah e piazza Outa el-Hammam",
          "Pomeriggio: Ras el-Ma",
          "Tramonto dalla Moschea spagnola",
        ],
      },
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1: come sopra",
          "Giorno 2: Akchour in giornata con autista, cascate al mattino e Pont de Dieu nel pomeriggio",
          "Sera di nuovo in piazza",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: ["Giorni 1-2: come sopra", "Giorno 3: Tétouan e la sua medina bianca, oppure il mare a Oued Laou"],
      },
    ],
    zone: [
      {
        nome: "Medina",
        perChi: "chi vuole la città blu fuori dalla porta",
        testo: "Riad e piccoli hotel tra i vicoli. Molte scale e salite con i bagagli.",
        fascia: "30-90 €",
      },
      {
        nome: "Fuori dalle mura",
        perChi: "chi arriva in auto",
        testo: "Hotel più grandi, più comodi per parcheggiare, a pochi minuti a piedi dalla medina.",
      },
    ],
    sapori: [
      { nome: "Formaggio di capra del Rif", testo: "Il formaggio fresco delle montagne intorno, nei ristoranti della medina." },
      { nome: "Tajine", testo: "Carne o pollo cotti nella terracotta, come nel resto del Marocco." },
      { nome: "Tè alla menta", testo: "Servito ovunque, caldo e molto dolce, nei caffè della piazza." },
    ],
    attenzioni: [
      "Chi offre cannabis per strada: il Marocco ha tolleranza zero sulle droghe, anche per i turisti, con carcere e multe pesanti.",
      "Finte guide che si offrono per accompagnare alla Moschea spagnola: il sentiero è facile e si fa da soli.",
      "Foto alle persone: va chiesto prima.",
    ],
    // GUIDA-END
    gite: [
      {
        nome: "Akchour e il Pont de Dieu",
        distanza: "circa 30 km, 40 minuti",
        come: "Auto con autista o taxi da Chefchaouen, prezzo da fissare la sera prima.",
        testo: "Due sentieri dallo stesso parcheggio: uno risale il fiume fino alle cascate, l'altro arriva all'arco di roccia del Pont de Dieu. In una giornata si fanno entrambi.",
      },
      {
        nome: "Tétouan",
        distanza: "circa 60 km, 1 ora e un quarto",
        come: "Bus CTM, grand taxi o auto; è anche sulla strada per Tangeri.",
        testo: "La medina bianca di influenza andalusa, patrimonio UNESCO dal 1997, con i souk degli artigiani e la piazza Hassan II davanti al Palazzo Reale. Meno turistica di Chefchaouen.",
      },
      {
        nome: "Oued Laou",
        distanza: "circa 55 km, 1 ora e 10",
        come: "Auto o grand taxi, per una strada di montagna che scende al mare.",
        testo: "Un paese di pescatori sul Mediterraneo, con una lunga spiaggia, frequentato d'estate soprattutto da famiglie marocchine.",
      },
    ],
    faq: [
      {
        domanda: "Quanti giorni servono a Chefchaouen?",
        risposta: "Due notti: un giorno per la medina, la kasbah, Ras el-Ma e il tramonto dalla Moschea spagnola, uno per Akchour. In giornata da Tangeri o da Fès si vede poco e nelle ore peggiori.",
      },
      {
        domanda: "Perché Chefchaouen è blu?",
        risposta: "Non c'è una risposta sicura. Si racconta che il blu tenga lontane le zanzare, che richiami il cielo o che sia legato agli ebrei arrivati dalla Spagna; oggi le case si ridipingono anche per i visitatori.",
      },
      {
        domanda: "Come si arriva a Chefchaouen?",
        risposta: "Solo su strada: circa 2 ore da Tangeri e quasi 4 da Fès, con auto e autista o con i bus CTM. Non c'è la ferrovia.",
      },
      {
        domanda: "Akchour si fa da soli?",
        risposta: "Sì: i sentieri sono segnati e frequentati, e alle cascate e al Pont de Dieu si arriva senza guida. Serve un'auto o un taxi per il trasferimento e scarpe che si possano bagnare.",
      },
      {
        domanda: "Chefchaouen è sicura?",
        risposta: "È una città tranquilla. Il fastidio più comune è chi offre cannabis per strada: basta un no fermo, ricordando che in Marocco la droga è punita con il carcere anche per i turisti.",
      },
      {
        domanda: "Qual è il periodo migliore?",
        risposta: "Primavera e autunno, con giornate miti e la valle di Akchour verde. D'inverno sulle montagne del Rif fa freddo e piove spesso; d'estate la medina si riempie di visitatori.",
      },
    ],
    esperienzeSlugs: ['chefchaouen-moschea-spagnola', 'akchour-cascate'],
    tripSlugs: ['marocco-citta-imperiali'],
    imageAlt: "I vicoli dipinti di blu della medina di Chefchaouen, nelle montagne del Rif, Marocco",
    immagine: '/images/marocco/chefchaouen.webp',
  },
  {
    slug: 'fes',
    paeseSlug: 'marocco',
    ordine: 8,
    nome: 'Fès',
    tipologia: ['città', 'cultura', 'città imperiale'],
    giorniConsigliati: '2-3 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Fondata nel 789 da Idris I, capitale fino al 1912. La città vecchia, Fès el-Bali, è patrimonio UNESCO dal 1981 ed è una delle zone pedonali urbane più grandi e antiche del mondo.',
    percheAndarci:
      'Per una delle medine più grandi e antiche del mondo, con le madrase merinidi, la Qarawiyyin e le concerie. È il punto in cui questo itinerario si divide da quello del deserto.',
    cosaVedere: [
      'Bab Bou Jeloud',
      'Medersa Bou Inania',
      'Medersa al-Attarine',
      'La Qarawiyyin (solo dall\'esterno)',
      'Le concerie Chouara',
      'Fès Jdid, il Mellah e il Palazzo Reale (da fuori)',
      'I giardini di Jnan Sbil',
    ],
    cosaFare: ['Una mattina con una guida ufficiale in Fès el-Bali', 'Guardare le concerie dalle terrazze', 'Il tramonto sulla medina dalle Tombe merinidi'],
    comeArrivare:
      "Su strada da Chefchaouen (circa 190 km, quasi 4 ore senza soste) e da Meknès (circa 70 km, un'ora di guida), con auto e autista o bus CTM; in alternativa il treno ONCF da Meknès, Rabat, Casablanca e Tangeri, con orari su oncf-voyages.ma. La stazione è nella Ville Nouvelle: da lì un petit taxi rosso, con tassametro, porta alla porta della medina più vicina al riad, di solito Bab Bou Jeloud o Bab Guissa. L'aeroporto di Fès-Saïss è a circa 15 km dalla medina: grand taxi a prezzo da fissare prima di salire, oppure il transfer del riad.",
    comeSpostarsi: 'A piedi nella medina, in petit taxi tra la medina, Fès Jdid e la stazione.',
    periodoMigliore: 'primavera e autunno; d\'estate fa molto caldo',
    costi:
      "Budget basso circa 35-55 € al giorno a persona (riad semplice in medina, cibo di strada sulla Talaa Kebira, madrase a circa 20 MAD); medio 90-140 € (riad di charme, guida ufficiale per mezza giornata, cene sulle terrazze, hammam); alto da 220 € in su (riad di lusso con piscina, autista per Volubilis e Meknès). Petit taxi in città con tassametro, pochi euro a corsa.",
    erroriDaEvitare: [
      'Girare il primo giorno da soli senza mappa offline: la medina è un labirinto',
      'Seguire chi si offre come guida per strada: le guide ufficiali hanno un tesserino',
      'Prenotare un riad senza chiedere dove lascia il taxi: nella medina le auto non entrano',
    ],
    miaEsperienza:
      "Ci sono stato nel giro di undici giorni nel Marocco del nord, arrivando da Chefchaouen: tre giorni, prima Fès el-Bali con le madrase, le concerie e i souk, poi Fès Jdid, il Mellah e la medina vista dall'alto.",
    // GUIDA-START
    luoghi: [
      {
        nome: "Bab Bou Jeloud e la Talaa Kebira",
        testo: "La porta decorata di maioliche blu da cui si entra in Fès el-Bali. Da qui scende la Talaa Kebira, la via principale della medina, tra botteghe, banchi di cibo e muli carichi.",
        come: "Petit taxi fino a Bab Bou Jeloud, poi a piedi in discesa.",
        quando: "Mattina, quando le botteghe aprono.",
        tempo: "mezz'ora, poi si continua nella medina",
        costo: "ingresso libero",
        orari: "Porta e strada sempre accessibili",
        lat: 34.06167,
        lng: -4.98389,
      },
      {
        nome: "Medersa Bou Inania",
        testo: "Voluta dal sultano merinide Abu Inan e costruita tra il 1350 e il 1355. È l'unica madrasa del Marocco che faceva anche da moschea del venerdì, con il suo minareto. Di fronte c'è il vecchio orologio ad acqua, completato nel 1357, il cui meccanismo oggi non è più compreso.",
        come: "Lungo la Talaa Kebira, pochi minuti dopo Bab Bou Jeloud. La sala di preghiera non è aperta ai non musulmani, ma si vede dal cortile.",
        quando: "Mattina presto. Fuori dagli orari della preghiera.",
        tempo: "mezz'ora abbondante",
        costo: "circa 20 MAD, circa 2 € (dal mio viaggio)",
        lat: 34.06194,
        lng: -4.98278,
        consiglio: "Contanti in dirham: alla biglietteria non si paga con la carta.",
      },
      {
        nome: "Medersa al-Attarine",
        testo: "Piccola madrasa costruita tra il 1323 e il 1325 per il sultano merinide Abu Said Uthman II, con il cortile coperto di zellige, stucchi e legno di cedro intagliato. È aperta come sito storico.",
        come: "Nel cuore della medina, accanto alla Qarawiyyin.",
        quando: "Mattina.",
        tempo: "mezz'ora circa",
        costo: "biglietto simile a quello della Bou Inania, circa 20 MAD (dal mio viaggio)",
        lat: 34.06508,
        lng: -4.97369,
      },
      {
        nome: "La Qarawiyyin",
        testo: "La moschea fondata nell'857-859, secondo la tradizione da Fatima al-Fihri, poi diventata un centro di studi che l'UNESCO cita come la più antica istituzione d'insegnamento superiore ancora attiva al mondo. È il centro della medina.",
        come: "I non musulmani non entrano: dalle porte aperte si vedono una parte del cortile e degli interni.",
        tempo: "pochi minuti",
        costo: "solo dall'esterno, gratis",
        orari: "Chiusa ai non musulmani",
        lat: 34.06444,
        lng: -4.97333,
        consiglio: "Non fermarsi a lungo davanti alle porte durante la preghiera.",
      },
      {
        nome: "Concerie Chouara",
        testo: "La più grande conceria della città, con le vasche di pietra piene di tinture dove si lavorano le pelli come da secoli. È tra le più antiche della città, restaurata nel XXI secolo e lasciata al suo posto. L'odore è forte.",
        come: "Si guarda dall'alto, dalle terrazze delle botteghe di pelle intorno, che chiedono di passare dal negozio.",
        quando: "Di giorno, quando le vasche sono in attività.",
        tempo: "mezz'ora circa",
        costo: "nessun biglietto: si entra dalle botteghe, con una mancia (dal mio viaggio)",
        lat: 34.06609,
        lng: -4.97098,
        consiglio: "Non c'è obbligo di comprare. Una piccola mancia a chi accompagna sulla terrazza è normale.",
      },
      {
        nome: "Fondouk el-Nejjarine",
        testo: "Un caravanserraglio del Settecento, dove un tempo dormivano i mercanti e si depositavano le merci, restaurato e oggi museo delle arti e dei mestieri del legno. Il cortile su tre piani è uno dei più belli della medina, e davanti c'è la fontana di zellige della piazza Nejjarine.",
        come: "A pochi passi dalla Qarawiyyin, sulla piazza omonima, dove lavorano ancora i falegnami.",
        quando: "Mattina o primo pomeriggio, come pausa tra madrase e souk.",
        tempo: "45 minuti",
        lat: 34.06483,
        lng: -4.97596,
        consiglio: "Salire sulla terrazza: c'è un caffè con vista sui tetti.",
      },
      {
        nome: "Place Seffarine",
        testo: "La piazzetta dei calderai, dove gli artigiani battono il rame e l'ottone sotto un grande albero. Ci si affacciano la madrasa Seffarine, la più antica madrasa merinide della città, e la biblioteca della Qarawiyyin.",
        come: "A piedi dalla Qarawiyyin, scendendo verso il fiume e le concerie.",
        quando: "Di giorno, quando le botteghe lavorano.",
        tempo: "15-20 minuti",
        costo: "ingresso libero",
        lat: 34.0642,
        lng: -4.9728,
      },
      {
        nome: "Zaouia di Moulay Idriss II",
        testo: "Il santuario dove è sepolto Idris II, che nel IX secolo fece di Fès la sua capitale ed è considerato il patrono della città. Il complesso fu ricostruito nel Settecento; le vie intorno sono piene di banchi di candele, incenso e dolci per i pellegrini.",
        come: "Nel centro della medina, vicino alla Qarawiyyin. I non musulmani non entrano: si guarda dalla porta.",
        quando: "Di giorno; il venerdì c'è più movimento di fedeli.",
        tempo: "15 minuti",
        costo: "solo dall'esterno",
        orari: "Chiusa ai non musulmani",
        lat: 34.06485,
        lng: -4.97475,
      },
      {
        nome: "Dar Batha",
        testo: "Un palazzo di fine Ottocento con un grande giardino andaluso, appena fuori da Bab Bou Jeloud. Dopo un restauro iniziato nel 2019 ha riaperto nel 2025 come Museo delle arti islamiche, con ceramiche blu di Fès, legni, tappeti e strumenti scientifici.",
        come: "A piedi da Bab Bou Jeloud, pochi minuti verso Fès Jdid.",
        quando: "Primo pomeriggio, quando la medina è più calda e affollata.",
        tempo: "1 ora",
        lat: 34.06058,
        lng: -4.98272,
      },
      {
        nome: "Fès Jdid e il Mellah",
        testo: "La città nuova fondata dai Merinidi nel 1276, con le grandi porte del Palazzo Reale e il Mellah, l'antico quartiere ebraico.",
        come: "Petit taxi o a piedi da Bab Bou Jeloud passando per Jnan Sbil. Il Palazzo Reale si vede solo da fuori.",
        quando: "Pomeriggio.",
        tempo: "un paio d'ore",
        costo: "Palazzo Reale solo dall'esterno, gratis",
        orari: "Palazzo Reale chiuso al pubblico; le porte si vedono sempre",
        lat: 34.0553,
        lng: -4.99393,
      },
      {
        nome: "Sinagoga Ibn Danan e cimitero ebraico",
        testo: "Nel Mellah, la sinagoga del Seicento restaurata e il cimitero ebraico, con le tombe bianche in file sulla collina. Le case intorno hanno balconi di legno sulla strada, diversi da quelli della medina.",
        come: "A piedi nel Mellah, dopo le porte del Palazzo Reale.",
        quando: "Pomeriggio, nella stessa uscita di Fès Jdid.",
        tempo: "1 ora",
        costo: "offerta o biglietto modesto (dal mio viaggio)",
        lat: 34.0523,
        lng: -4.9922,
      },
      {
        nome: "Jnan Sbil",
        testo: "I giardini storici tra Fès el-Bali e Fès Jdid, sistemati nell'Ottocento sotto Moulay Hassan I: la pausa all'ombra della giornata.",
        come: "A piedi da Bab Bou Jeloud.",
        tempo: "mezz'ora abbondante",
        lat: 34.05828,
        lng: -4.98681,
      },
      {
        nome: "Le Tombe merinidi",
        testo: "Le rovine sulle colline a nord della medina. Il motivo per salirci è la vista: tutta Fès el-Bali sotto, con i tetti e i minareti.",
        come: "In petit taxi, concordando anche il ritorno.",
        quando: "Prima del tramonto.",
        tempo: "un'ora circa",
        costo: "ingresso libero",
        lat: 34.06977,
        lng: -4.97924,
        consiglio: "Scendere in taxi prima che faccia buio, senza tornare a piedi per i sentieri.",
      },
    ],
    programmi: [
      {
        titolo: "1 giorno",
        tappe: [
          "Mattina con guida ufficiale: Bab Bou Jeloud, Medersa Bou Inania, Talaa Kebira",
          "Medersa al-Attarine, la Qarawiyyin dalle porte e la Zaouia di Moulay Idriss II",
          "Fondouk el-Nejjarine e pranzo in medina",
          "Pomeriggio: Place Seffarine e concerie Chouara",
          "Tramonto dalle Tombe merinidi",
        ],
      },
      {
        titolo: "2 giorni",
        tappe: [
          "Giorno 1: come sopra",
          "Giorno 2: Dar Batha e Jnan Sbil",
          "Fès Jdid, le porte del Palazzo Reale e il Mellah, con la sinagoga Ibn Danan e il cimitero ebraico",
          "Pomeriggio libero nei souk o in hammam",
        ],
      },
      {
        titolo: "3 giorni",
        tappe: ["Giorni 1-2: come sopra", "Giorno 3: Volubilis, Moulay Idriss e Meknès in giornata con auto e autista"],
      },
    ],
    zone: [
      {
        nome: "Fès el-Bali",
        perChi: "chi vuole dormire dentro la medina",
        testo: "Riad nei vicoli, silenziosi dentro e caotici fuori. Scegliere un riad vicino a una porta raggiungibile in taxi, come Bab Bou Jeloud.",
        fascia: "40-120 €",
      },
      {
        nome: "Batha e Bab Bou Jeloud",
        perChi: "chi vuole un riad di charme comodo da raggiungere",
        testo: "Il margine ovest della medina, vicino a Dar Batha e alla porta blu: i taxi arrivano a pochi passi e si entra subito sulla Talaa Kebira. Qui ci sono molti riad restaurati con terrazza e qualche piscina.",
        fascia: "80-200 €",
      },
      {
        nome: "Ville Nouvelle",
        perChi: "chi arriva in auto o vuole comodità",
        testo: "La città moderna, con hotel di catena e ristoranti, più semplice da raggiungere in auto. Per la medina serve il taxi.",
      },
    ],
    sapori: [
      { nome: "Pastilla", testo: "Sfoglia croccante con piccione o pollo, mandorle e cannella, una delle specialità di Fès." },
      { nome: "Harira", testo: "La zuppa di legumi e pomodoro, che si trova ovunque e la sera del Ramadan rompe il digiuno." },
      { nome: "Cibo di strada sulla Talaa Kebira", testo: "Pane, frittelle e dolci ai banchi lungo la via principale." },
      { nome: "Tè alla menta", testo: "Offerto in ogni bottega e riad." },
    ],
    attenzioni: [
      "Finte guide che si offrono per strada: chiedere il tesserino ufficiale prima di partire con qualcuno.",
      "Chi dice che una strada è chiusa vuole portare in una bottega: controllare sulla mappa.",
      "Borseggi tra la folla dei souk: zaino davanti e niente contanti in vista.",
      "Alle concerie le terrazze sono dei negozi: si guarda, si ringrazia, non si è obbligati a comprare.",
    ],
    // GUIDA-END
    gite: [
      {
        nome: "Volubilis e Moulay Idriss",
        distanza: "circa 70 km, 1 ora e mezza",
        come: "Auto con autista o escursione in giornata; i due posti sono a pochi chilometri l'uno dall'altro.",
        testo: "Le rovine della città romana, patrimonio UNESCO dal 1997, con l'Arco di Caracalla e i mosaici rimasti nelle case, e poi la città santa di Moulay Idriss, bianca sulla collina, per il pranzo. Volubilis costa circa 70 MAD (dal mio viaggio) e ha poca ombra.",
      },
      {
        nome: "Meknès",
        distanza: "circa 70 km, 1 ora",
        come: "Treno ONCF, grand taxi o auto; si abbina facilmente a Volubilis.",
        testo: "La città di Moulay Ismail, patrimonio UNESCO dal 1996, con Bab Mansour, la piazza el-Hedim e l'enorme granaio dell'Heri es-Souani. È più tranquilla di Fès e si gira bene da soli.",
      },
      {
        nome: "Ifrane e il Medio Atlante",
        distanza: "circa 70 km, 1 ora e un quarto",
        come: "Auto o grand taxi; meglio con un autista per fermarsi nelle foreste.",
        testo: "Una cittadina di montagna con case dai tetti spioventi, costruita in epoca coloniale, e intorno le foreste di cedri del Medio Atlante, dove vivono le scimmie di Barberia. D'estate si va a cercare il fresco, d'inverno a volte nevica.",
      },
      {
        nome: "Sefrou",
        distanza: "circa 35 km, 40 minuti",
        come: "Grand taxi da Fès o auto.",
        testo: "Una piccola medina ai piedi dell'Atlante, con un vecchio mellah e una cascata appena fuori dal centro. È la gita più breve per vedere una città marocchina senza turisti.",
      },
    ],
    faq: [
      {
        domanda: "Quanti giorni servono a Fès?",
        risposta: "Due giorni pieni: uno per Fès el-Bali con madrase e concerie, uno per Fès Jdid, il Mellah e Dar Batha. Con un terzo giorno si fanno Volubilis, Moulay Idriss e Meknès.",
      },
      {
        domanda: "Serve una guida nella medina di Fès?",
        risposta: "Per la prima mattina conviene una guida ufficiale, prenotata tramite il riad e con il tesserino: la medina è un labirinto. Dopo si gira bene da soli con una mappa offline.",
      },
      {
        domanda: "Si può entrare nella Qarawiyyin?",
        risposta: "No, è chiusa ai non musulmani, come la Zaouia di Moulay Idriss II. Dalle porte aperte si vedono una parte del cortile e degli interni; le madrase Bou Inania e al-Attarine invece si visitano.",
      },
      {
        domanda: "Le concerie Chouara si pagano?",
        risposta: "Non c'è biglietto: si sale sulle terrazze delle botteghe di pelle intorno. Ci si aspetta che si guardi la merce o si lasci una piccola mancia, ma non c'è obbligo di comprare.",
      },
      {
        domanda: "Meglio Fès o Marrakech?",
        risposta: "Fès ha la medina più antica e più vissuta, con meno turisti e più artigiani al lavoro; Marrakech ha più monumenti visitabili, giardini e locali. Chi ha tempo le vede entrambe, in due itinerari diversi.",
      },
      {
        domanda: "Come si arriva al riad nella medina?",
        risposta: "Le auto non entrano: il taxi lascia a una porta, di solito Bab Bou Jeloud o Bab Guissa, e il riad manda qualcuno per i bagagli. Conviene chiedere prima la porta più vicina.",
      },
    ],
    esperienzeSlugs: ['medina-fes-guida'],
    tripSlugs: ['marocco-citta-imperiali'],
    imageAlt: "I tetti della medina di Fès el-Bali visti dalle Tombe merinidi, con i minareti, Marocco",
    immagine: '/images/marocco/fes.webp',
  },
  {
    slug: 'meknes-volubilis',
    paeseSlug: 'marocco',
    ordine: 9,
    nome: 'Meknès e Volubilis',
    tipologia: ['città', 'storia', 'città imperiale', 'archeologia'],
    giorniConsigliati: '1-2 giorni',
    visitataPersonalmente: true,
    introduzione:
      'Meknès è la città di Moulay Ismail, che ne fece la capitale e regnò dal 1672 al 1727: patrimonio UNESCO dal 1996. A circa 30 km ci sono le rovine romane di Volubilis, patrimonio UNESCO dal 1997, e la città santa di Moulay Idriss.',
    percheAndarci:
      'Per le porte e i granai di Moulay Ismail, in una città più tranquilla di Fès, e per i mosaici di una città romana ai margini dell\'impero.',
    cosaVedere: [
      'Bab Mansour e la piazza el-Hedim',
      'Il mausoleo di Moulay Ismail',
      'L\'Heri es-Souani e il bacino dell\'Agdal',
      'La Medersa Bou Inania di Meknès',
      'Volubilis',
      'Moulay Idriss Zerhoun',
    ],
    cosaFare: ['Volubilis la mattina presto', 'Un giro a piedi nella medina di Meknès, da soli'],
    comeArrivare: "In auto da Fès (circa 70 km, un'ora di guida) o da Rabat (circa 140 km, quasi 2 ore). In alternativa il treno ONCF: Meknès ha due stazioni. Volubilis è a circa 30 km a nord di Meknès, mezz'ora di strada, e Moulay Idriss è a pochi chilometri dalle rovine: si fanno insieme con un taxi o un'auto con autista, da concordare con attesa e ritorno inclusi.",
    comeSpostarsi: 'A piedi nella medina, petit taxi in città, taxi o auto con autista per Volubilis e Moulay Idriss.',
    periodoMigliore: 'primavera e autunno; a Volubilis d\'estate il sole picchia',
    costi: "Volubilis circa 70 MAD; Dar Jamai 30 MAD. Budget giornaliero a persona, indicativo: basso 35-55 € (guesthouse in medina, pasti intorno a el-Hedim, treno); medio 70-120 € (riad, ristoranti, taxi per Volubilis); alto 180 € e oltre (riad di fascia alta, auto con autista e guida ufficiale).",
    erroriDaEvitare: [
      'Andare a Volubilis nelle ore centrali d\'estate: il sito è quasi senza ombra',
      'Chiamare scuderie l\'Heri es-Souani: era un granaio, come spiegano le fonti storiche',
    ],
    miaEsperienza:
      "Ci sono passato nel giro su strada del Marocco del nord: Volubilis e Moulay Idriss lungo la strada da Fès, una notte a Meknès e la mattina dopo la città di Moulay Ismail, prima di ripartire in auto per Rabat.",
    // GUIDA-START
    luoghi: [
      {
        nome: 'Volubilis',
        testo:
          'Abitata già nel III secolo a.C., forse capitale del regno di Mauretania, diventò romana quando Roma annesse la Mauretania nel 44 d.C. Alla fine del II secolo aveva circa 20.000 abitanti e viveva di olio d\'oliva. Verso il 285 cadde in mano alle tribù locali e Roma non la riprese più. Restano il Decumano Massimo, la basilica, il Campidoglio, l\'Arco di Caracalla del 217 e i mosaici nelle case, come le Fatiche di Ercole e Orfeo.',
        come: 'Circa 30 km a nord di Meknès (mezz\'ora di strada) e circa 90 km da Fès (un\'ora e mezza), in auto con autista o taxi. Si visita a piedi lungo il percorso del sito.',
        quando: 'Mattina presto: il sito è aperto e quasi senza ombra.',
        tempo: 'un paio d\'ore',
        consiglio: 'Cappello, acqua e scarpe chiuse. Una guida aiuta a leggere le rovine.',
        "costo": "Circa 70 MAD a persona (circa 6,50 €); guide ufficiali all'ingresso, a pagamento",
        "lat": 34.03996,
        "lng": -5.56269
      },
      {
        nome: 'Moulay Idriss Zerhoun',
        testo:
          'La città santa costruita intorno al mausoleo di Idris I, che a Volubilis fondò nel 787-788 la dinastia idriside e lì fu ucciso nel 791. Il mausoleo di oggi fu ricostruito da Moulay Ismail all\'inizio del Settecento. È a pochi chilometri dalle rovine, sulle colline.',
        come: 'Con lo stesso taxi di Volubilis. Il mausoleo è un luogo di pellegrinaggio e non è aperto ai non musulmani.',
        quando: 'Dopo Volubilis, a fine mattina.',
        tempo: 'un\'ora circa',
        consiglio: 'Salire sulla collina più alta del paese, da dove si vede tutto il complesso religioso.',
        "lat": 34.05594,
        "lng": -5.51832
      },
      {
        nome: 'Bab Mansour e la piazza el-Hedim',
        testo:
          'La porta monumentale iniziata da Moulay Ismail e finita nel 1732 dal figlio Moulay Abdallah, che prende il nome da Mansour al-Alj, un ex schiavo cristiano convertito all\'Islam. Davanti c\'è la piazza el-Hedim, che vuol dire "macerie": viene dalle demolizioni fatte per aprirla.',
        come: 'A piedi, all\'ingresso della medina.',
        quando: 'Tardo pomeriggio, quando la piazza si anima.',
        tempo: 'mezz\'ora circa',
        "lat": 33.89261,
        "lng": -5.56464
      },
      {
        nome: 'Mausoleo di Moulay Ismail',
        testo: 'La tomba del sultano. È ancora un luogo religioso, aperto anche ai turisti.',
        come: 'A piedi da Bab Mansour, nella città imperiale. Abiti coprenti e silenzio.',
        tempo: 'mezz\'ora circa',
        "consiglio": "Il mausoleo è stato chiuso a lungo per restauri: conviene chiedere in hotel se è visitabile prima di andarci.",
        "lat": 33.89082,
        "lng": -5.56332
      },
      {
        nome: 'Heri es-Souani',
        testo:
          'L\'enorme granaio e magazzino di Moulay Ismail, con 22 file di archi che reggevano una volta ormai crollata. Spesso viene chiamato scuderia, ma era un granaio. È accanto al bacino dell\'Agdal, parte del sistema idrico del palazzo.',
        come: 'Petit taxi da Bab Mansour: è lontano a piedi.',
        tempo: 'un\'ora scarsa',
        "lat": 33.88054,
        "lng": -5.55749
      },
      {
        nome: 'Medersa Bou Inania di Meknès',
        testo: 'La madrasa merinide fondata nel 1335-36 dal sultano Abu al-Hasan e oggi intitolata al figlio Abu Inan.',
        come: 'Nella medina, a piedi da el-Hedim.',
        tempo: 'mezz\'ora circa',
        "lat": 33.89519,
        "lng": -5.56528
      },
      {
        nome: 'Museo Dar Jamai',
        testo: 'Un palazzo del 1882, costruito da un gran visir del sultano Moulay Hassan, che oggi ospita un museo affacciato sulla piazza el-Hedim.',
        come: 'Sulla piazza el-Hedim.',
        tempo: 'un\'ora scarsa',
        "costo": "30 MAD adulti, 20 MAD ragazzi sopra i 10 anni (circa 3 € e 2 €, 2026)",
        "orari": "10-18, chiuso il martedì",
        "url": "https://fnm.ma/museums/37",
        "consiglio": "Dal 2022 è il Museo nazionale della musica: più di cento strumenti, dalla musica andalusa a quella delle confraternite gnawa e aissawa.",
        "lat": 33.89366,
        "lng": -5.56658
      },
      {
        "nome": "Piazza Lalla Aouda",
        "testo": "La grande piazza che si apre oltre Bab Mansour, il mechouar del palazzo dove si tenevano cerimonie, ricevimenti e parate militari. Sul lato est c'è la moschea di Lalla Aouda, la moschea reale della kasbah, rinnovata verso il 1677.",
        "come": "A piedi, attraversando Bab Mansour da el-Hedim.",
        "quando": "Tardo pomeriggio, sulla strada tra Bab Mansour e il mausoleo.",
        "tempo": "20 minuti",
        "costo": "Gratis",
        "lat": 33.89305,
        "lng": -5.5628
      },
      {
        "nome": "Koubba el-Khayatine e Habs Qara",
        "testo": "Il padiglione dove Moulay Ismail riceveva gli ambasciatori stranieri, poi diventato laboratorio delle uniformi militari. Sotto la piazza davanti si aprono le grandi sale a volta di Habs Qara, che la tradizione chiama prigione degli schiavi cristiani: per la maggior parte degli studiosi erano magazzini o silos.",
        "come": "A piedi dalla piazza Lalla Aouda, verso il mausoleo.",
        "quando": "Insieme al mausoleo, nel pomeriggio.",
        "tempo": "30-45 minuti",
        "lat": 33.89113,
        "lng": -5.56462
      },
      {
        "nome": "Bacino dell'Agdal",
        "testo": "Il grande bacino rettangolare, circa 149 per 319 metri, che serviva la riserva d'acqua del palazzo ed era alimentato dalla Casa delle dieci norie. Accanto c'è l'Heri es-Souani; intorno all'acqua i meknassi vengono a passeggiare la sera.",
        "come": "Petit taxi dalla medina, insieme all'Heri es-Souani.",
        "quando": "Al tramonto.",
        "tempo": "20-30 minuti",
        "costo": "Gratis",
        "lat": 33.88159,
        "lng": -5.56013
      },
      {
        "nome": "Bab Berdaine",
        "testo": "La porta nord della medina, costruita o ricostruita sotto Moulay Ismail, accanto al quartiere e alla moschea omonimi. Da qui partono i souk degli artigiani, molto meno turistici di quelli di Fès.",
        "come": "A piedi dalla Medersa Bou Inania, attraverso i souk, 15 minuti verso nord.",
        "quando": "Mattina, quando le botteghe sono aperte.",
        "tempo": "1 ora con i souk",
        "lat": 33.90107,
        "lng": -5.56831
      },
      {
        "nome": "Mellah e Bab el-Khemis",
        "testo": "Il quartiere ebraico che Moulay Ismail spostò a ovest della kasbah, con il vecchio cimitero israelita e il mercato. Poco lontano c'è Bab el-Khemis, una delle porte aperte dal sultano nei suoi lavori sulla medina.",
        "come": "A piedi da el-Hedim, verso ovest.",
        "quando": "Mattina.",
        "tempo": "45 minuti",
        "lat": 33.89235,
        "lng": -5.57174
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Volubilis",
          "Fine mattina: Moulay Idriss",
          "Pomeriggio: Bab Mansour, el-Hedim e il mausoleo di Moulay Ismail"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: Volubilis e Moulay Idriss",
          "Giorno 2: Meknès, con Heri es-Souani, la medersa e Dar Jamai"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: Volubilis la mattina presto e Moulay Idriss, cena a el-Hedim",
          "Giorno 2: Bab Mansour, piazza Lalla Aouda, Koubba el-Khayatine, mausoleo, poi Heri es-Souani e il bacino dell'Agdal al tramonto",
          "Giorno 3: medersa, Dar Jamai, i souk fino a Bab Berdaine e il Mellah"
        ]
      }
    ],
    zone: [
      {
        "nome": "Medina",
        "perChi": "chi vuole dormire vicino a el-Hedim",
        "testo": "Riad e guest house a pochi passi da Bab Mansour."
      },
      {
        "nome": "Ville Nouvelle",
        "perChi": "chi arriva in auto",
        "testo": "Hotel più semplici da raggiungere in auto; per la medina serve il taxi."
      },
      {
        "nome": "Vicino a Volubilis",
        "perChi": "chi vuole il sito all'apertura",
        "testo": "Qualche hotel e guesthouse tra gli ulivi intorno alle rovine: serve l'auto, ma si entra a Volubilis prima del caldo e dei gruppi."
      }
    ],
    sapori: [
      { nome: 'Olive e olio della piana', testo: 'La zona di Volubilis e Meknès è terra di ulivi fin dall\'epoca romana.' },
      { nome: 'Tajine', testo: 'Nei ristoranti intorno a el-Hedim.' },
      { nome: 'Harira', testo: 'La zuppa di legumi che si trova ovunque.' },
    ],
    attenzioni: [
      'A Volubilis si offrono guide: concordare prezzo e durata prima di partire, e chiedere il tesserino ufficiale.',
      'Il taxi per Volubilis e Moulay Idriss va concordato prima, con attesa e ritorno inclusi.',
      'Abiti coprenti a Moulay Idriss, che è una città santa.',
    ],
    gite: [
      {
        "nome": "Fès",
        "distanza": "circa 70 km, un'ora",
        "come": "In auto in autostrada o in treno ONCF",
        "testo": "La medina più grande del Marocco, con le concerie e la Medersa Bou Inania. In giornata si vede poco: meglio dormirci almeno due notti."
      },
      {
        "nome": "Ifrane e il Medio Atlante",
        "distanza": "circa 66 km, 1h30",
        "come": "In auto verso sud-est",
        "testo": "La cittadina di montagna con tetti spioventi e parchi, a oltre 1.600 metri, e più avanti le foreste di cedri intorno ad Azrou, dove vivono le bertucce."
      }
    ],
    faq: [
      {
        "domanda": "Meglio dormire a Meknès o fare Volubilis in giornata da Fès?",
        "risposta": "Da Fès si fa in giornata, ma dormendo a Meknès si arriva a Volubilis presto e la mattina dopo si gira la città di Moulay Ismail con calma."
      },
      {
        "domanda": "Quanto costa entrare a Volubilis?",
        "risposta": "Circa 70 MAD a persona. All'ingresso ci sono guide ufficiali a pagamento: prezzo e durata vanno concordati prima."
      },
      {
        "domanda": "I non musulmani possono entrare nei monumenti religiosi?",
        "risposta": "Nel mausoleo di Moulay Ismail sì, con abiti coprenti. Il mausoleo di Moulay Idriss e le moschee in uso non sono aperti ai non musulmani."
      },
      {
        "domanda": "Quanto tempo serve a Volubilis?",
        "risposta": "Un paio d'ore per il percorso del sito con i mosaici. D'estate conviene entrare all'apertura, perché non c'è quasi ombra."
      },
      {
        "domanda": "Meknès si gira a piedi?",
        "risposta": "La medina e la città imperiale intorno a Bab Mansour sì. Per l'Heri es-Souani e il bacino dell'Agdal serve un petit taxi."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: ['volubilis-mosaici'],
    tripSlugs: ['marocco-citta-imperiali'],
    imageAlt: "L'Arco di Caracalla tra le rovine romane di Volubilis, vicino a Meknès, Marocco",
    immagine: '/images/marocco/meknes-volubilis.webp',
  },
  {
    slug: 'rabat',
    paeseSlug: 'marocco',
    ordine: 10,
    nome: 'Rabat (e la Moschea Hassan II di Casablanca)',
    tipologia: ['città', 'cultura', 'città imperiale', 'mare'],
    giorniConsigliati: '1-2 giorni, più mezza giornata a Casablanca',
    visitataPersonalmente: true,
    introduzione:
      'La capitale del Marocco dal 1912, rimasta tale dopo l\'indipendenza del 1956, sulla foce del Bou Regreg, di fronte a Salé. Patrimonio UNESCO dal 2012, con la città vecchia e quella moderna. A circa 95 km di strada c\'è Casablanca, con la Moschea Hassan II.',
    percheAndarci:
      'Per la Kasbah degli Oudaya sul mare, la Torre Hassan e lo Chellah, in una città ordinata dove si gira senza pressioni. Poi Casablanca per la sua moschea.',
    cosaVedere: [
      'La Kasbah degli Oudaya',
      'I Giardini andalusi',
      'La Torre Hassan',
      'Il Mausoleo di Mohammed V',
      'Lo Chellah',
      'La Moschea Hassan II a Casablanca',
    ],
    cosaFare: ['Il belvedere della kasbah sul fiume e sull\'Atlantico', 'Il tour guidato della Moschea Hassan II'],
    comeArrivare:
      "In auto da Meknès (circa 140 km, quasi 2 ore) e da Casablanca (circa 95 km, poco più di un'ora). In alternativa il treno ONCF, con le stazioni di Rabat Ville e Rabat Agdal: da Rabat Agdal passa anche l'alta velocità Al Boraq per Tangeri e Casablanca. C'è anche l'aeroporto di Rabat-Salé, a pochi chilometri dal centro. In città ci si muove a piedi e con il tram, che arriva fino a Salé.",
    comeSpostarsi: 'A piedi e in tram, che collega Rabat e Salé dal 2011.',
    periodoMigliore: 'tutto l\'anno, con la primavera e l\'autunno più piacevoli',
    costi: "Moschea Hassan II 140 MAD; musei della Fondazione nazionale dei musei da 20 a 60 MAD. Budget giornaliero a persona, indicativo: basso 40-60 € (riad semplice in medina, pasti nei locali, tram); medio 80-130 € (riad o hotel in centro, ristoranti, un paio di musei); alto 200 € e oltre (hotel di fascia alta, cene curate, auto con autista per Casablanca).",
    erroriDaEvitare: [
      'Arrivare alla Moschea Hassan II in pantaloncini o senza maniche: non si entra',
      'Andare alla Moschea Hassan II senza controllare i turni: il venerdì sono meno',
    ],
    miaEsperienza:
      "È stata l'ultima tappa del mio giro nel Marocco del nord: un giorno tra la Kasbah degli Oudaya, la Torre Hassan e lo Chellah, poi verso Casablanca per la Moschea Hassan II e il volo di rientro.",
    // GUIDA-START
    luoghi: [
      {
        nome: 'Kasbah degli Oudaya',
        testo:
          'La cittadella costruita dagli Almohadi verso il 1150 sulla foce del Bou Regreg. Si entra dalla porta di Bab Oudaya, fatta tra il 1195 e il 1199, e si cammina tra le case bianche e blu fino al belvedere su Salé e sull\'Atlantico. Nel padiglione di Moulay Ismail c\'è il Museo nazionale dei gioielli, riaperto nel 2023.',
        come: 'A piedi dalla medina. Ingresso libero alla kasbah.',
        quando: 'Mattina o tardo pomeriggio.',
        tempo: 'un\'ora o poco più',
        "lat": 34.03056,
        "lng": -6.83556
      },
      {
        nome: 'Giardini andalusi',
        testo: 'Il giardino creato tra il 1915 e il 1918, durante il protettorato francese, sul modello dei giardini moreschi di al-Andalus, dentro la kasbah.',
        come: 'Dentro la Kasbah degli Oudaya.',
        tempo: 'mezz\'ora circa',
        "lat": 34.03005,
        "lng": -6.83538
      },
      {
        nome: 'Torre Hassan e Mausoleo di Mohammed V',
        testo:
          'La Torre Hassan è il minareto mai finito della grande moschea voluta dal sultano almohade Yaqub al-Mansur, iniziata nel 1191 e lasciata incompiuta alla sua morte, nel 1199. Accanto c\'è il Mausoleo di Mohammed V, completato nel 1971, dove sono sepolti anche i figli, il re Hassan II e il principe Abdallah, con la guardia d\'onore all\'ingresso.',
        come: 'A piedi o in tram.',
        quando: 'Mattina o tardo pomeriggio.',
        tempo: 'un\'ora circa',
        consiglio: 'Abiti coprenti e niente foto alle guardie senza chiedere.',
        "lat": 34.0241,
        "lng": -6.82272
      },
      {
        nome: 'Chellah',
        testo:
          'Il luogo dove si sovrappongono le rovine della città romana di Sala e la necropoli dei Merinidi, iniziata nel 1284-85. La porta principale è del 1339. Sugli alberi e sul vecchio minareto nidificano le cicogne. Le rovine hanno ospitato per anni il festival Jazz au Chellah.',
        come: 'Petit taxi o a piedi dalla Torre Hassan.',
        quando: 'Pomeriggio, quando la luce è più morbida.',
        tempo: 'un\'ora circa',
        "lat": 34.00667,
        "lng": -6.82028
      },
      {
        nome: 'Moschea Hassan II (Casablanca)',
        testo:
          'La grande moschea sul mare di Casablanca, una delle poche in Marocco che i non musulmani possono visitare, solo con il tour guidato. Il tour passa dalla sala di preghiera, dalla sala del minareto e dalle sale delle abluzioni.',
        come: 'In auto da Rabat, circa 95 km lungo la costa.',
        quando:
          'Turni guidati più volte al giorno, la mattina e nel primo pomeriggio; il venerdì sono meno. Gli orari aggiornati sono su fmh2.ma, dove sono indicati in ora GMT.',
        tempo: 'un\'ora circa',
        costo: '140 MAD per gli adulti stranieri (fmh2.ma, novembre 2026)',
        url: 'https://fmh2.ma/',
        consiglio: 'Spalle, busto e gambe coperti fin sotto le ginocchia: niente pantaloncini né canottiere. Le scarpe si tolgono all\'ingresso, con i sacchetti dati alla porta.',
        "orari": "Turni guidati più volte al giorno, la mattina e nel primo pomeriggio; il venerdì sono meno",
        "lat": 33.60734,
        "lng": -7.63256
      },
      {
        "nome": "Museo nazionale della parura",
        "testo": "Il museo dentro la Kasbah degli Oudaya, in un edificio finito sotto Moulay Ismail tra il 1672 e il 1694. È dedicato ai gioielli e agli ornamenti del Marocco, con la collezione di gioielli amazigh messa a disposizione dal re Mohammed VI, in cinque sezioni.",
        "come": "A piedi dentro la kasbah, all'estremità ovest, vicino ai Giardini andalusi.",
        "quando": "Mattina, prima del belvedere.",
        "tempo": "45 minuti",
        "costo": "60 MAD per gli stranieri (circa 5,50 €, 2026)",
        "orari": "10-18, chiuso il martedì",
        "url": "https://fnm.ma/museums/39",
        "lat": 34.03049,
        "lng": -6.8357
      },
      {
        "nome": "Medina e rue des Consuls",
        "testo": "La medina di Rabat sta tra la Kasbah degli Oudaya e il Muro andaluso: piccola, piana e ordinata, si gira senza le pressioni di Fès o Marrakech. La rue des Consuls, dove abitavano i consoli europei, è oggi la via dei tappeti, del cuoio e dell'artigianato.",
        "come": "A piedi dalla kasbah, scendendo verso il centro.",
        "quando": "Tardo pomeriggio, quando la medina si riempie.",
        "tempo": "1-1,5 ore",
        "costo": "Gratis",
        "lat": 34.028,
        "lng": -6.83403
      },
      {
        "nome": "Bab er-Rouah",
        "testo": "La più bella porta delle mura almohadi, costruita sotto Yaqub al-Mansur alla fine del XII secolo, con l'arco in pietra decorato da fasce scolpite. Il nome vuol dire «porta dei venti».",
        "come": "A piedi o in tram dal centro moderno, lungo le mura.",
        "quando": "Tardo pomeriggio, con la luce radente sulla pietra.",
        "tempo": "15-20 minuti",
        "costo": "Gratis",
        "lat": 34.01283,
        "lng": -6.83764
      },
      {
        "nome": "Museo Mohammed VI d'arte moderna e contemporanea",
        "testo": "Il primo grande museo d'arte moderna del Marocco, inaugurato nel 2014. Conserva più di 500 dipinti dei maestri marocchini, da Gharbaoui a Belkahia e Melehi, e ospita mostre temporanee internazionali.",
        "come": "A piedi o in tram, sull'avenue Moulay Hassan, nel centro moderno.",
        "quando": "Pomeriggio.",
        "tempo": "1-1,5 ore",
        "costo": "60 MAD per gli stranieri (circa 5,50 €, 2026)",
        "orari": "10-18, chiuso il martedì",
        "url": "https://fnm.ma/museums/31",
        "lat": 34.01528,
        "lng": -6.83278
      },
      {
        "nome": "Museo di storia e delle civiltà",
        "testo": "L'ex museo archeologico nazionale, con reperti dalla preistoria alle dinastie islamiche. La sala dei bronzi romani trovati a Volubilis, con la testa di Giuba II e l'efebo, è il motivo principale per entrare.",
        "come": "A piedi, in rue El Brihi, vicino alla moschea As-Sunna.",
        "quando": "Mattina o primo pomeriggio.",
        "tempo": "1 ora",
        "costo": "20 MAD adulti (circa 2 €, 2026)",
        "orari": "10-18, chiuso il martedì",
        "url": "https://fnm.ma/museums/27",
        "consiglio": "Utile prima o dopo Volubilis, per vedere i pezzi migliori del sito.",
        "lat": 34.01361,
        "lng": -6.83139
      },
      {
        "nome": "Cattedrale di Saint-Pierre",
        "testo": "La cattedrale cattolica di Rabat, inaugurata nel 1921 nel quartiere costruito durante il protettorato francese. Dà sulla piazza del Golan, nel cuore della città nuova.",
        "come": "A piedi dal Museo Mohammed VI, pochi minuti.",
        "quando": "Di passaggio, nel centro moderno.",
        "tempo": "15 minuti",
        "lat": 34.0179,
        "lng": -6.83125
      },
      {
        "nome": "Museo nazionale della fotografia (Forte Rottembourg)",
        "testo": "Un forte costruito tra il 1873 e il 1894, il primo edificio in cemento armato del Marocco, restaurato e aperto nel 2020 come museo della fotografia. Sta sulla scogliera a ovest della medina, sopra l'Atlantico.",
        "come": "In taxi dalla medina, lungo la costa verso ovest.",
        "quando": "Pomeriggio, con la vista sull'oceano.",
        "tempo": "1 ora",
        "costo": "20 MAD adulti (circa 2 €, 2026)",
        "orari": "10-18, chiuso il martedì",
        "url": "https://fnm.ma/museums/36",
        "lat": 34.025,
        "lng": -6.8509
      },
      {
        "nome": "Salé e la medersa merinide",
        "testo": "La città sull'altra riva del Bou Regreg, più popolare e meno visitata di Rabat, con una medina dai monumenti merinidi. Vicino alla Grande Moschea c'è la madrasa di Abu al-Hasan, del XIV secolo, con legni e stucchi scolpiti.",
        "come": "In tram da Rabat, attraversando il ponte sul Bou Regreg, poi a piedi.",
        "quando": "Mattina.",
        "tempo": "1,5-2 ore",
        "lat": 34.03996,
        "lng": -6.82725
      }
    ],
    programmi: [
      {
        "titolo": "1 giorno",
        "tappe": [
          "Mattina: Kasbah degli Oudaya e Giardini andalusi",
          "Pomeriggio: Torre Hassan e Mausoleo di Mohammed V",
          "Fine pomeriggio: Chellah"
        ]
      },
      {
        "titolo": "2 giorni",
        "tappe": [
          "Giorno 1: come sopra",
          "Giorno 2: in auto a Casablanca e tour della Moschea Hassan II"
        ]
      },
      {
        "titolo": "3 giorni",
        "tappe": [
          "Giorno 1: Kasbah degli Oudaya, Museo della parura, medina e rue des Consuls",
          "Giorno 2: Torre Hassan, Mausoleo di Mohammed V, Museo Mohammed VI, Bab er-Rouah e Chellah",
          "Giorno 3: in auto a Casablanca e tour della Moschea Hassan II"
        ]
      }
    ],
    zone: [
      {
        "nome": "Medina di Rabat",
        "perChi": "chi vuole dormire vicino alla kasbah",
        "testo": "Riad a pochi minuti dalla Kasbah degli Oudaya. Più tranquilla della medina di Fès."
      },
      {
        "nome": "Centro moderno e Agdal",
        "perChi": "chi arriva in auto o vuole comodità",
        "testo": "Hotel nella città moderna, con il tram per la medina."
      },
      {
        "nome": "Hassan e il lungofiume",
        "perChi": "chi vuole stare tra medina e Torre Hassan",
        "testo": "La zona tra le mura della medina e la Torre Hassan, con hotel e il tram sotto casa: si va a piedi sia alla kasbah sia al mausoleo."
      }
    ],
    sapori: [
      { nome: 'Pesce dell\'Atlantico', testo: 'Pesce alla griglia nei ristoranti verso il porto e la foce del fiume.' },
      { nome: 'Tè alla menta', testo: 'Nei caffè della kasbah e della medina.' },
    ],
    attenzioni: [
      'Alla Moschea Hassan II si entra solo con il tour guidato e con abiti coprenti: il prezzo ufficiale è quello del sito fmh2.ma.',
      'Borseggi nelle zone affollate e sulle spiagge.',
      'Taxi: chiedere il tassametro o concordare il prezzo prima.',
    ],
    gite: [
      {
        "nome": "Casablanca",
        "distanza": "circa 95 km, poco più di un'ora",
        "come": "In auto in autostrada o in treno ONCF",
        "testo": "Per la Moschea Hassan II sul mare, con il tour guidato, il quartiere Habous e i palazzi Art Déco del centro."
      },
      {
        "nome": "Lago di Sidi Boughaba e Mehdia",
        "distanza": "circa 36 km, tre quarti d'ora",
        "come": "In auto verso nord, vicino a Kenitra",
        "testo": "Una riserva naturale con un lago d'acqua dolce dietro le dune, buona per gli uccelli acquatici, e poco più in là la spiaggia di Mehdia, frequentata dai surfisti di Rabat."
      },
      {
        "nome": "Meknès e Volubilis",
        "distanza": "circa 140 km, quasi 2 ore",
        "come": "In auto in autostrada o in treno ONCF",
        "testo": "La città di Moulay Ismail e le rovine romane di Volubilis: in giornata si fa una delle due, meglio dormire a Meknès."
      }
    ],
    faq: [
      {
        "domanda": "Quanti giorni servono a Rabat?",
        "risposta": "Un giorno basta per la Kasbah degli Oudaya, la Torre Hassan e lo Chellah. Con due o tre si aggiungono i musei, Salé e Casablanca."
      },
      {
        "domanda": "Si può visitare la Moschea Hassan II?",
        "risposta": "Sì, solo con il tour guidato, a 140 MAD per gli adulti stranieri. Gli orari dei turni sono su fmh2.ma e servono abiti coprenti fino sotto le ginocchia."
      },
      {
        "domanda": "Rabat è sicura e tranquilla da girare?",
        "risposta": "È una delle città più ordinate del Marocco e si gira senza pressioni. Restano i borseggi nelle zone affollate, come in ogni capitale."
      },
      {
        "domanda": "Il Mausoleo di Mohammed V si visita?",
        "risposta": "Sì, l'ingresso è gratuito e aperto anche ai non musulmani, con abiti composti. Le guardie d'onore si fotografano solo chiedendo."
      },
      {
        "domanda": "Come ci si muove tra Rabat e Salé?",
        "risposta": "Con il tram, che dal 2011 collega le due città attraverso il ponte sul Bou Regreg. In alternativa i petit taxi, con il tassametro."
      },
      {
        "domanda": "Quali musei di Rabat sono chiusi il martedì?",
        "risposta": "Quelli della Fondazione nazionale dei musei: Museo Mohammed VI, Museo di storia e delle civiltà, Museo della parura e Museo della fotografia, aperti 10-18 negli altri giorni."
      }
    ],
    // GUIDA-END
    esperienzeSlugs: ['moschea-hassan-ii'],
    tripSlugs: ['marocco-citta-imperiali'],
    imageAlt: "La porta almohade di Bab Oudaya e le mura della Kasbah degli Oudaya a Rabat, Marocco",
    immagine: '/images/marocco/rabat.webp',
  },
]
