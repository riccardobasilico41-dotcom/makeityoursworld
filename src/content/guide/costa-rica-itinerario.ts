import type { ContattoGuida, FonteGuida, FraseGuida, Guida, RigaTabella } from './types'
import { numeriSpagnolo } from './messico-beach-life'

/**
 * Guida PDF «Costa Rica in due settimane». Il racconto viene da
 * src/content/viaggi/12-costa-rica-itinerario.md (diario di Rick, giorni 1-13,
 * note dell'autore del 5/11/2026) e da src/content/viaggi-dati/costa-rica-360.ts.
 * Viaggio di novembre 2024 (dal 16 al 28 circa). Confermati dall'autore il
 * 3/12/2026: rafting sul Pacuaré («bellissimo»), kayak all'alba a Tortuguero
 * («bellissimo»), Corcovado partendo da Bahía Drake (Giorno 11); tartarughe e
 * balene non viste, perché fuori stagione. Il birdwatching resta impersonale.
 * I numeri di telefono di guide e fornitori presenti nel diario non sono riportati.
 *
 * Finale a bivio: opzione A, si prosegue a Panamá (Paso Canoas dal Pacifico,
 * oppure Sixaola-Bocas del Toro dal Caribe, o in aereo da San José); opzione B,
 * si rientra a San José come nei giorni 12-13. Rick è rientrato a San José; i
 * suoi amici sono andati a Panamá, alcuni via terra e uno in aereo.
 *
 * Fonte principale per ingresso, salute, sicurezza e ambasciata: Viaggiare
 * Sicuri, scheda Costa Rica (revisione generale 22/9/2026, in vigore il
 * 2/12/2026). Distanze e tempi: OSRM su OpenStreetMap. Coordinate: OpenStreetMap,
 * già raccolte nelle schede del sito (src/content/destinazioni/costa-rica.ts).
 */

/* ------------------------------------------------------------------ */
/* Parti di Paese, riusabili                                          */
/* ------------------------------------------------------------------ */

export const fontiCostaRica: FonteGuida[] = [
  { id: 'vs-cri', titolo: 'Viaggiare Sicuri, scheda Costa Rica (revisione 22/9/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/CRI' },
  { id: 'dsnm', titolo: 'Farnesina, Dove Siamo nel Mondo', url: 'https://www.dovesiamonelmondo.it/' },
  { id: 'sinac', titolo: 'SINAC, vendita online degli ingressi ai parchi nazionali', url: 'https://serviciosenlinea.sinac.go.cr/' },
  { id: 'ict-parchi', titolo: 'Visit Costa Rica (ICT), orari e tariffe dei parchi nazionali', url: 'https://visitcostarica.com/blog/find-out-about-admission-feesand-hours-operation-costa-ricas-national-parks' },
  { id: 'ict-ma', titolo: 'Visit Costa Rica (ICT), Parque Nacional Manuel Antonio', url: 'https://www.visitcostarica.com/llms/attractions/manuel-antonio-national-park.md' },
  { id: 'bcr-uscita', titolo: 'Delfino.cr, tassa di uscita terrestre al BCR (3/2025)', url: 'https://delfino.cr/2025/03/en-el-bcr-se-paga-el-impuesto-de-salida-terrestre-para-personas-y-se-gestiona-la-tarjeta-digital-de-circulacion-de-salida-de-vehiculos' },
  { id: 'tico-uscita', titolo: 'Tico Times, tassa di uscita alle frontiere terrestri (10/8/2026)', url: 'https://ticotimes.net/2026/08/10/costa-rica-land-border-exit-tax' },
  { id: 'govuk-cr', titolo: 'GOV.UK, Costa Rica: medical facilities', url: 'https://www.gov.uk/government/publications/list-of-medical-facilities-in-costa-rica/costa-rica-list-of-medical-facilities' },
  { id: 'ccss', titolo: 'CCSS, ospedali pubblici del Costa Rica', url: 'https://www.ccss.sa.cr/hospitales' },
  { id: 'cambio-usd', titolo: 'Frankfurter (dati BCE), EUR/USD al 2/12/2026', url: 'https://api.frankfurter.dev/v1/2026-12-02?from=EUR&to=USD' },
  { id: 'cambio-crc', titolo: 'ValutaFX, cambio USD/CRC (1/12/2026)', url: 'https://www.valutafx.com/history/usd-crc-2026-12-01' },
  { id: 'osm', titolo: 'OpenStreetMap (coordinate)', url: 'https://www.openstreetmap.org' },
  { id: 'osrm', titolo: 'OSRM su dati OpenStreetMap (distanze e tempi, traffico libero)', url: 'https://router.project-osrm.org' },
  { id: 'balene-uvita', titolo: 'Rough Guides, whale watching a Uvita (stagioni delle megattere)', url: 'https://www.roughguides.com/costa-rica/uvita-whale-watching/' },
  { id: 'corcovado-drake', titolo: 'Capture the Atlas, Corcovado da Bahía Drake (barche, stazioni, guida)', url: 'https://capturetheatlas.com/corcovado-costa-rica/' },
]

export const cambioCostaRica =
  'Cambio di riferimento: 1 € = 1,0856 USD (BCE, 2/12/2026) e 1 USD = 444 CRC (1/12/2026), quindi 1 € ≈ 482 colones. Per 10.000 CRC conta circa 21 €, per 50 USD circa 46 €.'

export const ingressoCostaRica: RigaTabella[] = [
  { voce: 'Passaporto', valore: "Validità residua di almeno 90 giorni dall'ingresso, in buone condizioni: documenti strappati, macchiati o con pagine mancanti spesso vengono respinti. Il diario consiglia sei mesi, per stare larghi.", fonti: ['vs-cri'] },
  { voce: 'Visto', valore: 'Non serve per turismo fino a 180 giorni. I giorni concessi li decide l\'agente di frontiera.', fonti: ['vs-cri'] },
  { voce: 'Biglietto di uscita', valore: "Serve il volo di andata e ritorno (o comunque un biglietto di uscita dal Paese): le compagnie lo controllano già all'imbarco.", fonti: ['vs-cri'] },
  { voce: 'Dogana', valore: 'Vietato portare alimenti. Franchigia di 3 litri di vino o liquori e 500 g di sigarette o sigari.', fonti: ['vs-cri'] },
  { voce: 'Febbre gialla', valore: "Il certificato serve solo a chi arriva da Paesi a rischio (sopra i 9 mesi d'età). Dall'Italia no; attenzione a chi passa prima da Paesi sudamericani a rischio.", fonti: ['vs-cri'] },
  { voce: 'Dove Siamo nel Mondo', valore: "Registra il viaggio sul sito della Farnesina o con l'app Viaggiare Sicuri.", fonti: ['vs-cri', 'dsnm'] },
  { voce: 'Assicurazione', valore: "Ospedali pubblici e privati chiedono di pagare prima, anche cifre alte, e accettano la carta di credito come garanzia: polizza con spese mediche e rimpatrio sanitario.", fonti: ['vs-cri'] },
  { voce: 'Passaporto rubato', valore: "L'ambasciata rilascia un documento di viaggio provvisorio gratuito, che però non vale per transitare negli Stati Uniti: chi rientra via USA deve aspettare un passaporto nuovo, anche settimane.", fonti: ['vs-cri'] },
]

export const sicurezzaCostaRica: RigaTabella[] = [
  { voce: 'Il quadro', valore: "Viaggiare Sicuri segnala un forte aumento di furti, rapine e truffe anche nelle località turistiche, e circa 1.500 casi nel 2025 contro turisti stranieri, molti italiani.", fonti: ['vs-cri'] },
  { voce: 'Zone segnalate', valore: 'Tra i distretti con più reati contro i turisti ci sono Cahuita, La Fortuna, Bahía Ballena (Uvita) e Quepos (Manuel Antonio), tutte tappe di questo viaggio: auto mai lasciate con oggetti dentro, zaini sempre addosso.', fonti: ['vs-cri'] },
  { voce: 'San José', valore: 'Centro da evitare la sera; occhio anche al terminal dei bus «La Coca Cola». Si dorme a Barrio Escalante o La California e ci si muove in Uber.', fonti: ['vs-cri'] },
  { voce: 'Donne', valore: 'Segnalati in aumento gli episodi di aggressione a turiste, in particolare sulla costa caraibica (Puerto Viejo). La sera meglio in gruppo.', fonti: ['vs-cri'] },
  { voce: 'Taxi', valore: 'Solo taxi rossi autorizzati, arancioni da e per l\'aeroporto, oppure Uber. Mai passaggi da sconosciuti.', fonti: ['vs-cri'] },
  { voce: 'Parchi', valore: 'In gruppo e con guide autorizzate: ci sono stati assalti armati a turisti italiani dentro i parchi.', fonti: ['vs-cri'] },
  { voce: 'Mare', valore: 'Correnti forti e quasi nessun bagnino (tra i pochi tratti presidiati ci sono Bahía Ballena e Manuel Antonio). Niente bagni vicino alle foci: coccodrilli.', fonti: ['vs-cri'] },
  { voce: 'Documenti', valore: 'Passaporto e valori in cassaforte, in giro una fotocopia (le autorità la accettano). In caso di rapina non reagire e denunciare all\'OIJ, poi all\'ambasciata.', fonti: ['vs-cri'] },
  { voce: 'Droghe', valore: 'Da 8 a 20 anni di carcere per detenzione e spaccio.', fonti: ['vs-cri'] },
]

