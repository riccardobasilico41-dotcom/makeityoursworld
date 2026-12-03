import type { Guida, GiornoGuida, LuogoGuida } from './types'
import { guidaPeru as pe } from './peru-itinerario'

/**
 * Guida PDF «Perù in due settimane». Il racconto viene da src/content/viaggi/83-peru-due-settimane.md
 * e da src/content/viaggi-dati/peru-due-settimane.ts: è la parte andina del viaggio lungo di Rick
 * (tre viaggi, 2018, 2021, 2024), girata da sud a nord per salire di quota per gradi.
 * La prima persona resta solo per ciò che il viaggio conferma (Machu Picchu all'alba, Huayna Picchu,
 * la cucina di Lima, Santa Catalina, la Cruz del Cóndor, la notte ad Amantaní, Assunta,
 * Rainbow Mountain e Humantay, l'Amazzonia, la Laguna 69).
 *
 * Le parti di Paese (ingresso, Machu Picchu, Boleto, sicurezza, emergenze, frasario) e i luoghi
 * già verificati vengono dalla guida Perù (verifica del 30-31/10/2026; la scheda di Viaggiare Sicuri
 * risulta ancora quella del 01/10/2026 al 2/12/2026). In più, il 2/12/2026: prezzi e orari
 * ufficiali di Santa Catalina, orari e tariffe dell'Airport Express Lima, cambio del giorno.
 *
 * Strada: OSRM su OpenStreetMap, traffico libero. Voli, treno e barca: linea d'aria.
 * Coordinate: OpenStreetMap (Nominatim), le stesse della guida Perù.
 */

const g = (n: number): GiornoGuida => pe.giorni.find((x) => x.numero === n)!
const luogo = (n: number, inizio: string): LuogoGuida => g(n).luoghi.find((l) => l.nome.startsWith(inizio))!

const santaCatalina: LuogoGuida = {
  nome: 'Monastero di Santa Catalina',
  indirizzo: 'Santa Catalina 301, Cercado (due isolati dalla Plaza de Armas)',
  orari: 'Tutti i giorni 09:00-17:00; martedì e mercoledì fino alle 20:00 (biglietteria fino alle 19:00). Chiuso il Venerdì Santo, il 25 dicembre e il 1° gennaio',
  biglietto: 'Adulto straniero 50 soles; 7-18 anni 30; gratis sotto i 7 anni. Si paga con carta',
  telefono: '+51 54 221213 · +51 54 221234',
  web: 'santacatalina.org.pe',
  gps: [-16.39519, -71.53656],
  nota: 'Il monastero indica un\'ora di visita con guida, 1,5-2 ore da soli. Guida professionale a parte.',
  fonti: ['santacatalina-prezzi', 'osm'],
}

