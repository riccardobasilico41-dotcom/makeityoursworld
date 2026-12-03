import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from './types'

/**
 * Guida PDF «Delhi, Agra e l'India del Sud». Il racconto viene da
 * src/content/viaggi/78-india-sud-taj-mahal.md e da src/content/viaggi-dati/india-sud-taj-mahal.ts.
 * Viaggio fatto da Rick (confermato a dicembre 2026), ma il markdown non ha ancora ricordi in
 * prima persona: qui le giornate restano in forma impersonale. Aggiungere la prima persona solo
 * quando i ricordi entrano nel markdown.
 *
 * Le sezioni di Paese (ingresso, soldi, salute, sicurezza, emergenze, frasario) sono esportate
 * qui sotto: la guida «India: Varanasi, Ranthambore e il Rajasthan» non esisteva ancora quando
 * questa è stata scritta.
 *
 * Verifica del 2 dicembre 2026:
 * - Ingresso, e-Arrival Card, ambasciata, consolati, numeri, ospedali di Delhi, salute e sicurezza:
 *   Viaggiare Sicuri, scheda India (agg. 25/6/2026).
 * - Tariffe dell'e-Tourist Visa: tabella ufficiale di indianvisaonline.gov.in.
 * - Taj Mahal, Forte di Agra, Itimad-ud-Daulah, Mehtab Bagh: sito ufficiale tajmahal.gov.in.
 * - Templi del Tamil Nadu e telefoni: stampa indiana (DT Next, The Federal), settembre-ottobre 2026.
 * - Cambio: BCE, 2/12/2026 (1 € = 100,949 INR; 1 € = 1,0856 USD).
 * Tutto quello che viene da fonti non ufficiali è segnato come tale; il resto è in `nonVerificato`.
 *
 * Distanze e tempi su strada: OSRM su OpenStreetMap, traffico libero. Treni e voli: linea d'aria,
 * con il tempo del viaggio. Coordinate: OpenStreetMap (Nominatim) e schede del sito.
 */

/* ------------------------------------------------------------------ */
/* Sezioni di Paese, riusabili da altre guide sull'India               */
/* ------------------------------------------------------------------ */

export const cambioIndia = 'Cambio BCE del 2 dicembre 2026: 1 € = 100,95 INR. Per 1.000 rupie conta circa 10 €.'

export const ingressoIndia: RigaTabella[] = [
  { voce: 'Passaporto', valore: 'Almeno 6 mesi di validità dalla data della domanda di visto e due pagine bianche. All\'arrivo possono chiedere il biglietto di ritorno e la prova di avere mezzi sufficienti.', fonti: ['vs-in'] },
  { voce: 'e-Tourist Visa', valore: 'Obbligatorio. Si chiede solo su indianvisaonline.gov.in almeno 4 giorni prima. Per gli italiani: 25 $ per 30 giorni da luglio a marzo, 10 $ da aprile a giugno, 40 $ per un anno, 200 $ per cinque anni, più la commissione bancaria. Vale solo per gli ingressi in aereo (Delhi, Chennai, Bangalore, Kochi compresi).', fonti: ['vs-in', 'evisa-tariffe'] },
  { voce: 'e-Arrival Card', valore: 'Da compilare online, gratis, nelle 72 ore prima dell\'arrivo su indianvisaonline.gov.in/earrival e da mostrare all\'immigrazione. Non sostituisce il visto.', fonti: ['vs-in'] },
  { voce: 'Vietati', valore: 'Telefoni e dispositivi satellitari (sequestro e rischio di arresto), droni senza autorizzazione, sigarette elettroniche (fino a un anno di carcere).', fonti: ['vs-in'] },
  { voce: 'Valuta', valore: 'Oltre 5.000 $ in contanti vanno dichiarati. Le rupie non si esportano e all\'estero non si cambiano: spendile prima della partenza.', fonti: ['vs-in'] },
  { voce: 'Assicurazione', valore: 'Fortemente consigliata, con spese mediche e rimpatrio sanitario.', fonti: ['vs-in'] },
]

export const soldiIndia: RigaTabella[] = [
  { voce: 'Valuta', valore: 'Rupia indiana (INR). Il 2 dicembre 2026 un euro valeva 100,95 rupie.', fonti: ['bce'] },
  { voce: 'Carte', valore: 'Accettate negli hotel e nei negozi delle città, bancomat diffusi. In contanti: tuk-tuk, templi, mercati, mance e spesso il saldo della houseboat.', fonti: ['vs-in'] },
  { voce: 'Banconote', valore: 'Tieni tagli piccoli da 10, 20, 50 e 100 rupie: per i tuk-tuk e i depositi delle scarpe il resto spesso manca.' },
]

export const praticoIndia: RigaTabella[] = [
  { voce: 'SIM ed eSIM', valore: 'I cellulari italiani funzionano bene solo nelle grandi città: conviene una SIM locale (Airtel o Jio) comprata all\'arrivo con il passaporto, o un\'eSIM. Serve anche per chiamare l\'hotel se un tassista dice che è chiuso.', fonti: ['vs-in'] },
  { voce: 'Corrente', valore: '230 V, 50 Hz, prese C, D e M: adattatore universale.', fonti: ['prese-in'] },
  { voce: 'Fuso orario', valore: 'Quattro ore e mezza avanti rispetto all\'Italia in inverno, tre e mezza con l\'ora legale. A dicembre: mezzogiorno in Italia sono le 16:30 in India.', fonti: ['vs-in'] },
  { voce: 'Guida', valore: 'Si guida a sinistra. Per il motorino serve la patente internazionale (modello Ginevra 1949); le assicurazioni straniere non valgono. Alcol alla guida: limite zero.', fonti: ['vs-in'] },
]

export const saluteIndia: RigaTabella[] = [
  { voce: 'Vaccini', valore: 'Febbre gialla obbligatoria solo arrivando da paesi a rischio. Di solito consigliati, dopo il parere del medico: epatite A e B, tifo, difterite, richiamo dell\'antitetanica.', fonti: ['vs-in'] },
  { voce: 'Zanzare', valore: 'Malaria, dengue e chikungunya sono endemiche, soprattutto al Sud e dopo i monsoni: repellente e maniche lunghe nelle backwaters e a Hampi. Per la profilassi antimalarica senti il medico.', fonti: ['vs-in'] },
  { voce: 'Cibo e acqua', valore: 'Solo acqua in bottiglia sigillata, niente ghiaccio, cibi ben cotti e frutta da sbucciare: l\'avvertenza vale anche nei grandi alberghi.', fonti: ['vs-in'] },
  { voce: 'Aria a Delhi', valore: 'In inverno Delhi ha uno dei tassi di inquinamento più alti al mondo: mascherine antismog e meno ore all\'aperto nei giorni peggiori.', fonti: ['vs-in'] },
]

export const sicurezzaIndia: RigaTabella[] = [
  { voce: 'Truffe dei taxi', valore: 'Tassisti che dicono che il tuo hotel è pieno o che la città non è sicura, e ti portano in falsi uffici del turismo. Usa il taxi prepagato del banco ufficiale, arriva con l\'hotel prenotato e chiamalo tu.', fonti: ['vs-in'] },
  { voce: 'Donne in viaggio', valore: 'Viaggiare Sicuri segnala un aumento delle violenze anche contro straniere: massima attenzione sui mezzi, sulle spiagge e nei luoghi isolati, transfer prenotati per gli arrivi notturni.', fonti: ['vs-in'] },
  { voce: 'Strade di notte', valore: 'Da evitare in auto o in bus fuori città per il rischio di incidenti: per le tratte lunghe treno o aereo.', fonti: ['vs-in'] },
  { voce: 'Terrorismo', valore: 'Allerta elevata a Delhi: attenzione nei mercati, nelle stazioni e nei luoghi affollati.', fonti: ['vs-in'] },
  { voce: 'Droga e alcol', valore: 'Pene fino a dieci anni anche per piccole quantità, nessuna distinzione tra droghe leggere e pesanti. Le regole sugli alcolici cambiano da stato a stato, con giorni senza vendita (dry days); mai alcol a poco prezzo da distillerie non autorizzate.', fonti: ['vs-in'] },
  { voce: 'Zone sconsigliate', valore: 'Confine con il Pakistan, valle del Kashmir, Manipur, aree della guerriglia naxalita: tutte lontane da questo percorso.', fonti: ['vs-in'] },
]

export const galateoIndia: RigaTabella[] = [
  { voce: 'Templi e moschee', valore: 'Spalle e ginocchia coperte, scarpe fuori (c\'è il deposito), a volte la testa coperta. Molti santuari interni sono riservati agli induisti, e in Kerala in alcuni templi gli uomini entrano senza camicia.' },
  { voce: 'Mano destra', valore: 'Si mangia e si passano soldi e oggetti con la mano destra.' },
  { voce: 'Foto', valore: 'Si chiede sempre prima di fotografare persone e cerimonie. Nei grandi templi del Tamil Nadu foto e video sono vietati.', fonti: ['tn-telefoni'] },
  { voce: 'Trattare', valore: 'Nei mercati e con i tuk-tuk il prezzo si fissa prima. Nei negozi di stato e nei ristoranti i prezzi sono fissi.' },
]

