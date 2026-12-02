import type { Guida } from './types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * Guida PDF «Okinawa d'estate». Il percorso viene da src/content/viaggi/92-okinawa-estate.md
 * (13 giorni, isola principale, Kerama, Miyako, Yaeyama). Il markdown non contiene ricordi
 * personali: la guida è scritta in forma impersonale.
 *
 * Le parti di Paese (ingresso, soldi, telefono, salute, ambasciata, frasario) vengono dalla
 * guida Giappone (src/content/guide/giappone-itinerario.ts), senza modificarla; qui si tolgono
 * le righe che valgono solo per Tokyo, Kyoto e i sakura e si aggiungono quelle di Okinawa.
 *
 * Distanze e tempi su strada: OSRM su OpenStreetMap. Traghetti e voli: distanza in linea d'aria,
 * tempi dalle fonti. Coordinate: OpenStreetMap, riprese da src/content/destinazioni/giappone.ts.
 * Verifiche sul web del 2-3/12/2026.
 */

const fontiGiapponeUsate = [
  'vs', 'vjw', 'taxfree', 'taxfree-faq', 'jesta', 'tassa-partenza', 'mhlw', 'fcdo-salute',
  'jnto-tic', 'fcdo-ospedali', 'jnto-soldi', 'jnto-ic', 'pasmo', 'jnto-faq', 'jnto-wifi',
  'jnto-corrente', 'jnto-medici', 'safety-tips', 'jnto-emergenze', 'jnto-hotline', 'amb',
  'amb-emergenze', 'osm',
]

const sezione = (titolo: string) => gp.primaDiPartire.find((s) => s.titolo === titolo)!

