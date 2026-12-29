import type { Guida } from './types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * Guida PDF «Città del Messico e Baja California Sur». Il racconto viene da
 * src/content/viaggi/67-messico-cdmx-baja-california.md (viaggio di Rick con
 * amici, confermato il 6/11/2026; il markdown è scritto in forma di guida e
 * non ha ancora ricordi personali, quindi la prima persona resta solo dove la
 * usa il viaggio, senza aneddoti aggiunti). Zone, costi e coordinate anche da
 * src/content/viaggi-dati/messico-cdmx-baja-california.ts e dalle schede
 * src/content/destinazioni/messico-centro-baja.ts.
 *
 * Ingresso, salute, sicurezza, ambasciata, cambio e frasario di base sono
 * quelli della guida «Messico Beach Life» (Viaggiare Sicuri, agg. 27/5/2026,
 * ancora in vigore il 2/12/2026; cambio BCE del 2/12/2026). Consolato di
 * La Paz, stagione 2026-2027 dello squalo balena, Balandra, Casa Azul e
 * ospedali di Los Cabos ricontrollati il 2/12/2026.
 * Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate: OpenStreetMap.
 */

export const guidaMessicoCdmxBajaCalifornia: Guida = {
  slug: 'messico-cdmx-baja-california',
  tripSlug: 'messico-cdmx-baja-california',
  paese: 'Messico',
  titolo: 'Città del Messico e Baja California Sur',
  sottotitolo: "Sedici giorni dalla capitale al mare delle balene: cinque giorni in città, poi un roadtrip da La Paz a Los Cabos fra squalo balena, balene grigie e balenottera azzurra. Tratte, stagioni, regole e numeri utili.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Questo viaggio l'abbiamo fatto a dicembre 2025, con amici, in autonomia: cinque giorni a Città del Messico con metro e app, un volo di due ore per La Paz e poi un'auto a noleggio fino a San José del Cabo. Sono due Messici messi uno dopo l'altro, la grande città a 2.240 metri e la penisola di deserto e mare.",
    "Il motivo per andare in Baja fra febbraio e marzo sono gli animali: le balene grigie con i piccoli nelle lagune del Pacifico, lo squalo balena nella baia di La Paz, la balenottera azzurra a Loreto e le megattere a Los Cabos. Le stagioni si aprono e si chiudono ogni anno con regole precise: qui le trovi giorno per giorno.",
    "Ho ricontrollato i dati a dicembre 2026. Le aperture delle stagioni, i turni di Balandra e i prezzi delle uscite in barca cambiano ogni anno: prima di prenotare guarda sempre la fonte.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri e tempi di guida, coordinate GPS e QR',
    'Le stagioni di squalo balena, balene grigie, balenottera azzurra e megattere, con le date ufficiali note',
    'Turni e prenotazione di Playa Balandra, tariffe INAH 2026, Casa Azul e trajineras',
    "L'auto in Baja: assicurazione obbligatoria, distributori, posti di blocco e perché non si guida di notte",
    'I due fusi orari del viaggio: la Baja California Sur ha un\'ora in meno della capitale',
    'Consolato onorario a La Paz, ambasciata, ospedali di Città del Messico, La Paz e Los Cabos',
    'Budget, valigia per città d\'altura e barca, frasario di spagnolo',
  ],
  tappe: [
    { nome: 'Città del Messico', gps: [19.43265, -99.1332], giorno: 'G1-5', etichetta: 'sotto' },
    { nome: 'Teotihuacán', gps: [19.69027, -98.87673], giorno: 'G3', etichetta: 'destra' },
    { nome: 'La Paz', gps: [24.16752, -110.3109], giorno: 'G6-8', etichetta: 'destra' },
    { nome: 'Bahía Magdalena', gps: [25.19278, -112.11056], giorno: 'G9-10', etichetta: 'sinistra' },
    { nome: 'Loreto', gps: [26.01043, -111.34336], giorno: 'G10-11', etichetta: 'destra' },
    { nome: 'Todos Santos', gps: [23.44978, -110.22557], giorno: 'G12-13', etichetta: 'sinistra' },
    { nome: 'Cabo San Lucas', gps: [22.88251, -109.9105], giorno: 'G14', etichetta: 'sotto' },
    { nome: 'San José del Cabo', gps: [23.06211, -109.6948], giorno: 'G15-16', etichetta: 'destra' },
    { nome: 'Cabo Pulmo', gps: [23.44667, -109.40667], giorno: 'G15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Città del Messico',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Siamo atterrati all'aeroporto Benito Juárez e ci siamo spostati con un taxi autorizzato prepagato o con un'app fino a Roma Norte o Condesa, la base per i giorni in città. Il primo pomeriggio l'abbiamo tenuto leggero: tra fuso e quota il corpo ha bisogno di un giorno. La sera una passeggiata nel Parque México e i primi tacos al pastor, tagliati dallo spiedo con un pezzo di ananas sopra.",
      tratte: [{ da: 'Aeroporto AICM', a: 'Condesa', km: 13, minuti: 19, mezzo: 'taxi autorizzato o app', nelMioViaggio: '30-60 minuti secondo il traffico' }],
      luoghi: [
        { nome: 'Aeroporto internazionale Benito Juárez (AICM)', gps: [19.43423, -99.07331], nota: "Taxi autorizzato pagato ai banchi dentro gli arrivi, circa 300-450 MXN per Roma e Condesa; Metrobús linea 4 dai terminal 1 e 2 verso il centro storico, circa 30 MXN con la tessera ricaricabile o la carta contactless; metro (Terminal Aérea) 5 MXN, scomoda con le valigie e da evitare la sera. Dal marzo 2026 Uber e DiDi non caricano dentro il terminal: le zone di ritiro si verificano sul posto. Mai passaggi da chi avvicina negli arrivi.", fonti: ['vs', 'osm'] },
        { nome: 'Parque México', indirizzo: 'Condesa', gps: [19.41186, -99.16981], nota: "Il centro di Condesa, con l'ovale di viali alberati; intorno, lungo Avenida Amsterdam, taquerías, caffè e locali da girare a piedi.", fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Taquería di quartiere a Condesa', cosa: 'Tacos al pastor la prima sera (nome non annotato): dove c\'è fila di messicani di solito si mangia bene', stato: 'usato', fonti: [] },
      ],
      dormire: "Roma Norte o Condesa, quartieri alberati, comodi e tranquilli. Fasce a notte per una doppia in alta stagione: ostelli e camere private 600-1.200 MXN, boutique hotel 1.800-3.500 MXN, hotel di design o a Polanco oltre 5.000 MXN.",
      nota: 'A 2.240 metri i primi giorni si fa più fatica sulle scale, si dorme peggio e l\'alcol fa effetto prima. Acqua sempre in bottiglia, anche per lavarsi i denti.',
    },
    {
      numero: 2,
      titolo: 'Il Centro Histórico',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Il cuore della città si gira a piedi: lo Zócalo, la Cattedrale Metropolitana che pende perché costruita sul fondo di un lago prosciugato, il Templo Mayor riscoperto nel 1978 durante i lavori della metro, il Palacio Nacional con i murales di Diego Rivera. Poi abbiamo percorso la pedonale Madero fino alla Casa de los Azulejos e al Palacio de Bellas Artes. Il tramonto si guarda dall'alto, dalla Torre Latinoamericana o dalle terrazze sopra Bellas Artes; la sera il centro si svuota e per cena si torna a Roma o Condesa.",
      tratte: [],
      senzaStrada: 'In centro a piedi; da Condesa allo Zócalo in metro (5 MXN) o in app, 15-25 minuti. Niente taxi presi per strada.',
      luoghi: [
        { nome: 'Zócalo (Plaza de la Constitución)', gps: [19.43265, -99.1332], fonti: ['osm'] },
        { nome: 'Cattedrale Metropolitana', gps: [19.43438, -99.13307], biglietto: 'Ingresso libero', fonti: ['osm'] },
        { nome: 'Templo Mayor', orari: 'Da martedì a domenica, chiuso il lunedì', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026); la domenica gratis solo per i messicani', web: 'lugares.inah.gob.mx', gps: [19.43506, -99.13143], fonti: ['chilango', 'osm'] },
        { nome: 'Palacio Nacional', gps: [19.43255, -99.13127], nota: 'Murales di Diego Rivera sulla storia del Paese. Si entra con il passaporto; orari variabili, code ai controlli, chiusure senza preavviso nei giorni di eventi ufficiali.', fonti: ['osm'] },
        { nome: 'Palacio de Bellas Artes', gps: [19.4355, -99.14126], nota: 'Murales di Rivera, Orozco e Siqueiros. Chiuso il lunedì.', fonti: ['osm'] },
        { nome: 'Torre Latinoamericana', gps: [19.43389, -99.14056], nota: 'Belvedere in cima, biglietto alla base della torre (prezzo non verificato).', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte o Condesa.',
      nota: 'Metro: biglietto unico 5 MXN; nelle ore di punta le prime carrozze sono riservate a donne e bambini. Zaino davanti e telefono in una tasca chiusa.',
    },
    {
      numero: 3,
      titolo: 'Teotihuacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Teotihuacán, a un'ora di bus dalla Terminal del Norte, era la città più grande delle Americhe intorno al 500 d.C. Abbiamo camminato lungo la Calzada de los Muertos, fra la Piramide del Sole e quella della Luna, con il tempio del Serpente Piumato in fondo alla Ciudadela: fra un estremo e l'altro ci sono un paio di chilometri, senza ombra. Al cancello all'apertura, alle 8, con acqua e cappello. Al ritorno ci si può fermare alla Basilica di Guadalupe, il santuario cattolico più visitato delle Americhe.",
      tratte: [
        { da: 'Condesa', a: 'Terminal del Norte', km: 12, minuti: 13, mezzo: 'metro o app' },
        { da: 'Terminal del Norte', a: 'Teotihuacán', km: 45, minuti: 43, mezzo: 'bus Autobuses Teotihuacán', nelMioViaggio: 'circa un\'ora' },
        { da: 'Teotihuacán', a: 'Basilica di Guadalupe', km: 42, minuti: 37 },
      ],
      luoghi: [
        { nome: 'Terminal Central de Autobuses del Norte', gps: [19.47933, -99.13927], nota: 'Bus diretti per le piramidi, partenze frequenti.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Teotihuacán', orari: 'Tutti i giorni 8:00-17:00, ultimo ingresso alle 16:30', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', web: 'lugares.inah.gob.mx', gps: [19.69027, -98.87673], nota: 'Dopo la sparatoria del 20 aprile 2026 il sito ha riaperto il 22 aprile con controlli rafforzati e senza salita alle piramidi; ad agosto la Piramide della Luna risultava chiusa fino a nuovo avviso. Chiedi in biglietteria che cosa è aperto. La domenica è affollata: meglio un feriale. Ai cancelli si vendono fischietti a forma di giaguaro: un no gentile basta.', fonti: ['inah-teoti', 'chilango', 'poresto-teoti', 'osm'] },
        { nome: 'Volo in mongolfiera all\'alba', biglietto: 'Indicativamente 2.500-4.000 MXN a persona', nota: 'Facoltativo, da prenotare qualche giorno prima.', fonti: [] },
        { nome: 'Basilica di Guadalupe', gps: [19.48444, -99.11722], biglietto: 'Ingresso libero', nota: "Accanto alla basilica moderna, rotonda e degli anni Settanta, c'è quella antica, che pende come la Cattedrale; l'immagine della Vergine si vede da un tapis roulant sotto l'altare.", fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte o Condesa.',
      costiNoti: ['Teotihuacán 210 MXN (stranieri, 2026)', 'Mongolfiera 2.500-4.000 MXN (indicativo)'],
    },
    {
      numero: 4,
      titolo: 'Chapultepec, il Museo di Antropologia e la lucha libre',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Il Museo Nacional de Antropología vale da solo una mattina: la Pietra del Sole azteca, le teste olmeche, le sale maya con la ricostruzione della tomba di Pakal. Si comincia dalla sala Mexica, al centro, e poi si scelgono le altre secondo il tempo: tre ore bastano per le principali. Il museo è nel bosco di Chapultepec, dove sulla collina c'è il castello di Massimiliano. Il pomeriggio l'abbiamo passato tra caffè e gallerie, a Polanco o di nuovo a Roma. Il martedì, il venerdì e la domenica la sera si può andare all'Arena México per la lucha libre.",
      tratte: [
        { da: 'Condesa', a: 'Museo di Antropologia', km: 4, minuti: 6, mezzo: 'metro o app' },
        { da: 'Museo di Antropologia', a: 'Arena México', km: 5, minuti: 8, mezzo: 'taxi o app' },
      ],
      luoghi: [
        { nome: 'Museo Nacional de Antropología', indirizzo: 'Bosque de Chapultepec', orari: 'Da martedì a domenica 9-18, chiuso il lunedì', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', web: 'lugares.inah.gob.mx', gps: [19.42615, -99.18665], nota: 'Servono almeno tre ore.', fonti: ['chilango', 'osm'] },
        { nome: 'Castillo de Chapultepec', orari: 'Da martedì a domenica, chiuso il lunedì', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', gps: [19.42056, -99.18167], nota: 'Dalla metro Chapultepec circa 15 minuti di salita a piedi nel parco.', fonti: ['chilango', 'osm'] },
        { nome: 'Arena México (lucha libre)', indirizzo: 'Dr. Lavista 197, Doctores', web: 'cmll.com', gps: [19.42472, -99.15194], nota: 'Serate del CMLL il martedì, il venerdì e la domenica (calendario 2026); biglietti alla cassa o online. Andata e ritorno in taxi o app, non a piedi. Le maschere si comprano ai banchi fuori.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma Norte o Condesa.',
    },
    {
      numero: 5,
      titolo: 'Coyoacán e Xochimilco',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        "Coyoacán è un villaggio coloniale inglobato dalla città: piazze, chiese, il mercato con le tostadas di mare e la Casa Azul di Frida Kahlo, prenotata online qualche giorno prima, con ingresso a orario fisso da rispettare. A pochi isolati c'è la casa-museo di Trotsky. Nel pomeriggio siamo andati a Xochimilco, ai canali rimasti dell'antico lago, sulle trajineras colorate con mariachi e venditori che si avvicinano in barca. Il prezzo della barca è a ore e si concorda all'imbarcadero prima di salire; si torna prima di sera.",
      tratte: [
        { da: 'Condesa', a: 'Casa Azul, Coyoacán', km: 7, minuti: 12, mezzo: 'app o metro' },
        { da: 'Coyoacán', a: 'Xochimilco', km: 16, minuti: 23, mezzo: 'app', nelMioViaggio: 'circa 40 minuti' },
        { da: 'Xochimilco', a: 'Condesa', km: 24, minuti: 34, mezzo: 'app' },
      ],
      luoghi: [
        { nome: 'Museo Frida Kahlo (Casa Azul)', indirizzo: 'Londres 247, Coyoacán', orari: 'Martedì e da giovedì a domenica 10-18, mercoledì 11-18; chiuso il lunedì, il 1° gennaio, l\'8 e il 25 dicembre', biglietto: '320 MXN il biglietto generale; 160 MXN per i residenti in Messico', web: 'museofridakahlo.org.mx', gps: [19.35514, -99.16236], nota: 'Solo online a orario fisso; i biglietti del fine settimana finiscono prima.', fonti: ['frida', 'osm'] },
        { nome: 'Centro di Coyoacán e mercato', indirizzo: 'Jardín Centenario e Mercado de Coyoacán', gps: [19.34926, -99.16367], fonti: ['osm'] },
        { nome: 'Xochimilco, imbarcaderi delle trajineras', gps: [19.25206, -99.09335], biglietto: 'Indicativamente 600-700 MXN all\'ora per l\'intera barca', nota: 'Prezzo a ore da concordare prima di salire; mariachi e venditori si pagano a parte, chiedendo prima. Nel fine settimana è una grande festa, nei feriali è più tranquillo. In metro: fino a Tasqueña, poi tren ligero.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Mercato di Coyoacán', cosa: 'Tostadas di mare a pranzo, dopo la Casa Azul', stato: 'usato', fonti: [] },
      ],
      dormire: 'Roma Norte o Condesa.',
      costiNoti: ['Casa Azul 320 MXN', 'Trajinera 600-700 MXN all\'ora a barca (indicativo)'],
    },
    {
      numero: 6,
      titolo: 'Volo per La Paz e il Malecón',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "Con il volo del mattino siamo arrivati a La Paz in circa due ore e un quarto, guadagnando un'ora con il fuso. Abbiamo ritirato l'auto in aeroporto e ci siamo sistemati vicino al Malecón, il lungomare di cinque chilometri dove la sera escono famiglie, ciclisti e venditori di gelati. La Paz è la capitale dello stato con i ritmi di una città di provincia: il centro si gira a piedi, fra la cattedrale, i mercati e le taquerías dei tacos de pescado fritti. Il pomeriggio è per prenotare le uscite dei giorni seguenti, controllando che gli operatori siano autorizzati.",
      tratte: [
        { da: 'Città del Messico', a: 'La Paz', km: 1180, minuti: 135, mezzo: 'volo', nelMioViaggio: 'circa 2 ore e 15; distanza in linea d\'aria' },
        { da: 'Aeroporto di La Paz', a: 'Malecón', km: 13, minuti: 13 },
      ],
      luoghi: [
        { nome: 'Aeropuerto Internacional de La Paz (LAP)', gps: [24.0727, -110.3626], nota: "Voli da Città del Messico con Aeroméxico, Volaris e Viva, indicativamente 1.500-3.500 MXN. Auto da ritirare subito; i taxi dell'aeroporto hanno tariffe fisse alte. Coordinate approssimate.", fonti: [] },
        { nome: 'Malecón di La Paz', gps: [24.16752, -110.3109], biglietto: 'Gratis', nota: 'Tramonto sul Mar di Cortez con le sculture del lungomare in controluce.', fonti: ['osm'] },
        { nome: 'Cattedrale e Jardín Velasco', gps: [24.16167, -110.31278], fonti: ['osm'] },
        { nome: 'Museo Regionale di Antropologia e Storia', indirizzo: 'Altamirano e 5 de Mayo, La Paz', orari: 'Da martedì a domenica 9-18, chiuso il lunedì', biglietto: '145 MXN per gli stranieri (2026)', gps: [24.15956, -110.30881], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Taquerías di pesce del centro', cosa: 'Tacos de pescado e de camarón fritti in pastella, la specialità della Baja (locali non annotati)', stato: 'usato', fonti: [] },
      ],
      dormire: "Sul Malecón o nel centro dietro il lungomare, tutto a piedi: ostelli e piccoli hotel 700-1.200 MXN, hotel sul lungomare 1.800-3.000 MXN, resort verso Pichilingue e Costa Baja oltre 4.500 MXN.",
      nota: "Al ritiro dell'auto controlla che il prezzo comprenda l'assicurazione di responsabilità civile messicana, obbligatoria e spesso esclusa dai prezzi visti online. Fotografa la carrozzeria da tutti i lati.",
    },
    {
      numero: 7,
      titolo: 'Lo squalo balena e Playa Balandra',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "La mattina l'abbiamo dedicata allo squalo balena, il pesce più grande del mondo, che d'inverno si nutre di plancton in una zona di rifugio della baia vicino a El Mogote. Si esce con un operatore autorizzato e si nuota in superficie accanto all'animale, in piccoli gruppi e a turni di pochi minuti: niente contatto, distanza minima, niente flash. Il pomeriggio a Playa Balandra, una baia di acqua bassissima e turchese fra colline rosse, a 25 minuti di auto, con accesso a turni da prenotare.",
      tratte: [
        { da: 'Malecón di La Paz', a: 'Playa Balandra', km: 23, minuti: 26 },
      ],
      luoghi: [
        { nome: 'Squalo balena, zona di rifugio della baia di La Paz', gps: [24.163, -110.362], biglietto: 'Tour indicativamente 1.500-2.500 MXN a persona, più il braccialetto del santuario (215 MXN per gli stranieri nella stagione 2025-2026)', nota: "Stagione 2026-2027 annunciata dal 19 novembre 2026 al 30 aprile 2027; a novembre le uscite erano partite in ritardo per i pochi esemplari, e la CONANP sospende il nuoto quando nella zona di rifugio ne conta troppo pochi. Solo con operatori nell'elenco ufficiale della stagione. Acqua a 20-22 °C: muta corta utile.", fonti: ['cronica-tb', 'zeta-tb', 'posta-operatori', 'osm'] },
        { nome: 'Playa Balandra', orari: 'Due turni, 8-12 e 13-17 (fino alle 19 a Pasqua, in estate e a dicembre), 450 persone per turno', biglietto: '120 MXN a persona al giorno, metà per gli studenti; esenti residenti e bambini sotto i 12 anni', web: 'descubreanp.conanp.gob.mx', gps: [24.32068, -110.3229], nota: 'Prenota il turno sul portale delle aree protette della CONANP. In spiaggia non si vende niente: acqua, cibo e rifiuti si portano e si riportano.', fonti: ['posta-balandra', 'meteored-balandra', 'osm'] },
        { nome: 'Playa El Tecolote', gps: [24.33622, -110.31625], biglietto: 'Gratis', nota: 'Senza turni: l\'alternativa se Balandra è al completo, con ristoranti di pesce sulla sabbia.', fonti: ['osm'] },
        { nome: 'Playa Pichilingue', gps: [24.28417, -110.32861], biglietto: 'Gratis', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'La Paz, Malecón o centro.',
      costiNoti: ['Squalo balena 1.500-2.500 MXN più braccialetto 215 MXN (dato 2025-2026)', 'Balandra 120 MXN'],
    },
    {
      numero: 8,
      titolo: 'Isla Espíritu Santo e i leoni marini di Los Islotes',
      paginaSito: '/destinazioni/messico/la-paz-baja',
      racconto:
        "Abbiamo passato la giornata intera in barca verso il Parque Nacional Archipiélago Espíritu Santo, patrimonio UNESCO: un'isola vulcanica disabitata con scogliere rosse, baie di sabbia bianca e acqua trasparente. La tappa che tutti aspettano è Los Islotes, gli scogli all'estremità nord dove vive una colonia di leoni marini: si fa snorkeling mentre i giovani si avvicinano curiosi. Di solito la giornata comprende il pranzo in spiaggia a Ensenada Grande e qualche sosta lungo la costa, a volte con delfini o mante.",
      tratte: [{ da: 'La Paz', a: 'Pichilingue', km: 17, minuti: 17, nelMioViaggio: 'partenze anche dal Malecón; poi barca per la giornata' }],
      luoghi: [
        { nome: 'Isla Espíritu Santo', gps: [24.47139, -110.3325], biglietto: 'Tour indicativamente 2.500-3.500 MXN a persona, più la quota del parco se non inclusa', nota: 'Con vento forte da nord le uscite si cancellano: tieni un giorno di margine a La Paz.', fonti: ['osm'] },
        { nome: 'Los Islotes', nota: 'Si entra in acqua dove indica l\'operatore; niente contatto, distanza da femmine e maschi adulti.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'La Paz, Malecón o centro.',
      nota: 'Crema solare reef safe, cappello e una felpa per la barca; pastiglia per il mal di mare prima di partire.',
    },
    {
      numero: 9,
      titolo: 'Verso Bahía Magdalena: le balene grigie',
      paginaSito: '/destinazioni/messico/bahia-magdalena',
      racconto:
        "Abbiamo puntato verso il Pacifico attraverso il deserto di cardones fino a Puerto Adolfo López Mateos o Puerto San Carlos, i due villaggi di pescatori sulla Bahía Magdalena, dove ogni inverno le balene grigie partoriscono e allattano i piccoli dopo oltre diecimila chilometri dall'Artico. Le uscite si fanno in panga con le cooperative locali; le madri si avvicinano spesso alle barche con il piccolo. Le uscite migliori sono al mattino, con meno vento: chi arriva nel pomeriggio fa la prima il giorno dopo.",
      tratte: [
        { da: 'La Paz', a: 'Ciudad Constitución', km: 211, minuti: 154 },
        { da: 'Ciudad Constitución', a: 'Puerto Adolfo López Mateos', km: 64, minuti: 74, nelMioViaggio: 'da La Paz circa 3 ore' },
      ],
      luoghi: [
        { nome: 'Ciudad Constitución', gps: [25.03222, -111.67028], nota: 'Pieno e prelievo qui: nei villaggi della baia distributori e sportelli sono pochi.', fonti: ['osm'] },
        { nome: 'Balene grigie a Puerto Adolfo López Mateos', gps: [25.19278, -112.11056], biglietto: 'Panga indicativamente 1.500-2.000 MXN all\'ora per l\'intera barca, fino a 6-8 persone', nota: 'Stagione ufficiale 2026 dal 1° gennaio al 30 aprile (per il 2027 la data va confermata); il periodo migliore, con madri e piccoli, è da metà febbraio a fine marzo. Il contatto lo decidono le balene: in barca si sta seduti. Conviene unirsi ad altri viaggiatori al molo.', fonti: ['posta-gris', 'osm'] },
        { nome: 'Puerto San Carlos', gps: [24.78958, -112.10768], nota: 'Un\'offerta del 2025 dava circa 8.000 MXN per una barca fino a 8 persone per sei ore.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Adolfo López Mateos o Puerto San Carlos: alloggi semplici e piccoli motel 700-1.500 MXN, pochi, da prenotare prima. I campi tendati sulle isole della baia sono la fascia alta, a pacchetto.',
      nota: 'Contanti in pesos: nei villaggi le carte funzionano poco.',
    },
    {
      numero: 10,
      titolo: 'Seconda uscita in laguna e strada per Loreto',
      paginaSito: '/destinazioni/messico/loreto',
      racconto:
        "Siamo tornati in laguna all'alba, quando è piatta. Poi abbiamo riattraversato la penisola verso il Mar di Cortez: da Ciudad Constitución a Loreto la strada sale nella Sierra de la Giganta e scende sul mare, con pochi distributori e qualche curva stretta. Loreto è un Pueblo Mágico fondato nel 1697 dai gesuiti: la Misión de Nuestra Señora de Loreto fu la prima delle Californie. Il centro è piccolo e ordinato, con un malecón tranquillo; la sera si prenota l'uscita di domani al porto, dove i lancheros hanno i loro banchi.",
      tratte: [
        { da: 'Puerto Adolfo López Mateos', a: 'Ciudad Constitución', km: 64, minuti: 74 },
        { da: 'Ciudad Constitución', a: 'Loreto', km: 148, minuti: 107, nelMioViaggio: 'laguna-Loreto 3-3 ore e mezza con la sosta per il pieno' },
      ],
      luoghi: [
        { nome: 'Misión de Nuestra Señora de Loreto', indirizzo: 'Calle Salvatierra, Loreto', biglietto: 'Ingresso libero', gps: [26.01043, -111.34336], fonti: ['osm'] },
        { nome: 'Museo de las Misiones', orari: 'Da martedì a sabato 9-15, chiuso domenica e lunedì', biglietto: '145 MXN per gli stranieri (2026)', gps: [26.01028, -111.34366], nota: 'Accanto alla chiesa, sulla storia dei gesuiti in Baja California.', fonti: ['osm'] },
        { nome: 'Malecón di Loreto', gps: [26.01059, -111.33909], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Centro storico di Loreto, vicino alla missione e al malecón: fascia media 1.200-2.500 MXN; resort a Nopoló per la fascia alta.',
      nota: 'Fai il pieno a Ciudad Constitución. Di notte sulle strade della Baja si incontrano mucche e capre: si guida solo con la luce.',
    },
    {
      numero: 11,
      titolo: 'Loreto: balenottera azzurra e Isla Coronado',
      paginaSito: '/destinazioni/messico/loreto',
      racconto:
        "Il Parque Nacional Bahía de Loreto è uno dei punti del Mar di Cortez dove d'inverno si nutre la balenottera azzurra, l'animale più grande mai esistito, insieme a balenottere comuni e delfini. Le uscite partono la mattina presto dal malecón con lancheros autorizzati e durano circa cinque ore; le barche restano a distanza secondo le regole del parco. Avvistarla non è garantito. Chi preferisce una giornata più tranquilla va a Isla Coronado, spiaggia bianca e snorkeling, o sale alla Misión de San Javier nella sierra, fra canyon e oasi di palme.",
      tratte: [{ da: 'Loreto', a: 'Misión de San Javier', km: 38, minuti: 42, nelMioViaggio: 'circa un\'ora e mezza: strada di montagna' }],
      luoghi: [
        { nome: 'Balenottera azzurra, Parque Nacional Bahía de Loreto', gps: [25.86417, -111.12167], biglietto: 'Da circa 3.000 MXN a persona, più il braccialetto del parco se non incluso', nota: 'Stagione da metà gennaio a fine marzo. Tieni un secondo giorno per riprovare.', fonti: ['osm'] },
        { nome: 'Isla Coronado', gps: [26.11792, -111.27352], biglietto: 'Circa 70 USD a persona (circa 1.250 MXN), braccialetto del parco escluso', nota: 'Mezza giornata in barca.', fonti: ['osm'] },
        { nome: 'Misión de San Javier', gps: [25.8606, -111.5439], nota: "Missione in pietra del Settecento in un piccolo villaggio, con un uliveto antico dietro la chiesa; strada asfaltata, andata e ritorno in mezza giornata. Coordinate approssimate.", fonti: [] },
      ],
      mangiare: [
        { nome: 'Ristoranti di pesce del malecón', cosa: 'Almejas chocolatas e pesce del giorno (locali non annotati)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Loreto, centro.',
      costiNoti: ['Balenottera azzurra da 3.000 MXN', 'Isla Coronado circa 70 USD'],
    },
    {
      numero: 12,
      titolo: 'Da Loreto a Todos Santos',
      paginaSito: '/destinazioni/messico/todos-santos',
      racconto:
        "È la tappa lunga del roadtrip, verso sud sulla Transpeninsular e oltre La Paz fino a Todos Santos, sul Pacifico: siamo partiti presto per arrivare con la luce. Dopo La Paz la strada attraversa il deserto e arriva sull'oceano proprio sul Tropico del Cancro. Lungo la strada ci sono posti di controllo militari, rapidi, dove si mostrano i documenti e a volte il bagagliaio. Todos Santos è un altro Pueblo Mágico, con case coloniali, gallerie e caffè; si gira a piedi in un'ora. La sera abbiamo cenato in centro.",
      tratte: [
        { da: 'Loreto', a: 'La Paz', km: 358, minuti: 260 },
        { da: 'La Paz', a: 'Todos Santos', km: 85, minuti: 72, nelMioViaggio: 'in tutto circa 5 ore e mezza, più le soste' },
      ],
      luoghi: [
        { nome: 'Misión de Nuestra Señora del Pilar', biglietto: 'Ingresso libero', gps: [23.44978, -110.22557], fonti: ['osm'] },
        { nome: 'Hotel California', indirizzo: 'Calle Juárez, Todos Santos', gps: [23.44892, -110.22568], nota: 'Il legame con la canzone degli Eagles esiste solo nella leggenda.', fonti: ['osm'] },
        { nome: 'Playa La Pastora e Playa Las Palmas', gps: [23.38987, -110.21273], nota: 'Per il tramonto, solo per guardare: correnti e frangenti rendono il bagno pericoloso.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cena in centro a Todos Santos', cosa: 'Locale non annotato', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro storico di Todos Santos: piccoli hotel di charme 2.000-5.000 MXN e qualche guesthouse economica; costa meno di Cabo.',
      nota: 'Pieno a ogni occasione e acqua in macchina: fra un paese e l\'altro lunghi tratti senza servizi. Documenti a portata di mano per i posti di blocco.',
    },
    {
      numero: 13,
      titolo: 'Playa Cerritos e le tartarughe',
      paginaSito: '/destinazioni/messico/todos-santos',
      racconto:
        "La mattina siamo stati a Playa Cerritos, 15 minuti a sud, l'unica della zona dove si nuota con una certa sicurezza e dove si prendono lezioni di surf: le scuole noleggiano tavole e mute in spiaggia, e la mattina presto le onde sono più adatte ai principianti. Al tramonto, nelle stagioni di schiusa, i progetti di conservazione di Todos Santos liberano in mare le tartarughe nate nei vivai, con una piccola donazione: le date dipendono dalle schiuse e si chiedono in paese. Il pomeriggio libero è per gallerie e caffè.",
      tratte: [{ da: 'Todos Santos', a: 'Playa Cerritos', km: 16, minuti: 20 }],
      luoghi: [
        { nome: 'Playa Cerritos', gps: [23.32964, -110.17617], nota: 'Parcheggio sulla spiaggia. Si nuota vicino ai bagnini e lontano dalle rocce, dove le correnti sono più forti.', fonti: ['osm'] },
        { nome: 'Liberazione delle tartarughe', biglietto: 'Piccola donazione in contanti', nota: 'Con i progetti locali, come Tortugueros Las Playitas a nord del paese. Le tartarughine non si toccano e si lasciano arrivare da sole all\'acqua; niente flash né torce.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Todos Santos, centro.',
    },
    {
      numero: 14,
      titolo: 'Cabo San Lucas: El Arco e le megattere',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "Con un'ora di strada siamo arrivati a Cabo San Lucas, la punta della penisola. In barca-taxi dalla Marina o dalla spiaggia di Médano si va a El Arco, dove il Mar di Cortez incontra il Pacifico, alla colonia di leoni marini e a Playa del Amor; per scendere a terra si chiede al barcaiolo di tornare a un'ora fissata. Da dicembre ad aprile le acque davanti a Cabo sono piene di megattere, con uscite di due-tre ore. Cabo è la parte più turistica e cara del viaggio, con la vita notturna della Marina.",
      tratte: [{ da: 'Todos Santos', a: 'Cabo San Lucas', km: 78, minuti: 71 }],
      luoghi: [
        { nome: 'Marina di Cabo San Lucas', gps: [22.88251, -109.9105], nota: 'Venditori di multiproprietà offrono gite «gratis» in cambio di una presentazione di mezza giornata: si passa oltre.', fonti: ['osm'] },
        { nome: 'El Arco e Playa del Amor', gps: [22.87602, -109.89456], biglietto: 'Barca-taxi, prezzo da concordare prima', nota: 'Giro di meno di un\'ora. Il bagno solo dal lato del Mar di Cortez: Playa del Divorcio, sul Pacifico, ha onde e correnti fortissime.', fonti: ['osm'] },
        { nome: 'Whale watching delle megattere', biglietto: '80-130 USD a persona sulle barche condivise (circa 1.570-2.550 MXN al cambio del 2/12/2026); barca privata per otto persone circa 700 USD', nota: 'Da dicembre ad aprile, più numerose fra gennaio e marzo. Conviene pagare in pesos.', fonti: ['cambio'] },
      ],
      mangiare: [],
      dormire: 'Molti preferiscono San José del Cabo (fascia media 1.800-3.500 MXN); i resort del Corridor fra le due città spesso oltre 7.000 MXN; Cabo San Lucas per chi vuole la vita notturna.',
    },
    {
      numero: 15,
      titolo: 'San José del Cabo o Cabo Pulmo',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "Per l'ultima giornata ci sono due possibilità. San José del Cabo è la parte coloniale e tranquilla di Los Cabos, con la piazza Mijares, la missione e il quartiere delle gallerie; il giovedì sera, da novembre a giugno, c'è l'Art Walk. Chi ha energia va a Cabo Pulmo, circa due ore a nord-est con l'ultimo tratto sterrato: un parco nazionale con l'unica barriera corallina dura del Golfo di California, protetta dal 1995 e tornata piena di pesci. Snorkeling e immersioni solo con operatori del paese, in zone autorizzate.",
      tratte: [
        { da: 'Cabo San Lucas', a: 'San José del Cabo', km: 34, minuti: 32 },
        { da: 'San José del Cabo', a: 'Cabo Pulmo', km: 99, minuti: 125, nelMioViaggio: 'circa 2 ore, ultimo tratto sterrato' },
      ],
      luoghi: [
        { nome: 'Centro di San José del Cabo e distretto delle gallerie', gps: [23.06211, -109.6948], nota: 'Art Walk il giovedì sera da novembre a giugno.', fonti: ['osm'] },
        { nome: 'Parco Nazionale Cabo Pulmo', gps: [23.44667, -109.40667], nota: 'Braccialetto del parco e uscite con gli operatori locali. Niente bancomat in paese: contanti, acqua e cibo. Sterrato percorribile con auto normale se asciutto.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'San José del Cabo: l\'aeroporto è a una ventina di minuti.',
    },
    {
      numero: 16,
      titolo: 'Rientro da San José del Cabo',
      paginaSito: '/destinazioni/messico/los-cabos',
      racconto:
        "Abbiamo restituito l'auto all'aeroporto di San José del Cabo, da cui si vola a Città del Messico con coincidenza per l'Europa, oppure via Stati Uniti. Fra controllo dell'auto, check-in e coincidenza conviene tenere almeno quattro ore fra i voli. Chi ha la mattina libera fa un ultimo bagno o una colazione sul mare a San José.",
      tratte: [
        { da: 'San José del Cabo', a: 'Aeroporto SJD', km: 14, minuti: 14 },
        { da: 'San José del Cabo', a: 'Città del Messico', km: 1550, minuti: 150, mezzo: 'volo', nelMioViaggio: 'distanza in linea d\'aria; durata indicativa' },
      ],
      luoghi: [
        { nome: 'Aeropuerto Internacional de Los Cabos (SJD)', gps: [23.1518, -109.7211], nota: 'Più terminal: controlla prima da quale parte il volo. Nella zona arrivi e all\'uscita venditori di multiproprietà: ignorali. Pieno prima di arrivare, vicino all\'aeroporto i distributori sono pochi; foto alla carrozzeria e ricevuta alla riconsegna. Coordinate approssimate.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'In volo.',
      nota: 'In aeroporto due-tre ore prima per i voli internazionali; Viaggiare Sicuri ne consiglia tre.',
    },
  ],
  mappa: {
    percorso: ['Città del Messico', 'La Paz', 'Bahía Magdalena', 'Loreto', 'Todos Santos', 'Cabo San Lucas', 'San José del Cabo'],
    ritorno: ['San José del Cabo', 'Città del Messico'],
    legenda: 'Linea piena: la capitale, il volo per La Paz e il roadtrip in Baja California Sur (Loreto-Todos Santos ripassa da La Paz). Tratteggio: volo di rientro. Teotihuacán e Cabo Pulmo sono gite in giornata.',
    notaTempi: 'Tempi stimati senza traffico (OSRM su OpenStreetMap); i voli sono segnati con la distanza in linea d\'aria. A Città del Messico il traffico può raddoppiare i tempi; in Baja contano soste, posti di blocco e la regola di guidare solo con la luce.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Quando andare, animale per animale',
      righe: [
        { voce: 'Balene grigie', valore: 'Nelle lagune del Pacifico; a Bahía Magdalena stagione ufficiale 2026 dal 1° gennaio al 30 aprile (le date 2027 escono sul Diario Oficial). Il meglio, con madri e piccoli, da metà febbraio a fine marzo.', fonti: ['posta-gris'] },
        { voce: 'Squalo balena', valore: 'Baia di La Paz, stagione 2026-2027 dal 19 novembre 2026 al 30 aprile 2027. Le uscite partono solo quando nella zona di rifugio ci sono abbastanza esemplari: a novembre 2026 le uscite sono partite in ritardo, e nelle stagioni passate ci sono state sospensioni.', fonti: ['cronica-tb', 'zeta-tb'] },
        { voce: 'Balenottera azzurra', valore: 'Parque Nacional Bahía de Loreto, da metà gennaio a fine marzo.' },
        { voce: 'Megattere', valore: 'Los Cabos, da dicembre ad aprile, più numerose fra gennaio e marzo.' },
        { voce: 'Leoni marini', valore: 'Los Islotes tutto l\'anno; nella stagione riproduttiva estiva le regole di nuoto sono più strette.' },
        { voce: 'Mese per mese', valore: 'Dicembre e gennaio: squalo balena e megattere, poche grigie, acqua a 20-22 °C. Febbraio e marzo: i mesi pieni. Aprile: acqua più calda, le balene se ne vanno. Da maggio a ottobre caldo forte e uragani (picco agosto-ottobre), niente balene.' },
      ],
    },
    {
      titolo: 'Documenti e ingresso',
      righe: [
        ...ingressoMessico,
        { voce: 'Patente', valore: 'Per noleggiare un\'auto la Farnesina raccomanda la patente internazionale insieme a quella italiana; le polizze auto straniere non valgono in Messico.', fonti: ['vs'] },
        { voce: 'Visitax', valore: 'Non riguarda questo viaggio: è una tassa del Quintana Roo (Cancún, Tulum), non della Baja.' },
      ],
    },
    {
      titolo: 'Arrivo e trasporti',
      righe: [
        { voce: 'Da AICM', valore: 'Taxi autorizzato prepagato ai banchi degli arrivi, circa 300-450 MXN per Roma e Condesa, 30-60 minuti; Metrobús linea 4 per il centro storico circa 30 MXN; metro 5 MXN. Dal marzo 2026 Uber e DiDi non caricano dentro il terminal.', fonti: ['vs'] },
        { voce: 'In città', valore: 'Metro a 5 MXN, Metrobús e app. Niente taxi presi per strada: taxi de sitio, chiamati dall\'hotel, o app.', fonti: ['vs'] },
        { voce: 'Volo interno', valore: 'Città del Messico-La Paz circa 2 ore e 15 con Aeroméxico, Volaris e Viva, indicativamente 1.500-3.500 MXN. Volaris e Viva usano il Terminal 1 dell\'AICM, Aeroméxico il Terminal 2.' },
        { voce: 'Auto in Baja', valore: 'Quasi indispensabile: i bus Águila collegano le città ma non le lagune né le spiagge. Ritiro all\'aeroporto di La Paz, riconsegna a San José del Cabo (verifica il supplemento per la riconsegna in un\'altra città).' },
        { voce: 'Assicurazione', valore: 'La responsabilità civile messicana è obbligatoria e spesso non è nel prezzo delle piattaforme online: chiedi il totale con l\'assicurazione prima di prenotare. Indicativamente 900-1.800 MXN al giorno in tutto.' },
        { voce: 'Strade', valore: 'Mai di notte: bestiame, niente luci, carreggiate senza banchina. Posti di blocco militari sulla Transpeninsular, normali e rapidi. Pieno appena si può fra Ciudad Constitución e Loreto e fra Loreto e La Paz. Ai benzinai controlla che la pompa parta da zero.', fonti: ['vs'] },
        { voce: 'Assistenza stradale', valore: 'Ángeles Verdes, 078.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi, telefono, ora',
      righe: [
        ...praticoMessico,
        { voce: 'Dollari', valore: 'A Los Cabos e nelle agenzie della Baja molti prezzi sono in dollari: pagare in pesos conviene quasi sempre. Cambio BCE del 2/12/2026: 1 USD = 19,61 MXN.', fonti: ['cambio'] },
        { voce: 'Contanti', valore: 'Per le pangas delle lagune, le cooperative, i benzinai, i villaggi e Cabo Pulmo (niente bancomat). Preleva a La Paz, Ciudad Constitución e Loreto.' },
        { voce: 'SIM', valore: 'Telcel ha la copertura migliore nei tratti vuoti della Baja; si compra in aeroporto o all\'OXXO con il passaporto. Oppure un\'eSIM attivata prima di partire. Scarica le mappe offline.' },
        { voce: 'Fuso', valore: 'Città del Messico UTC-6 tutto l\'anno: 7 ore indietro rispetto all\'Italia d\'inverno, 8 con l\'ora legale italiana (nel 2027 dal 28 marzo). La Baja California Sur è a UTC-7: un\'ora in meno della capitale, 8 e 9 ore indietro rispetto all\'Italia. Il Messico non usa più l\'ora legale. Conta l\'ora giusta sul biglietto del volo interno.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima',
      righe: [
        { voce: 'Città del Messico', valore: 'Febbraio e marzo secchi e soleggiati, notti fresche. Nella stagione secca, da novembre a maggio, l\'inquinamento dell\'aria ha picchi alti: cautela per chi ha problemi cardiaci o respiratori.', fonti: ['vs'] },
        { voce: 'Baja California Sur', valore: 'D\'inverno giornate calde e sole forte, sera fresca, mare a 20-22 °C; vento da nord che a volte cancella le uscite in barca. Uragani possibili da giugno a ottobre.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Sicurezza e salute',
      righe: [
        { voce: 'Città del Messico', valore: 'Borseggi in metro, nei terminal dei bus e nei mercati. Da evitare Tepito e Iztapalapa e, fuori città, Ecatepec, Naucalpan e Ciudad Nezahualcóyotl.', fonti: ['vs'] },
        { voce: 'Baja California Sur', valore: 'Non è fra le aree di particolare cautela. Viaggiare Sicuri chiede massima prudenza nello stato di Baja California, a nord (Tijuana, Ensenada), fuori da questo itinerario. Qui i rischi principali sono la strada di notte, le correnti del Pacifico e il sole.', fonti: ['vs'] },
        { voce: 'Mare', valore: 'Sulle spiagge aperte del Pacifico fra Todos Santos e Cabo non si nuota, tranne a Cerritos e nelle calette indicate. A Cabo il bagno solo dal lato del Mar di Cortez.' },
        ...sicurezzaMessico,
        ...saluteMessico,
        { voce: 'Quota', valore: 'A 2.240 metri i primi due giorni: ritmo lento, molta acqua, poco alcol.' },
        { voce: 'Sole e barca', valore: 'Crema reef safe, cappello e molta acqua anche d\'inverno; una pastiglia contro il mal di mare prima delle uscite.' },
      ],
    },
    {
      titolo: 'Con gli animali',
      righe: [
        { voce: 'Operatori', valore: 'Per lo squalo balena solo prestatori autorizzati da CONANP e DGVS, che ogni stagione pubblicano l\'elenco con barche e permessi. I tour non autorizzati costano meno ma non rispettano distanze e tempi, e rischiano il sequestro della barca.', fonti: ['posta-operatori'] },
        { voce: 'Squalo balena', valore: 'Niente contatto, distanza minima, niente flash, piccoli gruppi a turni di pochi minuti.' },
        { voce: 'Balene grigie', valore: 'In panga si sta seduti; non si inseguono e non si cercano: se una madre si avvicina, lo decide lei.' },
        { voce: 'Tartarughe', valore: 'Non si toccano, niente flash né torce, si sta dietro la linea indicata dai volontari.' },
      ],
    },
    {
      titolo: 'Truffe e fastidi',
      righe: [
        { voce: 'Taxi', valore: 'A Città del Messico solo taxi prepagati in aeroporto, taxi de sitio o app.', fonti: ['vs'] },
        { voce: 'Benzinai', valore: 'Pompa che parte da zero; contanti contando il resto ad alta voce, o carta senza perderla di vista.' },
        { voce: 'Multiproprietà', valore: 'All\'aeroporto di San José del Cabo e nella Marina di Cabo San Lucas venditori in divisa offrono tour gratis o sconti in cambio di una presentazione di mezza giornata: si passa oltre.' },
        { voce: 'Noleggio', valore: 'Assicurazione «a sorpresa» al banco: chiedi sempre il prezzo finale prima di prenotare.' },
        { voce: 'Borseggi', valore: 'In metro e nei mercati: zaino davanti, telefono in tasca chiusa.' },
      ],
    },
    {
      titolo: 'A tavola',
      righe: [
        { voce: 'Città del Messico', valore: 'Tacos al pastor, de suadero e de canasta; tamales e atole la mattina; quesadillas, che qui possono essere senza formaggio (va chiesto); churros con cioccolata; mercati di Coyoacán e San Juan; mezcalerías a Roma. I ristoranti d\'autore di Polanco e Roma si prenotano settimane prima.' },
        { voce: 'La Paz e Mar di Cortez', valore: 'Tacos de pescado e de camarón in pastella, ceviche, aguachile, almejas chocolatas alla brace, pescado zarandeado.' },
        { voce: 'Bahía Magdalena e Loreto', valore: 'Il pesce dei pescatori, alla brace o in ceviche, in ristoranti familiari.' },
        { voce: 'Todos Santos e Los Cabos', valore: 'Cucina più internazionale e cara; i tacos di strada di San José restano l\'opzione più semplice.' },
        { voce: 'Da bere', valore: 'Damiana, il liquore di erbe della Baja; vini della Valle de Guadalupe; birre artigianali locali.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '12 giorni, senza Loreto', valore: 'Quattro giorni a Città del Messico, quattro a La Paz (con Bahía Magdalena in andata e ritorno partendo all\'alba), uno a Todos Santos e due a Los Cabos. Si perde la balenottera azzurra, si guida molto meno.' },
        { voce: 'Laguna San Ignacio', valore: 'Nella Riserva della Biosfera di El Vizcaíno, la laguna degli incontri più ravvicinati con le balene grigie: circa quattro ore a nord di Loreto, estensione di 2-3 giorni. Più a nord, vicino a Guerrero Negro, Ojo de Liebre.' },
        { voce: 'Tutta la Transpeninsular', valore: 'Da Tijuana o Ensenada a Cabo, circa 1.700 km in tre settimane; Viaggiare Sicuri chiede massima prudenza nello stato di Baja California. In alternativa il traghetto Baja Ferries da Pichilingue a Mazatlán o Topolobampo.', fonti: ['vs'] },
        { voce: 'Fuori stagione', valore: 'Da maggio a ottobre mare, deserto e snorkeling senza cetacei, con caldo forte e uragani possibili fra agosto e ottobre; lo squalo balena torna fra ottobre e novembre.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Consolato onorario a La Paz', cosa: 'Stati di Baja California e Baja California Sur', indirizzo: 'Calle Marcelo Rubio 2030, entre Allende y Rosales, Col. Centro, 23000 La Paz', telefono: '+52 612 122 5728 · crconsulgurgo@hotmail.com', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Centro Médico ABC, Campus Observatorio', cosa: 'Città del Messico, privato, aperto 24 ore', indirizzo: 'Sur 136 n. 116, Col. Las Américas, Álvaro Obregón, 01120 CDMX', telefono: '+52 55 5230 8000', web: 'centromedicoabc.com', stato: 'ufficiale', fonti: ['abc'] },
      { nome: 'Central de Especialidades Médicas (Hospital Fidepaz)', cosa: 'La Paz, privato, aperto 24 ore', indirizzo: 'Delfines 110, Col. Fidepaz, 23090 La Paz', telefono: '+52 612 124 0400', stato: 'non-provato', avviso: 'Indirizzo e telefono da elenchi non ufficiali: riconfermali.', fonti: ['sa-lapaz'] },
      { nome: 'Hospiten San José del Cabo', cosa: 'Los Cabos, ospedale privato', indirizzo: 'Paseo de Las Misiones 266, Campo de Golf Fonatur, 23400 San José del Cabo', telefono: '+52 624 105 8550', web: 'hospiten.com', stato: 'ufficiale', fonti: ['hospiten-sjc'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Prenotazioni e ingressi',
      voci: [
        { nome: 'CONANP, Descubre ANP', cosa: 'Turni di Playa Balandra e braccialetti delle aree protette', web: 'descubreanp.conanp.gob.mx', stato: 'ufficiale', fonti: ['posta-balandra'] },
        { nome: 'Museo Frida Kahlo', cosa: 'Biglietti online a orario', web: 'museofridakahlo.org.mx', stato: 'ufficiale', fonti: ['frida'] },
        { nome: 'INAH, Lugares', cosa: 'Orari e tariffe di Teotihuacán, Templo Mayor, Museo di Antropologia', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-teoti'] },
        { nome: 'CMLL, Arena México', cosa: 'Calendario e biglietti della lucha libre', web: 'cmll.com', stato: 'usato', fonti: [] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Aeroméxico, Volaris, Viva', cosa: 'Volo Città del Messico-La Paz e rientro da San José del Cabo', stato: 'usato', fonti: [] },
        { nome: 'Ángeles Verdes', cosa: 'Assistenza stradale gratuita sulle federali', telefono: '078', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Baja Ferries', cosa: 'Traghetti da Pichilingue per Mazatlán e Topolobampo (variante)', web: 'bajaferries.com', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Informazioni ufficiali',
      voci: [
        { nome: 'Viaggiare Sicuri e Dove Siamo nel Mondo', cosa: 'Avvisi della Farnesina e registrazione del viaggio', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Città del Messico' },
      { voce: 'Taxi AICM-Condesa', costo: '300-450 MXN' },
      { voce: 'Teotihuacán', costo: '210 MXN' },
      { voce: 'Museo di Antropologia', costo: '210 MXN' },
      { voce: 'Casa Azul', costo: '320 MXN' },
      { voce: 'Trajinera a Xochimilco', costo: '600-700 MXN all\'ora', nota: 'a barca, indicativo' },
      { voce: 'Volo Città del Messico-La Paz', costo: '1.500-3.500 MXN', nota: 'indicativo' },
      { voce: 'Auto con assicurazione obbligatoria', costo: '900-1.800 MXN al giorno', nota: 'indicativo, più la benzina' },
      { voce: 'Squalo balena', costo: '1.500-2.500 MXN', nota: 'più braccialetto, 215 MXN nel 2025-2026' },
      { voce: 'Balandra', costo: '120 MXN' },
      { voce: 'Espíritu Santo', costo: '2.500-3.500 MXN', nota: 'quota del parco se non inclusa' },
      { voce: 'Panga per le balene grigie', costo: '1.500-2.000 MXN all\'ora', nota: 'a barca, fino a 6-8 persone' },
      { voce: 'Balenottera azzurra', costo: 'da 3.000 MXN' },
      { voce: 'Megattere a Cabo', costo: '80-130 USD', nota: 'barche condivise' },
      { voce: 'Hotel, 15 notti', nota: 'in alta stagione; Los Cabos la tappa più cara' },
      { voce: 'Spesa giornaliera a persona', costo: '1.500-2.200 MXN economico · 3.000-4.500 medio · oltre 7.000 alto', nota: 'circa 70-105 € · 140-210 € · oltre 330 €; doppia condivisa, auto divisa in due, voli esclusi' },
    ],
    nota: 'Tariffe INAH e Casa Azul ufficiali 2026; Balandra da stampa locale 2026; le altre cifre sono stime del programma del viaggio, da riverificare. In Baja è difficile scendere sotto la fascia economica per via di auto e barche.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità', 'Stampa di alloggi e volo di uscita', 'Patente italiana e internazionale', 'Carta di credito per il deposito dell\'auto', 'Polizza sanitaria', 'Prenotazioni di Casa Azul e Balandra', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Strati e una giacca leggera per le sere a Città del Messico', 'Felpa o antivento per la barca', 'Costume, telo e muta corta (o noleggio)', 'Cappello, occhiali da sole', 'Scarpe comode per la città e sandali da acqua'] },
    { gruppo: 'Mare e auto', voci: ['Maschera e boccaglio', 'Crema solare reef safe', 'Custodia stagna per il telefono', 'Borraccia e scorta d\'acqua in macchina', 'Mappe offline', 'Contanti in pesos in banconote piccole'] },
    { gruppo: 'Salute', voci: ['Rimedi per il mal di mare', 'Antidiarroico e gastroprotettore', 'Repellente', 'Adattatore per prese A/B'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'Il pieno, per favore', loc: 'lleno, por favor' },
        { it: 'Il prezzo comprende l\'assicurazione?', loc: '¿el precio incluye el seguro?' },
        { it: 'A che ora si esce in barca?', loc: '¿a qué hora sale la lancha?' },
      ],
    },
    {
      gruppo: 'In barca e in spiaggia',
      frasi: [
        { it: 'Balena grigia', loc: 'ballena gris' },
        { it: 'Squalo balena', loc: 'tiburón ballena' },
        { it: 'Leone marino', loc: 'lobo marino' },
        { it: 'Si può fare il bagno qui?', loc: '¿se puede nadar aquí?' },
        { it: 'Il braccialetto del parco', loc: 'el brazalete' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Poco piccante', loc: 'que no pique mucho' },
        { it: 'Senza ghiaccio', loc: 'sin hielo' },
        { it: 'Tacos di pesce', loc: 'tacos de pescado' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Città del Messico e Baja California Sur', path: '/viaggi/messico-cdmx-baja-california' },
    { titolo: 'Città del Messico', path: '/destinazioni/messico/citta-del-messico' },
    { titolo: 'La Paz ed Espíritu Santo', path: '/destinazioni/messico/la-paz-baja' },
    { titolo: 'Bahía Magdalena', path: '/destinazioni/messico/bahia-magdalena' },
    { titolo: 'Loreto', path: '/destinazioni/messico/loreto' },
    { titolo: 'Todos Santos', path: '/destinazioni/messico/todos-santos' },
    { titolo: 'Los Cabos', path: '/destinazioni/messico/los-cabos' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Stagioni degli animali, turni di Balandra e prezzi delle uscite cambiano ogni anno: prima di prenotare guarda le fonti ufficiali.',
  nonVerificato: [
    'Date ufficiali 2027 della stagione delle balene grigie a Bahía Magdalena (nel 2026: 1° gennaio-30 aprile)',
    'Costo 2026-2027 del braccialetto per lo squalo balena (215 MXN è il dato 2025-2026)',
    'Quota CONANP di Espíritu Santo e del Parque Nacional Bahía de Loreto',
    'Prezzi delle uscite in barca (squalo balena, Espíritu Santo, panga, balenottera azzurra, megattere): stime del viaggio e listini degli operatori',
    'Tariffe 2026 di Torre Latinoamericana, Palacio de Bellas Artes e Arena México',
    'Stato della salita alle piramidi di Teotihuacán a fine 2026',
    'Costo dell\'auto a noleggio con assicurazione e supplemento di riconsegna a San José del Cabo',
    'Telefono e indirizzo dell\'ospedale privato di La Paz (da elenchi non ufficiali)',
    'Coordinate degli aeroporti di La Paz e San José del Cabo e della Misión de San Javier: approssimate, da controllare sulla mappa',
    'Nomi di hotel e ristoranti: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'chilango', titolo: 'Chilango, tariffe INAH 2026 (7/1/2026)', url: 'https://www.chilango.com/que-hacer/arte-y-cultura/precios-de-entrada-museos-cdmx-zonas-arqueologicas-del-pais-2026/' },
    { id: 'inah-teoti', titolo: 'INAH, Lugares: zona archeologica di Teotihuacán', url: 'https://lugares.inah.gob.mx/en/fut-cultura/6731' },
    { id: 'poresto-teoti', titolo: 'Por Esto, Teotihuacán riapre dopo la sparatoria, Piramide della Luna chiusa (22/4/2026)', url: 'https://www.poresto.com/mexico/2026/4/22/reabre-teotihuacan-tras-balacera-con-fuerte-operativo-filas-largas-baja-afluencia-y-cierre-en-la-piramide-de-la-luna.amp.html' },
    { id: 'frida', titolo: 'Museo Frida Kahlo, biglietti ufficiali', url: 'https://boletos.museofridakahlo.org.mx/en/tickets/museo-frida-kahlo-cdmx' },
    { id: 'cronica-tb', titolo: 'Crónica, al via la stagione dello squalo balena a La Paz, 19/11/2026-30/4/2027 (22/11/2026)', url: 'https://www.cronica.com.mx/nacional/2026/11/22/arranca-temporada-del-tiburon-ballena-en-la-paz-baja-california/' },
    { id: 'zeta-tb', titolo: 'Zeta Tijuana, squalo balena: uscite rinviate per pochi esemplari (11/2026)', url: 'https://zetatijuana.com/2026/11/por-falta-de-ejemplares-retrasan-avistamiento-y-nado-con-el-tiburon-ballena/' },
    { id: 'posta-operatori', titolo: 'Posta BCS, come riconoscere un operatore autorizzato per lo squalo balena', url: 'https://www.posta.com.mx/bcs/como-saber-si-un-operador-esta-autorizado-para-tours-de-tiburon-ballena-en-la-paz/vl2128562' },
    { id: 'posta-balandra', titolo: 'Posta BCS, Playa Balandra: quanto costa e dove pagare', url: 'https://www.posta.com.mx/bcs/playa-balandra-2025-cuanto-cuesta-entrar-y-donde-pagar-la-entrada/vl2108485' },
    { id: 'meteored-balandra', titolo: 'Meteored, come visitare Playa Balandra (2026)', url: 'https://www.meteored.com.ar/noticias/ocio/donde-queda-y-como-visitar-playa-balandra-la-unica-playa-de-america-latina-que-entro-al-top-10-mundial-de-playas.html' },
    { id: 'posta-gris', titolo: 'Posta BCS, Festival e stagione della balena gris 2026', url: 'https://www.posta.com.mx/bcs/planeas-ver-ballenas-en-bcs-asi-sera-el-festival-de-la-ballena-gris-2026/vl2152244' },
    { id: 'abc', titolo: 'Centro Médico ABC, sedi', url: 'https://centromedicoabc.com/en/foreign-patients' },
    { id: 'sa-lapaz', titolo: 'Sección Amarilla, ospedali e cliniche di La Paz', url: 'https://www.seccionamarilla.com.mx/mapas/hospitales,-sanatorios-y-clínicas/baja-california-sur/la-paz/1' },
    { id: 'hospiten-sjc', titolo: 'Hospiten San José del Cabo', url: 'https://hospiten.com/en/hospitals/hospiten-san-jose-del-cabo' },
  ],
}
