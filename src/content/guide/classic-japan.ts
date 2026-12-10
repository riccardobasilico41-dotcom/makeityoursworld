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
 * Verifiche sul web del 2-3/12/2026; il 10/12/2026 Hiroshima e Miyajima sono uscite dal percorso ed è
 * entrata la Tateyama Kurobe Alpine Route (in voce di guida: non sappiamo se Rick l'abbia fatta).
 * Coordinate: OpenStreetMap (Nominatim); quelle della Alpine Route da Wikipedia.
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
  { id: 'alpen-stagione', titolo: 'Tateyama Kurobe Alpine Route, periodo di apertura (2026 e 2027: 15 aprile-30 novembre)', url: 'https://alpen-route.com/en/transport/opening.html' },
  { id: 'alpen-biglietti', titolo: 'Tateyama Kurobe Alpine Route, biglietti in giornata (tariffe e durate)', url: 'https://alpen-route.com/en/same-day-tickets/' },
  { id: 'alpen-bagagli', titolo: 'Tateyama Kurobe Alpine Route, servizio bagagli 2026', url: 'https://www.alpen-route.com/en/baggage' },
  { id: 'alpen-sww', titolo: 'Tateyama Kurobe Alpine Route, Snow Wall Walk 2026', url: 'https://www.alpen-route.com/en/sww2026' },
  { id: 'jg-alpen', titolo: 'japan-guide.com, Tateyama Kurobe Alpine Route: mezzi, tempi e tariffe per tratta (fonte non ufficiale)', url: 'https://www.japan-guide.com/e/e7550.html' },
  { id: 'jg-alpen-accesso', titolo: 'japan-guide.com, come arrivare alla Alpine Route (linea JR Ōito, fonte non ufficiale)', url: 'https://www.japan-guide.com/e/e7551.html' },
  { id: 'jg-murodo', titolo: 'japan-guide.com, Murodō (quota, alloggi, muri di neve 2026; fonte non ufficiale)', url: 'https://www.japan-guide.com/e/e7553.html' },
  { id: 'kurobe-scarico', titolo: 'Kyodo (Kumamoto Nichinichi), scarico turistico della diga di Kurobe 2026: 26 giugno-15 ottobre', url: 'https://kumanichi.com/articles/2007042' },
  { id: 'omachi', titolo: 'Omachi Tourism Association, accesso a Ōgizawa', url: 'https://kanko-omachi.gr.jp/global/en/' },
  { id: 'jrc-takayama', titolo: 'JR Central, linea Takayama: sospensione Sugihara-Inotani (18/3/2026, PDF)', url: 'https://jr-central.co.jp/news/release/_pdf/000045020.pdf' },
  { id: 'nohi-hirayu', titolo: 'Nohi Bus, linea Takayama-Hirayu-Shin-Hotaka: orari e tariffe', url: 'https://www.nouhibus.co.jp/route_bus/shinhotaka-line-en/' },
  { id: 'nohi-linee', titolo: 'Nohi Bus, linee locali (Hirayu e Kamikochi senza prenotazione)', url: 'https://www.nouhibus.co.jp/english/routebus/' },
  { id: 'wiki-alpen', titolo: 'Wikipedia, stazioni e diga della Alpine Route (coordinate)', url: 'https://en.wikipedia.org/wiki/Tateyama_Kurobe_Alpine_Route' },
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
    "Tokyo, Hakone, il Nakasendō, la Tateyama Kurobe Alpine Route, Takayama e Kamikochi, Shirakawa-go, Kanazawa, Kyoto, Kōya-san e Osaka: diciassette giorni con il Giappone classico e quello di montagna.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il giro classico del Giappone corre lungo la costa del Pacifico: Tokyo, il Fuji, Kyoto, Osaka. Questo itinerario tiene quella spina dorsale e ci aggiunge l'entroterra: la vecchia strada del Nakasendō tra Magome e Tsumago, la traversata delle Alpi del nord sulla Tateyama Kurobe Alpine Route, Kamikochi, Takayama, le case gasshō di Shirakawa-go, Kanazawa e una notte al tempio a Kōya-san.",
    "Il giro classico l'ho trovato intasato di turisti ovunque, soprattutto Kyoto. Per questo qui Tokyo, Kyoto e Osaka hanno i giorni minimi, e le notti vanno a ryokan, minshuku e shukubō. Chi vuole il dettaglio delle grandi città lo trova nella guida dei sakura, che ha le stesse informazioni di Paese.",
    "Prezzi, orari e regole sono stati ricontrollati a dicembre 2026 sulle fonti ufficiali, elencate in fondo. Dove una cifra viene solo da una guida non ufficiale lo trovi scritto accanto, e quello che non è stato possibile verificare è nell'elenco finale.",
  ],
  cosaInPiu: [
    "Una scheda per ogni tappa con treni e bus (tipo, minuti, chilometri), indirizzi, orari, biglietti e coordinate GPS, più un QR verso la pagina del sito",
    "JR Pass da 7 giorni o biglietti singoli: le tratte JR lunghe stanno tra il giorno 4 e l'11, e bus di montagna, Alpine Route, Odakyu e Nankai si pagano a parte",
    "Le prenotazioni da fare appena si hanno le date: bus Nohi per Shirakawa-go, biglietto della Alpine Route nei periodi di punta, ryokan, minshuku e shukubō",
    "Servizio bagagli Magome-Tsumago, quello della Alpine Route tra Shinano-Ōmachi e Toyama, e takkyubin: come viaggiare con lo zaino piccolo",
    "Ingresso in Giappone, tax free a rimborso, tassa di partenza a 3.000 yen, numeri di emergenza, Ambasciata a Tokyo e Consolato a Osaka",
    "Budget con il cambio BCE del 2 dicembre 2026, lista per la valigia, frasario con romaji e kana, anche per ryokan e templi",
  ],
  tappe: [
    { nome: 'Tokyo', gps: [35.68262, 139.76658], giorno: 'G1-2', etichetta: 'destra' },
    { nome: 'Hakone', gps: [35.2332, 139.10347], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Magome', gps: [35.52684, 137.56772], giorno: 'G4', etichetta: 'sinistra' },
    { nome: 'Tsumago', gps: [35.57699, 137.59542], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Matsumoto', gps: [36.23864, 137.96887], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Ōgizawa', gps: [36.55813, 137.72204], giorno: 'G6', etichetta: 'destra' },
    { nome: 'Murodō', gps: [36.5773, 137.5955], giorno: 'G6', etichetta: 'sopra' },
    { nome: 'Toyama', gps: [36.70122, 137.21321], giorno: 'G6-7', etichetta: 'sopra' },
    { nome: 'Takayama', gps: [36.14113, 137.25128], giorno: 'G7-8', etichetta: 'sinistra' },
    { nome: 'Kamikochi', gps: [36.24877, 137.63688], giorno: 'G8', etichetta: 'destra' },
    { nome: 'Shirakawa-go', gps: [36.25412, 136.90574], giorno: 'G9', etichetta: 'sinistra' },
    { nome: 'Kanazawa', gps: [36.57824, 136.64641], giorno: 'G9-10', etichetta: 'sopra' },
    { nome: 'Kyoto', gps: [34.98619, 135.76006], giorno: 'G11-12', etichetta: 'sopra' },
    { nome: 'Nara', gps: [34.68496, 135.82605], giorno: 'G13', etichetta: 'destra' },
    { nome: 'Osaka', gps: [34.66718, 135.49778], giorno: 'G13 · G15-16', etichetta: 'sinistra' },
    { nome: 'Kōya-san', gps: [34.21388, 135.58369], giorno: 'G14-15', etichetta: 'sotto' },
    { nome: 'Himeji', gps: [34.83944, 134.69389], giorno: 'G16 (facoltativo)', etichetta: 'sinistra' },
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
        "Da Odawara lo Shinkansen porta a Nagoya, il limited express Shinano a Nakatsugawa e il bus a Magome. Oggi si attiva il JR Pass da 7 giorni, se lo si è scelto. Il viaggio prende quasi tutta la mattina. Magome è un paese di posta dell'epoca Edo, costruito in salita lungo la strada che univa Kyoto e Edo passando per le montagne: via lastricata e ripida, case di legno, mulini ad acqua, dolci di castagne. Nel pomeriggio i gruppi in gita giornaliera se ne vanno.",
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
      dormire: 'Matsumoto, vicino alla stazione: domani si parte presto per la Alpine Route.',
      costiNoti: ['Servizio bagagli: 1.000 yen a collo', 'Castello di Matsumoto: 1.200-1.300 yen'],
      nota: "Domani il servizio bagagli della Alpine Route accetta le valigie alla stazione di Shinano-Ōmachi fino alle 10.30: si prende un treno del mattino presto. In alternativa, stasera valigia spedita a Takayama con il takkyubin.",
    },
    {
      numero: 6,
      titolo: 'La Tateyama Kurobe Alpine Route, fino a Toyama',
      racconto:
        "La Tateyama Kurobe Alpine Route attraversa le Alpi del nord da un versante all'altro: 37 chilometri tra Nagano e Toyama, con sei mezzi diversi e nessuna auto privata. Da Matsumoto la linea JR Ōito porta a Shinano-Ōmachi, il bus sale a Ōgizawa, e da lì il bus elettrico nella galleria Kanden arriva alla diga di Kurobe, la più alta del Giappone con 186 metri, che si attraversa a piedi. Poi funicolare di Kurobe, funivia di Tateyama e filobus fino a Murodō, a 2.450 metri: in primavera la strada corre tra i muri di neve dello Yuki-no-Ōtani, e intorno al terminal sentieri facili portano al laghetto di Mikurigaike. Il bus degli altipiani scende a Bijodaira, la funicolare a Tateyama, e il treno della Toyama Chihō Railway arriva a Toyama. Si dorme a Toyama, o, con un giorno in più, a Murodō.",
      tratte: [
        { da: 'Matsumoto', a: 'Shinano-Ōmachi', km: 35, minuti: 60, mezzo: 'JR linea Ōito (JR Pass); alcuni Azusa diretti' },
        { da: 'Shinano-Ōmachi', a: 'Ōgizawa', km: 18, minuti: 40, mezzo: 'Bus, non coperto dal JR Pass' },
        { da: 'Ōgizawa', a: 'Diga di Kurobe', km: 6, minuti: 15, mezzo: 'Bus elettrico nella galleria Kanden' },
        { da: 'Diga di Kurobe', a: 'Murodō', km: 7, minuti: 22, mezzo: 'Funicolare di Kurobe, funivia di Tateyama e filobus (senza le attese)' },
        { da: 'Murodō', a: 'Tateyama', km: 24, minuti: 57, mezzo: 'Bus degli altipiani fino a Bijodaira, poi funicolare di Tateyama' },
        { da: 'Tateyama', a: 'Dentetsu Toyama', km: 34, minuti: 60, mezzo: 'Toyama Chihō Railway, non coperta dal JR Pass' },
      ],
      luoghi: [
        {
          nome: 'Biglietto della traversata',
          orari: 'Stagione dal 15 aprile al 30 novembre (2026; stesse date annunciate per il 2027)',
          biglietto: 'Ōgizawa-Tateyama 10.940 yen (6-7 ore con le soste), Ōgizawa-Dentetsu Toyama 12.360 yen (7-8 ore), adulti, sola andata',
          web: 'alpen-route.com',
          nota: "I biglietti in giornata si comprano solo il giorno stesso; con una notte sul percorso valgono 5 giorni. A inizio maggio, metà agosto e inizio ottobre le vendite possono essere limitate: conviene il biglietto online con l'orario prenotato.",
          fonti: ['alpen-stagione', 'alpen-biglietti'],
        },
        {
          nome: 'Servizio bagagli (Alpine Porter)',
          indirizzo: 'Stazione JR di Shinano-Ōmachi → stazione Dentetsu Toyama',
          orari: 'Dal 15 aprile all\'8 novembre 2026. Consegna a Shinano-Ōmachi 7:40-10:30, ritiro a Dentetsu Toyama 15:30-18:00',
          biglietto: '4.000 yen a collo, solo contanti',
          nota: 'Con il maltempo la consegna può slittare al giorno dopo. Niente oggetti di valore né fragili.',
          fonti: ['alpen-bagagli'],
        },
        {
          nome: 'Diga di Kurobe',
          gps: [36.56639, 137.66139],
          nota: "186 metri, la diga più alta del Giappone. Scarico d'acqua per i visitatori nel 2026 dal 26 giugno al 15 ottobre, sospeso con il maltempo.",
          fonti: ['jg-alpen', 'kurobe-scarico', 'wiki-alpen'],
        },
        {
          nome: 'Murodō',
          gps: [36.5773, 137.5955],
          nota: "2.450 metri, il punto più alto. Muri di neve dello Yuki-no-Ōtani a piedi nel 2026 dal 15 aprile al 25 giugno. Jigokudani si guarda dai belvedere: i sentieri sono quasi sempre chiusi per i gas. Alberghi e rifugi a poche centinaia di metri dal terminal.",
          fonti: ['jg-murodo', 'alpen-sww', 'wiki-alpen'],
        },
      ],
      mangiare: [],
      dormire: "Toyama, vicino alla stazione (la Dentetsu Toyama è accanto alla JR). Oppure una notte a Murodō, in albergo o in rifugio, molti con bagno termale.",
      costiNoti: ['Ōgizawa-Dentetsu Toyama: 12.360 yen', 'Servizio bagagli: 4.000 yen a collo'],
      nota: "Il JR Pass copre solo Matsumoto-Shinano-Ōmachi. In quota fa freddo anche a giugno e il tempo cambia in fretta: strati, giacca impermeabile, zaino piccolo.",
    },
    {
      numero: 7,
      titolo: 'Da Toyama a Takayama',
      paginaSito: '/destinazioni/giappone/takayama',
      racconto:
        "Da Toyama il limited express Hida, nel JR Pass, porta a Takayama in circa un'ora e mezza: poche corse al giorno, posto da riservare. Nella primavera 2026 la linea è rimasta chiusa alcuni mesi tra Sugihara e Inotani per un ponte: controlla lo stato prima di partire. Il pomeriggio il Takayama Jinya, l'antica sede del governo locale, e le vie di Sanmachi Suji con le botteghe di sake riconoscibili dalle sfere di cedro appese all'ingresso; in alternativa il Hida Folk Village, museo all'aperto di case di montagna. A cena manzo di Hida. I mercati del mattino, lungo il Miyagawa e davanti al Jinya, si vedono domani o dopodomani prima di partire.",
      tratte: [
        { da: 'Toyama', a: 'Takayama', km: 89, minuti: 90, mezzo: 'Limited express Hida (JR Pass)' },
      ],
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
      dormire: 'Takayama, due notti nello stesso hotel.',
      nota: "A Takayama i ristoranti chiudono presto: per la cena si prenota o ci si siede prima delle sette.",
    },
    {
      numero: 8,
      titolo: 'Kamikochi in giornata da Takayama',
      paginaSito: '/destinazioni/giappone/matsumoto-kamikochi',
      racconto:
        "Kamikochi è una valle a circa 1.500 metri nel parco nazionale Chubu Sangaku, chiusa alle auto private. Da Takayama il bus Nohi arriva a Hirayu Onsen in poco meno di un'ora, e da lì il bus per Kamikochi sale in mezz'ora: nessuna delle due linee si prenota, conviene una delle prime corse. La passeggiata base va dallo stagno di Taisho al ponte Kappa, piatta, lungo il fiume Azusa con le cime dell'Hotaka davanti. Chi ha gambe prosegue fino a Myojin, un'ora in più per andata. Nel pomeriggio si torna a Takayama con gli stessi bus, senza spostare i bagagli.",
      tratte: [
        { da: 'Takayama', a: 'Hirayu Onsen', km: 35, minuti: 55, mezzo: 'Bus Nohi, 1.600 yen, senza prenotazione' },
        { da: 'Hirayu Onsen', a: 'Kamikochi', km: 20, minuti: 30, mezzo: 'Bus per Kamikochi, senza prenotazione' },
      ],
      luoghi: [
        {
          nome: 'Kamikochi, ponte Kappa',
          orari: 'Stagione 2026: dal 17 aprile al 15 novembre. Auto private sempre vietate',
          gps: [36.24877, 137.63688],
          nota: "Orsi e scimmie: il cibo non si lascia in giro. Strati caldi anche d'estate.",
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
      costiNoti: ['Bus Takayama-Hirayu: 1.600 yen a tratta'],
      nota: "Da metà novembre a metà aprile Kamikochi è chiuso: la giornata diventa una seconda giornata a Takayama. Stasera: bus Nohi per Shirakawa-go prenotato e valigia spedita a Kanazawa.",
    },
    {
      numero: 9,
      titolo: 'Shirakawa-go e Kanazawa',
      paginaSito: '/destinazioni/giappone/shirakawa-go',
      racconto:
        "La mattina il mercato del Miyagawa, poi il bus Nohi porta da Takayama a Shirakawa-go in circa 50 minuti e prosegue fino a Kanazawa. Si prende una corsa della mattina e si riparte nel pomeriggio, con almeno tre o quattro ore in paese. Il villaggio di Ogimachi è Patrimonio UNESCO dal 1995 per le case gasshō-zukuri, con i tetti di paglia a mani giunte. Il belvedere di Shiroyama dà la vista d'insieme, a piedi in una ventina di minuti o in navetta. Sono case abitate: si cammina con discrezione, e si entra solo in quelle aperte come museo, come la casa Wada.",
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
      numero: 10,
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
      numero: 11,
      fino: 12,
      titolo: 'Kyoto: Higashiyama, Fushimi Inari e il nord-ovest',
      paginaSito: '/destinazioni/giappone/kyoto',
      racconto:
        "Hokuriku Shinkansen fino a Tsuruga e Thunderbird fino a Kyoto, treni JR: nel pass da 7 giorni se attivato il giorno 5. Arrivo per pranzo, e il pomeriggio Higashiyama a piedi: Kiyomizu-dera, Sannenzaka e Ninenzaka, il santuario di Yasaka, Gion verso sera. Il giorno dopo Fushimi Inari presto, poi Kinkaku-ji, Ryoan-ji e Arashiyama. Il mio ricordo: Kyoto consiglio di girarla la mattina presto, per avere una sensazione più autentica. A Fushimi Inari però c'è sempre gente, a qualsiasi ora; più si sale, meno ce n'è. Io sono salito fino in cima: la vista niente di che, ma l'esperienza è bella.",
      tratte: [
        { da: 'Kanazawa', a: 'Kyoto', km: 219, minuti: 120, mezzo: 'Hokuriku Shinkansen fino a Tsuruga, poi Thunderbird (JR)' },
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
          nota: "Il boschetto di bambù è pieno a metà giornata: meglio il giardino del Tenryu-ji e la riva del fiume. Da Arashiyama si torna con la JR, con la carta IC.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Kyoto, due notti.',
      nota: "A Gion alcuni vicoli privati sono chiusi ai turisti, con cartelli che annunciano sanzioni; geiko e maiko non si fermano per le foto. A Kyoto i bus sono lenti e pieni: a piedi, metro, e taxi in due o più.",
    },
    {
      numero: 13,
      titolo: 'Nara',
      paginaSito: '/destinazioni/giappone/nara',
      racconto:
        "Da Kyoto con la JR Nara Line, presto, per arrivare al Todai-ji prima dei gruppi scolastici. Il Daibutsuden custodisce il Grande Buddha di bronzo; dal tempio un sentiero nel bosco porta al Kasuga Taisha, con migliaia di lanterne. I cervi si avvicinano a chi ha i biscotti: possono spingere e mordere, le mappe si tengono in tasca. In serata a Osaka, per essere vicini alla Nankai di domani. Il mio ricordo: a Nara ho mangiato un tonno spaziale da Maguro Koya, buonissimo.",
      tratte: [
        { da: 'Kyoto', a: 'Nara', km: 42, minuti: 45, mezzo: 'JR Nara Line, rapido Miyakoji' },
        { da: 'Nara', a: 'JR Namba (Osaka)', km: 41, minuti: 50, mezzo: 'JR Yamatoji' },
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
      numero: 14,
      fino: 15,
      titolo: 'Kōya-san, la notte al tempio, e Osaka',
      paginaSito: '/destinazioni/giappone/koya-san',
      racconto:
        "Da Namba la Nankai sale a Gokurakubashi, poi funicolare e bus portano sull'altopiano di Kōya-san, centro del buddhismo Shingon fondato da Kūkai nel IX secolo. Si dorme in uno shukubō: tatami, cucina vegetariana dei monaci, cena presto. Prima di cena il Kongobu-ji, con il giardino di pietra, e il Danjo Garan con la grande pagoda rossa. La mattina la preghiera dei monaci all'alba, la colazione, e poi l'Okunoin: circa due chilometri tra cedri e oltre duecentomila tombe fino al mausoleo di Kūkai. Nel pomeriggio si scende a Osaka.",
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
        "Notte 14: shukubō a Kōya-san, da prenotare con anticipo, con contanti a portata di mano; a 800 metri la sera è fresca anche d'estate. Notti 15 e 16: Osaka, a Namba (comoda per Dotonbori e per il Rapi:t verso l'aeroporto) o a Umeda.",
      nota: "La sera del giorno 15 si cena vicino all'hotel e si riposa: il giorno dopo è per Osaka.",
    },
    {
      numero: 16,
      titolo: 'Osaka, o Himeji in mezza giornata',
      paginaSito: '/destinazioni/giappone/osaka',
      racconto:
        "L'ultimo giorno pieno è per Osaka. La mattina il castello nel suo parco, con la città vista dall'ultimo piano del mastio; a pranzo il mercato di Kuromon; nel pomeriggio Shinsekai intorno alla torre Tsutenkaku, con i kushikatsu, o la città dall'alto dall'Umeda Sky Building. La sera Dotonbori, la via delle insegne sul canale, con okonomiyaki e takoyaki, e il vicolo di Hozenji Yokocho. Il mio ricordo: la zona di Dotonbori è piena di gente e i miei amici avevano pareri contrastanti, ma a me è piaciuta tantissimo. In alternativa, la mattina il castello di Himeji, a mezz'ora di Shinkansen da Shin-Osaka, e la sera di nuovo a Dotonbori.",
      tratte: [
        { da: 'Shin-Osaka', a: 'Himeji', km: 91, minuti: 30, mezzo: 'Shinkansen Hikari o Sakura (facoltativo)' },
      ],
      luoghi: [
        {
          nome: 'Castello di Osaka',
          gps: [34.68718, 135.5254],
          nota: 'JR Loop Line fino a Osakajokoen o metro fino a Tanimachi 4-chome, poi a piedi nel parco.',
          fonti: ['osm'],
        },
        {
          nome: 'Torre Tsutenkaku, Shinsekai',
          orari: 'Circa 9:30-21:45, ultimo ingresso 21:15',
          biglietto: '1.500 yen (2026)',
          gps: [34.65254, 135.50631],
          fonti: ['osm'],
        },
        {
          nome: 'Dotonbori',
          orari: 'Sempre accessibile; le insegne si accendono al tramonto',
          gps: [34.66903, 135.50157],
          nota: 'Nei fine settimana la folla è fitta.',
          fonti: ['osm'],
        },
        {
          nome: 'Castello di Himeji',
          orari: '9:00-17:00, ultimo ingresso 16:00; chiuso il 29 e 30 dicembre',
          biglietto: '2.500 yen (adulti), 2.600 con il giardino Kokoen; gratis sotto i 18 anni',
          gps: [34.83944, 134.69389],
          nota: 'Dalla stazione una ventina di minuti a piedi lungo il viale Otemae. Meglio la mattina, prima delle code davanti al mastio.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Osaka, seconda notte.',
      costiNoti: ['Tsutenkaku 1.500 yen', 'Castello di Himeji 2.500 yen (2.600 con il Kokoen)'],
      nota: "La sera si prepara la valigia; quella pesante si può spedire in aeroporto con il takkyubin.",
    },
    {
      numero: 17,
      titolo: 'Rientro',
      racconto:
        "Partenza dal Kansai. L'Haruka porta in aeroporto da Kyoto in circa 75-80 minuti, da Shin-Osaka e Tennoji un po' meno; da Namba il Rapi:t della Nankai ci mette circa 35-40 minuti. Chi vola da Tokyo prende lo Shinkansen da Shin-Osaka (circa 2 ore e mezza con il Nozomi, 3 con l'Hikari) e poi il Narita Express o monorail e Keikyu per Haneda; con un volo del mattino conviene dormire a Tokyo la notte 16. Le carte IC con il saldo residuo si usano negli ultimi acquisti.",
      tratte: [
        { da: 'Namba', a: 'Aeroporto del Kansai', km: 43, minuti: 38, mezzo: 'Nankai Rapi:t (circa 1.500 yen)' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: "Tre ore di anticipo per i voli intercontinentali. Per il tax free: passaporto, ricevute e merce a portata di mano per il controllo in dogana prima del check-in (vedi «Prima di partire»).",
    },
  ],
  mappa: {
    percorso: ['Tokyo', 'Hakone', 'Magome', 'Tsumago', 'Matsumoto', 'Ōgizawa', 'Murodō', 'Toyama', 'Takayama', 'Kamikochi', 'Takayama', 'Shirakawa', 'Kanazawa', 'Kyoto', 'Nara', 'Osaka', 'Kōya', 'Osaka'],
    ritorno: ['Osaka', 'Himeji'],
    legenda: "Linea piena: da Tokyo verso le Alpi giapponesi, la traversata della Alpine Route fino a Toyama, Takayama con la gita a Kamikochi, poi Kanazawa, Kyoto, Kōya-san e Osaka. Tratteggio: la mezza giornata facoltativa a Himeji. Coste non disegnate.",
    notaTempi:
      "Bus e tratti su strada: chilometri OSRM su OpenStreetMap, tempi degli operatori (Nohi) o del viaggio. Treni: distanza di linea arrotondata e tempi indicativi della corsa più rapida del tipo indicato; Nagiso-Matsumoto e Nara-Namba sono stime da ricontrollare sull'orario. Alpine Route: tempi di corsa dei singoli mezzi senza le attese e distanze approssimate.",
    notaTempiFonti: ['osrm', 'nohi-shirakawa', 'nohi-autostrade', 'nohi-hirayu', 'wiki-tokaido', 'wiki-sanyo', 'wiki-chuo', 'wiki-hokuriku', 'wiki-nankai', 'nakasendo', 'jg-alpen', 'jg-alpen-accesso', 'omachi', 'jrc-takayama', 'wiki-alpen'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Japan Rail Pass',
    titolo: 'JR Pass da 7 giorni o biglietti singoli?',
    occhiello: 'La prima decisione',
    regola:
      "Il Japan Rail Pass ordinario da 7 giorni costa 50.000 yen sul sito ufficiale, quello da 14 giorni 80.000 (53.000 e 84.000 presso le agenzie all'estero). Lo usa solo chi entra come «Temporary Visitor». Su questo giro le tratte JR lunghe stanno tutte tra il giorno 4 e l'11: Odawara-Nagoya-Nakatsugawa, Nagiso-Matsumoto, Matsumoto-Shinano-Ōmachi, Toyama-Takayama e Kanazawa-Kyoto. Dopo restano treni brevi e l'Haruka. Il pass non copre i Nozomi (biglietto speciale: Tokyo-Kyoto 4.960 yen), la Alpine Route, la Toyama Chihō Railway, i bus per Magome, Kamikochi e Shirakawa-go, la Odakyu per Hakone, la Nankai per Kōya-san. Le prenotazioni dei posti sono gratuite; una volta iniziato non si cambia e non si rimborsa.",
    scenari: [
      { situazione: 'Fai il giro come è scritto', scelta: 'Il pass da 14 giorni non conviene più: le tratte lunghe stanno in 8 giorni' },
      { situazione: 'Vuoi il pass per comodità', scelta: 'Pass 7 giorni dal giorno 4 (paghi a parte Kanazawa-Kyoto) o dal giorno 5 (paghi a parte il giorno 4)' },
      { situazione: 'Vuoi spendere il meno possibile', scelta: 'Somma i biglietti singoli delle tratte lunghe con le date vere: può venire meno di 50.000 yen' },
      { situazione: 'Variante da 21 giorni con Hiroshima', scelta: 'Rifai il conto: con lo Shinkansen fino a Hiroshima e ritorno il pass può tornare utile' },
    ],
    esito:
      "Il pass vale per la comodità (niente biglietti, posti riservati gratis), ma su questo giro il risparmio non è scontato: prima di comprarlo si confronta con la somma dei biglietti singoli. Bus di montagna, Alpine Route, Odakyu e Nankai restano comunque da pagare a parte.",
    fonti: ['jrp-prezzi', 'jrp-validita', 'jrp-nozomi', 'jrp-uso', 'jrp-idoneita', 'jg-alpen-accesso'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Stagione e prenotazioni di questo giro',
      righe: [
        { voce: 'Quando', valore: "Da fine aprile a inizio giugno e da metà settembre a inizio novembre. La Alpine Route apre dal 15 aprile al 30 novembre (2026 e 2027), Kamikochi nel 2026 è stato aperto dal 17 aprile al 15 novembre. Muri di neve a Murodō da metà aprile a giugno, scarico della diga di Kurobe da fine giugno a metà ottobre. Giugno-luglio è la stagione delle piogge, agosto è caldo e umido; d'inverno Alpine Route e Kamikochi sono chiusi e il Nakasendō può avere neve.", fonti: ['kamikochi-stagione', 'alpen-stagione', 'alpen-sww', 'kurobe-scarico'] },
        { voce: 'Golden Week 2027', valore: '29 aprile e 3-5 maggio: treni e alloggi pieni, prezzi alti.', fonti: ['festivita'] },
        { voce: 'Bus e biglietti da prenotare', valore: "Nohi Takayama-Shirakawa-go-Kanazawa (molte corse solo su prenotazione); i bus Takayama-Hirayu e Hirayu-Kamikochi non si prenotano. Biglietti in vendita fino a 15 minuti prima, ma conviene subito; cambi e annullamenti solo allo sportello prima della partenza. Alpine Route: biglietto online con orario a inizio maggio, metà agosto e inizio ottobre.", fonti: ['nohi-autostrade', 'nohi-shirakawa', 'nohi-linee', 'alpen-biglietti'] },
        { voce: 'Alloggi', valore: "Ryokan a Hakone, minshuku sul Nakasendō, shukubō a Kōya-san, case gasshō a Shirakawa-go (poche, prenotate mesi prima). Nei paesi di montagna e negli shukubō servono contanti." },
        { voce: 'Bagagli', valore: "Servizio bagagli tra Magome e Tsumago da fine marzo a fine novembre, 1.000 yen a collo; sulla Alpine Route da Shinano-Ōmachi a Toyama in giornata, 4.000 yen a collo, dal 15 aprile all'8 novembre 2026; per il resto takkyubin da hotel a hotel, da organizzare il giorno prima.", fonti: ['nakasendo', 'alpen-bagagli', 'yamato'] },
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
        { nome: 'Nohi Bus', cosa: 'Bus Takayama-Shirakawa-go-Kanazawa, Takayama-Hirayu, Hirayu-Kamikochi. Prenotazioni su japanbusonline.com e highwaybus.com', web: 'nouhibus.co.jp', stato: 'ufficiale', fonti: ['nohi-autostrade', 'nohi-shirakawa', 'nohi-hirayu'] },
        { nome: 'Tateyama Kurobe Alpine Route', cosa: 'Biglietti, orari, servizio bagagli, muri di neve', web: 'alpen-route.com', stato: 'ufficiale', fonti: ['alpen-stagione', 'alpen-biglietti', 'alpen-bagagli'] },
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
      { voce: 'JR Pass 7 giorni', costo: '50.000 yen', nota: 'circa 285 €; 53.000 da agenzia. Da confrontare con i biglietti singoli' },
      { voce: 'Hakone Freepass 2 giorni da Shinjuku', costo: '7.100 yen', nota: 'Romancecar a parte' },
      { voce: 'Bus Nakatsugawa-Magome', nota: 'circa 800 yen, non verificato' },
      { voce: 'Servizio bagagli Magome-Tsumago', costo: '1.000 yen a collo' },
      { voce: 'Tateyama Kurobe Alpine Route, Ōgizawa-Dentetsu Toyama', costo: '12.360 yen', nota: 'più il bus Shinano-Ōmachi-Ōgizawa, tariffa non confermata' },
      { voce: 'Servizio bagagli Alpine Route', costo: '4.000 yen a collo', nota: 'solo contanti' },
      { voce: 'Bus Takayama-Hirayu-Kamikochi e ritorno', costo: '3.200 yen + Hirayu-Kamikochi', nota: '1.600 yen a tratta fino a Hirayu; la tratta Hirayu-Kamikochi non è confermata' },
      { voce: 'Bus Nohi Takayama-Shirakawa-go-Kanazawa', costo: '4.400 yen', nota: '2.900 + 2.900 se ci si ferma a dormire a Shirakawa-go' },
      { voce: 'Koyasan World Heritage Ticket', costo: '3.980-5.200 yen', nota: 'secondo versione e supplemento del limited express' },
      { voce: 'Ingressi', costo: 'circa 7.200 yen', nota: 'Matsumoto 1.300, Jinya 500, Hida no Sato 700, Kenroku-en 320, Kinkaku-ji 500, Ryoan-ji 600, Todai-ji 800, Kongobu-ji 1.000, Tsutenkaku 1.500 (alcuni da fonti non ufficiali)' },
      { voce: 'Castello di Himeji (facoltativo)', costo: '2.500 yen', nota: '2.600 con il giardino Kokoen' },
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
    { gruppo: 'Documenti e soldi', voci: ['Passaporto integro e leggibile', 'Biglietto di ritorno', 'QR di Visit Japan Web', 'Voucher del JR Pass', 'Prenotazioni dei bus Nohi e, nei periodi di punta, della Alpine Route', 'Polizza con spese mediche e rimpatrio', 'Carta di credito fisica e una di riserva', 'Yen in contanti per minshuku, shukubō, mercati e bus', 'Questa guida stampata'] },
    { gruppo: 'Vestiti', voci: ['Strati: a Murodō (2.450 m), a Kamikochi e a Kōya-san fa fresco anche in estate', 'Giacca impermeabile', 'Scarpe da camminata rodate per il Nakasendō', 'Calzini puliti senza buchi: nei templi e nei ryokan si va scalzi', 'Scarpe facili da togliere'] },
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
    { titolo: 'Osaka', path: '/destinazioni/giappone/osaka' },
    { titolo: 'Himeji', path: '/destinazioni/giappone/himeji' },
    { titolo: 'Fushimi Inari', path: '/esperienze/giappone/fushimi-inari' },
    { titolo: 'Il viaggio dei sakura (Tokyo e Kyoto in dettaglio)', path: '/viaggi/giappone-itinerario' },
  ],
  nonVerificato: [
    "Tempi e tariffe dei treni Nagiso-Matsumoto, Kanazawa-Kyoto, Kyoto-Nara, Nara-Namba, Toyama-Takayama e Namba-aeroporto del Kansai: in tabella ci sono stime, controlla l'orario (Ekitan o Jorudan)",
    "Tariffe dei biglietti singoli JR delle tratte lunghe, per il confronto con il pass: non lette su fonti ufficiali",
    'Tariffe dei bus Nakatsugawa-Magome, Shinano-Ōmachi-Ōgizawa e Hirayu-Kamikochi, e del treno Toyama Chihō Railway Tateyama-Toyama (le fonti non concordano o non le pubblicano)',
    "Data ufficiale di riapertura della linea JR Takayama tra Sugihara e Inotani (riaperta a fine maggio 2026 secondo fonti secondarie) e orari dei treni Hida da Toyama",
    "Distanze dei mezzi della Alpine Route: approssimate",
    'Prezzi del castello di Matsumoto, del Hida Folk Village, del Ryoan-ji e del Kongobu-ji: solo da fonti non ufficiali',
    'Giorno di chiusura e prezzi del 21st Century Museum di Kanazawa; biglietti di Kiyomizu-dera e casa Wada',
    "Supplemento della Romancecar e del limited express Koya",
    "Ospedali con personale che parla inglese lungo il tratto di montagna (Nagano, Gifu, Ishikawa, Wakayama): l'elenco britannico non ne riporta",
    'Prezzi di eSIM, SIM e pocket wifi',
  ],
  consultate:
    'Consultate il 2, 3 e 10 dicembre 2026; le parti di Paese riprese dalla guida Giappone il 31 ottobre 2026. Prezzi e orari cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
}

const usate = JSON.stringify(base)

export const guidaClassicJapan: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
