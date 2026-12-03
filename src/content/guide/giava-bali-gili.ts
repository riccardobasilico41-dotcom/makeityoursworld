import type { Guida } from './types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * Guida PDF «Giava, Bali e Gili in due settimane». Il racconto viene da
 * src/content/viaggi/81-giava-bali-gili.md (14 giorni, con amici, in autonomia).
 * Il markdown è in lavorazione: la prima persona resta solo per i ricordi confermati nella
 * «Nota su questa bozza» (Ijen, Bromo, Borobudur salito sulle terrazze, Sidemen, la danza Kecak, le Gili tutte e tre,
 * le foto col drone, sei viaggi in Indonesia: risposte di Rick, dicembre 2026). Alloggi e jeep di Bromo e Ijen non li ricorda;
 * il resto è raccontato in forma impersonale.
 *
 * Le parti di Paese (ingresso, salute, sicurezza, emergenze, frasario, cambio) vengono dalla guida
 * Indonesia (indonesia-itinerario.ts, verificata il 2 dicembre 2026), importata e non modificata.
 * Bromo, Ijen, Monkey Forest e Ulun Danu Beratan: stessi dati e fonti di quella guida.
 * Jatiluwih: tariffa ufficiale 2024 (Bali Discovery); i 75.000 IDR del viaggio non hanno fonte.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Voli, treni, traghetti e barche: linea d'aria.
 * Coordinate: OpenStreetMap (Nominatim) e le coordinate già usate nella guida Indonesia e nelle schede del sito.
 */

const fontiUsate = [
  'vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'injourney', 'kraton', 'tnbts', 'bromo-tariffa',
  'bromo-incendio', 'ijen', 'ijen-tariffa', 'monkeyforest', 'templi-bali', 'kai', 'ferizy', 'ukgov-med', 'bimc',
  'prese-id', 'osm', 'osrm',
]

const vociUfficiali = [
  'e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'InJourney Destination', 'Bromo Tengger Semeru',
  'AyoKeTamanNasional', 'MAGMA Indonesia', 'Kraton Yogyakarta', 'Sacred Monkey Forest Sanctuary',
]

