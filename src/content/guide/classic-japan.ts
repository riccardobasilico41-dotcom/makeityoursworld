import type { FonteGuida, Guida, SezioneTesto } from './types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * Guida PDF «Classic Japan». Il racconto viene da src/content/viaggi/91-classic-japan.md
 * (17 giorni, itinerario-guida: i ricordi in prima persona sono solo quelli dati da Rick
 * il 10/11/2026; il resto è in voce di guida).
 *
 * Le parti di Paese (ingresso, soldi, salute, sicurezza, ambasciata, frasario) vengono dalla
 * guida «Giappone» (giappone-itinerario.ts, non modificata), con due correzioni: il cambio
 * BCE del 2/12/2026 e i prezzi esposti, che in Giappone includono già l'imposta sui consumi.
 *
 * Verifiche sul web del 2-3/12/2026. Coordinate: OpenStreetMap (Nominatim).
 * Distanze: bus e auto con OSRM su OpenStreetMap; treni con la distanza di linea, arrotondata.
 */

const nuoveFonti: FonteGuida[] = [
  { id: 'bce-dic', titolo: 'BCE, cambi di riferimento (2/12/2026: 1 € = 175,17 JPY)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'mof-prezzi', titolo: 'Ministero delle Finanze giapponese, obbligo di esporre i prezzi con l\'imposta inclusa (PDF)', url: 'https://www.mof.go.jp/english/tax_policy/tax_system/consumption/05_1.pdf' },
  { id: 'osrm', titolo: 'OSRM su OpenStreetMap (distanze e tempi su strada)', url: 'https://router.project-osrm.org' },
  { id: 'hakone-freepass', titolo: 'Hakone Navi (Odakyu), Hakone Freepass: prezzi dal 1/10/2025', url: 'https://www.hakonenavi.jp/international/en/discount_passes/free_pass' },
  { id: 'nakasendo', titolo: 'Go Nagano, il sentiero Magome-Tsumago e il servizio bagagli', url: 'https://www.go-nagano.net/en/theme/id=16492' },
  { id: 'matsumoto-castello', titolo: 'Castello di Matsumoto, sito ufficiale (indirizzo, biglietto elettronico)', url: 'https://www.matsumoto-castle.jp/' },
  { id: 'matsumoto-prezzi', titolo: 'Hidden Japan Gems, castello di Matsumoto 2026 (fonte non ufficiale)', url: 'https://hiddenjapan-gems.com/matsumoto-castle-guide-2026/' },
  { id: 'kamikochi-stagione', titolo: 'Ministero dell\'Ambiente, apertura di Kamikochi 2026 (PDF)', url: 'https://chubu.env.go.jp/shinetsu/content/000386720.pdf' },
  { id: 'nohi-autostrade', titolo: 'Nohi Bus, linee espresse (Takayama-Shirakawa-go-Kanazawa, Matsumoto-Takayama)', url: 'https://www.nouhibus.co.jp/english/highwaybus/' },
  { id: 'nohi-shirakawa', titolo: 'Nohi Bus, orari e tariffe Takayama-Shirakawa-go-Kanazawa', url: 'https://www.nouhibus.co.jp/route_bus/shirakawago_en/' },
  { id: 'jinya', titolo: 'Takayama Jinya, orari e tariffe', url: 'https://jinya.gifu.jp/en/guide/info' },
  { id: 'hida-sato', titolo: 'japan-guide.com, Hida Folk Village (fonte non ufficiale)', url: 'https://www.japan-guide.com/e/e5901.html' },
  { id: 'shirakawa', titolo: 'Shirakawa-go Tourist Association (illuminazioni 2027, UNESCO 1995)', url: 'https://shirakawa-go.gr.jp/en/' },
  { id: 'kenrokuen', titolo: 'Prefettura di Ishikawa, Kenroku-en: orari, tariffe, ingresso libero all\'alba', url: 'https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/info.html' },
  { id: 'kenrokuen-contatti', titolo: 'Prefettura di Ishikawa, ufficio del castello e del Kenroku-en', url: 'https://shiro-niwa.pref.ishikawa.lg.jp/kenrokuen-garden/' },
  { id: 'kanazawa21', titolo: '21st Century Museum of Contemporary Art, Kanazawa', url: 'https://www.kanazawa21.jp/en/' },
  { id: 'ryoanji', titolo: 'japan-guide.com, Ryoan-ji (fonte non ufficiale)', url: 'https://www.japan-guide.com/e/e3909.html' },
  { id: 'koya-ticket', titolo: 'japan-guide.com, Koyasan World Heritage Ticket 2026', url: 'https://www.japan-guide.com/e/e2358_012.html' },
  { id: 'nankai-koya', titolo: 'Nankai, Koyasan World Heritage Digital Ticket', url: 'https://www.nankai.co.jp/en_railway/ticket/koyasan' },
  { id: 'kongobuji', titolo: 'Japan Activity, Kongobu-ji (fonte non ufficiale)', url: 'https://japanactivity.com/attractions/koyasan/kongobu-ji' },
  { id: 'wiki-okunoin', titolo: 'Wikipedia, Okunoin', url: 'https://en.wikipedia.org/wiki/Okunoin' },
  { id: 'wiki-chuo', titolo: 'Wikipedia, linea principale Chuo (distanze)', url: 'https://en.wikipedia.org/wiki/Ch%C5%AB%C5%8D_Main_Line' },
  { id: 'wiki-hokuriku', titolo: 'Wikipedia, Hokuriku Shinkansen (distanze)', url: 'https://en.wikipedia.org/wiki/Hokuriku_Shinkansen' },
  { id: 'wiki-nankai', titolo: 'Wikipedia, linea Nankai Koya (distanze)', url: 'https://en.wikipedia.org/wiki/Nankai_K%C5%8Dya_Line' },
]

/** Sezioni di Paese dalla guida Giappone, con cambio e prezzi aggiornati. */
const primaDiPartirePaese: SezioneTesto[] = gp.primaDiPartire
  .filter((sez) => sez.titolo !== 'Calendario e sakura')
  .map((sez) =>
    sez.titolo !== 'Soldi'
      ? sez
      : {
          ...sez,
          righe: sez.righe.map((r) => {
            if (r.voce === 'Cambio')
              return { voce: 'Cambio', valore: 'Il 2 dicembre 2026 la BCE dava 1 € = 175,17 yen: 1.000 yen sono circa 5,70 €, 10.000 yen circa 57 €.', fonti: ['bce-dic'] }
            if (r.voce === 'Al ristorante')
              return {
                voce: 'Prezzi e conto',
                valore: "I prezzi esposti al pubblico (cartellini, menu, listini) devono includere l'imposta sui consumi: quello che leggi è quello che paghi. Nei locali con servizio al tavolo può arrivare l'otoshi, un assaggio servito senza ordinarlo e messo in conto come coperto. La mancia non si lascia.",
                fonti: ['mof-prezzi'],
              }
            return r
          }),
        },
  )

const fontiTutte: FonteGuida[] = [...gp.fonti.filter((f) => f.id !== 'bce'), ...nuoveFonti]

