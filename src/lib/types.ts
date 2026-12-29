// Tipi condivisi per il layer editoriale "Paesi / Destinazioni / Esperienze".
// Contenuto statico in src/content/{paesi,destinazioni,esperienze}, nessun CMS:
// gli oggetti sono scritti a mano e tipizzati qui per avere relazioni sicure
// verso i viaggi già pubblicati in src/content/viaggi (parsati da src/lib/viaggi.ts).

export type StatoContenuto = 'provato' | 'consigliato' | 'da-verificare' | 'da-confermare'

export const STATO_CONTENUTO_LABEL: Record<StatoContenuto, string> = {
  provato: 'Provato personalmente',
  consigliato: 'Consigliato come alternativa',
  'da-verificare': 'Informazione da verificare',
  'da-confermare': 'Da confermare',
}

/**
 * Scheda pratica di Paese: le informazioni che servono a chi organizza il
 * viaggio, indipendenti dal singolo itinerario. Compilata con ricerca su
 * fonti ufficiali e di settore — regole d'ingresso, prezzi e livelli di
 * sicurezza cambiano, per questo ogni scheda porta la data di verifica.
 */
export type SchedaPaese = {
  documenti: string
  valuta: string
  pagamenti: string
  connettivita: string
  salute: string
  sicurezza: string
  trasportiInterni: string
  costoVita: string
  lingua: string
  elettricita: string
  fusoOrario: string
  clima: string
  festivita?: string
  emergenze?: string
  /** Riquadro compatto «Prima di partire»: una o due righe per voce, solo dati verificati. */
  primaDiPartire?: PrimaDiPartire
  /** Mese e anno in cui la scheda è stata verificata (es. "settembre 2026"). */
  aggiornatoAl: string
}

/**
 * I promemoria brevi di «Prima di partire» (EN «Before you go», ES «Antes de viajar»), per chi
 * viaggia con passaporto italiano/UE, con le note per UK e USA dove le regole cambiano. Ogni voce
 * è facoltativa: quella che non si è potuta verificare su fonti ufficiali resta fuori.
 */
export type PrimaDiPartire = {
  documento?: string
  visto?: string
  vaccini?: string
  prese?: string
  sim?: string
  pagamenti?: string
  mance?: string
  lingua?: string
  /** Cinque frasi utili con la pronuncia scritta per chi legge in questa lingua. */
  frasi?: { frase: string; pronuncia: string; significato: string }[]
  /** Pagina ufficiale degli avvisi di viaggio per i lettori di questa lingua (viaggiaresicuri.it, gov.uk, exteriores.gob.es). */
  avvisi?: string
}

export type Paese = {
  slug: string
  nome: string
  /** Macro-regione di appartenenza, usata per raggruppare l'indice Destinazioni. Vedi CONTINENTI in src/lib/utils.ts. */
  continente: string
  /**
   * 'regione' per le schede che non sono uno Stato sovrano (Transilvania, Florida, New York,
   * California, Borneo malese): non contano come Paese nei contatori e si mostrano con lo
   * Stato accanto. Assente = Paese.
   */
  tipo?: 'paese' | 'regione'
  /** Nome dello Stato sovrano di una regione, nella lingua della scheda (es. «Romania»). */
  stato?: string
  /** Scheda pratica completa. Assente finché il Paese non è stato ricercato: la UI mostra la sezione solo se presente. */
  scheda?: SchedaPaese
  titolo: string
  descrizione: string
  periodoMigliore: string
  durataConsigliata: string
  budgetIndicativo: string
  stileViaggio: string[]
  heroImageAlt: string
  /** Percorso in /public per l'hero fotografico della pagina Paese. Se assente, la UI mostra un fallback tipografico invece di inventare un'immagine. */
  heroImage?: string
  /** Slug del viaggio "che ho fatto io" da mettere in evidenza nella pagina Paese. */
  tripPrincipaleSlug: string
}

/**
 * Confronto tra opzioni alternative per la stessa meta — usato dove la scelta
 * è la vera informazione utile: come si arriva a Machu Picchu, da quale porta
 * entrare in Amazzonia, quale trek scegliere.
 */
