import type { FonteGuida, Guida } from './types'
import { frasiCentroAmerica, linguaCentroAmerica } from './costa-rica-itinerario'
import { ambasciataMessico, numeriSpagnolo } from './messico-beach-life'

/**
 * Guida PDF «Centro America in 32 giorni» (Guatemala e Belize via terra,
 * Panamá in volo). Il racconto viene da src/content/viaggi/51-centro-america-itinerario.md
 * e da src/content/viaggi-dati/centro-america-itinerario.ts.
 *
 * Il markdown è una bozza costruita sulle schede del sito: i passaggi in
 * prima persona non sono confermati, mancano date, alloggi e prezzi pagati.
 * Qui il racconto è quindi tutto in forma impersonale. L'unica indicazione
 * concreta dell'autore è l'agenzia per l'Acatenango (OX Expeditions).
 *
 * Tre Paesi, tre valute (quetzal, dollaro del Belize, dollaro USA), due fusi
 * (Guatemala e Belize UTC-6, Panamá UTC-5). Fonte principale: Viaggiare Sicuri,
 * schede Guatemala (agg. 25/11/2026), Belize (19/5/2026) e Panamá (25/11/2026).
 * Distanze e tempi: OSRM su OpenStreetMap. Coordinate: OpenStreetMap, già
 * raccolte nelle schede del sito (src/content/destinazioni/*.ts).
 */

