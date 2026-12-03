import type { Guida } from './types'

/**
 * Guida PDF «Filippine». Il percorso viene da src/content/viaggi/74-filippine-itinerario.md
 * (18 giorni: Manila, El Nido, Coron, Moalboal, Bohol, Siargao). Viaggio fatto da Rick (conferma
 * dell'autore): la guida resta in voce di guida e non aggiunge ricordi che il markdown non racconta.
 *
 * Regole d'ingresso, ambasciata e salute: Viaggiare Sicuri (scheda agg. 24/3/2026), letta il 3/12/2026.
 * Prezzi di tour, traghetti e van: indicativi, dalle schede del sito (ottobre 2026), salvo dove
 * c'è una fonte. Distanze e tempi su strada: OSRM su OpenStreetMap (ottimisti: vedi notaTempi).
 * Voli e traghetti: distanza in linea d'aria e tempi dal viaggio. Coordinate: OpenStreetMap,
 * riprese da src/content/destinazioni/filippine.ts.
 */

export const guidaFilippineItinerario: Guida = {
  slug: 'filippine-itinerario',
  tripSlug: 'filippine-itinerario',
  paese: 'Filippine',
  titolo: 'Filippine',
  sottotitolo:
    "El Nido, Coron, Moalboal, Bohol e Siargao: diciotto giorni di isole, barche e voli brevi, con tutto quello che serve per rifarli.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Le Filippine si viaggiano da un'isola all'altra. Questo giro ne collega cinque senza tornare indietro: Palawan con le lagune di El Nido e i laghi e i relitti di Coron, le Visayas con le sardine di Moalboal e le colline di Bohol, e alla fine Siargao, l'isola dei surfisti sul Pacifico.",
    "È un viaggio di mare: quasi ogni giorno c'è una barca, uno snorkeling o un'immersione. Chiede di accettare qualche imprevisto, perché traghetti e voli si fermano con il mare e con il meteo. Questa guida mette in fila tratte, tempi, coordinate, prezzi indicativi, contatti ufficiali e le cose da sistemare prima di partire.",
    "Ingresso, sicurezza e contatti sono stati ricontrollati a dicembre 2026. Prezzi di tour, barche e traghetti cambiano da operatore a operatore e da un mese all'altro: sono indicati come indicativi, e quello che non è stato possibile verificare è nella pagina «Da verificare».",
  ],
  cosaInPiu: [
    "Una scheda per ogni tappa con voli, traghetti, van e strade, minuti e chilometri, coordinate GPS e un QR verso la pagina del sito",
    "eTravel: il modulo d'arrivo gratuito, da fare solo sul sito ufficiale",
    "Le novità del 2026 sui voli interni: gli aerei a elica per El Nido, Coron e Siargao partono da Clark, non più da Manila",
    'Tifoni e stagioni mese per mese, con il giorno di margine dove serve',
    'Tasse ambientali, ingressi delle lagune e cosa chiedere prima di pagare un tour',
    "Numeri di emergenza, Ambasciata a Taguig, ospedali di Manila, Cebu, Palawan e Bohol",
    'Foglio budget in pesos al cambio BCE, lista per la valigia, frasario in filippino con la pronuncia',
  ],
  tappe: [
    { nome: 'Manila', gps: [14.5547, 121.0244], giorno: 'G1', etichetta: 'destra' },
    { nome: 'Puerto Princesa', gps: [9.742, 118.759], giorno: 'G2', etichetta: 'sinistra' },
    { nome: 'El Nido', gps: [11.18, 119.393], giorno: 'G2-4', etichetta: 'sinistra' },
    { nome: 'Coron', gps: [12.0051, 120.2047], giorno: 'G5-7', etichetta: 'sopra' },
    { nome: 'Cebu', gps: [10.2939, 123.9014], giorno: 'G8 · G11', etichetta: 'destra' },
    { nome: 'Moalboal', gps: [9.9466, 123.3662], giorno: 'G8-10', etichetta: 'sinistra' },
    { nome: 'Bohol · Panglao', gps: [9.5485, 123.7734], giorno: 'G11-13', etichetta: 'sotto' },
    { nome: 'Siargao', gps: [9.786, 126.158], giorno: 'G14-18', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Manila',
      racconto:
        "Si atterra all'aeroporto Ninoy Aquino di Manila. Con un arrivo serale conviene dormire vicino all'aeroporto, a Pasay, o a Makati, e ripartire il giorno dopo con il primo volo interno. In un viaggio di mare Manila è un transito; chi arriva al mattino può passare qualche ora a Intramuros, il quartiere fortificato spagnolo, con la chiesa di San Agustín, Patrimonio UNESCO, e Fort Santiago. Prima di uscire dall'aeroporto si sistemano tre cose: SIM o eSIM, qualche migliaio di pesos da un bancomat di banca, e il terminal del volo del giorno dopo.",
      tratte: [],
      senzaStrada:
        "Dall'aeroporto: Grab dalla zona di prelievo segnalata, circa 300-500 PHP per Makati; taxi gialli dell'aeroporto con tassametro, circa 400-600 PHP; bus UBE Express per Pasay e Makati, 150-200 PHP. Pasay è a 15-30 minuti, Makati a 30-60, di più con il traffico. Evita i taxi bianchi senza tassametro e le «corse a prezzo fisso» offerte negli arrivi.",
      luoghi: [
        {
          nome: 'Intramuros e chiesa di San Agustín',
          indirizzo: 'General Luna St., Intramuros, Manila',
          gps: [14.5889, 120.9752],
          nota: 'Si gira a piedi o in calesa. Spalle e ginocchia coperte in chiesa.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Pasay vicino all\'aeroporto o Makati, hotel di fascia media 50-90 € (scheda del viaggio).',
      nota: "I terminal di Manila sono lontani tra loro nel traffico: controlla da quale parte il volo per Puerto Princesa.",
    },
    {
      numero: 2,
      titolo: 'Volo per Puerto Princesa e van per El Nido',
      paginaSito: '/destinazioni/filippine/el-nido',
      racconto:
        "Con il volo del mattino si arriva a Puerto Princesa, la capitale di Palawan, e da lì in van condiviso verso nord: cinque-sei ore tra risaie e montagne, con una sosta per il pranzo. I van si prenotano online o all'uscita dell'aeroporto; meglio uno che parta presto, per non arrivare con il buio. A El Nido si arriva nel tardo pomeriggio, in tempo per il tramonto sulla baia di Bacuit da Corong-Corong. In paese si paga la tassa ambientale e si prenotano i tour dei giorni seguenti.",
      tratte: [
        { da: 'Manila', a: 'Puerto Princesa', km: 590, minuti: 80, mezzo: 'volo' },
        { da: 'Aeroporto di Puerto Princesa', a: 'El Nido', km: 268, minuti: 250, mezzo: 'van condiviso', nelMioViaggio: '5-6 ore con la sosta' },
      ],
      luoghi: [
        {
          nome: 'Tassa ambientale di El Nido (ETDF)',
          biglietto: '400 PHP a persona, valida 10 giorni, solo contanti',
          nota: "Non è compresa nei tour prenotati online. Si conserva la ricevuta: la chiedono a ogni uscita in barca.",
          fonti: ['wikivoyage-elnido', 'suroy-elnido'],
        },
        {
          nome: 'Corong-Corong',
          gps: [11.16515, 119.39849],
          nota: 'A 5-10 minuti di tricycle dal paese, la zona più tranquilla, con il tramonto davanti.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'El Nido paese, comodo per tour e ristoranti ma rumoroso (guesthouse 20-40 €), oppure Corong-Corong, più calma (hotel 60-110 €).',
      nota: "La strada finale è piena di curve: chi soffre l'auto si siede davanti. Dal 29 marzo 2026 i voli diretti su El Nido (aeroporto di Lio) non partono più da Manila ma da Clark, Cebu e altri scali.",
      costiNoti: ['Volo Manila-Puerto Princesa indicativamente 40-90 €', 'Van per El Nido indicativamente 600-800 PHP', 'ETDF 400 PHP'],
    },
    {
      numero: 3,
      fino: 4,
      titolo: 'El Nido: le lagune e le spiagge nascoste',
      paginaSito: '/destinazioni/filippine/el-nido',
      racconto:
        "Il primo giorno il Tour A, quello delle lagune dell'isola di Miniloc: la Big Lagoon si attraversa in kayak tra pareti di calcare, la Secret Lagoon si raggiunge da un varco nella roccia, il pranzo si cucina a bordo e si mangia su una spiaggia. Il secondo giorno il Tour C, più al largo: Hidden Beach, Secret Beach e il santuario di Matinloc, con snorkeling intorno a Helicopter Island. Nel pomeriggio, in tricycle o scooter, Nacpan: quattro chilometri di sabbia chiara e palme per l'ultimo tramonto. Il Tour C è il primo a saltare con il mare mosso; in quel caso si ripiega sul B o sul D.",
      tratte: [
        { da: 'El Nido', a: 'Spiaggia di Nacpan', km: 20, minuti: 45, mezzo: 'tricycle o scooter' },
      ],
      luoghi: [
        {
          nome: 'Tour A: Big Lagoon e Secret Lagoon (Miniloc)',
          orari: 'Partenza a metà mattina, rientro nel tardo pomeriggio. Big Lagoon a fasce orarie dalle 7 alle 16, a numero chiuso',
          biglietto: 'Tour indicativamente 1.200-1.800 PHP con pranzo; ingresso Big Lagoon 200 PHP e kayak a parte',
          gps: [11.15474, 119.32087],
          nota: "Le agenzie prenotano la fascia: fissa il tour il giorno prima. Dal 2018 la Small Lagoon fa parte del Tour D, non si visita lo stesso giorno della Big Lagoon.",
          fonti: ['wikivoyage-elnido', 'rappler-lagune', 'osm'],
        },
        {
          nome: 'Tour C: Hidden Beach, Secret Beach e Matinloc',
          biglietto: 'Indicativamente 1.400-1.800 PHP con pranzo',
          gps: [11.18984, 119.28221],
          nota: "A Secret Beach si entra a nuoto da un'apertura nella roccia: solo con il mare calmo e seguendo la guida.",
          fonti: ['osm'],
        },
        {
          nome: 'Spiaggia di Nacpan',
          biglietto: 'Libera; tricycle andata e ritorno da concordare, 1.000-1.500 PHP',
          gps: [11.32215, 119.42838],
          nota: "Chiedi al tricycle di aspettare: al ritorno è difficile trovarne uno. Rientro prima del buio.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'El Nido o Corong-Corong.',
      nota: "Scarpe da scoglio, maschera propria, sacca impermeabile. Il prezzo del tour di solito non comprende ingressi e kayak: chiedi cosa è incluso prima di pagare.",
      costiNoti: ['Tour A e C indicativamente 2.600-3.600 PHP in tutto, più gli ingressi'],
    },
    {
      numero: 5,
      titolo: 'Traghetto per Coron',
      paginaSito: '/destinazioni/filippine/coron',
      racconto:
        "Con il traghetto veloce del mattino, in tre ore e mezza-quattro, si arriva a Coron, tra le isole del nord di Palawan. Le partenze vengono annullate con il mare mosso, più frequente tra luglio e ottobre e nei giorni di vento da nord-est. Coron Town, sull'isola di Busuanga, è un paese di porto. Nel tardo pomeriggio si sale al monte Tapyas, circa settecento gradini per il tramonto sulla baia, poi si scende in tricycle alle sorgenti calde di Maquinit, acqua salata a 40 °C tra le mangrovie.",
      tratte: [
        { da: 'El Nido', a: 'Coron', km: 150, minuti: 225, mezzo: 'traghetto veloce' },
      ],
      luoghi: [
        {
          nome: 'Monte Tapyas e sorgenti di Maquinit',
          biglietto: 'Tapyas gratuito; Maquinit circa 300 PHP; tricycle da concordare',
          gps: [12.00511, 120.20466],
          nota: 'Al Tapyas si sale con l\'acqua: i gradini sono al sole e verso il tramonto affollati.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Coron Town: guesthouse 20-40 €, hotel con piscina 50-90 € (scheda del viaggio).',
      nota: "Il biglietto si compra qualche giorno prima. Al porto di El Nido si paga una piccola tassa terminale e si pesano i bagagli. Pillole contro il mal di mare.",
      costiNoti: ['Traghetto El Nido-Coron indicativamente 1.800-3.500 PHP secondo compagnia e classe'],
    },
    {
      numero: 6,
      fino: 7,
      titolo: 'Coron: i laghi, le lagune e i relitti',
      paginaSito: '/destinazioni/filippine/coron',
      racconto:
        "Il primo giorno l'escursione classica: il lago Kayangan, con il belvedere sulla baia a metà della scalinata, il lago Barracuda, con l'acqua dolce sopra quella salata, e le Twin Lagoon, che si attraversano nuotando sotto una roccia o su una scaletta. Il Kayangan è sull'isola di Coron, terra dei Tagbanua, che ne gestiscono l'accesso con regole severe. Il secondo giorno, per chi ha il brevetto, due immersioni sulle navi giapponesi affondate nel settembre 1944; chi fa snorkeling si ferma allo Skeleton Wreck, a pochi metri. In alternativa, le isole di sabbia di Malcapuya, Banana e Bulog Dos.",
      tratte: [],
      senzaStrada: 'Giorni in barca da Coron Town. Partenza presto per arrivare al Kayangan prima delle altre barche.',
      luoghi: [
        {
          nome: 'Lago Kayangan',
          biglietto: 'Circa 300 PHP, in contanti, a parte rispetto al tour',
          gps: [11.95381, 120.22312],
          nota: 'In acqua il giubbotto è obbligatorio. Crema solare con parsimonia prima di entrare.',
          fonti: ['osm'],
        },
        {
          nome: 'Lago Barracuda',
          biglietto: 'Circa 200-250 PHP',
          gps: [11.95637, 120.21684],
          fonti: ['osm'],
        },
        {
          nome: 'Twin Lagoon',
          biglietto: 'Circa 200 PHP',
          gps: [11.94775, 120.20956],
          fonti: ['osm'],
        },
        {
          nome: 'Relitti giapponesi della baia di Coron',
          biglietto: 'Due immersioni indicativamente 4.000-5.500 PHP con attrezzatura',
          gps: [11.94129, 120.19193],
          nota: "Per i relitti profondi serve almeno il brevetto Advanced, le penetrazioni solo con formazione. Chiedi il rapporto guide-sub e porta il libretto dei brevetti.",
          fonti: ['osm'],
        },
        {
          nome: 'Isola di Malcapuya',
          biglietto: 'Tour delle isole di sabbia indicativamente 2.000-2.800 PHP, ingressi a parte',
          gps: [11.79065, 120.11484],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Coron Town.',
      nota: "Niente volo nelle 24 ore dopo le immersioni, e il giorno 8 si vola: le immersioni vanno nel giorno 7, non la mattina della partenza. Le Filippine non hanno camere iperbariche fuori da Manila: assicurazione specifica per le immersioni.",
      costiNoti: ['Tour dei laghi indicativamente 1.500-2.500 PHP più circa 700-750 PHP di ingressi'],
    },
    {
      numero: 8,
      titolo: 'Volo per Cebu e trasferimento a Moalboal',
      paginaSito: '/destinazioni/filippine/cebu-moalboal',
      racconto:
        "Dall'aeroporto di Busuanga, a una quarantina di minuti di van da Coron Town, si vola su Cebu, la grande città delle Visayas. Poi in auto o in bus verso sud-ovest fino a Moalboal, sulla costa. A Panagsama Beach il reef comincia sotto i ristoranti sul mare, e il primo snorkeling si fa entrando dalla scaletta. White Beach, più a nord, è la spiaggia di sabbia.",
      tratte: [
        { da: 'Coron (Busuanga)', a: 'Cebu', km: 470, minuti: 75, mezzo: 'volo' },
        { da: 'Aeroporto di Cebu-Mactan', a: 'Moalboal', km: 107, minuti: 110, mezzo: 'auto privata', nelMioViaggio: 'circa 3 ore in auto, 4 in bus' },
      ],
      luoghi: [
        {
          nome: 'Panagsama Beach',
          gps: [9.94663, 123.36615],
          nota: 'Guesthouse, ristoranti e centri di immersione sul mare; maschera e pinne a noleggio lungo la strada.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panagsama per il reef (guesthouse 20-35 €, resort con diving 45-80 €) o White Beach per la spiaggia.',
      nota: "Il bus Ceres parte dal South Bus Terminal di Cebu, meno di 250 PHP. L'auto privata costa indicativamente 3.000-4.000 PHP ed è più comoda con i bagagli.",
      costiNoti: ['Volo Busuanga-Cebu indicativamente 50-110 €'],
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Moalboal: le sardine e il canyoning di Kawasan',
      paginaSito: '/destinazioni/filippine/cebu-moalboal',
      racconto:
        "A pochi metri dalla riva di Panagsama vive un banco di milioni di sardine, che si muove come una nube: ci si nuota dentro con maschera e pinne, senza barca, la mattina presto. Lungo lo stesso reef si incontrano spesso le tartarughe. Il pomeriggio la barca per Pescador Island, con un muro di corallo. Il giorno dopo è il più attivo del viaggio: il canyoning di Kawasan scende il fiume Matutinao per alcune ore, con salti da 3 a 10 metri, tutti evitabili, scivoli e tratti a nuoto nell'acqua turchese, fino alle cascate. Si fa con guida, casco e giubbotto.",
      tratte: [
        { da: 'Moalboal', a: 'Badian (canyoning di Kawasan)', km: 25, minuti: 35 },
      ],
      luoghi: [
        {
          nome: 'Banco di sardine di Panagsama',
          biglietto: 'Gratuito, si paga il noleggio dell\'attrezzatura',
          gps: [9.94663, 123.36615],
          nota: 'Le ore centrali sono affollate: presto o nel tardo pomeriggio. Non toccare e non inseguire le tartarughe.',
          fonti: ['osm'],
        },
        {
          nome: 'Pescador Island',
          biglietto: 'Barca indicativamente 1.500-2.500 PHP a barca',
          gps: [9.92303, 123.34346],
          fonti: ['osm'],
        },
        {
          nome: 'Canyoning alle cascate di Kawasan',
          biglietto: 'Indicativamente 1.500-2.500 PHP con guida e transfer',
          gps: [9.802, 123.37394],
          nota: 'Scarpe chiuse da acqua, niente oggetti di valore, custodia impermeabile per il telefono. Partenza al mattino presto per evitare la folla.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Moalboal.',
      nota: "Questo itinerario non include Oslob: lì gli squali balena vengono nutriti per tenerli vicino alla riva, una pratica criticata dai biologi marini.",
    },
    {
      numero: 11,
      titolo: 'Da Moalboal a Bohol',
      paginaSito: '/destinazioni/filippine/bohol',
      racconto:
        "Giornata di trasferimento. Si torna a Cebu in auto o in bus e si prende il traghetto veloce OceanJet per Tagbilaran, sull'isola di Bohol: due ore di mare. Da Tagbilaran mezz'ora fino a Panglao, l'isola collegata da un ponte. Da Moalboal non partono barche dirette per Bohol; chi vuole evitare la città di Cebu scende fino a Oslob e prende la bangka per Panglao, una partenza al giorno in tarda mattinata. A Panglao la zona più vivace è Alona Beach.",
      tratte: [
        { da: 'Moalboal', a: 'Cebu (porto)', km: 93, minuti: 120, mezzo: 'auto o bus', nelMioViaggio: '3-4 ore' },
        { da: 'Cebu', a: 'Tagbilaran', km: 75, minuti: 120, mezzo: 'traghetto veloce OceanJet' },
        { da: 'Tagbilaran (porto)', a: 'Alona Beach (Panglao)', km: 17, minuti: 30 },
      ],
      luoghi: [
        {
          nome: 'OceanJet Cebu-Tagbilaran',
          biglietto: 'Indicativamente 900-1.000 PHP in classe turistica, 1.400-1.550 in business; tariffe cambiate più volte nel 2026 per il supplemento carburante',
          web: 'oceanjet.net',
          nota: "Biglietto online o al porto qualche giorno prima. Al terminal di Cebu si pagano a parte la tassa portuale e il bagaglio oltre la franchigia.",
          fonti: [],
        },
        {
          nome: 'Alona Beach',
          gps: [9.54845, 123.77339],
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panglao: guesthouse ad Alona 25-40 €, resort nelle baie di Dumaluan e Doljo 60-120 €.',
      costiNoti: ['Bangka Oslob-Panglao circa 1.000 PHP'],
    },
    {
      numero: 12,
      fino: 13,
      titolo: 'Bohol: Chocolate Hills, tarsi e Balicasag',
      paginaSito: '/destinazioni/filippine/bohol',
      racconto:
        "Il primo giorno l'interno con un autista: le chiese coloniali di Baclayon e Loboc, restaurate dopo il terremoto del 2013, il santuario dei tarsi di Corella, il pranzo sulle barche del fiume Loboc e, nel pomeriggio, le Chocolate Hills dal belvedere di Carmen, oltre mille colline coniche di calcare. Il tarsio è notturno e sensibile: si parla piano e niente flash. Il secondo giorno si esce in barca da Alona all'alba: nel canale si vedono spesso i delfini, poi Balicasag, piccolo santuario marino con un muro di corallo e molte tartarughe, e al ritorno la lingua di sabbia di Virgin Island.",
      tratte: [
        { da: 'Alona Beach', a: 'Chocolate Hills (Carmen)', km: 69, minuti: 90, mezzo: 'auto con autista' },
      ],
      luoghi: [
        {
          nome: 'Chocolate Hills, belvedere di Carmen',
          biglietto: "In contanti, alla biglietteria: l'aumento a 150 PHP previsto dal comune è sospeso da settembre 2025",
          gps: [9.79877, 124.16734],
          nota: '214 gradini fino al belvedere.',
          fonti: ['osm'],
        },
        {
          nome: 'Philippine Tarsier Sanctuary, Corella',
          biglietto: 'Alla biglietteria',
          gps: [9.69153, 123.95256],
          nota: 'Gestito da una fondazione. Evita i «santuari» lungo la strada con i tarsi in gabbia.',
          fonti: ['osm'],
        },
        {
          nome: 'Fiume Loboc e chiese coloniali',
          gps: [9.63642, 124.03094],
          nota: 'Spalle e ginocchia coperte in chiesa. La crociera con pranzo sul Loboc si paga a parte.',
          fonti: ['osm'],
        },
        {
          nome: 'Balicasag e Virgin Island',
          biglietto: 'Barca indicativamente 1.500-2.500 PHP a barca; a parte, in contanti, tassa del santuario e sbarco a Virgin Island',
          gps: [9.51729, 123.68438],
          nota: "Le barche partono da Alona prima delle sei. Non devono inseguire né circondare i delfini. A Balicasag si resta nelle zone indicate e non si cammina sul corallo.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'Panglao.',
      costiNoti: ['Auto con autista per la giornata indicativamente 2.500-3.500 PHP', 'Due immersioni a Balicasag indicativamente 3.000-4.000 PHP'],
    },
    {
      numero: 14,
      titolo: 'Volo per Siargao',
      paginaSito: '/destinazioni/filippine/siargao',
      racconto:
        "Da Panglao non ci sono voli diretti per Siargao: si vola via Cebu, da dove i voli per l'aeroporto di Sayak durano circa un'ora. Da Sayak a General Luna, il paese dei surfisti, ci vogliono circa tre quarti d'ora. La sera, con lo scooter, un primo giro fino alla passerella di Cloud 9, l'onda che ha reso famosa l'isola, per il tramonto.",
      tratte: [
        { da: 'Bohol (Panglao)', a: 'Cebu', km: 90, minuti: 40, mezzo: 'volo, oppure traghetto per Cebu' },
        { da: 'Cebu', a: 'Siargao (Sayak)', km: 260, minuti: 60, mezzo: 'volo' },
        { da: 'Aeroporto di Sayak', a: 'General Luna', km: 30, minuti: 45, mezzo: 'van condiviso' },
      ],
      luoghi: [
        {
          nome: 'Cloud 9',
          gps: [9.81333, 126.1644],
          nota: "Lo spot dei surfisti esperti, con la passerella di legno sul reef: il posto per il tramonto.",
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'General Luna: ostelli e guesthouse 20-40 €, bungalow sulla Tourism Road 50-100 €.',
      nota: "Lascia un margine ampio alla coincidenza a Cebu: i voli per Siargao sono piccoli e risentono del meteo. Scooter: fotografalo prima di partire, casco sempre, e niente guida di sera fuori dal paese.",
      costiNoti: ['Volo Cebu-Siargao indicativamente 50-120 €', 'Van dall\'aeroporto indicativamente 300-400 PHP', 'Scooter 350-500 PHP al giorno'],
    },
    {
      numero: 15,
      fino: 17,
      titolo: 'Siargao: isole, laguna e surf',
      paginaSito: '/destinazioni/filippine/siargao',
      racconto:
        "Il primo giorno l'island hopping a mezz'ora da General Luna: Naked Island, una lingua di sabbia senza un albero, al meglio con la bassa marea; Daku, con il villaggio di pescatori e il pranzo di pesce alla griglia; Guyam, un isolotto rotondo con le palme. Il secondo giorno verso nord-ovest, a Del Carmen, dove la barca attraversa le mangrovie fino alla laguna di Sugba, poi con la bassa marea le piscine di roccia di Magpupungko, a Pilar: con l'alta marea scompaiono. L'ultimo giorno una lezione di surf su un'onda per principianti, a Jacking Horse o a Pacifico secondo le condizioni, oppure la strada tra i palmeti.",
      tratte: [
        { da: 'General Luna', a: 'Del Carmen (laguna di Sugba)', km: 39, minuti: 60, mezzo: 'scooter o van' },
        { da: 'Del Carmen', a: 'Magpupungko (Pilar)', km: 45, minuti: 60, mezzo: 'scooter o van' },
      ],
      luoghi: [
        {
          nome: 'Naked, Daku e Guyam',
          biglietto: 'Tour condiviso indicativamente 1.500-2.200 PHP con pranzo; tasse delle isole a parte, poche decine di PHP',
          gps: [9.73486, 126.12593],
          nota: 'Su Naked Island non c\'è ombra: crema e cappello.',
          fonti: ['osm'],
        },
        {
          nome: 'Laguna di Sugba',
          biglietto: 'Barca indicativamente 1.600-2.500 PHP a barca, più l\'ingresso',
          gps: [9.90631, 125.90029],
          nota: "A volte l'accesso chiude per manutenzione: chiedi prima di partire.",
          fonti: ['osm'],
        },
        {
          nome: 'Piscine di roccia di Magpupungko',
          biglietto: 'Piccolo ingresso',
          gps: [9.87573, 126.1202],
          nota: "Solo con la bassa marea: guarda la tabella. Sulle rocce si scivola; niente tuffi dove non si vede il fondo.",
          fonti: ['osm'],
        },
        {
          nome: 'Jacking Horse',
          biglietto: 'Lezione con istruttore e tavola indicativamente 500-1.000 PHP l\'ora',
          gps: [9.81469, 126.16336],
          nota: 'Il reef sotto le onde è basso e tagliente: scarpette o muta corta, e si cade in piatto. Cloud 9 e le onde di reef sono per esperti.',
          fonti: ['osm'],
        },
      ],
      mangiare: [],
      dormire: 'General Luna.',
      nota: "Il giro di Sugba e Magpupungko in scooter è lungo: partenza presto e rientro prima del buio, oppure un van con autista. L'ultima sera si prepara il bagaglio e si restituisce lo scooter.",
    },
    {
      numero: 18,
      titolo: 'Rientro da Siargao',
      racconto:
        "Volo del mattino da Siargao su Cebu e coincidenza per l'Europa. Da Manila non ci sono più voli diretti per Siargao: chi riparte da Manila passa da Cebu o da Clark. Tra l'arrivo del volo interno e la partenza internazionale conviene lasciare almeno quattro-cinque ore, e se il biglietto lo consente è meglio dormire una notte a Cebu o a Manila.",
      tratte: [
        { da: 'General Luna', a: 'Aeroporto di Sayak', km: 30, minuti: 45, mezzo: 'van' },
        { da: 'Siargao', a: 'Cebu', km: 260, minuti: 60, mezzo: 'volo' },
      ],
      luoghi: [],
      mangiare: [],
      dormire: 'Nessun pernottamento, oppure una notte a Cebu o Manila prima del volo intercontinentale.',
      nota: "Van per l'aeroporto prenotato il giorno prima, partenza un'ora prima del check-in. Le franchigie dei voli interni sono basse: maschera, pinne e souvenir possono far superare il limite, e in aeroporto il supplemento costa di più.",
    },
  ],
  mappa: {
    percorso: ['Manila', 'Puerto Princesa', 'El Nido', 'Coron', 'Cebu', 'Moalboal', 'Cebu', 'Bohol', 'Cebu', 'Siargao'],
    ritorno: ['Siargao', 'Cebu'],
    legenda: "Linea piena: voli, van e traghetti da Manila a Siargao, con i passaggi da Cebu. Tratteggio: il volo di rientro su Cebu. Coste non disegnate.",
    notaTempi:
      "Strade: distanze OSRM su OpenStreetMap; i tempi sono arrotondati verso l'alto perché OSRM non conta traffico, tricycle e soste (nel viaggio, Puerto Princesa-El Nido 5-6 ore, Cebu-Moalboal 3-4 ore). Voli e traghetti: distanza in linea d'aria e tempi indicativi delle compagnie, da ricontrollare sugli orari del giorno.",
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Passaporto', valore: "Almeno sei mesi di validità residua dal giorno di arrivo.", fonti: ['vs'] },
        { voce: 'Visto', valore: "Non serve per turismo fino a 30 giorni: il timbro si riceve all'arrivo mostrando il biglietto di ritorno o di proseguimento verso un altro Paese. Le compagnie aeree lo controllano già all'imbarco in Italia. Diciotto giorni stanno dentro il limite.", fonti: ['vs'] },
        { voce: 'eTravel', valore: "Obbligatorio il modulo elettronico d'arrivo sul sito etravel.gov.ph, da compilare nelle 72 ore prima della partenza. Dà un QR che chiedono all'imbarco e all'arrivo. È gratuito: i siti che lo fanno pagare non servono.", fonti: ['vs', 'etravel'] },
        { voce: 'Valuta', valore: "Si possono portare fino a 50.000 PHP e l'equivalente di 10.000 dollari in valuta estera senza dichiararli.", fonti: ['vs'] },
        { voce: 'Medicinali', valore: "Solo la quantità per la durata del viaggio, con la ricetta del medico in inglese che indichi il motivo della cura.", fonti: ['vs'] },
        { voce: 'Droghe', valore: "Pene severissime anche per quantità minime, fino all'ergastolo.", fonti: ['vs'] },
        { voce: 'Fumo', valore: "Vietato nella maggior parte dei luoghi pubblici, anche all'aperto; anche lo svapo è vietato in molti spazi.", fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'Vaccini', valore: "Nessuno obbligatorio arrivando dall'Italia; la febbre gialla solo se si arriva o si transita da Paesi a rischio. Viaggiare Sicuri raccomanda polio (anche un richiamo) e, sentito il medico, epatite A e B, tifo e rabbia.", fonti: ['vs'] },
        { voce: 'Dengue', valore: "Presente in tutto il Paese, di più nella stagione delle piogge. La zanzara punge di giorno, soprattutto all'alba e al tramonto: repellente sempre e maniche lunghe. Con la febbre niente aspirina prima di un medico.", fonti: ['vs'] },
        { voce: 'Acqua', valore: 'Solo in bottiglia sigillata, niente ghiaccio di provenienza incerta.', fonti: ['vs'] },
        { voce: 'Ospedali', valore: "Le strutture pubbliche sono inadeguate, quelle private migliori ma care, e chiedono la garanzia di pagamento prima di curare.", fonti: ['vs'] },
        { voce: 'Assicurazione', valore: "Indispensabile, con spese mediche e rimpatrio sanitario, e con le immersioni comprese per chi le fa: le camere iperbariche esistono solo in cliniche private di Manila.", fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Cambio', valore: 'Il 2 dicembre 2026 la BCE dava 1 € = 69,47 pesos. Per 1.000 PHP conta circa 14,40 €.', fonti: ['bce'] },
        { voce: 'Contanti', valore: "Sulle isole servono per barche, tricycle, tasse ambientali e ingressi. A El Nido, Coron e Siargao gli ATM sono pochi, a volte vuoti nel fine settimana, e prendono 250-500 PHP di commissione: preleva a Manila o a Cebu." },
        { voce: 'Carte', valore: 'Accettate negli hotel, nei resort e nei ristoranti delle città.' },
        { voce: 'Cambiavalute', valore: 'Evita quelli di strada: meglio gli ATM delle banche o gli uffici di cambio nei centri commerciali.' },
        { voce: 'Tour', valore: 'Il prezzo esposto spesso non comprende tasse ambientali e ingressi: chiedi cosa è incluso prima di pagare.' },
      ],
    },
    {
      titolo: 'Muoversi, telefono, corrente',
      righe: [
        { voce: 'Voli interni', valore: "Cebu Pacific e Philippine Airlines; bagaglio in stiva spesso a parte, più caro in aeroporto che online. Le low cost cambiano spesso gli orari: guarda la mail il giorno prima." },
        { voce: 'Clark', valore: "Dal 29 marzo 2026 i voli con aerei a elica per El Nido, Coron, Siargao e altri scali minori sono passati dall'aeroporto di Manila a quello di Clark.", fonti: ['suroy-elnido'] },
        { voce: 'Città', valore: 'A Manila e Cebu c\'è Grab, per auto e taxi. Viaggiare Sicuri sconsiglia i mezzi pubblici urbani.', fonti: ['vs'] },
        { voce: 'Sulle isole', valore: 'Tricycle a prezzo da concordare, scooter 350-500 PHP al giorno, barche dei tour.' },
        { voce: 'Patente', valore: "Riconosciuta la patente internazionale modello Convenzione di Vienna. Per lo scooter serve comunque esperienza: è la causa più comune di incidenti tra i turisti.", fonti: ['vs'] },
        { voce: 'SIM', valore: "Smart, Globe e DITO in aeroporto, da registrare con il passaporto; diffuse le eSIM. Sulle isole e in barca il segnale va e viene." },
        { voce: 'Corrente', valore: '220 V, 60 Hz, prese di tipo A, B e C: porta un adattatore universale.' },
        { voce: 'Fuso orario', valore: "UTC+8 tutto l'anno: 7 ore avanti rispetto all'Italia in inverno, 6 con l'ora legale italiana.", fonti: ['vs'] },
        { voce: 'Prefissi', valore: 'Per chiamare le Filippine dall\'Italia 0063; per l\'Italia 0039.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima e tifoni',
      righe: [
        { voce: 'Dicembre-febbraio', valore: "Secco a Palawan e nelle Visayas, mare a volte mosso per il vento di nord-est. Siargao è nel periodo più piovoso. Natale e Capodanno sono il periodo più caro." },
        { voce: 'Marzo-maggio', valore: "Il periodo migliore per questo giro: secco ovunque, mare calmo. Aprile e maggio i mesi più caldi. La Settimana Santa riempie tutto." },
        { voce: 'Giugno-novembre', valore: "Stagione delle piogge e dei tifoni, con il picco tra agosto e ottobre. Viaggiare Sicuri indica tempeste e tifoni frequenti da giugno a dicembre. Barche e traghetti si fermano, i voli vengono cancellati.", fonti: ['vs'] },
        { voce: 'Durante un tifone', valore: "Si seguono PAGASA, l'ente meteo nazionale, e i segnali di allerta; la guardia costiera sospende le partenze. Tieni un giorno di riserva prima del volo internazionale.", fonti: ['vs', 'pagasa'] },
        { voce: 'Vulcani e terremoti', valore: "Il Paese è sull'Anello di Fuoco: per le allerte c'è PHIVOLCS.", fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Sicurezza (dicembre 2026)',
      righe: [
        { voce: 'Mindanao', valore: "Viaggiare Sicuri sconsiglia i viaggi in tutta Mindanao, con l'eccezione di Siargao, che al momento non presenta criticità. Da evitare l'arcipelago di Sulu e il mare tra il sud di Palawan e Sulu.", fonti: ['vs'] },
        { voce: 'Zone di cautela', valore: "La parte meridionale delle Visayas e il nord-est di Luzon. Nei luoghi affollati delle città e delle mete turistiche più note, compreso il sud di Cebu e Bohol, si evitano gli assembramenti.", fonti: ['vs'] },
        { voce: 'Microcriminalità', valore: "Borseggi e scippi, soprattutto in alcune zone di Metro Manila: fuori si gira con la fotocopia del passaporto e il contante del giorno.", fonti: ['vs'] },
        { voce: 'Mare', valore: "È il rischio vero: correnti, barche sovraccariche, partenze con il meteo in peggioramento. Sali solo su barche con i giubbotti a bordo e rinuncia quando la guardia costiera sospende le uscite." },
        { voce: 'Comportamento', valore: "Mai perdere la calma o alzare la voce; niente manifestazioni politiche; attenzione alle offerte di tassisti e sconosciuti.", fonti: ['vs'] },
        { voce: 'Registrati', valore: 'Su dovesiamonelmondo.it o con l\'app Viaggiare Sicuri.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Galateo',
      righe: [
        { voce: 'Po', valore: "«Po» alla fine della frase è una forma di rispetto: «salamat po», grazie. Si usa con chi è più grande o con chi serve." },
        { voce: 'Chiese', valore: 'Spalle e ginocchia coperte; durante la messa si visita in silenzio.' },
        { voce: 'Animali', valore: 'Tartarughe, delfini e tarsi non si toccano e non si inseguono; niente Oslob.' },
        { voce: 'Mance', valore: 'Non obbligatorie ma gradite a guide e barcaioli dei tour.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '12 giorni', valore: 'Solo Palawan e Bohol: Manila, El Nido (3 notti), Coron (3 notti), volo per Bohol (3 notti), rientro.' },
        { voce: '14 giorni', valore: "Fino al giorno 13, rientro da Bohol o Cebu. È la versione per dicembre-febbraio, quando Siargao è piovosa." },
        { voce: 'Spedizione in barca', valore: "Al posto del traghetto El Nido-Coron, una spedizione di 3-5 giorni tra le isole con notti in campi sulla spiaggia: costa molto di più." },
        { voce: 'Per sub', valore: 'Due giorni in più a Coron e, al posto di Siargao, Malapascua (squali volpe) o Anilao, vicino a Manila, per la macro.' },
        { voce: 'Port Barton', valore: 'Una o due notti tra Puerto Princesa ed El Nido, più tranquillo e meno caro.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergenze (polizia, ambulanza, vigili del fuoco)', valore: '911', fonti: ['911'] },
      { voce: 'Croce Rossa filippina', valore: '143', fonti: ['911'] },
      { voce: "Ambasciata d'Italia, cellulare di emergenza fuori orario", valore: '+63 917 537 5071', fonti: ['vs'] },
      { voce: 'Unità di crisi della Farnesina', valore: '+39 06 36225' },
    ],
    ambasciata: [
      {
        nome: "Ambasciata d'Italia a Manila",
        cosa: "Lun-gio 8:00-16:30, ven 8:00-14:30. Cellulare di emergenza nelle ore di chiusura: feriali fino alle 22, sabato, domenica e festivi 8-22",
        indirizzo: '5th floor, Tower B, 1 Campus Place, McKinley Hill, Taguig (Metro Manila)',
        telefono: '+63 2 8892 4531 · consolare.manila@esteri.it',
        web: 'ambmanila.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Makati Medical Center', cosa: "Manila, Makati. Indicato anche da Viaggiare Sicuri", indirizzo: '2 Amorsolo Street, Legaspi Village, Makati City', telefono: '+63 2 8888 8999', stato: 'ufficiale', fonti: ['fcdo-ospedali', 'vs'] },
      { nome: "St. Luke's Medical Center BGC", cosa: 'Manila, Taguig', indirizzo: '32nd Street corner Rizal Drive, Bonifacio Global City, Taguig', telefono: '+63 2 8789 7700', stato: 'ufficiale', fonti: ['fcdo-ospedali', 'vs'] },
      { nome: 'Chong Hua Hospital', cosa: 'Cebu città, ospedale privato con servizio per pazienti internazionali', indirizzo: 'Don Mariano Cui St. corner J. Llorente St., Cebu City', telefono: '+63 32 255 8000', web: 'chonghua.com.ph', stato: 'ufficiale', fonti: ['chonghua'] },
      { nome: 'Adventist Hospital Palawan', cosa: 'Puerto Princesa, il riferimento più vicino per El Nido e Coron', indirizzo: 'Junction 2, San Pedro, Puerto Princesa City', telefono: '+63 48 433 2156', stato: 'non-provato', avviso: "Numero letto nell'elenco di emergenza della città; altre fonti danno +63 48 433 1247.", fonti: ['puerto-emergenze'] },
      { nome: 'Ramiro Community Hospital', cosa: 'Bohol, Tagbilaran', indirizzo: '0139 Gallares Street, Poblacion II, Tagbilaran City', telefono: '+63 38 411 3515', stato: 'non-provato', avviso: 'Dato da fonti giornalistiche e directory, non da un sito ufficiale.', fonti: ['ramiro'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Siti ufficiali',
      voci: [
        { nome: 'eTravel', cosa: "Modulo elettronico d'arrivo, gratuito", web: 'etravel.gov.ph', stato: 'ufficiale', fonti: ['etravel'] },
        { nome: 'Bureau of Immigration', cosa: 'Ingresso e proroghe del soggiorno', indirizzo: 'Magallanes Drive, Intramuros, Manila', web: 'immigration.gov.ph', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'PAGASA', cosa: 'Previsioni e allerte dei tifoni', web: 'pagasa.dost.gov.ph', stato: 'ufficiale', fonti: ['pagasa'] },
        { nome: 'PHIVOLCS', cosa: 'Allerte per vulcani e terremoti', web: 'phivolcs.dost.gov.ph', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Viaggiare Sicuri', cosa: 'Scheda Filippine aggiornata', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Trasporti',
      nota: 'Compagnie citate nel viaggio. Orari e tariffe cambiano spesso: controlla sui loro siti vicino alla partenza.',
      voci: [
        { nome: 'Cebu Pacific', cosa: 'Voli interni, anche Cebu-Siargao e Busuanga', web: 'cebupacificair.com', stato: 'non-provato', fonti: [] },
        { nome: 'Philippine Airlines', cosa: 'Voli interni e internazionali', web: 'philippineairlines.com', stato: 'non-provato', fonti: [] },
        { nome: 'OceanJet', cosa: 'Traghetto veloce Cebu-Tagbilaran', web: 'oceanjet.net', stato: 'non-provato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Manila e Cebu-Italia', nota: 'nessun volo diretto dall\'Italia' },
      { voce: 'Voli interni (4 tratte)', costo: '200-400 €', nota: 'indicativo, bagaglio in stiva a parte' },
      { voce: 'Van Puerto Princesa-El Nido', costo: '600-800 PHP' },
      { voce: 'Tassa ambientale di El Nido', costo: '400 PHP' },
      { voce: 'Tour A e C a El Nido', costo: '2.600-3.600 PHP', nota: 'più ingressi e kayak' },
      { voce: 'Traghetto El Nido-Coron', costo: '1.800-3.500 PHP' },
      { voce: 'Tour dei laghi di Coron con ingressi', costo: '2.200-3.250 PHP' },
      { voce: 'Due immersioni sui relitti (facoltativo)', costo: '4.000-5.500 PHP' },
      { voce: 'Auto Cebu-Moalboal', costo: '3.000-4.000 PHP', nota: 'a mezzo; bus meno di 250 PHP' },
      { voce: 'Canyoning di Kawasan', costo: '1.500-2.500 PHP' },
      { voce: 'OceanJet Cebu-Tagbilaran', costo: '900-1.000 PHP' },
      { voce: 'Autista a Bohol e barca per Balicasag', costo: '4.000-6.000 PHP', nota: 'a mezzo, da dividere' },
      { voce: 'Island hopping e laguna di Sugba a Siargao', costo: '3.100-4.700 PHP' },
      { voce: 'Lezione di surf', costo: '500-1.000 PHP l\'ora' },
      { voce: 'Scooter (6-8 giorni)', costo: '350-500 PHP al giorno' },
      { voce: 'Alloggi (17 notti)', nota: '40-100 € a notte a camera in fascia media' },
      { voce: 'Pasti', nota: '15-30 € al giorno; carinderie 2-4 €' },
      { voce: 'eSIM o SIM' },
    ],
    nota: "Prezzi indicativi delle schede del viaggio (ottobre 2026), da ricontrollare. Il viaggio stima 1.600-2.600 € a persona in due per 18 giorni, voli internazionali esclusi.",
    cambio: 'Cambio di riferimento BCE del 2 dicembre 2026: 1 € = 69,47 PHP. Per 1.000 PHP conta circa 14,40 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    {
      gruppo: 'Documenti e soldi',
      voci: ['Passaporto con 6 mesi di validità', 'Biglietto di uscita dalle Filippine', 'QR di eTravel', 'Polizza con spese mediche, rimpatrio e immersioni', 'Brevetto e libretto delle immersioni', 'Ricetta in inglese per i farmaci', 'Carta di credito e una di riserva', 'Pesos prelevati a Manila o Cebu', 'Fotocopia del passaporto', 'Questa guida stampata'],
    },
    {
      gruppo: 'Mare',
      voci: ['Maschera propria', 'Scarpe da scoglio', 'Sacca impermeabile', 'Custodia impermeabile per il telefono', 'Muta corta o lycra', 'Crema solare reef-safe', 'Cappello e occhiali'],
    },
    {
      gruppo: 'Vestiti',
      voci: ['Vestiti leggeri', 'Maniche lunghe per il tramonto (zanzare)', 'K-way', 'Un capo che copra spalle e ginocchia per le chiese', 'Sandali'],
    },
    {
      gruppo: 'Tecnica e salute',
      voci: ['Adattatore universale', 'Power bank', 'Mappe offline', 'Repellente', 'Pillole contro il mal di mare', 'Farmaci personali e kit di primo soccorso', 'Borsa morbida: le franchigie dei voli interni sono basse'],
    },
  ],
  lingua: {
    nome: 'Filippino (tagalog), con la pronuncia',
    pronuncia:
      "Si legge quasi come si scrive, con le vocali dell'italiano. «ng» è nasale come in «panca», «mga» si legge «manga». L'accento è segnato sulla trascrizione. L'inglese si parla quasi ovunque; nelle Visayas e a Siargao la lingua di casa è il cebuano, ma il filippino si capisce.",
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno (di mattina)', loc: 'ma-gan-dàng u-mà-ga', scritto: 'Magandang umaga' },
        { it: 'Buonasera', loc: 'ma-gan-dàng ga-bì', scritto: 'Magandang gabi' },
        { it: 'Grazie', loc: 'sa-là-mat po', scritto: 'Salamat po', nota: 'in cebuano «salamat» va bene lo stesso' },
        { it: 'Prego', loc: 'wa-làng a-nù-man', scritto: 'Walang anuman' },
        { it: 'Sì · No', loc: 'o-ò · hin-dì', scritto: 'Oo · Hindi' },
        { it: 'Mi scusi', loc: 'pa-sèn-scia na po', scritto: 'Pasensya na po' },
        { it: 'Arrivederci', loc: 'pa-àa-lam', scritto: 'Paalam' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: "Dov'è…?", loc: 'na-sà-an ang…?', scritto: 'Nasaan ang…?' },
        { it: 'Il bagno', loc: 'ban-yo · si-àr', scritto: 'Banyo · CR', nota: 'CR, «comfort room», è la parola più usata' },
        { it: 'Quanto costa?', loc: 'mag-kà-no po?', scritto: 'Magkano po?' },
        { it: 'È troppo caro', loc: 'ma-hàl na-màn', scritto: 'Mahal naman' },
        { it: 'Parla inglese?', loc: 'ma-rù-nong ka bang mag-in-glès?', scritto: 'Marunong ka bang mag-Ingles?' },
        { it: 'Non capisco', loc: 'hin-dì ko na-ìin-tin-di-hàn', scritto: 'Hindi ko naiintindihan' },
        { it: 'Fermi qui, per favore', loc: 'pa-ra po', scritto: 'Para po', nota: 'per scendere da tricycle e jeepney' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Acqua', loc: 'tù-big', scritto: 'Tubig' },
        { it: 'Senza ghiaccio', loc: 'wa-làng ye-lo', scritto: 'Walang yelo' },
        { it: 'Buonissimo', loc: 'ma-sa-ràp', scritto: 'Masarap' },
        { it: 'Il conto, per favore', loc: 'bil po', scritto: 'Bill po' },
        { it: 'Non piccante', loc: 'hin-dì ma-an-hàng', scritto: 'Hindi maanghang' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'tù-long!', scritto: 'Tulong!' },
        { it: 'Chiami un medico', loc: 'tu-mà-waag ka ng dok-tòr', scritto: 'Tumawag ka ng doktor' },
        { it: 'Ospedale', loc: 'o-spi-tàl', scritto: 'Ospital' },
        { it: 'Polizia', loc: 'pu-lìs', scritto: 'Pulis' },
        { it: 'Sto male', loc: 'mas-sà-ma ang pa-kiràm-dam ko', scritto: 'Masama ang pakiramdam ko' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'i-sà', scritto: 'isa' },
    { it: '2', loc: 'da-la-wà', scritto: 'dalawa' },
    { it: '3', loc: 'tat-lò', scritto: 'tatlo' },
    { it: '4', loc: 'à-pat', scritto: 'apat' },
    { it: '5', loc: 'li-mà', scritto: 'lima' },
    { it: '6', loc: 'a-nìm', scritto: 'anim' },
    { it: '7', loc: 'pi-tò', scritto: 'pito' },
    { it: '8', loc: 'wa-lò', scritto: 'walo' },
    { it: '9', loc: 'si-yàm', scritto: 'siyam' },
    { it: '10', loc: 'sam-pù', scritto: 'sampu' },
    { it: '100', loc: 'san-dà-an', scritto: 'sandaan' },
    { it: '1.000', loc: 'san-li-bò', scritto: 'sanlibo', nota: 'per prezzi e orari si usano spesso i numeri in inglese o in spagnolo' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/filippine-itinerario' },
    { titolo: 'Filippine, la scheda paese', path: '/destinazioni/filippine' },
    { titolo: 'El Nido', path: '/destinazioni/filippine/el-nido' },
    { titolo: 'Coron', path: '/destinazioni/filippine/coron' },
    { titolo: 'Cebu e Moalboal', path: '/destinazioni/filippine/cebu-moalboal' },
    { titolo: 'Bohol e Panglao', path: '/destinazioni/filippine/bohol' },
    { titolo: 'Siargao', path: '/destinazioni/filippine/siargao' },
  ],
  consultate: 'Consultate il 3 dicembre 2026. Prezzi, orari e corse cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    "Tutti i prezzi di tour, barche, van, traghetti El Nido-Coron e OceanJet, immersioni, canyoning e lezioni di surf: indicativi, dalle schede del sito (ottobre 2026), senza un listino ufficiale",
    'Ingressi di Kayangan, Barracuda e Twin Lagoon, fissati dal comune e dai Tagbanua: riportati solo da operatori e blog',
    "Tariffe delle Chocolate Hills e del santuario dei tarsi; orario della bangka Oslob-Panglao",
    "Rotte dei voli interni dopo il passaggio a Clark del 29 marzo 2026: quale compagnia vola oggi su El Nido e se resta un volo Manila-Busuanga",
    "Telefono dell'Adventist Hospital Palawan (due numeri diversi) e del Ramiro Community Hospital; ospedali a El Nido, Coron, Moalboal e Siargao",
    'Numeri della guardia costiera filippina: fonti diverse e datate',
    "Tempi reali di strada: OSRM sottostima, i tempi in tabella sono arrotondati con quelli del viaggio",
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina), scheda Filippine (agg. 24/3/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PHL' },
    { id: 'etravel', titolo: 'eTravel, portale ufficiale', url: 'https://etravel.gov.ph/' },
    { id: 'bce', titolo: 'BCE, cambio di riferimento EUR/PHP (2/12/2026)', url: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-php.en.html' },
    { id: 'pagasa', titolo: 'PAGASA, ente meteorologico filippino', url: 'https://www.pagasa.dost.gov.ph/' },
    { id: '911', titolo: 'Philstar, «Emergency? Just dial 911» (12/9/2025)', url: 'https://www.philstar.com/nation/2025/09/12/2472212/emergency-just-dial-911-dilg' },
    { id: 'fcdo-ospedali', titolo: 'UK Government, medici e strutture sanitarie nelle Filippine (agg. 5/2/2024)', url: 'https://www.gov.uk/government/publications/philippines-list-of-medical-facilities/philippines-medical-facilities' },
    { id: 'chonghua', titolo: 'Chong Hua Hospital, contatti', url: 'https://chonghua.com.ph/contact/' },
    { id: 'puerto-emergenze', titolo: 'Città di Puerto Princesa, numeri di emergenza', url: 'https://puertoprincesa.ph/city-emergency-contacts/' },
    { id: 'ramiro', titolo: 'Bohol Chronicle, Ramiro Community Hospital', url: 'https://boholchronicle.com.ph/?p=84348' },
    { id: 'wikivoyage-elnido', titolo: 'Wikivoyage, El Nido (tassa ETDF)', url: 'https://en.wikivoyage.org/wiki/El_Nido' },
    { id: 'suroy-elnido', titolo: 'Suroy, guida di El Nido 2026 e voli spostati a Clark', url: 'https://suroy.ph/el-nido-travel-guide/' },
    { id: 'rappler-lagune', titolo: 'Rappler, numero chiuso nelle lagune di El Nido (2018)', url: 'https://www.rappler.com/nation/218436-el-nido-palawan-carrying-capacity-policy-takes-effect-december-2018' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM, percorsi stradali su OpenStreetMap', url: 'https://project-osrm.org' },
  ],
}
