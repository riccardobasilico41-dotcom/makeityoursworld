import type { Guida, RigaTabella } from './types'
import { guidaIndonesia as id } from './indonesia-itinerario'

/**
 * Guida PDF «Bali, Sulawesi e Raja Ampat in 12 giorni». Il racconto viene da
 * src/content/viaggi/85-bali-sulawesi-raja-ampat.md e dai dati di src/content/viaggi-dati/bali-sulawesi-raja-ampat.ts.
 * Prima persona solo per ciò che la «Nota su questa bozza» attribuisce a Rick: Villa Jacques, Pande Wirta,
 * la Kecak, Wale Adventure (Tomohon e Tangkoko), Paparisa, Tanjung Mefiyai e Reno, Raja Ampat ad agosto 2026
 * con il vento e senza pioggia, il consiglio sugli homestay.
 *
 * Le sezioni di Paese (documenti, salute, emergenze, ambasciata, frasario, cambio) vengono dalla guida
 * indonesia-itinerario (verificata il 2 dicembre 2026), importata e non modificata.
 *
 * Verifica del 2 dicembre 2026:
 * - Raja Ampat: tassa d'ingresso del distretto 1.000.000 IDR (Perda Raja Ampat 34/2025, TTG Asia 20/1/2026),
 *   quota del parco marino a parte, acquisto online su kkprajaampat.id (importo non pubblicato senza ordine).
 * - Volo Garuda Denpasar-Sorong: riattivato dal 25/10/2026 a marzo 2027 (ANTARA via BCA Sekuritas, 8/10/2026).
 * - Papua: Viaggiare Sicuri (16/10/2026) e gov.uk, rischi regionali. Ospedale di Manado: profilo del Ministero della Salute.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Voli e barche: linea d'aria.
 * I geocodificatori (Nominatim, Photon, Overpass) non rispondevano il giorno della verifica: le coordinate sono quelle
 * già usate nel sito e nella guida indonesia-itinerario; quelle di Sorong, Waisai, Manado e degli aeroporti sono
 * approssimate e segnalate in `nonVerificato`.
 */

const riga = (sezione: string, voce: string): RigaTabella => {
  const r = id.primaDiPartire.find((s) => s.titolo === sezione)?.righe.find((x) => x.voce === voce)
  if (!r) throw new Error(`Riga mancante nella guida Indonesia: ${sezione} / ${voce}`)
  return r
}

const fontiUsate = ['vs-id', 'evisa', 'allindonesia', 'lovebali', 'bce', 'magma', 'monkeyforest', 'wale', 'ukgov-med', 'bimc', 'prese-id', 'osm', 'osrm']

