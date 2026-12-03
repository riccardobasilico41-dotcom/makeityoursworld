import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from './types'

/**
 * Guida PDF «Lofoten in 7 giorni» (luglio 2025). Il racconto viene da
 * src/content/viaggi/01-lofoten-estate-2025.md, un viaggio fatto da Rick
 * dal 6 al 13 luglio 2025: la prima persona è sua.
 *
 * Documenti, ambasciata, numeri, ospedali, prezzi e traghetti verificati sul
 * web il 2/12/2026 (Viaggiare Sicuri, siti ufficiali di musei e operatori,
 * listini dei traghetti). Cambio BCE del 2/12/2026.
 * Distanze e tempi: OSRM su dati OpenStreetMap, traffico libero.
 * Coordinate: OpenStreetMap, riprese dalle schede del sito dove c'erano.
 *
 * Le sezioni di Paese (documenti, soldi, emergenze, frasario) sono esportate
 * qui sotto e riusate dalla guida di Tromsø.
 */

/* ------------------------------------------------------------------ */
/* Sezioni comuni Norvegia (usate anche da tromso.ts)                  */
/* ------------------------------------------------------------------ */

export const fontiNorvegia: FonteGuida[] = [
  { id: 'vs-no', titolo: 'Viaggiare Sicuri (Farnesina), scheda Norvegia (agg. 18/8/2026)', url: 'https://www.viaggiaresicuri.it/schede_paese/NOR.json' },
  { id: 'amb-oslo', titolo: 'Ambasciata d\'Italia a Oslo', url: 'https://amboslo.esteri.it/it/' },
  { id: 'bce', titolo: 'Banca centrale europea, cambi di riferimento (2/12/2026)', url: 'https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml' },
  { id: 'yr', titolo: 'Yr (istituto meteorologico norvegese), previsioni', url: 'https://www.yr.no/' },
  { id: 'varsom', titolo: 'Varsom, bollettini valanghe e allerte', url: 'https://varsom.no/en/' },
  { id: 'osm', titolo: 'OpenStreetMap / Nominatim (coordinate)', url: 'https://nominatim.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap', url: 'https://router.project-osrm.org' },
]

export const documentiNorvegia: RigaTabella[] = [
  { voce: 'Documento', valore: 'Passaporto o carta d\'identità elettronica (CIE), validi per tutto il soggiorno. In banca o per un bonifico può servire il passaporto.', fonti: ['vs-no'] },
  { voce: 'Visto', valore: 'Non serve. La Norvegia non è nell\'UE ma è in area Schengen.', fonti: ['vs-no'] },
  { voce: 'EES ed ETIAS', valore: 'Il sistema EES (impronte e foto alla frontiera) è attivo ma registra solo i cittadini extra-UE: per un italiano non cambia nulla. ETIAS non è ancora attivo.' },
  { voce: 'Svalbard', valore: 'Sono fuori da Schengen: chi ci va passa i controlli di frontiera e deve avere una polizza sanitaria, perché lì la TEAM non vale.', fonti: ['vs-no'] },
  { voce: 'Dogana', valore: 'Contanti fino a 25.000 NOK senza dichiarazione. Merci in franchigia fino a 6.000 NOK. Alcolici molto limitati: 1 litro di superalcolici e 1,5 litri di vino, oppure le quote alternative del sito toll.no.', fonti: ['vs-no'] },
]

export const saluteNorvegia: RigaTabella[] = [
  { voce: 'Sanità', valore: 'Strutture di buon livello. Con la tessera sanitaria (TEAM) si hanno le cure urgenti del sistema pubblico. Conviene comunque una polizza con spese mediche e rimpatrio.', fonti: ['vs-no'] },
  { voce: 'Vaccini', valore: 'Nessuno obbligatorio né consigliato in particolare.', fonti: ['vs-no'] },
  { voce: 'Farmaci', valore: 'Le liste dei farmaci con ricetta sono diverse dalle nostre: porta di scorta quelli che prendi.', fonti: ['vs-no'] },
  { voce: 'Guardia medica', valore: 'Per i problemi non gravi si chiama il 116 117 (legevakt): ti dicono dove andare.', fonti: ['vs-no'] },
]

export const soldiNorvegia: RigaTabella[] = [
  { voce: 'Valuta', valore: 'Corona norvegese (NOK). Il 2 dicembre 2026 1 € valeva 10,68 NOK: 100 NOK sono circa 9,40 €.', fonti: ['bce', 'vs-no'] },
  { voce: 'Carte', valore: 'Paese quasi senza contanti: si paga con la carta anche il caffè e il traghetto. Visa e Mastercard accettate ovunque.', fonti: ['vs-no'] },
  { voce: 'Contanti', valore: 'Qualche centinaio di corone per i piccoli posti lungo la strada che prendono solo contanti o app norvegesi (Vipps).' },
  { voce: 'Alcol', valore: 'Al supermercato solo bevande fino al 4,7%, con orari limitati; vino e superalcolici solo nei negozi di Stato Vinmonopolet. Di norma è vietato bere alcolici all\'aperto.', fonti: ['vs-no'] },
  { voce: 'Mance', valore: 'Non sono un obbligo. Per un buon servizio al ristorante si arrotonda o si lascia il 5-10%.' },
]

export const telefonoNorvegia: RigaTabella[] = [
  { voce: 'Fuso orario', valore: 'Stessa ora dell\'Italia, ora legale compresa (stesse date).', fonti: ['vs-no'] },
  { voce: 'Roaming', valore: 'La Norvegia è nello Spazio economico europeo: il roaming funziona come in Italia, nei limiti della tua offerta. Non serve una SIM locale.', fonti: ['vs-no'] },
  { voce: 'Prefissi', valore: 'Per chiamare la Norvegia +47 (0047); dalla Norvegia all\'Italia 0039.', fonti: ['vs-no'] },
  { voce: 'Corrente', valore: '230 V, prese C e F come le Schuko: le spine italiane piatte entrano, per quelle a tre poli in fila (tipo L) serve un adattatore.' },
  { voce: 'Meteo', valore: 'Le previsioni affidabili sono su yr.no (anche app).', fonti: ['yr', 'vs-no'] },
]

export const guidaNorvegia: RigaTabella[] = [
  { voce: 'Patente', valore: 'Basta quella italiana.', fonti: ['vs-no'] },
  { voce: 'Alcol alla guida', valore: 'Limite 0,2 per mille: in pratica zero. Arresto, ritiro della patente e multe pesantissime.', fonti: ['vs-no'] },
  { voce: 'Velocità', valore: 'Di norma 30-50 km/h nei centri, 60-80 fuori, 80-100 sulle strade principali. Controlli frequenti e multe fino a circa 1.000 €.', fonti: ['vs-no'] },
  { voce: 'Regole', valore: 'Anabbaglianti accesi anche di giorno. Cellulare in mano vietato. Attenzione ai cartelli di alci e renne: in caso di incidente con un animale si avvisa il 175.', fonti: ['vs-no'] },
  { voce: 'Gasolio', valore: 'Non fare il pieno alle pompe del gasolio agricolo: controlli frequenti e multe altissime.', fonti: ['vs-no'] },
  { voce: 'Pedaggi', valore: 'Strade, tunnel e traghetti si pagano con l\'AutoPASS: le auto a noleggio hanno il tag e il noleggiatore addebita i passaggi dopo, spesso con una commissione. Chiedilo al ritiro.' },
  { voce: 'Informazioni stradali', valore: '175, 24 ore su 24.', fonti: ['vs-no'] },
]

