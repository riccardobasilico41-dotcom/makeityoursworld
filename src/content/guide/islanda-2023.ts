import type { FonteGuida, Guida } from './types'

/**
 * Guida PDF «Islanda in tenda, Ring Road». Il racconto viene da
 * src/content/viaggi/02-islanda-2023.md e da src/content/viaggi-dati/islanda-2023.ts.
 * La sezione «Prima di partire» del sito (partenza dall'Italia) è dentro la scheda 1.
 *
 * Prima persona solo per i ricordi confermati dall'autore: Kaffi Duus (prima e
 * ultima sera), l'eruzione del Litli-Hrútur, il relitto del DC-3 di notte, il
 * risveglio accanto a Skógafoss, il trekking con Troll Expeditions, il kayak con
 * Ice Guide tra iceberg e foche, l'uscita in RIB da Húsavík fino all'isola dei
 * puffin, i campeggi dei Giorni 2-7, l'ultima notte a Keflavík, la batteria
 * scarica e il carro attrezzi.
 *
 * Periodo: fine luglio-inizio agosto 2023 (confermato dall'autore a dicembre 2026).
 * L'eruzione vista è quella del Litli-Hrútur, attiva dal 10/7 al 5/8/2023.
 *
 * Fonti di Paese: Viaggiare Sicuri, scheda Islanda (agg. 19/8/2026). Prezzi e
 * trasporti ricontrollati sul web il 2/12/2026. Distanze e tempi: OSRM su
 * OpenStreetMap; coordinate: OpenStreetMap (Nominatim).
 */

const fonti: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Islanda (agg. 19/8/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/ISL' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/ISK al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=ISK' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  { id: 'safetravel', titolo: 'SafeTravel Iceland (avvisi, piano di viaggio)', url: 'https://safetravel.is' },
  { id: 'vedur', titolo: 'Icelandic Met Office, sollevamento e accumulo di magma sotto Svartsengi', url: 'https://en.vedur.is/about-imo/news/ground-uplift-and-magma-accumulation-continue-beneath-svartsengi' },
  { id: 'icelandia-vulcano', titolo: 'Icelandia, stato delle eruzioni (aggiornato al 2/11/2026)', url: 'https://icelandia.com/inspiration/iceland-volcano-eruption-latest-updates' },
  { id: 'flybus', titolo: 'Flybus, sito ufficiale', url: 'https://www.flybus.is' },
  { id: 'straeto55', titolo: 'Strætó, linea 55 per l\'aeroporto di Keflavík', url: 'https://www.straeto.is/en/route-planner/bus-kefairport' },
  { id: 'km-fee', titolo: 'Island.is, tassa chilometrica e tariffa giornaliera per le auto a noleggio', url: 'https://island.is/en/daily-fee-for-rental-cars' },
  { id: 'bluecar', titolo: 'Blue Car Rental, road tax 2026', url: 'https://www.bluecarrental.is/blog/iceland-road-tax-2026-what-blue-car-rental-customers-should-know/' },
  { id: 'bluelagoon', titolo: 'Blue Lagoon, visita di giorno', url: 'https://www.bluelagoon.com/day-visit/the-blue-lagoon' },
  { id: 'parka', titolo: 'Parka, parcheggi a pagamento in Islanda', url: 'https://parka.is' },
  { id: 'vatnajokull', titolo: 'Vatnajökulsþjóðgarður, parco nazionale (parcheggi e campeggi)', url: 'https://www.vatnajokulsthjodgardur.is' },
  { id: 'icelagoon', titolo: 'Glacier Lagoon, giri in barca a Jökulsárlón', url: 'https://icelagoon.is' },
  { id: 'troll', titolo: 'Troll Expeditions', url: 'https://troll.is/' },
  { id: 'iceguide', titolo: 'Ice Guide, kayak e ghiacciai a Jökulsárlón', url: 'https://www.iceguide.is/' },
  { id: 'troll-kayak', titolo: 'Troll Expeditions, kayak a Jökulsárlón con ritrovo al furgone Iceguide', url: 'https://troll.is/glaciers-in-iceland/glacier-tours/jokulsarlon-glacier-lagoon-kayaking' },
  { id: 'rib-lundey', titolo: 'Guide to Iceland, RIB da Húsavík con le pulcinelle di Lundey', url: 'https://guidetoiceland.is/book-holiday-trips/2-hour-boat-tour-whale-puffin-watching-husavik' },
  { id: 'vestrahorn', titolo: 'Vestrahorn e Stokksnes, Viking Café', url: 'https://www.vestrahorn.is' },
  { id: 'vok', titolo: 'Vök Baths', url: 'https://www.vokbaths.is' },
  { id: 'northsailing', titolo: 'North Sailing, whale watching da Húsavík', url: 'https://www.northsailing.is' },
  { id: 'hallgrims', titolo: 'Hallgrímskirkja', url: 'https://hallgrimskirkja.is' },
  { id: 'piscine', titolo: 'Reykjavík, tariffe delle piscine comunali', url: 'https://reykjavik.is/en/swimming-pools/fees' },
  { id: 'kolaportid', titolo: 'Kolaportið', url: 'https://kolaportid.is' },
  { id: 'lsh', titolo: 'Landspítali, pronto soccorso di Fossvogur', url: 'https://island.is/en/o/landspitali/er-in-fossvogur' },
  { id: 'sak', titolo: 'Sjúkrahúsið á Akureyri', url: 'https://www.sak.is' },
  { id: 'vegagerdin', titolo: 'Vegagerðin, condizioni delle strade', url: 'https://www.vegagerdin.is/en' },
]

