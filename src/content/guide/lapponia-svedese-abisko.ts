import type { FonteGuida, Guida } from './types'

/**
 * Guida PDF «Lapponia svedese: Capodanno sotto l'aurora». Il racconto viene da
 * src/content/viaggi/14-lapponia-svedese-abisko.md e dai pernottamenti di
 * src/content/viaggi-dati/lapponia-svedese-abisko.ts. L'itinerario è stato
 * ricostruito dai documenti dell'agenzia: in prima persona solo i ricordi
 * confermati dall'autore (Capodanno al pub, l'Aurora Sky Station, il freddo
 * fino a -25/-26 °C, gli hotel, la motoslitta e l'aurora vista la sera del Giorno 4).
 * Viaggio dal 30 dicembre 2025 al 5 gennaio 2026. Gli husky non li ha fatti:
 * restano solo come alternativa, in voce di guida (risposte del 3/12/2026).
 *
 * Fonti di Paese: Viaggiare Sicuri, scheda Svezia (agg. 11/11/2026). Prezzi
 * di Aurora Sky Station, miniera LKAB, ICEHOTEL, treni e trasporti
 * ricontrollati sul web il 2/12/2026. Distanze stradali: OSRM su
 * OpenStreetMap; coordinate: OpenStreetMap (Nominatim).
 */

const fonti: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Svezia (agg. 11/11/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/SWE' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/SEK al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=SEK' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate, via Nominatim)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  { id: 'stf-night', titolo: 'STF, Aurora Sky Station Night Visit, stagione 2026-27', url: 'https://www.swedishtouristassociation.com/activities/abisko-stf-aurora-sky-station-night-visit/' },
  { id: 'stf-dinner', titolo: 'STF, Aurora Sky Station Northern Light Dinner', url: 'https://www.swedishtouristassociation.com/activities/abisko-aurora-sky-station-northern-light-dinner/' },
  { id: 'ass', titolo: 'Aurora Sky Station, sito ufficiale (seggiovia d\'inverno)', url: 'https://auroraskystation.se/vinter/linbana-vinter/' },
  { id: 'stf-abisko', titolo: 'STF Abisko Mountain Station', url: 'https://www.swedishtouristassociation.com/facilities/stf-abisko-mountain-station/' },
  { id: 'lkab', titolo: 'Kiruna Lapland, tour della miniera LKAB', url: 'https://kirunalapland.se/en/mine-tour/' },
  { id: 'icehotel', titolo: 'ICEHOTEL, biglietti e orari', url: 'https://www.icehotel.com/tickets-opening-hours' },
  { id: 'kl-treno', titolo: 'Kiruna Lapland, in treno a Kiruna e Abisko', url: 'https://kirunalapland.se/en/travel-to-kiruna/train/' },
  { id: 'snalltaget', titolo: 'Snälltåget, treno per l\'aurora (inverno 2026-27)', url: 'https://boka.snalltaget.se/en/aurora' },
  { id: 'swedavia-bus', titolo: 'Swedavia, bus dall\'aeroporto di Kiruna', url: 'https://www.swedavia.com/kiruna/to-from/bus/' },
  { id: 'arlanda-express', titolo: 'Arlanda Express, sito ufficiale', url: 'https://www.arlandaexpress.com' },
  { id: 'hurbra', titolo: 'Hur bra, Arlanda Express: Early Bird a 199 SEK e prezzo pieno 349 SEK', url: 'https://hurbra.se/arlanda-express-early-bird-2026/' },
  { id: 'kyrka', titolo: 'Svenska kyrkan, parrocchia di Kiruna', url: 'https://www.svenskakyrkan.se/kiruna' },
  { id: 'naturum', titolo: 'Länsstyrelsen Norrbotten, naturum Abisko', url: 'https://www.lansstyrelsen.se/norrbotten/besoksmal/naturum-i-norrbottens-lan/naturum-abisko.html' },
  { id: 'parco', titolo: 'Sveriges nationalparker, parco nazionale di Abisko', url: 'https://www.sverigesnationalparker.se/en/parks/abisko-national-park/' },
  { id: 'vasa', titolo: 'Vasamuseet', url: 'https://www.vasamuseet.se' },
  { id: '1177-kiruna', titolo: '1177, Akutmottagning Kiruna sjukhus', url: 'https://www.1177.se/hitta-vard/kontaktkort/Akutmottagning-och-IVAK-Kiruna-sjukhus/' },
  { id: '1177-sg', titolo: '1177, Akutmottagningen Capio S:t Görans sjukhus', url: 'https://www.1177.se/hitta-vard/kontaktkort/Akutmottagningen-Capio-St-Gorans-Sjukhus/' },
  { id: 'transportstyrelsen', titolo: 'Transportstyrelsen, gomme invernali', url: 'https://www.transportstyrelsen.se/en/road/Vehicles/winter-tyres' },
]