const base: Omit<Guida, 'fonti'> = {
  slug: 'classic-japan',
  tripSlug: 'classic-japan',
  paese: 'Giappone',
  titolo: 'Classic Japan',
  sottotitolo:
    "Tokyo, Hakone, il Nakasendō, Kamikochi, Takayama, Shirakawa-go, Kanazawa, Kyoto, Kōya-san e Miyajima: diciassette giorni con il Giappone classico e quello di montagna.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il giro classico del Giappone corre lungo la costa del Pacifico: Tokyo, il Fuji, Kyoto, Osaka, Hiroshima. Questo itinerario tiene quella spina dorsale e ci aggiunge l'entroterra: la vecchia strada del Nakasendō tra Magome e Tsumago, le Alpi giapponesi a Kamikochi, Takayama, le case gasshō di Shirakawa-go, Kanazawa e una notte al tempio a Kōya-san.",
    "Il giro classico l'ho trovato intasato di turisti ovunque, soprattutto Kyoto. Per questo qui Tokyo, Kyoto e Osaka hanno i giorni minimi, e le notti vanno a ryokan, minshuku e shukubō. Chi vuole il dettaglio delle grandi città lo trova nella guida dei sakura, che ha le stesse informazioni di Paese.",
    "Prezzi, orari e regole sono stati ricontrollati a dicembre 2026 sulle fonti ufficiali, elencate in fondo. Dove una cifra viene solo da una guida non ufficiale lo trovi scritto accanto, e quello che non è stato possibile verificare è nell'elenco finale.",
  ],
  cosaInPiu: [
    "Una scheda per ogni tappa con treni e bus (tipo, minuti, chilometri), indirizzi, orari, biglietti e coordinate GPS, più un QR verso la pagina del sito",
    "JR Pass da 14 giorni: cosa copre e cosa no su questo giro, con i bus di montagna, la Odakyu e la Nankai da pagare a parte",
    "Le prenotazioni da fare appena si hanno le date: bus Nohi per Shirakawa-go, bus Matsumoto-Takayama, ryokan, minshuku e shukubō",
    "Servizio bagagli Magome-Tsumago e takkyubin: come viaggiare con lo zaino piccolo",
    "Ingresso in Giappone, tax free a rimborso, tassa di partenza a 3.000 yen, numeri di emergenza, Ambasciata a Tokyo e Consolato a Osaka",
    "Budget con il cambio BCE del 2 dicembre 2026, lista per la valigia, frasario con romaji e kana, anche per ryokan e templi",
  ],
  tappe: [
    { nome: 'Tokyo', gps: [35.68262, 139.76658], giorno: 'G1-2', etichetta: 'destra' },
    { nome: 'Hakone', gps: [35.2332, 139.10347], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Magome', gps: [35.52684, 137.56772], giorno: 'G4', etichetta: 'sinistra' },
    { nome: 'Tsumago', gps: [35.57699, 137.59542], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Matsumoto', gps: [36.23864, 137.96887], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Kamikochi', gps: [36.24877, 137.63688], giorno: 'G6', etichetta: 'sopra' },
    { nome: 'Takayama', gps: [36.14113, 137.25128], giorno: 'G6-7', etichetta: 'sotto' },
    { nome: 'Shirakawa-go', gps: [36.25412, 136.90574], giorno: 'G8', etichetta: 'sinistra' },
    { nome: 'Kanazawa', gps: [36.57824, 136.64641], giorno: 'G8-9', etichetta: 'sopra' },
    { nome: 'Kyoto', gps: [34.98619, 135.76006], giorno: 'G10-11', etichetta: 'sopra' },
    { nome: 'Nara', gps: [34.68496, 135.82605], giorno: 'G12', etichetta: 'destra' },
    { nome: 'Osaka', gps: [34.66718, 135.49778], giorno: 'G12 · G14', etichetta: 'sinistra' },
    { nome: 'Kōya-san', gps: [34.21388, 135.58369], giorno: 'G13-14', etichetta: 'sotto' },
    { nome: 'Hiroshima', gps: [34.39783, 132.47558], giorno: 'G15', etichetta: 'sopra' },
    { nome: 'Miyajima', gps: [34.29653, 132.31901], giorno: 'G15-16', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Tokyo: arrivo e una giornata sola',
      paginaSito: '/destinazioni/giappone/tokyo',
      racconto:
        "Il primo giorno è per l'arrivo: carta IC (Suica o PASMO) caricata, hotel a Shinjuku o vicino a Tokyo Station, cena semplice vicino all'hotel e a letto presto. Il secondo giorno si sceglie un lato della città. Il lato vecchio: il Senso-ji alle sette di mattina, Ueno, il mercato di Ameyoko e le stradine di Yanaka. Il lato nuovo: il santuario di Meiji nel bosco, Harajuku e Omotesando, Shibuya, e la sera Shinjuku con Omoide Yokocho e Golden Gai. Tokyo resta sacrificata, e lo si fa apposta. Il mio ricordo: Tokyo meriterebbe una vacanza a sé.",
      tratte: [],
      senzaStrada:
        "Da Narita: Narita Express fino a Tokyo Station in circa un'ora, o Skyliner fino a Ueno in circa 40 minuti, entrambi con posto riservato (con la sola carta IC non si sale). Da Haneda: Keikyu fino a Shinagawa o monorail fino a Hamamatsuchō, 15-20 minuti. Il JR Pass non si attiva ora: in questi giorni si gira in metro.",
      luoghi: [
        {
          nome: 'Senso-ji',
          indirizzo: '2-3-1 Asakusa, Taito-ku',
          orari: 'Sala principale 6:00-17:00 da aprile a settembre, 6:30-17:00 da ottobre a marzo; il cortile resta sempre aperto',
          biglietto: 'Gratuito',
          telefono: '+81 3-3842-0181',
          web: 'senso-ji.jp',
          gps: [35.7134, 139.79553],
          nota: "Alle sette di mattina la via dei negozi di Nakamise è ancora chiusa e il tempio quasi vuoto.",
          fonti: ['sensoji', 'osm'],
        },
        {
          nome: 'Meiji Jingu',
          indirizzo: '1-1 Yoyogi Kamizono-cho, Shibuya-ku',
          orari: "Dall'alba al tramonto: l'orario cambia ogni mese",
          biglietto: 'Gratuito',
          telefono: '+81 3-3379-5511',
          web: 'meijijingu.or.jp',
          gps: [35.67484, 139.69963],
          fonti: ['meiji', 'osm'],
        },
        {
          nome: 'Ameyoko',
          indirizzo: 'Tra le stazioni di Ueno e Okachimachi, Taito-ku',
          gps: [35.71002, 139.77454],
          nota: 'Orari diversi da banco a banco. Pranzo veloce tra Ueno e Yanaka.',
          fonti: ['ameyoko', 'osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Shinjuku (partenza della Odakyu per Hakone, vivo fino a tardi) o Tokyo Station (più tranquilla, comoda per lo Shinkansen). Le camere sono piccole: la valigia grande si può spedire avanti con il takkyubin.",
      nota: "La sera del giorno 2 si prepara lo zaino piccolo per Hakone e si spedisce la valigia, se possibile direttamente a Magome o a Matsumoto (chiedi in hotel se la zona di destinazione è servita e in quanti giorni).",
    },
    {
      numero: 3,
      titolo: 'Hakone, il primo ryokan',
      racconto:
        "Da Shinjuku a Hakone-Yumoto con la Odakyu. Il giro classico è un anello da fare presto e in quest'ordine: treno di montagna fino a Gora, funicolare fino a Sounzan, funivia sopra le fumarole di Owakudani, battello sul lago Ashi da Togendai, bus per tornare. Il Fuji si vede solo con il cielo limpido. La sera è il motivo della tappa: ryokan con onsen, cena kaiseki a orario fisso, yukata in camera, futon steso mentre si è a cena.",
      tratte: [
        { da: 'Shinjuku', a: 'Hakone-Yumoto', km: 89, minuti: 85, mezzo: 'Odakyu Romancecar, posto riservato a supplemento' },
      ],
      luoghi: [
        {
          nome: 'Hakone Freepass (Odakyu)',
          biglietto: 'Da Shinjuku: 2 giorni 7.100 yen, 3 giorni 7.500 (adulti, prezzi dal 1° ottobre 2025)',
          web: 'hakonenavi.jp',
          nota: "Copre il treno da Shinjuku e quasi tutti i mezzi dell'anello (treno di montagna, funicolare, funivia, battello, bus). Non copre il supplemento della Romancecar.",
          fonti: ['hakone-freepass'],
        },
        {
          nome: 'Owakudani',
          indirizzo: 'Stazione della funivia di Owakudani, Hakone',
          gps: [35.24741, 139.02421],
          nota: 'Con il vento forte o le emissioni vulcaniche la funivia si ferma e girano bus sostitutivi: il giro si allunga.',
          fonti: ['osm'],
        },
        {
          nome: 'Stazione di Hakone-Yumoto',
          gps: [35.2332, 139.10347],
          nota: 'Deposito bagagli e consegna in hotel dalla stazione.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Ryokan con onsen a Hakone, da prenotare con mesi di anticipo nei fine settimana e in autunno. Check-in nel pomeriggio, bagno prima di cena. Con i tatuaggi: chiedi prima, o scegli una camera con bagno privato o un bagno privato a noleggio (kashikiri).",
      costiNoti: ['Hakone Freepass 2 giorni da Shinjuku: 7.100 yen'],
    },
    {
      numero: 4,
      titolo: 'Verso il Nakasendō: Magome',
      paginaSito: '/destinazioni/giappone/magome-tsumago',
      racconto:
        "Da Odawara lo Shinkansen porta a Nagoya, il limited express Shinano a Nakatsugawa e il bus a Magome. Oggi si attiva il JR Pass. Il viaggio prende quasi tutta la mattina. Magome è un paese di posta dell'epoca Edo, costruito in salita lungo la strada che univa Kyoto e Edo passando per le montagne: via lastricata e ripida, case di legno, mulini ad acqua, dolci di castagne. Nel pomeriggio i gruppi in gita giornaliera se ne vanno.",
      tratte: [
        { da: 'Odawara', a: 'Nagoya', km: 282, minuti: 70, mezzo: 'Shinkansen Hikari (JR Pass)' },
        { da: 'Nagoya', a: 'Nakatsugawa', km: 80, minuti: 50, mezzo: 'Limited express Shinano (JR Pass)' },
        { da: 'Nakatsugawa', a: 'Magome', km: 12, minuti: 30, mezzo: 'Bus locale, non coperto dal JR Pass' },
      ],
      luoghi: [
        {
          nome: 'Magome-juku',
          indirizzo: 'Magome, Nakatsugawa (Gifu)',
          gps: [35.52684, 137.56772],
          nota: 'Il bus per Magome parte dal piazzale della stazione di Nakatsugawa, circa una corsa all\'ora: tra treno e bus capita di aspettare.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Minshuku a Magome o a Tsumago: cena e colazione a orari fissi, bagno in comune, pochi posti, prenotazione per tempo. Contanti per il bus, il minshuku e le botteghe.",
    },
    {
      numero: 5,
      titolo: 'A piedi da Magome a Tsumago, poi Matsumoto',
      paginaSito: '/destinazioni/giappone/magome-tsumago',
      racconto:
        "Il tratto più famoso del Nakasendō: circa 8 km, 2-3 ore tra boschi e cascate, con il passo di Magome a 790 metri. Da Magome si sale nella prima parte e si scende verso Tsumago. Lungo il sentiero ci sono campanelli contro gli orsi: si suonano passando. Tsumago è il paese che gli abitanti hanno restaurato e tutelato: si visita con calma, si pranza, si ritirano i bagagli. Poi dalla stazione di Nagiso il treno della linea Chuo porta a Matsumoto, e se si arriva in tempo il castello si vede già oggi.",
      tratte: [
        { da: 'Magome', a: 'Tsumago', km: 8, minuti: 150, mezzo: 'A piedi, sentiero del Nakasendō' },
        { da: 'Tsumago', a: 'Nagiso (stazione)', km: 3, minuti: 10, mezzo: 'Bus o taxi (a piedi circa un\'ora)' },
        { da: 'Nagiso', a: 'Matsumoto', km: 96, minuti: 80, mezzo: 'Linea Chuo: pochi limited express fermano a Nagiso, con i locali serve un cambio' },
      ],
      luoghi: [
        {
          nome: 'Servizio bagagli Magome-Tsumago',
          indirizzo: 'Uffici turistici di Magome e di Tsumago',
          orari: 'Da fine marzo a fine novembre. Consegna 8:30-11:30, ritiro dopo le 13:00 nel paese di arrivo',
          biglietto: '1.000 yen a collo',
          nota: 'Fuori stagione il servizio non c\'è: si cammina con lo zaino e la valigia va spedita avanti.',
          fonti: ['nakasendo'],
        },
        {
          nome: 'Tsumago-juku',
          indirizzo: 'Azuma, Nagiso (Nagano)',
          gps: [35.57699, 137.59542],
          fonti: ['osm'],
        },
        {
          nome: 'Castello di Matsumoto',
          indirizzo: '4-1 Marunouchi, Matsumoto',
          orari: '8:30-17:00, ultimo ingresso 16:30. Chiuso dal 29 al 31 dicembre',
          biglietto: '1.200 yen con il biglietto elettronico (con orario d\'ingresso), 1.300 alla cassa',
          telefono: '+81 263-32-2902',
          web: 'matsumoto-castle.jp',
          gps: [36.23864, 137.96887],
          nota: "Mastio originale in legno, scale interne ripidissime: scarpe comode e mani libere. Il biglietto elettronico non si cambia e non si rimborsa. Le cifre vengono da una guida non ufficiale: il sito del castello non le pubblica in pagina.",
          fonti: ['matsumoto-castello', 'matsumoto-prezzi', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Matsumoto, vicino alla stazione: domani si parte presto per Kamikochi.',
      costiNoti: ['Servizio bagagli: 1.000 yen a collo', 'Castello di Matsumoto: 1.200-1.300 yen'],
      nota: "Stasera in hotel: valigia spedita a Takayama con il takkyubin e biglietti del bus per Kamikochi.",
    },
    {
      numero: 6,
      titolo: 'Kamikochi e la strada per Takayama',
      paginaSito: '/destinazioni/giappone/matsumoto-kamikochi',
      racconto:
        "Kamikochi è una valle a circa 1.500 metri nel parco nazionale Chubu Sangaku, chiusa alle auto private: ci si arriva in bus o taxi. Da Matsumoto si prende il treno Alpico fino a Shin-Shimashima e poi il bus, circa un'ora e mezza in tutto. La passeggiata base va dallo stagno di Taisho al ponte Kappa, piatta, lungo il fiume Azusa con le cime dell'Hotaka davanti. Chi ha gambe prosegue fino a Myojin, un'ora in più per andata. Nel pomeriggio il bus scende a Hirayu Onsen e da lì a Takayama.",
      tratte: [
        { da: 'Matsumoto', a: 'Kamikochi', km: 51, minuti: 95, mezzo: 'Treno Alpico fino a Shin-Shimashima, poi bus' },
        { da: 'Kamikochi', a: 'Hirayu Onsen', km: 20, minuti: 30, mezzo: 'Bus' },
        { da: 'Hirayu Onsen', a: 'Takayama', km: 35, minuti: 60, mezzo: 'Bus Nohi' },
      ],
      luoghi: [
        {
          nome: 'Kamikochi, ponte Kappa',
          orari: 'Stagione 2026: dal 17 aprile al 15 novembre. Auto private sempre vietate',
          gps: [36.24877, 137.63688],
          nota: "Il biglietto di ritorno si compra al terminal dei bus di Kamikochi. Orsi e scimmie: il cibo non si lascia in giro. Strati caldi anche d'estate.",
          fonti: ['kamikochi-stagione', 'osm'],
        },
        {
          nome: 'Stagno di Taisho',
          gps: [36.22873, 137.61865],
          nota: "Nato con l'eruzione del monte Yake del 1915.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama.',
      nota: "Da metà novembre a metà aprile Kamikochi è chiuso: si prende il bus diretto Matsumoto-Takayama (circa 2 ore e 20, solo su prenotazione) e si guadagna mezza giornata per il castello.",
    },
    {
      numero: 7,
      titolo: 'Takayama',
      paginaSito: '/destinazioni/giappone/takayama',
      racconto:
        "Si comincia presto con i mercati del mattino, lungo il fiume Miyagawa e davanti al Takayama Jinya: verdure, sottaceti, miso, dolci di riso, oggetti di legno. Poi il Jinya, l'antica sede del governo locale, e le vie di Sanmachi Suji con le botteghe di sake riconoscibili dalle sfere di cedro appese all'ingresso. Prima delle dieci le vie sono tranquille. Nel pomeriggio il Hida Folk Village, museo all'aperto di case di montagna. A cena manzo di Hida.",
      tratte: [],
      senzaStrada: 'Giornata a piedi; il Hida Folk Village è a pochi minuti di bus dalla stazione.',
      luoghi: [
        {
          nome: 'Mercato del Miyagawa',
          orari: 'Circa 7:00-12:00, dalle 8:00 in inverno',
          gps: [36.14469, 137.25785],
          fonti: ['osm'],
        },
        {
          nome: 'Takayama Jinya',
          indirizzo: '1-5 Hachikenmachi, Takayama',
          orari: '1° aprile-31 ottobre 8:45-17:00; 1° novembre-31 marzo 8:45-16:30. Biglietteria fino a 30 minuti prima. Chiuso dal 29 dicembre al 3 gennaio',
          biglietto: '500 yen; gratis fino a 18 anni',
          telefono: '+81 577-32-0643',
          web: 'jinya.gifu.jp',
          gps: [36.13983, 137.25908],
          fonti: ['jinya', 'osm'],
        },
        {
          nome: 'Hida Folk Village (Hida no Sato)',
          orari: 'Circa 8:30-17:00',
          biglietto: '700 yen',
          gps: [36.13149, 137.2357],
          nota: 'Prezzo da fonte non ufficiale.',
          fonti: ['hida-sato', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Takayama.',
      nota: "A Takayama i ristoranti chiudono presto: per la cena si prenota o ci si siede prima delle sette. Stasera: bus Nohi per Shirakawa-go prenotato e valigia spedita a Kanazawa.",
    },
    {
      numero: 8,
      titolo: 'Shirakawa-go e Kanazawa',
      paginaSito: '/destinazioni/giappone/shirakawa-go',
      racconto:
        "Il bus Nohi porta da Takayama a Shirakawa-go in circa 50 minuti e prosegue fino a Kanazawa. Si prende una corsa della mattina e si riparte nel pomeriggio, con almeno tre o quattro ore in paese. Il villaggio di Ogimachi è Patrimonio UNESCO dal 1995 per le case gasshō-zukuri, con i tetti di paglia a mani giunte. Il belvedere di Shiroyama dà la vista d'insieme, a piedi in una ventina di minuti o in navetta. Sono case abitate: si cammina con discrezione, e si entra solo in quelle aperte come museo, come la casa Wada.",
      tratte: [
        { da: 'Takayama', a: 'Shirakawa-go', km: 60, minuti: 50, mezzo: 'Bus Nohi, alcune corse solo su prenotazione' },
        { da: 'Shirakawa-go', a: 'Kanazawa', km: 65, minuti: 75, mezzo: 'Bus Nohi' },
      ],
      luoghi: [
        {
          nome: 'Ogimachi, Shirakawa-go',
          gps: [36.25412, 136.90574],
          telefono: '+81 5769-6-1013 (ufficio turistico, 9:00-17:00)',
          web: 'shirakawa-go.gr.jp',
          nota: "Niente rifiuti lasciati in giro: si riportano con sé. Illuminazioni invernali 2027: 11, 17, 24 e 31 gennaio, con parcheggi e alloggi già esauriti a dicembre 2026.",
          fonti: ['shirakawa', 'osm'],
        },
        {
          nome: 'Casa Wada',
          gps: [36.25992, 136.90763],
          nota: 'Una delle case gasshō più grandi, aperta come museo con un piccolo biglietto: interno a più piani e sottotetti dei bachi da seta.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Kanazawa. Chi ha prenotato in tempo dorme in una casa gasshō a Shirakawa-go e prosegue domani: la sera, partito l'ultimo bus, il paese torna silenzioso.",
      costiNoti: ['Bus Takayama-Shirakawa-go 2.900 yen, Shirakawa-go-Kanazawa 2.900, Takayama-Kanazawa 4.400 (adulti, sola andata)'],
      nota: "Il bus non è coperto dal JR Pass. Nohi avverte che il parcheggio a Shirakawa-go, la neve o le chiusure dell'autostrada possono causare ritardi anche di due ore.",
    },
    {
      numero: 9,
      titolo: 'Kanazawa',
      paginaSito: '/destinazioni/giappone/kanazawa',
      racconto:
        "Kanazawa è stata risparmiata dai bombardamenti e ha tenuto molto della città dei samurai e dei mercanti. Il Kenroku-en va visto presto: all'alba si entra gratis da due porte, poi apre a pagamento. Di fronte il parco del castello. Poi il quartiere delle case da tè di Higashi Chaya, il quartiere samurai di Nagamachi e il 21st Century Museum, un edificio circolare di vetro con una parte gratuita. A pranzo il mercato di Omicho: molti banchi chiudono nel primo pomeriggio, e i sushi più noti hanno la fila già a mezzogiorno.",
      tratte: [],
      senzaStrada: 'Kanazawa si gira a piedi e con i bus del centro.',
      luoghi: [
        {
          nome: 'Kenroku-en',
          indirizzo: 'Kenrokumachi, Kanazawa (ufficio di gestione: 1-1 Marunouchi)',
          orari: '1° marzo-15 ottobre 7:00-18:00; 16 ottobre-fine febbraio 8:00-17:00 (ultimo ingresso 30 minuti prima). Ingresso gratuito all\'alba dalle porte Hasuike e Zuijinzaka, da 4:00-6:00 secondo la stagione',
          biglietto: '320 yen (adulti)',
          telefono: '+81 76-234-3800',
          gps: [36.56243, 136.66235],
          nota: "Chi entra gratis all'alba deve uscire almeno 15 minuti prima dell'apertura a pagamento.",
          fonti: ['kenrokuen', 'kenrokuen-contatti', 'osm'],
        },
        {
          nome: '21st Century Museum of Contemporary Art',
          indirizzo: '1-2-1 Hirosaka, Kanazawa',
          web: 'kanazawa21.jp',
          gps: [36.56084, 136.65821],
          nota: "Zona gratuita e mostre a pagamento. Giorno di chiusura e prezzi non letti sul sito: controlla prima.",
          fonti: ['kanazawa21', 'osm'],
        },
        {
          nome: 'Mercato di Omicho',
          gps: [36.57187, 136.65578],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kanazawa.',
      costiNoti: ['Kenroku-en: 320 yen'],
    },
    {
      numero: 10,
      fino: 11,
      titolo: 'Kyoto: Higashiyama, Fushimi Inari e il nord-ovest',
      paginaSito: '/destinazioni/giappone/kyoto',
      racconto:
        "Hokuriku Shinkansen fino a Tsuruga e Thunderbird fino a Kyoto, tutto nel JR Pass. Arrivo per pranzo, e il pomeriggio Higashiyama a piedi: Kiyomizu-dera, Sannenzaka e Ninenzaka, il santuario di Yasaka, Gion verso sera. Il giorno dopo Fushimi Inari presto, poi Kinkaku-ji, Ryoan-ji e Arashiyama. Il mio ricordo: Kyoto consiglio di girarla la mattina presto, per avere una sensazione più autentica. A Fushimi Inari però c'è sempre gente, a qualsiasi ora; più si sale, meno ce n'è. Io sono salito fino in cima: la vista niente di che, ma l'esperienza è bella.",
      tratte: [
        { da: 'Kanazawa', a: 'Kyoto', km: 219, minuti: 120, mezzo: 'Hokuriku Shinkansen fino a Tsuruga, poi Thunderbird (JR Pass)' },
        { da: 'Kyoto', a: 'Inari (Fushimi Inari)', km: 3, minuti: 5, mezzo: 'JR linea Nara' },
      ],
      luoghi: [
        {
          nome: 'Kiyomizu-dera',
          indirizzo: '1-294 Kiyomizu, Higashiyama-ku',
          orari: 'Dalle 6:00; chiusura serale che cambia con la stagione',
          telefono: '+81 75-551-1234',
          web: 'kiyomizudera.or.jp',
          gps: [34.9943, 135.78444],
          nota: 'Vietati droni e cavalletti.',
          fonti: ['kiyomizu', 'kiyomizu-faq', 'osm'],
        },
        {
          nome: 'Fushimi Inari Taisha',
          indirizzo: '68 Fukakusa Yabunouchi-cho, Fushimi-ku',
          telefono: '+81 75-641-7331',
          web: 'inari.jp',
          gps: [34.96752, 135.77971],
          nota: "La stazione JR Inari è davanti al santuario. Il giro completo della montagna richiede due o tre ore. Il santuario risulta sempre aperto e gratuito solo da fonti non ufficiali.",
          fonti: ['inari', 'inari-regole', 'osm'],
        },
        {
          nome: 'Kinkaku-ji (Rokuon-ji)',
          indirizzo: '1 Kinkakuji-cho, Kita-ku',
          orari: '9:00-17:00, tutti i giorni',
          biglietto: '500 yen',
          telefono: '+81 75-461-0013',
          gps: [35.03953, 135.72954],
          nota: 'In primavera e in autunno arrivare all\'apertura cambia la visita.',
          fonti: ['kinkakuji', 'osm'],
        },
        {
          nome: 'Ryoan-ji',
          orari: 'Marzo-novembre 8:00-17:00, dicembre-febbraio 8:30-16:30',
          biglietto: '600 yen',
          gps: [35.03346, 135.71809],
          nota: 'A una ventina di minuti a piedi dal Kinkaku-ji. Prezzo e orari da fonte non ufficiale.',
          fonti: ['ryoanji', 'osm'],
        },
        {
          nome: 'Tenryu-ji, Arashiyama',
          gps: [35.01622, 135.67294],
          nota: "Il boschetto di bambù è pieno a metà giornata: meglio il giardino del Tenryu-ji e la riva del fiume. Da Arashiyama si torna con la JR, nel pass.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kyoto, due notti.',
      nota: "A Gion alcuni vicoli privati sono chiusi ai turisti, con cartelli che annunciano sanzioni; geiko e maiko non si fermano per le foto. A Kyoto i bus sono lenti e pieni: a piedi, metro, e taxi in due o più.",
    },
    {
      numero: 12,
      titolo: 'Nara',
      paginaSito: '/destinazioni/giappone/nara',
      racconto:
        "Da Kyoto con la JR Nara Line, presto, per arrivare al Todai-ji prima dei gruppi scolastici. Il Daibutsuden custodisce il Grande Buddha di bronzo; dal tempio un sentiero nel bosco porta al Kasuga Taisha, con migliaia di lanterne. I cervi si avvicinano a chi ha i biscotti: possono spingere e mordere, le mappe si tengono in tasca. In serata a Osaka, per essere vicini alla Nankai di domani. Il mio ricordo: a Nara ho mangiato un tonno spaziale da Maguro Koya, buonissimo.",
      tratte: [
        { da: 'Kyoto', a: 'Nara', km: 42, minuti: 45, mezzo: 'JR Nara Line, rapido Miyakoji (JR Pass)' },
        { da: 'Nara', a: 'JR Namba (Osaka)', km: 41, minuti: 50, mezzo: 'JR Yamatoji (JR Pass)' },
      ],
      luoghi: [
        {
          nome: 'Todai-ji, Sala del Grande Buddha',
          indirizzo: '406-1 Zoshi-cho, Nara',
          orari: 'Aprile-ottobre 7:30-17:30, novembre-marzo 8:00-17:00',
          biglietto: '800 yen, solo contanti; 1.200 con il museo',
          telefono: '+81 742-22-5511',
          web: 'todaiji.or.jp',
          gps: [34.68824, 135.83976],
          fonti: ['todaiji', 'osm'],
        },
        {
          nome: 'Kasuga Taisha',
          indirizzo: '160 Kasugano-cho, Nara',
          biglietto: 'Area di culto gratuita; santuario interno 700 yen',
          telefono: '+81 742-22-7788',
          web: 'kasugataisha.or.jp',
          gps: [34.68051, 135.84607],
          fonti: ['kasuga', 'osm'],
        },
      ],
      mangiare: [
        {
          nome: 'Maguro Koya',
          cosa: 'Tonno e sashimi, a 2 minuti dalla stazione Kintetsu-Nara',
          indirizzo: 'Matsuyama Bldg 1F, 21-1 Higashimuki-Kitamachi, Nara',
          telefono: '+81 742-23-3766',
          web: 'magurokoyanara.com',
          stato: 'usato',
          avviso: "Il sito dà 11:00-19:00 e chiusura quando finisce il tonno; il telefono viene da una guida non ufficiale. Secondo recensioni recenti i proprietari sono cambiati.",
          fonti: ['maguro', 'maguro-2'],
        },
      ],
      dormire: 'Osaka, zona Namba: domani la Nankai per Kōya-san parte da lì.',
      costiNoti: ['Todai-ji: 800 yen'],
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Kōya-san, la notte al tempio, e Osaka',
      paginaSito: '/destinazioni/giappone/koya-san',
      racconto:
        "Da Namba la Nankai sale a Gokurakubashi, poi funicolare e bus portano sull'altopiano di Kōya-san, centro del buddhismo Shingon fondato da Kūkai nel IX secolo. Si dorme in uno shukubō: tatami, cucina vegetariana dei monaci, cena presto. Prima di cena il Kongobu-ji, con il giardino di pietra, e il Danjo Garan con la grande pagoda rossa. La mattina la preghiera dei monaci all'alba, la colazione, e poi l'Okunoin: circa due chilometri tra cedri e oltre duecentomila tombe fino al mausoleo di Kūkai. Nel pomeriggio si scende a Osaka. Il mio ricordo: la zona di Dotonbori è piena di gente e i miei amici avevano pareri contrastanti, ma a me è piaciuta tantissimo.",
      tratte: [
        { da: 'Namba', a: 'Gokurakubashi', km: 64, minuti: 80, mezzo: 'Nankai, limited express Koya (posto riservato a supplemento), non coperto dal JR Pass' },
        { da: 'Gokurakubashi', a: 'Kōya-san (stazione)', km: 1, minuti: 5, mezzo: 'Funicolare Nankai' },
        { da: 'Kōya-san', a: 'Namba', km: 65, minuti: 120, mezzo: 'Bus, funicolare e Nankai' },
      ],
      luoghi: [
        {
          nome: 'Koyasan World Heritage Ticket (Nankai)',
          biglietto: 'Da Namba: 3.980 yen digitale, 4.210 cartaceo; versione con il limited express 4.910 digitale, 5.200 cartaceo',
          web: 'nankai.co.jp',
          nota: "Comprende treno andata e ritorno, funicolare e due giorni di bus sull'altopiano. Nel 2026 il prezzo è salito molto. Prezzi letti su japan-guide: il PDF ufficiale Nankai non era leggibile.",
          fonti: ['koya-ticket', 'nankai-koya'],
        },
        {
          nome: 'Kongobu-ji',
          biglietto: '1.000 yen',
          gps: [34.21388, 135.58369],
          nota: 'Prezzo da fonte non ufficiale.',
          fonti: ['kongobuji', 'osm'],
        },
        {
          nome: 'Okunoin',
          biglietto: 'Gratuito, accessibile anche la sera',
          gps: [34.21878, 135.60537],
          nota: "Si entra dal ponte di Ichinohashi. Dopo il ponte di Gobyo, davanti alla sala delle lanterne e al mausoleo, non si fotografa e non si mangia.",
          fonti: ['wiki-okunoin', 'osm'],
        },
        {
          nome: 'Stazione di Gokurakubashi',
          gps: [34.234, 135.58227],
          nota: "Lo stato della funicolare va controllato sul sito Nankai: quando è ferma per lavori girano bus sostitutivi da Hashimoto. A dicembre 2026 non risultano lavori annunciati per l'inverno.",
          fonti: ['nankai-koya', 'osm'],
        },
      ],
      mangiare: [],
      dormire:
        "Notte 13: shukubō a Kōya-san, da prenotare con anticipo, con contanti a portata di mano; a 800 metri la sera è fresca anche d'estate. Notte 14: Osaka, a Namba o Umeda, meglio vicino a una linea diretta per Shin-Osaka.",
      nota: "La sera del giorno 14 Dotonbori e Shinsekai, con okonomiyaki, takoyaki e kushikatsu.",
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Hiroshima e Miyajima',
      paginaSito: '/destinazioni/giappone/hiroshima-miyajima',
      racconto:
        "Shinkansen da Shin-Osaka a Hiroshima, con il JR Pass sui Sakura e gli Hikari. Il Parco e il Museo della Pace con il tempo che chiedono, almeno un'ora e mezza. Poi treno e traghetto JR per Miyajima, dove conviene dormire: la sera il santuario e il torii nell'acqua sono un altro posto. La mattina del 16 il monte Misen, a piedi dal Daisho-in o in funivia, e poi lo Shinkansen verso Osaka o Tokyo. Il mio ricordo: Hiroshima per me è stata al limite, verso la fine ho dovuto accelerare il passo perché emotivamente era «troppo». Miyajima mi è piaciuta, ma non la riterrei essenziale, così come Hiroshima: chi ha meno giorni, per me, può tagliare questa parte.",
      tratte: [
        { da: 'Shin-Osaka', a: 'Hiroshima', km: 306, minuti: 90, mezzo: 'Shinkansen Sakura o Hikari (JR Pass)' },
        { da: 'Hiroshima', a: 'Miyajimaguchi', km: 22, minuti: 25, mezzo: 'JR linea Sanyo' },
        { da: 'Miyajimaguchi', a: 'Miyajima', km: 2, minuti: 10, mezzo: 'Traghetto JR' },
      ],
      luoghi: [
        {
          nome: 'Museo della Pace di Hiroshima',
          indirizzo: '1-2 Nakajima-cho, Naka-ku, Hiroshima',
          orari: 'Cambiano con la stagione: apre la mattina presto nei mesi più caldi',
          biglietto: '200 yen; audioguida 500 yen',
          telefono: '+81 82-241-4004',
          web: 'hpmmuseum.jp',
          gps: [34.39181, 132.4521],
          fonti: ['hpmm', 'hpmm-visita'],
        },
        {
          nome: 'Traghetto JR per Miyajima',
          indirizzo: 'Molo di Miyajimaguchi, 1-11-5 Miyajimaguchi, Hatsukaichi',
          biglietto: '200 yen a tratta, nel JR Pass; più 100 yen di tassa di visita, da pagare a parte',
          telefono: '+81 829-56-2045',
          web: 'jr-miyajimaferry.co.jp',
          gps: [34.31231, 132.30294],
          fonti: ['jr-ferry', 'jg-miyajima', 'tassa-miyajima', 'osm'],
        },
        {
          nome: 'Santuario di Itsukushima',
          indirizzo: '1-1 Miyajima-cho, Hatsukaichi',
          biglietto: '300 yen; 500 con la sala del tesoro',
          telefono: '+81 829-44-2020 (9:00-16:00)',
          web: 'itsukushimajinja.jp',
          gps: [34.29653, 132.31901],
          nota: "Tabella delle maree sul sito dell'associazione turistica: con la bassa marea si arriva a piedi al torii, con l'alta sembra galleggiare.",
          fonti: ['itsukushima', 'maree', 'osm'],
        },
        {
          nome: 'Funivia di Miyajima (monte Misen)',
          gps: [34.28856, 132.3275],
          nota: "Ferma con il vento forte. Dall'arrivo una ventina di minuti a piedi fino in cima. A piedi dal Daisho-in si sale in un'ora e mezza-due ore.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: "Notte 15 a Miyajima: alloggi pochi, da prenotare presto. Notte 16 a Osaka o Kyoto (volo dal Kansai) o a Tokyo.",
      costiNoti: ['Museo della Pace 200 yen', 'Itsukushima 300 yen', 'Tassa di visita di Miyajima 100 yen'],
      nota: "Verso Tokyo senza Nozomi il viaggio è più lungo e di solito richiede un cambio. Chi ha il pass può comprare il biglietto speciale per i Nozomi: Hiroshima-Tokyo 6.500 yen.",
    },
    {
      numero: 17,
      titolo: 'Rientro',
      racconto:
        "Partenza dal Kansai o da Tokyo. Dal Kansai l'Haruka porta in aeroporto da Kyoto in circa 75-80 minuti, da Shin-Osaka e Tennoji un po' meno. Da Tokyo il Narita Express per Narita, o monorail e Keikyu per Haneda. Le carte IC con il saldo residuo si usano negli ultimi acquisti.",
      tratte: [
        { da: 'Kyoto', a: 'Aeroporto del Kansai', km: 100, minuti: 78, mezzo: 'Limited express Haruka (JR Pass)' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: "Tre ore di anticipo per i voli intercontinentali. Per il tax free: passaporto, ricevute e merce a portata di mano per il controllo in dogana prima del check-in (vedi «Prima di partire»).",
    },
  ],
  mappa: {
    percorso: ['Tokyo', 'Hakone', 'Magome', 'Tsumago', 'Matsumoto', 'Kamikochi', 'Takayama', 'Shirakawa', 'Kanazawa', 'Kyoto', 'Nara', 'Osaka', 'Kōya', 'Osaka', 'Hiroshima', 'Miyajima'],
    ritorno: ['Miyajima', 'Osaka'],
    legenda: "Linea piena: da Tokyo verso le Alpi giapponesi, poi Kanazawa, Kyoto, Kōya-san e Miyajima. Tratteggio: il ritorno verso Osaka per il volo dal Kansai (chi riparte da Tokyo prosegue in Shinkansen). Coste non disegnate.",
    notaTempi:
      "Bus e tratti su strada: chilometri OSRM su OpenStreetMap, tempi degli operatori (Nohi) o del viaggio. Treni: distanza di linea arrotondata e tempi indicativi della corsa più rapida del tipo indicato; Nagiso-Matsumoto e Nara-Namba sono stime da ricontrollare sull'orario.",
    notaTempiFonti: ['osrm', 'nohi-shirakawa', 'nohi-autostrade', 'wiki-tokaido', 'wiki-sanyo', 'wiki-chuo', 'wiki-hokuriku', 'wiki-nankai', 'nakasendo'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Japan Rail Pass',
    titolo: 'JR Pass da 14 giorni: conviene?',
    occhiello: 'La prima decisione',
    regola:
      "Il Japan Rail Pass ordinario da 14 giorni costa 80.000 yen sul sito ufficiale, 84.000 presso le agenzie all'estero; quello da 7 giorni 50.000. Lo usa solo chi entra come «Temporary Visitor». Su questo giro copre Shinkansen Hikari, Kodama e Sakura, l'Hokuriku Shinkansen, i limited express Shinano e Thunderbird, la JR Nara Line, l'Haruka e il traghetto JR per Miyajima. Non copre i Nozomi (biglietto speciale: Tokyo-Kyoto 4.960 yen, Hiroshima-Tokyo 6.500), i bus per Magome, Kamikochi e Shirakawa-go, la Odakyu per Hakone, la Nankai per Kōya-san, la tassa di Miyajima. Le prenotazioni dei posti sono gratuite; una volta iniziato non si cambia e non si rimborsa.",
    scenari: [
      { situazione: 'Fai il giro completo e torni a Tokyo in Shinkansen il giorno 16', scelta: 'Pass 14 giorni attivato il giorno 4: copre tutta la parte lunga' },
      { situazione: 'Voli via dal Kansai e non torni a Tokyo', scelta: 'Fai il conto: senza il Hiroshima-Tokyo i biglietti singoli possono costare meno' },
      { situazione: 'Vuoi i Nozomi per risparmiare tempo', scelta: 'Con il pass paghi il biglietto speciale a ogni tratta' },
      { situazione: 'Variante da 14 giorni senza Hakone e senza Kōya-san o Hiroshima', scelta: 'Rifai il conto tratta per tratta prima di comprare' },
    ],
    esito:
      "Il pass vale per la comodità (niente biglietti, posti riservati gratis) e conviene se si chiude il giro con il ritorno a Tokyo. I bus di montagna, la Odakyu e la Nankai restano comunque da pagare a parte.",
    fonti: ['jrp-prezzi', 'jrp-validita', 'jrp-nozomi', 'jrp-uso', 'jrp-idoneita', 'jr-ferry', 'tassa-miyajima'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Stagione e prenotazioni di questo giro',
      righe: [
        { voce: 'Quando', valore: "Da fine aprile a inizio giugno e da ottobre a metà novembre. Kamikochi nel 2026 è stato aperto dal 17 aprile al 15 novembre. Giugno-luglio è la stagione delle piogge, agosto è caldo e umido; d'inverno Kamikochi è chiuso e il Nakasendō può avere neve.", fonti: ['kamikochi-stagione'] },
        { voce: 'Golden Week 2027', valore: '29 aprile e 3-5 maggio: treni e alloggi pieni, prezzi alti.', fonti: ['festivita'] },
        { voce: 'Bus da prenotare', valore: "Nohi Takayama-Shirakawa-go-Kanazawa (molte corse solo su prenotazione) e Matsumoto-Takayama (sempre su prenotazione). Biglietti in vendita fino a 15 minuti prima, ma conviene subito; cambi e annullamenti solo allo sportello prima della partenza.", fonti: ['nohi-autostrade', 'nohi-shirakawa'] },
        { voce: 'Alloggi', valore: "Ryokan a Hakone, minshuku sul Nakasendō, shukubō a Kōya-san, case gasshō a Shirakawa-go (poche, prenotate mesi prima). Nei paesi di montagna e negli shukubō servono contanti." },
        { voce: 'Bagagli', valore: "Servizio bagagli tra Magome e Tsumago da fine marzo a fine novembre, 1.000 yen a collo; per il resto takkyubin da hotel a hotel, da organizzare il giorno prima.", fonti: ['nakasendo', 'yamato'] },
        { voce: 'Onsen e tatuaggi', valore: "Molti ryokan e onsen vietano ancora i tatuaggi nei bagni comuni. Risolvono le camere con bagno privato o i bagni privati a noleggio (kashikiri)." },
      ],
    },
  ],
  emergenze: {
    numeri: gp.emergenze.numeri,
    ambasciata: gp.emergenze.ambasciata,
    ospedali: gp.emergenze.ospedali,
  },
  contatti: [
    gp.contatti[0],
    {
      gruppo: 'Treni, bus e bagagli',
      voci: [
        ...gp.contatti[1].voci.filter((v) => v.nome !== 'Fujikyu Railway'),
        { nome: 'Nohi Bus', cosa: 'Bus Takayama-Shirakawa-go-Kanazawa, Matsumoto-Takayama, Hirayu-Kamikochi. Prenotazioni su japanbusonline.com e highwaybus.com', web: 'nouhibus.co.jp', stato: 'ufficiale', fonti: ['nohi-autostrade', 'nohi-shirakawa'] },
        { nome: 'Odakyu, Hakone Navi', cosa: 'Romancecar e Hakone Freepass', web: 'hakonenavi.jp', stato: 'ufficiale', fonti: ['hakone-freepass'] },
        { nome: 'Nankai', cosa: 'Linea Koya, funicolare, Koyasan World Heritage Ticket', web: 'nankai.co.jp', stato: 'ufficiale', fonti: ['nankai-koya'] },
      ],
    },
    {
      gruppo: 'Uffici e siti lungo il percorso',
      voci: [
        { nome: 'Shirakawa-go Tourist Association', cosa: 'Informazioni, illuminazioni invernali, alloggi', telefono: '+81 5769-6-1013 (9:00-17:00)', web: 'shirakawa-go.gr.jp', stato: 'ufficiale', fonti: ['shirakawa'] },
        { nome: 'Castello di Matsumoto, ufficio di gestione', cosa: 'Orari, biglietti', indirizzo: '4-1 Marunouchi, Matsumoto', telefono: '+81 263-32-2902', web: 'matsumoto-castle.jp', stato: 'ufficiale', fonti: ['matsumoto-castello'] },
        { nome: 'Castello e Kenroku-en, ufficio di gestione', cosa: 'Kanazawa', indirizzo: '1-1 Marunouchi, Kanazawa', telefono: '+81 76-234-3800', stato: 'ufficiale', fonti: ['kenrokuen-contatti'] },
        { nome: 'Takayama Jinya', cosa: 'Takayama', telefono: '+81 577-32-0643', web: 'jinya.gifu.jp', stato: 'ufficiale', fonti: ['jinya'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Giappone andata e ritorno', nota: 'tassa di partenza di 3.000 yen di solito già inclusa' },
      { voce: 'JR Pass 14 giorni', costo: '80.000 yen', nota: 'circa 457 €; 84.000 da agenzia' },
      { voce: 'Biglietti speciali Nozomi (facoltativi)', nota: 'Hiroshima-Tokyo 6.500 yen' },
      { voce: 'Hakone Freepass 2 giorni da Shinjuku', costo: '7.100 yen', nota: 'Romancecar a parte' },
      { voce: 'Bus Nakatsugawa-Magome', nota: 'circa 800 yen, non verificato' },
      { voce: 'Servizio bagagli Magome-Tsumago', costo: '1.000 yen a collo' },
      { voce: 'Treno e bus Matsumoto-Kamikochi-Takayama', nota: 'tariffe non confermate dalle fonti ufficiali' },
      { voce: 'Bus Nohi Takayama-Shirakawa-go-Kanazawa', costo: '4.400 yen', nota: '2.900 + 2.900 se ci si ferma a dormire a Shirakawa-go' },
      { voce: 'Koyasan World Heritage Ticket', costo: '3.980-5.200 yen', nota: 'secondo versione e supplemento del limited express' },
      { voce: 'Ingressi', costo: 'circa 4.800 yen', nota: 'Matsumoto 1.300, Jinya 500, Hida no Sato 700, Kenroku-en 320, Kinkaku-ji 500, Ryoan-ji 600, Todai-ji 800, Kongobu-ji 1.000 (alcuni da fonti non ufficiali)' },
      { voce: 'Hiroshima e Miyajima', costo: '600-1.100 yen', nota: 'museo 200, audioguida 500, Itsukushima 300, tassa 100' },
      { voce: 'Takkyubin', nota: 'esempio ufficiale: taglia 160 Kyoto-Tokyo 3.160 yen' },
      { voce: 'Alloggi (16 notti)', nota: 'ryokan, minshuku e shukubō costano più degli hotel di città' },
      { voce: 'Pasti' },
      { voce: 'eSIM o pocket wifi' },
    ],
    nota:
      "Le cifre sono tariffe ufficiali consultate a dicembre 2026, salvo dove la nota dice altro. Il viaggio non ha costi annotati: le righe vuote le riempi tu.",
    cambio: 'Cambio di riferimento BCE del 2 dicembre 2026: 1 € = 175,17 yen. Per 1.000 yen conta circa 5,70 €.',
    cambioFonti: ['bce-dic'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto integro e leggibile', 'Biglietto di ritorno', 'QR di Visit Japan Web', 'Voucher del JR Pass', 'Prenotazioni dei bus Nohi', 'Polizza con spese mediche e rimpatrio', 'Carta di credito fisica e una di riserva', 'Yen in contanti per minshuku, shukubō, mercati e bus', 'Questa guida stampata'] },
    { gruppo: 'Vestiti', voci: ['Strati: a Kamikochi e a Kōya-san fa fresco anche in estate', 'Giacca impermeabile', 'Scarpe da camminata rodate per il Nakasendō', 'Calzini puliti senza buchi: nei templi e nei ryokan si va scalzi', 'Scarpe facili da togliere'] },
    { gruppo: 'Zaino del giorno', voci: ['Zaino piccolo per i giorni con la valigia spedita', 'Borsa per i propri rifiuti', 'Asciugamano piccolo per onsen e bagni', 'Power bank', 'Mappe offline e traduttore', 'Ombrello pieghevole'] },
    { gruppo: 'Tecnica e salute', voci: ['Adattatore per prese tipo A', 'Farmaci personali con ricetta, entro un mese di scorta', 'Niente decongestionanti con pseudoefedrina', 'Cerotti per vesciche', 'Borsone morbido al posto del trolley rigido'] },
  ],
  lingua: gp.lingua,
  frasario: [
    ...gp.frasario,
    {
      gruppo: 'Ryokan, templi e bagagli',
      frasi: [
        { it: 'Ho una prenotazione', loc: 'yoyaku shite imasu', scritto: '予約しています' },
        { it: 'A che ora è la cena?', loc: 'yūshoku wa nanji desu ka?', scritto: '夕食は何時ですか' },
        { it: 'Sono vegetariano', loc: 'bejitarian desu', scritto: 'ベジタリアンです' },
        { it: 'Vorrei spedire il bagaglio a…', loc: '… made nimotsu o okuritai desu', scritto: '…まで荷物を送りたいです' },
        { it: 'Posso fare una foto?', loc: 'shashin o totte mo ii desu ka?', scritto: '写真を撮ってもいいですか' },
        { it: 'Bagno termale privato', loc: 'kashikiri-buro', scritto: '貸切風呂' },
        { it: 'I tatuaggi sono un problema?', loc: 'tatū wa daijōbu desu ka?', scritto: 'タトゥーは大丈夫ですか' },
      ],
    },
  ],
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/classic-japan' },
    { titolo: 'Giappone, la scheda paese', path: '/destinazioni/giappone' },
    { titolo: 'Magome e Tsumago', path: '/destinazioni/giappone/magome-tsumago' },
    { titolo: 'Matsumoto e Kamikochi', path: '/destinazioni/giappone/matsumoto-kamikochi' },
    { titolo: 'Takayama', path: '/destinazioni/giappone/takayama' },
    { titolo: 'Shirakawa-go', path: '/destinazioni/giappone/shirakawa-go' },
    { titolo: 'Kanazawa', path: '/destinazioni/giappone/kanazawa' },
    { titolo: 'Kōya-san', path: '/destinazioni/giappone/koya-san' },
    { titolo: 'Fushimi Inari', path: '/esperienze/giappone/fushimi-inari' },
    { titolo: 'Il torii di Miyajima', path: '/esperienze/giappone/torii-miyajima' },
    { titolo: 'Il viaggio dei sakura (Tokyo e Kyoto in dettaglio)', path: '/viaggi/giappone-itinerario' },
  ],
  nonVerificato: [
    "Tempi e tariffe dei treni Nagiso-Matsumoto, Kanazawa-Kyoto, Kyoto-Nara, Nara-Namba, Shin-Osaka-Hiroshima e Kyoto-aeroporto del Kansai: in tabella ci sono stime, controlla l'orario (Ekitan o Jorudan)",
    'Tariffe dei bus Nakatsugawa-Magome, Matsumoto-Kamikochi, Kamikochi-Hirayu e Hirayu-Takayama (le fonti non ufficiali non concordano)',
    'Prezzi del castello di Matsumoto, del Hida Folk Village, del Ryoan-ji e del Kongobu-ji: solo da fonti non ufficiali',
    'Giorno di chiusura e prezzi del 21st Century Museum di Kanazawa; biglietti di Kiyomizu-dera e casa Wada',
    "Supplemento della Romancecar e del limited express Koya, prezzo della funivia del monte Misen",
    "Ospedali con personale che parla inglese lungo il tratto di montagna (Nagano, Gifu, Ishikawa, Wakayama): l'elenco britannico non ne riporta",
    'Prezzi di eSIM, SIM e pocket wifi',
  ],
  consultate:
    'Consultate il 2 e 3 dicembre 2026; le parti di Paese riprese dalla guida Giappone il 31 ottobre 2026. Prezzi e orari cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
}

const usate = JSON.stringify(base)

export const guidaClassicJapan: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