export const guidaIslanda2023: Guida = {
  slug: 'islanda-2023',
  tripSlug: 'islanda-2023',
  paese: 'Islanda',
  titolo: 'Islanda in tenda, la Ring Road',
  sottotitolo: 'Nove giorni ad anello da Keflavík a Keflavík, sei notti in tenda: cascate, ghiacciaio, iceberg, balene. Chilometri, campeggi, parcheggi e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Alle due di notte, davanti al relitto del DC-3 di Sólheimasandur, c\'era ancora luce. Poi il risveglio in tenda accanto alla cascata, e il kayak tra gli iceberg di Jökulsárlón con le foche intorno. Nove giorni sulla Ring Road con amici, un\'auto a noleggio, una tenda presa a Kópavogur e la spesa divisa a persona.',
    'Qui ci sono le tratte con chilometri e tempi, i campeggi, i parcheggi a pagamento, la tassa chilometrica sulle auto a noleggio in vigore dal 2026, lo stato dell\'area vulcanica di Reykjanes, l\'assistenza consolare e gli ospedali, e un frasario di islandese. Il «Giorno 0» del sito, la partenza, è dentro la prima scheda.',
    'Se lo rifacessi lascerei più margine tra una tappa e l\'altra. A noi si è scaricata la batteria dell\'auto: carro attrezzi pagato caro, senza assistenza stradale, e alcune tappe saltate. Ho ricontrollato i dati a dicembre 2026; prima di partire guarda sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri, tempi di guida, coordinate GPS e QR',
    'Campeggi del giro con prezzi e alternative, parcheggi a pagamento con l\'app Parka',
    'Tassa chilometrica 2026 sulle auto a noleggio e come leggerla nel contratto',
    'Reykjanes: lo stato dell\'area vulcanica e dove controllarlo prima di andare',
    'Ambasciata competente a Oslo, consolato onorario a Reykjavík, ospedali, soccorso stradale',
    'Budget in corone, valigia per la tenda, frasario di islandese',
  ],
  tappe: [
    { nome: 'Keflavík', gps: [64.00817, -22.55743], giorno: 'G1 · G8-9', etichetta: 'sinistra' },
    { nome: 'Geysir', gps: [64.31306, -20.30056], giorno: 'G2', etichetta: 'sopra' },
    { nome: 'Skógafoss', gps: [63.52187, -19.51363], giorno: 'G2', etichetta: 'sotto' },
    { nome: 'Skaftafell', gps: [64.01667, -16.96633], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Höfn', gps: [64.2539, -15.2082], giorno: 'G3-4', etichetta: 'destra' },
    { nome: 'Egilsstaðir', gps: [65.25822, -14.40845], giorno: 'G4', etichetta: 'destra' },
    { nome: 'Ásbyrgi', gps: [66.0282, -16.4887], giorno: 'G5', etichetta: 'sopra' },
    { nome: 'Húsavík', gps: [66.04615, -17.34365], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Akureyri', gps: [65.64983, -18.10115], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Grundarfjörður', gps: [64.92616, -23.31236], giorno: 'G7', etichetta: 'sinistra' },
    { nome: 'Reykjavík', gps: [64.1417, -21.9266], giorno: 'G8', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Keflavík e Reykjanes',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'Siamo atterrati a Keflavík nel tardo pomeriggio. Bus 55 fino al Konvin Hotel, il tempo di lasciare lo zaino e fuori a cena da Kaffi Duus: pesce misto per circa 30 €, e lì ho assaggiato il filetto di balena, un piatto che fa discutere. Poi un giro tra i locali di Keflavík e rientro in bus, con un occhio all\'ultima corsa. In questi primi giorni, sulla penisola di Reykjanes, ho visto da vicino l\'eruzione del Litli-Hrútur: ci siamo andati in autonomia e in salita camminavamo accanto alle colate.',
      tratte: [
        { da: 'Italia', a: 'Keflavík (KEF)', km: 2900, minuti: 240, mezzo: 'volo', nelMioViaggio: 'diretto, circa 4 ore' },
        { da: 'Aeroporto di Keflavík', a: 'Konvin Hotel', km: 4, minuti: 7, mezzo: 'bus 55', nelMioViaggio: 'una ventina di minuti fino alla fermata Kellir' },
        { da: 'Konvin Hotel', a: 'Kaffi Duus', km: 7, minuti: 10, mezzo: 'bus 55 e a piedi', nelMioViaggio: 'circa 25 minuti porta a porta' },
      ],
      luoghi: [
        { nome: 'Flybus', orari: 'Corse legate agli arrivi; dal BSÍ fino alle 22:30 verso l\'aeroporto', biglietto: '3.999 ISK a tratta per un adulto (circa 29 €)', web: 'flybus.is', nota: 'Fino al terminal BSÍ di Reykjavík in circa 45 minuti; due bagagli compresi. Se il volo ritarda, posto garantito sulla corsa successiva.', fonti: ['flybus'] },
        { nome: 'Bus Strætó 55', biglietto: '2.400 ISK fino a Reykjavík (circa 17,50 €); si paga con carta o contanti', web: 'straeto.is', nota: 'Il più economico e il più lento. Dal 1° ottobre 2026 ferma davanti al terminal. Alcune corse finiscono a Hafnarfjörður e non al BSÍ: controlla l\'orario. Nel viaggio la tratta breve fino alla fermata Kellir costava circa 4 €.', fonti: ['straeto55'] },
        { nome: 'Kaffi Duus', indirizzo: 'Duusgata 10, 230 Keflavík (Reykjanesbær)', gps: [64.00817, -22.55743], nota: 'Pesce sul porto. Sul menu c\'è anche la balena: in Islanda la caccia è permessa ma molto contestata.', fonti: ['osm'] },
        { nome: 'Penisola di Reykjanes, area vulcanica', gps: [63.88941, -22.28843], nota: 'Nel viaggio, a fine luglio 2023, era in corso l\'eruzione del Litli-Hrútur, nella zona del Fagradalsfjall (10 luglio-5 agosto 2023). Tra il 2021 e il 2025 la penisola ha avuto una lunga serie di eruzioni tra Fagradalsfjall e la fila di crateri di Sundhnúkur, vicino a Grindavík. L\'ultima si è chiusa il 5 agosto 2025; a fine 2026 il magma continua ad accumularsi sotto Svartsengi e l\'Ufficio meteorologico tiene l\'allerta arancione: una nuova eruzione può partire con poco preavviso. Prima di andare controlla chiusure e qualità dell\'aria su safetravel.is e vedur.is.', fonti: ['vedur', 'icelandia-vulcano', 'safetravel', 'osm'] },
      ],
      mangiare: [
        { nome: 'Kaffi Duus', cosa: 'Pesce misto, circa 30 €; filetto di balena', indirizzo: 'Duusgata 10, Keflavík', gps: [64.00817, -22.55743], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Konvin Hotel, Keilisbraut 762, Ásbrú, Reykjanesbær (GPS 63.97288, -22.57653): grande hotel della zona aeroporto, colazione abbondante, recensioni nella media. Alternative: guesthouse di Reykjanesbær (economiche) o un hotel in centro a Reykjavík, a circa 45 minuti.',
      nota: 'Prima di partire: auto e tenda prenotate da settimane, i campeggi segnati sulla mappa, una carta con PIN per i distributori self-service. Al duty-free degli arrivi gli alcolici costano molto meno che nei negozi statali Vínbúðin. L\'ultimo bus 55 della sera passa poco dopo le 23.',
      costiNoti: ['Bus 55 fino alla fermata Kellir circa 4 € a persona', 'Cena da Kaffi Duus circa 30 €'],
    },
    {
      numero: 2,
      titolo: 'Golden Circle, cascate del sud e il DC-3',
      paginaSito: '/esperienze/islanda/golden-circle',
      racconto:
        'Auto da Sixt all\'aeroporto, tenda da RENTATENT a Kópavogur e via verso il Golden Circle: Geysir e Gullfoss. Spesa da Krónan a Hvolsvöllur, poi Seljalandsfoss, dove si passa dietro il getto, e Skógafoss, dove abbiamo montato la tenda per la prima volta. Invece di dormire siamo ripartiti per il relitto del DC-3 di Sólheimasandur: 4 km a piedi sulla sabbia nera, e alle due di notte c\'era ancora luce.',
      tratte: [
        { da: 'Aeroporto di Keflavík', a: 'RENTATENT, Kópavogur', km: 46, minuti: 48 },
        { da: 'Kópavogur', a: 'Geysir', km: 114, minuti: 105 },
        { da: 'Geysir', a: 'Gullfoss', km: 10, minuti: 8 },
        { da: 'Gullfoss', a: 'Hvolsvöllur', km: 96, minuti: 85 },
        { da: 'Hvolsvöllur', a: 'Seljalandsfoss', km: 22, minuti: 20 },
        { da: 'Seljalandsfoss', a: 'Campeggio di Skógafoss', km: 30, minuti: 28, nelMioViaggio: 'mezz\'ora' },
        { da: 'Skógafoss', a: 'Parcheggio del DC-3', km: 9, minuti: 9, nelMioViaggio: 'una ventina di minuti, poi 4 km a piedi per tratta' },
      ],
      luoghi: [
        { nome: 'RENTATENT', indirizzo: 'Vesturvör 32b, 200 Kópavogur', gps: [64.11536, -21.94221], orari: 'Apre alle 9', nota: 'Noleggio di tenda e attrezzatura da campeggio.', fonti: ['osm'] },
        { nome: 'Geysir e Strokkur', gps: [64.31306, -20.30056], biglietto: 'Ingresso libero', nota: 'Lo Strokkur salta ogni sei o sette minuti. Resta sui sentieri: l\'acqua è bollente.', fonti: ['osm'] },
        { nome: 'Gullfoss', gps: [64.32611, -20.12111], biglietto: 'Ingresso libero', nota: 'Due salti di 11 e 21 metri sul fiume Hvítá.', fonti: ['osm'] },
        { nome: 'Krónan Hvolsvöllur', indirizzo: 'Austurvegur 4, 860 Hvolsvöllur', gps: [63.74994, -20.23265], nota: 'Spesa per i giorni di campeggio: più avanti i supermercati sono pochi.', fonti: ['osm'] },
        { nome: 'Seljalandsfoss e Gljúfrabúi', gps: [63.61583, -19.99278], biglietto: 'Parcheggio a pagamento: 700 ISK nel viaggio, circa 900-1.000 ISK per auto nel 2025', nota: 'Il sentiero dietro la cascata è bagnato e scivoloso: giacca impermeabile. Gljúfrabúi, poco più in là, si raggiunge camminando nel torrente.', fonti: ['parka', 'osm'] },
        { nome: 'Skógafoss', gps: [63.53211, -19.51114], biglietto: 'Ingresso libero; parcheggio 1.000 ISK per auto fino a 5 posti (2026)', nota: 'Circa 470 scalini fino in cima al salto. Il parcheggio si paga con l\'app o il sito Parka.', fonti: ['parka', 'osm'] },
        { nome: 'Relitto del DC-3, Sólheimasandur', gps: [63.45908, -19.36482], biglietto: 'Libero; parcheggio a pagamento sulla Route 1', nota: 'Abbandonato sulla sabbia dal 1973. Le auto non vanno oltre il parcheggio: 4 km a piedi per tratta su sabbia piatta e senza riparo, 40-60 minuti per senso.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cena al campeggio di Skógafoss', cosa: 'Cucina da campeggio con la spesa di Krónan', stato: 'usato', fonti: [] },
      ],
      dormire: 'Campeggio ai piedi di Skógafoss (GPS 63.52187, -19.51363), dove abbiamo dormito la prima notte in tenda. Alternativa più avanti, il campeggio di Vík: circa 1.950 ISK a persona più 300 ISK per la doccia, con cucina comune; affollato in alta stagione. Alternative a Vík: The Barn e Farmhouse Lodge (economiche), Hotel Kría (media), Hótel Vík í Mýrdal (più curato).',
      nota: 'Il DC-3 di notte ha senso solo con la luce di fine giugno-luglio e con energie da spendere dopo una giornata già piena. Lascia detto in campeggio dove vai.',
    },
    {
      numero: 3,
      titolo: 'Dyrhólaey, Vatnajökull e Jökulsárlón',
      paginaSito: '/esperienze/islanda/kayak-jokulsarlon',
      racconto:
        'Sveglia tardi, colpa del relitto. La notte in tenda più bella è stata proprio la prima: svegliarsi accanto alla cascata è stato wow. Poi Dyrhólaey, Reynisfjara e il canyon di Fjaðrárgljúfur. Da Skaftafell il trekking sul Vatnajökull con Troll Expeditions, con ramponi, piccozza e guida: crepacci e ghiaccio blu. A Jökulsárlón il kayak con Ice Guide tra gli iceberg, con le foche a pochi metri: lì non mi è venuto da dire altro che «wow». Arrivo a Höfn a sera inoltrata e notte in campeggio.',
      tratte: [
        { da: 'Skógafoss', a: 'Dyrhólaey', km: 27, minuti: 29 },
        { da: 'Dyrhólaey', a: 'Reynisfjara', km: 20, minuti: 24 },
        { da: 'Reynisfjara', a: 'Fjaðrárgljúfur', km: 80, minuti: 71, nelMioViaggio: 'un\'ora e un quarto' },
        { da: 'Fjaðrárgljúfur', a: 'Skaftafell', km: 78, minuti: 67, nelMioViaggio: 'tre quarti d\'ora' },
        { da: 'Skaftafell', a: 'Jökulsárlón', km: 54, minuti: 60, nelMioViaggio: 'un\'ora' },
        { da: 'Jökulsárlón', a: 'Höfn', km: 72, minuti: 75, nelMioViaggio: 'l\'ultima ora di guida' },
      ],
      luoghi: [
        { nome: 'Dyrhólaey', gps: [63.39972, -19.12639], biglietto: 'Parcheggio 750 ISK per auto (2026)', nota: 'Faro, arco di lava sul mare e, d\'estate, le pulcinelle di mare.', fonti: ['parka', 'osm'] },
        { nome: 'Reynisfjara', gps: [63.4035, -19.0474], biglietto: 'Libera; parcheggio 1.000 ISK per auto fino a 4 ore (2026)', nota: 'Onde anomale che hanno fatto vittime: stai lontano dalla battigia e segui il semaforo delle onde. Al baracchino della spiaggia hot dog o zuppa per 2.000-3.000 ISK.', fonti: ['parka', 'osm'] },
        { nome: 'Fjaðrárgljúfur', gps: [63.77125, -18.17194], biglietto: 'Parcheggio 1.000 ISK per auto, valido tutto il giorno (2026)', nota: 'Canyon profondo un centinaio di metri, sentiero sul bordo; può chiudere con fango o disgelo.', fonti: ['parka', 'osm'] },
        { nome: 'Skaftafell, centro visitatori', gps: [64.01667, -16.96633], biglietto: 'Parcheggio 1.110 ISK per auto fino a 5 posti (2026); metà prezzo se lo stesso giorno hai già pagato in un\'altra area del parco', web: 'vatnajokulsthjodgardur.is', nota: 'Da qui partono i sentieri per Svartifoss e le escursioni sul ghiacciaio.', fonti: ['vatnajokull', 'osm'] },
        { nome: 'Trekking sul Vatnajökull, Troll Expeditions', web: 'troll.is', nota: 'Solo con guida: ramponi, piccozza e casco li dà l\'operatore. Da prenotare in anticipo per luglio e agosto. Prezzo non annotato.', fonti: ['troll'] },
        { nome: 'Kayak a Jökulsárlón, Ice Guide', gps: [64.0481, -16.17878], biglietto: 'Circa un\'ora e mezza; da circa 147 dollari a persona (prezzo sul sito di Troll Expeditions, dicembre 2026)', orari: 'Da maggio a settembre', web: 'iceguide.is', nota: 'Ritrovo al furgoncino «Iceguide» nel parcheggio della laguna, almeno 20 minuti prima. Muta stagna, giubbotto e stivali li dà l\'operatore. Dai 14 anni.', fonti: ['iceguide', 'troll-kayak'] },
        { nome: 'Jökulsárlón e Diamond Beach', gps: [64.07832, -16.22742], biglietto: 'Laguna e spiaggia libere; parcheggio del parco 1.110 ISK; barca anfibia 7.100 ISK, Zodiac 16.600 ISK (2026)', nota: 'Il kayak si fa solo con operatori autorizzati e guida: noi eravamo con Ice Guide. Muta stagna fornita.', fonti: ['icelagoon', 'vatnajokull', 'osm'] },
      ],
      mangiare: [
        { nome: 'Baracchino di Reynisfjara', cosa: 'Hot dog o zuppa, 2.000-3.000 ISK', stato: 'usato', fonti: [] },
      ],
      dormire: 'Höfn: campeggio Vestrahorn, ai piedi della montagna, circa 2.800 ISK a persona con l\'ingresso a Stokksnes (GPS 64.25507, -14.99405), oppure il campeggio comunale in centro, su Hafnarbraut, circa 1.800 ISK. Noi abbiamo dormito al campeggio di Höfn, senza annotare quale dei due. Alternative: Höfn HI Hostel e Guesthouse Dyngja (economiche), Hotel Höfn (media), Fosshotel Vatnajökull (più curato).',
      nota: 'La giornata più lunga del giro: trekking e kayak insieme funzionano solo con orari prenotati e partenza presto. Benzina a Kirkjubæjarklaustur o a Skaftafell.',
    },
    {
      numero: 4,
      titolo: 'Vestrahorn, fiordi dell\'Est ed Egilsstaðir',
      paginaSito: '/destinazioni/islanda/egilsstadir',
      racconto:
        'Colazione in campeggio e il Viking Village, il set cinematografico del 2010 ai piedi del Vestrahorn. Poi la strada: la Route 1 lungo i fiordi dell\'Est, la zona più selvaggia e meno turistica dell\'isola, che segue ogni insenatura. Nel tardo pomeriggio Egilsstaðir, la tenda al Camp Egilsstaðir e, a dieci minuti, i Vök Baths sul lago.',
      tratte: [
        { da: 'Vestrahorn', a: 'Egilsstaðir', km: 178, minuti: 156, nelMioViaggio: 'lungo i fiordi della Route 1 circa 250 km, cinque o sei ore' },
        { da: 'Egilsstaðir', a: 'Vök Baths', km: 6, minuti: 8 },
      ],
      luoghi: [
        { nome: 'Vestrahorn, Stokksnes e Viking Village', gps: [64.24404, -14.96729], orari: 'Biglietti al Viking Café dalle 7:30 alle 22; fuori orario chiosco automatico', biglietto: 'Circa 1.200 ISK a persona, gratis sotto i 16 anni (2026)', web: 'vestrahorn.is', nota: 'Il Viking Village è un set costruito nel 2010, con i cavalli al pascolo intorno.', fonti: ['vestrahorn', 'osm'] },
        { nome: 'Fiordi dell\'Est', gps: [65.2598, -14.0049], nota: 'Si viaggia a 50-60 km/h, tra paesi piccoli e distributori radi. Deviazione per Seyðisfjörður, paese di artisti in fondo a un fiordo, a circa mezz\'ora da Egilsstaðir.', fonti: ['osm'] },
        { nome: 'Vök Baths', gps: [65.3031, -14.4475], orari: '16 settembre-14 giugno 12-22; 15 giugno-15 settembre 10-23', biglietto: 'Adulti 7.690 ISK (circa 56 €); asciugamano a noleggio 1.390 ISK', web: 'vokbaths.is', nota: 'Vasche galleggianti sul lago Urriðavatn. Prenota online, soprattutto nel tardo pomeriggio. Doccia senza costume prima di entrare, come in tutte le piscine islandesi.', fonti: ['vok', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Camp Egilsstaðir, Kaupvangur 17 (GPS 65.25822, -14.40845): bagni, docce, lavanderia, cucine al chiuso, wifi, circa 2.000-2.400 ISK a persona. Alternative: Hafaldan HI Hostel a Seyðisfjörður (economica), Við Lónið Guesthouse (media), Lake Hotel Egilsstaðir o Hotel Valaskjálf (più curati).',
      nota: 'OSRM calcola la strada più breve, per il passo Öxi (strada 939, sterrata e ripida, a volte chiusa): per i fiordi si resta sulla Route 1 lungo la costa.',
      costiNoti: ['Campeggio 2.000-2.400 ISK a persona'],
    },
    {
      numero: 5,
      titolo: 'Stuðlagil, Dettifoss e Ásbyrgi',
      paginaSito: '/destinazioni/islanda/asbyrgi',
      racconto:
        'Un\'ora di guida, l\'ultimo tratto su sterrato, fino al canyon di Stuðlagil: colonne di basalto alte 30 metri e un fiume turchese. Poi Dettifoss, la cascata più potente d\'Europa, che si sente prima di vederla, e il canyon a ferro di cavallo di Ásbyrgi, con la notte al campeggio del parco.',
      tratte: [
        { da: 'Egilsstaðir', a: 'Stuðlagil', km: 72, minuti: 66, nelMioViaggio: 'un\'ora' },
        { da: 'Stuðlagil', a: 'Dettifoss (lato ovest)', km: 126, minuti: 114, nelMioViaggio: 'due ore' },
        { da: 'Dettifoss', a: 'Ásbyrgi', km: 29, minuti: 28, nelMioViaggio: 'quaranta minuti' },
      ],
      luoghi: [
        { nome: 'Stuðlagil Canyon', gps: [65.1636, -15.3091], biglietto: 'Libero', nota: 'Lato ovest: piattaforma panoramica vicino al parcheggio. Lato est: qualche chilometro a piedi, ma si arriva sul fondo del canyon. Il canyon è emerso dopo che la centrale di Kárahnjúkar ha abbassato il fiume.', fonti: ['osm'] },
        { nome: 'Dettifoss', gps: [65.8147, -16.3845], biglietto: 'Libero', nota: '44 metri di salto. Dal lato ovest si arriva sulla Route 862, asfaltata. Il sentiero è bagnato dagli spruzzi: scarpe che tengono.', fonti: ['vatnajokull', 'osm'] },
        { nome: 'Ásbyrgi e Gljúfrastofa', gps: [66.0282, -16.4887], biglietto: 'Libero', web: 'vatnajokulsthjodgardur.is', nota: 'Centro visite del parco all\'ingresso del canyon; sentiero facile fino allo stagno Botnstjörn.', fonti: ['vatnajokull', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Campeggio di Ásbyrgi, nel parco nazionale, aperto da metà maggio a fine ottobre: 2.800 ISK a persona a notte, gratis fino a 16 anni con un adulto, elettricità 1.500 ISK ogni 24 ore (listino del parco). In alta stagione conviene prenotare. Alternative a Kópasker, a 35-40 minuti: Kópasker Guesthouse, MELAR Guesthouse, Kópasker HI Hostel.',
      nota: 'Nel nord-est i distributori sono radi: fai benzina quando capita. Lo sterrato per Stuðlagil va fatto piano, e il noleggio spesso esclude i danni sotto la scocca.',
    },
    {
      numero: 6,
      titolo: 'Húsavík, balene e lago Mývatn',
      paginaSito: '/esperienze/islanda/whale-watching-husavik',
      racconto:
        'A Húsavík abbiamo fatto l\'uscita in RIB, non quella con la barca più grande. Siamo andati a vedere l\'isola dei puffin, Lundey, piena di pulcinelle di mare, e abbiamo visto balene da molto vicino. A un certo punto faceva troppo freddo e abbiamo deciso di rientrare, anche se eravamo ben coperti e ci avevano dato altro materiale per coprirci. Il RIB costa di più ma è più flessibile. Poi il lago Mývatn, con Grjótagjá, il cratere di Hverfjall, le fumarole di Hverir e le lave di Dimmuborgir, e Goðafoss prima di arrivare ad Akureyri, al campeggio Hamrar.',
      tratte: [
        { da: 'Ásbyrgi', a: 'Húsavík', km: 61, minuti: 54, nelMioViaggio: 'un\'ora' },
        { da: 'Húsavík', a: 'Hverir (Mývatn)', km: 64, minuti: 71, nelMioViaggio: 'un\'ora' },
        { da: 'Hverir', a: 'Goðafoss', km: 58, minuti: 65 },
        { da: 'Goðafoss', a: 'Campeggio Hamrar, Akureyri', km: 38, minuti: 40, nelMioViaggio: 'tre quarti d\'ora' },
      ],
      luoghi: [
        { nome: 'Whale watching, Húsavík', gps: [66.04615, -17.34365], biglietto: 'Barca grande: tour classico di 3 ore da 12.990 ISK con North Sailing (2026). RIB: circa 2 ore, costa di più', web: 'northsailing.is', nota: 'Barca grande o RIB? La barca grande costa meno e ripara di più. Il RIB costa di più ma è più flessibile, va più veloce e di solito passa da Lundey, l\'isola delle pulcinelle (da metà aprile a metà agosto circa). Fa freddo anche d\'estate: tute fornite a bordo, ma sotto servono strati caldi. In alta stagione prenota il giorno prima. Operatore del viaggio non ricordato.', fonti: ['northsailing', 'rib-lundey', 'osm'] },
        { nome: 'Grjótagjá', gps: [65.62641, -16.88297], biglietto: 'Libero', nota: 'Grotta con una sorgente calda: oggi non ci si bagna, la temperatura è imprevedibile.', fonti: ['osm'] },
        { nome: 'Hverir, Hverfjall e Dimmuborgir', gps: [65.64114, -16.80918], biglietto: 'Aree naturali senza biglietto', nota: 'A Hverir resta sui camminamenti: il terreno intorno alle pozze di fango è sottile e bollente. D\'estate nuvole di moscerini: una retina per la testa aiuta.', fonti: ['osm'] },
        { nome: 'Goðafoss', gps: [65.68282, -17.55062], biglietto: 'Libero', nota: 'La «cascata degli dei», legata alla cristianizzazione dell\'Islanda nell\'anno 1000.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Barbecue al campeggio Hamrar', cosa: 'Con la spesa fatta ad Akureyri', stato: 'usato', fonti: [] },
      ],
      dormire: 'Campeggio Hamrar, ai margini della foresta di Kjarnaskógur, Akureyri (GPS 65.64983, -18.10115): docce nuove e buoni servizi, circa 1.500 ISK a persona più una quota per la tenda. Alternative: Akureyri Backpackers (economica), Centrum Hotel (media), Hotel Kea (più curato).',
      nota: 'Nel viaggio a un certo punto si è scaricata la batteria dell\'auto, forse da queste parti: il carro attrezzi senza assistenza stradale costa molto. Valuta la copertura roadside nel noleggio.',
    },
    {
      numero: 7,
      titolo: 'Verso Snæfellsnes e il Kirkjufell',
      paginaSito: '/destinazioni/islanda/grundarfjordur',
      racconto:
        'Una giornata quasi tutta di strada: circa 390 km da Akureyri alla penisola di Snæfellsnes, cinque ore effettive via Route 1 e Borgarnes, sei o sette con le soste. Lungo il nord-ovest le case di torba col tetto d\'erba e, con tempo, la piscina naturale di Guðrúnarlaug. Nel tardo pomeriggio il Kirkjufell con la sua cascata e l\'ultima notte in tenda a Grundarfjörður.',
      tratte: [
        { da: 'Akureyri', a: 'Kirkjufell', km: 375, minuti: 340, nelMioViaggio: 'cinque ore di guida effettiva, sei o sette con le soste' },
      ],
      luoghi: [
        { nome: 'Guðrúnarlaug', gps: [65.2464, -21.80557], biglietto: 'Ingresso gratuito', nota: 'Piscina termale con spogliatoio essenziale, verso i Fiordi Occidentali: una deviazione dalla strada principale.', fonti: ['osm'] },
        { nome: 'Kirkjufell e Kirkjufellsfoss', gps: [64.92616, -23.31236], biglietto: 'Libero; parcheggio a pagamento, circa 1.000 ISK (2025)', nota: 'Il parcheggio è accanto alla cascata e la foto classica non richiede camminate. La salita al Kirkjufell è ripida ed esposta: non farla senza guida.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Campeggio di Grundarfjörður, ai piedi del Kirkjufell, con vista sul fiordo; negozi del paese a dieci minuti a piedi. In paese c\'è anche il Kirkjufell Guesthouse and Apartments; per più scelta, Stykkishólmur a circa 25 minuti.',
      nota: 'Fai la spesa ad Akureyri o a Borgarnes: lungo la strada i negozi sono pochi.',
    },
    {
      numero: 8,
      titolo: 'Deildartunguhver e ultima notte a Keflavík',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'L\'ultima tenda smontata con calma, una sosta calda nel West Iceland a Deildartunguhver e Krauma, poi giù verso Reykjavík e Keflavík. Riconsegna di auto e tenda nel tardo pomeriggio e un letto vero in hotel a Keflavík, dopo sei notti in tenda. Per cena siamo tornati da Kaffi Duus.',
      tratte: [
        { da: 'Kirkjufell', a: 'Deildartunguhver', km: 140, minuti: 126 },
        { da: 'Deildartunguhver', a: 'RENTATENT, Kópavogur', km: 106, minuti: 98, nelMioViaggio: 'due ore e mezza con le soste' },
        { da: 'RENTATENT, Kópavogur', a: 'Keflavík', km: 46, minuti: 48 },
      ],
      luoghi: [
        { nome: 'Deildartunguhver', gps: [64.66363, -21.41057], biglietto: 'Libero, dalle passerelle', nota: 'La sorgente più potente d\'Europa, con il vapore a getto continuo. Accanto c\'è Krauma, spa a pagamento con le vasche riempite con la stessa acqua: prenotazione consigliata.', fonti: ['osm'] },
        { nome: 'Hallgrímskirkja', gps: [64.1417, -21.9266], orari: 'Chiesa 9-20 d\'estate, 10-17 d\'inverno; torre fino alle 19:45 e alle 16:45', biglietto: 'Chiesa libera; torre 1.500 ISK (2026), biglietto solo in chiesa', web: 'hallgrimskirkja.is', fonti: ['hallgrims', 'osm'] },
        { nome: 'Kolaportið', gps: [64.14889, -21.93861], orari: 'Sabato e domenica', web: 'kolaportid.is', nota: 'Il mercatino dell\'usato al porto.', fonti: ['kolaportid', 'osm'] },
        { nome: 'Piscine comunali di Reykjavík', biglietto: '1.500 ISK per gli adulti (tariffa dal 5 maggio 2026)', nota: 'Dove vanno gli islandesi: costano molto meno delle lagune termali.', fonti: ['piscine'] },
      ],
      mangiare: [
        { nome: 'Kaffi Duus', cosa: 'Di nuovo qui l\'ultima sera', indirizzo: 'Duusgata 10, Keflavík', gps: [64.00817, -22.55743], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Hotel a Keflavík, vicino all\'aeroporto (nome non annotato). Chi preferisce l\'ultima sera in città: KEX Hostel e Loft HI Eco Hostel (economiche), Hlemmur Square (media), Canopy by Hilton e The Reykjavik EDITION (più curate) a Reykjavík, a circa 45 minuti dall\'aeroporto.',
      nota: 'Prima della riconsegna fai il pieno e fotografa l\'auto da ogni lato: le contestazioni sui danni sono il fastidio più comune.',
    },
    {
      numero: 9,
      titolo: 'Rientro da Keflavík',
      paginaSito: '/destinazioni/islanda/keflavik',
      racconto:
        'Check-out e trasferimento all\'aeroporto, a pochi minuti dagli hotel di Keflavík, in base all\'orario del volo.',
      tratte: [
        { da: 'BSÍ, Reykjavík', a: 'Aeroporto di Keflavík', km: 48, minuti: 49, mezzo: 'Flybus', nelMioViaggio: 'solo per chi dorme a Reykjavík' },
        { da: 'Aeroporto di Keflavík', a: 'Blue Lagoon', km: 23, minuti: 25, mezzo: 'facoltativo' },
      ],
      luoghi: [
        { nome: 'Flybus dal BSÍ', biglietto: '3.999 ISK a tratta', nota: 'Sali al BSÍ o alla fermata indicata circa 30 minuti prima dell\'orario. Raccolta negli hotel a pagamento.', fonti: ['flybus'] },
        { nome: 'Blue Lagoon', gps: [63.88005, -22.44935], biglietto: 'Comfort da 11.990 ISK (circa 87,50 €), il prezzo cambia con data e ora', web: 'bluelagoon.com', nota: 'Solo su prenotazione, deposito bagagli all\'ingresso. È vicina all\'area delle eruzioni e chiude quando c\'è attività: controlla prima su safetravel.is. I navigatori a volte passano per Grindavík, che può essere chiusa.', fonti: ['bluelagoon', 'safetravel', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Nessun pernottamento: volo di rientro.',
      nota: 'In aeroporto almeno due ore prima, di più a luglio e agosto: code lunghe ai controlli. Per gli acquisti importanti c\'è lo sportello del rimborso IVA: tieni ricevuta e prodotto a portata di mano.',
    },
  ],
  mappa: {
    percorso: ['Keflavík', 'Geysir', 'Skógafoss', 'Skaftafell', 'Höfn', 'Egilsstaðir', 'Ásbyrgi', 'Húsavík', 'Akureyri', 'Grundarfjörður', 'Reykjavík'],
    ritorno: ['Reykjavík', 'Keflavík'],
    legenda: 'Linea piena: l\'anello della Ring Road in senso orario, con la deviazione per Snæfellsnes. Tratteggio: rientro all\'aeroporto.',
    notaTempi: 'Tempi stimati senza traffico (OSRM su OpenStreetMap). Con vento, sterrati, soste e greggi sulla strada servono quasi sempre più ore; i tempi del viaggio sono indicati a parte.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: 'Passaporto o carta d\'identità valida per l\'espatrio, in corso di validità. Nessun visto: l\'Islanda è in Schengen.', fonti: ['vs'] },
        { voce: 'EES ed ETIAS', valore: 'L\'EES registra solo i cittadini extra-UE; l\'ETIAS non è ancora attivo. Per gli italiani non cambia nulla.' },
        { voce: 'Dogana', valore: 'Alcolici molto limitati, per esempio 1 litro di superalcolici, 0,75 di vino e 3 litri di birra, dai 20 anni. Cibo fino a 3 kg e 25.000 ISK, ma niente carne cruda, uova crude e latticini non pastorizzati. Farmaci solo per uso personale, fino a 100 giorni.', fonti: ['vs'] },
        { voce: 'Patente', valore: 'Vale la patente italiana; l\'assicurazione italiana è valida.', fonti: ['vs'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'Registra il viaggio sul sito della Farnesina o con l\'app Viaggiare Sicuri, e lascia il piano di viaggio su safetravel.is.', fonti: ['vs', 'dsnm', 'safetravel'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'TEAM', valore: 'Vale la tessera sanitaria europea; strutture sanitarie molto buone.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'La TEAM non copre rimpatrio e trasferimenti: Viaggiare Sicuri raccomanda una polizza con spese mediche e rimpatrio. Controlla che copra trekking su ghiacciaio e kayak.', fonti: ['vs'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio.', fonti: ['vs'] },
        { voce: 'Acqua', valore: 'Quella del rubinetto è ottima: borraccia e niente bottiglie a prezzi islandesi.' },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Corona islandese (ISK). Il 2 dicembre 2026 1 € valeva 137,00 ISK.', fonti: ['vs', 'cambio'] },
        { voce: 'Carte', valore: 'Visa e Mastercard ovunque, anche per cifre minime; i contanti servono quasi mai.', fonti: ['vs'] },
        { voce: 'Benzina', valore: 'Fuori dalle città i distributori sono self-service e spesso senza personale: serve una carta con PIN.' },
        { voce: 'Alcolici', valore: 'Solo nei negozi statali Vínbúðin, con orari limitati. Al duty-free degli arrivi costano molto meno.' },
        { voce: 'Mance', valore: 'Non previste.' },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'SIM', valore: 'L\'Islanda è nello Spazio economico europeo: il roaming UE vale senza costi extra. Copertura 4G nelle zone abitate, assente negli altopiani.', fonti: ['vs'] },
        { voce: 'Prefissi', valore: 'Dall\'Italia 00354; dall\'Islanda per l\'Italia 0039.', fonti: ['vs'] },
        { voce: 'Fuso', valore: 'UTC+0 tutto l\'anno, senza ora legale: un\'ora indietro rispetto all\'Italia d\'inverno, due con l\'ora legale italiana (nel 2027 dal 28 marzo al 31 ottobre).', fonti: ['vs'] },
        { voce: 'Corrente', valore: '230 V, prese di tipo C e F: come in Italia, salvo le spine italiane grandi di tipo L.' },
      ],
    },
    {
      titolo: 'Auto e strade',
      righe: [
        { voce: 'Tassa chilometrica', valore: 'Dal 1° gennaio 2026 si paga una tassa chilometrica: 6,95 ISK al km per le auto fino a 3,5 tonnellate. Per le auto a noleggio la legge prevede in alternativa la quota giornaliera di 1.390 ISK per giorno di noleggio iniziato: quasi tutti i noleggiatori usano questa e la girano al cliente con una piccola commissione (Blue Car Rental: 1.550 ISK al giorno fino al 31/12/2026, aumento annunciato per il 2027). Leggila nel contratto.', fonti: ['km-fee', 'bluecar'] },
        { voce: 'Regole', valore: 'Anabbaglianti sempre accesi, cinture anche dietro, triangolo obbligatorio. Alcol alla guida punito con multe forti e ritiro della patente.', fonti: ['vs'] },
        { voce: 'Strade', valore: 'Sterrati anche lungo la Ring Road, pochi guardrail, ponti a una corsia. Strade F solo con 4x4 e solo d\'estate. Condizioni su vegagerdin.is; meteo su vedur.is.', fonti: ['vs', 'vegagerdin'] },
        { voce: 'Vento', valore: 'Apri le portiere tenendole con due mani: le raffiche le strappano, e il danno non lo copre l\'assicurazione base.' },
        { voce: 'Parcheggi', valore: 'Molti siti naturali hanno parcheggi a pagamento con telecamere: si paga con l\'app o il sito Parka, o al parcometro del parco nazionale.', fonti: ['parka', 'vatnajokull'] },
        { voce: 'Soccorso stradale', valore: 'Krókur +354 522 4600, Vaka +354 567 6700. Verifica prima di partire se il noleggio comprende l\'assistenza.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Estate', valore: 'A Reykjavík medie di 8-14 °C; di notte in tenda si scende vicino a 0 °C, con molta umidità. Clima molto variabile, piogge frequenti anche d\'estate.', fonti: ['vs'] },
        { voce: 'Luce', valore: 'A fine giugno e a luglio non fa mai buio del tutto: mascherina per dormire in tenda.' },
        { voce: 'Campeggi', valore: 'Molti aprono da metà maggio a settembre o ottobre. Tenda e camper si mettono nei campeggi.' },
      ],
    },
    {
      titolo: 'Vulcani e sicurezza',
      righe: [
        { voce: 'Criminalità', valore: 'Bassa.', fonti: ['vs'] },
        { voce: 'Reykjanes', valore: 'A fine 2026 nessuna eruzione in corso, ma il magma si accumula sotto Svartsengi e l\'allerta resta arancione: una nuova eruzione può iniziare con poco preavviso e chiudere strade, Grindavík e la Blue Lagoon.', fonti: ['vedur', 'icelandia-vulcano'] },
        { voce: 'Eruzioni e voli', valore: 'Un\'eruzione può fermare i voli: in quel caso segui compagnie aeree, safetravel.is e la protezione civile.', fonti: ['vs', 'safetravel'] },
        { voce: 'Natura', valore: 'Prudenza sui ghiacciai, vicino a geyser, rapide e cascate e nei guadi; niente montagna da soli. A Reynisfjara lontano dalla battigia.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Galateo',
      righe: [
        { voce: 'Piscine', valore: 'Doccia senza costume prima di entrare in acqua: è la regola, con il personale che controlla.' },
        { voce: 'Natura', valore: 'Si cammina sui sentieri: il muschio sulla lava impiega decenni a ricrescere. Niente pietre impilate.' },
        { voce: 'Toilette', valore: 'Solo nei servizi: molti siti hanno bagni a pagamento, si paga con carta.' },
        { voce: 'Balena', valore: 'In alcuni ristoranti è nel menu; la caccia è permessa ma molto contestata, anche in Islanda.' },
      ],
    },
    {
      titolo: 'Con qualche giorno in più',
      righe: [
        { voce: 'Più margine', valore: 'Un giorno in più tra Höfn e Akureyri assorbe guasti, meteo e tappe lunghe.' },
        { voce: 'Seyðisfjörður', valore: 'Mezz\'ora da Egilsstaðir: case colorate in fondo al fiordo.' },
        { voce: 'Snæfellsnes sud', valore: 'Arnarstapi, Hellnar, Djúpalónssandur e la grotta di Vatnshellir.' },
        { voce: 'Þingvellir', valore: 'Il parco della faglia tra le placche, sul Golden Circle, saltato in questo giro.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergenze (polizia, ambulanza, vigili del fuoco, soccorso)', valore: '112', fonti: ['vs'] },
      { voce: 'Consulenza sanitaria (Heilsuvera)', valore: '1700' },
      { voce: 'Polizia di Reykjanes', valore: '+354 444 2200', fonti: ['vs'] },
      { voce: 'Polizia della costa sud', valore: '+354 444 2000', fonti: ['vs'] },
      { voce: 'Polizia del nord-est', valore: '+354 444 2800', fonti: ['vs'] },
      { voce: 'Ambasciata a Oslo, cellulare d\'emergenza', valore: '+47 92 42 42 70', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Consolato generale onorario a Reykjavík', cosa: 'Primo riferimento in Islanda; martedì 10-12 e venerdì 14-16', indirizzo: 'Suðurlandsbraut 6, 2° piano, Reykjavík', telefono: '+354 698 1223 · reykjavik.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Ambasciata d\'Italia a Oslo', cosa: 'Competente per l\'Islanda, dove non c\'è un\'ambasciata', indirizzo: 'Inkognitogata 7, 0258 Oslo, Norvegia', telefono: '+47 23 08 49 00 · emergenze +47 92 42 42 70 · ambasciata.oslo@esteri.it', web: 'amboslo.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Landspítali, pronto soccorso di Fossvogur', cosa: 'Reykjavík, ospedale universitario: il pronto soccorso principale del Paese', indirizzo: 'Áland 6, 108 Reykjavík', telefono: '+354 543 2000 (pronto soccorso) · +354 543 1000 (centralino)', stato: 'ufficiale', fonti: ['lsh'] },
      { nome: 'Sjúkrahúsið á Akureyri', cosa: 'Ospedale del nord, il più vicino a Mývatn, Húsavík e Ásbyrgi', indirizzo: 'Eyrarlandsvegur, 600 Akureyri', telefono: '+354 463 0100', web: 'sak.is', stato: 'ufficiale', avviso: 'Indirizzo e numero da fonti secondarie: riconfermali.', fonti: ['sak'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Noleggi e attività',
      voci: [
        { nome: 'Sixt Iceland', cosa: 'Auto a noleggio, ritiro all\'aeroporto di Keflavík', web: 'sixt.is', stato: 'usato', fonti: [] },
        { nome: 'RENTATENT', cosa: 'Noleggio tenda e attrezzatura da campeggio', indirizzo: 'Vesturvör 32b, 200 Kópavogur', gps: [64.11536, -21.94221], stato: 'usato', fonti: ['osm'] },
        { nome: 'Troll Expeditions', cosa: 'Trekking guidato sul Vatnajökull da Skaftafell', web: 'troll.is', stato: 'usato', fonti: ['troll'] },
        { nome: 'Ice Guide', cosa: 'Kayak tra gli iceberg a Jökulsárlón', web: 'iceguide.is', stato: 'usato', fonti: ['iceguide'] },
        { nome: 'North Sailing', cosa: 'Whale watching da Húsavík (operatore del viaggio non ricordato)', web: 'northsailing.is', stato: 'non-provato', fonti: ['northsailing'] },
        { nome: 'Konvin Hotel', cosa: 'Prima notte, zona aeroporto', indirizzo: 'Keilisbraut 762, Ásbrú, Reykjanesbær', stato: 'usato', fonti: ['osm'] },
      ],
    },
    {
      gruppo: 'Trasporti e informazioni',
      voci: [
        { nome: 'Flybus', cosa: 'Navetta Keflavík-BSÍ', telefono: '+354 599 0000', web: 'flybus.is', stato: 'ufficiale', fonti: ['flybus'] },
        { nome: 'Strætó', cosa: 'Bus 55 e bus di linea', web: 'straeto.is', stato: 'usato', fonti: ['straeto55'] },
        { nome: 'SafeTravel', cosa: 'Avvisi, chiusure, piano di viaggio', web: 'safetravel.is', stato: 'ufficiale', fonti: ['safetravel'] },
        { nome: 'Vegagerðin', cosa: 'Condizioni delle strade', web: 'vegagerdin.is', stato: 'ufficiale', fonti: ['vegagerdin'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Keflavík', nota: 'non annotato' },
      { voce: 'Auto a noleggio e tenda', nota: 'non annotati; più la quota della tassa chilometrica, circa 1.400-1.600 ISK al giorno' },
      { voce: 'Flybus', costo: '3.999 ISK', nota: 'circa 29 € a tratta' },
      { voce: 'Bus 55', costo: '2.400 ISK', nota: 'fino a Reykjavík; nel viaggio la tratta breve costava circa 4 €' },
      { voce: 'Campeggi', costo: '1.500-2.800 ISK a persona a notte', nota: 'circa 11-20 €; doccia a volte a parte' },
      { voce: 'Parcheggi dei siti naturali', costo: '750-1.110 ISK ciascuno', nota: 'per auto' },
      { voce: 'Cena da Kaffi Duus', costo: 'circa 30 €', nota: 'nel viaggio, la prima sera' },
      { voce: 'Pranzo a Reynisfjara', costo: '2.000-3.000 ISK', nota: 'nel viaggio' },
      { voce: 'Trekking sul ghiacciaio e kayak', nota: 'prezzi del viaggio non annotati; kayak con Ice Guide oggi da circa 147 dollari' },
      { voce: 'Vök Baths', costo: '7.690 ISK', nota: 'circa 56 €' },
      { voce: 'Whale watching', costo: 'da 12.990 ISK', nota: 'circa 95 € in barca grande; il RIB costa di più' },
      { voce: 'Blue Lagoon', costo: 'da 11.990 ISK', nota: 'circa 87,50 €' },
      { voce: 'Torre di Hallgrímskirkja', costo: '1.500 ISK' },
      { voce: 'Spesa e pasti', nota: 'divisi a persona; il cibo costa molto: portane un po\' da casa' },
      { voce: 'Carro attrezzi senza assistenza stradale', nota: 'nel viaggio, «un sacco di soldi»: meglio la copertura nel noleggio' },
    ],
    nota: 'Un totale nel viaggio non è stato calcolato. Le cifre sono tariffe 2026 pubblicate o quelle annotate nel viaggio. Si paga quasi tutto con carta.',
    cambio: 'Cambio di riferimento: 1 € = 137,00 ISK (BCE, 2/12/2026). Per 1.000 ISK conta circa 7,30 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità o passaporto', 'Patente per chi guida (meglio in due)', 'Tessera sanitaria europea e polizza', 'Carta con PIN, più una di riserva', 'Prenotazioni di auto, tenda, ghiacciaio, kayak', 'Questa guida'] },
    { gruppo: 'Campeggio', voci: ['Zaino da 50-60 litri da imbarcare, niente trolley', 'Sacco a pelo per temperature vicine a 0 °C', 'Materassino e cuscino, se non li noleggi', 'Mascherina per dormire', 'Lampada frontale', 'Tazza, coltellino, borraccia', 'Power bank: nei campeggi si ricarica una volta al giorno'] },
    { gruppo: 'Vestiti', voci: ['Intimo termico', 'Giacca e pantaloni impermeabili con cappuccio (niente ombrello)', 'Pile o piumino leggero', 'Scarpe da trekking e un paio di riserva', 'Cappello, scaldacollo, guanti, calze alte', 'Costume non nuovo: le acque geotermali rovinano i tessuti', 'Cambi per nove giorni: poche lavatrici nei campeggi'] },
    { gruppo: 'Varie', voci: ['Retina antimoscerini per Mývatn', 'Busta stagna per telefono e documenti in barca', 'Kit medico: antidiarroico, antiemetico, antipiretico, antidolorifico', 'Caffè e moka da casa'] },
  ],
  lingua: {
    nome: 'Islandese, con la pronuncia all\'italiana',
    pronuncia: 'La trascrizione si legge come l\'italiano. «þ» è il th dell\'inglese «think», «ð» quello di «this» (scritto dh). «á» si legge au, «ó» ou, «æ» ai, «ö» come la eu francese. «ll» suona circa «tl», «hv» come «kv». L\'accento cade sempre sulla prima sillaba. L\'inglese lo parlano quasi tutti.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Ciao', loc: 'hà-i', scritto: 'hæ' },
        { it: 'Buongiorno', loc: 'gòu-dhan dài-in', scritto: 'góðan daginn' },
        { it: 'Buonasera', loc: 'gott kvöld', scritto: 'gott kvöld' },
        { it: 'Grazie', loc: 'tak fì-rir', scritto: 'takk fyrir' },
        { it: 'Per favore', loc: 'vìn-sam-le-gast', scritto: 'vinsamlegast' },
        { it: 'Mi scusi', loc: 'àf-sa-kidh', scritto: 'afsakið' },
        { it: 'Arrivederci', loc: 'bless', scritto: 'bless' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: 'Dov\'è…?', loc: 'kvar er…?', scritto: 'hvar er…?' },
        { it: 'Quanto costa?', loc: 'kvadh kòs-tar thèt-ta?', scritto: 'hvað kostar þetta?' },
        { it: 'Campeggio', loc: 'tial-svai-dhi', scritto: 'tjaldsvæði' },
        { it: 'Distributore', loc: 'ben-sin-stödh', scritto: 'bensínstöð' },
        { it: 'Strada chiusa', loc: 've-gur lo-kadhur', scritto: 'vegur lokaður', nota: 'sui cartelli' },
        { it: 'Non capisco', loc: 'eg skil-ek-i', scritto: 'ég skil ekki' },
      ],
    },
    {
      gruppo: 'Natura',
      frasi: [
        { it: 'Cascata', loc: 'foss', scritto: 'foss' },
        { it: 'Ghiacciaio', loc: 'iö-kudl', scritto: 'jökull' },
        { it: 'Laguna', loc: 'loun', scritto: 'lón' },
        { it: 'Pericolo', loc: 'hàt-ta', scritto: 'hætta' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'reik-nin-ginn, tak', scritto: 'reikninginn, takk' },
        { it: 'Acqua', loc: 'vat-n', scritto: 'vatn' },
        { it: 'Zuppa di carne', loc: 'kiöt-su-pa', scritto: 'kjötsúpa' },
        { it: 'Pesce', loc: 'fiskur', scritto: 'fiskur' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'hial-pi!', scritto: 'hjálp!' },
        { it: 'Ho bisogno di un medico', loc: 'eg thàrf lài-kni', scritto: 'ég þarf lækni' },
        { it: 'Ospedale', loc: 'siuk-ra-hus', scritto: 'sjúkrahús' },
        { it: 'Polizia', loc: 'lög-re-gla', scritto: 'lögregla' },
        { it: 'L\'auto non parte', loc: 'bìl-linn fer ek-i ì gang', scritto: 'bíllinn fer ekki í gang' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'eitn', scritto: 'einn' },
    { it: '2', loc: 'tveir', scritto: 'tveir' },
    { it: '3', loc: 'thriir', scritto: 'þrír' },
    { it: '4', loc: 'fiou-rir', scritto: 'fjórir' },
    { it: '5', loc: 'fimm', scritto: 'fimm' },
    { it: '10', loc: 'ti-u', scritto: 'tíu' },
    { it: '20', loc: 'tu-tu-gu', scritto: 'tuttugu' },
    { it: '50', loc: 'fimm-ti-u', scritto: 'fimmtíu' },
    { it: '100', loc: 'hun-dradh', scritto: 'hundrað' },
    { it: '200', loc: 'tvö hun-drudh', scritto: 'tvö hundruð' },
    { it: '500', loc: 'fimm hun-drudh', scritto: 'fimm hundruð' },
    { it: '1000', loc: 'thu-sund', scritto: 'þúsund' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Islanda in tenda', path: '/viaggi/islanda-2023' },
    { titolo: 'Islanda, la scheda', path: '/destinazioni/islanda' },
    { titolo: 'Campeggio in Islanda', path: '/esperienze/islanda/campeggio-in-islanda' },
    { titolo: 'Trekking sul Vatnajökull', path: '/esperienze/islanda/trekking-ghiacciaio-vatnajokull' },
    { titolo: 'Kayak a Jökulsárlón', path: '/esperienze/islanda/kayak-jokulsarlon' },
    { titolo: 'Il relitto del DC-3', path: '/esperienze/islanda/relitto-aereo-solheimasandur' },
  ],
  nonVerificato: [
    'Giorno esatto e parcheggio di partenza della salita al Litli-Hrútur: non ricordati',
    'Fine dell\'ultima eruzione di Sundhnúkur il 5 agosto 2025: dato da una fonte turistica, non da un bollettino ufficiale',
    'Prezzi del viaggio per il trekking con Troll Expeditions e il kayak con Ice Guide; operatore del whale watching non ricordato; prezzo 2026 dei RIB di Húsavík',
    'Parcheggio di Seljalandsfoss: 700 ISK nel viaggio, 900-1.000 ISK nel 2025; tariffa 2026 non confermata. Parcheggio del Kirkjufell: tariffa 2025',
    'Prezzi 2026 dei campeggi di Skógafoss, Vík, Höfn, Hamrar e Grundarfjörður (cifre del viaggio o del sito)',
    'Indirizzo e telefono dell\'ospedale di Akureyri e numero 1700 della consulenza sanitaria',
    'Quale dei due campeggi di Höfn, nome dell\'hotel dell\'ultima notte a Keflavík, luogo del guasto all\'auto: non annotati',
    'Tariffa 2027 della quota giornaliera per la tassa chilometrica (aumento annunciato, legato alla legge di bilancio)',
  ],
  consultate: 'Consultate il 2 dicembre 2026. In Islanda prezzi, parcheggi e stato delle aree vulcaniche cambiano spesso: prima di partire guarda la fonte ufficiale e safetravel.is.',
  fonti,
}
