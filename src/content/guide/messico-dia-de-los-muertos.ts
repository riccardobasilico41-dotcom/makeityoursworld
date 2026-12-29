import type { Guida } from './types'
import {
  ambasciataMessico,
  cambioMessico,
  fontiMessico,
  frasiBaseMessico,
  ingressoMessico,
  linguaMessico,
  numeriEmergenzaMessico,
  numeriSpagnolo,
  praticoMessico,
  saluteMessico,
  sicurezzaMessico,
} from './messico-beach-life'

/**
 * Guida PDF «Messico, Día de los Muertos». Il racconto viene da
 * src/content/viaggi/66-messico-dia-de-los-muertos.md (viaggio di Rick con
 * amici, confermato il 6/11/2026; il markdown è scritto in forma di guida e
 * non ha ancora i ricordi personali, quindi qui la prima persona resta solo
 * dove la usa il viaggio). Zone e costi da src/content/viaggi-dati/messico-dia-de-los-muertos.ts.
 *
 * Ingresso, salute, sicurezza, ambasciata e frasario di base sono condivisi
 * con la guida «Messico Beach Life» (Viaggiare Sicuri, agg. 27/5/2026, ancora
 * in vigore il 2/12/2026). Tariffe INAH 2026, date 2026 della processione e
 * della parata, orari di Teotihuacán e cambio ricontrollati il 2/12/2026.
 * Distanze e tempi: OSRM su dati OpenStreetMap. Coordinate: OpenStreetMap.
 */