export const numeriEmergenzaIndia: RigaTabella[] = [
  { voce: 'Emergenze', valore: '112', fonti: ['vs-in'] },
  { voce: 'Polizia', valore: '100', fonti: ['vs-in'] },
  { voce: 'Ambulanza', valore: '102', fonti: ['vs-in'] },
  { voce: 'Vigili del fuoco', valore: '101', fonti: ['vs-in'] },
  { voce: 'Linea del Ministero del Turismo, 24 ore', valore: '1800 11 1363', fonti: ['vs-in'] },
]

export const ambasciataIndia: ContattoGuida = {
  nome: 'Ambasciata d\'Italia a New Delhi',
  cosa: 'Assistenza consolare per il Nord. Cellulare per le emergenze: +91 98101 58737',
  indirizzo: '50-E Chandragupta Marg, Chanakyapuri, New Delhi 110021',
  telefono: '+91 11 2611 4355 · ambasciata.newdelhi@esteri.it',
  web: 'ambnewdelhi.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-in'],
}

export const linguaIndia = {
  nome: 'Hindi al Nord, tamil, malayalam e kannada al Sud',
  pronuncia: 'Trascrizione semplificata, da leggere all\'italiana. «aa» è una a lunga, «kh», «th» e «ph» sono k, t e p con un soffio (mai f), «sh» come in «scena». L\'inglese funziona quasi ovunque nei posti turistici; un saluto nella lingua del posto viene accolto bene. Il hindi a Delhi e Agra si capisce, al Sud molto meno: lì meglio l\'inglese.',
}

export const frasiHindi: FraseGuida[] = [
  { it: 'Salve (saluto rispettoso)', loc: 'namaste', scritto: 'नमस्ते' },
  { it: 'Grazie', loc: 'dhanyavaad / shukriya', scritto: 'धन्यवाद / शुक्रिया' },
  { it: 'Sì', loc: 'haan', scritto: 'हाँ' },
  { it: 'No', loc: 'nahin', scritto: 'नहीं' },
  { it: 'Va bene', loc: 'theek hai', scritto: 'ठीक है' },
  { it: 'Quanto costa?', loc: 'kitne ka hai?', scritto: 'कितने का है?' },
  { it: 'Troppo caro', loc: 'bahut mehenga hai', scritto: 'बहुत महंगा है' },
  { it: 'Non capisco', loc: 'samajh nahin aaya', scritto: 'समझ नहीं आया' },
  { it: 'Si fermi qui', loc: 'yahaan rokiye', scritto: 'यहाँ रोकिए' },
  { it: 'Acqua', loc: 'paani', scritto: 'पानी' },
  { it: 'Poco piccante', loc: 'mirch kam', scritto: 'मिर्च कम' },
  { it: 'Il conto, per favore', loc: 'bill dijiye', scritto: 'बिल दीजिए' },
]

export const frasiEmergenzaHindi: FraseGuida[] = [
  { it: 'Aiuto!', loc: 'bachaao!', scritto: 'बचाओ!' },
  { it: 'Polizia', loc: 'pulis', scritto: 'पुलिस' },
  { it: 'Ospedale', loc: 'aspataal', scritto: 'अस्पताल' },
  { it: 'Mi serve un medico', loc: 'mujhe doctor chahiye', scritto: 'मुझे डॉक्टर चाहिए' },
]

export const numeriHindi: FraseGuida[] = [
  { it: '1', loc: 'ek', scritto: 'एक' },
  { it: '2', loc: 'do', scritto: 'दो' },
  { it: '3', loc: 'teen', scritto: 'तीन' },
  { it: '4', loc: 'chaar', scritto: 'चार' },
  { it: '5', loc: 'paanch', scritto: 'पाँच' },
  { it: '6', loc: 'chhah', scritto: 'छह' },
  { it: '7', loc: 'saat', scritto: 'सात' },
  { it: '8', loc: 'aath', scritto: 'आठ' },
  { it: '9', loc: 'nau', scritto: 'नौ' },
  { it: '10', loc: 'das', scritto: 'दस' },
  { it: '20', loc: 'bees', scritto: 'बीस' },
  { it: '100', loc: 'sau', scritto: 'सौ' },
  { it: '1000', loc: 'hazaar', scritto: 'हज़ार' },
  { it: '100.000', loc: 'ek laakh', scritto: 'एक लाख', nota: 'Si scrive 1,00,000: prezzi e statistiche si contano in lakh' },
]

export const fontiIndia: FonteGuida[] = [
  { id: 'vs-in', titolo: 'Viaggiare Sicuri (Farnesina), scheda India (agg. 25/06/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/IND.json' },
  { id: 'evisa-tariffe', titolo: 'Indian Visa Online, tariffe dell\'e-Tourist Visa per paese', url: 'https://indianvisaonline.gov.in/evisa/images/Etourist_fee_final.pdf' },
  { id: 'bce', titolo: 'Banca centrale europea, tassi di cambio di riferimento (2/12/2026)', url: 'https://data.ecb.europa.eu/data/datasets/EXR' },
  { id: 'prese-in', titolo: 'WorldStandards, prese elettriche in India', url: 'https://www.worldstandards.eu/electricity/plug-voltage-by-country/india/' },
  { id: 'tn-telefoni', titolo: 'DT Next, il Tamil Nadu allenta il divieto di telefoni in 52 templi (2026)', url: 'https://www.dtnext.in/news/tamilnadu/tamil-nadu-eases-mobile-phone-restrictions-at-52-temples-bans-photography-and-selfies' },
  { id: 'wikivoyage-hi', titolo: 'Wikivoyage, Hindi phrasebook', url: 'https://en.wikivoyage.org/wiki/Hindi_phrasebook' },
]

export const primaDiPartireIndia: SezioneTesto[] = [
  { titolo: 'Documenti e ingresso', righe: ingressoIndia },
  { titolo: 'Soldi', righe: soldiIndia },
  { titolo: 'Telefono, corrente, ora', righe: praticoIndia },
  { titolo: 'Salute', righe: saluteIndia },
  { titolo: 'Sicurezza', righe: sicurezzaIndia },
  { titolo: 'Galateo', righe: galateoIndia },
]

/* ------------------------------------------------------------------ */
/* La guida                                                            */
/* ------------------------------------------------------------------ */

