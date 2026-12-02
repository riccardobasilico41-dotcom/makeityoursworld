import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella, SezioneTesto } from './types'

/**
 * Guida PDF «Londra e le Cotswolds in 8 giorni». Il racconto viene da
 * src/content/viaggi/96-londra-cotswolds.md: il percorso è una proposta pratica
 * sui luoghi che Rick conosce; la prima persona resta solo per i suoi ricordi
 * (Londra come casa, l'università nel Surrey, la guida a sinistra).
 *
 * Ingresso, ambasciata, consolati e ospedali verificati il 2/12/2026 su
 * Viaggiare Sicuri, gov.uk, amblondra.esteri.it e i siti NHS. Prezzi delle
 * attrazioni dai siti ufficiali quando raggiungibili, altrimenti dalla scheda
 * del sito (novembre 2026) e segnalati in `nonVerificato`.
 *
 * Le sezioni di Paese (prima di partire, emergenze, frasario) sono esportate:
 * le riusa la guida Brighton e Seven Sisters.
 * Distanze su strada: OSRM su OpenStreetMap. Treni: distanza lungo la linea, tempi indicativi.
 * Coordinate: OpenStreetMap (Nominatim) e src/content/destinazioni/inghilterra.ts.
 */

/** Fonti di Paese, condivise con le altre guide dell'Inghilterra. */
export const fontiPaeseUK: FonteGuida[] = [
  { id: 'vs', titolo: 'Viaggiare Sicuri, scheda Regno Unito (agg. 20/10/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/GBR' },
  { id: 'eta', titolo: 'GOV.UK, Electronic travel authorisation (ETA)', url: 'https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta' },
  { id: 'amb', titolo: 'Ambasciata d\'Italia a Londra, numeri di emergenza', url: 'https://amblondra.esteri.it/it/chi-siamo/numeri-di-emergenza/' },
  { id: 'cg-londra', titolo: 'Consolato Generale d\'Italia a Londra', url: 'https://conslondra.esteri.it/' },
  { id: 'cambio', titolo: 'Frankfurter (dati BCE), EUR/GBP 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=GBP' },
  { id: 'tfl-fare', titolo: 'Greater London Authority, MD3464 tariffe TfL da marzo 2026', url: 'https://www.london.gov.uk/md3464-march-2026-transport-london-fare-changes' },
  { id: 'patente', titolo: 'GOV.UK, guidare in Gran Bretagna con patente straniera', url: 'https://www.gov.uk/driving-nongb-licence' },
  { id: 'alcol', titolo: 'GOV.UK, limiti di alcol alla guida', url: 'https://www.gov.uk/drink-drive-limit' },
  { id: 'st-thomas', titolo: 'Guy\'s and St Thomas\' NHS, St Thomas\' Hospital', url: 'https://www.guysandstthomas.nhs.uk/st-thomas-hospital' },
  { id: 'nationalrail', titolo: 'National Rail, orari e biglietti', url: 'https://www.nationalrail.co.uk/' },
  { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap', url: 'https://router.project-osrm.org' },
]

export const primaDiPartireUK: SezioneTesto[] = [
  {
    titolo: 'Documenti e ingresso',
    righe: [
      { voce: 'Passaporto', valore: 'Serve il passaporto, valido per tutto il soggiorno. La carta d\'identità vale solo per pochi casi, come chi ha lo status di residente (EU Settlement Scheme).', fonti: ['vs'] },
      { voce: 'ETA', valore: 'Obbligatoria per gli italiani, anche per i bambini: una per persona. Costa 20 £ dall\'8 aprile 2026 e si chiede solo su gov.uk o con l\'app ufficiale UK ETA, collegata al passaporto con cui si viaggia. Vale per più viaggi fino a 6 mesi ciascuno. I siti che la vendono a più sono intermediari.', fonti: ['eta', 'vs'] },
      { voce: 'EES ed ETIAS', valore: 'Non riguardano il Regno Unito, che non è nell\'area Schengen. Al rientro in Italia da cittadini UE non cambia nulla.' },
      { voce: 'Visto', valore: 'Non serve per turismo fino a 6 mesi.', fonti: ['vs'] },
      { voce: 'eGates', valore: 'Ai varchi automatici si passa con il passaporto biometrico; il passaporto va tenuto a portata di mano anche dopo.', fonti: ['vs'] },
    ],
  },
  {
    titolo: 'Salute e assicurazione',
    righe: [
      { voce: 'TEAM', valore: 'Con la tessera sanitaria europea si hanno le cure urgenti e necessarie nel servizio pubblico NHS. Senza, le cure si pagano.', fonti: ['vs'] },
      { voce: 'Assicurazione', valore: 'Consigliata per tutto il soggiorno: la TEAM non copre il rientro sanitario né le cliniche private.', fonti: ['vs'] },
      { voce: 'Farmaci', valore: 'Alcuni farmaci comuni in Italia nel Regno Unito vogliono la ricetta. Chi porta medicine con sostanze controllate ha con sé un certificato medico tradotto in inglese.', fonti: ['vs'] },
      { voce: 'Vaccini', valore: 'Nessuno obbligatorio.', fonti: ['vs'] },
      { voce: 'Problemi non gravi', valore: 'Si chiama il 111 (NHS), che indirizza al servizio giusto; il pronto soccorso (A&E) è per i casi seri.', fonti: ['vs'] },
    ],
  },
  {
    titolo: 'Soldi, carte e telefono',
    righe: [
      { voce: 'Valuta', valore: 'Sterlina britannica (GBP). Il 2/12/2026 1 € valeva 0,834 £: 1 £ costa circa 1,20 €.', fonti: ['cambio'] },
      { voce: 'Carte', valore: 'Contactless quasi ovunque, anche per un caffè, sui bus e in metropolitana. Molti posti non accettano contanti. Visa e Mastercard vanno meglio di Amex. Un po\' di contante serve nei mercati e nei villaggi.' },
      { voce: 'Cambio sulla carta', valore: 'Quando il terminale chiede «in euro o in sterline», si sceglie sempre sterline: la conversione del negozio costa di più.' },
      { voce: 'Mance', valore: 'Al ristorante spesso c\'è già un «service charge» del 12,5% in conto; se manca si lascia il 10%. Al pub non si lascia la mancia al banco.' },
      { voce: 'SIM ed eSIM', valore: 'Il Regno Unito non è nell\'UE: il roaming «come a casa» non è garantito. Va controllata la tariffa del proprio operatore, oppure si compra una eSIM o una SIM ricaricabile britannica.' },
    ],
  },
  {
    titolo: 'Trasporti',
    righe: [
      { voce: 'Londra', valore: 'Metropolitana, bus, Overground ed Elizabeth line si pagano con la carta contactless (la stessa per tutto il giorno, sullo stesso telefono o carta): c\'è un tetto di spesa giornaliero e settimanale. In zona 1-2 il tetto giornaliero è 8,90 £ (2026).', fonti: ['tfl-fare'] },
      { voce: 'Da e per Heathrow', valore: 'Piccadilly line 5,90 £ dalla zona 1, la più economica e lenta (circa un\'ora). Elizabeth line 15,50 £, circa 35 minuti fino a Paddington. Heathrow Express per Paddington in 15-20 minuti, a prezzo più alto.', fonti: ['tfl-fare'] },
      { voce: 'Treni nazionali', valore: 'Off-Peak e Advance costano molto meno dei biglietti Anytime. Orari e tariffe su nationalrail.co.uk o sulle app delle compagnie.', fonti: ['nationalrail'] },
      { voce: 'Patente', valore: 'La patente italiana vale per guidare in vacanza, senza permesso internazionale.', fonti: ['patente'] },
      { voce: 'Guida', valore: 'Si guida a sinistra. Limite di alcol in Inghilterra 80 mg per 100 ml di sangue (in Scozia è più basso). Chi guida non beve.', fonti: ['alcol', 'vs'] },
      { voce: 'Attraversare', valore: 'Si guarda prima a destra: le auto arrivano dal lato opposto rispetto all\'Italia. Sull\'asfalto spesso c\'è scritto «look right».' },
    ],
  },
  {
    titolo: 'Clima, ora, corrente',
    righe: [
      { voce: 'Clima', valore: 'Può piovere in qualsiasi mese, e il tempo cambia nella stessa giornata. Da maggio a settembre le giornate sono lunghe; a dicembre fa buio verso le 16.' },
      { voce: 'Fuso', valore: 'Un\'ora indietro rispetto all\'Italia tutto l\'anno: anche il Regno Unito passa all\'ora legale l\'ultima domenica di marzo e torna all\'ora solare l\'ultima di ottobre.', fonti: ['vs'] },
      { voce: 'Prese', valore: 'Tipo G, tre poli rettangolari, 230 V. Serve un adattatore.' },
      { voce: 'Prefissi', valore: 'Dall\'Italia +44 e il numero senza lo 0 iniziale. Dal Regno Unito verso l\'Italia +39.' },
    ],
  },
  {
    titolo: 'Sicurezza e galateo',
    righe: [
      { voce: 'Furti', valore: 'Borseggi frequenti a Londra nelle zone turistiche e sui mezzi. Telefono in tasca, non sul tavolino del bar all\'aperto.', fonti: ['vs'] },
      { voce: 'Terrorismo', valore: 'Il livello di minaccia nel Regno Unito è «severe»: controlli più frequenti in stazioni e luoghi affollati.', fonti: ['vs'] },
      { voce: 'Droghe', valore: 'Leggi severe anche per il possesso personale.', fonti: ['vs'] },
      { voce: 'Code', valore: 'La fila si rispetta sempre, anche alla fermata del bus. In metropolitana sulle scale mobili si sta a destra.' },
      { voce: 'Al pub', valore: 'Si ordina e si paga al banco; spesso si dà il numero del tavolo per il cibo.' },
    ],
  },
]

export const numeriEmergenzaUK: RigaTabella[] = [
  { voce: 'Polizia, ambulanza, vigili del fuoco, soccorso costiero', valore: '999 (funziona anche il 112)', fonti: ['vs'] },
  { voce: 'Assistenza sanitaria non urgente (NHS)', valore: '111', fonti: ['vs'] },
  { voce: 'Polizia, casi non urgenti', valore: '101', fonti: ['vs'] },
  { voce: 'Unità di crisi della Farnesina', valore: '+39 06 3691 2666, fuori dagli orari del Consolato', fonti: ['amb'] },
]

export const ambasciataUK: ContattoGuida[] = [
  {
    nome: 'Consolato Generale d\'Italia a Londra',
    cosa: 'Competente per Londra e tutto il sud dell\'Inghilterra: passaporti rubati, documenti di emergenza, assistenza',
    indirizzo: 'Harp House, 83-86 Farringdon Street, London EC4A 4BL',
    telefono: '+44 20 7936 5900 · reperibilità +44 7850 752895 (lun-ven 18-22, sab-dom 9-22) · consolato.londra@esteri.it',
    web: 'conslondra.esteri.it',
    stato: 'ufficiale',
    fonti: ['vs', 'cg-londra'],
  },
  {
    nome: 'Ambasciata d\'Italia a Londra',
    cosa: 'Rappresentanza diplomatica; i servizi consolari li dà il Consolato',
    indirizzo: 'Casa Italia, 4-5 Buckingham Gate, London SW1E 6JP',
    telefono: '+44 20 7312 2200 · ambasciata.londra@esteri.it',
    web: 'amblondra.esteri.it',
    stato: 'ufficiale',
    avviso: 'Viaggiare Sicuri indica un altro centralino, +44 20 3886 3781 (lun-ven 8:30-16:30).',
    fonti: ['amb', 'vs'],
  },
]

export const linguaInglese: Guida['lingua'] = {
  nome: 'Inglese britannico, per le situazioni pratiche',
  pronuncia: 'Le frasi sono in inglese; nella nota, dove serve, una lettura all\'italiana approssimativa. Accanto le parole che in Inghilterra cambiano rispetto all\'inglese americano.',
}

export const frasarioInglese: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Cortesia',
    frasi: [
      { it: 'Mi scusi (per chiedere)', loc: 'Excuse me', nota: 'ex-kiùs mi' },
      { it: 'Scusi! (urtando qualcuno)', loc: 'Sorry!', nota: 'sòr-ri, lo dicono tutti di continuo' },
      { it: 'Grazie', loc: 'Thank you · Cheers', nota: '«cheers» è il grazie informale' },
      { it: 'Può ripetere, per favore?', loc: 'Sorry, could you say that again?' },
      { it: 'Parla più piano, per favore', loc: 'Could you speak more slowly, please?' },
    ],
  },
  {
    gruppo: 'In giro',
    frasi: [
      { it: 'Metropolitana', loc: 'the Tube · the Underground' },
      { it: 'Binario', loc: 'Platform' },
      { it: 'Biglietto di andata e ritorno', loc: 'Return ticket', nota: 'sola andata: single' },
      { it: 'Questo treno ferma a…?', loc: 'Does this train stop at…?' },
      { it: 'Dov\'è la fermata del bus?', loc: 'Where\'s the bus stop?' },
      { it: 'Quanto costa?', loc: 'How much is it?', nota: 'àu màcc iz it' },
      { it: 'Bagni', loc: 'Toilets', nota: 'non «restroom»' },
    ],
  },
  {
    gruppo: 'In auto',
    frasi: [
      { it: 'Benzina · gasolio', loc: 'Petrol · Diesel', nota: 'non «gas»' },
      { it: 'Parcheggio', loc: 'Car park' },
      { it: 'Paga e esponi il ticket', loc: 'Pay and display' },
      { it: 'Dare la precedenza', loc: 'Give way' },
      { it: 'Rotatoria', loc: 'Roundabout', nota: 'precedenza a chi arriva da destra, già dentro' },
      { it: 'Piazzola per lasciar passare', loc: 'Passing place', nota: 'sulle strade a una corsia' },
    ],
  },
  {
    gruppo: 'A tavola e al pub',
    frasi: [
      { it: 'Un tavolo per due, per favore', loc: 'A table for two, please' },
      { it: 'Una pinta · mezza pinta', loc: 'A pint · a half', nota: 'birra alla spina, 568 ml' },
      { it: 'Il conto, per favore', loc: 'Could we have the bill, please?', nota: 'non «check»' },
      { it: 'Posso pagare con la carta?', loc: 'Can I pay by card?' },
      { it: 'Acqua del rubinetto', loc: 'Tap water', nota: 'gratuita e potabile' },
      { it: 'Patatine fritte · patatine in busta', loc: 'Chips · Crisps' },
    ],
  },
  {
    gruppo: 'Emergenze',
    frasi: [
      { it: 'Aiuto!', loc: 'Help!' },
      { it: 'Chiamate un\'ambulanza', loc: 'Please call an ambulance' },
      { it: 'Pronto soccorso', loc: 'A&E', nota: 'ei-end-ì, Accident and Emergency' },
      { it: 'Farmacia', loc: 'Chemist · Pharmacy' },
      { it: 'Mi hanno rubato il portafoglio', loc: 'My wallet has been stolen' },
      { it: 'Ho l\'assicurazione di viaggio', loc: 'I have travel insurance' },
    ],
  },
]

