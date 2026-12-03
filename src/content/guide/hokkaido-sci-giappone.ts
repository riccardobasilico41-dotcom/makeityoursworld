import type { FonteGuida, Guida, SezioneTesto } from './types'
import { guidaGiappone as gp } from './giappone-itinerario'

/**
 * Guida PDF «Hokkaido e lo sci in Giappone». Il racconto viene da
 * src/content/viaggi/93-hokkaido-sci-giappone.md (11 giorni, itinerario d'esempio senza
 * ricordi personali: tutto in voce di guida).
 *
 * Le parti di Paese (ingresso, soldi, salute, sicurezza, ambasciata, frasario) vengono dalla
 * guida «Giappone» (giappone-itinerario.ts, non modificata), con il cambio BCE del 2/12/2026,
 * i prezzi esposti che includono l'imposta sui consumi e i numeri utili di Sapporo al posto
 * di quelli di Tokyo. Hokkaido è di competenza dell'Ambasciata a Tokyo.
 *
 * Skipass, regole del fuori pista, bus e ospedali verificati sul web il 2-3/12/2026.
 * Coordinate: OpenStreetMap (Nominatim); Kiroro, Rusutsu e l'aeroporto di Asahikawa
 * sono approssimate (vedi nonVerificato). Distanze su strada: OSRM su OpenStreetMap.
 */

const nuoveFonti: FonteGuida[] = [
  { id: 'bce-dic', titolo: 'BCE, cambi di riferimento (2/12/2026: 1 € = 175,17 JPY)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'mof-prezzi', titolo: 'Ministero delle Finanze giapponese, obbligo di esporre i prezzi con l\'imposta inclusa (PDF)', url: 'https://www.mof.go.jp/english/tax_policy/tax_system/consumption/05_1.pdf' },
  { id: 'osrm', titolo: 'OSRM su OpenStreetMap (distanze e tempi su strada)', url: 'https://router.project-osrm.org' },
  { id: 'niseko-lift', titolo: 'Niseko United, skipass All Mountain 2026-27, date di apertura, sci notturno', url: 'https://www.niseko.ne.jp/en/lift/' },
  { id: 'niseko-rules', titolo: 'Niseko United, Niseko Rules', url: 'https://www.niseko.ne.jp/en/niseko/niseko-rules/' },
  { id: 'niseko-nadare', titolo: 'Niseko Avalanche Institute, bollettino valanghe di Niseko', url: 'http://niseko.nadare.info/' },
  { id: 'niseko-ta', titolo: 'Niseko Resort Tourist Association', url: 'https://www.niseko-ta.jp/en/' },
  { id: 'rusutsu-lift', titolo: 'Rusutsu Resort, skipass 2026-27', url: 'https://rusutsu.com/en/winter-lift-tickets/' },
  { id: 'rusutsu-bus', titolo: 'Rusutsu Resort, bus Bigruns New Chitose-Rusutsu 2026-27', url: 'https://rusutsu.com/en/access-shuttle-bus-new-chitose-airport/' },
  { id: 'kiroro-accesso', titolo: 'Kiroro Resort, come arrivare in inverno 2026-27', url: 'https://www.kiroro.co.jp/access-winter/' },
  { id: 'asahidake', titolo: 'Mt. Resort Asahidake, funivia', url: 'https://www.asahidake.hokkaido.jp/' },
  { id: 'asahidake-2026', titolo: 'Watabi, funivia di Asahidake 2026-27 (fonte non ufficiale, 21/10/2026)', url: 'https://watabi.org/articles/asahidake-ropeway-2026-27' },
  { id: 'yuki-matsuri', titolo: 'Sapporo Travel, Sapporo Snow Festival 2027', url: 'https://www.sapporo.travel/en/event/event-list/sapporo_snow_festival/' },
  { id: 'sapporo-emergenze', titolo: 'Sapporo Travel, numeri utili per i visitatori', url: 'https://www.sapporo.travel/en/info/about/in-case-of-emergency/' },
  { id: 'kutchan-ospedale', titolo: 'Kutchan Kosei General Hospital, sito in inglese', url: 'https://www.dou-kouseiren.com/byouin/kutchan/english/index.html' },
  { id: 'sapporo-ospedale', titolo: 'Città di Sapporo, ufficio ospedali (Sapporo City General Hospital)', url: 'https://www.city.sapporo.jp/org/address/hospital.html' },
  { id: 'furano-ospedale', titolo: 'QLife, Furano Kyokai Hospital (fonte non ufficiale)', url: 'https://www.qlife.jp/hospital_detail_4162' },
  { id: 'hakuba-pass', titolo: 'Hakuba Valley, skipass', url: 'https://www.hakubavalley.com/en/ticket_en/' },
  { id: 'hakuba-accesso', titolo: 'Hakuba Valley, come arrivare', url: 'https://www.hakubavalley.com/en/access_en/' },
  { id: 'jnto-tatuaggi', titolo: 'JNTO, onsen e tatuaggi', url: 'https://www.japan.travel/en/blog/japanese-Onsen-and-ink-the-tattoo-taboo/' },
  { id: 'wiki-cts', titolo: 'Wikipedia, aeroporto di New Chitose (Rapid Airport)', url: 'https://en.wikipedia.org/wiki/New_Chitose_Airport' },
  { id: 'wiki-hakodate', titolo: 'Wikipedia, linea principale Hakodate (distanze)', url: 'https://en.wikipedia.org/wiki/Hakodate_Main_Line' },
  { id: 'wiki-nemuro', titolo: 'Wikipedia, linea principale Nemuro (distanze)', url: 'https://en.wikipedia.org/wiki/Nemuro_Main_Line' },
]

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
                valore: "I prezzi esposti al pubblico (cartellini, menu, listini degli skipass) devono includere l'imposta sui consumi: quello che leggi è quello che paghi. Negli izakaya può arrivare l'otoshi, un assaggio servito senza ordinarlo e messo in conto come coperto. La mancia non si lascia.",
                fonti: ['mof-prezzi'],
              }
            return r
          }),
        },
  )