export const guidaGiavaBaliGili: Guida = {
  ...id,
  slug: 'giava-bali-gili',
  tripSlug: 'giava-bali-gili',
  titolo: 'Giava, Bali e Gili',
  sottotitolo: 'Borobudur all\'alba, il Bromo e il fuoco blu dell\'Ijen, il nord di Bali, le risaie, la danza Kecak e tre giorni senza motori alle Gili. Due settimane.',
  intro: [
    'In Indonesia ci sono stato sei volte. Questo è il pezzo che ho fatto nella prima metà del viaggio lungo, da Yogyakarta alle Gili, con amici. Qui è stretto in quattordici giorni, il tempo che ha quasi chiunque parta dall\'Italia.',
    'La prima settimana è dura: tre sveglie nel cuore della notte per Borobudur, il Bromo e l\'Ijen, una giornata intera di treni e la più lunga del viaggio tra il cratere, il traghetto e il nord di Bali. Poi Bali lontano dal sud dei beach club, e le Gili per chiudere piano.',
    'Regole d\'ingresso, parchi e contatti sono quelli verificati il 2 dicembre 2026 per la guida completa dell\'Indonesia. Nel 2026 il Bromo e l\'Ijen hanno chiuso per settimane per gli incendi: prima di partire guarda i siti dei parchi. Dove un prezzo non si trova su una fonte ufficiale lo dico.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con distanze, tempi, coordinate GPS e un QR verso la pagina del sito',
    'e-VOA, All Indonesia e tassa di Bali: cosa compilare prima di partire',
    'Bromo e Ijen: biglietti solo online, chiusure 2026, il primo venerdì del mese all\'Ijen, il certificato medico',
    'Le truffe di Probolinggo e i prezzi di riferimento del minivan e della jeep',
    'Ambasciata a Giacarta, consolato onorario a Bali, ospedali a Yogyakarta, Bali e Lombok',
    'Frasario indonesiano di base',
  ],
  tappe: [
    { nome: 'Giacarta', gps: [-6.12556, 106.65583], giorno: 'G1', etichetta: 'sopra' },
    { nome: 'Yogyakarta', gps: [-7.81915, 110.37064], giorno: 'G1-G3', etichetta: 'sotto' },
    { nome: 'Bromo · Cemoro Lawang', gps: [-7.94207, 112.95298], giorno: 'G4-G5', etichetta: 'sopra' },
    { nome: 'Ijen', gps: [-8.05792, 114.24171], giorno: 'G5-G6', etichetta: 'sopra' },
    { nome: 'Munduk', gps: [-8.26837, 115.07771], giorno: 'G6-G7', etichetta: 'sopra' },
    { nome: 'Ubud', gps: [-8.50672, 115.26271], giorno: 'G8-G10', etichetta: 'destra' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'G11', etichetta: 'sotto' },
    { nome: 'Gili', gps: [-8.35034, 116.03626], giorno: 'G12-G13', etichetta: 'destra' },
    { nome: 'Aeroporto di Denpasar', gps: [-8.74652, 115.16737], giorno: 'G14', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Giacarta e volo per Yogyakarta',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Dall\'Italia si atterra di solito a Giacarta Soekarno-Hatta, e un volo interno di un\'ora e mezza scarsa porta a Yogyakarta, il cuore culturale di Giava. Conviene lasciare qualche ora di margine per la coincidenza: ritardi del volo intercontinentale e code all\'immigrazione sono frequenti. L\'aeroporto di Yogyakarta (YIA) è sulla costa, lontano dalla città: il treno dell\'aeroporto arriva alla stazione di Tugu in circa 40 minuti. La base è Prawirotaman, più tranquilla di Malioboro e vicina a tutto. Il primo giorno serve ad arrivare e a fissare l\'auto con autista per l\'alba a Borobudur. Il fuso di sei ore si fa sentire: cena presto e a letto.',
      tratte: [
        { da: 'Giacarta (CGK)', a: 'Yogyakarta (YIA)', km: 424, minuti: 80, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'un\'ora e mezza scarsa' },
        { da: 'Aeroporto YIA', a: 'Prawirotaman', km: 45, minuti: 37, nelMioViaggio: 'treno fino a Tugu circa 40 minuti, in auto un\'ora o poco più' },
      ],
      luoghi: [
        { nome: 'Aeroporto Soekarno-Hatta (CGK)', nota: 'Lo Skytrain gratuito collega i terminal. Per l\'immigrazione servono e-VOA e dichiarazione All Indonesia già compilate.', fonti: ['vs-id', 'allindonesia'] },
        { nome: 'Aeroporto di Yogyakarta (YIA)', indirizzo: 'Temon, Kulon Progo', web: 'kai.id', gps: [-7.90047, 110.05197], nota: 'Treno dell\'aeroporto per Tugu: biglietti in stazione o con l\'app Access by KAI. Grab, Gojek e taxi oltre un\'ora.', fonti: ['osm', 'kai'] },
        { nome: 'Prawirotaman', indirizzo: 'Jl. Prawirotaman, Brontokusuman, Mergangsan, Yogyakarta', gps: [-7.81915, 110.37064], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Yogyakarta, zona Prawirotaman (nome non annotato).',
      nota: 'Se il biglietto per salire su Borobudur non è già comprato, va fatto oggi sul sito ufficiale InJourney: i turni sono a numero chiuso.',
      costiNoti: ['Treno YIA-Tugu circa 20.000 IDR, circa 50.000 il più rapido (nel viaggio)', 'Grab o taxi YIA-città circa 250.000-350.000 IDR (nel viaggio)'],
    },
    {
      numero: 2,
      titolo: 'Alba a Borobudur, tramonto a Prambanan',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Sveglia col buio per l\'alba a Borobudur, il tempio buddista più grande del mondo. La salita sulla struttura si fa a turni, con una guida locale e i sandali di fibra forniti all\'ingresso, ed è a numero chiuso: va comprata prima di partire. Chi non trova posto guarda il sole sorgere dalla collina di Punthuk Setumbu, con il tempio nella foschia, e poi entra con il primo turno. Il mio ricordo: io sono salito sulle terrazze. Nelle ore calde si rientra a Yogyakarta. Nel pomeriggio Prambanan, il complesso induista più grande dell\'Indonesia, con i templi di Shiva, Vishnu e Brahma e il vicino Sewu nello stesso parco. Al tramonto le guglie di pietra prendono una luce dorata.',
      tratte: [
        { da: 'Yogyakarta', a: 'Punthuk Setumbu', km: 47, minuti: 45, nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Yogyakarta', a: 'Prambanan', km: 19, minuti: 19, nelMioViaggio: 'circa 40 minuti' },
      ],
      luoghi: [
        { nome: 'Candi Borobudur', indirizzo: 'Borobudur, Magelang, Giava Centrale', web: 'ticket.injourneydestination.id', gps: [-7.60641, 110.20454], nota: 'Due biglietti: solo cortile (Temple Ground) o con salita (Temple Structure). Sunrise e Sunset sono pacchetti a parte, 100 posti al giorno ciascuno. Le tariffe per stranieri si vedono solo in fase d\'acquisto.', fonti: ['osm', 'injourney'] },
        { nome: 'Punthuk Setumbu', indirizzo: 'Kembanglimus, Borobudur, Magelang', gps: [-7.60719, 110.17763], fonti: ['osm'] },
        { nome: 'Candi Prambanan', indirizzo: 'Jl. Raya Solo-Yogyakarta, Bokoharjo, Sleman', web: 'ticket.injourneydestination.id', gps: [-7.75223, 110.49153], nota: 'Stesso gestore di Borobudur, esiste un biglietto combinato. Entra almeno un\'ora e mezza prima della chiusura.', fonti: ['osm', 'injourney'] },
        { nome: 'Candi Sewu', indirizzo: 'Bugisan, Prambanan, Klaten', gps: [-7.74434, 110.49289], nota: 'Nello stesso parco di Prambanan, compreso nel biglietto.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Yogyakarta, Prawirotaman.',
      nota: 'Spalle e gambe coperte. Il viaggio segnala che il lunedì l\'area dei templi può essere chiusa per manutenzione: controlla sul sito al momento dell\'acquisto. Biglietti solo su InJourney (call center WhatsApp +62 811 2688 000).',
      costiNoti: ['Prambanan circa 25 dollari per gli stranieri (nel viaggio, non confermato)'],
    },
    {
      numero: 3,
      titolo: 'Yogyakarta: kraton, batik e Malioboro',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'La mattina il kraton, il palazzo del sultano ancora in uso: chiude a inizio pomeriggio e al mattino nei padiglioni ci sono spesso gamelan e danza. A pochi minuti a piedi il Taman Sari, l\'antico giardino d\'acqua della corte, con le vasche e i passaggi sotterranei. Poi un laboratorio di batik, per vedere cera e colori stesi a mano. Intorno al kraton girano procacciatori che parlano di una «mostra di batik degli studenti, solo oggi»: è il modo classico per portare i turisti in un negozio a prezzi gonfiati. Il pomeriggio è libero, o per i laboratori d\'argento di Kotagede. La sera Malioboro e il gudeg, lo stufato dolce di jackfruit. Prima di dormire si prepara lo zaino per due giorni di montagna.',
      tratte: [
        { da: 'Prawirotaman', a: 'Kraton', km: 4, minuti: 6 },
        { da: 'Prawirotaman', a: 'Kotagede', km: 3, minuti: 4 },
      ],
      senzaStrada: 'A piedi, con Grab o Gojek.',
      luoghi: [
        { nome: 'Kraton Ngayogyakarta Hadiningrat', indirizzo: 'Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.8088, 110.36273], orari: 'Nel viaggio: la mattina, chiuso il lunedì e durante le cerimonie di corte. Il sito ufficiale non pubblica gli orari.', biglietto: 'Circa 25.000 IDR per gli stranieri (nel viaggio)', fonti: ['osm', 'kraton'] },
        { nome: 'Taman Sari', indirizzo: 'Patehan, Kraton, Yogyakarta', web: 'tourism.kratonjogja.id', gps: [-7.81005, 110.35921], biglietto: 'A parte, circa 25.000 IDR per gli stranieri (nel viaggio)', fonti: ['osm', 'kraton'] },
        { nome: 'Kotagede', indirizzo: 'Kotagede, Yogyakarta', gps: [-7.81786, 110.39541], nota: 'Il quartiere più antico della città, con i laboratori d\'argento.', fonti: ['osm'] },
        { nome: 'Jalan Malioboro', indirizzo: 'Malioboro, Yogyakarta', nota: 'Passeggiata serale e street food.', fonti: [] },
      ],
      mangiare: [{ nome: 'I locali del gudeg di via Wijilan', cosa: 'Gudeg, il piatto della città', indirizzo: 'Jl. Wijilan, Panembahan, Kraton, Yogyakarta', gps: [-7.80453, 110.36677], stato: 'non-provato', fonti: ['osm'] }],
      dormire: 'Yogyakarta, Prawirotaman.',
      nota: 'I biglietti dei treni di domani si comprano con l\'app Access by KAI o in stazione, qualche giorno prima nei periodi di festa.',
    },
    {
      numero: 4,
      titolo: 'In treno verso Probolinggo e Cemoro Lawang',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Giornata di trasferimento. Il treno da Yogyakarta a Surabaya Gubeng impiega 4-5 ore: meglio la prima partenza del mattino, per avere margine sulla coincidenza e arrivare in quota con la luce. Da Surabaya un secondo treno di circa 2 ore arriva a Probolinggo, la stazione del Bromo. All\'uscita aspettano i tout: dicono che i minivan pubblici sono già partiti o pieni e propongono passaggi privati a prezzi gonfiati. Il minivan pubblico esiste, parte dal terminal Bayuangga quando è pieno, e chi è in gruppo può pagare i posti mancanti. La salita dura circa un\'ora e mezza, tra campi di patate e cavoli. A Cemoro Lawang, sul bordo della caldera, la sera si scende sotto i dieci gradi. Si prenota la jeep per l\'alba e si va a letto presto.',
      tratte: [
        { da: 'Yogyakarta', a: 'Surabaya Gubeng', km: 270, minuti: 270, mezzo: 'treno (linea d\'aria)', nelMioViaggio: '4-5 ore' },
        { da: 'Surabaya Gubeng', a: 'Probolinggo', km: 99, minuti: 120, mezzo: 'treno (distanza su strada)', nelMioViaggio: 'circa 2 ore' },
        { da: 'Stazione di Probolinggo', a: 'Cemoro Lawang', km: 41, minuti: 43, mezzo: 'minivan pubblico', nelMioViaggio: 'circa un\'ora e mezza di salita' },
      ],
      luoghi: [
        { nome: 'Stasiun Surabaya Gubeng', indirizzo: 'Jl. Gubeng Masjid, Surabaya', web: 'kai.id', gps: [-7.26531, 112.75264], nota: 'Biglietti sul sito o sull\'app Access by KAI.', fonti: ['osm', 'kai'] },
        { nome: 'Stasiun Probolinggo', indirizzo: 'Jl. Lumba-Lumba, Mayangan, Probolinggo', gps: [-7.74271, 113.21598], nota: 'Il minivan pubblico per Cemoro Lawang parte quando è pieno.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Guesthouse di Cemoro Lawang', cosa: 'Offerta minima: si cena in guesthouse', indirizzo: 'Cemoro Lawang', stato: 'non-provato', fonti: [] }],
      dormire: 'Cemoro Lawang, guesthouse semplice (nome non annotato): acqua calda spesso a orari. Poche sistemazioni, da prenotare in anticipo.',
      costiNoti: ['Treno Yogyakarta-Surabaya 75.000-285.000 IDR secondo la classe (nel viaggio)', 'Minivan pubblico Probolinggo-Cemoro Lawang circa 35.000 IDR a persona (nel viaggio)'],
    },
    {
      numero: 5,
      titolo: 'Alba al Bromo e verso l\'Ijen',
      paginaSito: '/esperienze/indonesia/alba-bromo-jeep',
      racconto:
        'Partenza verso le 3 in jeep 4x4 per il punto panoramico del Penanjakan. L\'alba con il Bromo che fuma e il Semeru dietro è spettacolare, anche se l\'ho divisa con centinaia di jeep e file di telefoni alzati. Poi si scende nel Mare di Sabbia e si sale a piedi all\'orlo del cratere: l\'ultimo tratto è una scalinata di circa 250 gradini, spesso coperta di sabbia. Dal basso si può salire a cavallo, fissando il prezzo prima. Colazione a Cemoro Lawang verso le 8-9. Chi ha energie devia alla cascata di Madakaripura, in fondo a un canyon, dove ci si bagna. Nel pomeriggio lungo trasferimento in auto privata verso Licin o Banyuwangi, le basi per l\'Ijen.',
      tratte: [
        { da: 'Cemoro Lawang', a: 'Madakaripura', km: 36, minuti: 44, nelMioViaggio: 'circa 45 minuti' },
        { da: 'Madakaripura', a: 'Licin (Banyuwangi)', km: 184, minuti: 165, nelMioViaggio: 'Cemoro Lawang-Banyuwangi 5-6 ore' },
      ],
      luoghi: [
        {
          nome: 'Parco Nazionale Bromo Tengger Semeru',
          indirizzo: 'Punto panoramico del Penanjakan e Mare di Sabbia',
          web: 'bromotenggersemeru.org',
          gps: [-7.90373, 112.95214],
          biglietto: 'Stranieri 255.000 IDR al giorno, assicurazione compresa, uguale nei feriali e nel weekend. Solo online, sul portale del parco.',
          nota: 'Nell\'agosto-settembre 2026 il parco è stato chiuso per incendi e ha riaperto il 19 settembre: biglietti non rimborsabili né spostabili. Il Semeru è all\'allerta massima: niente attività entro 5 km dal suo cratere.',
          fonti: ['osm', 'tnbts', 'bromo-tariffa', 'bromo-incendio', 'magma'],
        },
        { nome: 'Cascata di Madakaripura', indirizzo: 'Sapih, Lumbang, Probolinggo', gps: [-7.84472, 113.0175], nota: 'Sandali e sacchetto stagno per il telefono. Coordinate dalla scheda Giava del sito.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Licin o Banyuwangi (nome non annotato).',
      nota: 'Strati pesanti: in quota di notte fa molto freddo. Il trasferimento più semplice è un\'auto privata prenotata a Cemoro Lawang.',
      costiNoti: ['Jeep condiviso 700.000-900.000 IDR a veicolo, da dividere in 4-6 (nel viaggio). Chi chiede il doppio all\'alba approfitta della fretta'],
    },
    {
      numero: 6,
      titolo: 'Il fuoco blu dell\'Ijen e il traghetto per Bali',
      paginaSito: '/destinazioni/indonesia/giava',
      racconto:
        'Partenza verso l\'una di notte. All\'Ijen siamo saliti al buio con la maschera antigas, e accanto a noi passavano i minatori con le ceste di zolfo sulle spalle. Dal parcheggio di Paltuding al bordo del cratere sono circa 3 km di salita costante, un\'ora e mezza o due, poi una discesa ripida tra le rocce fino al fuoco blu, più piccolo di come appare nelle foto. Con la luce si vede il lago acido turchese. Il vento può spingere i fumi sul sentiero: chi ha asma o problemi respiratori non scende nel cratere. Verso le 8-9 si va al porto di Ketapang, traghetto per Gilimanuk e strada verso il nord di Bali. È la giornata più lunga del viaggio.',
      tratte: [
        { da: 'Licin', a: 'Paltuding (parcheggio dell\'Ijen)', km: 18, minuti: 17 },
        { da: 'Paltuding', a: 'Porto di Ketapang', km: 43, minuti: 39 },
        { da: 'Ketapang', a: 'Gilimanuk', km: 5, minuti: 45, mezzo: 'traghetto (linea d\'aria)', nelMioViaggio: '30-60 minuti più carico e scarico' },
        { da: 'Gilimanuk', a: 'Munduk', km: 94, minuti: 92, nelMioViaggio: 'Gilimanuk-Lovina 2-2 ore e mezza' },
      ],
      luoghi: [
        {
          nome: 'Kawah Ijen (Taman Wisata Alam)',
          indirizzo: 'Paltuding, Banyuwangi-Bondowoso, Giava Orientale',
          web: 'ayoketamannasional.kehutanan.go.id',
          gps: [-8.05792, 114.24171],
          orari: 'Cancello del sentiero aperto dalle 2 alle 12 (ora di Giava)',
          biglietto: 'Stranieri 150.000 IDR, uguale nei feriali e nei festivi, solo senza contanti. Biglietti online non rimborsabili né spostabili.',
          nota: 'Chiuso per pulizia il primo venerdì del mese e quando lo impongono vulcano, meteo o incendi (dal 4 al 28 settembre 2026 per un incendio). Il sito chiede un certificato medico rilasciato al massimo 3 giorni prima e i dati della prenotazione uguali al passaporto.',
          fonti: ['osm', 'ijen', 'ijen-tariffa'],
        },
        { nome: 'Porto di Ketapang', indirizzo: 'Ketapang, Kalipuro, Banyuwangi', web: 'ferizy.com', gps: [-8.14264, 114.40045], nota: 'Traghetti ASDP ogni quarto d\'ora, giorno e notte; biglietti su Ferizy.', fonti: ['osm', 'ferizy'] },
        { nome: 'Porto di Gilimanuk', indirizzo: 'Gilimanuk, Melaya, Jembrana, Bali', gps: [-8.162, 114.4374], nota: 'Coordinate del paese. Il driver per il nord va prenotato prima.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Munduk o Lovina (nome non annotato).',
      nota: 'Maschera e frontale spesso incluse nei tour, altrimenti a noleggio al parcheggio. Bali chiede a ogni turista straniero 150.000 IDR anche arrivando da Giava: si paga su lovebali.baliprov.go.id. A Bali si passa al fuso WITA, un\'ora avanti.',
      costiNoti: ['Traghetto passeggeri: pochi euro, la tariffa in vigore si vede su Ferizy', 'Tassa di Bali 150.000 IDR a persona'],
    },
    {
      numero: 7,
      titolo: 'Bali nord: Munduk, il lago Beratan e la porta di Handara',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Il nord di Bali è un altopiano di caffè, cacao e cascate. A Munduk pochi minuti di sentiero nella foresta portano alla cascata di Munduk e alla vicina Melanting, su terreno umido e scivoloso. Meglio la mattina: dopo pranzo le nuvole salgono quasi ogni giorno. Poi il lago Beratan con il Pura Ulun Danu Beratan, il tempio sull\'acqua, più tranquillo nelle prime ore. Poco lontano la porta di Handara, il portale in pietra davanti a un viale tra i prati, che ho fotografato dall\'alto con il drone: all\'ingresso del resort si paga di solito un piccolo contributo per le foto, e nelle ore centrali c\'è la fila. La sera a Munduk fa fresco.',
      tratte: [
        { da: 'Munduk', a: 'Pura Ulun Danu Beratan', km: 16, minuti: 26 },
        { da: 'Ulun Danu Beratan', a: 'Porta di Handara', km: 3, minuti: 3 },
      ],
      luoghi: [
        { nome: 'Cascata di Munduk', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.25366, 115.07938], nota: 'Piccoli biglietti in contanti all\'inizio del sentiero.', fonti: ['osm'] },
        { nome: 'Cascata di Melanting', indirizzo: 'Munduk, Banjar, Buleleng', gps: [-8.26106, 115.06177], fonti: ['osm'] },
        { nome: 'Pura Ulun Danu Beratan', indirizzo: 'Candikuning, Baturiti, Tabanan', gps: [-8.27551, 115.16626], biglietto: 'Stranieri 100.000 IDR dal 1° luglio 2026 (stampa locale)', fonti: ['osm', 'templi-bali'] },
        { nome: 'Porta di Handara', indirizzo: 'Pancasari, Sukasada, Buleleng', gps: [-8.25307, 115.15832], nota: 'Ingresso di un resort privato: contributo per le foto da chiedere sul posto.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Munduk, guesthouse o piccolo lodge con vista sulla valle (nome non annotato).',
      nota: 'Chi dorme a Lovina può aggiungere all\'alba l\'uscita in barca per i delfini: molto turistica, con tante barche nello stesso tratto di mare.',
    },
    {
      numero: 8,
      titolo: 'Le risaie di Jatiluwih e arrivo a Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Mattina tra le risaie a terrazze di Jatiluwih, che coprono le colline per chilometri. Fanno parte del paesaggio del subak, il sistema di irrigazione condiviso tra i villaggi riconosciuto dall\'UNESCO. I percorsi segnalati vanno da mezz\'ora a qualche ora; il bello si vede allontanandosi dalla strada e dai ristoranti con terrazza. Il colore cambia con il ciclo del riso, verde nella crescita, oro vicino al raccolto, fango e acqua dopo: non c\'è un mese garantito. Lungo la strada si può fermare al tempio di Batukaru, sulle pendici del vulcano. Nel pomeriggio si scende a Ubud, la base per i giorni successivi. Per questa giornata conviene un driver privato.',
      tratte: [
        { da: 'Munduk', a: 'Jatiluwih', km: 39, minuti: 49, nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Jatiluwih', a: 'Pura Luhur Batukaru', km: 10, minuti: 17 },
        { da: 'Jatiluwih', a: 'Ubud', km: 47, minuti: 50, nelMioViaggio: '1h30-2 ore secondo il traffico' },
      ],
      luoghi: [
        { nome: 'Risaie di Jatiluwih', indirizzo: 'Jatiluwih, Penebel, Tabanan', gps: [-8.3574, 115.11879], biglietto: '50.000 IDR per gli adulti stranieri dal 1° aprile 2024 (ultima tariffa ufficiale trovata); 75.000 IDR nel viaggio', nota: 'In contanti alla cassa.', fonti: ['osm', 'jatiluwih-2024'] },
        { nome: 'Pura Luhur Batukaru', indirizzo: 'Jatiluwih, Penebel, Tabanan', gps: [-8.37265, 115.10275], nota: 'Sarong e fascia in vita, spesso prestati all\'ingresso.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Ubud, fuori dalla strada principale, nelle zone verdi attorno al centro (nome non annotato).',
    },
    {
      numero: 9,
      titolo: 'Ubud e le risaie di Tegalalang',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Le risaie di Tegalalang sono le più famose e le più frequentate: prima delle 8 la luce è morbida e i gruppi non sono ancora arrivati. Lungo i sentieri i contadini chiedono a volte una piccola offerta, e altalene e cornici per le foto sono a pagamento. Chi vuole fatica sale sul Gunung Batur per l\'alba, con partenza nella notte e circa due ore di salita con la guida. Chi preferisce un giorno lento resta in centro: il palazzo di Ubud, il tempio di Saraswati con le ninfee e la Monkey Forest, dove i macachi rubano occhiali, cappelli e cibo. Davanti alle case le offerte di fiori sono rinnovate ogni mattina. La sera, danza balinese nel palazzo o nei templi del centro.',
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 14, minuti: 17 },
        { da: 'Ubud', a: 'Gunung Batur (partenza trekking)', km: 45, minuti: 38 },
      ],
      luoghi: [
        { nome: 'Risaie di Tegalalang', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'Piccolo biglietto d\'ingresso, circa 25.000 IDR (nel viaggio)', fonti: ['osm'] },
        { nome: 'Gunung Batur', indirizzo: 'Kintamani, Bangli', gps: [-8.23942, 115.37796], nota: 'Ritiro in hotel tra le 2 e le 3. Guida di fatto obbligatoria.', fonti: ['osm'] },
        { nome: 'Puri Saren Agung (Palazzo di Ubud)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Biglietti per le danze serali in vendita nel pomeriggio.', fonti: ['osm'] },
        { nome: 'Pura Taman Saraswati', indirizzo: 'Jl. Kajeng, Ubud', gps: [-8.50586, 115.26152], fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Tutti i giorni 9-18, ultimo ingresso alle 17', biglietto: 'Adulti 130.000 IDR, bambini 100.000 IDR', nota: 'Zaino chiuso e niente in mano. A Bali c\'è la rabbia: niente contatto con le scimmie.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
      ],
      mangiare: [{ nome: 'Locali di babi guling e bebek betutu', cosa: 'Maialino allo spiedo e anatra cotta per ore nelle spezie', indirizzo: 'Ubud', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud.',
      costiNoti: ['Batur: permesso circa 100.000 IDR a persona più la guida (nel viaggio)'],
    },
    {
      numero: 10,
      titolo: 'Sidemen e la valle del Gunung Agung',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Gita a Sidemen, ai piedi del Gunung Agung, il vulcano più alto e più sacro di Bali, che si vede meglio la mattina prima che le nuvole lo coprano. Le terrazze sono meno turistiche di Tegalalang e i pullman quasi non arrivano. Si cammina tra le risaie, si passa dai villaggi dove si tesse il songket, con fili d\'oro e d\'argento, e ci si ferma in un warung con vista sul vulcano. I sentieri non sono segnalati e passano su proprietà private: una guida del villaggio per un paio d\'ore risolve. Al ritorno il driver può fermarsi a Tirta Gangga, il giardino d\'acqua del vecchio re di Karangasem, o a Klungkung, con la Kerta Gosa dai soffitti dipinti. Il mio ricordo: Sidemen l\'ho fatta anch\'io.',
      tratte: [
        { da: 'Ubud', a: 'Kerta Gosa (Klungkung)', km: 22, minuti: 17 },
        { da: 'Klungkung', a: 'Sidemen', km: 10, minuti: 16, nelMioViaggio: 'Ubud-Sidemen 1h15-1h30' },
        { da: 'Sidemen', a: 'Tirta Gangga', km: 30, minuti: 40 },
        { da: 'Tirta Gangga', a: 'Ubud', km: 64, minuti: 48 },
      ],
      luoghi: [
        { nome: 'Valle di Sidemen', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], fonti: ['osm'] },
        { nome: 'Kerta Gosa', indirizzo: 'Semarapura, Klungkung', gps: [-8.5355, 115.4039], biglietto: 'Biglietto modesto', nota: 'Coordinate dalla scheda Bali del sito.', fonti: [] },
        { nome: 'Tirta Gangga', indirizzo: 'Ababi, Abang, Karangasem', gps: [-8.412, 115.587], biglietto: 'Piccolo biglietto d\'ingresso', nota: 'Coordinate dalla scheda Bali del sito.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Ubud. Sidemen è un posto tranquillo per dormire una notte, se il programma lo permette.',
      nota: 'Per i templi servono sarong e fascia in vita. La Farnesina ricorda che il Gunung Agung resta attivo e può far chiudere l\'aeroporto di Bali con poco preavviso.',
      costiNoti: ['Driver da Ubud circa 350.000 IDR andata e ritorno, di più se resta tutto il giorno (nel viaggio)'],
    },
    {
      numero: 11,
      titolo: 'Uluwatu e la danza Kecak al tramonto',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        'Si scende a Uluwatu, tutta scogliere e spiagge in fondo a scalinate nella roccia: Padang Padang, Bingin, Suluban con il bar nella grotta. Onde da reef break per chi surfa già, ma le scuole insegnano anche ai principianti. Si parte in mattinata e si passa il giorno in spiaggia, meglio con la bassa marea. Nel tardo pomeriggio si sale al tempio sulla scogliera e al tramonto c\'è la danza Kecak: settanta uomini seduti in cerchio fanno tutta la musica con la voce. Di Bali mi è rimasta impressa più di qualsiasi risaia. Conviene essere al tempio verso le 17 per prendere posto. Le scimmie del tempio rubano occhiali, cappelli e telefoni.',
      tratte: [{ da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 53, nelMioViaggio: '1h30-2 ore, di più nelle ore di punta' }],
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], nota: 'Biglietto del tempio e della Kecak separati. Kecak circa 150.000 IDR, verso le 18 (nel viaggio); posti limitati nei mesi di punta.', fonti: ['osm'] },
        { nome: 'Spiaggia di Padang Padang', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.84388, 115.18928], nota: 'Circa 15.000 IDR per gli stranieri, in contanti (scheda Bali del sito).', fonti: ['osm'] },
        { nome: 'Spiaggia di Suluban', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.81555, 115.08832], fonti: ['osm'] },
        { nome: 'Spiaggia di Bingin', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warung sulla scogliera di Bingin', cosa: 'Cena guardando il tramonto sull\'oceano', indirizzo: 'Bingin, Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Uluwatu o Sanur, secondo il porto da cui parte la barca di domani (nome non annotato).',
      nota: 'La Farnesina segnala forti correnti sulle spiagge dell\'Oceano Indiano: bagno solo dove è sorvegliato. Niente arak o alcolici di dubbia provenienza: casi mortali di metanolo.',
    },
    {
      numero: 12,
      titolo: 'In barca veloce verso le Gili',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'La barca veloce per le Gili parte da Padang Bai o da Sanur. Conviene la prima corsa, con il mare più calmo. Da Padang Bai la traversata è la più breve, un\'ora e mezza o due; da Sanur e Serangan di solito un paio d\'ore in più. Quasi tutte le compagnie includono il transfer dall\'hotel, e allo sbarco si scende in acqua bassa: zaino alto e telefono in una busta. Sulle Gili non circolano auto né motorini, solo cidomo, i calessi a cavallo, e biciclette. Air e Meno si girano a piedi; Trawangan, la più grande, in bici in meno di un\'ora. Il pomeriggio è per sistemarsi e fare il primo bagno.',
      tratte: [
        { da: 'Uluwatu', a: 'Porto di Padang Bai', km: 73, minuti: 63, nelMioViaggio: 'circa 2 ore' },
        { da: 'Padang Bai', a: 'Gili Trawangan', km: 61, minuti: 105, mezzo: 'barca veloce (linea d\'aria)', nelMioViaggio: '1h30-2 ore' },
      ],
      luoghi: [
        { nome: 'Porto di Padang Bai', indirizzo: 'Padangbai, Manggis, Karangasem', gps: [-8.5313, 115.50891], nota: 'Biglietti dalla compagnia o da piattaforme note, non dai venditori al porto. Con il mare grosso le corse saltano o ritardano.', fonti: ['osm'] },
        { nome: 'Gili Trawangan', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35034, 116.03626], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Mercato serale di Gili Trawangan', cosa: 'Pesce esposto sul ghiaccio e grigliato al momento', indirizzo: 'Vicino al porto di Gili Trawangan', stato: 'non-provato', fonti: [] }],
      dormire: 'Gili Trawangan, Air o Meno (nome non annotato).',
      nota: 'Bancomat pochi e a volte vuoti: arriva con i contanti per i primi giorni. La Farnesina segnala casi di droghe nei drink a Bali, Lombok e Gili.',
      costiNoti: ['Barca veloce Padang Bai-Gili circa 350.000-475.000 IDR a tratta, più cara da Sanur (nel viaggio)'],
    },
    {
      numero: 13,
      titolo: 'Gili: tartarughe, biciclette e tramonto',
      paginaSito: '/destinazioni/indonesia/lombok-gili',
      racconto:
        'Lo snorkeling con le tartarughe si fa dalla spiaggia, senza barca né guida: le tartarughe stanno sui fondali erbosi vicino a riva, sul lato est di Trawangan e attorno a Gili Meno. Maschera e pinne si noleggiano ovunque. Le tre isole hanno caratteri diversi: Trawangan la sera è più festaiola di quanto ci si aspetti, Air sta a metà tra servizi e calma, Meno è la più silenziosa. Con la barca pubblica del mattino si passa un giorno su un\'altra isola e si torna nel pomeriggio. Il mio ricordo: le ho girate tutte e tre, Meno, Air e Trawangan. Il tramonto si guarda dalla costa ovest. Le Gili sono a maggioranza musulmana: lontano dalla spiaggia ci si copre un po\'.',
      tratte: [{ da: 'Gili Trawangan', a: 'Gili Air', km: 5, minuti: 20, mezzo: 'barca pubblica tra le isole (linea d\'aria)' }],
      luoghi: [
        { nome: 'Gili Meno', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35056, 116.05696], fonti: ['osm'] },
        { nome: 'Gili Air', indirizzo: 'Gili Indah, Pemenang, Lombok Utara', gps: [-8.35771, 116.08116], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Gili, stesso alloggio. Se il volo di domani parte presto, meglio lasciare le Gili oggi e dormire vicino all\'aeroporto di Bali.',
      nota: 'Correnti forti nei canali tra le isole: resta vicino alla costa e non attraversare a nuoto. Durante il Ramadan controlla gli orari dei locali.',
      costiNoti: ['Bici circa 50.000 IDR al giorno, maschera e pinne pochi euro (nel viaggio)'],
    },
    {
      numero: 14,
      titolo: 'Ritorno a Bali e partenza',
      paginaSito: '/viaggi/giava-bali-gili',
      racconto:
        'Barca veloce di ritorno verso Bali e trasferimento all\'aeroporto di Denpasar. La traversata dipende dal mare: con la barca del mattino e il transfer, un volo intercontinentale prima delle 17 è un rischio, e in aeroporto si arriva almeno tre ore prima. Molte compagnie di barche includono il transfer fino all\'aeroporto o alla zona di Kuta. Chi ha qualche ora libera pranza a Sanur, sul lungomare. I voli per l\'Europa fanno di solito uno scalo, a Singapore, Doha, Dubai o Istanbul.',
      tratte: [
        { da: 'Gili Trawangan', a: 'Padang Bai', km: 61, minuti: 105, mezzo: 'barca veloce (linea d\'aria)', nelMioViaggio: '1h30-2 ore' },
        { da: 'Padang Bai', a: 'Aeroporto di Denpasar', km: 56, minuti: 47, nelMioViaggio: 'circa un\'ora e mezza, spesso di più' },
      ],
      luoghi: [{ nome: 'Aeroporto Ngurah Rai (DPS)', indirizzo: 'Tuban, Kuta, Badung', gps: [-8.74652, 115.16737], fonti: ['osm'] }],
      mangiare: [],
      dormire: 'Nessun pernottamento.',
      nota: 'Bagagli grandi: controlla limiti e supplementi con la compagnia della barca.',
    },
  ],
  mappa: {
    percorso: ['Giacarta', 'Yogyakarta', 'Bromo', 'Ijen', 'Munduk', 'Ubud', 'Uluwatu', 'Gili'],
    ritorno: ['Gili', 'Aeroporto di Denpasar'],
    legenda: 'Linea piena: l\'ordine delle tappe, da Giava alle Gili. Tratteggio: la barca di ritorno a Bali e l\'aeroporto.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): a Giava e a Bali servono quasi sempre di più, e la colonna dei tempi annotati lo dice. Voli, treni, traghetti e barche sono in linea d\'aria, con i tempi del viaggio.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  pass: {
    nome: 'Documenti e prenotazioni',
    titolo: 'Cosa compilare e prenotare prima',
    occhiello: 'La prima decisione',
    regola:
      'Per entrare servono il visto all\'arrivo (e-VOA, 500.000 IDR, 30 giorni: per due settimane basta) e la dichiarazione All Indonesia, da compilare nei tre giorni prima dell\'arrivo. A Bali si paga la tassa per i turisti, anche arrivando da Giava. Da prenotare presto: Borobudur con salita, il Bromo e l\'Ijen (solo online, non rimborsabili), i treni Yogyakarta-Surabaya-Probolinggo nei periodi di festa.',
    scenari: [
      { situazione: 'Vuoi salire su Borobudur', scelta: 'Biglietto «Temple Structure» sul sito ufficiale InJourney appena hai le date: i turni finiscono presto' },
      { situazione: 'Vuoi l\'alba sopra il tempio', scelta: 'Pacchetto Sunrise, 100 posti al giorno; altrimenti alba da Punthuk Setumbu e primo turno' },
      { situazione: 'Bromo e Ijen', scelta: 'Biglietti online sui siti dei parchi pochi giorni prima, dopo aver controllato chiusure e il primo venerdì del mese all\'Ijen' },
      { situazione: 'Ti fermi più di 30 giorni', scelta: 'Rinnovo dell\'e-VOA almeno 7 giorni prima della scadenza, o un visto più lungo chiesto prima' },
    ],
    esito: 'Il giorno 6 dipende da tutto: se l\'Ijen è chiuso, si va dritti al traghetto e si guadagna mezza giornata a Bali. Tieni il voucher della tassa di Bali sul telefono.',
    fonti: ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'tnbts', 'ijen', 'injourney'],
  },
  primaDiPartire: id.primaDiPartire.map((sez) => ({
    ...sez,
    righe: sez.righe
      .filter((r) => !['Uscita', 'Nyepi', 'Flores e Labuan Bajo', 'Sulawesi', 'Sumatra', 'Sub', 'Villaggi'].includes(r.voce))
      .map((r) => {
        if (r.voce === 'Quando andare') return { ...r, valore: 'Per Giava da maggio a settembre, quando il cielo all\'alba è più terso; a Bali e alle Gili la stagione secca va da aprile a ottobre. Piogge da ottobre ad aprile, con frane e allagamenti possibili a Giava. Al Bromo e all\'Ijen di notte fa freddo.' }
        if (r.voce === 'Fuso orario') return { ...r, valore: 'Con l\'ora solare italiana (da fine ottobre a fine marzo): Giava (WIB) +6 ore, Bali e Gili (WITA) +7. Con l\'ora legale un\'ora in meno. L\'Indonesia non cambia l\'ora. Si passa da WIB a WITA sul traghetto per Bali.' }
        if (r.voce === 'Carte e contanti') return { ...r, valore: 'A Yogyakarta e a Bali le carte passano quasi ovunque, ma non perderle di vista durante il pagamento. Al Bromo, all\'Ijen (dove però il biglietto si paga solo senza contanti) e alle Gili servono contanti: alle Gili i bancomat sono pochi.' }
        if (r.voce === 'Malaria') return { ...r, valore: 'Lombok, quindi anche le Gili, è tra le aree endemiche: profilassi da valutare con il medico. Giava e Bali non sono indicate dalla Farnesina.' }
        if (r.voce === 'Voli interni') return { ...r, valore: 'Un solo volo, Giacarta-Yogyakarta: tieni qualche ora di margine sul volo intercontinentale. Le eruzioni possono chiudere gli aeroporti con poco preavviso.' }
        return r
      }),
  })).concat([
    {
      titolo: 'Nyepi e varianti',
      righe: [
        { voce: 'Nyepi', valore: 'Il capodanno balinese, a marzo con data variabile: Bali si ferma per 24 ore, l\'aeroporto chiude e non si esce dall\'alloggio. Se cade nelle tue date, sposta il blocco di Bali.' },
        { voce: 'Con un giorno in più', valore: 'Una notte a Sidemen o una seconda notte al nord (Lovina, delfini all\'alba).' },
        { voce: 'Con un giorno in meno', valore: 'Salta Sidemen e vai da Ubud a Uluwatu.' },
        { voce: 'Senza Giava', valore: 'Si entra direttamente a Bali e il viaggio diventa una settimana tra Bali e Gili: vedi il viaggio Bali, Nusa e Komodo sul sito.' },
      ],
    },
  ]),
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: id.emergenze.ospedali.filter((o) => o.nome !== 'Medistra Hospital'),
  },
  contatti: [
    { gruppo: 'Siti ufficiali', voci: id.contatti[0].voci.filter((v) => vociUfficiali.includes(v.nome)) },
    { gruppo: 'Trasporti', voci: id.contatti[1].voci },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Giacarta e ritorno da Denpasar' },
      { voce: 'Volo Giacarta-Yogyakarta' },
      { voce: 'Visto e tassa di Bali', costo: '500.000 IDR + 150.000 IDR', nota: 'Viaggiare Sicuri e Love Bali' },
      { voce: 'Treni Yogyakarta-Surabaya-Probolinggo', costo: '75.000-285.000 IDR la prima tratta', nota: 'indicativo, dal viaggio' },
      { voce: 'Minivan per Cemoro Lawang', costo: 'circa 35.000 IDR a persona', nota: 'indicativo, dal viaggio' },
      { voce: 'Bromo: ingresso e jeep', costo: '255.000 IDR a persona + 700.000-900.000 IDR a jeep', nota: 'ingresso dal parco, jeep dal viaggio' },
      { voce: 'Kawah Ijen', costo: '150.000 IDR' },
      { voce: 'Driver privati a Bali', costo: '300.000-600.000 IDR a tratta', nota: 'indicativo, dal viaggio' },
      { voce: 'Monkey Forest', costo: '130.000 IDR' },
      { voce: 'Ulun Danu Beratan', costo: '100.000 IDR' },
      { voce: 'Kecak a Uluwatu', costo: 'circa 150.000 IDR', nota: 'indicativo, dal viaggio' },
      { voce: 'Barca veloce Padang Bai-Gili', costo: '350.000-475.000 IDR a tratta', nota: 'indicativo, dal viaggio' },
      { voce: 'Alloggi', nota: 'economici a Giava e attorno ai vulcani, nella media a Bali e alle Gili' },
      { voce: 'Pasti', nota: 'pochi euro a piatto nei warung, di più nei locali turistici di Bali' },
    ],
    nota: 'I prezzi «indicativi» sono quelli annotati nel viaggio: controllali prima di pagare.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto integro con 6 mesi di validità e due pagine bianche', 'Ricevuta e-VOA e dichiarazione All Indonesia', 'Voucher della tassa di Bali', 'Biglietti di Borobudur, Bromo e Ijen sul telefono', 'Certificato medico recente per l\'Ijen', 'Patente internazionale valida per le moto, se guidi lo scooter', 'Polizza con spese mediche e rimpatrio'] },
    { gruppo: 'Vulcani', voci: ['Pile, guanti e giacca antivento per Bromo e Ijen', 'Scarpe con buona suola', 'Frontale', 'Maschera antigas, se non la fornisce la guida', 'Bandana per la sabbia del Bromo'] },
    { gruppo: 'Mare e templi', voci: ['Maschera personale', 'Crema solare reef safe', 'Sacca stagna', 'Sandali da acqua per Madakaripura', 'Sarong o pantaloni lunghi leggeri'] },
    { gruppo: 'Salute', voci: ['Repellente', 'Farmaci personali di scorta', 'Antidiarroico e reidratanti'] },
  ],
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/giava-bali-gili' },
    { titolo: 'Giava', path: '/destinazioni/indonesia/giava' },
    { titolo: 'Bali', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Lombok e Gili', path: '/destinazioni/indonesia/lombok-gili' },
    { titolo: 'Alba al Bromo', path: '/esperienze/indonesia/alba-bromo-jeep' },
  ],
  nonVerificato: [
    'Tariffe per stranieri di Borobudur e Prambanan: il sito InJourney le mostra solo in fase d\'acquisto; i 25 dollari di Prambanan del viaggio non sono confermati. La chiusura del lunedì per manutenzione non è confermata da una fonte ufficiale',
    'Ingresso a Jatiluwih: ultima tariffa ufficiale trovata 50.000 IDR (aprile 2024), nel viaggio 75.000 IDR',
    'Prezzi di Uluwatu (tempio e Kecak), Tegalalang, Padang Padang e del permesso del Batur: solo viaggio e stampa, nessun sito ufficiale',
    'Orari e biglietti del kraton e del Taman Sari: il sito ufficiale non li pubblica',
    'Tariffe del treno dell\'aeroporto di Yogyakarta e dei treni per Surabaya e Probolinggo: dal viaggio, non ricontrollate su KAI',
    'Orari e prezzi delle barche veloci Padang Bai-Gili',
    'Contributo per le foto alla porta di Handara',
    'Coordinate dal sito, non da OpenStreetMap: Madakaripura, Kerta Gosa e Tirta Gangga. Mancano quelle di Cemoro Lawang (si usa il Bromo), Malioboro e del terminal Bayuangga: la geocodifica non rispondeva il giorno della verifica',
    'Nomi e contatti di guesthouse, driver e barche: nel viaggio non ci sono',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, chiusure dei parchi e regole d\'ingresso cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'jatiluwih-2024', titolo: 'Bali Discovery, nuove tariffe di Jatiluwih dal 1° aprile 2024', url: 'https://balidiscovery.com/price-hike-for-jatiluwih-terrace-visitors' },
  ],
}
