import type { Guida } from './types'

/**
 * Guida PDF «Turchia in 16 giorni». Il racconto viene da
 * src/content/viaggi/73-turchia-itinerario.md. Il viaggio è di Rick (confermato, Cappadocia
 * compresa), ma il testo è in voce di guida e i ricordi del diario non sono ancora annotati:
 * qui le giornate restano in forma impersonale.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, sicurezza, sanità, guida, emergenze, ambasciata e consolati: Viaggiare Sicuri,
 *   scheda Turchia (agg. 21/10/2026).
 * - Musei e siti statali: muze.gov.tr (Efeso 40 €, Hierapolis 30 € ricontrollati il 2/12),
 *   millisaraylar.gov.tr (Topkapı) e turkishmuseums.com per i siti della costa, come raccolti
 *   nelle schede destinazioni del sito.
 * - Cambio: BCE del 2/12/2026, 1 € = 55,22 TRY.
 * - Ospedali: elenco del governo britannico (agg. 26/6/2024).
 * Cisterna Basilica, Museum Pass, mongolfiere, traghetto del Bosforo, trasporti e noleggi:
 * fonti non ufficiali, segnati come indicativi e ripresi in `nonVerificato`.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero; volo e bus notturno con i tempi
 * del viaggio. Coordinate: schede destinazioni del sito (dati OpenStreetMap); Nominatim non
 * rispondeva il giorno della verifica.
 */

