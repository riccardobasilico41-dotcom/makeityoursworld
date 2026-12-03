import type { Guida } from './types'

/**
 * Guida PDF «Bulgaria on the snow». Il racconto viene da
 * src/content/viaggi/11-bulgaria-bansko-rila.md e da
 * src/content/viaggi-dati/bulgaria-bansko-rila.ts. Viaggio di marzo 2025; il nome
 * dell'hotel di Bansko Rick non lo ricorda; dopo Rila una notte in centro a Sofia. Dati di Paese: Viaggiare Sicuri, scheda Bulgaria
 * (agg. 30/7/2026, in vigore il 2/12/2026). La Bulgaria usa l'euro dal 1/1/2026:
 * i prezzi in lev del viaggio sono convertiti al cambio fisso 1,95583.
 * Prezzi e orari ricontrollati sui siti ufficiali il 2/12/2026.
 * Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate: OpenStreetMap
 * (le stesse delle schede destinazione del sito).
 */

export const guidaBulgariaBanskoRila: Guida = {
  slug: "bulgaria-bansko-rila",
  tripSlug: "bulgaria-bansko-rila",
  paese: "Bulgaria",
  titolo: "Bulgaria on the snow",
  sottotitolo: "Sei giorni tra le piste di Bansko e il Monastero di Rila, con l'auto da Sofia. Skipass 2026/27, strade invernali, prezzi in euro e numeri utili.",
  autore: "Rick",
  verificatoAl: "dicembre 2026",
  intro: [
    "A Bansko ci sono andato a marzo 2025. Dallo sci in Bulgaria non mi aspettavo grandi cose, e così è stato: piste carine, ben tenute, niente di esagerato rispetto alle Alpi. Ci si va per l'esperienza un po' esotica di sciare fuori dal solito giro, spendendo poco. Il finale a sorpresa è stato il Monastero di Rila, sulla strada del ritorno verso Sofia.",
    "In questa guida ci sono le tratte con chilometri e tempi, lo skipass e le date della stagione 2026/27, le regole per guidare d'inverno, la vignetta, i musei di Rila, ambasciata e ospedali, e un frasario di bulgaro con l'alfabeto cirillico.",
    "Dal 1° gennaio 2026 la Bulgaria usa l'euro. Fino a fine 2026 i prezzi sono esposti in euro e in lev; le cifre in lev dei vecchi racconti si dividono per 1,95583. Ho ricontrollato i dati a dicembre 2026: lo skipass è salito rispetto al mio viaggio.",
  ],
  cosaInPiu: [
    "Una scheda per giorno con chilometri, tempi di guida, coordinate GPS e QR",
    "Skipass, gondola e date della stagione 2026/27 a Bansko",
    "Gomme invernali obbligatorie, catene, vignetta elettronica e prezzi in euro",
    "Orari e prezzi 2026 del Monastero di Rila e dei suoi musei",
    "Ambasciata a Sofia con il numero di emergenza in italiano, ospedali",
    "Le alternative per dormire vicino alla gondola",
    "Budget in euro, valigia da sci, frasario e numeri in bulgaro",
  ],
  tappe: [
    { nome: "Sofia", gps: [42.6959, 23.3328], giorno: "G1 · G6", etichetta: "destra" },
    { nome: "Bansko", gps: [41.83933, 23.48871], giorno: "G1-4", etichetta: "destra" },
    { nome: "Todorka", gps: [41.75274, 23.43179], giorno: "G2-4", etichetta: "sinistra" },
    { nome: "Monastero di Rila", gps: [42.13331, 23.34012], giorno: "G5", etichetta: "sinistra" },
    { nome: "Boyana", gps: [42.6447, 23.2665], giorno: "G6", etichetta: "sinistra" },
  ],
  giorni: [
    {
      numero: 1,
      titolo: "Da Sofia a Bansko",
      paginaSito: "/destinazioni/bulgaria/bansko",
      racconto:
        "Atterrati a Sofia, abbiamo ritirato l'auto in aeroporto e siamo partiti per Bansko, lungo l'autostrada Struma verso sud e poi la valle fino a Razlog. In hotel nel tardo pomeriggio, primo giro nel centro vecchio tra la chiesa della Santa Trinità e la casa-museo di Vaptsarov, e cena di benvenuto in una mehana: kapama, banitsa, shopska salata e rakia.",
      tratte: [
        { da: "Aeroporto di Sofia", a: "Bansko", km: 168, minuti: 135, nelMioViaggio: "2-2 ore e mezza" },
      ],
      luoghi: [
        { nome: "Aeroporto di Sofia (SOF)", gps: [42.6884, 23.4146], web: "sofia-airport.eu", nota: "Noleggio auto agli arrivi. Taxi solo dal banco ufficiale OK Supertrans, a tassametro. Dal Terminal 2 la metro M4 va in centro. In Bulgaria non c'è Uber.", fonti: ["vs", "osm"] },
        { nome: "Centro storico di Bansko", gps: [41.83933, 23.48871], orari: "Sempre accessibile", nota: "Case in pietra e legno della scuola di Bansko; si gira in un'ora.", fonti: ["osm"] },
        { nome: "Chiesa della Santa Trinità", gps: [41.83539, 23.48706], biglietto: "Ingresso libero", nota: "Spalle e ginocchia coperte.", fonti: ["osm"] },
        { nome: "Casa-museo Nikola Vaptsarov", gps: [41.8375, 23.4888], nota: "La casa del poeta, in piazza. Orari e prezzo 2026 non verificati.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Mehana del centro vecchio", cosa: "Kapama in pentola di coccio, banitsa, shopska salata e rakia. Nel viaggio 15-20 € a testa a cena", stato: "usato", avviso: "Nome del locale non annotato.", fonti: [] },
      ],
      dormire: "Hotel a pochi minuti a piedi dalla stazione della gondola; il nome non lo ricordo. Alternative citate nel viaggio: Hotel Dumanov e La Vien Guest House (economici), Hotel Ida e MPM Hotel Sport (fascia media), Kempinski Hotel Grand Arena, di fronte alla gondola, e Premier Luxury Mountain Resort (fascia alta).",
      nota: "Dal 15 novembre al 1° marzo le gomme invernali sono obbligatorie; con neve e ghiaccio servono le catene, e con le catene si va al massimo a 50 km/h. Viaggia con la luce: l'ultimo tratto verso Bansko può essere innevato. Chiedi al banco se l'auto ha la vignetta.",
    },
    {
      numero: 2,
      fino: 4,
      titolo: "Sci a Bansko",
      paginaSito: "/esperienze/bulgaria/sci-bansko",
      racconto:
        "Tre giornate piene sulle piste di Bansko: la gondola da 990 a 1.660 metri, le tre zone di Banderishka Polyana, Chalin Valog e Shiligarnika e il Todorka in cima. Il comprensorio è onesto ma senza pretese, con impianti moderni e poche code. Mi ricordo la statua di Batman sulle piste, carina. Mangiare nelle baite in quota non è economico: prezzi da Alpi. La discesa lunga fino al paese, illuminata una sera a settimana, è stata il momento più bello sulla neve.",
      tratte: [],
      senzaStrada: "Tre giorni senza auto: dall'hotel si va a piedi alla gondola, che parte dal paese.",
      luoghi: [
        { nome: "Bansko Ski Zone, stazione a valle della gondola", gps: [41.82709, 23.4775], orari: "Stagione dal 1° dicembre 2026 all'11 aprile 2027 secondo il listino; l'apertura annunciata è il 3 dicembre 2026. Gondola 8:30-17", biglietto: "Skipass adulti 1 giorno 45 € (2026/27); gondola andata e ritorno per i pedoni 28 €; stagionale 870 €", telefono: "+359 749 84480 · +359 749 88942", web: "banskoski.com", nota: "I prezzi in promozione dichiarati dalla stazione valgono fino al 10 dicembre 2026, ai negozi MAXSPORT e agli sportelli Ulen alla gondola. Nell'alta stagione la coda si fa al mattino: arriva presto.", fonti: ["bansko-prezzi", "bansko-home", "osm"] },
        { nome: "Todorka", gps: [41.75274, 23.43179], nota: "La cima del comprensorio, oltre i 2.500 metri, con la pista nera più impegnativa. Vista sui Pirin.", fonti: ["osm"] },
        { nome: "Discesa illuminata fino al paese", nota: "Circa 7,5 km dalla zona alta fino a Bansko; lo sci notturno è una sera a settimana. Giorno e orari 2026/27 da chiedere alla stazione.", fonti: [] },
        { nome: "Noleggio attrezzatura", nota: "Tanti negozi in paese, a prezzi più bassi che sulle Alpi. Conviene provare scarponi e sci la sera prima.", fonti: [] },
      ],
      mangiare: [
        { nome: "Sopranos e Happy End Bar", cosa: "Après-ski alla base della gondola", stato: "non-provato", fonti: [] },
        { nome: "Mehane del centro vecchio", cosa: "Cene a prezzi bassi, spesso con musica dal vivo; fuori dal centro turistico si spende meno", stato: "usato", fonti: [] },
      ],
      dormire: "Lo stesso hotel vicino alla gondola.",
      costiNoti: ["Nel viaggio lo skipass giornaliero era sui 35-40 €, comprato online con lo sconto; birra al rifugio circa 1,50-2 €"],
    },
    {
      numero: 5,
      titolo: "Il Monastero di Rila",
      paginaSito: "/destinazioni/bulgaria/monastero-rila",
      racconto:
        "La giornata era per il Monastero di Rila, il più grande della Bulgaria, patrimonio UNESCO: una deviazione sulla strada del rientro verso Sofia. Dentro le mura di pietra c'è la Chiesa della Natività, a cinque cupole, coperta di affreschi coloratissimi. Dopo le giornate sulla neve è stato il colpo di scena del viaggio, e probabilmente il ricordo più forte.",
      tratte: [
        { da: "Bansko", a: "Monastero di Rila", km: 95, minuti: 107, nelMioViaggio: "circa 2 ore" },
        { da: "Monastero di Rila", a: "Sofia, Chiesa di Boyana", km: 115, minuti: 110, nelMioViaggio: "circa 2 ore" },
      ],
      luoghi: [
        { nome: "Complesso del Monastero di Rila", gps: [42.13331, 23.34012], biglietto: "Complesso e chiesa gratuiti", web: "rilskimanastir.org", nota: "Spalle e ginocchia coperte in chiesa; niente foto né video dentro gli edifici religiosi. Fuori dalle mura ristoranti e bancarelle per il pranzo.", fonti: ["rila", "osm"] },
        { nome: "Chiesa della Natività della Vergine", gps: [42.13339, 23.34018], orari: "Lunedì-giovedì 6:30-18, venerdì-domenica 6:30-18:30 secondo la scheda del sito", biglietto: "Gratuita", fonti: ["osm"] },
        { nome: "Museo di Storia Ecclesiastica e Croce di Rafail", gps: [42.13334, 23.34072], biglietto: "5 € adulti (2026)", nota: "Manoscritti, icone e la croce di legno intagliata con oltre 1.500 figure.", fonti: ["rila-museo", "osm"] },
        { nome: "Torre di Hrelyo", gps: [42.1336, 23.34021], biglietto: "3 € adulti secondo la scheda del sito", nota: "La torre del Trecento al centro del cortile, la parte più antica del complesso.", fonti: ["osm"] },
      ],
      mangiare: [
        { nome: "Ristoranti fuori dalle mura del monastero", cosa: "Pranzo veloce prima di ripartire", stato: "non-provato", fonti: [] },
      ],
      dormire: "Dopo il monastero siamo tornati a Sofia e abbiamo dormito una notte in centro; il nome dell'hotel non lo ricordo. Il centro è comodo per il giro a piedi del giorno dopo, e l'aeroporto è a circa 10 km.",
      nota: "Per il monastero si lascia l'autostrada Struma all'altezza di Kocherinovo. La strada nella valle di Rila d'inverno può essere ghiacciata: parti presto e arriva a Sofia con la luce.",
      costiNoti: ["Museo di Storia Ecclesiastica: 5 € (2026)"],
    },
    {
      numero: 6,
      titolo: "Sofia e rientro",
      paginaSito: "/destinazioni/bulgaria/monastero-rila",
      racconto:
        "Ultimo tratto verso Sofia e riconsegna dell'auto in aeroporto. Con il volo nel pomeriggio, la mattina basta per il centro: la cattedrale di Aleksandr Nevskij con le cupole dorate, la rotonda di San Giorgio nel cortile tra i palazzi del governo e i resti romani di Serdica nel sottopassaggio della metro. Prima di entrare in città, da sud, c'è la Chiesa di Boyana.",
      tratte: [
        { da: "Chiesa di Boyana", a: "Cattedrale Aleksandr Nevskij", km: 9, minuti: 13 },
        { da: "Centro di Sofia", a: "Aeroporto di Sofia", km: 11, minuti: 13 },
      ],
      luoghi: [
        { nome: "Chiesa di Boyana", gps: [42.6447, 23.2665], orari: "Indicativamente 9-17:30 d'inverno, 9:30-18 d'estate", nota: "Patrimonio UNESCO, affreschi del 1259. Si entra a piccoli gruppi per pochi minuti: nei giorni pieni si aspetta. Foto vietate dentro. Prezzo in euro 2026 non verificato.", fonti: ["nim", "osm"] },
        { nome: "Cattedrale Aleksandr Nevskij", gps: [42.6959, 23.3328], biglietto: "Ingresso libero alla chiesa", nota: "Spalle e ginocchia coperte.", fonti: ["osm"] },
        { nome: "Rotonda di San Giorgio e Serdica", gps: [42.6969, 23.3229], nota: "La rotonda è nel cortile dietro l'hotel Sofia Balkan; i resti di Serdica sono nel sottopassaggio della metro Serdika.", fonti: ["osm"] },
        { nome: "Metro di Sofia", biglietto: "Corsa singola 0,80 €; pagabile anche con carta contactless ai tornelli", web: "metropolitan.bg", nota: "La linea M4 collega il Terminal 2 al centro (Serdika) in circa 20 minuti. Dal Terminal 1 navetta gratuita per il T2.", fonti: ["metro"] },
      ],
      mangiare: [],
      dormire: "Nessuna notte: giorno di partenza.",
      nota: "Prima di riconsegnare l'auto fai il pieno e fotografala, come al ritiro. In aeroporto almeno due ore prima del volo.",
    },
  ],
  mappa: {
    percorso: ["Sofia", "Bansko", "Todorka"],
    ritorno: ["Bansko", "Monastero di Rila", "Boyana", "Sofia"],
    legenda: "Linea piena: da Sofia a Bansko lungo la Struma e le piste fino al Todorka. Tratteggio: il rientro con la deviazione al Monastero di Rila.",
    notaTempi: "Tempi stimati senza traffico (OSRM su OpenStreetMap). Con neve, catene o camion sulla Struma conta molto di più; la strada di Rila d'inverno è lenta.",
    notaTempiFonti: ["osrm"],
    scalaKm: 25,
  },
  primaDiPartire: [
    {
      titolo: "Documenti e ingresso",
      righe: [
        { voce: "Documento", valore: "Carta d'identità valida per l'espatrio o passaporto. Bulgaria nell'UE e in Schengen a pieno titolo dal 1° gennaio 2025.", fonti: ["vs"] },
        { voce: "Carta d'identità in buono stato", valore: "La polizia di frontiera bulgara ha respinto italiani con carte rovinate o rinnovate con il certificato del Comune. Porta una CIE integra o il passaporto. Patente e tessera AT non valgono come documento.", fonti: ["vs"] },
        { voce: "Due documenti", valore: "Viaggiare Sicuri consiglia di portarne due e di tenerli separati: in caso di furto l'ambasciata rilascia un documento d'emergenza, ma nei festivi solo per casi gravi.", fonti: ["vs"] },
        { voce: "EES ed ETIAS", valore: "L'EES registra solo i cittadini extra-UE; ETIAS non è ancora attivo. Per gli italiani non cambia nulla." },
        { voce: "Dove Siamo nel Mondo", valore: "Registra il viaggio sul sito della Farnesina o con l'app Viaggiare Sicuri.", fonti: ["vs", "dsnm"] },
      ],
    },
    {
      titolo: "Salute e assicurazione",
      righe: [
        { voce: "Tessera sanitaria", valore: "Vale la TEAM. L'assistenza è nel complesso soddisfacente; una polizza con spese mediche e rimpatrio è consigliata.", fonti: ["vs"] },
        { voce: "Sci", valore: "Per gli infortuni sulle piste aggiungi una copertura per gli sport invernali, con soccorso e rientro." },
        { voce: "Vaccini", valore: "Nessuno obbligatorio.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Soldi",
      righe: [
        { voce: "Valuta", valore: "Euro dal 1° gennaio 2026; dal 1° febbraio 2026 il lev non circola più. Fino a fine 2026 i prezzi sono esposti in euro e in lev (1 € = 1,95583 lev).", fonti: ["vs"] },
        { voce: "Carte", valore: "Accettate in hotel, impianti e ristoranti del centro. Viaggiare Sicuri consiglia di usarle solo nei posti più grandi e di attivare gli SMS. Per le mehane fuori centro e i piccoli negozi, contanti.", fonti: ["vs"] },
        { voce: "Cambio", valore: "Con l'euro non serve cambiare. Diffida di chi propone cambi per strada.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Guidare d'inverno",
      righe: [
        { voce: "Patente", valore: "Basta la patente italiana; vale l'assicurazione italiana.", fonti: ["vs"] },
        { voce: "Gomme e catene", valore: "Gomme invernali obbligatorie dal 15 novembre al 1° marzo. Con neve e ghiaccio catene obbligatorie, e con le catene massimo 50 km/h.", fonti: ["vs"] },
        { voce: "Vignetta", valore: "Elettronica, su vinetki.bg: 4,09 € al giorno, 5,11 € il weekend, 7,67 € la settimana, 15,34 € il mese. Le auto a noleggio di solito ce l'hanno: chiedilo al ritiro.", fonti: ["vs"] },
        { voce: "Luci e dotazioni", valore: "Anabbaglianti sempre accesi; a bordo triangolo, estintore, kit di pronto soccorso e gilet riflettente.", fonti: ["vs"] },
        { voce: "Alcol", valore: "Limite 0,5 g/l; guidare ubriachi è reato.", fonti: ["vs"] },
        { voce: "Sicurezza stradale", valore: "La Bulgaria è seconda nell'UE per morti sulla strada: 74 per milione di abitanti nel 2024, contro una media di 44. Evita i lunghi tratti di notte.", fonti: ["eurostat", "vs"] },
        { voce: "Polizia", valore: "Fermati solo da agenti in divisa e auto riconoscibili; per le multe chiedi la ricevuta.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Da Sofia a Bansko senza auto",
      righe: [
        { voce: "Transfer", valore: "Condiviso circa 15-30 € a persona, privato 80-90 € per l'auto, 2 ore e mezza - 3 ore. Nei weekend di alta stagione i posti finiscono: prenota prima." },
        { voce: "Bus", valore: "Circa 20-22 €, ma serve passare dalla stazione centrale di Sofia: 3-5 ore in tutto, scomodo con gli sci." },
        { voce: "Treno e minibus", valore: "Treno fino a Blagoevgrad e minibus per Bansko: lento." },
      ],
    },
    {
      titolo: "Telefono, corrente, ora",
      righe: [
        { voce: "Roaming", valore: "La Bulgaria è nel roaming UE. Rete 4G/5G con A1, Vivacom e Yettel; una SIM locale richiede un documento.", fonti: ["vs"] },
        { voce: "Fuso", valore: "Un'ora avanti rispetto all'Italia tutto l'anno (UTC+2 d'inverno, UTC+3 con l'ora legale, che nel 2027 va dal 28 marzo al 31 ottobre).", fonti: ["vs"] },
        { voce: "Prese", valore: "230 V, prese C e F come in Italia; per le spine italiane grandi serve un adattatore." },
        { voce: "Prefissi", valore: "Dall'Italia 00359; dalla Bulgaria per l'Italia 0039.", fonti: ["vs"] },
      ],
    },
    {
      titolo: "Clima e periodo",
      righe: [
        { voce: "Inverno", valore: "Continentale e rigido: a gennaio e febbraio si può scendere a -10/-15 °C.", fonti: ["vs"] },
        { voce: "Stagione sciistica", valore: "A Bansko dal 1° dicembre 2026 all'11 aprile 2027 (apertura annunciata il 3 dicembre). Gran parte delle piste ha l'innevamento artificiale.", fonti: ["bansko-prezzi", "bansko-home"] },
        { voce: "Fuori stagione", valore: "D'estate la stessa zona è base per il trekking nel Parco del Pirin." },
      ],
    },
    {
      titolo: "Sicurezza e galateo",
      righe: [
        { voce: "Microcriminalità", valore: "Scippi e furti di documenti soprattutto a Sofia: tieni d'occhio borse e telefoni.", fonti: ["vs"] },
        { voce: "Auto", valore: "Parcheggia in posti visibili o custoditi e non lasciare niente in vista.", fonti: ["vs"] },
        { voce: "Taxi", valore: "Controlla la tariffa esposta sul vetro e il tesserino del tassista.", fonti: ["vs"] },
        { voce: "Droghe", valore: "Nessuna distinzione tra droghe leggere e pesanti: pene detentive anche per il possesso.", fonti: ["vs"] },
        { voce: "Sì e no", valore: "Molti bulgari scuotono la testa per dire sì e la annuiscono per dire no: nel dubbio chiedi a voce." },
        { voce: "Monasteri e chiese", valore: "Spalle e ginocchia coperte, niente foto all'interno, silenzio durante le funzioni." },
      ],
    },
    {
      titolo: "Con qualche giorno in più",
      righe: [
        { voce: "Sette Laghi di Rila", valore: "D'estate, dal rifugio raggiungibile in seggiovia da Panichishte." },
        { voce: "Banya", valore: "Il paese delle sorgenti calde a pochi chilometri da Bansko, per un bagno dopo lo sci." },
        { voce: "Plovdiv", valore: "La città con il teatro romano, a circa due ore da Sofia." },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: "Emergenze, numero unico", valore: "112, anche in inglese", fonti: ["vs"] },
      { voce: "Polizia · Ambulanza · Pompieri", valore: "166 · 150 · 160", fonti: ["vs"] },
      { voce: "Assistenza stradale", valore: "146 · +359 2 91146", fonti: ["vs"] },
      { voce: "Ambasciata, emergenze in italiano", valore: "+359 888 466 577 (lun-ven 18-22, festivi 8-22)", fonti: ["vs"] },
    ],
    ambasciata: [
      { nome: "Ambasciata d'Italia a Sofia", cosa: "Competente per tutto il Paese; la cancelleria consolare rilascia i documenti d'emergenza (lun-ven 9-12, mar e gio anche 15-16)", indirizzo: "Ul. Shipka 2, 1000 Sofia", telefono: "+359 2 921 7300 · emergenze +359 888 466 577 · ambasciata.sofia@esteri.it · ambsofia.consolare@esteri.it", web: "ambsofia.esteri.it", stato: "ufficiale", fonti: ["vs"] },
      { nome: "Consolato onorario a Plovdiv", cosa: "Lun-ven 9-13", indirizzo: "Ul. Petko Karavelov 26, Business Center Evropa, piano 2, 4000 Plovdiv", telefono: "+359 32 265 266 · plovdiv.onorario@esteri.it", stato: "ufficiale", fonti: ["vs"] },
    ],
    ospedali: [
      { nome: "UMBALSM N. I. Pirogov", cosa: "Sofia, il principale ospedale d'urgenza del Paese, aperto 24 ore", indirizzo: "Bul. General Totleben 21, 1606 Sofia", telefono: "+359 2 915 4411 (urgenze)", stato: "ufficiale", fonti: ["vs", "pirogov"] },
      { nome: "Acibadem City Clinic", cosa: "Sofia, ospedale privato", telefono: "+359 2 403 4000", stato: "ufficiale", fonti: ["vs"] },
      { nome: "MBAL Dr. Asen Velev, Razlog", cosa: "L'ospedale più vicino a Bansko, a circa 6 km", indirizzo: "Razlog", stato: "ufficiale", avviso: "Indirizzo e telefono non verificati: per urgenze chiama il 112.", fonti: ["razlog"] },
    ],
  },
  contatti: [
    {
      gruppo: "Neve e strade",
      voci: [
        { nome: "Bansko Ski Zone", cosa: "Skipass, orari degli impianti, piste aperte", telefono: "+359 749 84480 · +359 749 88942", web: "banskoski.com", stato: "ufficiale", fonti: ["bansko-prezzi", "bansko-home"] },
        { nome: "Vignette elettroniche", cosa: "Acquisto e verifica della vignetta", web: "vinetki.bg", stato: "ufficiale", fonti: ["vs"] },
        { nome: "Aeroporto di Sofia", cosa: "Voli, terminal, informazioni", telefono: "+359 2 937 2211 (partenze) · +359 2 937 2212 (arrivi)", web: "sofia-airport.eu", stato: "ufficiale", fonti: ["vs"] },
      ],
    },
    {
      gruppo: "Visite",
      voci: [
        { nome: "Monastero di Rila", cosa: "Orari, musei, regole per i visitatori", web: "rilskimanastir.org", stato: "ufficiale", fonti: ["rila"] },
        { nome: "Museo Nazionale di Storia", cosa: "Gestisce la Chiesa di Boyana", web: "historymuseum.org", stato: "ufficiale", fonti: ["nim"] },
        { nome: "Transfer Sofia-Bansko", cosa: "Traventuria, Bansko Shuttle, Welcome Pickups citati nel viaggio come alternative all'auto", stato: "non-provato", avviso: "Prezzi e contatti da verificare al momento della prenotazione.", fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: "Volo Italia-Sofia" },
      { voce: "Auto a noleggio con gomme invernali e vignetta", nota: "prezzo non annotato" },
      { voce: "Carburante Sofia-Bansko-Rila-Sofia", nota: "circa 380 km" },
      { voce: "Skipass 1 giorno 2026/27", costo: "45 €", nota: "nel viaggio 35-40 €" },
      { voce: "Skipass, tre giorni", costo: "circa 135 €", nota: "a prezzo giornaliero; listino plurigiornaliero da chiedere" },
      { voce: "Noleggio sci e scarponi", nota: "nei negozi del paese, prezzo non annotato" },
      { voce: "Cena in mehana", costo: "15-20 € a testa", nota: "nel viaggio" },
      { voce: "Birra al rifugio", costo: "1,50-2 €", nota: "nel viaggio" },
      { voce: "Museo di Rila", costo: "5 €" },
      { voce: "Metro di Sofia, corsa singola", costo: "0,80 €" },
      { voce: "Transfer condiviso Sofia-Bansko (alternativa)", costo: "15-30 € a persona" },
      { voce: "Hotel, 5 notti" },
    ],
    nota: "Prezzi 2026 dai siti ufficiali dove indicato; le altre cifre sono quelle del viaggio. Le baite in quota hanno prezzi da Alpi.",
    cambio: "In Bulgaria si paga in euro dal 1° gennaio 2026. Per i vecchi prezzi in lev: 1 € = 1,95583 lev (cambio fisso).",
    cambioFonti: ["vs"],
  },
  valigia: [
    { gruppo: "Documenti", voci: ["Carta d'identità integra o passaporto (meglio entrambi, separati)", "Patente italiana", "Carta di credito per la cauzione dell'auto", "TEAM e polizza con copertura sci", "Questa guida"] },
    { gruppo: "Neve", voci: ["Giacca e pantaloni da sci", "Strati termici e pile", "Guanti, berretto, scaldacollo", "Maschera e occhiali da sole", "Casco, se non lo noleggi", "Crema solare alta e burrocacao"] },
    { gruppo: "Sera e monastero", voci: ["Un cambio più elegante per le serate in paese", "Pantaloni lunghi e maglia che copre le spalle per Rila", "Scarpe da neve con suola che tiene"] },
    { gruppo: "In auto", voci: ["Raschietto per il ghiaccio", "Mappe offline", "Caricabatterie da auto", "Adattatore per prese C/F"] },
  ],
  lingua: {
    nome: "Bulgaro, in alfabeto cirillico",
    pronuncia: "Qui il bulgaro è traslitterato all'italiana: «sc» come in scena, «ž» come la j francese, «h» aspirata, «ă» (ъ) una vocale sorda. La vocale accentata è segnata. Riconoscere qualche lettera aiuta con i cartelli: Банско = Bansko, София = Sofia.",
  },
  frasario: [
    {
      gruppo: "Saluti e cortesia",
      frasi: [
        { it: "Buongiorno, salve", loc: "zdravèite", scritto: "Здравейте" },
        { it: "Ciao", loc: "zdràvei", scritto: "Здравей" },
        { it: "Grazie", loc: "blagodarià", scritto: "Благодаря" },
        { it: "Per favore, prego", loc: "mòlia", scritto: "Моля" },
        { it: "Mi scusi", loc: "izvinète", scritto: "Извинете" },
        { it: "Sì · No", loc: "da · ne", scritto: "Да · Не", nota: "attenzione ai gesti della testa" },
        { it: "Arrivederci", loc: "doviždàne", scritto: "Довиждане" },
      ],
    },
    {
      gruppo: "In viaggio e sulla neve",
      frasi: [
        { it: "Dov'è…?", loc: "kădè e…?", scritto: "Къде е…?" },
        { it: "Quanto costa?", loc: "kòlko strùva?", scritto: "Колко струва?" },
        { it: "Accettate la carta?", loc: "prièmate li kàrti?", scritto: "Приемате ли карти?" },
        { it: "Uno skipass per un giorno", loc: "edna kàrta za edìn den", scritto: "Една карта за един ден" },
        { it: "Dov'è la gondola?", loc: "kădè e kabìnkovijat lift?", scritto: "Къде е кабинковият лифт?" },
        { it: "La strada è aperta?", loc: "pătjat otvòren li e?", scritto: "Пътят отворен ли е?" },
        { it: "Monastero", loc: "manastìr", scritto: "манастир" },
      ],
    },
    {
      gruppo: "A tavola",
      frasi: [
        { it: "Il menù, per favore", loc: "menjuto, mòlia", scritto: "Менюто, моля" },
        { it: "Acqua · Birra", loc: "vodà · bìra", scritto: "Вода · Бира" },
        { it: "Il conto, per favore", loc: "smetkata, mòlia", scritto: "Сметката, моля" },
        { it: "Salute! (brindisi)", loc: "nazdràve!", scritto: "Наздраве!" },
        { it: "Buon appetito", loc: "dobăr apetìt", scritto: "Добър апетит" },
      ],
    },
    {
      gruppo: "Emergenze",
      frasi: [
        { it: "Aiuto!", loc: "pomòšt!", scritto: "Помощ!", nota: "š si legge sc" },
        { it: "Ho bisogno di un medico", loc: "tr'àbva mi lèkar", scritto: "Трябва ми лекар" },
        { it: "Ospedale", loc: "bòlnica", scritto: "Болница", nota: "c come z di zio" },
        { it: "Polizia", loc: "polìcija", scritto: "Полиция" },
        { it: "Mi sono fatto male", loc: "narànih se", scritto: "Нараних се" },
      ],
    },
  ],
  numeri: [
    { it: "1", loc: "ednò", scritto: "едно" },
    { it: "2", loc: "dve", scritto: "две" },
    { it: "3", loc: "tri", scritto: "три" },
    { it: "4", loc: "četìri", scritto: "четири", nota: "č come c di ciao" },
    { it: "5", loc: "pet", scritto: "пет" },
    { it: "10", loc: "dèset", scritto: "десет" },
    { it: "20", loc: "dvàdeset", scritto: "двадесет" },
    { it: "50", loc: "petdesèt", scritto: "петдесет" },
    { it: "100", loc: "sto", scritto: "сто" },
    { it: "200", loc: "dvèsta", scritto: "двеста" },
    { it: "500", loc: "pètstotin", scritto: "петстотин" },
    { it: "1000", loc: "hìliada", scritto: "хиляда" },
  ],
  pagineSito: [
    { titolo: "Il viaggio: Bulgaria on the snow", path: "/viaggi/bulgaria-bansko-rila" },
    { titolo: "Bulgaria, la scheda", path: "/destinazioni/bulgaria" },
    { titolo: "Bansko", path: "/destinazioni/bulgaria/bansko" },
    { titolo: "Il Monastero di Rila", path: "/destinazioni/bulgaria/monastero-rila" },
    { titolo: "Sciare a Bansko", path: "/esperienze/bulgaria/sci-bansko" },
    { titolo: "La discesa notturna", path: "/esperienze/bulgaria/discesa-notturna-bansko" },
  ],
  nonVerificato: [
    "Nome dell'hotel di Bansko e di quello di Sofia: Rick non li ricorda",
    "Prezzi 2026/27 degli skipass di più giorni e sconti online (il listino ufficiale riporta solo il giornaliero a 45 €)",
    "Giorno e orari 2026/27 dello sci notturno sulla discesa fino al paese",
    "Prezzo 2026 in euro della Chiesa di Boyana e orari esatti",
    "Orari della chiesa e prezzo della Torre di Hrelyo a Rila (dalla scheda del sito)",
    "Indirizzo e telefono dell'ospedale di Razlog",
    "Prezzi di transfer, bus e noleggio attrezzatura (cifre del viaggio)",
    "Dove si è dormito la notte tra il giorno 5 e il giorno 6",
  ],
  consultate: "Consultate il 2 dicembre 2026. I prezzi degli impianti escono a ridosso della stagione e il passaggio all'euro ha cambiato molti listini: guarda le fonti prima di partire.",
  fonti: [
    { id: "vs", titolo: "Viaggiare Sicuri, scheda Bulgaria (agg. 30/7/2026)", url: "https://www.viaggiaresicuri.it/find-country/country/BGR" },
    { id: "dsnm", titolo: "Farnesina, Dove Siamo nel Mondo", url: "https://www.dovesiamonelmondo.it/" },
    { id: "osm", titolo: "OpenStreetMap (coordinate)", url: "https://www.openstreetmap.org" },
    { id: "osrm", titolo: "OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)", url: "https://router.project-osrm.org" },
    { id: "eurostat", titolo: "Eurostat, morti sulla strada nell'UE nel 2024 (27/4/2026)", url: "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260427-1" },
    { id: "bansko-prezzi", titolo: "Bansko Ski Zone, prezzi 2026/27", url: "https://www.banskoski.com/en/page/prices" },
    { id: "bansko-home", titolo: "Bansko Ski Zone, apertura il 3/12/2026 e orari della gondola", url: "https://banskoski.com" },
    { id: "rila", titolo: "Santo Monastero di Rila, sito ufficiale", url: "https://rilskimanastir.org/en/" },
    { id: "rila-museo", titolo: "Monastero di Rila, Museo di Storia Ecclesiastica", url: "https://rilskimanastir.org/en/museums/tc-rkovno-istoricheski-muzei/" },
    { id: "metro", titolo: "BTA, biglietto dei trasporti di Sofia a 0,80 € dal 2026", url: "https://www.bta.bg/en/news/1013501-sofia-mayor-terziev-rules-out-public-transport-fare-hike-announces-eur-0-80-tic" },
    { id: "nim", titolo: "Museo Nazionale di Storia, prezzi e orari (Boyana)", url: "https://en.historymuseum.org/prices-and-working-time/" },
    { id: "pirogov", titolo: "Ministero della Salute bulgaro, registro: UMBALSM Pirogov", url: "https://old.mh.government.bg/media/filer_public/2023/06/14/umbalsm_n_i_pirogov_ead_-_sofiia_02062023.pdf" },
    { id: "razlog", titolo: "Fakti.bg, ospedale Dr. Asen Velev di Razlog", url: "https://fakti.bg/en/amp/bulgaria/942877-vazdushnata-lineika-kacna-v-bolnicata-v-razlog-za-da-transportira-turist-padnal-ot-terasa" },
  ],
}