export type OpzioneConfronto = {
  nome: string
  sintesi: string
  costo?: string
  durata?: string
  pro: string[]
  contro: string[]
  perChi: string
}

export type Confronto = {
  titolo: string
  introduzione: string
  opzioni: OpzioneConfronto[]
  raccomandazione?: string
}

export type Destinazione = {
  slug: string
  paeseSlug: string
  ordine: number
  nome: string
  tipologia: string[]
  giorniConsigliati: string
  visitataPersonalmente: boolean
  introduzione: string
  percheAndarci: string
  cosaVedere: string[]
  cosaFare: string[]
  doveDormire?: string
  doveMangiare?: string
  usciteSerali?: string
  comeArrivare?: string
  comeSpostarsi?: string
  periodoMigliore?: string
  costi?: string
  erroriDaEvitare: string[]
  /** Confronti tra opzioni alternative (accessi, trek, porte d'ingresso). Renderizzati solo se presenti. */
  confronti?: Confronto[]
  /** Se assente, la UI mostra un placeholder editoriale invece di inventare un ricordo. */
  miaEsperienza?: string
  /**
   * Mini guida (facoltativa). Quando c'è, «Cosa vedere» diventa l'elenco dei `luoghi`, ognuno
   * con come, quando, quanto tempo e quanto costa; poi programmi per durata, zone dove dormire,
   * cosa assaggiare e attenzioni. Le schede senza restano com'erano.
   */
  luoghi?: LuogoGuida[]
  programmi?: { titolo: string; tappe: string[] }[]
  /** `fascia`: prezzo indicativo di una doppia a notte («60-120 €»). */
  zone?: { nome: string; perChi: string; testo: string; fascia?: string }[]
  sapori?: { nome: string; testo: string }[]
  attenzioni?: string[]
  /** Gite in giornata da qui: distanza o tempo, come ci si va, perché merita. */
  gite?: { nome: string; distanza: string; come: string; testo: string }[]
  /** Domande frequenti mostrate in pagina (e nei dati strutturati al posto di quelle generiche). */
  faq?: { domanda: string; risposta: string }[]
  esperienzeSlugs: string[]
  tripSlugs: string[]
  imageAlt: string
  /** Percorso in /public. Se assente, la UI mostra il placeholder illustrato. */
  immagine?: string
}

/** Un luogo da vedere, raccontato come in una guida. */
export type LuogoGuida = {
  nome: string
  /** Cos'è e perché merita: 2-4 frasi. */
  testo: string
  /** Come ci si arriva e come si visita (ingresso, percorso, guida sì/no). */
  come?: string
  /** Momento migliore: ora del giorno, giorno della settimana, stagione. */
  quando?: string
  /** Quanto tempo serve. */
  tempo?: string
  /** Biglietto o costo indicativo, con l'anno del dato. */
  costo?: string
  /** Orari e giorni di chiusura. */
  orari?: string
  /** Coordinate del luogo: diventano un link «Apri in Google Maps». */
  lat?: number
  lng?: number
  /** Sito ufficiale per biglietti o orari. */
  url?: string
  consiglio?: string
}

export type GiudizioEsperienza = 'imperdibile' | 'la-rifarei' | 'bella-non-essenziale' | 'da-verificare'

export const GIUDIZIO_LABEL: Record<GiudizioEsperienza, string> = {
  imperdibile: 'Imperdibile',
  'la-rifarei': 'La rifarei',
  'bella-non-essenziale': 'Bella ma non essenziale',
  'da-verificare': 'Da verificare',
}

export type Esperienza = {
  slug: string
  paeseSlug: string
  destinazioneSlug: string
  nome: string
  /** Nome corto per il titolo di Google (entro 60 caratteri) quando il nome intero non ci sta. */
  titoloBreve?: string
  localita: string
  cosE: string
  percheFarla: string
  durata: string
  periodo: string
  costo?: string
  comePrenotare?: string
  cosaPortare?: string
  perChiEAdatta?: string
  /** Confronti tra varianti dell'esperienza (operatori, formule, percorsi). Renderizzati solo se presenti. */
  confronti?: Confronto[]
  miaEsperienza?: string
  giudizio: GiudizioEsperienza
  alternative: string[]
  tripSlugs: string[]
  imageAlt: string
  /** Percorso in /public. Se assente, la UI mostra il placeholder illustrato. */
  immagine?: string
}