export const numeriInglese: FraseGuida[] = [
  { it: '1', loc: 'one' },
  { it: '2', loc: 'two' },
  { it: '3', loc: 'three' },
  { it: '5', loc: 'five' },
  { it: '10', loc: 'ten' },
  { it: '15', loc: 'fifteen' },
  { it: '20', loc: 'twenty' },
  { it: '50', loc: 'fifty' },
  { it: '100', loc: 'one hundred' },
  { it: '£ 2,50', loc: 'two pounds fifty', nota: 'oppure «two fifty»; 1 £ = 100 pence, «p»' },
]

export const guidaLondraCotswolds: Guida = {
  slug: 'londra-cotswolds',
  tripSlug: 'londra-cotswolds',
  paese: 'Inghilterra',
  titolo: 'Londra e le Cotswolds',
  sottotitolo: 'Otto giorni tra Westminster, i musei gratuiti, il Tamigi, i college di Oxford, i villaggi di pietra e le terme di Bath. Treni, strade, biglietti e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Londra per me è casa: ho fatto l\'università nel Surrey e ci ho vissuto un anno, lavorando in centro. Questo percorso mette in fila quattro giorni in città senza auto, poi il treno per Oxford, tre giorni in auto tra i villaggi delle Cotswolds e l\'arrivo a Bath, da dove il treno riporta a Londra.',
    'Qui ci sono le tratte con chilometri e tempi, gli indirizzi, gli orari e i biglietti dei posti, le regole per l\'ETA e per la guida a sinistra, e i numeri da tenere in tasca, dal Consolato agli ospedali.',
    'Ho ricontrollato le informazioni a dicembre 2026. Alcuni siti ufficiali non si lasciano leggere dai controlli automatici: quei prezzi vengono dalla scheda del sito di novembre e sono segnati in fondo, tra le cose da riverificare.',
  ],
  cosaInPiu: [
    'Una scheda per ogni giorno con tratte, chilometri, tempi e coordinate GPS',
    'ETA a 20 £ dall\'8 aprile 2026, passaporto, TEAM e assicurazione',
    'Metropolitana con il contactless: tetto giornaliero, Heathrow con Piccadilly o Elizabeth line',
    'Noleggio da Oxford a Bath, guida a sinistra, Congestion Charge da evitare',
    'Consolato Generale a Londra con la reperibilità, ospedali con pronto soccorso città per città',
    'Budget in sterline con il cambio BCE del 2 dicembre 2026, valigia e frasario britannico',
  ],
  tappe: [
    { nome: 'Londra', gps: [51.5007, -0.1246], giorno: 'G1-G4', etichetta: 'destra' },
    { nome: 'Oxford', gps: [51.7534, -1.254], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Stow-on-the-Wold', gps: [51.93, -1.7225], giorno: 'G5-G6', etichetta: 'destra' },
    { nome: 'Bibury', gps: [51.7584, -1.8348], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Bourton-on-the-Water', gps: [51.886, -1.759], giorno: 'G6', etichetta: 'sotto' },
    { nome: 'Chipping Campden', gps: [52.052, -1.779], giorno: 'G7', etichetta: 'sopra' },
    { nome: 'Broadway', gps: [52.036, -1.858], giorno: 'G7', etichetta: 'sinistra' },
    { nome: 'Castle Combe', gps: [51.493, -2.229], giorno: 'G7', etichetta: 'sinistra' },
    { nome: 'Bath', gps: [51.3809, -2.3595], giorno: 'G7-G8', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      fino: 4,
      titolo: 'Londra senza auto',
      paginaSito: '/destinazioni/inghilterra/londra',
      racconto:
        'Quattro giorni a piedi e in metropolitana. Il primo pomeriggio Westminster: il Parlamento con il Big Ben, l\'Abbazia, St James\'s Park fino a Buckingham Palace e il ponte di Westminster la sera. Il secondo giorno il British Museum all\'apertura, con poche sale scelte, poi Covent Garden, la National Gallery e Trafalgar Square, e uno spettacolo nel West End. Il terzo la Torre di Londra appena apre, Tower Bridge a piedi, il Borough Market, la Tate Modern, il Millennium Bridge e il London Eye al tramonto. Il quarto Portobello Road se è sabato, Kensington Gardens e Hyde Park, e i musei di South Kensington.',
      tratte: [
        { da: 'Heathrow', a: 'Paddington', km: 26, minuti: 35, mezzo: 'Elizabeth line', nelMioViaggio: 'circa 30-40 minuti; Piccadilly line circa un\'ora' },
      ],
      luoghi: [
        { nome: 'Abbazia di Westminster', indirizzo: '20 Deans Yard, London SW1P 3PA', orari: 'Visite dal lunedì al sabato; la domenica solo funzioni', biglietto: 'Circa 31-32 £ online', web: 'westminster-abbey.org', gps: [51.4993, -0.1273], nota: 'Biglietto a orario. Chiude alle visite nel pomeriggio.', fonti: ['abbey', 'osm'] },
        { nome: 'British Museum', indirizzo: 'Great Russell Street, London WC1B 3DG', orari: 'Tutti i giorni 10-17, il venerdì fino alle 20:30', biglietto: 'Gratuito, con fascia oraria prenotabile online; mostre a pagamento', web: 'britishmuseum.org', gps: [51.5194, -0.127], nota: 'Stele di Rosetta, marmi del Partenone, Egitto: due o tre ore bastano.', fonti: ['bm', 'osm'] },
        { nome: 'National Gallery', indirizzo: 'Trafalgar Square, London WC2N 5DN', orari: 'Tutti i giorni 10-18, il venerdì fino alle 21', biglietto: 'Gratuito', web: 'nationalgallery.org.uk', gps: [51.5089, -0.1283], fonti: ['ng', 'osm'] },
        { nome: 'Torre di Londra', indirizzo: 'London EC3N 4AB', orari: 'Dalle 9, la domenica e il lunedì dalle 10; chiude nel tardo pomeriggio', biglietto: 'Circa 37-38 £ online', web: 'hrp.org.uk/tower-of-london', gps: [51.5081, -0.0759], nota: 'Subito ai gioielli della Corona, prima della coda. Il giro con gli Yeoman Warders è compreso.', fonti: ['hrp', 'osm'] },
        { nome: 'Tate Modern', indirizzo: 'Bankside, London SE1 9TG', orari: 'Tutti i giorni 10-18', biglietto: 'Collezione gratuita', web: 'tate.org.uk', gps: [51.5076, -0.0994], nota: 'Terrazza panoramica al decimo piano della Blavatnik Building.', fonti: ['tate', 'osm'] },
        { nome: 'Borough Market', indirizzo: '8 Southwark Street, London SE1 1TL', orari: 'Tutti i giorni, meno banchi il lunedì', web: 'boroughmarket.org.uk', gps: [51.5055, -0.091], fonti: ['borough', 'osm'] },
        { nome: 'Natural History Museum', indirizzo: 'Cromwell Road, London SW7 5BD', orari: 'Tutti i giorni 10-17:50', biglietto: 'Gratuito; prenotazione gratuita consigliata nel fine settimana', web: 'nhm.ac.uk', gps: [51.4967, -0.1764], nota: 'Accanto c\'è il Victoria and Albert Museum, anch\'esso gratuito.', fonti: ['nhm', 'osm'] },
        { nome: 'Portobello Road Market', indirizzo: 'Portobello Road, Notting Hill', orari: 'Il sabato al completo, con l\'antiquariato', gps: [51.5155, -0.205], fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Quattro notti a Londra. Paddington è la zona più comoda per tutto l\'itinerario: ci arriva l\'Elizabeth line da Heathrow e ci parte il treno per Oxford. South Bank e Bloomsbury sono più centrali.',
      nota: 'Il cambio della guardia a Buckingham Palace si fa la mattina e solo in certi giorni: il calendario è sul sito della Household Division. Al chiosco TKTS di Leicester Square ci sono i biglietti scontati per la sera stessa.',
      costiNoti: ['Musei nazionali gratuiti', 'Metro in zona 1-2 con tetto giornaliero di 8,90 £ (2026)'],
    },
    {
      numero: 5,
      titolo: 'Oxford e l\'ingresso nelle Cotswolds',
      paginaSito: '/destinazioni/inghilterra/oxford',
      racconto:
        'Uno dei primi treni da Paddington, e in un\'ora si è a Oxford. Dalla stazione al centro sono dieci-quindici minuti a piedi. La mattina tra i college: Radcliffe Square con la Radcliffe Camera, la Bodleian Library, il Bridge of Sighs e Christ Church, con la Great Hall e la cattedrale. Nel pomeriggio si ritira l\'auto e si guida verso ovest fino a Stow-on-the-Wold.',
      tratte: [
        { da: 'Londra Paddington', a: 'Oxford', km: 102, minuti: 60, mezzo: 'treno GWR', nelMioViaggio: 'circa un\'ora con i treni veloci' },
        { da: 'Oxford', a: 'Stow-on-the-Wold', km: 47, minuti: 45 },
      ],
      luoghi: [
        { nome: 'Radcliffe Camera e Bodleian Library', indirizzo: 'Radcliffe Square / Broad Street, Oxford OX1 3BG', biglietto: 'Divinity School 3 £; visite guidate della Bodleian da 12,50 £', web: 'visit.bodleian.ox.ac.uk', gps: [51.7534, -1.254], nota: 'La Radcliffe Camera si vede da fuori: dentro entrano i lettori e alcune visite guidate.', fonti: ['bodleian', 'osm'] },
        { nome: 'Christ Church', indirizzo: 'St Aldate\'s, Oxford OX1 1DP', biglietto: 'Dal 4 ottobre al 12 dicembre 2026 22,95 £ nei feriali e 24,95 £ nel fine settimana; 2 £ in meno prenotando prima', web: 'chch.ox.ac.uk', gps: [51.7499, -1.2560], nota: 'Ingresso visitatori dal lato di Christ Church Meadow. I biglietti escono il venerdì; a volte chiude per eventi del college.', fonti: ['chch', 'osm'] },
        { nome: 'Stow-on-the-Wold', gps: [51.93, -1.7225], nota: 'Base per due notti, con la piazza del mercato.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cotswolds, zona Stow-on-the-Wold: pub con camere o B&B, da prenotare presto. Dalla scheda del sito, da circa 100-120 € la doppia.',
      nota: 'Le agenzie di noleggio a Oxford sono spesso fuori dal centro: controlla indirizzo e orario di chiusura prima di prenotare. I bagagli si possono lasciare nell\'agenzia stessa se gli orari coincidono.',
      costiNoti: ['Christ Church 22,95-24,95 £ (fine 2026)'],
    },
    {
      numero: 6,
      titolo: 'Bibury, Bourton-on-the-Water e le Slaughter',
      paginaSito: '/destinazioni/inghilterra/cotswolds',
      racconto:
        'Si parte presto per arrivare a Bibury prima dei pullman: Arlington Row, la fila di cottage di pietra sul fiume Coln, si vede in mezz\'ora, senza entrare nei giardini perché le case sono abitate. Poi Bourton-on-the-Water, il paese più turistico, con il fiume basso e i ponticelli. Il pomeriggio si lascia l\'auto e si cammina tra Lower e Upper Slaughter, circa un miglio tra i prati, passando dal vecchio mulino. Si chiude a Stow, con la porta della chiesa di St Edward incorniciata da due tassi.',
      tratte: [
        { da: 'Stow-on-the-Wold', a: 'Bibury', km: 33, minuti: 31 },
        { da: 'Bibury', a: 'Bourton-on-the-Water', km: 24, minuti: 28 },
        { da: 'Lower Slaughter', a: 'Upper Slaughter', km: 1.6, minuti: 30, mezzo: 'a piedi' },
        { da: 'Bourton-on-the-Water', a: 'Stow-on-the-Wold', km: 7, minuti: 8 },
      ],
      luoghi: [
        { nome: 'Bibury e Arlington Row', gps: [51.7584, -1.8348], biglietto: 'Gratuito; parcheggio a pagamento con pochi posti', nota: 'Prima delle 9 il villaggio è quasi vuoto.', fonti: ['osm'] },
        { nome: 'Bourton-on-the-Water', gps: [51.886, -1.759], biglietto: 'Gratuito; parcheggi a pagamento ai bordi del centro', fonti: ['osm'] },
        { nome: 'Lower e Upper Slaughter', gps: [51.906, -1.777], nota: 'A Lower Slaughter quasi non si parcheggia: meglio lasciare l\'auto a Bourton o a Upper Slaughter. I cancelli dei campi si richiudono.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Seconda notte nella zona di Stow-on-the-Wold.',
      nota: 'Scarpe impermeabili: i prati sono spesso bagnati. Le strade di campagna sono strette, con piazzole per lasciar passare.',
    },
    {
      numero: 7,
      titolo: 'Chipping Campden, Broadway, Castle Combe e Bath',
      paginaSito: '/destinazioni/inghilterra/cotswolds',
      racconto:
        'La mattina le Cotswolds del nord: Chipping Campden con il mercato coperto del Seicento del National Trust e la partenza del Cotswold Way, poi Broadway con la via larga e la Broadway Tower sulla collina. Poi la tratta più lunga verso sud fino a Castle Combe, nel Wiltshire, con il ponte sul torrente: si parcheggia in alto e si scende a piedi in dieci minuti. A Bath nel tardo pomeriggio, e l\'auto si restituisce prima di andare in hotel.',
      tratte: [
        { da: 'Stow-on-the-Wold', a: 'Chipping Campden', km: 17, minuti: 15 },
        { da: 'Chipping Campden', a: 'Broadway', km: 11, minuti: 10 },
        { da: 'Broadway', a: 'Castle Combe', km: 88, minuti: 80, nelMioViaggio: 'circa un\'ora e mezza da Chipping Campden' },
        { da: 'Castle Combe', a: 'Bath', km: 23, minuti: 31, nelMioViaggio: 'circa mezz\'ora' },
      ],
      luoghi: [
        { nome: 'Chipping Campden', gps: [52.052, -1.779], nota: 'Market Hall del 1627, del National Trust, sempre visibile.', fonti: ['osm'] },
        { nome: 'Broadway Tower', indirizzo: 'Middle Hill, Broadway WR12 7LB', web: 'broadwaytower.co.uk', gps: [52.02417, -1.83583], nota: 'A pagamento; orari e prezzo da vedere sul sito.', fonti: ['broadway', 'osm'] },
        { nome: 'Castle Combe', gps: [51.493, -2.229], biglietto: 'Gratuito', nota: 'Nel villaggio non si parcheggia: parcheggio in alto e dieci minuti a piedi.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Bath, centro georgiano: tutto a piedi.',
      nota: 'Guida a sinistra: alle rotatorie si gira in senso orario e la precedenza è di chi è già dentro, da destra. In centro a Bath si guida piano e i parcheggi costano.',
    },
    {
      numero: 8,
      titolo: 'Bath e il rientro a Londra',
      paginaSito: '/destinazioni/inghilterra/bath',
      racconto:
        'Le Roman Baths all\'apertura, con il biglietto online e l\'audioguida compresa: la grande vasca, le terme sotterranee e il tempio di Sulis Minerva in circa due ore. Accanto l\'Abbazia, poi il Circus, il Royal Crescent e il Pulteney Bridge, con i negozi sopra e la cascata dell\'Avon sotto. Nel pomeriggio il treno da Bath Spa a Paddington.',
      tratte: [
        { da: 'Bath Spa', a: 'Londra Paddington', km: 172, minuti: 90, mezzo: 'treno GWR', nelMioViaggio: 'circa un\'ora e mezza' },
        { da: 'Paddington', a: 'Heathrow', km: 26, minuti: 35, mezzo: 'Elizabeth line o Heathrow Express' },
      ],
      luoghi: [
        { nome: 'Roman Baths', indirizzo: 'Abbey Church Yard, Bath BA1 1LZ', orari: 'In inverno 9-18, ultimo ingresso alle 17; il 24 dicembre ultimo ingresso alle 16:15, chiuso il 25 e 26 dicembre', biglietto: 'Da 23,50 £ online nei feriali di novembre e dicembre 2026, 26,50 nel fine settimana; fino a circa 33 £ nei mesi di punta; 2 £ in più alla cassa', web: 'romanbaths.co.uk', gps: [51.3809, -2.3595], nota: 'Chi visita a novembre o dicembre torna a gennaio o febbraio con un biglietto da 1 £.', fonti: ['romanbaths', 'osm'] },
        { nome: 'Abbazia di Bath', indirizzo: 'Bath BA1 1LT', orari: 'Lun-ven 10-17:30, sabato 10-18, domenica 13-15:30', biglietto: '9 £; audioguida 3,50 £; torre solo con visita guidata', web: 'bathabbey.org', gps: [51.38139, -2.35889], fonti: ['bathabbey', 'osm'] },
        { nome: 'No. 1 Royal Crescent', indirizzo: '1 Royal Crescent, Bath BA1 2LR', orari: 'Mar-dom 10-17:30, ultimo ingresso 16:30; chiuso il 25-26 dicembre', biglietto: '16 £', web: 'no1royalcrescent.org.uk', gps: [51.38694, -2.36833], fonti: ['no1', 'osm'] },
        { nome: 'Pulteney Bridge', gps: [51.38306, -2.35778], biglietto: 'Gratuito', nota: 'La vista migliore è dalla riva o dai Parade Gardens.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Rientro: chi vola la sera stessa da Heathrow conta almeno quattro ore tra Bath e il gate.',
      costiNoti: ['Roman Baths da 23,50 £ online (fine 2026)', 'Abbazia 9 £'],
    },
  ],
  mappa: {
    percorso: ['Londra', 'Oxford', 'Stow', 'Bibury', 'Bourton', 'Chipping', 'Broadway', 'Castle Combe', 'Bath'],
    ritorno: ['Bath', 'Londra'],
    legenda: 'Linea piena: treno Londra-Oxford e auto da Oxford a Bath. Tratteggio: treno di rientro Bath Spa-Paddington.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap): nelle Cotswolds strade strette e trattori li allungano. Treni: distanza lungo la linea, tempi indicativi dei servizi veloci; orari reali su National Rail.',
    notaTempiFonti: ['osrm', 'nationalrail'],
    scalaKm: 25,
  },
  primaDiPartire: [
    ...primaDiPartireUK,
    {
      titolo: 'Auto e noleggio',
      righe: [
        { voce: 'Dove', valore: 'Ritiro a Oxford e riconsegna a Bath: in città l\'auto è solo un costo. Il supplemento per la sola andata va chiesto nel preventivo.' },
        { voce: 'Congestion Charge', valore: 'Nel centro di Londra 18 £ al giorno (21 £ se pagata entro il terzo giorno dopo), lun-ven 7-18, sabato, domenica e festivi 12-18. Non si paga da Natale a Capodanno. In più c\'è la ULEZ per i veicoli più inquinanti.', fonti: ['tfl-cc'] },
        { voce: 'Cambio manuale', valore: 'Le auto a noleggio base sono spesso col cambio manuale, da usare con la mano sinistra: chi non è abituato prenota l\'automatico.' },
        { voce: 'Il mio consiglio', valore: 'La guida a sinistra per me è ok, ma bisogna allenarsi. E in campagna ogni tanto le strade possono essere strette.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: '6 giorni', valore: 'Tre giorni a Londra, uno a Oxford e due nelle Cotswolds; si rientra in treno da Moreton-in-Marsh, senza Bath.' },
        { voce: 'Senza auto', valore: 'Treno fino a Moreton-in-Marsh, una notte lì e un tour organizzato dei villaggi; Bath in treno da Londra.' },
        { voce: 'Con la Scozia', valore: 'Da Londra a Edimburgo in treno o in aereo, poi l\'itinerario Scozia in auto del sito.' },
        { voce: 'Con il mare', valore: 'Il percorso Brighton e Seven Sisters del sito si aggiunge prima o dopo Londra.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaUK,
    ambasciata: ambasciataUK,
    ospedali: [
      { nome: 'St Thomas\' Hospital', cosa: 'Londra centro, davanti al Parlamento; pronto soccorso aperto 24 ore', indirizzo: 'Westminster Bridge Road, London SE1 7EH', telefono: '+44 20 7188 7188', stato: 'ufficiale', fonti: ['st-thomas'] },
      { nome: 'John Radcliffe Hospital', cosa: 'Oxford, pronto soccorso', indirizzo: 'Headley Way, Headington, Oxford OX3 9DU', telefono: '+44 300 304 7777 · reception A&E +44 1865 740400', stato: 'ufficiale', fonti: ['jr'] },
      { nome: 'Cheltenham General Hospital', cosa: 'Cotswolds: pronto soccorso con medici 8-20, di notte unità per traumi minori', indirizzo: 'Sandford Road, Cheltenham GL53 7AN (ingresso da College Road)', stato: 'ufficiale', avviso: 'Di notte le ambulanze vanno al Gloucestershire Royal Hospital di Gloucester. Per un\'emergenza si chiama il 999.', fonti: ['cheltenham'] },
      { nome: 'Royal United Hospital', cosa: 'Bath, pronto soccorso aperto 24 ore', indirizzo: 'Combe Park, Bath BA1 3NG', telefono: '+44 1225 428331', stato: 'ufficiale', fonti: ['ruh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Transport for London', cosa: 'Metropolitana, bus, tariffe, Congestion Charge', web: 'tfl.gov.uk', stato: 'ufficiale', fonti: ['tfl-cc'] },
        { nome: 'National Rail', cosa: 'Orari e biglietti dei treni Paddington-Oxford e Bath-Paddington', web: 'nationalrail.co.uk', stato: 'ufficiale', fonti: ['nationalrail'] },
        { nome: 'GOV.UK ETA', cosa: 'L\'unico sito ufficiale per l\'ETA, oltre all\'app UK ETA', web: 'gov.uk/eta', stato: 'ufficiale', fonti: ['eta'] },
      ],
    },
    {
      gruppo: 'Attrazioni',
      voci: [
        { nome: 'Historic Royal Palaces', cosa: 'Torre di Londra, Hampton Court, Kensington Palace', web: 'hrp.org.uk', stato: 'ufficiale', fonti: ['hrp'] },
        { nome: 'Westminster Abbey', cosa: 'Biglietti a orario', web: 'westminster-abbey.org', stato: 'ufficiale', fonti: ['abbey'] },
        { nome: 'Christ Church, Oxford', cosa: 'Biglietti e chiusure del college', web: 'chch.ox.ac.uk', stato: 'ufficiale', fonti: ['chch'] },
        { nome: 'The Roman Baths', cosa: 'Biglietti a data e ora', web: 'romanbaths.co.uk', stato: 'ufficiale', fonti: ['romanbaths'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Londra' },
      { voce: 'ETA', costo: '20 £ a persona' },
      { voce: 'Da Heathrow al centro', costo: '5,90 £ Piccadilly line · 15,50 £ Elizabeth line' },
      { voce: 'Metropolitana in zona 1-2', costo: 'massimo 8,90 £ al giorno', nota: 'tetto con il contactless' },
      { voce: 'British Museum, National Gallery, Tate Modern, Natural History Museum', costo: 'gratuiti' },
      { voce: 'Abbazia di Westminster', costo: 'circa 31-32 £' },
      { voce: 'Torre di Londra', costo: 'circa 37-38 £' },
      { voce: 'London Eye', costo: 'da circa 29 £ online' },
      { voce: 'Treno Paddington-Oxford e Bath-Paddington', nota: 'da guardare su National Rail: Advance e Off-Peak costano molto meno' },
      { voce: 'Christ Church', costo: '22,95-24,95 £' },
      { voce: 'Auto a noleggio per 3 giorni e carburante', nota: 'più il supplemento di sola andata' },
      { voce: 'Roman Baths', costo: 'da 23,50 £ online' },
      { voce: 'Hotel, 7 notti', nota: 'Londra è la voce più cara del viaggio' },
      { voce: 'Pasti e pub' },
    ],
    nota: 'Prezzi ufficiali di fine 2026 per adulto. Dove manca la cifra non c\'è un dato verificato: dipende da date e anticipo.',
    cambio: 'Cambio di riferimento: 1 € = 0,834 £ (BCE, 2/12/2026). 10 £ sono circa 12 €.',
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto (la carta d\'identità non basta)', 'ETA collegata al passaporto', 'TEAM e polizza di viaggio', 'Patente italiana e carta di credito del guidatore', 'Prenotazioni di Torre, Roman Baths e auto', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca impermeabile leggera', 'Strati: maglione o pile', 'Scarpe comode per camminare in città', 'Scarpe impermeabili per i prati delle Cotswolds', 'Ombrello piccolo'] },
    { gruppo: 'Tecnica', voci: ['Adattatore per prese tipo G', 'Una sola carta contactless per i mezzi (o un solo telefono)', 'Power bank', 'Supporto per il telefono in auto e mappe offline delle Cotswolds'] },
  ],
  lingua: linguaInglese,
  frasario: frasarioInglese,
  numeri: numeriInglese,
  pagineSito: [
    { titolo: 'Il viaggio: Londra e le Cotswolds in 8 giorni', path: '/viaggi/londra-cotswolds' },
    { titolo: 'Inghilterra, la scheda', path: '/destinazioni/inghilterra' },
    { titolo: 'Londra', path: '/destinazioni/inghilterra/londra' },
    { titolo: 'Oxford', path: '/destinazioni/inghilterra/oxford' },
    { titolo: 'Cotswolds', path: '/destinazioni/inghilterra/cotswolds' },
    { titolo: 'Bath', path: '/destinazioni/inghilterra/bath' },
    { titolo: 'Brighton, le Seven Sisters e il Tamigi', path: '/viaggi/brighton-seven-sisters' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Prezzi e orari cambiano spesso, soprattutto a Natale: prima di pagare guarda sempre la fonte ufficiale.',
  nonVerificato: [
    'Prezzi di Abbazia di Westminster, Torre di Londra e London Eye: i siti ufficiali non rispondono ai controlli automatici, cifre dalla scheda del sito di novembre 2026',
    'Orari 2026 di British Museum, National Gallery e Natural History Museum: dalla scheda del sito, non riaperti a dicembre',
    'Prezzi di Christ Church, Abbazia di Bath e No. 1 Royal Crescent: dalla scheda del sito di novembre 2026',
    'Prezzo e orari di Broadway Tower (il sito ha il certificato scaduto)',
    'Tariffe dei treni GWR Paddington-Oxford e Bath-Paddington',
    'Prezzi dell\'Heathrow Express e dei parcheggi di Bibury e Bourton',
    'Centralino del Cheltenham General Hospital',
    'Nomi di hotel e ristoranti: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiPaeseUK,
    { id: 'tfl-cc', titolo: 'Transport for London, Congestion Charge', url: 'https://tfl.gov.uk/modes/driving/congestion-charge' },
    { id: 'abbey', titolo: 'Westminster Abbey, visite', url: 'https://www.westminster-abbey.org/visit-us/' },
    { id: 'bm', titolo: 'British Museum, visita', url: 'https://www.britishmuseum.org/visit' },
    { id: 'ng', titolo: 'National Gallery', url: 'https://www.nationalgallery.org.uk/' },
    { id: 'hrp', titolo: 'Historic Royal Palaces, Tower of London', url: 'https://www.hrp.org.uk/tower-of-london/' },
    { id: 'tate', titolo: 'Tate Modern', url: 'https://www.tate.org.uk/visit/tate-modern' },
    { id: 'borough', titolo: 'Borough Market', url: 'https://boroughmarket.org.uk/' },
    { id: 'nhm', titolo: 'Natural History Museum, visita', url: 'https://www.nhm.ac.uk/visit.html' },
    { id: 'bodleian', titolo: 'Bodleian Libraries, visite', url: 'https://visit.bodleian.ox.ac.uk/' },
    { id: 'chch', titolo: 'Christ Church, Oxford', url: 'https://www.chch.ox.ac.uk/' },
    { id: 'broadway', titolo: 'Broadway Tower', url: 'https://www.broadwaytower.co.uk/' },
    { id: 'romanbaths', titolo: 'The Roman Baths', url: 'https://www.romanbaths.co.uk/' },
    { id: 'bathabbey', titolo: 'Bath Abbey', url: 'https://www.bathabbey.org/' },
    { id: 'no1', titolo: 'No. 1 Royal Crescent', url: 'https://no1royalcrescent.org.uk/' },
    { id: 'jr', titolo: 'Oxford University Hospitals, pronto soccorso', url: 'https://ouh.nhs.uk/services/departments/acute-emergency/emergency-department' },
    { id: 'cheltenham', titolo: 'Gloucestershire Hospitals, A&E Cheltenham', url: 'https://www.gloshospitals.nhs.uk/your-visit/our-wards/ande-cheltenham/' },
    { id: 'ruh', titolo: 'Royal United Hospitals Bath, Emergency Department', url: 'https://ruh.nhs.uk/patients/emergency/contact_us.asp' },
  ],
}
