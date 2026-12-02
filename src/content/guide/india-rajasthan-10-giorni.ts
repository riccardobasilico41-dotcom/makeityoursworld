import type { Guida } from './types'
import {
  ambasciataIndia,
  cambioIndia,
  fontiIndia,
  fontiOspedaliIndia,
  frasiBaseIndia,
  guidaIndiaRajasthanVaranasi as viaggioLungo,
  linguaIndia,
  numeriEmergenzaIndia,
  numeriHindi,
  ospedaliDelhi,
  ospedaliRajasthan,
  sezioniPaeseIndia,
} from './india-rajasthan-varanasi'

/**
 * Guida PDF «India: il Rajasthan in 10 giorni». Il racconto viene da
 * src/content/viaggi/76-india-rajasthan-10-giorni.md e da
 * src/content/viaggi-dati/india-rajasthan-10-giorni.ts (titoli dei giorni: quelli
 * attuali del markdown). È la versione corta del viaggio fatto da Rick
 * (india-rajasthan-varanasi): i luoghi sono quelli che ha visto, la sequenza in
 * dieci giorni è una proposta. Le giornate sono in voce di guida; in prima persona
 * solo i ricordi del viaggio lungo (Taj due volte, cene di Jaipur, cibo di strada,
 * autista).
 *
 * Le parti di Paese (ingresso, e-Visa, salute, soldi, treni IRCTC, sicurezza,
 * galateo, ambasciata, ospedali, frasario hindi) vengono dalla guida del viaggio
 * lungo, src/content/guide/india-rajasthan-varanasi.ts.
 * Distanze su strada: OSRM su dati OpenStreetMap, tempi realistici. Treni e volo:
 * distanza in linea d'aria. Coordinate: OpenStreetMap e la scheda destinazioni.
 */

