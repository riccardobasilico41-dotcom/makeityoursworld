import type { FonteGuida, Guida } from './types'
import { guidaThailandia } from './thailandia'

/**
 * Guida PDF «Thailandia del nord». Il racconto viene da src/content/viaggi/94-thailandia-nord.md
 * e dai dati di src/content/viaggi-dati/thailandia-nord.ts. Rick è stato a Chiang Mai e
 * all'Elephant Nature Park in un viaggio separato dal giro al mare: la prima persona resta
 * solo lì. Pai, Chiang Rai e il Triangolo d'oro sono in forma di guida, impersonale.
 *
 * Dalla guida «Thailandia» (src/content/guide/thailandia.ts, non modificata) vengono lingua,
 * frasario, numeri, numeri di emergenza, l'ambasciata a Bangkok e il Bumrungrad.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, 30 giorni senza visto dal 15/9/2026, TDAC, consolato onorario di Chiang Mai, aree
 *   di cautela (Triangolo d'oro, province di Mae Hong Son e Tak): Viaggiare Sicuri (agg. 23/9/2026).
 * - Alcolici: dal 29/5/2026 in vendita dalle 11 alle 24, senza più la pausa 14-17 (TAT News).
 * - Grand Palace: sito ufficiale. Elephant Nature Park: sito ufficiale. Tempio Bianco, Hall of Opium,
 *   Doi Inthanon, treni, bus e minivan: fonti non ufficiali, segnate come tali.
 * - Cambio: BCE, 2/12/2026.
 *
 * Distanze e tempi su strada: OSRM su OpenStreetMap, traffico libero. Treno: distanza ferroviaria
 * indicata dalla fonte; volo: linea d'aria. Coordinate: OpenStreetMap (Nominatim) e schede del sito.
 */

const daGuidaThailandia = (ids: string[]): FonteGuida[] =>
  guidaThailandia.fonti.filter((f) => ids.includes(f.id))