export const guidaLapponiaSvedeseAbisko: Guida = {
  slug: 'lapponia-svedese-abisko',
  tripSlug: 'lapponia-svedese-abisko',
  paese: 'Svezia',
  titolo: 'Lapponia svedese, Capodanno sotto l\'aurora',
  sottotitolo: 'Sette giorni tra Stoccolma, Kiruna e Abisko: Aurora Sky Station e motoslitta. Voli, treni, prezzi della stagione 2026-27 e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Volevo un Capodanno diverso da tutti quelli passati: niente cenone, solo buio, freddo vero e la possibilità di vedere l\'aurora. L\'ho passato in coppia, in un pub famoso di Kiruna, tra il 2025 e il 2026, poi due notti ad Abisko con la seggiovia dell\'Aurora Sky Station e la motoslitta. Il termometro è arrivato a -25/-26 °C: un freddo secco, che se ti copri bene non entra nelle ossa. Il naso è un\'altra storia.',
    'Qui ci sono i voli e i treni del giro, i prezzi della stagione 2026-27 di Aurora Sky Station, miniera LKAB e ICEHOTEL, gli orari della luce, l\'ambasciata e gli ospedali, il budget in corone e un frasario di svedese.',
    'Il giro l\'ha organizzato un\'agenzia e i prezzi del preventivo non sono quelli di oggi: alcuni sono cambiati parecchio. Li ho ricontrollati a dicembre 2026. Prima di prenotare guarda sempre la fonte.',
  ],
  cosaInPiu: [
    'Una scheda per ogni tappa con voli, treni, coordinate GPS e QR',
    'Aurora Sky Station 2026-27: Night Visit, cena in quota, orari e cosa succede con il vento',
    'Treni Kiruna-Abisko: quale fermata e cosa cambia con l\'orario di dicembre 2026',
    'Chiesa di Kiruna dopo il trasloco del 2025, miniera LKAB e ICEHOTEL con i prezzi aggiornati',
    'Ambasciata a Stoccolma, vice consolato di Luleå, ospedali di Kiruna e Stoccolma',
    'Budget in corone e in euro, valigia per -25 °C, frasario di svedese',
  ],
  tappe: [
    { nome: 'Stoccolma', gps: [59.33138, 18.05804], giorno: 'G1 · G6-7', etichetta: 'destra' },
    { nome: 'Kiruna', gps: [67.84956, 20.30609], giorno: 'G2 · G5', etichetta: 'destra' },
    { nome: 'Abisko', gps: [68.35738, 18.78247], giorno: 'G3-4', etichetta: 'sinistra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Milano → Stoccolma',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'Volo serale da Milano e atterraggio a Stoccolma Arlanda in tarda serata. Abbiamo dormito al Radisson Blu Royal Viking, accanto alla stazione centrale: una notte di transito prima del volo per Kiruna del giorno dopo.',
      tratte: [
        { da: 'Milano', a: 'Stoccolma Arlanda', km: 1650, minuti: 165, mezzo: 'volo' },
        { da: 'Arlanda', a: 'Stoccolma Centrale', km: 42, minuti: 18, mezzo: 'Arlanda Express' },
      ],
      luoghi: [
        { nome: 'Arlanda Express', orari: 'Treni ogni 12-15 minuti; un biglietto vale per qualsiasi corsa', biglietto: 'Adulti 349 SEK a tratta; Early Bird 199 SEK se comprato almeno cinque giorni prima', web: 'arlandaexpress.com', nota: '18 minuti fino alla stazione centrale. Alternative più economiche e lente: il treno pendolare con il supplemento aeroporto e i bus Flygbussarna. In taxi, il prezzo è sull\'adesivo giallo del finestrino: guardalo prima di salire.', fonti: ['arlanda-express', 'hurbra'] },
        { nome: 'Radisson Blu Royal Viking', indirizzo: 'Vasagatan 1, Stoccolma, di fronte alla stazione centrale', gps: [59.33138, 18.05804], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Radisson Blu Royal Viking, Vasagatan 1, accanto alla stazione centrale (GPS 59.33138, 18.05804). Comodo per chi arriva tardi e riparte in aereo la mattina.',
      nota: 'A fine dicembre i voli per Kiruna sono pochi e pieni: la notte a Stoccolma evita di perdere la coincidenza se il volo dall\'Italia arriva in ritardo. Abbigliamento da neve nel bagaglio a mano: a Kiruna serve appena scesi.',
    },
    {
      numero: 2,
      titolo: 'Kiruna, Capodanno',
      paginaSito: '/destinazioni/svezia/kiruna',
      racconto:
        'La mattina il volo per Kiruna. Nel pomeriggio il primo giro della città: la chiesa di legno rossa e il centro, che si sposta pezzo per pezzo per l\'espansione della miniera di ferro LKAB. Il Capodanno l\'abbiamo passato in città, in un pub famoso del centro: mi sembra si chiamasse Bishops Arms. Il freddo si è fatto sentire da subito. Abbiamo dormito allo STF Malmfältens Folkhögskola.',
      tratte: [
        { da: 'Stoccolma Arlanda', a: 'Kiruna (KRN)', km: 990, minuti: 95, mezzo: 'volo interno' },
        { da: 'Aeroporto di Kiruna', a: 'Malmfältens Folkhögskola', km: 11, minuti: 13, mezzo: 'bus dei voli o taxi', nelMioViaggio: 'circa 20 minuti in bus' },
      ],
      luoghi: [
        { nome: 'Aeroporto di Kiruna (KRN)', gps: [67.82006, 20.33308], nota: 'Il bus per il centro parte in coincidenza con i voli, circa 20 minuti; biglietto a bordo con carta o contanti, o con l\'app di Länstrafiken. In aeroporto non c\'è un bancomat.', fonti: ['swedavia-bus', 'osm'] },
        { nome: 'Chiesa di Kiruna (Kiruna kyrka)', indirizzo: 'Nuovo centro di Kiruna, tra il cimitero e la nuova piazza', gps: [67.84959, 20.28885], orari: 'Interno chiuso per lavori fino alla riapertura prevista nel 2027; l\'esterno si vede sempre', biglietto: 'Gratuito', web: 'svenskakyrkan.se/kiruna', nota: 'Chiesa di legno del 1912. Il 19 e 20 agosto 2025 è stata trasportata intera per circa 5 km fino al nuovo centro. Chi ci va oggi la trova lì, non dove la vedeva chi è passato prima.', fonti: ['kyrka', 'osm'] },
        { nome: 'Nuovo centro e municipio Kristallen', gps: [67.849, 20.30277], nota: 'Il municipio del 2018 è stato il primo edificio del nuovo centro, circa tre chilometri a est della vecchia Kiruna. Il giro a piedi tra vecchio e nuovo centro racconta il trasloco.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pub in centro a Kiruna, mi sembra il Bishops Arms', cosa: 'La sera di Capodanno', stato: 'usato', fonti: [] },
      ],
      dormire: 'STF Malmfältens Folkhögskola, nella zona di Högalid, vicino a Campingvägen (GPS 67.86149, 20.23546): sistemazione semplice in stile STF, l\'associazione escursionistica svedese.',
      nota: 'A cavallo di Natale e Capodanno a Kiruna il sole non sorge: c\'è una luce azzurra di poche ore a metà giornata, e il giro in città va fatto lì. A Capodanno molti ristoranti hanno orari ridotti o chiudono: la cena va prenotata.',
    },
    {
      numero: 3,
      titolo: 'Abisko e l\'Aurora Sky Station',
      paginaSito: '/esperienze/svezia/aurora-sky-station',
      racconto:
        'Treno da Kiruna ad Abisko, un\'ora abbondante in un paesaggio sempre più spoglio. Ci siamo sistemati allo STF Abisko Turiststation, la stazione di montagna dentro il parco nazionale, da cui parte la seggiovia dell\'Aurora Sky Station. La prima sera siamo saliti lassù, ed è stato wow: un\'esperienza difficile da spiegare a parole.',
      tratte: [
        { da: 'Kiruna', a: 'Abisko Turiststation', km: 96, minuti: 75, mezzo: 'treno', nelMioViaggio: 'un\'ora abbondante' },
      ],
      luoghi: [
        { nome: 'Treno Kiruna-Abisko', orari: 'Fino al 12 dicembre 2026 il treno SJ 98 parte da Kiruna alle 9:29 per Abisko e Narvik, il 99 torna a Kiruna alle 17:53. Da dicembre 2026 cambia l\'orario: controllalo su sj.se. Dal 19 dicembre 2026 al 10 aprile 2027 c\'è anche Snälltåget, il sabato.', nota: 'Scendi ad Abisko Turiststation, davanti alla stazione STF. Abisko Östra è il paese, circa 4 km più a est.', web: 'sj.se', fonti: ['kl-treno', 'snalltaget'] },
        { nome: 'STF Abisko Turiststation', indirizzo: 'E10, 981 07 Abisko', gps: [68.35738, 18.78247], telefono: '+46 10 190 2360 (reception)', web: 'swedishtouristassociation.com', nota: 'Qui partono la seggiovia e il Kungsleden; nel negozio si noleggia l\'attrezzatura.', fonti: ['stf-abisko', 'ass', 'osm'] },
        { nome: 'Aurora Sky Station, Night Visit', indirizzo: 'Monte Nuolja, partenza dalla STF Abisko Turiststation', gps: [68.36169, 18.72341], orari: 'Stagione 2026-27 fino al 27 marzo 2027, dalle 20:30 all\'1:00', biglietto: 'Da 1.295 SEK a persona (circa 115 €), con guida, seggiovia andata e ritorno, tuta e scarponi termici', web: 'auroraskystation.se', nota: 'Massimo 40 persone, età minima 12 anni. Va prenotata. Con vento forte la seggiovia non parte e la serata si sposta in una tenda sami (lavvu) a valle.', fonti: ['stf-night', 'osm'] },
        { nome: 'Aurora Sky Station, Northern Light Dinner', biglietto: 'Da 2.395 SEK a persona (circa 213 €)', nota: 'Cena di quattro portate in quota; posti limitati, prenotazione online con STF.', fonti: ['stf-dinner'] },
        { nome: 'Canyon dell\'Abiskojåkka', gps: [68.36389, 18.7875], biglietto: 'Libero', nota: 'A pochi minuti a piedi dalla stazione, con il Torneträsk ghiacciato sullo sfondo. D\'inverno nelle ore di luce di metà giornata, con i ramponcini.', fonti: ['parco', 'osm'] },
        { nome: 'Naturum Abisko', gps: [68.35812, 18.78489], orari: '1 dicembre-13 febbraio: martedì, giovedì e sabato 14-17', biglietto: 'Gratuito', nota: 'Il centro visite del parco, accanto alla stazione STF.', fonti: ['naturum', 'osm'] },
      ],
      mangiare: [
        { nome: 'Ristorante della STF Abisko Turiststation', cosa: 'Colazione spesso compresa nelle strutture STF', stato: 'usato', fonti: [] },
      ],
      dormire: 'STF Abisko Turiststation, due notti, dentro il parco nazionale (GPS 68.35738, 18.78247). Essenziale, con un\'atmosfera tutta sua.',
      nota: 'Abisko ha un microclima secco, il «buco blu»: le montagne intorno deviano le nuvole più spesso che nel resto della regione. In quota il vento rende il freddo più duro: strati, sottocasco, guanti doppi.',
      costiNoti: ['Seggiovia da 260 SEK', 'Night Visit da 1.295 SEK', 'Cena in quota da 2.395 SEK', 'Il pacchetto con pernottamento in quota non è più in vendita'],
    },
    {
      numero: 4,
      titolo: 'Abisko, motoslitta e aurora',
      paginaSito: '/esperienze/svezia/motoslitta-lago-ghiacciato',
      racconto:
        'Giornata piena, con la motoslitta sul lago ghiacciato del parco: l\'attività più adrenalinica del viaggio. Niente husky: abbiamo scelto la motoslitta. Quella sera l\'aurora si è fatta vedere, anche se non a lungo. Abbiamo dormito ancora allo STF Abisko Turiststation.',
      tratte: [],
      senzaStrada: 'Nessuno spostamento: le escursioni partono dalla stazione STF o dal paese, con ritiro dell\'operatore.',
      luoghi: [
        { nome: 'Motoslitta sul Torneträsk', gps: [68.367, 19.1], biglietto: 'Nel preventivo del viaggio: guidata in slitta trainata, circa 2 ore, 100-110 €; self-drive, mezza giornata, 150-250 €', nota: 'Per il self-drive serve la patente. Tuta, stivali, guanti e casco li dà l\'operatore. Chi guida risponde dei danni: chiedi franchigia e assicurazione.', fonti: [] },
        { nome: 'Husky sledding con caccia all\'aurora (alternativa, non fatto)', biglietto: '240 € a persona nel preventivo del viaggio; versioni diurne da circa 70 €', nota: 'Ritiro alla STF Abisko Turiststation: essere lì 45 minuti prima. Nella versione da passeggero si sta fermi a lungo e il freddo si sente di più.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'STF Abisko Turiststation.',
      nota: 'L\'aurora non è garantita: controlla previsioni e cielo, e se hai più sere metti l\'uscita più cara in quella con il meteo migliore. A Capodanno la motoslitta (e gli husky, se li vuoi) va prenotata prima di partire. Batterie di telefono e macchina fotografica al caldo in tasca.',
      costiNoti: ['Escursioni ad Abisko: 450-500 € a persona per i tre tour con guida (preventivo del viaggio)'],
    },
    {
      numero: 5,
      titolo: 'Abisko → Kiruna',
      paginaSito: '/destinazioni/svezia/kiruna',
      racconto:
        'Treno di ritorno verso Kiruna e notte all\'Elite Hotel Frost, con la spa: un netto cambio di passo dopo le notti essenziali della stazione di montagna.',
      tratte: [
        { da: 'Abisko Turiststation', a: 'Kiruna', km: 96, minuti: 75, mezzo: 'treno' },
        { da: 'Kiruna', a: 'Jukkasjärvi (ICEHOTEL)', km: 14, minuti: 16, mezzo: 'bus 501 o auto, facoltativo' },
      ],
      luoghi: [
        { nome: 'Miniera LKAB, tour guidato', indirizzo: 'Ritrovo al Kiruna Tourist Center, Malmvägen 9B, 15 minuti prima', biglietto: 'Adulti 590 SEK (circa 53 €), studenti e over 65 490 SEK, bambini 6-15 anni 190 SEK; transfer, guida e caffè compresi', orari: 'Tutto l\'anno, giorni e orari secondo la stagione', web: 'kirunalapland.se', nota: 'Tre ore, fino al centro visitatori a 540 metri di profondità. Età minima 6 anni e 110 cm. Posti limitati: prenota online. Non fatto in questo viaggio.', fonti: ['lkab'] },
        { nome: 'ICEHOTEL, Jukkasjärvi', gps: [67.85021, 20.59642], orari: 'Da dicembre 2026 mostra d\'arte 10-18, Icebar 11-20', biglietto: '325 SEK per gli adulti', web: 'icehotel.com', nota: 'Si paga solo con carta: niente contanti in tutta la struttura. Non fatto in questo viaggio.', fonti: ['icehotel', 'osm'] },
        { nome: 'Elite Hotel Frost, spa', indirizzo: 'Torggatan, nuovo centro di Kiruna', gps: [67.84956, 20.30609], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Elite Hotel Frost - Hotel & Spa, Torggatan, nuovo centro di Kiruna (GPS 67.84956, 20.30609), con spa interna.',
      nota: 'Con il freddo estremo un treno può essere cancellato. Restano il bus regionale, con orari diversi, o il taxi, che in quei giorni costa di più: tieni un margine nel budget dei trasporti.',
    },
    {
      numero: 6,
      fino: 7,
      titolo: 'Kiruna → Stoccolma e rientro',
      paginaSito: '/destinazioni/svezia/stoccolma',
      racconto:
        'Il volo del pomeriggio, alle 16:40, ci ha riportati a Stoccolma, di nuovo al Radisson Blu Royal Viking. Il giorno dopo il volo per Milano alle 17:35, con atterraggio in serata.',
      tratte: [
        { da: 'Elite Hotel Frost', a: 'Aeroporto di Kiruna', km: 5, minuti: 7, mezzo: 'bus dei voli o taxi' },
        { da: 'Kiruna', a: 'Stoccolma Arlanda', km: 990, minuti: 95, mezzo: 'volo interno' },
        { da: 'Arlanda', a: 'Stoccolma Centrale', km: 42, minuti: 18, mezzo: 'Arlanda Express' },
        { da: 'Stoccolma Arlanda', a: 'Milano', km: 1650, minuti: 165, mezzo: 'volo' },
      ],
      luoghi: [
        { nome: 'Gamla Stan', gps: [59.325, 18.07056], nota: 'La città vecchia, a una ventina di minuti a piedi dalla stazione. A inizio gennaio a Stoccolma il sole tramonta verso le 15: la passeggiata si fa con le luci della sera.', fonti: ['vs', 'osm'] },
        { nome: 'Vasamuseet', indirizzo: 'Galärvarvsvägen 14, Djurgården', gps: [59.32807, 18.09139], orari: 'Fuori stagione 10-17, il mercoledì fino alle 20', biglietto: '195 SEK in bassa stagione (2026)', web: 'vasamuseet.se', nota: 'La nave da guerra del 1628 recuperata dal porto. Tram 7 dal centro; un\'ora e mezza di visita.', fonti: ['vasa', 'osm'] },
        { nome: 'Stadshuset', gps: [59.3275, 18.055], nota: 'Il municipio sul lago Mälaren, a pochi minuti dalla stazione; l\'interno solo con visita guidata.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Radisson Blu Royal Viking, Vasagatan 1 (GPS 59.33138, 18.05804).',
      nota: 'La mattina del sesto giorno resta libera a Kiruna, per il nuovo centro o l\'ICEHOTEL, con margine per la neve verso l\'aeroporto. Ad Arlanda conviene essere due ore prima dei voli internazionali. Chi ha comprato attrezzatura pesante la indossa sul volo.',
    },
  ],
  mappa: {
    percorso: ['Stoccolma', 'Kiruna', 'Abisko'],
    ritorno: ['Abisko', 'Kiruna', 'Stoccolma'],
    legenda: 'Linea piena: volo Stoccolma-Kiruna e treno fino ad Abisko. Tratteggio: treno di ritorno a Kiruna e volo per Stoccolma.',
    notaTempi: 'Treni e voli con i tempi indicati dagli operatori; tratte su strada stimate senza traffico (OSRM su OpenStreetMap). Con neve e ghiaccio ci si mette di più.',
    notaTempiFonti: ['kl-treno', 'arlanda-express', 'osrm'],
    scalaKm: 200,
  },
  primaDiPartire: [
    {
      titolo: 'Documenti e ingresso',
      righe: [
        { voce: 'Documento', valore: 'Passaporto o carta d\'identità valida per l\'espatrio, in corso di validità. Nessun visto: la Svezia è nell\'UE e in Schengen.', fonti: ['vs'] },
        { voce: 'Controlli alle frontiere', valore: 'La Svezia ha reintrodotto i controlli alle frontiere: tieni con te il documento e una copia dei titoli di viaggio, anche sui voli interni.', fonti: ['vs'] },
        { voce: 'EES ed ETIAS', valore: 'L\'EES registra solo i cittadini extra-UE; l\'ETIAS non è ancora attivo. Per gli italiani non cambia nulla.' },
        { voce: 'Dogana', valore: 'Nessuna formalità valutaria per chi arriva dall\'UE.', fonti: ['vs'] },
        { voce: 'Dove Siamo nel Mondo', valore: 'Registra il viaggio sul sito della Farnesina o con l\'app Viaggiare Sicuri.', fonti: ['vs', 'dsnm'] },
      ],
    },
    {
      titolo: 'Salute e assicurazione',
      righe: [
        { voce: 'TEAM', valore: 'Con la tessera sanitaria europea si ricevono le cure pubbliche necessarie. Attese lunghe al pronto soccorso.', fonti: ['vs'] },
        { voce: 'Assicurazione', valore: 'Viaggiare Sicuri consiglia una polizza con spese mediche e rimpatrio. Al nord i soccorsi coprono grandi distanze: controlla che copra motoslitta e attività sulla neve.', fonti: ['vs'] },
        { voce: 'Vaccini', valore: 'Nessuno obbligatorio. Per l\'encefalite da zecca valuta con il medico solo se vai d\'estate in prati e boschi.', fonti: ['vs'] },
        { voce: 'Farmaci', valore: 'Molti farmaci in Svezia si vendono solo con ricetta di un medico svedese: porta da casa quelli che usi.', fonti: ['vs'] },
        { voce: 'Freddo', valore: 'Con -20/-30 °C le parti scoperte (naso, guance, dita) si congelano in fretta, soprattutto in motoslitta e in quota. Pause al caldo e niente cotone a contatto con la pelle.' },
      ],
    },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Corona svedese (SEK). Il 2 dicembre 2026 1 € valeva 11,23 SEK.', fonti: ['vs', 'cambio'] },
        { voce: 'Carte', valore: 'Si paga con carta quasi ovunque e molti locali non accettano contanti; l\'ICEHOTEL è del tutto senza contanti. Serve una carta con chip e PIN. Non serve cambiare prima di partire.', fonti: ['icehotel'] },
        { voce: 'Alcolici', valore: 'Monopolio di Stato: nei negozi Systembolaget, a partire dai 20 anni, con orari limitati. Nei locali si beve dai 18.', fonti: ['vs'] },
        { voce: 'Mance', valore: 'Non obbligatorie: si arrotonda o si lascia circa il 10% per un servizio ottimo.' },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'SIM', valore: 'Roaming UE: vale la tariffa italiana, la SIM locale non serve. Copertura buona a Kiruna e lungo la ferrovia, più incerta dentro il parco.' },
        { voce: 'Prefissi', valore: 'Dall\'Italia 0046 (senza lo 0 iniziale del numero); dalla Svezia per l\'Italia 0039.', fonti: ['vs'] },
        { voce: 'Fuso', valore: 'Stessa ora dell\'Italia tutto l\'anno, ora legale compresa (nel 2027 dal 28 marzo al 31 ottobre).', fonti: ['vs'] },
        { voce: 'Corrente', valore: '230 V, prese di tipo C e F: come in Italia, salvo le spine italiane grandi di tipo L.' },
      ],
    },
    {
      titolo: 'Trasporti',
      righe: [
        { voce: 'Arlanda-centro', valore: 'Arlanda Express in 18 minuti, 349 SEK (199 SEK Early Bird); treno pendolare e bus Flygbussarna più lenti ed economici. Taxi: prezzo sull\'adesivo giallo, guardalo prima di salire.', fonti: ['arlanda-express', 'hurbra'] },
        { voce: 'Aeroporto di Kiruna', valore: 'Bus in coincidenza con i voli, circa 20 minuti, biglietto a bordo; niente bancomat in aeroporto.', fonti: ['swedavia-bus'] },
        { voce: 'Treni del nord', valore: 'Kiruna-Abisko sulla linea per Narvik; da dicembre 2026 cambia il contratto dei treni del nord e cambiano gli orari. In inverno può capitare una cancellazione per il freddo: lascia margine prima dei voli.', fonti: ['kl-treno'] },
        { voce: 'Chi guida', valore: 'Anabbaglianti sempre accesi; gomme invernali obbligatorie dal 1° dicembre al 31 marzo con strada innevata; limite alcol 0,2 per mille.', fonti: ['vs', 'transportstyrelsen'] },
      ],
    },
    {
      titolo: 'Clima, luce e periodo',
      righe: [
        { voce: 'Temperature', valore: 'Al nord inverni lunghi con minime di -15/-20 °C, che in alcune notti scendono ancora: nel viaggio -25/-26 °C. Freddo secco.', fonti: ['vs'] },
        { voce: 'Luce', valore: 'A Stoccolma in dicembre il sole sorge verso le 8:30 e tramonta verso le 15. A Kiruna e Abisko, a cavallo di Capodanno, il sole non sorge: poche ore di luce azzurra a metà giornata.', fonti: ['vs'] },
        { voce: 'Aurora', valore: 'Si vede con il buio, da settembre a marzo. L\'Aurora Sky Station apre la sera fino al 27 marzo 2027.', fonti: ['stf-night'] },
        { voce: 'Quando andare', valore: 'Capodanno è il periodo più caro per voli e alloggi. A febbraio-marzo le probabilità di aurora restano alte, i prezzi scendono e c\'è più luce.' },
      ],
    },
    {
      titolo: 'Sicurezza e regole',
      righe: [
        { voce: 'Criminalità', valore: 'Bassa nel nord. A Stoccolma attenzione ai borseggi su mezzi e locali; episodi di violenza tra bande nelle periferie delle grandi città, lontano dai luoghi turistici.', fonti: ['vs'] },
        { voce: 'Terrorismo', valore: 'Allerta al livello 3 su 5; vietate le borse ai grandi eventi sportivi e ai concerti.', fonti: ['vs'] },
        { voce: 'Polizia', valore: 'Molto ferma anche su ubriachezza molesta e schiamazzi: il fermo può durare fino a 72 ore. Vietato lo spray al peperoncino.', fonti: ['vs'] },
        { voce: 'Remoto', valore: 'Il nord è poco abitato e molto freddo: i soccorsi possono metterci tempo. Fuori dalle attività guidate, di sera non allontanarti da solo.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Galateo',
      righe: [
        { voce: 'Scarpe', valore: 'Nelle case e in molte strutture STF ci si toglie le scarpe all\'ingresso.' },
        { voce: 'Aurora', valore: 'Niente torce e fari puntati verso chi fotografa; flash spento.' },
        { voce: 'Cani da slitta', valore: 'Si seguono le istruzioni del musher: niente cibo ai cani e niente carezze senza permesso.' },
        { voce: 'Code', valore: 'In molti uffici e negozi si prende il numero (nummerlapp) e si aspetta il turno.' },
      ],
    },
    {
      titolo: 'Con qualche giorno in più',
      righe: [
        { voce: 'Una notte in più ad Abisko', valore: 'Tre sere invece di due alzano le probabilità di aurora con il cielo giusto.' },
        { voce: 'ICEHOTEL e Jukkasjärvi', valore: 'Mezza giornata da Kiruna con il bus 501: hotel di ghiaccio, chiesa del Settecento e museo sami.', fonti: ['icehotel'] },
        { voce: 'Narvik', valore: 'In treno da Abisko sulla stessa linea, poco più di un\'ora: dal lago ghiacciato ai fiordi norvegesi.', fonti: ['kl-treno'] },
        { voce: 'Febbraio-marzo', valore: 'Stesso itinerario, prezzi molto più bassi e giornate più lunghe.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergenze (ambulanza, polizia, vigili del fuoco, soccorso in montagna)', valore: '112', fonti: ['vs'] },
      { voce: 'Polizia, casi non urgenti', valore: '114 14', fonti: ['vs'] },
      { voce: 'Consulenza sanitaria (infermiere al telefono)', valore: '1177', fonti: ['1177-kiruna'] },
      { voce: 'Soccorso stradale', valore: '020-912912', fonti: ['vs'] },
      { voce: 'Ambasciata, cellulare d\'emergenza', valore: '+46 70 317 7132 (feriali dalla chiusura alle 22, festivi 8-22)', fonti: ['vs'] },
    ],
    ambasciata: [
      { nome: 'Ambasciata d\'Italia a Stoccolma', cosa: 'Competente per tutta la Svezia; riceve su appuntamento, lunedì-venerdì 9-16', indirizzo: 'Djurgårdsvägen 174, 115 21 Stoccolma (cancelleria consolare al 176)', telefono: '+46 8 5456 7100 · info.stockholm@esteri.it · stoccolma.consolare@esteri.it', web: 'ambstoccolma.esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Vice consolato onorario a Luleå', cosa: 'La sede italiana più vicina a Kiruna e Abisko; riceve solo su appuntamento', indirizzo: 'Stormvägen 293, 976 34 Luleå', telefono: '+46 70 370 50 35 · lulea.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Kiruna sjukhus, pronto soccorso', cosa: 'Ospedale pubblico di Kiruna, il più vicino anche ad Abisko', indirizzo: 'Thulegatan 29, 981 31 Kiruna', web: '1177.se', stato: 'ufficiale', avviso: 'Numero diretto non pubblicato: per i casi non gravi chiama prima il 1177.', fonti: ['1177-kiruna'] },
      { nome: 'Capio S:t Görans sjukhus, pronto soccorso', cosa: 'Stoccolma, il pronto soccorso più vicino al centro (adulti; niente bambini, ginecologia e otorino)', indirizzo: 'Sankt Göransgatan 139, Stoccolma', telefono: '+46 8 5870 2800', web: '1177.se', stato: 'ufficiale', fonti: ['1177-sg'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Strutture e attività',
      voci: [
        { nome: 'STF Abisko Turiststation e Aurora Sky Station', cosa: 'Alloggio, seggiovia, Night Visit e cena in quota', telefono: '+46 10 190 2360', web: 'auroraskystation.se', stato: 'usato', fonti: ['ass', 'stf-abisko'] },
        { nome: 'STF Malmfältens Folkhögskola', cosa: 'Alloggio a Kiruna, prima notte', stato: 'usato', fonti: [] },
        { nome: 'Elite Hotel Frost', cosa: 'Hotel con spa a Kiruna, seconda notte', stato: 'usato', fonti: [] },
        { nome: 'Radisson Blu Royal Viking', cosa: 'Hotel di transito a Stoccolma', stato: 'usato', fonti: [] },
        { nome: 'Kiruna Lapland', cosa: 'Ufficio turistico: tour della miniera LKAB e informazioni sui trasporti', indirizzo: 'Malmvägen 9B, Kiruna', web: 'kirunalapland.se', stato: 'ufficiale', fonti: ['lkab'] },
        { nome: 'ICEHOTEL', cosa: 'Visita di giorno o pernottamento a Jukkasjärvi', web: 'icehotel.com', stato: 'non-provato', fonti: ['icehotel'] },
      ],
    },
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Arlanda Express', cosa: 'Treno Arlanda-Stoccolma Centrale', web: 'arlandaexpress.com', stato: 'ufficiale', fonti: ['arlanda-express'] },
        { nome: 'SJ', cosa: 'Treni Kiruna-Abisko-Narvik', web: 'sj.se', stato: 'usato', fonti: ['kl-treno'] },
        { nome: 'Länstrafiken Norrbotten', cosa: 'Bus regionali (aeroporto di Kiruna, linea 501 per Jukkasjärvi, alternativa al treno per Abisko)', web: 'ltnbd.se', stato: 'ufficiale', fonti: ['swedavia-bus'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Voli Milano-Stoccolma-Kiruna A/R', costo: '600-645 €', nota: 'preventivo del viaggio, a Capodanno' },
      { voce: 'Alloggi, 6 notti', costo: '400-600 €', nota: 'preventivo del viaggio' },
      { voce: 'Arlanda Express', costo: '349 SEK a tratta', nota: 'circa 31 €; 199 SEK con Early Bird' },
      { voce: 'Treno Kiruna-Abisko A/R e transfer aeroporto', costo: 'circa 80 €', nota: 'preventivo del viaggio' },
      { voce: 'Aurora Sky Station, solo seggiovia', costo: 'da 260 SEK', nota: 'circa 23 €' },
      { voce: 'Aurora Sky Station Night Visit', costo: 'da 1.295 SEK', nota: 'circa 115 €, stagione 2026-27' },
      { voce: 'Cena in quota', costo: 'da 2.395 SEK', nota: 'circa 213 €' },
      { voce: 'Motoslitta guidata, 2 ore', costo: '100-110 €', nota: 'preventivo del viaggio' },
      { voce: 'Husky serale con caccia all\'aurora', costo: '240 €', nota: 'alternativa alla motoslitta, non fatta; preventivo del viaggio' },
      { voce: 'Miniera LKAB', costo: '590 SEK', nota: 'circa 53 €, facoltativa' },
      { voce: 'ICEHOTEL, visita di giorno', costo: '325 SEK', nota: 'circa 29 €' },
      { voce: 'Pasti', costo: '10-15 € al giorno le colazioni, 30-50 € a pasto', nota: 'colazione spesso compresa nelle STF' },
      { voce: 'Totale indicativo a persona', costo: '1.500-1.800 €', nota: 'preventivo dell\'agenzia, senza la spesa reale sul posto' },
    ],
    nota: 'Le cifre in euro senza fonte sono quelle del preventivo dell\'agenzia, preparato per il viaggio: alcune tariffe nel frattempo sono cambiate. Si paga quasi tutto con carta.',
    cambio: 'Cambio di riferimento: 1 € = 11,23 SEK (BCE, 2/12/2026). Per 100 SEK conta circa 8,90 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità o passaporto', 'Tessera sanitaria europea (TEAM)', 'Polizza con spese mediche e attività sulla neve', 'Patente, per la motoslitta self-drive', 'Carta con chip e PIN, più una di riserva', 'Prenotazioni di Night Visit, motoslitta e husky', 'Questa guida'] },
    { gruppo: 'A strati per -25 °C', voci: ['Intimo termico in lana merino, due cambi', 'Pile o piumino leggero come strato intermedio', 'Giacca e pantaloni antivento imbottiti', 'Sottocasco o passamontagna e scaldacollo', 'Guanti doppi: sottoguanti e moffole', 'Calze di lana alte, più paia', 'Scarponi invernali con suola grippante', 'Ramponcini da scarpa per i sentieri ghiacciati'] },
    { gruppo: 'Aurora e foto', voci: ['Treppiede leggero', 'Batterie di riserva da tenere in tasca', 'Power bank', 'Lampada frontale con luce rossa', 'Scaldamani usa e getta'] },
    { gruppo: 'Varie', voci: ['Crema grassa per viso e labbra', 'Borraccia termica', 'Costume per la spa dell\'Elite Hotel Frost e la sauna', 'Farmaci personali, con la ricetta'] },
  ],
  lingua: {
    nome: 'Svedese, con la pronuncia all\'italiana',
    pronuncia: 'La trascrizione si legge come l\'italiano. «å» è una o aperta, «ä» una è, «ö» una eu come nel francese «peur». «sj», «skj» e «stj» suonano come una sc soffiata; «tj» e «k» davanti a e, i, y, ä, ö come la «c» di cena. Quasi tutti parlano inglese.',
  },
  frasario: [
    {
      gruppo: 'Saluti e cortesia',
      frasi: [
        { it: 'Ciao, salve', loc: 'hèi', scritto: 'hej' },
        { it: 'Buongiorno', loc: 'go-mò-ron', scritto: 'god morgon', nota: 'solo la mattina; per il resto basta hej' },
        { it: 'Grazie', loc: 'tak', scritto: 'tack' },
        { it: 'Grazie mille', loc: 'tak sò mü-ke', scritto: 'tack så mycket' },
        { it: 'Per favore', loc: 'snèl-la', scritto: 'snälla', nota: 'spesso si dice solo tack, anche chiedendo' },
        { it: 'Mi scusi', loc: 'ur-scèk-ta', scritto: 'ursäkta' },
        { it: 'Arrivederci', loc: 'hèi dò', scritto: 'hej då' },
        { it: 'Buon anno!', loc: 'got nüt òr', scritto: 'gott nytt år!' },
      ],
    },
    {
      gruppo: 'Muoversi e comprare',
      frasi: [
        { it: 'Dov\'è…?', loc: 'var lig-er…?', scritto: 'var ligger…?' },
        { it: 'Quanto costa?', loc: 'va kòs-tar de?', scritto: 'vad kostar det?' },
        { it: 'Posso pagare con la carta?', loc: 'kan ja be-ta-la me kort?', scritto: 'kan jag betala med kort?' },
        { it: 'Il treno per Abisko', loc: 'tò-ge til à-bis-ko', scritto: 'tåget till Abisko' },
        { it: 'Stazione', loc: 'sta-sciù-n', scritto: 'station' },
        { it: 'Non capisco', loc: 'ja för-stòr in-te', scritto: 'jag förstår inte' },
      ],
    },
    {
      gruppo: 'Aurora e freddo',
      frasi: [
        { it: 'Aurora boreale', loc: 'nòrr-scen', scritto: 'norrsken' },
        { it: 'Fa molto freddo', loc: 'de èr mü-ke kalt', scritto: 'det är mycket kallt' },
        { it: 'Neve', loc: 'snö', scritto: 'snö' },
        { it: 'Lago ghiacciato', loc: 'is-bèl-akt sciö', scritto: 'isbelagd sjö' },
      ],
    },
    {
      gruppo: 'A tavola',
      frasi: [
        { it: 'Il conto, per favore', loc: 'nò-tan, tak', scritto: 'notan, tack' },
        { it: 'Acqua del rubinetto', loc: 'kran-vat-ten', scritto: 'kranvatten', nota: 'è buona e di solito gratuita' },
        { it: 'Carne di renna', loc: 'ren-cött', scritto: 'renkött' },
        { it: 'Pausa caffè con dolce', loc: 'fì-ka', scritto: 'fika' },
      ],
    },
    {
      gruppo: 'Emergenze',
      frasi: [
        { it: 'Aiuto!', loc: 'yèlp!', scritto: 'hjälp!' },
        { it: 'Ho bisogno di un medico', loc: 'ja be-hö-ver en lè-ka-re', scritto: 'jag behöver en läkare' },
        { it: 'Ospedale', loc: 'scuk-hus', scritto: 'sjukhus' },
        { it: 'Pronto soccorso', loc: 'a-kù-ten', scritto: 'akuten' },
        { it: 'Polizia', loc: 'po-li-sen', scritto: 'polisen' },
      ],
    },
  ],
  numeri: [
    { it: '1', loc: 'ett', scritto: 'ett' },
    { it: '2', loc: 'tvò', scritto: 'två' },
    { it: '3', loc: 'tre', scritto: 'tre' },
    { it: '4', loc: 'fü-ra', scritto: 'fyra' },
    { it: '5', loc: 'fem', scritto: 'fem' },
    { it: '10', loc: 'ti-u', scritto: 'tio' },
    { it: '20', loc: 'ciù-gu', scritto: 'tjugo' },
    { it: '50', loc: 'fem-ti', scritto: 'femtio' },
    { it: '100', loc: 'hun-dra', scritto: 'hundra' },
    { it: '200', loc: 'tvò-hun-dra', scritto: 'tvåhundra' },
    { it: '500', loc: 'fem-hun-dra', scritto: 'femhundra' },
    { it: '1000', loc: 'tu-sen', scritto: 'tusen' },
  ],
  pagineSito: [
    { titolo: 'Il viaggio: Lapponia svedese', path: '/viaggi/lapponia-svedese-abisko' },
    { titolo: 'Svezia, la scheda', path: '/destinazioni/svezia' },
    { titolo: 'Abisko', path: '/destinazioni/svezia/abisko' },
    { titolo: 'Kiruna', path: '/destinazioni/svezia/kiruna' },
    { titolo: 'Aurora Sky Station', path: '/esperienze/svezia/aurora-sky-station' },
    { titolo: 'Motoslitta sul lago ghiacciato', path: '/esperienze/svezia/motoslitta-lago-ghiacciato' },
    { titolo: 'Husky sledding con caccia all\'aurora (alternativa)', path: '/esperienze/svezia/husky-sledding-caccia-aurora' },
  ],
  nonVerificato: [
    'Prezzi del preventivo dell\'agenzia: alcuni oggi sono cambiati, ricontrollali alla fonte',
    'Data d\'inizio della stagione 2026-27 dell\'Aurora Sky Station (1 o 19 ottobre 2026, secondo la pagina STF)',
    'Orari dei treni Kiruna-Abisko dal cambio orario di dicembre 2026 e nuovo contratto SJ',
    'Tariffe 2026 del bus dell\'aeroporto di Kiruna (circa 100-110 SEK nel viaggio) e di Flygbussarna (circa 120-130 SEK nel viaggio)',
    'Prezzi 2026-27 di motoslitta e husky: sono quelli del preventivo dell\'agenzia; operatori non annotati',
    'Tariffa 2027 del Vasamuseet',
    'Nome del pub di Capodanno: Rick ricorda «King\'s qualcosa», il pub più noto di Kiruna è il Bishops Arms; nomi dei ristoranti non annotati',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari in Lapponia cambiano da una stagione all\'altra: prima di prenotare guarda la fonte ufficiale.',
  fonti,
}