export const guidaMessicoDiaDeLosMuertos: Guida = {
  slug: 'messico-dia-de-los-muertos',
  tripSlug: 'messico-dia-de-los-muertos',
  paese: 'Messico',
  titolo: 'Messico, Día de los Muertos',
  sottotitolo: 'Sedici giorni da Città del Messico a Oaxaca per le tre notti della festa, poi l\'oceano a Puerto Escondido. Calendario, cimiteri, bus e numeri utili.',
  autore: 'Rick',
  verificatoAl: 'dicembre 2026',
  intro: [
    'Questo giro l\'abbiamo fatto nel 2025, con amici, in autonomia, costruito perché le tre notti della festa cadessero tutte a Oaxaca: prima qualche giorno a Città del Messico e Puebla, dopo l\'oceano a Puerto Escondido. Ci si muove in bus ADO, colectivos e tour serali, con un volo interno per il rientro.',
    'Qui ci sono il calendario notte per notte, le tratte con chilometri e tempi, le tariffe INAH 2026, il galateo dei cimiteri, le varianti con Janitzio e Mixquic, consolati e ospedali, e un frasario di spagnolo.',
    'Ho ricontrollato i dati a dicembre 2026. Le date della processione delle Catrinas, della parata e della muerteada di Etla cambiano ogni anno: per il 2027 guarda i canali ufficiali da settembre.',
  ],
  cosaInPiu: [
    'Il calendario delle notti 31 ottobre, 1° e 2 novembre, con i cimiteri e le alternative',
    'Ogni tratta con chilometri e tempi, ogni luogo con biglietto 2026, coordinate e QR',
    'I giorni della settimana del viaggio nel 2026 e nel 2027, con le chiusure del lunedì',
    'Consolati onorari di Puebla e Oaxaca, ambasciata, ospedali di Città del Messico, Puebla, Oaxaca e Puerto Escondido',
    'Perché il Michoacán (Janitzio) resta fuori, e come inserirlo se lo si vuole',
    'Budget, valigia per notti fredde e giorni caldi, frasario',
  ],
  tappe: [
    { nome: 'Città del Messico', gps: [19.43265, -99.1332], giorno: 'G1-4 · G16', etichetta: 'sopra' },
    { nome: 'Teotihuacán', gps: [19.69027, -98.87673], giorno: 'G3', etichetta: 'destra' },
    { nome: 'Puebla', gps: [19.04286, -98.19838], giorno: 'G5', etichetta: 'destra' },
    { nome: 'Cholula', gps: [19.05796, -98.30223], giorno: 'G6', etichetta: 'sinistra' },
    { nome: 'Oaxaca', gps: [17.06562, -96.723], giorno: 'G7-11', etichetta: 'sinistra' },
    { nome: 'Mitla · Hierve el Agua', gps: [16.92083, -96.36167], giorno: 'G11', etichetta: 'destra' },
    { nome: 'Puerto Escondido', gps: [15.86933, -97.07264], giorno: 'G12-15', etichetta: 'sinistra' },
    { nome: 'Mazunte', gps: [15.66759, -96.55366], giorno: 'G15', etichetta: 'destra' },
  ],
  giorni: [
    {
      numero: 1,
      titolo: 'Arrivo a Città del Messico',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'Siamo arrivati all\'aeroporto Benito Juárez e siamo usciti con il taxi autorizzato prepagato, comprato ai banchi dentro il terminal, fino a Roma-Condesa, la nostra base. Il primo pomeriggio l\'abbiamo tenuto leggero: a 2.240 metri, dopo un volo intercontinentale, la stanchezza si sente. La sera una passeggiata nel Parque México e i primi tacos al pastor; la città si stava già vestendo per la festa, con calaveras di zucchero e pan de muerto in vetrina.',
      tratte: [{ da: 'Aeroporto AICM', a: 'Condesa', km: 13, minuti: 16, mezzo: 'taxi autorizzato', nelMioViaggio: 'da mezz\'ora a più di un\'ora, secondo il traffico' }],
      luoghi: [
        { nome: 'Aeroporto internazionale Benito Juárez (AICM)', gps: [19.43423, -99.07331], nota: 'Taxi autorizzato prepagato ai banchi nel terminal, circa 400-450 MXN per Roma e Condesa; Uber e DiDi dalle zone di ritiro segnalate, circa 200-300 MXN; Metrobús linea 4 dai terminal 1 e 2 al Centro Histórico, circa 30 MXN con la tessera delle macchinette; metro (Terminal Aérea) 5 MXN, impraticabile con le valigie nelle ore di punta. Mai taxi presi fuori. Preleva a uno sportello dentro l\'aeroporto e compra lì la SIM.', fonti: ['vs', 'osm'] },
        { nome: 'Parque México', indirizzo: 'Condesa', gps: [19.41186, -99.16981], fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Taquería di quartiere a Condesa', cosa: 'Tacos al pastor la prima sera (nome non annotato)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Roma o Condesa, quartieri alberati a 20-30 minuti dal centro storico, da prenotare con largo anticipo per le settimane della festa. Fasce a notte per una doppia: ostelli e camere private 600-1.200 MXN, boutique hotel 1.800-3.500 MXN, hotel di design oltre 5.000 MXN. Il Centro Histórico è comodo di giorno ma vuoto la sera.',
      nota: 'Con la quota, la prima sera molta acqua e il mezcal ai giorni seguenti.',
    },
    {
      numero: 2,
      titolo: 'Centro Histórico e processione delle Catrinas',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'La mattina l\'abbiamo passata nel Centro Histórico: lo Zócalo con la grande ofrenda pubblica, la Cattedrale Metropolitana, il Templo Mayor, il Palacio Nacional con i murales di Diego Rivera e poi la calle Madero fino a Bellas Artes. Pranzo al mercato o in una cantina storica. Il pomeriggio è quello della Mega Procesión de Catrinas lungo Reforma, gratuita e aperta a chiunque si trucchi: intorno all\'Ángel ci sono truccatori di strada.',
      tratte: [],
      senzaStrada: 'In città a piedi, in metro o con Uber e DiDi; niente taxi presi per strada. La processione va a piedi dall\'Ángel allo Zócalo lungo Reforma.',
      luoghi: [
        { nome: 'Zócalo (Plaza de la Constitución)', gps: [19.43265, -99.1332], nota: 'A fine ottobre ospita la grande ofrenda pubblica della città.', fonti: ['osm'] },
        { nome: 'Cattedrale Metropolitana', gps: [19.43438, -99.13307], fonti: ['osm'] },
        { nome: 'Templo Mayor', orari: 'Chiuso il lunedì', biglietto: 'Biglietto INAH, prezzo 2026 non verificato', gps: [19.43506, -99.13143], nota: 'I resti della capitale azteca di Tenochtitlán.', fonti: ['osm'] },
        { nome: 'Palacio Nacional', gps: [19.43255, -99.13127], nota: 'Murales di Diego Rivera. Ingresso gratuito solo con il passaporto, orari variabili e code.', fonti: ['osm'] },
        { nome: 'Palacio de Bellas Artes', gps: [19.4355, -99.14126], nota: 'In fondo alla calle Madero, pedonale.', fonti: ['osm'] },
        { nome: 'Mega Procesión de Catrinas', orari: 'Nel 2026 domenica 25 ottobre dalle 18:00, fino alle 20:30 circa', biglietto: 'Gratuita; trucco da Catrina in strada per poche centinaia di pesos', gps: [19.427, -99.16767], nota: 'Dall\'Ángel de la Independencia lungo Reforma fino allo Zócalo. Arriva un\'ora prima per il posto, zaino davanti, telefono in una tasca chiusa. La data cambia ogni anno.', fonti: ['nmas-catrinas', 'osm'] },
      ],
      mangiare: [],
      dormire: 'Roma o Condesa.',
    },
    {
      numero: 3,
      titolo: 'Teotihuacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'La giornata fuori città l\'abbiamo dedicata a Teotihuacán, a circa un\'ora a nord-est: la Ciudadela con il Tempio del Serpente Piumato, la Calzada de los Muertos, la Piramide del Sole e la Piazza della Luna, un paio di chilometri abbondanti a piedi. Si arriva all\'apertura, alle 8, quando la luce è morbida e i gruppi non ci sono ancora; nelle ore centrali non c\'è ombra. Siamo rientrati nel primo pomeriggio, con la serata libera a Condesa.',
      tratte: [{ da: 'Condesa', a: 'Teotihuacán', km: 54, minuti: 50, mezzo: 'bus dalla Terminal del Norte o tour', nelMioViaggio: 'circa un\'ora' }],
      luoghi: [
        { nome: 'Zona archeologica di Teotihuacán', orari: 'Tutti i giorni 8:00-17:00, ultimo ingresso alle 16:30; musei 9:00-16:30', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', web: 'lugares.inah.gob.mx', gps: [19.69027, -98.87673], nota: 'Dopo la sparatoria del 20 aprile 2026 il sito ha riaperto il 22 aprile con controlli rafforzati e senza salita alla Piramide della Luna e a quella del Sole: verifica prima che cosa è aperto. Cappello, crema e un litro e mezzo d\'acqua a testa; zaino piccolo, niente droni.', fonti: ['inah-teoti', 'chilango', 'poresto-teoti', 'osm'] },
        { nome: 'Terminal Central de Autobuses del Norte', gps: [19.47933, -99.13927], nota: 'Bus diretti per le piramidi, circa un\'ora, poco più di 100 MXN nel programma del viaggio.', fonti: ['osm'] },
        { nome: 'Volo in mongolfiera all\'alba', biglietto: 'Indicativamente 2.500-4.000 MXN a persona', nota: 'Da prenotare qualche giorno prima; partenza prima dell\'alba.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Roma o Condesa.',
    },
    {
      numero: 4,
      titolo: 'Antropologia, Chapultepec e Coyoacán',
      paginaSito: '/destinazioni/messico/citta-del-messico',
      racconto:
        'Tre ore al Museo Nacional de Antropología, nel bosco di Chapultepec: la chiave per tutto il resto del viaggio, dalle divinità mexica della morte agli zapotechi e mixtechi di Oaxaca. Nel pomeriggio siamo andati a Coyoacán: il centro coloniale, il mercato con le tostadas e la Casa Azul di Frida Kahlo, prenotata online giorni prima. Chi ha ancora energie può passare in un mercato di fiori pieno di cempasúchil, o fare la sera in Plaza Garibaldi con i mariachi.',
      tratte: [
        { da: 'Museo di Antropologia', a: 'Museo Frida Kahlo, Coyoacán', km: 12, minuti: 20, mezzo: 'Uber', nelMioViaggio: '30-45 minuti con il traffico' },
      ],
      luoghi: [
        { nome: 'Museo Nacional de Antropología', indirizzo: 'Bosque de Chapultepec', orari: 'Chiuso il lunedì', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', gps: [19.42615, -99.18665], nota: 'Servono almeno tre ore.', fonti: ['chilango', 'osm'] },
        { nome: 'Museo Frida Kahlo (Casa Azul)', indirizzo: 'Londres 247, Coyoacán', orari: 'Chiuso il lunedì', biglietto: 'Circa 320 MXN il biglietto generale (tariffa 2025)', web: 'museofridakahlo.org.mx', gps: [19.35514, -99.16236], nota: 'Solo con biglietto online a orario fisso, niente zaini grandi; a fine ottobre si esaurisce giorni prima.', fonti: ['frida', 'osm'] },
        { nome: 'Centro di Coyoacán e mercato', indirizzo: 'Jardín Centenario e Mercado de Coyoacán', gps: [19.34926, -99.16367], nota: 'Tostadas al mercato, a pochi isolati dalla Casa Azul.', fonti: ['osm'] },
        { nome: 'Xochimilco e mercati di fiori', nota: 'A fine ottobre i vivai di Xochimilco e i mercati di quartiere si riempiono di cempasúchil.', fonti: [] },
        { nome: 'Plaza Garibaldi', gps: [19.44071, -99.13896], nota: 'Mariachi e cantine storiche la sera: andata e ritorno in taxi o app, non a piedi.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Roma o Condesa.',
    },
    {
      numero: 5,
      titolo: 'Puebla',
      paginaSito: '/destinazioni/messico/puebla-cholula',
      racconto:
        'Con il bus ADO dalla TAPO o dalla Terminal del Sur siamo arrivati a Puebla in circa due ore. Il centro patrimonio UNESCO si gira a piedi: lo Zócalo e la Cattedrale, la Biblioteca Palafoxiana accanto, poi su verso Santo Domingo con la Capilla del Rosario tutta stucchi dorati, e il pomeriggio per le botteghe. A tavola mole poblano, cemitas, chalupas e i dolci della Calle de los Dulces; nello Zócalo e nel Barrio del Artista c\'erano altari in concorso.',
      tratte: [{ da: 'Città del Messico (TAPO)', a: 'Puebla (CAPU)', km: 132, minuti: 122, mezzo: 'bus ADO', nelMioViaggio: 'circa 2 ore, 200-300 MXN' }],
      luoghi: [
        { nome: 'TAPO e Terminal del Sur, Città del Messico', indirizzo: 'TAPO: Venustiano Carranza · Terminal Central del Sur: Taxqueña', gps: [19.43007, -99.11228], nota: 'Le due stazioni dei bus per Puebla; partenze frequenti.', fonti: ['osm'] },
        { nome: 'Cattedrale di Puebla', gps: [19.04286, -98.19838], nota: 'Le torri più alte del Messico.', fonti: ['osm'] },
        { nome: 'Biblioteca Palafoxiana', indirizzo: '5 Oriente 5, Centro Histórico, Puebla', orari: 'Chiusa il lunedì', biglietto: 'Circa 40 MXN, gratis il martedì (indicativo)', gps: [19.04215, -98.19889], nota: 'La prima biblioteca pubblica delle Americhe.', fonti: ['osm'] },
        { nome: 'Capilla del Rosario, Templo de Santo Domingo', indirizzo: 'Av. 5 de Mayo, Centro, Puebla', nota: 'Visitabile fuori dagli orari delle messe.', fonti: [] },
        { nome: 'Calle de los Dulces', gps: [19.04616, -98.19617], nota: 'Dolci di camote e tortitas de Santa Clara.', fonti: ['osm'] },
        { nome: 'Barrio del Artista', nota: 'Atelier e, in questi giorni, ofrendas in concorso.', fonti: [] },
      ],
      mangiare: [
        { nome: 'Cucina poblana in centro', cosa: 'Mole poblano, cemitas, chalupas e molotes la sera (locali non annotati). I chiles en nogada sono un piatto di agosto-settembre.', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro storico di Puebla, intorno allo Zócalo, spesso in edifici coloniali (fascia media 1.200-2.500 MXN a notte), oppure direttamente a Cholula per la tappa del giorno dopo.',
      nota: 'La talavera vera ha la denominazione d\'origine: comprala nei laboratori certificati, quella dei banchi per pochi pesos è quasi sempre industriale.',
    },
    {
      numero: 6,
      titolo: 'Cholula e il Popocatépetl',
      paginaSito: '/destinazioni/messico/puebla-cholula',
      racconto:
        'Cholula è a venti minuti da Puebla e ci abbiamo dormito. La Gran Piramide, la più grande del mondo per volume, sembra una collina: si visitano i tunnel degli archeologi e il sito ai suoi piedi, e in cima c\'è il santuario giallo della Virgen de los Remedios. Nelle mattine limpide dietro la chiesa si vedono il Popocatépetl che fuma e l\'Iztaccíhuatl; la luce migliore è all\'alba e al tramonto. Nel pomeriggio le chiese barocche indigene di Tonantzintla e Acatepec.',
      tratte: [
        { da: 'Puebla', a: 'Cholula', km: 12, minuti: 17, nelMioViaggio: '20-30 minuti in Uber o taxi' },
        { da: 'Cholula', a: 'Tonantzintla', km: 5, minuti: 6 },
      ],
      luoghi: [
        { nome: 'Gran Pirámide de Cholula e Santuario de los Remedios', orari: 'Zona archeologica e tunnel chiusi il lunedì', biglietto: 'Biglietto INAH economico, prezzo 2026 non verificato; salita al santuario libera', gps: [19.05796, -98.30223], fonti: ['osm'] },
        { nome: 'Santa María Tonantzintla', gps: [19.02549, -98.31446], nota: 'Chiesa barocca indigena, a pochi minuti di taxi. Acatepec è poco più a sud.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Cholula, ai piedi della piramide: ostelli e piccoli hotel da 700 MXN, qualche hotel con terrazza vista vulcano.',
      nota: 'Il Popocatépetl ha un semaforo di allerta del CENAPRED (giallo, fase II nell\'ultimo aggiornamento di Viaggiare Sicuri); non si sta entro 12 km dal cratere, e con molta cenere possono chiudere per ore gli aeroporti di Puebla e Città del Messico.',
    },
    {
      numero: 7,
      titolo: 'Verso Oaxaca: mercati e prime comparsas',
      paginaSito: '/destinazioni/messico/oaxaca',
      racconto:
        'Il bus ADO da Puebla a Oaxaca impiega circa quattro ore e mezza attraverso la sierra, e va prenotato giorni prima perché prima della festa i posti finiscono. Siamo arrivati nel primo pomeriggio con archi di fiori sulle porte e altari nei negozi. Il pomeriggio al Mercado 20 de Noviembre e al Benito Juárez, per pan de muerto, cioccolato da sciogliere in acqua, candele e figurine di zucchero; la sera nei barrios di Jalatlaco e Xochimilco giravano le prime comparsas con la banda.',
      tratte: [{ da: 'Cholula', a: 'Oaxaca', km: 349, minuti: 246, mezzo: 'bus ADO dalla CAPU di Puebla', nelMioViaggio: 'circa 4 ore e mezza, 450-800 MXN secondo la classe' }],
      luoghi: [
        { nome: 'CAPU, Central de Autobuses de Puebla', gps: [19.07128, -98.20221], nota: 'Da qui partono i bus ADO per Oaxaca.', fonti: ['osm'] },
        { nome: 'Mercado 20 de Noviembre', indirizzo: 'Centro di Oaxaca, a sud dello Zócalo', gps: [17.05799, -96.727], nota: 'Il pasillo de humo: scegli la carne cruda e te la grigliano al momento.', fonti: ['osm'] },
        { nome: 'Mercado Benito Juárez', indirizzo: 'Centro di Oaxaca, accanto al 20 de Noviembre', gps: [17.05894, -96.72668], nota: 'Aperto tutti i giorni; contanti in banconote piccole.', fonti: ['osm'] },
        { nome: 'Barrio de Jalatlaco', gps: [17.06748, -96.71609], nota: 'Le comparsas di barrio non hanno orari pubblicati: si trovano chiedendo in hotel o seguendo la musica.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Pasillo de humo, Mercado 20 de Noviembre', cosa: 'Carne alla brace scelta al banco', stato: 'usato', fonti: [] },
      ],
      dormire: 'Centro di Oaxaca, fra Santo Domingo e Jalatlaco, tutto a piedi, da prenotare 4-6 mesi prima: nelle notti della festa i prezzi salgono di due o tre volte. Ostelli 400-800 MXN a posto letto, casas de huéspedes e piccoli hotel 1.500-3.500 MXN, case coloniali con patio oltre 5.000 MXN.',
    },
    {
      numero: 8,
      titolo: '31 ottobre: Monte Albán e Xoxocotlán',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'La mattina siamo saliti a Monte Albán, la capitale zapoteca su una montagna spianata, presto per il caldo; poi riposo, perché la notte è lunga. La sera il cimitero di Santa Cruz Xoxocotlán: il Panteón Viejo intorno alla chiesa senza tetto, il più intimo, e il Panteón Nuevo, più grande, con la fiera fuori. Le famiglie arrivano dopo il tramonto e restano fino a notte fonda tra candele, fiori e bande.',
      tratte: [
        { da: 'Oaxaca', a: 'Monte Albán', km: 9, minuti: 15, nelMioViaggio: 'circa 20 minuti' },
        { da: 'Oaxaca', a: 'Santa Cruz Xoxocotlán', km: 8, minuti: 10, nelMioViaggio: 'con il traffico della festa molto di più' },
      ],
      luoghi: [
        { nome: 'Zona archeologica di Monte Albán', biglietto: '210 MXN per gli stranieri (tariffa INAH 2026)', gps: [17.04567, -96.76832], nota: 'Nelle ore centrali caldo e niente ombra.', fonti: ['chilango', 'osm'] },
        { nome: 'Cimiteri di Santa Cruz Xoxocotlán', gps: [17.00971, -96.73764], nota: 'Panteón Viejo e Panteón Nuevo. Ingresso libero: nessun tour vende un «accesso». I tour serali da Oaxaca costano indicativamente 600-1.200 MXN con il trasporto e spesso toccano altri cimiteri.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centro.',
      nota: 'In taxi concorda anche il ritorno: dopo mezzanotte trovarne uno libero è difficile. Giacca, scarpe chiuse per il terreno sconnesso e torcia.',
      costiNoti: ['Tour serale ai cimiteri 600-1.200 MXN (indicativo)'],
    },
    {
      numero: 9,
      titolo: '1° novembre: Teotitlán e la muerteada di Etla',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'Dopo una mattina lenta siamo andati nella valle di Tlacolula: l\'Árbol del Tule, il cipresso con uno dei tronchi più larghi del mondo, e Teotitlán del Valle, il paese zapoteco dei tappeti di lana tinti con colori naturali. La notte è quella della muerteada di San Agustín Etla, la comparsa più grande dei Valles Centrales: centinaia di persone in maschera, bande, petardi e mezcal da una casa all\'altra fino al mattino. Rumorosa e molto alcolica: con un tour che riporta in città è più semplice.',
      tratte: [
        { da: 'Oaxaca', a: 'Árbol del Tule', km: 11, minuti: 12, nelMioViaggio: 'una ventina di minuti' },
        { da: 'Árbol del Tule', a: 'Teotitlán del Valle', km: 20, minuti: 23 },
        { da: 'Teotitlán del Valle', a: 'San Agustín Etla', km: 55, minuti: 79, nelMioViaggio: 'da Oaxaca circa 40 minuti' },
      ],
      luoghi: [
        { nome: 'Árbol del Tule', indirizzo: 'Santa María del Tule', biglietto: 'Pochi pesos per il recinto', gps: [17.04647, -96.63616], fonti: ['osm'] },
        { nome: 'Teotitlán del Valle', gps: [17.04994, -96.5028], nota: 'Laboratori di tessitura. Negli altari di casa si entra solo se invitati. 30-40 minuti in colectivo o taxi da Oaxaca.', fonti: ['osm'] },
        { nome: 'Tlacolula de Matamoros', gps: [16.93146, -96.46111], nota: 'Grande mercato settimanale la domenica, sulla stessa strada: nel 2026 il 1° novembre cadeva di domenica.', fonti: ['osm'] },
        { nome: 'San Agustín Etla, muerteada', gps: [17.204, -96.71808], nota: 'Negli anni scorsi il corteo partiva verso le 22 e andava avanti fino al mattino. Nessun programma ufficiale pubblicato per il 2026: chiedi in hotel o all\'operatore. Contanti, giacca e tappi per le orecchie.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centro.',
      nota: 'Chi preferisce una notte più raccolta resta in città per il Panteón General o va nei cimiteri più piccoli della valle con un tour.',
    },
    {
      numero: 10,
      titolo: '2 novembre: il Panteón General',
      paginaSito: '/destinazioni/messico/oaxaca',
      racconto:
        'Dopo Etla la mattina si dorme. Nel pomeriggio abbiamo girato il centro tra ofrendas e tapetes, i tappeti di sabbia colorata davanti alle chiese, e il Templo de Santo Domingo con il giardino etnobotanico. La sera il Panteón General, il cimitero monumentale, con le tombe illuminate dalle candele, a un quarto d\'ora a piedi dal centro, e le ultime comparsas in città. Dal giorno dopo gli altari si smontano.',
      tratte: [],
      senzaStrada: 'Tutto a piedi in centro; il Panteón General è a 15-20 minuti a piedi da Santo Domingo, senza bisogno di tour o taxi.',
      luoghi: [
        { nome: 'Templo de Santo Domingo e Jardín Etnobotánico', gps: [17.06562, -96.723], nota: 'Giardino solo con visita guidata a orari fissi: in spagnolo quasi ogni giorno, in inglese alcuni giorni; orari e lingue da chiedere all\'ingresso il giorno prima.', fonti: ['osm'] },
        { nome: 'Museo de las Culturas de Oaxaca', indirizzo: 'Ex convento di Santo Domingo', orari: 'Chiuso il lunedì: nel 2026 il 2 novembre era lunedì, conviene andarci nei giorni prima', biglietto: 'Biglietto INAH di circa 100 MXN (non verificato)', gps: [17.06562, -96.723], fonti: ['osm'] },
        { nome: 'Panteón General (San Miguel)', gps: [17.06443, -96.71262], nota: 'Ingresso libero.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centro.',
      nota: 'Il tour per la strada del mezcal si prenota entro la sera.',
    },
    {
      numero: 11,
      titolo: 'La strada del mezcal: Matatlán, Mitla, Hierve el Agua',
      paginaSito: '/destinazioni/messico/valles-centrales-oaxaca',
      racconto:
        'Giornata intera verso est sulla carretera 190, in tour o con auto e autista. Santiago Matatlán e i suoi palenques, dove l\'agave si cuoce in forni sotto terra, si schiaccia con la ruota di pietra trainata da un cavallo e si distilla in rame o argilla; degustazioni gratis o quasi, senza obbligo di comprare. Poi Mitla, con i mosaici di pietra senza malta, e Hierve el Agua, le cascate pietrificate con le piscine affacciate sul vuoto.',
      tratte: [
        { da: 'Oaxaca', a: 'Santiago Matatlán', km: 47, minuti: 38 },
        { da: 'Santiago Matatlán', a: 'Mitla', km: 11, minuti: 11 },
        { da: 'Mitla', a: 'Hierve el Agua', km: 23, minuti: 25 },
        { da: 'Hierve el Agua', a: 'Oaxaca', km: 67, minuti: 57 },
      ],
      luoghi: [
        { nome: 'Santiago Matatlán e i palenques', gps: [16.86204, -96.37613], nota: 'Si definisce «capitale mondiale del mezcal». Compra dai palenques o in mezcalerías con etichetta e numero di lotto.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Mitla', biglietto: 'Biglietto INAH, prezzo 2026 non verificato', gps: [16.92083, -96.36167], fonti: ['osm'] },
        { nome: 'Hierve el Agua', biglietto: 'Indicativamente 50-100 MXN tra quota comunitaria e biglietto, solo contanti', gps: [16.86783, -96.27638], nota: 'Conteso fra San Lorenzo Albarradas e San Isidro Roaguía, ha avuto chiusure improvvise, la più lunga dal 2020 a ottobre 2021. Controlla la settimana prima in hotel o con un operatore.', fonti: ['osm'] },
        { nome: 'Zona archeologica di Yagul', nota: 'Il ripiego se Hierve el Agua è chiuso, sulla stessa strada. Prezzo non verificato.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'Oaxaca, centro.',
      nota: 'Se guidi, niente mezcal per chi è al volante: i controlli ci sono.',
      costiNoti: ['Tour di gruppo da Oaxaca: 600-900 MXN a persona, ingressi esclusi (indicativo)'],
    },
    {
      numero: 12,
      titolo: 'Da Oaxaca a Puerto Escondido',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'Con l\'autostrada Barranca Larga-Ventanilla, aperta del tutto nel 2024, la discesa verso la costa in van o bus prende circa tre ore, tre e mezza, dove prima ne servivano sei o sette. Da 1.550 metri al livello del mare: quindici gradi in più. Si parte in mattinata con il posto prenotato il giorno prima. Il primo tramonto l\'abbiamo guardato dalla baia di Carrizalillo, scendendo circa 160 gradini; la sera pesce lungo la via principale di Zicatela o alla Punta.',
      tratte: [{ da: 'Oaxaca', a: 'Puerto Escondido', km: 192, minuti: 167, mezzo: 'van o bus', nelMioViaggio: '3-3,5 ore, 300-500 MXN' }],
      luoghi: [
        { nome: 'Playa Carrizalillo', gps: [15.85955, -97.07851], nota: 'Circa 160 gradini; onde morbide. La risalita col caldo è faticosa: scarpe comode e acqua.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido: La Punta per ostelli e budget (camere da 600 MXN), Zicatela per la fascia media e la vita serale (1.500-3.000 MXN), Carrizalillo e Rinconada più tranquille, con qualche struttura di fascia alta.',
      nota: 'Prima di partire chiedi in hotel se ci sono bloqueos sulla strada. L\'autostrada ha due caselli a pagamento: il costo per i bus non è pubblicato. In alternativa c\'è un volo su aerei piccoli di circa 35 minuti.',
    },
    {
      numero: 13,
      titolo: 'Puerto Escondido: surf e tartarughe',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'Mattina in acqua: a Zicatela l\'onda grande, il «Mexican Pipeline», è per esperti, le lezioni si fanno a Carrizalillo o alla Punta. Manzanillo e Puerto Angelito sono calette dove si nuota e si fa snorkeling. Al tramonto, a Playa Bacocho, alcuni progetti di conservazione liberano in mare le tartarughine nate nei loro vivai, per una piccola donazione: a fine ottobre e a novembre la stagione delle schiuse è nel pieno.',
      tratte: [],
      senzaStrada: 'Fra le spiagge a piedi o in taxi, pochi minuti.',
      luoghi: [
        { nome: 'Playa Zicatela', gps: [15.87047, -97.08036], nota: 'Correnti di risacca forti: non è una spiaggia da nuoto, ogni anno ci sono annegamenti.', fonti: ['osm'] },
        { nome: 'Playa Manzanillo e Puerto Angelito', gps: [15.85774, -97.07467], nota: 'Calette riparate dove si nuota e si fa snorkeling.', fonti: ['osm'] },
        { nome: 'Playa Bacocho, liberazione delle tartarughe', biglietto: 'Donazione', gps: [15.86618, -97.09354], nota: 'Al tramonto, orari da chiedere il giorno stesso. Non si toccano i piccoli, niente flash, si sta dietro la linea indicata.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido.',
      costiNoti: ['Lezione di surf di gruppo: 600-900 MXN, meglio la mattina presto (indicativo)'],
    },
    {
      numero: 14,
      titolo: 'Laguna di Manialtepec',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'Alla laguna di Manialtepec, venti minuti a ovest, ci si va due volte: all\'alba in barca tra le mangrovie per gli uccelli, aironi, cormorani e martin pescatori, e di notte per la bioluminescenza, il plancton che si accende quando l\'acqua si muove. In mezzo, per noi, spiaggia, amaca e pesce a la talla in una palapa.',
      tratte: [{ da: 'Puerto Escondido', a: 'Laguna di Manialtepec', km: 18, minuti: 16, nelMioViaggio: 'circa 20 minuti' }],
      luoghi: [
        { nome: 'Laguna di Manialtepec', gps: [15.94105, -97.19003], biglietto: 'Tour all\'alba e notturni indicativamente 500-900 MXN, quasi sempre con trasferimento dall\'hotel', nota: 'La bioluminescenza ha il picco fra luglio e settembre; a novembre è più debole e varia da una sera all\'altra: chiedi all\'operatore com\'è andata le notti prima, e scegli le notti senza luna. Meglio chi usa kayak o remi nell\'ultimo tratto. Niente crema né repellente se fai il bagno. In laguna vivono coccodrilli: in acqua solo dove dice la guida.', fonti: ['osm'] },
      ],
      mangiare: [
        { nome: 'Palapa sulla spiaggia', cosa: 'Pescado a la talla (nome non annotato)', stato: 'usato', fonti: [] },
      ],
      dormire: 'Puerto Escondido.',
    },
    {
      numero: 15,
      titolo: 'Mazunte, Zipolite e Punta Cometa',
      paginaSito: '/destinazioni/messico/puerto-escondido',
      racconto:
        'Gita verso est lungo la costiera 200, in colectivo o taxi condiviso: Mazunte con il Centro Mexicano de la Tortuga, pranzo a San Agustinillo e pomeriggio a Zipolite, la storica spiaggia libera e nudista. Il tramonto l\'abbiamo guardato da Punta Cometa, il promontorio sopra Mazunte, salendo un sentiero breve nella vegetazione secca.',
      tratte: [
        { da: 'Puerto Escondido', a: 'Mazunte', km: 66, minuti: 65, mezzo: 'colectivo o taxi condiviso', nelMioViaggio: 'circa un\'ora e un quarto' },
        { da: 'Mazunte', a: 'Aeroporto di Huatulco', km: 48, minuti: 44, nelMioViaggio: 'per chi dorme a Mazunte e rientra da lì' },
      ],
      luoghi: [
        { nome: 'Centro Mexicano de la Tortuga', orari: 'Chiuso lunedì e martedì', biglietto: 'Circa 50 MXN (non verificato)', gps: [15.66652, -96.55177], nota: 'Vasche e percorso sulle tartarughe marine.', fonti: ['osm'] },
        { nome: 'San Agustinillo', gps: [15.66611, -96.54464], fonti: ['osm'] },
        { nome: 'Zipolite', gps: [15.66423, -96.51974], nota: 'Correnti forti come a Zicatela: bagno solo con il mare calmo e vicino a riva.', fonti: ['osm'] },
        { nome: 'Punta Cometa', gps: [15.66006, -96.55703], nota: 'Per la discesa, al buio, serve una torcia.', fonti: ['osm'] },
      ],
      mangiare: [],
      dormire: 'Puerto Escondido, oppure due notti a Mazunte e rientro dall\'aeroporto di Huatulco, a circa un\'ora.',
      nota: 'Dopo il tramonto i colectivos si diradano: concorda prima un taxi per il rientro.',
    },
    {
      numero: 16,
      titolo: 'Rientro via Città del Messico',
      racconto:
        'Volo diretto da Puerto Escondido a Città del Messico, circa un\'ora, e coincidenza intercontinentale. Se il volo è nel primo pomeriggio, la mattina resta per un ultimo bagno a Carrizalillo. Fra i due voli almeno quattro ore: l\'aeroporto di Puerto Escondido è piccolo, i voli interni fanno ritardo e all\'AICM si ripassano i controlli.',
      tratte: [{ da: 'Puerto Escondido', a: 'Città del Messico', km: 448, minuti: 60, mezzo: 'volo diretto', nelMioViaggio: 'circa un\'ora; distanza in linea d\'aria' }],
      luoghi: [
        { nome: 'Aeropuerto Internacional de Puerto Escondido', gps: [15.87631, -97.08862], nota: 'A pochi minuti di taxi da Zicatela e dal centro: arriva almeno un\'ora e mezza prima. Voli Aeroméxico, Volaris e Viva.', fonti: ['osm'] },
        { nome: 'AICM, terminal', nota: 'Volaris e Viva usano il Terminal 1, Aeroméxico il Terminal 2. Fra i terminal l\'aerotrén, solo con carta d\'imbarco, o i bus navetta: controlla il terminal su entrambe le prenotazioni.', fonti: [] },
      ],
      mangiare: [],
      dormire: 'In volo.',
      nota: 'Il mezcal di Matatlán va in stiva, ben imballato: rientrando nell\'Unione Europea la franchigia è di un litro di superalcolici a persona. Viaggiare Sicuri consiglia tre ore di anticipo per i voli internazionali.',
    },
  ],
  mappa: {
    percorso: ['Città del Messico', 'Puebla', 'Cholula', 'Oaxaca', 'Puerto Escondido'],
    ritorno: ['Puerto Escondido', 'Città del Messico'],
    legenda: 'Linea piena: Città del Messico, Puebla e Cholula, Oaxaca e la costa. Tratteggio: volo di rientro. Teotihuacán, Mitla e Mazunte sono gite in giornata.',
    notaTempi: 'Tempi stimati senza traffico (OSRM su OpenStreetMap); il volo è segnato con la distanza in linea d\'aria. Nelle notti della festa intorno a Oaxaca il traffico allunga tutto; i bloqueos possono fermare un bus per ore.',
    notaTempiFonti: ['osrm'],
    scalaKm: 100,
  },
  primaDiPartire: [
    {
      titolo: 'Il calendario della festa',
      righe: [
        { voce: '28 ottobre', valore: 'In molte zone si ricordano i morti per incidente.' },
        { voce: '31 ottobre e 1° novembre', valore: 'Dedicati ai bambini, gli angelitos. In questo itinerario: notte del 31 a Xoxocotlán, notte del 1° alla muerteada di Etla.' },
        { voce: '2 novembre', valore: 'I morti adulti; sera al Panteón General di Oaxaca. Dal 3 gli altari si smontano.' },
        { voce: 'Le date del viaggio', valore: 'Il giro va dal 24 ottobre all\'8 novembre. Nel 2026: G1 sabato 24, processione delle Catrinas domenica 25, Teotihuacán lunedì 26, 31 ottobre sabato, 1° novembre domenica, 2 novembre lunedì (musei INAH chiusi). Nel 2027 tutto slitta di un giorno: il 31 ottobre cade di domenica, il 1° novembre di lunedì, il 2 di martedì.' },
        { voce: 'Città del Messico', valore: 'Nel 2026 la Mega Procesión de Catrinas è stata domenica 25 ottobre alle 18 (Ángel-Zócalo) e il Gran Desfile sabato 31 ottobre alle 14 su Reforma fino allo Zócalo, entrambi gratuiti. Le date 2027 escono di solito fra settembre e ottobre.', fonti: ['nmas-catrinas', 'cdmx-desfile'] },
        { voce: 'Prenotare', valore: 'Prima di tutto gli alloggi a Oaxaca, 4-6 mesi prima; poi la Casa Azul, i tour serali qualche settimana prima e i bus ADO per Oaxaca qualche giorno prima.' },
      ],
    },
    {
      titolo: 'Documenti e ingresso',
      righe: ingressoMessico,
    },
    {
      titolo: 'Arrivo e trasporti',
      righe: [
        { voce: 'Da AICM', valore: 'Taxi autorizzato prepagato ai banchi nel terminal, circa 400-450 MXN per Roma e Condesa, 30-60 minuti; Uber e DiDi 200-300 MXN; Metrobús linea 4 per il Centro Histórico circa 30 MXN; metro 5 MXN.' },
        { voce: 'Da Oaxaca (OAX)', valore: 'Colectivo ufficiale per il centro circa 135 MXN a persona, taxi circa 490 MXN, biglietto al banco degli arrivi; l\'aeroporto è a una decina di chilometri dal centro.' },
        { voce: 'Bus', valore: 'ADO tra le città: Città del Messico-Puebla circa 2 ore, 200-300 MXN; Puebla-Oaxaca circa 4 ore e mezza, 450-800 MXN secondo la classe. Biglietti su ado.com.mx o in stazione.', fonti: ['ado'] },
        { voce: 'Oaxaca-costa', valore: 'Bus o van sull\'autostrada Barranca Larga-Ventanilla, 3-3,5 ore, 300-500 MXN; oppure un volo di circa 35 minuti su aerei piccoli.' },
        { voce: 'In città', valore: 'Metro economica ma affollata nelle ore di punta; per Roma, Condesa e il centro Uber e DiDi. Nelle notti della festa taxi e app quasi spariscono: tour con il ritorno.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Soldi, telefono, ora',
      righe: [
        ...praticoMessico,
        { voce: 'Contanti', valore: 'Mercati, colectivos, cimiteri, palenques e paesi dei Valles Centrales: solo pesos, meglio in banconote piccole. Nelle notti della festa i bancomat sono lontani e le carte non sempre passano.' },
        { voce: 'SIM', valore: 'Una SIM locale (Telcel) si compra già in aeroporto, con il passaporto; oppure un\'eSIM attivata prima di partire.' },
        { voce: 'Fuso', valore: 'Città del Messico, Puebla e Oaxaca sono a UTC-6 tutto l\'anno: 8 ore indietro rispetto all\'Italia con l\'ora legale, 7 dopo il ritorno all\'ora solare (25 ottobre 2026, 31 ottobre 2027). Il Messico non usa più l\'ora legale.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Clima',
      righe: [
        { voce: 'Altopiano', valore: 'A fine ottobre è appena finita la stagione delle piogge. Città del Messico (2.240 m) e Oaxaca (1.550 m) hanno giornate tiepide e notti fresche, sotto i 10 °C nei cimiteri dopo mezzanotte.', fonti: ['vs'] },
        { voce: 'Costa', valore: 'Caldo umido intorno ai 30 °C; la stagione degli uragani del Pacifico finisce ufficialmente il 30 novembre.' },
        { voce: 'Aria', valore: 'Città del Messico ha un inquinamento cronico, peggiore nella stagione secca da novembre a maggio: cautela per chi ha problemi cardiaci o respiratori, anche per la quota.', fonti: ['vs'] },
      ],
    },
    {
      titolo: 'Sicurezza e salute',
      righe: [
        { voce: 'Oaxaca', valore: 'Non è tra le aree di particolare cautela. Attenzione ai bloqueos, i blocchi stradali di sindacati e comunità: chiedi in hotel prima degli spostamenti lunghi.', fonti: ['vs'] },
        { voce: 'Città del Messico', valore: 'Furti e rapine nei luoghi affollati (metro, terminal dei bus, mercati, la processione). Da evitare Tepito e Iztapalapa.', fonti: ['vs'] },
        { voce: 'Michoacán', valore: 'Pátzcuaro e Janitzio stanno in uno stato dove Viaggiare Sicuri raccomanda di evitare i viaggi non indispensabili: per questo non sono nel giro principale.', fonti: ['vs'] },
        { voce: 'Puebla', valore: 'Alcune aree rurali dello stato hanno avuto scontri legati ai furti di carburante; il centro e Cholula sono zone turistiche.', fonti: ['vs'] },
        { voce: 'Popocatépetl', valore: 'Semaforo del CENAPRED giallo, fase II; la cenere può chiudere per ore gli aeroporti di Puebla e Città del Messico.', fonti: ['vs', 'cenapred'] },
        ...sicurezzaMessico.filter((r) => r.voce !== 'Stati da evitare'),
        ...saluteMessico,
        { voce: 'Quota', valore: 'A Città del Messico i primi giorni la quota si sente: poca fatica e niente eccessi di alcol all\'arrivo.' },
      ],
    },
    {
      titolo: 'Nei cimiteri',
      righe: [
        { voce: 'Foto', valore: 'Chiedi prima di fotografare persone e altari; niente flash a pochi centimetri.' },
        { voce: 'Comportamento', valore: 'Non ci si siede sulle tombe, si sta in silenzio vicino a chi prega, negli altari di casa si entra solo su invito.' },
        { voce: 'Un gesto', valore: 'Una candela o un mazzo di cempasúchil da lasciare è apprezzato.' },
        { voce: 'Ingresso', valore: 'I panteones sono liberi: un tour si paga per trasporto e guida, non per un «accesso esclusivo».' },
        { voce: 'Freddo e buio', valore: 'Dopo mezzanotte sotto i 10 °C: giacca, scarpe chiuse, torcia.' },
      ],
    },
    {
      titolo: 'Truffe e fastidi',
      righe: [
        { voce: 'Taxi', valore: 'Taxi non autorizzati in aeroporto e alle stazioni dei bus: solo banchi prepagati o app.', fonti: ['vs'] },
        { voce: 'Cambio', valore: 'Niente cambiavalute di strada né sportelli isolati con skimmer: banca o casa de cambio.' },
        { voce: 'Mezcal', valore: 'Il mezcal «artigianale» del centro a prezzi da produttore può essere diluito o industriale: compra ai palenques o con etichetta e lotto.' },
        { voce: 'Mercati', valore: 'Nelle notti della festa fiori, candele e cibo hanno prezzi turistici: chiedi prima.' },
        { voce: 'Borseggi', valore: 'Nella folla della processione, nei mercati e in metro: zaino davanti, niente telefono nella tasca posteriore.' },
      ],
    },
    {
      titolo: 'A tavola',
      righe: [
        { voce: 'Città del Messico', valore: 'Tacos al pastor e de suadero, tamales e atole la mattina, churros con cioccolata, chilaquiles a colazione. I ristoranti d\'autore di Roma e Polanco si prenotano settimane prima.' },
        { voce: 'Puebla', valore: 'Mole poblano, cemitas, chalupas e molotes la sera, dolci di camote e tortitas de Santa Clara.' },
        { voce: 'Oaxaca', valore: 'I sette moli (il negro è quello delle feste), tlayudas alla brace, quesillo, chapulines al mercato, tejate di mais e cacao, cioccolata in acqua con il pan de muerto.' },
        { voce: 'Mezcal', valore: 'Si assaggia a Matatlán dai produttori e nelle mezcalerías di Oaxaca, a piccoli sorsi, non a shot.' },
        { voce: 'Puerto Escondido', valore: 'Pescado a la talla, ceviche e tiritas, tacos de pescado, frutta sulla spiaggia.' },
      ],
    },
    {
      titolo: 'Varianti',
      righe: [
        { voce: 'Janitzio', valore: 'L\'isola nel lago di Pátzcuaro (Michoacán), con il cimitero acceso la notte del 1° novembre. Pátzcuaro è a 4-5 ore di bus da Città del Messico e la sua notte coincide con Etla. Chi la sceglie va contro un\'indicazione esplicita della Farnesina.', fonti: ['vs'] },
        { voce: 'Michoacán e Mixquic', valore: '29-30 ottobre Città del Messico-Morelia-Pátzcuaro in bus (autostrada 15D); 31 ottobre veglia a Tzintzuntzan; 1° novembre Janitzio in lancia dal Muelle General, o i cimiteri di Ihuatzio e Jarácuaro; 2 novembre rientro (circa 5 ore) e sera all\'Alumbrada di San Andrés Mixquic, con i bus da Taxqueña in 1 ora e mezza-2; dal 3 Puebla, Oaxaca a festa finita e la costa.' },
        { voce: 'Parata', valore: 'Per il Gran Desfile (31 ottobre nel 2026) si resta nella capitale il 31 e si vola a Oaxaca il 1° novembre, circa un\'ora, perdendo Xoxocotlán.', fonti: ['cdmx-desfile'] },
        { voce: '10 giorni', valore: 'Tre giorni a Città del Messico, volo per Oaxaca, cinque giorni a Oaxaca dal 29 ottobre al 2 novembre con la strada del mezcal il 3, rientro via Città del Messico. Si tagliano Puebla e il mare.' },
        { voce: '3 settimane', valore: 'Due notti a Mazunte e una gita alla Laguna di Chacahua, parco nazionale con villaggio di pescatori raggiungibile in barca; oppure, prima di Oaxaca, una notte a Huaquechula (Puebla), con gli altari monumentali bianchi e dorati per i morti dell\'anno.' },
      ],
    },
  ],
  emergenze: {
    numeri: numeriEmergenzaMessico,
    ambasciata: [
      ambasciataMessico,
      { nome: 'Consolato onorario a Puebla', cosa: 'Stati di Puebla e Tlaxcala', indirizzo: 'Calzada Zavaleta 3920, local 2, Col. Sta. Cruz Buenavista, 72170 Puebla', telefono: '+52 222 283 4169 · puebla.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Consolato onorario a Oaxaca', cosa: 'Stato di Oaxaca (anche Puerto Escondido)', telefono: 'cell. +52 951 119 8160 · oaxaca.onorario@esteri.it', stato: 'ufficiale', fonti: ['vs'] },
      { nome: 'Agenzia consolare onoraria a Morelia', cosa: 'Stato di Michoacán, per chi sceglie la variante Janitzio', indirizzo: 'Calzada Fray Antonio de San Miguel 202, 58000 Morelia', telefono: 'consolatoitaliano.michoacan@gmail.com', stato: 'ufficiale', fonti: ['vs'] },
    ],
    ospedali: [
      { nome: 'Centro Médico ABC, Campus Observatorio', cosa: 'Città del Messico, privato, aperto 24 ore', indirizzo: 'Sur 136 n. 116, Col. Las Américas, Álvaro Obregón, 01120 CDMX', telefono: '+52 55 5230 8000', web: 'centromedicoabc.com', stato: 'ufficiale', fonti: ['abc'] },
      { nome: 'Hospital Ángeles Puebla', cosa: 'Puebla, privato', indirizzo: 'Av. Kepler 2143, Reserva Territorial Atlixcáyotl, 72190 Puebla', stato: 'non-provato', avviso: 'Indirizzo da directory medici; telefono delle urgenze non trovato.', fonti: ['topdoctors-puebla'] },
      { nome: 'Hospital Reforma', cosa: 'Oaxaca, privato, in centro', indirizzo: 'Reforma 613, Centro, Oaxaca', telefono: '+52 951 516 0989', stato: 'non-provato', avviso: 'Telefono da una sola fonte non ufficiale: riconfermalo.', fonti: ['oax-library'] },
      { nome: 'Hospital General de Puerto Escondido', cosa: 'Puerto Escondido, pubblico', indirizzo: 'Raúl Gonzáles s/n, Col. Jardines, 71980 San Pedro Mixtepec', stato: 'non-provato', avviso: 'Ospedale pubblico: per gli stranieri di solito si va in una clinica privata con l\'assicurazione.', fonti: ['angels-pe'] },
    ],
  },
  contatti: [
    {
      gruppo: 'Trasporti e prenotazioni',
      voci: [
        { nome: 'ADO', cosa: 'Bus Città del Messico-Puebla-Oaxaca e verso la costa', web: 'ado.com.mx', stato: 'usato', fonti: ['ado'] },
        { nome: 'Museo Frida Kahlo', cosa: 'Biglietti online a orario', web: 'museofridakahlo.org.mx', stato: 'ufficiale', fonti: ['frida'] },
        { nome: 'INAH, Lugares', cosa: 'Orari e tariffe di Teotihuacán, Templo Mayor, Cholula, Monte Albán, Mitla', web: 'lugares.inah.gob.mx', stato: 'ufficiale', fonti: ['inah-teoti'] },
        { nome: 'Aeroméxico, Volaris, Viva', cosa: 'Voli Puerto Escondido-Città del Messico (e Città del Messico-Oaxaca nelle varianti)', stato: 'usato', fonti: [] },
      ],
    },
    {
      gruppo: 'Informazioni ufficiali',
      voci: [
        { nome: 'Governo di Città del Messico', cosa: 'Date di processione, parata e ofrenda dello Zócalo', web: 'mexicocity.cdmx.gob.mx', stato: 'ufficiale', fonti: ['cdmx-desfile'] },
        { nome: 'CENAPRED', cosa: 'Semaforo di allerta del Popocatépetl', web: 'gob.mx/cenapred', stato: 'ufficiale', fonti: ['cenapred'] },
        { nome: 'Viaggiare Sicuri e Dove Siamo nel Mondo', cosa: 'Avvisi della Farnesina e registrazione del viaggio', web: 'viaggiaresicuri.it', stato: 'ufficiale', fonti: ['vs', 'dsnm'] },
      ],
    },
  ],
  budget: {
    righe: [
      { voce: 'Volo Italia-Città del Messico' },
      { voce: 'Taxi AICM-Condesa', costo: '400-450 MXN', nota: 'in app 200-300' },
      { voce: 'Teotihuacán', costo: '210 MXN' },
      { voce: 'Museo di Antropologia', costo: '210 MXN' },
      { voce: 'Casa Azul', costo: 'circa 320 MXN', nota: 'tariffa 2025' },
      { voce: 'Monte Albán', costo: '210 MXN' },
      { voce: 'Bus Città del Messico-Puebla', costo: '200-300 MXN', nota: 'indicativo' },
      { voce: 'Bus Puebla-Oaxaca', costo: '450-800 MXN', nota: 'indicativo' },
      { voce: 'Oaxaca-Puerto Escondido', costo: '300-500 MXN', nota: 'indicativo' },
      { voce: 'Tour serale ai cimiteri', costo: '600-1.200 MXN', nota: 'indicativo' },
      { voce: 'Tour della strada del mezcal', costo: '600-900 MXN', nota: 'ingressi esclusi' },
      { voce: 'Hierve el Agua', costo: '50-100 MXN', nota: 'contanti, quando è aperto' },
      { voce: 'Lezione di surf', costo: '600-900 MXN' },
      { voce: 'Tour a Manialtepec', costo: '500-900 MXN' },
      { voce: 'Mongolfiera a Teotihuacán', costo: '2.500-4.000 MXN', nota: 'facoltativa' },
      { voce: 'Volo Puerto Escondido-Città del Messico', costo: '1.200-3.000 MXN', nota: 'prenotato in anticipo' },
      { voce: 'Hotel, 15 notti', nota: 'a Oaxaca nelle notti della festa il doppio o il triplo' },
      { voce: 'Spesa giornaliera a persona', costo: '1.200-1.800 MXN economico · 2.500-4.000 medio · oltre 6.000 alto', nota: 'voli esclusi' },
    ],
    nota: 'Le tariffe INAH sono quelle ufficiali 2026; le altre cifre sono stime del programma del viaggio, da riverificare.',
    cambio: cambioMessico,
    cambioFonti: ['cambio'],
  },
  valigia: [
    { gruppo: 'Documenti', voci: ['Passaporto con sei mesi di validità', 'Stampa di alloggi e volo di uscita', 'Polizza sanitaria', 'Carta di credito e una di riserva', 'Biglietto della Casa Azul', 'Questa guida'] },
    { gruppo: 'Vestiti', voci: ['Giacca e strati per le notti nei cimiteri', 'Scarpe chiuse per i terreni sconnessi', 'Vestiti leggeri e costume per la costa', 'Cappello per Teotihuacán e Monte Albán', 'Trucco o costume da Catrina, se vuoi partecipare'] },
    { gruppo: 'Notti della festa', voci: ['Torcia o frontale', 'Banconote piccole', 'Una candela o fiori da lasciare', 'Tappi per le orecchie per Etla', 'Powerbank'] },
    { gruppo: 'Salute', voci: ['Repellente per la costa', 'Antidiarroico', 'Crema solare (non in laguna)', 'Adattatore per prese A/B'] },
  ],
  lingua: linguaMessico,
  frasario: [
    frasiBaseMessico[0],
    {
      gruppo: 'Nei cimiteri e alla festa',
      frasi: [
        { it: 'Posso fare una foto?', loc: '¿puedo tomar una foto?' },
        { it: 'Condoglianze', loc: 'mi más sentido pésame' },
        { it: 'Che bell\'altare', loc: 'qué bonita ofrenda' },
        { it: 'Fiore dei morti', loc: 'cempasúchil' },
        { it: 'A che ora parte la comparsa?', loc: '¿a qué hora sale la comparsa?' },
      ],
    },
    {
      gruppo: frasiBaseMessico[1].gruppo,
      frasi: [
        ...frasiBaseMessico[1].frasi,
        { it: 'Mi aspetta e mi riporta?', loc: '¿me espera y me regresa?', nota: 'al taxi, nelle notti della festa' },
      ],
    },
    {
      gruppo: 'A tavola e al palenque',
      frasi: [
        { it: 'Poco piccante', loc: 'que no pique mucho' },
        { it: 'Senza ghiaccio', loc: 'sin hielo' },
        { it: 'Un assaggio', loc: 'una probadita' },
        { it: 'Il conto, per favore', loc: 'la cuenta, por favor' },
      ],
    },
    frasiBaseMessico[2],
  ],
  numeri: numeriSpagnolo,
  pagineSito: [
    { titolo: 'Il viaggio: Messico, Día de los Muertos', path: '/viaggi/messico-dia-de-los-muertos' },
    { titolo: 'Città del Messico', path: '/destinazioni/messico/citta-del-messico' },
    { titolo: 'Puebla e Cholula', path: '/destinazioni/messico/puebla-cholula' },
    { titolo: 'Oaxaca', path: '/destinazioni/messico/oaxaca' },
    { titolo: 'I Valles Centrales di Oaxaca', path: '/destinazioni/messico/valles-centrales-oaxaca' },
    { titolo: 'Puerto Escondido', path: '/destinazioni/messico/puerto-escondido' },
    { titolo: 'Pátzcuaro e Janitzio (variante)', path: '/destinazioni/messico/patzcuaro-janitzio' },
  ],
  consultate: 'Consultate il 2 dicembre 2026. Le date degli eventi cambiano ogni anno: prima di prenotare guarda i canali ufficiali.',
  nonVerificato: [
    'Date 2027 della Mega Procesión de Catrinas e del Gran Desfile',
    'Programma della muerteada di San Agustín Etla (nessuno pubblicato nel 2026)',
    'Riapertura della salita alle piramidi di Teotihuacán dopo aprile 2026',
    'Prezzi INAH 2026 di Templo Mayor, Cholula, Mitla, Yagul e del Museo de las Culturas',
    'Prezzi 2026 di Casa Azul, Biblioteca Palafoxiana e Centro Mexicano de la Tortuga',
    'Tariffe 2026 dei bus ADO, dei trasferimenti dall\'aeroporto di Oaxaca e pedaggio della Barranca Larga-Ventanilla',
    'Stato di Hierve el Agua a fine 2026',
    'Telefoni degli ospedali di Puebla e Puerto Escondido',
    'Nomi di hotel e ristoranti: non annotati nel viaggio',
  ],
  fonti: [
    ...fontiMessico,
    { id: 'chilango', titolo: 'Chilango, tariffe INAH 2026 (7/1/2026)', url: 'https://www.chilango.com/que-hacer/arte-y-cultura/precios-de-entrada-museos-cdmx-zonas-arqueologicas-del-pais-2026/' },
    { id: 'inah-teoti', titolo: 'INAH, Lugares: zona archeologica di Teotihuacán', url: 'https://lugares.inah.gob.mx/en/fut-cultura/6731' },
    { id: 'poresto-teoti', titolo: 'Por Esto, Teotihuacán riapre dopo la sparatoria, Piramide della Luna chiusa (22/4/2026)', url: 'https://www.poresto.com/mexico/2026/4/22/reabre-teotihuacan-tras-balacera-con-fuerte-operativo-filas-largas-baja-afluencia-y-cierre-en-la-piramide-de-la-luna.amp.html' },
    { id: 'nmas-catrinas', titolo: 'N+, Mega Procesión de Catrinas domenica 25 ottobre 2026', url: 'https://www.nmas.com.mx/ciudad-de-mexico/sociedad/a-que-hora-es-desfile-catrinas-por-donde-pasa-mega-procesion-cdmx-25-de-octubre-2026/' },
    { id: 'cdmx-desfile', titolo: 'Città del Messico, Gran Desfile de Día de Muertos 2026', url: 'https://mexicocity.cdmx.gob.mx/?p=21852' },
    { id: 'frida', titolo: 'Museo Frida Kahlo, biglietti ufficiali', url: 'https://boletos.museofridakahlo.org.mx/en/tickets/museo-frida-kahlo-cdmx' },
    { id: 'ado', titolo: 'ADO, autobus', url: 'https://www.ado.com.mx/' },
    { id: 'abc', titolo: 'Centro Médico ABC, sedi', url: 'https://centromedicoabc.com/en/foreign-patients' },
    { id: 'topdoctors-puebla', titolo: 'Topdoctors, Hospital Ángeles Puebla', url: 'https://www.topdoctors.mx/puebla-ciudad/centro/rosacea/gnp/' },
    { id: 'oax-library', titolo: 'Oaxaca Lending Library, numeri di emergenza', url: 'https://oaxlibrary.org/emergency-resources' },
    { id: 'angels-pe', titolo: 'Angels Initiative, Hospital General de Puerto Escondido', url: 'https://angels-initiative.com/content/hospital-general-de-puerto-escondido' },
  ],
}