// --- Overlay dati per l'itinerario (facoltativo, per viaggio) ---
// Il markdown in src/content/viaggi resta la fonte del testo narrativo.
// Questo overlay aggiunge solo metadati strutturati (pernottamento, intensità,
// link a destinazioni) per i viaggi che li hanno già pronti: se un viaggio
// non ha un overlay, la pagina /viaggi/[slug] si comporta come oggi.

export type IntensitaGiorno = 'leggero' | 'medio' | 'intenso'

export type GiornoMeta = {
  /** Deve combaciare esattamente con il titolo del giorno nel markdown (## Giorno N — ...). */
  titoloGiorno: string
  tratta?: string
  pernottamento?: string
  statoPernottamento?: StatoContenuto
  intensita: IntensitaGiorno
  costiNoti?: string
  destinazioneSlug?: string
  /** Paese della destinazione, calcolato dalla pagina viaggio (`conPaesiDelleDestinazioni`), mai scritto nei dati: `null` = destinazione inesistente, niente link; assente = il Paese del viaggio. */
  paeseSlug?: string | null
  /** Percorso in /public. Campo facoltativo e non ancora popolato: se assente, la UI mostra il Field Dossier tipografico invece di un placeholder generico. */
  immagine?: string
  imageAlt?: string
}

export type TappaMappa = {
  nome: string
  destinazioneSlug?: string
  /** Paese della destinazione, calcolato dalla pagina viaggio (`conPaesiDelleDestinazioni`), mai scritto nei dati: `null` = destinazione inesistente, niente link; assente = il Paese del viaggio. */
  paeseSlug?: string | null
  /**
   * Coordinate reali (gradi decimali) della tappa, facoltative e verificate a mano
   * caso per caso — mai stimate o inventate. Assenti finché non si è verificata la
   * posizione esatta: la UI di mappa mostra un percorso schematico (tappe in ordine,
   * senza pretesa di scala) quando mancano, invece di inventare una posizione.
   */
  lat?: number
  lng?: number
  /** Tappa visitata solo in giornata, senza alloggi (es. un'isola protetta): resta sulla mappa ma non genera il link hotel in «Organizza il viaggio». */
  soloGiornata?: boolean
}

export type VoceBudget = {
  etichetta: string
  valore?: string
}

export type ViaggioInBreve = {
  percheHoScelto?: string
  conChiSonoPartito?: string
  cosaCercavo?: string
  treEsperienzePiuBelle?: string
  cosaCambierei?: string
  aChiLoConsiglio?: string
}

export type TripMeta = {
  tripSlug: string
  paeseSlug: string
  ritmo: string
  trasporti: string
  stile: string[]
  adattoA: string[]
  puntiForti: string[]
  criticita: string[]
  budgetTotale?: string
  viaggioInBreve: ViaggioInBreve
  tappeMappa: TappaMappa[]
  /** Etichetta usata al posto di "Giorno" nella timeline e nel segnaposto di percorso, per i viaggi il cui `giorni[]` non rappresenta giorni di calendario (es. le zone di un roadtrip modulare). Assente = "Giorno", il default per tutti gli altri viaggi. */
  unitaGiorniLabel?: string
  giorni: GiornoMeta[]
  budget: VoceBudget[]
  /**
   * Da dove viene il percorso. Tutti i viaggi del sito sono stati fatti da Rick (conferma del
   * 6/11/2026). 'journey' = un viaggio personale; 'combined' = un percorso che mette insieme più
   * viaggi reali fatti in momenti diversi (es. l'Indonesia in 35 giorni). Valorizzato solo
   * quando lo dice il testo; assente = non specificato. Elenco in docs/ux/report-autenticita-periodi.md.
   */
  provenienza?: 'journey' | 'combined'
  /**
   * Con chi è partito Rick: 'gruppo' (amici o gruppo organizzato), 'coppia' o 'solo'. Valorizzato
   * SOLO quando i diari o il testo del viaggio lo dicono esplicitamente; mai dedotto da un «noi»
   * o da «Compagni di viaggio»/«conChiSonoPartito», che restano testo libero su come ha viaggiato.
   * Assente = non si sa, e la riga «Con chi» non compare. Uguale in tutte le lingue (vale l'italiano).
   */
  compagnia?: 'gruppo' | 'coppia' | 'solo'
  /**
   * Mesi (1-12) consigliati per rifare l'itinerario, presi dal testo che c'è già («Quando
   * andare» della Scheda pratica o il vecchio «Periodo del viaggio» quando conteneva una
   * stagione consigliata). Diversi dai mesi in cui Rick è partito davvero, che si leggono dal
   * «Periodo del viaggio» (mesiDaPeriodo). Vuoto o assente = nessun consiglio con mesi chiari.
   * Elenco con le fonti in docs/ux/periodi-viaggi.md.
   */
  mesiConsigliati?: number[]
}

