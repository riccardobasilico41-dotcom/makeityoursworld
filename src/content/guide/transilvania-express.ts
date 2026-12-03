import type { Guida } from './types'

/**
 * Guida PDF «Transilvania Express». Il racconto viene da
 * src/content/viaggi/10-transilvania-express.md (viaggio del ponte di Halloween,
 * 31 ottobre - 4 novembre 2024) e da src/content/viaggi-dati/transilvania-express.ts.
 * Dati di Paese: Viaggiare Sicuri, scheda Romania (agg. 19/8/2026, in vigore il 2/12/2026).
 * Prezzi e orari ricontrollati sui siti ufficiali il 2/12/2026.
 * Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate: OpenStreetMap
 * (le stesse delle schede destinazione del sito).
 *
 * Transfăgărășan: il viaggio dice che Rick l'ha fatta «in auto e in funivia» il
 * 3 novembre 2024. Il tratto alto di solito chiude tra fine ottobre e metà
 * novembre (nel 2024 il 12/11, nel 2025 il 20/10, nel 2026 il 27/10): qui il
 * passaggio in auto fino al lago non è riportato come fatto. Vedi nonVerificato.
 */

export const guidaTransilvaniaExpress: Guida = {
  slug: "transilvania-express",
  tripSlug: "transilvania-express",
  paese: "Romania",
  titolo: "Transilvania Express",
  sottotitolo: "Cinque giorni in auto da Bucarest: Peleș, Bran, Brașov, i villaggi sassoni, Sighișoara, Salina Turda, Sibiu e la Transfăgărășan. Tratte, biglietti 2026 e numeri utili.",
  autore: "Rick",
  verificatoAl: "dicembre 2026",
  intro: [
    "La Transilvania l'ho girata con amici nel ponte di Halloween del 2024, cinque giorni con un'auto a noleggio presa e riconsegnata a Bucarest. Il ricordo più forte è la Transfăgărășan: il foliage lungo la strada e gli orsi a bordo carreggiata.",
    "In questa guida ci sono le tratte con chilometri e tempi, i prezzi 2026 di castelli, saline e terme, le regole per guidare in Romania, ambasciata, consolati e ospedali, e un frasario di romeno. Le giornate sono lunghe: in quella più piena si guida per cinque ore.",
    "Ho ricontrollato i dati a dicembre 2026. Diversi prezzi sono cambiati dal mio viaggio (Peleș, Salina Turda, le Terme) e il leu si è svalutato: i prezzi qui sono in lei, con l'equivalente in euro al cambio del 2 dicembre 2026.",
  ],
  cosaInPiu: [
    "Una scheda per giorno con chilometri, tempi di guida, coordinate GPS e QR",
    "Prezzi e orari 2026 di Peleș, Bran, Salina Turda, Chiesa Nera, Brukenthal, funivia di Bâlea e Therme",
    "Quando apre e chiude davvero la Transfăgărășan e il piano B con la funivia",
    "Regole di guida: alcol zero, rovinieta, dotazioni obbligatorie, orsi e carretti senza luci",
    "Ambasciata, cancelleria consolare, consoli onorari a Brașov, Sibiu e Cluj, ospedali",
    "Gli hotel del viaggio e le alternative per ogni tappa",
    "Budget in lei ed euro, valigia, frasario e numeri in romeno",
  ],
  tappe: [
    { nome: "Bucarest", gps: [44.4323, 26.1063], giorno: "G1 · G4-5", etichetta: "destra" },
    { nome: "Sinaia (Peleș)", gps: [45.35984, 25.54265], giorno: "G2", etichetta: "destra" },
    { nome: "Bran", gps: [45.51508, 25.36724], giorno: "G2", etichetta: "sinistra" },
    { nome: "Râșnov", gps: [45.59059, 25.46938], giorno: "G2", etichetta: "sotto" },
    { nome: "Brașov", gps: [45.64234, 25.58896], giorno: "G2", etichetta: "destra" },
    { nome: "Zărnești (orsi)", gps: [45.5951, 25.37777], giorno: "G3", etichetta: "sinistra" },
    { nome: "Viscri", gps: [46.05471, 25.08862], giorno: "G3", etichetta: "destra" },
    { nome: "Sighișoara", gps: [46.2193, 24.7933], giorno: "G3", etichetta: "destra" },
    { nome: "Salina Turda", gps: [46.58771, 23.7874], giorno: "G3", etichetta: "sinistra" },
    { nome: "Sibiu", gps: [45.79678, 24.15183], giorno: "G3-4", etichetta: "sinistra" },
    { nome: "Bâlea Lac", gps: [45.60331, 24.61705], giorno: "G4", etichetta: "destra" },
    { nome: "Vidraru", gps: [45.36631, 24.63147], giorno: "G4", etichetta: "sinistra" },
  ],
  giorni: [
    {
      numero: 1,
      titolo: "Bucarest",
      paginaSito: "/destinazioni/transilvania/bucarest",
      racconto:
        "Prima notte all'Hotel Duke Romana, in zona Piața Romană. Nel tardo pomeriggio la visita guidata al Palazzo del Parlamento, il palazzo fuori scala voluto da Ceaușescu: un'ora, senza deposito bagagli. In serata il benvenuto in hotel, il walking tour con una guida locale e la cena da Caru' cu Bere, a Lipscani, con le danze folk tra i tavoli: per me super buono, e bello anche il posto.",
      tratte: [
        { da: "Aeroporto Henri Coandă (Otopeni)", a: "Piața Romană", km: 17, minuti: 23, mezzo: "taxi o Bolt; treno per la Gara de Nord in 20-25 minuti" },
      ],
      luoghi: [
        { nome: "Aeroporto Henri Coandă (OTP)", gps: [44.5711, 26.085], nota: "Treno CFR per la Gara de Nord in 20-25 minuti; bus espresso 100 per Piața Victoriei, Universitate e Piața Unirii, attivo 24 ore su 24, con carta contactless a bordo. Durante i lavori in aeroporto le linee 100 e 442 fermano solo alle Partenze. Taxi solo dai touch screen degli arrivi: per il centro non più di circa 60 lei. Evita chi ti abborda nella sala arrivi.", fonti: ["otp-bus", "osm"] },
        { nome: "Palazzo del Parlamento", indirizzo: "Strada Izvor 2-4, ingresso visitatori sul lato di Bulevardul Națiunile Unite", orari: "Tutti i giorni 9-17, solo con visita guidata", biglietto: "Tour standard 85 lei (circa 16 €) secondo la scheda del sito; nel 2024 circa 12,5 €", telefono: "+40 733 558 102 · +40 733 558 103 (prenotazioni per gruppi da 1 a 9 persone, 24 ore prima)", web: "cic.cdep.ro", gps: [44.4275, 26.0875], nota: "Documento d'identità obbligatorio. Non c'è deposito bagagli: porti tutto con te. Le sale possono chiudere per eventi parlamentari.", fonti: ["cic", "osm"] },
        { nome: "Ateneo Romeno", indirizzo: "Strada Benjamin Franklin 1-3, Piața Revoluției", gps: [44.4413, 26.0973], web: "fge.org.ro", nota: "La sala concerti del 1888, sede della Filarmonica George Enescu. Per le foto dall'esterno bastano 30 minuti; la visita interna nel viaggio costava circa 2 €.", fonti: ["osm"] },
        { nome: "Città Vecchia (Lipscani)", gps: [44.43237, 26.09862], orari: "Sempre accessibile", nota: "Vicoli di locali e bar aperti fino a tardi. Accanto ci sono il Monastero Stavropoleos e la libreria Cărturești Carusel, entrambi gratuiti.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Caru' cu Bere", cosa: "Cucina romena in una birreria storica, con spettacoli folk a intervalli. Nel viaggio 25-30 € a testa per piatto, bevanda e papanași da dividere. Nei weekend si prenota.", indirizzo: "Strada Stavropoleos 5, Bucarest", web: "carucubere.ro", gps: [44.4321, 26.0981], stato: "usato", fonti: ["osm"] },
      ],
      dormire: "Hotel Duke Romana, zona Piața Romană, vicino alla metro, a 20-30 minuti a piedi dal centro storico. Alternative citate nel viaggio: Hello Hotels Bucharest e Trianon Hotel (economici), Casa Mendeleev (fascia media), Epoque Hotel e Grand Hotel Continental (fascia alta).",
      nota: "Preleva lei appena atterrato, a un bancomat di una banca: guide, parcheggi e locali tipici vogliono contanti. Taxi tradizionali affidabili: Cobălcescu e Cris Taxi; in alternativa Bolt e Uber.",
    },
    {
      numero: 2,
      titolo: "Peleș, Bran, Râșnov e Brașov",
      paginaSito: "/destinazioni/transilvania/peles-bran",
      racconto:
        "Di mattina presto ho ritirato l'auto all'Avis del Grand Hotel Bucuresti, poi la valle di Prahova fino a Sinaia e al Castello di Peleș, la residenza estiva di Carlo I. Pomeriggio a Bran, il «Castello di Dracula»: bello, ma ovviamente turistico, e il legame con Stoker è una costruzione. Arrivo a Brașov, alla Curtea Brașoveana, e la sera il centro tra Piața Sfatului e la Chiesa Nera.",
      tratte: [
        { da: "Bucarest (Grand Hotel)", a: "Castello di Peleș", km: 141, minuti: 118, nelMioViaggio: "circa 2 ore" },
        { da: "Castello di Peleș", a: "Castello di Bran", km: 49, minuti: 63, nelMioViaggio: "circa un'ora" },
        { da: "Castello di Bran", a: "Fortezza di Râșnov", km: 13, minuti: 17 },
        { da: "Râșnov", a: "Brașov, Piața Sfatului", km: 16, minuti: 23, nelMioViaggio: "da Bran mezz'ora" },
      ],
      luoghi: [
        { nome: "Castello di Peleș", indirizzo: "Aleea Peleșului 2, Sinaia", orari: "Chiuso lunedì e martedì; mercoledì 10-17, giovedì-domenica 9:15-17, ultimo ingresso alle 16. Orari ridotti a Natale e Capodanno (25-26 dicembre e 1-2 gennaio chiuso)", biglietto: "100 lei (circa 19 €) piano terra e primo piano; il Pelișor, accanto, 30 lei (circa 6 €)", web: "peles.ro", gps: [45.35984, 25.54265], nota: "Biglietti solo su bilete.peles.ro o alle casse SelfPay sul posto: ogni altro venditore non è autorizzato. Il biglietto ha una fascia oraria e non si sposta. Il castello chiude per periodi di manutenzione: guarda il sito prima di partire. Il Monastero di Sinaia è a circa 25 minuti a piedi.", fonti: ["peles", "osm"] },
        { nome: "Castello di Cantacuzino, Bușteni", gps: [45.41411, 25.54258], nota: "Sosta fotografica facoltativa lungo la strada, noto per la serie Mercoledì.", fonti: ["osm"] },
        { nome: "Castello di Bran", indirizzo: "Strada General Traian Moșoiu 24, Bran", orari: "Da novembre a marzo lunedì 12-18, martedì-domenica 9-18; da aprile a ottobre fino alle 19", biglietto: "Visita standard 100 lei (circa 19 €); con fast pass e sale delle torture 170 lei, guidata 210 lei", web: "bran-castle.com", gps: [45.51508, 25.36724], nota: "Si esaurisce spesso: compra online in anticipo. Bancarelle e ristoranti intorno al castello sono cari.", fonti: ["bran", "osm"] },
        { nome: "Fortezza di Râșnov", indirizzo: "Râșnov, sulla collina sopra il paese, 15 km da Brașov", orari: "Giardino della cittadella: estate 9-19, inverno 9-17", web: "cetatea-rasnov.ro", gps: [45.59059, 25.46938], nota: "Nel 2026 la cittadella è in restauro: si visita il giardino, con biglietto all'ingresso. Non si raggiunge a piedi da Brașov: è sulla strada da Bran, quindi la sosta si fa in auto prima di arrivare in città. Sulla collina c'è la scritta RASNOV in stile Hollywood.", fonti: ["rasnov", "osm"] },
        { nome: "Chiesa Nera (Biserica Neagră)", indirizzo: "Curtea Johannes Honterus 2, Brașov", orari: "Dal 16 ottobre ad aprile: martedì-sabato 10-18, domenica e lunedì 12-18; d'estate fino alle 19. Ultimo ingresso 20 minuti prima. Chiusa il 25 dicembre e il 1° gennaio", biglietto: "30 lei (circa 6 €)", web: "bisericaneagra.ro", gps: [45.641, 25.58807], nota: "La più grande chiesa gotica della Romania. Le visite si sospendono durante funzioni e concerti.", fonti: ["chiesa-nera", "osm"] },
        { nome: "Piața Sfatului e Monte Tâmpa", gps: [45.64234, 25.58896], biglietto: "Funivia del Tâmpa 45 lei andata e ritorno nella scheda del sito; a piedi circa un'ora di salita", nota: "La scritta BRASOV in stile Hollywood è sul Tâmpa, sopra il centro.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Restaurant Bucegi, Sinaia", cosa: "Pranzo in centro, con terrazza; in alternativa pranzo al sacco per guadagnare tempo", stato: "non-provato", fonti: [] },
        { nome: "Sergiana, Brașov", cosa: "Zuppe nella pagnotta, stufati alla paprika, polenta con panna acida. Vino e palinka sopra la media. Si prenota per email", stato: "non-provato", avviso: "Indicato nel programma del viaggio; prezzi non annotati.", fonti: [] },
        { nome: "Casa Românească, Brașov", cosa: "Taverna rustica: pollo in padella, montone affumicato, sarmale", stato: "non-provato", fonti: [] },
      ],
      dormire: "Curtea Brașoveana, piccola struttura a una decina di minuti a piedi dal centro storico, con giardino. Alternative citate nel viaggio: Drachenhaus e Pensiunea Casa Cranta (economiche), Vila Katharina (fascia media), Casa Wagner e Radisson Blu Aurum (fascia alta).",
      nota: "Avis al Grand Hotel Bucuresti, Bulevardul Nicolae Bălcescu 4: arriva in anticipo. Al ritiro controlla rovinieta, triangolo, estintore, kit di pronto soccorso e gilet: in Romania sono obbligatori. Dopo cena: Deane's Irish Pub o Musik Cafe.",
      costiNoti: ["Peleș nel viaggio circa 20 € per primo e secondo piano (2024)"],
    },
    {
      numero: 3,
      titolo: "Orsi, villaggi sassoni, Sighișoara e Salina Turda",
      paginaSito: "/destinazioni/transilvania/sighisoara-salina-turda",
      racconto:
        "La giornata più lunga al volante, cinque ore in tutto. Ho fatto tutte le tappe facoltative: il santuario degli orsi di Zărnești al mattino, quando gli orsi sono attivi, e Viscri con la chiesa fortificata. Poi Sighișoara, la Torre dell'Orologio e la scalinata coperta. A Salina Turda ho preso la barca sul lago sotterraneo: più bella da vedere che da fare, ma la struttura della salina è impressionante. In serata a Sibiu, al MyContinental.",
      tratte: [
        { da: "Brașov", a: "Santuario LiBEARty, Zărnești", km: 28, minuti: 39 },
        { da: "Zărnești", a: "Viscri", km: 99, minuti: 103, nelMioViaggio: "da Brașov a Viscri un'ora e venti" },
        { da: "Viscri", a: "Sighișoara", km: 44, minuti: 51 },
        { da: "Sighișoara", a: "Salina Turda", km: 125, minuti: 112, nelMioViaggio: "circa 2 ore" },
        { da: "Salina Turda", a: "Sibiu", km: 149, minuti: 112, nelMioViaggio: "un'ora e mezza" },
      ],
      luoghi: [
        { nome: "Santuario degli orsi LiBEARty", indirizzo: "Zărnești, circa 30 km a sud-ovest di Brașov", orari: "Da martedì a domenica, solo visita guidata", biglietto: "Da 95 lei adulti (circa 18 €), da 50 lei bambini; sotto i 5 anni non si entra", telefono: "+40 268 471 202", web: "millionsoffriends.org", gps: [45.5951, 25.37777], nota: "Biglietti online, fino a 14 giorni prima. Gli orsi sono attivi al mattino: mettilo come prima tappa. Parcheggio gratuito.", fonti: ["libearty", "osm"] },
        { nome: "Chiesa fortificata di Viscri", gps: [46.05471, 25.08862], biglietto: "12 lei nel viaggio (circa 2 €)", nota: "Villaggio sassone patrimonio UNESCO; strade secondarie lente, l'ultimo tratto è su strada di campagna.", fonti: ["osm"] },
        { nome: "Cittadella di Sighișoara e Torre dell'Orologio", gps: [46.2193, 24.7933], nota: "Cittadella medievale abitata, UNESCO dal 1999. La casa natale di Vlad Dracul ospita un ristorante: 5 lei per salire al piano di sopra. La scalinata coperta di legno porta alla Chiesa sulla Collina.", fonti: ["osm"] },
        { nome: "Salina Turda", indirizzo: "Ingresso A: Aleea Durgăului 7, Turda (padiglione nuovo e parcheggio); ingresso B: Strada Salinelor 54B", orari: "Tutti i giorni 9-17, ultimo ingresso alle 16:20; 24 e 31 dicembre fino alle 16; chiusa il 25 dicembre e il 1° gennaio", biglietto: "75 lei (circa 14 €); barca sul lago 56 lei per barca, 20 minuti, massimo 3 persone; guida per gruppi 205 lei", web: "salinaturda.eu", gps: [46.58771, 23.7874], nota: "Biglietti anche su bilete.salinaturda.eu. Dentro fa fresco tutto l'anno: porta una felpa. Parcheggio a pagamento. Visita di 2-3 ore.", fonti: ["salina", "osm"] },
      ],
      mangiare: [
        { nome: "Gasthaus Altepost, Sighișoara", cosa: "Pranzo nella cittadella", stato: "non-provato", fonti: [] },
        { nome: "Vlad Dracul Restaurant, Sighișoara", cosa: "Nella casa natale di Vlad; 5 lei per il piano superiore", gps: [46.21947, 24.79277], stato: "non-provato", fonti: ["osm"] },
        { nome: "Crama Sibiul Vechi, Sibiu", cosa: "Cantina rustica con pochissimi tavoli: polpette, stufato del contadino con polenta. Prenotazione obbligatoria", stato: "non-provato", fonti: [] },
        { nome: "La Dobrun o Crama Ileana, Sibiu", cosa: "Alternative per la cena; dopocena Oldie's Pub o Geea Caffe", stato: "non-provato", fonti: [] },
      ],
      dormire: "MyContinental Sibiu, struttura moderna vicino al centro storico; camere ai piani alti con vista. Alternative citate nel viaggio: Casa Timpuri Vechi e Pensiunea Central (economiche), Casa Luxemburg (fascia media), Noblesse Boutique Hotel e Mina Luxury Boutique Hotel (fascia alta).",
      nota: "Parti presto e rispetta i tempi. Con la Transfăgărășan aperta il santuario si può saltare: gli orsi si vedono spesso lungo la strada del giorno dopo.",
      costiNoti: ["Nel viaggio: Viscri 12 lei; Salina Turda 10 € feriali e 12 € nel weekend (2024); guida 100 lei"],
    },
    {
      numero: 4,
      titolo: "Sibiu, Transfăgărășan e rientro a Bucarest",
      paginaSito: "/destinazioni/transilvania/sibiu-transfagarasan",
      racconto:
        "Al mattino il city tour di Sibiu in inglese, due ore con una guida locale tra Piața Mare, il Ponte delle Bugie e le mura. Poi la Transfăgărășan, il ricordo più forte del viaggio: il foliage lungo la strada e gli orsi, abbastanza vicini da vederli bene a occhio nudo, ma non sull'asfalto. Al Lago Bâlea sono salito anche in funivia, e nel giro c'è stata la Cetatea Făgărașului. Sera a Bucarest, riconsegna dell'auto e ultima notte al Continental Forum.",
      tratte: [
        { da: "Sibiu", a: "Bâlea Cascadă (funivia)", km: 65, minuti: 71, nelMioViaggio: "un'ora e mezza fino al lago" },
        { da: "Bâlea Cascadă", a: "Bâlea Lac", km: 13, minuti: 21, mezzo: "auto solo a strada aperta; funivia 3,7 km in circa 15 minuti" },
        { da: "Bâlea Lac", a: "Diga di Vidraru", km: 47, minuti: 71 },
        { da: "Diga di Vidraru", a: "Bucarest", km: 185, minuti: 154, nelMioViaggio: "dal lago 3 ore e 45" },
        { da: "Bâlea Cascadă", a: "Cetatea Făgărașului", km: 54, minuti: 60, mezzo: "piano B con il passo chiuso" },
        { da: "Făgăraș", a: "Bucarest", km: 244, minuti: 230, mezzo: "piano B, via Brașov e la valle di Prahova" },
      ],
      luoghi: [
        { nome: "Piața Mare e Palazzo Brukenthal", indirizzo: "Piața Mare 4-5, Sibiu", orari: "Chiuso lunedì e martedì; d'inverno mercoledì-domenica 9-17 secondo la scheda del sito, d'estate 10-18", biglietto: "Palazzo Brukenthal 50 lei (circa 9 €); biglietto unico per tutte le sedi 120 lei, valido 48 ore", web: "brukenthalmuseum.ro", gps: [45.79678, 24.15183], fonti: ["brukenthal", "osm"] },
        { nome: "Ponte delle Bugie (Podul Minciunilor)", gps: [45.79761, 24.15213], orari: "Sempre accessibile", nota: "Il ponte in ghisa tra Piața Mică e la città bassa.", fonti: ["osm"] },
        { nome: "Transfăgărășan (DN7C)", gps: [45.60248, 24.61401], orari: "Il tratto alto, tra Bâlea Cascadă e Piscu Negru, apre di solito a fine giugno o a luglio e chiude con la prima neve: non c'è più una data fissa. Nel 2024 ha chiuso il 12 novembre, nel 2025 il 20 ottobre, nel 2026 il 27 ottobre", biglietto: "Strada senza pedaggio", nota: "Prima di partire controlla lo stato su balealac.ro o sugli avvisi CNAIR. Fino a Bâlea Cascadă, sul versante nord, la strada resta aperta tutto l'anno. Orsi: si fotografano dal finestrino, non si scende e non si dà cibo.", fonti: ["balea", "g4-chiusura", "financiarul", "tvr-2024"] },
        { nome: "Funivia Bâlea Cascadă - Bâlea Lac", gps: [45.63657, 24.60725], orari: "Inverno 9-17, estate 9-18; parte con almeno 10 persone e si ferma con vento forte", biglietto: "80 lei a tratta (circa 15 €)", web: "balealac.ro", nota: "Con il passo chiuso è l'unico modo per arrivare al lago e, d'inverno, al Balea Ice Hotel.", fonti: ["balea", "g4-chiusura", "osm"] },
        { nome: "Lago Bâlea", gps: [45.60331, 24.61705], nota: "Lago glaciale a 2.034 metri. Sosta al Balea Lac Restaurant.", fonti: ["osm"] },
        { nome: "Diga di Vidraru", gps: [45.36631, 24.63147], orari: "Sempre visibile dalla strada", nota: "Sosta fotografica sul versante sud, solo se il passo è aperto.", fonti: ["osm"] },
        { nome: "Cetatea Făgărașului", gps: [45.84517, 24.97375], nota: "Fortezza con fossato lungo la DN1 tra Sibiu e Brașov: la deviazione del piano B quando il passo è chiuso. Prezzo 2026 non verificato.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Balea Lac Restaurant", cosa: "Sosta sul lago, quando ci si arriva", stato: "non-provato", fonti: [] },
        { nome: "Hanu' lui Manuc, Bucarest", cosa: "Cena di arrivederci nel vecchio caravanserraglio: simile a Caru' cu Bere, più caro, cucina molto buona. Si prenota", indirizzo: "Strada Franceză 62-64, Bucarest", gps: [44.42944, 26.10194], stato: "non-provato", fonti: ["osm"] },
        { nome: "Excalibur, Bucarest", cosa: "Locale in stile medievale: noi ci siamo stati la sera dell'arrivo. Simpatico, ma non saprei dire di più", stato: "usato", fonti: [] },
      ],
      dormire: "Hotel Continental Forum, zona Palazzo del Parlamento, 4 stelle rinnovato nel 2021, colazione abbondante. Alternative citate nel viaggio: Hotel Parliament e Volo Hotel (economici), Filitti Boutique Hotel (fascia media), Radisson Blu e JW Marriott Grand Hotel (fascia alta).",
      nota: "Dal lago a Bucarest sono quasi quattro ore: parti dal Lago Bâlea entro il primo pomeriggio e non guidare di fretta. Al buio occhio ai carretti senza luci e ai pedoni fuori dalle strisce. Dopocena: pub crawl organizzato (16 € nel viaggio) o i locali di Dorobanți (Freddo, St. Patrick, Grădina Dorobanți).",
    },
    {
      numero: 5,
      titolo: "Therme e partenza",
      paginaSito: "/esperienze/transilvania/terme-bucarest",
      racconto:
        "L'ultimo giorno dipende dall'orario del volo. Il programma prevedeva mezza giornata o una giornata alle Terme di Bucarest, a Balotești, a pochi minuti dall'aeroporto: si paga con un braccialetto e si salda all'uscita. Noi ci siamo andati: belle, ma a me le terme così non fanno impazzire, troppa gente per i miei standard. Preferisco gli onsen. In alternativa una mattina in centro tra Calea Victoriei e il parco Cișmigiu, poi dritti in aeroporto.",
      tratte: [
        { da: "Bucarest, Piața Unirii", a: "Therme București", km: 24, minuti: 31 },
        { da: "Therme București", a: "Aeroporto Henri Coandă", km: 6, minuti: 11 },
      ],
      luoghi: [
        { nome: "Therme București", indirizzo: "Balotești (Ilfov), a nord dell'aeroporto", biglietto: "Galaxy 71 lei per 3 ore, 141 lei la giornata dal lunedì al giovedì, 151 da venerdì a domenica (circa 26-28 €); The Palm 172-187 lei e Elysium 202-217 lei la giornata; nei giorni di punta di più", web: "therme.ro", gps: [44.60542, 26.08536], nota: "Galaxy è la zona famiglie; The Palm è per adulti (sotto i 14 anni solo i bimbi sotto i 3); Elysium comprende le altre due. Oltre 5 ore e mezza si paga la giornata intera. Tra il 29 novembre 2026 e il 7 gennaio 2027 vale un orario speciale.", fonti: ["therme", "osm"] },
        { nome: "Parco Cișmigiu e Calea Victoriei", gps: [44.43726, 26.0906], orari: "Sempre accessibili", nota: "L'alternativa alle terme, a piedi dal centro.", fonti: ["osm"] },
      ],
      mangiare: [],
      dormire: "Nessuna notte: giorno di partenza.",
      nota: "Lascia il bagaglio grande in auto o in hotel e porta alle terme costume, ciabatte e asciugamano (o noleggiali). Esci almeno 2 ore prima del volo.",
      costiNoti: ["Terme di Bucarest 35 € per la giornata nel viaggio (2024)"],
    },
  ],
  mappa: {
    percorso: ["Bucarest", "Sinaia", "Bran", "Râșnov", "Brașov", "Zărnești", "Viscri", "Sighișoara", "Salina Turda", "Sibiu", "Bâlea", "Vidraru"],
    ritorno: ["Vidraru", "Bucarest"],
    legenda: "Linea piena: l'anello da Bucarest ai castelli, ai villaggi sassoni, a Turda e Sibiu, poi la Transfăgărășan. Tratteggio: il rientro a Bucarest dal versante sud.",
    notaTempi: "Tempi stimati senza traffico (OSRM su OpenStreetMap). Sulle strade di montagna, nei paesi e dietro ai camion si va più piano: conta un quarto di tempo in più.",
    notaTempiFonti: ["osrm"],
    scalaKm: 50,
  },
  primaDiPartire: [
    {
      titolo: "Documenti e ingresso",
      righe: [
        { voce: "Documento", valore: "Carta d'identità valida per l'espatrio o passaporto in corso di validità. Nessun visto. La Romania è in Schengen a pieno titolo dal 1° gennaio 2025, anche alle frontiere terrestri.", fonti: ["vs"] },
        { voce: "EES ed ETIAS", valore: "L'EES, attivo da ottobre 2025, registra solo i cittadini extra-UE; ETIAS non è ancora attivo. Per gli italiani non cambia nulla." },
        { voce: "Minori", valore: "Per minori con doppia cittadinanza italiana e romena in viaggio con un solo genitore la Romania chiede l'assenso notarile dell'altro: informati prima.", fonti: ["vs"] },
        { voce: "Dogana", valore: "Contanti oltre 10.000 € da dichiarare; oggetti d'arte o d'antiquariato comprati in Romania escono solo con autorizzazione.", fonti: ["vs"] },
        { voce: "Dove Siamo nel Mondo", valore: "Registra il viaggio sul sito della Farnesina o con l'app Viaggiare Sicuri.", fonti: ["vs", "dsnm"] },
      ],
    },
    {
      titolo: "Salute e assicurazione",
      righe: [
        { voce: "Tessera sanitaria", valore: "La TEAM, sul retro della tessera sanitaria, vale negli ospedali pubblici. Le strutture pubbliche sono mediamente di bassa qualità; quelle private, usate dagli stranieri, sono in genere efficienti: un'assicurazione con spese mediche e rimpatrio è consigliata.", fonti: ["vs"] },
        { voce: "Vaccini", valore: "Nessuno obbligatorio. Viaggiare Sicuri suggerisce, sentito il medico, epatite A e B.", fonti: ["vs"] },
        { voce: "Acqua", valore: "Meglio acqua in bottiglia; porta qualcosa contro i disturbi intestinali.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Soldi",
      righe: [
        { voce: "Valuta", valore: "Leu romeno (RON, plurale lei). La Romania non usa l'euro. Il 2 dicembre 2026 1 € valeva 5,34 lei: 100 lei sono circa 19 €.", fonti: ["vs", "cambio"] },
        { voce: "Carte", valore: "Accettate in hotel, ristoranti e negozi delle città. In contanti si pagano spesso guide, parcheggi, locali tipici piccoli e alcuni ingressi." },
        { voce: "Prelievi", valore: "Preleva una volta sola una buona somma (nel viaggio 500-700 lei) a un bancomat di una banca. Se lo sportello propone la conversione in euro, rifiutala e scegli lei." },
      ],
    },
    {
      titolo: "Guidare in Romania",
      righe: [
        { voce: "Patente", valore: "Basta la patente italiana. Guida a destra; i tram si superano a destra.", fonti: ["vs"] },
        { voce: "Alcol", valore: "Tolleranza zero: anche un bicchiere costa la sospensione della patente. Nessuna indulgenza per gli stranieri.", fonti: ["vs"] },
        { voce: "Luci e dotazioni", valore: "Anabbaglianti accesi fuori dai centri abitati, giorno e notte. Obbligatori triangolo, estintore, kit di pronto soccorso e gilet riflettente: controllali al ritiro dell'auto.", fonti: ["vs"] },
        { voce: "Rovinieta", valore: "Su tutte le strade nazionali serve la vignetta elettronica (rovinieta). Le auto a noleggio di solito ce l'hanno: chiedilo al banco. Le tariffe sono cambiate nel 2025 e dal 2026 dipendono anche dalla classe di emissioni: controlla su erovinieta.ro se compri da te.", fonti: ["vs", "erovinieta"] },
        { voce: "Sicurezza stradale", valore: "La Romania ha il tasso di morti sulla strada più alto dell'UE: 78 per milione di abitanti nel 2024, contro una media UE di 44. Strade di montagna strette, buche, carretti trainati da cavalli senza luci e pedoni che attraversano fuori dalle strisce: evita di guidare col buio.", fonti: ["eurostat", "vs"] },
        { voce: "Orsi", valore: "Lungo la Transfăgărășan e le strade dei Carpazi è facile vederli. Si resta in auto con i finestrini chiusi e non si dà cibo: è vietato." },
        { voce: "Soccorso stradale", valore: "112, oppure la centrale dell'ACR, +40 21 222 2222, in inglese 24 ore su 24. Lungo le autostrade non ci sono colonnine SOS.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Telefono, corrente, ora",
      righe: [
        { voce: "Roaming", valore: "La Romania è nel roaming UE: la tariffa italiana vale come a casa. Rete coperta da Vodafone, Orange, Digi e Telekom.", fonti: ["vs"] },
        { voce: "Fuso", valore: "Un'ora avanti rispetto all'Italia tutto l'anno (UTC+2 d'inverno, UTC+3 con l'ora legale, che nel 2027 va dal 28 marzo al 31 ottobre).", fonti: ["vs"] },
        { voce: "Prese", valore: "230 V, prese C e F come in Italia: le spine Schuko e quelle sottili entrano; per le spine italiane grandi a tre poli serve un adattatore." },
        { voce: "Prefissi", valore: "Dall'Italia 0040; dalla Romania per l'Italia 0039.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Clima e periodo",
      righe: [
        { voce: "Clima", valore: "Continentale: inverni molto freddi, con neve e ghiaccio fino a -20 °C, estati fino a 40 °C e oltre. Primavera e autunno miti, ma in montagna il tempo cambia in fretta.", fonti: ["vs"] },
        { voce: "Transfăgărășan", valore: "Il tratto alto non ha date fisse: di solito apre tra fine giugno e luglio e chiude con la prima neve, tra fine ottobre e metà novembre. Quando è chiuso, al Lago Bâlea si sale con la funivia da Bâlea Cascadă.", fonti: ["balea", "g4-chiusura", "financiarul"] },
        { voce: "Ponte di Halloween", valore: "Il periodo del viaggio: foliage, freddo, pioggia o neve possibili. Peleș può essere chiuso per manutenzione in autunno: controlla prima.", fonti: ["peles"] },
        { voce: "Festività", valore: "1° dicembre festa nazionale; 25-26 dicembre e 1-2 gennaio molti siti chiusi." },
      ],
    },
    {
      titolo: "Sicurezza",
      righe: [
        { voce: "Città", valore: "A Bucarest prudenza nelle zone di stazioni e aeroporto e nei quartieri periferici (Ferentari, Rahova, Pantelimon). Non mostrare soldi e telefono.", fonti: ["vs"] },
        { voce: "Truffe", valore: "Diffida di finti poliziotti in borghese che chiedono i documenti e degli inviti in locali notturni da sconosciuti. Taxi con tassametro e tariffa esposta sulla fiancata.", fonti: ["vs"] },
        { voce: "Droghe", valore: "Pene da 3 a 10 anni anche per il possesso di piccole quantità.", fonti: ["vs"] },
        { voce: "Terremoti", valore: "La Romania è a rischio sismico, soprattutto il sud-est e Bucarest.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Galateo",
      righe: [
        { voce: "Chiese", valore: "Nelle chiese ortodosse spalle e ginocchia coperte; le donne a volte coprono il capo. Silenzio durante le funzioni, foto solo dove è permesso." },
        { voce: "Mance", valore: "Al ristorante circa il 10%, lasciato in contanti." },
        { voce: "Saluti", valore: "Un «bună ziua» all'ingresso nei negozi e nelle pensioni fa sempre piacere." },
      ],
    },
    {
      titolo: "Con qualche giorno in più",
      righe: [
        { voce: "Cetatea Poenari", valore: "La fortezza legata a Vlad l'Impalatore, sul versante sud della Transfăgărășan: circa 1.480 gradini nel bosco." },
        { voce: "Prejmer e Biertan", valore: "Altre due chiese fortificate sassoni UNESCO, vicino a Brașov e a Sighișoara." },
        { voce: "Gole di Turda", valore: "Un canyon calcareo di quasi 3 km a pochi minuti dalla salina." },
        { voce: "Museo ASTRA, Sibiu", valore: "Museo all'aperto della civiltà contadina, alle porte della città." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: "Emergenze (polizia, ambulanza, pompieri)", valore: "112, gratuito", fonti: ["vs"] },
      { voce: "Soccorso stradale ACR", valore: "+40 21 222 2222", fonti: ["vs"] },
      { voce: "Ambasciata, reperibilità", valore: "+40 722 314 803", fonti: ["vs"] },
      { voce: "Emergenze del Comune di Bucarest", valore: "0800 800 882 (gratuito)", fonti: ["vs"] },
    ],
    ambasciata: [
      { nome: "Ambasciata d'Italia a Bucarest", cosa: "Competente per tutto il Paese; fuori orario il cellulare di reperibilità", indirizzo: "Strada Nicolae Iorga 28-30, 010436 Bucarest", telefono: "+40 21 305 2100 · reperibilità +40 722 314 803 · ambasciata.bucarest@esteri.it", web: "ambbucarest.esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Cancelleria consolare", cosa: "Passaporti e documenti di emergenza", indirizzo: "Strada Arh. Ion Mincu 12, Bucarest", telefono: "+40 21 223 2424 · consolato.bucarest@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Consolato onorario a Brașov", cosa: "Province di Brașov e Covasna", indirizzo: "Strada Pârâului 40, bl. S27, sc. B, ap. 2, 500260 Brașov", telefono: "+40 268 310 460 · brasov.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Consolato onorario a Sibiu", cosa: "Province di Sibiu e Alba", indirizzo: "Strada Nicolae Iorga 35, 550361 Sibiu", telefono: "+40 744 557 172 · sibiu.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Consolato onorario a Cluj-Napoca", cosa: "Province di Cluj (Turda), Bistrița-Năsăud e Mureș (Sighișoara)", indirizzo: "Strada Emil Racoviță 16, ap. 8, Cluj-Napoca", telefono: "+40 264 579 062 · cluj.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
    ],
    ospedali: [
      { nome: "Spitalul Clinic de Urgență București (Floreasca)", cosa: "Bucarest, grande ospedale d'urgenza pubblico, citato da Viaggiare Sicuri tra i più attrezzati", indirizzo: "Calea Floreasca 8, Settore 1, Bucarest", telefono: "+40 21 599 2300 (centralino)", web: "urgentafloreasca.ro", stato: "ufficiale", avviso: "Centralino da un elenco della sanità di Bucarest: per urgenze chiama il 112.", fonti: ["vs", "floreasca"] },
      { nome: "Spitalul Clinic Județean de Urgență Brașov", cosa: "Brașov, ospedale d'urgenza della provincia", indirizzo: "Calea București 25-27, Brașov", telefono: "+40 268 333 015 (centralino)", stato: "ufficiale", avviso: "Altre fonti danno +40 268 320 022: riconferma il numero.", fonti: ["scju-brasov"] },
      { nome: "Spitalul Clinic Județean de Urgență Sibiu", cosa: "Sibiu, ospedale d'urgenza della provincia", indirizzo: "Bulevardul Corneliu Coposu 2-4, Sibiu", stato: "ufficiale", avviso: "Indirizzo non ricontrollato su fonte ufficiale: per urgenze chiama il 112.", fonti: [] },
    ],
  },
  contatti: [
    {
      gruppo: "Auto e trasporti",
      voci: [
        { nome: "Avis, Grand Hotel Bucuresti", cosa: "Ritiro e riconsegna dell'auto a noleggio", indirizzo: "Bulevardul Nicolae Bălcescu 4, Bucarest", web: "avis.ro", stato: "usato", fonti: [] },
        { nome: "Aeroporto di Bucarest, trasporti pubblici", cosa: "Bus 100 e 442, treno per la Gara de Nord, avvisi sui lavori", web: "bucharestairports.ro", stato: "ufficiale", fonti: ["otp-bus"] },
        { nome: "Bâlea Lac", cosa: "Stato della strada, funivia, Ice Hotel", web: "balealac.ro", stato: "ufficiale", fonti: ["balea"] },
        { nome: "eRovinieta", cosa: "Vignetta stradale online", web: "erovinieta.ro", stato: "ufficiale", fonti: ["erovinieta"] },
      ],
    },
    {
      gruppo: "Biglietti ufficiali",
      voci: [
        { nome: "Castello di Peleș", cosa: "Biglietti con fascia oraria", web: "bilete.peles.ro", stato: "ufficiale", fonti: ["peles"] },
        { nome: "Castello di Bran", cosa: "Biglietti online, spesso esauriti nei weekend", web: "bran-castle.com", stato: "ufficiale", fonti: ["bran"] },
        { nome: "Salina Turda", cosa: "Biglietti online", web: "bilete.salinaturda.eu", stato: "ufficiale", fonti: ["salina"] },
        { nome: "LiBEARty, Millions of Friends", cosa: "Visita guidata al santuario degli orsi", telefono: "+40 268 471 202", web: "millionsoffriends.org", stato: "ufficiale", fonti: ["libearty"] },
        { nome: "Palazzo del Parlamento", cosa: "Prenotazione delle visite guidate", telefono: "+40 733 558 102", web: "cic.cdep.ro", stato: "ufficiale", fonti: ["cic"] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: "Volo Italia-Bucarest" },
      { voce: "Auto a noleggio con rovinieta", nota: "prezzo non annotato; più carburante e parcheggi" },
      { voce: "Cassa comune del viaggio", costo: "80-90 € a persona", nota: "attività organizzate, in lei contanti" },
      { voce: "Spesa personale media", costo: "120-150 €", nota: "dal viaggio, 2024" },
      { voce: "Palazzo del Parlamento", costo: "85 lei", nota: "circa 16 €" },
      { voce: "Castello di Peleș", costo: "100 lei", nota: "circa 19 €" },
      { voce: "Castello di Bran", costo: "100 lei", nota: "circa 19 €, visita standard" },
      { voce: "LiBEARty", costo: "95 lei", nota: "circa 18 €" },
      { voce: "Viscri", costo: "12 lei" },
      { voce: "Salina Turda", costo: "75 lei", nota: "più 56 lei a barca" },
      { voce: "Chiesa Nera", costo: "30 lei" },
      { voce: "Palazzo Brukenthal", costo: "50 lei" },
      { voce: "Funivia di Bâlea", costo: "80 lei a tratta" },
      { voce: "Therme, zona Galaxy, giornata", costo: "141-151 lei", nota: "circa 26-28 €" },
      { voce: "Cena tipica (Caru' cu Bere)", costo: "25-30 € a testa", nota: "nel viaggio" },
      { voce: "Pub crawl a Bucarest", costo: "16 €", nota: "nel viaggio" },
      { voce: "Hotel, 4 notti" },
    ],
    nota: "Ingressi 2026 dai siti ufficiali; cassa comune, cene e pub crawl sono le cifre del viaggio del 2024. Guide locali, parcheggi e molti locali si pagano in contanti.",
    cambio: "Cambio di riferimento: 1 € = 5,3379 lei (BCE, 2/12/2026). 100 lei sono circa 18,70 €.",
    cambioFonti: ["cambio"],
  },
  valigia: [
    { gruppo: "Documenti", voci: ["Carta d'identità valida per l'espatrio o passaporto", "Patente italiana", "Carta di credito per la cauzione dell'auto", "Tessera sanitaria (TEAM) e polizza", "Biglietti stampati di Peleș, Bran e santuario", "Questa guida"] },
    { gruppo: "Vestiti", voci: ["Zaino o borsone da 40-60 litri, niente trolley", "Scarpe da ginnastica comode", "Strati caldi e piumino leggero: in montagna e in salina fa freddo", "K-way o ombrello", "Cappello e guanti a fine ottobre"] },
    { gruppo: "In auto", voci: ["Caricabatterie da auto e supporto per il telefono", "Mappe offline dei Carpazi", "Acqua e snack per le giornate lunghe", "Contanti in lei per parcheggi"] },
    { gruppo: "Terme e salute", voci: ["Costume, ciabatte, asciugamano", "Medicine per lo stomaco", "Crema solare anche d'autunno in quota"] },
  ],
  lingua: {
    nome: "Romeno",
    pronuncia: "Lingua neolatina, si legge quasi come si scrive. ă è una vocale sorda (come la e di «the» inglese), â e î un suono chiuso tra u e i, ș si legge «sc» di scena, ț «z» di zio, ce/ci come in italiano, che/chi come in italiano, ge/gi e ghe/ghi idem. L'accento qui è segnato con la vocale accentata.",
  },
  frasario: [
    {
      gruppo: "Saluti e cortesia",
      frasi: [
        { it: "Buongiorno", loc: "bùna zìua", scritto: "Bună ziua" },
        { it: "Buonasera", loc: "bùna sèara", scritto: "Bună seara" },
        { it: "Ciao", loc: "salùt", scritto: "Salut" },
        { it: "Grazie", loc: "multsumèsc", scritto: "Mulțumesc" },
        { it: "Per favore", loc: "va ròg", scritto: "Vă rog" },
        { it: "Mi scusi", loc: "scuzàtsi-ma", scritto: "Scuzați-mă" },
        { it: "Sì · No", loc: "da · nu", scritto: "Da · Nu" },
        { it: "Arrivederci", loc: "la revedère", scritto: "La revedere" },
      ],
    },
    {
      gruppo: "In viaggio e in auto",
      frasi: [
        { it: "Dov'è…?", loc: "undè èste…?", scritto: "Unde este…?" },
        { it: "Quanto costa?", loc: "cît còsta?", scritto: "Cât costă?" },
        { it: "Accettate la carta?", loc: "acceptàtsi càrdul?", scritto: "Acceptați cardul?" },
        { it: "Un biglietto, per favore", loc: "un bilèt, va ròg", scritto: "Un bilet, vă rog" },
        { it: "La strada è aperta?", loc: "drùmul èste deschìs?", scritto: "Drumul este deschis?", nota: "chiuso: închis" },
        { it: "Distributore · Parcheggio", loc: "benzinarìe · parcàre", scritto: "Benzinărie · Parcare" },
        { it: "Il pieno, per favore", loc: "plìnul, va ròg", scritto: "Plinul, vă rog" },
        { it: "Attenzione, orsi", loc: "atènție, ùrși", scritto: "Atenție, urși", nota: "si legge sui cartelli" },
      ],
    },
    {
      gruppo: "A tavola",
      frasi: [
        { it: "Un tavolo per due", loc: "o màsa pentru dòi", scritto: "O masă pentru doi" },
        { it: "Acqua naturale · frizzante", loc: "àpa platà · mineràla", scritto: "Apă plată · minerală" },
        { it: "Una birra", loc: "o bère", scritto: "O bere" },
        { it: "Il conto, per favore", loc: "nota, va ròg", scritto: "Nota, vă rog" },
        { it: "Buon appetito", loc: "poftà bùna", scritto: "Poftă bună" },
        { it: "Salute! (brindisi)", loc: "noròc!", scritto: "Noroc!" },
      ],
    },
    {
      gruppo: "Emergenze",
      frasi: [
        { it: "Aiuto!", loc: "ajutòr!", scritto: "Ajutor!" },
        { it: "Ho bisogno di un medico", loc: "am nevòie de un mèdic", scritto: "Am nevoie de un medic" },
        { it: "Ospedale · Pronto soccorso", loc: "spitàl · urgèntse", scritto: "Spital · Urgențe" },
        { it: "Polizia", loc: "polìtsia", scritto: "Poliția" },
        { it: "Ho avuto un incidente", loc: "am avùt un accidènt", scritto: "Am avut un accident" },
      ],
    },
  ],
  numeri: [
    { it: "1", loc: "ùnu", scritto: "unu" },
    { it: "2", loc: "dòi", scritto: "doi" },
    { it: "3", loc: "trèi", scritto: "trei" },
    { it: "4", loc: "pàtru", scritto: "patru" },
    { it: "5", loc: "cìnci", scritto: "cinci" },
    { it: "10", loc: "zèce", scritto: "zece" },
    { it: "20", loc: "douazèci", scritto: "douăzeci" },
    { it: "50", loc: "cincizèci", scritto: "cincizeci" },
    { it: "100", loc: "o sùta", scritto: "o sută" },
    { it: "200", loc: "dòua sùte", scritto: "două sute" },
    { it: "500", loc: "cìnci sùte", scritto: "cinci sute" },
    { it: "1000", loc: "o mìe", scritto: "o mie" },
  ],
  pagineSito: [
    { titolo: "Il viaggio: Transilvania Express", path: "/viaggi/transilvania-express" },
    { titolo: "Transilvania, la scheda", path: "/destinazioni/transilvania" },
    { titolo: "Bucarest", path: "/destinazioni/transilvania/bucarest" },
    { titolo: "Brașov e Râșnov", path: "/destinazioni/transilvania/brasov" },
    { titolo: "Salina Turda", path: "/esperienze/transilvania/salina-turda" },
    { titolo: "La Transfăgărășan", path: "/esperienze/transilvania/transfagarasan" },
  ],
  nonVerificato: [
    "Transfăgărășan nel viaggio: il racconto dice che Rick l'ha fatta in auto e in funivia il 3 novembre 2024; il tratto alto nel 2024 ha chiuso il 12 novembre (fonte di stampa), quindi è possibile, ma qui il passaggio in auto fino al lago non è riportato come fatto",
    "Prezzo 2026 del Palazzo del Parlamento (85 lei): il sito ufficiale non si è aperto, dato preso dalla scheda del sito",
    "Prezzo di Salina Turda nel weekend: il sito ufficiale indica solo 75 lei",
    "Prezzo del secondo piano di Peleș: nel listino 2026 c'è solo il percorso piano terra e primo piano",
    "Prezzo del giardino della Fortezza di Râșnov e del museo della Cetatea Făgărașului",
    "Tariffe 2026 della rovinieta per auto: le fonti di stampa non concordano",
    "Tariffe 2026 del bus 100 e del treno per l'aeroporto (circa 3 e 6,50 lei, fonti non ufficiali)",
    "Orari invernali 2026 del Palazzo Brukenthal (dalla scheda del sito)",
    "Indirizzo e telefono dell'ospedale di Sibiu; telefono dell'ospedale di Brașov",
    "Indirizzo di Hanu' lui Manuc; indirizzi e prezzi degli altri ristoranti e degli hotel del viaggio",
  ],
  consultate: "Consultate il 2 dicembre 2026. In Romania i listini cambiano spesso a inizio anno e lo stato della Transfăgărășan cambia con la neve: guarda le fonti prima di partire.",
  fonti: [
    { id: "vs", titolo: "Viaggiare Sicuri, scheda Romania (agg. 19/8/2026)", url: "https://www.viaggiaresicuri.it/find-country/country/ROU" },
    { id: "dsnm", titolo: "Farnesina, Dove Siamo nel Mondo", url: "https://www.dovesiamonelmondo.it/" },
    { id: "cambio", titolo: "Frankfurter (dati BCE), EUR/RON al 2/12/2026", url: "https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=RON" },
    { id: "osm", titolo: "OpenStreetMap (coordinate)", url: "https://www.openstreetmap.org" },
    { id: "osrm", titolo: "OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)", url: "https://router.project-osrm.org" },
    { id: "eurostat", titolo: "Eurostat, morti sulla strada nell'UE nel 2024 (27/4/2026)", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260427-1" },
    { id: "peles", titolo: "Museo Nazionale Peleș, orari e tariffe", url: "https://peles.ro/ro/program-si-taxe/" },
    { id: "bran", titolo: "Castello di Bran, biglietti e orari", url: "https://www.bran-castle.com" },
    { id: "rasnov", titolo: "Cetatea Râșnov, sito ufficiale", url: "https://www.cetatea-rasnov.ro" },
    { id: "chiesa-nera", titolo: "Biserica Neagră, orari e biglietti", url: "https://bisericaneagra.ro/program/" },
    { id: "libearty", titolo: "Millions of Friends, visita a LiBEARty", url: "https://millionsoffriends.org/en/amp-libearty/plan-your-visit/" },
    { id: "salina", titolo: "Salina Turda, sito ufficiale", url: "https://salinaturda.eu" },
    { id: "brukenthal", titolo: "Museo Nazionale Brukenthal, prezzi", url: "https://www.brukenthalmuseum.ro/mnb/preturi" },
    { id: "balea", titolo: "Bâlea Lac, funivia e stato della strada", url: "https://www.balealac.ro" },
    { id: "g4-chiusura", titolo: "G4Media, chiusura della Transfăgărășan e funivia a 80 lei (21/10/2025)", url: "https://www.g4media.ro/accesul-catre-balea-lac-este-restrictionat-marti-dupa-ce-traficul-rutier-a-fost-inchis-pe-transfagarasan-telecabina-va-functiona-din-nou-de-miercuri.html" },
    { id: "financiarul", titolo: "Financiarul, Transfăgărășan e Transalpina non chiudono più a data fissa", url: "https://financiarul.ro/actuale/circulatia-pe-transfagarasan-si-transalpina-nu-se-va-mai-inchide-la-data-fixa/" },
    { id: "tvr-2024", titolo: "TVR Info, la Transfăgărășan chiude martedì 12 novembre 2024", url: "https://tvrinfo.ro/transfagarasanul-se-inchide-marti-accesul-la-cabanele-de-la-balea-lac-doar-cu-telecabina/" },
    { id: "therme", titolo: "Therme București, tariffe", url: "https://therme.ro/tarife" },
    { id: "cic", titolo: "Camera dei Deputati, visite al Palazzo del Parlamento", url: "https://cic.cdep.ro/en/vizitare" },
    { id: "otp-bus", titolo: "Aeroporti di Bucarest, trasporto pubblico", url: "https://bucharestairports.ro/en/transport/bus" },
    { id: "erovinieta", titolo: "CNAIR, eRovinieta", url: "https://www.erovinieta.ro" },
    { id: "floreasca", titolo: "Digi24, ospedali di Bucarest per le urgenze (numeri della DSP)", url: "https://www.digi24.ro/stiri/actualitate/sanatate/noua-spitale-din-bucuresti-vor-asigura-asistenta-medicala-de-urgenta-in-perioada-1-4-mai-3217545" },
    { id: "scju-brasov", titolo: "Bando di gara dell'SCJU Brașov, sede e centralino (TED 2026)", url: "https://ted.europa.eu/en/notice/66243-2026/pdf" },
  ],
}