export const guidaTurchiaItinerario: Guida = {
  slug: 'turchia-itinerario',
  tripSlug: 'turchia-itinerario',
  paese: 'Turchia',
  titolo: 'Turchia',
  sottotitolo: 'Sedici giorni da Istanbul ad Antalya: il Bosforo, le mongolfiere della Cappadocia, Pamukkale, Afrodisia, Efeso e la costa licia in auto fino a Kekova.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "La Turchia è grande, e il primo viaggio rischia di diventare una corsa. Questo giro mette in fila i quattro pezzi più forti in un ordine che limita i trasferimenti: Istanbul per quattro giorni, la Cappadocia per tre, una linea dritta verso ovest con Pamukkale, Afrodisia ed Efeso, poi la costa licia in auto da Fethiye a Kaş fino all'aeroporto di Antalya. Si arriva a Istanbul e si riparte dal mare, senza tornare indietro.",
    "Qui ci sono le tratte con chilometri e tempi, i siti con orari, biglietti e coordinate, il conto del Museum Pass, le truffe di Istanbul, le regole per l'auto a noleggio, i numeri di emergenza, l'ambasciata, i consolati e gli ospedali.",
    "Regole e prezzi sono stati ricontrollati il 2 dicembre 2026. I musei statali sono quotati in euro e aumentano ogni anno, e con l'inflazione i prezzi in lire cambiano di mese in mese: dove una cifra non ha una fonte ufficiale lo diciamo.",
  ],
  cosaInPiu: [
    "Una scheda per ogni tappa con chilometri, tempi di guida, coordinate GPS e un QR verso la pagina del sito",
    "Passaporto o CIE con almeno 5 mesi di validità e una pagina libera: cosa controllano alla frontiera",
    "I biglietti 2026 dei siti statali in euro, da Santa Sofia (25 €) a Efeso con le case a terrazza (40 + 15 €)",
    "Museum Pass Istanbul e Cappadocia: il conto su questo itinerario",
    "Le truffe ricorrenti di Istanbul e come evitarle, la mongolfiera con un operatore autorizzato",
    "Ambasciata ad Ankara, consolati di Istanbul e Smirne con i cellulari di emergenza, polizia turistica, ospedali",
    "Frasario turco con la pronuncia",
  ],
  tappe: [
    { nome: 'Istanbul', gps: [41.0054, 28.9768], giorno: 'G1-G4', etichetta: 'sopra' },
    { nome: 'Göreme · Cappadocia', gps: [38.6431, 34.8289], giorno: 'G5-G7', etichetta: 'destra' },
    { nome: 'Pamukkale', gps: [37.9137, 29.1187], giorno: 'G8', etichetta: 'destra' },
    { nome: 'Afrodisia', gps: [37.7086, 28.724], giorno: 'G9', etichetta: 'sotto' },
    { nome: 'Selçuk · Efeso', gps: [37.9508, 27.3689], giorno: 'G9-G10', etichetta: 'sinistra' },
    { nome: 'Fethiye · Ölüdeniz', gps: [36.6214, 29.1164], giorno: 'G11-G12', etichetta: 'sinistra' },
    { nome: 'Kaş · Kekova', gps: [36.2018, 29.6377], giorno: 'G13-G14', etichetta: 'sotto' },
    { nome: 'Antalya', gps: [36.8841, 30.7056], giorno: 'G15-G16', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 4,
      titolo: 'Istanbul',
      paginaSito: '/destinazioni/turchia/istanbul',
      racconto:
        "Dall'aeroporto di Istanbul, a quaranta chilometri dalla città, si arriva a Sultanahmet con l'Havaist o con la metro M11 e un cambio; per prima cosa si compra l'Istanbulkart ai distributori. La sera Santa Sofia e la Moschea Blu illuminate. Il secondo giorno Santa Sofia all'apertura, con il percorso dei turisti che sale alle gallerie dei mosaici, la Moschea Blu fuori dagli orari di preghiera, la Cisterna Basilica e l'Ippodromo. Il terzo giorno Topkapı con l'harem, almeno tre ore, poi il Gran Bazar, la Süleymaniye di Sinan e il Bazar delle Spezie, con il balık ekmek a Eminönü. Il quarto il traghetto pubblico del Bosforo fino ad Anadolu Kavağı, o il traghetto breve per Kadıköy sul lato asiatico, e la sera Beyoğlu: torre di Galata, viale İstiklal, meze in una meyhane.",
      tratte: [
        { da: 'Aeroporto di Istanbul (IST)', a: 'Sultanahmet', km: 47, minuti: 63, mezzo: 'Havaist o metro M11 + M2 (tempo su strada)', nelMioViaggio: '1-1,5 ore' },
        { da: 'Eminönü', a: 'Anadolu Kavağı', km: 30, minuti: 90, mezzo: 'traghetto pubblico del Bosforo (linea d\'aria)', nelMioViaggio: 'circa 1 ora e mezza all\'andata' },
      ],
      luoghi: [
        { nome: 'Santa Sofia', indirizzo: 'Sultan Ahmet, Ayasofya Meydanı 1, Fatih', biglietto: '25 € per i visitatori stranieri, percorso dedicato alle gallerie superiori', gps: [41.0085, 28.98001], nota: "Il piano principale è riservato alla preghiera. Il museo «storia ed esperienza» accanto è un'altra cosa, con biglietto a parte.", fonti: ['coord'] },
        { nome: 'Moschea Blu (Sultanahmet Camii)', indirizzo: 'Sultan Ahmet, Atmeydanı Cd. 7, Fatih', orari: 'Aprile-settembre 8.30-19, ottobre-marzo 8.30-17; il venerdì dalle 14.30; chiusa alle visite durante le preghiere', biglietto: 'Ingresso libero', web: 'sultanahmetcami.org', gps: [41.00539, 28.97682], nota: 'Scalzi, spalle e gambe coperte, foulard per le donne (in prestito all\'ingresso).', fonti: ['coord'] },
        { nome: 'Cisterna Basilica', indirizzo: 'Alemdar, Yerebatan Cd. 1/3, Fatih', orari: 'Di giorno 9-18.30, sessione serale 19.30-22', biglietto: 'Indicativamente 1.950-2.250 TL di giorno, 3.000 TL la sera; non nel Museum Pass', gps: [41.00806, 28.97778], nota: "Nel 2026 la gestione è passata dal comune alle Fondazioni (Vakıflar), con ricorsi e qualche giorno di chiusura: controllare prima.", fonti: ['coord'] },
        { nome: 'Palazzo Topkapı con harem', indirizzo: 'Cankurtaran, Fatih', orari: '9-17.30, biglietteria fino alle 17; chiuso il martedì', biglietto: '2.750 TL (circa 50 €) con harem e Sant\'Irene; harem o Sant\'Irene da soli 1.050 TL', web: 'millisaraylar.gov.tr', gps: [41.013, 28.984], fonti: ['topkapi', 'coord'] },
        { nome: 'Gran Bazar', indirizzo: 'Beyazıt, Fatih', orari: 'Chiuso la domenica', biglietto: 'Ingresso libero', gps: [41.01058, 28.96793], nota: 'Si tratta, partendo dalla metà del prezzo chiesto.', fonti: ['coord'] },
        { nome: 'Moschea di Süleymaniye', indirizzo: 'Süleymaniye, Fatih', biglietto: 'Ingresso libero, fuori dagli orari di preghiera', gps: [41.01611, 28.96389], fonti: ['coord'] },
        { nome: 'Traghetto lungo del Bosforo (Şehir Hatları)', indirizzo: 'Molo di Eminönü', orari: 'Partenza alle 10.35, ritorno da Anadolu Kavağı alle 15', biglietto: 'Circa 320 TL andata e ritorno (giugno 2026)', gps: [41.01722, 28.97111], nota: 'Orario e prezzo da fonti secondarie: il sito dell\'operatore blocca le letture automatiche.', fonti: ['coord'] },
        { nome: 'Torre di Galata', indirizzo: 'Bereketzade, Galata Kulesi, Beyoğlu', orari: 'Tutti i giorni 8.30-18.30', biglietto: 'Circa 30 € per i visitatori stranieri', web: 'muze.gov.tr', gps: [41.02564, 28.97421], nota: 'Spesso con coda.', fonti: ['muze', 'coord'] },
        { nome: 'Kadıköy', indirizzo: 'Lato asiatico, 20 minuti di traghetto da Eminönü', biglietto: 'Traghetto con l\'Istanbulkart', gps: [40.99339, 29.03736], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Barche del balık ekmek di Eminönü', cosa: 'Panino di pesce sul molo', indirizzo: 'Eminönü', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
        { nome: 'Meyhane di Beyoğlu', cosa: 'Meze e rakı nelle traverse di İstiklal, intorno al Balık Pazarı', indirizzo: 'Beyoğlu', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato. Chiedere il menu con i prezzi prima di ordinare.", fonti: [] },
        { nome: 'Lokanta lontane dalla piazza di Sultanahmet', cosa: 'Cucina casalinga a prezzi dimezzati rispetto alla piazza', indirizzo: 'Sultanahmet e Sirkeci', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Quattro notti a Sultanahmet o Sirkeci: piccoli hotel 50-80 €, boutique hotel di Sultanahmet o Karaköy 90-160 € (indicativi, dal viaggio).',
      nota: "Taxi solo con app (BiTaksi o Uber, che manda i taxi gialli) e tassametro acceso; banconote contate ad alta voce. Moschee chiuse ai turisti durante le preghiere, soprattutto il venerdì a mezzogiorno.",
      costiNoti: ['Santa Sofia 25 €', 'Topkapı con harem 2.750 TL', 'Cisterna 1.950-2.250 TL (indicativo)', 'Torre di Galata circa 30 €', 'Havaist circa 275 TL (indicativo)'],
    },
    {
      numero: 5,
      fino: 7,
      titolo: 'Cappadocia',
      paginaSito: '/destinazioni/turchia/cappadocia',
      racconto:
        "Volo del mattino su Nevşehir o Kayseri e transfer a Göreme, dove si dorme in un cave hotel scavato nel tufo; il pomeriggio la Valle dell'Amore e il tramonto dalla collina sopra il paese. Il sesto giorno sveglia alle 4 per la mongolfiera: i voli dipendono dal vento e si annullano con poche ore di preavviso, per questo si prenota la prima mattina e si tiene la seconda di riserva; chi non vola le guarda partire dalla collina, gratis. Poi il museo all'aperto di Göreme con la Chiesa Oscura, e a piedi per Çavuşin fino a Paşabağ. Il settimo giorno la città sotterranea di Derinkuyu o di Kaymaklı, la cittadella di Uçhisar e la Valle Rossa al tramonto; la sera il bus notturno per Pamukkale.",
      tratte: [
        { da: 'Istanbul', a: 'Nevşehir o Kayseri', km: 600, minuti: 75, mezzo: 'volo (linea d\'aria)', nelMioViaggio: 'circa 1 ora di volo' },
        { da: 'Aeroporto di Nevşehir (NAV)', a: 'Göreme', km: 40, minuti: 37, nelMioViaggio: 'circa 40 minuti' },
        { da: 'Aeroporto di Kayseri (ASR)', a: 'Göreme', km: 78, minuti: 68, nelMioViaggio: 'circa 1 ora' },
        { da: 'Göreme', a: 'Derinkuyu', km: 41, minuti: 34 },
        { da: 'Derinkuyu', a: 'Uçhisar', km: 38, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Mongolfiera all\'alba', biglietto: 'Indicativamente 150-350 € con transfer e colazione; non esiste un prezzo ufficiale', nota: "Viaggiare Sicuri segnala un aumento degli incidenti: verificare licenza e assicurazione dell'operatore, prenotare con l'hotel o direttamente, mai con i procacciatori in strada. Chiedere quante persone ci sono nel cesto.", fonti: ['vs-tur'] },
        { nome: 'Museo all\'aperto di Göreme', indirizzo: 'Strada Göreme-Ürgüp, 1,5 km dal paese', orari: 'Tutti i giorni 8-17, biglietteria fino alle 16.15', biglietto: '20 €; Chiesa Oscura 6 € a parte', web: 'muze.gov.tr', gps: [38.6427, 34.84503], fonti: ['muze-goreme', 'coord'] },
        { nome: 'Zelve e Paşabağ', indirizzo: 'Strada Göreme-Avanos', orari: 'Tutti i giorni 8-17', biglietto: '12 €', web: 'muze.gov.tr', gps: [38.66917, 34.86337], fonti: ['coord'] },
        { nome: 'Città sotterranea di Derinkuyu (o Kaymaklı)', indirizzo: 'Derinkuyu, Nevşehir', orari: 'Tutti i giorni 8-17, biglietteria fino alle 16.15', biglietto: '13 € ciascuna', web: 'muze.gov.tr', gps: [38.37357, 34.7351], nota: 'Passaggi bassi e stretti, fresco tutto l\'anno.', fonti: ['coord'] },
        { nome: 'Cittadella di Uçhisar', indirizzo: 'Uçhisar, Nevşehir', gps: [38.63033, 34.80556], fonti: ['coord'] },
        { nome: 'Valle Rossa e Valle Rosa', indirizzo: 'Sentieri da Göreme e Çavuşin', biglietto: 'Gratis', gps: [38.65099, 34.85359], nota: 'Al tramonto; frontale per il rientro.', fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Ristoranti di Göreme e Ürgüp', cosa: 'Testi kebab cotto nel vaso di terracotta, mantı con yogurt, vini di Ürgüp e Uçhisar', indirizzo: 'Göreme, Ürgüp', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Due notti in cave hotel a Göreme (pensioni 40-70 €, cave hotel 90-170 €, indicativi); la terza notte sul bus notturno.',
      nota: "La sera fa freddo anche d'estate: giacca per il volo all'alba. Il bus notturno per Denizli/Pamukkale (9-10 ore, indicativamente 20-35 €) si prenota il giorno prima nelle agenzie di Göreme, chiedendo della navetta per la stazione di Nevşehir.",
      costiNoti: ['Volo Istanbul-Cappadocia 40-90 €, transfer 10-15 € (indicativi)', 'Göreme 20 €, Chiesa Oscura 6 €, Derinkuyu 13 €', 'Mongolfiera 150-350 € (indicativo)'],
    },
    {
      numero: 8,
      titolo: 'Pamukkale e Hierapolis',
      paginaSito: '/destinazioni/turchia/pamukkale',
      racconto:
        "Il bus arriva a Denizli la mattina presto; un minibus porta al paese di Pamukkale, ai piedi della collina bianca. Le terrazze di travertino si salgono scalze dall'ingresso basso in circa mezz'ora; in cima Hierapolis, con il teatro romano, la necropoli, il Martyrium di San Filippo e la piscina antica, dove si nuota tra colonne cadute. Molte vasche restano asciutte a rotazione per proteggere il calcare. Il pomeriggio riposo, e il tramonto sulle terrazze, quando il bianco diventa rosa. L'auto a noleggio si ritira a Denizli oggi o domattina.",
      tratte: [{ da: 'Denizli, stazione dei bus', a: 'Pamukkale', km: 18, minuti: 19, mezzo: 'minibus (dolmuş)' }],
      luoghi: [
        { nome: 'Pamukkale-Hierapolis', indirizzo: 'Pamukkale, Denizli', orari: 'Tutti i giorni 8-18, biglietteria fino alle 17', biglietto: '30 €, terrazze e Hierapolis', web: 'muze.gov.tr', gps: [37.92389, 29.12333], nota: "Si cammina scalzi sulle terrazze: borsa per le scarpe, occhiali da sole e crema, il bianco riflette come la neve.", fonti: ['muze-pamukkale', 'coord'] },
        { nome: 'Piscina antica', indirizzo: 'Dentro Hierapolis', biglietto: 'A parte, in lire (indicativamente 6-13 €)', gps: [37.925, 29.12583], fonti: ['coord'] },
        { nome: 'Teatro di Hierapolis', biglietto: 'Compreso', gps: [37.9267, 29.1292], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Pensioni e locali del paese di Pamukkale', cosa: 'Gözleme, kebab di Denizli, ayran', indirizzo: 'Pamukkale', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Pamukkale, pensione nel paese, molte con piscina termale: 35-70 € (indicativo).',
      costiNoti: ['Pamukkale-Hierapolis 30 €', 'Piscina antica 6-13 € (indicativo)'],
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Afrodisia, Selçuk ed Efeso',
      paginaSito: '/destinazioni/turchia/efeso',
      racconto:
        "In auto verso ovest. Afrodisia, a un'ora e mezza, è uno dei siti più belli e meno visitati del paese: lo stadio romano quasi intatto, il tetrapylon e il museo con i rilievi del Sebasteion, opera della sua scuola di scultori. Si arriva a Selçuk per la sera: basilica di San Giovanni al tramonto, con la fortezza di Ayasuluk sopra e l'ultima colonna dell'Artemision in pianura. Il decimo giorno Efeso all'apertura, prima dei crocieristi di Kuşadası: si entra dalla porta alta in taxi e si scende per la via dei Cureti fino alla biblioteca di Celso e al grande teatro, con le case a terrazza, la parte più bella, a biglietto separato. Nel pomeriggio il museo di Efeso e Şirince, villaggio greco sulle colline con i vini di frutta.",
      tratte: [
        { da: 'Pamukkale', a: 'Afrodisia', km: 105, minuti: 73, nelMioViaggio: 'circa 1 ora e mezza' },
        { da: 'Afrodisia', a: 'Selçuk', km: 154, minuti: 105, nelMioViaggio: 'Pamukkale-Afrodisia-Selçuk circa 3,5 ore' },
        { da: 'Selçuk', a: 'Efeso', km: 4, minuti: 7 },
        { da: 'Selçuk', a: 'Şirince', km: 8, minuti: 13, nelMioViaggio: 'circa 10 minuti' },
      ],
      luoghi: [
        { nome: 'Afrodisia', indirizzo: 'Geyre, Karacasu, Aydın', orari: 'Tutti i giorni 8.30-17.30', biglietto: '12 €', gps: [37.7086, 28.724], nota: 'Patrimonio UNESCO dal 2017. Si visita in due ore, spesso quasi da soli.', fonti: [] },
        { nome: 'Efeso', indirizzo: 'Acarlar, Selçuk, İzmir', orari: 'Tutti i giorni 8-18, biglietteria fino alle 17.30', biglietto: '40 €, compreso il museo esperienziale', web: 'muze.gov.tr', gps: [37.94097, 27.34147], fonti: ['muze-efeso', 'coord'] },
        { nome: 'Case a terrazza', indirizzo: 'Dentro Efeso, lungo la via dei Cureti', orari: 'Tutti i giorni 9-17, biglietteria fino alle 16.30', biglietto: '15 € a parte', gps: [37.93806, 27.34139], fonti: ['coord'] },
        { nome: 'Museo di Efeso', indirizzo: 'Centro di Selçuk', orari: 'Tutti i giorni 8.30-17.30', biglietto: '10 €', gps: [37.94896, 27.36767], fonti: ['coord'] },
        { nome: 'Basilica di San Giovanni e castello di Selçuk', indirizzo: 'Collina di Ayasuluk, Selçuk', orari: 'Tutti i giorni 8-18', biglietto: '6 €', gps: [37.95292, 27.36697], fonti: ['coord'] },
        { nome: 'Casa della Madonna (Meryem Ana)', indirizzo: 'Monte Bülbül, 15 minuti dalla porta alta di Efeso', gps: [37.91154, 27.33406], fonti: ['coord'] },
        { nome: 'Şirince', indirizzo: 'Şirince, Selçuk', gps: [37.94139, 27.43306], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Centro di Selçuk e Şirince', cosa: 'Köfte, gözleme, verdure all\'olio (zeytinyağlı), vini di frutta a Şirince', indirizzo: 'Selçuk, Şirince', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Due notti a Selçuk (pensioni 35-60 €) o nelle case in pietra di Şirince (70-120 €), indicativi.',
      costiNoti: ['Afrodisia 12 €', 'Efeso 40 € + case a terrazza 15 €', 'Museo di Efeso 10 €', 'San Giovanni 6 €'],
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Fethiye, Ölüdeniz e Kayaköy',
      paginaSito: '/destinazioni/turchia/costa-licia',
      racconto:
        "Giornata di trasferimento verso sud-est fino a Fethiye. Il pomeriggio le tombe licie scavate nella roccia sopra la città, con la tomba di Aminta in cima a una scalinata, il mercato del pesce, dove si sceglie al banco e si fa cucinare nei ristoranti intorno, e il tramonto sul porto. Il dodicesimo giorno il mare a Ölüdeniz, la laguna protetta con la spiaggia di Belcekız: chi vuole vola in parapendio dal Babadağ, chi preferisce prende la barca per la Valle delle Farfalle. Il pomeriggio Kayaköy, il villaggio greco abbandonato dopo lo scambio di popolazioni del 1923, e un tratto della Via Licia sopra la laguna, con scarpe da trekking e acqua.",
      tratte: [
        { da: 'Selçuk', a: 'Fethiye', km: 275, minuti: 223, nelMioViaggio: '3,5-4 ore' },
        { da: 'Fethiye', a: 'Ölüdeniz', km: 13, minuti: 18 },
        { da: 'Ölüdeniz', a: 'Kayaköy', km: 10, minuti: 15 },
        { da: 'Kayaköy', a: 'Fethiye', km: 8, minuti: 13 },
      ],
      luoghi: [
        { nome: 'Tomba di Aminta', indirizzo: 'Sopra il centro di Fethiye', orari: '8.30-19.30 da aprile a ottobre, 8.30-17.30 da novembre a marzo', biglietto: '3 €', web: 'turkishmuseums.com', gps: [36.6183, 29.1178], fonti: ['tm-aminta', 'coord'] },
        { nome: 'Ölüdeniz e Valle delle Farfalle', indirizzo: 'Ölüdeniz, Fethiye', biglietto: 'Piccolo biglietto per la laguna, spiaggia di Belcekız libera; barca per la Valle delle Farfalle 10-20 € A/R (indicativo); parapendio 100-150 € (indicativo)', gps: [36.5495, 29.1116], fonti: ['coord'] },
        { nome: 'Kayaköy', indirizzo: 'Kayaköy, Fethiye', orari: '8.30-19.30 da aprile a ottobre, 8.30-17.30 da novembre a marzo', biglietto: '3 €', web: 'turkishmuseums.com', gps: [36.5767, 29.0867], fonti: ['tm-kayakoy', 'coord'] },
      ],
      mangiare: [
        { nome: 'Mercato del pesce di Fethiye', cosa: 'Pesce scelto al banco e cucinato nei ristoranti intorno, con una cifra fissa per la cottura', indirizzo: 'Centro di Fethiye', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: chiedere il prezzo al chilo prima della pesata.", fonti: [] },
      ],
      dormire: 'Due notti a Fethiye (pensioni 40-70 €) o vicino alla laguna di Ölüdeniz (80-140 €), indicativi.',
      nota: 'Pedaggi HGS sul primo tratto: il dispositivo è di solito incluso nel noleggio e addebitato alla fine.',
      costiNoti: ['Tomba di Aminta 3 €, Kayaköy 3 €', 'Parapendio 100-150 € (indicativo)'],
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Saklıkent, Patara, Kaş e Kekova',
      paginaSito: '/destinazioni/turchia/costa-licia',
      racconto:
        "Verso Kaş con due soste. La gola di Saklıkent, di cui si percorre il primo tratto a piedi nell'acqua gelida del torrente, con scarpe da scoglio che si noleggiano sul posto. Poi Patara, l'antica capitale licia, con il teatro e il bouleuterion restaurati e una spiaggia di 18 chilometri protetta per le tartarughe, che chiude al tramonto. Dalla strada costiera si vede dall'alto Kaputaş. Il quattordicesimo giorno in barca da Kaş o da Üçağız verso Kekova, sopra le rovine di una città licia sprofondata (non si nuota sopra le rovine), fino a Kaleköy, l'antica Simena, raggiungibile solo dal mare, con il castello e un sarcofago nell'acqua. In alternativa lo stesso giro in kayak con una guida.",
      tratte: [
        { da: 'Fethiye', a: 'Saklıkent', km: 45, minuti: 56 },
        { da: 'Saklıkent', a: 'Patara', km: 31, minuti: 46 },
        { da: 'Patara', a: 'Kaş', km: 42, minuti: 44, nelMioViaggio: 'circa 3 ore di guida con le soste' },
        { da: 'Kaş', a: 'Üçağız (barche per Kekova)', km: 33, minuti: 42 },
      ],
      luoghi: [
        { nome: 'Gola di Saklıkent', indirizzo: 'Saklıkent, Fethiye', biglietto: 'Indicativamente 5-10 €', gps: [36.4688, 29.4034], fonti: ['coord'] },
        { nome: 'Patara, rovine e spiaggia', indirizzo: 'Gelemiş, Kaş', orari: '8.30-19 da aprile a ottobre (biglietteria fino alle 18.30), 8.30-17.30 da novembre a marzo', biglietto: '15 €', web: 'turkishmuseums.com', gps: [36.2603, 29.3142], fonti: ['tm-patara', 'coord'] },
        { nome: 'Kaputaş', indirizzo: 'Strada costiera Kalkan-Kaş', gps: [36.2292, 29.4492], nota: 'Scalinata dalla strada e parcheggio piccolo.', fonti: ['coord'] },
        { nome: 'Kekova e castello di Simena', indirizzo: 'Kaleköy, partenze da Kaş e Üçağız', orari: 'Castello: 8.30-19 da aprile a ottobre, 8.30-17.30 da novembre a marzo', biglietto: 'Castello 4 €; barca con pranzo 25-45 €, kayak 40-60 € (indicativi)', web: 'turkishmuseums.com', gps: [36.1906, 29.8615], fonti: ['tm-simena', 'coord'] },
      ],
      mangiare: [
        { nome: 'Taverne di Kaş', cosa: 'Meze a base di yogurt ed erbe, pesce alla griglia, polpo', indirizzo: 'Centro di Kaş', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Due notti a Kaş: pensioni in centro 45-80 €, hotel con terrazza sul mare 90-160 € (indicativi). In luglio e agosto prenotare presto.',
      nota: "Da Kaş il traghetto per Kastellorizo, isola greca, fa uscire dalla Turchia: controllare che al rientro mettano il timbro d'ingresso, senza il quale l'ingresso è considerato illegale. Niente guida di notte sulle strade di montagna della costa.",
      costiNoti: ['Patara 15 €', 'Saklıkent 5-10 € (indicativo)', 'Kekova in barca 25-45 € (indicativo)'],
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Myra, Olympos e Antalya',
      paginaSito: '/destinazioni/turchia/antalya',
      racconto:
        "Ultima tratta lungo la costa fino ad Antalya, con una sosta a Myra, con le tombe rupestri sopra il teatro romano e la chiesa di San Nicola a Demre, oppure a Olympos, con le rovine nel bosco e le fiamme della Chimera, che rendono di più al buio. Riconsegna dell'auto all'aeroporto o in città, e la sera a Kaleiçi: la Porta di Adriano, lo Yivli Minare e le case ottomane fino al porto antico. L'ultimo giorno il museo archeologico è chiuso per ricostruzione dal luglio 2025, quindi la mattina è per le cascate di Düden che cadono in mare, o per Perge o Aspendos con più tempo. Poi l'aeroporto, con voli diretti per l'Italia in stagione o via Istanbul.",
      tratte: [
        { da: 'Kaş', a: 'Myra (Demre)', km: 45, minuti: 42 },
        { da: 'Myra', a: 'Olympos', km: 74, minuti: 71 },
        { da: 'Olympos', a: 'Antalya, Kaleiçi', km: 82, minuti: 78, nelMioViaggio: 'Kaş-Antalya circa 3,5 ore' },
        { da: 'Kaleiçi', a: 'Cascate di Düden inferiori', km: 9, minuti: 13 },
        { da: 'Antalya, centro', a: 'Aeroporto di Antalya (AYT)', km: 17, minuti: 25, nelMioViaggio: '20-30 minuti' },
      ],
      luoghi: [
        { nome: 'Myra e chiesa di San Nicola', indirizzo: 'Demre, Antalya', orari: '8.30-19 da aprile a ottobre, 8.30-17.30 da novembre a marzo', biglietto: 'Myra 13 €, chiesa di San Nicola 17 €', web: 'turkishmuseums.com', gps: [36.2592, 29.9853], fonti: ['tm-myra', 'coord'] },
        { nome: 'Olympos e Chimera', indirizzo: 'Olympos e Çıralı, Kumluca', biglietto: 'Olympos 10 €', nota: 'Alla Chimera circa mezz\'ora di salita da Çıralı: scarpe chiuse e torcia.', fonti: [] },
        { nome: 'Kaleiçi e Porta di Adriano', indirizzo: 'Centro storico di Antalya', biglietto: 'Libero', gps: [36.8853, 30.7083], fonti: ['coord'] },
        { nome: 'Museo archeologico di Antalya', indirizzo: 'Konyaaltı Cd., Antalya', gps: [36.8856, 30.6797], nota: 'Chiuso per ricostruzione dal luglio 2025; a fine 2026 non risultava riaperto: controllare su muze.gov.tr.', fonti: ['muze', 'coord'] },
        { nome: 'Cascate di Düden inferiori', indirizzo: 'Lara, Antalya', gps: [36.851, 30.7835], fonti: ['coord'] },
        { nome: 'Aspendos', indirizzo: 'Serik, Antalya', orari: '8-19 in estate, 8-17 da novembre ad aprile', biglietto: '15 €', web: 'turkishmuseums.com', gps: [36.9389, 31.1722], fonti: ['tm-aspendos', 'coord'] },
      ],
      mangiare: [
        { nome: 'Locali di Kaleiçi e del porto', cosa: 'Piyaz, l\'insalata di fagioli con tahina di Antalya, şiş köfte', indirizzo: 'Kaleiçi', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato. In alta stagione prenotare la cena.", fonti: [] },
      ],
      dormire: 'Antalya, una notte in una casa ottomana restaurata di Kaleiçi: 60-130 € (indicativo).',
      nota: "Alla riconsegna controllare il pieno e l'addebito HGS. In alta stagione l'aeroporto è affollato: arrivare 2,5-3 ore prima.",
      costiNoti: ['Myra 13 €, San Nicola 17 €', 'Aspendos 15 €'],
    },
  ],
  mappa: {
    percorso: ['Istanbul', 'Göreme', 'Pamukkale', 'Afrodisia', 'Selçuk', 'Fethiye', 'Kaş', 'Antalya'],
    legenda: 'Linea piena: volo Istanbul-Cappadocia, bus notturno per Pamukkale, poi auto da Denizli ad Antalya lungo Egeo e costa licia.',
    notaTempi: "Tempi su strada stimati senza traffico (OSRM su OpenStreetMap). Volo e traghetto in linea d'aria con i tempi del viaggio. Il bus notturno Göreme-Pamukkale impiega 9-10 ore.",
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  pass: {
    nome: 'Museum Pass',
    titolo: 'Museum Pass: conviene?',
    occhiello: 'Il conto prima di partire',
    regola:
      "Il Museum Pass Istanbul costa intorno alle 6.500 TL (circa 118 € al cambio del 2 dicembre 2026) e vale 5 giorni dal primo ingresso: comprende Topkapı con harem, i Musei Archeologici, il museo «storia ed esperienza» di Santa Sofia, Chora e il museo dei mosaici. Non comprende Santa Sofia (gallerie), la Cisterna Basilica e la torre di Galata. Il Museum Pass Cappadocia costa intorno ai 65 € per 3 giorni.",
    scenari: [
      { situazione: 'Fai l\'itinerario così com\'è (Topkapı, Santa Sofia, Cisterna, Galata)', scelta: 'Biglietti singoli: del pass useresti solo Topkapı' },
      { situazione: 'Aggiungi Musei Archeologici, Chora e museo dei mosaici', scelta: 'Il pass comincia a convenire: confronta i prezzi su muze.gov.tr' },
      { situazione: 'In Cappadocia vedi Göreme, Chiesa Oscura e Derinkuyu', scelta: 'Biglietti singoli (39 €) contro circa 65 € del pass' },
      { situazione: 'In Cappadocia aggiungi Kaymaklı, Zelve e altri musei', scelta: 'Fai il conto: con 4-5 siti il pass si avvicina' },
    ],
    calcolo: [
      { voce: 'Topkapı con harem', senzaPass: 50, conPass: 0 },
      { voce: 'Museum Pass Istanbul', senzaPass: 0, conPass: 118 },
      { voce: 'Museo all\'aperto di Göreme', senzaPass: 20, conPass: 0 },
      { voce: 'Chiesa Oscura', senzaPass: 6, conPass: 0 },
      { voce: 'Derinkuyu', senzaPass: 13, conPass: 0 },
      { voce: 'Museum Pass Cappadocia', senzaPass: 0, conPass: 65 },
    ],
    calcoloTitolo: 'Il conto su questo itinerario (€)',
    esito: "Sull'itinerario base i biglietti singoli costano 89 €, i due pass 183 €. Il pass conviene solo se aggiungi parecchi musei; prezzi dei pass da guide 2026, da ricontrollare sul sito ufficiale.",
    fonti: ['muze', 'topkapi', 'muze-goreme', 'cambio'],
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: "Passaporto, oppure CIE valida per l'espatrio per chi arriva in aereo o in nave, integri e con almeno 5 mesi di validità residua. Il passaporto deve avere almeno una pagina libera per i timbri. Con documenti non conformi l'ingresso viene rifiutato.", fonti: ['vs-tur'] },
        { voce: 'Visto', valore: 'Non serve per turismo fino a 90 giorni su 180.', fonti: ['vs-tur'] },
        { voce: 'Timbri', valore: "Controllare il timbro d'ingresso e d'uscita. Chi va in un'isola greca (Kastellorizo da Kaş) e torna senza timbro risulta entrato illegalmente: espulsione e divieto di rientro.", fonti: ['vs-tur'] },
        { voce: 'EES ed ETIAS', valore: "Non riguardano l'ingresso in Turchia. Al rientro in Italia gli italiani non fanno la registrazione biometrica EES; ETIAS non è ancora attivo." },
        { voce: 'Dogana', valore: "Vietato comprare fuori dai circuiti ufficiali coralli, pesci fossili e oggetti antichi: ammende pesanti.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Soldi, telefono, corrente, ora',
      righe: [
        { voce: 'Valuta', valore: "Lira turca (TRY). Il 2 dicembre 2026 1 € valeva 55,22 TRY. Inflazione alta: i prezzi in lire cambiano di mese in mese. Musei statali, mongolfiere e molti hotel sono quotati in euro.", fonti: ['cambio', 'vs-tur'] },
        { voce: 'Pagamenti', valore: "Carte quasi ovunque. Al POS scegliere sempre di pagare in lire, non in euro. Contanti per mercati, dolmuş, mance e bagni pubblici." },
        { voce: 'Mance', valore: '5-10 % al ristorante se il servizio non è incluso; qualche decina di lire per facchini e hammam.' },
        { voce: 'SIM', valore: "Si compra con il passaporto; i telefoni stranieri con SIM turca vanno registrati per non essere bloccati. Le eSIM turistiche evitano il problema. Fuori dall'UE: niente roaming «come a casa».", fonti: ['vs-tur'] },
        { voce: 'Corrente', valore: '230 V, prese C e F: le spine italiane a due poli entrano, le tripolari in linea no.' },
        { voce: 'Fuso', valore: "UTC+3 tutto l'anno, senza ora legale: 2 ore avanti all'Italia d'inverno, 1 ora dal 28 marzo 2027.", fonti: ['vs-tur'] },
        { voce: 'Prefissi', valore: 'Dall\'Italia +90; per l\'Italia 0039.', fonti: ['vs-tur'] },
        { voce: 'Clima', valore: "Maggio-giugno e settembre-ottobre i mesi migliori. Luglio-agosto oltre 35 °C a Pamukkale e Selçuk, costa affollata. D'inverno Cappadocia innevata, più mongolfiere annullate e costa spenta. Ramadan 2027 indicativamente dall'8 febbraio al 9 marzo; le feste del Bayram riempiono bus e voli." },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Istanbul', valore: "Istanbulkart per tram T1, metro, funicolari e traghetti, vale per più persone. Taxi solo con app (BiTaksi o Uber) e tassametro acceso." },
        { voce: 'Voli e bus', valore: 'I voli interni sono il mezzo più efficiente; le grandi compagnie di pullman danno un buon servizio, i treni meno.', fonti: ['vs-tur'] },
        { voce: 'Patente e noleggio', valore: "Vale la patente italiana. Le assicurazioni locali dei noleggi hanno massimali molto bassi: chiedere una copertura più alta. Supplemento per la sola andata Denizli-Antalya (indicativamente 50-150 €); dispositivo HGS per i pedaggi di solito incluso.", fonti: ['vs-tur'] },
        { voce: 'Regole', valore: "Alcol: limite 0,5 g/l. Autostrade a pagamento. In caso di incidente è obbligatorio aspettare la polizia. Chi non paga subito una multa può vedersi sequestrare l'auto; per eccesso di velocità o alcol ritiro della patente.", fonti: ['vs-tur'] },
        { voce: 'Strade', valore: "Incidenti frequenti d'estate e guida imprudente; di notte nelle zone rurali mezzi agricoli senza luci. Niente guida notturna sulle strade di montagna della costa.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        { voce: 'Assicurazione', valore: "La tessera sanitaria europea non vale. Le cure si pagano e possono costare molto: polizza con spese mediche e rimpatrio. Le cliniche private sono di livello migliore degli ospedali pubblici.", fonti: ['vs-tur'] },
        { voce: 'Acqua e cibo', valore: "L'acqua del rubinetto non è potabile. Evitare carne macinata e insalate già confezionate.", fonti: ['vs-tur'] },
        { voce: 'Animali', valore: "Cani randagi ovunque: non avvicinarsi. In caso di morso subito in ospedale per la profilassi antirabbica.", fonti: ['vs-tur'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio per chi arriva dall\'Italia. Repellente per le zanzare sull\'Egeo.', fonti: ['vs-tur'] },
        { voce: 'Numeri sanitari', valore: 'Emergenze 112 (anche in inglese), reclami 184.', fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Sicurezza e truffe',
      righe: [
        { voce: 'Generale', valore: "Criminalità bassa, ma serve attenzione nelle zone turistiche, soprattutto a Istanbul. Rischio terrorismo: cautela nei luoghi affollati, evitare manifestazioni. Sconsigliate le aree al confine con Siria, Iraq e Iran e le province del sud-est, lontane da questo itinerario.", fonti: ['vs-tur'] },
        { voce: 'Il bar', valore: "A Taksim e Sultanahmet uno sconosciuto simpatico invita a bere, e il conto arriva a centinaia di euro. Non si accetta.", fonti: ['vs-tur'] },
        { voce: 'Altre truffe', valore: "Il lustrascarpe che fa cadere la spazzola; i taxi con tassametro spento o lo scambio di banconote (200 per 20 lire); l'«amico» che accompagna in un negozio di tappeti; ristoranti senza prezzi." },
        { voce: 'Attività', valore: "Mongolfiera, quad, fuoristrada, parapendio: controllare licenza e assicurazione dell'operatore e il meteo.", fonti: ['vs-tur'] },
        { voce: 'Leggi', valore: "Rispetto per bandiera, Atatürk e capo dello Stato; attenzione ai post sui social. Niente foto a zone militari. Droghe: da 1 a 2 anni anche per modiche quantità. Tenere sempre con sé il documento.", fonti: ['vs-tur'] },
        { voce: 'Natura', valore: "Tutto il paese è a forte rischio sismico; d'estate incendi sulle coste egea e mediterranea.", fonti: ['vs-tur'] },
        { voce: 'Registrati', valore: "Su dovesiamonelmondo.it o con l'app Viaggiare Sicuri.", fonti: ['vs-tur'] },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Moschee', valore: "Scarpe tolte e portate in un sacchetto, spalle e gambe coperte, foulard per le donne (si trova in prestito). Fuori dagli orari di preghiera." },
        { voce: 'Ramadan', valore: 'Durante il digiuno evitare di mangiare e bere in modo vistoso per strada.' },
        { voce: '10 giorni', valore: 'Istanbul, Cappadocia, volo Kayseri-Izmir, Efeso e Pamukkale, rientro da Izmir o Denizli. Niente mare.' },
        { voce: 'Al contrario', valore: "Arrivo ad Antalya con un volo diretto e fine a Istanbul: ideale a settembre-ottobre." },
        { voce: 'In caicco', valore: 'Al posto dei giorni 12-14, 3-4 notti in caicco tra Fethiye e Olympos.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Numero unico di emergenza e ambulanza', valore: '112', fonti: ['vs-tur'] },
      { voce: 'Polizia', valore: '155', fonti: ['vs-tur'] },
      { voce: 'Polizia turistica Istanbul', valore: '+90 212 528 53 69 · +90 212 527 45 03', fonti: ['vs-tur'] },
      { voce: 'Polizia turistica Antalya', valore: '+90 242 243 04 86', fonti: ['vs-tur'] },
      { voce: 'Polizia turistica Izmir', valore: '+90 232 417 37 85', fonti: ['vs-tur'] },
      { voce: 'Reclami sanitari', valore: '184', fonti: ['vs-tur'] },
    ],
    ambasciata: [
      { nome: 'Consolato Generale d\'Italia a Istanbul', cosa: 'Istanbul e costa del Mar Nero', indirizzo: 'Tom Tom Kaptan Sokak 5, 34433 Beyoğlu, Istanbul', telefono: '+90 212 243 1024 · +90 212 243 1025 · emergenze fuori orario +90 555 458 5844 (italiano) · consolatogenerale.istanbul@esteri.it', web: 'consistanbul.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
      { nome: 'Consolato d\'Italia a Izmir', cosa: 'Izmir, costa egea e mediterranea e Cappadocia: copre Pamukkale, Efeso, la costa licia e Antalya', indirizzo: 'Heris Tower, Akdeniz Mah., Fethi Bey Cd. 55, 35210 Konak, Izmir', telefono: '+90 232 463 6676 · emergenze fuori orario +90 532 677 3273 · consolato.izmir@esteri.it', web: 'consizmir.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
      { nome: 'Ambasciata d\'Italia ad Ankara', cosa: 'Ankara e sud-est', indirizzo: 'Atatürk Bulvarı 118, 06680 Kavaklıdere, Ankara', telefono: '+90 312 457 4200 · emergenze fuori orario +90 532 374 8177 · ambasciata.ankara@esteri.it', web: 'ambankara.esteri.it', stato: 'ufficiale', fonti: ['vs-tur'] },
    ],
    ospedali: [
      { nome: 'American Hospital (Amerikan Hastanesi)', cosa: 'Istanbul, privato, personale che parla inglese', indirizzo: 'Güzelbahçe Sokak 20, Nişantaşı, Şişli', telefono: '+90 212 311 2190', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Balıklı Rum Hastanesi', cosa: 'Istanbul, privato, personale che parla inglese', telefono: '+90 212 664 2190', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Egemed Hospital', cosa: 'Provincia di Aydın, anche Kuşadası, vicino a Selçuk; privato', telefono: '444 1081', stato: 'non-provato', fonti: ['ukgov-tur'] },
      { nome: 'Lokman Hekim Hospital', cosa: 'Fethiye, privato', telefono: '+90 256 612 6400', stato: 'non-provato', avviso: 'Numero come riportato dall\'elenco britannico: il prefisso 256 è di Aydın, non di Muğla. Da ricontrollare.', fonti: ['ukgov-tur'] },
      { nome: 'Anadolu Hastaneleri', cosa: 'Antalya, privato, più sedi', telefono: '444 91 12', stato: 'non-provato', fonti: ['ukgov-tur'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Siti ufficiali',
      voci: [
        { nome: 'Musei statali turchi', cosa: 'Orari e biglietti di Efeso, Pamukkale, Göreme, Derinkuyu, Galata, Museum Pass', web: 'muze.gov.tr', stato: 'ufficiale', fonti: ['muze'] },
        { nome: 'Palazzi nazionali', cosa: 'Topkapı e Dolmabahçe', web: 'millisaraylar.gov.tr', stato: 'ufficiale', fonti: ['topkapi'] },
        { nome: 'Moschea Blu', cosa: 'Orari di visita', web: 'sultanahmetcami.org', stato: 'ufficiale', fonti: [] },
        { nome: 'AFAD', cosa: 'Terremoti ed emergenze', web: 'deprem.gov.tr', stato: 'ufficiale', fonti: ['vs-tur'] },
        { nome: 'TTOK, Touring e Automobile Club di Turchia', cosa: 'Assistenza lun-ven 8.30-17', telefono: '+90 212 282 8140', web: 'turing.org.tr', stato: 'ufficiale', fonti: ['vs-tur'] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Havaist', cosa: 'Bus dall\'aeroporto di Istanbul a Sultanahmet e Taksim', stato: 'non-provato', fonti: [] },
        { nome: 'Şehir Hatları', cosa: 'Traghetti pubblici di Istanbul, compreso il lungo del Bosforo', stato: 'non-provato', fonti: [] },
        { nome: 'BiTaksi', cosa: 'App per i taxi gialli di Istanbul', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Istanbul e ritorno da Antalya' },
      { voce: 'Musei e siti', costo: '280-380 € a persona', nota: 'Santa Sofia, Topkapı, Cisterna, Galata, Göreme, Derinkuyu, Pamukkale, Afrodisia, Efeso con case a terrazza, siti della costa' },
      { voce: 'Mongolfiera', costo: '150-350 €', nota: 'indicativo' },
      { voce: 'Volo interno e bus notturno', costo: '60-125 €', nota: 'indicativo' },
      { voce: 'Auto 8 giorni con sola andata, carburante e pedaggi', costo: '200-350 € a testa in due', nota: 'indicativo; benzina 1,1-1,3 € al litro' },
      { voce: 'Alloggi', costo: '70-150 € a notte a camera' },
      { voce: 'Pasti', costo: '25-45 € al giorno' },
      { voce: 'Barche e attività sulla costa', costo: '60-200 €', nota: 'parapendio escluso' },
    ],
    nota: "Ordine di grandezza: 2.000-3.000 € a persona in due, voli internazionali esclusi. Le cifre indicative vengono dal viaggio (ottobre 2026) e vanno ricontrollate: con l'inflazione i prezzi in lire salgono ogni mese.",
    cambio: '1 € = 55,22 TRY (BCE, 2 dicembre 2026). Per 1.000 TL conta circa 18 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con 5 mesi di validità e una pagina libera (o CIE integra)', 'Patente italiana', 'Carta di credito del guidatore', 'Polizza sanitaria con rimpatrio', 'Prenotazione della mongolfiera e del bus notturno'] },
    { gruppo: 'Vestiti', voci: ['Foulard e abiti coprenti per le moschee', 'Giacca per l\'alba in Cappadocia', 'Scarpe comode e scarpe da trekking per la Via Licia', 'Scarpe da scoglio per Saklıkent', 'Costume, cappello e maglietta a maniche lunghe per le barche'] },
    { gruppo: 'Utili', voci: ['Sacchetto per le scarpe (moschee, terrazze di Pamukkale)', 'Frontale per la Chimera e le valli al tramonto', 'Felpa per il bus notturno', 'Crema solare e occhiali da sole'] },
    { gruppo: 'Salute', voci: ['Farmaci personali', 'Antidiarroico', 'Repellente', 'Borraccia filtrante o acqua in bottiglia'] },
  ],
  lingua: {
    nome: 'Turco',
    pronuncia: "Si legge come si scrive. «c» è la «g» di «gelato», «ç» la «c» di «ciao», «ş» la «sc» di «scena», «ğ» non si pronuncia e allunga la vocale prima, «ı» senza puntino è una «i» chiusa e sorda, «ö» e «ü» come in tedesco, «j» come la «j» francese. Nelle zone turistiche si parla inglese.",
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Ciao · salve', loc: 'mèr-ha-ba', scritto: 'Merhaba' },
        { it: 'Buongiorno', loc: 'gü-nai-dìn', scritto: 'Günaydın' },
        { it: 'Grazie', loc: 'te-shek-kǜr e-de-rìm', scritto: 'Teşekkür ederim' },
        { it: 'Grazie (informale)', loc: 'sa-ol', scritto: 'Sağ ol' },
        { it: 'Per favore', loc: 'lǜt-fen', scritto: 'Lütfen' },
        { it: 'Mi scusi', loc: 'af-fe-dèr-si-nis', scritto: 'Affedersiniz' },
        { it: 'Sì · No', loc: 'e-vèt · ha-yìr', scritto: 'Evet · Hayır' },
        { it: 'Arrivederci (detto da chi parte)', loc: 'ho-scia-kàl', scritto: 'Hoşça kal' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: 'Quanto costa?', loc: 'ne ka-dàr?', scritto: 'Ne kadar?' },
        { it: 'Troppo caro', loc: 'chok pa-ha-lì', scritto: 'Çok pahalı' },
        { it: 'Dov\'è…?', loc: '… ne-rè-de?', scritto: '… nerede?' },
        { it: 'Il bagno', loc: 'tu-va-lèt', scritto: 'Tuvalet' },
        { it: 'Accenda il tassametro, per favore', loc: 'tak-si-mè-tre-yi a-chìn lǜt-fen', scritto: 'Taksimetreyi açın lütfen' },
        { it: 'Non capisco', loc: 'an-la-ma-dìm', scritto: 'Anlamadım' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'he-sàp lǜt-fen', scritto: 'Hesap lütfen' },
        { it: 'Acqua', loc: 'sù', scritto: 'Su' },
        { it: 'Tè', loc: 'chai', scritto: 'Çay' },
        { it: 'Non piccante', loc: 'a-cì-siz', scritto: 'Acısız' },
        { it: 'Buonissimo', loc: 'chok ghü-zel', scritto: 'Çok güzel' },
        { it: 'Salute!', loc: 'sce-re-fe!', scritto: 'Şerefe!' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'im-dàt!', scritto: 'İmdat!' },
        { it: 'Polizia', loc: 'po-lìs', scritto: 'Polis' },
        { it: 'Ospedale', loc: 'has-ta-nè', scritto: 'Hastane' },
        { it: 'Mi serve un medico', loc: 'dok-to-ra i-hti-ya-cìm var', scritto: 'Doktora ihtiyacım var' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'bir', scritto: 'bir' },
    { it: '2', loc: 'iki', scritto: 'iki' },
    { it: '3', loc: 'ǜch', scritto: 'üç' },
    { it: '4', loc: 'dört', scritto: 'dört' },
    { it: '5', loc: 'besc', scritto: 'beş' },
    { it: '10', loc: 'on', scritto: 'on' },
    { it: '20', loc: 'yir-mì', scritto: 'yirmi' },
    { it: '50', loc: 'el-lì', scritto: 'elli' },
    { it: '100', loc: 'yüz', scritto: 'yüz' },
    { it: '1.000', loc: 'bin', scritto: 'bin' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Turchia in 16 giorni', path: '/viaggi/turchia-itinerario' },
    { titolo: 'Turchia, la scheda', path: '/destinazioni/turchia' },
    { titolo: 'Istanbul', path: '/destinazioni/turchia/istanbul' },
    { titolo: 'Cappadocia', path: '/destinazioni/turchia/cappadocia' },
    { titolo: 'Efeso, Selçuk e Şirince', path: '/destinazioni/turchia/efeso' },
    { titolo: 'Costa licia', path: '/destinazioni/turchia/costa-licia' },
  ],
  nonVerificato: [
    'Cisterna Basilica: prezzi in lire da fonti non ufficiali concordi; gestione contesa dopo il passaggio alle Fondazioni del 2 giugno 2026',
    'Museum Pass Istanbul (circa 6.500 TL) e Museum Pass Cappadocia (circa 65 €): da guide recenti, non dal sito ufficiale',
    'Chiesa Oscura di Göreme: non è chiaro se nel 2026 abbia ancora un biglietto separato',
    'Piscina antica di Pamukkale: prezzo in lire non trovato su fonte ufficiale',
    'Traghetto lungo del Bosforo: orario 10.35/15 e prezzo (circa 320 TL A/R) da fonti secondarie; il sito dell\'operatore blocca le verifiche automatiche',
    'Mongolfiera, volo interno, bus notturno, transfer, taxi dall\'aeroporto, Havaist, noleggio con sola andata e benzina: cifre indicative del viaggio',
    'Afrodisia (12 €) e Olympos (10 €): dalle schede del sito, non ricontrollati sulla fonte ufficiale il 2/12',
    'Riapertura del museo archeologico di Antalya: annunciata entro fine 2026, nessuna data',
    'Ospedali pubblici e privati in Cappadocia, a Denizli/Pamukkale e a Kaş: l\'elenco britannico non ne riporta; numero di Lokman Hekim a Fethiye con prefisso dubbio',
    'Coordinate controllate sulle schede del sito: Nominatim non rispondeva il 2 dicembre 2026',
    'Nomi di alloggi, ristoranti, operatori di mongolfiera e noleggiatori: il viaggio non li riporta',
  ],
  consultate: 'Consultate il 2 dicembre 2026. I prezzi dei musei statali salgono ogni anno e quelli in lire ogni mese: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs-tur', titolo: 'Viaggiare Sicuri (Farnesina), scheda Turchia (agg. 21/10/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/TUR.json' },
    { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/TRY 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=TRY' },
    { id: 'muze', titolo: 'Musei statali turchi (muze.gov.tr)', url: 'https://muze.gov.tr/' },
    { id: 'muze-efeso', titolo: 'muze.gov.tr, Efeso', url: 'https://muze.gov.tr/muze-detay?SectionId=EFS01&DistId=EFS' },
    { id: 'muze-pamukkale', titolo: 'muze.gov.tr, Hierapolis-Pamukkale', url: 'https://muze.gov.tr/muze-detay?SectionId=PMK01&DistId=PMK' },
    { id: 'muze-goreme', titolo: 'muze.gov.tr, museo all\'aperto di Göreme', url: 'https://muze.gov.tr/muze-detay?SectionId=GRM01&DistId=GRM' },
    { id: 'topkapi', titolo: 'Palazzi nazionali, Topkapı', url: 'https://www.millisaraylar.gov.tr/en/palaces/topkapi-palace' },
    { id: 'tm-aminta', titolo: 'Turkish Museums, tomba di Aminta', url: 'https://www.turkishmuseums.com/museum/detail/2177-mugla-amynthas-archaeological-site/2177/4' },
    { id: 'tm-kayakoy', titolo: 'Turkish Museums, Kayaköy', url: 'https://www.turkishmuseums.com/museum/detail/2187-mugla-kayakoy-archaeological-site/2187/4' },
    { id: 'tm-patara', titolo: 'Turkish Museums, Patara', url: 'https://www.turkishmuseums.com/museum/detail/1968-antalya-patara/1968/4' },
    { id: 'tm-simena', titolo: 'Turkish Museums, Simena', url: 'https://www.turkishmuseums.com/museum/detail/1972-antalya-simena-archeological-site/1972/4' },
    { id: 'tm-myra', titolo: 'Turkish Museums, Myra', url: 'https://www.turkishmuseums.com/museum/detail/1966-antalya-myra-archaeological-site/1966/4' },
    { id: 'tm-aspendos', titolo: 'Turkish Museums, Aspendos', url: 'https://www.turkishmuseums.com/museum/detail/1963-antalya-aspendos-archaeological-site/1963/4' },
    { id: 'ukgov-tur', titolo: 'Governo britannico, strutture sanitarie in Turchia (agg. 26/6/2024)', url: 'https://www.gov.uk/government/publications/turkey-list-of-medical-practitioners/list-of-medical-facilities-in-turkey' },
    { id: 'coord', titolo: 'Coordinate: schede destinazioni del sito, dati OpenStreetMap', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap', url: 'https://router.project-osrm.org' },
  ],
}