export const guidaPeruDueSettimane: Guida = {
  ...pe,
  slug: 'peru-due-settimane',
  tripSlug: 'peru-due-settimane',
  titolo: 'Perù in due settimane',
  sottotitolo:
    'Lima, Arequipa e il Colca, il Titicaca, Cusco, la Valle Sacra e Machu Picchu: quattordici giorni salendo di quota un gradino alla volta.',
  verificatoAl: 'dicembre 2026',
  intro: [
    "In Perù sono stato tre volte, nel 2018, nel 2021 e nel 2024. Il giro completo dura un mese; qui ne tengo la parte andina, quella che quasi tutti fanno al primo viaggio, e che ho fatto due volte, nel 2018 e nel 2021, sempre ad agosto. Rispetto al viaggio lungo ho invertito il senso di marcia: si parte dal sud e si sale per gradi, prima Arequipa a 2.300 metri, poi il Colca, Puno a 3.812 e infine Cusco. Machu Picchu arriva alla fine, quando il corpo si è abituato alla quota.",
    "Per ogni giorno trovi le tratte con chilometri e tempi, gli indirizzi, gli orari e i biglietti dei siti, le coordinate da aprire nel telefono. In fondo le regole 2026 di Machu Picchu, il conto del Boleto Turístico, i numeri utili e due estensioni da 3-4 giorni: l'Amazzonia e Huaraz. Gli alloggi non hanno un nome perché non me li sono annotati.",
    "Le regole d'ingresso, Machu Picchu e il Boleto li ho verificati a fine ottobre 2026; il 2 dicembre ho ricontrollato la scheda di Viaggiare Sicuri, Santa Catalina e il bus dell'aeroporto di Lima. Prima di pagare qualcosa di caro, guarda il sito ufficiale.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri e tempi, orari PeruRail, coordinate GPS e un QR verso la pagina del sito',
    "La salita di quota giorno per giorno: 2.300, oltre 4.800 al passo del Colca, 3.812, 3.400",
    'Il Boleto Turístico del Cusco: integrale o parziali, con il conto su questo itinerario',
    'Machu Picchu con le regole 2026: circuiti, prezzi per stranieri, biglietti nominativi',
    'Documenti, soldi, quota, sicurezza e proteste da Viaggiare Sicuri e Foreign Office',
    'Numeri di emergenza, Ambasciata e consolato onorario di Cusco, cliniche di Cusco e Arequipa',
    'Foglio budget, lista per la valigia, frasario spagnolo con un po\' di quechua',
  ],
  tappe: [
    { nome: 'Lima', gps: [-12.12178, -77.03042], giorno: 'G1-G2 · G14', etichetta: 'sotto' },
    { nome: 'Arequipa', gps: [-16.39883, -71.53697], giorno: 'G3 · G5', etichetta: 'sotto' },
    { nome: 'Chivay · Colca', gps: [-15.64168, -71.57306], giorno: 'G4', etichetta: 'destra' },
    { nome: 'Cruz del Cóndor', gps: [-15.61115, -71.90644], giorno: 'G5', etichetta: 'sinistra' },
    { nome: 'Puno', gps: [-15.84091, -70.02896], giorno: 'G6 · G8', etichetta: 'sotto' },
    { nome: 'Amantaní', gps: [-15.65722, -69.7182], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Cusco', gps: [-13.51677, -71.97878], giorno: 'G9-G10 · G13', etichetta: 'sotto' },
    { nome: 'Pisac', gps: [-13.42099, -71.85048], giorno: 'G11', etichetta: 'destra' },
    { nome: 'Moray · Maras', gps: [-13.32986, -72.19582], giorno: 'G11', etichetta: 'sotto' },
    { nome: 'Ollantaytambo', gps: [-13.25867, -72.26364], giorno: 'G11-G12', etichetta: 'sopra' },
    { nome: 'Machu Picchu', gps: [-13.16434, -72.54501], giorno: 'G12-G13', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Lima: arrivo, centro storico, Miraflores e Barranco',
      paginaSito: '/destinazioni/peru/lima',
      racconto:
        "Si atterra al Jorge Chávez e si prende solo un taxi prenotato, un'app o il bus ufficiale: i finti tassisti agli arrivi sono il rischio più concreto del viaggio. La prima sera una passeggiata sul Malecón di Miraflores, intorno al Parque del Amor, e a letto presto. Il giorno dopo il centro storico, Patrimonio UNESCO, tra la Plaza Mayor e il convento di San Francisco con le catacombe. A pranzo il primo ceviche in una cevichería di quartiere: la cucina peruviana è una delle cose che ricordo di più di questi viaggi, e a Lima l'ho trovata migliore che altrove. Il pomeriggio Huaca Pucllana, la piramide preincaica in mezzo a Miraflores, e il tramonto sul Puente de los Suspiros a Barranco. Da giugno a settembre il cielo di Lima è spesso coperto da una foschia grigia.",
      tratte: g(1).tratte.filter((t) => !t.a.startsWith('Museo Larco')),
      luoghi: [
        {
          nome: 'Airport Express Lima',
          orari: 'Dall\'aeroporto ogni ora dalle 07:00 alle 22:00, verso Miraflores; bagagli compresi',
          biglietto: 'Da 15 soles (circa 4 dollari); acquisto online o al banco dopo il ritiro bagagli',
          telefono: 'WhatsApp +51 967 761 111',
          web: 'airportexpresslima.com',
          nota: 'Per tornare in aeroporto la compagnia consiglia di partire almeno 4 ore prima di un volo nazionale e 6 prima di un internazionale.',
          fonti: ['aelima', 'aelima-orari'],
        },
        ...g(1).luoghi.filter((l) => !l.nome.startsWith('Museo Larco')),
      ],
      mangiare: [],
      dormire: 'Miraflores o Barranco, due notti. Viaggiare Sicuri consiglia San Isidro o Miraflores ed evitare di sera il centro storico e il Callao. Nome dell\'hotel non annotato.',
      nota: g(1).nota,
      costiNoti: ['Huaca Pucllana: circa 15 soles, chiusa il martedì (dato del viaggio, non verificato)'],
    },
    {
      numero: 3,
      titolo: 'Volo ad Arequipa, la città bianca',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        "Volo del mattino e si atterra a 2.300 metri, il primo gradino di quota: la mattina va tenuta leggera, con molta acqua. La città è costruita in sillar, la pietra vulcanica chiara, con il Misti sullo sfondo. Il pomeriggio il Monastero di Santa Catalina, una piccola città murata con i vicoli blu e arancione, fondata nel 1579 e chiusa al mondo per quasi quattro secoli. Non mi aspettavo che fosse così grande, ed è il posto di Arequipa che mi è rimasto più impresso. La sera la Plaza de Armas con la cattedrale illuminata e la cucina arequipeña, rocoto relleno e chupe de camarones. Le picanterías più tradizionali aprono spesso solo a pranzo.",
      tratte: [
        { da: 'Lima (LIM)', a: 'Arequipa (AQP)', km: 767, minuti: 90, mezzo: 'volo', nelMioViaggio: "circa un'ora e mezza" },
        { da: 'Aeroporto di Arequipa', a: 'Plaza de Armas', km: 9, minuti: 19 },
      ],
      luoghi: [
        luogo(17, 'Aeroporto Alfredo'),
        santaCatalina,
        luogo(13, 'Plaza de Armas'),
      ],
      mangiare: [],
      dormire: 'Arequipa, centro storico intorno alla piazza. Nome non annotato.',
      nota: 'È la sera per fissare il tour di due giorni nel Colca, confrontando prezzi e recensioni di più agenzie.',
      costiNoti: ['Santa Catalina: 50 soles per gli stranieri adulti (circa 13 €)'],
    },
    {
      numero: 4,
      titolo: 'Verso il Canyon del Colca',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        "Si parte per il Colca con un tour di due giorni o con il bus di linea fino a Chivay. È il primo vero salto di quota: la strada attraversa la riserva di Salinas y Aguada Blanca, tra vigogne e alpaca, e al belvedere di Patapampa, il Mirador de los Andes, supera i 4.800 metri. Al passo qualcuno ha mal di testa: di solito passa scendendo verso Chivay. Sosta ai bagni termali di La Calera, poi la valle con i villaggi coloniali e i terrazzamenti preincaici ancora coltivati. Si dorme a Chivay, che ha più servizi, o a Cabanaconde, più vicino alla Cruz del Cóndor. La sera fa freddo anche d'estate.",
      tratte: [{ da: 'Arequipa', a: 'Chivay', km: 151, minuti: 196, nelMioViaggio: 'circa 3-4 ore' }],
      luoghi: [luogo(15, 'Bagni termali')],
      mangiare: [],
      dormire: 'Chivay o Cabanaconde, secondo il tour. Nome non annotato.',
      nota: 'Il tour in giornata da Arequipa costa meno, ma si parte alle 3 del mattino e si passa quasi tutto il tempo in pullman. Il boleto turistico del Colca si controlla lungo la strada e si paga in contanti.',
      costiNoti: ['Boleto turistico del Colca: circa 70 soles per gli stranieri (dato del viaggio, non verificato su fonte ufficiale)'],
    },
    {
      numero: 5,
      titolo: 'La Cruz del Cóndor e ritorno ad Arequipa',
      paginaSito: '/destinazioni/peru/arequipa-colca',
      racconto:
        "Sveglia presto per la Cruz del Cóndor: i condor si alzano con le correnti termiche del mattino, di solito tra le 8 e le 10. Non è garantito e la piazzola è piena di gente, ma quando succede vederli planare a pochi metri vale la sveglia all'alba. Lungo il bordo del canyon ci sono altri punti panoramici a pochi minuti a piedi, meno affollati. Al ritorno i tour si fermano a Maca e Yanque, con le chiese coloniali in pietra. Rientro ad Arequipa nel pomeriggio; se resta tempo, il Museo Santuarios Andinos con la mummia Juanita, una ragazza inca sacrificata sull'Ampato e ritrovata nel 1995. La sera la picantería saltata due giorni prima.",
      tratte: g(15).tratte.filter((t) => t.da !== 'Arequipa'),
      luoghi: [luogo(15, 'Mirador Cruz'), luogo(13, 'Museo Santuarios')],
      mangiare: [],
      dormire: 'Arequipa, centro storico.',
      costiNoti: ['Museo Santuarios Andinos: circa 20-30 soles con guida obbligatoria (dato del viaggio)'],
    },
    {
      numero: 6,
      titolo: 'Da Arequipa a Puno, sul Titicaca',
      paginaSito: '/destinazioni/peru/lago-titicaca',
      racconto:
        "Circa sei ore di bus con una delle compagnie principali. La strada attraversa l'altopiano tra lagune d'alta quota e branchi di alpaca e sale oltre i 4.000 metri prima di scendere verso il lago. Puno sta a 3.812 metri, la quota più alta in cui si dorme in tutto il giro, e qui il mal di quota è più probabile che a Cusco, anche dopo il Colca. Il pomeriggio va preso con calma: la Plaza de Armas, la pedonale Jirón Lima, un tè di coca, cena presto. È anche la sera per confermare il tour sul lago e prelevare: sulle isole servono contanti in banconote piccole.",
      tratte: [{ da: 'Arequipa', a: 'Puno', km: 272, minuti: 333, mezzo: 'bus', nelMioViaggio: 'circa 6 ore' }],
      luoghi: [],
      mangiare: [],
      dormire: 'Puno. Nome non annotato.',
      nota: 'Viaggiare Sicuri segnala nella regione di Puno proteste ricorrenti con blocchi di strade e ferrovie: il giorno prima chiedi in agenzia o in hotel. Orari e compagnie del bus non li ho trovati su siti ufficiali.',
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Titicaca: Uros, Taquile e la notte ad Amantaní',
      paginaSito: '/esperienze/peru/homestay-amantani',
      racconto:
        "In barca dal porto di Puno agli Uros, le isole galleggianti di totora. Va detto con onestà: è una messa in scena turistica, mezz'ora interessante e poco più. Poi Taquile, Patrimonio UNESCO per la tessitura, con il pranzo e la vista sulla parte boliviana del lago; a quasi 4.000 metri il sentiero va fatto piano. Ad Amantaní abbiamo dormito in casa di una famiglia, abbiamo cenato con loro, quello che la famiglia prepara di solito agli ospiti, e siamo saliti al tempio di Pachatata per il tramonto. Senza riscaldamento la notte si gela. La mattina dopo, di nuovo in barca verso Puno: è il momento del lago che mi è rimasto più impresso. Nel pomeriggio, chi ha energie va alle torri funerarie di Sillustani sulla laguna di Umayo.",
      tratte: [{ da: 'Puno', a: 'Sillustani (giorno 8, facoltativo)', km: 33, minuti: 38 }],
      luoghi: g(11).luoghi,
      mangiare: [],
      dormire: 'Amantaní in casa di una famiglia (giorno 7), poi Puno (giorno 8).',
      nota: "Un piccolo regalo utile per la casa, come frutta, riso o quaderni per i bambini, è sempre gradito. Ingressi alle isole e barca di totora si pagano in contanti: chiedi se sono inclusi. Torcia per scendere da Pachatata. Il bus per Cusco parte verso le 7: cena presto.",
      costiNoti: ['Tour di due giorni con barca, pasti e notte in famiglia: circa 65-120 dollari secondo l\'operatore'],
    },
    {
      numero: 9,
      titolo: 'Da Puno a Cusco sull\'altopiano',
      paginaSito: '/destinazioni/peru/cusco',
      racconto:
        "Una giornata di trasferimento con il bus turistico invece del volo da Juliaca. Il bus parte presto e si ferma lungo la strada: il museo di Pukará, il valico de La Raya oltre i 4.300 metri, il tempio di Wiracocha a Raqchi e la chiesa di Andahuaylillas, la «Cappella Sistina delle Ande». A metà strada il pranzo a buffet, di solito incluso. Si arriva a Cusco, 3.400 metri, in serata: dopo Puno la quota è un po' più bassa e il corpo la regge meglio che arrivando in aereo da Lima. La prima sera va presa piano anche se ci si sente bene.",
      tratte: [
        { da: 'Puno', a: 'Abra La Raya', km: 212, minuti: 250, mezzo: 'bus turistico' },
        { da: 'Abra La Raya', a: 'Raqchi', km: 60, minuti: 67, mezzo: 'bus turistico' },
        { da: 'Raqchi', a: 'Andahuaylillas', km: 80, minuti: 95, mezzo: 'bus turistico' },
        { da: 'Andahuaylillas', a: 'Cusco', km: 41, minuti: 48, mezzo: 'bus turistico', nelMioViaggio: '7-10 ore in tutto, con le soste' },
      ],
      luoghi: [luogo(10, 'Abra La Raya'), luogo(10, 'Parque Arqueológico de Raqchi'), luogo(10, 'Andahuaylillas')],
      mangiare: [],
      dormire: 'Cusco, centro storico o San Blas, due notti. San Blas è più bello ma tutto in salita: con i bagagli conviene farsi lasciare dal taxi davanti alla porta.',
      costiNoti: ['Bus turistico Puno-Cusco: circa 45-60 dollari con pranzo, da prenotare il giorno prima (dato del viaggio)'],
      nota: 'Gli ingressi lungo la strada spesso si pagano a parte: tieni qualche decina di soles in contanti.',
    },
    {
      numero: 10,
      titolo: 'Cusco: Qorikancha, Sacsayhuamán e San Blas',
      paginaSito: '/destinazioni/peru/cusco',
      racconto:
        "La giornata per la città. Il Qorikancha, il tempio del sole su cui i conquistadores costruirono Santo Domingo, con i muri inca ancora dentro il chiostro. Poi Sacsayhuamán, la fortezza sopra la città con i blocchi incastrati senza malta: a piedi dalla Plaza de Armas è mezz'ora di salita ripida, che a questa quota si sente. Oggi si compra il Boleto Turístico. Pranzo al mercato di San Pedro, tra succhi al banco e zuppe a pochi soles; il pomeriggio a San Blas, il quartiere degli artigiani. Per i souvenir io vado da Assunta. La sera la Plaza de Armas con la cattedrale e la Compañía illuminate.",
      tratte: g(4).tratte,
      luoghi: [...g(4).luoghi, luogo(3, 'San Blas')],
      mangiare: g(4).mangiare,
      dormire: 'Cusco, seconda notte.',
      nota: 'Ai cambiavalute di strada niente soldi: passano banconote false. Se vuoi aggiungere Rainbow Mountain o la laguna Humantay (io le ho fatte tutte e due), il tour si prenota oggi e si inserisce tra questo giorno e il successivo: arrivando da Puno sei già acclimatato.',
      costiNoti: ['Boleto Turístico del Cusco integrale: 130 soles (circa 34 €), valido 10 giorni'],
    },
    {
      numero: 11,
      titolo: 'Valle Sacra: Pisac, Maras e Moray',
      paginaSito: '/destinazioni/peru/valle-sacra',
      racconto:
        "Si scende nella Valle Sacra, 500-600 metri più in basso di Cusco: da qui si dorme meglio. Auto con autista per la giornata, con il prezzo fissato il giorno prima. La mattina Pisac: il mercato e il sito sulla collina, con i terrazzamenti e il settore cerimoniale in alto. Conviene salire in auto all'ingresso alto e scendere a piedi verso il paese, dove aspetta l'autista. Poi le saline di Maras, migliaia di vasche usate da generazioni dalle stesse famiglie: da qualche anno si guardano dai sentieri e dai belvedere, non si cammina più tra le vasche. Poco lontano Moray, i terrazzamenti circolari che gli Inca usavano come laboratorio agricolo. Si dorme a Ollantaytambo.",
      tratte: [
        { da: 'Cusco', a: 'Pisac', km: 31, minuti: 35 },
        { da: 'Pisac', a: 'Saline di Maras', km: 56, minuti: 73 },
        { da: 'Saline di Maras', a: 'Moray', km: 17, minuti: 29 },
        { da: 'Moray', a: 'Ollantaytambo', km: 23, minuti: 34 },
      ],
      luoghi: [
        luogo(6, 'Parque Arqueológico de Pisaq'),
        luogo(6, 'Mercato di Pisac'),
        luogo(7, 'Salineras'),
        luogo(7, 'Conjunto Arqueológico de Moray'),
      ],
      mangiare: [],
      dormire: 'Ollantaytambo, vicino alla stazione. Nome non annotato.',
      costiNoti: ['Saline di Maras: circa 10-20 soles in contanti (dato del viaggio)'],
      nota: 'Chi ha tempo aggiunge Chinchero, con un laboratorio di tessitura di una cooperativa di donne: è compreso nel Boleto.',
    },
    {
      numero: 12,
      titolo: 'Ollantaytambo e il treno per Aguas Calientes',
      paginaSito: '/destinazioni/peru/machu-picchu',
      racconto:
        "La mattina la fortezza a terrazze sopra Ollantaytambo, l'insediamento inca ancora abitato secondo l'impianto originale. Conviene salire presto, prima dei gruppi da Cusco, e poi girare le stradine dove i canali inca scorrono ancora lungo i muri. Nel pomeriggio il treno per Aguas Calientes, circa un'ora e mezza lungo l'Urubamba, con la valle che si stringe. Io a Machu Picchu ci sono arrivato in tre modi: con un trekking di cinque giorni, col pulmino fino a Hidroeléctrica proseguendo a piedi, e in treno in classe economica. Nel giro andino ad Aguas Calientes ci sono arrivato a piedi da Hidroeléctrica. Aguas Calientes è un paese di passaggio: cena presto, domani la sveglia è col buio.",
      tratte: g(8).tratte,
      luoghi: [luogo(6, 'Parque Arqueológico de Ollantaytambo'), ...g(8).luoghi],
      mangiare: [],
      dormire: 'Aguas Calientes, una notte. Nome non annotato.',
      costiNoti: ['Treno: 70-500 dollari a tratta secondo la classe (dati del sito)'],
      nota: 'Sul treno uno zaino piccolo: il resto resta in hotel a Cusco o nel deposito della stazione. I biglietti del bus per la cittadella si comprano la sera prima in paese.',
    },
    {
      numero: 13,
      titolo: 'Machu Picchu all\'apertura',
      paginaSito: '/esperienze/peru/huayna-picchu',
      racconto:
        "In fila per il primo bus navetta, 25 minuti, oppure a piedi in un'ora e mezza-due su una scalinata ripida nel bosco. Il consiglio che vale più di ogni altro: entrare al primo turno. La luce è più bella, e ci sono quaranta minuti in cui il sito è quasi silenzioso, prima dei gruppi. È il momento che mi porto dietro dal Perù. Il circuito assegnato con il biglietto è a senso unico: le foto dai punti alti si fanno all'inizio. Io ho fatto anche il Huayna Picchu ed è bellissimo, ma va prenotato mesi prima e chi soffre di vertigini deve pensarci bene. Nel pomeriggio treno per Ollantaytambo e strada per Cusco.",
      tratte: g(9).tratte,
      luoghi: g(9).luoghi,
      mangiare: [],
      dormire: 'Cusco, centro storico o San Blas.',
      costiNoti: [
        'Ingresso: 163 soles per gli stranieri adulti (circa 43 €), cioè 152 più 11 di tariffa SERNANP dal 1° maggio 2026; circa 211 con Huayna Picchu o Montaña',
        'Bus navetta: circa 24 dollari andata e ritorno (dato del viaggio)',
      ],
      nota: 'Nel 2025 il servizio dei bus ha cambiato gestore: prezzo e punto vendita vanno ricontrollati sul posto. Dentro non si entra con treppiedi, droni o borse grandi, e non si mangia.',
    },
    {
      numero: 14,
      titolo: 'Volo per Lima e rientro',
      paginaSito: '/destinazioni/peru/lima',
      racconto:
        "Volo Cusco-Lima e coincidenza con l'intercontinentale. Meglio il volo interno del mattino e qualche ora di margine: a Cusco i ritardi per il meteo non sono rari. Con un volo serale restano alcune ore a Lima: il Museo Larco, la collezione di arte precolombiana più importante del paese, è a Pueblo Libre, più vicino all'aeroporto di Miraflores, e si visita in un paio d'ore. Chi ha più giorni non riparte da qui: le estensioni sono l'Amazzonia, volando da Cusco a Puerto Maldonado, e Huaraz con il bus notturno da Lima.",
      tratte: [
        { da: 'Cusco (CUZ)', a: 'Lima (LIM)', km: 587, minuti: 84, mezzo: 'volo', nelMioViaggio: "circa un'ora e venti" },
        { da: 'Aeroporto Jorge Chávez', a: 'Museo Larco', km: 11, minuti: 17 },
        { da: 'Museo Larco', a: 'Aeroporto Jorge Chávez', km: 10, minuti: 15 },
      ],
      luoghi: [luogo(3, 'Aeroporto Alejandro'), luogo(1, 'Museo Larco')],
      mangiare: [],
      dormire: 'Volo di rientro.',
      nota: 'Il traffico di Lima nelle ore di punta allunga molto i tempi: per l\'aeroporto parti presto. Se hai un volo interno in connessione al Jorge Chávez, controlla la TUUA, la tassa aeroportuale che il Foreign Office segnala come non compresa nel biglietto.',
    },
  ],
  mappa: {
    ...pe.mappa,
    percorso: ['Lima', 'Arequipa', 'Chivay', 'Cruz del', 'Arequipa', 'Puno', 'Amantaní', 'Puno', 'Cusco', 'Pisac', 'Moray', 'Ollantaytambo', 'Machu Picchu', 'Ollantaytambo', 'Cusco'],
    ritorno: ['Cusco', 'Lima'],
    legenda: 'Linea piena: il giro da sud a nord, su strada, in barca e in treno. Tratteggio: il volo di rientro Cusco-Lima. Il volo Lima-Arequipa del giorno 3 apre il giro. Contorno del lago indicativo.',
    notaTempi:
      'Strada: tempi OSRM senza traffico, ottimisti in montagna (aggiungi un 25-40%). Treno: orari PeruRail. Voli: durate indicate nel viaggio e dai motori di ricerca voli. Per treno, voli e barche i km sono in linea d\'aria.',
    notaTempiFonti: ['osrm', 'perurail-orari', 'kayak-lim-cuz', 'cleartrip-aqp-lim'],
  },
  pass: {
    ...pe.pass!,
    scenari: [
      { situazione: 'Fai come in questo itinerario: Cusco al giorno 10, Valle Sacra ai giorni 11 e 12', scelta: 'Integrale, comprato a Cusco il giorno 10: copre Sacsayhuamán, Pisac, Moray e Ollantaytambo' },
      { situazione: 'Non ti interessano i musei di Cusco', scelta: 'Parziale Circuito I (Sacsayhuamán) più parziale Circuito III (Valle Sacra, 2 giorni): 140 soles, più dell\'integrale' },
      { situazione: 'Ti interessa solo la Valle Sacra', scelta: 'Parziale Circuito III (70 soles), valido 2 giorni: giusto per i giorni 11 e 12' },
      { situazione: 'Sei studente sotto i 26 anni con tessera', scelta: 'Integrale studenti a 70 soles' },
    ],
  },
  primaDiPartire: [
    ...pe.primaDiPartire.map((s) =>
      s.titolo === 'Soldi'
        ? {
            ...s,
            righe: s.righe.map((r) =>
              r.voce === 'Valuta'
                ? { voce: 'Valuta', valore: 'Sol (PEN). La BCE non pubblica il sol: incrociando il cambio BCE euro-dollaro del 2 dicembre 2026 (1,0856) con il dollaro-sol dello stesso giorno (circa 3,48), 1 € vale circa 3,78 soles. 100 soles sono circa 26 €.', fonti: ['bce-usd', 'fx-usd-pen'] }
                : r,
            ),
          }
        : s,
    ),
    {
      titolo: 'Quota giorno per giorno',
      righe: [
        { voce: 'Giorni 1-2', valore: 'Lima, livello del mare.' },
        { voce: 'Giorno 3', valore: 'Arequipa, 2.300 metri: mattina leggera, molta acqua.' },
        { voce: 'Giorno 4', valore: 'Passo di Patapampa oltre i 4.800 metri, notte a Chivay. Il primo salto vero.' },
        { voce: 'Giorno 6', valore: 'Puno, 3.812 metri: la notte più alta del giro, giornata senza sforzi.' },
        { voce: 'Giorno 9', valore: 'La Raya oltre i 4.300 metri in bus, notte a Cusco, 3.400.' },
        { voce: 'Giorni 11-13', valore: 'Valle Sacra e Machu Picchu, più in basso: qui si dorme meglio.' },
        { voce: 'Se peggiora', valore: 'Mal di testa e fiato corto le prime ore sono normali. Se peggiorano si riposa; se non passano si cerca un medico. Viaggiare Sicuri avverte che la quota può richiedere ossigeno.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Se hai 3-4 giorni in più',
      righe: [
        { voce: 'Amazzonia', valore: 'Dopo Machu Picchu volo Cusco-Puerto Maldonado, barca fino a un lodge nella riserva di Tambopata, tre giorni con la canopy walkway, il lago Sandoval e l\'alba alla collpa. Lodge indicativamente 300-600 dollari per 3 notti tutto incluso, più l\'ingresso SERNANP. Febbre gialla raccomandata.', fonti: ['sernanp-tambopata', 'vs'] },
        { voce: 'Huaraz', valore: 'Da Lima bus notturno per Huaraz (circa 8 ore, compagnie principali), un giorno leggero, la laguna Churup e la Laguna 69, che dal febbraio 2026 si fa solo con agenzie autorizzate dal SERNANP. Parco Huascarán: 60 soles per 2-3 giorni.', fonti: ['cds-lima-huaraz', 'gestion-l69', 'sernanp-huascaran'] },
      ],
    },
  ],
  contatti: pe.contatti.map((c) =>
    c.gruppo === 'Muoversi'
      ? {
          ...c,
          voci: [
            { nome: 'Airport Express Lima', cosa: 'Bus ufficiale aeroporto Jorge Chávez-Miraflores, partenze ogni ora 07:00-22:00', telefono: 'WhatsApp +51 967 761 111', web: 'airportexpresslima.com', stato: 'non-provato', fonti: ['aelima', 'aelima-orari'] },
            { nome: 'Monastero di Santa Catalina', cosa: 'Biglietti online e guida professionale', telefono: '+51 54 221213 · +51 54 221234 · +51 54 221235', web: 'santacatalina.org.pe', stato: 'ufficiale', fonti: ['santacatalina-prezzi'] },
            ...c.voci.filter((v) => !v.nome.startsWith('Cruz del Sur')),
          ],
        }
      : c,
  ),
  budget: {
    righe: [
      { voce: 'Voli Italia-Lima andata e ritorno', nota: 'nessun diretto, 18-24 ore con scali' },
      { voce: 'Voli interni Lima-Arequipa e Cusco-Lima', nota: 'economici se prenotati con anticipo' },
      { voce: 'Airport Express Lima', costo: 'da 15 soles a tratta' },
      { voce: 'Santa Catalina', costo: '50 soles' },
      { voce: 'Tour del Colca di 2 giorni' },
      { voce: 'Boleto turistico del Colca', costo: 'circa 70 soles', nota: 'dato del viaggio' },
      { voce: 'Museo Santuarios Andinos', costo: 'circa 20-30 soles', nota: 'dato del viaggio' },
      { voce: 'Bus Arequipa-Puno' },
      { voce: 'Tour Titicaca con notte ad Amantaní', costo: '65-120 dollari', nota: 'secondo l\'operatore' },
      { voce: 'Sillustani', costo: '15 soles' },
      { voce: 'Bus turistico Puno-Cusco', costo: 'circa 45-60 dollari', nota: 'con pranzo, ingressi a parte' },
      { voce: 'Raqchi', costo: '20 soles' },
      { voce: 'Boleto Turístico del Cusco integrale', costo: '130 soles' },
      { voce: 'Saline di Maras', costo: 'circa 10-20 soles' },
      { voce: 'Auto con autista in Valle Sacra', nota: 'prezzo da concordare' },
      { voce: 'Treno per Machu Picchu', costo: '70-500 dollari a tratta', nota: 'secondo la classe' },
      { voce: 'Bus navetta Machu Picchu', costo: 'circa 24 dollari A/R' },
      { voce: 'Machu Picchu, cittadella', costo: '163 soles', nota: 'circa 211 con Huayna Picchu o Montaña' },
      { voce: 'Museo Larco', costo: '50 soles', nota: 'sconto online' },
      { voce: 'Hotel (13 notti)' },
      { voce: 'Pasti' },
      { voce: 'SIM, mance e souvenir (Assunta a Cusco)' },
    ],
    nota: 'Le cifre sono le tariffe ufficiali trovate tra ottobre e dicembre 2026 o quelle indicate nel viaggio, segnate come tali. Le righe vuote le riempi tu: nei miei appunti i prezzi di voli, alloggi e agenzie non ci sono.',
    cambio: 'Cambio del 2 dicembre 2026: 1 € ≈ 3,78 soles (BCE euro-dollaro 1,0856 per dollaro-sol 3,48). 100 soles sono circa 26 €; i 163 di Machu Picchu circa 43 €.',
    cambioFonti: ['bce-usd', 'fx-usd-pen'],
  },
  pagineSito: [
    { titolo: 'Il viaggio: Perù in 14 giorni', path: '/viaggi/peru-due-settimane' },
    { titolo: 'Perù, la scheda del paese', path: '/destinazioni/peru' },
    { titolo: 'Arequipa e il Colca', path: '/destinazioni/peru/arequipa-colca' },
    { titolo: 'Lago Titicaca', path: '/destinazioni/peru/lago-titicaca' },
    { titolo: 'Cusco', path: '/destinazioni/peru/cusco' },
    { titolo: 'Machu Picchu: come arrivarci', path: '/destinazioni/peru/machu-picchu' },
    { titolo: 'Notte in famiglia ad Amantaní', path: '/esperienze/peru/homestay-amantani' },
    { titolo: 'Il viaggio lungo: Perù in 31 giorni', path: '/viaggi/peru-itinerario' },
  ],
  consultate:
    'Consultate tra il 30 ottobre e il 2 dicembre 2026. Prezzi e orari cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Huaca Pucllana (15 soles, chiusa il martedì), boleto del Colca (70 soles), Museo Santuarios Andinos (20-30 soles), saline di Maras: cifre del viaggio, nessuna fonte ufficiale raggiungibile',
    'Orari ufficiali dei siti del Boleto Turístico (COSITUC non li pubblica)',
    'Prezzo e orari del bus navetta per Machu Picchu dopo il cambio di gestore',
    'Orari e prezzi dei bus Arequipa-Puno e Puno-Cusco e dei tour del Colca e del Titicaca: le compagnie li mostrano solo in prenotazione',
    'Coordinate di Patapampa, Maca, Yanque, Pukará e del porto di Puno: i servizi di geocodifica non rispondevano il 2 dicembre',
    'Il cambio euro-sol: la BCE non pubblica il sol, il valore è un incrocio con un cambio di mercato',
    'Tariffe 2026 di Raqchi e Sillustani: ho usato la tabella 2025 del Ministero della Cultura',
    'Indirizzo e telefono di Assunta a Cusco; nomi di alloggi e agenzie: non annotati nei miei appunti',
  ],
  fonti: [
    ...pe.fonti,
    { id: 'santacatalina-prezzi', titolo: 'Monastero di Santa Catalina, orari e prezzi', url: 'https://santacatalina.org.pe/horarios-y-precios' },
    { id: 'aelima', titolo: 'Airport Express Lima, sito ufficiale', url: 'https://www.airportexpresslima.com/' },
    { id: 'aelima-orari', titolo: 'Airport Express Lima, orari', url: 'https://www.airportexpresslima.com/timetables/' },
    { id: 'bce-usd', titolo: 'Banca centrale europea, cambio EUR/USD del 2/12/2026 (1,0856)', url: 'https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A' },
    { id: 'fx-usd-pen', titolo: 'Currency API (fawazahmed0), cambio USD/PEN del 2/12/2026', url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026-12-02/v1/currencies/usd.json' },
  ],
}