export const guidaThailandiaNord: Guida = {
  slug: 'thailandia-nord',
  tripSlug: 'thailandia-nord',
  paese: 'Thailandia',
  titolo: 'Thailandia del nord',
  sottotitolo: 'Da Bangkok in treno notturno a Chiang Mai, poi Pai, Chiang Rai e il Triangolo d\'oro sul Mekong. Tredici giorni, con una giornata con gli elefanti scelta bene.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Il viaggio classico in Thailandia è quello al mare, e ha già la sua guida. Questa è l\'altra Thailandia: montagne, templi di legno, mercati serali e un ritmo più lento. A Chiang Mai ci sono stato in un viaggio a parte, e la mattinata con gli elefanti dell\'Elephant Nature Park resta uno dei miei ricordi più belli del paese. Pai, Chiang Rai e il Triangolo d\'oro sono descritti come guida, con le informazioni pratiche.',
    'Il giro sale da Bangkok con il treno notturno, si ferma quasi una settimana a Chiang Mai, passa due notti a Pai e chiude a Chiang Rai e sul Mekong, con il volo di ritorno da Chiang Rai. Qui trovi le tratte con chilometri e tempi, i biglietti 2026, le coordinate da aprire nel telefono, i criteri per scegliere un centro per elefanti serio e i numeri che servono se qualcosa va storto.',
    'Le regole le ho ricontrollate il 2 dicembre 2026. Dal 15 settembre 2026 gli italiani entrano senza visto per 30 giorni, non più 60, e la Thailand Digital Arrival Card va compilata online nei tre giorni prima dell\'arrivo.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri e tempi, biglietti 2026, coordinate GPS e un QR verso la pagina del sito',
    'Il treno notturno da Krung Thep Aphiwat: orari, classi e come prenotare sul sito delle ferrovie',
    'Come scegliere un centro per elefanti: le domande da farsi e la lista di World Animal Protection',
    'Le avvertenze della Farnesina sul Triangolo d\'oro e sul confine con il Myanmar',
    'Consolato onorario a Chiang Mai, ambasciata a Bangkok, ospedali di Chiang Mai e Chiang Rai',
    'Budget in baht e in euro al cambio BCE, valigia per mattine fredde in montagna, frasario',
  ],
  tappe: [
    { nome: 'Bangkok', gps: [13.74935, 100.49186], giorno: 'G1-G2', etichetta: 'sotto' },
    { nome: 'Chiang Mai', gps: [18.78821, 98.98138], giorno: 'G3-G6 · G9', etichetta: 'sotto' },
    { nome: 'Doi Inthanon', gps: [18.58848, 98.48746], giorno: 'G5', etichetta: 'sinistra' },
    { nome: 'Elephant Nature Park', gps: [19.2136, 98.8584], giorno: 'G6', etichetta: 'destra' },
    { nome: 'Pai', gps: [19.35811, 98.44058], giorno: 'G7-G8', etichetta: 'sinistra' },
    { nome: 'Chiang Rai', gps: [19.90716, 99.83099], giorno: 'G10-G13', etichetta: 'sinistra' },
    { nome: 'Triangolo d\'oro · Sop Ruak', gps: [20.35326, 100.08268], giorno: 'G12', etichetta: 'sopra' },
    { nome: 'Chiang Saen', gps: [20.27407, 100.08361], giorno: 'G12', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Bangkok',
      paginaSito: '/destinazioni/thailandia/bangkok',
      racconto:
        'Il primo giorno serve a smaltire il volo. Da Suvarnabhumi in città ci sono due strade: l\'Airport Rail Link fino a Phaya Thai, poco meno di mezz\'ora, oppure un taxi pubblico dal banco ufficiale degli arrivi, con il tassametro acceso. Conviene un hotel vicino al fiume o a una fermata della metropolitana, perché domani si gira per i templi e la sera si parte con lo zaino. Il pomeriggio è leggero: un battello pubblico sul Chao Phraya, la cena a Chinatown lungo Yaowarat Road quando si accendono i banchi, e a letto presto. Il caldo umido del primo giorno stanca più del previsto.',
      tratte: [{ da: 'Aeroporto di Suvarnabhumi (BKK)', a: 'Phaya Thai', km: 38, minuti: 47, mezzo: 'taxi o Airport Rail Link', nelMioViaggio: 'circa 26 minuti con l\'Airport Rail Link' }],
      luoghi: [
        { nome: 'Aeroporto di Suvarnabhumi (BKK)', gps: [13.68188, 100.74858], nota: 'Airport Rail Link dal piano interrato fino a Phaya Thai, fino a 45 THB, dalle 6 a mezzanotte circa. Taxi pubblici dal banco al piano 1: tassametro più 50 THB di supplemento e pedaggi. Chi negli arrivi propone una tariffa fissa senza tassametro di solito chiede il doppio. La TDAC va compilata prima di partire, non qui.', fonti: ['osm'] },
        { nome: 'Chinatown, Yaowarat Road', indirizzo: 'Yaowarat Road, Samphanthawong, Bangkok', nota: 'Street food dopo il tramonto. Si arriva con la metropolitana MRT (Wat Mangkon) o in battello.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Bangkok, vicino al fiume o a Silom, comodi per la metropolitana e per i templi del giorno dopo. Il nome dell\'hotel non è nel viaggio.',
      nota: 'Bevi molto e non riempire il programma. La scheda di Bangkok sul sito ha il resto della città.',
    },
    {
      numero: 2,
      titolo: 'I templi di Bangkok e il treno notturno per Chiang Mai',
      paginaSito: '/destinazioni/thailandia/bangkok',
      racconto:
        'La mattina presto il Grand Palace con il Wat Phra Kaew, il tempio del Buddha di smeraldo: si entra all\'apertura, prima dei gruppi e del caldo forte. A dieci minuti a piedi c\'è il Wat Pho, con il Buddha sdraiato lungo 46 metri, e da lì il traghetto attraversa il fiume fino al Wat Arun. Per tutti e tre servono spalle e ginocchia coperte. In serata si va alla stazione Krung Thep Aphiwat, da cui partono i treni a lunga percorrenza: la vecchia Hua Lamphong non serve più per il nord. Le cuccette di seconda classe con aria condizionata sono il compromesso più comune, e il personale prepara i letti dopo la partenza. Cena e acqua si portano da fuori.',
      tratte: [
        { da: 'Grand Palace', a: 'Stazione Krung Thep Aphiwat', km: 11, minuti: 15, mezzo: 'taxi o Grab' },
        { da: 'Krung Thep Aphiwat', a: 'Chiang Mai', km: 744, minuti: 755, mezzo: 'treno notturno', nelMioViaggio: '12-14 ore' },
      ],
      luoghi: [
        { nome: 'Grand Palace e Wat Phra Kaew', indirizzo: 'Na Phra Lan Road, Phra Nakhon, Bangkok', orari: 'Tutti i giorni 8:30-15:30 (vendita biglietti); a volte chiuso per cerimonie reali', biglietto: '500 THB', web: 'royalgrandpalace.th', gps: [13.74935, 100.49186], nota: 'Il sito ufficiale indica chiusura alle 15:30 in una pagina e alle 16:30 in un\'altra: considera le 15:30 come ultimo ingresso. Spalle e ginocchia coperte, niente pantaloni aderenti.', fonti: ['grandpalace', 'osm'] },
        { nome: 'Wat Pho', indirizzo: '2 Sanam Chai Road, Phra Nakhon, Bangkok', biglietto: '300 THB', gps: [13.74635, 100.49274], fonti: ['watpho-tbv', 'osm'] },
        { nome: 'Wat Arun', indirizzo: 'Arun Amarin Road, Bangkok Yai (sull\'altra riva)', biglietto: '200 THB', gps: [13.7439, 100.48851], nota: 'Dal molo di Tha Tien, davanti al Wat Pho, parte il traghetto per l\'altra riva.', fonti: ['watarun-idc', 'osm'] },
        { nome: 'Stazione Krung Thep Aphiwat', indirizzo: 'Bang Sue, Bangkok', gps: [13.80398, 100.54186], nota: 'Treno 9, Special Express: partenza 18:40, arrivo a Chiang Mai 7:15. Treno 13: partenza 20:05, arrivo 8:40 (orari da fonte non ufficiale). Biglietti solo su dticket.railway.co.th o in stazione: nei periodi di festa thailandesi le cuccette finiscono settimane prima.', fonti: ['treno', 'srt', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In treno, cuccetta di seconda classe con aria condizionata. Le cuccette in basso sono più larghe di quelle in alto.',
      nota: 'Chi ha poco tempo prende un volo interno per Chiang Mai (poco più di un\'ora) e guadagna mezza giornata, ma paga una notte d\'hotel in più.',
      costiNoti: ['Grand Palace 500 THB · Wat Pho 300 THB · Wat Arun 200 THB', 'Cuccetta: prezzo secondo treno e posto, su dticket.railway.co.th'],
    },
    {
      numero: 3,
      titolo: 'Chiang Mai: arrivo e città vecchia',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Si arriva la mattina. Dalla stazione alla città vecchia si va con un songthaew rosso, il pick-up con le panche che fa da taxi collettivo, oppure con Grab. La città vecchia è chiusa in un fossato quadrato e si gira a piedi o in bicicletta. I templi sono tre: il Wat Phra Singh, il più venerato; il Wat Chedi Luang, con la grande stupa crollata in parte per un terremoto nel Cinquecento; il Wat Sri Suphan, il tempio d\'argento, nel quartiere degli argentieri appena a sud delle mura. Nella sala delle ordinazioni del Wat Sri Suphan le donne non entrano. A Chiang Mai il ritmo cambia rispetto a Bangkok e al sud, e si sente dal primo giorno. Dopo la notte in treno il pomeriggio va tenuto lento.',
      tratte: [{ da: 'Stazione di Chiang Mai', a: 'Città vecchia', km: 5, minuti: 7, mezzo: 'songthaew o Grab' }],
      luoghi: [
        { nome: 'Wat Phra Singh', indirizzo: 'Samlarn Road, città vecchia, Chiang Mai', gps: [18.78821, 98.98138], nota: 'Molti templi della città vecchia sono a offerta libera.', fonti: ['osm'] },
        { nome: 'Wat Chedi Luang', indirizzo: 'Phra Pokklao Road, città vecchia, Chiang Mai', biglietto: 'circa 40-50 THB per gli stranieri', gps: [18.78714, 98.98678], fonti: ['osm'] },
        { nome: 'Wat Sri Suphan', indirizzo: 'Wualai Road Soi 2, Chiang Mai', gps: [18.77854, 98.98332], nota: 'Il tempio d\'argento. La sala delle ordinazioni è vietata alle donne.', fonti: ['osm'] },
        { nome: 'Tha Phae Gate', indirizzo: 'Lato est del fossato, Chiang Mai', gps: [18.7877, 98.9933], nota: 'Punto d\'incontro di molti tour e inizio della Sunday Walking Street.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Città vecchia o dintorni di Tha Phae Gate, comodi a piedi: guesthouse e boutique hotel da circa 25 a 80 € a notte. Il nome dell\'hotel non me lo sono segnato.',
      nota: 'Songthaew: il prezzo si fissa prima di salire.',
    },
    {
      numero: 4,
      titolo: 'Doi Suthep, Wat Pha Lat e il mercato della sera',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Il Wat Phra That Doi Suthep è il tempio sulla montagna sopra la città, con la stupa dorata e una scalinata di oltre trecento gradini tra due naga; c\'è anche la funicolare. Si va la mattina presto. Chi ha gambe sale a piedi dal Monk\'s Trail, che parte dal fondo di Suthep Road, è segnato da strisce arancioni legate agli alberi e passa dal Wat Pha Lat, un tempio di pietra e legno nel bosco con un ruscello sulle rocce. Sul sentiero e al Wat Pha Lat vivono dei monaci: si cammina in silenzio e vestiti per un tempio. Per scendere ci sono i songthaew del parcheggio. La sera, se è sabato, il mercato a piedi di Wualai; se è domenica, la Sunday Walking Street su Ratchadamnoen Road; negli altri giorni il Night Bazaar, più turistico.',
      tratte: [{ da: 'Città vecchia', a: 'Doi Suthep', km: 16, minuti: 27, mezzo: 'songthaew condiviso dal fondo di Suthep Road' }],
      luoghi: [
        { nome: 'Wat Phra That Doi Suthep', indirizzo: 'Doi Suthep-Pui National Park, Chiang Mai', biglietto: 'circa 30 THB per gli stranieri; funicolare circa 20-50 THB', gps: [18.8048, 98.9216], fonti: [] },
        { nome: 'Wat Pha Lat e Monk\'s Trail', indirizzo: 'Sentiero dal fondo di Suthep Road', biglietto: '100 THB per gli stranieri sui sentieri del parco, dal 1° ottobre 2025', gps: [18.7963, 98.9363], nota: 'Chi arriva in auto dalla strada principale non paga il sentiero. Dopo la pioggia il sentiero è scivoloso.', fonti: ['doisuthep-fee'] },
        { nome: 'Mercati a piedi del fine settimana', indirizzo: 'Sabato su Wualai Road; domenica su Ratchadamnoen Road da Tha Phae Gate', orari: 'Dalle 16 circa alle 22-23', biglietto: 'Ingresso libero', gps: [18.788, 98.988], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, città vecchia.',
      nota: 'Scarpe con suola che tiene per il Monk\'s Trail.',
      costiNoti: ['Doi Suthep circa 30 THB · sentiero del parco 100 THB · funicolare 20-50 THB'],
    },
    {
      numero: 5,
      titolo: 'Corso di cucina o Doi Inthanon',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Due possibilità. La prima è un corso di cucina thailandese, che a Chiang Mai di solito comincia con la spesa al mercato e finisce a tavola: è il posto giusto per imparare il khao soi, la zuppa di noodles al curry di cocco del nord. Molti corsi sono in fattorie fuori città e passano a prendere in hotel; ci sono quelli del mattino e quelli del pomeriggio. La seconda è il Doi Inthanon, la montagna più alta della Thailandia, 2.565 metri, in giornata con un autista o un tour: la cascata di Wachirathan, le due pagode reali, il sentiero nel bosco di muschi vicino alla vetta. In cima fa fresco anche quando in città si sta in maglietta. Si parte presto, perché le nuvole salgono durante la mattina.',
      tratte: [{ da: 'Chiang Mai', a: 'Vetta del Doi Inthanon', km: 103, minuti: 120, mezzo: 'auto con autista' }],
      luoghi: [
        { nome: 'Parco nazionale del Doi Inthanon', indirizzo: 'Chom Thong, provincia di Chiang Mai', biglietto: '300 THB per gli stranieri (bambini 3-14 anni 150 THB); auto 30 THB', gps: [18.58848, 98.48746], nota: 'Le due pagode reali non sono gestite dal parco e hanno un biglietto a parte: le fonti danno cifre diverse.', fonti: ['inthanon', 'osm'] },
        { nome: 'Cascata di Wachirathan', indirizzo: 'Strada 1009 per la vetta, Doi Inthanon', gps: [18.54205, 98.59836], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, città vecchia.',
      nota: 'Un maglione nello zaino. Il corso di cucina si prenota il giorno prima, l\'autista con il prezzo fissato prima di partire.',
      costiNoti: ['Doi Inthanon 300 THB più l\'auto 30 THB e le pagode a parte'],
    },
    {
      numero: 6,
      titolo: 'Una giornata con gli elefanti, nel modo giusto',
      paginaSito: '/esperienze/thailandia/elephant-nature-park',
      racconto:
        'Io sono stato all\'Elephant Nature Park, nella valle di Mae Taeng, e la mattinata con gli elefanti, senza mai cavalcarli, resta uno dei miei ricordi più belli della Thailandia. Una buona giornata è soprattutto camminare dietro agli animali a distanza, guardarli mangiare, pascolare o buttarsi nel fango, e ascoltare chi lavora lì raccontare da dove viene ogni elefante. Si prenota con giorni di anticipo, direttamente sul sito del centro, e quasi tutti passano a prendere in hotel. Prima di pagare va letto il programma: se prevede di cavalcarli, lavarli o farci il bagno insieme, non è il posto giusto. La sera si torna stanchi, e basta una cena vicino all\'hotel.',
      tratte: [{ da: 'Chiang Mai', a: 'Elephant Nature Park', km: 57, minuti: 65, mezzo: 'furgone del centro', nelMioViaggio: 'circa un\'ora e mezza con il giro degli hotel' }],
      luoghi: [
        {
          nome: 'Elephant Nature Park',
          indirizzo: 'Valle di Mae Taeng, provincia di Chiang Mai (ufficio in città)',
          biglietto: 'Mezza giornata 2.500 THB adulti, 1.250 THB bambini 3-11 anni; trasporto da Chiang Mai incluso',
          web: 'elephantnaturepark.org',
          gps: [19.2136, 98.8584],
          nota: 'Fondato da Saengduean «Lek» Chailert. A dicembre 2025 World Animal Protection lo indicava come centro ad alto benessere che offre ancora il cibo dato a mano oltre una barriera, tolto temporaneamente dalla sua lista «elephant-friendly» per un\'indagine legale. Prima di prenotare controlla la lista aggiornata. I pagamenti non sono rimborsabili.',
          fonti: ['enp', 'wap'],
        },
      ],
      mangiare: [{ nome: 'Pranzo al centro', cosa: 'Nella mezza giornata del mattino il pranzo è compreso', stato: 'usato', fonti: ['enp'] }],
      dormire: 'Chiang Mai, città vecchia.',
      nota: 'Abiti che si possono sporcare, scarpe chiuse, crema solare e repellente. Le domande per riconoscere un centro serio sono nella pagina «Prima di partire».',
      costiNoti: ['Elephant Nature Park, mezza giornata: 2.500 THB (circa 68 €)'],
    },
    {
      numero: 7,
      fino: 8,
      titolo: 'Pai: il paese nella valle, il canyon e le sorgenti calde',
      paginaSito: '/destinazioni/thailandia/pai-mae-hong-son',
      racconto:
        'In minivan verso Pai, su una strada di montagna stretta e tutta curve. Chi soffre l\'auto prende qualcosa prima di partire e si siede davanti. I minivan partono più volte al giorno dalla stazione Arcade o passano dall\'hotel, con una sola sosta a metà strada. Pai è un paese in una valle verde, con guesthouse, caffè e il mercato serale di Walking Street. Il primo pomeriggio è per sistemarsi e salire al Wat Phra That Mae Yen, il Buddha bianco sulla collina a est, con la vista sulla valle. Il secondo giorno, la mattina, le sorgenti calde di Tha Pai e la cascata di Mo Paeng; chi non teme le curve sale al belvedere di Yun Lai. Il Pai Canyon si lascia per il tramonto: i sentieri sulle creste di terra rossa non hanno parapetti, e si torna al parcheggio con la torcia.',
      tratte: [
        { da: 'Chiang Mai (stazione Arcade)', a: 'Pai', km: 130, minuti: 138, mezzo: 'minivan', nelMioViaggio: '3 ore e mezza-4 ore con la sosta' },
        { da: 'Pai', a: 'Sorgenti calde di Tha Pai', km: 8, minuti: 14, mezzo: 'songthaew, autista o scooter' },
        { da: 'Pai', a: 'Pai Canyon', km: 8, minuti: 9, mezzo: 'songthaew, autista o scooter' },
      ],
      luoghi: [
        { nome: 'Walking Street e mercato serale', indirizzo: 'Centro di Pai, vicino alla stazione dei minivan', orari: 'Tutte le sere dal tramonto', gps: [19.35956, 98.44238], fonti: [] },
        { nome: 'Wat Phra That Mae Yen', indirizzo: 'Collina a est del paese', gps: [19.34995, 98.45443], nota: 'Scalinata lunga o strada fino in cima. Spalle e ginocchia coperte.', fonti: [] },
        { nome: 'Sorgenti calde di Tha Pai', indirizzo: 'A sud-est del paese', biglietto: 'circa 300 THB per gli stranieri', gps: [19.30741, 98.47598], fonti: [] },
        { nome: 'Cascata di Mo Paeng', indirizzo: 'Strada verso Santichon e Yun Lai', gps: [19.37901, 98.37546], nota: 'Rocce scivolose: sandali con suola.', fonti: [] },
        { nome: 'Pai Canyon', indirizzo: 'Strada 1095 verso Chiang Mai, a sud del paese', biglietto: 'Accesso libero', gps: [19.30469, 98.4529], nota: 'Arriva almeno un\'ora prima del tramonto. Niente acrobazie per le foto: i bordi franano.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Due notti a Pai: guesthouse in centro, comode per il mercato, o bungalow appena fuori, più tranquilli ma serve un mezzo.',
      nota: 'Scooter solo con patente internazionale con la categoria A, casco allacciato e un\'assicurazione che copra la moto. Molti scooter a noleggio non sono immatricolati. Pai è nella provincia di Mae Hong Son, dove la Farnesina raccomanda di evitare le zone più vicine al confine birmano: il paese e i dintorni di questo giro ne sono lontani, il loop verso Mae Hong Son no.',
      costiNoti: ['Minivan Chiang Mai-Pai: qualche centinaio di baht, più caro sui portali online che in stazione', 'Sorgenti calde di Tha Pai circa 300 THB'],
    },
    {
      numero: 9,
      titolo: 'Ritorno a Chiang Mai e Nimman',
      paginaSito: '/destinazioni/thailandia/chiang-mai',
      racconto:
        'Minivan di nuovo verso Chiang Mai, sulla stessa strada di curve: con una partenza del mattino si arriva per pranzo. Il pomeriggio a Nimman, il quartiere di Nimmanhaemin Road e delle sue soi numerate, con le torrefazioni che usano il caffè delle montagne intorno, oppure un ultimo tempio in città vecchia o un massaggio thailandese. È il giorno di respiro prima dell\'ultima parte del giro. Il biglietto del bus per Chiang Rai conviene comprarlo oggi: nei periodi di festa le corse del mattino si riempiono.',
      tratte: [
        { da: 'Pai', a: 'Chiang Mai (stazione Arcade)', km: 130, minuti: 138, mezzo: 'minivan', nelMioViaggio: 'circa 3 ore e mezza' },
        { da: 'Città vecchia', a: 'Nimman', km: 4, minuti: 5, mezzo: 'Grab' },
      ],
      luoghi: [
        { nome: 'Nimman', indirizzo: 'Nimmanhaemin Road, Chiang Mai', gps: [18.7996, 98.9676], nota: 'Caffè di specialità, ristoranti, i centri commerciali One Nimman e Maya.', fonti: [] },
        { nome: 'Stazione Arcade', indirizzo: 'Chiang Mai Arcade Bus Terminal 2, Kaeo Nawarat Road', gps: [18.80018, 99.01746], nota: 'Da qui partono i bus per Chiang Rai e molti minivan per Pai.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Chiang Mai, città vecchia o Nimman (da circa 40 a 120 € a notte).',
    },
    {
      numero: 10,
      titolo: 'Da Chiang Mai a Chiang Rai e il Tempio Bianco',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'Bus dalla stazione Arcade a Chiang Rai: circa tre ore e mezza, non c\'è treno. Il bus arriva al terminal in centro, a pochi passi dalla torre dell\'orologio. Il pomeriggio è per il Wat Rong Khun, il Tempio Bianco, poco fuori città: lo ha ideato l\'artista Chalermchai Kositpipat, che lo ha aperto ai visitatori nel 1997. È bianco e coperto di specchi, con un ponte sopra un mare di mani tese. Ci si va verso la fine della giornata, quando i pullman dei tour sono ripartiti. Nella sala principale non si fotografa, e i murali mescolano immagini buddhiste e personaggi di film e fumetti.',
      tratte: [
        { da: 'Chiang Mai (stazione Arcade)', a: 'Chiang Rai, terminal 1', km: 181, minuti: 170, mezzo: 'bus', nelMioViaggio: 'circa 3 ore e mezza' },
        { da: 'Chiang Rai centro', a: 'Tempio Bianco', km: 13, minuti: 12, mezzo: 'Grab o songthaew' },
      ],
      luoghi: [
        { nome: 'Terminal 1 dei bus di Chiang Rai', indirizzo: 'Phaholyothin Road, centro di Chiang Rai', gps: [19.90467, 99.83447], fonti: ['osm'] },
        { nome: 'Wat Rong Khun, il Tempio Bianco', indirizzo: 'Pa O Don Chai, circa 13 km a sud di Chiang Rai', orari: 'Tutti i giorni 8:00-17:30, ultimo ingresso verso le 17', biglietto: '200 THB per gli stranieri dal 1° gennaio 2026; i thailandesi entrano gratis', gps: [19.82467, 99.76333], fonti: ['tempiobianco', 'tempiobianco-orari'] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centro, intorno alla torre dell\'orologio: tre notti nello stesso posto.',
      nota: 'Abbigliamento da tempio.',
      costiNoti: ['Bus Chiang Mai-Chiang Rai: le stime vanno da circa 200 a 460 THB secondo classe e canale', 'Tempio Bianco 200 THB'],
    },
    {
      numero: 11,
      titolo: 'Chiang Rai: Tempio Blu e Baan Dam',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'La mattina il Wat Rong Suea Ten, il Tempio Blu, tutto blu e oro, con un grande Buddha bianco nella sala: l\'ha decorato un allievo di Chalermchai, e alla prima ora c\'è la luce migliore e quasi nessuno. Poi il Baan Dam, la Casa Nera, a nord della città: un complesso di edifici scuri progettato dall\'artista Thawan Duchanee, con le sue opere. È un museo d\'arte privato, non un tempio. Pelli, corna e ossa di animali fanno parte delle installazioni, e a qualcuno danno fastidio. Il pomeriggio in centro, la sera al mercato notturno e alla torre dell\'orologio, che si illumina con uno spettacolo di luci.',
      tratte: [
        { da: 'Chiang Rai centro', a: 'Tempio Blu', km: 4, minuti: 5, mezzo: 'Grab' },
        { da: 'Tempio Blu', a: 'Baan Dam', km: 9, minuti: 10, mezzo: 'Grab' },
      ],
      luoghi: [
        { nome: 'Wat Rong Suea Ten, il Tempio Blu', indirizzo: 'Rimkok, Mueang Chiang Rai', biglietto: 'Ingresso libero', gps: [19.92336, 99.84176], fonti: ['osm'] },
        { nome: 'Baan Dam, la Casa Nera', indirizzo: 'Nang Lae, a nord di Chiang Rai', orari: '9-17, con pausa a mezzogiorno', biglietto: 'circa 80 THB', gps: [19.9921, 99.8607], fonti: [] },
        { nome: 'Torre dell\'orologio', indirizzo: 'Centro di Chiang Rai', gps: [19.90716, 99.83099], fonti: [] },
        { nome: 'Mercato notturno', indirizzo: 'Phaholyothin Road, accanto al terminal dei bus', gps: [19.90524, 99.83407], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centro.',
      nota: 'Il Baan Dam chiude per la pausa pranzo: arriva in mattinata o dopo l\'una.',
    },
    {
      numero: 12,
      titolo: 'Il Triangolo d\'oro: Hall of Opium, Sop Ruak e Chiang Saen',
      paginaSito: '/destinazioni/thailandia/triangolo-d-oro',
      racconto:
        'Una giornata con un autista o un tour verso nord-est. A Sop Ruak il fiume Ruak entra nel Mekong, e dalla riva si vedono il Laos e il Myanmar. Poco lontano c\'è la Hall of Opium, il museo della fondazione Mae Fah Luang sulla coltivazione e il commercio dell\'oppio nella regione: è la parte più seria della giornata e chiede un paio d\'ore. L\'ordine migliore è partire presto, fare prima il museo, poi il belvedere e il pranzo sul fiume, e chiudere a Chiang Saen, con le mura e le rovine dei templi antichi, nel pomeriggio. Lungo il fiume si propongono gite in barca e visite all\'isola-mercato laotiana: il confine si guarda dalla riva thailandese, non si attraversa.',
      tratte: [
        { da: 'Chiang Rai', a: 'Hall of Opium', km: 72, minuti: 66, mezzo: 'auto con autista' },
        { da: 'Hall of Opium', a: 'Sop Ruak', km: 2, minuti: 3, mezzo: 'auto con autista' },
        { da: 'Sop Ruak', a: 'Chiang Saen', km: 10, minuti: 11, mezzo: 'auto con autista' },
        { da: 'Chiang Saen', a: 'Chiang Rai', km: 61, minuti: 53, mezzo: 'auto con autista' },
      ],
      luoghi: [
        { nome: 'Hall of Opium, Golden Triangle Park', indirizzo: 'Sop Ruak, Wiang, Chiang Saen', orari: 'Da martedì a domenica 8:30-16, chiuso il lunedì', biglietto: '200 THB per gli stranieri', gps: [20.3629, 100.07295], nota: 'Non confonderla con la House of Opium, un piccolo museo privato vicino al belvedere (50 THB).', fonti: ['hallopium'] },
        { nome: 'Sop Ruak, il belvedere del Triangolo d\'oro', indirizzo: 'Sop Ruak, Chiang Saen', gps: [20.35326, 100.08268], fonti: [] },
        { nome: 'Chiang Saen', indirizzo: 'Chiang Saen, provincia di Chiang Rai', gps: [20.27407, 100.08361], nota: 'Mura, Wat Pa Sak fuori dalle mura a ovest, Wat Phra That Chedi Luang e museo nazionale in centro.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Chiang Rai, centro.',
      nota: 'Passaporto con sé: lungo le strade di confine ci sono controlli. La Farnesina raccomanda la massima cautela nella zona del Triangolo d\'oro, soprattutto vicino ai confini.',
      costiNoti: ['Hall of Opium 200 THB', 'Autista per la giornata: prezzo da fissare in hotel prima di partire'],
    },
    {
      numero: 13,
      titolo: 'Volo da Chiang Rai a Bangkok e rientro',
      paginaSito: '/destinazioni/thailandia/chiang-rai',
      racconto:
        'Volo dall\'aeroporto di Chiang Rai a Bangkok, poco più di un\'ora, e coincidenza con il volo intercontinentale, con qualche ora di margine. Sul biglietto va controllato se si atterra a Suvarnabhumi (BKK) o a Don Mueang (DMK): sono due aeroporti diversi e lontani, e passare dall\'uno all\'altro richiede almeno un\'ora. Con i voli interni la franchigia bagaglio è spesso più bassa, quindi conviene pesare la valigia dopo due settimane di mercati. Chi prosegue verso il mare vola al sud invece di tornare a casa.',
      tratte: [
        { da: 'Chiang Rai centro', a: 'Aeroporto di Chiang Rai (CEI)', km: 9, minuti: 10, mezzo: 'Grab o taxi' },
        { da: 'Chiang Rai (CEI)', a: 'Bangkok (BKK)', km: 704, minuti: 80, mezzo: 'volo' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale Mae Fah Luang di Chiang Rai (CEI)', indirizzo: 'Ban Du, Mueang Chiang Rai', gps: [19.95541, 99.87723], nota: 'Check-in dei voli interni almeno un\'ora prima.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Volo di rientro.',
      nota: 'Lascia almeno tre o quattro ore tra volo interno e intercontinentale. Le sigarette elettroniche restano vietate anche in partenza.',
    },
  ],
  mappa: {
    percorso: ['Bangkok', 'Chiang Mai', 'Doi Inthanon', 'Chiang Mai', 'Elephant', 'Chiang Mai', 'Pai', 'Chiang Mai', 'Chiang Rai', 'Triangolo', 'Chiang Saen', 'Chiang Rai'],
    ritorno: ['Chiang Rai', 'Bangkok'],
    legenda: 'Linea piena: il giro in treno notturno, auto, minivan e bus da Bangkok al Mekong. Tratteggio: il volo di ritorno da Chiang Rai a Bangkok.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): in minivan, con le curve e la sosta, per Pai servono 3 ore e mezza-4 ore. Il treno ha la distanza ferroviaria e l\'orario del treno 9; il volo è in linea d\'aria.',
    notaTempiFonti: ['osrm', 'treno'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Passaporto', valore: 'Almeno 6 mesi di validità all\'ingresso e due pagine libere, integro. Per legge va portato sempre con sé.', fonti: ['vs'] },
        { voce: 'Visto', valore: 'Dal 15 settembre 2026 gli italiani entrano senza visto per turismo fino a 30 giorni, prorogabili di altri 30 all\'Immigration Bureau, che decide caso per caso. Serve un biglietto di uscita entro 60 giorni; possono chiedere di mostrare 20.000 THB a persona. Al massimo due ingressi senza visto all\'anno. Questo giro, anche con il mare, sta nei 30 giorni.', fonti: ['vs', 'tat-visto'] },
        { voce: 'TDAC', valore: 'Thailand Digital Arrival Card obbligatoria, da compilare nei 3 giorni prima dell\'arrivo solo su tdac.immigration.go.th. È gratuita: i siti che chiedono soldi non sono ufficiali.', fonti: ['vs', 'tdac'] },
        { voce: 'Dogana', valore: 'In esenzione 1 litro di alcolici e 200 sigarette. Sigarette elettroniche vietate, anche usa e getta: multe pesanti e rischio di arresto.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'Non obbligatoria ma fortemente raccomandata, con spese mediche, pagamento diretto delle cure e rimpatrio: gli ospedali privati sono ottimi e molto cari. Controlla che copra lo scooter, se lo guidi.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi, telefono, corrente, ora',
      righe: [
        { voce: 'Valuta', valore: 'Baht thailandese (THB). Il 2 dicembre 2026 un euro valeva 36,97 THB: 1.000 THB sono circa 27 €.', fonti: ['bce'] },
        { voce: 'Contanti', valore: 'Servono nei mercati serali, sui songthaew, a Pai e nei templi. Le carte vanno bene negli hotel e nei centri commerciali.' },
        { voce: 'Carte', valore: 'Viaggiare Sicuri segnala molti casi di clonazione, anche nei centri commerciali. Tieni le ricevute.', fonti: ['vs'] },
        { voce: 'SIM ed eSIM', valore: 'La rete 4G copre le città e gran parte delle zone non urbane. Una SIM locale o un\'eSIM si comprano all\'arrivo a Suvarnabhumi. Grab funziona a Bangkok, Chiang Mai e Chiang Rai; a Pai meno.', fonti: ['vs'] },
        { voce: 'Corrente', valore: '230 V, 50 Hz. Prese ufficiali C e O, ma negli hotel se ne trovano di vari tipi: adattatore universale.', fonti: ['prese'] },
        { voce: 'Fuso orario', valore: 'Sei ore avanti rispetto all\'Italia in inverno, cinque con l\'ora legale. A dicembre: mezzogiorno in Italia sono le 18 a Chiang Mai.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Treno notturno', valore: 'Da Krung Thep Aphiwat, non più da Hua Lamphong. Treno 9 alle 18:40, arrivo 7:15; treno 13 alle 20:05, arrivo 8:40. Prenotazione su dticket.railway.co.th; nelle feste thailandesi i posti finiscono settimane prima.', fonti: ['treno', 'srt'] },
        { voce: 'Minivan per Pai', valore: 'Dalla stazione Arcade o con ritiro in hotel, più partenze al giorno. Sui portali online costa di più che allo sportello.', fonti: ['minivan'] },
        { voce: 'Bus per Chiang Rai', valore: 'Dalla stazione Arcade, corse frequenti, circa 3 ore e mezza.', fonti: ['bus-cr'] },
        { voce: 'Scooter', valore: 'Serve la patente internazionale con la categoria A: la sola B non basta e l\'assicurazione può non pagare. Casco obbligatorio, guida a sinistra. L\'OMS stima circa 5.500 morti l\'anno tra chi guida scooter e moto.', fonti: ['vs'] },
        { voce: 'Alcol alla guida', valore: 'Limite 0,05%.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima e aria',
      righe: [
        { voce: 'Quando', valore: 'Da novembre a febbraio, stagione fresca e secca: di giorno 25-30 °C, la mattina in montagna anche meno di 10 °C. Da giugno a ottobre piogge forti; da metà febbraio ad aprile il fumo degli incendi agricoli.', fonti: ['vs'] },
        { voce: 'Qualità dell\'aria', valore: 'In certi mesi il nord, Chiang Mai compresa, è coperto dal fumo degli incendi di campi e boschi. Guarda l\'indice su aqicn.org prima di partire e durante il viaggio; chi ha asma porta le mascherine FFP2.' },
      ],
    },
    {
      titolo: 'Salute',
      righe: [
        { voce: 'Zanzare', valore: 'Dengue endemica, presente anche la chikungunya; tra le province più colpite negli ultimi anni c\'è Chiang Rai. Repellente e abiti coprenti, soprattutto all\'alba e al tramonto.', fonti: ['vs'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio arrivando dall\'Italia. Per epatite A, tifo ed encefalite giapponese senti il medico o l\'ASL.', fonti: ['vs'] },
        { voce: 'Ospedali', valore: 'Pubblici di buon livello, privati ottimi e costosi. Elenco nella pagina delle emergenze.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Sicurezza e regole',
      righe: [
        { voce: 'Triangolo d\'oro e Myanmar', valore: 'La Farnesina raccomanda la massima cautela nel Triangolo d\'oro, vicino ai confini con Laos e Myanmar, e di evitare le zone più vicine al confine birmano, in particolare nelle province di Mae Hong Son e Tak. Il confine si guarda, non si attraversa.', fonti: ['vs'] },
        { voce: 'Alcolici', valore: 'Dal 29 maggio 2026 si vendono dalle 11 alle 24, senza più la pausa delle 14-17. Restano vietati nei templi, negli uffici pubblici, nei parchi e sui mezzi pubblici; nei giorni religiosi importanti e alle elezioni possono essere sospesi. Età minima 20 anni.', fonti: ['tat-alcol'] },
        { voce: 'Cannabis', valore: 'Uso ricreativo vietato; dal 26 giugno 2025 nei negozi serve la ricetta. Controlli severi in aeroporto.', fonti: ['vs'] },
        { voce: 'Drink', valore: 'Segnalati casi di drink corretti seguiti da furti: non lasciare il bicchiere incustodito.', fonti: ['vs'] },
        { voce: 'Furti', valore: 'Per la legge thailandese anche il furto di un oggetto di poco valore può portare al carcere: attenzione nei duty-free di Suvarnabhumi a non uscire dal negozio con la merce in mano.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Templi e galateo',
      righe: [
        { voce: 'Vestiti', valore: 'Spalle e ginocchia coperte, scarpe fuori dalle sale. Un pareo nello zaino risolve quasi tutto.' },
        { voce: 'Monaci', valore: 'Le donne non toccano i monaci e non passano loro oggetti di mano; sul Monk\'s Trail si cammina in silenzio.' },
        { voce: 'Testa e piedi', valore: 'Non si tocca la testa di nessuno, non si puntano i piedi verso il Buddha o le persone.' },
        { voce: 'Famiglia reale', valore: 'Le offese alla monarchia sono reato, anche online. Al cinema e in alcune stazioni si sta in piedi durante l\'inno.' },
        { voce: 'Toni', valore: 'Viaggiare Sicuri consiglia di evitare toni aggressivi nelle discussioni, specie in pubblico.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Gli elefanti: come scegliere',
      righe: [
        { voce: 'Perché niente cavalcate', valore: 'Per far accettare un turista sulla schiena, un bagno o un numero, l\'elefante va addestrato. Secondo World Animal Protection il contatto ravvicinato fa pensare a metodi crudeli. Dal dicembre 2019 anche ABTA considera inaccettabili cavalcate, spettacoli, bagni e contatto senza barriera.', fonti: ['wap'] },
        { voce: 'Perché «no riding» non basta', valore: 'Molti centri hanno tolto le selle e sono passati a lavaggi, bagni nel fiume e foto. Possono nascondere lo stesso sfruttamento: addestramento con punizioni e animali spesso legati.', fonti: ['wap'] },
        { voce: 'Le domande', valore: 'Si guarda o si tocca? Gli elefanti camminano, pascolano e stanno in gruppo, o aspettano i turisti in catena? Ci sono cuccioli da toccare? Si vedono uncini? Quanti animali, quanta terra, quanti visitatori al giorno? Il programma è pieno di attività con gli elefanti o è soprattutto camminare e guardare?' },
        { voce: 'La lista', valore: 'A dicembre 2025, per Chiang Mai, World Animal Protection elencava ChangChill, Burm and Emily\'s Elephant Sanctuary, Kindred Spirit Elephant Sanctuary e il LIFE Project della Mahouts Elephant Foundation. La lista cambia: rileggila prima di prenotare.', fonti: ['wap'] },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Loop di Mae Hong Son, +3-4 giorni', valore: 'Da Pai verso ovest fino a Mae Hong Son e ritorno a Chiang Mai da Mae Sariang. Curve continue e camion: solo in auto con autista, o in moto per chi la guida già bene. È la zona vicina al confine birmano su cui la Farnesina chiede di evitare gli spostamenti: controlla Viaggiare Sicuri prima di decidere.', fonti: ['vs'] },
        { voce: 'Sukhothai, +2 giorni', valore: 'Il parco storico della prima capitale, Patrimonio UNESCO dal 1991, tra Bangkok e Chiang Mai. I collegamenti vanno controllati al momento.' },
        { voce: 'Con il mare', valore: 'Dal Giorno 13 si vola al sud invece che a casa, e si prosegue con il giro delle Andamane (Khao Sok, Krabi, Phi Phi): da novembre a febbraio la stagione è buona sia al nord sia sul mare delle Andamane. Spesso si passa da Bangkok.' },
        { voce: 'Più corto', valore: 'Chi ha tre settimane in tutto salta Pai e tiene Chiang Mai, Chiang Rai e il Triangolo d\'oro, poi una decina di giorni al mare.' },
      ],
    },
  ],
  emergenze: {
    numeri: guidaThailandia.emergenze.numeri,
    ambasciata: [
      ...guidaThailandia.emergenze.ambasciata.filter((c) => c.nome.startsWith('Ambasciata')),
      {
        nome: 'Consolato onorario d\'Italia a Chiang Mai',
        cosa: 'Il più vicino per tutto il nord',
        indirizzo: '4/73 Moo Baan Nanthawan, Nimmanhemin Road, T. Suthep, A. Muang, Chiang Mai 50200',
        telefono: '+66 95 676 7505 · chiangmai.onorario@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs'],
      },
    ],
    ospedali: [
      { nome: 'Chiang Mai Ram Hospital', cosa: 'Chiang Mai, privato, pronto soccorso 24 ore su 24', indirizzo: '8 Boon Rueangrit Road, Sriphum, Mueang Chiang Mai 50200', telefono: '+66 52 004 699', gps: [18.79511, 98.97766], stato: 'ufficiale', avviso: 'Numero dall\'elenco dell\'ambasciata australiana; altri elenchi danno il centralino +66 53 920 300.', fonti: ['ospedali-aus', 'osm'] },
      { nome: 'Bangkok Hospital Chiang Mai', cosa: 'Chiang Mai, privato, centro traumi e pronto soccorso 24 ore su 24', indirizzo: '88/8-9 Moo 6, Nong Pa Khrang, Mueang Chiang Mai', telefono: '+66 52 089 888 · 1719 da telefono thailandese', web: 'bangkokhospital.com/en/chiangmai', gps: [18.78849, 99.0262], stato: 'ufficiale', fonti: ['bh-cm', 'osm'] },
      { nome: 'Overbrook Hospital', cosa: 'Chiang Rai, privato, in centro', indirizzo: '17 Singhaklai Road, Wiang, Mueang Chiang Rai 57000', telefono: '+66 53 910 100', gps: [19.91192, 99.82873], stato: 'ufficiale', avviso: 'Fonte locale non ufficiale; un altro numero indicato è +66 53 711 366.', fonti: ['overbrook', 'osm'] },
      ...guidaThailandia.emergenze.ospedali.filter((o) => o.nome.startsWith('Bumrungrad')),
    ],
  },
  contatti: [
    {
      gruppo: 'Enti ufficiali',
      voci: [
        { nome: 'Thailand Digital Arrival Card', cosa: 'L\'unico portale per la TDAC, gratuita', web: 'tdac.immigration.go.th', stato: 'ufficiale', fonti: ['tdac'] },
        { nome: 'Ferrovie thailandesi (SRT), biglietteria online', cosa: 'Cuccette del treno notturno Bangkok-Chiang Mai', web: 'dticket.railway.co.th', stato: 'ufficiale', fonti: ['srt'] },
        { nome: 'Grand Palace', cosa: 'Orari e chiusure per cerimonie reali', web: 'royalgrandpalace.th', stato: 'ufficiale', fonti: ['grandpalace'] },
        { nome: 'Ente nazionale per il turismo thailandese, Roma', cosa: 'Informazioni prima di partire', indirizzo: 'Via Barberini 68, 00187 Roma', telefono: '+39 06 4201 4422 · info@turismothailandese.it', web: 'tourismthailand.org', stato: 'ufficiale', fonti: ['vs'] },
      ],
    },
    {
      gruppo: 'Elefanti',
      nota: 'L\'Elephant Nature Park è il centro dove sono stato. Gli altri sono quelli della lista di World Animal Protection di dicembre 2025, non provati da me.',
      notaFonti: ['wap'],
      voci: [
        { nome: 'Elephant Nature Park', cosa: 'Mezza giornata, giornata intera, notte nel parco, volontariato settimanale', web: 'elephantnaturepark.org', stato: 'usato', avviso: 'Tolto temporaneamente dalla lista «elephant-friendly» di World Animal Protection per un\'indagine legale (dicembre 2025).', fonti: ['enp', 'wap'] },
        { nome: 'World Animal Protection, guida ai centri elephant-friendly', cosa: 'La lista aggiornata da controllare prima di prenotare', web: 'worldanimalprotection.org/elephant-friendly-tourist-guide', stato: 'ufficiale', fonti: ['wap'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Italia-Bangkok andata e ritorno' },
      { voce: 'Cuccetta Bangkok-Chiang Mai', nota: 'secondo treno e posto, su dticket.railway.co.th' },
      { voce: 'Grand Palace', costo: '500 THB', nota: 'circa 13,50 €' },
      { voce: 'Wat Pho e Wat Arun', costo: '500 THB', nota: '300 + 200 THB' },
      { voce: 'Doi Suthep e sentiero', costo: 'circa 130 THB', nota: '30 + 100 THB, funicolare a parte' },
      { voce: 'Doi Inthanon', costo: '300 THB', nota: 'più auto e pagode; autista a parte' },
      { voce: 'Elephant Nature Park, mezza giornata', costo: '2.500 THB', nota: 'circa 68 €, trasporto incluso' },
      { voce: 'Minivan Chiang Mai-Pai e ritorno', nota: 'qualche centinaio di baht a tratta' },
      { voce: 'Sorgenti calde di Tha Pai', costo: 'circa 300 THB' },
      { voce: 'Bus Chiang Mai-Chiang Rai', costo: 'circa 200-460 THB' },
      { voce: 'Tempio Bianco', costo: '200 THB' },
      { voce: 'Baan Dam', costo: 'circa 80 THB' },
      { voce: 'Hall of Opium', costo: '200 THB' },
      { voce: 'Autista per il Triangolo d\'oro' },
      { voce: 'Volo Chiang Rai-Bangkok' },
      { voce: 'Alloggi', nota: 'Chiang Mai città vecchia circa 25-80 € a notte, Nimman 40-120 €' },
    ],
    nota: 'Biglietti 2026 dalle fonti indicate nelle schede. Le righe vuote dipendono dalle date e dalle scelte: le riempi tu. In questo giro non ci sono costi annotati da me.',
    cambio: 'Cambio BCE del 2 dicembre 2026: 1 € = 36,97 THB. Per 1.000 THB conta circa 27 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto integro, 6 mesi di validità', 'TDAC compilata e salvata nel telefono', 'Biglietto di uscita dalla Thailandia', 'Polizza con spese mediche e rimpatrio', 'Patente internazionale con la categoria A, se vuoi lo scooter', 'Carta di credito e una di riserva', 'Contanti per mercati, songthaew e Pai', 'Questa guida stampata'] },
    { gruppo: 'Vestiti', voci: ['Pantaloni lunghi e magliette che coprono le spalle, per i templi', 'Un pareo', 'Felpa o pile per le mattine di Doi Inthanon e Pai', 'Giacca leggera per il treno con l\'aria condizionata', 'Scarpe chiuse con suola che tiene per il Monk\'s Trail e il canyon', 'Sandali facili da togliere', 'Vestiti che si possono sporcare per la giornata con gli elefanti', 'Costume per le sorgenti calde'] },
    { gruppo: 'Zaino del giorno', voci: ['Repellente', 'Crema solare e cappello', 'Torcia frontale per il ritorno dal Pai Canyon', 'Pastiglie per il mal d\'auto, per la strada di Pai', 'Power bank', 'Mascherine FFP2 se l\'aria è cattiva', 'Mappe offline'] },
    { gruppo: 'Tecnica e salute', voci: ['Adattatore universale', 'Farmaci personali con ricetta', 'Antidiarroico e sali reidratanti', 'Tappi per le orecchie per il treno', 'Niente sigaretta elettronica'] },
  ],
  lingua: guidaThailandia.lingua,
  frasario: guidaThailandia.frasario,
  numeri: guidaThailandia.numeri,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/thailandia-nord' },
    { titolo: 'Thailandia, scheda paese', path: '/destinazioni/thailandia' },
    { titolo: 'Bangkok', path: '/destinazioni/thailandia/bangkok' },
    { titolo: 'Chiang Mai', path: '/destinazioni/thailandia/chiang-mai' },
    { titolo: 'Elephant Nature Park', path: '/esperienze/thailandia/elephant-nature-park' },
    { titolo: 'Pai e il loop di Mae Hong Son', path: '/destinazioni/thailandia/pai-mae-hong-son' },
    { titolo: 'Chiang Rai', path: '/destinazioni/thailandia/chiang-rai' },
    { titolo: 'Triangolo d\'oro', path: '/destinazioni/thailandia/triangolo-d-oro' },
    { titolo: 'Il giro al mare del sud', path: '/viaggi/thailandia' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi, orari e regole cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Prezzo 2026 delle cuccette del treno notturno: le fonti non ufficiali non concordano, controlla su dticket.railway.co.th',
    'Orari dei treni 9 e 13: vengono da un sito non ufficiale',
    'Prezzi e orari di minivan per Pai e bus per Chiang Rai: solo portali di vendita e stime',
    'Biglietto delle pagode reali del Doi Inthanon: le fonti danno 20, 40 o 100 THB',
    'Wat Chedi Luang (40-50 THB), Doi Suthep (30 THB), funicolare, sorgenti calde di Tha Pai (300 THB) e Baan Dam (80 THB): cifre delle schede del sito e del viaggio, senza una fonte ufficiale 2026',
    'Orari della Hall of Opium: le fonti indicano 8:00 o 8:30 come apertura',
    'Coordinate di Chinatown (Yaowarat): non inserite',
    'Ospedale pubblico di Pai: indirizzo e telefono non verificati; per un\'urgenza seria si scende a Chiang Mai',
    'Nomi degli hotel e dei ristoranti: non sono nel viaggio',
  ],
  fonti: [
    { id: 'vs', titolo: 'Viaggiare Sicuri (Farnesina), scheda Thailandia (agg. 23/09/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/THA.json' },
    { id: 'tat-visto', titolo: 'TAT News, nuove regole di esenzione dal visto dal 15 settembre 2026', url: 'https://www.tatnews.org/2026/09/thailand-introduces-new-30-day-and-15-day-visa-exemption-rules-from-15-september/' },
    { id: 'tdac', titolo: 'Thailand Digital Arrival Card, portale ufficiale', url: 'https://tdac.immigration.go.th/arrival-card/' },
    { id: 'tat-alcol', titolo: 'TAT News, nuovi orari di vendita degli alcolici (maggio 2026)', url: 'https://www.tatnews.org/2026/05/alcohol-sales-and-consumption-rules-updated-in-thailand/' },
    { id: 'bce', titolo: 'Banca centrale europea, tassi di cambio di riferimento (2/12/2026)', url: 'https://data.ecb.europa.eu/data/datasets/EXR' },
    { id: 'grandpalace', titolo: 'The Grand Palace, sito ufficiale', url: 'https://www.royalgrandpalace.th/en/search/palace' },
    { id: 'watpho-tbv', titolo: 'The Better Vacation, Wat Pho (fonte non ufficiale)', url: 'https://thebettervacation.com/bangkok-city/wat-pho-bangkok/' },
    { id: 'watarun-idc', titolo: 'IDC Travel, Wat Arun (fonte non ufficiale)', url: 'https://www.idctravel.com/attraction/wat-arun.html' },
    { id: 'srt', titolo: 'State Railway of Thailand, biglietteria online', url: 'https://dticket.railway.co.th' },
    { id: 'treno', titolo: 'Train36, treno notturno Bangkok-Chiang Mai (fonte non ufficiale)', url: 'https://www.train36.com/night-train-bangkok-to-chiang-mai.html' },
    { id: 'doisuthep-fee', titolo: 'Chiang Mai City Life, ingresso a pagamento a Doi Suthep-Pui da ottobre 2025', url: 'https://www.chiangmaicitylife.com/citynews/general/entrance-fees-required-at-doi-suthep-pui-starting-october-2025/' },
    { id: 'inthanon', titolo: 'Thai National Parks, Doi Inthanon', url: 'https://www.thainationalparks.com/doi-inthanon-national-park' },
    { id: 'enp', titolo: 'Elephant Nature Park, visita di mezza giornata (sito ufficiale)', url: 'https://www.elephantnaturepark.org/enp/visit-volunteer/projects/half-day-morning-111/view' },
    { id: 'wap', titolo: 'World Animal Protection, guida ai centri elephant-friendly', url: 'https://www.worldanimalprotection.org/elephant-friendly-tourist-guide' },
    { id: 'minivan', titolo: '12Go, Chiang Mai-Pai (portale di vendita)', url: 'https://12go.asia/en/travel/chiang-mai/pai' },
    { id: 'bus-cr', titolo: 'Omio, Greenbus Chiang Mai-Chiang Rai (portale di vendita)', url: 'https://www.omio.co.uk/coaches/chiang-mai/chiang-rai-eqnau' },
    { id: 'tempiobianco', titolo: 'Khaosod English, il Tempio Bianco raddoppia il biglietto per gli stranieri (novembre 2025)', url: 'https://www.khaosodenglish.com/tourism/2025/11/10/chiang-rais-white-temple-doubles-admission-fee-for-foreign-tourists/' },
    { id: 'tempiobianco-orari', titolo: 'Thai Holiday Guide, Wat Rong Khun (agg. giugno 2026, fonte non ufficiale)', url: 'https://www.thaiholidayguide.com/attraction/wat-rong-khun-white-temple/' },
    { id: 'hallopium', titolo: 'Thai Holiday Guide, Hall of Opium (fonte non ufficiale)', url: 'https://www.thaiholidayguide.com/attraction/the-hall-of-opium-golden-triangle-park/' },
    { id: 'ospedali-aus', titolo: 'Ambasciata australiana in Thailandia, elenco ospedali (agosto 2025)', url: 'https://thailand.embassy.gov.au/files/bkok/Hospital%20List%20(August%202025).pdf' },
    { id: 'bh-cm', titolo: 'Bangkok Hospital Chiang Mai, FAQ', url: 'https://www.bangkokhospital.com/en/chiangmai/page/faq-bcm' },
    { id: 'overbrook', titolo: 'Chiang Rai Times, numeri di emergenza a Chiang Rai', url: 'https://www.chiangraitimes.com/chiang-rai-guide/emergency-numbers-in-chiang-rai/' },
    ...daGuidaThailandia(['bumrungrad', 'prese', 'wikivoyage']),
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