export const guidaIndiaRajasthan10Giorni: Guida = {
  slug: 'india-rajasthan-10-giorni',
  tripSlug: 'india-rajasthan-10-giorni',
  paese: 'India',
  titolo: 'India: il Rajasthan in 10 giorni',
  sottotitolo: 'Da Delhi al Taj Mahal, poi Jaipur, Jodhpur e i laghi di Udaipur: treni veloci, autista per due tappe, un volo di rientro. Biglietti, tratte e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Questa è la versione corta, da dieci giorni, del mio viaggio lungo in India, quello con Varanasi, i treni notturni e l\'autista. I luoghi sono quelli che ho visto; qui sono rimessi in fila per chi ha meno tempo, con almeno due notti nelle città principali.',
    'Il percorso è pensato in autonomia: treni veloci da Delhi ad Agra e da Jaipur a Jodhpur, un\'auto con autista per i due trasferimenti senza ferrovia comoda, un volo da Udaipur per rientrare. La guida mette in fila tratte, orari, ingressi 2026 per stranieri, la chiusura del venerdì del Taj Mahal, le regole per prenotare su IRCTC, ospedali, ambasciata e un frasario hindi.',
    'Regole e prezzi li ho ricontrollati a dicembre 2026. Dal 1° gennaio 2026 il Rajasthan ha alzato molto i biglietti dei suoi monumenti: prima di pagare guarda sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con chilometri, tempi, coordinate GPS e QR verso il sito',
    'Come incastrare il venerdì di chiusura del Taj Mahal',
    'Treni veloci Delhi-Agra e Jaipur-Jodhpur: classi, IRCTC, liste d\'attesa',
    'Ingressi 2026 per stranieri e il pass del Rajasthan: perché non conviene',
    'Autista solo per due giorni: cosa chiarire prima',
    'Ambasciata, ospedali di Delhi, Jaipur, Jodhpur e Udaipur, frasario hindi',
  ],
  tappe: [
    { nome: 'Delhi', gps: [28.6403, 77.2204], giorno: 'G1-2', etichetta: 'sopra' },
    { nome: 'Agra', gps: [27.175, 78.0421], giorno: 'G3-4', etichetta: 'destra' },
    { nome: 'Fatehpur Sikri', gps: [27.0943, 77.6628], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Abhaneri', gps: [27.0073, 76.6066], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Jaipur', gps: [26.9239, 75.8267], giorno: 'G4-7', etichetta: 'sopra' },
    { nome: 'Jodhpur', gps: [26.2972, 73.023], giorno: 'G7-9', etichetta: 'sopra' },
    { nome: 'Ranakpur', gps: [25.1162, 73.4729], giorno: 'G9', etichetta: 'sinistra' },
    { nome: 'Udaipur', gps: [24.5797, 73.684], giorno: 'G9-10', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 2,
      titolo: 'Arrivo a Delhi, la Vecchia Delhi, Humayun, Qutub Minar e la Nuova Delhi',
      paginaSito: '/destinazioni/india/delhi',
      racconto:
        'La maggior parte dei voli dall\'Europa atterra la mattina presto o di notte: taxi prepagato dal banco ufficiale, Uber o transfer dell\'hotel, mai chi si offre davanti agli arrivi. Dopo qualche ora di riposo, la Vecchia Delhi in metro: la Jama Masjid, i vicoli di Chandni Chowk in cyclo-risciò, Khari Baoli e Paranthe Wali Gali, con il rientro prima del buio. Il secondo giorno la Delhi monumentale con Uber o un autista a giornata: la Tomba di Humayun presto, il santuario sufi di Nizamuddin, il Qutub Minar, poi India Gate, il Kartavya Path e il Gurudwara Bangla Sahib con il langar. Chi ha energie chiude ai Lodhi Gardens. Per tutto il viaggio lungo, di giorno, abbiamo sempre mangiato per strada, con cautela sull\'igiene, e siamo sempre stati bene di pancia.',
      tratte: [
        { da: 'Aeroporto Indira Gandhi T3', a: 'New Delhi (centro)', km: 19, minuti: 25, mezzo: 'metro Airport Express (linea arancione)' },
        { da: 'Tomba di Humayun', a: 'Qutub Minar', km: 12, minuti: 40, mezzo: 'Uber, Ola o autista a giornata' },
      ],
      luoghi: [
        { nome: 'Jama Masjid', gps: [28.6507, 77.2334], biglietto: 'Ingresso libero; si paga per telefono e fotocamera', orari: 'Di giorno fino al tramonto, chiusa ai turisti durante le preghiere', nota: 'Coperti e senza scarpe.', fonti: [] },
        { nome: 'Chandni Chowk, Khari Baoli e Paranthe Wali Gali', gps: [28.65608, 77.23048], nota: 'Cyclo-risciò 300-500 rupie a giro, prezzo da fissare prima. La domenica molti negozi chiudono.', fonti: ['osm'] },
        { nome: 'Tomba di Humayun', indirizzo: 'Mathura Road, Nizamuddin, New Delhi', gps: [28.5933, 77.2507], orari: 'Dall\'alba al tramonto', biglietto: 'Circa 600 rupie per gli stranieri, un po\' meno online', fonti: ['asi-delhi'] },
        { nome: 'Dargah di Nizamuddin', gps: [28.5913, 77.2419], biglietto: 'Ingresso libero', nota: 'Il giovedì sera i canti qawwali. Testa coperta.', fonti: [] },
        { nome: 'Qutub Minar', indirizzo: 'Mehrauli, New Delhi', gps: [28.5245, 77.1855], biglietto: 'Circa 600 rupie per gli stranieri, un po\' meno online', fonti: [] },
        { nome: 'Gurudwara Bangla Sahib', gps: [28.62805, 77.20932], orari: 'Aperto giorno e notte', biglietto: 'Gratuito', nota: 'Testa coperta, scarpe al deposito; langar gratuito.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Vecchia Delhi', cosa: 'Parathe ripiene a Paranthe Wali Gali, kebab e nihari intorno alla Jama Masjid, chaat a Chandni Chowk', gps: [28.65608, 77.23048], stato: 'non-provato', fonti: ['osm'] },
        { nome: 'Langar del Gurudwara Bangla Sahib', cosa: 'Pasto vegetariano gratuito', stato: 'ufficiale', fonti: [] },
      ],
      dormire: 'Karol Bagh o Connaught Place in fascia media, South Delhi (Hauz Khas, Defence Colony) per la tranquillità; Paharganj è economica ma caotica e piena di procacciatori. Il treno del Giorno 3 parte presto da Hazrat Nizamuddin: meglio non dormire troppo lontano.',
      costiNoti: ['Humayun e Qutub Minar circa 600 rupie ciascuno', 'Cyclo-risciò 300-500 rupie a giro'],
    },
    {
      numero: 3,
      titolo: 'In treno ad Agra: il Forte e il Taj al tramonto da Mehtab Bagh',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Il treno è il modo più rapido per arrivare ad Agra: il Gatimaan Express o un Vande Bharat ci mettono poco meno di due ore, contro le quattro della strada. Lasciati i bagagli, il Forte di Agra, da cui Shah Jahan prigioniero guardava il Taj, e nel pomeriggio l\'Itimad-ud-Daulah, il «piccolo Taj». Al tramonto si attraversa la Yamuna fino a Mehtab Bagh, il giardino da cui il Taj si vede di fronte, dall\'altra riva, lasciando l\'ingresso vero all\'alba. Nel viaggio lungo il Taj l\'abbiamo visto due volte, al tramonto e all\'alba del giorno dopo.',
      tratte: [
        { da: 'Hazrat Nizamuddin', a: 'Agra Cantt', km: 174, minuti: 105, mezzo: 'treno Gatimaan Express o Vande Bharat, classe CC o EC' },
        { da: 'Agra Cantt', a: 'Taj Ganj', km: 6, minuti: 20, mezzo: 'tuk-tuk o taxi' },
      ],
      luoghi: [
        { nome: 'Stazione di Hazrat Nizamuddin', gps: [28.58641, 77.25298], nota: 'Prenota su IRCTC con qualche settimana di anticipo.', fonti: ['seat61', 'osm'] },
        { nome: 'Forte di Agra', gps: [27.1795, 78.0211], orari: 'Dall\'alba al tramonto', biglietto: '650 rupie per gli stranieri (600 il venerdì)', fonti: ['taj'] },
        { nome: 'Itimad-ud-Daulah', gps: [27.19278, 78.03144], orari: 'Dall\'alba al tramonto', biglietto: '310 rupie per gli stranieri', fonti: ['taj', 'osm'] },
        { nome: 'Mehtab Bagh', gps: [27.17905, 78.04208], orari: 'Dall\'alba al tramonto', biglietto: '300 rupie per gli stranieri', nota: 'Fuori dal complesso del Taj, biglietto a parte.', fonti: ['taj', 'osm'] },
      ],
      mangiare: [
        { nome: 'Agra', cosa: 'Cucina mughlai e petha, il dolce di zucca candita; meglio i locali frequentati da famiglie indiane', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Taj Ganj o Fatehabad Road, a piedi dall\'ingresso est del Taj.',
      nota: 'Se il Giorno 4 cade di venerdì il Taj è chiuso: entra il pomeriggio del Giorno 3, appena arrivato (chiude mezz\'ora prima del tramonto), e sposta il Forte di Agra alla mattina del Giorno 4.',
      costiNoti: ['Treno Delhi-Agra indicativamente 800-1.600 rupie secondo la classe', 'Forte di Agra 650 rupie'],
    },
    {
      numero: 4,
      titolo: 'Il Taj Mahal all\'alba, Fatehpur Sikri e la strada per Jaipur',
      paginaSito: '/destinazioni/india/agra',
      racconto:
        'Sveglia col buio, per essere ai cancelli del Taj Mahal all\'apertura, mezz\'ora prima del sole; l\'ingresso est è di solito il meno affollato. Ai controlli ci sono file: portate il minimo indispensabile e, se potete, niente zainetti. La prima ora è quella in cui il marmo cambia colore. Dopo colazione si parte con l\'autista verso Jaipur, con una sosta a Fatehpur Sikri e, partendo presto, al pozzo a gradini di Chand Baori ad Abhaneri, tredici piani di scalinate. A Jaipur si arriva in serata.',
      tratte: [
        { da: 'Taj Mahal', a: 'Fatehpur Sikri', km: 41, minuti: 60 },
        { da: 'Fatehpur Sikri', a: 'Abhaneri', km: 131, minuti: 150 },
        { da: 'Abhaneri', a: 'Jaipur', km: 90, minuti: 90 },
      ],
      luoghi: [
        { nome: 'Taj Mahal', indirizzo: 'Taj East Gate Road, Taj Ganj, Agra', gps: [27.17501, 78.0421], orari: 'Da mezz\'ora prima dell\'alba a mezz\'ora prima del tramonto; chiuso il venerdì', biglietto: '1.100 rupie per gli stranieri più 200 per il mausoleo; 50 rupie in meno online', web: 'tajmahal.gov.in', nota: 'Vietati cibo, droni e treppiedi senza permesso. Le guide che si offrono ai cancelli non servono: meglio una guida autorizzata prenotata.', fonti: ['taj', 'osm'] },
        { nome: 'Fatehpur Sikri', gps: [27.09431, 77.66279], orari: 'Dall\'alba al tramonto', biglietto: '610 rupie per gli stranieri', fonti: ['taj', 'osm'] },
        { nome: 'Chand Baori, Abhaneri', gps: [27.00727, 76.60663], nota: 'Una piccola deviazione dalla strada per Jaipur.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Jaipur, tre notti in una haveli o in un hotel heritage della città vecchia o di Bani Park. Nel viaggio lungo abbiamo dormito al Jaipur Heritage Palace: costa poco, servizio super attento, colazione esagerata nella struttura gemella.',
      nota: 'Autista solo per questa tratta: indicativamente 3.000-4.500 rupie, con pedaggi, parcheggi e soste da chiarire per scritto. Il nostro, nel viaggio lungo, era uno squinternato: sceglietelo con cura (vedi «Prima di partire»).',
      costiNoti: ['Taj Mahal 1.100 + 200 rupie', 'Fatehpur Sikri 610 rupie'],
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Jaipur: il Forte di Amber, Nahargarh, il City Palace, l\'Hawa Mahal e i bazar',
      paginaSito: '/destinazioni/india/jaipur',
      racconto:
        'Il primo giorno il Forte di Amber al mattino presto, a piedi lungo la rampa, con il Diwan-i-Aam, la Sala degli specchi e le terrazze sul lago Maota. Al ritorno il Jal Mahal dalla riva, nel pomeriggio il pozzo di Panna Meena e il tramonto dal Forte di Nahargarh. Il secondo giorno la città vecchia: l\'Hawa Mahal la mattina, poi il City Palace e il Jantar Mantar, e il pomeriggio i bazar, Johari per gioielli e tessuti, Bapu per le scarpe ricamate. Come cene, nel viaggio lungo, abbiamo fatto cene da maharaja: al Jamavar del The Leela Palace e al 1135 AD dentro il Forte di Amber, dove alla fine ci hanno invitati a vedere la sala privata dei maharaja.',
      tratte: [
        { da: 'Jaipur, città vecchia', a: 'Forte di Amber', km: 9, minuti: 30, mezzo: 'auto o tuk-tuk' },
      ],
      luoghi: [
        { nome: 'Forte di Amber', gps: [26.9855, 75.8513], orari: 'Tutti i giorni dalle 8 alle 17:30 circa', biglietto: '1.000 rupie per gli stranieri dal 1° gennaio 2026', pass: 'incluso', nota: 'La salita a dorso d\'elefante è sconsigliata dalle associazioni per il benessere animale.', fonti: ['raj-2026'] },
        { nome: 'Forte di Nahargarh', gps: [26.9373, 75.8155], biglietto: '600 rupie per gli stranieri', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'Hawa Mahal', gps: [26.9239, 75.8267], biglietto: '600 rupie per gli stranieri', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'City Palace di Jaipur', gps: [26.9258, 75.8237], orari: '9:30-18:30', biglietto: 'Circa 700 rupie per gli stranieri; privato', web: 'citypalace.org', pass: 'non incluso', fonti: ['cp-jaipur'] },
        { nome: 'Jantar Mantar', gps: [26.9248, 75.8246], biglietto: '600 rupie per gli stranieri', pass: 'incluso', fonti: ['raj-2026'] },
        { nome: 'Johari Bazar e Bapu Bazar', gps: [26.9196, 75.8267], orari: 'Più o meno dalle 10-11 alle 20', nota: 'Si contratta sempre. La proposta di comprare gemme da rivendere in Italia è una truffa.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jamavar, The Leela Palace Jaipur', cosa: 'Ristorante indiano; costoso, prenotazione con deposito, ma merita tutto', web: 'theleela.com/the-leela-palace-jaipur/restaurants/jamavar', stato: 'usato', fonti: ['jamavar'] },
        { nome: '1135 AD, Forte di Amber', cosa: 'Ristorante dentro il forte; molto buono, location super suggestiva', stato: 'usato', avviso: 'Nessun sito ufficiale trovato: prenota tramite l\'hotel.', fonti: [] },
        { nome: 'Cucina di Jaipur', cosa: 'Thali rajasthano con dal baati churma, gatte ki sabzi, ker sangri, laal maas; lassi in vasetti di terracotta e kachori al mattino', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Jaipur, haveli in città vecchia o Bani Park.',
      costiNoti: ['Amber 1.000 rupie; Nahargarh, Hawa Mahal e Jantar Mantar 600 ciascuno; City Palace circa 700'],
    },
    {
      numero: 7,
      titolo: 'In treno a Jodhpur, la città blu',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Il treno diurno da Jaipur a Jodhpur attraversa in circa cinque ore la campagna secca del Rajasthan centrale, con i venditori di chai nelle stazioni di paese. È il tratto più rilassante del viaggio e lascia libero l\'autista. A Jodhpur l\'auto si ferma ai margini della città vecchia e si finisce a piedi o in tuk-tuk. Al tramonto la terrazza della haveli, con le case blu verso il deserto e la parete del Mehrangarh che si accende; la sera il Ghanta Ghar e un makhaniya lassi.',
      tratte: [
        { da: 'Jaipur Junction', a: 'Jodhpur', km: 284, minuti: 300, mezzo: 'treno diurno, classe CC o 3A' },
      ],
      luoghi: [
        { nome: 'Stazione di Jaipur Junction', gps: [26.92079, 75.78665], nota: 'Prenota su IRCTC; in alternativa la strada, più o meno equivalente in tempo (335 km).', fonti: ['seat61', 'osm', 'osrm'] },
        { nome: 'Ghanta Ghar e mercato di Sardar', gps: [26.29715, 73.02301], biglietto: 'Gratuito', fonti: [] },
      ],
      mangiare: [
        { nome: 'Jodhpur', cosa: 'Mirchi bada, pyaaz kachori e makhaniya lassi', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Haveli sotto il forte, zona Ghanta Ghar o Navchokiya.',
      costiNoti: ['Treno Jaipur-Jodhpur indicativamente 500-1.200 rupie secondo la classe'],
    },
    {
      numero: 8,
      titolo: 'Jodhpur: il forte di Mehrangarh e i vicoli blu',
      paginaSito: '/destinazioni/india/jodhpur',
      racconto:
        'Il Forte di Mehrangarh si sale presto: mura alte fino a 36 metri su uno sperone di roccia, sette porte, palazzi di arenaria traforata e un museo con palanchini, armi e miniature, con l\'audioguida inclusa nel biglietto per gli stranieri. Si scende a piedi al cenotafio di Jaswant Thada. Il pomeriggio è per Navchokiya e Brahmpuri, fino al pozzo di Toorji ka Jhalra; per chi vuole, la zipline sulle mura.',
      tratte: [],
      senzaStrada: 'A piedi tra il forte e la città vecchia; tuk-tuk per salire.',
      luoghi: [
        { nome: 'Forte di Mehrangarh', gps: [26.29806, 73.01889], orari: 'Museo tutti i giorni 9-17', biglietto: 'Circa 600 rupie per gli stranieri con l\'audioguida (alcune fonti danno 800)', web: 'mehrangarh.org', pass: 'non incluso', fonti: ['mehrangarh', 'mehrangarh-museo'] },
        { nome: 'Jaswant Thada', gps: [26.30389, 73.02528], orari: '9-17', biglietto: 'Biglietto a parte', fonti: ['mehrangarh'] },
        { nome: 'Toorji ka Jhalra', gps: [26.29715, 73.02301], biglietto: 'Gratuito', nota: 'Scalinate ovunque, niente trolley. Si fotografa con discrezione: sono case abitate.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Haveli sotto il forte.',
    },
    {
      numero: 9,
      titolo: 'Da Jodhpur a Udaipur passando per il tempio di Ranakpur',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'Il trasferimento più lungo si fa con l\'autista, spezzato al tempio giainista di Ranakpur, del Quattrocento, con 1.444 colonne di marmo scolpite tutte diverse. I non giainisti entrano solo da mezzogiorno al pomeriggio: si parte da Jodhpur in mattinata. Poi le colline dell\'Aravalli fino a Udaipur, nel tardo pomeriggio; chi ha tempo fa la deviazione per Kumbhalgarh. La prima sera una terrazza sul lago Pichola, con il City Palace illuminato.',
      tratte: [
        { da: 'Jodhpur', a: 'Ranakpur', km: 168, minuti: 180 },
        { da: 'Ranakpur', a: 'Udaipur', km: 90, minuti: 120 },
      ],
      luoghi: [
        { nome: 'Tempio giainista di Ranakpur', gps: [25.1162, 73.4729], orari: 'Per i non giainisti circa dalle 12 alle 17', nota: 'Niente pelle (cinture, borse) e niente cibo, spalle e gambe coperte.', fonti: [] },
        { nome: 'Forte di Kumbhalgarh (deviazione)', gps: [25.15268, 73.58629], nota: '33 km da Ranakpur; la giornata si allunga di circa due ore.', fonti: ['osm', 'osrm'] },
      ],
      mangiare: [
        { nome: 'Udaipur', cosa: 'Terrazze sul lago per la vista; dhaba e thali house della città vecchia per mangiare bene e spendere poco', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Lal Ghat e Gangaur Ghat in fascia economica e media, Ambrai e Hanuman Ghat per la vista sul City Palace.',
      nota: 'Anche qui autista solo per la tratta, circa 3.000-4.500 rupie. Le strade dell\'Aravalli sono strette: meglio arrivare prima del buio.',
    },
    {
      numero: 10,
      titolo: 'Udaipur: City Palace, lago Pichola e rientro',
      paginaSito: '/destinazioni/india/udaipur',
      racconto:
        'L\'ultimo giorno il City Palace all\'apertura, con i cortili dei pavoni e i balconi sul Pichola, poi il tempio di Jagdish e i ghat di Gangaur e Ambrai. Nel pomeriggio la barca sul lago con sosta allo Jag Mandir, e il tramonto da Sajjangarh o da una terrazza ad Ambrai Ghat. Volo serale per Delhi e coincidenza notturna per l\'Europa, oppure una notte in più a Udaipur.',
      tratte: [
        { da: 'Udaipur', a: 'Aeroporto di Udaipur (UDR)', km: 25, minuti: 35 },
        { da: 'Udaipur', a: 'Delhi', km: 541, minuti: 90, mezzo: 'volo interno' },
      ],
      luoghi: [
        { nome: 'City Palace di Udaipur', gps: [24.5764, 73.6835], orari: 'Tutti i giorni 9-21', biglietto: 'Dalle 400 rupie (solo museo) a circa 600-700 per gli stranieri secondo le fonti', web: 'citypalacemuseum.org', pass: 'non incluso', fonti: ['cp-udaipur'] },
        { nome: 'Barca sul lago Pichola', gps: [24.576, 73.682], biglietto: 'Più cara al tramonto', nota: 'Dal molo del City Palace o da Lal Ghat.', fonti: [] },
        { nome: 'Aeroporto Maharana Pratap (UDR)', gps: [24.61741, 73.89417], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Volo di rientro, o una notte in più a Udaipur.',
      nota: 'Tra il volo interno e quello intercontinentale lascia almeno 4-5 ore, e controlla se a Delhi arrivi in un terminal diverso. Spendi le rupie avanzate: non si possono portare fuori.',
      costiNoti: ['Volo Udaipur-Delhi indicativamente 4.000-8.000 rupie se prenotato presto'],
    },
  ],
  mappa: {
    percorso: ['Delhi', 'Agra', 'Fatehpur', 'Abhaneri', 'Jaipur', 'Jodhpur', 'Ranakpur', 'Udaipur'],
    ritorno: ['Udaipur', 'Delhi'],
    legenda: 'Linea piena: treni Delhi-Agra e Jaipur-Jodhpur, auto con autista Agra-Jaipur e Jodhpur-Udaipur. Tratteggio: volo di rientro.',
    notaTempi: 'Chilometri su strada calcolati con OSRM su dati OpenStreetMap; i tempi sono realistici, perché OSRM a traffico libero in India sottostima molto. Treni e volo: distanza in linea d\'aria, tempi dalle tabelle orarie.',
    notaTempiFonti: ['osrm', 'seat61'],
    scalaKm: 100,
  },
  pass: {
    ...viaggioLungo.pass!,
    scenari: [
      { situazione: 'Jaipur in due giorni, come in questo viaggio', scelta: 'Biglietti singoli: i quattro monumenti statali costano 2.800 rupie' },
      { situazione: 'Aggiungi Albert Hall', scelta: 'Ancora biglietti singoli: 3.400 rupie' },
      { situazione: 'Jodhpur e Udaipur', scelta: 'Mehrangarh e City Palace sono privati: il pass non li copre' },
    ],
  },
  primaDiPartire: [
    sezioniPaeseIndia[0],
    {
      titolo: 'Arrivo a Delhi',
      righe: [
        { voce: 'Metro', valore: 'La linea arancione Airport Express parte dal Terminal 3 e arriva a New Delhi in circa 20 minuti, con gettone o QR alla biglietteria. Dal Terminal 1 passa la linea Magenta.', fonti: ['metro'] },
        { voce: 'Taxi', valore: 'Taxi prepagato dal banco della polizia dentro gli arrivi, con supplemento di notte; Uber e Ola dall\'area di ritiro segnalata. Da evitare chi si offre fuori dagli arrivi.', fonti: ['vs'] },
      ],
    },
    sezioniPaeseIndia[1],
    sezioniPaeseIndia[2],
    {
      titolo: 'Treni: IRCTC, classi e liste d\'attesa',
      righe: [
        { voce: 'I due treni di questo viaggio', valore: 'Delhi-Agra con il Gatimaan Express o un Vande Bharat (circa 1 ora e 40-2 ore, classi CC o EC, 800-1.600 rupie) e Jaipur-Jodhpur (circa 5 ore, CC o 3A, 500-1.200 rupie). Prenotali 3-4 settimane prima, appena hai le date.', fonti: ['seat61'] },
        ...sezioniPaeseIndia[3].righe,
      ],
    },
    {
      titolo: 'Autista per due giorni',
      righe: [
        { voce: 'Quando serve', valore: 'Per Agra-Jaipur con Fatehpur Sikri e Abhaneri, e per Jodhpur-Udaipur con Ranakpur. Indicativamente 3.000-4.500 rupie per tratta, oppure 2.800-4.000 rupie al giorno per tutto il viaggio.' },
        { voce: 'Il nostro', valore: 'Nel viaggio lungo era uno squinternato: sceglietelo con cura.' },
        { voce: 'Come sceglierlo', valore: 'Agenzia registrata negli elenchi del Ministero del Turismo, recensioni recenti con il nome dell\'autista, due o tre preventivi, tutto per scritto: chilometri, pedaggi, parcheggi, vitto, aria condizionata e niente soste nei negozi.', fonti: ['turismo'] },
        { voce: 'Mancia', valore: 'A fine tratta, se l\'ha meritata; d\'uso 300-500 rupie al giorno.' },
      ],
    },
    sezioniPaeseIndia[4],
    sezioniPaeseIndia[5],
    sezioniPaeseIndia[6],
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Quando', valore: 'Da ottobre a marzo; novembre e febbraio i mesi migliori. A gennaio a Jodhpur e Udaipur di notte si scende verso i 5-8 °C.' },
        { voce: 'Dicembre-gennaio', valore: 'Nebbia al mattino tra Delhi e Agra: il Taj all\'alba può restare invisibile per un paio d\'ore e i treni accumulano ritardi.' },
        { voce: 'Aprile-giugno', valore: 'Spesso 40-45 °C in Rajasthan.' },
        { voce: 'Monsone', valore: 'Luglio-settembre: Udaipur verde e laghi pieni, ma caldo umido e piogge forti; Viaggiare Sicuri segnala strade interrotte.', fonti: ['vs'] },
        { voce: 'Feste', valore: 'Diwali l\'8 novembre 2026; Holi il 22 marzo 2027, da vivere con prudenza. A Natale e Capodanno prezzi alti e Jaipur e Udaipur piene.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Con Pushkar (+1 giorno)', valore: 'Tra Jaipur e Jodhpur, circa 3 ore d\'auto da Jaipur. Città vegetariana: niente carne né alcol.' },
        { voce: 'Con Jaisalmer e il deserto (+3 giorni)', valore: 'Da Jodhpur circa 5 ore d\'auto; una notte in campo tendato tra le dune di Sam o Khuri.' },
        { voce: '7 giorni', valore: 'Solo triangolo d\'oro: Delhi, Agra, Jaipur e rientro a Delhi.' },
        { voce: 'Con Varanasi', valore: 'Il viaggio che ho fatto davvero, 19 giorni con Varanasi, Ranthambore, Pushkar, Jaisalmer e due notti in cuccetta, è nella guida «India: Varanasi, Ranthambore e il Rajasthan».' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaIndia,
    ambasciata: [ambasciataIndia],
    ospedali: [...ospedaliDelhi, ...ospedaliRajasthan],
  },
  contatti: [
    {
      gruppo: 'Visto e ingresso',
      voci: [
        { nome: 'e-Visa India', cosa: 'Unico portale ufficiale per l\'e-Tourist Visa', web: 'indianvisaonline.gov.in', stato: 'ufficiale', fonti: ['evisa'] },
        { nome: 'e-Arrival Card', cosa: 'Modulo d\'arrivo online, gratuito, nelle 72 ore prima', web: 'indianvisaonline.gov.in/earrival', stato: 'ufficiale', fonti: ['earrival'] },
      ],
    },
    {
      gruppo: 'Treni',
      voci: [
        { nome: 'IRCTC', cosa: 'Prenotazione ufficiale dei treni, account per stranieri', web: 'irctc.co.in', stato: 'ufficiale', fonti: ['irctc'] },
        { nome: 'NTES', cosa: 'Orari, binari e ritardi in tempo reale', web: 'enquiry.indianrail.gov.in/ntes', stato: 'ufficiale', fonti: ['ntes'] },
        { nome: '12Go', cosa: 'Agenzia online, carte estere senza registrazione, con sovrapprezzo', web: '12go.asia', stato: 'usato', avviso: 'Usata nel viaggio lungo per i treni notturni.', fonti: ['12go'] },
      ],
    },
    {
      gruppo: 'Ingressi',
      voci: [
        { nome: 'Taj Mahal e monumenti di Agra', cosa: 'Orari, tariffe, divieti; biglietti online ASI con sconto', web: 'tajmahal.gov.in', stato: 'ufficiale', fonti: ['taj'] },
        { nome: 'City Palace Jaipur', cosa: 'Biglietti e orari', web: 'citypalace.org', stato: 'ufficiale', fonti: ['cp-jaipur'] },
        { nome: 'Mehrangarh', cosa: 'Forte e museo di Jodhpur', web: 'mehrangarh.org', stato: 'ufficiale', fonti: ['mehrangarh'] },
        { nome: 'City Palace Museum, Udaipur', cosa: 'Biglietti e orari', web: 'citypalacemuseum.org', stato: 'ufficiale', fonti: ['cp-udaipur'] },
      ],
    },
    {
      gruppo: 'Assistenza',
      voci: [
        { nome: 'Ministero del Turismo indiano', cosa: 'Operatori e trasportatori approvati; helpline 24 ore 1800 11 1363', web: 'tourism.gov.in', stato: 'ufficiale', fonti: ['turismo', 'vs'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Delhi', costo: '450-900 €', nota: 'andata e ritorno, secondo la stagione' },
      { voce: 'e-Tourist Visa 30 giorni', costo: '25 USD', nota: 'circa 23 €, più la commissione bancaria' },
      { voce: 'Treno Delhi-Agra', costo: '800-1.600 rupie', nota: 'secondo la classe' },
      { voce: 'Treno Jaipur-Jodhpur', costo: '500-1.200 rupie', nota: 'secondo la classe' },
      { voce: 'Autista, due tratte', costo: '6.000-9.000 rupie', nota: 'circa 60-90 € in tutto, mancia esclusa' },
      { voce: 'Ingressi ai monumenti, totale', costo: '9.000-11.000 rupie', nota: 'circa 90-110 € a testa, tariffe stranieri 2026' },
      { voce: 'Volo Udaipur-Delhi', costo: '4.000-8.000 rupie', nota: 'se prenotato presto' },
      { voce: 'Alloggi', costo: '1.500-9.000 rupie a notte', nota: 'guesthouse 1.500-3.000, heritage 4.000-9.000; palazzi-hotel oltre 25.000' },
      { voce: 'Pasti', costo: '200-2.000 rupie', nota: 'ristorante locale 200-500, per turisti 800-2.000' },
    ],
    nota: 'Fasce indicative a persona in doppia, voli intercontinentali esclusi: economica 40-60 € al giorno, media 90-140 €, alta da 250 €.',
    cambio: cambioIndia,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità e due pagine libere', 'e-Visa stampato e ricevuta della e-Arrival Card', 'PNR dei treni e biglietti del Taj sul telefono', 'Polizza sanitaria con rimpatrio', 'Due carte di pagamento', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Pantaloni lunghi e maglie che coprono le spalle', 'Una sciarpa leggera', 'Scarpe che si tolgono in fretta e calze', 'Pile per le mattine e le sere d\'inverno', 'Zaino morbido o borsone, i vicoli blu non sono per i trolley'] },
    { gruppo: 'Salute', voci: ['Antidiarroico e sali reidratanti', 'Repellente', 'Mascherine FFP2 per lo smog di Delhi', 'Gel per le mani', 'Adattatore universale'] },
  ],
  lingua: linguaIndia,
  frasario: frasiBaseIndia,
  numeri: numeriHindi,
  pagineSito: [
    { titolo: 'Il viaggio: il Rajasthan in 10 giorni', path: '/viaggi/india-rajasthan-10-giorni' },
    { titolo: 'India, la scheda', path: '/destinazioni/india' },
    { titolo: 'Delhi', path: '/destinazioni/india/delhi' },
    { titolo: 'Agra e il Taj Mahal', path: '/destinazioni/india/agra' },
    { titolo: 'Jaipur', path: '/destinazioni/india/jaipur' },
    { titolo: 'Jodhpur', path: '/destinazioni/india/jodhpur' },
    { titolo: 'Udaipur', path: '/destinazioni/india/udaipur' },
    { titolo: 'Il viaggio lungo, con Varanasi', path: '/viaggi/india-rajasthan-varanasi' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Tariffe dei monumenti e orari dei treni cambiano spesso: prima di pagare guarda la fonte ufficiale.',
  nonVerificato: [
    'Orari e numeri dei treni Gatimaan, Vande Bharat e Jaipur-Jodhpur: vanno ricontrollati su NTES con la data',
    'Prezzi dei biglietti dei treni e delle tratte con autista: cifre indicative',
    'Tariffe ASI di Humayun e Qutub Minar: le fonti oscillano tra 550 e 600 rupie',
    'Biglietto composito del Rajasthan: pass statale da 5.500 rupie per 10 giorni secondo le fonti di gennaio 2026, altre citano ancora un composito di Jaipur da due giorni',
    'Prezzo del Mehrangarh per gli stranieri (600 o 800 rupie) e del City Palace di Udaipur (400-700 rupie)',
    'Tariffa e orari della metro Airport Express e dei taxi prepagati di Delhi',
    '«Jaipur Heritage Palace»: nessun sito ufficiale trovato con questo nome; il più vicino alla descrizione è il Pearl Palace Heritage',
    'Telefono del pronto soccorso dell\'AIIMS di Jodhpur; nessun ospedale verificato ad Agra',
    'Commissione bancaria sul pagamento dell\'e-Visa (le fonti dicono 2,5-3%)',
  ],
  fonti: [
    ...fontiIndia,
    ...fontiOspedaliIndia,
    ...viaggioLungo.fonti.filter((f) => ['metro', '12go', 'cp-jaipur', 'jamavar'].includes(f.id)),
  ],
}
