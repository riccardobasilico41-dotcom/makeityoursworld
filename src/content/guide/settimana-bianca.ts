import type { Guida } from './types'

/**
 * Guida PDF «Settimana bianca in Italia». Il racconto viene da
 * src/content/viaggi/24-settimana-bianca.md e da src/content/viaggi-dati/settimana-bianca.ts.
 * Il viaggio è costruito su «un comprensorio dolomitico come esempio» e i passaggi in prima
 * persona sono in bozza: le schede sono impersonali. Confermati dall'autore solo due fatti:
 * fa settimane bianche da quando è piccolo, e la sua giornata tipo sugli sci (chiusura e consigli).
 * Come base d'esempio la guida usa Corvara in Alta Badia, sul giro del Sellaronda, perché le
 * foto del viaggio sono quasi tutte di quella zona: va detto al lettore.
 *
 * Prezzi e regole verificati sul web il 2/12/2026, fonti in fondo. Distanze: OSRM su
 * OpenStreetMap. Coordinate: Nominatim e voci di Wikipedia in italiano; quelle già usate in
 * dolomiti-roadtrip.ts per i passi.
 */

export const guidaSettimanaBianca: Guida = {
  slug: 'settimana-bianca',
  tripSlug: 'settimana-bianca',
  paese: 'Italia',
  titolo: 'Settimana bianca in Dolomiti',
  sottotitolo: 'Sette giorni sugli sci attorno al Sella: come scegliere data e quota, il Sellaronda, una giornata senza impianti. Con skipass 2026/27, obblighi di legge, soccorso e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Le settimane bianche le faccio da quando sono piccolo, nei weekend e per periodi più lunghi. Ci sono andato tante volte: il Sellaronda in tutti e due i sensi, il Giro della Grande Guerra, e in pratica tutto. Per questo qui ci sono più criteri che posti: la quota prima della fama, e la settimana scelta guardando il calendario, non l\'abitudine.',
    'Il viaggio è costruito su un comprensorio dolomitico come esempio. In questa guida la base è Corvara, in Alta Badia, sul giro del Sellaronda: chi dorme in Val Gardena, in Val di Fassa o ad Arabba fa lo stesso programma partendo da un\'altra valle. Le schede sono i sette giorni dell\'articolo.',
    'Rispetto al sito qui ci sono i prezzi Dolomiti Superski della stagione 2026/27 con le date di alta stagione, le regole della legge sulle piste (assicurazione RC obbligatoria, casco sotto i 18 anni, ARTVA pala e sonda fuori pista), gomme invernali, navette dagli aeroporti, ospedali e numeri. Ricontrolla prezzi e orari degli impianti prima di partire: cambiano ogni stagione.',
  ],
  cosaInPiu: [
    'Skipass Dolomiti Superski 2026/27: 89 € il giornaliero in alta stagione, 453 € i 6 giorni, con le date esatte delle due stagioni',
    'Il calcolo: quando conviene il 6 giorni e quando comprare online (sconto del 5%)',
    'La legge sulle piste in una pagina: RC obbligatoria con multa e ritiro dello skipass, casco fino a 18 anni, ARTVA, pala e sonda, alcol',
    'Il Sellaronda in pratica: senso, colori dei cartelli, orario limite per chiudere il giro',
    'Numeri di emergenza: il 112 in Alto Adige e Trentino, il 118 ad Arabba che è in Veneto',
    'Ospedali e ambulatori per turisti attorno al Sella, bollettino valanghe, navette FlySki',
    'La giornata sugli sci che consiglio sempre, budget, lista per la valigia, parole tedesche e ladine delle piste',
  ],
  tappe: [
    { nome: 'Aeroporto di Verona', gps: [45.39639, 10.88805], giorno: 'arrivo', etichetta: 'destra' },
    { nome: 'Bolzano', gps: [46.49811, 11.35478], giorno: 'treno e bus', etichetta: 'sinistra' },
    { nome: 'Selva di Val Gardena', gps: [46.55575, 11.76056], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Passo Gardena', gps: [46.5498, 11.8084], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Corvara in Badia', gps: [46.54957, 11.87403], giorno: 'base', etichetta: 'destra' },
    { nome: 'Passo Campolongo', gps: [46.51303, 11.87624], giorno: 'G3', etichetta: 'destra' },
    { nome: 'Arabba', gps: [46.4975, 11.87944], giorno: 'G3', etichetta: 'destra' },
    { nome: 'Passo Pordoi', gps: [46.4847, 11.8361], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Canazei', gps: [46.47688, 11.77107], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Passo Sella', gps: [46.5084, 11.7667], giorno: 'G3', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo e ritiro dell\'attrezzatura',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'Si arriva nel pomeriggio e si ritirano skipass e noleggio, prenotati online: costa meno e si salta la coda del primo giorno. Conviene salire in valle con la luce, perché gli ultimi tornanti sono i più ghiacciati. Gli scarponi si provano con calma, con le calze da neve: uno scarpone che fa male in negozio farà male il doppio dopo tre ore. La prima sera è leggera: spesa per le colazioni, la mappa del comprensorio, l\'app degli impianti, meteo e bollettino valanghe.',
      tratte: [
        { da: 'Aeroporto di Verona', a: 'Corvara in Badia', km: 217, minuti: 182 },
        { da: 'Bolzano', a: 'Corvara in Badia', km: 63, minuti: 76 },
      ],
      luoghi: [
        {
          nome: 'FlySki Shuttle (per la Val di Fassa)',
          orari: 'Sabato e domenica dal 19 dicembre 2026 al 29 marzo 2027',
          biglietto: '50 € a tratta adulti; gratis sotto gli 8 anni, metà prezzo 8-12 anni; dalla stazione di Trento 29 €',
          web: 'fassa.com/it/come-arrivare/fly-ski-shuttle',
          nota: 'Da Verona, Bergamo e (secondo la pagina inglese) Milano, Treviso e Venezia. Prenotazione online obbligatoria entro le 8 del venerdì, pagamento con carta.',
          fonti: ['flyski'],
        },
        {
          nome: 'Verso la Val Gardena e l\'Alta Badia',
          nota: 'Dall\'aeroporto di Verona ci sono bus diretti AltoAdigeBus, oppure il treno fino a Bolzano (circa 1h30) e poi il bus 350, un transfer o il taxi. Chi noleggia l\'auto chiede gomme invernali o catene.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Base d\'esempio Corvara, sulle piste se possibile: mezz\'ora di navetta con gli scarponi due volte al giorno pesa. Nome della struttura non annotato nel viaggio.',
      nota: 'Da controllare subito: cosa copre l\'assicurazione venduta con lo skipass e se la tua RC copre lo sci in pista. Senza RC si rischiano 100-150 € di multa e il ritiro dello skipass.',
      costiNoti: ['Noleggio set completo: 25-45 € al giorno (stima dell\'articolo)', 'FlySki Shuttle: 50 € a tratta'],
    },
    {
      numero: 2,
      titolo: 'Rodaggio e ricognizione',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'La giornata per capire il comprensorio: piste blu e rosse vicine all\'alloggio, dove batte il sole nelle varie ore, quali impianti sono lenti, dove sono i rifugi. Le piste battute nella notte sono al meglio nelle prime ore. Il versante est si scia al mattino, l\'ovest nel pomeriggio. Pranzo in rifugio presto, verso mezzogiorno, o dopo l\'una e mezza. Si smette prima che le gambe cedano: molte cadute arrivano a fine giornata, con la stanchezza e la luce piatta.',
      tratte: [],
      senzaStrada: 'Sugli sci dentro il comprensorio. Molti alloggi danno una carta ospite con gli skibus di valle.',
      luoghi: [
        {
          nome: 'Skipass Dolomiti Superski',
          biglietto: '2026/27, adulti: giornaliero 89 € in alta stagione, 80 € in stagione ordinaria; junior (nati 2009-2018) 62/56 €; senior (nati nel 1961 o prima) 80/72 €',
          web: 'dolomitisuperski.com',
          nota: 'Online con almeno due giorni di anticipo: sconto del 5%. Il gestore pubblica in tempo reale impianti e piste aperti sull\'app e sul sito.',
          fonti: ['money-skipass', 'dss-comunicato'],
        },
      ],
      mangiare: [],
      dormire: 'Stessa base.',
      nota: 'Casco obbligatorio per legge fino ai 18 anni. La sera, zaino leggero, acqua e crema solare per il giorno dopo.',
      costiNoti: ['Skipass giornaliero alta stagione: 89 €', 'Pranzo in rifugio: qualche decina di euro a persona (stima dell\'articolo)'],
    },
    {
      numero: 3,
      titolo: 'Il giro del Sellaronda',
      paginaSito: '/esperienze/italia/sellaronda',
      racconto:
        'Il giro completo attorno al massiccio del Sella: quattro passi (Gardena, Campolongo, Pordoi, Sella) e quattro valli (Val Gardena, Alta Badia, Arabba, Val di Fassa), circa 26 chilometri di discese e altrettanti di risalite. Piste quasi tutte blu e rosse; stanca la lunghezza. Si parte alle nove, nel senso che si preferisce: io l\'ho fatto tante volte in tutti e due, e vanno bene entrambi. Pranzo a metà giro su un passo, senza allungarlo. A metà pomeriggio si guarda l\'orologio a ogni impianto: in ritardo si taglia.',
      tratte: [
        { da: 'Corvara', a: 'giro del Sellaronda (sugli sci)', km: 26, minuti: 360, mezzo: 'sci e impianti, 26 km di discese', nelMioViaggio: 'la giornata intera' },
        { da: 'Corvara', a: 'Arabba (in auto, se serve recuperare)', km: 10, minuti: 14 },
      ],
      luoghi: [
        {
          nome: 'Sellaronda, senso e orari',
          gps: [46.5084, 11.7667],
          nota: 'Cartelli verdi in senso antiorario, arancioni in senso orario; il verde è considerato un po\' più facile. Secondo l\'ufficio turistico della Val Gardena, per chiudere il giro verde bisogna essere al Passo Gardena entro le 16 e aver superato l\'ultimo tratto entro le 15:30. Serve lo skipass Dolomiti Superski, quello di una valle non basta.',
          fonti: ['valgardena-sellaronda', 'valgardena-verde', 'articolo'],
        },
        { nome: 'Passo Campolongo', gps: [46.51303, 11.87624], fonti: ['wiki-coord'] },
        {
          nome: 'In alternativa: il Giro della Grande Guerra',
          gps: [46.5285, 12.0091],
          nota: 'L\'altro anello, che ho fatto anch\'io: circa 80 km attorno al Col di Lana tra Alta Badia, Arabba, Passo Falzarego, Lagazuoi e Armentarola, con la discesa di 12 km dal Lagazuoi. In senso antiorario c\'è un tratto trainato dai cavalli. Taxi, skibus e traino si pagano a parte, fuori dallo skipass. Coordinate: rifugio Lagazuoi.',
          fonti: ['dss-grande-guerra', 'wiki-coord'],
        },
        { nome: 'Arabba', gps: [46.4975, 11.87944], nota: 'È in provincia di Belluno (Veneto): qui per ambulanza e soccorso si chiama il 118.', fonti: ['nue', 'wiki-coord'] },
        { nome: 'Passo Pordoi', gps: [46.4847, 11.8361], fonti: ['wiki-coord'] },
        { nome: 'Passo Sella', gps: [46.5084, 11.7667], fonti: ['wiki-coord'] },
        { nome: 'Passo Gardena', gps: [46.5498, 11.8084], fonti: ['wiki-coord'] },
      ],
      mangiare: [],
      dormire: 'Stessa base.',
      nota: 'Da controllare la sera prima: il vento, che chiude gli impianti dei passi. Rientrare in taxi dalla valle sbagliata costa caro; i bus di valle ci mettono due ore.',
    },
    {
      numero: 4,
      titolo: 'Giornata tecnica o riposo attivo',
      paginaSito: '/esperienze/italia/scialpinismo-ciaspole',
      racconto:
        'A metà settimana le gambe si fanno sentire. Chi scia bene sceglie un settore impegnativo, con le nere al mattino e le rosse lunghe al pomeriggio, e semmai un po\' di fuoripista con una guida alpina, che decide in base al bollettino e alla neve: a volte la risposta è restare in pista. Il fatto che altri escano dal battuto non dice nulla sulla sicurezza del pendio. Chi vuole staccare fa ciaspole o fondo, oppure una mattina alle terme, e mette gli sci in manutenzione.',
      tratte: [],
      senzaStrada: 'Nel comprensorio o a piedi in valle. Gli anelli di fondo partono quasi sempre dal fondovalle.',
      luoghi: [
        {
          nome: 'Bollettino valanghe Euregio',
          web: 'avalanche.report',
          nota: 'Alto Adige, Tirolo e Trentino, ogni giorno, scala da 1 a 5 con esposizioni e quote più pericolose. Per Arabba e il Bellunese vale il bollettino di ARPA Veneto.',
          fonti: ['euregio', 'arpav'],
        },
      ],
      mangiare: [],
      dormire: 'Stessa base.',
      nota: 'Fuori dalle piste controllate la legge impone ARTVA, pala e sonda a chi fa fuoripista, scialpinismo o ciaspole dove c\'è rischio valanghe. Guida o maestro si prenotano il giorno prima; le piste di fondo hanno spesso un biglietto a parte.',
    },
    {
      numero: 5,
      titolo: 'Scialpinismo, o la montagna senza impianti',
      paginaSito: '/esperienze/italia/scialpinismo-ciaspole',
      racconto:
        'Si sale con le pelli di foca sotto gli sci, per un paio d\'ore, poi si tolgono le pelli e si scende su neve che non ha toccato nessuno. Si parte presto, con la neve dura e fredda, e si rientra entro il primo pomeriggio, prima che il sole la scaldi. La prima volta si va con una guida alpina, dopo un corso di autosoccorso: ARTVA, pala e sonda non servono se non si sanno usare. Alternativa senza rischio: un itinerario segnato con le ciaspole.',
      tratte: [],
      senzaStrada: 'Partenza dal fondovalle o da un impianto, secondo l\'itinerario scelto dalla guida.',
      luoghi: [
        {
          nome: 'Guide alpine',
          nota: 'Il costo dell\'uscita si divide tra i partecipanti: chiedilo quando prenoti. Sci, attacchi e pelli si noleggiano nei negozi specializzati (30-50 € al giorno secondo l\'articolo); il kit di autosoccorso spesso lo dà la guida.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Stessa base.',
      nota: 'Bollettino letto la sera prima e ricontrollato al mattino. Thermos, guanti di ricambio, uno strato asciutto per la discesa.',
      costiNoti: ['Noleggio attrezzatura da scialpinismo: 30-50 € al giorno (stima dell\'articolo); guida alpina a parte'],
    },
    {
      numero: 6,
      titolo: 'La giornata lunga',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'La giornata che consiglio sempre: si sale appena aprono gli impianti, per essere tra i primi sulle piste appena battute, uno spuntino al volo a metà mattina e poi si tira fino alle due, due e mezza. A quel punto si stacca in baita e si smette. Il pranzo lo fai quando c\'è meno gente, e nel pomeriggio, quando le piste sono più «mangiate», sei già a posto. È il giorno del pranzo lungo in un rifugio prenotato; chi ha ancora energie la sera trova lo sci notturno dove c\'è.',
      tratte: [],
      senzaStrada: 'Sugli sci, dalla prima corsa.',
      luoghi: [
        {
          nome: 'Rifugio di pista',
          nota: 'In alta stagione i migliori si prenotano anche a pranzo, per telefono il giorno prima, chiedendo un tavolo al sole. Canederli, polenta, gulasch, casunziei.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Stessa base. La sera si saldano gli extra dell\'alloggio per partire più leggeri.',
      nota: 'Lo sci notturno c\'è solo in alcune località e in alcune sere, con biglietto a parte: chiedi all\'ufficio turistico.',
    },
    {
      numero: 7,
      titolo: 'Ultima mattina e rientro',
      paginaSito: '/destinazioni/italia/sciare-in-italia',
      racconto:
        'Mezza giornata sugli sci, la riconsegna del noleggio e la partenza. Prima i bagagli in auto o nel deposito dell\'hotel, poi qualche discesa vicino al paese. L\'ultima mattina non è quella per provare la nera evitata tutta la settimana: con le gambe stanche e la testa alla strada, è il momento in cui ci si fa male. Verso mezzogiorno si riconsegnano sci e scarponi e si recupera la cauzione della tessera. Il sabato il traffico di rientro c\'è sempre: o molto presto o nel pomeriggio.',
      tratte: [{ da: 'Corvara in Badia', a: 'Aeroporto di Verona', km: 217, minuti: 182 }],
      luoghi: [
        {
          nome: 'Viabilità e catene',
          nota: 'Prima di partire guarda traffico e obblighi sulle app e sui siti delle autostrade (A22 del Brennero) e il bollettino delle strade provinciali.',
          fonti: ['articolo'],
        },
      ],
      mangiare: [],
      dormire: 'Rientro.',
      nota: 'Controlla se il pacchetto skipass copre già l\'ultimo giorno prima di comprare la mezza giornata.',
    },
  ],
  mappa: {
    percorso: ['Passo Gardena', 'Corvara', 'Passo Campolongo', 'Arabba', 'Passo Pordoi', 'Canazei', 'Passo Sella', 'Selva', 'Passo Gardena'],
    ritorno: ['Aeroporto di Verona', 'Bolzano', 'Corvara'],
    legenda: 'Linea piena: il giro del Sellaronda sugli sci in senso antiorario (verde), partendo da Corvara. Tratteggio: l\'arrivo in auto da Verona via Bolzano. Corvara è la base d\'esempio della guida.',
    notaTempi: 'Tempi stradali stimati senza traffico (OSRM su OpenStreetMap). D\'inverno, con neve e il traffico del sabato, conta anche il doppio. Il tempo del Sellaronda è quello dell\'articolo.',
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  pass: {
    nome: 'Dolomiti Superski',
    titolo: 'Dolomiti Superski: quale skipass',
    occhiello: 'Stagione 2026/27, adulti, prezzi di biglietteria',
    regola: 'Per il Sellaronda serve lo skipass Dolomiti Superski: quello di una sola valle non basta. Su sei giorni il plurigiornaliero costa meno di sei giornalieri; online, almeno due giorni prima, c\'è il 5% di sconto. Alta stagione: 20 dicembre 2026-9 gennaio 2027 e 31 gennaio-20 marzo 2027. Stagione ordinaria: 28 novembre-19 dicembre 2026, 10-30 gennaio 2027 e dal 21 marzo a fine stagione.',
    scenari: [
      { situazione: 'Sei giorni sugli sci, tutti su più valli', scelta: '6 giorni Dolomiti Superski: 453 € in alta stagione, 407 € in ordinaria' },
      { situazione: 'Settimana dopo l\'Epifania (10-30 gennaio)', scelta: 'Stagione ordinaria: 80 € il giornaliero, 407 € i 6 giorni. È la finestra che l\'articolo consiglia' },
      { situazione: 'Due o tre giorni sciati, gli altri ciaspole o scialpinismo', scelta: 'Giornalieri, comprati online con due giorni di anticipo (circa 84,55 € in alta stagione)' },
      { situazione: 'Pacchetto con l\'alloggio', scelta: 'Confronta con il prezzo di listino: secondo l\'articolo skipass e alloggio insieme fanno risparmiare' },
    ],
    calcolo: [
      { voce: 'Sei giornate, alta stagione', senzaPass: 534, conPass: 453 },
      { voce: 'Sei giornate, stagione ordinaria', senzaPass: 480, conPass: 407 },
    ],
    calcoloTitolo: 'Sei giorni: giornalieri contro plurigiornaliero (€, adulto)',
    esito: 'Su una settimana intera di sci il 6 giorni fa risparmiare 73-81 euro a persona. Spostare la settimana in gennaio dopo l\'Epifania ne fa risparmiare altri 46.',
    fonti: ['money-skipass', 'dss-comunicato'],
  },
  primaDiPartire: [
    {
      titolo: 'Quando e dove',
      righe: [
        { voce: 'Natale e Capodanno', valore: 'Le due settimane più care dell\'anno, fino al 40% in più rispetto a gennaio secondo l\'articolo. Piste affollate e prenotazioni mesi prima.' },
        { voce: 'Gennaio dopo l\'Epifania', valore: 'La finestra migliore per rapporto qualità-prezzo: per Dolomiti Superski è stagione ordinaria dal 10 al 30 gennaio 2027.', fonti: ['money-skipass'] },
        { voce: 'Febbraio', valore: 'Neve in media più affidabile, ma ci sono le vacanze scolastiche e le code nelle ore centrali.' },
        { voce: 'Marzo e inizio aprile', valore: 'Giornate lunghe, sole, prezzi in calo; neve dura al mattino e marcia nel pomeriggio. Serve alta quota.' },
        { voce: 'La quota', valore: 'Sopra i 2.000 metri di partenza si scia con ragionevole certezza; sotto i 1.800 si dipende dalla neve programmata. Sceglila prima della fama.' },
        { voce: 'Altri comprensori 2026/27', valore: 'Giornaliero adulto: Cervinia 64 €, Cervino con Zermatt 88 €, Livigno 66-74,50 €, Vialattea 54-62 €, Madonna di Campiglio 75-89 €.', fonti: ['money-skipass'] },
      ],
    },
    {
      titolo: 'La legge sulle piste (d.lgs. 40/2021)',
      righe: [
        { voce: 'Assicurazione RC', valore: 'Dal 1° gennaio 2022 chi scia sulle piste deve avere una polizza di responsabilità civile per i danni agli altri. Si compra anche alla cassa con lo skipass. Senza: multa da 100 a 150 € e ritiro dello skipass.', fonti: ['dlgs40', 'skytg24-rc'] },
        { voce: 'Casco', valore: 'Obbligatorio fino ai 18 anni.', fonti: ['dlgs40'] },
        { voce: 'ARTVA, pala e sonda', valore: 'Obbligatori per chi fa fuoripista, scialpinismo o escursioni con le ciaspole in ambiente innevato dove c\'è rischio valanghe.', fonti: ['dlgs40', 'ildolomiti-artva'] },
        { voce: 'Alcol e droghe', valore: 'Vietato sciare sotto il loro effetto: multe da 250 a 1.000 €.', fonti: ['dlgs40'] },
        { voce: 'Cosa copre l\'assicurazione dello skipass', valore: 'Leggi le condizioni: RC, soccorso in pista, rimborso dello skipass e spese mediche sono coperture diverse.' },
      ],
    },
    {
      titolo: 'Soccorso e salute',
      righe: [
        { voce: 'Il soccorso si paga', valore: 'In Trentino l\'elicottero costa il ticket di 36,15 € se l\'intervento serve; 750 € se sei illeso ma bloccato e non vai in ospedale; intervento inutile pagato per intero, 98-140 € al minuto di volo. Alto Adige e Veneto hanno regole proprie.', fonti: ['elisoccorso-tn'] },
        { voce: 'Tessera CAI', valore: 'Comprende una polizza infortuni con il soccorso alpino per i soci; il rinnovo scade il 31 marzo.', fonti: ['cai-assicurazioni'] },
        { voce: 'Tessera sanitaria', valore: 'Sei in Italia: pronto soccorso e guardia medica con la tessera sanitaria.' },
        { voce: 'Ambulatori per turisti', valore: 'In Val di Fassa c\'è l\'ambulatorio per turisti di Canazei (si accede chiamando la centrale).', fonti: ['asuit-canazei'] },
      ],
    },
    {
      titolo: 'Arrivare, auto e mezzi',
      righe: [
        { voce: 'Aeroporti', valore: 'Verona (VRN), Venezia (VCE), Treviso (TSF), poi Bergamo (BGY) e Innsbruck (INN).' },
        { voce: 'FlySki Shuttle', valore: 'Val di Fassa, sabato e domenica dal 19/12/2026 al 29/3/2027: 50 € a tratta, prenotazione entro le 8 del venerdì.', fonti: ['flyski'] },
        { voce: 'Gomme invernali o catene', valore: 'Obbligo nazionale dal 15 novembre al 15 aprile sulle strade indicate dai cartelli, anche senza neve; le date possono cambiare per ordinanza. Multe da 41 a 168 € in città e da 84 a 335 € fuori (importi riportati dalla stampa).', fonti: ['gomme'] },
        { voce: 'Mobilcard Alto Adige', valore: 'Bus e treni regionali dell\'Alto Adige: 22 € per 1 giorno, 32 € per 3, 52 € per 7 (prezzi 2026). Molti alloggi danno una carta ospite con gli skibus.', fonti: ['mobilcard'] },
        { voce: 'Soccorso stradale', valore: 'ACI Global 803.116 per i soci.', fonti: ['aci'] },
      ],
    },
    {
      titolo: 'Fuoripista e meteo',
      righe: [
        { voce: 'Bollettino valanghe', valore: 'avalanche.report (Euregio: Alto Adige, Trentino, Tirolo); per il Bellunese ARPA Veneto. Scala da 1 a 5.', fonti: ['euregio', 'arpav'] },
        { voce: 'Meteo', valore: 'meteo.provincia.bz.it, meteotrentino.it, arpa.veneto.it.', fonti: ['meteo-bz', 'meteo-tn', 'arpav'] },
        { voce: 'Regola', valore: 'Fuori dal battuto si va con una guida, dopo aver letto il bollettino, con ARTVA, pala e sonda e sapendo usarli.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: '112, Alto Adige e Trentino (Corvara, Selva, Canazei)', valore: 'Numero unico europeo attivo: smista a polizia, carabinieri, vigili del fuoco, ambulanza, soccorso alpino e soccorso piste.', fonti: ['nue'] },
      { voce: '118, Arabba e Passo Pordoi lato veneto (provincia di Belluno)', valore: 'In Veneto il 112 non era ancora attivo a novembre 2026: al 112 risponde l\'Arma dei Carabinieri. Per ambulanza e soccorso alpino chiama il 118.', fonti: ['nue', 'ulss1'] },
      { voce: 'Polizia · Vigili del fuoco (dove il 112 non è attivo)', valore: '113 · 115', fonti: ['nue'] },
      { voce: 'Guardia medica, cure non urgenti', valore: '116117', fonti: ['ulss1', 'asuit'] },
      { voce: 'Soccorso stradale ACI (soci)', valore: '803.116', fonti: ['aci'] },
      { voce: 'In pista', valore: 'Ogni comprensorio ha il soccorso piste: il numero è sul retro dello skipass e sulla mappa. In dubbio, 112 o 118.' },
    ],
    ambasciata: [
      {
        nome: 'Non serve: sei in Italia',
        cosa: 'Documenti persi o rubati: denuncia a Polizia o Carabinieri (anche il 112); la carta d\'identità si rifà al Comune',
        web: 'cartaidentita.interno.gov.it',
        stato: 'ufficiale',
        fonti: ['cie'],
      },
    ],
    ospedali: [
      { nome: 'Ospedale di Brunico', cosa: 'Pronto soccorso, il più vicino all\'Alta Badia', indirizzo: 'Via Ospedale 11, Brunico', telefono: '+39 0474 581 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Bressanone', cosa: 'Per la Val Gardena', indirizzo: 'Via Dante 51, Bressanone', telefono: '+39 0472 812 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Bolzano', cosa: 'Ospedale centrale dell\'Alto Adige', indirizzo: 'Via Lorenz Böhler 5, Bolzano', telefono: '+39 0471 438 111', stato: 'ufficiale', fonti: ['asdaa'] },
      { nome: 'Ospedale di Agordo', cosa: 'ULSS 1 Dolomiti, pronto soccorso: lato Arabba', indirizzo: 'Via Fontana 36, Agordo (BL)', telefono: '0437 645111', stato: 'ufficiale', fonti: ['ulss1-agordo'] },
      { nome: 'Ambulatorio per turisti, Canazei', cosa: 'Assistenza medica ai turisti in Val di Fassa', indirizzo: 'Streda de Cercenà 18, c/o ambulatorio comunale, Canazei', stato: 'ufficiale', avviso: 'Si accede chiamando la Centrale operativa integrata; periodi e orari da verificare sul sito dell\'azienda sanitaria.', fonti: ['asuit-canazei'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Sci e impianti',
      voci: [
        { nome: 'Dolomiti Superski', cosa: 'Skipass, prezzi, impianti e piste aperti in tempo reale', web: 'dolomitisuperski.com', stato: 'ufficiale', fonti: ['dss-comunicato'] },
        { nome: 'Alta Badia', cosa: 'Ufficio turistico, impianti aperti', web: 'altabadia.org', stato: 'ufficiale', fonti: ['altabadia'] },
        { nome: 'Dolomites Val Gardena', cosa: 'Ufficio turistico, Sellaronda', web: 'valgardena.it', telefono: '+39 0471 777777', stato: 'ufficiale', fonti: ['valgardena'] },
        { nome: 'ApT Val di Fassa', cosa: 'Ufficio turistico e FlySki Shuttle', web: 'fassa.com', stato: 'ufficiale', fonti: ['flyski'] },
      ],
    },
    {
      gruppo: 'Sicurezza e trasporti',
      voci: [
        { nome: 'Euregio, bollettino valanghe', cosa: 'Alto Adige, Trentino, Tirolo', web: 'avalanche.report', stato: 'ufficiale', fonti: ['euregio'] },
        { nome: 'Südtirolmobil', cosa: 'Bus e treni dell\'Alto Adige, Mobilcard', web: 'suedtirolmobil.info', telefono: '+39 0471 220880', stato: 'ufficiale', fonti: ['mobilcard'] },
        { nome: 'ACI Global', cosa: 'Soccorso stradale per i soci ACI', web: 'aciglobal.it', telefono: '803.116', stato: 'ufficiale', fonti: ['aci'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Skipass Dolomiti Superski 6 giorni', costo: '453 € alta · 407 € ordinaria', nota: 'adulto, 2026/27' },
      { voce: 'Skipass giornaliero', costo: '89 € alta · 80 € ordinaria', nota: '5% in meno online' },
      { voce: 'Noleggio set completo', costo: '25-45 € al giorno', nota: 'stima dell\'articolo, meno sul settimanale' },
      { voce: 'Assicurazione RC sci', nota: 'obbligatoria; si compra anche alla cassa' },
      { voce: 'Alloggio 6 notti', nota: 'mezza pensione o appartamento; pacchetto con skipass da confrontare' },
      { voce: 'Pranzi in rifugio', nota: 'qualche decina di euro a persona al giorno' },
      { voce: 'Guida alpina e noleggio da scialpinismo', costo: '30-50 € al giorno di noleggio', nota: 'guida a parte' },
      { voce: 'Ciaspole', costo: '10-15 € al giorno', nota: 'stima della scheda del sito' },
      { voce: 'FlySki Shuttle', costo: '50 € a tratta' },
      { voce: 'Benzina, A22, parcheggi' },
      { voce: 'Imposta di soggiorno', nota: 'si paga all\'alloggio' },
    ],
    nota: 'Prezzi skipass e navetta per la stagione 2026/27, le altre cifre sono stime dell\'articolo. Il viaggio non ha annotato date, alloggio e prezzi pagati: le righe vuote le riempi tu. L\'articolo indicava 86 € e 77 € per il giornaliero: erano i prezzi 2025/26.',
  },
  valigia: [
    {
      gruppo: 'Documenti e soldi',
      voci: ['Carta d\'identità e tessera sanitaria', 'Polizza RC sci (o comprala con lo skipass)', 'Tessera CAI se ce l\'hai', 'Prenotazioni di skipass, noleggio, rifugi e guida', 'Contanti per i rifugi senza linea', 'Questa guida stampata'],
    },
    {
      gruppo: 'Sulla neve',
      voci: ['Casco (obbligatorio sotto i 18 anni)', 'Maschera e occhiali da sole', 'Calze da sci, due paia', 'Sottotuta termico, pile, giacca e pantaloni impermeabili', 'Guanti e guanti di ricambio', 'Scaldacollo e sottocasco', 'Crema solare alta e burrocacao'],
    },
    {
      gruppo: 'Zaino del giorno',
      voci: ['Borraccia o thermos', 'Uno strato in più per i passi', 'Telefono carico e power bank', 'Mappa del comprensorio e app degli impianti', 'Snack per lo spuntino di metà mattina'],
    },
    {
      gruppo: 'Fuoripista e auto',
      voci: ['ARTVA, pala e sonda (se esci dal battuto)', 'Catene o gomme invernali', 'Raschietto per il ghiaccio', 'Asciuga-scarponi o giornali per asciugarli'],
    },
  ],
  lingua: {
    nome: 'Parole delle piste in tedesco e ladino',
    pronuncia: 'In Italia il frasario non serve. In Alto Adige però cartelli, impianti e piste sono anche in tedesco e in Val Badia e Val Gardena in ladino: qui ci sono le parole che si incontrano sugli sci e le sigle della legge.',
  },
  frasario: [
    {
      gruppo: 'Impianti e piste',
      frasi: [
        { it: 'Seilbahn · Kabinenbahn · Sessellift', loc: 'Funivia · cabinovia · seggiovia' },
        { it: 'Bergstation · Talstation', loc: 'Stazione a monte · a valle' },
        { it: 'Talabfahrt', loc: 'Pista di rientro a valle' },
        { it: 'Geschlossen · Offen', loc: 'Chiuso · aperto' },
        { it: 'Letzte Fahrt', loc: 'Ultima corsa' },
        { it: 'Joch · Jouf', loc: 'Passo (tedesco · ladino)', nota: 'Grödner Joch = Passo Gardena' },
      ],
    },
    {
      gruppo: 'Colori e sigle',
      frasi: [
        { it: 'Blu · rossa · nera', loc: 'Pista facile · media · difficile' },
        { it: 'Cartello verde · arancione', loc: 'Sellaronda in senso antiorario · orario' },
        { it: 'ARTVA', loc: 'Apparecchio di ricerca dei travolti in valanga: obbligatorio fuori pista' },
        { it: 'Grado di pericolo 1-5', loc: 'Scala del bollettino valanghe: 1 debole, 2 moderato, 3 marcato, 4 forte, 5 molto forte' },
        { it: 'RC', loc: 'Responsabilità civile: assicurazione obbligatoria sulle piste' },
      ],
    },
    {
      gruppo: 'In rifugio',
      frasi: [
        { it: 'Hütte · Alm · Ütia', loc: 'Rifugio · malga · rifugio in ladino' },
        { it: 'Knödel · canederli', loc: 'Gnocchi di pane, in brodo o al burro' },
        { it: 'Casunziei', loc: 'Mezzelune ripiene (rape rosse o spinaci), tipiche ampezzane e ladine' },
        { it: 'Kaiserschmarrn', loc: 'Frittata dolce sminuzzata con marmellata di mirtilli rossi' },
        { it: 'Tisch reservieren', loc: 'Prenotare un tavolo' },
      ],
    },
    {
      gruppo: 'Salute e soccorso',
      frasi: [
        { it: 'Pistenrettung · Bergrettung', loc: 'Soccorso piste · soccorso alpino' },
        { it: 'Erste Hilfe · Notaufnahme', loc: 'Pronto soccorso' },
        { it: 'Apotheke', loc: 'Farmacia' },
        { it: 'Guardia medica · 116117', loc: 'Medico per i problemi non urgenti' },
      ],
    },
  ],
  numeri: [
    { it: '112', loc: 'Emergenze in Alto Adige e Trentino, numero unico' },
    { it: '118', loc: 'Ambulanza e soccorso ad Arabba e nel Bellunese' },
    { it: '113', loc: 'Polizia, dove il 112 non è attivo' },
    { it: '115', loc: 'Vigili del fuoco, dove il 112 non è attivo' },
    { it: '116117', loc: 'Guardia medica e cure non urgenti' },
    { it: '803.116', loc: 'Soccorso stradale ACI per i soci' },
    { it: '+39 0474 581 111', loc: 'Ospedale di Brunico' },
    { it: '+39 0472 812 111', loc: 'Ospedale di Bressanone' },
    { it: '0437 645111', loc: 'Ospedale di Agordo' },
    { it: '+39 0471 777777', loc: 'Val Gardena, ufficio turistico' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Settimana bianca in Italia', path: '/viaggi/settimana-bianca' },
    { titolo: 'Italia, scheda paese', path: '/destinazioni/italia' },
    { titolo: 'Sciare in Italia', path: '/destinazioni/italia/sciare-in-italia' },
    { titolo: 'Dolomiti', path: '/destinazioni/italia/dolomiti' },
    { titolo: 'Sellaronda', path: '/esperienze/italia/sellaronda' },
    { titolo: 'Scialpinismo e ciaspole', path: '/esperienze/italia/scialpinismo-ciaspole' },
  ],
  nonVerificato: [
    'Prezzi Dolomiti Superski 2026/27 letti da Money.it, che riporta il comunicato del gestore: il PDF e il sito ufficiale non si sono aperti',
    'Prezzo dello stagionale (l\'articolo dice circa 970 €)',
    'Orari degli impianti del Sellaronda: l\'orario limite viene dall\'ufficio turistico della Val Gardena, non dai gestori',
    'Costi dell\'elisoccorso in Alto Adige e Veneto',
    'Importo esatto delle multe per le gomme invernali (fonti di stampa discordanti) e date di eventuali ordinanze provinciali',
    'Esistenza e orari della guardia medica turistica invernale in Alta Badia e Val Gardena; periodi dell\'ambulatorio di Canazei',
    'Ospedale di Cavalese per la Val di Fassa: indirizzo e telefono non controllati',
    'Bus AltoAdigeBus da Verona, bus 350 da Bolzano: dati dell\'articolo, orari 2026/27 non ricontrollati',
    'Noleggio, pranzi in rifugio, ciaspole, scialpinismo: stime dell\'articolo',
    'Base, alloggio, date e prezzi pagati: il viaggio non li annota (Corvara è una base d\'esempio scelta per la guida)',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Skipass, orari degli impianti e regole sulla circolazione invernale cambiano ogni stagione: prima di pagare guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'articolo', titolo: 'Make It Yours World, Settimana bianca in Italia (informazioni verificate a settembre 2026)', url: 'https://makeityoursworld.vercel.app/viaggi/settimana-bianca' },
    { id: 'money-skipass', titolo: 'Money.it, skipass 2026/2027: quanto costa sciare quest\'inverno', url: 'https://www.money.it/skipass-2026-2027-quanto-costa-sciare-quest-inverno' },
    { id: 'dss-comunicato', titolo: 'Dolomiti Superski, comunicato stampa inverno 2026/27: novità e prezzi', url: 'https://www.dolomitisuperski.com/dam/jcr:92f51c2d-ec03-4c05-9a48-8cf67db8e301/Dolomiti_Superski_Comunicato_Stampa_Inverno_2026_27_Novita_Prezzi.pdf' },
    { id: 'valgardena-sellaronda', titolo: 'Val Gardena, il Sellaronda', url: 'https://www.val-gardena.com/it/inverno/sellaronda/' },
    { id: 'dss-grande-guerra', titolo: 'Dolomiti Superski, il Giro della Grande Guerra', url: 'https://www.dolomitisuperski.com/it/esperienze/attivita-invernali-dolomitisuperski/giri-sciistici/grande-guerra' },
    { id: 'valgardena-verde', titolo: 'Val Gardena, Sellaronda verde in senso antiorario', url: 'https://www.val-gardena.com/it/escursioni/dettaglio/sellaronda-verde-in-senso-antiorario/' },
    { id: 'flyski', titolo: 'ApT Val di Fassa, FlySki Shuttle 2026/27', url: 'https://www.fassa.com/it/come-arrivare/fly-ski-shuttle' },
    { id: 'dlgs40', titolo: 'D.lgs. 28 febbraio 2021, n. 40 (sicurezza nelle discipline sportive invernali)', url: 'https://www.fiscoetasse.com/files/11947/dlgs-del-28022021-40.pdf' },
    { id: 'skytg24-rc', titolo: 'Sky TG24, sci: dal 2022 obbligo di polizza per tutti', url: 'https://tg24.sky.it/economia/2021/11/08/piste-da-sci-polizza-regole' },
    { id: 'ildolomiti-artva', titolo: 'il Dolomiti, ARTVA, pala e sonda obbligatori; casco fino a 18 anni', url: 'https://www.ildolomiti.it/montagna/2021/dal-2022-anche-i-ciaspolatori-dovranno-dotarsi-di-artva-pala-e-sonda-sulle-piste-da-sci-obbligo-del-casco-spostato-fino-ai-18-anni' },
    { id: 'gomme', titolo: 'Sky TG24, gomme invernali: quando scatta l\'obbligo e sanzioni', url: 'https://tg24.sky.it/economia/2022/11/07/obbligo-gomme-invernali' },
    { id: 'euregio', titolo: 'Euregio, bollettino valanghe', url: 'https://avalanche.report/' },
    { id: 'arpav', titolo: 'ARPA Veneto, meteo e valanghe Dolomiti', url: 'https://www.arpa.veneto.it/' },
    { id: 'meteo-bz', titolo: 'Meteo Provincia di Bolzano', url: 'https://meteo.provincia.bz.it/it' },
    { id: 'meteo-tn', titolo: 'Meteotrentino', url: 'https://www.meteotrentino.it/' },
    { id: 'elisoccorso-tn', titolo: 'ASUIT, ticket elisoccorso', url: 'https://www.asuit.tn.it/servizi/ticket-elisoccorso' },
    { id: 'cai-assicurazioni', titolo: 'CAI, assicurazioni dei soci (soccorso alpino)', url: 'https://www.cai.it/assicurazioni/' },
    { id: 'mobilcard', titolo: 'Südtirolmobil, Mobilcard', url: 'https://www.suedtirolmobil.info/it/ticket/mobilcard' },
    { id: 'aci', titolo: 'ACI Global, soccorso stradale 803.116', url: 'https://www.aciglobal.it/' },
    { id: 'nue', titolo: 'NUE 112, stato del servizio per regione (Trentino-Alto Adige attivo, Veneto in itinere)', url: 'https://www.112.gov.it/' },
    { id: 'ulss1', titolo: 'ULSS 1 Dolomiti, numeri utili e centralini', url: 'https://www.aulss1.veneto.it/centralini' },
    { id: 'ulss1-agordo', titolo: 'ULSS 1 Dolomiti, Ospedale di Agordo', url: 'https://www.aulss1.veneto.it/ospedale-di-agordo' },
    { id: 'asdaa', titolo: 'Azienda sanitaria dell\'Alto Adige, ospedali', url: 'https://www.asdaa.it/it/ospedali' },
    { id: 'asuit', titolo: 'Azienda sanitaria universitaria integrata del Trentino (ASUIT)', url: 'https://www.asuit.tn.it/' },
    { id: 'asuit-canazei', titolo: 'ASUIT, ambulatorio per turisti di Canazei', url: 'https://www.asuit.tn.it/strutture/ambulatorio-assistenza-medica-ai-turisti-canazei' },
    { id: 'cie', titolo: 'Ministero dell\'Interno, Carta d\'identità elettronica', url: 'https://www.cartaidentita.interno.gov.it/' },
    { id: 'altabadia', titolo: 'Alta Badia, impianti di risalita', url: 'https://www.altabadia.org/it/' },
    { id: 'valgardena', titolo: 'Dolomites Val Gardena, contatti', url: 'https://www.valgardena.it/it/' },
    { id: 'wiki-coord', titolo: 'Wikipedia in italiano, coordinate delle voci', url: 'https://it.wikipedia.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