const fontiTutte: FonteGuida[] = [...gp.fonti.filter((f) => f.id !== 'bce'), ...nuoveFonti]

const base: Omit<Guida, 'fonti'> = {
  slug: 'hokkaido-sci-giappone',
  tripSlug: 'hokkaido-sci-giappone',
  paese: 'Giappone',
  titolo: 'Hokkaido e lo sci',
  sottotitolo:
    'Sapporo, Kiroro, Niseko, Rusutsu e Furano: undici giorni sulla neve polverosa, con skipass, bus, regole del fuori pista, onsen e il confronto con Hakuba.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "D'inverno i venti freddi dalla Siberia attraversano il Mar del Giappone, si caricano di umidità e la scaricano sulle montagne di Hokkaido come neve leggera e asciutta, il «Japow». Nevica spesso, a volte per giorni di fila, e si scia tra gli alberi.",
    "Questo è un itinerario d'esempio di undici giorni: due a Sapporo, una giornata a Kiroro, cinque notti a Niseko con una giornata a Rusutsu, due a Furano. La guida mette in fila skipass e date della stagione 2026-27, bus dall'aeroporto, regole del fuori pista, bollettino valanghe, soccorso, onsen e tatuaggi.",
    "Prezzi e date sono stati ricontrollati a dicembre 2026 sui siti delle stazioni e degli operatori, elencati in fondo. Dove una stazione non pubblica ancora i prezzi 2026-27, o la pagina non era leggibile, la cifra non c'è ed è segnalata nell'elenco finale.",
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con trasferimenti (tipo, minuti, chilometri), impianti, prezzi e coordinate GPS, più un QR verso la pagina del sito',
    'Skipass 2026-27 di Niseko United e Rusutsu con le date delle fasce di prezzo, e il conto tra giornalieri e multigiorno',
    'Le Niseko Rules sul fuori pista, il bollettino valanghe, il costo del soccorso e cosa chiedere all\'assicurazione',
    'Onsen e tatuaggi: come funziona e come scegliere',
    'Numeri utili di Sapporo, Ambasciata a Tokyo, ospedali di Sapporo, Kutchan (Niseko) e Furano',
    'Budget con il cambio BCE del 2 dicembre 2026, valigia per il freddo, frasario per piste e onsen',
  ],
  tappe: [
    { nome: 'New Chitose', gps: [42.78679, 141.68296], giorno: 'G1', etichetta: 'destra' },
    { nome: 'Sapporo', gps: [43.06866, 141.35079], giorno: 'G1-3 · G9', etichetta: 'destra' },
    { nome: 'Otaru', gps: [43.20202, 141.0006], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Kiroro', gps: [43.0786, 140.9871], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Niseko', gps: [42.8619, 140.69854], giorno: 'G4-8', etichetta: 'sinistra' },
    { nome: 'Rusutsu', gps: [42.7487, 140.896], giorno: 'G8', etichetta: 'sotto' },
    { nome: 'Furano', gps: [43.34231, 142.3835], giorno: 'G9-10', etichetta: 'destra' },
    { nome: 'Asahikawa (aeroporto)', gps: [43.6708, 142.4475], giorno: 'G11', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Sapporo e il Yuki Matsuri',
      paginaSito: '/destinazioni/giappone/sapporo',
      racconto:
        "Si atterra a New Chitose, spesso dopo un volo interno da Tokyo o Osaka. Il Rapid Airport parte dalla stazione sotto il terminal e arriva a Sapporo in poco più di mezz'ora. A Sapporo conviene dormire vicino alla stazione o a Odori: i bus per le piste partono dal centro. La prima sera a Susukino, con il ramen al miso o la jingisukan, l'agnello alla piastra. Il giorno dopo il mercato di Nijo presto, poi il parco di Odori. A inizio febbraio è il giorno del Yuki Matsuri: sculture di neve a Odori, di ghiaccio a Susukino, scivoli a Tsudome. Fuori festival: la torre della TV, il museo della birra, il monte Moiwa al tramonto.",
      tratte: [
        { da: 'New Chitose', a: 'Sapporo', km: 47, minuti: 37, mezzo: 'JR Rapid Airport (il più veloce 33 minuti)' },
      ],
      luoghi: [
        {
          nome: 'Mercato di Nijo',
          indirizzo: 'Minami 2-jo Higashi 1, Chuo-ku, Sapporo',
          orari: 'Molti banchi aprono presto e chiudono nel primo pomeriggio',
          gps: [43.05825, 141.35846],
          nota: 'Il granchio si paga a peso e può costare molto: il prezzo si chiede prima.',
          fonti: ['osm'],
        },
        {
          nome: 'Parco di Odori',
          gps: [43.0599, 141.34751],
          nota: 'Yuki Matsuri 2027: dal 4 all\'11 febbraio, a Odori, Susukino e Tsudome. Orari dei singoli siti non ancora pubblicati a dicembre 2026. Hotel da prenotare con molto anticipo.',
          fonti: ['yuki-matsuri', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Sapporo, vicino alla stazione o a Odori, due notti (tre con il ritorno del giorno 3).',
      nota: "Sulle strade ghiacciate si scivola: scarpe con la suola che tiene, o i ramponcini venduti nei konbini. Tra Sapporo, Odori e Susukino si cammina anche nei passaggi sotterranei. Con la neve forte anche i treni dell'aeroporto rallentano.",
    },
    {
      numero: 3,
      titolo: 'Kiroro e Otaru',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "Prima giornata sugli sci senza cambiare hotel. Lo Ski Bus o il Powder Express portano da Sapporo a Kiroro, con pacchetti che comprendono skipass e noleggio: si evita di cercare il noleggio sul posto e la fila alla cassa. Kiroro prende molta neve e ha le piste su due montagne, con tratti tra gli alberi. La sera, se avanzano le gambe, Otaru con il canale e i magazzini di pietra illuminati, e il treno locale per tornare a Sapporo.",
      tratte: [
        { da: 'Sapporo', a: 'Kiroro', km: 57, minuti: 75, mezzo: 'Kiroro Ski Bus o Powder Express' },
        { da: 'Kiroro', a: 'Otaru', km: 28, minuti: 40, mezzo: 'Taxi (da prenotare) o bus del resort' },
        { da: 'Otaru', a: 'Sapporo', km: 34, minuti: 35, mezzo: 'Treno JR linea Hakodate' },
      ],
      luoghi: [
        {
          nome: 'Kiroro Resort',
          indirizzo: '128-1 Aza-Tokiwa, Akaigawa-mura, Yoichi-gun',
          orari: 'Ski Bus da Sapporo dal 10 dicembre 2026 all\'11 aprile 2027; Powder Express dal 19 dicembre al 28 febbraio, con accesso alla gondola alle 8:45, prima dell\'apertura delle 9:00',
          web: 'kiroro.co.jp',
          gps: [43.0786, 140.9871],
          nota: 'Pacchetti con skipass di 6 ore, noleggio o abbigliamento. Tariffe e tempi del bus sono nelle pagine di dettaglio, non lette. Al resort non ci sono noleggi auto.',
          fonti: ['kiroro-accesso'],
        },
        {
          nome: 'Canale di Otaru',
          gps: [43.20202, 141.0006],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Sapporo.',
      costiNoti: ['Taxi Otaru-Kiroro: da 12.000 yen a tratta, circa 40 minuti (Otaru Tsubame Taxi)'],
      nota: "A Kiroro non ci sono taxi in attesa: il ritorno si prenota prima. Chi è stanco lascia Otaru alla strada del giorno 4, cambiando treno lì.",
    },
    {
      numero: 4,
      titolo: 'Trasferimento a Niseko',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "Da Sapporo a Niseko in bus, che scende direttamente nei villaggi, o in treno fino a Kutchan con cambio a Otaru: da Otaru la linea è a binario unico e i treni locali passano di rado, e da Kutchan servono taxi o bus. Si arriva per pranzo: check-in, ritiro dell'attrezzatura a noleggio e prime discese sulle piste battute sotto il villaggio di Grand Hirafu, per prendere le misure della neve. La sera lo sci notturno sotto i lampioni.",
      tratte: [
        { da: 'Sapporo', a: 'Niseko (Grand Hirafu)', km: 100, minuti: 150, mezzo: 'Bus, oppure treno JR via Otaru fino a Kutchan e taxi' },
      ],
      luoghi: [
        {
          nome: 'Grand Hirafu',
          gps: [42.8619, 140.69854],
          orari: 'Stagione 2026-27 dal 28 novembre al 5 maggio. Sci notturno dal 12 dicembre al 22 marzo',
          web: 'niseko.ne.jp',
          fonti: ['niseko-lift', 'osm'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko, cinque notti. Grand Hirafu ha più alloggi e ristoranti, Hanazono e Niseko Village sono più tranquille. Nelle settimane delle feste molti alloggi chiedono un minimo di notti.',
      nota: 'Chi ha prenotato il noleggio online ritira all\'arrivo: meglio presto, nel pomeriggio del sabato i negozi del villaggio sono pieni.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Niseko United: le quattro stazioni',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "Un giorno tra Hanazono e Grand Hirafu, un giorno tra Niseko Village e Annupuri. Hanazono, il versante più a est, ha le piste più dolci in basso e i boschi di betulle ai lati. Grand Hirafu è la più grande. Niseko Village è raccolta, Annupuri ha piste larghe e lunghe e meno code. Con l'All Mountain si passa da una all'altra in quota, quando gli impianti in alto sono aperti, o con le navette tra le basi. Se ha nevicato di notte si è alla prima seggiovia: la polvere migliore si traccia nelle prime due ore. Con il cielo limpido, dalla cima si vede il monte Yotei.",
      tratte: [],
      senzaStrada: 'Impianti e navette tra le quattro basi, orari sul sito di Niseko United.',
      luoghi: [
        {
          nome: 'Niseko United, All Mountain Pass 2026-27 (adulti)',
          orari: 'Annupuri e Grand Hirafu fino al 5 maggio 2027, Hanazono fino all\'11 aprile, Niseko Village fino al 4 aprile',
          biglietto: '1 giorno: 8.800 yen a inizio stagione (28/11-11/12) e in primavera (23/3-4/4); 12.600 in stagione regolare (12-23/12 e 1-22/3); 13.500 in alta stagione (24/12/2026-28/2/2027). 7 giorni in alta stagione 91.500',
          web: 'niseko.ne.jp',
          nota: 'Ragazzi 13-15 anni 11.500 e bambini 4-12 anni 8.100 al giorno in alta stagione. Il pass di inizio stagione non si vende online. Orari e aperture possono cambiare.',
          fonti: ['niseko-lift'],
        },
        {
          nome: 'Niseko Hanazono',
          gps: [42.8999, 140.6906],
          fonti: ['osm'],
        },
        {
          nome: 'Niseko Village',
          gps: [42.84744, 140.67552],
          fonti: ['osm'],
        },
        {
          nome: 'Niseko Annupuri',
          gps: [42.875, 140.65884],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko.',
      costiNoti: ['Skipass All Mountain 1 giorno: 13.500 yen in alta stagione'],
      nota: "Con il vento forte gli impianti più alti si fermano, a volte per tutto il giorno: il bollettino della mattina sul sito di Niseko United dice cosa è aperto. I ristoranti nelle settimane di punta si prenotano giorni prima.",
    },
    {
      numero: 7,
      titolo: 'Niseko: il fuori pista con una guida',
      paginaSito: '/destinazioni/giappone/niseko',
      racconto:
        "A Niseko il fuori pista si fa solo attraverso i cancelli aperti, secondo le Niseko Rules. Chi non conosce la montagna ci va con una guida certificata, con ARTVA, pala e sonda: la guida sceglie il cancello in base al bollettino valanghe del giorno. Le guide si prenotano in anticipo e di solito noleggiano l'attrezzatura da valanga a chi non ce l'ha. È anche il giorno di riposo naturale: chi ha le gambe stanche fa un giro con le ciaspole nei boschi bassi o un onsen lungo.",
      tratte: [],
      senzaStrada: 'Si parte dai cancelli in quota indicati dalla guida o dalla pattuglia.',
      luoghi: [
        {
          nome: 'Niseko Rules',
          nota: "Si entra solo dai cancelli. Non si passa sotto le corde. Con i cancelli chiusi il fuori pista è vietato. Nelle aree vietate non si entra mai. Nel fuori pista casco e ARTVA obbligatori, pala e sonda vivamente consigliate. I bambini delle elementari solo con un adulto. Chi viola le regole può vedersi ritirare lo skipass e negare il rinnovo.",
          telefono: '+81 136-44-2121 (Comune di Niseko, ufficio commercio e turismo)',
          web: 'niseko.ne.jp/en/niseko/niseko-rules',
          fonti: ['niseko-rules'],
        },
        {
          nome: 'Bollettino valanghe di Niseko',
          web: 'niseko.nadare.info',
          orari: 'Ogni mattina in stagione, con osservazioni delle 6:00',
          nota: "Pubblicato dal Niseko Avalanche Institute in giapponese e inglese. Consiglia di stare lontani da canaloni e fondovalle, cornici e crepe, di non uscire mai da soli e con l'ARTVA, e di seguire le indicazioni della pattuglia. Aree vietate citate: Harunotaki, Yunosawa, valle di Anbetsu, Mizunosawa.",
          fonti: ['niseko-nadare'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko.',
      costiNoti: ['Soccorso nel fuori pista: almeno 100.000 yen, a carico di chi viene soccorso'],
      nota: "L'assicurazione deve coprire lo sci, il fuori pista entro i cancelli e il soccorso in montagna: verifica la clausola prima di partire. In caso di incidente: 119, e avvisa la pattuglia.",
    },
    {
      numero: 8,
      titolo: 'Rusutsu',
      racconto:
        "Una giornata a Rusutsu: tre montagne, molti percorsi tra gli alberi e spesso meno gente che a Niseko anche nelle settimane di punta. È un unico resort con gli impianti che collegano le montagne e gli hotel alla base; il pranzo si fa nei ristoranti del resort. Molte piste sono larghe con boschi radi ai lati, sciabili anche da chi non è esperto di neve fonda. Si prende la prima corsa della mattina da Niseko e si rientra la sera.",
      tratte: [
        { da: 'Niseko (Grand Hirafu)', a: 'Rusutsu', km: 42, minuti: 50, mezzo: 'Bus Niseko-Rusutsu, navetta o taxi' },
        { da: 'Rusutsu', a: 'Niseko (Grand Hirafu)', km: 42, minuti: 50, mezzo: 'Bus, navetta o taxi' },
      ],
      luoghi: [
        {
          nome: 'Rusutsu Resort, skipass 2026-27 (adulti 19-64 anni)',
          orari: 'Stagione dal 28 novembre 2026 al 31 marzo 2027. Sci notturno da metà dicembre al 30 marzo, 16:00-20:00 (ultima risalita 19:45). Biglietteria centrale 8:15-16:45',
          biglietto: '1 giorno in stagione regolare (19/12/2026-14/3/2027): 16.700 yen alla cassa, 13.200 online. 7.900 dal 28/11 all\'11/12 e 10.500 dal 12 al 18/12, solo alla cassa; 10.500 in primavera (15-31/3)',
          web: 'rusutsu.com',
          gps: [42.7487, 140.896],
          nota: "L'acquisto online passa dall'app di Rusutsu. Gli impianti aprono il 28 novembre; il 1° dicembre che compare sul sito è l'apertura invernale del Westin, l'hotel del resort.",
          fonti: ['rusutsu-lift'],
        },
      ],
      mangiare: [],
      dormire: 'Niseko. Chi preferisce può dormire a Rusutsu, ma quasi solo nel resort e ai prezzi del resort.',
      costiNoti: ['Skipass Rusutsu 1 giorno: 13.200 yen online, 16.700 alla cassa (stagione regolare)'],
      nota: "Orari e prenotazioni del bus Niseko-Rusutsu sono su una pagina a parte del sito di Rusutsu: controllali il giorno prima.",
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Furano',
      paginaSito: '/destinazioni/giappone/furano',
      racconto:
        "Il giorno 9 se ne va quasi tutto in trasferimento: bus o treno fino a Sapporo, limited express fino a Takikawa e treno locale della linea Nemuro, che passa poche volte al giorno. Le valigie si mandano avanti con il takkyubin. Furano è una cittadina vera, con le piste a pochi minuti dal centro; la sera curry di Furano o un izakaya. Il giorno 10 è sulle piste: il freddo secco del centro dell'isola dà spesso la neve più leggera del viaggio, e le code sono brevi. Chi è esperto può andare con una guida ad Asahidake, il vulcano più alto di Hokkaido, dove la funivia porta in quota per discese fuori pista non battute.",
      tratte: [
        { da: 'Niseko', a: 'Sapporo', km: 100, minuti: 150, mezzo: 'Bus, o treno via Kutchan e Otaru' },
        { da: 'Sapporo', a: 'Takikawa', km: 84, minuti: 55, mezzo: 'Limited express JR' },
        { da: 'Takikawa', a: 'Furano', km: 55, minuti: 75, mezzo: 'Treno locale JR linea Nemuro, poche corse' },
      ],
      luoghi: [
        {
          nome: 'Furano Ski Resort',
          telefono: '+81 167-22-1111',
          web: 'princehotels.com/en/ski/furano',
          gps: [43.34231, 142.3835],
          nota: "Due zone collegate con la funivia che sale dalla base vicino alla città. I prezzi 2026-27 non erano leggibili sul sito ufficiale: le guide non ufficiali danno 7.500 yen a inizio stagione e circa 9.000 in stagione piena per un giorno, con cifre che non concordano.",
          fonti: ['osm'],
        },
        {
          nome: 'Funivia di Asahidake',
          orari: 'Chiusa per manutenzione dal 16 novembre al 10 dicembre 2026; poi prima salita alle 9:00, ultima discesa alle 15:40, ogni 20 minuti',
          web: 'asahidake.hokkaido.jp',
          nota: "Si ferma con il vento forte o i temporali: lo stato è sul sito. Non è un posto per andare da soli: niente piste segnate, neve profonda, tempo che cambia in fretta. Si va con una guida e l'attrezzatura da valanga, in auto o con un'uscita organizzata.",
          fonti: ['asahidake', 'asahidake-2026'],
        },
      ],
      mangiare: [],
      dormire: 'Furano, due notti.',
      nota: "D'inverno non c'è il treno diretto stagionale Sapporo-Furano. Con le nevicate forti treni e bus rallentano: il giorno di trasferimento non va riempito d'altro.",
    },
    {
      numero: 11,
      titolo: 'Rientro',
      racconto:
        "Da Furano l'aeroporto di Asahikawa è il più vicino, con un bus diretto e voli per Tokyo. New Chitose ha più voli e più orari, ma da Furano richiede mezza giornata di treni via Takikawa e Sapporo. L'attrezzatura a noleggio si restituisce la sera prima.",
      tratte: [
        { da: 'Furano', a: 'Aeroporto di Asahikawa', km: 46, minuti: 60, mezzo: 'Bus' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento in Hokkaido.',
      nota: "Con l'intercontinentale lo stesso giorno, una nevicata può cancellare il volo interno: chi può passa l'ultima notte a Tokyo o Osaka. Sci e tavole viaggiano come bagaglio speciale: regole e prenotazione con la compagnia aerea.",
    },
  ],
  mappa: {
    percorso: ['New Chitose', 'Sapporo', 'Kiroro', 'Otaru', 'Sapporo', 'Niseko', 'Rusutsu', 'Niseko', 'Sapporo', 'Furano'],
    ritorno: ['Furano', 'Asahikawa'],
    legenda: "Linea piena: dall'aeroporto a Sapporo, la giornata a Kiroro, Niseko con Rusutsu, Furano. Tratteggio: il bus per l'aeroporto di Asahikawa. Coste non disegnate.",
    notaTempi:
      "Chilometri su strada: OSRM su OpenStreetMap. Tempi: quelli degli operatori dove pubblicati (Rapid Airport, taxi Otaru-Kiroro, Bigruns), altrimenti stime invernali più lunghe del calcolo stradale. Treni: distanza di linea arrotondata. Con la neve forte tutto si allunga.",
    notaTempiFonti: ['osrm', 'wiki-cts', 'kiroro-accesso', 'wiki-hakodate', 'wiki-nemuro'],
    scalaKm: 50,
  },
  pass: {
    nome: 'Skipass Niseko United All Mountain',
    titolo: 'Skipass: giornalieri o multigiorno?',
    occhiello: 'La prima decisione',
    calcoloTitolo: 'Quattro giorni a Niseko in alta stagione (yen, adulto)',
    regola:
      "A Niseko l'All Mountain Pass copre le quattro stazioni sul monte Annupuri (Grand Hirafu, Hanazono, Niseko Village, Annupuri). Il prezzo cambia con il periodo: 8.800 yen al giorno a inizio stagione e in primavera, 12.600 in stagione regolare, 13.500 in alta stagione dal 24 dicembre al 28 febbraio. Il multigiorno costa poco meno dei giornalieri. Rusutsu e Kiroro hanno skipass propri: a Rusutsu comprare online conviene, a Kiroro i pacchetti con il bus comprendono skipass e noleggio.",
    scenari: [
      { situazione: 'Quattro giorni pieni a Niseko, come in questo giro', scelta: 'Multigiorno da 4 giorni: risparmi poco, ma non fai la fila ogni mattina' },
      { situazione: 'Il giorno 7 lo passi con la guida o con le ciaspole', scelta: 'Prendi 3 giorni e decidi il quarto sul momento' },
      { situazione: 'Viaggi dal 12 al 23 dicembre o a marzo', scelta: 'Stagione regolare: 12.600 al giorno, 48.900 per 4 giorni' },
      { situazione: 'Giornata a Rusutsu', scelta: 'Compra online con l\'app: 13.200 invece di 16.700 alla cassa' },
    ],
    calcolo: [
      { voce: '4 giornalieri All Mountain', senzaPass: 54000, conPass: 0 },
      { voce: 'All Mountain 4 giorni', senzaPass: 0, conPass: 52500 },
      { voce: 'Rusutsu 1 giorno (cassa / online)', senzaPass: 16700, conPass: 13200 },
    ],
    esito:
      "Il multigiorno di Niseko fa risparmiare 1.500 yen su quattro giorni; a Rusutsu l'acquisto online ne fa risparmiare 3.500 in una giornata. La spesa che pesa di più resta l'alloggio nelle settimane delle feste.",
    fonti: ['niseko-lift', 'rusutsu-lift', 'kiroro-accesso'],
  },
  primaDiPartire: [
    ...primaDiPartirePaese,
    {
      titolo: 'Stagione e prenotazioni',
      righe: [
        { voce: 'Stagione 2026-27', valore: "Niseko United apre il 28 novembre 2026; Grand Hirafu e Annupuri restano aperte fino al 5 maggio, Hanazono fino all'11 aprile, Niseko Village fino al 4 aprile. Rusutsu dal 28 novembre al 31 marzo. La neve polverosa più costante è tra la seconda metà di dicembre e febbraio.", fonti: ['niseko-lift', 'rusutsu-lift'] },
        { voce: 'Yuki Matsuri', valore: 'Dal 4 all\'11 febbraio 2027: hotel di Sapporo pieni e più cari.', fonti: ['yuki-matsuri'] },
        { voce: 'Alloggi', valore: "A Niseko per Natale, Capodanno e il Capodanno cinese si prenota con molti mesi di anticipo, spesso con un minimo di notti. È la voce che finisce per prima." },
        { voce: 'Bus dall\'aeroporto', valore: "Bigruns New Chitose-Rusutsu: dal 28 novembre 2026 al 30 marzo 2027, circa 120 minuti, 5.000 yen a tratta online (prenotazione entro le 24 di sette giorni prima) o 5.500 altrimenti; bambini da 4 anni pagano il posto. Per Niseko c'è l'Hokkaido Resort Liner: prezzi 2026-27 dall'aeroporto non ancora pubblicati a dicembre 2026.", fonti: ['rusutsu-bus'] },
        { voce: 'Annullare il Bigruns', valore: '40% il giorno prima, 100% se non ti presenti.', fonti: ['rusutsu-bus'] },
      ],
    },
    {
      titolo: 'In montagna: noleggio, fuori pista, soccorso',
      righe: [
        { voce: 'Noleggio', valore: "Si prenota online prima di partire, con la misura giusta. A Kiroro i pacchetti del bus da Sapporo comprendono skipass e noleggio.", fonti: ['kiroro-accesso'] },
        { voce: 'Fuori pista a Niseko', valore: 'Solo dai cancelli aperti, mai sotto le corde, mai nelle aree vietate. Casco e ARTVA obbligatori, pala e sonda vivamente consigliate. Chi viola le regole perde lo skipass.', fonti: ['niseko-rules'] },
        { voce: 'Bollettino valanghe', valore: 'niseko.nadare.info, ogni mattina in stagione, in giapponese e inglese. Lo si legge prima di salire.', fonti: ['niseko-nadare', 'niseko-rules'] },
        { voce: 'Soccorso', valore: 'Nel fuori pista costa almeno 100.000 yen, pagati da chi viene soccorso. Emergenza: 119; sulle piste avvisa anche la pattuglia.', fonti: ['niseko-rules', 'vs'] },
        { voce: 'Assicurazione', valore: "Deve coprire spese mediche, rimpatrio, sci e snowboard, fuori pista entro i cancelli e ricerca e soccorso. Le cure in Giappone si pagano e costano molto.", fonti: ['vs', 'niseko-rules'] },
        { voce: 'Freddo', valore: "In gennaio in quota si sta spesso molto sotto zero e molte seggiovie sono aperte: maschera, sottocasco, guanti caldi e uno strato in più." },
      ],
    },
    {
      titolo: 'Hakuba, il confronto',
      righe: [
        { voce: 'Cos\'è', valore: 'Hakuba Valley, in prefettura di Nagano: dieci stazioni con un unico skipass. Montagne più alte e ripide di Hokkaido, panorami alpini, neve abbondante ma in media meno asciutta.', fonti: ['hakuba-pass'] },
        { voce: 'Skipass', valore: '1 giorno 11.100 yen, 7 giorni 74.500 (da usare entro 12 giorni).', fonti: ['hakuba-pass'] },
        { voce: 'Arrivare', valore: 'Da Tokyo almeno 2 ore e 50 con Hokuriku Shinkansen e bus espresso; da Kanazawa almeno 2 ore e 40; da Osaka almeno 4 ore e 50 in treno. Niente volo interno.', fonti: ['hakuba-accesso'] },
        { voce: 'In sintesi', valore: 'Hokkaido per chi cerca la neve polverosa e accetta un volo interno. Hakuba per chi vuole montagne alte e un viaggio che tiene insieme sci e città.' },
      ],
    },
    {
      titolo: 'Onsen e tatuaggi',
      righe: [
        { voce: 'Come si fa', valore: "Ci si lava con cura agli sgabelli prima di entrare nella vasca comune. Nudi, senza costume. L'asciugamano piccolo non entra in acqua. Capelli lunghi raccolti." },
        { voce: 'Tatuaggi', valore: "Le strutture che li accettano aumentano, ma molte li vietano ancora. Alcune accettano tatuaggi piccoli coperti da un cerotto. Si chiede prima, o si sceglie un bagno privato (kashikiri).", fonti: ['jnto-tatuaggi'] },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...gp.emergenze.numeri.filter((n) => !n.voce.includes('Tokyo')),
      { voce: 'Sapporo Citizen Contact Center, anche in inglese (8:00-21:00)', valore: '011-222-4894', fonti: ['sapporo-emergenze'] },
      { voce: 'Consulto sanitario 24 ore di Sapporo, con interpreti', valore: '#7119 · 011-272-7119', fonti: ['sapporo-emergenze'] },
    ],
    ambasciata: gp.emergenze.ambasciata.filter((a) => a.nome.startsWith('Ambasciata')),
    ospedali: [
      {
        nome: 'Sapporo Higashi Tokushukai Hospital',
        cosa: 'Sapporo. Inglese e altre lingue; notti e festivi per stranieri. Telefona prima di andare',
        indirizzo: '3-1 Kita 33 Higashi 14, Higashi-ku, Sapporo',
        telefono: '+81 11-722-1110',
        stato: 'ufficiale',
        fonti: ['fcdo-ospedali', 'sapporo-emergenze'],
      },
      {
        nome: 'Sapporo City General Hospital',
        cosa: 'Sapporo, ospedale pubblico. Interpreti volontari a orari limitati: telefona prima',
        indirizzo: '1-1 Kita 11 Nishi 13, Chuo-ku, Sapporo',
        telefono: '+81 11-726-2211',
        stato: 'ufficiale',
        avviso: 'Dati da risultati di ricerca e dalla pagina del Comune: confermali.',
        fonti: ['sapporo-ospedale'],
      },
      {
        nome: 'Kutchan Kosei General Hospital',
        cosa: 'Ospedale di riferimento per Niseko. Fuori orario telefona prima. Ambulatori chiusi sabato, domenica, festivi e dal 30 dicembre al 3 gennaio',
        indirizzo: 'Kita 4-jo Higashi 1-2, Kutchan-cho, Abuta-gun',
        telefono: '+81 136-22-1141',
        web: 'dou-kouseiren.com/byouin/kutchan/english',
        stato: 'ufficiale',
        fonti: ['kutchan-ospedale'],
      },
      {
        nome: 'Furano Kyokai Hospital',
        cosa: 'Furano, a 5 minuti a piedi dalla stazione',
        indirizzo: '1-30 Sumiyoshi-cho, Furano',
        telefono: '+81 167-23-2181',
        stato: 'ufficiale',
        avviso: 'Fonte non ufficiale; non è noto se ci sia personale che parla inglese.',
        fonti: ['furano-ospedale'],
      },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti ufficiali',
      voci: gp.contatti[0].voci.filter((v) => v.nome !== 'Japan Rail Pass'),
    },
    {
      gruppo: 'Stazioni sciistiche',
      voci: [
        { nome: 'Niseko United', cosa: 'Skipass, impianti aperti, navette, Niseko Rules', web: 'niseko.ne.jp', stato: 'ufficiale', fonti: ['niseko-lift', 'niseko-rules'] },
        { nome: 'Comune di Niseko, commercio e turismo', cosa: 'Ente indicato per le Niseko Rules', telefono: '+81 136-44-2121', stato: 'ufficiale', fonti: ['niseko-rules'] },
        { nome: 'Niseko Resort Tourist Association', cosa: 'Informazioni, strutture sanitarie con assistenza agli stranieri', telefono: '+81 136-44-2468', web: 'niseko-ta.jp', stato: 'ufficiale', fonti: ['niseko-ta'] },
        { nome: 'Rusutsu Resort', cosa: 'Skipass online con l\'app, bus Bigruns e Niseko-Rusutsu', web: 'rusutsu.com', stato: 'ufficiale', fonti: ['rusutsu-lift', 'rusutsu-bus'] },
        { nome: 'Kiroro Resort', cosa: 'Ski Bus, Powder Express e pacchetti da Sapporo', web: 'kiroro.co.jp', stato: 'ufficiale', fonti: ['kiroro-accesso'] },
        { nome: 'Furano Ski Resort', cosa: 'Skipass e impianti', telefono: '+81 167-22-1111', web: 'princehotels.com/en/ski/furano', stato: 'ufficiale', avviso: 'Numero letto in risultati di ricerca.', fonti: ['osm'] },
        { nome: 'Mt. Resort Asahidake', cosa: 'Funivia, stato del servizio', web: 'asahidake.hokkaido.jp', stato: 'ufficiale', fonti: ['asahidake'] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Otaru Tsubame Taxi', cosa: 'Taxi Otaru-Kiroro, da prenotare anche per il ritorno', telefono: '+81 134-27-2111', stato: 'non-provato', fonti: ['kiroro-accesso'] },
        ...gp.contatti[1].voci.filter((v) => v.nome.startsWith('Yamato')),
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Giappone e volo interno per New Chitose', nota: 'tassa di partenza di 3.000 yen di solito già inclusa' },
      { voce: 'Rapid Airport New Chitose-Sapporo', nota: 'circa 1.230 yen, da ricontrollare' },
      { voce: 'Kiroro, pacchetto bus con skipass', nota: 'prezzi sulle pagine di Kiroro' },
      { voce: 'Skipass Niseko United 4 giorni, alta stagione', costo: '52.500 yen', nota: 'circa 300 €' },
      { voce: 'Skipass Rusutsu 1 giorno, online', costo: '13.200 yen', nota: '16.700 alla cassa' },
      { voce: 'Skipass Furano 1 giorno', nota: 'prezzo 2026-27 non confermato' },
      { voce: 'Guida per il fuori pista', nota: 'mezza giornata o giornata intera, da prenotare' },
      { voce: 'Noleggio attrezzatura (7 giorni)' },
      { voce: 'Bus Bigruns New Chitose-Rusutsu (se arrivi direttamente)', costo: '5.000 yen', nota: 'online, a tratta' },
      { voce: 'Trasferimenti Sapporo-Niseko e Niseko-Sapporo-Furano' },
      { voce: 'Alloggi (10 notti)', nota: 'Niseko nelle feste tra i più cari del Giappone' },
      { voce: 'Onsen e pasti' },
      { voce: 'Assicurazione con sci e soccorso' },
    ],
    nota: "Le cifre sono le tariffe ufficiali 2026-27 consultate a dicembre 2026. Il viaggio non ha costi annotati: le righe vuote le riempi tu.",
    cambio: 'Cambio di riferimento BCE del 2 dicembre 2026: 1 € = 175,17 yen. Per 10.000 yen conta circa 57 €.',
    cambioFonti: ['bce-dic'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto', 'Biglietto di ritorno e volo interno', 'QR di Visit Japan Web', 'Polizza con sci, fuori pista e soccorso', 'Prenotazioni di bus, noleggio e guida', 'Carta di credito fisica e una di riserva', 'Yen in contanti', 'Questa guida stampata'] },
    { gruppo: 'Sulle piste', voci: ['Casco (obbligatorio nel fuori pista)', 'Maschera da neve e occhiali da sole', 'Sottocasco e scaldacollo', 'Guanti caldi e un paio di riserva', 'Strato termico, pile, giacca impermeabile', 'ARTVA, pala e sonda se vai fuori pista (o noleggio con la guida)', 'Crema solare e stick per le labbra'] },
    { gruppo: 'In città', voci: ['Scarpe con la suola che tiene sul ghiaccio, o ramponcini', 'Berretto e guanti per Sapporo', 'Calzini puliti: in molti locali e alloggi ci si toglie le scarpe'] },
    { gruppo: 'Tecnica e salute', voci: ['Adattatore per prese tipo A', 'Power bank: con il freddo le batterie calano', 'Farmaci personali con ricetta, entro un mese di scorta', 'Niente decongestionanti con pseudoefedrina', 'Asciugamano piccolo per l\'onsen', 'Cerotti coprenti per i tatuaggi'] },
  ],
  lingua: gp.lingua,
  frasario: [
    ...gp.frasario,
    {
      gruppo: 'Piste e onsen',
      frasi: [
        { it: 'Skipass', loc: 'rifuto-ken', scritto: 'リフト券' },
        { it: 'Noleggio', loc: 'rentaru', scritto: 'レンタル' },
        { it: 'Fuori pista', loc: 'bakkukantorī', scritto: 'バックカントリー' },
        { it: 'Valanga', loc: 'nadare', scritto: '雪崩' },
        { it: 'Pattuglia', loc: 'patorōru', scritto: 'パトロール' },
        { it: 'Mi sono fatto male', loc: 'kega o shimashita', scritto: '怪我をしました' },
        { it: 'Bagno termale all\'aperto', loc: 'rotenburo', scritto: '露天風呂' },
        { it: 'Bagno termale privato', loc: 'kashikiri-buro', scritto: '貸切風呂' },
        { it: 'I tatuaggi sono un problema?', loc: 'tatū wa daijōbu desu ka?', scritto: 'タトゥーは大丈夫ですか' },
      ],
    },
  ],
  numeri: gp.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/hokkaido-sci-giappone' },
    { titolo: 'Giappone, la scheda paese', path: '/destinazioni/giappone' },
    { titolo: 'Sapporo', path: '/destinazioni/giappone/sapporo' },
    { titolo: 'Niseko, Rusutsu e Kiroro', path: '/destinazioni/giappone/niseko' },
    { titolo: 'Furano', path: '/destinazioni/giappone/furano' },
    { titolo: 'Hakuba, il confronto', path: '/destinazioni/giappone/hakuba' },
  ],
  nonVerificato: [
    'Prezzi 2026-27 degli skipass di Kiroro e Furano e del pacchetto bus per Kiroro: pagine ufficiali non leggibili o non pubblicate',
    "Prezzi 2026-27 dell'Hokkaido Resort Liner da New Chitose a Niseko e del bus Niseko-Rusutsu",
    "Tariffa del Rapid Airport (circa 1.230 yen) e del posto riservato; tempi di treni e bus Sapporo-Niseko, Niseko-Sapporo, Takikawa-Furano e Furano-Asahikawa: in tabella ci sono stime",
    "Prezzo della funivia di Asahidake in inverno e date di manutenzione (solo da fonte non ufficiale)",
    "Coordinate di Kiroro, Rusutsu e dell'aeroporto di Asahikawa: approssimate, il geocoder non ha risposto",
    'Costi di alloggio, noleggio, guide per il fuori pista e ciaspole',
    'Indirizzo e telefono del Sapporo City General Hospital e del Furano Kyokai Hospital da confermare sui siti degli ospedali',
    'Orari dei singoli siti del Yuki Matsuri 2027',
  ],
  consultate:
    'Consultate il 2 e 3 dicembre 2026; le parti di Paese riprese dalla guida Giappone il 31 ottobre 2026. Prezzi e orari cambiano ogni stagione: prima di pagare, guarda sempre la fonte ufficiale.',
}

const usate = JSON.stringify(base)

export const guidaHokkaidoSciGiappone: Guida = {
  ...base,
  fonti: fontiTutte.filter((f) => usate.includes(`"${f.id}"`)),
}
