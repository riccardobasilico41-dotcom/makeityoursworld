import type { Guida } from './types'
import {
  ambasciataUK,
  fontiPaeseUK,
  frasarioInglese,
  linguaInglese,
  numeriEmergenzaUK,
  numeriInglese,
  primaDiPartireUK,
} from './londra-cotswolds'

/**
 * Guida PDF «Brighton, le Seven Sisters e il Tamigi di Kingston e Richmond».
 * Il racconto viene da src/content/viaggi/100-brighton-seven-sisters.md: luoghi
 * visitati da Rick, rimessi in un percorso di tre giorni; prima persona solo per
 * i suoi ricordi (Kingston dove ha studiato, Brighton nel weekend, il meteo alle
 * Seven Sisters).
 *
 * Le sezioni di Paese (ingresso, soldi, salute, Consolato, frasario) vengono
 * dalla guida Londra e Cotswolds. Verificati il 2/12/2026: Royal Pavilion
 * (brightonmuseums.org.uk), Seven Sisters Country Park (sevensisters.org.uk),
 * Birling Gap (nationaltrust.org.uk), Brighton i360, Palace Pier, Richmond Park
 * (royalparks.org.uk), ospedali NHS.
 *
 * Distanze su strada: OSRM su OpenStreetMap. Treni: distanza lungo la linea,
 * tempi indicativi. Coordinate: OpenStreetMap (Nominatim) e
 * src/content/destinazioni/inghilterra.ts.
 */