export const sicurezzaNorvegia: RigaTabella[] = [
  { voce: 'Criminalità', valore: 'Molto bassa. Normale attenzione in stazioni, aeroporti e attrazioni affollate.', fonti: ['vs-no'] },
  { voce: 'Montagna', valore: 'I rischi veri sono meteo e terreno. Prima di un\'escursione guarda le previsioni, avvisa l\'alloggio di dove vai e quando torni, non andare da solo in posti impervi.', fonti: ['vs-no'] },
  { voce: 'Registrati', valore: 'Su dovesiamonelmondo.it o con l\'app Viaggiare Sicuri.', fonti: ['vs-no'] },
  { voce: 'Leggi da sapere', valore: 'Pene severe per le droghe, anche per uso personale. Qualsiasi violenza fisica sui minori, anche uno schiaffo «educativo», è reato e viene denunciata.', fonti: ['vs-no'] },
]

export const numeriEmergenzaNorvegia: RigaTabella[] = [
  { voce: 'Polizia', valore: '112', fonti: ['vs-no'] },
  { voce: 'Vigili del fuoco', valore: '110', fonti: ['vs-no'] },
  { voce: 'Ambulanza, emergenze sanitarie gravi', valore: '113', fonti: ['vs-no'] },
  { voce: 'Guardia medica (legevakt), casi non gravi', valore: '116 117', fonti: ['vs-no'] },
  { voce: 'Informazioni stradali', valore: '175', fonti: ['vs-no'] },
  { voce: 'Soccorso stradale NAF', valore: '08505', fonti: ['vs-no'] },
]

export const ambasciataOslo: ContattoGuida = {
  nome: 'Ambasciata d\'Italia a Oslo',
  cosa: 'Ambasciata e ufficio consolare per tutta la Norvegia',
  indirizzo: 'Inkognitogata 7, 0258 Oslo',
  telefono: '+47 23 08 49 00 · emergenze fuori orario +47 92 42 42 70 · ambasciata.oslo@esteri.it · consolato.oslo@esteri.it',
  web: 'amboslo.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-no', 'amb-oslo'],
}

export const linguaNorvegia: Guida['lingua'] = {
  nome: 'Norvegese (bokmål)',
  pronuncia: 'Accanto a ogni frase c\'è la pronuncia all\'italiana. «å» si legge come una «o» aperta, «ø» come la «eu» francese, «æ» come una «e» aperta, «y» come la «u» francese (qui «ü»), «j» come la «i» di «ieri». Quasi tutti parlano un ottimo inglese.',
}

export const frasarioNorvegia: Guida['frasario'] = [
  {
    gruppo: 'Saluti e cortesia',
    frasi: [
      { it: 'Ciao', loc: 'hài', scritto: 'Hei' },
      { it: 'Buongiorno (mattina)', loc: 'gu mòrn', scritto: 'God morgen' },
      { it: 'Arrivederci', loc: 'hà de', scritto: 'Ha det' },
      { it: 'Grazie · grazie mille', loc: 'tak · tùsen tak', scritto: 'Takk · Tusen takk' },
      { it: 'Per favore', loc: 'vèr so snil', scritto: 'Vær så snill' },
      { it: 'Prego (porgendo qualcosa)', loc: 'vèr so gu', scritto: 'Vær så god' },
      { it: 'Scusi', loc: 'ùn-sciül', scritto: 'Unnskyld' },
      { it: 'Sì · no', loc: 'ia · nài', scritto: 'Ja · Nei' },
      { it: 'Parla inglese?', loc: 'snàkker dü èngelsk?', scritto: 'Snakker du engelsk?' },
    ],
  },
  {
    gruppo: 'In giro e in auto',
    frasi: [
      { it: 'Dov\'è…?', loc: 'vur ær…?', scritto: 'Hvor er…?' },
      { it: 'Traghetto', loc: 'fèr-ie', scritto: 'ferje' },
      { it: 'Parcheggio', loc: 'parkéring', scritto: 'parkering' },
      { it: 'Strada chiusa', loc: 'stengt vài', scritto: 'stengt vei' },
      { it: 'Bagno', loc: 'tu-alètt', scritto: 'toalett' },
      { it: 'Quanto costa?', loc: 'va kòster de?', scritto: 'Hva koster det?' },
      { it: 'Posso pagare con la carta?', loc: 'kan iài betàle me kort?', scritto: 'Kan jeg betale med kort?' },
    ],
  },
  {
    gruppo: 'A tavola',
    frasi: [
      { it: 'Il conto, per favore', loc: 'kan iài fo ràining-en?', scritto: 'Kan jeg få regningen?' },
      { it: 'Acqua del rubinetto', loc: 'van fra spring-en', scritto: 'vann fra springen', nota: 'buona ovunque, spesso gratis al tavolo' },
      { it: 'Salute!', loc: 'skol', scritto: 'Skål!' },
      { it: 'Pesce · salmone · merluzzo', loc: 'fisk · laks · tòshk', scritto: 'fisk · laks · torsk' },
      { it: 'Girella alla cannella', loc: 'kanéil-bolle', scritto: 'kanelbolle' },
    ],
  },
  {
    gruppo: 'Emergenze',
    frasi: [
      { it: 'Aiuto!', loc: 'ielp!', scritto: 'Hjelp!' },
      { it: 'Chiamate un\'ambulanza', loc: 'ring ètter ambulànse', scritto: 'Ring etter ambulanse' },
      { it: 'Mi serve un medico', loc: 'iài trènger lèghe', scritto: 'Jeg trenger lege' },
      { it: 'Ospedale · guardia medica', loc: 'süke-hüs · lèghe-vakt', scritto: 'sykehus · legevakt' },
    ],
  },
]

export const numeriNorvegia: FraseGuida[] = [
  { it: '1', loc: 'en', scritto: 'en' },
  { it: '2', loc: 'tu', scritto: 'to' },
  { it: '3', loc: 'tre', scritto: 'tre' },
  { it: '4', loc: 'fìre', scritto: 'fire' },
  { it: '5', loc: 'fem', scritto: 'fem' },
  { it: '10', loc: 'ti', scritto: 'ti' },
  { it: '20', loc: 'ciùe', scritto: 'tjue' },
  { it: '50', loc: 'fèmti', scritto: 'femti' },
  { it: '100', loc: 'hùndre', scritto: 'hundre' },
  { it: '1.000', loc: 'tùsen', scritto: 'tusen' },
]