export const guidaOkinawaEstate: Guida = {
  slug: 'okinawa-estate',
  tripSlug: 'okinawa-estate',
  paese: 'Giappone',
  titolo: "Okinawa d'estate",
  sottotitolo:
    "Naha e Shuri, le Kerama, Churaumi e Yanbaru, Miyako, Ishigaki con Iriomote e Taketomi. Tredici giorni di isole, con tutto quello che serve per rifarli.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Okinawa è il Giappone del mare tropicale: barriera corallina, mangrovie e la cultura di un regno, quello delle Ryukyu, che per secoli è stato a sé. Il giro dura tredici giorni con quattro basi: Naha, Zamami nelle Kerama, la penisola di Motobu, Miyako e Ishigaki.",
    "Sul sito c'è il percorso giorno per giorno. Qui c'è quello che serve in tasca: tempi e chilometri delle tratte, traghetti e voli, indirizzi, orari e biglietti, coordinate da aprire nel telefono, i numeri utili e il lavoro da fare prima di partire.",
    "Prezzi e regole sono stati ricontrollati a dicembre 2026 sulle fonti ufficiali, elencate in fondo. In Giappone i prezzi esposti comprendono già l'imposta. Dove non è stato possibile verificare un dato, è segnato nella pagina «Da verificare».",
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con tratte in auto, traghetto e aereo, minuti e chilometri, coordinate GPS e un QR verso la pagina del sito',
    "Il castello di Shuri dopo la riapertura del Seiden (23 novembre 2026): biglietto a 1.000 yen e ingresso a orario",
    'Traghetti per Zamami con le tariffe del villaggio, e cosa fare quando il mare li ferma',
    'Stagione delle piogge, tifoni e meduse: quando andare e come tenersi un margine',
    "Guidare a Okinawa: patente internazionale, guida a sinistra, assicurazione",
    "Numeri di emergenza, il centro medico multilingue di Okinawa, l'Ambasciata a Tokyo e il corrispondente consolare a Naha, ospedali lungo il percorso",
    'Foglio budget con i costi in yen al cambio BCE, lista per la valigia, frasario giapponese con romaji e kana',
  ],
  tappe: [
    { nome: 'Naha', gps: [26.216, 127.6873], giorno: 'G1-2 · G5 · G7', etichetta: 'destra' },
    { nome: 'Zamami', gps: [26.229, 127.3035], giorno: 'G3-4', etichetta: 'sinistra' },
    { nome: 'Motobu · Churaumi', gps: [26.6944, 127.8779], giorno: 'G5-6', etichetta: 'sinistra' },
    { nome: 'Capo Hedo', gps: [26.8728, 128.2639], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Miyako', gps: [24.8055, 125.2811], giorno: 'G8-9', etichetta: 'sopra' },
    { nome: 'Ishigaki', gps: [24.338, 124.156], giorno: 'G10-13', etichetta: 'destra' },
    { nome: 'Iriomote', gps: [24.34, 123.81], giorno: 'G11', etichetta: 'sotto' },
    { nome: 'Taketomi', gps: [24.3297, 124.0867], giorno: 'G12', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Naha',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Si arriva a Naha di solito nel pomeriggio, con un volo interno da Tokyo o Osaka. La monorotaia Yui Rail parte dalla stazione collegata al terminal e in un quarto d'ora arriva a Kencho-mae o a Makishi, ai due capi di Kokusai-dori. L'auto non serve ancora. La prima sera è su Kokusai-dori e nelle vie coperte come Heiwa-dori, con una izakaya dove suonano il sanshin, il liuto a tre corde dell'isola, e i primi piatti di Okinawa: goya champuru, soki soba, rafute. Da bere, birra Orion o awamori allungato con acqua e ghiaccio.",
      tratte: [
        { da: 'Aeroporto di Naha', a: 'Kokusai-dori', km: 6, minuti: 15, mezzo: 'Yui Rail' },
      ],
      luoghi: [
        {
          nome: 'Kokusai-dori',
          indirizzo: 'Tra le stazioni Yui Rail di Kencho-mae e Makishi, Naha',
          biglietto: 'Libero',
          gps: [26.21597, 127.68728],
          nota: "Circa un chilometro e mezzo. Chi ha voglia di camminare scende a Makishi e la percorre a piedi fino a Kencho-mae.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Per dormire, la zona tra Kencho-mae e Makishi è la più comoda: a piedi dai locali e vicina alla Yui Rail e al porto di Tomari (60-140 € a notte secondo la scheda del sito).",
      nota: "Nei fine settimana d'estate i locali con musica dal vivo vanno prenotati. L'auto a noleggio si ritira il giorno 5, prenotata da casa per luglio e agosto.",
      costiNoti: ['Yui Rail aeroporto-Kencho-mae circa 290 yen, Makishi circa 320 yen; il JR Pass non vale'],
    },
    {
      numero: 2,
      titolo: 'Naha: Shuri, il mercato e la storia',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "La mattina il castello di Shuri, sede dei re delle Ryukyu e Patrimonio UNESCO con gli altri siti gusuku dell'isola. Il Seiden, il palazzo principale bruciato nel 2019, ha riaperto il 23 novembre 2026: per entrare all'interno serve un biglietto con data e ora. Si sale con la Yui Rail fino a Shuri e poi a piedi, in salita, una quindicina di minuti. A pranzo il mercato pubblico di Makishi: il pesce si sceglie al piano terra e si fa cucinare al piano di sopra. Il pomeriggio è per la battaglia di Okinawa del 1945: il Parco della Pace a Itoman, con il museo della prefettura e le lapidi con i nomi di tutti i caduti, e vicino il memoriale Himeyuri, dedicato alle studentesse infermiere.",
      tratte: [
        { da: 'Kokusai-dori', a: 'Shuri', km: 5, minuti: 30, mezzo: 'Yui Rail e 15 minuti a piedi' },
        { da: 'Naha', a: 'Parco della Pace (Itoman)', km: 17, minuti: 31, mezzo: 'taxi o auto' },
      ],
      luoghi: [
        {
          nome: 'Castello di Shuri (Shurijo)',
          indirizzo: '1-2 Kinjo-cho, Shuri, Naha 903-0815',
          orari: "Dalla scheda del sito: 8:30-19:00, fino alle 18:00 da dicembre a marzo, ultimo ingresso mezz'ora prima. Controlla sul sito del parco prima di andare.",
          biglietto: "Area a pagamento 1.000 yen per gli adulti dal 23 novembre 2026 (prima 400). L'interno del Seiden solo con prenotazione a data e ora, senza sovrapprezzo",
          telefono: '+81 98-886-2020',
          web: 'oki-park.jp/shurijo/en',
          gps: [26.21703, 127.71948],
          nota: "Nelle prime settimane dopo la riapertura le fasce si esauriscono: prenota prima di salire. Senza prenotazione si vede il Seiden da fuori.",
          fonti: ['shuri', 'shuri-2026', 'shuri-tariffe', 'osm'],
        },
        {
          nome: 'Mercato pubblico di Makishi',
          indirizzo: 'Nelle vie coperte che partono da Kokusai-dori, Naha',
          biglietto: 'Ingresso libero; la cottura al piano di sopra si paga a parte, a persona',
          gps: [26.21453, 127.68828],
          fonti: ['osm'],
        },
        {
          nome: 'Parco della Pace e museo della pace della prefettura',
          indirizzo: 'Mabuni, Itoman',
          orari: 'Museo 9:00-17:00, ultimo ingresso 16:30; chiuso dal 29 dicembre al 3 gennaio (dalla scheda del sito)',
          biglietto: 'Parco libero; museo circa 300 yen',
          gps: [26.095, 127.72356],
          nota: 'Il 23 giugno, Irei no Hi, è la giornata in ricordo dei caduti della battaglia.',
          fonti: ['osm'],
        },
        {
          nome: 'Memoriale Himeyuri',
          indirizzo: 'Ihara, Itoman',
          orari: '9:00-17:25, ultimo ingresso 17:00 (dalla scheda del sito)',
          biglietto: 'Circa 450 yen',
          gps: [26.09635, 127.69033],
          nota: 'Si visita in silenzio.',
          fonti: ['osm'],
        },
      ],
      mangiare: [
        {
          nome: 'Mercato pubblico di Makishi',
          cosa: 'Pranzo di pesce scelto al banco e cucinato al piano di sopra',
          gps: [26.21453, 127.68828],
          stato: 'usato',
          avviso: 'Il pesce si paga al banco, la cottura al ristorante: chiedi il prezzo prima.',
          fonti: ['osm'],
        },
      ],
      dormire: 'Naha, zona Kokusai-dori.',
      nota: "Il bus per Itoman è lento: per mezza giornata conviene il taxi o un'auto a ore.",
      costiNoti: ['Castello di Shuri 1.000 yen', 'Museo della pace circa 300 yen · Himeyuri circa 450 yen'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Zamami, isole Kerama',
      paginaSito: '/destinazioni/giappone/isole-kerama',
      racconto:
        "Dal porto di Tomari partono il traghetto Ferry Zamami, circa due ore, e il veloce Queen Zamami, circa un'ora. Le Kerama sono parco nazionale, famose per il mare che qui chiamano Kerama blue. Zamami ha un solo villaggio intorno al porto: si lasciano le valigie e il pomeriggio si va a Furuzamami, con lo snorkeling da riva, a una ventina di minuti a piedi. Il giorno dopo, all'alba, Ama beach: le tartarughe marine mangiano l'erba vicino a riva e si guardano a distanza, senza toccarle e senza inseguirle. Poi una barca per le isolette disabitate e, la sera, il tramonto dal belvedere di Kaminohama.",
      tratte: [
        { da: 'Naha (porto di Tomari)', a: 'Zamami', km: 40, minuti: 60, mezzo: 'Queen Zamami, veloce (Ferry Zamami circa 120 minuti)' },
      ],
      luoghi: [
        {
          nome: 'Porto di Tomari, biglietteria dei traghetti per Zamami',
          indirizzo: 'Tomari Port, Naha',
          biglietto: 'Ferry Zamami 2.900 yen, Queen Zamami 3.950 yen a tratta, più 100 yen di tassa per chi sbarca a Zamami',
          telefono: '+81 98-868-4567 (prenotazioni, ufficio di Naha, 10:00-17:00)',
          web: 'vill.zamami.okinawa.jp',
          gps: [26.2296, 127.6838],
          nota: "Prenotazione online sul sito del villaggio, anche in inglese. Il veloce in estate si esaurisce. Ogni anno si ferma qualche settimana in autunno per manutenzione (nel 2026 dal 20 ottobre al 3 dicembre). Arriva al porto mezz'ora prima per ritirare i biglietti.",
          fonti: ['zamami-tariffe', 'zamami', 'osm'],
        },
        {
          nome: 'Furuzamami beach',
          biglietto: 'Libera; noleggio di maschera, pinne e ombrelloni e docce a pagamento',
          gps: [26.22375, 127.30871],
          nota: 'Il corallo comincia a pochi passi da riva: con la bassa marea si nuota piano, senza appoggiare i piedi.',
          fonti: ['osm'],
        },
        {
          nome: 'Ama beach',
          biglietto: 'Libera',
          gps: [26.2269, 127.29197],
          nota: 'Meglio la mattina presto, prima dei gruppi in gita da Naha. Non pinneggiare vicino al fondo.',
          fonti: ['osm'],
        },
        {
          nome: 'Belvedere di Kaminohama',
          biglietto: 'Libero',
          gps: [26.22841, 127.28306],
          nota: 'Guarda a ovest sulle altre Kerama: è il posto del tramonto. In bici o scooter a noleggio dal porto.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Pensioni e piccoli hotel nel villaggio di Zamami, intorno al porto. Pochi ristoranti: la cena si prenota. Contanti per i locali piccoli.",
      nota: "La sera del giorno 4 controlla il traghetto di ritorno: con il mare grosso le corse veloci saltano. Telefono per informazioni sulle navi: +81 98-987-2614.",
      costiNoti: ['Queen Zamami andata e ritorno 7.900 yen più 100 yen di tassa', 'Ferry Zamami andata e ritorno 5.800 yen più 100 yen di tassa'],
    },
    {
      numero: 5,
      titolo: 'Ritorno a Naha e verso il nord: Churaumi',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Traghetto del mattino per Naha, ritiro dell'auto e circa due ore di strada verso la penisola di Motobu, con l'autostrada di Okinawa fino a Nago e poi la statale lungo la costa. L'Okinawa Churaumi Aquarium, dentro l'Ocean Expo Park, ha la vasca Kuroshio con squali balena e mante. Il momento migliore è il tardo pomeriggio, quando le gite sono ripartite. Nel parco ci sono anche la spiaggia di Emerald e gli spettacoli dei delfini, gratuiti.",
      tratte: [
        { da: 'Zamami', a: 'Naha (porto di Tomari)', km: 40, minuti: 60, mezzo: 'Queen Zamami' },
        { da: 'Naha', a: 'Churaumi (Motobu)', km: 89, minuti: 110 },
      ],
      luoghi: [
        {
          nome: 'Okinawa Churaumi Aquarium',
          indirizzo: '424 Ishikawa, Motobu-cho, Kunigami-gun 905-0206',
          orari: "Di norma 8:30-18:30, ultimo ingresso 17:30; più tardi in alcune settimane d'estate, con date che cambiano ogni anno",
          biglietto: '2.180 yen adulti',
          telefono: '+81 980-48-3748',
          web: 'churaumi.okinawa/en',
          gps: [26.69439, 127.87794],
          fonti: ['churaumi', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Pensioni e piccoli hotel a Motobu o Nakijin, da prenotare per luglio e agosto (90-200 € secondo la scheda del sito). I ristoranti chiudono presto.',
      nota: "Le agenzie di noleggio hanno spesso gli uffici fuori città, con una navetta: sceglierne una sulla strada per il nord. L'autostrada è a pedaggio; con la carta ETC dell'auto si passa senza fermarsi.",
      costiNoti: ['Churaumi 2.180 yen'],
    },
    {
      numero: 6,
      titolo: 'Motobu: Kouri, Bise e Nakijin',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "La mattina presto il ponte di Kouri, quasi due chilometri sopra l'acqua bassa e trasparente, gratuito: si parcheggia sull'isolotto di Yagaji o sull'isola di Kouri e si guarda il mare da riva. Poi Bise, con i viali di alberi fukugi piantati contro il vento dei tifoni: si gira a piedi o in bici, all'ombra, nelle ore calde. Nel pomeriggio le mura curve del castello di Nakijin, sito gusuku UNESCO, con la vista sulla costa fino a Kouri.",
      tratte: [
        { da: 'Motobu (Churaumi)', a: 'Isola di Kouri', km: 19, minuti: 35 },
        { da: 'Isola di Kouri', a: 'Castello di Nakijin', km: 15, minuti: 25 },
      ],
      luoghi: [
        {
          nome: 'Ponte e isola di Kouri',
          biglietto: 'Libero',
          gps: [26.68598, 128.01694],
          fonti: ['osm'],
        },
        {
          nome: 'Viali di fukugi di Bise',
          biglietto: 'Libero',
          gps: [26.70304, 127.88439],
          nota: 'Le case sono abitate: si cammina in silenzio e non si entra nei cortili.',
          fonti: ['osm'],
        },
        {
          nome: 'Castello di Nakijin',
          indirizzo: 'Imadomari, Nakijin',
          orari: "8:00-19:00, fino alle 18:00 da settembre ad aprile; ultimo ingresso mezz'ora prima (dalla scheda del sito)",
          biglietto: 'Circa 1.000 yen',
          gps: [26.69083, 127.93028],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Motobu o Nakijin.',
      nota: 'Bise e Churaumi sono vicini: chi ha fatto tardi il giorno prima li unisce. Acqua e cappello, il pomeriggio è caldo.',
    },
    {
      numero: 7,
      titolo: 'Yanbaru, la foresta del nord',
      paginaSito: '/destinazioni/giappone/okinawa-naha',
      racconto:
        "Si parte presto verso Yanbaru, la foresta subtropicale del nord, parco nazionale e dal 2021 Patrimonio naturale UNESCO con Amami, Tokunoshima e Iriomote. Qui vive il rallo di Okinawa, un uccello che non esiste altrove. Per camminare si sceglie un sentiero attrezzato o una guida locale. Si arriva a Capo Hedo, la punta nord, con le scogliere a picco; nelle giornate limpide si vede l'isola di Yoron. Nel pomeriggio si torna a Naha, si consegna l'auto e si prende il volo serale per Miyako.",
      tratte: [
        { da: 'Motobu', a: 'Capo Hedo', km: 63, minuti: 102 },
        { da: 'Capo Hedo', a: 'Aeroporto di Naha', km: 123, minuti: 155 },
        { da: 'Naha', a: 'Miyako', km: 290, minuti: 50, mezzo: 'volo' },
      ],
      luoghi: [
        {
          nome: 'Capo Hedo',
          biglietto: 'Libero',
          gps: [26.87278, 128.26389],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Miyako, zona di Hirara (business hotel e hotel 70-150 € secondo la scheda del sito).',
      nota: "A nord di Nago distributori e ristoranti sono pochi: pieno prima. Di notte attraversano animali protetti, si guida piano. Per la consegna dell'auto e la navetta per l'aeroporto conta un'ora in più, e il traffico in entrata a Naha.",
    },
    {
      numero: 8,
      titolo: 'Miyako: il ponte di Irabu e Shimoji',
      paginaSito: '/destinazioni/giappone/miyako',
      racconto:
        "A Miyako serve di nuovo l'auto, i bus sono pochi. Il ponte di Irabu, 3.540 metri, collega l'isola principale a Irabu e Shimoji: si attraversa la mattina con il sole alle spalle, dopo una sosta alla piazzola all'inizio. A Shimoji, accanto alla pista, c'è il tratto di mare chiamato 17END, con il fondale bianco: con la bassa marea compaiono le lingue di sabbia. Il pomeriggio a Yonaha Maehama, una lunga spiaggia bianca con docce e noleggi, e verso sera la luce sul ponte di Kurima.",
      tratte: [
        { da: 'Aeroporto di Miyako', a: 'Ponte di Irabu', km: 8, minuti: 10 },
        { da: 'Ponte di Irabu', a: 'Shimoji (17END)', km: 12, minuti: 17 },
        { da: 'Shimoji', a: 'Yonaha Maehama', km: 25, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'Ponte di Irabu',
          biglietto: 'Gratuito',
          gps: [24.79917, 125.23333],
          fonti: ['osm'],
        },
        {
          nome: 'Il mare di Shimoji (17END)',
          biglietto: 'Libero',
          gps: [24.82667, 125.14472],
          nota: "È zona aeroportuale: non ci si avvicina alla pista e non si fanno volare droni. Guarda prima gli orari delle maree.",
          fonti: ['osm'],
        },
        {
          nome: 'Yonaha Maehama',
          biglietto: 'Libera; noleggi e docce a pagamento',
          gps: [24.73611, 125.26111],
          nota: "Sorvegliata in estate.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Hirara, il centro, o vicino alle spiagge del sud (resort 200-450 € secondo la scheda del sito).',
    },
    {
      numero: 9,
      titolo: 'Miyako: snorkeling e la punta est',
      paginaSito: '/destinazioni/giappone/miyako',
      racconto:
        "La mattina presto lo snorkeling a Yoshino beach o Shinjo beach, sulla costa sud-est, dove il corallo comincia a pochi metri da riva. Si entra dove indicano i bagnini e si resta nella zona protetta: oltre la barriera le correnti sono forti. Poi Higashi-Hennazaki, la lingua di terra che si allunga verso est con il faro in fondo: dal parcheggio si cammina fino alla punta con il mare da due lati. La sera il volo per Ishigaki.",
      tratte: [
        { da: 'Yonaha Maehama', a: 'Yoshino beach', km: 23, minuti: 21 },
        { da: 'Yoshino beach', a: 'Higashi-Hennazaki', km: 5, minuti: 7 },
        { da: 'Higashi-Hennazaki', a: 'Aeroporto di Miyako', km: 22, minuti: 22 },
        { da: 'Miyako', a: 'Ishigaki', km: 125, minuti: 35, mezzo: 'volo' },
      ],
      luoghi: [
        {
          nome: 'Yoshino beach',
          biglietto: 'Libera; noleggi a pagamento',
          gps: [24.7453, 125.4441],
          nota: 'Niente piedi sul corallo. Muta o lycra, crema reef-safe.',
          fonti: ['osm'],
        },
        {
          nome: 'Higashi-Hennazaki e il faro',
          biglietto: 'Capo libero; faro circa 300 yen',
          gps: [24.71889, 125.46889],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki, centro vicino al porto, comodo per i traghetti dei giorni 11 e 12.',
      nota: "I voli tra le isole sono pochi al giorno: con un ritardo non sempre c'è un'alternativa in serata. Consegna l'auto all'aeroporto di Miyako prima del volo.",
    },
    {
      numero: 10,
      titolo: 'Ishigaki: la baia di Kabira',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Kabira, la baia più fotografata di Ishigaki, si guarda dall'alto o dalle barche con il fondo trasparente, adatte anche a chi non nuota. Ci si va la mattina, con il sole alto. Nella baia passano le barche e si coltivano le perle nere: per il bagno si chiede sul posto quali spiagge vicine sono sorvegliate, come Yonehara. Il pomeriggio la costa nord in auto o riposo in città; la sera il manzo di Ishigaki e l'awamori.",
      tratte: [
        { da: 'Ishigaki (porto)', a: 'Baia di Kabira', km: 19, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'Baia di Kabira',
          biglietto: 'Libera; barche con il fondo trasparente circa 1.300-1.700 yen secondo la compagnia',
          gps: [24.45139, 124.14444],
          fonti: ['osm'],
        },
        {
          nome: 'Yonehara beach',
          biglietto: 'Libera; noleggi a pagamento',
          gps: [24.45564, 124.18742],
          nota: 'Oltre la barriera le correnti sono forti: si resta vicino a riva.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Centro di Ishigaki, vicino al terminal dei traghetti (70-160 € secondo la scheda del sito).',
      nota: "Dall'aeroporto al terminal del porto: 15 km, 30-45 minuti di bus, circa 550 yen. I ristoranti di manzo di Ishigaki d'estate si prenotano.",
    },
    {
      numero: 11,
      titolo: 'Iriomote, la giungla',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Con il primo traghetto da Ishigaki a Iriomote, al porto di Uehara a nord-est o a quello di Ohara a sud-est: meno di un'ora. L'isola è quasi tutta giungla e mangrovie, ed è la casa del gatto di Iriomote, un felino che vive solo qui. Si visita con una guida: kayak sul fiume Urauchi o sul Nakama e una camminata fino a una cascata. Alcune aree, come le cascate di Pinaisara, sono a numero chiuso con un permesso d'ingresso: se ne occupano le guide. Si può dormire sull'isola o tornare la sera.",
      tratte: [
        { da: 'Ishigaki (porto)', a: 'Iriomote (Uehara)', km: 32, minuti: 45, mezzo: 'traghetto veloce' },
      ],
      luoghi: [
        {
          nome: 'Terminal dei traghetti di Ishigaki (Ishigaki Port Ritō Terminal)',
          biglietto: "Per Iriomote, Anei Kanko: 3.970 yen per Uehara e 3.040 per Ohara a tratta, più il supplemento carburante, che cambia ogni mese. Yaeyama Kanko ha tariffe simili",
          gps: [24.338, 124.156],
          nota: "Con il mare grosso le corse per Uehara sono le prime a saltare e si viene sbarcati a Ohara, con una navetta per il nord: chiedi la sera prima. Le compagnie vendono anche pass di più giorni.",
          fonti: ['anei-tariffe', 'osm'],
        },
        {
          nome: 'Fiume Urauchi',
          gps: [24.3583, 123.851],
          nota: 'Dal porto di Uehara, con le guide o con le barche sul fiume. Uscite di mezza giornata o giornata intera, spesso con pranzo e ritiro al porto.',
          fonti: ['osm'],
        },
        {
          nome: 'Cascate di Pinaisara',
          gps: [24.38189, 123.82039],
          nota: "Solo con una guida, che gestisce il permesso d'ingresso.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki, oppure una pensione a Iriomote vicino ai porti di Uehara o Ohara.',
      nota: 'Scarpe da acqua, repellente e un cambio asciutto. Le uscite in kayak di luglio e agosto si prenotano con anticipo.',
    },
    {
      numero: 12,
      titolo: 'Taketomi, il villaggio',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Un quarto d'ora di traghetto e si arriva a Taketomi, isola piatta con un villaggio di case basse dai tetti di tegole rosse, muretti di corallo e strade di sabbia bianca. Al porto i noleggi di biciclette hanno una navetta per il villaggio. Si gira in bici o sul carro trainato dal bufalo d'acqua, circa mezz'ora. La spiaggia di Kondoi ha l'acqua bassa e calma; a Kaiji si cerca la sabbia a forma di stella. A metà giornata ci si ferma all'ombra. Rientro a Ishigaki per l'ultima sera.",
      tratte: [
        { da: 'Ishigaki (porto)', a: 'Taketomi', km: 6, minuti: 15, mezzo: 'traghetto' },
      ],
      luoghi: [
        {
          nome: 'Traghetto per Taketomi',
          biglietto: 'Anei Kanko 1.160 yen a tratta più il supplemento carburante',
          nota: 'Corse frequenti: prendi le prime, prima dei gruppi.',
          fonti: ['anei-tariffe'],
        },
        {
          nome: 'Kondoi beach',
          biglietto: 'Libera',
          gps: [24.32528, 124.07753],
          nota: 'Poca ombra: ombrellone e acqua da portare.',
          fonti: ['osm'],
        },
        {
          nome: 'Kaiji beach',
          biglietto: 'Libera',
          gps: [24.32023, 124.07726],
          nota: 'La sabbia stellata non si porta via.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Ishigaki.',
      nota: 'Il villaggio è abitato e tutelato: si sta sulle strade, senza entrare nei cortili.',
    },
    {
      numero: 13,
      titolo: 'Rientro',
      paginaSito: '/destinazioni/giappone/ishigaki-yaeyama',
      racconto:
        "Volo da Ishigaki per Tokyo, Osaka o Naha, e la coincidenza per l'Europa. Con un tifone in arrivo questo è il giorno in cui serve il margine: meglio non avere il volo intercontinentale lo stesso giorno. Chi parte nel pomeriggio passa la mattina al mercato del centro di Ishigaki per l'ultimo pranzo e per sale, awamori e prodotti dell'isola.",
      tratte: [
        { da: 'Ishigaki (porto)', a: 'Aeroporto di Ishigaki', km: 15, minuti: 30, mezzo: 'bus o taxi' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: "L'awamori in bottiglia va nel bagaglio da stiva: al controllo del volo per l'Europa valgono i limiti sui liquidi. Nei giorni di punta d'estate le code al banco bagagli sono lunghe.",
    },
  ],
  mappa: {
    percorso: ['Naha', 'Zamami', 'Naha', 'Motobu', 'Capo Hedo', 'Naha', 'Miyako', 'Ishigaki', 'Iriomote', 'Ishigaki', 'Taketomi', 'Ishigaki'],
    legenda: "Linea piena: il viaggio da Naha, con il traghetto per Zamami, il nord in auto, i voli per Miyako e Ishigaki e i traghetti per Iriomote e Taketomi. Coste non disegnate.",
    notaTempi:
      "Strade: distanze e tempi OSRM su OpenStreetMap, senza traffico; a Naha nelle ore di punta conta molto di più. Traghetti per Zamami: tempi del villaggio di Zamami. Voli e traghetti delle Yaeyama: distanza in linea d'aria e tempo indicativo, da controllare sugli orari del giorno.",
    notaTempiFonti: ['osrm', 'zamami'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: sezione('Documenti e ingresso').righe,
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Cambio', valore: 'Il 2 dicembre 2026 la BCE dava 1 € = 175,17 yen. Per 1.000 yen conta circa 5,70 €.', fonti: ['bce'] },
        ...sezione('Soldi').righe.filter((r) => ['Contanti e carte', 'Bancomat', 'Tax free'].includes(r.voce)),
        { voce: 'Prezzi', valore: "I prezzi esposti in Giappone comprendono già l'imposta sui consumi." },
        { voce: 'Sulle isole minori', valore: "A Zamami, Iriomote e Taketomi i locali piccoli vogliono contanti: prelevi a Naha o a Ishigaki." },
      ],
    },
    {
      titolo: 'Muoversi, telefono, corrente',
      righe: [
        ...sezione('Muoversi, telefono, corrente').righe.filter((r) => ['IC card', 'Internet', 'Fuso orario', 'Chiamare in Italia'].includes(r.voce)),
        { voce: 'Corrente', valore: '100 V, 60 Hz. Prese di tipo A, a lamelle piatte: serve un adattatore.', fonti: ['jnto-corrente'] },
        { voce: 'Yui Rail', valore: "La monorotaia di Naha va dall'aeroporto a Shuri e oltre, dalle 6 alle 23:30 circa. Si paga con biglietto o IC card. Il JR Pass non vale: a Okinawa non ci sono treni JR." },
        { voce: 'Voli interni', valore: "Naha-Miyako e Miyako-Ishigaki si volano: tra queste isole non ci sono traghetti. Ci sono voli diretti da Tokyo e Osaka per Miyako e Ishigaki, utili per rientrare senza ripassare da Naha." },
      ],
    },
    {
      titolo: 'Guidare a Okinawa',
      righe: [
        { voce: 'Patente', valore: "Servono la patente italiana e il permesso internazionale di guida rilasciato in Italia secondo la Convenzione di Ginevra del 1949. Vale un anno dall'ingresso.", fonti: ['vs'] },
        { voce: 'Regole', valore: 'Guida a sinistra, cinture obbligatorie, seggiolino per i bambini fino a sei anni. Autostop non consentito.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: "Le polizze estere non valgono: l'auto a noleggio ha l'assicurazione obbligatoria giapponese; conviene aggiungere la copertura facoltativa.", fonti: ['vs'] },
        { voce: 'Dove serve', valore: "Sull'isola principale dal giorno 5 al giorno 7, a Miyako i giorni 8-9, a Ishigaki facoltativa. A Naha no: si paga il parcheggio e basta la Yui Rail." },
      ],
    },
    {
      titolo: 'Stagione, tifoni e mare',
      righe: [
        { voce: 'Piogge', valore: 'A Okinawa la stagione delle piogge va in media dal 10 maggio al 21 giugno (medie 1991-2020). Nel 2026 è durata dal 4 maggio circa al 29 giugno.', fonti: ['jma-baiu'] },
        { voce: 'Periodo migliore', valore: 'Fine giugno-metà luglio: subito dopo le piogge e prima del picco dei tifoni.' },
        { voce: 'Tifoni', valore: "In media se ne avvicinano a Okinawa e Amami 1,5 a luglio, 2,3 ad agosto, 2,0 a settembre e 1,1 a ottobre. Traghetti e voli si fermano anche per giorni: due giorni liberi su due settimane, l'ultima notte vicino all'aeroporto di partenza, prenotazioni modificabili.", fonti: ['jma-tifoni', 'vs'] },
        { voce: 'Previsioni', valore: "Sul sito della Japan Meteorological Agency e nell'app Safety Tips.", fonti: ['jma-tifoni', 'safety-tips'] },
        { voce: 'Meduse', valore: "In estate c'è la medusa habu, pericolosa: si nuota nelle spiagge sorvegliate, dentro le reti, con muta o lycra." },
        { voce: 'Sole e correnti', valore: 'Il sole brucia anche con il cielo coperto. Oltre la barriera le correnti sono forti: si nuota dove si tocca o dove indicano i bagnini.' },
        { voce: 'Corallo', valore: 'Non si tocca e non ci si cammina sopra. Crema reef-safe; conchiglie e sabbia stellata restano dove sono.' },
      ],
    },
    {
      titolo: 'Salute e sicurezza',
      righe: [
        ...sezione('Salute').righe,
        ...sezione('Sicurezza (ottobre 2026)').righe.filter((r) => ['Quadro generale', 'Terremoti', 'Droghe', 'Registrati'].includes(r.voce)),
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '10 giorni', valore: "L'isola principale con una notte alle Kerama, poi Miyako oppure Ishigaki. Ishigaki è più varia per Iriomote e Taketomi; Miyako è tutta mare." },
        { voce: '14 giorni o più', valore: "Una notte a Iriomote per la giungla all'alba, Hateruma (l'isola abitata più a sud del Giappone) in traghetto da Ishigaki, una seconda notte nel nord dell'isola principale." },
        { voce: 'Fuori estate', valore: "In inverno e a inizio primavera da Zamami si vedono le megattere. Mare più fresco, niente tifoni, prezzi più bassi." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...gp.emergenze.numeri.filter((n) => !n.voce.includes('Tokyo')),
      { voce: 'Okinawa, assistenza medica per turisti in 18 lingue, 24 ore', valore: '0570-050-235', fonti: ['okinawa-medico'] },
    ],
    ambasciata: [
      gp.emergenze.ambasciata[0],
      gp.emergenze.ambasciata[1],
      {
        nome: 'Corrispondente consolare a Okinawa',
        cosa: 'Riferimento consolare italiano sull\'isola, indicato da Viaggiare Sicuri',
        indirizzo: 'Matsugawa 275-4-402, Naha',
        telefono: '+81 98-987-1388',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'University of the Ryukyus Hospital', cosa: "Isola principale, Nishihara, a est di Naha. Nell'elenco britannico delle strutture con personale che parla inglese", indirizzo: '207 Uehara, Nishihara-cho, Nakagami-gun 903-0215', telefono: '+81 98-895-1331', stato: 'ufficiale', fonti: ['fcdo-ospedali'] },
      { nome: 'Okinawa Prefectural Chubu Hospital', cosa: 'Isola principale, Uruma. Ospedale pubblico con pronto soccorso; chiama prima per un medico che parla inglese', indirizzo: '281 Miyazato, Uruma', telefono: '+81 98-973-4111', stato: 'ufficiale', avviso: "Dato da un elenco dell'università OIST, non da una fonte sanitaria ufficiale.", fonti: ['oist-ospedali'] },
      { nome: 'Okinawa Prefectural Yaeyama Hospital', cosa: 'Ishigaki, ospedale pubblico delle isole Yaeyama', indirizzo: '584-1 Maezato, Ishigaki 907-0002', telefono: '+81 980-87-5557', web: 'yaeyamaweb.hosp.pref.okinawa.jp', stato: 'ufficiale', avviso: 'Non è certo che il personale parli inglese: usa la linea medica multilingue.', fonti: ['yaeyama-ospedale'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti ufficiali',
      voci: [
        ...gp.contatti[0].voci.filter((v) => v.nome !== 'Japan Rail Pass'),
        { nome: 'Okinawa, centro di supporto medico multilingue', cosa: 'Consulenza e interpretariato medico per turisti, 24 ore, 18 lingue', telefono: '0570-050-235', stato: 'ufficiale', fonti: ['okinawa-medico'] },
        { nome: 'Japan Meteorological Agency', cosa: 'Previsioni e tracce dei tifoni', web: 'jma.go.jp', stato: 'ufficiale', fonti: ['jma-tifoni'] },
      ],
    },
    {
      gruppo: 'Trasporti e attrazioni',
      voci: [
        { nome: 'Villaggio di Zamami, traghetti', cosa: 'Ferry Zamami e Queen Zamami: prenotazioni online o al telefono 10:00-17:00', telefono: '+81 98-868-4567 · +81 98-987-2614', web: 'vill.zamami.okinawa.jp', stato: 'ufficiale', fonti: ['zamami'] },
        { nome: 'Castello di Shuri', cosa: 'Biglietti e prenotazione dell\'interno del Seiden', telefono: '+81 98-886-2020', web: 'oki-park.jp/shurijo/en', stato: 'ufficiale', fonti: ['shuri'] },
        { nome: 'Okinawa Churaumi Aquarium', cosa: 'Orari del giorno, aperture serali d\'estate', telefono: '+81 980-48-3748', web: 'churaumi.okinawa/en', stato: 'ufficiale', fonti: ['churaumi'] },
        { nome: 'Anei Kanko', cosa: 'Traghetti da Ishigaki per Taketomi, Iriomote e le altre Yaeyama', web: 'aneikankou.co.jp', stato: 'non-provato', avviso: 'Tariffe lette su un rivenditore, supplemento carburante a parte: controlla il sito della compagnia.', fonti: ['anei-tariffe'] },
        { nome: 'Yaeyama Kanko Ferry', cosa: 'Traghetti da Ishigaki per Taketomi e Iriomote', web: 'yaeyama.co.jp', stato: 'non-provato', avviso: 'Il sito non si è lasciato consultare: tariffe non verificate.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Tokyo o Osaka andata e ritorno', nota: 'tassa di partenza di 3.000 yen di solito già inclusa' },
      { voce: 'Voli interni (arrivo a Naha, Naha-Miyako, Miyako-Ishigaki, Ishigaki-rientro)' },
      { voce: 'Yui Rail', costo: '290-320 yen', nota: "a tratta dall'aeroporto" },
      { voce: 'Castello di Shuri', costo: '1.000 yen' },
      { voce: 'Museo della pace e Himeyuri', costo: 'circa 750 yen' },
      { voce: 'Traghetti Naha-Zamami andata e ritorno', costo: '5.900-8.000 yen', nota: 'lento o veloce, con la tassa di 100 yen' },
      { voce: 'Churaumi', costo: '2.180 yen' },
      { voce: 'Castello di Nakijin', costo: 'circa 1.000 yen' },
      { voce: 'Auto a noleggio (isola principale e Miyako)', nota: 'più pedaggi, benzina e parcheggi' },
      { voce: 'Barca con il fondo trasparente a Kabira', costo: '1.300-1.700 yen' },
      { voce: 'Traghetti per Iriomote e Taketomi andata e ritorno', costo: 'circa 8.300-10.300 yen', nota: 'più il supplemento carburante' },
      { voce: 'Kayak con guida a Iriomote' },
      { voce: 'Hotel (12 notti)', nota: 'Naha 60-140 €, Zamami 80-180 €, Motobu 90-200 €, Miyako e Ishigaki 70-160 € in centro' },
      { voce: 'Ristoranti e izakaya' },
      { voce: 'eSIM o pocket wifi' },
    ],
    nota: "Le cifre sono le tariffe ufficiali verificate a dicembre 2026 o quelle delle schede del sito (indicate con «circa»). Le righe vuote le riempi tu: il viaggio non riporta i costi pagati.",
    cambio: 'Cambio di riferimento BCE del 2 dicembre 2026: 1 € = 175,17 yen. Per 1.000 yen conta circa 5,70 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    {
      gruppo: 'Documenti e soldi',
      voci: ['Passaporto integro', 'Biglietto di ritorno', 'QR di Visit Japan Web', 'Patente italiana e permesso internazionale', 'Polizza con spese mediche, rimpatrio e ritardi', 'Prenotazioni di Shuri, Queen Zamami e auto', 'Carta di credito fisica e una di riserva', 'Yen in contanti per le isole minori', 'Questa guida stampata'],
    },
    {
      gruppo: 'Mare',
      voci: ['Maschera propria', 'Muta corta o lycra a maniche lunghe', 'Crema solare reef-safe', 'Scarpe da acqua', 'Sacca impermeabile per il telefono', 'Cappello e occhiali da sole'],
    },
    {
      gruppo: 'Vestiti (estate)',
      voci: ['Vestiti leggeri e traspiranti', 'K-way per gli acquazzoni', 'Calzini puliti (si entra scalzi in molti locali)', 'Sandali e scarpe chiuse per la giungla', 'Un cambio asciutto per i giorni in barca'],
    },
    {
      gruppo: 'Tecnica e salute',
      voci: ['Adattatore per prese tipo A', 'Power bank', 'Mappe offline e traduttore', 'Repellente per Iriomote e Yanbaru', 'Farmaci personali entro un mese di scorta', 'Niente decongestionanti con pseudoefedrina'],
    },
  ],
  lingua: gp.lingua,
  frasario: gp.frasario,
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/okinawa-estate' },
    { titolo: 'Giappone, la scheda paese', path: '/destinazioni/giappone' },
    { titolo: 'Okinawa: Naha, Motobu e Yanbaru', path: '/destinazioni/giappone/okinawa-naha' },
    { titolo: 'Isole Kerama', path: '/destinazioni/giappone/isole-kerama' },
    { titolo: 'Miyako', path: '/destinazioni/giappone/miyako' },
    { titolo: 'Ishigaki e le isole Yaeyama', path: '/destinazioni/giappone/ishigaki-yaeyama' },
  ],
  consultate: 'Consultate il 2 e 3 dicembre 2026. Prezzi, orari e corse cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    "Orari del castello di Shuri dopo la riapertura e durata delle fasce per l'interno del Seiden: il sito del parco non li mostra in chiaro",
    "Biglietti e orari di Nakijin, museo della pace, Himeyuri e faro di Higashi-Hennazaki: presi dalle schede del sito, non ricontrollati",
    'Orari di apertura di Churaumi (verificato solo il biglietto) e date delle aperture serali estive',
    "Tariffe ufficiali dei traghetti Ishigaki-Taketomi e Ishigaki-Iriomote: le cifre di Anei Kanko vengono da un rivenditore e il supplemento carburante cambia ogni mese; la scheda del sito riporta cifre diverse (970, 3.290 e 2.520 yen)",
    "Tempi dei voli Naha-Miyako e Miyako-Ishigaki, prezzi di Yui Rail, bus dell'aeroporto di Ishigaki e barche di Kabira",
    "Permesso d'ingresso per Pinaisara e le altre aree a numero chiuso di Iriomote: nessuna pagina ufficiale trovata",
    'Stagione della medusa habu e regole delle reti: nessuna fonte ufficiale puntuale',
    "Indirizzo e telefono dell'ospedale di Miyako; lingue parlate negli ospedali di Okinawa",
    'Competenza consolare su Okinawa (Ambasciata a Tokyo o Consolato di Osaka): verifica sul sito dell\'Ambasciata',
  ],
  fonti: [
    ...gp.fonti.filter((f) => fontiGiapponeUsate.includes(f.id)),
    { id: 'shuri', titolo: 'Shurijo Castle Park, sito ufficiale', url: 'https://oki-park.jp/shurijo/en/' },
    { id: 'shuri-2026', titolo: 'Visit Okinawa Japan, riapertura del Seiden e prenotazione', url: 'https://visitokinawajapan.com/?p=18945' },
    { id: 'shuri-tariffe', titolo: 'Traicy, Shurijo: nuove tariffe e prenotazione dal 23/11/2026 (14/8/2026)', url: 'https://www.traicy.com/posts/20260814379116/' },
    { id: 'churaumi', titolo: 'Okinawa Churaumi Aquarium, informazioni e tariffe', url: 'https://churaumi.okinawa/en/guide/info/' },
    { id: 'zamami', titolo: 'Villaggio di Zamami, traghetti e prenotazioni', url: 'https://www.vill.zamami.okinawa.jp/' },
    { id: 'zamami-tariffe', titolo: 'Villaggio di Zamami, tariffe delle navi (25/11/2025)', url: 'https://www.vill.zamami.okinawa.jp/sempaku/ryokin_jikoku/' },
    { id: 'anei-tariffe', titolo: 'Veltra, biglietti Anei Kanko da Ishigaki (rivenditore, 2026)', url: 'https://www.veltra.com/jp/japan/okinawa/ishigaki_yaeyama/a/186764' },
    { id: 'jma-baiu', titolo: 'Japan Meteorological Agency, stagione delle piogge', url: 'https://www.data.jma.go.jp/cpd/baiu/kako_baiu01.html' },
    { id: 'jma-tifoni', titolo: 'Japan Meteorological Agency, medie dei tifoni 1991-2020', url: 'https://www.data.jma.go.jp/yoho/typhoon/statistics/average/average.html' },
    { id: 'okinawa-medico', titolo: 'Prefettura di Okinawa, centro di supporto medico multilingue', url: 'https://www.pref.okinawa.jp/site/bunka-sports/kankoshinko/ukeire/iryoutuyakukorusentar.html' },
    { id: 'oist-ospedali', titolo: 'OIST, elenco dei pronto soccorso di Okinawa', url: 'https://groups.oist.jp/node/6247' },
    { id: 'yaeyama-ospedale', titolo: 'Okinawa Prefectural Yaeyama Hospital', url: 'https://yaeyamaweb.hosp.pref.okinawa.jp/en/' },
    { id: 'bce', titolo: 'BCE, cambio di riferimento EUR/JPY (2/12/2026)', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-jpy.en.html' },
    { id: 'osrm', titolo: 'OSRM, percorsi stradali su OpenStreetMap', url: 'https://project-osrm.org' },
  ],
}