// --- Sezione "Meraviglie del mondo" ---
// Guida indipendente dal layer Paesi/Destinazioni/Esperienze: ogni monumento
// ha una sola pagina densissima di informazioni pratiche (non un itinerario
// di viaggio). Vedi src/content/meraviglie.ts.

export type SezioneMeraviglia = {
  nome: string
  perche: string
}

export type Meraviglia = {
  slug: string
  nome: string
  nomeLocale?: string
  paese: string
  citta: string
  titolo: string
  descrizione: string
  storiaBreve: string
  visitataPersonalmente: boolean
  periodoMigliore: string
  durataConsigliata: string
  comeArrivareInternazionale: string
  comeArrivareLocale: string
  comeSpostarsi: string
  prenotazione: string
  prezzi: string
  tourOAutonomo: string
  scamDaEvitare: string[]
  sezioniDaVedere: SezioneMeraviglia[]
  giorniSpeciali: string
  doveDormire: string
  erroriDaEvitare: string[]
  /** Se assente, la UI mostra un placeholder editoriale invece di inventare un ricordo. */
  miaEsperienza?: string
  heroImageAlt: string
  /** Percorso in /public. Se assente, la UI mostra un fallback tipografico invece di inventare un'immagine. */
  heroImage?: string
  /** Fonti ufficiali consultate per i dati pratici (biglietti, orari, regole). */
  fonti?: { url: string; titolo: string }[]
  /** Data ISO (AAAA-MM-GG) dell'ultima verifica reale sulle fonti. Mai date inventate. */
  verificataIl?: string
  /** 'verificata': ogni dato pratico rimasto ha una fonte; 'parziale': alcuni dati sono stati resi generici o rimandano al sito ufficiale. */
  statoVerifica?: 'verificata' | 'parziale'
  /** Guida completa (come le destinazioni arricchite). Tutti opzionali: la pagina mostra solo ciò che c'è. */
  /** Luoghi da vedere dentro e intorno alla meraviglia, con orari, prezzi e coordinate (mappa). */
  luoghi?: LuogoGuida[]
  /** Programmi di visita: mezza giornata, 1 giorno, 2 giorni… */
  programmi?: { titolo: string; tappe: string[] }[]
  /** Tabella biglietti: tipo, prezzo in valuta locale con «circa X €», cosa include, dove si compra. */
  biglietti?: { tipo: string; prezzo: string; include?: string; dove?: string }[]
  /** Calendario 12 mesi (gennaio = indice 0): voto 1-5, folla, nota breve. Non meteo puro. */
  mesi?: { voto: 1 | 2 | 3 | 4 | 5; folla?: 'bassa' | 'media' | 'alta'; nota?: string }[]
  /** Zone dove dormire; `fascia` solo con una fonte concreta. */
  zone?: { nome: string; perChi: string; testo: string; fascia?: string }[]
  /** Gite nei dintorni; `link` facoltativo a una destinazione del sito (percorso italiano canonico). */
  gite?: { nome: string; distanza: string; come: string; testo: string; link?: string }[]
  faq?: { domanda: string; risposta: string }[]
  /** Galleria (4-6 foto libere o di Rick), percorsi in /public, con credito nelle mappe dei crediti. */
  galleria?: { src: string; alt: string }[]
  /** Destinazione del sito collegata, es. 'cina/pechino'. */
  destinazione?: string
}