export const guidaIndiaSudTajMahal: Guida = {
  slug: 'india-sud-taj-mahal',
  tripSlug: 'india-sud-taj-mahal',
  paese: 'India',
  titolo: 'Delhi, Agra e l\'India del Sud',
  sottotitolo: 'Il Taj Mahal all\'alba, poi i templi del Tamil Nadu, le colline di tè di Munnar, le backwaters del Kerala e il granito di Hampi. Diciassette giorni, giorno per giorno.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Questo giro mette insieme le due Indie che chi parte per la prima volta vuole vedere: al Nord Delhi e il Taj Mahal, al Sud i templi dravidici del Tamil Nadu, Puducherry, le piantagioni di Munnar, una notte in houseboat, Fort Kochi e le rovine di Hampi. Si arriva a Delhi e si riparte da Bangalore, con un treno veloce, due voli interni, un autista per il Sud e due notti in treno.',
    'Qui trovi le tratte con chilometri e tempi, gli orari e i biglietti per stranieri dei monumenti, le coordinate da aprire nel telefono, le chiusure da incastrare, il visto e la e-Arrival Card, ambasciata, consolato di Bangalore, ospedali e un frasario di hindi, tamil e malayalam.',
    'Le informazioni sono state ricontrollate il 2 dicembre 2026. Due regole pesano più delle altre: il Taj Mahal è chiuso il venerdì, e nei grandi templi del Tamil Nadu il telefono entra solo spento, senza foto né video.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con chilometri e tempi, biglietti per stranieri, coordinate GPS e un QR verso la pagina del sito',
    'Le tariffe ufficiali dell\'e-Tourist Visa per gli italiani e come compilare la e-Arrival Card',
    'Le chiusure da incastrare: Taj il venerdì, sinagoga di Kochi venerdì e sabato, museo del tè il lunedì, Eravikulam a febbraio e marzo',
    'La regola sui telefoni nei 52 grandi templi del Tamil Nadu, aggiornata a ottobre 2026',
    'Ambasciata a New Delhi, consolato generale a Bangalore, ospedali a Delhi, Chennai, Madurai, Kochi e Bangalore',
    'Budget in rupie e in euro al cambio BCE, valigia per tre climi, frasario in quattro lingue',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6129, 77.2295], giorno: 'G1-G2 · G4', etichetta: 'sinistra' },
    { nome: 'Agra · Taj Mahal', gps: [27.17501, 78.0421], giorno: 'G3-G4', etichetta: 'destra' },
    { nome: 'Chennai', gps: [12.99337, 80.17259], giorno: 'G4', etichetta: 'destra' },
    { nome: 'Mamallapuram', gps: [12.6196, 80.19365], giorno: 'G4-G5', etichetta: 'destra' },
    { nome: 'Puducherry', gps: [11.9368, 79.83429], giorno: 'G6', etichetta: 'destra' },
    { nome: 'Thanjavur', gps: [10.78258, 79.13138], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Madurai', gps: [9.91954, 78.11883], giorno: 'G8', etichetta: 'destra' },
    { nome: 'Munnar', gps: [10.087, 77.06009], giorno: 'G9-G10', etichetta: 'sopra' },
    { nome: 'Alappuzha · backwaters', gps: [9.50034, 76.41234], giorno: 'G11', etichetta: 'sotto' },
    { nome: 'Fort Kochi', gps: [9.96757, 76.24219], giorno: 'G12-G14', etichetta: 'sinistra' },
    { nome: 'Bangalore', gps: [12.97817, 77.56956], giorno: 'G14 · G17', etichetta: 'destra' },
    { nome: 'Hampi', gps: [15.33517, 76.45868], giorno: 'G15-G16', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Delhi e la Vecchia Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'All\'aeroporto Indira Gandhi si arriva quasi sempre di notte o al mattino presto. Per il centro ci sono la metro Airport Express dal Terminal 3, il taxi prepagato del banco ufficiale, Uber o il transfer dell\'hotel; chi all\'uscita dice che il tuo hotel è chiuso o pieno cerca solo una commissione. Dopo qualche ora di riposo, il pomeriggio è per la Vecchia Delhi, in metro fino a Chandni Chowk: la Jama Masjid, la più grande moschea dell\'India, con il minareto da cui si vedono i tetti e il Forte Rosso; i vicoli in cyclo-risciò, il mercato delle spezie di Khari Baoli, le parathe fritte di Paranthe Wali Gali. Si rientra prima che faccia buio.',
      tratte: [
        { da: 'Aeroporto DEL, Terminal 3', a: 'New Delhi', km: 20, minuti: 25, mezzo: 'metro Airport Express o taxi prepagato', nelMioViaggio: 'circa 20 minuti in metro' },
      ],
      luoghi: [
        { nome: 'Aeroporto Indira Gandhi (DEL), Terminal 3', gps: [28.55795, 77.08349], nota: 'Metro Airport Express per New Delhi, circa 64 rupie, all\'incirca dalle 5 alle 23:30. Taxi prepagato dal banco ufficiale dentro gli arrivi, circa 450-700 rupie, il 25% in più di notte. Uber e Ola dai punti di ritiro segnalati.', fonti: ['osm', 'metro-delhi'] },
        { nome: 'Jama Masjid', indirizzo: 'Meena Bazaar, Chandni Chowk, Old Delhi', gps: [28.6507, 77.2334], nota: 'Chiusa ai turisti durante la preghiera. Salita al minareto con un biglietto di circa 100 rupie.', fonti: [] },
        { nome: 'Chandni Chowk e Khari Baoli', indirizzo: 'Old Delhi, metro linea gialla fermata Chandni Chowk', gps: [28.6562, 77.23], nota: 'Cyclo-risciò 300-500 rupie a giro, prezzo da fissare prima.', fonti: [] },
        { nome: 'Forte Rosso', indirizzo: 'Netaji Subhash Marg, Old Delhi', gps: [28.6562, 77.241], nota: 'Chiuso il lunedì. Facoltativo in questo giro.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Paranthe Wali Gali', cosa: 'Il vicolo delle parathe fritte, a Chandni Chowk', indirizzo: 'Chandni Chowk, Old Delhi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Karol Bagh o Connaught Place in fascia media, South Delhi per la tranquillità. Meglio vicino a una stazione della metro, per arrivare comodi al treno del Giorno 3.',
      nota: 'Banchi di strada solo affollati, dove il cibo gira in fretta. Acqua in bottiglia sigillata.',
    },
    {
      numero: 2,
      titolo: 'Delhi: Humayun, Qutub Minar e la Nuova Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'La mattina presto la Tomba di Humayun, il mausoleo moghul che ha ispirato il Taj Mahal, con i giardini ancora quasi vuoti. Poi il Qutub Minar, il minareto in arenaria del XII secolo nel sud della città, con la colonna di ferro che non arrugginisce. I siti sono lontani tra loro e il traffico è pesante, quindi si segue un ordine senza tornare indietro. Nel pomeriggio la Nuova Delhi britannica, con l\'India Gate e il viale di Kartavya Path, e il Gurudwara Bangla Sahib, il tempio sikh dove chiunque entra a capo coperto e mangia gratis alla mensa comunitaria. Il giovedì sera, al santuario di Nizamuddin, ci sono i canti qawwali.',
      tratte: [
        { da: 'Tomba di Humayun', a: 'Qutub Minar', km: 12, minuti: 15, mezzo: 'Uber o Ola', nelMioViaggio: 'da 40 minuti a un\'ora con il traffico' },
        { da: 'Qutub Minar', a: 'Gurudwara Bangla Sahib', km: 14, minuti: 16, mezzo: 'Uber o Ola' },
      ],
      luoghi: [
        { nome: 'Tomba di Humayun', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', orari: 'Dall\'alba al tramonto', biglietto: '600 rupie per gli stranieri', gps: [28.59301, 77.24827], nota: 'Patrimonio UNESCO. Biglietti anche online sul portale dell\'ASI.', fonti: ['delhitourism', 'osm'] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', orari: 'Dall\'alba al tramonto', biglietto: '600 rupie per gli stranieri', gps: [28.5245, 77.1855], fonti: ['delhitourism'] },
        { nome: 'India Gate e Kartavya Path', indirizzo: 'Kartavya Path, New Delhi', biglietto: 'Libero', gps: [28.6129, 77.2295], nota: 'La sera è illuminato e pieno di famiglie.', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', indirizzo: 'Ashoka Road, Connaught Place, New Delhi', orari: 'Aperto giorno e notte', biglietto: 'Libero', gps: [28.6264, 77.2091], nota: 'Capo coperto (si prestano i foulard), scarpe al deposito, piedi lavati alla vasca.', fonti: [] },
        { nome: 'Dargah di Nizamuddin', indirizzo: 'Nizamuddin West, New Delhi', gps: [28.5913, 77.2419], nota: 'Qawwali il giovedì sera. Capo coperto, senza scarpe, un\'offerta.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Langar del Gurudwara Bangla Sahib', cosa: 'Pasto vegetariano gratuito della mensa comunitaria sikh', indirizzo: 'Ashoka Road, New Delhi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Delhi, stessa zona.',
      nota: 'Il treno per Agra parte presto: bagaglio pronto la sera.',
      costiNoti: ['Humayun e Qutub Minar: 600 rupie ciascuno (circa 6 €)'],
    },
    {
      numero: 3,
      titolo: 'In treno ad Agra: il Forte e il tramonto da Mehtab Bagh',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Il treno è il modo migliore per arrivare ad Agra: il Gatimaan Express o i Vande Bharat partono da Delhi la mattina presto e arrivano in poco meno di due ore, contro le tre-quattro della strada. Lasciati i bagagli, si va al Forte di Agra, la cittadella moghul in arenaria rossa da cui Shah Jahan, prigioniero del figlio, guardava il Taj negli ultimi anni di vita. Nel pomeriggio l\'Itimad-ud-Daulah, il «piccolo Taj», un mausoleo intarsiato di pietre dure quasi sempre tranquillo. Al tramonto si attraversa la Yamuna fino al giardino di Mehtab Bagh, da cui il Taj si vede di fronte, sull\'altra riva: un primo sguardo senza folla, prima dell\'ingresso all\'alba.',
      tratte: [
        { da: 'Delhi', a: 'Agra Cantt', km: 181, minuti: 110, mezzo: 'Gatimaan Express o Vande Bharat', nelMioViaggio: 'poco meno di 2 ore' },
        { da: 'Agra Cantt', a: 'Forte di Agra', km: 4, minuti: 6, mezzo: 'tuk-tuk o Uber' },
        { da: 'Forte di Agra', a: 'Itimad-ud-Daulah', km: 4, minuti: 5, mezzo: 'tuk-tuk' },
        { da: 'Itimad-ud-Daulah', a: 'Mehtab Bagh', km: 3, minuti: 7, mezzo: 'tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Forte di Agra', indirizzo: 'Rakabganj, Agra', biglietto: '650 rupie per gli stranieri (600 il venerdì)', gps: [27.1795, 78.0211], fonti: ['taj-biglietti'] },
        { nome: 'Itimad-ud-Daulah', indirizzo: 'Moti Bagh, riva est della Yamuna, Agra', biglietto: '310 rupie per gli stranieri (300 il venerdì)', gps: [27.1929, 78.0311], fonti: ['taj-biglietti'] },
        { nome: 'Mehtab Bagh', indirizzo: 'Nagla Devjit, riva nord della Yamuna, Agra', biglietto: '300 rupie per gli stranieri', gps: [27.17905, 78.04208], nota: 'Fuori dal complesso del Taj, con un biglietto a parte.', fonti: ['taj-biglietti', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Agra, Taj Ganj o Fatehabad Road, a piedi dall\'ingresso est del Taj.',
      nota: 'Il Taj Mahal è chiuso il venerdì. Se il Giorno 4 cade di venerdì, al Taj si entra il pomeriggio del Giorno 3 (chiude mezz\'ora prima del tramonto) e il Forte si sposta alla mattina del Giorno 4.',
      costiNoti: ['Treno Delhi-Agra 800-1.600 rupie secondo la classe', 'Forte 650 · Itimad-ud-Daulah 310 · Mehtab Bagh 300 rupie'],
    },
    {
      numero: 4,
      titolo: 'Il Taj Mahal all\'alba e il volo per Chennai',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Ai cancelli del Taj Mahal si arriva mezz\'ora prima dell\'alba, con il biglietto online e senza borse grandi, cibo, treppiedi o droni. La prima ora è la migliore: il marmo cambia colore, la vasca riflette la cupola e la piattaforma è quasi libera. Dopo colazione si torna a Delhi in treno, circa due ore, e nel pomeriggio si vola a Chennai. Dall\'aeroporto la East Coast Road porta lungo il mare fino a Mamallapuram, un paese di scalpellini. Chi atterra tardi dorme a Chennai e parte la mattina dopo.',
      tratte: [
        { da: 'Agra Cantt', a: 'Delhi', km: 181, minuti: 110, mezzo: 'treno', nelMioViaggio: 'circa 2 ore' },
        { da: 'Delhi (DEL)', a: 'Chennai (MAA)', km: 1760, minuti: 165, mezzo: 'volo' },
        { da: 'Aeroporto di Chennai', a: 'Mamallapuram', km: 55, minuti: 55, mezzo: 'transfer prenotato', nelMioViaggio: 'circa 1 ora e mezza' },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Dharmapuri, Tajganj, Agra (ingresso est vicino agli hotel)', orari: 'Da mezz\'ora prima dell\'alba a mezz\'ora prima del tramonto; biglietterie da un\'ora prima dell\'alba. Chiuso il venerdì', biglietto: '1.100 rupie per gli stranieri (50 in meno online) + 200 per il mausoleo; sotto i 15 anni gratis', web: 'tajmahal.gov.in', gps: [27.17501, 78.0421], fonti: ['taj-orari', 'taj-biglietti', 'osm'] },
        { nome: 'Aeroporto di Chennai (MAA)', gps: [12.99337, 80.17259], nota: 'Metro blu per il centro, circa 40 rupie, o taxi prepagato. Per Mamallapuram meglio un transfer prenotato.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Mamallapuram: guesthouse vicino alla spiaggia dei pescatori in fascia economica, resort sulla East Coast Road in fascia media e alta. Oppure Chennai, se l\'aereo atterra tardi.',
      nota: 'Lascia almeno 3-4 ore tra l\'arrivo del treno a Delhi e il volo: a dicembre e gennaio la nebbia ritarda i treni. L\'autista per il Tamil Nadu e il Kerala si prenota da qui fino a Fort Kochi.',
      costiNoti: ['Taj Mahal 1.300 rupie con il mausoleo (circa 13 €)', 'Volo Delhi-Chennai: 3.000-8.000 rupie se prenotato presto'],
    },
    {
      numero: 5,
      titolo: 'Mamallapuram: il tempio sul mare e i Cinque Ratha',
      paginaSito: '/destinazioni/india/mamallapuram',
      racconto:
        'Mamallapuram è stata il porto dei re Pallava, e qui gli scultori del VII e VIII secolo hanno inventato l\'architettura dei templi del Sud. Si comincia presto con lo Shore Temple, il tempio dell\'VIII secolo sulla spiaggia, battuto dal vento e dalla salsedine, e si prosegue con i Cinque Ratha, cinque templi a forma di carro scolpiti ognuno da un solo blocco di granito, con elefanti e leoni di pietra. In paese ci sono la Penitenza di Arjuna, un bassorilievo di trenta metri con dei, animali e un fiume scolpito nella roccia, e la «palla di burro di Krishna», un masso in bilico su un pendio. Il pomeriggio è per le botteghe degli scalpellini e la spiaggia dei pescatori; al tramonto si torna allo Shore Temple.',
      tratte: [],
      senzaStrada: 'Tutto a piedi o in bicicletta: dallo Shore Temple ai Cinque Ratha c\'è circa un chilometro.',
      luoghi: [
        { nome: 'Shore Temple', indirizzo: 'Shore Temple Road, Mamallapuram', biglietto: 'Biglietto ASI unico con i Cinque Ratha, circa 600 rupie per gli stranieri', gps: [12.61648, 80.19923], fonti: ['osm'] },
        { nome: 'Cinque Ratha', indirizzo: 'Five Rathas Road, Mamallapuram', gps: [12.6088, 80.1896], fonti: [] },
        { nome: 'Penitenza di Arjuna', indirizzo: 'West Raja Street, Mamallapuram', biglietto: 'Libero', gps: [12.6175, 80.1989], fonti: [] },
        { nome: 'Palla di burro di Krishna', indirizzo: 'Collina dietro la Penitenza di Arjuna', biglietto: 'Libero', gps: [12.6191, 80.1923], fonti: [] },
      ],
      mangiare: [],
      dormire: 'Mamallapuram, stessa sistemazione.',
      nota: 'Niente bagno in mare: le correnti sulla costa del Coromandel sono pericolose e non ci sono bagnini.',
    },
    {
      numero: 6,
      titolo: 'Puducherry, la città francese',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'Due ore di costa più a sud c\'è Puducherry, colonia francese fino al 1954. Il Quartiere bianco, tra il lungomare e il canale, ha strade a griglia con nomi francesi, ville gialle con le buganvillee, poliziotti con il képi rosso e boulangerie; il quartiere tamil, oltre il canale, ha case con verande e templi. Si visita in silenzio l\'Ashram di Sri Aurobindo, si cammina sulla Promenade al tramonto, quando la chiudono alle auto, e si cena in un ristorante creolo. Chi vuole va ad Auroville, a mezz\'ora: il Matrimandir, la grande sfera dorata, si vede da un punto panoramico dopo la visita al centro visitatori.',
      tratte: [
        { da: 'Mamallapuram', a: 'Puducherry', km: 94, minuti: 95, mezzo: 'auto con autista', nelMioViaggio: 'circa 2 ore' },
        { da: 'Puducherry', a: 'Auroville', km: 13, minuti: 28, mezzo: 'auto o tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Ashram di Sri Aurobindo', indirizzo: 'Marine Street, Quartiere bianco, Puducherry', gps: [11.9368, 79.83429], nota: 'Si entra in silenzio, senza scarpe e senza telefono acceso.', fonti: ['osm'] },
        { nome: 'Promenade', indirizzo: 'Goubert Avenue, Puducherry', gps: [11.93217, 79.83606], nota: 'Chiusa alle auto la sera.', fonti: ['osm'] },
        { nome: 'Matrimandir, Auroville', indirizzo: 'Auroville, distretto di Viluppuram', gps: [12.00703, 79.81063], nota: 'Dall\'esterno, dal punto panoramico, dopo il centro visitatori. Per entrare serve una prenotazione con giorni di anticipo.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puducherry, Quartiere bianco: ville coloniali diventate hotel heritage, da circa 4.000 rupie; guesthouse dell\'Ashram e del quartiere tamil più economiche.',
    },
    {
      numero: 7,
      titolo: 'Verso Thanjavur e il tempio di Brihadeeswarar',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'Giornata di strada verso l\'interno, tra risaie e palme da cocco, con due soste. Il tempio di Nataraja a Chidambaram, dedicato a Shiva danzante, va visto la mattina, perché i templi del Tamil Nadu chiudono a metà giornata e riaprono nel tardo pomeriggio. A Gangaikonda Cholapuram, il tempio reale quasi sempre deserto, il recinto e le sculture esterne si guardano anche nelle ore centrali. Pranzo lungo la strada in un ristorante vegetariano, con il thali su foglia di banano. A Thanjavur il Brihadeeswarar, il Grande Tempio dei re Chola, patrimonio UNESCO, costruito intorno all\'anno Mille: la torre è alta circa sessanta metri. Si arriva dopo le 16, alla riapertura, e si resta fino al tramonto, quando il granito diventa arancione.',
      tratte: [
        { da: 'Puducherry', a: 'Chidambaram', km: 73, minuti: 65, mezzo: 'auto con autista' },
        { da: 'Chidambaram', a: 'Gangaikonda Cholapuram', km: 39, minuti: 31, mezzo: 'auto con autista' },
        { da: 'Gangaikonda Cholapuram', a: 'Thanjavur', km: 82, minuti: 64, mezzo: 'auto con autista', nelMioViaggio: '4-5 ore in tutto con le soste' },
      ],
      luoghi: [
        { nome: 'Tempio di Nataraja, Chidambaram', indirizzo: 'Chidambaram, distretto di Cuddalore', gps: [11.3993, 79.69365], nota: 'Entro mezzogiorno.', fonti: ['osm'] },
        { nome: 'Gangaikonda Cholapuram', indirizzo: 'Distretto di Ariyalur', gps: [11.20628, 79.4488], fonti: ['osm'] },
        { nome: 'Tempio di Brihadeeswarar', indirizzo: 'Membalam Road, Thanjavur', biglietto: 'Ingresso libero', gps: [10.78258, 79.13138], nota: 'Scarpe al deposito. Telefono spento o al deposito se il tempio applica la regola statale.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Thanjavur, hotel di città in fascia media vicino al tempio.',
    },
    {
      numero: 8,
      titolo: 'Da Thanjavur a Madurai e il tempio di Meenakshi',
      paginaSito: '/destinazioni/india/madurai',
      racconto:
        'Mattina presto a Thanjavur, al Palazzo dei Maratha con la galleria dei bronzi Chola. Poi tre ore di strada fino a Madurai, una delle città abitate più antiche del Sud, costruita intorno al tempio di Meenakshi Amman. Nel tardo pomeriggio, alla riapertura, il tempio: le quattordici torri coperte di migliaia di divinità dipinte, il corridoio delle mille colonne, la vasca del loto d\'oro. La sera si resta per la cerimonia della notte, quando la statua di Shiva viene portata in processione nella camera della dea, tra tamburi, fiori e lampade. Il tempio è vivo a ogni ora, e la cosa migliore è stare fermi da una parte a guardare. Per cena il jigarthanda, una bevanda fredda di latte e gelato, e i parotta con il curry.',
      tratte: [
        { da: 'Thanjavur', a: 'Madurai', km: 168, minuti: 139, mezzo: 'auto con autista', nelMioViaggio: 'circa 3 ore' },
      ],
      luoghi: [
        { nome: 'Palazzo dei Maratha e galleria d\'arte', indirizzo: 'East Main Street, Thanjavur', biglietto: 'A pagamento', gps: [10.79142, 79.13593], fonti: ['osm'] },
        { nome: 'Tempio di Meenakshi Amman', indirizzo: 'Madurai Main, Madurai', orari: 'Circa 5-12:30 e 16-21:30', biglietto: 'Ingresso libero', gps: [9.91954, 78.11883], nota: 'Dal 1° settembre 2026 i telefoni erano vietati; da ottobre si possono portare dentro spenti, oppure si lasciano al deposito per 5 rupie. Foto, video e selfie vietati. Santuario interno riservato agli induisti. Niente borse grandi.', fonti: ['meenakshi-orari', 'tn-telefoni', 'tn-deposito', 'osm'] },
        { nome: 'Palazzo Thirumalai Nayak', indirizzo: 'Palace Road, Madurai', gps: [9.9148, 78.1243], nota: 'Se avanza tempo.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Madurai, hotel di città in fascia media vicino al tempio.',
      nota: 'Le terrazze dei negozi intorno al tempio: invitano a salire «per la vista», poi tocca ascoltare la vendita di tessuti. Si può ringraziare e scendere.',
    },
    {
      numero: 9,
      fino: 10,
      titolo: 'Munnar: la salita ai Ghati, le piantagioni di tè ed Eravikulam',
      paginaSito: '/destinazioni/india/munnar',
      racconto:
        'All\'alba il mercato dei fiori di Mattuthavani, dove arrivano tonnellate di gelsomini, poi si parte verso i Ghati Occidentali. La strada passa il confine con il Kerala e sale a tornanti tra cardamomo, foreste e le prime piantagioni di tè, fino a 1.600 metri, con la Gap Road e i suoi belvedere. L\'aria cambia e la sera serve un maglione. Munnar paese è un incrocio trafficato, buono per comprare cardamomo e pepe ma non per dormire. Il secondo giorno, la mattina presto, il Parco nazionale di Eravikulam, dove vive il tahr dei Nilgiri, una capra di montagna che si trova solo qui; poi il museo del tè di KDHP e un giro tra le piantagioni. Chi vuole di più si alza alle 4 per l\'alba a Kolukkumalai, raggiungibile solo in jeep, con le nuvole che riempiono le valli sotto i crinali.',
      tratte: [
        { da: 'Madurai', a: 'Munnar', km: 193, minuti: 215, mezzo: 'auto con autista', nelMioViaggio: '5-6 ore con le soste' },
        { da: 'Munnar', a: 'Kolukkumalai', km: 33, minuti: 58, mezzo: 'jeep, ultimo tratto su pista' },
      ],
      luoghi: [
        { nome: 'Mercato dei fiori di Mattuthavani', indirizzo: 'Mattuthavani, Madurai', orari: 'Al meglio prima delle 8', gps: [9.94411, 78.1561], fonti: [] },
        { nome: 'Parco nazionale di Eravikulam', indirizzo: 'Ingresso dalla strada Munnar-Udumalpet, a nord di Munnar', orari: 'Circa 7:30-16, chiuso dal 1° febbraio al 31 marzo per le nascite dei tahr', biglietto: 'Intorno a 500 rupie per gli stranieri (dato 2025)', web: 'eravikulamnationalpark.in', gps: [10.22751, 77.07432], nota: 'Biglietti online o via WhatsApp: tra novembre e gennaio le code alla cassa durano ore. Dall\'ingresso un bus del parco porta alla zona visitabile.', fonti: ['eravikulam'] },
        { nome: 'Museo del tè di KDHP', indirizzo: 'Nullatanni Estate, Munnar', orari: '9-17 circa, chiuso il lunedì', biglietto: 'Da circa 75 a 130 rupie secondo le fonti', gps: [10.09423, 77.05065], fonti: ['kdhp'] },
        { nome: 'Kolukkumalai', indirizzo: 'Confine Kerala-Tamil Nadu, a est di Munnar', gps: [10.08265, 77.22177], nota: 'Jeep prenotata tramite l\'hotel, partenza verso le 4.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Due notti a Munnar, fuori dal paese: homestay o resort tra le piantagioni, da circa 2.500 rupie per un homestay a cifre importanti per i resort con vista.',
      nota: 'Con pioggia o nebbia la strada di montagna rallenta molto: non viaggiare al buio. Chi soffre l\'auto parte a stomaco leggero. Il passaggio dal Tamil Nadu al Kerala ha una tassa per i veicoli turistici, da chiarire nel contratto dell\'autista.',
    },
    {
      numero: 11,
      titolo: 'Le backwaters: una notte in houseboat ad Alleppey',
      paginaSito: '/destinazioni/india/backwaters-alleppey',
      racconto:
        'Si scende verso la costa fino ad Alappuzha, la porta delle backwaters: canali, lagune e laghi paralleli al mare, tra risaie sotto il livello dell\'acqua e villaggi su strisce di terra. A mezzogiorno ci si imbarca su un kettuvallam, una houseboat di legno e bambù con cabina, bagno, cuoco ed equipaggio. Il pomeriggio è un lento scivolare tra palme, chiese, scuole e donne che lavano i panni sulle rive. La sera la barca si ancora: le houseboat non possono navigare di notte. I canali principali intorno ad Alleppey sono congestionati, con centinaia di barche: per quelli piccoli si aggiunge un giro in canoa la mattina dopo a Kainakary, o si sceglie una barca che parte da Kumarakom.',
      tratte: [
        { da: 'Munnar', a: 'Alappuzha', km: 167, minuti: 182, mezzo: 'auto con autista', nelMioViaggio: '4-5 ore' },
      ],
      luoghi: [
        { nome: 'Alappuzha, imbarco delle houseboat', indirizzo: 'Finishing Point e moli lungo il canale, Alappuzha', orari: 'Imbarco verso le 12, sbarco verso le 9 del mattino dopo', gps: [9.50034, 76.41234], nota: 'Pasti inclusi. Chiedi se l\'aria condizionata funziona solo di notte (spesso è così) e cosa è compreso, per iscritto.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cucina di bordo', cosa: 'Pranzo, cena e colazione del cuoco della houseboat: karimeen, curry di cocco, riso rosso', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'In houseboat, meglio con una sola camera. In alternativa un homestay sui canali a Kainakary o Kumarakom.',
      nota: 'Prenota con operatori registrati e recensioni recenti, non con i procacciatori sui moli. Repellente al tramonto.',
      costiNoti: ['Houseboat per la barca, una camera, pensione completa: circa 8.000-15.000 rupie standard, 15.000-25.000 premium, molto di più in lusso; aumenti forti a Natale e Capodanno'],
    },
    {
      numero: 12,
      fino: 13,
      titolo: 'Fort Kochi e Mattancherry',
      paginaSito: '/destinazioni/india/fort-kochi',
      racconto:
        'Colazione in barca, sbarco e un\'ora e mezza di strada fino a Fort Kochi, porto delle spezie passato per portoghesi, olandesi e inglesi, con una comunità ebraica e una cristiana tra le più antiche dell\'Asia. Il primo pomeriggio lungo il mare fino alle reti da pesca cinesi, grandi strutture a bilanciere calate in acqua a mano, che rendono di più al tramonto; poi la chiesa di San Francesco, dove fu sepolto Vasco da Gama, la basilica di Santa Cruz e le case coloniali di Princess Street. La sera uno spettacolo di kathakali, arrivando in anticipo per vedere gli attori che si truccano. Il secondo giorno Mattancherry: il Palazzo olandese con i murali del Ramayana, Jew Town e la sinagoga Paradesi del Cinquecento con le piastrelle cinesi dipinte a mano, i magazzini di zenzero e pepe. Il pomeriggio è libero: un corso di cucina, una galleria, pesce scelto al mercato vicino alle reti e cucinato nei locali di fronte.',
      tratte: [
        { da: 'Alappuzha', a: 'Fort Kochi', km: 69, minuti: 71, mezzo: 'auto con autista', nelMioViaggio: 'circa 1 ora e mezza' },
        { da: 'Fort Kochi', a: 'Mattancherry', km: 3, minuti: 4, mezzo: 'a piedi, in bici o in tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Reti da pesca cinesi', indirizzo: 'Lungomare di Fort Kochi', gps: [9.96819, 76.24217], fonti: ['osm'] },
        { nome: 'Chiesa di San Francesco', indirizzo: 'Church Road, Fort Kochi', gps: [9.96595, 76.24107], fonti: [] },
        { nome: 'Kerala Kathakali Centre', indirizzo: 'River Road, Fort Kochi', orari: 'Ogni sera; trucco degli attori prima dello spettacolo', biglietto: 'Circa 400-600 rupie', gps: [9.96389, 76.24281], fonti: [] },
        { nome: 'Palazzo di Mattancherry (Palazzo olandese)', indirizzo: 'Palace Road, Mattancherry', orari: 'Chiuso il venerdì', gps: [9.95835, 76.25918], fonti: [] },
        { nome: 'Sinagoga Paradesi', indirizzo: 'Synagogue Lane, Jew Town, Mattancherry', orari: '10-12 e 15-17; chiusa venerdì, sabato e nelle feste ebraiche', biglietto: 'Pochi rupie', gps: [9.95748, 76.2593], nota: 'Si entra scalzi e vestiti in modo sobrio.', fonti: ['sinagoga'] },
      ],
      mangiare: [
        { nome: 'Banchi del pesce vicino alle reti cinesi', cosa: 'Pesce appena pescato, scelto al banco e cucinato nei locali di fronte', indirizzo: 'Lungomare di Fort Kochi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Fort Kochi, due notti: guesthouse e homestay di famiglia in fascia economica, bungalow coloniali e hotel heritage in fascia media e alta.',
      nota: 'Nei negozi di spezie e antiquariato si tratta sempre: «antichità» spesso nuove, zafferano a volte falso. Tante zanzare la sera vicino all\'acqua.',
    },
    {
      numero: 14,
      titolo: 'Volo per Bangalore e treno notturno per Hampi',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'Giornata di trasferimento verso il Karnataka. Volo da Kochi a Bangalore, circa un\'ora. L\'aeroporto di Bangalore è a nord, lontano dal centro, e il traffico è il più pesante del viaggio: per il pomeriggio si scelgono uno o due posti vicini, come il giardino botanico del Lalbagh e il palazzo estivo di Tipu Sultan. In serata il treno notturno per Hosapete, la stazione di Hampi, in cuccetta. Parte dalla stazione KSR Bengaluru (Bangalore City): si arriva almeno mezz\'ora prima per trovare binario e carrozza sui tabelloni e sulle liste affisse.',
      tratte: [
        { da: 'Fort Kochi', a: 'Aeroporto di Kochi (COK)', km: 44, minuti: 50, mezzo: 'taxi' },
        { da: 'Kochi (COK)', a: 'Bangalore (BLR)', km: 367, minuti: 65, mezzo: 'volo' },
        { da: 'Aeroporto di Bangalore', a: 'Lalbagh', km: 37, minuti: 40, mezzo: 'taxi o bus Vayu Vajra', nelMioViaggio: 'spesso più di un\'ora' },
        { da: 'KSR Bengaluru', a: 'Hosapete', km: 287, minuti: 540, mezzo: 'Hampi Express, cuccetta', nelMioViaggio: 'circa 9 ore' },
      ],
      luoghi: [
        { nome: 'Lalbagh, giardino botanico', indirizzo: 'Mavalli, Bengaluru', gps: [12.94653, 77.58], fonti: ['osm'] },
        { nome: 'Stazione KSR Bengaluru (Bangalore City)', indirizzo: 'Gubbi Thotadappa Road, Majestic, Bengaluru', gps: [12.97817, 77.56956], nota: 'Hampi Express 16592: partenza verso le 21:50, arrivo a Hosapete la mattina. Ogni giorno, in 2A o 3A. Si prenota su irctc.co.in con un account per stranieri; le prenotazioni aprono 60 giorni prima. Un biglietto in lista d\'attesa (WL) non dà il posto.', fonti: ['hampi-express', 'irctc', 'osm'] },
      ],
      mangiare: [],
      dormire: 'In treno, cuccetta in 2A o 3A.',
      nota: 'In cuccetta il bagaglio va legato o tenuto sotto il sedile, le cose di valore addosso. In alternativa al treno c\'è il volo per l\'aeroporto di Vidyanagar (Jindal), a circa un\'ora da Hampi, con poche frequenze.',
      costiNoti: ['Volo Kochi-Bangalore 3.000-6.000 rupie se prenotato presto'],
    },
    {
      numero: 15,
      fino: 16,
      titolo: 'Hampi: il Centro sacro, il tempio di Vittala e il ritorno in treno',
      paginaSito: '/destinazioni/india/hampi',
      racconto:
        'All\'alba, da Hosapete, venti minuti di tuk-tuk fino a Hampi. Il paesaggio è fatto di enormi massi di granito arrotondati, in equilibrio uno sull\'altro, tra risaie, bananeti e il fiume Tungabhadra. Tra questi massi sorgeva Vijayanagara, capitale di uno dei più grandi imperi dell\'India, distrutta nel 1565; oggi è un sito UNESCO con oltre mille monumenti. Il primo giorno è per il Centro sacro: il tempio di Virupaksha, ancora attivo, con l\'elefante che benedice i fedeli, il bazar con i portici di pietra e la collina di Hemakuta; il tramonto si guarda dalla collina di Matanga, dopo una salita breve e ripida tra le rocce. Il secondo giorno il Centro reale (recinto delle regine con il Lotus Mahal, stalle degli elefanti, vasca a gradini) e il tempio di Vittala con il carro di pietra della banconota da 50 rupie. Si va presto o nel tardo pomeriggio: a mezzogiorno il granito restituisce un calore difficile da reggere. Nel pomeriggio un giro in coracle, le barche rotonde di vimini, e in serata il treno notturno per Bangalore.',
      tratte: [
        { da: 'Hosapete', a: 'Hampi', km: 12, minuti: 14, mezzo: 'tuk-tuk' },
        { da: 'Bazar di Hampi', a: 'Centro reale', km: 4, minuti: 8, mezzo: 'tuk-tuk, bici o motorino' },
        { da: 'Hosapete', a: 'KSR Bengaluru', km: 287, minuti: 540, mezzo: 'Hampi Express 16591, cuccetta', nelMioViaggio: 'circa 9 ore, partenza in serata' },
      ],
      luoghi: [
        { nome: 'Tempio di Virupaksha', indirizzo: 'Hampi Bazaar', biglietto: 'Ingresso libero, circa 50 rupie per la fotocamera', gps: [15.33517, 76.45868], fonti: ['osm'] },
        { nome: 'Colline di Hemakuta e Matanga', indirizzo: 'Sopra il bazar di Hampi', gps: [15.33434, 76.45997], nota: 'Matanga al tramonto: scarpe chiuse e torcia per la discesa.', fonti: [] },
        { nome: 'Centro reale: recinto delle regine e stalle degli elefanti', indirizzo: 'Tra Hampi e Kamalapura', gps: [15.32028, 76.47139], fonti: [] },
        { nome: 'Tempio di Vittala e carro di pietra', indirizzo: 'Est del bazar, lungo il fiume', biglietto: 'Circa 600 rupie per gli stranieri; vale nello stesso giorno anche per il recinto delle regine e le stalle degli elefanti', gps: [15.34229, 76.47547], fonti: ['vittala'] },
        { nome: 'Coracle sul Tungabhadra', indirizzo: 'Rive del fiume vicino al bazar', biglietto: 'Circa 300-500 rupie a persona', gps: [15.3314, 76.45997], nota: 'La traversata verso Virupapur Gaddi dipende dal livello dell\'acqua.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Una notte a Hampi: guesthouse semplici nel bazar, resort tra risaie e massi oltre il fiume a Virupapur Gaddi e Hanumanahalli, fascia alta verso Kamalapura o Hosapete.',
      nota: 'Nel bazar di Hampi niente carne e niente alcol. Motorino solo con patente internazionale; in alternativa tuk-tuk a giornata, circa 1.200-1.800 rupie.',
      costiNoti: ['Vittala circa 600 rupie · coracle 300-500 rupie · tuk-tuk a giornata 1.200-1.800 rupie'],
    },
    {
      numero: 17,
      titolo: 'Bangalore e partenza',
      paginaSito: '/viaggi/india-sud-taj-mahal',
      racconto:
        'Il treno arriva a Bangalore al mattino. Bangalore è la città della colazione del Sud: la masala dosa con il chutney di cocco e il sambar, e il filter coffee nella tazza di metallo con il piattino. Ci sono locali storici come la MTR, aperta dagli anni Venti vicino al Lalbagh, dove al mattino si fa la fila. Chi non ha visto il Lalbagh il Giorno 14 ci passa adesso. L\'aeroporto Kempegowda è a nord, a un\'ora o più secondo il traffico: ci sono i bus Vayu Vajra, economici e con spazio per i bagagli, oppure taxi e Uber. Molti voli per l\'Europa partono la sera o di notte, con uno scalo.',
      tratte: [
        { da: 'KSR Bengaluru', a: 'Aeroporto di Bangalore (BLR)', km: 34, minuti: 37, mezzo: 'taxi o bus Vayu Vajra', nelMioViaggio: 'da un\'ora a un\'ora e mezza' },
      ],
      luoghi: [
        { nome: 'Aeroporto Kempegowda (BLR)', indirizzo: 'Devanahalli, Bengaluru', gps: [13.1976, 77.70749], nota: 'Arriva 3 ore prima per i voli internazionali. Bus Vayu Vajra KIA-9 da Majestic, 24 ore su 24, circa 300 rupie; taxi circa 1.000-1.500 rupie.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'MTR (Mavalli Tiffin Room)', cosa: 'Colazione con masala dosa e filter coffee, vicino al Lalbagh', indirizzo: 'Lalbagh Road, Bengaluru', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Volo di rientro.',
      nota: 'Il treno notturno a volte arriva in ritardo: niente voli nelle prime ore del mattino. Le rupie avanzate si spendono prima dei controlli.',
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Agra', 'Delhi', 'Chennai', 'Mamallapuram', 'Puducherry', 'Thanjavur', 'Madurai', 'Munnar', 'Alappuzha', 'Fort Kochi', 'Bangalore', 'Hampi'],
    ritorno: ['Hampi', 'Bangalore'],
    legenda: 'Linea piena: treno Delhi-Agra, volo Delhi-Chennai, auto con autista da Chennai a Fort Kochi, volo per Bangalore e treno notturno per Hampi. Tratteggio: il treno notturno di ritorno a Bangalore.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): con il traffico indiano e i tornanti dei Ghati servono spesso il 50-100% in più, come indicato accanto. Treni e voli: distanza in linea d\'aria e durata del viaggio.',
    notaTempiFonti: ['osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    ...primaDiPartireIndia,
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Treni', valore: 'Si prenotano su irctc.co.in con un account per stranieri, 60 giorni prima. Classi: CC ed EC sui treni veloci di giorno, 2A e 3A (cuccette con aria condizionata) sui notturni. Controlla lo stato del biglietto fino all\'ultimo: WL vuol dire lista d\'attesa, senza posto.', fonti: ['irctc'] },
        { voce: 'Voli interni', valore: 'Delhi-Chennai e Kochi-Bangalore con IndiGo e Air India: prezzi e orari cambiano molto, prenota presto.' },
        { voce: 'Autista per il Sud', valore: 'Indicativamente 3.000-4.500 rupie al giorno, più pedaggi, parcheggi, tassa interstatale Tamil Nadu-Kerala e vitto dell\'autista: tutto per iscritto nel contratto. Agenzia registrata, recensioni recenti, nessuna sosta obbligata nei negozi.' },
        { voce: 'In città', valore: 'Metro, Uber e Ola a Delhi, Chennai, Bangalore e Kochi; tuk-tuk ovunque con prezzo fissato prima.' },
      ],
    },
    {
      titolo: 'Quando andare',
      righe: [
        { voce: 'Il periodo buono', valore: 'Da dicembre a marzo. Ottobre-dicembre: monsone di nord-est sulla costa del Tamil Nadu, con rischio di cicloni. Giugno-agosto: monsone in Kerala. Da aprile Hampi supera i 40 °C.', fonti: ['vs-in'] },
        { voce: 'Dicembre-gennaio', valore: 'Alta stagione al Sud, houseboat da prenotare presto e prezzi alti tra Natale e Capodanno. Al Nord nebbia all\'alba: può nascondere il Taj e ritardare i treni.' },
        { voce: 'Febbraio-marzo', valore: 'Clima ideale, ma Eravikulam chiude dal 1° febbraio al 31 marzo. A marzo caldo in aumento a Madurai e Hampi.', fonti: ['eravikulam'] },
        { voce: 'Feste', valore: 'Pongal in Tamil Nadu a metà gennaio. Fort Kochi ospita la Biennale tra dicembre e marzo negli anni pari.' },
      ],
    },
    {
      titolo: 'Le chiusure da incastrare',
      righe: [
        { voce: 'Venerdì', valore: 'Taj Mahal chiuso. Chiusi anche il Palazzo olandese e la sinagoga di Kochi.', fonti: ['taj-orari', 'sinagoga'] },
        { voce: 'Sabato', valore: 'Sinagoga Paradesi chiusa, e nelle feste ebraiche.', fonti: ['sinagoga'] },
        { voce: 'Lunedì', valore: 'Museo del tè di Munnar chiuso; Forte Rosso di Delhi chiuso.', fonti: ['kdhp'] },
        { voce: 'Mezzogiorno', valore: 'I templi del Tamil Nadu chiudono a metà giornata e riaprono nel tardo pomeriggio.', fonti: ['meenakshi-orari'] },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Senza Hampi, 14 giorni', valore: 'Dopo Fort Kochi si rientra da Kochi, con voli internazionali e uno scalo nel Golfo.' },
        { voce: 'Madurai più lenta, +1 giorno', valore: 'Seconda notte per il palazzo Thirumalai Nayak e il cibo di strada della sera.' },
        { voce: 'Periyar, +1 giorno', valore: 'Tra Madurai e Munnar, il parco di Thekkady: trekking con guide, barca sul lago, piantagioni di spezie.' },
        { voce: 'Il mare, +2-3 giorni', valore: 'Le scogliere di Varkala o la spiaggia di Marari, vicino ad Alleppey. Bagno solo dove ci sono bagnini.' },
        { voce: 'Senza il Nord', valore: 'Chi ha già visto Delhi e Agra arriva a Chennai e guadagna tre giorni per il Sud.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [
      ambasciataIndia,
      {
        nome: 'Consolato generale d\'Italia a Bangalore',
        cosa: 'Il più vicino per il Sud. Cellulare per le emergenze: +91 89518 06518',
        indirizzo: '2nd Floor, Vaishnavi ICON Building, 56 Richmond Road, Bengaluru 560025',
        telefono: '+91 80 6976 7000 · bangalore.consgen@esteri.it',
        stato: 'ufficiale',
        fonti: ['vs-in'],
      },
      {
        nome: 'Corrispondente consolare ad Auroville (Puducherry)',
        cosa: 'Punto di contatto consolare per Puducherry e Auroville',
        indirizzo: 'c/o Aster S.r.l., Auroshilpam Industrial Zone, Auroville 605101',
        telefono: '+91 413 262 2795 (ufficio)',
        stato: 'ufficiale',
        fonti: ['vs-in'],
      },
    ],
    ospedali: [
      { nome: 'Max Super Speciality Hospital, Saket', cosa: 'Delhi, privato. Emergenze e ambulanza: +91 11 4055 4055', indirizzo: '2 Press Enclave Road, Saket, New Delhi 110017', telefono: '+91 11 7121 2121', stato: 'ufficiale', fonti: ['vs-in'] },
      { nome: 'Indraprastha Apollo Hospital', cosa: 'Delhi, privato. Emergenze: 1066', indirizzo: 'Sarita Vihar, Mathura Road, New Delhi 110076', telefono: '+91 11 7179 1090', stato: 'ufficiale', fonti: ['vs-in'] },
      { nome: 'Apollo Hospitals, Greams Road', cosa: 'Chennai, privato, pronto soccorso 24 ore su 24. Emergenze: 1066', indirizzo: '21 Greams Lane, off Greams Road, Thousand Lights, Chennai 600006', telefono: '1860 500 1066', web: 'apollohospitals.com', stato: 'ufficiale', fonti: ['apollo-chennai'] },
      { nome: 'Meenakshi Mission Hospital', cosa: 'Madurai, privato', indirizzo: 'Lake Area, Melur Road, Madurai 625107', telefono: '+91 452 426 3000', web: 'mmhrc.in', stato: 'ufficiale', avviso: 'Numero da elenchi non ufficiali, ricontrollalo sul sito dell\'ospedale.', fonti: ['mmhrc'] },
      { nome: 'Aster Medcity', cosa: 'Kochi, privato, pronto soccorso 24 ore su 24', indirizzo: 'Kuttisahib Road, Cheranalloor, Kochi 682027', telefono: '+91 484 669 9999', stato: 'ufficiale', avviso: 'Numero da elenchi non ufficiali.', fonti: ['aster'] },
      { nome: 'Manipal Hospital, Old Airport Road', cosa: 'Bangalore, privato, pronto soccorso 24 ore su 24. Ambulanze: +91 80 2222 1111', indirizzo: '98 HAL Old Airport Road, Kodihalli, Bengaluru 560017', telefono: '1800 102 5555', web: 'manipalhospitals.com/oldairportroad', stato: 'ufficiale', fonti: ['manipal'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Enti ufficiali',
      voci: [
        { nome: 'Indian Visa Online', cosa: 'e-Tourist Visa ed e-Arrival Card: l\'unico portale ufficiale', web: 'indianvisaonline.gov.in', stato: 'ufficiale', fonti: ['vs-in'] },
        { nome: 'IRCTC', cosa: 'Biglietti dei treni', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'Taj Mahal', cosa: 'Orari, biglietti online, chiusure', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj-orari'] },
        { nome: 'Parco nazionale di Eravikulam', cosa: 'Biglietti a fasce orarie', web: 'eravikulamnationalpark.in', stato: 'ufficiale', fonti: ['eravikulam'] },
        { nome: 'Ministero del Turismo indiano', cosa: 'Linea informazioni per i viaggiatori, 24 ore', telefono: '1800 11 1363', web: 'incredibleindia.gov.in', stato: 'ufficiale', fonti: ['vs-in'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli intercontinentali', costo: 'circa 550-1.000 €', nota: 'arrivo a Delhi, rientro da Bangalore, uno scalo' },
      { voce: 'e-Tourist Visa 30 giorni', costo: '25 $', nota: 'circa 23 €, più la commissione; 10 $ da aprile a giugno' },
      { voce: 'Treno Delhi-Agra e ritorno', costo: '800-1.600 rupie a tratta', nota: '8-16 €' },
      { voce: 'Voli interni (2)', costo: '3.000-8.000 rupie a tratta', nota: '30-80 €' },
      { voce: 'Autista Chennai-Fort Kochi', costo: '3.000-4.500 rupie al giorno', nota: '30-45 €, più pedaggi e tassa interstatale' },
      { voce: 'Houseboat, una notte', costo: '8.000-25.000 rupie per la barca', nota: '80-250 €, pasti inclusi' },
      { voce: 'Hampi Express andata e ritorno', nota: 'in 2A o 3A, prezzo su IRCTC' },
      { voce: 'Taj Mahal con mausoleo', costo: '1.300 rupie', nota: 'circa 13 €' },
      { voce: 'Altri monumenti a pagamento', costo: 'circa 5.000-6.000 rupie', nota: 'Humayun, Qutub, Forte, Itimad, Mehtab Bagh, Mamallapuram, Eravikulam, Vittala' },
      { voce: 'Alloggi', nota: 'homestay 1.500-3.000 rupie, hotel heritage 4.000-9.000 rupie a notte' },
      { voce: 'Kathakali, coracle, tuk-tuk, mance' },
    ],
    nota: 'Cifre del viaggio (fasce indicative 2026) e tariffe ufficiali dove indicate. Al giorno, a persona in doppia: circa 40-60 € in fascia economica, 90-140 € in fascia media, da 250 € in fascia alta. Molti grandi templi del Sud sono gratuiti.',
    cambio: cambioIndia,
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti e soldi', voci: ['Passaporto con 6 mesi di validità e due pagine bianche', 'e-Tourist Visa stampato', 'e-Arrival Card compilata', 'Biglietto di ritorno', 'Polizza con spese mediche e rimpatrio', 'Biglietti online di Taj e treni salvati nel telefono', 'Patente internazionale, se vuoi il motorino a Hampi', 'Questa guida stampata'] },
    { gruppo: 'Vestiti per tre climi', voci: ['Maglione e giacca per le mattine di Delhi, Agra e Munnar', 'Vestiti leggeri e lunghi per il caldo umido della costa', 'Sciarpa o foulard per coprire spalle e testa', 'Sandali facili da togliere per i templi', 'Scarpe chiuse per Matanga e le rovine di Hampi', 'Calzini per camminare sul granito caldo dei templi'] },
    { gruppo: 'Zaino del giorno', voci: ['Repellente forte', 'Crema solare e cappello', 'Mascherine antismog per Delhi', 'Torcia frontale', 'Salviette e gel disinfettante', 'Carta igienica', 'Lucchetto e catena per il bagaglio in cuccetta', 'Power bank'] },
    { gruppo: 'Tecnica e salute', voci: ['Adattatore universale', 'Farmaci personali con ricetta', 'Antidiarroico e sali reidratanti', 'Pastiglie per il mal d\'auto per i Ghati', 'Niente sigaretta elettronica, niente drone, niente telefono satellitare'] },
  ],
  lingua: linguaIndia,
  frasario: [
    { gruppo: 'Hindi (Delhi e Agra)', frasi: frasiHindi },
    {
      gruppo: 'Tamil (Tamil Nadu)',
      frasi: [
        { it: 'Salve', loc: 'vanakkam', scritto: 'வணக்கம்' },
        { it: 'Grazie', loc: 'nandri', scritto: 'நன்றி' },
        { it: 'Sì / no', loc: 'aamaa / illai', scritto: 'ஆமா / இல்லை' },
        { it: 'Quanto?', loc: 'evvalavu?', scritto: 'எவ்வளவு?' },
        { it: 'Acqua', loc: 'thanneer', scritto: 'தண்ணீர்' },
        { it: 'È buono', loc: 'nallaa irukku', scritto: 'நல்லா இருக்கு' },
        { it: 'Basta', loc: 'podhum', scritto: 'போதும்', nota: 'Utile quando continuano a servirti riso sulla foglia' },
      ],
    },
    {
      gruppo: 'Malayalam (Kerala) e kannada (Hampi)',
      frasi: [
        { it: 'Salve (malayalam)', loc: 'namaskaaram', scritto: 'നമസ്കാരം' },
        { it: 'Grazie (malayalam)', loc: 'nanni', scritto: 'നന്ദി' },
        { it: 'Quanto? (malayalam)', loc: 'ethra?', scritto: 'എത്ര?' },
        { it: 'Acqua (malayalam)', loc: 'vellam', scritto: 'വെള്ളം' },
        { it: 'Salve (kannada)', loc: 'namaskaara', scritto: 'ನಮಸ್ಕಾರ' },
        { it: 'Grazie (kannada)', loc: 'dhanyavaadagalu', scritto: 'ಧನ್ಯವಾದಗಳು' },
        { it: 'Quanto? (kannada)', loc: 'eshtu?', scritto: 'ಎಷ್ಟು?' },
      ],
    },
    { gruppo: 'Emergenze (hindi)', frasi: frasiEmergenzaHindi },
  ],
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'Il viaggio completo', path: '/viaggi/india-sud-taj-mahal' },
    { titolo: 'India, scheda paese', path: '/destinazioni/india' },
    { titolo: 'Delhi', path: '/destinazioni/india/delhi' },
    { titolo: 'Agra e il Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Mamallapuram', path: '/destinazioni/india/mamallapuram' },
    { titolo: 'Madurai', path: '/destinazioni/india/madurai' },
    { titolo: 'Munnar', path: '/destinazioni/india/munnar' },
    { titolo: 'Backwaters di Alleppey', path: '/destinazioni/india/backwaters-alleppey' },
    { titolo: 'Fort Kochi', path: '/destinazioni/india/fort-kochi' },
    { titolo: 'Hampi', path: '/destinazioni/india/hampi' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Orari, prezzi e regole cambiano: prima di pagare, guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Tariffa per stranieri del biglietto ASI di Mamallapuram (circa 600 rupie) e del tempio di Vittala (circa 600 rupie, fonti non ufficiali)',
    'Biglietto di Eravikulam: 500 rupie è il dato 2025, nessun listino 2026 trovato',
    'Elenco ufficiale dei 52 templi del Tamil Nadu soggetti alla regola sui telefoni: non è chiaro se comprenda il Brihadeeswarar di Thanjavur, che è anche sito ASI',
    'Orari 2026 del Gatimaan Express e dei Vande Bharat Delhi-Agra: da controllare su IRCTC o NTES (il Gatimaan non viaggia il venerdì secondo i siti non ufficiali)',
    'Orari dell\'Hampi Express: 21:50 da Bangalore secondo siti non ufficiali; ora di arrivo a Hosapete e partenza del 16591 da controllare su NTES',
    'Durata e prezzo del volo Delhi-Chennai (circa 2 ore e 45 minuti, stima)',
    'Prezzo e orari del kathakali al Kerala Kathakali Centre (le fonti danno da 400 a 600 rupie)',
    'Biglietto per stranieri del Palazzo di Mattancherry e del Palazzo dei Maratha',
    'Tariffe di metro Airport Express (circa 64 rupie), taxi prepagati, Vayu Vajra e cyclo-risciò: cifre del viaggio o fonti non ufficiali',
    'Telefoni di Meenakshi Mission Hospital e Aster Medcity: da elenchi non ufficiali',
    'Coordinate dell\'ingresso di Eravikulam: quelle indicate sono del parco, non della biglietteria',
  ],
  fonti: [
    ...fontiIndia,
    { id: 'taj-orari', titolo: 'Taj Mahal, sito ufficiale: orari e biglietti', url: 'https://tajmahal.gov.in/visiting-hours.aspx' },
    { id: 'taj-biglietti', titolo: 'Taj Mahal, sito ufficiale: biglietti dei monumenti di Agra', url: 'https://tajmahal.gov.in/ticketing.aspx' },
    { id: 'delhitourism', titolo: 'Delhi Tourism, Tomba di Humayun', url: 'https://www.delhitourism.gov.in/tourist_place/humayun_tomb.html' },
    { id: 'metro-delhi', titolo: 'Housing.com, Delhi Airport Express (fonte non ufficiale)', url: 'https://housing.com/news/delhi-airport-metro-line/' },
    { id: 'irctc', titolo: 'IRCTC, biglietteria delle ferrovie indiane', url: 'https://www.irctc.co.in' },
    { id: 'hampi-express', titolo: 'eTrain.info, orario dell\'Hampi Express 16592 (fonte non ufficiale)', url: 'https://etrain.info/train/Hampi-Express-16592/schedule' },
    { id: 'tn-deposito', titolo: 'The Federal, deposito dei telefoni a 5 rupie nei templi del Tamil Nadu (2026)', url: 'https://thefederal.com/category/states/south/tamil-nadu/tamil-nadu-temple-phone-ban-rs-5-deposit-256047' },
    { id: 'meenakshi-orari', titolo: 'Incredible India, tempio di Meenakshi Amman', url: 'https://www.incredibleindia.gov.in/en/tamil-nadu/madurai/meenakshi-amman-temple' },
    { id: 'eravikulam', titolo: 'Onmanorama, riapertura e biglietti di Eravikulam (2025)', url: 'https://www.onmanorama.com/travel/kerala/2025/03/25/munnar-eravikulam-national-park-reopening-date.html' },
    { id: 'kdhp', titolo: 'Wikipedia, KDHP Tea Museum', url: 'https://en.wikipedia.org/wiki/KDHP_Tea_Museum' },
    { id: 'sinagoga', titolo: 'Kerala Tourism, sinagoga Paradesi di Mattancherry', url: 'https://www.keralatourism.org/kochi/paradeso-synagogue-mattancherry.php' },
    { id: 'vittala', titolo: 'Incredible India, complesso del tempio di Vittala', url: 'https://www.incredibleindia.gov.in/en/karnataka/hampi/vitthala-temple-complex' },
    { id: 'apollo-chennai', titolo: 'Apollo Hospitals Chennai, contatti', url: 'https://www.apollohospitals.com/region/chennai/contact-us/' },
    { id: 'mmhrc', titolo: 'Thoonganagaram, Meenakshi Mission Hospital (elenco non ufficiale)', url: 'https://thoonganagaram.com/?p=5595' },
    { id: 'aster', titolo: 'Wikipedia, Aster Medcity', url: 'https://en.wikipedia.org/wiki/Aster_Medcity' },
    { id: 'manipal', titolo: 'Manipal Hospitals Old Airport Road, contatti', url: 'https://www.manipalhospitals.com/oldairportroad/contact-us/' },
    { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
    { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  ],
}