export const saluteCostaRica: RigaTabella[] = [
  { voce: 'Zanzare', valore: 'Dengue in aumento nel 2026 (+34% sul 2025), presente in tutte le province; casi di chikungunya e Zika; malaria sporadica soprattutto nella provincia di Limón. Repellente forte, maniche lunghe la sera.', fonti: ['vs-cri'] },
  { voce: 'Acqua e cibo', valore: 'Acqua in bottiglia, verdure crude lavate bene. Attenzione ai superalcolici di dubbia provenienza: possono contenere metanolo.', fonti: ['vs-cri'] },
  { voce: 'Vaccini', valore: 'Nessuno obbligatorio dall\'Italia. Epatite A e B e tifo: senti il tuo medico o il centro vaccinale.', fonti: ['vs-cri'] },
  { voce: 'Grotte', valore: 'Nelle grotte (per esempio Venado, a San Carlos) c\'è rischio di istoplasmosi: mascherina FFP2.', fonti: ['vs-cri'] },
]

export const ambasciataCostaRica: ContattoGuida = {
  nome: "Ambasciata d'Italia a San José",
  cosa: 'Competente per tutto il Paese. Emergenze 24 ore su 24 al cellulare di reperibilità.',
  indirizzo: '5a entrada Barrio Los Yoses, San José',
  telefono: '+506 2224 6467 · emergenze +506 8828 6286 · consolare.sanjose@esteri.it',
  web: 'ambsanjose.esteri.it',
  stato: 'ufficiale',
  fonti: ['vs-cri'],
}

export const linguaCentroAmerica = {
  nome: 'Spagnolo centroamericano',
  pronuncia: "Si legge come si scrive. La j e la g davanti a e, i sono una h aspirata; ll e y suonano come la «gi» di giallo; la z e la c davanti a e, i come una s. L'accento cade dove c'è l'accento scritto, altrimenti sulla penultima sillaba. Con chi non si conosce si usa «usted».",
}

