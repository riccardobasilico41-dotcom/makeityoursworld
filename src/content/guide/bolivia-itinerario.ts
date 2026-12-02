import type { Guida } from './types'

/**
 * Guida PDF «Bolivia in 19 giorni». Il racconto viene da
 * src/content/viaggi/49-bolivia-itinerario.md e dalle schede
 * src/content/destinazioni/bolivia.ts, src/content/esperienze/bolivia.ts.
 * Nel markdown i passaggi in prima persona sono ancora bozze da confermare:
 * qui il testo è impersonale e non aggiunge ricordi.
 *
 * Documenti, sicurezza, ambasciata, numeri di emergenza, cambio e voli
 * verificati sul web il 2/12/2026 (Viaggiare Sicuri, Foreign Office,
 * Banco Central de Bolivia, BCE). Le tariffe dei siti in bolivianos vengono
 * dalle schede del sito e dalla stampa boliviana: dal 29 giugno 2026 il
 * boliviano fluttua, quindi vanno riconfermate.
 *
 * Strada: OSRM su dati OpenStreetMap, traffico libero. Voli: distanza in
 * linea d'aria. Coordinate: OpenStreetMap, riprese dalle schede del sito.
 */

export const guidaBoliviaItinerario: Guida = {
  slug: 'bolivia-itinerario',
  tripSlug: 'bolivia-itinerario',
  paese: 'Bolivia',
  titolo: 'Bolivia',
  sottotitolo:
    "Diciannove giorni da La Paz al Salar de Uyuni, al Titicaca, a Potosí e Sucre, fino alle pampas dell'Amazzonia. Quota, contanti, blocchi stradali: tutto quello che serve sapere prima.",
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Questo viaggio sale a scalini. Si atterra a El Alto, a oltre 4.000 metri, si passano due giorni a La Paz solo per abituarsi alla quota, poi il Titicaca, la Carretera de la Muerte, tre giorni di 4x4 tra il Salar de Uyuni e le lagune del Sud Lípez, le miniere di Potosí, la Sucre coloniale. Alla fine un volo di quaranta minuti scende al caldo umido delle pampas del Rio Yacuma.",
    "Sul sito c'è l'itinerario giorno per giorno. Qui ci sono le tratte con chilometri e tempi, le coordinate dei posti, i biglietti noti, le regole per scegliere l'operatore del tour di Uyuni e della Carretera, i numeri da avere in tasca e quello che è cambiato nel 2026: il boliviano non è più a cambio fisso, il governo ha dichiarato lo stato d'emergenza contro i blocchi stradali, sulla rotta per Rurrenabaque vola una sola compagnia.",
    "Le informazioni pratiche sono state ricontrollate il 2 dicembre 2026 sulle fonti elencate in fondo. In Bolivia prezzi, voli e condizioni delle strade cambiano più che altrove: prima di pagare qualcosa di importante, guarda la fonte ufficiale e chiedi sul posto.",
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con chilometri e tempi su strada, durata dei voli, coordinate GPS e un QR verso la pagina del sito',
    'La quota spiegata tappa per tappa: dove si dorme, a che altezza, cosa evitare nei primi giorni',
    'Soldi nel 2026: il boliviano fluttua dal 29 giugno, 1 € vale circa 13 bolivianos, servono dollari puliti e contanti per tour e ingressi',
    "Stato d'emergenza, blocchi stradali e falsi poliziotti: cosa dicono Viaggiare Sicuri e il Foreign Office a dicembre 2026",
    'Ambasciata a La Paz con il cellulare di emergenza, consolato onorario di Sucre, cliniche di La Paz',
    'Budget, valigia per quota e Amazzonia, frasario spagnolo con qualche parola di aymara e quechua',
  ],
  tappe: [
    { nome: 'La Paz', gps: [-16.49571, -68.13356], giorno: 'G1-2 · G5-7 · G15 · G19', etichetta: 'destra' },
    { nome: 'Tiwanaku', gps: [-16.55479, -68.67343], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Copacabana', gps: [-16.16658, -69.08564], giorno: 'G3-5', etichetta: 'sinistra' },
    { nome: 'Isla del Sol', gps: [-16.03871, -69.14526], giorno: 'G4-5', etichetta: 'sopra' },
    { nome: 'Carretera de la Muerte', gps: [-16.29204, -67.80457], giorno: 'G6', etichetta: 'destra' },
    { nome: 'Uyuni', gps: [-20.46, -66.825], giorno: 'G8 · G10-11', etichetta: 'destra' },
    { nome: 'Isla Incahuasi', gps: [-20.24278, -67.62528], giorno: 'G8', etichetta: 'sinistra' },
    { nome: 'Laguna Colorada', gps: [-22.19861, -67.78111], giorno: 'G9', etichetta: 'sinistra' },
    { nome: 'Laguna Verde', gps: [-22.795, -67.825], giorno: 'G10', etichetta: 'sotto' },
    { nome: 'Potosí', gps: [-19.58891, -65.7535], giorno: 'G11-12', etichetta: 'destra' },
    { nome: 'Sucre', gps: [-19.04788, -65.25951], giorno: 'G13-15', etichetta: 'destra' },
    { nome: 'Rurrenabaque', gps: [-14.44222, -67.52833], giorno: 'G16 · G18-19', etichetta: 'sinistra' },
    { nome: 'Santa Rosa del Yacuma', gps: [-14.07968, -66.79241], giorno: 'G16-18', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'La Paz, due giorni per la quota',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        "L'aereo atterra a El Alto, oltre i 4.000 metri, e in poche ore si passa dal livello del mare alla quota più alta della prima settimana. Il primo giorno il programma è riposare: acqua, mate di coca, una passeggiata breve e cena leggera. Il secondo giorno si gira di più ma piano: le teleferiche di Mi Teleférico (rossa e gialla per la vista sulla conca), il Mercado de las Brujas vicino a San Francisco, la Valle de la Luna in taxi nel pomeriggio. Chi è a La Paz di domenica può vedere le cholitas luchadoras a El Alto.",
      tratte: [
        { da: 'Aeroporto di El Alto (LPB)', a: 'Centro di La Paz (Plaza Murillo)', km: 11, minuti: 16, mezzo: 'taxi, 30-45 minuti con il traffico' },
        { da: 'Centro di La Paz', a: 'Valle de la Luna', km: 12, minuti: 15, mezzo: 'taxi' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di El Alto (LPB)', gps: [-16.5133, -68.1923], nota: "Oltre 4.000 metri. Usa un taxi dell'aeroporto con prezzo fissato prima di salire o il transfer dell'hotel: Viaggiare Sicuri consiglia solo taxi autorizzati, prenotati.", fonti: ['vs', 'osm'] },
        { nome: 'Mi Teleférico', orari: 'Tutti i giorni; orari per linea sul sito', biglietto: '3 bolivianos la prima linea, 2 a ogni cambio', web: 'miteleferico.bo', gps: [-16.49148, -68.14482], nota: 'Rete di funivie urbane, linea rossa e gialla per il panorama. Fino a El Alto si sale oltre i 4.000 metri.', fonti: ['eju-teleferico', 'osm'] },
        { nome: 'Plaza Murillo', gps: [-16.49571, -68.13356], nota: 'Palazzo del Governo, Parlamento, cattedrale. Con le manifestazioni la polizia chiude gli accessi.', fonti: ['osm'] },
        { nome: 'Basilica di San Francisco e Mercado de las Brujas', indirizzo: 'Plaza San Francisco, calle Linares e Sagárnaga', gps: [-16.49648, -68.13736], nota: 'Il mercato è a pochi minuti in salita dalla basilica. Chiedi prima di fotografare le persone.', fonti: ['osm'] },
        { nome: 'Valle de la Luna', indirizzo: 'Mallasa, zona sud', biglietto: 'Circa 15 bolivianos', gps: [-16.56762, -68.09379], nota: "Circa un'ora di visita.", fonti: ['osm'] },
        { nome: 'El Alto, cholitas luchadoras', gps: [-16.49783, -68.17063], nota: 'Di solito la domenica pomeriggio al Multifuncional di El Alto, orari variabili. La feria 16 de Julio è il giovedì e la domenica. El Alto di sera meglio non girarla a piedi.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Sopocachi per ristoranti e serate, San Pedro e il centro per i prezzi e la vicinanza alle agenzie. Il nome dell'alloggio non è annotato nel viaggio.",
      nota: 'La Paz sta a circa 3.640 metri. Niente alcol e niente sforzi i primi due giorni. Mal di testa e fiato corto sono normali; vomito, confusione o difficoltà a camminare dritto no: scendi di quota e vai da un medico.',
      costiNoti: ['Teleferica 3 bolivianos (circa 0,23 €), 2 a ogni cambio di linea', 'Valle de la Luna circa 15 bolivianos (circa 1,20 €)'],
    },
    {
      numero: 3,
      titolo: 'Tiwanaku e Copacabana',
      paginaSito: '/destinazioni/bolivia/titicaca-boliviano',
      racconto:
        "In mattinata le rovine di Tiwanaku, capitale di una civiltà precedente agli Inca: il tempio semisotterraneo, il Kalasasaya con la Porta del Sole, Puma Punku e i due musei, un paio d'ore in tutto. Poi verso il lago, con lo stretto di Tiquina: i passeggeri attraversano su una barchetta, il mezzo su una chiatta di legno. A Copacabana si sale al Cerro Calvario per il tramonto, piano, perché si è a 3.800 metri. A cena trucha, la trota del lago.",
      tratte: [
        { da: 'La Paz', a: 'Tiwanaku', km: 69, minuti: 71 },
        { da: 'Tiwanaku', a: 'Copacabana (stretto di Tiquina)', km: 172, minuti: 171, mezzo: 'con la traversata di Tiquina' },
      ],
      luoghi: [
        { nome: 'Tiwanaku, sito e musei', biglietto: 'Biglietto unico circa 100 bolivianos per gli stranieri (15 per i boliviani), con Kalasasaya, Puma Punku e i musei lítico e cerámico', web: 'tiwanaku.gob.bo', gps: [-16.55479, -68.67343], nota: 'Meglio la mattina. Tour da La Paz che combinano Tiwanaku e il trasferimento al lago sono la soluzione più comoda.', fonti: ['lostiempos-tiwanaku', 'osm'] },
        { nome: 'Puma Punku', gps: [-16.56169, -68.67959], nota: 'Incluso nel biglietto unico.', fonti: ['lostiempos-tiwanaku', 'osm'] },
        { nome: 'Stretto di Tiquina', gps: [-16.22172, -68.85297], biglietto: 'Barchetta per i passeggeri: pochi bolivianos', fonti: ['osm'] },
        { nome: 'Basilica di Copacabana', biglietto: 'Ingresso libero', gps: [-16.16658, -69.08564], nota: 'Nel fine settimana la benedizione delle auto davanti alla basilica.', fonti: ['osm'] },
        { nome: 'Cerro Calvario', gps: [-16.16169, -69.09129], nota: 'Salita di 30-40 minuti, ripida. Arriva mezz\'ora prima del tramonto.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Copacabana, vicino al lungolago o alla basilica. A Copacabana i bancomat sono pochi: arriva con i contanti.',
      nota: 'Viaggiare Sicuri segnala rapine violente e sequestri lampo ai danni di stranieri nei dintorni del Titicaca, e il Foreign Office consiglia un bus diretto tra Copacabana e La Paz. Chi entra o esce dal Perù a Kasani deve avere i timbri di uscita e di entrata su entrambi i lati.',
      costiNoti: ['Tiwanaku circa 100 bolivianos (circa 7,70 €)'],
    },
    {
      numero: 4,
      fino: 5,
      titolo: "L'Isla del Sol e il ritorno a La Paz",
      paginaSito: '/destinazioni/bolivia/titicaca-boliviano',
      racconto:
        "La barca collettiva del mattino porta all'Isla del Sol, a Yumani o a Challapampa. Sull'isola si cammina sulla dorsale, sempre intorno ai 4.000 metri, tra terrazzamenti, Chincana e la Roca Sagrada; ogni comunità chiede un piccolo pedaggio. Dormirci una notte permette di avere l'isola senza i gruppi in giornata. La mattina dopo la Scalinata inca di Yumani all'alba, poi la barca per Copacabana e il bus per La Paz.",
      tratte: [
        { da: 'Copacabana', a: 'Isla del Sol (Yumani)', km: 15, minuti: 90, mezzo: 'barca collettiva, 1 ora e mezza-2 ore' },
        { da: 'Copacabana', a: 'La Paz', km: 147, minuti: 153, mezzo: 'bus turistico, 3,5-4 ore con Tiquina' },
      ],
      luoghi: [
        { nome: 'Isla del Sol: Chincana e Roca Sagrada', gps: [-15.99028, -69.20278], biglietto: 'Pedaggi delle comunità, in contanti', nota: 'Le tensioni tra le comunità hanno a tratti chiuso la parte nord: chiedi sul posto prima di programmare tutta la dorsale.', fonti: ['osm'] },
        { nome: 'Yumani, Scalinata inca e Fonte', gps: [-16.03871, -69.14526], fonti: ['osm'] },
        { nome: 'Museo di Challapampa', gps: [-15.99737, -69.18305], fonti: ['osm'] },
        { nome: 'Pilko Kaina', gps: [-16.04867, -69.14421], biglietto: 'Piccolo pedaggio della comunità', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Una notte sull'isola in una struttura semplice, senza riscaldamento: le notti sono fredde tutto l'anno. Poi La Paz. Sull'isola niente bancomat e niente carte.",
      nota: "Il Foreign Office avverte che le barche sul Titicaca sono spesso molto essenziali: controlla che ci siano i giubbotti di salvataggio. Lascia il bagaglio grande in hotel a Copacabana e porta sull'isola solo lo zaino.",
    },
    {
      numero: 6,
      titolo: 'La Carretera de la Muerte in mountain bike',
      paginaSito: '/esperienze/bolivia/carretera-de-la-muerte',
      racconto:
        "La discesa sulla vecchia strada degli Yungas: circa 64 km e oltre 3.400 metri di dislivello, dal passo di La Cumbre (4.650 m) alla foresta di Yolosa (1.200 m). Si parte al freddo e si arriva al caldo umido. Su questa attività il prezzo del tour conta per la sicurezza: quasi tutti gli incidenti riportati riguardano operatori economici con bici mal tenute e gruppi numerosi. Rientro a La Paz in serata.",
      tratte: [
        { da: 'La Paz', a: 'La Cumbre (partenza)', km: 23, minuti: 24, mezzo: 'furgone dell\'operatore' },
        { da: 'La Cumbre', a: 'Yolosa', km: 64, minuti: 300, mezzo: 'mountain bike, in discesa con soste' },
      ],
      luoghi: [
        { nome: 'Carretera de la Muerte (Camino a los Yungas)', gps: [-16.29204, -67.80457], biglietto: 'Tour con bici e guida 80-170 dollari secondo l\'operatore; pedaggio delle comunità circa 50 bolivianos, spesso a parte', nota: 'Chiedi prima che bici userai, quante persone per guida, se ci sono protezioni complete, kit di primo soccorso e mezzo di appoggio. Il Foreign Office raccomanda di controllare bici e attrezzatura di sicurezza.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'La Paz.',
      nota: 'Solo dopo i giorni di acclimatamento e nella stagione secca. Il Foreign Office segnala anche diffidenza verso chi fotografa nelle zone di coltivazione della coca come gli Yungas.',
      costiNoti: ['Operatori premium 120-170 dollari, economici 80-100 (dalla scheda esperienza del sito)'],
    },
    {
      numero: 7,
      titolo: 'El Alto e il bus notturno per Uyuni',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        "Giornata di passaggio. Se cade di giovedì o domenica, il mercato di El Alto, uno dei più grandi del Sud America, raggiunto in teleferica. Altrimenti la Calle Jaén e i suoi musei, e un giro per fare scorta di contanti, perché nei giorni seguenti i bancomat diventano rari. Zaino per tre giorni di 4x4 con strati pesanti. La sera il bus notturno per Uyuni; il volo BoA impiega circa un'ora.",
      tratte: [
        { da: 'La Paz', a: 'Uyuni', km: 538, minuti: 600, mezzo: 'bus notturno, circa 10 ore (in volo circa 1 ora)' },
      ],
      luoghi: [
        { nome: 'Calle Jaén', gps: [-16.49223, -68.13587], nota: 'La via coloniale meglio conservata, con piccoli musei municipali.', fonti: ['osm'] },
        { nome: 'Terminal de buses di La Paz', gps: [-16.49029, -68.14286], nota: 'Le compagnie turistiche per Uyuni partono anche da uffici propri in centro: chiedi dove al momento della prenotazione.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Sul bus notturno.',
      nota: 'Viaggiare Sicuri segnala molti furti di soldi e documenti nelle stazioni e sui mezzi della tratta La Paz-Oruro-Uyuni, e sconsiglia in generale bus e minibus extraurbani per gli incidenti. Se prendi il bus, scegli una compagnia turistica con cinture e tieni passaporto e soldi addosso. Un biglietto «condicionado» vuol dire che la compagnia non garantisce di arrivare a destinazione per i blocchi.',
    },
    {
      numero: 8,
      fino: 10,
      titolo: 'Salar de Uyuni e Sud Lípez in 4x4',
      paginaSito: '/destinazioni/bolivia/salar-de-uyuni',
      racconto:
        "Arrivo a Uyuni all'alba, il cimitero dei treni alla periferia, poi il tour di tre giorni. Primo giorno sul salar: oltre 10.000 km² di sale a 3.650 metri, le foto prospettiche, l'Isla Incahuasi con i cactus giganti, il tramonto e la notte in un hotel di sale. Secondo giorno nel Sud Lípez di laguna in laguna: l'Árbol de Piedra, la Laguna Colorada con i fenicotteri, notte in un alloggio essenziale oltre i 4.000 metri. Terzo giorno sveglia alle 4-5 per i geyser Sol de Mañana, quasi a 5.000 metri, le terme di Polques e la Laguna Verde sotto il Licancabur; poi il lungo rientro a Uyuni.",
      tratte: [
        { da: 'Uyuni', a: 'Cimitero dei treni', km: 3, minuti: 5 },
        { da: 'Uyuni', a: 'Isla Incahuasi', km: 97, minuti: 148, mezzo: '4x4 sul salar' },
        { da: 'Isla Incahuasi', a: 'Laguna Colorada', km: 274, minuti: 336, mezzo: '4x4, piste sterrate' },
        { da: 'Laguna Colorada', a: 'Laguna Verde (via Sol de Mañana)', km: 127, minuti: 240, mezzo: '4x4' },
        { da: 'Laguna Verde', a: 'Uyuni', km: 373, minuti: 510, mezzo: '4x4, gran parte della giornata' },
      ],
      luoghi: [
        { nome: 'Cimitero dei treni', biglietto: 'Gratuito', gps: [-20.48079, -66.83688], fonti: ['osm'] },
        { nome: 'Salar de Uyuni', gps: [-20.13377, -67.48913], nota: 'Riflesso del sole violento: occhiali da sole seri e crema alta dal primo minuto.', fonti: ['osm'] },
        { nome: 'Isla Incahuasi', biglietto: 'Circa 30 bolivianos, in contanti', gps: [-20.24278, -67.62528], fonti: ['osm'] },
        { nome: 'Árbol de Piedra', gps: [-22.05167, -67.88333], fonti: ['osm'] },
        { nome: 'Laguna Colorada (Reserva Eduardo Avaroa)', biglietto: 'Ingresso alla riserva circa 150 bolivianos, in contanti', gps: [-22.19861, -67.78111], nota: 'Si paga all\'ingresso del parco e vale per tutto il tour nella riserva. Tariffa 2026 da riconfermare con l\'agenzia.', fonti: ['osm'] },
        { nome: 'Geyser Sol de Mañana e terme di Polques', biglietto: 'Terme: pochi bolivianos, a parte', gps: [-22.42639, -67.75972], nota: 'Non uscire dai limiti segnati: il terreno intorno alle pozze può cedere. Costume nello zaino a mano.', fonti: ['osm'] },
        { nome: 'Laguna Verde', gps: [-22.795, -67.825], nota: 'Chi prosegue per il Cile scende qui a San Pedro de Atacama; questo itinerario torna a Uyuni.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "Notte 1 in un hotel di sale, notte 2 in un alloggio essenziale nel Sud Lípez, spesso senza riscaldamento, sotto zero. Sacco a pelo da noleggiare in agenzia se non è incluso. Notte 3 a Uyuni.",
      nota: "Prenota il tour da La Paz o online con un'agenzia verificabile, non con le agenzie di strada di Uyuni. Prima di partire controlla cinture e ruota di scorta del 4x4 e chiedi se la guida ha un telefono satellitare: Viaggiare Sicuri lo raccomanda per il Salar, dove il cellulare non prende. Lascia a casa i recapiti dell'agenzia. Chi soffre la quota lo dice subito all'autista.",
      costiNoti: ['Tour condiviso di 3 giorni: 200-350 dollari secondo il markdown del viaggio, 150-250 secondo le schede del sito; ingressi a parte', 'Mancia all\'autista-cuoco a fine tour'],
    },
    {
      numero: 11,
      fino: 12,
      titolo: 'Potosí e le miniere del Cerro Rico',
      paginaSito: '/destinazioni/bolivia/sucre-potosi',
      racconto:
        "Quattro ore d'altopiano asfaltato fino a Potosí, a 4.000 metri, la città che con l'argento del Cerro Rico ha finanziato l'impero spagnolo. Il primo pomeriggio la Casa Nacional de la Moneda, l'antica zecca, solo con visita guidata. Il giorno dopo la visita alle gallerie ancora attive con un ex minatore: casco, lampada, stivali, cunicoli stretti e caldi. È un luogo di lavoro: si porta un piccolo dono comprato al mercato dei minatori.",
      tratte: [{ da: 'Uyuni', a: 'Potosí', km: 205, minuti: 193, mezzo: 'bus di linea, circa 4 ore' }],
      luoghi: [
        { nome: 'Casa Nacional de la Moneda', indirizzo: 'Calle Ayacucho, Potosí', biglietto: 'Circa 40 bolivianos, solo con guida a turni fissi', gps: [-19.58824, -65.75415], nota: "Dal 2026 l'edificio ha lavori di restauro: controlla sul posto i turni e le sale aperte.", fonti: ['osm'] },
        { nome: 'Miniere del Cerro Rico', biglietto: 'Circa 100-150 bolivianos con guida in spagnolo, 150-250 in inglese, attrezzatura e trasporto compresi', gps: [-19.61944, -65.74978], nota: "Mezza giornata, un paio d'ore sottoterra. Sconsigliata con claustrofobia, problemi respiratori o cardiaci. Rifiuta le dimostrazioni con la dinamite. Viaggiare Sicuri chiede particolare prudenza nelle zone minerarie.", fonti: ['vs', 'osm'] },
        { nome: 'Plaza 10 de Noviembre', gps: [-19.58891, -65.7535], fonti: ['osm'] },
        { nome: 'Convento di Santa Teresa', gps: [-19.58891, -65.75716], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti in centro, vicino alla Casa de la Moneda e al mercato dei minatori.',
      nota: 'Vestiti vecchi e mascherina per la polvere. Chi ha problemi di cuore o pressione alta: Viaggiare Sicuri sconsiglia le visite in alta quota.',
    },
    {
      numero: 13,
      fino: 14,
      titolo: 'Sucre, la città bianca',
      paginaSito: '/destinazioni/bolivia/sucre-potosi',
      racconto:
        "Tre ore di strada scendendo di oltre mille metri: a 2.800 metri si respira meglio. Il primo pomeriggio la Plaza 25 de Mayo con la cattedrale, al tramonto il mirador della Recoleta. Il giorno dopo la Casa de la Libertad, dove fu firmata l'indipendenza, il Mercado Central per i succhi e l'almuerzo, il Parque Cretácico con la parete di impronte di dinosauro. Di domenica si può andare al mercato tessile di Tarabuco.",
      tratte: [
        { da: 'Potosí', a: 'Sucre', km: 155, minuti: 149, mezzo: 'bus o taxi condiviso, circa 3 ore' },
        { da: 'Sucre centro', a: 'Parque Cretácico', km: 8, minuti: 12 },
        { da: 'Sucre', a: 'Tarabuco (solo domenica)', km: 63, minuti: 62 },
      ],
      luoghi: [
        { nome: 'Plaza 25 de Mayo e cattedrale', gps: [-19.04788, -65.25951], fonti: ['osm'] },
        { nome: 'Casa de la Libertad', indirizzo: 'Plaza 25 de Mayo', gps: [-19.04745, -65.26019], nota: 'Visita guidata; orari da chiedere sul posto.', fonti: ['osm'] },
        { nome: 'Mirador della Recoleta', gps: [-19.05528, -65.25363], nota: 'Circa 20 minuti a piedi in salita dalla piazza.', fonti: ['osm'] },
        { nome: 'Parque Cretácico (Cal Orck\'o)', biglietto: 'Circa 30 bolivianos con la guida', gps: [-19.00046, -65.23743], nota: 'Meglio la mattina, con il bus turistico dal centro.', fonti: ['osm'] },
        { nome: 'Mercado Central', gps: [-19.04508, -65.25913], nota: 'Succhi la mattina, almuerzo a mezzogiorno per pochi bolivianos.', fonti: ['osm'] },
        { nome: 'Mercato di Tarabuco', gps: [-19.1824, -64.91499], nota: 'Solo la domenica mattina; tessuti yampara.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti nel centro storico.',
      nota: 'A Sucre i bancomat funzionano meglio che altrove: buon momento per rifornirsi. Qui c\'è anche un consolato onorario d\'Italia (vedi Emergenze).',
    },
    {
      numero: 15,
      titolo: 'Volo da Sucre a La Paz',
      paginaSito: '/destinazioni/bolivia/la-paz',
      racconto:
        "Un'ora di volo al mattino, con mezza giornata a La Paz per ritirare contanti e cambiare zaino. Il giorno dopo si scende al livello della foresta: piumino e cose da quota possono restare in deposito in hotel, per le pampas bastano vestiti leggeri a maniche lunghe, cappello e scarpe che si possono bagnare.",
      tratte: [
        { da: 'Sucre centro', a: 'Aeroporto Alcantarí (SRE)', km: 30, minuti: 31 },
        { da: 'Sucre (SRE)', a: 'La Paz (LPB)', km: 443, minuti: 60, mezzo: 'volo, linea d\'aria' },
      ],
      luoghi: [
        { nome: 'Aeroporto Alcantarí (SRE)', gps: [-19.2468, -65.1496], nota: 'Circa 30 km dalla città.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: "La Paz, con un taxi già prenotato per El Alto la mattina dopo.",
      nota: 'Controlla il giorno prima che il volo per Rurrenabaque sia confermato. Repellente forte e crema solare si comprano meglio a La Paz.',
    },
    {
      numero: 16,
      fino: 18,
      titolo: 'Rurrenabaque e le pampas del Yacuma',
      paginaSito: '/destinazioni/bolivia/rurrenabaque-madidi',
      racconto:
        "Quaranta minuti di volo dai 4.000 metri al caldo umido. Da Rurrenabaque circa tre ore di sterrato fino a Santa Rosa del Yacuma, dove si paga l'ingresso all'area protetta, poi la barca fino al lodge. Due giorni sul fiume: caimani, capibara, scimmie, uccelli e i delfini rosa, le uscite all'alba e nel tardo pomeriggio, la pesca ai piranha, la ricerca notturna dei caimani con le torce. Il terzo giorno si torna in paese.",
      tratte: [
        { da: 'La Paz (LPB)', a: 'Rurrenabaque (RBQ)', km: 244, minuti: 40, mezzo: 'volo EcoJet, linea d\'aria' },
        { da: 'Rurrenabaque', a: 'Santa Rosa del Yacuma', km: 101, minuti: 180, mezzo: 'sterrato, circa 3 ore' },
      ],
      luoghi: [
        { nome: 'Aeroporto di Rurrenabaque (RBQ)', gps: [-14.42589, -67.50058], nota: 'Pista piccola: bastano nuvole basse per cancellare il volo. Tieni un giorno di margine.', fonti: ['osm'] },
        { nome: 'Santa Rosa del Yacuma', biglietto: 'Ingresso alle pampas circa 150 bolivianos, in contanti, spesso escluso dal tour', gps: [-14.07968, -66.79241], fonti: ['osm'] },
        { nome: 'Pampas del Yacuma', nota: 'Se la guida propone di tirare fuori i caimani dall\'acqua o di cercare anaconda da toccare, chiedi di restare a guardare.', fonti: [] },
        { nome: 'Lungofiume e Mirador de la Cruz, Rurrenabaque', gps: [-14.44779, -67.52522], nota: 'Al tramonto, sul fiume Beni.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Due notti nel lodge sul Rio Yacuma (incluso nel tour, zanzariere), la terza a Rurrenabaque.',
      nota: "Viaggiare Sicuri raccomanda guide autorizzate per il circuito di Rurrenabaque e il Madidi, repellente in quantità e, previo parere medico, la profilassi antimalarica per l'Amazzonia. Il Foreign Office segnala rapine in taxi anche a Rurrenabaque: taxi chiamati dall'hotel o dall'agenzia. Controlla che sulla barca ci siano i giubbotti di salvataggio.",
      costiNoti: ['Tour delle pampas di 3 giorni indicativamente 100-200 dollari, tutto incluso tranne l\'ingresso'],
    },
    {
      numero: 19,
      titolo: 'Ritorno a La Paz e partenza',
      racconto:
        "Il volo da Rurrenabaque ha lo stesso rischio di cancellazione dell'andata, ed è il motivo per cui il giorno di margine conviene tenerlo qui, prima del volo internazionale. A La Paz, se resta tempo, un ultimo giro in teleferica, poi El Alto.",
      tratte: [
        { da: 'Rurrenabaque (RBQ)', a: 'La Paz (LPB)', km: 244, minuti: 40, mezzo: 'volo EcoJet' },
        { da: 'Centro di La Paz', a: 'Aeroporto di El Alto', km: 11, minuti: 16, mezzo: 'taxi, 30-45 minuti con il traffico' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale di El Alto (LPB)', gps: [-16.5133, -68.1923], nota: 'Tre ore prima del volo internazionale. Il Foreign Office avverte che in partenza bagaglio e persona vengono perquisiti dalla polizia antidroga, con cani.', fonti: ['fcdo-sicurezza', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Nessuna notte: volo di rientro.',
      nota: "Niente foglie o bustine di tè di coca nel bagaglio: Viaggiare Sicuri ricorda che non si possono esportare. Spendi gli ultimi bolivianos prima di partire.",
    },
  ],
  mappa: {
    percorso: ['La Paz', 'Tiwanaku', 'Copacabana', 'Isla del Sol', 'Copacabana', 'La Paz', 'Carretera', 'La Paz', 'Uyuni', 'Isla Incahuasi', 'Laguna Colorada', 'Laguna Verde', 'Uyuni', 'Potosí', 'Sucre'],
    ritorno: ['Sucre', 'La Paz', 'Rurrenabaque', 'Santa Rosa'],
    legenda: 'Linea piena: via terra da La Paz al Titicaca, a Uyuni, al Sud Lípez, a Potosí e Sucre. Tratteggio: voli Sucre-La Paz-Rurrenabaque e la strada per le pampas.',
    notaTempi:
      'Strada: OSRM su OpenStreetMap, traffico libero; i bus boliviani ci mettono di più e i blocchi possono fermarli per giorni. Le tratte del tour in 4x4 sono stime su piste sterrate. Voli: distanza in linea d\'aria, durata dai siti di tracciamento voli.',
    notaTempiFonti: ['osrm', 'ecojet-rbq', 'boa-uyu'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Passaporto', valore: 'Almeno 6 mesi di validità all\'ingresso, più biglietto di ritorno o prova che lascerai il Paese.', fonti: ['vs'] },
        { voce: 'Visto', valore: 'Non serve fino a 90 giorni. Alla frontiera di solito timbrano 30 giorni: se resti di più, dillo all\'ingresso.', fonti: ['vs', 'fcdo-ingresso'] },
        { voce: 'Ingresso via terra', valore: 'Fatti timbrare il passaporto su entrambi i lati della frontiera (uscita dal Perù o dal Cile, entrata in Bolivia).', fonti: ['fcdo-ingresso'] },
        { voce: 'Dogana', valore: 'All\'arrivo si compila il Formulario 250, la dichiarazione del bagaglio; oltre 10.000 dollari in contanti vanno dichiarati.', fonti: ['vs'] },
        { voce: 'Farmaci', valore: 'Regole severe: porta ricetta, certificato del medico con le dosi e fattura d\'acquisto, e solo le quantità per il viaggio. Alcuni farmaci legali in Italia sono sostanze controllate in Bolivia.', fonti: ['vs'] },
        { voce: 'Documento in giro', valore: 'Porta una copia della pagina con la foto e del timbro d\'ingresso; l\'originale in cassaforte.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Dove siamo nel mondo', valore: 'Registra il viaggio su dovesiamonelmondo.it o nell\'app Viaggiare Sicuri, e lascia a casa i recapiti di hotel e agenzie: sul Titicaca, sul Salar e nel Madidi il telefono spesso non prende.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Salute e quota',
      righe: [
        { voce: 'Quota', valore: 'El Alto oltre 4.000 m, La Paz circa 3.640, Copacabana e Isla del Sol 3.800-4.000, Salar 3.650, Sud Lípez fino a quasi 5.000, Potosí 4.000, Sucre 2.800, Rurrenabaque in pianura. Due giorni fermi a La Paz all\'arrivo. Cardiopatici e ipertesi: Viaggiare Sicuri sconsiglia l\'alta quota.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Febbre gialla', valore: 'Obbligatoria solo per chi arriva da Paesi a rischio (non l\'Italia) o ha fatto scali di oltre 12 ore lì. Fortemente consigliata per i dipartimenti di La Paz, Chuquisaca (Sucre), Beni (Rurrenabaque e le pampas) e altri; i controlli del libretto giallo sono aumentati. Va fatta almeno 10 giorni prima e vale a vita.', fonti: ['vs'] },
        { voce: 'Altre malattie', valore: 'Dengue (soprattutto Santa Cruz e Beni, picco dicembre-marzo), chikungunya, Zika, malaria nelle terre basse: per l\'Amazzonia profilassi antimalarica da valutare con il medico.', fonti: ['vs'] },
        { voce: 'Acqua', valore: 'Solo in bottiglia, anche per lavarsi i denti. Frutta e verdura crude ben lavate.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'Obbligatoria nei fatti: sanità pubblica carente, private buone solo nelle grandi città, interventi complessi da fare all\'estero. Serve una polizza con massimali alti e rimpatrio aereo.', fonti: ['vs', 'fcdo-salute'] },
        { voce: 'Bevande', valore: 'Viaggiare Sicuri segnala droghe sciolte nei drink in bar e discoteche: non perdere di vista il bicchiere.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Boliviano (BOB). Dal 29 giugno 2026 il cambio non è più fisso: il 2 dicembre 2026 il Banco Central dava 11,96 bolivianos per dollaro, quindi circa 13 per euro.', fonti: ['bcb', 'bcb-regime', 'cambio'] },
        { voce: 'Effetto sui prezzi', valore: 'Molte tariffe in bolivianos sono ferme ai valori di prima: per un europeo costano circa la metà di quanto dicono le guide del 2025. Possono però essere aumentate nel frattempo: chiedi sul posto.' },
        { voce: 'Dollari', valore: 'Il Foreign Office parla di crisi economica e carenza di dollari. Porta dollari in contanti, banconote recenti e senza segni, per tour e imprevisti.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Contanti', valore: 'Carte solo negli hotel e nei ristoranti delle città. Tour di Uyuni e pampas, ingressi, pedaggi delle comunità, bagni e barche si pagano in contanti. Bancomat a Sucre e La Paz, rari o vuoti altrove.' },
      ],
    },
    {
      titolo: 'Sicurezza (dicembre 2026)',
      righe: [
        { voce: 'Stato d\'emergenza', valore: 'Dichiarato il 21 giugno 2026 contro proteste e blocchi: polizia e forze armate possono rimuovere i blocchi e trattenere fino a 8 ore chi non rispetta le misure. Il Foreign Office segnala anche uno sciopero dei trasporti pubblici tra le città.', fonti: ['fcdo', 'aljazeera'] },
        { voce: 'Blocchi stradali', valore: 'Non provare a superarli. Tieni giorni di margine, acqua, cibo e contanti. Lo stato delle strade è sul sito dell\'ABC, consultabile solo dalla Bolivia. Con i blocchi i voli interni sono l\'alternativa.', fonti: ['fcdo', 'fcdo-sicurezza'] },
        { voce: 'Falsi poliziotti', valore: 'Non salire mai su un\'auto senza contrassegni: la polizia non può perquisirti per strada senza un ordine scritto del pubblico ministero. Viaggiare Sicuri chiede di chiamare subito l\'Ambasciata al +591 71554805.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Sequestri lampo', valore: 'Rischio per chi viaggia da solo, soprattutto ai valichi con Perù, Cile e Argentina e intorno al Titicaca. Taxi solo prenotati o da app; non opporre resistenza.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Zone da evitare', valore: 'Chapare (Cochabamba), zone di confine fuori dai valichi ufficiali (mine al confine cileno), Muela del Diablo e Palca vicino a La Paz. Nessuna è su questo percorso.', fonti: ['vs', 'fcdo'] },
        { voce: 'Stagione delle piogge', valore: 'Da novembre ad aprile frane e allagamenti possono chiudere le strade per giorni. Da maggio a ottobre incendi nel sud e nell\'est, con fumo che arriva fino a La Paz.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Leggi', valore: 'Droga punita con almeno 8 anni anche per piccole quantità. I bar legali chiudono alle 3; nei bar illegali si rischia il fermo.', fonti: ['vs', 'fcdo-sicurezza'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Voli interni', valore: 'La Paz-Uyuni: BoA, circa un\'ora. La Paz-Rurrenabaque: solo EcoJet nel 2026, 2-3 voli a settimana secondo i siti di tracciamento, circa 40 minuti; BoA ha smesso di volarci nell\'agosto 2025. Sucre-La Paz circa un\'ora.', fonti: ['boa-uyu', 'ecojet-rbq'] },
        { voce: 'Bus', valore: 'Viaggiare Sicuri sconsiglia bus e minibus extraurbani per gli incidenti. Se li prendi, solo compagnie turistiche con cinture; di notte documenti in una cintura sotto i vestiti.', fonti: ['vs', 'fcdo-sicurezza'] },
        { voce: 'Taxi', valore: 'Solo autorizzati, chiamati dall\'hotel o da app con i dati dell\'auto e dell\'autista.', fonti: ['vs'] },
        { voce: 'Patente', valore: 'Per guidare serve la patente internazionale modello Ginevra 1949; meglio un fuoristrada.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora, clima',
      righe: [
        { voce: 'SIM', valore: 'Entel, Tigo e Viva, con il passaporto. Niente segnale sul Salar, nel Sud Lípez, sull\'Isla del Sol a tratti e nelle pampas.' },
        { voce: 'Prefissi', valore: 'Dall\'Italia 00591 più prefisso (2 La Paz e Potosí, 3 Beni, 4 Sucre); per l\'Italia 0039.', fonti: ['vs'] },
        { voce: 'Fuso orario', valore: 'UTC-4 tutto l\'anno: 5 ore indietro rispetto all\'Italia d\'inverno, 6 con l\'ora legale italiana.', fonti: ['vs'] },
        { voce: 'Corrente', valore: '220 V (110 V in alcune zone), prese A e C: le spine italiane a due poli entrano quasi sempre.' },
        { voce: 'Clima', valore: 'Stagione secca maggio-ottobre, quella di questo viaggio: giornate di sole e notti sotto zero sull\'altopiano. Piogge da novembre ad aprile; tra gennaio e marzo il salar allagato fa lo specchio ma alcune tappe del tour saltano.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Galateo e varianti',
      righe: [
        { voce: 'Foto', valore: 'Chiedi prima di fotografare le persone, nei mercati e nelle comunità aymara. Nelle zone della coca la macchina fotografica crea sospetto.', fonti: ['fcdo-sicurezza'] },
        { voce: 'Miniere', valore: 'Un dono ai minatori (coca, bibite, guanti) è l\'uso. È un luogo di lavoro, non uno spettacolo.' },
        { voce: 'Variante Cile', valore: 'Il tour del Sud Lípez può finire a San Pedro de Atacama invece di tornare a Uyuni.' },
        { voce: 'Variante Perù', valore: 'Da Copacabana si passa in Perù a Kasani-Yunguyo verso Puno: orari e procedure del valico cambiano, controlla a ridosso della partenza.' },
        { voce: 'Più tempo', valore: 'Due o tre giorni in più nel Parco Madidi, con un lodge comunitario; un corso di spagnolo a Sucre.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Polizia', valore: '110', fonti: ['fcdo-aiuto'] },
      { voce: 'Ambulanza', valore: '118', fonti: ['fcdo-aiuto', 'fcdo-salute'] },
      { voce: 'Vigili del fuoco', valore: '119', fonti: ['fcdo-aiuto'] },
    ],
    ambasciata: [
      {
        nome: "Ambasciata d'Italia a La Paz",
        cosa: 'Ufficio consolare per tutta la Bolivia',
        indirizzo: 'Av. Sánchez Bustamante 977, Edificio Torre Pacífico, piso 5, Calacoto, La Paz',
        telefono: '+591 2 2125430 / 2125432 · cellulare di emergenza +591 71554805 · segreteria.lapaz@esteri.it',
        web: 'amblapaz.esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
      {
        nome: "Consolato onorario d'Italia a Sucre",
        cosa: 'Sucre e Potosí',
        indirizzo: 'Calle Padilla 502, Sucre',
        telefono: '+591 4 6433038 · consolatoitalianosucre@yahoo.it',
        stato: 'ufficiale',
        avviso: 'Ufficio onorario: per passaporti e casi gravi resta competente l\'Ambasciata.',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Clínica Alemana', cosa: 'La Paz, privata', indirizzo: 'Av. 6 de Agosto 2821, La Paz', telefono: '+591 2 2433676', stato: 'ufficiale', avviso: 'Elenco del governo britannico aggiornato al 2020: conferma il numero.', fonti: ['uk-medici'] },
      { nome: 'Clínica del Sur', cosa: 'La Paz, privata, zona sud', indirizzo: 'Av. Hernando Siles 3539, Obrajes, La Paz', telefono: '+591 2 2784001', stato: 'ufficiale', avviso: 'Elenco del 2020.', fonti: ['uk-medici'] },
      { nome: 'Clínica Los Andes', cosa: 'La Paz, privata', indirizzo: 'Av. José Aguirre Acha, Los Pinos, La Paz', telefono: '+591 2 2126006', stato: 'ufficiale', avviso: 'Elenco del 2020.', fonti: ['uk-medici'] },
      { nome: 'Cemes Bolivia', cosa: 'La Paz, privata', indirizzo: 'Av. 6 de Agosto 2281, La Paz', telefono: '+591 2 2430350', stato: 'ufficiale', avviso: 'Elenco del 2020.', fonti: ['uk-medici'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti e trasporti',
      voci: [
        { nome: 'Mi Teleférico', cosa: 'Funivie urbane di La Paz ed El Alto', web: 'miteleferico.bo', stato: 'ufficiale', fonti: ['eju-teleferico'] },
        { nome: 'Tiwanaku', cosa: 'Sito archeologico e musei', web: 'tiwanaku.gob.bo', stato: 'ufficiale', fonti: ['lostiempos-tiwanaku'] },
        { nome: 'Banco Central de Bolivia', cosa: 'Cambio ufficiale del giorno', web: 'bcb.gob.bo', stato: 'ufficiale', fonti: ['bcb'] },
        { nome: 'Dirección General de Migración', cosa: 'Ingresso, timbri, proroghe del soggiorno', web: 'migracion.gob.bo', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Aduana Nacional', cosa: 'Formulario 250 e regole per i viaggiatori', web: 'aduana.gob.bo', stato: 'ufficiale', fonti: ['vs'] },
        { nome: 'Boliviana de Aviación (BoA)', cosa: 'Voli La Paz-Uyuni e Sucre-La Paz', web: 'boa.bo', stato: 'non-provato', fonti: ['boa-uyu'] },
        { nome: 'EcoJet', cosa: 'Unica compagnia La Paz-Rurrenabaque nel 2026', web: 'ecojet.bo', stato: 'non-provato', fonti: ['ecojet-rbq'] },
      ],
    },
    {
      gruppo: 'Carretera de la Muerte',
      nota: 'Il viaggio indica Gravity Bolivia come riferimento della fascia alta; la scheda esperienza del sito cita anche Barracuda Biking e Vertigo Biking. Quale operatore sia stato usato non è annotato.',
      voci: [
        { nome: 'Gravity Bolivia', cosa: 'Discesa in mountain bike dal 1998, fascia premium', web: 'gravitybolivia.com', stato: 'non-provato', avviso: 'Prezzo 2026 non verificato sul sito.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-La Paz andata e ritorno', nota: 'nessun volo diretto: via Brasile, Argentina, Colombia, Perù o Stati Uniti (Viaggiare Sicuri)' },
      { voce: 'Voli interni', nota: 'La Paz-Uyuni (o bus), Sucre-La Paz, La Paz-Rurrenabaque andata e ritorno' },
      { voce: 'Bus notturno La Paz-Uyuni' },
      { voce: 'Teleferica', costo: '3 BOB', nota: '2 BOB a ogni cambio di linea' },
      { voce: 'Valle de la Luna', costo: 'circa 15 BOB' },
      { voce: 'Tiwanaku', costo: 'circa 100 BOB' },
      { voce: 'Isla del Sol, barca e pedaggi' },
      { voce: 'Carretera de la Muerte', costo: '120-170 $', nota: 'fascia premium, più circa 50 BOB di pedaggio' },
      { voce: 'Tour Salar e Sud Lípez, 3 giorni', costo: '150-350 $', nota: 'le fonti del sito non concordano' },
      { voce: 'Isla Incahuasi', costo: 'circa 30 BOB' },
      { voce: 'Reserva Eduardo Avaroa', costo: 'circa 150 BOB' },
      { voce: 'Casa de la Moneda', costo: 'circa 40 BOB' },
      { voce: 'Miniere del Cerro Rico', costo: '100-250 BOB', nota: 'secondo la lingua della guida' },
      { voce: 'Parque Cretácico', costo: 'circa 30 BOB' },
      { voce: 'Tour delle pampas, 3 giorni', costo: '100-200 $' },
      { voce: 'Ingresso alle pampas', costo: 'circa 150 BOB' },
      { voce: 'Alloggi, 18 notti (3 comprese nei tour)' },
      { voce: 'Pasti, mance, SIM' },
    ],
    nota: 'Le tariffe in bolivianos vengono dalle schede del sito e dalla stampa boliviana; i tour in dollari dal viaggio. Nomi e prezzi pagati di alloggi e operatori non sono annotati: le righe vuote le riempi tu.',
    cambio: 'Cambio del 2 dicembre 2026: 1 € = 1,0856 $ (BCE) e 1 $ = 11,96 BOB (Banco Central de Bolivia), quindi 1 € = circa 12,98 BOB. 100 bolivianos sono circa 7,70 €.',
    cambioFonti: ['cambio', 'bcb'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto con 6 mesi di validità e una copia', 'Biglietto di ritorno stampato', 'Polizza sanitaria con rimpatrio', 'Libretto vaccinale (febbre gialla)', 'Ricette e certificato medico per i farmaci', 'Dollari puliti in tagli piccoli e medi', 'Carta di credito e una di riserva', 'Questa guida stampata'] },
    { gruppo: 'Quota e freddo', voci: ['Piumino e pile', 'Berretto, guanti, scaldacollo', 'Sacco a pelo per sotto zero (o noleggio a Uyuni)', 'Occhiali da sole seri', 'Crema solare alta e burrocacao', 'Costume per le terme di Polques', 'Scarpe da trekking'] },
    { gruppo: 'Amazzonia', voci: ['Maniche e pantaloni lunghi leggeri', 'Repellente forte', 'Cappello', 'Scarpe che si possono bagnare', 'Torcia frontale', 'Binocolo', 'Sacchetti stagni'] },
    { gruppo: 'Salute e tecnica', voci: ['Farmaci personali nelle quantità del viaggio', 'Antidiarroico e sali reidratanti', 'Mascherina per la polvere (miniere, incendi)', 'Power bank e mappe offline', 'Adattatore per prese A', 'Vestiti vecchi per la miniera'] },
  ],
  lingua: {
    nome: 'Spagnolo di Bolivia, con un po\' di aymara e quechua',
    pronuncia:
      'Lo spagnolo si legge come si scrive. «j» e «g» davanti a e/i sono un\'aspirata di gola; «ll» e «y» come la «i» di «ieri»; «ñ» come «gn»; «z» e «c» davanti a e/i come una «s»; la «h» è muta. L\'aymara si parla intorno a La Paz e al Titicaca, il quechua a Potosí e Sucre.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Buongiorno', loc: 'buenos días' },
        { it: 'Buonasera', loc: 'buenas tardes · buenas noches', nota: 'la prima fino al tramonto' },
        { it: 'Grazie', loc: 'gracias' },
        { it: 'Per favore', loc: 'por favor' },
        { it: 'Scusi, permesso', loc: 'disculpe · con permiso' },
        { it: 'Ciao, come stai?', loc: 'kamisaraki?', nota: 'aymara; risposta: waliki, bene' },
        { it: 'Grazie', loc: 'yuspajara', nota: 'aymara' },
        { it: 'Grazie', loc: 'yusulpayki', nota: 'quechua, Potosí e Sucre' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: 'Dov\'è…?', loc: '¿dónde está…?' },
        { it: 'Quanto costa?', loc: '¿cuánto cuesta?' },
        { it: 'Ha da cambiare?', loc: '¿tiene cambio?', nota: 'i tagli grossi sono un problema ovunque' },
        { it: 'Un biglietto per Uyuni', loc: 'un pasaje a Uyuni' },
        { it: 'A che ora parte?', loc: '¿a qué hora sale?' },
        { it: 'La strada è bloccata?', loc: '¿hay bloqueo?' },
        { it: 'Il volo è cancellato?', loc: '¿se canceló el vuelo?' },
        { it: 'Non capisco', loc: 'no entiendo' },
        { it: 'Più piano, per favore', loc: 'más despacio, por favor' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Acqua in bottiglia senza gas', loc: 'agua sin gas' },
        { it: 'Il pranzo del giorno', loc: 'el almuerzo', nota: 'zuppa, secondo e bibita a prezzo fisso' },
        { it: 'Fagottino ripieno di metà mattina', loc: 'salteña' },
        { it: 'Bevanda calda di mais viola', loc: 'api', nota: 'con il pastel, la colazione di strada' },
        { it: 'Non piccante', loc: 'sin picante' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      ],
    },
    {
      gruppo: 'Emergenze e quota',
      frasi: [
        { it: 'Aiuto!', loc: '¡auxilio! · ¡ayuda!' },
        { it: 'Ho bisogno di un medico', loc: 'necesito un médico' },
        { it: 'Mal di quota', loc: 'soroche · mal de altura' },
        { it: 'Ho bisogno di ossigeno', loc: 'necesito oxígeno' },
        { it: 'Ospedale · Clinica', loc: 'hospital · clínica' },
        { it: 'Mi hanno rubato…', loc: 'me robaron…' },
        { it: 'Chiamo la mia ambasciata', loc: 'voy a llamar a mi embajada' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'uno' },
    { it: '2', loc: 'dos' },
    { it: '3', loc: 'tres' },
    { it: '4', loc: 'cuatro' },
    { it: '5', loc: 'cinco' },
    { it: '10', loc: 'diez' },
    { it: '15', loc: 'quince' },
    { it: '20', loc: 'veinte' },
    { it: '30', loc: 'treinta' },
    { it: '50', loc: 'cincuenta' },
    { it: '100', loc: 'cien' },
    { it: '150', loc: 'ciento cincuenta' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Bolivia in 19 giorni', path: '/viaggi/bolivia-itinerario' },
    { titolo: 'Bolivia, la scheda del paese', path: '/destinazioni/bolivia' },
    { titolo: 'La Paz', path: '/destinazioni/bolivia/la-paz' },
    { titolo: 'Salar de Uyuni', path: '/destinazioni/bolivia/salar-de-uyuni' },
    { titolo: 'Tour di 3 giorni Uyuni e Sud Lípez', path: '/esperienze/bolivia/tour-uyuni-sud-lipez' },
    { titolo: 'Carretera de la Muerte', path: '/esperienze/bolivia/carretera-de-la-muerte' },
    { titolo: 'Miniere del Cerro Rico', path: '/esperienze/bolivia/miniere-cerro-rico' },
    { titolo: 'Rurrenabaque e il Madidi', path: '/destinazioni/bolivia/rurrenabaque-madidi' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. In Bolivia prezzi, voli e strade cambiano in fretta: prima di pagare, guarda la fonte ufficiale e chiedi sul posto.',
  nonVerificato: [
    'Tariffe 2026 in bolivianos di Tiwanaku, Valle de la Luna, Isla Incahuasi, Reserva Eduardo Avaroa, ingresso alle pampas, Casa de la Moneda e Parque Cretácico: vengono dalle schede del sito o da articoli senza data, e dopo lo sganciamento del cambio (29/06/2026) possono essere aumentate',
    'Tariffa di Mi Teleférico: 3 bolivianos da un articolo non datato e da guide 2026, nessun tariffario ufficiale trovato',
    'Prezzi 2026 dei tour di Uyuni, delle pampas, delle miniere e della Carretera (il markdown del viaggio e le schede del sito danno cifre diverse per il tour di Uyuni)',
    'Orari e frequenze ufficiali dei voli BoA ed EcoJet: solo siti di tracciamento, che non concordano',
    'Procedure del valico di Kasani-Yunguyo e la pre-registrazione online citata nel viaggio',
    'Numero della polizia turistica (800 140081 nella scheda Paese del sito): nessuna fonte ufficiale trovata',
    'Ospedali e cliniche a Uyuni, Potosí, Sucre e Rurrenabaque; l\'elenco britannico per La Paz è del 2020',
    'Stato dei blocchi stradali e dello sciopero dei trasporti nel momento della partenza',
    'Nomi degli alloggi, delle agenzie e dei prezzi pagati: non annotati nel viaggio',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina), scheda Bolivia (agg. 30/09/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/BOL.json' },
    { id: 'fcdo', titolo: 'UK Foreign Office, Bolivia travel advice (agg. 02/12/2026)', url: 'https://www.gov.uk/foreign-travel-advice/bolivia' },
    { id: 'fcdo-ingresso', titolo: 'UK Foreign Office, Bolivia: entry requirements', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/entry-requirements' },
    { id: 'fcdo-sicurezza', titolo: 'UK Foreign Office, Bolivia: safety and security', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/safety-and-security' },
    { id: 'fcdo-salute', titolo: 'UK Foreign Office, Bolivia: health', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/health' },
    { id: 'fcdo-aiuto', titolo: 'UK Foreign Office, Bolivia: getting help', url: 'https://www.gov.uk/foreign-travel-advice/bolivia/getting-help' },
    { id: 'uk-medici', titolo: 'UK Government, strutture sanitarie in Bolivia (agg. 23/06/2020)', url: 'https://www.gov.uk/government/publications/bolivia-medical-facilities-and-practitioners/list-of-medical-facilities-and-practitioners-in-bolivia' },
    { id: 'aljazeera', titolo: "Al Jazeera, la Bolivia dichiara lo stato d'emergenza contro i blocchi (20/06/2026)", url: 'https://www.aljazeera.com/news/2026/6/20/bolivia-declares-state-of-emergency-amid-blockade-crisis' },
    { id: 'bcb', titolo: 'Banco Central de Bolivia, tipo di cambio ufficiale (valido dal 02/12/2026)', url: 'https://www.bcb.gob.bo/bcb_tco_publico_ultima_cotizacion.php' },
    { id: 'bcb-regime', titolo: 'Banco Central de Bolivia, RD 88/2026 sul nuovo regime di cambio (26/06/2026)', url: 'https://www.bcb.gob.bo/webdocs/01_resoluciones/RD%20N%C2%B0%2088-2026%20%2826-06-2026%29%20%283%29.pdf' },
    { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/USD 02/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
    { id: 'eju-teleferico', titolo: 'eju.tv, tariffe di Mi Teleférico', url: 'https://eju.tv/?p=5046710' },
    { id: 'lostiempos-tiwanaku', titolo: 'Los Tiempos, Tiwanaku: biglietti e siti', url: 'https://www.lostiempos.com/oh/tendencias/20241209/tiwanaku-yacimiento-arqueologico-ayer-hoy' },
    { id: 'ecojet-rbq', titolo: 'FlightConnections, voli diretti La Paz-Rurrenabaque', url: 'https://www.flightconnections.com/flights-from-lpb-to-rbq' },
    { id: 'boa-uyu', titolo: 'FlightConnections, voli diretti La Paz-Uyuni', url: 'https://www.flightconnections.com/flights-from-lpb-to-uyu' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