export const guidaBaliSulawesiRajaAmpat: Guida = {
  slug: 'bali-sulawesi-raja-ampat',
  tripSlug: 'bali-sulawesi-raja-ampat',
  paese: 'Indonesia',
  titolo: 'Bali, Sulawesi e Raja Ampat',
  sottotitolo: 'Dalle risaie di Ubud ai tarsi di Tangkoko, dalle pareti di Bunaken ai reef di Kri e delle isole Fam. Dodici giorni, tre isole, tre voli interni.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Raja Ampat è il posto più bello che ho visto sott'acqua, e anche il più faticoso da raggiungere. Questo giro la mette dopo Bali e il nord di Sulawesi: da Manado c'è un volo diretto per Sorong, e da Sorong si torna verso Bali. Così tre isole lontanissime stanno in dodici giorni senza tornare indietro. Ci sono stato ad agosto 2026: vento sì, pioggia no.",
    "Dodici giorni per tre isole sono pochi, e ogni isola meriterebbe almeno una settimana. Per questo in fondo, tra le cose da sapere prima di partire, ci sono anche le due versioni con una sola isola oltre a Bali: solo Raja Ampat da ottobre ad aprile, solo Sulawesi da maggio a ottobre.",
    "Qui trovi le tratte con distanze e tempi, i luoghi con indirizzo e coordinate, i documenti da compilare prima di entrare, le tasse e i permessi di Raja Ampat, gli avvisi della Farnesina sulla Papua, ospedali, ambasciata e contatti. Ho ricontrollato tutto il 2 dicembre 2026. Dove un prezzo non si trova su una fonte ufficiale lo dico, e ti indico dove controllarlo.",
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con distanze, tempi, coordinate GPS e un QR verso la pagina del sito',
    "Raja Ampat: la tassa d'ingresso del distretto (1.000.000 IDR) e la quota del parco marino, dove si pagano e cosa conservare",
    'e-VOA, All Indonesia e tassa di Bali: cosa compilare, quando e dove',
    'Il volo Garuda Sorong-Denpasar: in quali mesi c\'è e cosa fare quando non c\'è',
    'Cosa dicono Farnesina e governo britannico sulla Papua, e perché conta per l\'assicurazione',
    'Ambasciata, consolato a Bali, ospedali di Bali e Manado, numeri di emergenza',
    'Frasario indonesiano di base',
  ],
  tappe: [
    { nome: 'Denpasar (aeroporto)', gps: [-8.7482, 115.1672], giorno: 'G1 · G12', etichetta: 'sotto' },
    { nome: 'Ubud', gps: [-8.5069, 115.2625], giorno: 'G1-G2', etichetta: 'sopra' },
    { nome: 'Sidemen', gps: [-8.48443, 115.43867], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Uluwatu', gps: [-8.82937, 115.08434], giorno: 'G3', etichetta: 'sinistra' },
    { nome: 'Manado · Bunaken', gps: [1.61432, 124.77546], giorno: 'G4 · G6', etichetta: 'sinistra' },
    { nome: 'Tomohon', gps: [1.27078, 124.82648], giorno: 'G4-G5', etichetta: 'sotto' },
    { nome: 'Tangkoko', gps: [1.51667, 125.18333], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Sorong', gps: [-0.8762, 131.2558], giorno: 'G7 · G11', etichetta: 'destra' },
    { nome: 'Waisai', gps: [-0.425, 130.814], giorno: 'G7 · G11', etichetta: 'sopra' },
    { nome: 'Kri · Arborek', gps: [-0.56083, 130.6779], giorno: 'G7-G8', etichetta: 'sotto' },
    { nome: 'Isole Fam · Piaynemo', gps: [-0.66054, 130.29064], giorno: 'G9-G10', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Bali e strada per Ubud',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "Si atterra a Denpasar e si va a Ubud, nell'interno. La tassa turistica di Bali conviene averla già pagata online: la ricevuta va tenuta sul telefono, perché possono chiederla all'arrivo. Fuori dagli arrivi serve un transfer già prenotato con l'hotel, un driver di fiducia o un'app come Grab, invece di trattare con chi si offre all'uscita. Sulla carta la strada è breve, ma il traffico del sud la allunga molto, soprattutto nel tardo pomeriggio. Il primo giorno serve a smaltire il fuso: Ubud si gira a piedi tra il Palazzo reale, il mercato e le stradine con i templi di famiglia, e la sera, quando il caldo cala, è il momento migliore per uscire. A Ubud ho dormito a Villa Jacques, ed era bellissima.",
      tratte: [{ da: 'Aeroporto di Denpasar (DPS)', a: 'Ubud', km: 35, minuti: 36, nelMioViaggio: '1-1,5 ore, di più con traffico' }],
      luoghi: [
        { nome: 'Aeroporto internazionale I Gusti Ngurah Rai (DPS)', indirizzo: 'Tuban, Kuta, Badung, Bali', nota: 'Niente treni. Taxi dal banco ufficiale degli arrivi a tariffa fissa per zona, oppure Grab e Gojek dalla zona di ritiro indicata nell\'app. Mai gli autisti che si propongono appena fuori dalla dogana. Cambiavalute solo dentro le banche.', fonti: [] },
        { nome: 'Puri Saren Agung (Palazzo di Ubud)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50672, 115.26271], nota: 'Biglietti per la danza balinese della sera in vendita in giornata in centro.', fonti: ['osm'] },
        { nome: 'Pasar Ubud (mercato)', indirizzo: 'Jl. Raya Ubud, Ubud', gps: [-8.50781, 115.26346], fonti: ['osm'] },
        { nome: 'Sacred Monkey Forest Sanctuary', indirizzo: 'Jl. Monkey Forest, Padangtegal, Ubud 80571', telefono: '+62 361 972774', web: 'monkeyforestubud.com', gps: [-8.51873, 115.25832], orari: 'Tutti i giorni 9-18, ultimo ingresso alle 17', biglietto: 'Adulti 130.000 IDR, bambini 100.000 IDR', nota: 'Facoltativa, a dieci minuti a piedi dal centro. A Bali c\'è la rabbia: niente contatto con le scimmie.', fonti: ['osm', 'monkeyforest', 'vs-id'] },
      ],
      mangiare: [],
      dormire: 'Ubud, Villa Jacques (dove ho dormito io).',
      nota: "Chi vuole una guida che parla italiano può scrivere a Pande Wirta, da contattare prima di partire per fissare le giornate in auto dei giorni 2 e 3. Contanti: si preleva in aeroporto o a Ubud, meglio agli sportelli dentro le banche.",
      costiNoti: [
        'Tassa turistica di Bali: 150.000 IDR a persona, da pagare su lovebali.baliprov.go.id',
        'Taxi ufficiale aeroporto-Ubud: circa 300.000-500.000 IDR; Grab o Gojek circa 200.000-300.000 IDR (nel viaggio)',
      ],
    },
    {
      numero: 2,
      titolo: 'Ubud, le risaie e Sidemen',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "Le risaie di Tegalalang, a una ventina di minuti a nord di Ubud, si vedono meglio all'alba: la luce è morbida, fa più fresco e i sentieri tra le terrazze sono quasi vuoti. Dalle dieci arrivano i gruppi, le altalene e le code per le foto. Lungo i sentieri i contadini chiedono piccole offerte ai loro caselli: sono normali, e servono banconote di piccolo taglio. Poi si va a Sidemen, ai piedi del Gunung Agung, dove le terrazze sono meno turistiche e i pullman quasi non arrivano. Si cammina tra le risaie con una guida del villaggio, si pranza in un warung affacciato sulla valle e si rientra a Ubud nel pomeriggio, prima che il traffico si chiuda.",
      tratte: [
        { da: 'Ubud', a: 'Tegalalang', km: 10, minuti: 11 },
        { da: 'Ubud', a: 'Sidemen', km: 32, minuti: 33, nelMioViaggio: '1-1,5 ore' },
      ],
      luoghi: [
        { nome: 'Risaie di Tegalalang', indirizzo: 'Kedisan, Tegallalang, Gianyar', gps: [-8.42855, 115.27988], biglietto: 'Circa 25.000 IDR, più piccole offerte lungo i sentieri (nel viaggio)', fonti: ['osm'] },
        { nome: 'Valle di Sidemen', indirizzo: 'Sidemen, Karangasem', gps: [-8.48443, 115.43867], nota: 'Camminate tra le risaie con una guida del villaggio; laboratori di songket, il tessuto con fili d\'oro, senza obbligo d\'acquisto.', fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warung sulla valle di Sidemen', cosa: 'Pranzo con vista sulle terrazze e sull\'Agung', indirizzo: 'Sidemen', stato: 'non-provato', fonti: [] }],
      dormire: 'Ubud, Villa Jacques.',
      nota: "Nei templi servono sarong e spalle coperte: spesso li prestano all'ingresso. Il Gunung Agung è attivo e può far chiudere l'aeroporto con poco preavviso: il livello di allerta è su magma.esdm.go.id.",
      costiNoti: ['Driver a giornata: prezzo e orari da concordare prima; solo la tratta Ubud-Sidemen di massima 350.000 IDR (dalla guida Indonesia, nel viaggio)'],
    },
    {
      numero: 3,
      titolo: 'Uluwatu e la danza Kecak al tramonto',
      paginaSito: '/destinazioni/indonesia/bali',
      racconto:
        "Si scende a sud verso Uluwatu, tutta scogliere e spiagge in fondo a scalinate nella roccia. Si parte da Ubud in tarda mattinata, dopo aver lasciato la stanza, e il pomeriggio si passa a Padang Padang o a Bingin, raggiungibili a piedi con scale ripide. La marea cambia molto la spiaggia: con l'acqua alta la sabbia si riduce a una striscia. Al tramonto, nel tempio sulla scogliera, c'è la danza Kecak: decine di uomini seduti in cerchio fanno tutta la musica con la voce. Di Bali mi è rimasta impressa più di qualsiasi risaia. Le scimmie del tempio rubano occhiali, cappelli e telefoni: tutto nello zaino chiuso. Si dorme a sud, vicino all'aeroporto, per il volo del mattino.",
      tratte: [
        { da: 'Ubud', a: 'Uluwatu', km: 54, minuti: 52, nelMioViaggio: '1,5-2 ore' },
        { da: 'Uluwatu', a: 'Spiaggia di Padang Padang', km: 4, minuti: 6 },
        { da: 'Uluwatu', a: 'Jimbaran', km: 14, minuti: 21, nelMioViaggio: 'lento all\'uscita dallo spettacolo' },
      ],
      luoghi: [
        { nome: 'Pura Luhur Uluwatu', indirizzo: 'Jl. Raya Uluwatu, Pecatu, Kuta Selatan', gps: [-8.82937, 115.08434], biglietto: 'Tempio circa 50.000 IDR, Kecak circa 150.000 IDR, biglietti separati (nel viaggio)', nota: 'Spettacolo intorno alle 18: i posti migliori si prendono arrivando con buon anticipo.', fonti: ['osm'] },
        { nome: 'Spiaggia di Padang Padang', indirizzo: 'Pecatu, Kuta Selatan', nota: 'Scalinata stretta tra le rocce. La Farnesina segnala correnti forti sulle spiagge dell\'Oceano Indiano: bagno solo dove è sorvegliato.', fonti: ['vs-id'] },
        { nome: 'Spiaggia di Bingin', indirizzo: 'Pecatu, Kuta Selatan', gps: [-8.80567, 115.11307], fonti: ['osm'] },
      ],
      mangiare: [{ nome: 'Warung sulla scogliera', cosa: 'Warung a picco sopra le spiagge da surf', indirizzo: 'Uluwatu', stato: 'non-provato', fonti: [] }],
      dormire: 'Jimbaran o il Bukit, vicino all\'aeroporto (nome non annotato).',
      nota: 'All\'uscita dalla Kecak il traffico è lento: il driver va tenuto in attesa, oppure si prenota prima un\'auto con Grab.',
    },
    {
      numero: 4,
      titolo: 'Volo per Manado e salita a Tomohon',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "Volo del mattino da Denpasar a Manado, nel nord di Sulawesi, diretto quando la rotta è attiva o con scalo a Makassar. Si arriva con ancora luce per salire a Tomohon, sull'altopiano tra i vulcani Lokon e Mahawu, più fresco della costa. Il nord di Sulawesi ha un'altra lingua, un'altra religione prevalente e un'altra cucina rispetto a Bali, e lo si nota già dall'aeroporto. Per organizzare il nord di Sulawesi consiglio Wale Adventure: chiedete di Alvaro. Io Tomohon e Tangkoko li ho fatti con loro: sono gentili e bravi, hanno base a Tomohon, fanno tour privati e hanno una vanilla farm da visitare. Per trasparenza, il loro sito l'ho fatto io. Nel pomeriggio, se il tempo lo permette, il lago Linow.",
      tratte: [
        { da: 'Denpasar (DPS)', a: 'Manado (MDC)', km: 1575, minuti: 150, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'diretto circa 2,5 ore; via Makassar 4-5 ore' },
        { da: 'Aeroporto di Manado', a: 'Tomohon', km: 36, minuti: 33, nelMioViaggio: '1-1,5 ore' },
        { da: 'Tomohon', a: 'Lago Linow', km: 8, minuti: 9 },
      ],
      luoghi: [
        { nome: 'Aeroporto Sam Ratulangi (MDC)', indirizzo: 'Mapanget, Manado, Sulawesi Settentrionale', nota: 'Grab funziona; il centro di Manado è a circa mezz\'ora. Transfer per Tomohon da concordare con l\'operatore.', fonti: [] },
        { nome: 'Lago Linow', indirizzo: 'Lahendong, Tomohon Selatan', gps: [1.27078, 124.82648], nota: 'Lago vulcanico con fumarole sulle rive: l\'acqua cambia colore con lo zolfo e la luce. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Vulcano Mahawu', indirizzo: 'Tomohon', gps: [1.358, 124.858], nota: 'In auto quasi in cima, poi una breve salita fino all\'orlo del cratere. Meglio la mattina presto. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Rica-rica', cosa: 'Il piatto del nord di Sulawesi, con peperoncino in quantità: «tidak pedas» se lo si vuole non piccante', indirizzo: 'Tomohon e Manado', stato: 'non-provato', fonti: [] }],
      dormire: 'Tomohon (nome non annotato). La sera serve una felpa.',
      nota: 'Prima di prenotare il volo controlla se il diretto Denpasar-Manado è attivo nelle tue date: le rotte interne cambiano spesso. Il Lokon, sopra Tomohon, è un vulcano attivo: livello di allerta su magma.esdm.go.id.',
      costiNoti: ['Tour di Tomohon con Wale Adventure: 42 € a persona, minimo 2 persone (listino del sito)'],
    },
    {
      numero: 5,
      titolo: 'Tangkoko, la foresta dei tarsi',
      paginaSito: '/destinazioni/indonesia/sulawesi',
      racconto:
        "Giornata nella riserva di Tangkoko, vicino a Bitung, nella punta nord-orientale di Sulawesi: una foresta di pianura sotto il monte Tangkoko. Si cammina con una guida locale a cercare i tarsi, minuscoli primati con gli occhi enormi, e i macachi neri crestati. Gli orari contano: la mattina presto è il momento dei macachi e degli uccelli, come i buceri; i tarsi si vedono al tramonto, quando escono dagli alberi cavi dove dormono. Wale Adventure propone l'uscita in giornata o con una notte a Batuputih, il villaggio all'ingresso, che permette di fare tutte e due le uscite senza guidare al buio. I tarsi non si illuminano con la torcia né con il flash.",
      tratte: [
        { da: 'Tomohon', a: 'Tangkoko (Batuputih)', km: 67, minuti: 58, nelMioViaggio: '2-2,5 ore' },
        { da: 'Tangkoko', a: 'Manado', km: 56, minuti: 51 },
      ],
      luoghi: [
        { nome: 'Riserva naturale di Tangkoko', indirizzo: 'Batuputih, Ranowulu, Bitung, Sulawesi Settentrionale', gps: [1.51667, 125.18333], biglietto: 'Circa 100.000 IDR al giorno per gli stranieri, di più nel fine settimana; guida locale obbligatoria e pagata a parte (scheda del sito, non confermato)', nota: 'Uscite di 2-3 ore. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Batuputih, vicino alla riserva, oppure Manado (nome non annotato).',
      nota: 'Scarpe chiuse, pantaloni lunghi e repellente: nella foresta zanzare e piccoli acari non mancano.',
      costiNoti: ['Gita di un giorno a Tangkoko con Wale Adventure: 62 € a persona, minimo 2 persone (listino del sito)'],
    },
    {
      numero: 6,
      titolo: 'Bunaken e le pareti che scendono nel blu',
      paginaSito: '/esperienze/indonesia/diving-bunaken-national-park',
      racconto:
        "In barca dal molo di Manado al parco marino di Bunaken. La traversata è breve e si parte la mattina, quando il mare di solito è più calmo. Le pareti coralline scendono a picco nel blu: ci si gira sulla schiena e sotto non c'è più fondo. Tartarughe, banchi di pesci e coralli molli stanno a pochi metri dalla superficie, quindi funziona anche in snorkeling. Per le immersioni si confrontano gli operatori guardando sicurezza, gruppi piccoli e stato dell'attrezzatura più che il prezzo. Chi fa snorkeling si fa portare sulle pareti più riparate, perché in mezzo al canale la corrente può essere forte. Pranzo sull'isola o in barca, rientro a Manado nel pomeriggio.",
      tratte: [{ da: 'Molo di Manado', a: 'Bunaken', km: 15, minuti: 45, mezzo: 'barca (linea d\'aria)', nelMioViaggio: '30-60 minuti' }],
      luoghi: [
        { nome: 'Parco nazionale marino di Bunaken', indirizzo: 'Isola di Bunaken, Manado', gps: [1.61432, 124.77546], biglietto: 'Biglietto giornaliero per gli stranieri, spesso incluso nei tour: 50.000 IDR secondo la scheda del sito, 150.000 IDR secondo la classificazione dei parchi del 2025 (da verificare)', nota: 'Coordinate già usate nel sito per l\'esperienza di Bunaken.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Manado, vicino all\'aeroporto (nome non annotato).',
      nota: "Il giorno dopo si vola: chi si immerge rispetta l'intervallo di sicurezza tra l'ultima immersione e il decollo. La Farnesina ricorda che le camere iperbariche sono solo a Giava e a Bali, e chiede di evitare le gite in barca vicino alle acque filippine. Crema solare reef-safe e maglia anti-UV.",
      costiNoti: ['Gita di un giorno a Bunaken con Wale Adventure: 62 € a persona, minimo 2 persone, immersioni a parte (listino del sito)'],
    },
    {
      numero: 7,
      titolo: 'Volo per Sorong, traghetto per Waisai e Kri',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Volo del mattino da Manado a Sorong: un'ora e mezza scarsa, ma volando a est si perde un'ora di fuso. Dall'aeroporto al porto di Sorong bastano pochi minuti di taxi. Si arriva con margine, si comprano i biglietti del traghetto delle 14 e si fa l'ultimo prelievo, perché sulle isole non ci sono bancomat. Il traghetto impiega circa due ore fino a Waisai, sull'isola di Waigeo, dove si fa il controllo della tassa d'ingresso e la barca dell'homestay porta a Kri. A Kri abbiamo dormito al Paparisa Homestay, il giusto mix tra comfort e local stay: i prezzi sono sopra la media degli altri homestay, ma davanti alla spiaggia nuotano spesso delfini e dugonghi. Si arriva a fine pomeriggio, in tempo per un primo bagno dal pontile.",
      tratte: [
        { da: 'Manado (MDC)', a: 'Sorong (SOQ)', km: 758, minuti: 90, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'circa 1,5 ore, con Lion Air o TransNusa' },
        { da: 'Aeroporto di Sorong', a: 'Porto di Sorong', km: 7, minuti: 9, nelMioViaggio: '10-15 minuti, prezzo del taxi da concordare prima' },
        { da: 'Sorong', a: 'Waisai', km: 70, minuti: 120, mezzo: 'traghetto veloce (linea d\'aria)', nelMioViaggio: 'circa 2 ore, partenza alle 14' },
        { da: 'Waisai', a: 'Kri', km: 21, minuti: 45, mezzo: 'barca dell\'homestay (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Aeroporto Domine Eduard Osok (SOQ)', indirizzo: 'Sorong, Papua Barat Daya', nota: 'Voli diretti da Manado, Makassar e Giacarta; da Bali con il diretto Garuda nei mesi in cui è attivo.', fonti: [] },
        { nome: 'Porto dei traghetti per Waisai', indirizzo: 'Sorong, Papua Barat Daya', nota: 'Traghetti veloci in economy o VIP (aria condizionata e bagno). La partenza delle 14 c\'è di solito ogni giorno, quella del mattino non sempre. Biglietti al porto: orari e prezzi vanno chiesti sul posto.', fonti: ['wikivoyage-sorong'] },
        { nome: 'Porto di Waisai', indirizzo: 'Waisai, Waigeo, Raja Ampat', nota: 'Qui si mostra la tassa d\'ingresso del distretto con il passaporto; chi non l\'ha pagata online può pagarla allo sportello. Ufficio dell\'autorità delle aree marine in Jl. Yos Sudarso, lun-ven 8-16.', fonti: ['raja-ampat-tassa', 'kkp-raja-ampat'] },
        { nome: 'Kri e Cape Kri', indirizzo: 'Stretto di Dampier, Raja Ampat', gps: [-0.56083, 130.6779], nota: 'Molti reef si raggiungono dal pontile. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina dell\'homestay', cosa: 'Negli homestay si mangia quello che cucina la famiglia, tre volte al giorno: pesce, riso e verdure. Snack e acqua si comprano a Sorong o a Waisai', stato: 'usato', fonti: [] }],
      dormire: 'Kri, Paparisa Homestay (dove abbiamo dormito noi).',
      nota: "Dormire negli homestay invece che nei resort: quel modello tiene in piedi la protezione del parco e fa arrivare i soldi alle famiglie. Sorong e Raja Ampat sono nel fuso WIT, UTC+9: un'ora avanti rispetto a Bali e Manado.",
      costiNoti: [
        "Tassa d'ingresso del distretto di Raja Ampat: 1.000.000 IDR a persona per gli stranieri, una volta per visita; esenti i bambini sotto i 12 anni",
        'Quota del parco marino: a parte, da comprare su kkprajaampat.id (importo da verificare)',
        'Traghetto Sorong-Waisai: biglietto al porto, prezzo da verificare sul posto',
      ],
    },
    {
      numero: 8,
      titolo: 'Kri e il reef di Arborek',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Giornata di snorkeling. I reef attorno a Kri sono tra i più ricchi di specie al mondo, e molti si raggiungono dal pontile o con brevi uscite in barca. Il momento migliore è la mattina, con la luce alta e il mare spesso più piatto; le ore centrali si passano all'ombra. In barca si va anche ad Arborek, un'isola con un villaggio e diversi homestay, nota per i banchi di pesci sotto il pontile. Chi vuole dormire lì li trova sul portale degli homestay locali, stayrajaampat.com: per esempio Worisun e Adefiro, con bungalow sull'acqua. Chi si immerge esce con Soul Scuba Divers, sull'isola di Kri. Le correnti sono forti: si entra in acqua quando lo dice la guida. Mai toccare i coralli, mai appoggiare le pinne sul fondo.",
      tratte: [{ da: 'Kri', a: 'Arborek', km: 18, minuti: 40, mezzo: 'barca (linea d\'aria)' }],
      luoghi: [
        { nome: 'Arborek', indirizzo: 'Meos Mansar, Raja Ampat', gps: [-0.56506, 130.51758], nota: 'Nel villaggio si chiede sempre il permesso prima di fotografare le persone. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Pontile di Yenbuba', indirizzo: 'Isola di Mansuar, Raja Ampat', gps: [-0.57107, 130.65374], nota: 'Altro snorkeling vicino a Kri. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina dell\'homestay', cosa: 'Pensione completa a Paparisa', stato: 'usato', fonti: [] }],
      dormire: 'Kri, Paparisa Homestay.',
      nota: 'Le uscite in barca si organizzano con l\'homestay il giorno prima, con il prezzo a barca da dividere. In alta stagione le immersioni si prenotano in anticipo. Contanti in rupie per tutto.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Le isole Fam: Piaynemo, Rufas e la Fam Wall',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Trasferimento in barca alle isole Fam, più a nord-ovest: isolotti di roccia calcarea coperti di foresta, lagune turchesi e pochissime strutture. La traversata da Kri richiede qualche ora e con il vento si allunga, quindi si parte la mattina con telefoni e documenti in una sacca stagna. Abbiamo dormito al Tanjung Mefiyai Homestay: strutture molto semplici, ma in un posto bellissimo. Reno è super gentile e disponibile, e si è preso cura di noi durante le gite e i trasporti. Il pomeriggio si sale a Piaynemo, circa trecento gradini con piazzole di sosta, un quarto d'ora con calma. Il giorno dopo si va in barca con Reno tra Rufas, una baia di acqua bassa e trasparente, e la Fam Wall, una parete di coralli molli e gorgonie che scende verso il blu. L'ordine delle soste lo decide la marea. Ad agosto il vento ci ha fatto saltare un'uscita in una zona più esposta: la giornata va tenuta flessibile.",
      tratte: [
        { da: 'Kri', a: 'Isole Fam', km: 44, minuti: 120, mezzo: 'barca dell\'homestay (linea d\'aria)', nelMioViaggio: 'qualche ora, di più con il vento' },
        { da: 'Isole Fam', a: 'Piaynemo', km: 11, minuti: 20, mezzo: 'barca (linea d\'aria)' },
      ],
      luoghi: [
        { nome: 'Piaynemo', indirizzo: 'Isole Fam, Raja Ampat', gps: [-0.56417, 130.2706], biglietto: 'Coperto dai permessi di Raja Ampat; il villaggio può chiedere un piccolo contributo a barca', nota: 'Al tramonto la piattaforma è affollata. Scarpe con la suola per i gradini bagnati. Coordinate della scheda del sito.', fonti: [] },
        { nome: 'Telaga Bintang', indirizzo: 'Isole Fam, Raja Ampat', gps: [-0.56887, 130.27073], nota: 'Laguna a stella vista da un piccolo belvedere, quasi sempre abbinata a Piaynemo.', fonti: [] },
        { nome: 'Rufas e la Fam Wall', indirizzo: 'Isole Fam, Raja Ampat', gps: [-0.66054, 130.29064], nota: 'In snorkeling con la barca dell\'homestay, negli orari di marea giusti. Coordinate della scheda del sito.', fonti: [] },
      ],
      mangiare: [{ nome: 'Cucina dell\'homestay', cosa: 'Pasti inclusi a Tanjung Mefiyai', stato: 'usato', fonti: [] }],
      dormire: 'Isole Fam, Tanjung Mefiyai Homestay (dove abbiamo dormito noi), due notti.',
      nota: "Negli homestay delle Fam la corrente c'è spesso solo la sera e non ci sono bancomat. Maschera e pinne proprie: quelle in prestito non sempre sono in buono stato. Acqua e cappello in barca. La sera del giorno 10 si concorda con l'homestay l'orario della barca per Waisai.",
      costiNoti: ['Barca Kri-Fam e gita del giorno 10: prezzo da chiarire prima con l\'homestay, in contanti'],
    },
    {
      numero: 11,
      titolo: 'Rientro a Sorong e volo per Bali',
      paginaSito: '/destinazioni/indonesia/raja-ampat',
      racconto:
        "Barca all'alba dalle Fam a Waisai, quando il mare è spesso più calmo, poi il traghetto per Sorong e il volo per Denpasar: diretto con Garuda nei mesi in cui la rotta è attiva, altrimenti con scalo a Makassar o a Giacarta. È una giornata tutta di viaggio, e con il vento la barca può metterci di più. A Waisai il traghetto del mattino non c'è tutti i giorni: l'orario va chiesto sul posto prima di comprare il volo. Chi può tiene una notte a Sorong e vola il giorno dopo: così un ritardo della barca non costa il volo intercontinentale. Volando a ovest si recupera l'ora di fuso.",
      tratte: [
        { da: 'Isole Fam', a: 'Waisai', km: 64, minuti: 150, mezzo: 'barca dell\'homestay (linea d\'aria)' },
        { da: 'Waisai', a: 'Sorong', km: 70, minuti: 120, mezzo: 'traghetto veloce (linea d\'aria)', nelMioViaggio: 'circa 2 ore' },
        { da: 'Sorong (SOQ)', a: 'Denpasar (DPS)', km: 1987, minuti: 180, mezzo: 'volo diretto Garuda (linea d\'aria), quando attivo' },
      ],
      luoghi: [
        { nome: 'Volo Garuda Sorong-Denpasar', nota: 'Sospeso da aprile 2026, riattivato dal 25 ottobre 2026 fino a marzo 2027. Fuori da questi mesi si passa da Makassar (UPG) o da Giacarta (CGK).', fonti: ['garuda-soq'] },
      ],
      mangiare: [],
      dormire: 'Bali, vicino all\'aeroporto, oppure Sorong (nome non annotato).',
      nota: 'Tieni la ricevuta della tassa e del parco fino all\'uscita da Waisai: la possono controllare in più punti.',
    },
    {
      numero: 12,
      titolo: 'Partenza',
      paginaSito: '/viaggi/bali-sulawesi-raja-ampat',
      racconto:
        "Ultimo giorno a Bali o a Giacarta, secondo il volo intercontinentale. Con i voli interni indonesiani è meglio non avere coincidenze strette il giorno del rientro. Chi parte la sera lascia i bagagli in hotel e passa la mattina a Jimbaran o a Sanur, senza allontanarsi troppo per via del traffico. È il momento di sistemare le ultime cose: rupie da spendere, ricevute dei permessi, carte d'imbarco scaricate sul telefono. Per i voli internazionali da Denpasar conviene essere in aeroporto almeno tre ore prima: nei periodi di punta le code al check-in e ai controlli sono lunghe.",
      tratte: [{ da: 'Jimbaran', a: 'Aeroporto di Denpasar', km: 10, minuti: 15 }],
      luoghi: [{ nome: 'Spiaggia di Jimbaran', indirizzo: 'Jimbaran, Kuta Selatan, Badung', nota: 'La spiaggia più comoda prima del volo.', fonti: [] }],
      mangiare: [],
      dormire: 'Nessun pernottamento. Hotel con deposito bagagli o day-use vicino all\'aeroporto.',
    },
  ],
  mappa: {
    percorso: ['Denpasar', 'Ubud', 'Uluwatu', 'Manado', 'Tomohon', 'Tangkoko', 'Manado', 'Sorong', 'Waisai', 'Kri', 'Isole Fam'],
    ritorno: ['Isole Fam', 'Waisai', 'Sorong', 'Denpasar'],
    legenda: 'Linea piena: l\'andata, da Bali al nord di Sulawesi e a Raja Ampat. Tratteggio: il rientro da Raja Ampat a Bali, diretto solo nei mesi del volo Garuda. Fra le isole ci si muove in volo, in traghetto o in barca.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): a Bali, nel sud, servono quasi sempre di più, e la colonna dei tempi annotati lo dice. Voli, traghetti e barche sono in linea d\'aria, con i tempi del viaggio; con il vento le barche di Raja Ampat ci mettono di più.',
    notaTempiFonti: ['osrm'],
    scalaKm: 500,
  },
  pass: {
    nome: 'Tasse e permessi',
    titolo: 'Raja Ampat: cosa si paga e dove',
    occhiello: 'Prima di salire sul traghetto',
    regola:
      "A Raja Ampat si pagano due cose diverse. La prima è la tassa d'ingresso del distretto: dal 2026 costa 1.000.000 IDR a persona per gli stranieri (prima 300.000), una volta per visita, ed è gratuita sotto i 12 anni. Si paga online sul sistema di registrazione del distretto e si mostra con il passaporto al porto di Waisai; lo sportello al porto c'è, ma è il piano B. La seconda è la quota del parco marino, gestita dall'autorità delle aree marine protette: si compra sul sito kkprajaampat.id, che però mostra l'importo solo durante l'ordine. Secondo TTG Asia, contando anche le quote provinciali e nazionali, uno straniero arriva a circa 1.700.000 IDR. Spesso i dive resort e i liveaboard le includono: chiedilo per iscritto.",
    scenari: [
      { situazione: 'Viaggi in autonomia con gli homestay, come in questa guida', scelta: 'Paga online prima di partire la tassa del distretto e la quota del parco, e tieni le ricevute sul telefono e su carta' },
      { situazione: 'Vai in un dive resort o in liveaboard', scelta: 'Chiedi per iscritto quali quote sono incluse e quanto costa il totale a persona nelle tue date' },
      { situazione: 'Viaggi con bambini sotto i 12 anni', scelta: 'Sono esenti dalla tassa del distretto; per la quota del parco chiedi all\'autorità' },
      { situazione: 'Non hai pagato online', scelta: 'Allo sportello del porto di Waisai, in contanti: preleva prima a Sorong' },
      { situazione: 'Dubbi sull\'importo o sul rimborso', scelta: 'Autorità delle aree marine di Raja Ampat: environmentalfee.r4@gmail.com, WhatsApp +62 821 3405 9338, lun-ven 8-16' },
    ],
    esito: 'Diffida di chi vende permessi per strada o sul traghetto: si pagano solo online sui sistemi ufficiali o agli sportelli di Waisai, e la ricevuta va tenuta fino a fine viaggio.',
    fonti: ['raja-ampat-tassa', 'raja-ampat-tassa-2', 'kkp-raja-ampat'],
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        riga('Documenti e ingresso', 'Passaporto'),
        { voce: 'Visto', valore: 'e-VOA, visto all\'arrivo per turismo: 500.000 IDR, 30 giorni. Si chiede su evisa.imigrasi.go.id almeno una settimana prima, oppure all\'arrivo negli scali abilitati. Serve un biglietto di ritorno o di prosecuzione. Dodici giorni stanno larghi nei 30.', fonti: ['vs-id', 'evisa'] },
        riga('Documenti e ingresso', 'All Indonesia'),
        riga('Documenti e ingresso', 'Tassa di Bali'),
        { voce: 'Raja Ampat', valore: 'Tassa d\'ingresso del distretto 1.000.000 IDR a persona per gli stranieri, più la quota del parco marino. Dettagli nella pagina «Tasse e permessi».', fonti: ['raja-ampat-tassa', 'kkp-raja-ampat'] },
        { voce: 'Papua', valore: 'La Farnesina scrive che per visitare alcune regioni, come la Papua, servono autorizzazioni speciali. Per Raja Ampat in pratica bastano la tassa e la quota del parco, ma chiedi conferma all\'homestay o all\'operatore prima di partire.', fonti: ['vs-id'] },
        riga('Documenti e ingresso', 'Documento con sé'),
      ],
    },
    {
      titolo: 'Clima, fuso, telefono, soldi',
      righe: [
        { voce: 'Quando andare', valore: 'Bali secca da aprile a ottobre, Sulawesi da maggio a ottobre. A Raja Ampat la finestra migliore è ottobre-aprile, con mare più calmo, mante e grandi pelagici; da maggio a settembre soffiano i venti da sud-est, i trasferimenti si allungano e le uscite nelle zone esposte possono saltare. Il mese che mette d\'accordo tutte e tre è ottobre. D\'estate funziona lo stesso, accettando il vento: io ci sono andato ad agosto.' },
        { voce: 'Fuso orario', valore: 'Bali e Sulawesi sono in WITA (UTC+8), Raja Ampat in WIT (UTC+9). Con l\'ora solare italiana (da fine ottobre a fine marzo) +7 e +8 ore, con l\'ora legale +6 e +7. L\'Indonesia non cambia l\'ora. Volando a Sorong si perde un\'ora.', fonti: ['vs-id'] },
        riga('Clima, fuso, telefono, soldi', 'Nyepi'),
        riga('Clima, fuso, telefono, soldi', 'Corrente'),
        riga('Clima, fuso, telefono, soldi', 'Valuta'),
        { voce: 'Contanti', valore: 'Carte accettate a Bali e negli hotel di Manado. A Raja Ampat non ci sono bancomat sulle isole: si preleva a Sorong o a Waisai tutto quello che serve per homestay, barche e permessi pagati sul posto, con un margine.', fonti: ['vs-id'] },
        { voce: 'SIM', valore: 'Si registra con il passaporto. Telkomsel ha la copertura migliore nelle isole remote. A Raja Ampat il segnale c\'è a Waisai e in parte delle isole, spesso debole o assente negli homestay (nel viaggio).' },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Voli interni', valore: 'Denpasar-Manado diretto quando la rotta è attiva, altrimenti via Makassar. Manado-Sorong diretto, circa 1,5 ore. Sorong-Denpasar diretto con Garuda dal 25 ottobre 2026 a marzo 2027, sospeso da aprile 2026; negli altri mesi via Makassar o Giacarta. Niente coincidenze strette: le rotte cambiano spesso.', fonti: ['garuda-soq'] },
        { voce: 'Traghetto Sorong-Waisai', valore: 'Circa 2 ore. La corsa delle 14 c\'è di solito ogni giorno, quella del mattino non sempre. Biglietto al porto, in economy o VIP. A Waisai si viene presi dalla barca dell\'homestay.', fonti: ['wikivoyage-sorong'] },
        { voce: 'Barche a Raja Ampat', valore: 'Solo barche degli homestay, private o liveaboard, con prezzo a barca da concordare prima. Con il vento si parte all\'alba.' },
        riga('Muoversi', 'Taxi e app'),
        riga('Muoversi', 'Barche'),
        riga('Muoversi', 'Dall\'aeroporto di Bali'),
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        riga('Salute', 'Vaccini'),
        { voce: 'Malaria', valore: 'Aree endemiche a Sulawesi e nelle province orientali, Papua compresa: passa da un ambulatorio di medicina dei viaggi e valuta la profilassi per Raja Ampat.', fonti: ['vs-id'] },
        riga('Salute', 'Dengue'),
        riga('Salute', 'Rabbia'),
        riga('Salute', 'Acqua'),
        { voce: 'Sub', valore: 'Camere iperbariche solo a Giava e a Bali: un incidente a Bunaken o a Raja Ampat vuol dire un trasferimento lungo. La polizza deve coprire le immersioni, e tra l\'ultima immersione e il volo va rispettato l\'intervallo di sicurezza.', fonti: ['vs-id'] },
        { voce: 'Papua', valore: 'Il governo britannico scrive che nella regione gli ospedali sono pochi e che per le cure urgenti si viene evacuati, probabilmente a Darwin, in Australia.', fonti: ['ukgov-regioni'] },
        { voce: 'Assicurazione', valore: 'Indispensabile, con spese mediche, rimpatrio, evacuazione e immersioni. Controlla che copra la Papua: molte polizze escludono le zone che la Farnesina sconsiglia.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Sicurezza lungo il percorso',
      righe: [
        riga('Sicurezza lungo il percorso', 'Generale'),
        riga('Sicurezza lungo il percorso', 'Bali e Lombok'),
        riga('Sicurezza lungo il percorso', 'Metanolo'),
        { voce: 'Sulawesi', valore: 'La Farnesina segnala il rischio di gruppi terroristici a Sulawesi e chiede di evitare le gite in barca vicino alle acque filippine. Il vulcano Ruang, nel nord, ha una zona vietata di 7 km dal cratere.', fonti: ['vs-id'] },
        { voce: 'Papua e Raja Ampat', valore: 'La Farnesina, nella voce «Papua (ex Irian Jaya)», segnala gruppi armati separatisti e violenze in aumento dal 2018 e sconsiglia i viaggi nella zona, senza distinguere le province. Il governo britannico indica gli scontri armati soprattutto in Highland Papua e Central Papua, lontane da Raja Ampat, che è in Papua Barat Daya. Leggi la scheda aggiornata prima di partire e verifica che l\'assicurazione ti copra.', fonti: ['vs-id', 'ukgov-regioni'] },
        { voce: 'In mare', valore: 'Le correnti di Raja Ampat e del canale di Bunaken sono forti: certi punti si fanno solo negli orari giusti, con la guida.' },
        riga('Sicurezza lungo il percorso', 'Droghe e e-vape'),
        riga('Sicurezza lungo il percorso', 'Registrati'),
      ],
    },
    {
      titolo: 'Galateo',
      righe: [
        riga('Galateo', 'Templi'),
        riga('Galateo', 'Mani'),
        { voce: 'Villaggi', valore: 'Ad Arborek e negli altri villaggi di Raja Ampat si chiede prima di fotografare le persone. Negli homestay si mangia quello che cucina la famiglia.' },
        { voce: 'Reef', valore: 'Mai toccare i coralli né appoggiare le pinne sul fondo. Crema solare reef-safe. Vietato comprare o esportare coralli e animali protetti.', fonti: ['vs-id'] },
      ],
    },
    {
      titolo: 'Le versioni con una sola isola',
      righe: [
        { voce: 'Bali + Raja Ampat (ottobre-aprile)', valore: 'Tre giorni a Bali, poi volo Denpasar-Sorong e otto giorni tra Kri, Arborek e le isole Fam, con più tempo per immergersi e per i trasferimenti lenti. Mante e grandi pelagici arrivano soprattutto nei mesi invernali. Per Misool, nel sud, serve un liveaboard o una settimana in più.' },
        { voce: 'Bali + Sulawesi (maggio-ottobre)', valore: 'Tre giorni a Bali, volo per Makassar e strada per Tana Toraja: 8-10 ore in auto o in bus, anche di notte; i voli per Toraja sono pochi e possono saltare. Tre giorni tra villaggi tongkonan, tombe nella roccia e, se capita, un funerale, con una guida locale e un regalo per la famiglia. Poi volo Makassar-Manado per Tangkoko e Bunaken, e rientro a Bali. La stagione dei funerali è soprattutto luglio-agosto. Anche Toraja si organizza con Wale Adventure.' },
        { voce: 'Toraja con Raja Ampat', valore: 'Si passa da Makassar, che ha voli per Sorong. Ma la strada per Toraja si mangia due giorni: in dodici giorni resta poco per il resto. La Farnesina considera il Sulawesi meridionale una zona a rischio per gruppi terroristici.', fonti: ['vs-id'] },
      ],
    },
  ],
  emergenze: {
    numeri: id.emergenze.numeri,
    ambasciata: id.emergenze.ambasciata,
    ospedali: [
      ...id.emergenze.ospedali.filter((o) => o.nome.startsWith('BIMC')),
      { nome: 'RSUP Prof. Dr. R. D. Kandou', cosa: 'Manado, ospedale pubblico di riferimento del nord di Sulawesi', indirizzo: 'Jl. Raya Tanawangko No. 56, Malalayang, Manado', telefono: '+62 431 838203', web: 'rsupkandou.com', stato: 'ufficiale', avviso: 'Numero dal profilo del Ministero della Salute; altre fonti danno 0431 834203. Nessun numero diretto del pronto soccorso trovato.', fonti: ['kandou'] },
      { nome: 'RSUD Sele Be Solu', cosa: 'Sorong, ospedale pubblico (classe C)', indirizzo: 'Jl. Selebesolu II No. 1, Km 12, Klawalu, Kota Sorong', telefono: '+62 951 335955', stato: 'ufficiale', avviso: 'Struttura di base: per i casi gravi si viene evacuati.', fonti: ['sorong-rs'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Siti ufficiali',
      voci: [
        ...id.contatti[0].voci.filter((v) => ['e-Visa Imigrasi', 'All Indonesia', 'Love Bali', 'MAGMA Indonesia', 'Sacred Monkey Forest Sanctuary'].includes(v.nome)),
        { nome: 'Autorità delle aree marine di Raja Ampat', cosa: 'Quota del parco marino, acquisto online e rimborsi; WhatsApp +62 821 3405 9338, environmentalfee.r4@gmail.com', indirizzo: 'Jl. Yos Sudarso, Waisai, Raja Ampat (lun-ven 8-16)', web: 'kkprajaampat.id', stato: 'ufficiale', fonti: ['kkp-raja-ampat'] },
        { nome: 'Garuda Indonesia', cosa: 'Orari del diretto Sorong-Denpasar', web: 'garuda-indonesia.com', stato: 'ufficiale', fonti: ['garuda-soq'] },
      ],
    },
    {
      gruppo: 'Operatori e alloggi citati nel viaggio',
      nota: 'Per Sulawesi consiglio Wale Adventure: «sono gentili e bravi». Per trasparenza, il loro sito l\'ho fatto io. Gli homestay di Raja Ampat li ho scelti io; per Pande Wirta, Paparisa, Tanjung Mefiyai e Soul Scuba Divers il viaggio non riporta contatti pubblici.',
      voci: [
        id.contatti.flatMap((g) => g.voci).find((v) => v.nome === 'Wale Adventure')!,
        { nome: 'Villa Jacques', cosa: 'Dove ho dormito a Ubud', indirizzo: 'Ubud, Bali', stato: 'usato', fonti: [] },
        { nome: 'Pande Wirta', cosa: 'Guida che parla italiano a Bali, da contattare prima di partire', stato: 'usato', avviso: 'Nessun contatto pubblico nel viaggio.', fonti: [] },
        { nome: 'Paparisa Homestay', cosa: 'Kri: dove abbiamo dormito; delfini e dugonghi davanti alla spiaggia', indirizzo: 'Kri, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Tanjung Mefiyai Homestay', cosa: 'Isole Fam: dove abbiamo dormito; gite e trasporti con Reno', indirizzo: 'Isole Fam, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Soul Scuba Divers', cosa: 'Dive center sull\'isola di Kri', indirizzo: 'Kri, Raja Ampat', stato: 'usato', fonti: [] },
        { nome: 'Stay Raja Ampat', cosa: 'Portale degli homestay locali (Worisun e Adefiro ad Arborek, tra gli altri)', web: 'stayrajaampat.com', stato: 'non-provato', fonti: [] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [{ nome: 'Grab e Gojek', cosa: 'App di auto con autista, a Bali e a Manado', stato: 'usato', fonti: [] }],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Bali e ritorno' },
      { voce: 'Voli interni', nota: 'Denpasar-Manado, Manado-Sorong, Sorong-Denpasar: prezzi da controllare quando prenoti' },
      { voce: 'Visto e tassa di Bali', costo: '500.000 IDR + 150.000 IDR', nota: 'Viaggiare Sicuri e Love Bali' },
      { voce: 'Tassa d\'ingresso di Raja Ampat', costo: '1.000.000 IDR a persona', nota: 'esenti i bambini sotto i 12 anni; quota del parco marino a parte' },
      { voce: 'Totale quote per entrare a Raja Ampat', costo: 'circa 1.700.000 IDR', nota: 'stima di TTG Asia con le quote provinciali e nazionali' },
      { voce: 'Tour nel nord di Sulawesi con Wale Adventure', costo: 'Tangkoko o Bunaken 62 €, Tomohon 42 € a persona', nota: 'minimo 2 persone, listino del sito; immersioni a parte' },
      { voce: 'Driver a Bali', costo: 'di massima 350.000 IDR a tratta breve', nota: 'indicativo, dalla guida Indonesia' },
      { voce: 'Uluwatu e Kecak', costo: 'circa 50.000 + 150.000 IDR', nota: 'dal viaggio' },
      { voce: 'Traghetto Sorong-Waisai', nota: 'al porto, economy o VIP: prezzo da verificare' },
      { voce: 'Homestay a Raja Ampat', nota: 'di solito pensione completa; barche e gite a parte, in contanti' },
    ],
    nota: 'I prezzi «indicativi» sono quelli del viaggio o della scheda del sito: controllali prima di pagare. A Raja Ampat quasi tutto si paga in contanti: fai il conto prima di lasciare Sorong.',
    cambio: id.budget.cambio,
    cambioFonti: id.budget.cambioFonti,
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto integro con 6 mesi di validità', 'Ricevuta e-VOA e dichiarazione All Indonesia', 'Voucher della tassa di Bali', 'Ricevute della tassa di Raja Ampat e della quota del parco', 'Polizza con spese mediche, evacuazione e immersioni', 'Brevetto e logbook, se ti immergi', 'Copia del passaporto da tenere sempre addosso'] },
    { gruppo: 'Mare', voci: ['Maschera e pinne proprie', 'Crema solare reef-safe', 'Maglia anti-UV', 'Sacca stagna per telefono e documenti', 'Scarpette per i gradini bagnati di Piaynemo', 'Cappello e borraccia per le ore in barca'] },
    { gruppo: 'Foresta e montagna', voci: ['Scarpe chiuse e pantaloni lunghi per Tangkoko', 'Felpa per le sere di Tomohon', 'Frontale (negli homestay la corrente va e viene)'] },
    { gruppo: 'Salute', voci: ['Repellente', 'Farmaci personali di scorta', 'Antidiarroico e reidratanti', 'Profilassi antimalarica, se decisa con il medico'] },
    { gruppo: 'Templi', voci: ['Sarong o pantaloni lunghi leggeri', 'Banconote di piccolo taglio per le offerte'] },
  ],
  lingua: id.lingua,
  frasario: id.frasario,
  numeri: id.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/bali-sulawesi-raja-ampat' },
    { titolo: 'Raja Ampat, la scheda', path: '/destinazioni/indonesia/raja-ampat' },
    { titolo: 'Sulawesi, la scheda', path: '/destinazioni/indonesia/sulawesi' },
    { titolo: 'Bali, la scheda', path: '/destinazioni/indonesia/bali' },
    { titolo: 'Immersioni a Bunaken', path: '/esperienze/indonesia/diving-bunaken-national-park' },
    { titolo: 'Liveaboard a Raja Ampat', path: '/esperienze/indonesia/diving-liveaboard-raja-ampat' },
    { titolo: 'Indonesia isola per isola', path: '/viaggi/indonesia-isola-per-isola' },
  ],
  nonVerificato: [
    'Importo della quota del parco marino di Raja Ampat per gli stranieri: kkprajaampat.id lo mostra solo durante l\'ordine; il totale di circa 1.700.000 IDR con la tassa del distretto è una stima di TTG Asia',
    'Durata di validità della tassa d\'ingresso del distretto e della quota del parco: le fonti dicono «per visita» senza indicare i giorni',
    'Se per Raja Ampat serva un\'autorizzazione speciale oltre alle quote: la Farnesina parla genericamente di permessi per la Papua',
    'Orari e prezzi del traghetto Sorong-Waisai: le fonti non coincidono; la corsa del mattino non è quotidiana',
    'Diretto Denpasar-Manado: attivo solo in alcuni periodi, nessun orario ufficiale trovato',
    'Ingresso a Tangkoko (circa 100.000 IDR nella scheda del sito) e a Bunaken (50.000 IDR nella scheda, 150.000 IDR secondo la classificazione 2025 dei parchi): nessuna tariffa ufficiale 2026 trovata',
    'Prezzi del tempio di Uluwatu, della Kecak e di Tegalalang: solo dal viaggio',
    'Numero diretto del pronto soccorso di Manado: non trovato',
    'Coordinate di Sorong, Waisai e dell\'aeroporto di Denpasar sulla mappa: approssimate, perché i servizi di geocodifica non rispondevano il giorno della verifica. Le coordinate di Raja Ampat e del nord di Sulawesi sono quelle delle schede del sito',
    'Contatti di Villa Jacques, Pande Wirta, Paparisa, Tanjung Mefiyai e Soul Scuba Divers: il viaggio non ne riporta',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Tasse di Raja Ampat, rotte dei voli interni e orari dei traghetti cambiano spesso: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    ...id.fonti.filter((f) => fontiUsate.includes(f.id)),
    { id: 'raja-ampat-tassa', titolo: 'TTG Asia, Raja Ampat alza le tasse turistiche (20/1/2026)', url: 'https://www.ttgasia.com/2026/01/20/raja-ampat-raises-tourism-fees-to-support-conservation-and-communities/' },
    { id: 'raja-ampat-tassa-2', titolo: 'Raja Ampat Biodiversity, tassa d\'ingresso e permesso del parco marino (agg. 17/9/2026)', url: 'https://rajaampatbiodiversity.com/marine-park-permit/' },
    { id: 'kkp-raja-ampat', titolo: 'Autorità delle aree marine protette di Raja Ampat, quota del parco', url: 'https://kkprajaampat.id/en/layanan/marine-park-fee/' },
    { id: 'garuda-soq', titolo: 'ANTARA via BCA Sekuritas, Garuda riattiva Denpasar-Sorong fino a marzo 2027 (8/10/2026)', url: 'https://bcasekuritas.co.id/en/latest-news/news/garuda-indonesia-aktifkan-rute-denpasar-sorong-hingga-maret-2027' },
    { id: 'wikivoyage-sorong', titolo: 'Wikivoyage, Sorong (traghetti per Waisai)', url: 'https://en.wikivoyage.org/wiki/Sorong' },
    { id: 'ukgov-regioni', titolo: 'GOV.UK, Indonesia: rischi regionali', url: 'https://www.gov.uk/foreign-travel-advice/indonesia/regional-risks' },
    { id: 'kandou', titolo: 'Ministero della Salute indonesiano, RSUP Prof. Dr. R. D. Kandou', url: 'https://keslan.kemkes.go.id/uptkami/detail/13' },
    { id: 'sorong-rs', titolo: 'Ministero della Salute indonesiano, profilo RSUD Sele Be Solu', url: 'https://keslan.kemkes.go.id/rumahsakit/profile/VGlSSjdZc1h5Y0RvS24vTFBmSGtGZz09' },
  ],
}
