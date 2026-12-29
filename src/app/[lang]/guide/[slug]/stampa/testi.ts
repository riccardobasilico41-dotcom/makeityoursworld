import type { Lingua } from '@/lib/i18n/config'

/*
 * Etichette fisse della guida da stampare (titoli di sezione, legende, intestazioni delle tabelle,
 * testatine di pagina) nelle tre lingue. I contenuti veri (racconti, posti, contatti, frasario)
 * stanno nei dati della guida: src/content/guide/<slug>.ts e le traduzioni in
 * src/content/i18n/{en,es}/guide/<slug>.ts. La pagina sceglie queste etichette secondo la
 * lingua in cui la guida è davvero scritta, così un PDF non mescola due lingue.
 */

export type TestiStampa = {
  /** Locale per i numeri delle tabelle (1.234 / 1,234). */
  numeri: string
  titoloPagina: (titolo: string) => string
  guidaPratica: (giorni: number) => string
  di: (autore: string) => string
  verificati: (quando: string) => string
  /** Testatina in basso a sinistra di ogni pagina. */
  verificato: (quando: string) => string
  primaDiCominciare: string
  comeUsare: string
  cosaInPiu: string
  indice: string
  ilPercorso: string
  primaDiPartire: string
  emergenze: string
  contattiUtili: string
  budget: string
  valigia: string
  frasario: string
  sulSito: string
  fontiCrediti: string
  comeLeggere: string
  legendaQr: string
  legendaFonti: string
  /** Prima e dopo i due bollini di stato nella legenda. */
  legendaUsato: string
  legendaNonProvato: string
  stato: { usato: string; ufficiale: string; 'non-provato': string }
  mappaOffline: string
  mappaAria: string
  colG: string
  colTratta: string
  colKm: string
  colTempo: string
  totaleStrada: string
  primaDecisione: string
  seAllora: [string, string]
  contoItinerario: string
  colVoce: string
  senzaPass: string
  conPass: string
  totale: string
  daFareACasa: string
  giorno: (n: number) => string
  giorni: (da: number, a: number) => string
  estensione: (n: number) => string
  sulSitoQr: string
  foto: (autore: string, licenza: string) => string
  laStrada: string
  nessunoSpostamento: string
  io: (t: string) => string
  iPosti: string
  mangiareBere: string
  dormire: string
  speseAnnotate: string
  notaPratica: string
  luogo: { dove: string; orari: string; biglietto: string; contatti: string; sito: string; pass: string }
  aPortataDiMano: string
  ambasciata: string
  ospedali: string
  rubrica: string
  daCompilare: string
  colCostoNoto: string
  colPrevisto: string
  colSpeso: string
  daSpuntare: string
  numeriFrasario: string
  perApprofondire: string
  sulSitoNota: string
  appendice: string
  nonVerificato: string
  fotoTitolo: string
  copertina: (autore: string, licenza: string) => string
  fotoGiorno: (n: string, autore: string, licenza: string) => string
  colophon: string
}