/* ------------------------------------------------------------------ */
/* Guida Lofoten                                                       */
/* ------------------------------------------------------------------ */

export const guidaLofotenEstate2025: Guida = {
  slug: 'lofoten-estate-2025',
  tripSlug: 'lofoten-estate-2025',
  paese: 'Norvegia',
  titolo: 'Lofoten',
  sottotitolo: 'Sette giorni d\'estate polare da Oslo alle Lofoten: Trollfjord in gommone, Reinebringen, la spiaggia di Bunes, Å e due basi fisse. Traghetti, strade, prezzi e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Le Lofoten le ho girate dal 6 al 13 luglio 2025, con amici: volo su Oslo, volo interno per Bodø, un\'auto a noleggio e qualche traghetto. Due basi fisse, Svolvær e un rorbu a Nesland, da cui uscire ogni giorno.',
    'Di quel viaggio mi è rimasta prima di tutto la luce: a luglio il sole di mezzanotte non tramonta. Poi le strade tra fiordi e montagne, dove ho capito che il viaggio vero era al volante. E la baia di Reine, dove non ho trovato parole migliori di un «wow».',
    'Qui ci sono le tratte con chilometri e tempi, i traghetti da prenotare, indirizzi, orari e prezzi dei posti, i numeri da avere in tasca. Ho ricontrollato tutto a dicembre 2026: molti orari estivi cambiano ogni anno, guarda i siti prima di partire.',
  ],
  cosaInPiu: [
    'Ogni tratta con chilometri e tempi, ogni luogo con orari, biglietto e QR per la mappa',
    'Traghetti Bognes-Lødingen, Reine-Vindstad e Moskenes-Bodø: quanto costano, quando prenotare, quanto prima arrivare',
    'Prezzi verificati: Trollfjord in RIB 1.195 NOK, Bodø-Moskenes 605 NOK più 250 di prenotazione, Flytoget 276 NOK',
    'Ambasciata a Oslo e agenzia consolare a Svolvær, guardia medica e ospedali da Oslo a Gravdal',
    'Budget, valigia per un luglio freddo, frasario norvegese con pronuncia',
  ],
  tappe: [
    { nome: 'Bodø', gps: [67.2877, 14.3677], giorno: 'G2 · G7', etichetta: 'sinistra' },
    { nome: 'Kjerringøy', gps: [67.5195, 14.7643], giorno: 'G7', etichetta: 'destra' },
    { nome: 'Bognes', gps: [68.2482, 15.881], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Lødingen', gps: [68.4136, 15.9935], giorno: 'G2', etichetta: 'destra' },
    { nome: 'Svolvær', gps: [68.23215, 14.57516], giorno: 'G2-3', etichetta: 'sotto' },
    { nome: 'Trollfjord', gps: [68.3628, 14.9361], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Henningsvær', gps: [68.1529, 14.2008], giorno: 'G3', etichetta: 'sotto' },
    { nome: 'Borg · Lofotr', gps: [68.24399, 13.75686], giorno: 'G4', etichetta: 'sopra' },
    { nome: 'Leknes', gps: [68.1477, 13.6116], giorno: 'G4', etichetta: 'sotto' },
    { nome: 'Nesland', gps: [68.0336, 13.3045], giorno: 'G4-6', etichetta: 'destra' },
    { nome: 'Ramberg', gps: [68.0962, 13.23793], giorno: 'G4-5', etichetta: 'sopra' },
    { nome: 'Bunes', gps: [67.97767, 12.96349], giorno: 'G5', etichetta: 'sinistra' },
    { nome: 'Reine', gps: [67.9325, 13.0888], giorno: 'G4-5', etichetta: 'destra' },
    { nome: 'Å', gps: [67.8814, 12.9821], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Moskenes', gps: [67.8998, 13.0438], giorno: 'G7', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Oslo',
      paginaSito: '/destinazioni/norvegia/oslo',
      racconto:
        'Siamo atterrati a Gardermoen verso l\'ora di pranzo e in una ventina di minuti di Flytoget eravamo in centro; il Citybox è a cinque minuti a piedi da Oslo S. Il pomeriggio è stato una lunga camminata: i giardini del Palazzo Reale, il lungomare di Aker Brygge, il museo Astrup Fearnley di Renzo Piano e infine l\'Opera, dove siamo saliti sul tetto a guardare città e mare. Al bar interno un tè caldo ci stava tutto, anche a luglio. Cena da Rorbua, ad Aker Brygge: cucina norvegese, porzioni generose, legno ovunque.',
      tratte: [
        { da: 'Aeroporto di Oslo-Gardermoen', a: 'Oslo S', km: 49, minuti: 19, mezzo: 'treno Flytoget', nelMioViaggio: 'una ventina di minuti' },
      ],
      luoghi: [
        { nome: 'Flytoget, treno dell\'aeroporto', orari: 'Un treno ogni 10 minuti, circa 19 minuti fino al centro', biglietto: '276 NOK adulti per Oslo S; sotto i 16 anni gratis con un adulto, studenti, 16-20 anni e over 67 a metà prezzo', web: 'flytoget.no', nota: 'Si paga con l\'app o appoggiando la carta contactless al lettore in stazione. I regionali Vy fanno la stessa tratta in poco più tempo e costano meno: l\'errore tipico è pagare il Flytoget senza accorgersene.', fonti: ['flytoget'] },
        { nome: 'Opera di Oslo, il tetto', indirizzo: 'Kirsten Flagstads plass 1, Oslo', gps: [59.9075, 10.7522], nota: 'Il tetto si percorre a piedi gratis, a ogni ora.', fonti: ['osm'] },
        { nome: 'Aker Brygge e Astrup Fearnley', gps: [59.90667, 10.72139], nota: 'Lungomare con ristoranti; il museo è a Tjuvholmen, in fondo al molo.', fonti: ['osm'] },
        { nome: 'Palazzo Reale e giardini', gps: [59.91722, 10.7275], nota: 'Il parco del palazzo è aperto e gratuito.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Rorbua', cosa: 'Cucina norvegese tradizionale, porzioni generose, prezzi nella media per Oslo. D\'estate conviene prenotare', indirizzo: 'Aker Brygge, Oslo', stato: 'usato', fonti: [] },
      ],
      dormire: 'Citybox Hotel Oslo, a 5 minuti a piedi da Oslo S: check-in automatico, camere essenziali e pulite. Chiedi una camera sul lato interno, quelle sulla strada sentono il tram.',
      costiNoti: ['Flytoget 276 NOK a tratta'],
    },
    {
      numero: 2,
      titolo: 'Oslo, Bodø e la strada per Svolvær',
      paginaSito: '/destinazioni/norvegia/bodo',
      racconto:
        'Partiti prima dell\'alba col primo Flytoget, il volo per Bodø è atterrato in mattinata. Ritirata l\'auto, un giro a piedi tra centro e molo; per una vista dall\'alto c\'è Nyholms Fort, a dieci minuti. Il pranzo l\'abbiamo preso da Bryggerikaia, panini «mega farciti», e mangiato al belvedere. Poi tre ore e un quarto di guida fino a Bognes, con due soste: il caffè Kate Koisk Husflid sul lago e la stazione di servizio di Mørsvikbotn. Traghetto per Lødingen e un\'ora e quaranta d\'auto fino a Svolvær, arrivati in serata. Cena da Bacalo, nella media.',
      tratte: [
        { da: 'Oslo S', a: 'Aeroporto di Oslo-Gardermoen', km: 49, minuti: 19, mezzo: 'treno Flytoget' },
        { da: 'Oslo-Gardermoen', a: 'Bodø', km: 800, minuti: 90, mezzo: 'volo interno', nelMioViaggio: 'in mattinata a Bodø' },
        { da: 'Aeroporto di Bodø', a: 'Bognes', km: 226, minuti: 231, nelMioViaggio: 'circa 3 ore e un quarto' },
        { da: 'Bognes', a: 'Lødingen', km: 20, minuti: 60, mezzo: 'traghetto' },
        { da: 'Lødingen', a: 'Svolvær', km: 102, minuti: 101, nelMioViaggio: 'circa un\'ora e quaranta' },
      ],
      luoghi: [
        { nome: 'Traghetto Bognes-Lødingen (Torghatten Nord)', biglietto: 'Auto fino a 6 m 187 NOK (elettrica 131), passeggeri e pedoni gratis (listino 2026)', web: 'torghatten.no', gps: [68.2482, 15.881], nota: 'Circa un\'ora di traversata. Non si prenota: si entra in ordine di arrivo e il pedaggio passa dall\'AutoPASS o si paga a bordo. Al molo 40 minuti prima.', fonti: ['ferge-bognes', 'torghatten'] },
        { nome: 'Aeroporto di Bodø', gps: [67.2692, 14.3653], nota: 'Il noleggio auto è nel terminal; il centro è a 1,5 km.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Bryggerikaia', cosa: 'Panini «mega farciti» da asporto, apre a metà mattina', indirizzo: 'Bodø, sul porto', stato: 'usato', fonti: [] },
        { nome: 'Kate Koisk Husflid', cosa: 'Caffè con vista su un lago. Solo contanti (NOK o euro) o app norvegese, niente bagno', stato: 'usato', fonti: [] },
        { nome: 'Mørsvikbotn Handel', cosa: 'Stazione di servizio con bagno gratuito e un laghetto davanti', indirizzo: 'Mørsvikbotn', stato: 'usato', fonti: [] },
        { nome: 'Bacalo', cosa: 'Cena a Svolvær, nella media', indirizzo: 'Svolvær', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nordis Apartment, Svolvær, due notti: appartamento con vista sul porto, finestroni, terrazza e angolo cottura.',
      nota: 'È la giornata più lunga del viaggio. Se il volo arriva tardi, spezza a Bodø e prendi il traghetto il mattino dopo.',
      costiNoti: ['Traghetto Bognes-Lødingen 187 NOK per l\'auto'],
    },
    {
      numero: 3,
      titolo: 'Trollfjord in gommone e Henningsvær',
      paginaSito: '/esperienze/norvegia/trollfjord-rib',
      racconto:
        'Colazione da Kringla, una panetteria ottima vicino agli appartamenti. Poi la prima vera emozione delle Lofoten: il gommone di Lofoten Explorer verso il Trollfjord, due ore con le tute termiche dell\'equipaggio, guide simpatiche e le aquile di mare a pochi metri dalla barca. È una delle cose più belle del viaggio. Nel pomeriggio Henningsvær: pranzo da Fiskekrogen sul canale, il famoso campo da calcio (rende molto di più dal drone che dal vivo) e il Festvågtind, più tecnico del Reinebringen. La sera Paleo Arctic, il ristorante migliore di tutto il viaggio.',
      tratte: [
        { da: 'Svolvær', a: 'Henningsvær', km: 25, minuti: 30, nelMioViaggio: 'mezz\'ora' },
        { da: 'Henningsvær', a: 'Svolvær', km: 25, minuti: 30 },
      ],
      luoghi: [
        { nome: 'Lofoten Explorer, Trollfjord & Sea Eagle Safari', indirizzo: 'Porto di Svolvær', biglietto: '1.195 NOK adulti, 950 NOK bambini', web: 'lofoten-explorer.no', gps: [68.23215, 14.57516], nota: 'Circa 2 ore. Forniscono tuta galleggiante, guanti, berretto, giubbotto, stivali e occhiali. D\'estate i posti finiscono: prenota prima di partire. Io aggiungerei sottoguanti e un cappellino tuo.', fonti: ['lofex', 'osm'] },
        { nome: 'Campo da calcio di Henningsvær', gps: [68.1525, 14.19723], nota: 'Si parcheggia a pagamento all\'ingresso del paese.', fonti: ['osm'] },
        { nome: 'Festvågtind', gps: [68.17806, 14.22527], nota: 'Partenza dal parcheggio sulla strada prima di Henningsvær: circa 3 km e 500 m di dislivello, circa 3 ore tra salita e discesa. Roccia e terreno sabbioso: servono scarpe con suola che tiene. Dopo 40 minuti un laghetto: a destra un belvedere facile, a sinistra la vetta.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Kringla Bakeri & Konditori', cosa: 'Panetteria per la colazione, vicino agli appartamenti', indirizzo: 'Torget 21, 8300 Svolvær', stato: 'usato', fonti: [] },
        { nome: 'Fiskekrogen', cosa: 'Pesce sul canale. Prenota e chiedi un tavolo alla finestra', indirizzo: 'Henningsvær', stato: 'usato', fonti: [] },
        { nome: 'Paleo Arctic', cosa: 'Il migliore del viaggio: un po\' più caro della media, qualità nettamente superiore. Prenota', indirizzo: 'Svolvær', stato: 'usato', fonti: [] },
      ],
      dormire: 'Nordis Apartment, Svolvær.',
      costiNoti: ['Trollfjord in RIB 1.195 NOK a persona'],
    },
    {
      numero: 4,
      titolo: 'Lofotr, il Reinebringen e Nesland',
      paginaSito: '/esperienze/norvegia/reinebringen',
      racconto:
        'Pieno di benzina e 55 minuti fino al Viking Museum di Borg: film introduttivo, esposizione curata e la ricostruzione della longhouse. Fuori si tira con l\'arco e l\'ascia; io ho lasciato perdere, tra il freddo e le attese. Pranzo al DIGG di Leknes, semplice e buono. Nel primo pomeriggio Reine e il Reinebringen: 1.978 scalini di pietra posati da sherpa nepalesi, 448 metri di dislivello in 1,1 km. Facile ma faticoso: io ci ho messo un\'ora e cinquanta in tutto, 45 minuti di salita, mezz\'ora in cima e mezz\'ora di discesa. La vista ripaga, ma solo con cielo sereno. Il mio ricordo: è stata una botta di fortuna, c\'era il sole con un vento fortissimo, e il giorno dopo è arrivata la pioggia. Cena al Ramberg Resort e passeggiata sulla spiaggia.',
      tratte: [
        { da: 'Svolvær', a: 'Lofotr Viking Museum (Borg)', km: 56, minuti: 62, nelMioViaggio: '55 minuti' },
        { da: 'Borg', a: 'Leknes', km: 13, minuti: 17 },
        { da: 'Leknes', a: 'Reine', km: 57, minuti: 60 },
        { da: 'Reine', a: 'Ramberg', km: 26, minuti: 30 },
        { da: 'Ramberg', a: 'Nesland', km: 15, minuti: 18 },
      ],
      luoghi: [
        { nome: 'Lofotr Viking Museum', indirizzo: 'Prestegårdsveien 4, 8360 Bøstad', orari: 'Tutti i giorni dal 1° maggio al 15 settembre; dal 1° novembre al 31 dicembre 2026 mercoledì e sabato 11-17', biglietto: '210 NOK adulti dal 16 settembre al 31 dicembre 2026; in alta stagione intorno ai 250 NOK (nel mio viaggio)', web: 'museumnord.no', gps: [68.24399, 13.75686], nota: 'Arco, ascia, cavalli e barca sono a parte e su prenotazione.', fonti: ['lofotr', 'osm'] },
        { nome: 'Reinebringen', indirizzo: 'Partenza dalla E10 poco a sud di Reine', biglietto: 'Scale gratuite; parcheggio a Reine 200 NOK per 3 ore (nel mio viaggio)', gps: [67.9261, 13.07532], nota: 'Tempo medio 2-4 ore. Con pioggia la roccia in cima scivola: rimandalo. Scendi piano, gli scalini sono alti e affollati.', fonti: ['osm'] },
        { nome: 'Spiaggia di Ramberg', gps: [68.0962, 13.23793], nota: 'Sabbia bianca a due passi dal resort.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'DIGG Restaurant', cosa: 'Pranzo semplice e buono, non memorabile', indirizzo: 'Leknes', stato: 'usato', fonti: [] },
        { nome: 'Ramberg Resort', cosa: 'Cena a due passi dalla spiaggia di Ramberg', indirizzo: 'Ramberg, Flakstad', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Flakstad, un rorbu privato sul fiordo a Nesland, tre notti: la sistemazione più isolata e silenziosa del viaggio. Porta spesa e una torcia. Il mio ricordo: il sole di mezzanotte l\'abbiamo visto da qui, con il fiordo davanti e il sole a filo del mare. È stato emozionante.',
      nota: 'Fai il pieno a Leknes: più a ovest i distributori sono pochi.',
      costiNoti: ['Parcheggio a Reine 200 NOK per 3 ore', 'Lofotr circa 250 NOK in alta stagione'],
    },
    {
      numero: 5,
      titolo: 'La spiaggia di Bunes',
      paginaSito: '/esperienze/norvegia/spiaggia-di-bunes',
      racconto:
        'Panini comprati alla Coop Prix di Reine e il traghetto del mattino per Vindstad: quaranta minuti tra pareti di roccia, tra i tratti più scenografici del viaggio. A Vindstad la prima tappa è stata la casetta gialla, una ex scuola diventata bar della comunità, con ottimi cinnamon roll. Poi il sentiero, quasi piano, oltre un piccolo cimitero e un colle, fino a Bunes: immensa, aperta sull\'oceano, chiusa tra pareti che cadono a picco. Piovigginava e tirava vento, ma la passeggiata non è faticosa. Pranzo al sacco, tisana e carte alla casetta in attesa del traghetto. La sera spesa a Ramberg e barbecue nel rorbu.',
      tratte: [
        { da: 'Nesland', a: 'Reine', km: 41, minuti: 48 },
        { da: 'Reine', a: 'Vindstad', km: 5, minuti: 40, mezzo: 'battello Reinefjorden', nelMioViaggio: 'quaranta minuti' },
        { da: 'Vindstad', a: 'Spiaggia di Bunes', km: 3, minuti: 50, mezzo: 'a piedi', nelMioViaggio: '40-50 minuti' },
      ],
      luoghi: [
        { nome: 'Battello Reine-Vindstad (Reinefjorden)', indirizzo: 'Molo dei battelli di Reine, a circa 300 m dal distributore', web: 'reisnordland.no', nota: 'Gestito da Charter i Nord, circa 40 minuti. Poche corse al giorno, di più d\'estate: orari e biglietti nelle app Reis Nordland o Entur. Anche con il posto prenotato, al molo mezz\'ora prima. Prezzo da verificare.', fonti: ['reinefjord', 'bunes-vl'] },
        { nome: 'Spiaggia di Bunes (Bunessanden)', gps: [67.97767, 12.96349], nota: 'Circa 2,8 km dal molo, sentiero facile. Si può campeggiare, lontano dalla parete di Helvetestinden per le frane; niente fuochi che rovinano la vegetazione, rifiuti da riportare indietro. Siamo nel parco nazionale di Lofotodden: droni vietati. A Vindstad non ci sono negozi.', fonti: ['bunes-vl', 'osm'] },
      ],
      mangiare: [
        { nome: 'La casetta gialla di Vindstad', cosa: 'Ex scuola diventata bar della comunità, gestita da volontari: cinnamon roll, dolci, tisane. Non sempre aperta', indirizzo: 'Vindstad', stato: 'usato', fonti: [] },
        { nome: 'Supermercato di Ramberg', cosa: 'Più fornito ed economico della Coop di Reine; solo birra, niente vino né superalcolici', indirizzo: 'Ramberg', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Flakstad, Nesland.',
    },
    {
      numero: 6,
      titolo: 'Å e il sentiero verso Nusfjord',
      paginaSito: '/esperienze/norvegia/museo-dei-pescatori',
      racconto:
        'Cinquanta minuti d\'auto fino ad Å, il paese dal nome più corto del mondo. Prima la storica bakery, pochi posti e dolci ottimi, poi la visita guidata in inglese del Museo dei Pescatori: un\'ora che fa capire come vivevano le comunità delle Lofoten, interessante anche sotto la pioggia. Pranzo a Sakrisøy da Anita\'s Seafood, panini, zuppe e sushi con vista sul fiordo. Nel pomeriggio, appena il cielo si è aperto, la camminata da Nesland verso Nusfjord: circa 11 km andata e ritorno lungo il fiordo, tra bosco e roccia, senza difficoltà. Cena nel rorbu con gli avanzi della grigliata.',
      tratte: [
        { da: 'Nesland', a: 'Å', km: 50, minuti: 57, nelMioViaggio: 'cinquanta minuti' },
        { da: 'Å', a: 'Sakrisøy', km: 12, minuti: 16 },
        { da: 'Sakrisøy', a: 'Nesland', km: 40, minuti: 45 },
        { da: 'Nesland', a: 'Nusfjord e ritorno', km: 11, minuti: 180, mezzo: 'a piedi' },
      ],
      luoghi: [
        { nome: 'Museo dei Pescatori (Norsk Fiskeværsmuseum)', indirizzo: 'Åvegen 21, 8392 Sørvågen (Å)', orari: 'Dal 1° novembre al 6 dicembre 2026 tutti i giorni 9-15, chiuso dal 7 dicembre al 2 gennaio; d\'estate orari più lunghi', biglietto: '125 NOK adulti (autunno 2026)', web: 'museumnord.no', gps: [67.8808, 12.9818], nota: 'Visite guidate quasi tutti i giorni: gli orari compaiono quando compri il biglietto.', fonti: ['fiskevaer', 'osm'] },
        { nome: 'Nusfjord', gps: [68.0354, 13.3477], nota: 'D\'estate si paga un biglietto per entrare nel villaggio (circa 100 NOK negli ultimi anni). Chi dorme o prenota al ristorante non lo paga.', fonti: ['nusfjord', 'osm'] },
      ],
      mangiare: [
        { nome: 'Bakery storica di Å', cosa: 'Pochi posti a sedere, dolci ottimi', indirizzo: 'Å i Lofoten', stato: 'usato', fonti: [] },
        { nome: 'Anita\'s Seafood', cosa: 'Panini farciti, zuppe e sushi con vista sul fiordo; si ordina al bancone. Aperto d\'estate', indirizzo: 'Sakrisøy', gps: [67.94109, 13.11064], stato: 'usato', fonti: ['osm'] },
      ],
      dormire: 'Casa Flakstad, Nesland, ultima notte sulle isole.',
    },
    {
      numero: 7,
      titolo: 'Moskenes, Bodø e rientro a Oslo',
      paginaSito: '/destinazioni/norvegia/bodo',
      racconto:
        'Sveglia prima dell\'alba per il traghetto del mattino da Moskenes a Bodø. Colazione da Melkebaren, servizio lento. Poi la spiaggia di Mjelle, piacevole ma anonima dopo quello che avevamo visto, e il traghetto di dieci minuti per Misten e Kjerringøy, restando in auto: Kjerringøy non mi ha entusiasmato, ma riempie qualche ora. Rientro col traghetto del primo pomeriggio, un po\' di spiaggia, pieno, riconsegna dell\'auto e volo per Oslo, atterrati in serata. Ultima cena da Café Sara, semplice e aperto fino a tardi.',
      tratte: [
        { da: 'Nesland', a: 'Moskenes', km: 46, minuti: 51 },
        { da: 'Moskenes', a: 'Bodø', km: 95, minuti: 195, mezzo: 'traghetto', nelMioViaggio: 'circa 3 ore e un quarto' },
        { da: 'Bodø', a: 'Spiaggia di Mjelle', km: 22, minuti: 26 },
        { da: 'Bodø', a: 'Kjerringøy (traghetto Festvåg-Misten compreso)', km: 42, minuti: 69 },
        { da: 'Bodø, centro', a: 'Aeroporto di Bodø', km: 7, minuti: 12 },
        { da: 'Bodø', a: 'Oslo-Gardermoen', km: 800, minuti: 90, mezzo: 'volo interno', nelMioViaggio: 'atterrati in serata' },
      ],
      luoghi: [
        { nome: 'Traghetto Moskenes-Bodø (Torghatten Nord)', biglietto: 'Auto fino a 6 m 605 NOK (elettrica 424), più 250 NOK di prenotazione; passeggeri e pedoni gratis (listino 2026)', web: 'torghatten.no', gps: [67.8998, 13.0438], nota: 'Circa 3 ore e un quarto di navigazione. D\'estate il posto per l\'auto va prenotato, senza si rischia di restare a terra. Al porto 40 minuti prima.', fonti: ['ferge-bodo', 'torghatten', 'osm'] },
        { nome: 'Spiaggia di Mjelle', gps: [67.4085, 14.6273], nota: 'Sabbia rossastra sotto le montagne, a nord di Bodø.', fonti: ['osm'] },
        { nome: 'Kjerringøy', gps: [67.5195, 14.7643], nota: 'Vecchio emporio commerciale dell\'Ottocento. Dal molo di Festvåg traghetto di 10 minuti per Misten: al molo mezz\'ora prima.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Melkebaren', cosa: 'Colazione a Bodø, servizio lento', indirizzo: 'Bodø', stato: 'usato', fonti: [] },
        { nome: 'Café Sara', cosa: 'Locale semplice aperto fino a tardi, perfetto dopo un volo. Nel weekend conviene prenotare', indirizzo: 'Oslo', stato: 'usato', fonti: [] },
      ],
      dormire: 'Citybox Hotel Oslo, prima del volo di rientro.',
      nota: 'Se il Bodø/Glimt gioca in casa, all\'Aspmyra Stadion: il calendario è sul sito del club.',
      costiNoti: ['Moskenes-Bodø 605 NOK per l\'auto più 250 di prenotazione'],
    },
  ],
  mappa: {
    percorso: ['Bodø', 'Bognes', 'Lødingen', 'Svolvær', 'Borg', 'Leknes', 'Ramberg', 'Nesland'],
    ritorno: ['Nesland', 'Moskenes', 'Bodø'],
    legenda: 'Linea piena: da Bodø a Svolvær con il traghetto Bognes-Lødingen, poi lungo la E10 fino a Nesland. Tratteggio: il traghetto Moskenes-Bodø. Oslo, inizio e fine del viaggio, è 800 km più a sud, fuori dalla mappa.',
    notaTempi: 'Tempi su strada senza traffico (OSRM su OpenStreetMap). D\'estate la E10 è lenta per camper e soste foto; i traghetti sono con i tempi dei listini, l\'attesa al molo è in più.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    { titolo: 'Documenti e ingresso', righe: documentiNorvegia },
    {
      titolo: 'Cosa prenotare prima',
      righe: [
        { voce: 'Trollfjord in RIB', valore: 'Con Lofoten Explorer, 1.195 NOK: d\'estate i posti finiscono. È l\'esperienza top del viaggio.', fonti: ['lofex'] },
        { voce: 'Moskenes-Bodø', valore: 'Il posto per l\'auto sul sito di Torghatten, 250 NOK di prenotazione. A piedi si sale senza.', fonti: ['ferge-bodo', 'torghatten'] },
        { voce: 'Battello per Vindstad', valore: 'Pochi posti e poche corse: app Reis Nordland o Entur.', fonti: ['bunes-vl'] },
        { voce: 'Ristoranti', valore: 'Paleo Arctic e Fiskekrogen, Rorbua ad Aker Brygge e Café Sara nel weekend.' },
        { voce: 'Auto e alloggi', valore: 'A luglio le auto a noleggio di Bodø e i rorbu finiscono presto. Con due basi fisse si evita di fare avanti e indietro.' },
      ],
    },
    { titolo: 'Guidare in Norvegia', righe: guidaNorvegia },
    {
      titolo: 'Clima e luce',
      righe: [
        { voce: 'Luglio', valore: 'Luce tutto il giorno: a inizio luglio il sole di mezzanotte non tramonta. Ma fa freddo, con vento forte su spiagge e crinali e meteo che cambia in poche ore.' },
        { voce: 'Maltempo', valore: 'Con il brutto tempo alle Lofoten non c\'è quasi niente da fare, a parte Svolvær e un paio di paesi più grandi. Lascia margine e tieni i trekking per le giornate serene.' },
        { voce: 'Previsioni', valore: 'yr.no, ogni sera per il giorno dopo.', fonti: ['yr'] },
        { voce: 'Mascherina per dormire', valore: 'Con la luce continua aiuta a dormire.' },
      ],
    },
    { titolo: 'Soldi', righe: soldiNorvegia },
    { titolo: 'Telefono, corrente, ora', righe: telefonoNorvegia },
    { titolo: 'Salute e assicurazione', righe: saluteNorvegia },
    { titolo: 'Sicurezza', righe: sicurezzaNorvegia },
    {
      titolo: 'Galateo e natura',
      righe: [
        { voce: 'Diritto di accesso', valore: 'In Norvegia si cammina e si campeggia liberamente in natura (allemannsretten), con rispetto: lontano dalle case, niente rifiuti, niente fuochi dove sono vietati.' },
        { voce: 'Proprietà private', valore: 'I rorbu, i moli e le rastrelliere dello stoccafisso sono di qualcuno: non entrare per una foto.' },
        { voce: 'Droni', valore: 'Vietati nel parco nazionale di Lofotodden, cioè anche a Bunes.', fonti: ['bunes-vl'] },
        { voce: 'Scarpe', valore: 'In casa e nei rorbu ci si toglie le scarpe all\'ingresso.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Camper o van', valore: 'Se dovessi ripartire lo valuterei: le strade sono belle e le aree attrezzate tante.' },
        { voce: 'Senza il volo Oslo-Bodø', valore: 'Si vola anche su Svolvær, Leknes o Evenes (Harstad/Narvik); da Evenes a Svolvær è tutta strada, senza traghetti.' },
        { voce: 'Più tempo', valore: 'Kvalvika e Ryten da Fredvang, il Lofotmuseet e l\'acquario di Kabelvåg, Nusfjord dentro il villaggio.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaNorvegia,
    ambasciata: [
      ambasciataOslo,
      {
        nome: 'Agenzia consolare a Svolvær',
        cosa: 'Ufficio onorario per le Lofoten',
        indirizzo: 'Havnekvartalet, c/o Nordnorsk Revisjon AS, 8301 Svolvær',
        telefono: '+47 94 49 97 23',
        stato: 'ufficiale',
        avviso: 'Ufficio onorario: per passaporti e casi gravi resta l\'Ambasciata.',
        fonti: ['vs-no'],
      },
    ],
    ospedali: [
      { nome: 'Oslo legevakt', cosa: 'Oslo, guardia medica e piccole urgenze, aperta 24 ore', indirizzo: 'Trondheimsveien 233 (area dell\'ospedale di Aker), Oslo', telefono: '116 117 · +47 23 48 72 00', stato: 'ufficiale', avviso: 'Dal 2023 non è più in Storgata 40: molti siti hanno l\'indirizzo vecchio.', fonti: ['oslo-legevakt'] },
      { nome: 'Nordlandssykehuset Bodø', cosa: 'Bodø, ospedale principale della Nordland', telefono: '+47 75 53 40 00 (centralino)', web: 'nordlandssykehuset.no', stato: 'ufficiale', avviso: 'Il sito inglese dà anche +47 75 59 60 00. Per le urgenze vale sempre il 113.', fonti: ['nlsh'] },
      { nome: 'Nordlandssykehuset Lofoten', cosa: 'Gravdal, vicino a Leknes: l\'ospedale delle Lofoten', indirizzo: 'Sykehusbakken 23, 8372 Gravdal', telefono: '+47 75 59 63 00 (centralino, 24 ore)', web: 'nordlandssykehuset.no', stato: 'ufficiale', fonti: ['nlsh'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti',
      voci: [
        { nome: 'Flytoget', cosa: 'Treno Oslo S-aeroporto; servizio clienti +47 23 15 90 00 (lun-ven 8-18)', web: 'flytoget.no', stato: 'usato', fonti: ['flytoget'] },
        { nome: 'Torghatten Nord', cosa: 'Traghetti Bognes-Lødingen e Moskenes-Bodø, prenotazioni', web: 'torghatten.no', stato: 'usato', fonti: ['torghatten'] },
        { nome: 'Reis Nordland', cosa: 'App e orari dei battelli locali (Reine-Vindstad) e dei bus di Bodø', web: 'reisnordland.no', stato: 'usato', fonti: ['bunes-vl'] },
      ],
    },
    {
      gruppo: 'Attività e musei',
      voci: [
        { nome: 'Lofoten Explorer', cosa: 'Gommone al Trollfjord con le aquile di mare, da Svolvær', web: 'lofoten-explorer.no', stato: 'usato', fonti: ['lofex'] },
        { nome: 'Lofotr Viking Museum (Museum Nord)', cosa: 'Borg, prenotazioni e attività', indirizzo: 'Prestegårdsveien 4, 8360 Bøstad', web: 'museumnord.no', stato: 'usato', fonti: ['lofotr'] },
        { nome: 'Norsk Fiskeværsmuseum (Museum Nord)', cosa: 'Museo dei Pescatori di Å', indirizzo: 'Åvegen 21, 8392 Sørvågen', web: 'museumnord.no', stato: 'usato', fonti: ['fiskevaer'] },
        { nome: 'Visit Lofoten', cosa: 'Ente del turismo: sentieri, orari dei traghetti, regole dei parchi', web: 'visitlofoten.com', stato: 'ufficiale', fonti: ['bunes-vl'] },
      ],
    },
    {
      gruppo: 'Dove ho dormito',
      nota: 'Le alternative per fascia di prezzo sono sulla pagina del viaggio.',
      voci: [
        { nome: 'Citybox Hotel Oslo', cosa: 'Oslo, andata e ritorno: economico, a 5 minuti da Oslo S', stato: 'usato', fonti: [] },
        { nome: 'Nordis Apartment', cosa: 'Svolvær, due notti: vista sul porto, angolo cottura', stato: 'usato', fonti: [] },
        { nome: 'Casa Flakstad', cosa: 'Nesland, tre notti: rorbu sul fiordo, isolato', stato: 'usato', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Oslo e ritorno' },
      { voce: 'Voli Oslo-Bodø e Bodø-Oslo' },
      { voce: 'Flytoget, tre tratte', costo: '3 × 276 NOK', nota: 'circa 78 €' },
      { voce: 'Auto a noleggio da Bodø, 6 giorni, e benzina' },
      { voce: 'Traghetto Bognes-Lødingen', costo: '187 NOK per l\'auto', nota: 'circa 17,50 €' },
      { voce: 'Traghetto Moskenes-Bodø', costo: '605 + 250 NOK', nota: 'auto e prenotazione, circa 80 €' },
      { voce: 'Battello Reine-Vindstad' },
      { voce: 'Trollfjord in RIB', costo: '1.195 NOK a persona', nota: 'circa 112 €' },
      { voce: 'Lofotr Viking Museum', costo: 'circa 250 NOK', nota: 'alta stagione, nel mio viaggio' },
      { voce: 'Museo dei Pescatori di Å', costo: '125 NOK', nota: 'tariffa d\'autunno 2026' },
      { voce: 'Parcheggio a Reine', costo: '200 NOK per 3 ore' },
      { voce: 'Alloggi, 7 notti', nota: 'Oslo, Svolvær, Nesland' },
      { voce: 'Pasti', costo: '500-600 € a persona', nota: 'quello che abbiamo speso noi, cucinando qualche sera' },
    ],
    nota: 'Le tariffe sono quelle ufficiali di fine 2026 o quelle del mio viaggio di luglio 2025. Cucinare nel rorbu fa scendere molto il conto: la spesa conviene a Ramberg.',
    cambio: 'Cambio di riferimento: 1 € = 10,68 NOK (BCE, 2/12/2026). Per 100 NOK conta circa 9,40 €.',
    cambioFonti: ['bce'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Carta d\'identità elettronica o passaporto', 'Patente e carta di credito del guidatore', 'Tessera sanitaria (TEAM) e polizza viaggio', 'Prenotazioni di Trollfjord, traghetto per Moskenes e auto', 'Qualche centinaio di NOK in contanti', 'Questa guida'] },
    { gruppo: 'Vestiti (luglio, ma freddo)', voci: ['Giacca impermeabile e antivento', 'Pile o piumino leggero', 'Strato termico', 'Guanti e sottoguanti per il gommone', 'Berretto o cappellino', 'Pantaloni da trekking e uno di ricambio asciutto'] },
    { gruppo: 'Trekking', voci: ['Scarpe con suola che tiene sulla roccia', 'Zaino piccolo con acqua e pranzo per Bunes', 'Sacchetto per riportare indietro i rifiuti', 'Bastoncini per la discesa del Reinebringen'] },
    { gruppo: 'Varie', voci: ['Mascherina per dormire con il sole di mezzanotte', 'Supporto e cavo per il telefono in auto', 'Mappe offline delle Lofoten', 'Adattatore se hai spine italiane a tre poli in fila'] },
  ],
  lingua: linguaNorvegia,
  frasario: frasarioNorvegia,
  numeri: numeriNorvegia,
  pagineSito: [
    { titolo: 'Il viaggio: Lofoten in 7 giorni', path: '/viaggi/lofoten-estate-2025' },
    { titolo: 'Norvegia, la scheda', path: '/destinazioni/norvegia' },
    { titolo: 'Svolvær', path: '/destinazioni/norvegia/svolvaer' },
    { titolo: 'Reine', path: '/destinazioni/norvegia/reine' },
    { titolo: 'Trollfjord in gommone', path: '/esperienze/norvegia/trollfjord-rib' },
    { titolo: 'Reinebringen', path: '/esperienze/norvegia/reinebringen' },
    { titolo: 'Spiaggia di Bunes', path: '/esperienze/norvegia/spiaggia-di-bunes' },
  ],
  nonVerificato: [
    'Prezzo e orari 2026 del battello Reine-Vindstad (le fonti non pubblicano tariffe; orari estivi solo nelle app)',
    'Orari estivi 2026 e prezzo di alta stagione di Lofotr e del Museo dei Pescatori di Å (i siti mostrano solo l\'autunno)',
    'Biglietto d\'ingresso a Nusfjord nel 2026 (circa 100 NOK secondo fonti degli anni scorsi)',
    'Parcheggio a Reine 200 NOK per 3 ore: dato del mio viaggio',
    'Prezzi dei traghetti: listino 2026 da fergeruter.info, il sito di Torghatten non era raggiungibile ai controlli automatici',
    'Indirizzo dell\'ospedale di Bodø e quale dei due centralini sia quello giusto',
    'Coordinate di Bognes, Lødingen, Leknes e Nesland: approssimate, il geocoder non rispondeva',
    'Indirizzi e orari dei ristoranti del viaggio',
  ],
  consultate: 'Consultate il 2 dicembre 2026. Orari estivi, traghetti e prezzi cambiano ogni anno: prima di pagare guarda sempre la fonte ufficiale.',
  fonti: [
    ...fontiNorvegia,
    { id: 'flytoget', titolo: 'Flytoget, biglietti e tariffe', url: 'https://flytoget.no/en/travel-information/tickets-and-fares/' },
    { id: 'torghatten', titolo: 'Torghatten, linea Bognes-Lødingen', url: 'https://torghatten.no/en/our-routes/18-703' },
    { id: 'ferge-bognes', titolo: 'Fergeruter, prezzi Bognes-Lødingen 2026', url: 'https://www.fergeruter.info/prices/bognes-lodingen' },
    { id: 'ferge-bodo', titolo: 'Fergeruter, prezzi Bodø-Moskenes 2026', url: 'https://www.fergeruter.info/prices/bodo-moskenes' },
    { id: 'reinefjord', titolo: 'Fergeruter, battello Reine-Vindstad', url: 'https://www.fergeruter.info/boatroute/186/reine-vindstad' },
    { id: 'bunes-vl', titolo: 'Visit Lofoten, sentiero della spiaggia di Bunes', url: 'https://visitlofoten.com/en/guide/bunes-beach-hiking-trail-in-lofoten/' },
    { id: 'lofex', titolo: 'Lofoten Explorer, Sea Eagle & Trollfjord RIB Safari', url: 'https://lofoten-explorer.no/sea-eagle-safari-and-trollfjord' },
    { id: 'lofotr', titolo: 'Museum Nord, Lofotr Vikingmuseum', url: 'https://www.museumnord.no/vare-museer/lofotr-vikingmuseum/' },
    { id: 'fiskevaer', titolo: 'Museum Nord, Norsk Fiskeværsmuseum', url: 'https://www.museumnord.no/vare-museer/norsk-fiskevaersmuseum/' },
    { id: 'nusfjord', titolo: 'Nordnorge, Nusfjord (biglietto d\'ingresso)', url: 'https://nordnorge.com/en/artikkel/nusfjord-in-lofoten-is-a-pearl-in-red-and-ochre/' },
    { id: 'oslo-legevakt', titolo: 'Comune di Oslo, Oslo legevakt', url: 'https://www.oslo.kommune.no/english/healthcare/emergency-room/oslo-accident-and-emergency-outpatient-clinic-legevakten-is-moving/' },
    { id: 'nlsh', titolo: 'Nordlandssykehuset, i nostri ospedali (Lofoten)', url: 'https://www.nordlandssykehuset.no/en/our-hospitals/lofoten/' },
  ],
}
