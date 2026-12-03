import type { Guida } from './types'

/**
 * Guida PDF «Montenegro in 10 giorni». Il racconto viene da
 * src/content/viaggi/70-montenegro-itinerario.md. Il viaggio è di Rick (confermato),
 * ma il testo è in voce di guida e i ricordi del diario non sono ancora annotati:
 * qui le giornate restano in forma impersonale.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, registrazione, tassa di soggiorno, guida, frontiere, sanità, emergenze e
 *   ambasciata: Viaggiare Sicuri, scheda Montenegro (agg. 21/8/2026).
 * - Parchi nazionali: listini ufficiali su nparkovi.me (Durmitor, Skadar, Lovćen).
 * - Mausoleo di Njegoš, musei di Cetinje e Njeguši: Museo nazionale (narodnimuzej.me).
 * - Ospedali: Ministero degli Esteri ceco (KCCG) ed elenco del governo britannico (agg. 23/6/2025).
 * Prezzi delle mura di Kotor, del traghetto di Kamenari, delle barche e del rafting: solo
 * fonti non ufficiali, segnati come indicativi e ripresi in `nonVerificato`.
 *
 * Distanze su strada: OSRM su OpenStreetMap, traffico libero. Coordinate: schede
 * destinazioni del sito (dati OpenStreetMap); Nominatim non rispondeva il giorno della verifica.
 */