export const TESTI_STAMPA: Record<Lingua, TestiStampa> = {
  it: {
    numeri: 'it-IT',
    titoloPagina: (t) => `${t}, la guida da stampare`,
    guidaPratica: (n) => `Guida pratica · ${n} giorni`,
    di: (a) => `di ${a}`,
    verificati: (q) => `Prezzi, orari e regole verificati a ${q}`,
    verificato: (q) => `Verificato a ${q}`,
    primaDiCominciare: 'Prima di cominciare',
    comeUsare: 'Come usare questa guida',
    cosaInPiu: "Cosa c'è qui e non sul sito",
    indice: 'Indice',
    ilPercorso: 'Il percorso in una pagina',
    primaDiPartire: 'Prima di partire',
    emergenze: 'Emergenze',
    contattiUtili: 'Contatti utili',
    budget: 'Budget',
    valigia: 'Valigia',
    frasario: 'Frasario',
    sulSito: 'Sul sito',
    fontiCrediti: 'Fonti e crediti',
    comeLeggere: 'Come leggere le schede',
    legendaQr: "Inquadralo con la fotocamera: apre il punto esatto su Google Maps. Sotto c'è anche l'indirizzo breve da digitare.",
    legendaFonti: 'I numeri tra parentesi quadre rimandano alle fonti in fondo alla guida.',
    legendaUsato: 'posto che era nel mio programma',
    legendaNonProvato: 'nome preso da un registro ufficiale, senza esperienza diretta.',
    stato: { usato: 'Nel mio viaggio', ufficiale: 'Ufficiale', 'non-provato': 'Non provato personalmente' },
    mappaOffline: 'Mappa offline',
    mappaAria: 'Mappa schematica del percorso',
    colG: 'G',
    colTratta: 'Tratta',
    colKm: 'km',
    colTempo: 'tempo',
    totaleStrada: 'Totale su strada',
    primaDecisione: 'La prima decisione',
    seAllora: ['Se…', 'allora'],
    contoItinerario: 'Il conto su questo itinerario',
    colVoce: 'Voce',
    senzaPass: 'senza pass',
    conPass: 'con pass',
    totale: 'Totale',
    daFareACasa: 'Da fare a casa',
    giorno: (n) => `Giorno ${n}`,
    giorni: (da, a) => `Giorni ${da}-${a}`,
    estensione: (n) => `Estensione ${n}`,
    sulSitoQr: 'sul sito',
    foto: (a, l) => `Foto: ${a}, ${l}`,
    laStrada: 'La strada',
    nessunoSpostamento: 'Nessuno spostamento lungo in questa giornata.',
    io: (t) => `io: ${t}`,
    iPosti: 'I posti',
    mangiareBere: 'Mangiare e bere',
    dormire: 'Dormire',
    speseAnnotate: 'Spese annotate',
    notaPratica: 'Nota pratica.',
    luogo: { dove: 'Dove', orari: 'Orari', biglietto: 'Biglietto', contatti: 'Contatti', sito: 'Sito', pass: 'Pass' },
    aPortataDiMano: 'Da tenere a portata di mano',
    ambasciata: "Ambasciata d'Italia",
    ospedali: 'Ospedali lungo il percorso',
    rubrica: 'Rubrica',
    daCompilare: 'Da compilare',
    colCostoNoto: 'Costo noto',
    colPrevisto: 'Previsto',
    colSpeso: 'Speso',
    daSpuntare: 'Da spuntare',
    numeriFrasario: 'Numeri',
    perApprofondire: 'Per approfondire',
    sulSitoNota: 'Inquadra il QR: apre la pagina del sito con foto, racconto completo e aggiornamenti.',
    appendice: 'Appendice',
    nonVerificato: 'Cosa non sono riuscito a verificare',
    fotoTitolo: 'Foto',
    copertina: (a, l) => `Copertina: ${a}, ${l}. `,
    fotoGiorno: (n, a, l) => `Giorno ${n}: ${a}, ${l}. `,
    colophon: 'Guida per uso personale. I contatti di terzi sono riportati a titolo informativo: nessun accordo commerciale con i posti citati.',
  },
  en: {
    numeri: 'en-GB',
    titoloPagina: (t) => `${t}, the printable guide`,
    guidaPratica: (n) => `Practical guide · ${n} days`,
    di: (a) => `by ${a}`,
    verificati: (q) => `Prices, opening hours and rules checked in ${q}`,
    verificato: (q) => `Checked in ${q}`,
    primaDiCominciare: 'Before you start',
    comeUsare: 'How to use this guide',
    cosaInPiu: "What's here and not on the website",
    indice: 'Contents',
    ilPercorso: 'The route on one page',
    primaDiPartire: 'Before you leave',
    emergenze: 'Emergencies',
    contattiUtili: 'Useful contacts',
    budget: 'Budget',
    valigia: 'Packing list',
    frasario: 'Phrasebook',
    sulSito: 'On the website',
    fontiCrediti: 'Sources and credits',
    comeLeggere: 'How to read the entries',
    legendaQr: 'Scan it with your camera: it opens the exact spot on Google Maps. The short address to type in is underneath.',
    legendaFonti: 'Numbers in square brackets refer to the sources at the end of the guide.',
    legendaUsato: 'a place that was on my own itinerary',
    legendaNonProvato: 'a name taken from an official register, without first-hand experience.',
    stato: { usato: 'On my trip', ufficiale: 'Official', 'non-provato': 'Not tried personally' },
    mappaOffline: 'Offline map',
    mappaAria: 'Schematic map of the route',
    colG: 'D',
    colTratta: 'Leg',
    colKm: 'km',
    colTempo: 'time',
    totaleStrada: 'Total by road',
    primaDecisione: 'The first decision',
    seAllora: ['If…', 'then'],
    contoItinerario: 'The numbers on this itinerary',
    colVoce: 'Item',
    senzaPass: 'without pass',
    conPass: 'with pass',
    totale: 'Total',
    daFareACasa: 'To do at home',
    giorno: (n) => `Day ${n}`,
    giorni: (da, a) => `Days ${da}-${a}`,
    estensione: (n) => `Extension ${n}`,
    sulSitoQr: 'on the website',
    foto: (a, l) => `Photo: ${a}, ${l}`,
    laStrada: 'The road',
    nessunoSpostamento: 'No long journeys on this day.',
    io: (t) => `me: ${t}`,
    iPosti: 'The places',
    mangiareBere: 'Eating and drinking',
    dormire: 'Sleeping',
    speseAnnotate: 'Costs I noted',
    notaPratica: 'Practical note.',
    luogo: { dove: 'Where', orari: 'Hours', biglietto: 'Ticket', contatti: 'Contacts', sito: 'Website', pass: 'Pass' },
    aPortataDiMano: 'Keep this handy',
    ambasciata: 'Embassy of Italy',
    ospedali: 'Hospitals along the route',
    rubrica: 'Address book',
    daCompilare: 'Fill it in',
    colCostoNoto: 'Known cost',
    colPrevisto: 'Planned',
    colSpeso: 'Spent',
    daSpuntare: 'Tick it off',
    numeriFrasario: 'Numbers',
    perApprofondire: 'Read more',
    sulSitoNota: 'Scan the QR code: it opens the page on the website with photos, the full story and updates.',
    appendice: 'Appendix',
    nonVerificato: 'What I could not verify',
    fotoTitolo: 'Photos',
    copertina: (a, l) => `Cover: ${a}, ${l}. `,
    fotoGiorno: (n, a, l) => `Day ${n}: ${a}, ${l}. `,
    colophon: 'Guide for personal use. Third-party contacts are given for information only: no commercial agreement with any of the places mentioned.',
  },
  es: {
    numeri: 'es-ES',
    titoloPagina: (t) => `${t}, la guía para imprimir`,
    guidaPratica: (n) => `Guía práctica · ${n} días`,
    di: (a) => `de ${a}`,
    verificati: (q) => `Precios, horarios y normas comprobados en ${q}`,
    verificato: (q) => `Comprobado en ${q}`,
    primaDiCominciare: 'Antes de empezar',
    comeUsare: 'Cómo usar esta guía',
    cosaInPiu: 'Lo que hay aquí y no en la web',
    indice: 'Índice',
    ilPercorso: 'La ruta en una página',
    primaDiPartire: 'Antes de salir',
    emergenze: 'Emergencias',
    contattiUtili: 'Contactos útiles',
    budget: 'Presupuesto',
    valigia: 'Equipaje',
    frasario: 'Frases útiles',
    sulSito: 'En la web',
    fontiCrediti: 'Fuentes y créditos',
    comeLeggere: 'Cómo leer las fichas',
    legendaQr: 'Escanéalo con la cámara: abre el punto exacto en Google Maps. Debajo está también la dirección corta para escribir.',
    legendaFonti: 'Los números entre corchetes remiten a las fuentes al final de la guía.',
    legendaUsato: 'un sitio que estaba en mi programa',
    legendaNonProvato: 'un nombre sacado de un registro oficial, sin experiencia directa.',
    stato: { usato: 'En mi viaje', ufficiale: 'Oficial', 'non-provato': 'No probado personalmente' },
    mappaOffline: 'Mapa sin conexión',
    mappaAria: 'Mapa esquemático de la ruta',
    colG: 'D',
    colTratta: 'Tramo',
    colKm: 'km',
    colTempo: 'tiempo',
    totaleStrada: 'Total por carretera',
    primaDecisione: 'La primera decisión',
    seAllora: ['Si…', 'entonces'],
    contoItinerario: 'Las cuentas de este itinerario',
    colVoce: 'Partida',
    senzaPass: 'sin pase',
    conPass: 'con pase',
    totale: 'Total',
    daFareACasa: 'Para hacer en casa',
    giorno: (n) => `Día ${n}`,
    giorni: (da, a) => `Días ${da}-${a}`,
    estensione: (n) => `Extensión ${n}`,
    sulSitoQr: 'en la web',
    foto: (a, l) => `Foto: ${a}, ${l}`,
    laStrada: 'La carretera',
    nessunoSpostamento: 'Ningún desplazamiento largo este día.',
    io: (t) => `yo: ${t}`,
    iPosti: 'Los sitios',
    mangiareBere: 'Comer y beber',
    dormire: 'Dormir',
    speseAnnotate: 'Gastos anotados',
    notaPratica: 'Nota práctica.',
    luogo: { dove: 'Dónde', orari: 'Horario', biglietto: 'Entrada', contatti: 'Contacto', sito: 'Web', pass: 'Pase' },
    aPortataDiMano: 'Para tener a mano',
    ambasciata: 'Embajada de Italia',
    ospedali: 'Hospitales a lo largo de la ruta',
    rubrica: 'Agenda',
    daCompilare: 'Para rellenar',
    colCostoNoto: 'Coste conocido',
    colPrevisto: 'Previsto',
    colSpeso: 'Gastado',
    daSpuntare: 'Para marcar',
    numeriFrasario: 'Números',
    perApprofondire: 'Para saber más',
    sulSitoNota: 'Escanea el QR: abre la página de la web con fotos, el relato completo y las actualizaciones.',
    appendice: 'Apéndice',
    nonVerificato: 'Lo que no he podido comprobar',
    fotoTitolo: 'Fotos',
    copertina: (a, l) => `Portada: ${a}, ${l}. `,
    fotoGiorno: (n, a, l) => `Día ${n}: ${a}, ${l}. `,
    colophon: 'Guía para uso personal. Los contactos de terceros se indican a título informativo: ningún acuerdo comercial con los sitios citados.',
  },
}