const fonti: FonteGuida[] = [
  { id: 'vs-gtm', titolo: 'Viaggiare Sicuri, scheda Guatemala (agg. 25/11/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/GTM' },
  { id: 'vs-blz', titolo: 'Viaggiare Sicuri, scheda Belize (agg. 19/5/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/BLZ' },
  { id: 'vs-pan', titolo: 'Viaggiare Sicuri, scheda Panamá (agg. 25/11/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PAN' },
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Messico (ambasciata competente per il Belize)', url: 'https://www.viaggiaresicuri.it/find-country/country/MEX' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'sat-gt', titolo: 'SAT Guatemala, dichiarazione del viaggiatore', url: 'https://cdn.c.sat.gob.gt/declaDelViajeroGt-web/pages/public/declaracionJuradaDelViajero.html' },
  { id: 'bz-forms', titolo: 'Immigration Belize, moduli digitali d\'ingresso', url: 'https://belizetravel.immigration.gov.bz/Belize_Digital_Forms/' },
  { id: 'ana-pa', titolo: 'ANA Panamá, dichiarazione doganale del viaggiatore', url: 'https://declaraciondeviajero.ana.gob.pa/Declaracion/' },
  { id: 'tikal', titolo: 'Living in Guatemala, ingresso a Tikal e boleto amanecer (tariffe MCD, ott. 2026)', url: 'https://livinginguatemala.com/es/tramites/conap-acceso-tikal-peten/' },
  { id: 'acatenango', titolo: 'Living in Guatemala, Acatenango (ingresso per stranieri, 2026)', url: 'https://livinginguatemala.com/hiking/acatenango/' },
  { id: 'semuc', titolo: 'AGN, il CONAP e gli ingressi a Semuc Champey (28/10/2023)', url: 'https://agn.gt/conap-recuerda-que-entradas-para-semuc-champey-pueden-pagarse-por-anticipado/' },
  { id: 'nich', titolo: 'Belize, SI n. 13/2025, tariffe e orari dei siti NICH', url: 'https://nationalassembly.gov.bz/wp-content/uploads/2025/01/SI-No.-13-of-2025-National-Institute-of-Culture-and-History-Admission-Fees-and-Opening-Hours-Rules-2025.pdf' },
  { id: 'holchan', titolo: 'San Pedro Sun, nuova tariffa di Hol Chan (8/2024)', url: 'https://www.sanpedrosun.com/environment/2024/08/01/new-park-fee-go-into-effect-at-hol-chan-marine-reserve/' },
  { id: 'copa', titolo: 'Copa Airlines, voli Belize City-Panamá', url: 'https://www.copaair.com/en/flights-from-belize-city-to-panama-city' },
  { id: 'miraflores', titolo: 'Visit Canal de Panamá, Centro visitatori di Miraflores', url: 'https://visitcanaldepanama.com/en/miraflores-visitor-center' },
  { id: 'gunayala', titolo: 'Panamá América, Guna Yala (tassa d\'ingresso)', url: 'https://www.panamaamerica.com.pa/variedades/guna-yala-un-lugar-paradisiaco-1117117/amp' },
  { id: 'gt-numeri', titolo: 'GOV.UK, Guatemala: getting help (numeri e PROATUR)', url: 'https://gov.uk/foreign-travel-advice/guatemala/getting-help' },
  { id: 'govuk-gt', titolo: 'GOV.UK, Guatemala: medical facilities (agg. 29/12/2025)', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-guatemala-city/guatemala-medical-facilities' },
  { id: 'govuk-bz', titolo: 'GOV.UK, Belize: medical facilities', url: 'https://www.gov.uk/government/publications/belize-list-of-medical-facilities/belize-medical-facilities' },
  { id: 'govuk-pa', titolo: 'GOV.UK, Panamá: medical facilities', url: 'https://gov.uk/government/publications/panama-list-of-lawyers/list-of-medical-facilitiespractitioners-in-panama-city' },
  { id: 'cambio-usd', titolo: 'Frankfurter (dati BCE), EUR/USD al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
  { id: 'cambio-gtq', titolo: 'ValutaFX, cambio EUR/GTQ (1/12/2026)', url: 'https://www.valutafx.com/history/eur-gtq-2026-12-01' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
]

export const guidaCentroAmericaItinerario: Guida = {
  slug: 'centro-america-itinerario',
  tripSlug: 'centro-america-itinerario',
  paese: 'Guatemala, Belize e Panamá',
  titolo: 'Centro America in 32 giorni',
  sottotitolo: 'Guatemala e Belize via terra, poi Panamá in volo: Antigua, Acatenango, Atitlán, Semuc Champey, Tikal, la grotta ATM, le isole del Belize, il Canale, San Blas, Boquete e Bocas del Toro. Frontiere, valute, tratte e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Due viaggi cuciti da un biglietto aereo. La prima parte, ventidue giorni, è un giro via terra tra Guatemala e Belize: vulcani, lago Atitlán, Semuc Champey, Tikal, la grotta ATM e la barriera corallina. La seconda, dieci giorni, è Panamá: il Canale, le isole Guna di San Blas, il caffè di Boquete, i Caraibi di Bocas del Toro. In mezzo ci sono Honduras, El Salvador, Nicaragua e Costa Rica: tra Belize City e Panamá si vola.',
    'L\'itinerario è costruito sulle schede del sito e non è ancora un diario: date, alloggi e prezzi pagati mancano, quindi questa guida è scritta in forma impersonale. Trovi le frontiere con le regole di ingresso dei tre Paesi, tre valute e due fusi, le tratte con chilometri e tempi, parchi e siti con i prezzi verificati, ambasciate, ospedali e un frasario.',
    'Ho ricontrollato i dati a dicembre 2026. Orari dei voli, tariffe dei parchi e situazione alle frontiere cambiano spesso: prima di partire guarda la fonte. La parte di Panamá funziona anche come viaggio a sé.',
  ],
  cosaInPiu: [
    'Una scheda per tappa con chilometri, tempi, coordinate e QR',
    'Le tre frontiere: Melchor de Mencos via terra, i voli BZE-PTY, i moduli digitali dei tre Paesi',
    'Tre valute e due fusi in una tabella, con il cambio BCE del 2 dicembre 2026',
    'Tikal all\'alba, Acatenango, grotta ATM, Hol Chan, Miraflores e San Blas: regole e prezzi',
    'Gli avvisi 2026 di Viaggiare Sicuri, compresa l\'allerta malaria di Panamá',
    'Ambasciate (quella per il Belize è a Città del Messico), corrispondenti consolari e ospedali',
    'Budget, valigia per vulcani e mare, frasario di spagnolo con un po\' di inglese del Belize',
  ],
  tappe: [
    { nome: 'Antigua', gps: [14.55683, -90.73373], giorno: 'G1-4', etichetta: 'sinistra' },
    { nome: 'Acatenango', gps: [14.50083, -90.87583], giorno: 'G3-4', etichetta: 'sotto' },
    { nome: 'Chichicastenango', gps: [14.94281, -91.11177], giorno: 'G5', etichetta: 'sopra' },
    { nome: 'Lago Atitlán', gps: [14.74176, -91.15842], giorno: 'G5-8', etichetta: 'sinistra' },
    { nome: 'Lanquín', gps: [15.57498, -89.98076], giorno: 'G9-10', etichetta: 'sinistra' },
    { nome: 'Flores', gps: [16.93333, -89.88333], giorno: 'G11-12', etichetta: 'sinistra' },
    { nome: 'Tikal', gps: [17.22222, -89.62417], giorno: 'G12', etichetta: 'sopra' },
    { nome: 'San Ignacio', gps: [17.1586, -89.0697], giorno: 'G13-15', etichetta: 'destra' },
    { nome: 'Placencia', gps: [16.5156, -88.3672], giorno: 'G16-17', etichetta: 'destra' },
    { nome: 'Hopkins', gps: [16.8604, -88.2845], giorno: 'G18', etichetta: 'destra' },
    { nome: 'Belize City', gps: [17.4953, -88.1862], giorno: 'G19 · G22', etichetta: 'sinistra' },
    { nome: 'Caye Caulker', gps: [17.7427, -88.0242], giorno: 'G19-20', etichetta: 'destra' },
    { nome: 'Ambergris Caye', gps: [17.9214, -87.9611], giorno: 'G21-22', etichetta: 'destra' },
    { nome: 'Panamá City', gps: [8.9525, -79.5347], giorno: 'G23-24 · G27', etichetta: 'sotto' },
    { nome: 'San Blas', gps: [9.5582, -78.8761], giorno: 'G25-26', etichetta: 'destra' },
    { nome: 'Boquete', gps: [8.7765, -82.4323], giorno: 'G27-29', etichetta: 'sotto' },
    { nome: 'Bocas del Toro', gps: [9.3386, -82.2404], giorno: 'G30-32', etichetta: 'sopra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Antigua Guatemala',
      paginaSito: '/destinazioni/guatemala/antigua-guatemala',
      racconto:
        'Si atterra a La Aurora, a Città del Guatemala, e si va subito ad Antigua, la base di quasi tutto il Paese: qui si prenotano trekking e shuttle. Il primo pomeriggio serve per le cose pratiche: quetzales a uno sportello dentro una banca, SIM locale, conferma del trekking. Il secondo giorno è per il centro storico: l\'Arco di Santa Catalina con il vulcano Agua sullo sfondo, meglio prima delle otto, le rovine di Santa Clara e La Merced, il Cerro de la Cruz per la vista sulla città e sui vulcani, il mercato municipale. Cena leggera: il giorno dopo si sale.',
      tratte: [
        { da: 'Aeroporto La Aurora (GUA)', a: 'Antigua', km: 35, minuti: 48, mezzo: 'shuttle o transfer', nelMioViaggio: 'un\'ora-un\'ora e mezza con il traffico' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale La Aurora (GUA)', gps: [14.5833, -90.5275], nota: 'Shuttle condiviso per Antigua circa 18-20 $ a persona o transfer privato circa 65-85 $ a veicolo, da prenotare; Uber funziona. Viaggiare Sicuri consiglia Uber e app tracciate, non i taxi normali. Niente strada di notte.', fonti: ['vs-gtm', 'osm'] },
        { nome: 'Arco de Santa Catalina', gps: [14.55961, -90.73414], nota: 'L\'immagine più fotografata del Paese; vuota solo al mattino presto.', fonti: ['osm'] },
        { nome: 'Convento di Santa Clara e La Merced', gps: [14.55506, -90.73094], biglietto: 'Rovine con ingresso intorno ai 40 GTQ ciascuna, spesso solo contanti', fonti: ['osm'] },
        { nome: 'Cerro de la Cruz', gps: [14.56453, -90.73173], nota: '15-20 minuti di salita dal centro. In gruppo o negli orari presidiati dalla polizia turistica, mai da soli.', fonti: ['osm'] },
        { nome: 'Mercato municipale', gps: [14.55848, -90.73923], nota: 'Accanto alla stazione dei bus. Portafoglio nella tasca davanti, si contratta con garbo.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pepián', cosa: 'Lo stufato nazionale con salsa di semi tostati, nei comedor e nei ristoranti nei cortili coloniali', stato: 'non-provato', fonti: [] },
        { nome: 'Menú del día al mercato', cosa: 'Pochi quetzales', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Antigua, centro storico, a pochi isolati dal Parque Central (alloggio non annotato). La sera prima del trekking lo zaino grande resta in hotel.',
      nota: 'Prelievi solo agli sportelli dentro banche o centri commerciali. Chi atterra la sera può dormire vicino all\'aeroporto: la strada per Antigua al buio e nel traffico è lenta.',
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'Il vulcano Acatenango e il Fuego',
      paginaSito: '/esperienze/guatemala/trekking-acatenango',
      racconto:
        'Due giorni di trekking con guida. Si sale per 5-6 ore tra campi di mais e pineta, oltre 1.500 metri di dislivello su sabbia vulcanica, fino al campo sopra le nuvole davanti al Fuego, uno dei vulcani più attivi al mondo, che erutta a intervalli regolari anche di notte. Chi ha le gambe aggiunge l\'escursione alla base del Fuego. All\'alba si può salire in vetta; poi 3-4 ore di discesa e rientro ad Antigua per pranzo, doccia e bucato. Per l\'agenzia, l\'indicazione del viaggio è OX Expeditions, ad Antigua.',
      tratte: [],
      senzaStrada: 'Da Antigua circa un\'ora di trasferimento organizzato fino all\'attacco del sentiero; poi tutto a piedi.',
      luoghi: [
        { nome: 'Vulcano Acatenango (3.976 m)', gps: [14.50083, -90.87583], biglietto: 'Ingresso al parco intorno ai 100 GTQ per gli stranieri, in contanti al punto di partenza', nota: 'Notte vicino allo zero: strati termici veri, guanti, berretto, piumino leggero, 3-4 litri d\'acqua, frontale. Bastoni e giacche si noleggiano all\'attacco. Portatori locali per lo zaino, pagati a parte. Il supplemento per la base del Fuego si chiede all\'agenzia.', fonti: ['acatenango', 'osm'] },
      ],
      mangiare: [
        { nome: 'Cena al campo', cosa: 'Di solito compresa nel trekking', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Una notte in tenda o rifugio al campo in quota, poi di nuovo ad Antigua.',
      nota: 'Viaggiare Sicuri raccomanda le escursioni sui vulcani solo con guida professionale e in gruppo; bollettini su conred.gob.gt. La stagione secca, da novembre ad aprile, dà più possibilità di vedere il Fuego senza nuvole. Lo shuttle per Chichicastenango va prenotato prima.',
    },
    {
      numero: 5,
      titolo: 'Chichicastenango e il lago Atitlán',
      paginaSito: '/destinazioni/guatemala/chichicastenango',
      racconto:
        'Tre ore di shuttle fino a Chichicastenango, che va incastrato sul giorno di mercato: solo giovedì e domenica. Tessuti, maschere, ceramiche e, nelle vie laterali, la parte alimentare dove si mangia in piedi. Sulla scalinata di Santo Tomás si bruciano ancora copale e offerte secondo riti k\'iche\': si guarda con rispetto, senza fotografare persone o riti senza permesso. Nel tardo pomeriggio un\'ora e mezza fino a Panajachel, sul lago Atitlán.',
      tratte: [
        { da: 'Antigua', a: 'Chichicastenango', km: 105, minuti: 110, mezzo: 'shuttle', nelMioViaggio: 'circa tre ore' },
        { da: 'Chichicastenango', a: 'Panajachel', km: 38, minuti: 40, mezzo: 'shuttle', nelMioViaggio: 'un\'ora e mezza' },
      ],
      luoghi: [
        { nome: 'Mercato di Chichicastenango', gps: [14.94281, -91.11177], orari: 'Giovedì e domenica', nota: 'Arriva a metà mattina, prima dei pullman. Quetzales di piccolo taglio; i prezzi scendono verso sera.', fonti: ['osm'] },
        { nome: 'Chiesa di Santo Tomás', gps: [14.94211, -91.11121], nota: 'Riti k\'iche\' sui gradini: niente foto senza permesso.', fonti: ['osm'] },
        { nome: 'Pascual Abaj e cimitero', gps: [14.93673, -91.11481], nota: 'Santuario sulla collina: si visita con discrezione.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Banchi del mercato', cosa: 'Si mangia in piedi nella parte alimentare', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Panajachel (alloggio non annotato).',
      nota: 'Viaggiare Sicuri chiede di non fotografare persone e bambini nelle zone rurali senza consenso esplicito.',
    },
    {
      numero: 6,
      fino: 8,
      titolo: 'Lago Atitlán: Panajachel, i villaggi, Indian Nose',
      paginaSito: '/destinazioni/guatemala/lago-atitlan',
      racconto:
        'Il lago sta in una caldera con tre vulcani attorno e una decina di villaggi maya diversi tra loro. Panajachel è il nodo dei trasporti, con la Calle Santander, ma fermarsi solo lì è l\'errore più comune. Il giro in lancha tocca San Juan la Laguna con le cooperative tessili, San Marcos con la piattaforma di Cerro Tzankujil, San Pedro con i corsi di spagnolo e i ristoranti economici. L\'ultimo giorno sveglia alle quattro per l\'alba dall\'Indian Nose, se il cielo è sereno, poi Santiago Atitlán con il suo mercato e la casa di Maximón. Dal primo pomeriggio si alza il vento Xocomil: le traversate si fanno al mattino.',
      tratte: [
        { da: 'Panajachel', a: 'San Juan la Laguna', km: 13, minuti: 30, mezzo: 'lancha pubblica', nelMioViaggio: 'dieci-quaranta minuti tra un villaggio e l\'altro' },
        { da: 'San Pedro la Laguna', a: 'Santiago Atitlán', km: 7, minuti: 30, mezzo: 'lancha', nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Panajachel e Calle Santander', gps: [14.74176, -91.15842], nota: 'Sportelli bancari e molo principale. Fai qui il pieno di contanti: nei villaggi gli sportelli sono pochi.', fonti: ['osm'] },
        { nome: 'San Juan la Laguna', gps: [14.7, -91.28333], nota: 'Cooperative di tessitrici con tintura naturale; visite gratuite, acquisto libero.', fonti: ['osm'] },
        { nome: 'San Marcos la Laguna e Cerro Tzankujil', gps: [14.72483, -91.25888], biglietto: 'Piccola tassa d\'ingresso alla riserva', fonti: ['osm'] },
        { nome: 'San Pedro la Laguna', gps: [14.69177, -91.273], fonti: ['osm'] },
        { nome: 'Indian Nose (Rostro Maya)', gps: [14.69921, -91.28988], biglietto: 'Guida locale con prezzo da fissare il giorno prima, più una piccola tassa alla comunità in cima', nota: 'Partenza intorno alle 4 da San Juan o Santa Clara, un\'ora di salita ripida al buio. Solo con cielo sereno.', fonti: ['osm'] },
        { nome: 'Santiago Atitlán', gps: [14.63855, -91.22992], nota: 'Chiesa di Santiago Apóstol. La casa di Maximón cambia ogni anno: si chiede in paese, offerta di pochi quetzales per entrare e fotografare.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Ristoranti di San Pedro', cosa: 'La scelta più ampia ed economica del lago', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Panajachel per comodità; San Juan e San Marcos più tranquille (alloggi non annotati).',
      nota: 'Lance pubbliche ogni 20-30 minuti al mattino, meno nel pomeriggio, tariffa fissa per tratta da chiedere prima di salire; quelle private costano molto di più. Ultima lancha presto: rientro entro le 16-17. A Panajachel c\'è un corrispondente consolare italiano (vedi Emergenze).',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Lanquín e Semuc Champey',
      paginaSito: '/destinazioni/guatemala/semuc-champey',
      racconto:
        'Il trasferimento più lungo del viaggio: 7-9 ore di shuttle da Panajachel all\'Alta Verapaz, con l\'ultimo tratto sterrato verso Lanquín. Il giorno dopo il pick-up, in piedi nel cassone, fino a Semuc Champey: prima la salita di 30-45 minuti al Mirador, poi il bagno nelle piscine turchesi sopra il ponte di roccia dove il Cahabón sparisce. Nel pomeriggio le grotte di K\'anba, con una candela in mano e tratti a nuoto al buio.',
      tratte: [
        { da: 'Panajachel', a: 'Lanquín', km: 282, minuti: 280, mezzo: 'shuttle', nelMioViaggio: '7-9 ore' },
        { da: 'Lanquín', a: 'Semuc Champey', km: 10, minuti: 29, mezzo: 'pick-up', nelMioViaggio: '30-45 minuti' },
      ],
      luoghi: [
        { nome: 'Monumento Natural Semuc Champey', gps: [15.53376, -89.95811], biglietto: '50 GTQ per gli stranieri secondo il CONAP (2023); fonti successive danno cifre più alte', nota: 'Acqua e snack da fuori, dentro non c\'è quasi nulla. Chiude nel tardo pomeriggio.', fonti: ['semuc', 'osm'] },
        { nome: 'Il Mirador', gps: [15.53346, -89.95752], nota: 'Al mattino presto, prima del caldo.', fonti: ['osm'] },
        { nome: 'Grotte di K\'anba', nota: 'Si nuota al buio: niente telefono, documenti in sacca stagna o in alloggio. Da evitare con claustrofobia vera. Spesso abbinate al tubing sul Cahabón.', fonti: [] },
        { nome: 'Lanquín', gps: [15.57498, -89.98076], nota: 'Molti alloggi sono lungo il fiume, raggiungibili in pick-up: avvisa dell\'arrivo.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Comedor di Lanquín e cucina degli hostel', cosa: 'L\'offerta in paese è minima', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lanquín, due notti (alloggio non annotato).',
      nota: 'Sportelli bancari quasi assenti: arriva con i contanti per tutti i giorni. Viaggiare Sicuri chiede cautela nell\'Alta Verapaz e segnala la malaria nel nord del Paese (Petén, Alta Verapaz): repellente e zanzariera, profilassi da valutare con il medico.',
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Flores e Tikal all\'alba',
      paginaSito: '/esperienze/guatemala/alba-tikal',
      racconto:
        'Un altro giorno di strada, 9-12 ore di shuttle fino a Flores, l\'isola sul lago Petén Itzá collegata alla terraferma da una strada rialzata. Il giorno dopo si parte verso le 3 per Tikal: con il biglietto dell\'alba si cammina al buio fino al Tempio IV, con guida. L\'alba spesso è velata, ma il risveglio di scimmie urlatrici e uccelli si sente prima dei pullman. Poi Gran Plaza, Templi I e II, Mundo Perdido, per chilometri sotto la foresta, e rientro a Flores nel primo pomeriggio.',
      tratte: [
        { da: 'Lanquín', a: 'Flores', km: 255, minuti: 302, mezzo: 'shuttle', nelMioViaggio: '9-12 ore' },
        { da: 'Flores', a: 'Tikal', km: 66, minuti: 119, mezzo: 'shuttle', nelMioViaggio: '45 minuti-un\'ora' },
      ],
      luoghi: [
        { nome: 'Parque Nacional Tikal', gps: [17.22222, -89.62417], orari: 'Biglietto dell\'alba: ingresso dalle 4:00 alle 6:00, con guida autorizzata', biglietto: '150 GTQ di ingresso giornaliero per gli stranieri più 100 GTQ per l\'alba: 250 GTQ. Il biglietto dell\'alba vale solo con l\'ingresso dello stesso giorno. Vendita anche online (boletos.culturaguate.com).', nota: 'Acqua in abbondanza, repellente, scarpe chiuse. Non si danno da mangiare coati e scimmie.', fonti: ['tikal', 'osm'] },
        { nome: 'Tempio IV', gps: [17.22369, -89.62991], nota: 'Il più alto del sito, il punto dell\'alba.', fonti: ['osm'] },
        { nome: 'Isola di Flores', gps: [16.93333, -89.88333], nota: 'Sportelli bancari e agenzie per Tikal; il lungolago al tramonto per cena.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pesce bianco del Petén Itzá', cosa: 'Sul lungolago di Flores', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Isola di Flores, due notti (alloggio non annotato).',
      nota: 'Sullo shuttle documenti, soldi e oggetti di valore sempre con sé: si raccontano bagagli lasciati sul tetto senza sorveglianza.',
      costiNoti: ['Tikal con alba 250 GTQ, circa 30 €'],
    },
    {
      numero: 13,
      titolo: 'La frontiera di Melchor de Mencos e San Ignacio',
      paginaSito: '/destinazioni/belize/san-ignacio-cayo',
      racconto:
        'Ultimo giorno in Guatemala. Shuttle o colectivo fino alla frontiera di Melchor de Mencos, poi a piedi tra i due controlli. È il punto in cui tenere la guardia più alta: cambiavalute non ufficiali e tassisti che giurano che la fermata dei colectivos sia lontana. Si cambia solo agli sportelli ufficiali e si prendono i taxi colectivo con targa verde per San Ignacio, in Belize. Primo impatto con l\'inglese e con i prezzi più alti.',
      tratte: [
        { da: 'Flores', a: 'Melchor de Mencos (frontiera)', km: 96, minuti: 172, mezzo: 'shuttle o colectivo', nelMioViaggio: 'circa due ore' },
        { da: 'Frontiera', a: 'San Ignacio', km: 17, minuti: 25, mezzo: 'taxi colectivo', nelMioViaggio: 'circa un quarto d\'ora' },
      ],
      luoghi: [
        { nome: 'Frontiera Melchor de Mencos-Benque Viejo', gps: [17.0675, -89.1525], orari: 'Nel viaggio indicata aperta tutti i giorni 6:00-22:00', nota: 'In uscita dal Guatemala si compila la dichiarazione online del viaggiatore (SAT). In Belize si entra con passaporto valido sei mesi, fino a 30 giorni senza visto; possono chiedere il biglietto di uscita e i mezzi per il soggiorno.', fonti: ['vs-gtm', 'vs-blz', 'sat-gt'] },
        { nome: 'San Ignacio', gps: [17.1586, -89.0697], nota: 'Centro compatto con mercato, ristoranti lungo Burns Avenue e agenzie del distretto del Cayo.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'San Ignacio, tre notti (alloggio non annotato).',
      nota: 'Viaggiare Sicuri chiede cautela nel Petén verso la frontiera con il Belize e sconsiglia le zone a ridosso del confine sul lato beliziano: si passa, non ci si ferma. Arriva con pochi quetzales avanzati: conviene cambiarli solo per piccole cifre. Il tour ATM si prenota con almeno un giorno di anticipo.',
    },
    {
      numero: 14,
      fino: 15,
      titolo: 'La grotta ATM, Xunantunich e Mountain Pine Ridge',
      paginaSito: '/esperienze/belize/grotta-atm',
      racconto:
        'La grotta ATM, Actun Tunichil Muknal: camminata nella giungla con tre guadi, poi si entra a nuoto in un fiume sotterraneo e si prosegue per ore nell\'acqua fredda. Nella camera superiore si cammina in calzini tra ceramiche e resti umani lasciati dai maya, compresa la «Crystal Maiden». Niente foto: telefoni e fotocamere sono vietati. Il giorno dopo è più leggero: Xunantunich, oltre il fiume Mopan con un piccolo traghetto a mano, e nel pomeriggio le pozze di Rio On nella Mountain Pine Ridge.',
      tratte: [
        { da: 'San Ignacio', a: 'Parcheggio della grotta ATM', km: 39, minuti: 76, nelMioViaggio: 'circa un\'ora' },
        { da: 'San Ignacio', a: 'Xunantunich', km: 12, minuti: 17 },
        { da: 'San Ignacio', a: 'Rio On Pools', km: 40, minuti: 63 },
      ],
      luoghi: [
        { nome: 'Actun Tunichil Muknal (ATM)', gps: [17.13, -88.8658], orari: '8:00-17:00', biglietto: 'Ingresso NICH 60 $ per i non residenti (regolamento 2025; da verificare se USD o BZD); tour di giornata con guida, pranzo e attrezzatura oltre i 100 USD', nota: 'Solo con guide autorizzate e gruppi limitati: prenota prima. Scarpe chiuse da bagnare, calzini per la camera superiore, vestiti asciutti sul pulmino.', fonti: ['nich', 'osm'] },
        { nome: 'Xunantunich', gps: [17.0891, -89.1414], biglietto: 'Traghetto gratuito; ingresso di pochi dollari, di solito in contanti', nota: 'Dalla piramide di El Castillo si vede il Guatemala. Meglio al mattino.', fonti: ['osm'] },
        { nome: 'Rio On Pools e Mountain Pine Ridge', gps: [16.9896, -88.9782], nota: 'Strade sterrate: tour organizzato o auto alta; dopo forti piogge chiedi in agenzia.', fonti: ['osm'] },
        { nome: 'Caracol', gps: [16.7612, -89.1185], nota: 'Facoltativo: il sito maya più grande del Belize, una giornata intera a parte con tour.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Mercato di San Ignacio', cosa: 'Il sabato mattina, tra i posti più economici del Belize per mangiare', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'San Ignacio.',
      costiNoti: ['Tour ATM: oltre 100 USD a persona'],
    },
    {
      numero: 16,
      fino: 17,
      titolo: 'Placencia e Laughing Bird Caye',
      paginaSito: '/destinazioni/belize/placencia-hopkins',
      racconto:
        'Dalla Hummingbird Highway alla Southern Highway, 4-5 ore fino a Placencia, una penisola di sabbia attraversata a piedi dalla Sidewalk: è il primo posto del viaggio con la spiaggia caraibica da cartolina. Il giorno dopo la gita in barca a Laughing Bird Caye, isola-parco nazionale con reef vicini, snorkeling e pranzo. Tra marzo e giugno, attorno alla luna piena, a Gladden Spit c\'è la possibilità, mai garantita, degli squali balena.',
      tratte: [
        { da: 'San Ignacio', a: 'Placencia', km: 188, minuti: 228, mezzo: 'shuttle', nelMioViaggio: '4-5 ore, di più in bus con cambio a Dangriga' },
        { da: 'Placencia', a: 'Laughing Bird Caye', km: 20, minuti: 60, mezzo: 'barca', nelMioViaggio: 'circa un\'ora di navigazione' },
      ],
      luoghi: [
        { nome: 'Placencia Sidewalk', gps: [16.5156, -88.3672], nota: 'Il villaggio si gira a piedi o in bici. In alta stagione (dicembre-aprile) alloggi da prenotare.', fonti: ['osm'] },
        { nome: 'Laughing Bird Caye National Park', gps: [16.4438, -88.1964], nota: 'Giornata con pranzo e attrezzatura; chiedi se la tassa del parco è inclusa. Non si tocca il corallo, crema che non lo danneggia.', fonti: ['osm'] },
        { nome: 'Cockscomb Basin Wildlife Sanctuary', gps: [16.7801, -88.4574], nota: 'Facoltativo: la riserva dei giaguari, mezza giornata di trekking, ingresso all\'arrivo.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pesce alla griglia e ceviche di conch', cosa: 'Sulla Sidewalk; le vie interne costano meno del fronte spiaggia', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Placencia village, vicino alla Sidewalk (alloggio non annotato).',
      nota: 'Al tramonto in spiaggia ci sono i pappataci: repellente e maniche lunghe. Il corrispondente consolare italiano per il Belize è a Placencia (vedi Emergenze). Voli interni da Belize City in circa mezz\'ora.',
    },
    {
      numero: 18,
      titolo: 'Hopkins e la cultura garifuna',
      paginaSito: '/destinazioni/belize/placencia-hopkins',
      racconto:
        'Meno di un\'ora e mezza fino a Hopkins, villaggio garifuna sulla costa: lingua, musica e danza garifuna sono patrimonio UNESCO. Una lezione di tamburo con un maestro del villaggio, l\'hudut (pesce nel latte di cocco con purè di platano verde) in un ristorante di famiglia, e per il resto spiaggia e bici. È il giorno pensato per rallentare.',
      tratte: [
        { da: 'Placencia', a: 'Hopkins', km: 65, minuti: 88, nelMioViaggio: 'circa un\'ora' },
      ],
      luoghi: [
        { nome: 'Hopkins', gps: [16.8604, -88.2845], nota: 'Lezioni di tamburo da prenotare nel villaggio, un\'ora o poco più, prezzo da concordare. Bici spesso gratuite negli alloggi.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Hudut garifuna', cosa: 'Nei ristoranti di famiglia, a volte da ordinare il giorno prima', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hopkins (alloggio non annotato).',
    },
    {
      numero: 19,
      fino: 20,
      titolo: 'Caye Caulker: Hol Chan e Shark Ray Alley',
      paginaSito: '/destinazioni/belize/caye-caulker',
      racconto:
        'Tre ore fino a Belize City, taxi diretto al terminal e water taxi per Caye Caulker, circa 45 minuti. Sull\'isola niente auto, solo golf cart e bici, e il motto Go Slow. Il giorno dopo l\'uscita in barca a Hol Chan, dove la barriera si apre e si concentrano pesci, tartarughe e barracuda, e a Shark Ray Alley, in acqua a un metro da squali nutrice e razze. La costa dell\'isola è mangrovie e pontili, non spiaggia: il mare si fa al largo, o al The Split al tramonto.',
      tratte: [
        { da: 'Hopkins', a: 'Belize City', km: 133, minuti: 149, nelMioViaggio: 'circa tre ore' },
        { da: 'Belize City', a: 'Caye Caulker', km: 33, minuti: 45, mezzo: 'water taxi', nelMioViaggio: 'circa 45 minuti' },
      ],
      luoghi: [
        { nome: 'Hol Chan Marine Reserve e Shark Ray Alley', gps: [17.8628, -87.9772], biglietto: 'Tassa della riserva intorno ai 15 USD, in revisione nel 2026: chiedi all\'agenzia se è inclusa', nota: 'Corrente sostenuta nel canale. Scegli operatori che non danno da mangiare a squali e razze.', fonti: ['holchan', 'osm'] },
        { nome: 'The Split', gps: [17.7496, -88.0239], nota: 'Il canale aperto da un uragano: bagno e tramonto; ingresso libero, si paga solo al bar.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Aragosta e ceviche di conch', cosa: 'Aragosta in stagione da metà giugno a febbraio', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Caye Caulker, due notti (alloggio non annotato). Sull\'isola quasi tutto si paga in contanti e gli sportelli sono pochi.',
      nota: 'Viaggiare Sicuri segnala criminalità comune soprattutto a Belize City e Dangriga: a Belize City solo taxi tra bus e terminal, niente giri a piedi con i bagagli. Sul water taxi lo zaino in sacca impermeabile.',
    },
    {
      numero: 21,
      fino: 22,
      titolo: 'Ambergris Caye, il Blue Hole e Belize City',
      paginaSito: '/destinazioni/belize/ambergris-caye',
      racconto:
        'Mezz\'ora di water taxi fino a San Pedro, su Ambergris Caye, l\'isola più grande e sviluppata. È il giorno del Great Blue Hole: l\'immersione (tre tuffi, 300-400 USD, brevetto avanzato spesso richiesto) mostra un muro blu con poco pesce, mentre il cerchio della foto famosa si vede solo dall\'alto, con un volo panoramico che costa molto meno. In alternativa Secret Beach, acqua bassissima. La mattina dopo un ultimo bagno, poi il volo di un quarto d\'ora o il water taxi per Belize City e la notte vicino all\'aeroporto.',
      tratte: [
        { da: 'Caye Caulker', a: 'San Pedro (Ambergris Caye)', km: 20, minuti: 30, mezzo: 'water taxi' },
        { da: 'San Pedro', a: 'Belize City', km: 58, minuti: 15, mezzo: 'volo Tropic Air o Maya Island Air', nelMioViaggio: 'in water taxi circa un\'ora e mezza' },
        { da: 'Belize City', a: 'Aeroporto Philip S. W. Goldson (BZE)', km: 18, minuti: 24 },
      ],
      luoghi: [
        { nome: 'Great Blue Hole', gps: [17.3153, -87.5344], nota: 'Volo panoramico da San Pedro o Caye Caulker; l\'immersione solo con brevetto adeguato e prenotazione.', fonti: ['osm'] },
        { nome: 'Secret Beach', gps: [17.9731, -87.972], nota: 'Strada sterrata, piena di pozzanghere dopo la pioggia: golf cart con calma, serve la patente.', fonti: ['osm'] },
        { nome: 'Centro di San Pedro', gps: [17.9214, -87.9611], nota: 'Mercato serale e chioschi di pesce più economici del fronte mare.', fonti: ['osm'] },
        { nome: 'Aeroporto Philip S. W. Goldson (BZE)', gps: [17.5391, -88.3082], nota: 'Prima dell\'arrivo e della partenza si compila il modulo digitale di immigrazione e dogana. Tassa di uscita di solito già nel biglietto.', fonti: ['vs-blz', 'bz-forms'] },
      ],
      mangiare: [],
      dormire: 'San Pedro, poi una notte vicino all\'aeroporto di Belize City, da prenotare prima: la zona ha poca scelta.',
      costiNoti: ['Immersione al Blue Hole 300-400 USD'],
    },
    {
      numero: 23,
      fino: 24,
      titolo: 'Volo per Panamá City: il Casco Viejo e il Canale',
      paginaSito: '/destinazioni/panama/panama-city',
      racconto:
        'Copa Airlines collega Belize City a Panamá-Tocumen senza scalo in circa 2 ore e mezza, solo due volte alla settimana: le date della cerniera vanno incastrate su quei voli, oppure si passa da San Salvador o Città del Guatemala. A Panamá l\'orologio va avanti di un\'ora e si paga in dollari. Il giorno dopo le chiuse di Miraflores, all\'ora di un transito: una portacontainer che entra con pochi centimetri per lato giustifica la deviazione. Nel pomeriggio le rovine di Panamá Viejo e il Casco Viejo, con un ceviche in bicchiere al Mercado de Mariscos.',
      tratte: [
        { da: 'Belize City (BZE)', a: 'Panamá-Tocumen (PTY)', km: 1600, minuti: 150, mezzo: 'volo Copa Airlines' },
        { da: 'Tocumen', a: 'Casco Viejo', km: 27, minuti: 30, mezzo: 'taxi, Uber o metro', nelMioViaggio: '30-45 minuti, di più la sera' },
        { da: 'Casco Viejo', a: 'Chiuse di Miraflores', km: 11, minuti: 18 },
        { da: 'Casco Viejo', a: 'Panamá Viejo', km: 10, minuti: 12 },
      ],
      luoghi: [
        { nome: 'Aeroporto di Tocumen (PTY)', gps: [9.0714, -79.3835], nota: 'Si compila la dichiarazione doganale online. Ingresso senza visto fino a 90 giorni, con passaporto valido almeno 90 giorni e biglietto di uscita. Metro linea 2 dall\'aeroporto con la tessera ricaricabile, Uber circa 15-25 $ fino al Casco, taxi ufficiale circa 30 $ concordato al banco.', fonti: ['vs-pan', 'ana-pa', 'osm'] },
        { nome: 'Centro visitatori di Miraflores', gps: [8.9957, -79.5905], orari: 'Tutti i giorni dalle 8 (chiusura alle 17 o 18, da verificare)', biglietto: '17,22 USD per gli adulti non residenti', web: 'visitcanaldepanama.com', nota: 'Terrazze, museo del canale. Controlla gli orari di transito il giorno stesso.', fonti: ['miraflores', 'osm'] },
        { nome: 'Panamá Viejo', gps: [9.0072, -79.4884], nota: 'La città distrutta dai pirati nel 1671; biglietto separato, chiuso un giorno a settimana.', fonti: ['osm'] },
        { nome: 'Casco Viejo', gps: [8.9525, -79.5347], nota: 'Le zone ristrutturate si girano anche la sera; i quartieri vicini (El Chorrillo, Curundú) no.', fonti: ['vs-pan', 'osm'] },
        { nome: 'Mercado de Mariscos', gps: [8.9583, -79.539], nota: 'Ceviche in bicchiere per un paio di dollari, a pochi minuti a piedi dal Casco.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Mercado de Mariscos', cosa: 'Ceviche, pranzo', stato: 'non-provato', fonti: [] },
        { nome: 'Rooftop del Casco Viejo', cosa: 'Cena la prima sera', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Casco Viejo, Panamá City (alloggio non annotato).',
      nota: 'Panamá è UTC-5: 6 ore indietro rispetto all\'Italia d\'inverno, 7 con l\'ora legale italiana. Taxi o Uber tra un punto e l\'altro nelle ore calde. Per San Blas la partenza è prima dell\'alba: il bagaglio grande resta in città.',
    },
    {
      numero: 25,
      fino: 26,
      titolo: 'San Blas, Guna Yala',
      paginaSito: '/destinazioni/panama/san-blas',
      racconto:
        'Sveglia verso le 5 per 2 ore e mezza-3 ore di 4x4 su una strada di montagna ripida fino al porto di Cartí, con un posto di controllo dove si mostra il passaporto, poi la barca per le isole. È territorio indigeno autogovernato dal popolo guna: cabañas essenziali gestite dalle famiglie, elettricità a orario, acqua dolce razionata, pasti inclusi. Il giorno pieno è in barca tra Isla Perro con il suo relitto, Isla Aguja, i Cayos Holandeses e le piscine naturali in mare aperto. Le mole, i tessuti cuciti a mano, si comprano dalle donne che le fanno.',
      tratte: [
        { da: 'Panamá City', a: 'Porto di Cartí', km: 117, minuti: 122, mezzo: '4x4', nelMioViaggio: '2 ore e mezza-3 ore' },
      ],
      luoghi: [
        { nome: 'Comarca Guna Yala (San Blas)', biglietto: 'Tassa comunitaria per gli stranieri intorno ai 20 USD, più 2-5 USD al porto e a volte un supplemento per isola: solo contanti', nota: 'Niente bancomat né carte su tutto l\'arcipelago. Foto a persone e case solo dopo aver chiesto; non si portano via cocchi o oggetti naturali. Immersioni con bombole vietate dai Sailas: solo snorkeling.', fonti: ['gunayala'] },
        { nome: 'Isla Perro e il relitto', gps: [9.5582, -78.8761], nota: 'Snorkeling sul relitto a pochi metri dalla riva.', fonti: ['osm'] },
        { nome: 'Cayos Limones', gps: [9.5667, -78.861], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pasti in cabaña', cosa: 'Pesce e aragosta in stagione, inclusi nel pacchetto', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Cabaña gestita da una famiglia guna, pacchetto da prenotare con un\'agenzia di Panamá City (isola e famiglia non annotate).',
      nota: 'Le autorità panamensi raccomandano il vaccino contro la febbre gialla a chi visita la Comarca Guna Yala: parlane con il centro vaccinale. Il Congresso Guna può sospendere trasporti e turismo con vento forte e mare grosso. Sulla barca ci si bagna: sacca stagna.',
    },
    {
      numero: 27,
      fino: 29,
      titolo: 'Boquete: caffè, Sendero Los Quetzales e Volcán Barú',
      paginaSito: '/destinazioni/panama/boquete',
      racconto:
        'Rientro in barca e 4x4 fino a Panamá City, poi il volo Air Panama da Albrook a David, circa un\'ora, e 40 minuti fino a Boquete. Dopo le isole si dorme con la finestra aperta. Il primo giorno pieno una finca di caffè con il Geisha, e per chi cammina il Sendero Los Quetzales con una guida locale. Verso mezzanotte la partenza per il Volcán Barú: dalla vetta, con il cielo limpido, si vedono insieme il Pacifico e il Mar dei Caraibi. Discesa e riposo.',
      tratte: [
        { da: 'Porto di Cartí', a: 'Aeroporto di Albrook', km: 118, minuti: 124, mezzo: '4x4' },
        { da: 'Albrook', a: 'David', km: 350, minuti: 60, mezzo: 'volo Air Panama' },
        { da: 'David', a: 'Boquete', km: 41, minuti: 48, mezzo: 'bus o taxi', nelMioViaggio: 'circa 40 minuti' },
      ],
      luoghi: [
        { nome: 'Fincas di caffè di Boquete', biglietto: 'Tour di 2-3 ore circa 35-45 USD, con prenotazione', fonti: [] },
        { nome: 'Sendero Los Quetzales', gps: [8.8465, -82.4897], nota: 'Più facile in discesa con un trasporto fino all\'inizio. Pioggia frequente nel pomeriggio.', fonti: ['osm'] },
        { nome: 'Volcán Barú (3.475 m)', gps: [8.8089, -82.5424], biglietto: 'Registrazione e piccola tassa all\'ingresso del parco', nota: 'Circa 13 km di pista per lato: 5-6 ore di salita, 4 di discesa, oppure 4x4 con guida fino a vicino alla vetta. Vento e quasi zero gradi prima dell\'alba: strati termici, frontale potente, 3 litri d\'acqua. Avvisa l\'alloggio dell\'orario di rientro.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Caffetterie di Boquete', cosa: 'Caffè tostato in loco, Geisha compreso', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Boquete paese, tre notti (alloggio non annotato).',
      nota: 'I voli interni partono da Albrook, in città, non da Tocumen: lascia qualche ora di margine dopo il rientro da San Blas. Il Barú con guida o 4x4 si prenota il giorno prima.',
    },
    {
      numero: 30,
      fino: 32,
      titolo: 'Bocas del Toro e il rientro',
      paginaSito: '/destinazioni/panama/bocas-del-toro',
      racconto:
        'Da Boquete si attraversa la Cordigliera fino ad Almirante e si prende il water taxi per Bocas Town, su Isla Colón: palafitte, ostelli, bar sull\'acqua. Il giorno dopo il giro in barca: Cayo Zapatilla, Starfish Beach con le stelle marine in un metro d\'acqua, snorkeling a Cayo Coral e, mare permettendo, i delfini. L\'ultima mattina un giro al mercato del pesce o un\'onda a Playa Bluff, poi il volo per Panamá City.',
      tratte: [
        { da: 'Boquete', a: 'Almirante', km: 152, minuti: 201, mezzo: 'shuttle', nelMioViaggio: 'alcune ore, water taxi spesso incluso' },
        { da: 'Almirante', a: 'Bocas Town', km: 12, minuti: 30, mezzo: 'water taxi' },
        { da: 'Bocas del Toro', a: 'Panamá-Albrook', km: 430, minuti: 60, mezzo: 'volo Air Panama' },
        { da: 'Albrook', a: 'Tocumen', km: 29, minuti: 28, mezzo: 'taxi', nelMioViaggio: '30-60 minuti con il traffico' },
      ],
      luoghi: [
        { nome: 'Bocas Town, Isla Colón', gps: [9.3386, -82.2404], nota: 'Sportelli bancari ci sono, ma conviene arrivare con contanti. Gli alloggi sull\'acqua sono i più piacevoli e i più rumorosi.', fonti: ['osm'] },
        { nome: 'Cayo Zapatilla', gps: [9.2655, -82.0552], biglietto: 'Tassa del parco marino di Isla Bastimentos circa 10 USD in contanti, se non è inclusa; tour di giornata circa 50-55 USD, pranzo a parte', nota: 'Le uscite verso i cayos più esterni si cancellano con il mare mosso: tieni un giorno di margine.', fonti: ['osm'] },
        { nome: 'Starfish Beach', gps: [9.4048, -82.3255], nota: 'Le stelle marine non si tolgono dall\'acqua.', fonti: ['osm'] },
        { nome: 'Playa Bluff', gps: [9.3991, -82.2453], nota: 'Spiaggia delle onde: correnti forti, bagno solo con mare calmo.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cucina caraibica a Bocas Town', cosa: 'Pesce e pollo al cocco, patacones', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Bocas Town, due notti (alloggio non annotato).',
      nota: 'Sulla sabbia ci sono i chitre, moscerini che pungono senza farsi sentire: repellente vero. Bocas ha un microclima suo, spesso più soleggiato a settembre-ottobre e febbraio-marzo. In uscita da Panamá la tassa d\'imbarco di 40 USD di solito è nel biglietto. Lascia un giorno di margine prima del volo intercontinentale.',
    },
  ],
  mappa: {
    percorso: ['Antigua', 'Chichicastenango', 'Lago Atitlán', 'Lanquín', 'Flores', 'Tikal', 'Flores', 'San Ignacio', 'Placencia', 'Hopkins', 'Belize City', 'Caye Caulker', 'Ambergris Caye', 'Belize City'],
    ritorno: ['Belize City', 'Panamá City', 'San Blas', 'Panamá City', 'Boquete', 'Bocas del Toro', 'Panamá City'],
    legenda: 'Linea piena: la Parte 1, via terra tra Guatemala e Belize. Tratteggio: il volo Belize City-Panamá City e la Parte 2 a Panamá, con i voli interni per David e da Bocas del Toro.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap). Shuttle e strade sterrate di Alta Verapaz e Petén allungano quasi sempre i tempi: tra parentesi quelli indicati nel viaggio. Le tratte in barca e in aereo sono stime.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti, Paese per Paese',
      righe: [
        { voce: 'Guatemala', valore: 'Passaporto con almeno sei mesi di validità; senza visto fino a 90 giorni. Dichiarazione online del viaggiatore (SAT) obbligatoria sia in entrata sia in uscita. Oltre 10.000 USD in contanti vanno dichiarati: controlli severi e pene pesanti. In uscita, oltre alla tassa nel biglietto, 20 GTQ in aeroporto.', fonti: ['vs-gtm', 'sat-gt'] },
        { voce: 'Belize', valore: 'Passaporto con almeno sei mesi di validità; senza visto fino a 30 giorni, con biglietto di uscita e mezzi per il soggiorno. All\'aeroporto Philip Goldson si compila il modulo digitale di immigrazione e dogana.', fonti: ['vs-blz', 'bz-forms'] },
        { voce: 'Panamá', valore: 'Passaporto con almeno 90 giorni di validità; senza visto fino a 90 giorni, con biglietto di uscita (anche verso un altro Paese). Dichiarazione doganale online. Tassa d\'imbarco in uscita 40 USD, di solito nel biglietto.', fonti: ['vs-pan', 'ana-pa'] },
        { voce: 'Febbre gialla', valore: 'Nessuno dei tre la chiede a chi arriva dall\'Italia. Panamá la raccomanda a chi visita la Comarca Guna Yala (San Blas) e il Darién: senti il centro vaccinale.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'Registra il viaggio e attiva le notifiche dell\'app Viaggiare Sicuri per tutti e tre i Paesi.', fonti: ['dsnm'] },
        { voce: 'Assicurazione', valore: 'Indispensabile: in Guatemala la sanità pubblica è tra le più precarie della regione, in Belize le strutture sono poche, a Panamá si paga subito. Polizza con spese mediche e rimpatrio.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Tre valute',
      righe: [
        { voce: 'Guatemala', valore: 'Quetzal (GTQ): il 2 dicembre 2026 1 € valeva circa 8,31 GTQ. Gli euro si cambiano con difficoltà: dollari USA o prelievi. Contanti per lance, tuk tuk, mercati e shuttle.', fonti: ['vs-gtm', 'cambio-gtq'] },
        { voce: 'Belize', valore: 'Dollaro del Belize (BZD), fisso a 2 per 1 dollaro USA: 1 € ≈ 2,17 BZD. Si paga anche in USD, con il resto in BZD.', fonti: ['cambio-usd'] },
        { voce: 'Panamá', valore: 'Dollaro USA (il balboa esiste solo in monete, alla pari). Porta banconote da 20 e 50: quelle da 100 sono accettate con difficoltà. Le banche quasi non cambiano euro.', fonti: ['vs-pan'] },
        { voce: 'San Blas', valore: 'Solo contanti in dollari: niente bancomat né carte su tutte le isole.', fonti: ['gunayala'] },
        { voce: 'Cambio per strada', valore: 'Mai, nemmeno alla frontiera di Melchor de Mencos: solo sportelli ufficiali, banche o hotel.', fonti: ['vs-blz'] },
      ],
    },
    {
      titolo: 'Due fusi, telefono, corrente',
      righe: [
        { voce: 'Guatemala e Belize', valore: 'UTC-6 tutto l\'anno: 7 ore indietro rispetto all\'Italia d\'inverno, 8 con l\'ora legale italiana (nel 2027 dal 28 marzo al 31 ottobre).', fonti: ['vs-gtm', 'vs-blz'] },
        { voce: 'Panamá', valore: 'UTC-5: 6 ore indietro rispetto all\'Italia d\'inverno, 7 con l\'ora legale. Il volo da Belize City fa perdere un\'ora.', fonti: ['vs-pan'] },
        { voce: 'SIM', valore: 'Tigo o Claro in Guatemala, Digi o Smart in Belize, Tigo, Claro, Digicel o +Móvil a Panamá. Un\'eSIM regionale evita di registrare una SIM a ogni confine. Poco o nessun segnale a San Blas.', fonti: ['vs-gtm', 'vs-pan'] },
        { voce: 'Prefissi', valore: 'Guatemala +502, Belize +501, Panamá +507; per l\'Italia 0039.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Corrente', valore: '110-120 V, prese di tipo A e B in tutti e tre i Paesi: un solo adattatore per tutto il viaggio.', fonti: ['vs-pan'] },
      ],
    },
    {
      titolo: 'Frontiere e voli',
      righe: [
        { voce: 'Melchor de Mencos', valore: 'L\'unico passaggio via terra del viaggio, Guatemala-Belize. Uscita con la dichiarazione SAT, poi a piedi al controllo beliziano; taxi colectivo con targa verde per San Ignacio.', fonti: ['sat-gt'] },
        { voce: 'Belize City-Panamá', valore: 'Copa Airlines vola senza scalo BZE-PTY due volte alla settimana (nel viaggio martedì e venerdì): verifica i giorni prima di fissare le date. In alternativa uno scalo a San Salvador o Città del Guatemala.', fonti: ['copa'] },
        { voce: 'Voli interni', valore: 'Belize: Tropic Air e Maya Island Air. Panamá: Air Panama da Albrook, l\'aeroporto in città; Copa e i voli internazionali da Tocumen.', fonti: ['vs-pan'] },
        { voce: 'Strade', valore: 'Shuttle turistici di giorno, mai trasferimenti notturni. Viaggiare Sicuri segnala assalti armati a veicoli anche sulla Ruta al Pacífico e la Ruta Nacional 14 in Guatemala, e a Panamá sconsiglia i bus interurbani fuori da Metro e Metrobus.', fonti: ['vs-gtm', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Stagione secca', valore: 'Da dicembre ad aprile per quasi tutte le tappe. In Guatemala piove da giugno a novembre; in Belize i cicloni sono più frequenti da giugno a novembre; a Panamá la stagione umida va da fine aprile a fine dicembre, più forte a ottobre-novembre.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'In quota', valore: 'Acatenango e Barú vicino allo zero di notte; Antigua fresca a dicembre-gennaio.', fonti: ['vs-gtm'] },
        { voce: 'Bocas del Toro', valore: 'Microclima a sé, spesso più soleggiato a settembre-ottobre e febbraio-marzo.' },
        { voce: 'Feste', valore: 'Semana Santa di Antigua (marzo-aprile) con prezzi e folla alle stelle; Garifuna Settlement Day il 19 novembre in Belize; Carnevale di Panamá a febbraio o marzo.' },
      ],
    },
    {
      titolo: 'Sicurezza',
      righe: [
        { voce: 'Guatemala', valore: 'Criminalità diffusa nella capitale e nelle città. Evitare le zone di confine con il Messico; cautela in Alta Verapaz, Izabal e nel Petén verso Messico e Belize. Elezioni generali nel 2027: niente assembramenti. In caso di rapina non reagire.', fonti: ['vs-gtm'] },
        { voce: 'Polizia turistica', valore: 'PROATUR, assistenza ai turisti: 1500 dal Guatemala o +502 2290 2810.', fonti: ['vs-gtm', 'gt-numeri'] },
        { voce: 'Belize', valore: 'Criminalità comune soprattutto a Belize City e Dangriga; fortemente sconsigliate le zone a ridosso del confine con il Guatemala, dove ci sono stati scontri a fuoco.', fonti: ['vs-blz'] },
        { voce: 'Panamá', valore: 'Evitare i quartieri popolari della capitale (Curundú, El Chorrillo, San Miguelito) e la città di Colón; il Darién orientale è sconsigliato. A volte ci sono coprifuoco locali: informati.', fonti: ['vs-pan'] },
        { voce: 'Taxi', valore: 'In Guatemala Uber o app tracciate; in Belize e a Panamá solo taxi autorizzati o radiotaxi.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        { voce: 'Zanzare', valore: 'Dengue in tutta la regione; malaria nel nord del Guatemala (Petén, Alta Verapaz) e in Belize. Il 16/11/2026 Panamá ha dichiarato un\'allerta malaria nazionale, anche nella capitale. Repellente, maniche lunghe, zanzariere; profilassi da valutare con il medico.', fonti: ['vs-gtm', 'vs-blz', 'vs-pan'] },
        { voce: 'Vaccini', valore: 'Epatite A e B consigliate dai centri vaccinali; febbre gialla per San Blas (raccomandata dalle autorità panamensi).', fonti: ['vs-gtm', 'vs-pan'] },
        { voce: 'Acqua', valore: 'In bottiglia in Guatemala e Belize, niente ghiaccio di dubbia provenienza. A Panamá City l\'acqua del rubinetto è potabile, ma Viaggiare Sicuri consiglia comunque quella in bottiglia.', fonti: ['vs-gtm', 'vs-pan'] },
      ],
    },
    {
      titolo: 'Galateo e buone regole',
      righe: [
        { voce: 'Guide certificate', valore: 'Per Acatenango, grotta ATM e San Blas: non sono formalità, sono sicurezza e regole locali.' },
        { voce: 'Foto', valore: 'Persone, riti maya e case guna solo con il permesso.' },
        { voce: 'Mercati', valore: 'Si contratta con garbo; sulle mole guna, che richiedono settimane di lavoro, contrattare troppo è scortese.' },
        { voce: 'Mare', valore: 'Non si tocca il corallo, non si danno da mangiare squali e razze, le stelle marine restano in acqua.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Solo Parte 1', valore: 'Ventidue giorni tra Guatemala e Belize sono un viaggio compiuto: si rientra da Belize City o da Città del Guatemala.' },
        { voce: 'Solo Parte 2', valore: 'I dieci giorni di Panamá funzionano anche da soli, con arrivo e partenza da Tocumen.' },
        { voce: 'Caracol e Cockscomb', valore: 'Due giornate in più nel Cayo e sulla costa sud per chi ha tempo.' },
        { voce: 'Squali balena', valore: 'A Gladden Spit tra marzo e giugno, attorno alla luna piena, con operatori autorizzati: un\'aggiunta, non un obiettivo.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Guatemala: polizia (PNC)', valore: '110', fonti: ['gt-numeri'] },
      { voce: 'Guatemala: pompieri e ambulanze', valore: '122 · 123', fonti: ['gt-numeri'] },
      { voce: 'Guatemala: PROATUR, assistenza ai turisti', valore: '1500 · +502 2290 2810', fonti: ['vs-gtm', 'gt-numeri'] },
      { voce: 'Belize: emergenze', valore: '911', fonti: ['vs-blz'] },
      { voce: 'Panamá: emergenze', valore: '911 · polizia 104 · ambulanze 107', fonti: ['vs-pan'] },
      { voce: 'Panamá: polizia turistica', valore: '+507 511 6511', fonti: ['vs-pan'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia a Città del Guatemala', cosa: 'Competente per il Guatemala', indirizzo: '12 Calle 6-49, Zona 14, Città del Guatemala', telefono: '+502 2213 3000 · emergenze +502 5205 9079 · consolato.guatemala@esteri.it', web: 'ambguatemala.esteri.it', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { nome: 'Corrispondente consolare a Panajachel', cosa: 'Lago Atitlán', indirizzo: 'Calle Principal 6-39, Zona 1, Barrio Norte, Panajachel', telefono: '+502 4061 9306', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { nome: 'Corrispondente consolare per Alta e Baja Verapaz', cosa: 'Zona di Cobán e Lanquín', indirizzo: '2a Calle 2-93, Zona 7, Colonia Santo Domingo, Alta Verapaz', telefono: '+502 4739 6060', stato: 'ufficiale', fonti: ['vs-gtm'] },
      { ...ambasciataMessico, cosa: 'Competente anche per il Belize, dove non c\'è un\'ambasciata d\'Italia.', fonti: ['vs-blz'] },
      { nome: 'Corrispondente consolare in Belize', cosa: 'A Placencia, sud del Belize', telefono: '+501 610 0488', stato: 'ufficiale', fonti: ['vs-blz'] },
      { nome: 'Ambasciata d\'Italia a Panamá', cosa: 'Competente per Panamá; telefono fisso lunedì-venerdì 8-15:30, fuori orario il cellulare di reperibilità', indirizzo: 'P.H. Plaza 58, uffici 601-603, Calle 58 Este e Avenida Ricardo Arango, Obarrio, Ciudad de Panamá', telefono: '+507 225 8948 · reperibilità +507 6942 7852 · ambpana.mail@esteri.it', web: 'ambpanama.esteri.it', stato: 'ufficiale', fonti: ['vs-pan'] },
    ],
    ospedali: [
      { nome: 'Hospital Privado Hermano Pedro', cosa: 'Antigua, privato', indirizzo: 'Avenida La Recolección 4, Antigua Guatemala', telefono: '+502 7790 2000', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'Hospital Nacional de Sololá', cosa: 'Lago Atitlán, pubblico', indirizzo: 'Calle final Calzada Venancio Barrios, Sololá', telefono: '+502 7762 4121', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'Hospital Centro Médico Maya', cosa: 'Flores-Santa Elena, privato (per Tikal)', indirizzo: '4a Avenida e 2a Calle, Zona 1, Santa Elena, Flores', telefono: '+502 7926 0180', stato: 'ufficiale', fonti: ['govuk-gt'] },
      { nome: 'La Loma Luz Adventist Hospital', cosa: 'Santa Elena-San Ignacio, Belize', indirizzo: 'George Price Highway, miglio 67, Santa Elena (Cayo)', telefono: '+501 824 2087', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'Belize Medical Associates', cosa: 'Belize City, privato', indirizzo: '5791 St Thomas Street, Kings Park, Belize City', telefono: '+501 223 0302', web: 'belizemedical.com', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'San Pedro Polyclinic II', cosa: 'Ambergris Caye', indirizzo: 'Manta Ray Street, San Pedro', telefono: '+501 226 2536', stato: 'ufficiale', fonti: ['govuk-bz'] },
      { nome: 'Hospital Punta Pacífica', cosa: 'Panamá City, privato', indirizzo: 'Boulevard Punta Pacífica e Vía Punta Darién, San Francisco, Ciudad de Panamá', telefono: '+507 204 8000 · pronto soccorso +507 204 8184', stato: 'ufficiale', fonti: ['govuk-pa'] },
      { nome: 'Hospital Chiriquí', cosa: 'David, privato (per Boquete)', indirizzo: 'Avenida 3a e Calle Central, David', telefono: '+507 774 0128', stato: 'ufficiale', fonti: ['govuk-pa'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Moduli e ingressi online',
      voci: [
        { nome: 'SAT Guatemala', cosa: 'Dichiarazione del viaggiatore, in entrata e in uscita', web: 'cdn.c.sat.gob.gt', stato: 'ufficiale', fonti: ['sat-gt'] },
        { nome: 'Immigration Belize', cosa: 'Moduli digitali di ingresso e dogana', web: 'belizetravel.immigration.gov.bz', stato: 'ufficiale', fonti: ['bz-forms'] },
        { nome: 'ANA Panamá', cosa: 'Dichiarazione doganale del viaggiatore', web: 'declaraciondeviajero.ana.gob.pa', stato: 'ufficiale', fonti: ['ana-pa'] },
        { nome: 'Boletos Cultura Guatemala', cosa: 'Biglietti online di Tikal, alba compresa', web: 'boletos.culturaguate.com', stato: 'ufficiale', fonti: ['tikal'] },
        { nome: 'Visit Canal de Panamá', cosa: 'Biglietti del centro visitatori di Miraflores', web: 'visitcanaldepanama.com', stato: 'ufficiale', fonti: ['miraflores'] },
      ],
    },
    {
      gruppo: 'Trasporti e operatori',
      voci: [
        { nome: 'OX Expeditions, Antigua', cosa: 'Trekking all\'Acatenango, l\'agenzia indicata nel viaggio', stato: 'non-provato', avviso: 'Contatti da cercare sul posto o online: non annotati.', fonti: [] },
        { nome: 'Copa Airlines', cosa: 'Volo diretto Belize City-Panamá, due volte alla settimana', web: 'copaair.com', stato: 'ufficiale', fonti: ['copa'] },
        { nome: 'Tropic Air · Maya Island Air', cosa: 'Voli interni in Belize (San Pedro, Caye Caulker, Placencia)', stato: 'non-provato', fonti: [] },
        { nome: 'Air Panama', cosa: 'Voli interni da Albrook per David e Bocas del Toro', stato: 'non-provato', fonti: ['vs-pan'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Città del Guatemala e rientro da Panamá', nota: 'open jaw, nessun diretto dall\'Italia' },
      { voce: 'Volo Belize City-Panamá', nota: 'Copa, tariffa da verificare' },
      { voce: 'Shuttle aeroporto-Antigua', costo: '18-20 $ a persona', nota: 'transfer privato 65-85 $ a veicolo' },
      { voce: 'Ingresso Acatenango', costo: 'circa 100 GTQ', nota: 'più trekking con agenzia' },
      { voce: 'Semuc Champey', costo: 'da 50 GTQ' },
      { voce: 'Tikal con alba', costo: '250 GTQ', nota: 'circa 30 €' },
      { voce: 'Grotta ATM con tour', costo: 'oltre 100 USD' },
      { voce: 'Hol Chan', costo: 'circa 15 USD', nota: 'tassa, più l\'uscita in barca' },
      { voce: 'Immersione al Blue Hole', costo: '300-400 USD', nota: 'il volo panoramico costa meno' },
      { voce: 'Miraflores', costo: '17,22 USD' },
      { voce: 'Tasse Guna Yala', costo: 'circa 20 USD più 2-5 al porto', nota: 'più il pacchetto con 4x4, barca e pasti' },
      { voce: 'Finca di caffè a Boquete', costo: '35-45 USD' },
      { voce: 'Tour di Bocas del Toro', costo: '50-55 USD', nota: 'più circa 10 USD per Cayo Zapatilla' },
      { voce: 'Voli interni Air Panama', nota: 'Albrook-David e Bocas-Albrook, da prenotare' },
      { voce: 'Hotel, 31 notti', nota: 'il Belize costa quasi il doppio del Guatemala' },
    ],
    nota: 'Il viaggio non ha prezzi pagati annotati: qui ci sono tariffe pubblicate e stime delle schede del sito. Il Belize è la parte più cara, soprattutto diving e voli interni.',
    cambio: 'Cambio di riferimento: 1 € = 1,0856 USD (BCE, 2/12/2026); 1 € ≈ 8,31 GTQ (1/12/2026); 1 € ≈ 2,17 BZD (BZD fisso a 2 per 1 USD). Per 100 GTQ conta circa 12 €, per 100 BZD circa 46 €.',
    cambioFonti: ['cambio-usd', 'cambio-gtq'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità (lo chiedono Guatemala e Belize)', 'Biglietti di uscita da ogni Paese', 'Ricevute dei moduli SAT, Belize e Panamá', 'Polizza sanitaria', 'Dollari USA in tagli da 20 e 50', 'Due carte di pagamento', 'Questa guida'] },
    { gruppo: 'Vulcani', voci: ['Strati termici e piumino leggero', 'Guanti e berretto', 'Frontale con batterie di riserva', 'Scarpe da trekking', 'Borraccia da 3 litri'] },
    { gruppo: 'Acqua e mare', voci: ['Scarpe che si possono bagnare (ATM, Semuc)', 'Calzini di ricambio per la grotta ATM', 'Sacca stagna', 'Maschera e boccaglio', 'Crema solare che non danneggia il corallo'] },
    { gruppo: 'Salute', voci: ['Repellente forte, anche per pappataci e chitre', 'Antidiarroico', 'Rimedi per il mal d\'auto (shuttle e strada per Cartí)', 'Farmaci personali per tutto il viaggio', 'Adattatore prese A/B'] },
  ],
  lingua: linguaCentroAmerica,
  frasario: [
    ...frasiCentroAmerica.slice(0, 3),
    {
      gruppo: 'Belize, in inglese',
      frasi: [
        { it: 'Quanto costa il water taxi?', loc: 'how much is the water taxi?' },
        { it: 'Accettate dollari americani?', loc: 'do you take US dollars?' },
        { it: 'Il resto in dollari del Belize', loc: 'change in Belize dollars' },
        { it: 'Vai piano (il motto di Caye Caulker)', loc: 'go slow' },
      ],
    },
    frasiCentroAmerica[3],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Centro America in 32 giorni', path: '/viaggi/centro-america-itinerario' },
    { titolo: 'Guatemala, la scheda', path: '/destinazioni/guatemala' },
    { titolo: 'Belize, la scheda', path: '/destinazioni/belize' },
    { titolo: 'Panamá, la scheda', path: '/destinazioni/panama' },
    { titolo: 'Il trekking all\'Acatenango', path: '/esperienze/guatemala/trekking-acatenango' },
    { titolo: 'La grotta ATM', path: '/esperienze/belize/grotta-atm' },
    { titolo: 'Una notte su un\'isola di San Blas', path: '/esperienze/panama/notte-isola-san-blas' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Voli, tariffe dei parchi e regole alle frontiere cambiano spesso: prima di partire guarda la fonte.',
  nonVerificato: [
    'Giorni dei voli Copa Belize City-Panamá: Copa conferma due voli alla settimana, i giorni (martedì e venerdì) vengono dal viaggio',
    'Tassa d\'ingresso di Guna Yala (20 USD da un articolo non datato) e tasse portuali e per isola',
    'Prezzo 2026 di Semuc Champey (il dato CONAP è del 2023) e dell\'Acatenango (fonti non ufficiali concordi su 100 GTQ)',
    'Valuta della tariffa NICH di 60 per la grotta ATM e prezzi dei tour',
    'Tassa di Hol Chan: 15 USD dal 2024, aumento discusso nel 2026',
    'Orario di chiusura di Miraflores (17 o 18) e giorno di chiusura di Panamá Viejo',
    'Orari della frontiera di Melchor de Mencos (6-22 nel viaggio)',
    'Prezzi di Xunantunich, Laughing Bird Caye, Cockscomb, Volcán Barú, Cayo Zapatilla e dei tour di Bocas e Boquete',
    'Tratte in barca e in aereo: chilometri e minuti stimati',
    'Alloggi, ristoranti e prezzi pagati: non annotati nel viaggio, che è ancora una bozza',
    'Contatti di OX Expeditions, Tropic Air, Maya Island Air e Air Panama',
  ],
  fonti: [...fonti],
}