export const guidaMontenegroItinerario: Guida = {
  slug: 'montenegro-itinerario',
  tripSlug: 'montenegro-itinerario',
  paese: 'Montenegro',
  titolo: 'Montenegro',
  sottotitolo: "Dieci giorni in auto dalle Bocche di Cattaro al Durmitor: Kotor, Perast, il Lovćen, Budva, il lago di Scutari, Ostrog e il canyon del Tara.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il Montenegro è grande più o meno come l'Abruzzo, e in dieci giorni si attraversa dal mare alle montagne senza mai guidare più di tre ore di fila. Questo giro parte dalle Bocche di Cattaro, sale sul Lovćen, scende sulla riviera di Budva, passa dal lago di Scutari e dal monastero di Ostrog e finisce tra i laghi del Durmitor e il canyon del Tara, con il volo di rientro da Podgorica.",
    "Qui ci sono le tratte con chilometri e tempi, i luoghi con orari, biglietti e coordinate, le regole di guida e di frontiera, la registrazione degli ospiti e la tassa di soggiorno, i numeri di emergenza, l'ambasciata e gli ospedali.",
    "Il Montenegro usa l'euro ma non è nell'Unione europea né nell'area Schengen: il roaming non vale come in Italia e la tessera sanitaria europea non copre. Regole e prezzi sono stati ricontrollati il 2 dicembre 2026; dove una cifra non ha una fonte ufficiale lo diciamo.",
  ],
  cosaInPiu: [
    "Una scheda per ogni tappa con chilometri, tempi di guida, coordinate GPS e un QR verso la pagina del sito",
    "Passaporto o CIE: con la carta d'identità si resta al massimo 30 giorni. Registrazione degli ospiti, tassa di soggiorno e multe",
    "I listini ufficiali 2026 dei parchi nazionali: Lovćen 3 €, Skadar 5 €, Durmitor 5 €, con parcheggi, barche e giri organizzati",
    "Frontiera croata: niente registrazione EES per gli italiani, ma code d'estate da 4 a 7 ore",
    "Auto a noleggio: carta verde, libretto originale, dotazioni obbligatorie e cosa succede in caso di incidente",
    "Ambasciata a Podgorica con il cellulare di emergenza, ospedali e numeri utili",
    "Frasario montenegrino con la pronuncia",
  ],
  tappe: [
    { nome: 'Kotor', gps: [42.4247, 18.7712], giorno: 'G1-G3', etichetta: 'sinistra' },
    { nome: 'Perast', gps: [42.4869, 18.6992], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Cetinje · Lovćen', gps: [42.3894, 18.9247], giorno: 'G4', etichetta: 'destra' },
    { nome: 'Budva · Petrovac', gps: [42.2783, 18.838], giorno: 'G5', etichetta: 'sotto' },
    { nome: 'Virpazar · Scutari', gps: [42.2444, 19.0903], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Ostrog', gps: [42.675, 19.0292], giorno: 'G7', etichetta: 'sinistra' },
    { nome: 'Žabljak · Durmitor', gps: [43.1544, 19.1233], giorno: 'G7-G8', etichetta: 'sinistra' },
    { nome: 'Ponte sul Tara', gps: [43.1504, 19.2952], giorno: 'G9', etichetta: 'destra' },
    { nome: 'Podgorica', gps: [42.4411, 19.2636], giorno: 'G9-G10', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Kotor: la città vecchia e le mura',
      paginaSito: '/destinazioni/montenegro/bocche-di-cattaro',
      racconto:
        "Si atterra a Tivat, a dieci minuti da Kotor, o a Podgorica, a un'ora e mezza, e si ritira l'auto in aeroporto. La prima sera è per la città vecchia, chiusa tra le mura veneziane: si entra dalla Porta Marina e si gira senza mappa fino alla cattedrale di San Trifone, quando le navi da crociera sono ripartite. Il secondo giorno si sale alle mura e alla fortezza di San Giovanni al mattino presto, prima del caldo: circa 1.350 gradini e 260 metri di dislivello, senza ombra. In tarda mattinata le chiese di San Luca e San Nicola, le piazze dell'Arma e della Farina, il Museo marittimo; il pomeriggio al mare a Dobrota, tra i palazzi dei capitani di nave.",
      tratte: [
        { da: 'Aeroporto di Tivat (TIV)', a: 'Kotor', km: 7, minuti: 9, nelMioViaggio: 'circa 15 minuti' },
        { da: 'Aeroporto di Podgorica (TGD)', a: 'Kotor', km: 75, minuti: 95, nelMioViaggio: 'circa 1 ora e mezza' },
      ],
      luoghi: [
        { nome: 'Città vecchia di Kotor', indirizzo: 'Ingresso principale dalla Porta Marina (Morska vrata), Kotor', orari: 'Sempre accessibile', biglietto: 'Ingresso libero', gps: [42.4249, 18.7698], nota: "Patrimonio UNESCO. Nei giorni con più sbarchi di crociera i vicoli si riempiono a metà giornata: meglio la mattina presto o dopo le 18.", fonti: ['coord'] },
        { nome: 'Mura e fortezza di San Giovanni', indirizzo: 'Salita dalla città vecchia di Kotor', orari: 'In stagione indicativamente 8-20 (aprile-ottobre)', biglietto: 'Circa 15 € in stagione, in contanti', gps: [42.4236, 18.7719], nota: "Entrare solo dagli ingressi ufficiali: nel 2026 il comune ha chiuso i varchi non ufficiali nelle mura. Scarpe chiuse e acqua. Prezzo e orari da guide 2026, non da un listino ufficiale.", fonti: ['coord'] },
        { nome: 'Cattedrale di San Trifone', indirizzo: 'Trg Svetog Tripuna, città vecchia di Kotor', biglietto: 'Circa 4 €, in contanti', gps: [42.4243, 18.7714], nota: "Consacrata nel 1166. Al piano superiore il tesoro con i reliquiari.", fonti: ['coord'] },
        { nome: 'San Luca e San Nicola', indirizzo: 'Trg Svetog Luke, città vecchia di Kotor', biglietto: 'Ingresso libero', gps: [42.4255, 18.7712], fonti: ['coord'] },
        { nome: 'Dobrota', indirizzo: 'Riva nord della baia, a piedi dalla città vecchia', gps: [42.4542, 18.7683], nota: "Palazzi dei capitani del Settecento, piccole spiagge e pontili.", fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Konobe della città vecchia e del lungomare di Dobrota', cosa: "Pesce alla griglia, risotto nero, cozze delle Bocche alla buzara, vino rosso vranac. Il pesce si paga spesso al chilo: chiedere peso e prezzo prima di ordinare.", indirizzo: 'Kotor e Dobrota', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: "Kotor per due notti, anzi tre con il giro delle Bocche: in città vecchia per l'atmosfera ma senza auto e con il rumore dei locali d'estate, a Dobrota, Muo o Prčanj per la tranquillità e il parcheggio. Indicativamente 40-70 € la doppia in fascia economica, 80-150 € in fascia media.",
      nota: "I parcheggi intorno alle mura sono cari e pieni d'estate. Controllare il calendario delle navi da crociera sul sito del porto di Kotor prima di fissare i giorni di Kotor e Perast.",
      costiNoti: ['Mura e fortezza: circa 15 € in stagione, contanti', 'Cattedrale di San Trifone: circa 4 €', 'Taxi Tivat-Kotor: circa 15-20 €; Podgorica-Kotor 60-80 € (indicativi, dal viaggio)'],
    },
    {
      numero: 3,
      titolo: 'Perast, la Madonna dello Scarpello e il giro delle Bocche',
      paginaSito: '/destinazioni/montenegro/bocche-di-cattaro',
      racconto:
        "Dodici chilometri lungo la riva fino a Perast, un paese barocco di una sola strada costruito dalle famiglie di capitani al servizio di Venezia. Davanti ci sono due isolotti: San Giorgio, con il monastero tra i cipressi, che si guarda dalla barca, e la Madonna dello Scarpello, l'isola artificiale fatta gettando in mare pietre e scafi affondati, con la chiesa piena di ex voto di marinai. Le barche partono dal lungomare. Nel pomeriggio si continua in auto: i mosaici romani di Risan, il passaggio stretto di Verige e il traghetto di Kamenari-Lepetane, cinque minuti di traversata, fino a Tivat e Porto Montenegro. Rientro a Kotor dall'altra sponda.",
      tratte: [
        { da: 'Kotor', a: 'Perast', km: 14, minuti: 22 },
        { da: 'Perast', a: 'Risan', km: 4, minuti: 6 },
        { da: 'Risan', a: 'Kamenari (traghetto)', km: 13, minuti: 23 },
        { da: 'Kamenari', a: 'Lepetane', km: 1, minuti: 5, mezzo: 'traghetto (linea d\'aria)', nelMioViaggio: 'circa 5 minuti di traversata' },
        { da: 'Lepetane', a: 'Tivat', km: 5, minuti: 7 },
        { da: 'Tivat', a: 'Kotor', km: 12, minuti: 17 },
      ],
      luoghi: [
        { nome: 'Perast', indirizzo: 'Perast, Kotor', gps: [42.4869, 18.6992], nota: "L'auto si lascia nei parcheggi all'ingresso del paese.", fonti: ['coord'] },
        { nome: 'Madonna dello Scarpello (Gospa od Škrpjela)', indirizzo: 'Isolotto davanti a Perast', biglietto: 'Barca circa 5 € andata e ritorno; piccola offerta per il museo della chiesa', gps: [42.4867, 18.6889], nota: "Fissare il prezzo della barca prima di salire, andata e ritorno insieme. Ogni 22 luglio la Fašinada porta altre pietre all'isola.", fonti: ['coord'] },
        { nome: 'Mosaici romani di Risan', indirizzo: 'Risan, sulla strada Kotor-Herceg Novi', orari: 'Martedì-domenica 10-16; chiuso il lunedì, tutto gennaio, a Pasqua ortodossa, il 1° maggio e il 13-14 novembre', biglietto: '6 €, sotto i 12 anni 4 €; biglietto unico con il Museo di Perast 12 €', web: 'muzejikotor.me', gps: [42.5147, 18.695], fonti: ['muzeji-kotor', 'coord'] },
        { nome: 'Traghetto Kamenari-Lepetane', indirizzo: 'Imbarco a Kamenari (strada costiera) o a Lepetane (sponda di Tivat)', orari: 'Giorno e notte', biglietto: 'Circa 5 € per un\'auto, pedoni gratis, si paga a bordo', gps: [42.4653, 18.6858], nota: "Code lunghe nei pomeriggi d'estate. Tariffa non pubblicata online dall'operatore.", fonti: ['coord'] },
        { nome: 'Tivat e Porto Montenegro', indirizzo: 'Tivat', gps: [42.4333, 18.6917], fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Kotor, Dobrota o Muo, terza notte.',
      costiNoti: ['Barca per la Madonna dello Scarpello: circa 5 € a persona A/R', 'Traghetto di Kamenari: circa 5 € l\'auto', 'Risan: 6 € (Musei di Kotor)'],
    },
    {
      numero: 4,
      titolo: 'Le serpentine del Lovćen, Njeguši e Cetinje',
      paginaSito: '/destinazioni/montenegro/lovcen-cetinje',
      racconto:
        "Da Kotor si sale verso il Lovćen per la strada delle venticinque serpentine, stretta e scavata nella parete, con le Bocche sempre più piccole sotto. In cima c'è Njeguši, il villaggio del pršut affumicato e del formaggio di montagna, da assaggiare in una delle trattorie lungo la strada. Si prosegue nel parco nazionale fino al mausoleo di Njegoš sul Jezerski vrh, a 1.657 metri: un tunnel e 461 gradini, e dalla terrazza nelle giornate limpide si vedono il mare, il lago di Scutari e l'Albania. Poi si scende a Cetinje, la vecchia capitale reale, con il palazzo del re Nicola, le ambasciate dell'Ottocento e il monastero ancora attivo.",
      tratte: [
        { da: 'Kotor', a: 'Njeguši (serpentine)', km: 21, minuti: 28, nelMioViaggio: 'circa 1 ora' },
        { da: 'Njeguši', a: 'Mausoleo di Njegoš (parcheggio)', km: 13, minuti: 16 },
        { da: 'Mausoleo di Njegoš', a: 'Cetinje', km: 20, minuti: 34, nelMioViaggio: 'Njeguši-Cetinje circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Parco nazionale del Lovćen', biglietto: '3 € a persona al giorno', web: 'nparkovi.me', fonti: ['np-lovcen'] },
        { nome: 'Mausoleo di Njegoš', indirizzo: 'Jezerski vrh, parco nazionale del Lovćen', orari: 'Dall\'11 aprile al 15 novembre tutti i giorni 9-16, ultimo ingresso mezz\'ora prima; chiuso dal 16 novembre al 10 aprile', biglietto: '8 €, studenti 4 €, sotto i 12 anni gratis; più l\'ingresso al parco', web: 'narodnimuzej.me', gps: [42.4, 18.8378], nota: "D'inverno la strada in vetta può essere chiusa per neve.", fonti: ['nm-mauzolej', 'coord'] },
        { nome: 'Njeguši e casa natale di Njegoš', indirizzo: 'Njeguši, Cetinje', orari: 'Casa natale: dall\'11 aprile al 15 novembre tutti i giorni 9-16', biglietto: 'Casa natale 3 €, compresa nel biglietto del mausoleo', gps: [42.4339, 18.8103], fonti: ['nm-njegusi', 'coord'] },
        { nome: 'Museo del re Nicola', indirizzo: 'Piazza centrale, Cetinje', orari: 'Dall\'11 aprile al 15 novembre tutti i giorni 9-16; dal 16 novembre al 10 aprile lunedì-venerdì 9-15', biglietto: '8 €, studenti 4 €; biglietto unico dei musei nazionali 20 €', web: 'narodnimuzej.me', gps: [42.3875, 18.9244], fonti: ['nm-kralj', 'coord'] },
        { nome: 'Monastero di Cetinje', indirizzo: 'Centro di Cetinje', biglietto: 'Ingresso libero', gps: [42.3877, 18.9214], nota: 'Spalle e gambe coperte, in silenzio.', fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Trattorie di Njeguši', cosa: "Pršut, formaggio njeguški, pane fatto in casa e il njeguški steak, una bistecca ripiena di prosciutto e formaggio.", indirizzo: 'Njeguši, lungo la strada del Lovćen', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Cetinje, guesthouse e piccoli hotel a prezzi bassi; in alternativa si scende sulla costa.',
      nota: "Sulle serpentine si incrociano pullman e camper: guidare piano e suonare nelle curve cieche. Solo di giorno.",
      costiNoti: ['Parco del Lovćen: 3 €', 'Mausoleo di Njegoš: 8 €', 'Museo del re Nicola: 8 €'],
    },
    {
      numero: 5,
      titolo: 'Budva, Sveti Stefan e la riviera',
      paginaSito: '/destinazioni/montenegro/budva-riviera',
      racconto:
        "Da Cetinje si scende in quaranta minuti a Budva. La città vecchia, su una penisola fortificata, si gira in un'ora prima delle 10, quando è ancora tranquilla; il resto è un lungomare di grandi hotel e spiagge affollate. Il tratto più bello è più a sud: Sveti Stefan, l'isolotto-villaggio trasformato in resort, si guarda dal belvedere sulla strada costiera o dalla spiaggia pubblica accanto. Il pomeriggio è per il mare in una baia tra Budva e Petrovac, e la sera per il lungomare tranquillo di Petrovac.",
      tratte: [
        { da: 'Cetinje', a: 'Budva', km: 31, minuti: 43, nelMioViaggio: 'circa 40 minuti' },
        { da: 'Budva', a: 'Sveti Stefan (belvedere)', km: 11, minuti: 22 },
        { da: 'Sveti Stefan', a: 'Petrovac', km: 11, minuti: 19 },
      ],
      luoghi: [
        { nome: 'Città vecchia di Budva', indirizzo: 'Stari grad, Budva', orari: 'Sempre accessibile', biglietto: 'Ingresso libero', gps: [42.2783, 18.838], nota: 'La cittadella sul mare ha un biglietto a parte.', fonti: ['coord'] },
        { nome: 'Sveti Stefan', indirizzo: 'Strada costiera a sud di Budva', gps: [42.2561, 18.8914], nota: "L'isola è accessibile solo agli ospiti del resort, quando è aperto: si guarda dal belvedere e dalle spiagge ai lati dell'istmo.", fonti: ['coord'] },
        { nome: 'Monastero di Reževići', indirizzo: 'Strada costiera tra Sveti Stefan e Petrovac', biglietto: 'Ingresso libero', gps: [42.2149, 18.924], nota: 'Abiti coprenti.', fonti: ['coord'] },
        { nome: 'Petrovac', indirizzo: 'Petrovac na Moru', gps: [42.2056, 18.9425], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Lungomare di Petrovac', cosa: 'Pesce del giorno e frutti di mare; a colazione burek.', indirizzo: 'Petrovac', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: "Petrovac o Pržno per il mare tranquillo, Budva per la vita notturna. In luglio e agosto i prezzi raddoppiano.",
      nota: "D'estate la strada Budva-Petrovac si intasa nel pomeriggio: spostarsi al mattino o dopo il tramonto.",
      costiNoti: ['Lettini e ombrellone: 15-30 € al giorno in alta stagione (indicativo)'],
    },
    {
      numero: 6,
      titolo: 'Il lago di Scutari: Virpazar e Rijeka Crnojevića',
      paginaSito: '/destinazioni/montenegro/lago-di-scutari',
      racconto:
        "Il lago di Scutari, diviso con l'Albania, è il più grande dei Balcani e un parco nazionale con oltre 280 specie di uccelli, compreso il pellicano riccio. Da Virpazar partono le barche tra canali di ninfee, isolotti con monasteri e villaggi di pescatori. A pranzo carpa e anguilla del lago e i vini della Crmnica. Nel pomeriggio si sale al belvedere di Pavlova Strana, sulla curva del fiume Crnojević, e si scende al villaggio di Rijeka Crnojevića con il ponte di pietra.",
      tratte: [
        { da: 'Petrovac', a: 'Virpazar', km: 25, minuti: 32 },
        { da: 'Virpazar', a: 'Rijeka Crnojevića (via Pavlova Strana)', km: 34, minuti: 53 },
      ],
      luoghi: [
        { nome: 'Parco nazionale del lago di Scutari', indirizzo: 'Centri visite a Vranjina e Virpazar', biglietto: '5 € a persona al giorno (centro visite compreso); kayak del parco 3-5 € l\'ora; parcheggio auto 1 € l\'ora', web: 'nparkovi.me', fonti: ['np-skadar'] },
        { nome: 'Virpazar e giro in barca', indirizzo: 'Molo di Virpazar', biglietto: 'Barca indicativamente 15-30 € a persona per 2-3 ore, più cara privata', gps: [42.2444, 19.0903], fonti: ['coord'] },
        { nome: 'Pavlova Strana', indirizzo: 'Strada Virpazar-Rijeka Crnojevića', biglietto: 'Gratuito', nota: 'Strada stretta di montagna, piazzole piccole.', fonti: [] },
        { nome: 'Rijeka Crnojevića', indirizzo: 'Rijeka Crnojevića, Cetinje', gps: [42.35, 19.0333], fonti: ['coord'] },
      ],
      mangiare: [
        { nome: 'Konobe e cantine di Virpazar e della Crmnica', cosa: 'Carpa e anguilla del lago, vranac e kratošija. Viaggiare Sicuri sconsiglia la rakija fatta in casa.', indirizzo: 'Virpazar e villaggi intorno', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: ['vs-mne'] },
      ],
      dormire: 'Guesthouse e agriturismi a Virpazar e nei villaggi intorno, o Podgorica.',
      nota: "Tra Virpazar e Bar il tunnel Sozina è a pedaggio (circa 2,50 € l'auto, indicativo).",
      costiNoti: ['Parco nazionale: 5 € (listino ufficiale)', 'Barca: 15-30 € (indicativo)'],
    },
    {
      numero: 7,
      titolo: 'Il monastero di Ostrog e la strada per Žabljak',
      paginaSito: '/destinazioni/montenegro/ostrog',
      racconto:
        "Il monastero di Ostrog è il luogo di pellegrinaggio più importante del Montenegro, visitato da ortodossi, cattolici e musulmani. Il monastero superiore, bianco, è incastrato in una parete verticale a 900 metri, con le reliquie di San Basilio nella grotta-cappella. Si sale in auto fino al parcheggio su una strada ripida e si fa l'ultimo tratto a piedi; si visita in silenzio, spalle e gambe coperte. Poi verso nord per Nikšić e l'altopiano fino a Žabljak, a 1.450 metri, in tempo per una prima passeggiata al Lago Nero.",
      tratte: [
        { da: 'Rijeka Crnojevića', a: 'Monastero di Ostrog', km: 65, minuti: 89 },
        { da: 'Ostrog', a: 'Žabljak (via Nikšić)', km: 95, minuti: 129, nelMioViaggio: 'circa 2 ore e mezza' },
      ],
      luoghi: [
        { nome: 'Monastero di Ostrog (superiore)', indirizzo: 'Ostrog, Danilovgrad', biglietto: 'Ingresso libero, offerte', web: 'manastirostrog.com', gps: [42.675, 19.0292], nota: "Niente foto nelle cappelle. Alle donne viene chiesto di indossare una gonna, prestata all'ingresso. L'ultimo tratto di strada è stretto e a senso alternato; a metà maggio, per San Basilio, c'è molta folla.", fonti: ['ostrog', 'coord'] },
        { nome: 'Lago Nero (Crno jezero)', indirizzo: 'A circa 3 km dal centro di Žabljak', gps: [43.1433, 19.0875], nota: 'Prima passeggiata nel bosco di abeti; il biglietto del parco vale per il giorno.', fonti: ['np-durmitor', 'coord'] },
      ],
      mangiare: [
        { nome: 'Trattorie di montagna di Žabljak', cosa: 'Kačamak (polenta con formaggio e panna acida), cicvara, agnello sotto la campana, formaggi di malga e kajmak.', indirizzo: 'Žabljak', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Žabljak, due notti: guesthouse, chalet di legno e piccoli hotel di montagna, indicativamente 40-90 €; campeggi intorno al Lago Nero.',
      nota: "A Žabljak anche d'estate le sere sono fresche: serve una felpa.",
    },
    {
      numero: 8,
      titolo: 'Durmitor: Lago Nero, strada panoramica e Bobotov Kuk',
      paginaSito: '/destinazioni/montenegro/durmitor-tara',
      racconto:
        "Il Durmitor, patrimonio UNESCO, è un massiccio calcareo con 48 vette sopra i 2.000 metri e diciotto laghi glaciali, gli «occhi della montagna». La mattina il giro del Lago Nero, un'ora e mezza a piedi nel bosco. Poi due possibilità. Chi cammina sale al Bobotov Kuk, 2.523 metri, dal passo di Sedlo: 6-7 ore andata e ritorno, senza difficoltà tecniche ma con tratti esposti. Chi preferisce l'auto fa la strada panoramica del Durmitor, circa 80 km ad anello, tra canyon, passi e pascoli, con soste al passo di Sedlo e sul canyon della Sušica.",
      tratte: [{ da: 'Žabljak', a: 'Lago Nero', km: 3, minuti: 6 }],
      luoghi: [
        { nome: 'Parco nazionale del Durmitor', indirizzo: 'Ingresso e centro visite al Lago Nero, Žabljak', biglietto: '5 € a persona al giorno; barca a remi 10 € l\'ora; parcheggio auto 1 € l\'ora; giro dell\'anello organizzato dal parco 20 € in furgone, 30 € in jeep; guida 40 € per 4 ore, 80 € per 8', web: 'nparkovi.me', gps: [43.1433, 19.0875], fonti: ['np-durmitor', 'coord'] },
        { nome: 'Bobotov Kuk', indirizzo: 'Partenza dal passo di Sedlo', gps: [43.1281, 19.0347], nota: "Partire presto: d'estate i temporali del pomeriggio sono frequenti, con nebbia improvvisa.", fonti: ['coord'] },
        { nome: 'Strada panoramica del Durmitor (P14)', indirizzo: 'Anello da Žabljak per Sedlo e il canyon della Sušica', biglietto: 'Gratuita in auto', gps: [43.1853, 18.9995], nota: "Aperta indicativamente da giugno a ottobre, stretta e in molti tratti senza guardrail.", fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Žabljak, seconda notte.',
      nota: "D'inverno il Durmitor è innevato da novembre ad aprile e Žabljak diventa una stazione sciistica: la strada panoramica è chiusa.",
      costiNoti: ['Parco del Durmitor: 5 €, parcheggio 1 € l\'ora (listino ufficiale)'],
    },
    {
      numero: 9,
      titolo: 'Il ponte sul Tara, il rafting e la discesa verso sud',
      paginaSito: '/destinazioni/montenegro/durmitor-tara',
      racconto:
        "Il canyon del Tara è profondo fino a 1.300 metri. Il ponte di Đurđevića Tara, ad archi in cemento del 1940, alto 150 metri sul fiume, è a mezz'ora da Žabljak; da qui partono le zipline sopra la gola. Il rafting si fa nel tratto più bello, da Brštanovica a Šćepan Polje, vicino al confine con la Bosnia: 18 chilometri di rapide moderate in mezza giornata, con pranzo nei campi lungo il fiume. Nel pomeriggio si scende verso sud per il canyon della Morača, con sosta al monastero del Duecento, fino a Podgorica, o sulla costa per chi vola da Tivat.",
      tratte: [
        { da: 'Žabljak', a: 'Ponte di Đurđevića Tara', km: 23, minuti: 32, nelMioViaggio: 'circa mezz\'ora' },
        { da: 'Žabljak', a: 'Šćepan Polje (rafting)', km: 72, minuti: 93 },
        { da: 'Ponte di Đurđevića Tara', a: 'Monastero di Morača', km: 89, minuti: 109 },
        { da: 'Monastero di Morača', a: 'Podgorica', km: 46, minuti: 61, nelMioViaggio: 'Žabljak-Podgorica circa 3 ore' },
        { da: 'Šćepan Polje', a: 'Podgorica (via Plužine e Nikšić)', km: 140, minuti: 195 },
      ],
      luoghi: [
        { nome: 'Ponte di Đurđevića Tara', indirizzo: 'Strada Žabljak-Pljevlja/Mojkovac', biglietto: 'Ponte gratuito; zipline indicativamente 20-30 €', gps: [43.1504, 19.2952], fonti: ['coord'] },
        { nome: 'Rafting sul Tara', indirizzo: 'Tratto Brštanovica-Šćepan Polje', biglietto: 'Indicativamente 50-80 € a persona con pranzo', nota: "Solo operatori con licenza, giubbotto, casco e guide formate. Molti operatori organizzano il trasferimento da Žabljak.", fonti: [] },
        { nome: 'Monastero di Morača', indirizzo: 'Strada principale Kolašin-Podgorica', biglietto: 'Ingresso libero', gps: [42.7681, 19.3917], nota: 'Abiti coprenti.', fonti: ['coord'] },
      ],
      mangiare: [],
      dormire: 'Podgorica, hotel di città per l\'ultima notte; o la costa per chi vola da Tivat. Con un giorno in più, la notte in mezzo a Žabljak o in un campo di rafting con bungalow vicino a Šćepan Polje.',
      nota: "Ponte, rafting e Morača nello stesso giorno sono troppo. In un giorno solo: ponte la mattina, poi Morača e Podgorica, senza rafting (circa 110 km dal ponte, tre ore di guida). Oppure rafting la mattina e Podgorica via Plužine e Nikšić (circa 140 km, almeno tre ore e mezza), senza la Morača. Con un giorno in più: ponte e rafting il primo giorno, con notte a Žabljak o in un campo di rafting, Morača e Podgorica il secondo. Il valico di Šćepan Polje porta in Bosnia (Foča, Sarajevo).",
      costiNoti: ['Rafting: 50-80 € con pranzo (indicativo)', 'Zipline: 20-30 € (indicativo)', 'Autostrada Smokovac-Mateševo: circa 3,50 € l\'auto (indicativo)'],
    },
    {
      numero: 10,
      titolo: 'Podgorica e partenza',
      racconto:
        "Podgorica è una capitale giovane, ricostruita dopo la guerra. Con un volo nel pomeriggio basta la mattina: la cattedrale ortodossa della Resurrezione con i mosaici dorati, il centro moderno, il ponte del Millennio sulla Morača, poi la torre dell'orologio di Stara Varoš, il quartiere ottomano, e le rovine della fortezza alla confluenza con la Ribnica. D'estate fa spesso più di 35 gradi: il giro va fatto presto, con la valigia già in auto. Riconsegna dell'auto in aeroporto con il pieno.",
      tratte: [
        { da: 'Podgorica, centro', a: 'Aeroporto di Podgorica (TGD)', km: 11, minuti: 17, nelMioViaggio: 'circa 15 minuti' },
        { da: 'Podgorica', a: 'Aeroporto di Tivat (TIV)', km: 80, minuti: 102, nelMioViaggio: 'circa 1 ora e mezza' },
      ],
      luoghi: [
        { nome: 'Aeroporto di Podgorica (TGD)', indirizzo: 'Golubovci', telefono: '+382 20 444 244', web: 'montenegroairports.com', gps: [42.3594, 19.2519], nota: "Non ci sono bus regolari per il centro: taxi circa 15-25 € (indicativo). Uber e Bolt non operano nel paese.", fonti: ['vs-mne'] },
      ],
      mangiare: [
        { nome: 'Bar e trattorie intorno alla piazza dell\'Indipendenza', cosa: 'Ultimo pranzo a prezzi più bassi di quelli della costa.', indirizzo: 'Trg nezavisnosti, Podgorica', stato: 'non-provato', avviso: "Indicazione di zona dal viaggio: nessun locale specifico verificato.", fonti: [] },
      ],
      dormire: 'Volo di rientro.',
      nota: 'I distributori vicino all\'aeroporto sono pochi: fare il pieno in città.',
    },
  ],
  mappa: {
    percorso: ['Kotor', 'Perast', 'Cetinje', 'Budva', 'Virpazar', 'Ostrog', 'Žabljak', 'Ponte sul Tara', 'Podgorica'],
    legenda: 'Linea piena: il percorso in auto da Kotor a Podgorica, dalle Bocche al Durmitor e giù per il canyon della Morača.',
    notaTempi: "Tempi stimati senza traffico (OSRM su OpenStreetMap). Le strade di montagna sono strette e lente, e d'estate la costiera si intasa: il viaggio indica nella colonna dei tempi annotati quelli più realistici. Traghetto in linea d'aria.",
    notaTempiFonti: ['osrm'],
    scalaKm: 20,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: "Passaporto per soggiorni turistici fino a 90 giorni, oppure carta d'identità elettronica valida per l'espatrio, che però vale solo fino a 30 giorni. Documenti integri e leggibili. Segnalati problemi con carte cartacee rinnovate con timbro e con CIE prorogate da certificato del Comune: meglio il passaporto.", fonti: ['vs-mne'] },
        { voce: 'Visto', valore: 'Non serve fino a 90 giorni.', fonti: ['vs-mne'] },
        { voce: 'Non UE, non Schengen', valore: "Il Montenegro è fuori da Unione europea e Schengen: alla frontiera con la Croazia c'è il controllo dei documenti. La registrazione biometrica EES riguarda solo i cittadini extra-UE: gli italiani non la fanno. ETIAS non è ancora attivo." },
        { voce: 'Registrazione', valore: "Hotel e campeggi registrano l'ospite alla polizia e versano la tassa di soggiorno; spesso trattengono il documento. Chi dorme da privati deve registrarsi da solo alla polizia o all'ente turistico entro 48 ore, e a ogni cambio di città per più di 24 ore. Multe da 60 a 600 €. Call center dell'ente turistico: +382 80 001 300.", fonti: ['vs-mne'] },
        { voce: 'Tassa di soggiorno', valore: "Cambia da comune a comune (indicativamente circa 1 € a persona a notte). Esenti i bambini fino a 12 anni, metà prezzo dai 12 ai 18.", fonti: ['vs-mne'] },
        { voce: 'Valuta in dogana', valore: 'Oltre 10.000 € si dichiarano; non si può uscire con più di 10.000 € in contanti.', fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Auto e frontiere',
      righe: [
        { voce: 'Patente', valore: 'Vale la patente italiana.', fonti: ['vs-mne'] },
        { voce: 'Libretto e carta verde', valore: "Libretto di circolazione sempre in originale, anche con l'auto a noleggio: con la fotocopia si viene respinti. Carta verde valida per il Montenegro (casella MNE non barrata). Per uscire in Croazia, Bosnia o Albania con un'auto a noleggio serve l'autorizzazione scritta del noleggiatore, con un supplemento.", fonti: ['vs-mne'] },
        { voce: 'Dotazioni', valore: 'Triangolo, kit di pronto soccorso, giubbotto catarifrangente, lampadine di ricambio. Dal 15 novembre al 31 marzo catene o gomme da neve (battistrada oltre 4 mm).', fonti: ['vs-mne'] },
        { voce: 'Regole', valore: 'Anabbaglianti accesi anche di giorno, cinture, niente telefono alla guida. Alcol sotto 0,3 g/l, zero per i neopatentati. Le multe si pagano sul posto con ricevuta.', fonti: ['vs-mne'] },
        { voce: 'Incidente', valore: "Non spostare l'auto e aspettare la polizia. Chi è ritenuto responsabile può restare senza documenti fino alla sentenza del giudice di pace. Constatazione amichevole possibile sotto i 500 € di danni e senza feriti.", fonti: ['vs-mne'] },
        { voce: 'Code ai valichi', valore: "D'estate da 4 fino a 7 ore nei casi estremi: acqua e cibo in macchina, attraversare al mattino presto. Webcam dei valichi e dei caselli sul sito del governo.", fonti: ['vs-mne'] },
        { voce: 'Dall\'Italia in nave', valore: "Nell'estate 2026 non ci sono stati traghetti diretti Italia-Montenegro: chi viene in auto passa dalla Croazia o da Durazzo, in Albania.", fonti: ['vs-mne'] },
        { voce: 'Taxi', valore: "Uber e Bolt non operano: prezzo concordato prima di salire o compagnie con tassametro. Evitare i taxi fermi davanti agli arrivi." },
      ],
    },
    {
      titolo: 'Soldi, telefono, corrente, ora',
      righe: [
        { voce: 'Valuta', valore: "Euro, adottato senza far parte dell'eurozona. Carte comuni nelle città; contanti per parcheggi, mura di Kotor, barche, parchi e trattorie di montagna.", fonti: ['vs-mne'] },
        { voce: 'Negozi', valore: 'Chiusi la domenica e nei festivi, tranne i distributori.', fonti: ['vs-mne'] },
        { voce: 'Telefono', valore: "Paese extra UE: il roaming «come a casa» non vale e i dati costano. SIM locali con offerte turistiche anche di pochi giorni, o eSIM. Zone senza copertura nel Durmitor e nel canyon del Tara. Prefisso +382.", fonti: ['vs-mne'] },
        { voce: 'Corrente', valore: '230 V, prese C e F come in Italia.' },
        { voce: 'Fuso', valore: "Stessa ora dell'Italia tutto l'anno, con l'ora legale (nel 2027 dal 28 marzo).", fonti: ['vs-mne'] },
        { voce: 'Clima', valore: "Giugno e settembre i mesi migliori. Luglio e agosto oltre 35 °C sulla costa e a Podgorica, con traffico e navi da crociera. D'inverno costa molto piovosa e neve sul Durmitor da novembre ad aprile; temporali violenti, frane e interruzioni di corrente possibili.", fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Salute e sicurezza',
      righe: [
        { voce: 'Assicurazione', valore: "La tessera sanitaria europea non vale. Serve una polizza con spese mediche e rimpatrio: le strutture pubbliche sono povere di attrezzature, si paga spesso in contanti, e i rimpatri in barella partono dalla Croazia o dall'Albania.", fonti: ['vs-mne'] },
        { voce: 'Farmaci', valore: "Portare una scorta dei farmaci abituali, anche quelli comuni. Medicinali con stupefacenti: dose per 30 giorni con certificato medico recente.", fonti: ['vs-mne'] },
        { voce: 'Acqua e vaccini', valore: "Acqua del rubinetto in genere potabile. Nessun vaccino obbligatorio. Zecche nei prati del Durmitor e del Lovćen.", fonti: ['vs-mne'] },
        { voce: 'Sicurezza', valore: "Rischi bassi; scippi e furti d'estate sulla costa, soprattutto in spiaggia. Paese sismico, incendi in estate. Non fotografare installazioni militari o di polizia; tenere sempre con sé il passaporto.", fonti: ['vs-mne'] },
        { voce: 'Montagna', valore: "Sul Durmitor temporali rapidi e nebbia: partire presto e lasciare detto il percorso. Il 112 coordina anche il soccorso in montagna.", fonti: ['vs-mne'] },
        { voce: 'Registrati', valore: "Su dovesiamonelmondo.it o con l'app Viaggiare Sicuri.", fonti: ['vs-mne'] },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Monasteri', valore: "Spalle e gambe coperte, silenzio, niente foto nelle cappelle. A Ostrog alle donne viene prestata una gonna." },
        { voce: 'A tavola', valore: "Porzioni enormi: si ordina meno del solito. La rakija a fine pasto è un gesto di ospitalità." },
        { voce: '7 giorni', valore: 'Solo costa e lago: Kotor, Perast e Lovćen, Budva, Scutari, Ostrog in giornata. Senza Durmitor.' },
        { voce: '14 giorni', valore: "Con Dubrovnik (volo su Dubrovnik e rientro da Trebinje), con la Bosnia (da Šćepan Polje a Sarajevo e Mostar) o con l'Albania del nord (Scutari e Theth dopo il lago). Controllare che il noleggio permetta l'Albania." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Numero unico di emergenza (anche soccorso in montagna)', valore: '112', fonti: ['vs-mne'] },
      { voce: 'Polizia', valore: '122', fonti: ['vs-mne'] },
      { voce: 'Vigili del fuoco', valore: '123', fonti: ['vs-mne'] },
      { voce: 'Ambulanza', valore: '124', fonti: ['vs-mne'] },
      { voce: 'Soccorso stradale AMSCG', valore: '19807', fonti: ['vs-mne'] },
      { voce: 'Informazioni sulle strade', valore: '+382 20 234 999', fonti: ['vs-mne'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia in Montenegro', cosa: 'Ambasciata e sezione consolare, competente per tutto il paese', indirizzo: 'Bulevar Džordža Vašingtona 26, 81000 Podgorica', telefono: '+382 20 234 661 · +382 20 234 662 · segreteria.podgorica@esteri.it · consolare.podgorica@esteri.it', stato: 'ufficiale', fonti: ['vs-mne'] },
      { nome: 'Ambasciata, cellulare di emergenza', cosa: 'Solo gravi emergenze fuori dall\'orario d\'ufficio', telefono: '+382 69 337 777', stato: 'ufficiale', fonti: ['vs-mne'] },
    ],
    ospedali: [
      { nome: 'Klinički centar Crne Gore (KCCG)', cosa: 'Podgorica, ospedale pubblico principale del paese; pronto soccorso (Urgentni centar) +382 20 412 267', indirizzo: 'Ljubljanska bb, 81000 Podgorica', telefono: '+382 20 412 412', web: 'kccg.me', stato: 'ufficiale', fonti: ['mzv-cz'] },
      { nome: 'Ospedale generale di Kotor', cosa: 'Kotor e Bocche; trasformato in Kliničko-bolnički centar Kotor', indirizzo: 'Škaljari bb, Kotor', stato: 'ufficiale', avviso: 'Indirizzo da elenchi di assicurazioni; telefono non trovato su una fonte ufficiale: in emergenza chiamare il 124 o il 112.', fonti: ['generali-mne'] },
      { nome: 'Hospital Dr Medtim', cosa: 'Podgorica, privato', indirizzo: 'Oktobarske revolucije 127, Podgorica', telefono: '+382 69 130 130', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'Codra Hospital', cosa: 'Podgorica, privato', indirizzo: 'Radosava Burića, Podgorica', telefono: '+382 69 300 300', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'PZU Consilium', cosa: 'Budva, privato', indirizzo: '13 ulica 28, Budva', telefono: '+382 67 217 123', stato: 'non-provato', fonti: ['ukgov-mne'] },
      { nome: 'Poliklinika Mansa Medica', cosa: 'Tivat, privato', indirizzo: 'II Dalmatinske 4, Tivat', telefono: '+382 69 086 152', stato: 'non-provato', fonti: ['ukgov-mne'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti ufficiali e trasporti',
      voci: [
        { nome: 'Parchi nazionali del Montenegro', cosa: 'Listini, orari e centri visite di Lovćen, Skadar e Durmitor', web: 'nparkovi.me', stato: 'ufficiale', fonti: ['np-durmitor', 'np-skadar', 'np-lovcen'] },
        { nome: 'Museo nazionale del Montenegro', cosa: 'Mausoleo di Njegoš, musei di Cetinje, casa natale a Njeguši', web: 'narodnimuzej.me', stato: 'ufficiale', fonti: ['nm-mauzolej'] },
        { nome: 'Ente nazionale del turismo', cosa: 'Informazioni e call center per la registrazione: +382 80 001 300', web: 'montenegro.travel', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Aeroporti del Montenegro', cosa: 'Podgorica +382 20 444 244, Tivat +382 32 670 930', web: 'montenegroairports.com', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'AMSCG, Automobile Club del Montenegro', cosa: 'Assistenza stradale 19807, informazioni anche in italiano', indirizzo: 'Rimski trg 60, Podgorica', telefono: '+382 63 239 987', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Ferrovie del Montenegro (ŽCG)', cosa: 'Treni Bar-Podgorica-nord e per Belgrado', web: 'zcg-prevoz.me', stato: 'ufficiale', fonti: ['vs-mne'] },
        { nome: 'Musei di Kotor', cosa: 'Mosaici di Risan e Museo di Perast', web: 'muzejikotor.me', stato: 'ufficiale', fonti: ['muzeji-kotor'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Tivat o Podgorica', costo: '80-250 € A/R', nota: 'indicativo, dal viaggio' },
      { voce: 'Auto a noleggio', costo: '30-60 € al giorno in estate', nota: 'indicativo; uscita dal paese 30-60 € a noleggio, fino a 100 € per l\'Albania' },
      { voce: 'Mura di Kotor', costo: 'circa 15 €' },
      { voce: 'Parchi nazionali', costo: 'Lovćen 3 €, Skadar 5 €, Durmitor 5 €', nota: 'listino ufficiale' },
      { voce: 'Mausoleo di Njegoš', costo: '8 €' },
      { voce: 'Traghetto di Kamenari', costo: 'circa 5 € l\'auto' },
      { voce: 'Barche', costo: 'Madonna dello Scarpello circa 5 €; lago di Scutari 15-30 €' },
      { voce: 'Rafting sul Tara', costo: '50-80 € con pranzo' },
      { voce: 'Pedaggi', costo: 'tunnel Sozina circa 2,50 €, autostrada Smokovac-Mateševo circa 3,50 €' },
      { voce: 'Alloggi', costo: '40-70 € la doppia economica, 80-150 € media', nota: 'doppi in luglio-agosto sulla costa' },
      { voce: 'Pasti', costo: '15-30 € in konoba' },
      { voce: 'Tassa di soggiorno', costo: 'circa 1 € a persona a notte' },
    ],
    nota: "Ordine di grandezza a persona, voli esclusi: 50-70 € al giorno in fascia economica, 90-140 € in fascia media, da 200 € nei resort. Le cifre senza fonte ufficiale vengono dal viaggio e da guide 2026.",
    cambio: 'Si paga in euro: nessun cambio.',
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto (o CIE, solo fino a 30 giorni)', 'Patente italiana', 'Carta di credito del guidatore', 'Autorizzazione del noleggio e carta verde per uscire dal paese', 'Polizza sanitaria con rimpatrio', 'Contanti in euro per parchi, mura e barche'] },
    { gruppo: 'Vestiti', voci: ['Felpa o pile per Žabljak, anche ad agosto', 'Giacca impermeabile per i temporali del Durmitor', 'Scarpe da trekking per mura di Kotor e Bobotov Kuk', 'Abiti che coprono spalle e gambe per i monasteri', 'Costume e scarpette da scoglio'] },
    { gruppo: 'In auto', voci: ['Supporto e cavo per il telefono', 'Mappe offline (copertura scarsa in montagna)', 'Acqua e cibo per le code al confine'] },
    { gruppo: 'Salute', voci: ['Farmaci abituali di scorta', 'Repellente per zecche', 'Crema solare e cappello'] },
  ],
  lingua: {
    nome: 'Montenegrino, alfabeto latino',
    pronuncia: "Si legge come si scrive, accento quasi sempre sulla prima sillaba. «c» è la «z» di «pizza», «č» e «ć» la «c» di «ciao», «š» la «sc» di «scena», «ž» la «j» francese, «dž» e «đ» la «g» di «gelato», «j» è una «i», «h» aspirata. Sulla costa l'inglese basta quasi sempre e l'italiano capita spesso.",
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno', loc: 'dò-bar dan', scritto: 'Dobar dan' },
        { it: 'Buonasera', loc: 'dò-bro vè-če', scritto: 'Dobro veče' },
        { it: 'Ciao', loc: 'zdrà-vo', scritto: 'Zdravo' },
        { it: 'Grazie', loc: 'hvà-la', scritto: 'Hvala' },
        { it: 'Per favore · prego', loc: 'mò-lim', scritto: 'Molim' },
        { it: 'Mi scusi', loc: 'iz-vì-ni-te', scritto: 'Izvinite' },
        { it: 'Sì · No', loc: 'da · ne', scritto: 'Da · Ne' },
        { it: 'Parla inglese?', loc: 'gò-vo-ri-te li en-glè-ski?', scritto: 'Govorite li engleski?' },
      ],
    },
    {
      gruppo: 'In giro e in auto',
      frasi: [
        { it: 'Dov\'è…?', loc: 'gdje je…?', scritto: 'Gdje je…?' },
        { it: 'Quanto costa?', loc: 'kò-li-ko kòš-ta?', scritto: 'Koliko košta?' },
        { it: 'Parcheggio', loc: 'pàr-king', scritto: 'Parking' },
        { it: 'Benzina · gasolio', loc: 'ben-zìn · dì-zel', scritto: 'Benzin · Dizel' },
        { it: 'Traghetto', loc: 'tràj-ekt', scritto: 'Trajekt' },
        { it: 'Chiuso · aperto', loc: 'za-tvò-re-no · ot-vò-re-no', scritto: 'Zatvoreno · Otvoreno' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'ra-čùn, mò-lim', scritto: 'Račun, molim' },
        { it: 'Acqua', loc: 'vò-da', scritto: 'Voda' },
        { it: 'Vino rosso', loc: 'cr-no vì-no', scritto: 'Crno vino', nota: 'il rosso si chiama «nero»' },
        { it: 'Pesce · carne', loc: 'rì-ba · mè-so', scritto: 'Riba · Meso' },
        { it: 'Salute!', loc: 'ži-vè-li!', scritto: 'Živjeli!' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'u-pò-moć!', scritto: 'Upomoć!' },
        { it: 'Chiamate un\'ambulanza', loc: 'zò-vi-te hìt-nu pò-moć', scritto: 'Zovite hitnu pomoć' },
        { it: 'Ospedale', loc: 'bòl-ni-ca', scritto: 'Bolnica' },
        { it: 'Polizia', loc: 'po-lì-ci-ja', scritto: 'Policija' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'jè-dan', scritto: 'jedan' },
    { it: '2', loc: 'dva', scritto: 'dva' },
    { it: '3', loc: 'tri', scritto: 'tri' },
    { it: '4', loc: 'čè-ti-ri', scritto: 'četiri' },
    { it: '5', loc: 'pet', scritto: 'pet' },
    { it: '10', loc: 'dè-set', scritto: 'deset' },
    { it: '20', loc: 'dvà-de-set', scritto: 'dvadeset' },
    { it: '50', loc: 'pe-dè-set', scritto: 'pedeset' },
    { it: '100', loc: 'sto', scritto: 'sto' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Montenegro in 10 giorni', path: '/viaggi/montenegro-itinerario' },
    { titolo: 'Montenegro, la scheda', path: '/destinazioni/montenegro' },
    { titolo: 'Bocche di Cattaro: Kotor e Perast', path: '/destinazioni/montenegro/bocche-di-cattaro' },
    { titolo: 'Lovćen e Cetinje', path: '/destinazioni/montenegro/lovcen-cetinje' },
    { titolo: 'Lago di Scutari', path: '/destinazioni/montenegro/lago-di-scutari' },
    { titolo: 'Durmitor e canyon del Tara', path: '/destinazioni/montenegro/durmitor-tara' },
  ],
  nonVerificato: [
    'Prezzo e orari 2026 delle mura di Kotor (15 € in stagione): solo guide recenti, nessun listino del comune; in bassa stagione alcune fonti lo danno ridotto o gratuito',
    'Tariffa auto del traghetto Kamenari-Lepetane (circa 5 €): l\'operatore non pubblica un listino online',
    'Tassa di soggiorno per comune (circa 1 € a Kotor, Budva e Tivat): nessuna delibera 2026 trovata',
    'Prezzi di cattedrale di San Trifone, barche di Perast e del lago, rafting, zipline, pedaggi di Sozina e Smokovac-Mateševo, noleggi e supplementi per l\'uscita dal paese: da guide e dal viaggio',
    'Telefono dell\'ospedale di Kotor e strutture sanitarie a Žabljak e Cetinje: non trovati su fonti ufficiali',
    'Date di apertura 2027 della strada panoramica del Durmitor',
    'Coordinate controllate sulle schede del sito: Nominatim non rispondeva il 2 dicembre 2026; Šćepan Polje e il tratto del rafting sono approssimati',
    'Nomi di alloggi, ristoranti, noleggiatore e operatore di rafting: il viaggio non li riporta',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi di parchi, barche e noleggi cambiano ogni stagione: prima di pagare, guarda sempre la fonte ufficiale.',
  fonti: [
    { id: 'vs-mne', titolo: 'Viaggiare Sicuri (Farnesina), scheda Montenegro (agg. 21/8/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/MNE.json' },
    { id: 'np-durmitor', titolo: 'Parchi nazionali del Montenegro, listino Durmitor', url: 'https://nparkovi.me/sections/27/durmitor' },
    { id: 'np-skadar', titolo: 'Parchi nazionali del Montenegro, listino lago di Scutari', url: 'https://nparkovi.me/sections/30/skadarsko-jezero' },
    { id: 'np-lovcen', titolo: 'Parchi nazionali del Montenegro, listino Lovćen', url: 'https://nparkovi.me/sections/29/lovcen' },
    { id: 'nm-mauzolej', titolo: 'Museo nazionale del Montenegro, mausoleo di Njegoš', url: 'https://en.narodnimuzej.me/posjeta-njegosev-mauzolej/' },
    { id: 'nm-njegusi', titolo: 'Museo nazionale del Montenegro, casa natale di Njegoš', url: 'https://en.narodnimuzej.me/posjeta-njegoseva-rodna-kuca/' },
    { id: 'nm-kralj', titolo: 'Museo nazionale del Montenegro, Museo del re Nicola', url: 'https://en.narodnimuzej.me/posjeta-muzej-kralja-nikole/' },
    { id: 'muzeji-kotor', titolo: 'Musei di Kotor, biglietti', url: 'https://muzejikotor.me/en/admission-fees-and-renting/' },
    { id: 'ostrog', titolo: 'Monastero di Ostrog', url: 'https://manastirostrog.com/' },
    { id: 'mzv-cz', titolo: 'Ministero degli Esteri ceco, Montenegro: assistenza sanitaria', url: 'https://mzv.gov.cz/jnp/cz/encyklopedie_statu/evropa/cerna_hora/cestovani/health_care.html' },
    { id: 'ukgov-mne', titolo: 'Governo britannico, strutture sanitarie private in Montenegro (agg. 23/6/2025)', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-montenegro/list-of-private-medical-facilities-in-montenegro' },
    { id: 'generali-mne', titolo: 'Generali Osiguranje Srbija, elenco strutture sanitarie in Montenegro 2025', url: 'https://www.generali.rs/upload/documents/Spisak_lekarskih_ustanova/2025/2025_Crna_gora.pdf' },
    { id: 'coord', titolo: 'Coordinate: schede destinazioni del sito, dati OpenStreetMap', url: 'https://www.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap', url: 'https://router.project-osrm.org' },
  ],
}