export const frasiCentroAmerica: { gruppo: string; frasi: FraseGuida[] }[] = [
  {
    gruppo: 'Saluti e cortesia',
    frasi: [
      { it: 'Buongiorno', loc: 'buenos días' },
      { it: 'Buon pomeriggio · Buonasera', loc: 'buenas tardes · buenas noches' },
      { it: 'Ciao (andando via)', loc: 'adiós', nota: 'in Costa Rica anche quando si incrocia qualcuno per strada' },
      { it: 'Grazie', loc: 'gracias' },
      { it: 'Prego', loc: 'con gusto', nota: 'più comune di «de nada»' },
      { it: 'Per favore', loc: 'por favor' },
      { it: 'Mi scusi · Permesso', loc: 'disculpe · con permiso' },
    ],
  },
  {
    gruppo: 'Muoversi e comprare',
    frasi: [
      { it: "Dov'è…?", loc: '¿dónde está…?' },
      { it: 'Quanto costa?', loc: '¿cuánto cuesta?' },
      { it: 'Accettate la carta?', loc: '¿aceptan tarjeta?' },
      { it: 'Posso pagare in dollari?', loc: '¿puedo pagar en dólares?' },
      { it: 'Mi dà…? (per chiedere qualcosa)', loc: '¿me regala…?', nota: 'il modo gentile di chiedere, non vuol dire gratis' },
      { it: 'Il resto', loc: 'el vuelto' },
      { it: 'Il bancomat', loc: 'el cajero' },
      { it: 'A che ora parte la barca?', loc: '¿a qué hora sale la lancha?' },
      { it: 'Non capisco', loc: 'no entiendo' },
    ],
  },
  {
    gruppo: 'A tavola',
    frasi: [
      { it: 'Il piatto del giorno', loc: 'el casado · el plato del día' },
      { it: 'Non piccante', loc: 'sin picante · no spicy' },
      { it: 'Acqua in bottiglia', loc: 'agua embotellada' },
      { it: 'Senza ghiaccio', loc: 'sin hielo' },
      { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      { it: 'Pranzo al sacco', loc: 'almuerzo para llevar' },
    ],
  },
  {
    gruppo: 'Emergenze',
    frasi: [
      { it: 'Aiuto!', loc: '¡ayuda!' },
      { it: 'Ho bisogno di un medico', loc: 'necesito un médico' },
      { it: 'Ospedale · Pronto soccorso', loc: 'hospital · emergencias' },
      { it: 'Polizia', loc: 'policía' },
      { it: 'Mi hanno rubato…', loc: 'me robaron…' },
      { it: 'Sono allergico a…', loc: 'soy alérgico a…' },
    ],
  },
]

/* ------------------------------------------------------------------ */
/* Guida Costa Rica                                                    */
/* ------------------------------------------------------------------ */

export const guidaCostaRicaItinerario: Guida = {
  slug: 'costa-rica-itinerario',
  tripSlug: 'costa-rica-itinerario',
  paese: 'Costa Rica',
  titolo: 'Costa Rica in due settimane',
  sottotitolo: 'Tredici giorni dal Caribe al Pacifico: Puerto Viejo, Cahuita, Tortuguero, Sarapiquí, Arenal, Monteverde, Uvita e Manuel Antonio. Tratte, parchi, prezzi e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    "Il Costa Rica l'ho attraversato con un gruppetto di amici, arrivati a San José ognuno con il suo volo, e un van con autista per quasi tutti i trasferimenti, più le barche per Tortuguero. Tredici giorni da una costa all'altra, a metà-fine novembre 2024: è il viaggio più denso tra quelli che racconto.",
    "Il Paese è bellissimo, con natura, surf e animali ovunque. Le attività però costano care e si pagano quasi sempre in dollari. In questa guida trovi le tratte con chilometri e tempi, i parchi con le regole d'ingresso, i costi annotati, la tassa d'uscita via terra, ospedali e ambasciata, e un frasario.",
    "Ho ricontrollato i dati a dicembre 2026. Le tariffe dei parchi SINAC e i prezzi delle attività cambiano spesso: prima di partire guarda la fonte. Nel diario ci sono i telefoni di guide e fornitori locali: qui non li riporto, si trovano chiedendo in loco o all'hotel.",
  ],
  cosaInPiu: [
    'Una scheda per tappa con chilometri, tempi di guida e barca, coordinate e QR',
    'Le regole di Manuel Antonio e degli altri parchi SINAC, con prenotazione online',
    'Gli avvisi 2026 di Viaggiare Sicuri, tappa per tappa',
    'Tassa di uscita via terra e passaggio a Panamá da Paso Canoas o da Sixaola',
    'Ambasciata d\'Italia e ospedali di San José e lungo il percorso',
    'Gli hotel del viaggio e le alternative per ogni tappa',
    'Budget con i prezzi annotati, valigia, frasario di spagnolo',
  ],
  tappe: [
    { nome: 'San José', gps: [9.93474, -84.08201], giorno: 'G1 · G12-13', etichetta: 'sinistra' },
    { nome: 'Puerto Viejo', gps: [9.65725, -82.75421], giorno: 'G2-3', etichetta: 'destra' },
    { nome: 'Cahuita', gps: [9.73214, -82.84006], giorno: 'G3', etichetta: 'sopra' },
    { nome: 'Moín', gps: [10.0005, -83.085], giorno: 'G4', etichetta: 'destra' },
    { nome: 'Tortuguero', gps: [10.54225, -83.50175], giorno: 'G4-5', etichetta: 'destra' },
    { nome: 'Sarapiquí', gps: [10.32396, -84.17823], giorno: 'G5-6', etichetta: 'sopra' },
    { nome: 'La Fortuna', gps: [10.47144, -84.64472], giorno: 'G7', etichetta: 'sopra' },
    { nome: 'Monteverde', gps: [10.3175, -84.8241], giorno: 'G8-9', etichetta: 'sinistra' },
    { nome: 'Tárcoles', gps: [9.80087, -84.60611], giorno: 'G9', etichetta: 'sinistra' },
    { nome: 'Manuel Antonio', gps: [9.39898, -84.1596], giorno: 'G12', etichetta: 'sinistra' },
    { nome: 'Uvita', gps: [9.164, -83.743], giorno: 'G9-11', etichetta: 'destra' },
    { nome: 'Bahía Drake', gps: [8.6946, -83.6683], giorno: 'G11', etichetta: 'sotto' },
    { nome: 'Sixaola', gps: [9.5579, -82.66978], giorno: 'variante', etichetta: 'sotto' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'San José',
      paginaSito: '/destinazioni/costa-rica/san-jose',
      racconto:
        "Siamo arrivati alla spicciolata, ognuno con il suo volo, e il primo giorno non avevamo niente in programma: Uber dall'aeroporto al centro, circa 14 dollari. San José merita solo di passaggio: carino il Mercado Central, buono anche per il primo pranzo tipico, e carino il Museo Nazionale, quello di storia. La prima cena al Jardín de Lolita, tra i food truck, per ritrovarci tutti; poi i gelati alcolici di Booze and Scoops e la serata a La Concha, nel quartiere di La California.",
      tratte: [
        { da: 'Aeroporto Juan Santamaría (SJO)', a: 'Barrio Escalante', km: 22, minuti: 26, mezzo: 'Uber', nelMioViaggio: 'da mezz\'ora a un\'ora, circa 14 $' },
      ],
      luoghi: [
        { nome: 'Aeroporto internazionale Juan Santamaría (SJO)', indirizzo: 'Alajuela, circa 20 km dal centro', gps: [9.99386, -84.20884], nota: 'Uber circa 15-25 $ dal punto di ritiro in app; taxi arancioni Taxi Aeropuerto a tassametro, circa 25-35 $; bus TUASA per San José davanti al terminal, circa 700 colones. Ignora chi offre passaggi all\'uscita. Viaggiare Sicuri segnala furti di bagagli agli arrivi.', fonti: ['vs-cri', 'osm'] },
        { nome: 'Mercado Central', indirizzo: 'Avenida Central, tra Calle 6 e Calle 8, San José', gps: [9.93474, -84.08201], nota: 'Sodas per il primo casado; caffè in grani e salsa Lizano da portare a casa. Zaino davanti.', fonti: ['osm'] },
        { nome: 'Museo Nacional de Costa Rica', indirizzo: 'Cuartel Bellavista, Calle 17, San José', orari: 'Nel diario: martedì-sabato 8:30-16:30, domenica 9-16:30, chiuso il lunedì', biglietto: 'Circa 11 $ per gli stranieri', gps: [9.93283, -84.07174], fonti: ['osm'] },
        { nome: 'Museo del Oro Precolombino', indirizzo: 'Sotto la Plaza de la Cultura, San José', biglietto: 'Nelle schede del sito 8.800 colones', gps: [9.9335, -84.07668], nota: 'Alternativa se resta tempo, come il quartiere coloniale di Barrio Amón.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Jardín de Lolita', cosa: 'Food truck in giardino, la prima cena tutti insieme', stato: 'usato', fonti: [] },
        { nome: 'Colonia Arepas y Bar', cosa: 'Cucina venezuelana e costaricana', stato: 'usato', fonti: [] },
        { nome: 'Costa Rica Beer Factory', cosa: 'Birra artigianale; ci siamo tornati l\'ultima sera', stato: 'usato', fonti: [] },
        { nome: 'Booze and Scoops · La Concha', cosa: 'Gelati alcolici e ballo, quartiere La California', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Boutique Las Orquídeas, San José, fascia media; ci ho dormito sia all\'arrivo sia l\'ultima notte. Alternative citate nel viaggio: Selina San José e Costa Rica Backpackers Hostel (economici), Hotel Presidente e Hotel Kekoldi a Barrio Amón (fascia media), Hotel Grano de Oro e Xandari Resort & Spa ad Alajuela, vicino all\'aeroporto (fascia alta).',
      nota: 'SIM in aeroporto o nei negozi Kölbi e Claro: nel diario 5 GB a circa 5 $ (3.000 colones), solo contanti, meglio in colones. Il centro di sera si gira in Uber.',
    },
    {
      numero: 2,
      fino: 3,
      titolo: 'Puerto Viejo e il Parco Nazionale di Cahuita',
      paginaSito: '/destinazioni/costa-rica/puerto-viejo',
      racconto:
        "Quattro ore, quattro e mezza di van fino a Puerto Viejo, con i panini della Panaderia Francesa. All'arrivo le bici di Rasta Lion e la costa a pedali: Punta Uva per nuotare, poi Playa Chiquita e Cocles per il tramonto, con le scimmie urlatrici sopra la testa. Il giorno dopo il tour di Cahuita con José, guida locale, 50 $ in contanti: un'ora nel parco, il bagno su una spiaggia interna, e abbiamo visto lo squalo nutrice, le razze, vari bradipi e scimmiette di ogni tipo. Poi la comunità bribri con il laboratorio di cioccolato e una cascata. È un'esperienza culturale, non una cosa autentica nella giungla: non è tipo i Mentawai.",
      tratte: [
        { da: 'San José', a: 'Puerto Viejo de Talamanca', km: 216, minuti: 206, nelMioViaggio: '4-4 ore e mezza' },
        { da: 'Puerto Viejo', a: 'Punta Uva', km: 9, minuti: 15, mezzo: 'bici', nelMioViaggio: 'circa 40 minuti di pedalata' },
        { da: 'Puerto Viejo', a: 'Cahuita', km: 16, minuti: 22 },
      ],
      luoghi: [
        { nome: 'Punta Uva e Playa Chiquita', gps: [9.64354, -82.68501], nota: 'La spiaggia più bella per nuotare di questa costa. Le correnti cambiano: bagno dove nuotano gli altri.', fonti: ['osm'] },
        { nome: 'Playa Cocles', gps: [9.6478, -82.7322], nota: 'Happy hour al tramonto. Spiaggia con correnti forti.', fonti: ['osm'] },
        { nome: 'Noleggio bici Rasta Lion, Puerto Viejo', biglietto: 'Nel diario circa 6 $, consegna entro il tardo pomeriggio', nota: 'Tuk tuk per i tratti brevi, circa 4 $ a persona, tre al massimo.', fonti: [] },
        { nome: 'Parque Nacional Cahuita', orari: 'Settore Playa Blanca 6:00-17:00; settore Puerto Vargas 8:00-16:00, chiuso il primo lunedì del mese', biglietto: 'Playa Blanca a offerta libera; Puerto Vargas a tariffa fissa (ICT indica 5 $, dato non datato)', gps: [9.73214, -82.84006], nota: 'Tour guidato prenotato almeno una settimana prima, 50 $ a persona in contanti con ingresso, comunità bribri, cioccolato e cascata (150 metri ripidi). Viaggiare Sicuri raccomanda i parchi solo in gruppo e con guida autorizzata.', fonti: ['ict-parchi', 'vs-cri', 'osm'] },
        { nome: 'Jaguar Rescue Center', indirizzo: 'Playa Chiquita, Puerto Viejo', orari: 'Visite guidate alle 9:30 e alle 11:30, lunedì-sabato; chiuso la domenica', biglietto: '22 $ a persona sul sito ufficiale, gratis sotto i 10 anni', web: 'jaguarrescue.foundation', gps: [9.6428, -82.72347], nota: 'Centro di recupero per scimmie, bradipi, uccelli e rettili; si entra solo con la visita, da prenotare online.', fonti: ['jrc', 'osm'] },
      ],
      mangiare: [
        { nome: 'Madre Tierra', cosa: 'Cena la prima sera', stato: 'usato', fonti: [] },
        { nome: 'Koki Beach Restaurant', cosa: 'Più elegante e più caro; la sera capita un bradipo sul tetto', stato: 'usato', fonti: [] },
        { nome: 'Amimodo', cosa: 'Pizza', stato: 'usato', fonti: [] },
        { nome: 'Beach Break, Tasty Waves, Hot Rocks, Selina', cosa: 'Alternative per cena e serata citate nel viaggio', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Escape Caribeño, Puerto Viejo, bungalow fronte spiaggia con piscina, fascia medio-alta, due notti. Alternative citate nel viaggio: Cabinas Guaraná e Rocking J\'s (economici), Coco Loco Lodge (fascia media), Le Cameleon Boutique Hotel e Cariblue Beach & Jungle Resort (fascia alta).',
      nota: 'Di notte a Puerto Viejo in compagnia. Chi vuole il rafting sul Pacuaré (circa 112 $, giornata intera, da organizzare una settimana prima) può farlo lungo il tragitto da San José. Noi l\'abbiamo fatto, ed è stato bellissimo. Il Sarapiquí, più avanti, è più regolare.',
      costiNoti: ['Tour di Cahuita con guida 50 $ in contanti', 'Bici circa 6 $', 'Tuk tuk circa 4 $ a persona'],
    },
    {
      numero: 4,
      titolo: 'Verso Tortuguero, tra fiume e giungla',
      paginaSito: '/destinazioni/costa-rica/tortuguero',
      racconto:
        "Un'ora e mezza di van fino al porto di Moín, poi tre ore di barca tra i canali, con coccodrilli, caimani, uccelli e scimmie sulle rive e un casado mangiato a bordo. Tortuguero è bellissimo, assomiglia molto all'Amazzonia. Il villaggio non ha strade e si gira a piedi. Nel pomeriggio si può salire al Cerro Tortuguero per la vista su tutta la zona. Cena inclusa in hotel.",
      tratte: [
        { da: 'Puerto Viejo', a: 'Moín', km: 68, minuti: 84, nelMioViaggio: 'un\'ora e mezza' },
        { da: 'Moín', a: 'Tortuguero', km: 80, minuti: 180, mezzo: 'barca sui canali', nelMioViaggio: 'tre ore' },
      ],
      luoghi: [
        { nome: 'Canali di Tortuguero', gps: [10.4232, -83.4967], nota: 'Il trasferimento in barca è già un\'escursione: tieni la macchina fotografica a portata di mano.', fonti: ['osm'] },
        { nome: 'Parque Nacional Tortuguero', orari: '6:00-16:00 (ICT, settore Cuatro Esquinas)', biglietto: 'Circa 15 $; biglietti online sul portale SINAC', web: 'serviciosenlinea.sinac.go.cr', nota: 'I settori Canales e Cerro Tortuguero si comprano online.', fonti: ['sinac', 'ict-parchi'] },
        { nome: 'Cerro Tortuguero', gps: [10.5851, -83.5278], biglietto: 'Nel diario 6 $ di barca più 3 $ d\'ingresso', nota: 'Salita breve nella giungla fino a una collina panoramica, in autonomia.', fonti: ['osm'] },
        { nome: 'Nidificazione delle tartarughe', nota: 'Di solito tra luglio e ottobre. Noi a fine novembre non le abbiamo viste: non era la stagione della nidificazione. Uscita serale con guida certificata (nel diario circa 40 $), vestiti scuri, niente flash né torce bianche.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Cena in hotel', cosa: 'Inclusa', stato: 'usato', fonti: [] },
        { nome: 'Taylor\'s Place · Mi Niño', cosa: 'Ristoranti in paese', stato: 'usato', fonti: [] },
      ],
      dormire: 'Hotel Icaco Tortuguero, davanti alla spiaggia del parco, camere essenziali, fascia medio-bassa. Alternative citate nel viaggio: La Casona de Tortuguero e Cabinas Miss Junie (economiche), Aracari Garden Hotel (fascia media), Tortuga Lodge & Gardens e Manatus Hotel (fascia alta).',
      nota: 'A Tortuguero non ci sono strade: il bagaglio grande è scomodo, lo zaino morbido aiuta. Davanti al molo un piccolo supermercato e un serbatoio di acqua potabile gratuita.',
    },
    {
      numero: 5,
      fino: 6,
      titolo: 'Kayak all\'alba, poi Sarapiquí e il rafting',
      paginaSito: '/destinazioni/costa-rica/sarapiqui',
      racconto:
        "Sveglia prima dell'alba per due ore di kayak tra i canali, incluso, nel momento migliore per gli animali: è stato bellissimo. Rientro per la colazione. In tarda mattinata un'ora e mezza di barca e due ore e mezza di van fino all'Epic Adventure Lodge, in mezzo alla foresta. La sera la cooking class, inclusa: le empanadas diventano la cena. Il giorno dopo il rafting sul Sarapiquí, già pagato, con soste per acqua e frutta fino a mezzogiorno: un fiume regolare, adatto anche a chi non l'ha mai fatto. Nel pomeriggio, tempo permettendo, le cascate di Bajos del Toro.",
      tratte: [
        { da: 'Tortuguero', a: 'imbarcadero sulla terraferma', km: 25, minuti: 90, mezzo: 'barca', nelMioViaggio: 'un\'ora e mezza' },
        { da: 'Imbarcadero (zona La Pavona)', a: 'Epic Adventure Lodge, Sarapiquí', km: 110, minuti: 143, nelMioViaggio: 'due ore e mezza' },
        { da: 'Lodge', a: 'Catarata del Toro', km: 22, minuti: 40, nelMioViaggio: 'circa un\'ora' },
      ],
      luoghi: [
        { nome: 'Rafting sul Río Sarapiquí', nota: 'Incluso nel pacchetto del lodge, mattina. Scarpe chiuse da bagnare. Viaggiare Sicuri sconsiglia le attività sui fiumi nella stagione delle piogge.', fonti: ['vs-cri'] },
        { nome: 'Catarata del Toro e Bajos del Toro', gps: [10.25324, -84.27259], biglietto: 'Nelle schede del sito 15 $ per la Catarata del Toro', nota: 'La «capitale delle cascate». Arrivare entro il primo pomeriggio: chiude nel tardo pomeriggio. Pranzo al sacco da ordinare al lodge il giorno prima (circa 12 $).', fonti: ['osm'] },
        { nome: 'Puerto Viejo de Sarapiquí', gps: [10.45414, -84.00825], nota: 'Il paese di riferimento della zona: supermercati per le bibite prima di arrivare al lodge.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Cooking class all\'Epic Adventure Lodge', cosa: 'Inclusa, diventa la cena; vegetariani e vegani da segnalare prima', stato: 'usato', fonti: [] },
        { nome: 'Restaurante Mirador Tinamú', cosa: 'Ristorante in zona', stato: 'usato', fonti: [] },
      ],
      dormire: 'Epic Adventure Lodge, nella foresta vicino al fiume, fascia media, due notti; mancano zanzariere e ganci in camera. Alternative citate nel viaggio: Hotel El Bambú e Perla Verde Hostel (economici), La Quinta de Sarapiquí Lodge (fascia media), Sueño Azul Resort e Islas del Río (fascia alta).',
      nota: 'L\'imbarcadero sulla terraferma non è annotato nel diario: dipende dall\'operatore della barca. Chilometri della barca stimati.',
      costiNoti: ['Pranzo al sacco circa 12 $'],
    },
    {
      numero: 7,
      titolo: 'Arenal: cascata, vulcano e fiume termale',
      paginaSito: '/destinazioni/costa-rica/arenal',
      racconto:
        "Un'ora e venti di strada fino a La Fortuna, ai piedi del vulcano Arenal, con il minivan a disposizione tutto il giorno. La Fortuna è bella ma un po' overtouristy; le attività sono care, però belle belle. Prima la Cascada de La Fortuna, con la piscina naturale alla base. Nel tardo pomeriggio il fiume termale gratuito, con scarpe da fiume, costume e una frontale. Noi abbiamo fatto il canyoning nel Lost Canyon, ed è l'attività che consiglio di più a La Fortuna.",
      tratte: [
        { da: 'Sarapiquí (lodge)', a: 'La Fortuna', km: 70, minuti: 79, nelMioViaggio: 'un\'ora e venti' },
        { da: 'La Fortuna', a: 'Cascada de La Fortuna', km: 6, minuti: 12 },
        { da: 'La Fortuna', a: 'El Chollín, fiume termale', km: 11, minuti: 14 },
      ],
      luoghi: [
        { nome: 'Cascada de La Fortuna', gps: [10.43919, -84.66933], biglietto: 'Circa 18-20 $', nota: 'Scalinata lunga e ripida per scendere, risalita faticosa. Bagno nella pozza alla base.', fonti: ['osm'] },
        { nome: 'Fiume termale di El Chollín (Choyín)', gps: [10.49145, -84.72491], biglietto: 'Gratuito', nota: 'Tratto naturale del fiume Tabacón con acqua calda. Niente spogliatoi: scarpe da fiume, costume, frontale in una sacca stagna, niente asciugamani. Le schede del sito distinguono il fiume libero da un complesso a pagamento con nome simile: chiedi in loco quale stai raggiungendo.', fonti: ['osm'] },
        { nome: 'Canyoning nel Lost Canyon', biglietto: 'Nel diario 115-119 $', nota: 'Mattina del giorno 8 con pranzo incluso o primo pomeriggio del 7; ha il suo trasporto.', fonti: [] },
        { nome: 'Tour combo di La Fortuna', biglietto: 'Nel diario 90 $ (cascata, Mirador El Silencio, terme) o 120 $ con i ponti sospesi', nota: 'Conviene confrontare i combo: le attività qui costano care.', fonti: [] },
        { nome: 'Parque Nacional Volcán Arenal', orari: '8:00-16:00 (ICT)', biglietto: 'Circa 15 $ (ICT, dato non datato)', gps: [10.46306, -84.70306], fonti: ['ict-parchi', 'osm'] },
      ],
      mangiare: [
        { nome: 'Nanku Restaurant', cosa: 'Musica dal vivo', stato: 'usato', fonti: [] },
        { nome: 'Soda Víquez', cosa: 'Tradizionale ed economica', stato: 'usato', fonti: [] },
        { nome: 'Spectacular Cantina · Selina · Lava Lounge', cosa: 'Messicano e locali per la sera, citati nel viaggio', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hotel Campos Arenal, vista vulcano dalla piscina, vicino al centro, fascia media; vialetto sterrato scivoloso con la pioggia. Alternative citate nel viaggio: Arenal Backpackers Resort e Gringo Pete\'s (economici), Volcano Lodge & Springs (fascia media), Nayara Springs e Tabacón Thermal Resort & Spa (fascia alta).',
      nota: 'Viaggiare Sicuri mette La Fortuna tra le zone con più furti ai turisti: niente in auto, mai.',
      costiNoti: ['Canyoning Lost Canyon 115-119 $', 'Cascada de La Fortuna 18-20 $', 'Combo 90 o 120 $'],
    },
    {
      numero: 8,
      titolo: 'Monteverde, nella foresta nebulosa',
      paginaSito: '/destinazioni/costa-rica/monteverde',
      racconto:
        "Partenza presto. Prima i ponti sospesi vicino a La Fortuna, un po' sotto le aspettative per alcuni di noi; poi tre ore, tre e mezza di curve fino a Monteverde, con il pranzo in una soda lungo la strada. Nel primo pomeriggio una piantagione di caffè, due ore con degustazione. La sera la camminata notturna nella foresta: non è piaciuta a tutti allo stesso modo, soprattutto per la durata.",
      tratte: [
        { da: 'La Fortuna', a: 'Mistico Hanging Bridges', km: 20, minuti: 28 },
        { da: 'Mistico Hanging Bridges', a: 'Santa Elena (Monteverde)', km: 95, minuti: 138, nelMioViaggio: 'tre ore-tre ore e mezza' },
      ],
      luoghi: [
        { nome: 'Mistico Arenal Hanging Bridges', gps: [10.48805, -84.75378], biglietto: 'Nel diario circa 30 $', fonti: ['osm'] },
        { nome: 'Piantagione di caffè', nota: 'Due ore con degustazione; prenota lo slot del primo pomeriggio. In alternativa tour con cioccolato e canna da zucchero.', fonti: [] },
        { nome: 'Camminata notturna (Kinkajou Night Walk)', biglietto: 'Nel diario 28 $', nota: 'Torcia e scarpe chiuse. Se si può, chiedere di tenerla tra un\'ora e un quarto e un\'ora e mezza.', fonti: [] },
        { nome: 'Reserva Biológica Bosque Nuboso Monteverde', gps: [10.30345, -84.78771], nota: 'Per chi ha una mattina in più; prezzo da verificare.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Tree House', cosa: 'Cena; supermercato accanto per le bibite', stato: 'usato', fonti: [] },
        { nome: 'Tico y Rico', cosa: 'Cucina tipica', stato: 'usato', fonti: [] },
        { nome: 'The Green Restaurant · Sabor Tico', cosa: 'Alternative citate nel viaggio', stato: 'non-provato', fonti: [] },
      ],
      dormire: 'Hotel Jardines de Monteverde, giardini con fauna, staff gentile, camere un po\' datate, fascia medio-bassa. Alternative citate nel viaggio: Pensión Santa Elena e Monteverde Backpackers (economici), Cloud Forest Lodge (fascia media), Hotel Belmar e Monteverde Lodge & Gardens (fascia alta).',
      nota: 'La strada per Monteverde è lenta e piena di curve: rimedi per il mal d\'auto. La sera in quota fa fresco, serve una felpa.',
      costiNoti: ['Camminata notturna 28 $', 'Ponti sospesi circa 30 $'],
    },
    {
      numero: 9,
      titolo: 'Zip line a Monteverde, poi il Pacifico',
      paginaSito: '/esperienze/costa-rica/zipline-monteverde',
      racconto:
        "La mattina le zip line, più lunghe di quelle di La Fortuna: c'è la zip line gigante, ed è fighissima. Dopo pranzo fino a quattro ore di strada verso Uvita, con la sosta d'obbligo al ponte di Tárcoles, dove sotto si radunano grandi coccodrilli. Cena al Gastro Park di Uvita.",
      tratte: [
        { da: 'Monteverde', a: 'Ponte di Tárcoles', km: 92, minuti: 123 },
        { da: 'Ponte di Tárcoles', a: 'Uvita', km: 150, minuti: 175, nelMioViaggio: 'fino a 4 ore in tutto da Monteverde' },
      ],
      luoghi: [
        { nome: 'Zip line di Monteverde', biglietto: 'Nel diario circa 60 $; le schede del sito danno 100% Aventura da 72 $ (2026)', nota: 'Due turni, all\'alba e in tarda mattinata, circa tre ore. 100% Aventura dichiara il cavo più lungo del Paese, 1.590 metri. Chi si ferma dopo la terza linea riceve un rimborso del 75%.', fonti: [] },
        { nome: 'Ponte sul fiume Tárcoles', gps: [9.80087, -84.60611], nota: 'Sulla Costanera Sur. Si guarda dal marciapiede del ponte; in auto non lasciare nulla a vista.', fonti: ['osm'] },
        { nome: 'Birdwatching all\'alba', biglietto: 'Circa 50 $ a persona', nota: 'Proposto nel programma con una guida locale, prima delle zip line; non confermato nel viaggio.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Gastro Park, Uvita', cosa: 'Food park; avvisando prima spesso c\'è uno sconto del 10%', stato: 'usato', fonti: [] },
      ],
      dormire: 'El Tecal, Uvita, buona posizione e staff cordiale, camere non sempre curate, fascia economico-media, tre notti. Alternative citate nel viaggio: Flutterby House e Cascada Verde Hostel (economici), Eden Tica Lodge e Hotel Por Qué No? (fascia media), La Cusinga Lodge e Oxygen Jungle Villas (fascia alta).',
      nota: 'A Uvita meglio arrivare prima di sera: le strade secondarie sono poco illuminate.',
    },
    {
      numero: 10,
      titolo: 'Uvita: balene, surf e cavalli',
      paginaSito: '/destinazioni/costa-rica/uvita',
      racconto:
        "Il giorno del whale watching, con Uvita Ballena Jorobada: tre ore e mezza, quattro, 70 $ con acqua e frutta. Le balene non le abbiamo viste: a fine novembre non era il periodo. Il pomeriggio al ritmo di ciascuno: io ho fatto surf con Ariel, un istruttore locale, e il giro a cavallo al tramonto con il Rancho La Merced, due ore, circa 52 $. Sono caduto, perché non sono un cavallerizzo esperto, ma è bellissimo; gli animali sono trattati bene e sono docili. Super consigliato. In alternativa lo yoga al tramonto, o la spiaggia fino alla Cola de la Ballena, il banco di sabbia a forma di coda che si vede con la bassa marea.",
      tratte: [
        { da: 'Uvita', a: 'Parque Nacional Marino Ballena', km: 2, minuti: 5 },
        { da: 'Uvita', a: 'Rancho La Merced', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Whale watching, Uvita Ballena Jorobada', biglietto: 'Nel diario 70 $ con acqua e frutta', nota: 'Uscite al mattino, con il mare più calmo. Le megattere passano da luglio a ottobre (picco ad agosto e settembre) e da dicembre a marzo (picco a gennaio e febbraio): a novembre è fuori stagione. Evita gli operatori improvvisati e chiedi sempre dell\'assicurazione.', fonti: ['balene-uvita'] },
        { nome: 'Parque Nacional Marino Ballena e Cola de la Ballena', orari: '7:00-16:00 (ICT)', biglietto: 'Circa 6 $ per settore (ICT, dato non datato)', gps: [9.14689, -83.76133], nota: 'Con la bassa marea si cammina fino alla punta della coda. Bahía Ballena è una delle poche spiagge con bagnini; è anche tra le zone segnalate per i furti.', fonti: ['ict-parchi', 'vs-cri', 'osm'] },
        { nome: 'Rancho La Merced', gps: [9.18241, -83.75978], biglietto: 'Nel diario circa 52 $ per due ore a cavallo', nota: 'Da prenotare.', fonti: ['osm'] },
        { nome: 'Surf e noleggio tavole', biglietto: 'Da Nomadic Surf circa 70 $ al giorno per quattro tavole', nota: 'Lezione con un istruttore locale: chiedi all\'hotel.', fonti: [] },
        { nome: 'Yoga al tramonto', biglietto: 'Circa 10 $, al massimo dieci persone', nota: 'Un\'ora su un deck panoramico.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Cena in hotel', cosa: 'La sera del whale watching', stato: 'usato', fonti: [] },
      ],
      dormire: 'El Tecal, Uvita.',
      costiNoti: ['Whale watching 70 $', 'Cavallo circa 52 $', 'Tavole da surf circa 70 $ al giorno per quattro', 'Yoga circa 10 $'],
    },
    {
      numero: 11,
      titolo: 'Bahía Drake e il Corcovado',
      paginaSito: '/destinazioni/costa-rica/uvita',
      racconto:
        "Il Corcovado l'abbiamo fatto partendo da Bahía Drake, ed è super. È il parco più selvaggio del Paese, nella penisola di Osa: foresta primaria, spiagge deserte, tapiri, pecari e are rosse. Da Uvita si parte prima dell'alba: in meno di un'ora si arriva a Sierpe, poi la barca scende il fiume tra le mangrovie ed esce in mare fino a Bahía Drake. Da lì le barche dei tour entrano nel parco, con la guida. La sera si rientra a Uvita con lo stesso giro.",
      tratte: [
        { da: 'Uvita', a: 'Sierpe', km: 59, minuti: 50 },
        { da: 'Sierpe', a: 'Bahía Drake', km: 40, minuti: 90, mezzo: 'barca sul fiume e in mare' },
        { da: 'Bahía Drake', a: 'Stazione San Pedrillo', km: 15, minuti: 40, mezzo: 'barca' },
        { da: 'Bahía Drake', a: 'Stazione Sirena', km: 35, minuti: 60, mezzo: 'barca' },
      ],
      luoghi: [
        { nome: 'Sierpe', gps: [8.8578, -83.4719], nota: 'Il paese sul fiume da cui partono le barche per Bahía Drake e per il parco.', fonti: ['osm'] },
        { nome: 'Bahía Drake', gps: [8.6946, -83.6683], nota: 'La base più comoda per il Corcovado: lodge e piccoli hotel, raggiungibili soprattutto in barca.', fonti: ['osm'] },
        { nome: 'Parque Nacional Corcovado', orari: 'Tutti i giorni 7-16; il settore Sirena è chiuso a ottobre', biglietto: 'Circa 15 $ per gli stranieri, più la guida obbligatoria', nota: 'Si entra solo con guida autorizzata e prenotazione, con mesi di anticipo (reservaciones.pnc@sinac.go.cr). San Pedrillo è la stazione più vicina a Drake, Sirena la più ricca di animali. Scarpe che si possono bagnare, repellente e acqua.', fonti: ['sinac', 'corcovado-drake'] },
      ],
      mangiare: [],
      dormire: 'El Tecal, Uvita. Con una notte in più conviene dormire a Bahía Drake.',
      nota: 'Da Uvita è una giornata molto lunga, con partenza prima dell\'alba. I tempi di barca cambiano con il mare; i chilometri in barca sono stimati.',
      costiNoti: ['Ingresso al Corcovado circa 15 $ più la guida'],
    },
    {
      numero: 12,
      titolo: 'Manuel Antonio e rientro a San José',
      paginaSito: '/destinazioni/costa-rica/manuel-antonio',
      racconto:
        "Partenza prima dell'alba per un'ora e mezza di strada fino al Parco Nazionale Manuel Antonio. La visita guidata, inclusa, dura una o due ore: la guida aiuta a vedere bradipi, scimmie, iguane e colibrì, poi c'è tempo per una delle spiagge del parco. È bello, ma con tanta gente hai quasi la sensazione di andare allo zoo. Poi l'ultimo lungo trasferimento fino a San José, con una sosta per i souvenir, e la cena d'arrivederci al Costa Rica Beer Factory.",
      tratte: [
        { da: 'Uvita', a: 'Manuel Antonio', km: 67, minuti: 84, nelMioViaggio: 'un\'ora e mezza' },
        { da: 'Manuel Antonio', a: 'San José', km: 105, minuti: 188, nelMioViaggio: 'tre ore e mezza-quattro ore' },
      ],
      luoghi: [
        { nome: 'Parque Nacional Manuel Antonio', orari: '7:00-16:00, chiuso il martedì', biglietto: 'Circa 18 $ per gli stranieri; solo online sul portale SINAC, con fascia oraria, niente biglietti all\'ingresso', web: 'serviciosenlinea.sinac.go.cr', gps: [9.37556, -84.13583], nota: 'Vietati alcol, cibo da fuori, plastica monouso, droni e casse; gli zaini vengono controllati. Se il giorno 12 cade di martedì, la visita si sposta al 10.', fonti: ['ict-ma', 'sinac', 'osm'] },
        { nome: 'Playa Manuel Antonio e Playa Espadilla Sur', gps: [9.38088, -84.1456], nota: 'Dentro il parco; spiaggia presidiata da bagnini.', fonti: ['vs-cri', 'osm'] },
      ],
      mangiare: [
        { nome: 'Costa Rica Beer Factory, San José', cosa: 'Cena d\'arrivederci', stato: 'usato', fonti: [] },
      ],
      dormire: 'Casa Boutique Las Orquídeas, San José.',
      nota: 'Quepos, il paese di Manuel Antonio, è tra le zone segnalate da Viaggiare Sicuri per i furti nelle auto. Qui c\'è il bivio: io sono rientrato a San José, i miei amici sono andati a Panamá, alcuni via terra e uno in aereo (vedi «Varianti»).',
    },
    {
      numero: 13,
      titolo: 'Check-out e rientro',
      paginaSito: '/destinazioni/costa-rica/san-jose',
      racconto:
        'Saluti e partenze, ciascuno con il suo volo. Chi parte la sera ha la mattina per gli ultimi acquisti al Mercado Central (caffè in grani, salsa Lizano, artigianato) o un gallo pinto in una soda del centro.',
      tratte: [
        { da: 'Barrio Escalante', a: 'Aeroporto Juan Santamaría', km: 22, minuti: 27, mezzo: 'Uber o taxi', nelMioViaggio: 'da 30 minuti a un\'ora' },
      ],
      luoghi: [
        { nome: 'Mercado Central', gps: [9.93474, -84.08201], nota: 'Il caffè costa meno qui e nei supermercati che in aeroporto.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Volo di rientro.',
      nota: 'In aeroporto tre ore prima per i voli internazionali. La tassa d\'uscita aerea di solito è già nel biglietto: controlla con la compagnia. Spendi gli ultimi colones prima dei controlli.',
    },
  ],
  mappa: {
    percorso: ['San José', 'Puerto Viejo', 'Cahuita', 'Moín', 'Tortuguero', 'Sarapiquí', 'La Fortuna', 'Monteverde', 'Tárcoles', 'Uvita', 'Manuel Antonio'],
    ritorno: ['Manuel Antonio', 'San José'],
    legenda: 'Linea piena: da San José al Caribe, su in barca fino a Tortuguero, poi verso il centro e giù fino al Pacifico. Tratteggio: rientro a San José. Sixaola è il confine con Panamá della variante.',
    notaTempi: 'Tempi su strada stimati senza traffico (OSRM su OpenStreetMap); in van, con le soste e il traffico di San José, servono quasi sempre di più: nel diario Google Maps si è rivelato poco affidabile. I chilometri delle tratte in barca sono stime.',
    notaTempiFonti: ['osrm'],
    scalaKm: 50,
  },
  primaDiPartire: [
    { titolo: 'Documenti e ingresso', righe: ingressoCostaRica },
    {
      titolo: 'Soldi',
      righe: [
        { voce: 'Valuta', valore: 'Colón costaricano (CRC). Il dollaro USA gira accanto al colón e le attività si pagano quasi sempre in dollari. Il 2 dicembre 2026 1 € valeva circa 482 colones (il diario indica 600: è un cambio vecchio).', fonti: ['cambio-usd', 'cambio-crc'] },
        { voce: 'Cambio', valore: 'Le banche (Banco Nacional, Banco de Costa Rica) cambiano gli euro ma con un tasso penalizzante: meglio dollari portati dall\'Italia, prelievi o carte. Mai cambiare per strada: banconote false.', fonti: ['vs-cri'] },
        { voce: 'Carte', valore: 'Accettate quasi ovunque nelle zone turistiche, spesso con commissioni. Viaggiare Sicuri segnala in aumento le clonazioni: preleva agli sportelli dentro le banche.', fonti: ['vs-cri'] },
        { voce: 'Contanti', valore: 'Servono per guide locali, tuk tuk, bici, SIM e piccoli acquisti.' },
        { voce: 'Mance', valore: 'Al ristorante il 10% di servizio è già nel conto. Nel diario: 5-10 $ a persona alle guide, circa 25 $ a testa all\'autista a fine viaggio.' },
      ],
    },
    {
      titolo: 'Telefono, corrente, ora',
      righe: [
        { voce: 'Fuso', valore: 'UTC-6 tutto l\'anno: 7 ore indietro rispetto all\'Italia d\'inverno, 8 con l\'ora legale italiana (nel 2027 dal 28 marzo al 31 ottobre).', fonti: ['vs-cri'] },
        { voce: 'SIM', valore: 'Kölbi o Claro, anche in aeroporto, con il passaporto: nel diario 5 GB a circa 5 $. In alternativa un\'eSIM attivata prima di partire.' },
        { voce: 'Prefissi', valore: 'Dall\'Italia 00506; dal Costa Rica per l\'Italia 0039.', fonti: ['vs-cri'] },
        { voce: 'Corrente', valore: '120 V, prese di tipo A e B (lamelle piatte americane): serve un adattatore.' },
      ],
    },
    {
      titolo: 'Muoversi',
      righe: [
        { voce: 'Van con autista', valore: 'Nel viaggio un van privato per tutti i trasferimenti, dalla mattina presto a sera, utilizzabile anche nei dintorni degli hotel.' },
        { voce: 'Uber', valore: 'A San José e per l\'aeroporto costa circa un terzo meno dei taxi e si controlla la targa.', fonti: ['vs-cri'] },
        { voce: 'Strade', valore: 'Lente, con curve e frane nella stagione delle piogge. Stato delle strade su transito.go.cr. Niente guida di notte.', fonti: ['vs-cri'] },
        { voce: 'Barche', valore: 'Moín-Tortuguero e ritorno solo in barca: il villaggio non ha strade.' },
        { voce: 'Parchi', valore: 'Manuel Antonio, Tortuguero e altri parchi si comprano online sul portale SINAC, con fascia oraria. Corcovado no: prenotazione via email a reservaciones.pnc@sinac.go.cr.', fonti: ['sinac'] },
      ],
    },
    {
      titolo: 'Clima e periodo',
      righe: [
        { voce: 'Stagioni', valore: 'Secca da dicembre ad aprile sull\'altopiano e sul Pacifico; piovosa da maggio a novembre, mentre sul Caribe piove di più tra ottobre e gennaio. Nella stagione delle piogge frane e strade chiuse sono frequenti.', fonti: ['vs-cri'] },
        { voce: 'Novembre', valore: 'Il mese del viaggio: buono in generale, meno per le balene a Uvita (meglio gennaio-marzo o luglio-ottobre) e per le tartarughe di Tortuguero (di solito luglio-ottobre).' },
        { voce: 'Umidità', valore: 'Costante: i vestiti stesi non sempre si asciugano, porta qualche capo in più.' },
      ],
    },
    { titolo: 'Sicurezza', righe: sicurezzaCostaRica },
    { titolo: 'Salute', righe: saluteCostaRica },
    {
      titolo: 'Galateo e buone regole',
      righe: [
        { voce: 'Pura vida', valore: 'Si usa per salutare, ringraziare, dire che va tutto bene. I tempi sono lenti, anche al ristorante: a pranzo meglio lunch box o menu ordinato prima.' },
        { voce: 'Animali', valore: 'Non si danno da mangiare scimmie e procioni, non si toccano i bradipi, niente flash con le tartarughe.' },
        { voce: 'Comunità bribri', valore: 'Si fotografano le persone solo dopo aver chiesto.' },
        { voce: 'Guide', valore: 'Solo guide e operatori autorizzati: i tour «di strada» spesso non hanno assicurazione.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Il bivio finale', valore: 'Opzione A: dopo Manuel Antonio, invece di rientrare a San José, si prosegue a Panamá. Dal Pacifico il valico più vicino è Paso Canoas; quello del Caribe, Sixaola-Guabito, conviene a chi chiude il giro sulla costa caraibica, perché da Uvita a Puerto Viejo è una lunga giornata di strada passando da San José. Opzione B: rientro a San José per il volo, come nei giorni 12-13; da San José si vola anche su Ciudad de Panamá. Io sono rientrato a San José; i miei amici sono andati a Panamá, alcuni via terra e uno in aereo.' },
        { voce: 'Panamá da Paso Canoas', valore: 'Da Uvita circa due ore d\'auto lungo la Costanera e la Panamericana; le auto a noleggio costaricane di solito non passano il confine. Tassa d\'uscita via terra 8 $ anche qui, poi circa un\'ora di bus fino a David, da cui si va a Boquete o si vola su Ciudad de Panamá. Nel 2026 i blocchi dei camionisti hanno chiuso il valico per giorni: controllare le notizie prima di partire.' },
        { voce: 'Panamá da Sixaola', valore: 'Dalla costa di Cahuita si va in bus a Sixaola (un\'ora, un\'ora e mezza), si paga la tassa d\'uscita via terra di 8 $ (online sul sito del Banco de Costa Rica o ai chioschi BCR della frontiera) e si attraversa a piedi il ponte binazionale del 2021. A Guabito l\'ingresso a Panamá, poi bus o taxi collettivo fino ad Almirante e water taxi per Bocas Town (circa mezz\'ora). Partire presto: gli uffici chiudono nel pomeriggio.', fonti: ['bcr-uscita', 'tico-uscita'] },
        { voce: 'Panamá, cosa serve', valore: 'Passaporto con almeno 90 giorni di validità, biglietto di uscita dal Paese; Panamá è un\'ora avanti (UTC-5). Possono chiedere prova di fondi. Il 16/11/2026 il Ministero della Salute panamense ha dichiarato un\'allerta malaria nazionale: repellente e maniche lunghe.', fonti: ['vs-pan'] },
        { voce: 'Corcovado con una notte in più', valore: 'Nel Giorno 11 il Corcovado si fa in giornata da Uvita, ed è lunga. Con una notte in più si dorme a Bahía Drake o a Puerto Jiménez; dal settore La Leona si entra anche a piedi.', fonti: ['sinac'] },
        { voce: 'Pacuaré', valore: 'Rafting di un giorno su uno dei fiumi più noti del Paese, circa 112 $, da organizzare una settimana prima; lungo se si è alle prime armi. Noi l\'abbiamo fatto: bellissimo.' },
      ],
    },
  ],
  emergenze: {
    numeri: [
      { voce: 'Emergenze (polizia, ambulanza, pompieri)', valore: '911', fonti: ['vs-cri'] },
      { voce: 'Ambasciata, emergenze 24/7', valore: '+506 8828 6286', fonti: ['vs-cri'] },
      { voce: 'Denunce di furto o rapina', valore: 'OIJ (polizia giudiziaria), poi l\'ambasciata', fonti: ['vs-cri'] },
    ],
    ambasciata: [
      ambasciataCostaRica,
      { nome: 'Ambasciata d\'Italia a Panamá', cosa: 'Per la variante via Sixaola-Bocas del Toro', indirizzo: 'P.H. Plaza 58, uffici 601-603, Calle 58 Este e Avenida Ricardo Arango, Obarrio, Ciudad de Panamá', telefono: '+507 225 8948 · reperibilità +507 6942 7852', web: 'ambpanama.esteri.it', stato: 'ufficiale', fonti: ['vs-pan'] },
    ],
    ospedali: [
      { nome: 'Hospital Clínica Bíblica', cosa: 'San José, privato, pronto soccorso 24 ore', indirizzo: 'Avenida 14, tra Calle Central e Calle 1, San José', telefono: '+506 2522 1000', web: 'clinicabiblica.com', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital CIMA', cosa: 'San José-Escazú, privato', indirizzo: 'Autopista Próspero Fernández (Ruta 27), Escazú', telefono: '+506 2208 1000', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital Metropolitano', cosa: 'San José, privato, sedi in tutto il Paese', indirizzo: 'Calle 14, Avenida 8, 300 m a sud del Parque La Merced, San José', telefono: '+506 2521 9595', stato: 'ufficiale', fonti: ['govuk-cr'] },
      { nome: 'Hospital Dr. Tony Facio Castro', cosa: 'Limón, pubblico (CCSS): il più vicino a Puerto Viejo, Cahuita e Tortuguero', stato: 'ufficiale', avviso: 'Pronto soccorso pubblico; gli stranieri pagano. Telefono non verificato.', fonti: ['ccss'] },
      { nome: 'Hospital Dr. Max Terán Valls', cosa: 'Quepos, pubblico (CCSS): per Manuel Antonio e Uvita', stato: 'ufficiale', avviso: 'Telefono non verificato.', fonti: ['ccss'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Parchi e ingressi',
      voci: [
        { nome: 'SINAC, Servicios en línea', cosa: 'Biglietti online di Manuel Antonio, Tortuguero e altri parchi', web: 'serviciosenlinea.sinac.go.cr', stato: 'ufficiale', fonti: ['sinac'] },
        { nome: 'Jaguar Rescue Center', cosa: 'Visite guidate 9:30 e 11:30, lunedì-sabato', web: 'jaguarrescue.foundation', stato: 'usato', fonti: ['jrc'] },
        { nome: 'Banco de Costa Rica', cosa: 'Tassa di uscita via terra, online o ai chioschi di frontiera', web: 'bancobcr.com', stato: 'ufficiale', fonti: ['bcr-uscita'] },
        { nome: 'Instituto Costarricense de Turismo', cosa: 'Informazioni ufficiali su parchi e regole', web: 'visitcostarica.com', stato: 'ufficiale', fonti: ['vs-cri'] },
      ],
    },
    {
      gruppo: 'Attività del viaggio',
      nota: 'Nel diario ci sono i telefoni diretti di guide e fornitori: non li riporto. Si contattano tramite hotel o in loco.',
      voci: [
        { nome: 'Tour di Cahuita con guida locale', cosa: 'Parco, comunità bribri, cioccolato, cascata; 50 $', stato: 'usato', fonti: [] },
        { nome: 'Rasta Lion, Puerto Viejo', cosa: 'Noleggio bici', stato: 'usato', fonti: [] },
        { nome: 'Lost Canyon, La Fortuna', cosa: 'Canyoning', stato: 'usato', fonti: [] },
        { nome: 'Uvita Ballena Jorobada', cosa: 'Whale watching', stato: 'usato', fonti: [] },
        { nome: 'Rancho La Merced, Uvita', cosa: 'Giro a cavallo in spiaggia', stato: 'usato', fonti: [] },
        { nome: 'Van con autista', cosa: 'Tutti i trasferimenti principali', stato: 'usato', avviso: 'Operatore non indicato nel viaggio.', fonti: [] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-San José', nota: 'nessun diretto dall\'Italia' },
      { voce: 'Van con autista e barche', nota: 'pacchetto, prezzo non annotato' },
      { voce: 'Uber aeroporto-centro', costo: 'circa 14-25 $' },
      { voce: 'Museo Nacional', costo: 'circa 11 $' },
      { voce: 'Tour di Cahuita', costo: '50 $' },
      { voce: 'Jaguar Rescue Center', costo: '22 $' },
      { voce: 'Cerro Tortuguero', costo: '6 $ di barca + 3 $' },
      { voce: 'Cascada de La Fortuna', costo: '18-20 $' },
      { voce: 'Canyoning Lost Canyon', costo: '115-119 $' },
      { voce: 'Camminata notturna Monteverde', costo: '28 $' },
      { voce: 'Zip line Monteverde', costo: '60-72 $' },
      { voce: 'Whale watching', costo: '70 $' },
      { voce: 'Cavallo a Uvita', costo: 'circa 52 $' },
      { voce: 'Manuel Antonio', costo: 'circa 18 $', nota: 'online' },
      { voce: 'SIM 5 GB', costo: 'circa 5 $' },
      { voce: 'Mance a guide e autista', costo: '5-10 $ a tour, circa 25 $ all\'autista' },
      { voce: 'Hotel, 12 notti' },
      { voce: 'Totale attività extra', costo: 'circa 250 € a testa', nota: 'stima del viaggio' },
    ],
    nota: 'Le cifre sono quelle pagate e annotate nel viaggio o pubblicate dagli enti; le attività costano care e si pagano quasi sempre in dollari.',
    cambio: cambioCostaRica,
    cambioFonti: ['cambio-usd', 'cambio-crc'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto in buone condizioni', 'Volo di uscita dal Paese stampato', 'Biglietti SINAC di Manuel Antonio', 'Polizza sanitaria', 'Carta di credito e una di riserva', 'Fotocopia del passaporto', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Zaino da 40-60 litri o borsone, niente trolley', 'Zainetto per il giorno', 'K-way o mantella', 'Scarpe comode e scarpette da scoglio', 'Felpa per Monteverde', 'Vestiti scuri per le tartarughe', 'Qualche capo in più: l\'umidità non asciuga'] },
    { gruppo: 'Acqua e natura', voci: ['Costume e telo', 'Sacca stagna', 'Frontale per El Chollín e la camminata notturna', 'Binocolo', 'Crema solare da casa (in loco costa molto)'] },
    { gruppo: 'Salute', voci: ['Repellente ad alta protezione', 'Antidiarroico', 'Rimedi per il mal d\'auto', 'Adattatore prese A/B'] },
  ],
  lingua: linguaCentroAmerica,
  frasario: [
    ...frasiCentroAmerica.slice(0, 3),
    {
      gruppo: 'Parole del Costa Rica',
      frasi: [
        { it: 'Tutto bene · grazie · ciao', loc: 'pura vida' },
        { it: 'Forte, bello', loc: 'tuanis' },
        { it: 'Amico, tipo (tra giovani)', loc: 'mae' },
        { it: 'Costaricano', loc: 'tico · tica' },
        { it: 'Trattoria economica', loc: 'soda' },
        { it: 'Riso e fagioli a colazione', loc: 'gallo pinto' },
      ],
    },
    frasiCentroAmerica[3],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Costa Rica in due settimane', path: '/viaggi/costa-rica-itinerario' },
    { titolo: 'Costa Rica, la scheda', path: '/destinazioni/costa-rica' },
    { titolo: 'Il tour di Cahuita', path: '/esperienze/costa-rica/tour-cahuita' },
    { titolo: 'In barca a Tortuguero', path: '/esperienze/costa-rica/barca-tortuguero' },
    { titolo: 'Cascata de La Fortuna e terme', path: '/esperienze/costa-rica/cascata-fortuna-termales' },
    { titolo: 'Whale watching a Uvita', path: '/esperienze/costa-rica/whale-watching-uvita' },
    { titolo: 'Parco Manuel Antonio', path: '/esperienze/costa-rica/parco-manuel-antonio' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Le tariffe SINAC e i prezzi delle attività cambiano spesso: prima di pagare guarda la fonte.',
  nonVerificato: [
    'Tariffe 2026 dei parchi SINAC: Manuel Antonio circa 18 $ (ICT); Tortuguero, Cahuita Puerto Vargas, Marino Ballena e Arenal vengono da una pagina ICT non datata',
    'Giorno di chiusura di Manuel Antonio: la FAQ ICT dice martedì, ma un\'altra parte della stessa pagina parla di apertura «da martedì a domenica»',
    'Orari e prezzo del Museo Nacional e del Museo del Oro (dati del diario e delle schede del sito)',
    'Prezzi di Cascada de La Fortuna, Catarata del Toro, zip line, canyoning e tour: costi annotati nel viaggio',
    'Nome esatto del fiume termale gratuito (El Chollín o El Choyín) e distinzione da un complesso a pagamento omonimo',
    'Imbarcadero e durata della barca da Tortuguero il giorno 5; chilometri delle tratte in barca stimati',
    'Prezzi 2026 di nidificazione, Pacuaré e birdwatching (birdwatching non confermato nel viaggio)',
    'Tempi di barca Sierpe-Bahía Drake e Drake-San Pedrillo/Sirena: siti degli operatori, non fonti ufficiali; ingresso al Corcovado 15 $ dalle schede del sito',
    'Requisito dei 1.000 $ o della carta di credito all\'ingresso a Panamá e orari di chiusura della frontiera di Sixaola',
    'Telefoni degli ospedali pubblici di Limón e Quepos',
    'Indirizzi e contatti di ristoranti, locali e hotel: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiCostaRica,
    { id: 'jrc', titolo: 'Jaguar Rescue Center, visite per agenzie e operatori', url: 'https://jaguarrescue.foundation/en-us/ForTravelAgencyandTourOperator' },
    { id: 'vs-pan', titolo: 'Viaggiare Sicuri, scheda Panamá (agg. 25/11/2026)', url: 'https://www.viaggiaresicuri.it/find-country/country/PAN' },
  ],
}