export const guidaBrightonSevenSisters: Guida = {
  slug: 'brighton-seven-sisters',
  tripSlug: 'brighton-seven-sisters',
  paese: 'Inghilterra',
  titolo: 'Brighton e le Seven Sisters',
  sottotitolo: 'Tre giorni a sud di Londra senza auto: il Tamigi di Kingston e Richmond Park con i cervi, Brighton con il Pier e il Royal Pavilion, le scogliere bianche fino a Birling Gap.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Kingston upon Thames è dove ho studiato io, e ha un parco bellissimo; poco più in là c\'è Richmond Park. Brighton è molto bella, anche se nel weekend diventa una specie di stag party a cielo aperto e la gente ci dà dentro. Le Seven Sisters sono natura: se becchi la giornata bella sono incredibili, se piove o c\'è vento potrebbero non essere così piacevoli.',
    'Il percorso tiene insieme le tre cose in tre giorni, in treno, bus e a piedi. Ogni tappa si fa anche in giornata da Londra. Qui ci sono tratte e tempi, orari e biglietti, i bus per le scogliere, le regole per l\'ETA e i numeri utili, dal Consolato agli ospedali.',
    'Ho ricontrollato i dati a dicembre 2026. D\'inverno gli orari si accorciano e fa buio verso le 16: sulle scogliere conviene partire presto.',
  ],
  cosaInPiu: [
    'Una scheda per giorno con tratte, tempi, orari, biglietti e coordinate GPS',
    'Come si arriva alle Seven Sisters in bus, dove si scende e come si torna',
    'Parcheggi di Seven Sisters Country Park e Birling Gap con le tariffe 2026',
    'Royal Pavilion 21,50 £ e l\'offerta due per uno con il biglietto del treno',
    'ETA a 20 £, Consolato Generale a Londra con la reperibilità, ospedali di Kingston, Brighton ed Eastbourne',
    'Budget in sterline con il cambio BCE del 2 dicembre 2026, valigia per le scogliere, frasario',
  ],
  tappe: [
    { nome: 'Londra', gps: [51.502, -0.1132], giorno: 'base', etichetta: 'destra' },
    { nome: 'Kingston upon Thames', gps: [51.4111, -0.3089], giorno: 'G1', etichetta: 'sinistra' },
    { nome: 'Richmond', gps: [51.4573, -0.3073], giorno: 'G1', etichetta: 'sinistra' },
    { nome: 'Brighton', gps: [50.8224, -0.1377], giorno: 'G2', etichetta: 'sinistra' },
    { nome: 'Seven Sisters Country Park', gps: [50.7752, 0.1533], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Birling Gap', gps: [50.7433, 0.2029], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Eastbourne', gps: [50.7701, 0.2818], giorno: 'G3', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Kingston, Richmond Park e Richmond Hill',
      paginaSito: '/destinazioni/inghilterra/kingston-richmond-park',
      racconto:
        'Da Waterloo a Kingston in treno, poi il Tamigi al Kingston Bridge, la Coronation Stone accanto alla Guildhall, dove secondo la tradizione furono incoronati re anglosassoni, e le cabine telefoniche cadute di Out of Order. Si entra in Richmond Park dal Kingston Gate e lo si attraversa verso nord: l\'Isabella Plantation, Pen Ponds, Pembroke Lodge e King Henry\'s Mound, con la cupola di St Paul\'s inquadrata tra gli alberi. Si esce dal Richmond Gate in cima a Richmond Hill, si scende per i Terrace Gardens fino al Richmond Bridge e il treno riporta a Waterloo.',
      tratte: [
        { da: 'Londra Waterloo', a: 'Kingston', km: 19, minuti: 30, mezzo: 'treno South Western Railway', nelMioViaggio: 'circa mezz\'ora' },
        { da: 'Kingston, stazione', a: 'Kingston Gate', km: 1.5, minuti: 20, mezzo: 'a piedi' },
        { da: 'Kingston Gate', a: 'Richmond Gate', km: 5, minuti: 75, mezzo: 'a piedi nel parco', nelMioViaggio: 'più le soste all\'Isabella Plantation e a Pembroke Lodge' },
        { da: 'Richmond', a: 'Londra Waterloo', km: 16, minuti: 20, mezzo: 'treno South Western Railway', nelMioViaggio: 'meno di 20 minuti; anche District line e Overground' },
      ],
      luoghi: [
        { nome: 'Kingston Bridge e il lungofiume', gps: [51.4111, -0.3089], biglietto: 'Gratuito', nota: 'Pub sulla riva vicino al ponte.', fonti: ['osm'] },
        { nome: 'Coronation Stone', indirizzo: 'High Street, accanto alla Guildhall, Kingston upon Thames', gps: [51.4084, -0.3068], biglietto: 'Gratuito', fonti: ['osm'] },
        { nome: 'Richmond Park', orari: 'Cancelli pedonali 7:30-20 secondo il sito ufficiale a dicembre 2026; a novembre e febbraio, con gli abbattimenti selettivi dei cervi, chiusi la notte. Cancelli per le auto 7:30-16 in inverno', biglietto: 'Gratuito', web: 'royalparks.org.uk', gps: [51.4433, -0.275], nota: 'Circa 600 cervi rossi e daini in libertà. Si sta ad almeno 50 metri e non si danno da mangiare: da settembre a novembre i maschi possono caricare.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Isabella Plantation', gps: [51.4332, -0.2774], biglietto: 'Gratuito', nota: 'Azalee tra fine aprile e inizio maggio.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Pembroke Lodge e King Henry\'s Mound', gps: [51.4449, -0.2948], biglietto: 'Gratuito', nota: 'Sale da tè nella villa georgiana. Dal Mound la vista su St Paul\'s a più di 15 km è protetta.', fonti: ['richmondpark', 'osm'] },
        { nome: 'Richmond Hill e Terrace Gardens', gps: [51.4541, -0.301], biglietto: 'Gratuito', nota: 'La vista sul Tamigi è protetta da una legge del Parlamento del 1902.', fonti: ['richmondview', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Notte a Londra. Chi vuole restare sul fiume trova alberghi a Kingston e a Richmond.',
      nota: 'Kingston è in zona 6, Richmond in zona 4: si paga con la stessa carta contactless del resto di Londra. Tra le due cittadine passano i bus 65 e 371; il 371 ferma al Richmond Gate.',
      costiNoti: ['Richmond Park gratuito'],
    },
    {
      numero: 2,
      titolo: 'Brighton: North Laine, Royal Pavilion, Lanes e Pier',
      paginaSito: '/destinazioni/inghilterra/brighton',
      racconto:
        'In un\'ora di treno da Victoria o da London Bridge, senza prenotare il posto. Dalla stazione al mare sono una quindicina di minuti in discesa attraverso North Laine, il quartiere dei negozi indipendenti e dei caffè. Il Royal Pavilion all\'apertura, con le cupole indiane fuori e gli interni cinesi dentro. Poi le Lanes, il lungomare, il Palace Pier con le giostre, i resti del West Pier e la torre del Brighton i360 al tramonto.',
      tratte: [
        { da: 'Londra Victoria', a: 'Brighton', km: 82, minuti: 60, mezzo: 'treno Southern (Thameslink da London Bridge)', nelMioViaggio: 'circa un\'ora' },
        { da: 'Brighton, stazione', a: 'Palace Pier', km: 1.3, minuti: 15, mezzo: 'a piedi' },
      ],
      luoghi: [
        { nome: 'Royal Pavilion', indirizzo: '4-5 Pavilion Buildings, Brighton BN1 1FN', orari: 'Ottobre-marzo 10-17:15 (ultimo ingresso 16:30), aprile-settembre 9:30-17:45 (ultimo ingresso 17). Il 24 dicembre 2026 chiude alle 14:30; chiuso il 25-26 dicembre e il 1° gennaio', biglietto: 'Adulti 21,50 £, ragazzi 5-18 anni 13 £; 5% in meno online. Due per uno con due biglietti del treno datati', telefono: '+44 300 029 0900', web: 'brightonmuseums.org.uk', gps: [50.8224, -0.1377], nota: 'Il caffè interno è chiuso fino a nuovo avviso; niente parcheggio.', fonti: ['pavilion', 'osm'] },
        { nome: 'Brighton Palace Pier', indirizzo: 'Madeira Drive, Brighton BN2 1TW', orari: 'Variabili secondo la stagione: a inizio dicembre 2026 12-17:30. Calendario sul sito', biglietto: 'Gratuito; ingresso a pagamento nei momenti di punta', web: 'brightonpier.co.uk', gps: [50.818, -0.1366], fonti: ['pier', 'osm'] },
        { nome: 'Brighton i360', indirizzo: 'Lower Kings Road, Brighton BN1 2LN', orari: 'Cabina lun-ven 11-16:30, sabato 10:30-17:45, domenica 10:30-16:30 (inverno 2026)', biglietto: 'Da circa 18,50 £ online', telefono: '+44 1273 927319', web: 'brightoni360.co.uk', gps: [50.8214, -0.1507], nota: 'Sale a circa 138 metri; il volo dura circa 25 minuti.', fonti: ['i360', 'osm'] },
        { nome: 'Le Lanes e North Laine', gps: [50.8206, -0.1403], biglietto: 'Gratuito', nota: 'North Laine è più viva il sabato, quando i negozi sono tutti aperti.', fonti: ['osm'] },
        { nome: 'Brighton Museum & Art Gallery', gps: [50.8234, -0.1379], biglietto: '10,50 £', orari: 'Mar-dom 10-17, chiuso il lunedì salvo festivi', web: 'brightonmuseums.org.uk', nota: 'Utile in un giorno di pioggia.', fonti: ['brightonmuseum', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Brighton: centro e Lanes per avere tutto a piedi (il venerdì e il sabato è la zona più rumorosa), Kemp Town o Hove per dormire tranquilli, North Laine vicino alla stazione per chi riparte presto.',
      nota: 'Il venerdì e il sabato sera il centro si riempie di addii al celibato e al nubilato: chi vuole una cena tranquilla va verso Kemp Town o Hove, e prenota.',
      costiNoti: ['Royal Pavilion 21,50 £', 'Brighton i360 da circa 18,50 £ online', 'Palace Pier gratuito quasi sempre'],
    },
    {
      numero: 3,
      titolo: 'Le Seven Sisters, da Exceat a Birling Gap',
      paginaSito: '/destinazioni/inghilterra/seven-sisters',
      racconto:
        'La mattina il bus 12 o 12X da Brighton fino al centro visitatori di Seven Sisters Country Park, a Exceat. Un sentiero piano segue i meandri del Cuckmere fino al mare, a Cuckmere Haven. Poi si sale sulle scogliere e si va verso est, su e giù per le sette «sorelle», sul prato in cima al gesso: circa 6 chilometri fino a Birling Gap, con il bar del National Trust e la scala per la spiaggia. Chi ha ancora gambe arriva al faro di Belle Tout. Il ritorno è in bus da East Dean o da Birling Gap, poi il treno da Eastbourne o da Brighton.',
      tratte: [
        { da: 'Brighton', a: 'Seven Sisters Country Park (Exceat)', km: 33, minuti: 60, mezzo: 'bus 12 o 12X', nelMioViaggio: 'circa un\'ora in bus; 34 minuti in auto' },
        { da: 'Exceat', a: 'Birling Gap', km: 6, minuti: 150, mezzo: 'a piedi sulle scogliere', nelMioViaggio: '2-3 ore con le salite' },
        { da: 'Birling Gap', a: 'East Dean', km: 2, minuti: 30, mezzo: 'a piedi' },
        { da: 'East Dean', a: 'Eastbourne, stazione', km: 6, minuti: 15, mezzo: 'bus 12' },
        { da: 'Eastbourne', a: 'Londra Victoria', km: 106, minuti: 90, mezzo: 'treno Southern', nelMioViaggio: 'circa un\'ora e mezza' },
      ],
      luoghi: [
        { nome: 'Seven Sisters Country Park, centro visitatori', indirizzo: 'A259, Exceat, vicino a Seaford, BN25 4AD', orari: 'Centro visitatori e chiosco 10-16 dal 27 ottobre a marzo, 10-17 il resto dell\'anno; bagni 7-18 d\'inverno, 7-21 d\'estate', biglietto: 'Sentiero gratuito. Parcheggio 3,50 £ fino a 2 ore, 5 £ fino a 4, 7 £ oltre; aperto 7-18 d\'inverno e 7-21 dal 31 marzo al 26 ottobre, chiuso la notte', web: 'sevensisters.org.uk', gps: [50.7752, 0.1533], nota: 'Fermano qui i bus 12, 12A e 12X tra Brighton, Seaford ed Eastbourne.', fonti: ['sscp', 'sscp-park', 'sscp-orari', 'osm'] },
        { nome: 'Cuckmere Haven', gps: [50.764, 0.147], biglietto: 'Gratuito', nota: 'Circa 3 km piani dal centro visitatori. La vista con le casette dei guardacoste è dalla riva opposta, da Seaford Head.', fonti: ['osm'] },
        { nome: 'Birling Gap', indirizzo: 'East Dean, vicino a Eastbourne, BN20 0AB', orari: 'Bar e negozio 10-16 a dicembre; bagni esterni 10-16 da novembre a marzo, 9:30-18 da aprile a ottobre; scogliere dall\'alba al tramonto', biglietto: 'Parcheggio 2 £ fino a 1 ora, 4 £ fino a 2, 8 £ oltre; gratis per i soci National Trust', telefono: '+44 1323 423197', web: 'nationaltrust.org.uk', gps: [50.7433, 0.2029], nota: 'Scala di 50 gradini per la spiaggia di ciottoli; può chiudere con poco preavviso per maltempo o frane.', fonti: ['birling', 'osm'] },
        { nome: 'Belle Tout e Beachy Head', gps: [50.7384, 0.2146], biglietto: 'Gratuito', nota: 'Anello breve da Birling Gap. Il percorso intero Seaford-Eastbourne è di circa 22 km, solo per chi è allenato.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Seconda notte a Brighton, oppure rientro a Londra in serata.',
      nota: 'Le scogliere sono fragili e crollano senza preavviso: il National Trust chiede di stare ad almeno 5 metri dal bordo e dalla base. Tra Exceat e Birling Gap non ci sono servizi: acqua e qualcosa da mangiare nello zaino. Con pioggia o vento forte meglio un giorno di musei a Brighton.',
      costiNoti: ['Sentiero gratuito', 'Parcheggi: Exceat 3,50-7 £, Birling Gap 2-8 £'],
    },
  ],
  mappa: {
    percorso: ['Londra', 'Kingston', 'Richmond', 'Londra'],
    ritorno: ['Londra', 'Brighton', 'Seven Sisters', 'Birling', 'Eastbourne', 'Londra'],
    legenda: 'Linea piena: il primo giorno sul Tamigi, Londra-Kingston-Richmond-Londra. Tratteggio: treno per Brighton, bus per le Seven Sisters, a piedi fino a Birling Gap e rientro da Eastbourne.',
    notaTempi: 'Su strada tempi OSRM senza traffico; il bus impiega di più per le fermate. Treni: distanza lungo la linea e tempi indicativi dei servizi diretti, orari reali su National Rail. A piedi: tempi senza soste.',
    notaTempiFonti: ['osrm', 'nationalrail'],
    scalaKm: 20,
  },
  primaDiPartire: [
    ...primaDiPartireUK,
    {
      titolo: 'Treni e bus di questo viaggio',
      righe: [
        { voce: 'Kingston e Richmond', valore: 'South Western Railway da Waterloo. Richmond è anche capolinea della District line e della London Overground. Si paga con la carta contactless, come in metropolitana.', fonti: ['nationalrail'] },
        { voce: 'Brighton', valore: 'Southern da Victoria, Thameslink da London Bridge, Blackfriars e St Pancras, in circa un\'ora, senza posto prenotato. Off-Peak dopo l\'ora di punta del mattino.', fonti: ['nationalrail'] },
        { voce: 'Da Gatwick', valore: 'Thameslink e Southern arrivano a Brighton in circa mezz\'ora, senza passare da Londra.', fonti: ['nationalrail'] },
        { voce: 'Bus per le scogliere', valore: '12, 12A e 12X di Brighton & Hove tra Brighton, Seaford ed Eastbourne, con fermata al centro visitatori di Seven Sisters Country Park. Dal 2026 la domenica e nei festivi il 13X passa da Birling Gap e Beachy Head: orari sul sito di Brighton & Hove Buses.', fonti: ['sscp', 'bhbuses'] },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Un giorno', valore: 'Solo Kingston e Richmond Park, solo Brighton, oppure solo le Seven Sisters: treno per Seaford, a piedi o in bus fino al parco, scogliere fino a Birling Gap e bus per Eastbourne.' },
        { voce: 'Due giorni', valore: 'Brighton e le Seven Sisters con una notte a Brighton, senza il Tamigi.' },
        { voce: 'Più Tamigi', valore: 'Hampton Court Palace e Bushy Park con i bus 111 e 216 da Kingston; Ham House e Kew a nord di Richmond.' },
        { voce: 'Quattro giorni', valore: 'Hove, il Devil\'s Dyke con il bus 77 d\'estate e il villaggio di Alfriston.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      ...numeriEmergenzaUK,
      { voce: 'Soccorso in mare e sulle scogliere', valore: '999, chiedere «Coastguard»', fonti: ['vs'] },
    ],
    ambasciata: ambasciataUK,
    ospedali: [
      { nome: 'Kingston Hospital', cosa: 'Kingston e Richmond, pronto soccorso aperto 24 ore (Rowan Bentall Wing)', indirizzo: 'Galsworthy Road, Kingston upon Thames KT2 7QB', telefono: '+44 20 8546 7711', stato: 'ufficiale', fonti: ['kingston-h'] },
      { nome: 'St Thomas\' Hospital', cosa: 'Londra centro, pronto soccorso aperto 24 ore', indirizzo: 'Westminster Bridge Road, London SE1 7EH', telefono: '+44 20 7188 7188', stato: 'ufficiale', fonti: ['st-thomas'] },
      { nome: 'Royal Sussex County Hospital', cosa: 'Brighton, pronto soccorso', indirizzo: 'Eastern Road, Brighton BN2 5BE', telefono: '+44 1273 696955', stato: 'ufficiale', avviso: 'Numero dal registro CQC; il sito dell\'ospedale dà solo il centralino del Trust, +44 1903 205111.', fonti: ['rsch'] },
      { nome: 'Eastbourne District General Hospital', cosa: 'Seven Sisters ed Eastbourne, pronto soccorso 24 ore dai 16 anni', indirizzo: 'Kings Drive, Eastbourne BN21 2UD', telefono: '+44 300 131 4500', stato: 'ufficiale', fonti: ['edgh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'National Rail', cosa: 'Orari e biglietti di South Western Railway, Southern e Thameslink', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'Brighton & Hove Buses', cosa: 'Bus 12, 12X e 13X per le Seven Sisters, 77 per il Devil\'s Dyke', web: 'buses.co.uk', stato: 'non-provato', fonti: ['bhbuses'] },
        { nome: 'Transport for London', cosa: 'Zone, bus 65 e 371 tra Kingston e Richmond', web: 'tfl.gov.uk', stato: 'ufficiale', fonti: ['tfl-fare'] },
      ],
    },
    {
      gruppo: 'Parchi e attrazioni',
      voci: [
        { nome: 'The Royal Parks, Richmond Park', cosa: 'Orari dei cancelli e chiusure per gli abbattimenti', web: 'royalparks.org.uk', stato: 'ufficiale', fonti: ['richmondpark'] },
        { nome: 'Royal Pavilion & Museums', cosa: 'Royal Pavilion, Brighton Museum, Preston Manor', indirizzo: 'Brighton BN1 1FN', telefono: '+44 300 029 0900', web: 'brightonmuseums.org.uk', stato: 'ufficiale', fonti: ['pavilion'] },
        { nome: 'Seven Sisters Country Park', cosa: 'Centro visitatori, parcheggi, bagni', indirizzo: 'Exceat, BN25 4AD', web: 'sevensisters.org.uk', stato: 'ufficiale', fonti: ['sscp'] },
        { nome: 'National Trust, Birling Gap', cosa: 'Bar, parcheggio, accesso alla spiaggia', indirizzo: 'East Dean BN20 0AB', telefono: '+44 1323 423197', web: 'nationaltrust.org.uk', stato: 'ufficiale', fonti: ['birling'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'ETA', costo: '20 £ a persona' },
      { voce: 'Treno Waterloo-Kingston e Richmond-Waterloo', nota: 'con il contactless, dentro il tetto giornaliero delle zone' },
      { voce: 'Richmond Park e Kingston', costo: 'gratuiti' },
      { voce: 'Treno Londra-Brighton e ritorno da Eastbourne', nota: 'Off-Peak fino a un terzo in meno; prezzo non verificato' },
      { voce: 'Royal Pavilion', costo: '21,50 £', nota: '5% in meno online, due per uno con il biglietto del treno' },
      { voce: 'Brighton i360', costo: 'da circa 18,50 £ online' },
      { voce: 'Brighton Museum', costo: '10,50 £' },
      { voce: 'Bus per le Seven Sisters', nota: 'biglietto giornaliero non verificato' },
      { voce: 'Parcheggi, solo per chi va in auto', costo: '3,50-7 £ a Exceat, 2-8 £ a Birling Gap' },
      { voce: 'Hotel, 2 notti (Londra e Brighton)' },
      { voce: 'Pasti, fish and chips e pub' },
    ],
    nota: 'Prezzi ufficiali di dicembre 2026 per adulto. Dove manca la cifra non c\'è un dato verificato.',
    cambio: 'Cambio di riferimento: 1 € = 0,834 £ (BCE, 2/12/2026). 10 £ sono circa 12 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto (la carta d\'identità non basta)', 'ETA collegata al passaporto', 'TEAM e polizza di viaggio', 'Biglietto del treno datato per il due per uno al Royal Pavilion', 'Questa guida'] },
    { gruppo: 'Per le scogliere', voci: ['Scarpe da trekking', 'Giacca antivento e impermeabile', 'Acqua e pranzo al sacco', 'Cappello e crema solare d\'estate', 'Bastoncini per chi soffre in discesa'] },
    { gruppo: 'Per la città', voci: ['Scarpe comode', 'Scarpette da scoglio per la spiaggia di ciottoli', 'Strati per la sera sul lungomare'] },
    { gruppo: 'Tecnica', voci: ['Adattatore per prese tipo G', 'Una sola carta contactless per treni e bus', 'Power bank', 'App meteo: si sceglie il giorno delle scogliere guardando il vento'] },
  ],
  lingua: linguaInglese,
  frasario: frasarioInglese,
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'Il viaggio: Brighton, le Seven Sisters e il Tamigi', path: '/viaggi/brighton-seven-sisters' },
    { titolo: 'Inghilterra, la scheda', path: '/destinazioni/inghilterra' },
    { titolo: 'Kingston upon Thames e Richmond Park', path: '/destinazioni/inghilterra/kingston-richmond-park' },
    { titolo: 'Brighton', path: '/destinazioni/inghilterra/brighton' },
    { titolo: 'Seven Sisters', path: '/destinazioni/inghilterra/seven-sisters' },
    { titolo: 'Londra e le Cotswolds in 8 giorni', path: '/viaggi/londra-cotswolds' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Orari invernali e di Natale cambiano spesso: prima di partire guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Orari e frequenze 2026 dei bus 12, 12X e 13X (il sito di Brighton & Hove Buses non risponde ai controlli automatici); il 13X dal sito delle Seven Sisters non risulta',
    'Prezzo del Brighton i360 e durata del volo: dalla scheda del sito di novembre 2026',
    'Importo dell\'ingresso a pagamento del Palace Pier nei momenti di punta',
    'Accetta solo carte il Royal Pavilion: la pagina ufficiale non indica i pagamenti',
    'Orari dei cancelli pedonali di Richmond Park: il sito indica 7:30-20, la scheda del sito «di solito aperti giorno e notte»',
    'Prezzi dei treni da Londra, del biglietto giornaliero dei bus e degli alloggi',
    'Prezzi di Hampton Court, Ham House e Kew per le varianti',
    'Nomi di hotel e locali: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'richmondpark', titolo: 'The Royal Parks, Richmond Park', url: 'https://www.royalparks.org.uk/visit/parks/richmond-park' },
    { id: 'richmondview', titolo: 'Richmond Council, la vista da Richmond Hill', url: 'https://www.richmond.gov.uk/preserving_the_view_from_richmond_hill' },
    { id: 'pavilion', titolo: 'Brighton & Hove Museums, Royal Pavilion, plan your visit', url: 'https://brightonmuseums.org.uk/visit/royal-pavilion-garden/plan-your-visit/' },
    { id: 'brightonmuseum', titolo: 'Brighton Museum & Art Gallery', url: 'https://brightonmuseums.org.uk/brighton-museum-art-gallery/plan-your-visit/' },
    { id: 'pier', titolo: 'Brighton Palace Pier', url: 'https://www.brightonpier.co.uk/' },
    { id: 'i360', titolo: 'Brighton i360, plan your visit', url: 'https://www.brightoni360.co.uk/plan-your-visit' },
    { id: 'sscp', titolo: 'Seven Sisters Country Park, getting here', url: 'https://www.sevensisters.org.uk/plan-your-visit/getting-here/' },
    { id: 'sscp-park', titolo: 'Seven Sisters Country Park, car parking', url: 'https://www.sevensisters.org.uk/plan-your-visit/car-parking/' },
    { id: 'sscp-orari', titolo: 'Seven Sisters Country Park, opening times', url: 'https://www.sevensisters.org.uk/plan-your-visit/opening-times/' },
    { id: 'birling', titolo: 'National Trust, Birling Gap and the Seven Sisters', url: 'https://www.nationaltrust.org.uk/visit/sussex/birling-gap-and-the-seven-sisters' },
    { id: 'bhbuses', titolo: 'Brighton & Hove Buses', url: 'https://www.buses.co.uk/' },
    { id: 'kingston-h', titolo: 'Kingston and Richmond NHS, emergenze e urgenze', url: 'https://kingstonandrichmond.nhs.uk/patients-and-families/coming-hospital/emergencies-and-urgent-care' },
    { id: 'rsch', titolo: 'NHS, Royal Sussex County Hospital', url: 'https://www.nhs.uk/services/hospital/royal-sussex-county-hospital/E0A3H/contact-details' },
    { id: 'edgh', titolo: 'East Sussex Healthcare, Eastbourne DGH', url: 'https://www.esht.nhs.uk/hospitals-and-community/eastbourne-dgh' },
  ],
}
